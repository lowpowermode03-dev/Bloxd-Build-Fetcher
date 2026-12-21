export const id = 280;
export const ids = [280];
export const modules = {
  41273: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE,
      f: () => OE
    });
    const uE = "renderer",
      OE = "bloxdRenderer"
  },
  41268: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => MX,
      f: () => Am,
      i: () => Um,
      j: () => oX,
      m: () => hm,
      n: () => gm,
      p: () => Km,
      q: () => DX,
      r: () => ym,
      t: () => Tm,
      v: () => cX,
      x: () => OX,
      z: () => pX,
      D: () => IX,
      E: () => CX,
      H: () => PX,
      K: () => Nm,
      O: () => Bm,
      Q: () => Qm,
      T: () => jm,
      X: () => rm,
      _: () => Ym,
      bb: () => Vm,
      fb: () => Gm,
      hb: () => dm,
      kb: () => am,
      lb: () => LX,
      mb: () => tm,
      qb: () => Zm,
      rb: () => nm,
      vb: () => EX,
      yb: () => mX,
      Cb: () => Om,
      Fb: () => lX,
      Ib: () => em,
      Mb: () => Jm,
      Pb: () => qX,
      Rb: () => Wm,
      Yb: () => lm,
      Vb: () => pm
    });
    var uE = XE(835),
      OE = XE(452),
      pE = XE(974),
      lE = XE(981),
      UE = XE(25),
      DE = XE(1726),
      qE = XE(1669),
      CE = XE(6980),
      IE = XE(41273),
      cE = XE(5774),
      LE = XE(129),
      ME = XE(831),
      eE = XE(848),
      AE = XE(1052),
      PE = XE(51),
      oE = XE(1048),
      JE = XE(803),
      TE = XE(5788),
      yE = XE(1081),
      bE = XE(1099),
      HE = XE(1024),
      hE = XE(1040),
      jE = XE(826),
      zE = XE(817),
      QE = XE(812),
      SE = XE(7849),
      iE = XE(41275),
      sE = XE(1168),
      RE = XE(41281),
      BE = XE(41288),
      fE = XE(41290),
      KE = XE(41296),
      gE = XE(38755),
      WE = XE(41301);
    const xE = 64,
      NE = 5e3,
      FE = 8,
      wE = 4,
      GE = xE * wE,
      vE = [0, 0, 0, 255],
      nE = [{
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
      VE = 4,
      YE = [{
        x: 16,
        y: 16,
        color: nE[0].color
      }, {
        x: 48,
        y: 16,
        color: nE[1].color
      }, {
        x: 16,
        y: 48,
        color: nE[2].color
      }, {
        x: 48,
        y: 48,
        color: nE[3].color
      }, {
        x: 28,
        y: 28,
        color: nE[4].color
      }, {
        x: 35,
        y: 35,
        color: nE[4].color
      }, {
        x: 0,
        y: 0,
        color: vE
      }, {
        x: 63,
        y: 63,
        color: vE
      }, {
        x: 1,
        y: 32,
        color: vE
      }, {
        x: 32,
        y: 1,
        color: vE
      }, {
        x: 32,
        y: 62,
        color: vE
      }, {
        x: 62,
        y: 32,
        color: vE
      }],
      kE = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function rE(EE, mE) {
      const XE = "rgba8unorm";
      EE.pushErrorScope("validation");
      const uE = EE.createShaderModule({
          code: kE
        }),
        OE = EE.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: uE,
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
            module: uE,
            entryPoint: "fs",
            targets: [{
              format: XE
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        pE = (mE, XE) => {
          const uE = EE.createBuffer({
            size: XE.byteLength,
            usage: mE | GPUBufferUsage.COPY_DST
          });
          return EE.queue.writeBuffer(uE, 0, XE), uE
        },
        lE = pE(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        UE = pE(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        DE = pE(GPUBufferUsage.VERTEX, new Uint8Array(nE.flatMap((EE => {
          let {
            color: mE
          } = EE;
          return [...mE]
        })))),
        qE = pE(GPUBufferUsage.STORAGE, new Float32Array(nE.flatMap((EE => {
          let {
            rect: mE
          } = EE;
          return [...mE]
        })))),
        CE = EE.createBindGroup({
          layout: OE.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: qE
            }
          }]
        }),
        IE = EE => {
          EE.setPipeline(OE), EE.setBindGroup(0, CE), EE.setVertexBuffer(0, lE), EE.setVertexBuffer(1, DE), EE.setIndexBuffer(UE, "uint16")
        };
      let cE = null;
      if (mE) {
        const mE = EE.createRenderBundleEncoder({
          colorFormats: [XE],
          sampleCount: 4
        });
        IE(mE), mE.drawIndexedIndirect(pE(GPUBufferUsage.INDIRECT, new Uint32Array([6, VE, 0, 0, 0])), 0), cE = mE.finish()
      }
      const LE = [xE, xE],
        ME = EE.createTexture({
          size: LE,
          format: XE,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        eE = EE.createTexture({
          size: LE,
          format: XE,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        AE = EE.createBuffer({
          size: GE * xE,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        PE = EE.createCommandEncoder(),
        oE = PE.beginRenderPass({
          colorAttachments: [{
            view: ME.createView(),
            resolveTarget: eE.createView(),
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
      return IE(oE), null === cE ? oE.drawIndexed(6, VE) : (oE.executeBundles([cE]), IE(oE)), oE.drawIndexed(6, 1, 0, 0, VE), oE.end(), PE.copyTextureToBuffer({
        texture: eE
      }, {
        buffer: AE,
        bytesPerRow: GE
      }, LE), EE.queue.submit([PE.finish()]), null !== await EE.popErrorScope() ? "error" : (await AE.mapAsync(GPUMapMode.READ), new Uint8Array(AE.getMappedRange().slice(0)))
    }
    async function ZE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NE,
        uE = null,
        OE = !1;
      const pE = async () => {
        const XE = await EE.requestAdapter({
          powerPreference: zE.b
        });
        if (null === XE) return "error";
        const pE = await XE.requestDevice();
        if (OE) return pE.destroy(), "timeout";
        uE = pE;
        const lE = uE.lost.then((() => "error")),
          UE = await Promise.race([rE(uE, mE), lE]);
        return "error" === UE ? "error" : function(EE) {
          return !(EE.length < GE * xE) && YE.every((mE => {
            let {
              x: XE,
              y: uE,
              color: OE
            } = mE;
            const pE = uE * GE + XE * wE;
            return OE.every(((mE, XE) => Math.abs(EE[pE + XE] - mE) <= FE))
          }))
        }(UE) ? "pass" : "misdraw"
      };
      try {
        return await (0, sE.j)(pE(), XE, `the old Intel draw check didn't settle in ${XE/1e3} s`)
      } catch (UE) {
        return UE instanceof sE.f ? (OE = !0, "timeout") : (console.warn("The old Intel draw check failed.", UE), "error")
      } finally {
        var lE;
        null === (lE = uE) || void 0 === lE || lE.destroy()
      }
    }
    const dE = "oldIntelDrawCheck";

    function aE() {
      try {
        return new URLSearchParams(window.location.search).has(dE)
      } catch {
        return !1
      }
    }
    async function tE(EE, mE) {
      const XE = navigator.gpu,
        uE = void 0 === XE ? "error" : await ZE(XE, mE);
      return EE && (0, jE.E)(uE, mE), (0, jE.g)(uE), console.info(`Old Intel draw check: ${uE}.`), uE
    }
    var Em = XE(41308);
    const mm = "bloxd-webgpuOffAfterLoss",
      Xm = "context:webgl",
      um = "probe:threw";

    function Om(EE) {
      return EE.includes("Web page caused context loss and was blocked")
    }

    function pm() {
      const EE = document.createElement("canvas");
      let mE = "";
      EE.addEventListener("webglcontextcreationerror", (EE => {
        mE = EE.statusMessage
      }));
      try {
        var XE, uE;
        null === (XE = EE.getContext("webgl")) || void 0 === XE || null === (uE = XE.getExtension("WEBGL_lose_context")) || void 0 === uE || uE.loseContext()
      } catch (OE) {
        return String(OE)
      }
      return mE
    }

    function lm(EE) {
      let mE;
      try {
        mE = EE.getContext("webgl", {
          powerPreference: zE.b
        })
      } catch {
        mE = null
      }
      if (null === mE) return null;
      let XE = null;
      try {
        const EE = mE.getParameter(mE.MAX_TEXTURE_SIZE);
        XE = "number" === typeof EE && EE > 0 ? EE : null
      } catch {
        XE = null
      }
      try {
        var uE;
        null === (uE = mE.getExtension("WEBGL_lose_context")) || void 0 === uE || uE.loseContext()
      } catch {}
      return XE
    }
    const Um = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Dm = "mali_valhall",
      qm = "mali_bifrost",
      Cm = "adreno_6",
      Im = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const cm = new Set(["nvidia_pre_turing"]),
      Lm = new Set(["intel_gen7_8"]),
      Mm = new Set(["intel_gen11"]);

    function em(EE, mE) {
      return Lm.has(mE) || "chrome_os" === EE && Mm.has(mE)
    }
    const Am = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const Pm = 2,
      om = new Set(["powervr_rogue"]);

    function Jm(EE, mE) {
      if ("chrome_os" !== EE) return !1;
      const XE = mE();
      return null !== XE && om.has((0, lE.l)(XE.vendor, XE.renderer))
    }

    function Tm(EE) {
      return cm.has(EE)
    }

    function ym(EE, mE, XE) {
      if ("android_qualcomm" === EE && mE === Cm && "mobileAndroid" === XE) return "adreno6_webgl2";
      if (!Um.has(EE)) return null;
      if ("android_arm" === EE && mE === qm) return "bifrost_webgl2";
      if ("chromeos_intel" === EE) return "cros_intel_webgl2";
      const uE = "windows_intel_low" === EE ? Im.get(mE) : void 0;
      return void 0 !== uE ? uE : "android_arm" === EE && mE === Dm && "mobileAndroid" !== XE ? "webgpu_default" : "webgl_default"
    }

    function bm(EE) {
      return im((() => {
        var mE, XE, uE, OE;
        const UE = null !== (mE = null === (XE = EE.info) || void 0 === XE ? void 0 : XE.vendor) && void 0 !== mE ? mE : "";
        return "windows" === (0, LE.getOperatingSystem)() && "" !== UE && "intel" !== (0, LE.normaliseGpuVendor)(UE) ? null : ((0, LE.seedGpuVendor)(UE), (0, bE.k)() ? "webgl_default" : ym((0, pE.j)(), function(EE, mE, XE) {
          return XE !== qm || "" !== EE && !(0, lE.s)(EE, qm) ? (0, lE.h)(EE, mE) : qm
        }(UE, null !== (uE = null === (OE = EE.info) || void 0 === OE ? void 0 : OE.architecture) && void 0 !== uE ? uE : "", (0, lE.u)()), eE.siteUsed))
      }))
    }

    function Hm(EE) {
      return im((() => {
        var mE;
        const XE = function(EE, mE, XE) {
          const uE = mE.architecture.toLowerCase(),
            OE = EE => "" === uE || EE.includes(uE);
          if ("windows" !== EE || "amd" !== (0, LE.normaliseGpuVendor)(mE.vendor) || ![...Am.values()].some(OE)) return !1;
          const lE = XE(),
            UE = null === lE ? void 0 : (0, pE.o)(lE.renderer),
            DE = void 0 === UE ? void 0 : Am.get(UE);
          return void 0 !== DE && OE(DE)
        }(null !== (mE = (0, LE.pageOperatingSystem)()) && void 0 !== mE ? mE : "other", EE, (() => {
          var EE;
          return null !== (EE = (0, zE.j)()) && void 0 !== EE ? EE : (0, zE.t)()
        }));
        if (!XE) return null;
        const OE = ME.b.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== OE && uE.Kb.has(OE) ? "vega_webgl2" : OE
      }))
    }

    function hm() {
      var EE;
      return {
        gpu: null !== (EE = navigator.gpu) && void 0 !== EE ? EE : null,
        webgl2: WE.i,
        webgl1: () => function(EE) {
          let mE, XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iE.c;
          try {
            mE = EE.getContext("webgl")
          } catch {
            mE = null
          }
          if (null === mE) return [Xm];
          const uE = [];
          try {
            for (const OE of XE.extensions) null === mE.getExtension(OE) && uE.push(OE);
            for (const [OE, pE] of Object.entries(XE.limits)) {
              const EE = mE[OE],
                XE = "number" === typeof EE ? mE.getParameter(EE) : null;
              ("number" !== typeof XE || XE < pE) && uE.push(`limit:${OE}`)
            }
            const EE = mE.getShaderPrecisionFormat(mE.VERTEX_SHADER, mE.HIGH_FLOAT);
            (null === EE || EE.precision < XE.vertexHighFloatBits) && uE.push("precision:vertex_high_float")
          } catch {
            uE.push(um)
          }
          try {
            var OE;
            null === (OE = mE.getExtension("WEBGL_lose_context")) || void 0 === OE || OE.loseContext()
          } catch {}
          return uE
        }(document.createElement("canvas")),
        webgl1First: () => sm((() => Jm((0, LE.getOperatingSystem)(), zE.t))),
        offAfterLoss: EE => sm((() => EE ? (0, oE.P)() : UE.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: hE.d,
        firefox148: HE.d,
        winOldChromium: () => yE.o,
        oldIntelDriver: EE => sm((() => (0, JE.f)(EE))),
        intelGen9: EE => sm((() => (0, JE.p)(EE))),
        storeIntelGen9Verdict: EE => {
          PE.f.setItem(JE.J, EE)
        },
        gpuClassWebGlArm: bm,
        storeGpuClassVerdict: EE => {
          PE.f.setItem(JE.F, EE)
        },
        gpuClassOnWebGl: EE => (0, yE.b)(EE),
        webGlDefaultFamily: EE => {
          var mE;
          const XE = (0, lE.h)(EE.vendor, EE.architecture);
          return em(null !== (mE = (0, LE.pageOperatingSystem)()) && void 0 !== mE ? mE : "other", XE) || "vega_webgl2" === Hm(EE)
        },
        storeWebGlDefaultFamilyVerdict: EE => {
          PE.f.setItem(JE.Q, EE);
          const mE = sm((() => {
            const mE = (0, LE.pageOperatingSystem)();
            if ("chrome_os" !== mE && "windows" !== mE) return !1;
            const XE = PE.f.getItem(JE.F);
            if ("windows" === mE && !TE.d.has(XE)) return !1;
            const uE = (0, zE.g)();
            return (0, TE.h)({
              gpuClass: (0, pE.j)(),
              webGpuSettingOn: !0 === PE.f.getItem(OE.Sc),
              classVerdict: XE,
              classVerdictOnWebGl: (0, yE.b)(XE),
              familyVerdictOnWebGl: EE,
              adapterFamily: null === uE ? null : (0, lE.h)(uE.vendor, uE.architecture)
            })
          }));
          (0, TE.i)(mE)
        },
        vegaWebGpuArm: Hm,
        storeOldIntelSeen: jE.e,
        oldIntelDefault: jE.z,
        oldIntelDrawCheck: tE,
        drawsIndirect: (EE, mE) => !0 !== im((() => mE ? wm(EE) : Fm(EE, window.location.search))),
        oldIntelPassDirect: jE.l,
        drawCheckAsked: aE,
        override: () => {
          var EE, mE;
          const XE = Sm();
          return zm ??= null !== (EE = null === XE || void 0 === XE ? void 0 : XE.from) && void 0 !== EE ? EE : null, null !== (mE = null === XE || void 0 === XE ? void 0 : XE.asked) && void 0 !== mE ? mE : null
        },
        claimed: () => {
          const EE = Rm((0, qE.j)());
          return "webgpu" === EE && (0, bE.k)() ? null : EE
        },
        webGpuSetting: () => {
          if ((0, bE.k)()) return null;
          const EE = PE.f.getItem(OE.Sc);
          return "boolean" === typeof EE ? EE : null
        },
        heldBack: () => yE.f,
        storeHoldbackSpared: EE => {
          PE.f.setItem(JE.z, EE)
        },
        intelGen9OnWebGl: () => yE.g,
        rc: () => sm((() => (0, cE.f)(LE.featureFlags.settings.canUseShaderPacks))),
        windows: () => sm((() => "windows" === (0, LE.getOperatingSystem)())),
        defaultCompatibility: gE.e
      }
    }

    function jm() {
      var EE, mE;
      return null !== (EE = null === (mE = Sm(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === mE ? void 0 : mE.asked) && void 0 !== EE ? EE : null
    }
    let zm = null;

    function Qm() {
      return zm
    }

    function Sm() {
      let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, DE.k)("render") && "webgl1" === (0, DE.g)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const mE = [
        ["url", () => new URLSearchParams(window.location.search).get(IE.c)],
        ["key", () => PE.f.getItem(IE.f)],
        ["legacy", () => {
          const mE = localStorage.getItem(mm);
          return null !== mE && EE && localStorage.removeItem(mm), "1" === mE ? "webgl2" : null
        }]
      ];
      for (const [XE, uE] of mE) {
        let EE = null;
        try {
          EE = Rm(uE())
        } catch {}
        if (null !== EE) return {
          asked: EE,
          from: XE
        }
      }
      return null
    }

    function im(EE) {
      try {
        return EE()
      } catch {
        return null
      }
    }

    function sm(EE) {
      try {
        return EE()
      } catch {
        return !1
      }
    }

    function Rm(EE) {
      return "lite" === EE ? "webgpu" : "webgl2" === EE || "babylon" === EE ? "webgl" : null
    }

    function Bm(EE) {
      return "none" === EE || "compatibility_mode" === EE
    }
    async function fm() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hm();
      const mE = await async function(EE) {
        var mE, XE, uE, OE, pE, UE, DE, qE, CE, IE;
        const cE = Wm(EE),
          {
            source: LE
          } = cE,
          ME = !cE.asked,
          eE = "gpu" in cE && cE.heldBack,
          AE = function(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return eE && !Bm(EE) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: LE
            } : {
              reason: EE,
              adapter: mE,
              source: LE
            }
          };
        if (!("gpu" in cE)) return AE(cE.refused);
        let PE;
        try {
          PE = await (0, sE.j)((0, QE.p)(cE.gpu, {
            compatibility: gm(EE, cE)
          }), eX, `requestAdapter didn't settle in ${eX/1e3} s`)
        } catch {
          return AE("adapter_error")
        }
        if ("string" === typeof PE) return AE(PE);
        const {
          adapter: oE,
          compatibility: JE
        } = PE, TE = (0, QE.e)(oE);
        if ((0, QE.k)(oE)) return AE("software_adapter", TE);
        const yE = EE.windows() && Tm((0, lE.h)(TE.vendor, TE.architecture));
        if (EE.storeHoldbackSpared(yE), eE && !yE) return AE("webgl_holdback");
        const bE = EE.intelGen9(oE);
        EE.storeIntelGen9Verdict(bE);
        const HE = bE ? null : EE.gpuClassWebGlArm(oE);
        EE.storeGpuClassVerdict(null !== HE && void 0 !== HE && HE);
        const hE = EE.webGlDefaultFamily(TE);
        EE.storeWebGlDefaultFamilyVerdict(hE);
        const zE = EE.oldIntelDriver(oE);
        null === (mE = EE.storeOldIntelSeen) || void 0 === mE || mE.call(EE, zE);
        const SE = ME && zE ? null !== (XE = null === (uE = EE.oldIntelDefault) || void 0 === uE ? void 0 : uE.call(EE)) && void 0 !== XE ? XE : "webgl2" : null,
          iE = null === SE ? null : (0, jE.p)(SE);
        if (null !== iE) return AE(iE, TE);
        const RE = AE(null !== (OE = Km(LE, {
            intelGen9: bE,
            webGlArm: HE,
            webGlDefaultFamily: hE
          }, EE)) && void 0 !== OE ? OE : JE ? "compatibility_mode" : "none", TE),
          BE = Bm(RE.reason),
          fE = BE && null !== (pE = null === (UE = EE.vegaWebGpuArm) || void 0 === UE ? void 0 : UE.call(EE, TE)) && void 0 !== pE ? pE : null,
          KE = null === fE || "vega_webgl2" === fE ? RE : {
            ...RE,
            vegaArm: fE
          },
          gE = {
            backend: "webgpu",
            ...KE
          },
          WE = !BE || "check" !== SE && "passed" !== SE ? null : null === (DE = null === (qE = EE.drawsIndirect) || void 0 === qE ? void 0 : qE.call(EE, gE, !0)) || void 0 === DE || DE,
          xE = "passed" === SE && !0 === WE && !0 === (null === (CE = EE.oldIntelPassDirect) || void 0 === CE ? void 0 : CE.call(EE)),
          NE = BE && ("check" === SE || xE);
        if (BE && (NE || !0 === (null === (IE = EE.drawCheckAsked) || void 0 === IE ? void 0 : IE.call(EE)))) {
          var FE, wE, GE, vE;
          const mE = null === (FE = NE ? WE : null === (wE = EE.drawsIndirect) || void 0 === wE ? void 0 : wE.call(EE, gE, !1)) || void 0 === FE || FE;
          if ("pass" !== (null !== (GE = await (null === (vE = EE.oldIntelDrawCheck) || void 0 === vE ? void 0 : vE.call(EE, NE, mE))) && void 0 !== GE ? GE : "error")) return AE("old_intel_selftest", TE)
        }
        return KE
      }(EE).finally(jE.B);
      if (Bm(mE.reason)) return {
        backend: "webgpu",
        ...mE
      };
      const XE = "webgl1" === EE.override(),
        uE = "not_requested" === mE.reason && ("override" === mE.source || "claim" === mE.source),
        OE = !XE && !uE && EE.webgl1First();
      if (!XE && !OE && EE.webgl2()) return {
        backend: "webgl",
        ...mE
      };
      const pE = EE.webgl1();
      return 0 === pE.length ? {
        backend: "webgl1",
        ...mE
      } : OE && EE.webgl2() ? {
        backend: "webgl",
        ...mE
      } : {
        missing: pE
      }
    }

    function Km(EE, mE, XE) {
      let {
        intelGen9: uE,
        webGlArm: OE,
        webGlDefaultFamily: pE
      } = mE;
      return "default" !== EE ? null : uE && XE.intelGen9OnWebGl() ? "intel_gen9" : null !== OE && XE.gpuClassOnWebGl(OE) ? "gpu_class_webgl" : pE ? "gpu_wasm_arm" : null
    }

    function gm(EE, mE) {
      let {
        source: XE
      } = mE;
      return "pack" === XE || "claim" === XE ? void 0 : (0, gE.l)(XE, EE.defaultCompatibility)
    }

    function Wm(EE) {
      const mE = EE.override(),
        XE = EE.webGpuSetting(),
        uE = null === mE && !0 !== XE && EE.rc(),
        OE = null !== mE || null !== XE || uE ? null : EE.claimed(),
        pE = null !== mE ? "override" : !0 === XE ? "setting" : uE ? "pack" : !1 === XE ? "setting" : null !== OE ? "claim" : "default",
        lE = function(EE) {
          return "override" === EE || "setting" === EE
        }(pE);
      if ("webgl" === mE || "webgl1" === mE || "webgl" === OE || "setting" === pE && !1 === XE) return {
        source: pE,
        asked: lE,
        refused: "not_requested"
      };
      if (!EE.gpu) return {
        source: pE,
        asked: lE,
        refused: "no_webgpu_api"
      };
      const UE = "default" === pE && EE.heldBack();
      if (UE && !EE.windows()) return {
        source: pE,
        asked: lE,
        refused: "webgl_holdback"
      };
      const DE = lE ? null : function(EE, mE) {
        if (EE.offAfterLoss("pack" === mE)) return "off_after_loss";
        if (EE.fewWasmMemories()) return "few_wasm_memories";
        if (EE.firefox148()) return "firefox_148";
        return "default" === mE && EE.winOldChromium() ? "win_old_chromium" : null
      }(EE, pE);
      return null !== DE ? {
        source: pE,
        asked: lE,
        refused: UE ? "webgl_holdback" : DE
      } : {
        source: pE,
        asked: lE,
        heldBack: UE,
        gpu: EE.gpu
      }
    }
    let xm = !1;
    async function Nm(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hm();
      if (null === EE) return null;
      const XE = await fm(mE);
      return xm = !("missing" in XE) && "webgpu" === XE.backend && "claim" === XE.source, "missing" in XE ? XE : {
        ...XE,
        load: EE[XE.backend]
      }
    }

    function Fm(EE, mE, XE) {
      var uE;
      return "webgpu" === EE.backend && (null !== (uE = uX(EE, mE, "indirectDraws", "off", "on")) && void 0 !== uE ? uE : wm(EE, XE))
    }

    function wm(EE, mE) {
      return "vega_webgpu_no_indirect" === EE.vegaArm || (!(null === EE.adapter || !(0, JE.u)(EE.adapter, mE) || "gen9_no_indirect" !== ME.b.intel_gen9_indirect_v1) || (!(null === EE.adapter || !(0, JE.s)(EE.adapter, mE)) || null))
    }
    async function Gm(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hm().gpu,
        uE = arguments.length > 3 ? arguments[3] : void 0;
      const OE = Fm(EE, mE, uE);
      if (null !== OE) return OE;
      if (null === XE) return !1;
      try {
        var pE;
        const EE = await (0, sE.j)(XE.requestAdapter({
          powerPreference: "low-power"
        }).then((async EE => (null !== EE && await (0, QE.g)(EE), EE))), eX, `the low-power requestAdapter didn't settle in ${eX/1e3} s`);
        return (0, JE.s)(null !== (pE = null === EE || void 0 === EE ? void 0 : EE.info) && void 0 !== pE ? pE : {}, uE)
      } catch (lE) {
        return lE instanceof sE.f
      }
    }

    function nm(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, LE.pageOperatingSystem)();
      if ("webgpu" !== EE.backend) return !1;
      const OE = uX(EE, mE, "terrainFetch", "texture", "storage");
      return null !== OE ? OE : null !== EE.adapter && ((0, JE.m)(EE.adapter, XE) || (0, JE.k)(EE.adapter, uE))
    }

    function Vm(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LE.pageOperatingSystem)();
      if ("webgpu" !== EE.backend) return !1;
      const uE = uX(EE, mE, "terrainSlots", "offset", "instance");
      return null !== uE ? uE : null !== EE.adapter && null !== XE && (0, JE.g)(EE.adapter, XE)
    }

    function Ym(EE, mE) {
      if ("webgpu" !== EE.backend) return !1;
      const XE = uX(EE, mE, "skyOrder", "early", "last");
      return null !== XE ? XE : null !== EE.adapter && (0, lE.h)(EE.adapter.vendor, EE.adapter.architecture) === Dm
    }
    const km = new Set(["android", "chrome_os", "linux"]);

    function rm(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LE.pageOperatingSystem)();
      if ("webgpu" !== EE.backend) return !1;
      const uE = uX(EE, mE, "uploadCopies", "off", "on");
      return null !== uE ? uE : !("compatibility_mode" !== EE.reason || null === XE || !km.has(XE)) || null !== EE.adapter && "powervr_rogue" === (0, lE.h)(EE.adapter.vendor, EE.adapter.architecture)
    }

    function Zm(EE, mE, XE) {
      if ("webgpu" !== EE.backend) return !1;
      const uE = uX(EE, mE, "sceneDepth", "off", "on");
      return null !== uE ? uE : null !== EE.adapter && (0, JE.o)(EE.adapter, XE)
    }

    function dm(EE, mE) {
      return "webgl" === EE.backend || "webgl1" === EE.backend ? uX(EE, mE, "instancedTerrain", "1", "0") : null
    }

    function am(EE, mE, XE) {
      var uE;
      return "webgl" !== EE.backend ? null : null !== (uE = uX(EE, mE, "lifeformFold", "1", "0")) && void 0 !== uE ? uE : !XE && null
    }

    function tm(EE, mE) {
      if ("webgl" === EE.backend) {
        var XE;
        const uE = !0 === uX(EE, mE, "glFenceTrim", "on", "off"),
          OE = !0 === uX(EE, mE, "constantArrays", "on", "off"),
          pE = null !== (XE = uX(EE, mE, "particleRecords", "inst", "tex")) && void 0 !== XE ? XE : "inst" === ME.b.infernal_records_inst_v1;
        return (uE ? KE.d : 0) | (OE ? KE.c : 0) | (pE ? KE.f : 0)
      }
      if ("webgpu" === EE.backend) {
        return (!0 === uX(EE, mE, "gpuWorkDoneTrim", "on", "off") ? KE.e : 0) | ("vega_webgpu_pacing" === EE.vegaArm ? KE.h : 0)
      }
      return 0
    }

    function EX(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LE.pageOperatingSystem)();
      if ("webgl" !== EE.backend) return 0;
      const uE = uX(EE, mE, "vaoPool", "1", "0");
      if (!(null !== uE && void 0 !== uE ? uE : "ios" === XE)) return 0;
      const OE = !0 === uX(EE, mE, "vaoPoolSize", "256", "64");
      return KE.n | (OE ? KE.k : 0)
    }

    function mX(EE, mE) {
      return "webgpu" !== EE.backend || mE && (null === EE.adapter || !(0, oE.R)(EE.adapter))
    }

    function XX(EE, mE, XE, uE) {
      const OE = new URLSearchParams(mE).get(XE),
        pE = null !== OE && void 0 !== OE ? OE : null === EE ? null : (0, qE.g)(XE);
      return null !== pE && uE(pE) ? (xm ||= null === OE && "webgpu" === (null === EE || void 0 === EE ? void 0 : EE.backend), pE) : null
    }

    function uX(EE, mE, XE, uE, OE) {
      const pE = XX(EE, mE, XE, (EE => EE === uE || EE === OE));
      return null === pE ? null : pE === uE
    }

    function OX(EE) {
      return null !== EE && "missing" in EE
    }

    function pX(EE) {
      return 1 === EE.missing.length && EE.missing[0] === Xm
    }

    function lX(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !qX(),
        XE = arguments.length > 2 ? arguments[2] : void 0;
      return mE ? function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UE.e,
          XE = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const uE = "start_failed" === EE || "pipeline_failed" === EE,
            OE = (0, Em.j)(EE, XE),
            pE = mE.turnOffWebGpuAfterDeviceLoss(uE ? "visible" : (0, oE.k)((0, AE.j)()), uE, OE);
          return xm && (0, qE.v)("webgpuLoss"), mE.isWebGpuOffAfterLoss() && "webgpu" === Rm(PE.f.getItem(IE.f)) && PE.f.removeItem(IE.f), (0, DE.k)("webgpuloss") && (0, CE.d)((mE => {
            var XE;
            mE.noteWebGpuLoss("wasm", pE ? EE : `${EE}, which storage didn't keep`, null !== (XE = OE.message) && void 0 !== XE ? XE : null)
          })), pE
        } catch {
          return !1
        }
      }(EE, UE.e, XE) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const UX = "framePacing";

    function DX(EE, mE) {
      const XE = XX("webgpu" === (null === mE || void 0 === mE ? void 0 : mE.backend) ? mE : null, EE, UX, (EE => /^\d{1,9}$/.test(EE)));
      return null !== XE ? Number(XE) : "webgpu" === (null === mE || void 0 === mE ? void 0 : mE.backend) && "vega_webgpu_pacing" === mE.vegaArm ? Pm : void 0
    }

    function qX() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Rm(new URLSearchParams(EE).get(IE.c))
      } catch {
        return !1
      }
    }

    function CX(EE) {
      return !!IX(EE) || EE instanceof Error && !(EE instanceof WebAssembly.RuntimeError) && EE.message.startsWith(`${SE.E.RenderSurfaceUnusable}:`)
    }

    function IX(EE) {
      const {
        name: mE,
        message: XE
      } = null !== EE && void 0 !== EE ? EE : {};
      return "InvalidStateError" === mE && "string" === typeof XE && XE.startsWith("GPUDevice.")
    }

    function cX(EE) {
      const mE = EE;
      return "function" === typeof mE.M_ && "function" === typeof mE.J_ ? mE : null
    }

    function LX(EE) {
      return "function" === typeof EE.hL ? EE : null
    }
    const MX = "openRenderer";
    const eX = 5e3,
      AX = 15e3;
    async function PX(EE, mE, XE, uE, OE, pE) {
      const lE = () => (0, sE.j)(function(EE, mE, XE, uE, OE, pE) {
          const lE = (0, RE.f)(EE, mE, (() => EE.hL(XE, uE, OE, pE.indirectHangs, pE.storagePullBreaks, pE.splitPassBreaks, pE.earlySky, pE.instancedTerrain, pE.cellLight, pE.framesAhead, pE.webGpuRestores, pE.bufferCopiesCrash, pE.khrWarmLinks, pE.heldFrames, pE.lifeformFold, pE.underwaterTwins, pE.khrWarmGate, pE.iosWebKit15, pE.firstInstanceBreaks, pE.ios15SerialLinks))),
            {
              firstVertex: UE
            } = pE;
          return void 0 === UE ? lE : lE.then((EE => ((0, fE.b)(XE, UE), EE)))
        }(EE, mE, XE, uE, OE, pE), AX, `${SE.E.RenderSurfaceUnusable}: the renderer didn't open in ${AX/1e3} s`, JX),
        UE = new BE.d(XE);
      try {
        return await lE()
      } catch (DE) {
        if (!(0, BE.g)(DE)) throw DE;
        const EE = await UE.waitForRestore();
        if ("restored" !== EE) throw DE.message += "not_restored" === EE ? `; not restored in ${BE.b/1e3} s` : "; no loss event", DE;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await lE()
      } finally {
        UE.stop()
      }
    }
    async function oX(EE, mE, XE, uE, OE, pE) {
      if ("function" !== typeof EE.vEE) throw new Error("this core has no set_renderer");
      const lE = await PX(mE, MX, XE, OE, uE, pE);
      try {
        EE.vEE(lE)
      } catch (UE) {
        throw JX(lE), UE
      }
    }

    function JX(EE) {
      try {
        EE.free()
      } catch {}
    }
  },
  41275: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = {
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
  41317: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      c: () => PE,
      d: () => UE
    });
    var uE = XE(7630),
      OE = XE(5735),
      pE = XE(1120),
      lE = XE(5801);

    function UE() {
      return (0, OE.j)() || (0, lE.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, pE.h)() ? "low" : "classic"
    }
    const DE = {
        classic: 0,
        low: 1
      },
      qE = 0,
      CE = 1,
      IE = 2,
      cE = 3,
      LE = {
        [CE]: "another build's",
        [IE]: "altered",
        [cE]: "not a look's file"
      },
      ME = {};

    function eE(EE) {
      const mE = ME[EE] ??= ("low" === EE ? XE.e(46).then((() => XE.t(44757, 17))) : XE.e(45).then((() => XE.t(44766, 17)))).then((EE => {
        let {
          default: mE
        } = EE;
        return mE
      }));
      return mE.catch((() => {
        ME[EE] === mE && delete ME[EE]
      })), mE
    }
    class AE {
      constructor(EE) {
        this.module = EE, this.loading = {}
      }
      rT() {
        return this.module.rT()
      }
      loaded(EE) {
        return this.module.zmE(DE[EE])
      }
      ensure(EE) {
        if (this.loaded(EE)) return Promise.resolve();
        const mE = this.loading[EE] ??= eE(EE).then((mE => {
          var XE;
          const OE = this.module.QmE(DE[EE], mE);
          if (OE !== qE) throw OE === IE && (0, uE.m)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${EE} look's file was refused (${null!==(XE=LE[OE])&&void 0!==XE?XE:OE})`)
        }));
        return mE.catch((() => {
          this.loading[EE] === mE && delete this.loading[EE]
        })), mE
      }
    }

    function PE(EE) {
      const mE = EE;
      return "function" !== typeof mE.QmE || "function" !== typeof mE.zmE ? null : new AE(mE)
    }
  },
  41288: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      d: () => lE,
      g: () => OE,
      k: () => pE
    });
    const uE = 1e4;

    function OE(EE) {
      return EE instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(EE.message)
    }

    function pE(EE) {
      return EE instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(EE.message)
    }
    class lE {
      constructor(EE) {
        var mE, XE;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = EE => {
          var mE;
          EE.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (mE = this.wake) || void 0 === mE || mE.call(this)
        }, this.onRestored = () => {
          var EE;
          this.restoredSeen = !0, null === (EE = this.wake) || void 0 === EE || EE.call(this)
        };
        const uE = EE;
        this.target = "function" === typeof(null === uE || void 0 === uE ? void 0 : uE.addEventListener) && "function" === typeof uE.removeEventListener ? uE : null, null === (mE = this.target) || void 0 === mE || mE.addEventListener("webglcontextlost", this.onLost), null === (XE = this.target) || void 0 === XE || XE.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const EE = Date.now();
        return new Promise((mE => {
          let XE = null;
          const OE = EE => {
              this.wake = null, null !== XE && clearTimeout(XE), mE(EE)
            },
            pE = () => {
              if (this.restoredSeen) return void OE("restored");
              null !== XE && clearTimeout(XE);
              const mE = Date.now() - EE,
                lE = this.lossSeen ? uE : 1e3;
              mE >= lE ? OE(this.lossSeen ? "not_restored" : "no_loss_event") : XE = setTimeout(pE, lE - mE)
            };
          this.wake = pE, pE()
        }))
      }
      stop() {
        var EE, mE;
        this.wake = null, null === (EE = this.target) || void 0 === EE || EE.removeEventListener("webglcontextlost", this.onLost), null === (mE = this.target) || void 0 === mE || mE.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41296: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      d: () => DE,
      e: () => qE,
      f: () => ME,
      h: () => LE,
      k: () => cE,
      n: () => IE,
      p: () => AE,
      t: () => eE
    });
    var uE = XE(831),
      OE = XE(129);
    const pE = 1,
      lE = 2,
      UE = 3,
      DE = 4,
      qE = 8,
      CE = 16,
      IE = 32,
      cE = 64,
      LE = 128,
      ME = 512;

    function eE(EE, mE) {
      return 0 === mE ? EE : (null !== EE && void 0 !== EE ? EE : 0) | mE
    }

    function AE(EE) {
      var mE;
      const XE = (0, OE.pageOperatingSystem)();
      return null !== (mE = function(EE, mE, XE, uE) {
        if ("android" === mE && !XE) return "flush" === uE ? "webgl" === EE ? pE : void 0 : "pause_compiles" !== uE || "webgl" !== EE && "webgpu" !== EE ? void 0 : lE
      }(EE, XE, (0, OE.isMobileApp)(), uE.b.android_held_frames_v1)) && void 0 !== mE ? mE : function(EE, mE, XE) {
        return "windows" !== mE || "webgl" !== EE && "webgpu" !== EE || "capped" !== XE ? void 0 : UE
      }(EE, XE, uE.b.cpu_warm_links_v1)
    }
  },
  41261: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => Um,
      g: () => Em,
      j: () => Lm,
      k: () => dE,
      o: () => em,
      r: () => Im,
      s: () => ZE,
      w: () => tE,
      A: () => kE,
      C: () => um,
      D: () => pm,
      H: () => bm,
      J: () => ym,
      M: () => Cm,
      N: () => mm,
      Q: () => Dm,
      U: () => hm,
      X: () => Hm,
      Z: () => qm,
      $: () => Am,
      bb: () => cm,
      db: () => lm,
      fb: () => jm
    });
    var uE = XE(170),
      OE = XE(25),
      pE = XE(6586),
      lE = XE(129),
      UE = XE(817),
      DE = XE(5932),
      qE = XE(2510),
      CE = XE(1052),
      IE = XE(1048),
      cE = XE(51),
      LE = XE(2503),
      ME = XE(1040),
      eE = XE(41268),
      AE = XE(41317),
      PE = XE(41290),
      oE = XE(41325),
      JE = XE(41296),
      TE = XE(831),
      yE = XE(41348);
    const bE = 1,
      HE = new Set(["intel_gen7_8", "intel_gen9"]),
      hE = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      jE = HE;

    function zE(EE) {
      return function(EE, mE, XE, uE) {
        if ("webgl" !== EE || "windows" !== mE) return;
        const OE = uE();
        return null !== OE && (HE.has(OE) || hE.has(OE) && "capped" === XE) ? bE : void 0
      }(EE.backend, (0, lE.pageOperatingSystem)(), TE.b.khr_warm_links_v1, (() => (0, yE.c)(EE)))
    }

    function QE(EE) {
      return function(EE, mE, XE) {
        if ("android" === mE) return !1;
        if ("webgl" !== EE || "windows" !== mE) return;
        const uE = XE();
        return (null === uE || !jE.has(uE)) && void 0
      }(EE.backend, (0, lE.pageOperatingSystem)(), (() => (0, yE.c)(EE)))
    }
    var SE = XE(41351),
      iE = (XE(41396), XE(41515)),
      sE = XE(974),
      RE = XE(981),
      BE = XE(848),
      fE = XE(911);
    const KE = new Set(["windows", "macos", "chrome_os"]);

    function gE() {
      const EE = (0, lE.getOperatingSystem)();
      if ((0, lE.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === EE ? "ios" : "other",
        os: EE
      };
      if (!(0, lE.isBlink)() || !KE.has(EE)) return null;
      const mE = (0, UE.p)();
      if (!mE || "none" !== (0, fE.b)(mE)) return null;
      const XE = (0, RE.l)(mE.vendor, mE.renderer),
        uE = (0, sE.p)("");
      return "unknown" === XE || "other" === XE || null === uE ? null : {
        vendor: (0, lE.normaliseGpuVendor)(mE.vendor),
        family: XE,
        gpuClass: uE,
        os: EE
      }
    }

    function WE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, eE.m)(),
          override: () => (0, eE.T)(!1)
        },
        mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gE;
      try {
        const XE = mE();
        if (null === XE) return !1;
        const uE = (0, eE.Rb)(EE);
        if (!("gpu" in uE) || uE.heldBack && (!EE.windows() || !(0, eE.t)(XE.family))) return !1;
        if ("windows" === XE.os && "qualcomm" === XE.vendor && void 0 === (0, eE.n)(EE, uE)) return !1;
        const OE = "windows" === XE.os && "intel_gen9" === XE.family,
          pE = {
            intelGen9: OE,
            webGlArm: OE ? null : (0, eE.r)(XE.gpuClass, XE.family, BE.siteUsed),
            webGlDefaultFamily: (0, eE.Ib)(XE.os, XE.family)
          };
        return null === (0, eE.p)(uE.source, pE, EE)
      } catch (XE) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", XE), !1
      }
    }
    var xE = XE(41378),
      NE = XE(2280),
      FE = XE(1074);

    function wE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (EE) {
        case "override":
          return `override:${null!==mE&&void 0!==mE?mE:"unknown"}`;
        case "setting":
          return `setting:${(0,FE.g)(!1,XE)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return EE;
        default:
          return EE
      }
    }
    var GE = XE(41301);
    const vE = "wasmJoinBuild";
    let nE = null,
      VE = null,
      YE = null;

    function kE(EE) {
      YE = EE
    }
    let rE = !1;

    function ZE() {
      rE = !0
    }

    function dE() {
      return rE
    }
    let aE = !1;

    function tE() {
      aE = !0
    }

    function Em() {
      return aE
    }

    function mm() {
      return YE
    }
    let Xm = null;

    function um(EE) {
      Xm = EE, (0, CE.e)(EE), LE.d.noteOpened()
    }
    const Om = "wasmClientRenderLost";

    function pm() {
      cE.j.setItem(Om, !0)
    }

    function lm() {
      return !0 === cE.j.getItem(Om)
    }

    function Um() {
      Xm = null
    }

    function Dm() {
      return Xm
    }

    function qm() {
      if (null === nE) {
        cE.f.removeItem("wasmLastPick"), cE.f.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, CE.n)(), nE = (0, ME.j)().then((() => (0, eE.K)(SE.f))).then((EE => (LE.d.notePick(EE, (0, lE.pageOperatingSystem)()), function(EE) {
          if (null !== EE && !("missing" in EE) && "not_requested" === EE.reason) try {
            (0, NE.g)({
              id: "device.webgpu_not_requested",
              value: wE(EE.source, (0, eE.Q)())
            })
          } catch (mE) {
            console.error("Failed to report device.webgpu_not_requested", mE)
          }
        }(EE), XE.e(348).then((() => XE(44749))).then((EE => {
          let {
            scheduleWebGpuOffReset: mE
          } = EE;
          mE()
        }), (EE => {
          console.warn("The WebGPU setting's off reset didn't load", EE)
        })), null === EE || (0, eE.x)(EE) || (VE = iE.e[EE.backend], OE.e.followGameGpu("webgpu" === EE.backend ? EE.adapter : null), "webgpu" === EE.backend && (0, xE.e)()), EE)))
      }
      return nE
    }

    function Cm() {
      return VE
    }

    function Im(EE) {
      return EE ? EE.load() : Promise.resolve().then((function() {
        var EE = new Error("Cannot find module '@bloxd/wasm/client'");
        throw EE.code = "MODULE_NOT_FOUND", EE
      })).then((EE => EE.bloxdWasmClient))
    }

    function cm(EE) {
      cE.f.setItem(vE, EE)
    }

    function Lm() {
      return null !== cE.f.getItem(vE)
    }

    function Mm(EE, mE) {
      const XE = cE.f.getItem(vE);
      return null === XE ? function(EE) {
        if (!1 === (0, UE.n)()) return "webgl1";
        if (void 0 !== (0, uE.e)(EE, "webgpu") && WE()) return "webgpu";
        return function() {
          try {
            return (0, eE.Mb)((0, lE.getOperatingSystem)(), UE.j)
          } catch (EE) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", EE), !1
          }
        }() ? "webgl1" : "webgl"
      }(EE) : "none" === XE ? null : "string" === typeof XE && void 0 !== (0, uE.e)(EE, XE) ? XE : (mE && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(XE)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function em() {
      if (null === SE.f) return Im(null);
      const EE = Mm(SE.f, !0);
      return "webgl" === EE && (0, AE.b)((0, AE.d)()).catch((() => {})), null === EE ? null : SE.f[EE]()
    }

    function Am() {
      if (null !== nE || null === SE.f) return;
      const EE = Mm(SE.f, !1);
      ("webgl" === EE || "webgpu" === EE && (0, UE.m)()) && (0, GE.e)()
    }
    let Pm = null,
      om = null,
      Jm = null,
      Tm = null;

    function ym() {
      return Pm ??= qm().then((async EE => {
        const mE = null !== EE && !(0, eE.x)(EE),
          XE = mE ? zE(EE) : void 0,
          uE = mE && (0, qE.e)(),
          OE = {
            indirectHangs: mE && await (0, eE.fb)(EE, window.location.search),
            storagePullBreaks: mE && (0, eE.rb)(EE, window.location.search),
            firstInstanceBreaks: mE && (0, eE.bb)(EE, window.location.search),
            splitPassBreaks: mE && (0, eE.qb)(EE, window.location.search),
            earlySky: mE && (0, eE._)(EE, window.location.search),
            instancedTerrain: mE ? (0, eE.hb)(EE, window.location.search) : null,
            cellLight: mE && await (0, pE.h)("cellLight"),
            framesAhead: (0, eE.q)(window.location.search, mE ? EE : null),
            webGpuRestores: !mE || (0, eE.yb)(EE, (0, oE.c)()),
            bufferCopiesCrash: mE && (0, eE.X)(EE, window.location.search),
            firstVertex: mE ? (0, PE.d)(EE.backend, window.location.search) : void 0,
            khrWarmLinks: XE,
            khrWarmGate: (lE = XE, function(EE, mE) {
              return (void 0 === EE || "gate_off" !== mE) && void 0
            }(lE, TE.b.khr_warm_gate_v1)),
            underwaterTwins: mE ? QE(EE) : void 0,
            heldFrames: mE ? (0, JE.t)((0, JE.p)(EE.backend), (0, eE.mb)(EE, window.location.search) | (0, eE.vb)(EE, window.location.search)) : void 0,
            lifeformFold: mE ? (0, eE.kb)(EE, window.location.search, uE) : null,
            iosWebKit15: mE ? uE : void 0,
            ios15SerialLinks: uE ? (0, DE.j)() : void 0
          };
        var lE;
        return om = OE.indirectHangs, Jm = !OE.webGpuRestores, Tm = mE && "webgpu" === EE.backend && null !== EE.adapter && (0, IE.R)(EE.adapter), OE
      })), Pm
    }

    function bm() {
      return om
    }

    function Hm() {
      return Jm
    }

    function hm() {
      return Tm
    }
    async function jm() {
      const EE = null === nE ? null : await nE;
      return null !== EE && (0, eE.x)(EE) && (nE = null, Pm = null, om = null, Jm = null), qm()
    }
  },
  41290: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      d: () => pE
    });
    var uE = XE(981);
    const OE = "provokingVertex";

    function pE(EE, mE) {
      if ("webgl" !== EE) return;
      const XE = new URLSearchParams(mE).get(OE);
      return "first" === XE || "last" !== XE && null
    }
    const lE = new WeakSet;

    function UE(EE, mE) {
      var XE, OE;
      let pE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (XE = null === (OE = globalThis.navigator) || void 0 === OE ? void 0 : OE.userAgent) && void 0 !== XE ? XE : "";
      try {
        !1 === mE || lE.has(EE) || (lE.add(EE), EE.addEventListener("webglcontextrestored", (() => {
          UE(EE, mE, pE)
        })));
        const XE = EE.getContext("webgl2");
        if (null === XE || XE.isContextLost()) return !1;
        if (!(null !== mE && void 0 !== mE ? mE : function(EE, mE) {
            var XE, OE;
            const pE = EE.getExtension("WEBGL_debug_renderer_info");
            if (null === pE) return !1;
            return function(EE, mE, XE) {
              return XE.includes("Windows") && "adreno_6" === (0, uE.l)(EE, mE)
            }(String(null !== (XE = EE.getParameter(pE.UNMASKED_VENDOR_WEBGL)) && void 0 !== XE ? XE : ""), String(null !== (OE = EE.getParameter(pE.UNMASKED_RENDERER_WEBGL)) && void 0 !== OE ? OE : ""), mE)
          }(XE, pE))) return !1;
        const OE = XE.getExtension("WEBGL_provoking_vertex");
        return null !== OE && (OE.provokingVertexWEBGL(OE.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (DE) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", DE), !1
      }
    }
  },
  41308: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qE,
      i: () => UE,
      j: () => CE,
      n: () => lE
    });
    var uE = XE(1056),
      OE = XE(1065);
    let pE;

    function lE(EE) {
      var mE;
      const XE = pE;
      return pE = void 0, null !== (mE = DE(EE)) && void 0 !== mE ? mE : XE
    }

    function UE(EE) {
      let mE;
      try {
        mE = DE(EE), void 0 !== mE && (pE = mE, (0, OE.g)((0, uE.t)(mE.reason, mE.message)))
      } catch (XE) {
        console.warn("Couldn't keep the WebGPU loss's cause", XE)
      }
      return mE
    }

    function DE(EE) {
      var mE;
      const XE = null === EE || void 0 === EE || null === (mE = EE.Q_) || void 0 === mE ? void 0 : mE.call(EE),
        uE = null === EE || void 0 === EE ? void 0 : EE.j_();
      if (void 0 === uE) return;
      const OE = new Error(uE);
      return void 0 !== XE && (OE.reason = XE), OE
    }

    function qE(EE) {
      return EE instanceof Error ? EE : void 0
    }

    function CE(EE, mE) {
      return "lost" !== EE && "frames_refused" !== EE ? {} : (0, uE.t)("frames_refused" === EE ? EE : null === mE || void 0 === mE ? void 0 : mE.reason, null === mE || void 0 === mE ? void 0 : mE.message)
    }
  },
  41351: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      f: () => pE
    });
    var uE = XE(41354);
    const OE = new WeakSet;
    const pE = {
        webgpu: async () => (function() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === EE || OE.has(EE.prototype)) return;
          OE.add(EE.prototype);
          const mE = EE.prototype.requestDevice;
          EE.prototype.requestDevice = function(EE) {
            var XE;
            const OE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.requiredLimits) && void 0 !== XE ? XE : {},
              pE = Object.keys(OE).filter((EE => !(EE in this.limits)));
            if (0 === pE.length) return mE.call(this, EE);
            const lE = Object.fromEntries(Object.entries(OE).filter((EE => {
              let [mE] = EE;
              return mE in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${pE.join(", ")}`), (0, uE.reportDroppedRequiredLimits)(pE), mE.call(this, {
              ...EE,
              requiredLimits: lE
            })
          }
        }(), (await XE.e(7).then((() => XE(44774)))).bloxdWasmWebgpu),
        webgl: async () => (await XE.e(5).then((() => XE(44785)))).bloxdWasmWebgl,
        webgl1: async () => (await XE.e(6).then((() => XE(44796)))).bloxdWasmWebgl1
      },
      lE = async () => (await XE.e(4).then((() => XE(44809)))).compileAnimationPackInWasm
  },
  41348: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => qE
    });
    var uE = XE(981),
      OE = XE(129),
      pE = XE(817);
    const lE = new Set(["android", "ios"]);
    let UE = null;

    function DE() {
      return UE ??= function() {
        let EE = null;
        try {
          var mE, XE, OE;
          const lE = document.createElement("canvas"),
            UE = {
              powerPreference: pE.b
            };
          if (EE = null !== (mE = lE.getContext("webgl2", UE)) && void 0 !== mE ? mE : lE.getContext("webgl", UE), !EE) return null;
          const DE = EE.getExtension("WEBGL_debug_renderer_info");
          if (!DE) return "unknown";
          const qE = String(null !== (XE = EE.getParameter(DE.UNMASKED_RENDERER_WEBGL)) && void 0 !== XE ? XE : "");
          return "" === qE ? "unknown" : (0, uE.l)(String(null !== (OE = EE.getParameter(DE.UNMASKED_VENDOR_WEBGL)) && void 0 !== OE ? OE : ""), qE)
        } catch {
          return null
        } finally {
          try {
            var lE, UE;
            null === (lE = EE) || void 0 === lE || null === (UE = lE.getExtension("WEBGL_lose_context")) || void 0 === UE || UE.loseContext()
          } catch {}
        }
      }(), UE
    }

    function qE(EE) {
      const mE = (0, OE.pageOperatingSystem)();
      return null === mE ? null : function(EE, mE, XE) {
        const OE = "software_adapter" === EE.reason ? null : EE.adapter,
          pE = null === OE || "" === OE.vendor ? null : (0, uE.h)(OE.vendor, OE.architecture);
        return null !== pE && "other_intel" !== pE ? pE : lE.has(mE) ? null : XE()
      }(EE, mE, DE)
    }
  },
  38755: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      i: () => CE,
      l: () => qE
    });
    var uE = XE(981),
      OE = XE(129),
      pE = XE(812),
      lE = XE(1081);
    const UE = new Set;

    function DE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UE;
      if (lE.f) return;
      const mE = (0, OE.pageOperatingSystem)();
      if ("android" !== mE && "windows" !== mE) return;
      if ("windows" === mE) {
        if ((0, lE.b)("webgl_default")) return;
        return EE => "qualcomm" === (0, OE.normaliseGpuVendor)((0, pE.e)(EE).vendor)
      }
      const XE = (0, uE.u)();
      return null !== XE && EE.has(XE) ? EE => (0, uE.s)((0, pE.e)(EE).vendor, XE) : void 0
    }

    function qE(EE, mE) {
      return "override" === EE ? () => !0 : mE()
    }
    async function CE() {
      try {
        const EE = DE(),
          mE = navigator.gpu;
        if (void 0 === EE || void 0 === mE) return !1;
        const XE = await (0, pE.p)(mE, {
          seed: !1,
          compatibility: EE
        });
        return "string" !== typeof XE && XE.compatibility && !(0, pE.k)(XE.adapter)
      } catch (EE) {
        return console.error("WebGPU compatibility-mode adapter request failed.", EE), !1
      }
    }
  },
  41301: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE,
      i: () => DE
    });
    var uE = XE(817);
    let OE = !1;

    function pE() {
      let EE = null;
      try {
        return EE = document.createElement("canvas").getContext("webgl2"), null !== EE
      } catch {
        return !1
      } finally {
        try {
          var mE, XE;
          null === (mE = EE) || void 0 === mE || null === (XE = mE.getExtension("WEBGL_lose_context")) || void 0 === XE || XE.loseContext()
        } catch {}
      }
    }

    function lE() {
      "hidden" === document.visibilityState && (OE = !1, document.removeEventListener("visibilitychange", lE))
    }

    function UE() {
      OE || "visible" !== document.visibilityState || !(0, uE.m)() && !pE() || (OE = !0, document.addEventListener("visibilitychange", lE))
    }

    function DE() {
      return OE || pE()
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);