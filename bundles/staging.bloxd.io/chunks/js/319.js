export const id = 319;
export const ids = [319];
export const modules = {
  42602: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      e: () => vC,
      i: () => gC,
      k: () => wC,
      m: () => yC,
      p: () => GC
    });
    class IC extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function wC(CC) {
      return CC instanceof RangeError && /call stack/i.test(CC.message) || CC instanceof Error && "InternalError" === CC.name && /recursion/i.test(CC.message)
    }
    const cC = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function gC(CC) {
      var FC;
      return CC instanceof WebAssembly.RuntimeError || CC instanceof IC || wC(CC) && cC.test(null !== (FC = CC.stack) && void 0 !== FC ? FC : "")
    }

    function yC(CC, FC) {
      if (gC(CC)) throw CC;
      console.error(FC, CC)
    }

    function kC(CC, FC, zC, wC, cC) {
      if (FC % wC !== 0 || FC + zC > CC.byteLength) throw new IC(`${cC}: ${zC} bytes at ${FC}, ${wC}-aligned, outside ${CC.byteLength} bytes of memory`)
    }

    function GC(CC, FC, zC, IC, wC) {
      return 0 === zC ? null : (kC(FC, zC, IC * CC.BYTES_PER_ELEMENT, CC.BYTES_PER_ELEMENT, wC), new CC(FC, zC, IC))
    }

    function vC(CC, FC, zC, IC, wC) {
      return 0 === FC ? null : (kC(CC, FC, zC, IC, wC), new DataView(CC, FC, zC))
    }
  },
  42475: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => Zz,
      e: () => NF,
      g: () => qz,
      j: () => uF,
      n: () => jF,
      r: () => sF,
      u: () => Wz,
      w: () => xF,
      x: () => bF,
      B: () => bz,
      C: () => Jz,
      G: () => fz,
      I: () => Rz,
      K: () => az,
      O: () => uz,
      P: () => oF,
      Q: () => LF,
      U: () => hF,
      X: () => qF,
      Z: () => yz,
      bb: () => cz,
      db: () => wz,
      eb: () => zz,
      hb: () => Gz,
      jb: () => vz,
      mb: () => xz,
      pb: () => pz,
      qb: () => nz,
      sb: () => kz,
      tb: () => Iz,
      xb: () => Mz,
      yb: () => Nz,
      zb: () => vF,
      Cb: () => pF,
      Eb: () => Sz,
      Fb: () => VF,
      Gb: () => OF,
      Kb: () => Vz,
      Nb: () => YF,
      Qb: () => Oz,
      Vb: () => MF,
      Tb: () => nF
    });
    var IC = zC(908),
      wC = zC(481),
      cC = zC(1028),
      gC = zC(1031),
      yC = zC(29),
      kC = zC(2370),
      GC = zC(1712),
      vC = zC(7805),
      pC = zC(1101),
      nC = zC(1092),
      MC = zC(6599),
      NC = zC(119),
      iC = zC(895),
      tC = zC(921),
      JC = zC(1088),
      fC = zC(53),
      UC = zC(1080),
      SC = zC(871),
      PC = zC(6839),
      WC = zC(7085),
      VC = zC(6591),
      aC = zC(1137),
      HC = zC(1152),
      RC = zC(1057),
      OC = zC(1066),
      bC = zC(886),
      xC = zC(884),
      ZC = zC(878),
      EC = zC(8710),
      QC = zC(42480),
      DC = zC(1229),
      uC = zC(42489),
      qC = zC(42491),
      dC = zC(42493),
      hC = zC(39923),
      TC = zC(42500),
      BC = zC(39951),
      XC = zC(42505);
    const mC = 64,
      LC = 5e3,
      lC = 8,
      eC = 4,
      sC = mC * eC,
      jC = [0, 0, 0, 255],
      KC = [{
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
      YC = 4,
      rC = [{
        x: 16,
        y: 16,
        color: KC[0].color
      }, {
        x: 48,
        y: 16,
        color: KC[1].color
      }, {
        x: 16,
        y: 48,
        color: KC[2].color
      }, {
        x: 48,
        y: 48,
        color: KC[3].color
      }, {
        x: 28,
        y: 28,
        color: KC[4].color
      }, {
        x: 35,
        y: 35,
        color: KC[4].color
      }, {
        x: 0,
        y: 0,
        color: jC
      }, {
        x: 63,
        y: 63,
        color: jC
      }, {
        x: 1,
        y: 32,
        color: jC
      }, {
        x: 32,
        y: 1,
        color: jC
      }, {
        x: 32,
        y: 62,
        color: jC
      }, {
        x: 62,
        y: 32,
        color: jC
      }],
      AC = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";

    function oC(CC) {
      return !(CC.length < sC * mC) && rC.every((FC => {
        let {
          x: zC,
          y: IC,
          color: wC
        } = FC;
        const cC = IC * sC + zC * eC;
        return wC.every(((FC, zC) => Math.abs(CC[cC + zC] - FC) <= lC))
      }))
    }
    async function CF(CC, FC) {
      const zC = "rgba8unorm";
      CC.pushErrorScope("validation");
      const IC = CC.createShaderModule({
          code: AC
        }),
        wC = CC.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: IC,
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
            module: IC,
            entryPoint: "fs",
            targets: [{
              format: zC
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        cC = (FC, zC) => {
          const IC = CC.createBuffer({
            size: zC.byteLength,
            usage: FC | GPUBufferUsage.COPY_DST
          });
          return CC.queue.writeBuffer(IC, 0, zC), IC
        },
        gC = cC(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        yC = cC(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        kC = cC(GPUBufferUsage.VERTEX, new Uint8Array(KC.flatMap((CC => {
          let {
            color: FC
          } = CC;
          return [...FC]
        })))),
        GC = cC(GPUBufferUsage.STORAGE, new Float32Array(KC.flatMap((CC => {
          let {
            rect: FC
          } = CC;
          return [...FC]
        })))),
        vC = CC.createBindGroup({
          layout: wC.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: GC
            }
          }]
        }),
        pC = CC => {
          CC.setPipeline(wC), CC.setBindGroup(0, vC), CC.setVertexBuffer(0, gC), CC.setVertexBuffer(1, kC), CC.setIndexBuffer(yC, "uint16")
        };
      let nC = null;
      if (FC) {
        const FC = CC.createRenderBundleEncoder({
          colorFormats: [zC],
          sampleCount: 4
        });
        pC(FC), FC.drawIndexedIndirect(cC(GPUBufferUsage.INDIRECT, new Uint32Array([6, YC, 0, 0, 0])), 0), nC = FC.finish()
      }
      const MC = [mC, mC],
        NC = CC.createTexture({
          size: MC,
          format: zC,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        iC = CC.createTexture({
          size: MC,
          format: zC,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        tC = CC.createBuffer({
          size: sC * mC,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        JC = CC.createCommandEncoder(),
        fC = JC.beginRenderPass({
          colorAttachments: [{
            view: NC.createView(),
            resolveTarget: iC.createView(),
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
      return pC(fC), null === nC ? fC.drawIndexed(6, YC) : (fC.executeBundles([nC]), pC(fC)), fC.drawIndexed(6, 1, 0, 0, YC), fC.end(), JC.copyTextureToBuffer({
        texture: iC
      }, {
        buffer: tC,
        bytesPerRow: sC
      }, MC), CC.queue.submit([JC.finish()]), null !== await CC.popErrorScope() ? "error" : (await tC.mapAsync(GPUMapMode.READ), new Uint8Array(tC.getMappedRange().slice(0)))
    }
    async function FF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LC,
        IC = null,
        wC = !1;
      const cC = async () => {
        const zC = await CC.requestAdapter({
          powerPreference: xC.b
        });
        if (null === zC) return "error";
        const cC = await zC.requestDevice();
        if (wC) return cC.destroy(), "timeout";
        IC = cC;
        const gC = IC.lost.then((() => "error")),
          yC = await Promise.race([CF(IC, FC), gC]);
        return "error" === yC ? "error" : oC(yC) ? "pass" : "misdraw"
      };
      try {
        return await (0, DC.p)(cC(), zC, `the old Intel draw check didn't settle in ${zC/1e3} s`)
      } catch (yC) {
        return yC instanceof DC.i ? (wC = !0, "timeout") : (console.warn("The old Intel draw check failed.", yC), "error")
      } finally {
        var gC;
        null === (gC = IC) || void 0 === gC || gC.destroy()
      }
    }
    const zF = "oldIntelDrawCheck";

    function IF() {
      try {
        return new URLSearchParams(window.location.search).has(zF)
      } catch {
        return !1
      }
    }
    async function wF(CC, FC) {
      const zC = navigator.gpu,
        IC = void 0 === zC ? "error" : await FF(zC, FC);
      return CC && (0, bC.D)(IC, FC), (0, bC.h)(IC), console.info(`Old Intel draw check: ${IC}.`), IC
    }
    var cF = zC(42513);
    const gF = "bloxd-webgpuOffAfterLoss",
      yF = "context:webgl",
      kF = "probe:threw";

    function GF(CC) {
      let FC, zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QC.d;
      try {
        FC = CC.getContext("webgl")
      } catch {
        FC = null
      }
      if (null === FC) return [yF];
      const IC = [];
      try {
        for (const wC of zC.extensions) null === FC.getExtension(wC) && IC.push(wC);
        for (const [wC, cC] of Object.entries(zC.limits)) {
          const CC = FC[wC],
            zC = "number" === typeof CC ? FC.getParameter(CC) : null;
          ("number" !== typeof zC || zC < cC) && IC.push(`limit:${wC}`)
        }
        const CC = FC.getShaderPrecisionFormat(FC.VERTEX_SHADER, FC.HIGH_FLOAT);
        (null === CC || CC.precision < zC.vertexHighFloatBits) && IC.push("precision:vertex_high_float")
      } catch {
        IC.push(kF)
      }
      try {
        var wC;
        null === (wC = FC.getExtension("WEBGL_lose_context")) || void 0 === wC || wC.loseContext()
      } catch {}
      return IC
    }

    function vF(CC) {
      return CC.includes("Web page caused context loss and was blocked")
    }

    function pF(CC) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(CC) || CC.includes("disabled by enterprise policy or commandline switch") || CC.includes("WebGL is currently disabled")
    }

    function nF() {
      const CC = document.createElement("canvas");
      let FC = "";
      CC.addEventListener("webglcontextcreationerror", (CC => {
        FC = CC.statusMessage
      }));
      try {
        var zC, IC;
        null === (zC = CC.getContext("webgl")) || void 0 === zC || null === (IC = zC.getExtension("WEBGL_lose_context")) || void 0 === IC || IC.loseContext()
      } catch (wC) {
        return String(wC)
      }
      return FC
    }

    function MF(CC) {
      let FC;
      try {
        FC = CC.getContext("webgl", {
          powerPreference: xC.b
        })
      } catch {
        FC = null
      }
      if (null === FC) return null;
      let zC = null;
      try {
        const CC = FC.getParameter(FC.MAX_TEXTURE_SIZE);
        zC = "number" === typeof CC && CC > 0 ? CC : null
      } catch {
        zC = null
      }
      try {
        var IC;
        null === (IC = FC.getExtension("WEBGL_lose_context")) || void 0 === IC || IC.loseContext()
      } catch {}
      return zC
    }
    const NF = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      iF = "mali_valhall",
      tF = "mali_bifrost",
      JF = "adreno_6",
      fF = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);

    function UF(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      return zC === tF && ("" === CC || (0, gC.o)(CC, tF)) ? tF : IC && null !== zC && (0, gC.o)(CC, zC) ? zC : (0, gC.f)(CC, FC)
    }
    const SF = new Set(["nvidia_pre_turing"]),
      PF = new Set(["intel_gen7_8"]),
      WF = new Set(["intel_gen11"]);

    function VF(CC, FC) {
      return PF.has(FC) || "chrome_os" === CC && WF.has(FC)
    }

    function aF(CC, FC, zC) {
      const IC = FC.architecture.toLowerCase(),
        wC = CC => "" === IC || CC.includes(IC);
      if ("windows" !== CC || "amd" !== (0, NC.normaliseGpuVendor)(FC.vendor) || ![...PC.d.values()].some(wC)) return !1;
      const gC = zC(),
        yC = null === gC ? void 0 : (0, cC.p)(gC.renderer),
        kC = void 0 === yC ? void 0 : PC.d.get(yC);
      return void 0 !== kC && wC(kC)
    }
    const HF = 2,
      RF = new Set(["powervr_rogue"]);

    function OF(CC, FC) {
      if ("chrome_os" !== CC) return !1;
      const zC = FC();
      return null !== zC && RF.has((0, gC.h)(zC.vendor, zC.renderer))
    }

    function bF(CC) {
      return SF.has(CC)
    }

    function xF(CC, FC, zC) {
      if ("android_qualcomm" === CC && FC === JF && "mobileAndroid" === zC) return "adreno6_webgl2";
      if (!NF.has(CC)) return null;
      if ("android_arm" === CC && FC === tF) return "bifrost_webgl2";
      if ("chromeos_intel" === CC) return "cros_intel_webgl2";
      const IC = "windows_intel_low" === CC ? fF.get(FC) : void 0;
      return void 0 !== IC ? IC : "android_arm" === CC && FC === iF && "mobileAndroid" !== zC ? "webgpu_default" : "webgl_default"
    }

    function ZF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return BF((() => {
        var zC, IC, wC, yC;
        const kC = null !== (zC = null === (IC = CC.info) || void 0 === IC ? void 0 : IC.vendor) && void 0 !== zC ? zC : "";
        return "windows" === (0, NC.getOperatingSystem)() && "" !== kC && "intel" !== (0, NC.normaliseGpuVendor)(kC) ? null : ((0, NC.seedGpuVendor)(kC), (0, HC.k)() ? "webgl_default" : xF((0, cC.j)(), UF(kC, null !== (wC = null === (yC = CC.info) || void 0 === yC ? void 0 : yC.architecture) && void 0 !== wC ? wC : "", (0, gC.s)(), FC), tC.siteUsed))
      }))
    }

    function EF(CC) {
      return BF((() => {
        var FC;
        let zC = !1,
          wC = null;
        const cC = aF(null !== (FC = (0, NC.pageOperatingSystem)()) && void 0 !== FC ? FC : "other", CC, (() => {
          var CC;
          return zC = !0, wC = null !== (CC = (0, xC.l)()) && void 0 !== CC ? CC : (0, xC.z)(), wC
        }));
        if ((0, PC.o)(cC, zC ? QF(cC, CC, wC) : "" === CC.vendor ? "unknown" : "other"), !cC) return null;
        const gC = iC.d.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== gC && IC.Nb.has(gC) ? "vega_webgl2" : gC
      }))
    }

    function QF(CC, FC, zC) {
      const IC = null === zC ? "unknown" : (0, PC.g)(zC.renderer);
      return CC || "other" === IC && null !== zC && DF(FC, zC) ? IC : "unknown"
    }

    function DF(CC, FC) {
      const zC = (0, gC.h)(FC.vendor, FC.renderer),
        IC = (0, gC.f)(CC.vendor, CC.architecture);
      return "amd_gcn" === zC && "amd_gcn" === IC ? /vega/i.test(FC.renderer) : "other_amd" === zC || ("other_amd" === IC ? (0, gC.o)("amd", zC) : zC === IC)
    }

    function uF() {
      var CC;
      return {
        gpu: null !== (CC = navigator.gpu) && void 0 !== CC ? CC : null,
        webgl2: XC.f,
        webgl1: () => GF(document.createElement("canvas")),
        webgl1First: () => XF((() => OF((0, NC.getOperatingSystem)(), xC.z))),
        offAfterLoss: CC => XF((() => CC ? (0, UC.J)() : yC.b.isWebGpuOffAfterLoss())),
        fewWasmMemories: OC.d,
        firefox148: RC.c,
        winOldChromium: () => aC.r,
        oldIntelDriver: CC => XF((() => (0, SC.i)(CC))),
        intelGen9: CC => XF((() => (0, SC.z)(CC))),
        storeIntelGen9Verdict: CC => {
          fC.k.setItem(SC.bb, CC)
        },
        gpuClassWebGlArm: ZF,
        storeGpuClassVerdict: CC => {
          fC.k.setItem(SC._, CC)
        },
        gpuClassOnWebGl: CC => (0, aC.c)(CC),
        webGlDefaultFamily: CC => {
          var FC;
          const zC = (0, gC.f)(CC.vendor, CC.architecture);
          return VF(null !== (FC = (0, NC.pageOperatingSystem)()) && void 0 !== FC ? FC : "other", zC) || "vega_webgl2" === EF(CC)
        },
        storeWebGlDefaultFamilyVerdict: CC => {
          fC.k.setItem(SC.nb, CC);
          const FC = XF((() => {
            const FC = (0, NC.pageOperatingSystem)();
            if ("chrome_os" !== FC && "windows" !== FC) return !1;
            const zC = fC.k.getItem(SC._);
            if ("windows" === FC && !VC.d.has(zC)) return !1;
            const IC = (0, xC.i)();
            return (0, VC.i)({
              gpuClass: (0, cC.j)(),
              webGpuSettingOn: !0 === fC.k.getItem(wC.Lc),
              classVerdict: zC,
              classVerdictOnWebGl: (0, aC.c)(zC),
              familyVerdictOnWebGl: CC,
              adapterFamily: null === IC ? null : (0, gC.f)(IC.vendor, IC.architecture)
            })
          }));
          (0, VC.j)(FC)
        },
        vegaWebGpuArm: EF,
        storeOldIntelSeen: bC.d,
        oldIntelDefault: bC.w,
        oldIntelDrawCheck: wF,
        drawsIndirect: (CC, FC) => !0 !== BF((() => FC ? Fz(CC) : Cz(CC, window.location.search))),
        oldIntelPassDirect: bC.k,
        drawCheckAsked: IF,
        override: () => {
          var CC, FC;
          const zC = TF();
          return dF ??= null !== (CC = null === zC || void 0 === zC ? void 0 : zC.from) && void 0 !== CC ? CC : null, null !== (FC = null === zC || void 0 === zC ? void 0 : zC.asked) && void 0 !== FC ? FC : null
        },
        claimed: () => {
          const CC = mF((0, GC.k)());
          return "webgpu" === CC && (0, HC.k)() ? null : CC
        },
        webGpuSetting: () => {
          if ((0, HC.k)()) return null;
          if ("setting" === (0, nC.h)()) return !1;
          const CC = fC.k.getItem(wC.Lc);
          return "boolean" === typeof CC ? CC : null
        },
        heldBack: () => aC.g,
        storeHoldbackSpared: CC => {
          fC.k.setItem(SC.W, CC)
        },
        intelGen9OnWebGl: () => aC.k,
        JN: () => XF((() => (0, MC.c)(NC.featureFlags.settings.canUseShaderPacks))),
        windows: () => XF((() => "windows" === (0, NC.getOperatingSystem)())),
        defaultCompatibility: BC.b
      }
    }

    function qF() {
      var CC, FC;
      return null !== (CC = null === (FC = TF(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === FC ? void 0 : FC.asked) && void 0 !== CC ? CC : null
    }
    let dF = null;

    function hF() {
      return dF
    }

    function TF() {
      let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, kC.o)("render") && "webgl1" === (0, kC.n)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const FC = [
        ["url", () => new URLSearchParams(window.location.search).get(pC.e)],
        ["key", () => fC.k.getItem(pC.f)],
        ["legacy", () => {
          const FC = localStorage.getItem(gF);
          return null !== FC && CC && localStorage.removeItem(gF), "1" === FC ? "webgl2" : null
        }]
      ];
      for (const [zC, IC] of FC) {
        let CC = null;
        try {
          CC = mF(IC())
        } catch {}
        if (null !== CC) return {
          asked: CC,
          from: zC
        }
      }
      return null
    }

    function BF(CC) {
      try {
        return CC()
      } catch {
        return null
      }
    }

    function XF(CC) {
      try {
        return CC()
      } catch {
        return !1
      }
    }

    function mF(CC) {
      return "lite" === CC ? "webgpu" : "webgl2" === CC || "babylon" === CC ? "webgl" : null
    }

    function LF(CC) {
      return "none" === CC || "compatibility_mode" === CC
    }
    async function lF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF();
      const FC = await eF(CC).finally(bC.z);
      if (LF(FC.reason)) return {
        backend: "webgpu",
        ...FC
      };
      const zC = "webgl1" === CC.override(),
        IC = "not_requested" === FC.reason && ("override" === FC.source || "claim" === FC.source),
        wC = !zC && !IC && CC.webgl1First();
      if (!zC && !wC && CC.webgl2()) return {
        backend: "webgl",
        ...FC
      };
      const cC = CC.webgl1();
      return 0 === cC.length ? {
        backend: "webgl1",
        ...FC
      } : wC && CC.webgl2() ? {
        backend: "webgl",
        ...FC
      } : {
        missing: cC
      }
    }
    async function eF(CC) {
      var FC, zC, IC, wC, cC, yC, kC, GC, vC, pC;
      const nC = YF(CC),
        {
          source: MC
        } = nC,
        NC = !nC.asked,
        iC = "gpu" in nC && nC.heldBack;
      let tC = {};
      const JC = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return iC && !LF(CC) ? {
          reason: "webgl_holdback",
          adapter: null,
          source: MC
        } : {
          reason: CC,
          adapter: FC,
          source: MC,
          ...tC
        }
      };
      if (!("gpu" in nC)) return JC(nC.refused);
      let fC;
      try {
        fC = await (0, DC.p)((0, ZC.k)(nC.gpu, {
          compatibility: jF(CC, nC)
        }), Qz, `requestAdapter didn't settle in ${Qz/1e3} s`)
      } catch {
        return JC("adapter_error")
      }
      if ("string" === typeof fC) return JC(fC);
      const {
        adapter: UC,
        compatibility: SC
      } = fC;
      SC && (tC = {
        featureLevel: "compatibility"
      });
      const PC = (0, ZC.c)(UC);
      if ((0, ZC.g)(UC)) return JC("software_adapter", PC);
      const WC = CC.windows() && bF((0, gC.f)(PC.vendor, PC.architecture));
      if (CC.storeHoldbackSpared(WC), iC && !WC) return JC("webgl_holdback");
      const VC = CC.intelGen9(UC);
      CC.storeIntelGen9Verdict(VC);
      const aC = VC ? null : CC.gpuClassWebGlArm(UC, SC);
      CC.storeGpuClassVerdict(null !== aC && void 0 !== aC && aC);
      const HC = CC.webGlDefaultFamily(PC);
      CC.storeWebGlDefaultFamilyVerdict(HC);
      const RC = CC.oldIntelDriver(UC);
      null === (FC = CC.storeOldIntelSeen) || void 0 === FC || FC.call(CC, RC);
      const OC = NC && RC ? null !== (zC = null === (IC = CC.oldIntelDefault) || void 0 === IC ? void 0 : IC.call(CC)) && void 0 !== zC ? zC : "webgl2" : null,
        xC = null === OC ? null : (0, bC.n)(OC);
      if (null !== xC) return JC(xC, PC);
      const EC = JC(null !== (wC = sF(MC, {
          intelGen9: VC,
          webGlArm: aC,
          webGlDefaultFamily: HC
        }, CC)) && void 0 !== wC ? wC : SC ? "compatibility_mode" : "none", PC),
        QC = LF(EC.reason),
        uC = QC && null !== (cC = null === (yC = CC.vegaWebGpuArm) || void 0 === yC ? void 0 : yC.call(CC, PC)) && void 0 !== cC ? cC : null,
        qC = null === uC || "vega_webgl2" === uC ? EC : {
          ...EC,
          vegaArm: uC
        },
        dC = {
          backend: "webgpu",
          ...qC
        },
        hC = !QC || "check" !== OC && "passed" !== OC ? null : null === (kC = null === (GC = CC.drawsIndirect) || void 0 === GC ? void 0 : GC.call(CC, dC, !0)) || void 0 === kC || kC,
        TC = "passed" === OC && !0 === hC && !0 === (null === (vC = CC.oldIntelPassDirect) || void 0 === vC ? void 0 : vC.call(CC)),
        BC = QC && ("check" === OC || TC);
      if (QC && (BC || !0 === (null === (pC = CC.drawCheckAsked) || void 0 === pC ? void 0 : pC.call(CC)))) {
        var XC, mC, LC, lC;
        const FC = null === (XC = BC ? hC : null === (mC = CC.drawsIndirect) || void 0 === mC ? void 0 : mC.call(CC, dC, !1)) || void 0 === XC || XC;
        if ("pass" !== (null !== (LC = await (null === (lC = CC.oldIntelDrawCheck) || void 0 === lC ? void 0 : lC.call(CC, BC, FC))) && void 0 !== LC ? LC : "error")) return JC("old_intel_selftest", PC)
      }
      return qC
    }

    function sF(CC, FC, zC) {
      let {
        intelGen9: IC,
        webGlArm: wC,
        webGlDefaultFamily: cC
      } = FC;
      return "default" !== CC ? null : IC && zC.intelGen9OnWebGl() ? "intel_gen9" : null !== wC && zC.gpuClassOnWebGl(wC) ? "gpu_class_webgl" : cC ? "gpu_wasm_arm" : null
    }

    function jF(CC, FC) {
      let {
        source: zC
      } = FC;
      return "pack" === zC || "claim" === zC ? void 0 : (0, BC.g)(zC, CC.defaultCompatibility)
    }

    function KF(CC) {
      return "override" === CC || "setting" === CC
    }

    function YF(CC) {
      const FC = CC.override(),
        zC = CC.webGpuSetting(),
        IC = null === FC && !0 !== zC && CC.JN(),
        wC = null !== FC || null !== zC || IC ? null : CC.claimed(),
        cC = null !== FC ? "override" : !0 === zC ? "setting" : IC ? "pack" : !1 === zC ? "setting" : null !== wC ? "claim" : "default",
        gC = KF(cC);
      if ("webgl" === FC || "webgl1" === FC || "webgl" === wC || "setting" === cC && !1 === zC) return {
        source: cC,
        asked: gC,
        refused: "not_requested"
      };
      if (!CC.gpu) return {
        source: cC,
        asked: gC,
        refused: "no_webgpu_api"
      };
      const yC = "default" === cC && CC.heldBack();
      if (yC && !CC.windows()) return {
        source: cC,
        asked: gC,
        refused: "webgl_holdback"
      };
      const kC = gC ? null : rF(CC, cC);
      return null !== kC ? {
        source: cC,
        asked: gC,
        refused: yC ? "webgl_holdback" : kC
      } : {
        source: cC,
        asked: gC,
        heldBack: yC,
        gpu: CC.gpu
      }
    }

    function rF(CC, FC) {
      return CC.offAfterLoss("pack" === FC) ? "off_after_loss" : CC.fewWasmMemories() ? "few_wasm_memories" : CC.firefox148() ? "firefox_148" : "default" === FC && CC.winOldChromium() ? "win_old_chromium" : null
    }
    let AF = !1;
    async function oF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF();
      if (null === CC) return null;
      const zC = await lF(FC);
      AF = !("missing" in zC) && "webgpu" === zC.backend && "claim" === zC.source, (0, WC.i)(!("missing" in zC) && "webgpu" === zC.backend);
      const IC = (0, xC.l)();
      return "missing" in zC || "webgpu" === zC.backend ? (0, PC.r)() : null !== IC && (0, PC.m)(IC.renderer), "missing" in zC ? zC : {
        ...zC,
        load: CC[zC.backend]
      }
    }

    function Cz(CC, FC, zC) {
      var IC;
      return "webgpu" === CC.backend && (null !== (IC = tz(CC, FC, "indirectDraws", "off", "on")) && void 0 !== IC ? IC : Fz(CC, zC))
    }

    function Fz(CC, FC) {
      return "vega_webgpu_no_indirect" === CC.vegaArm || (!(null === CC.adapter || !(0, SC.M)(CC.adapter, FC) || "gen9_no_indirect" !== iC.d.intel_gen9_indirect_v1) || (!(null === CC.adapter || !(0, SC.H)(CC.adapter, FC)) || null))
    }
    async function zz(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uF().gpu,
        IC = arguments.length > 3 ? arguments[3] : void 0;
      const wC = Cz(CC, FC, IC);
      if (null !== wC) return wC;
      if (null === zC || !(0, SC.J)(IC)) return !1;
      try {
        var cC;
        const CC = await (0, DC.p)(zC.requestAdapter({
          powerPreference: "low-power"
        }).then((async CC => (null !== CC && await (0, ZC.e)(CC), CC))), Qz, `the low-power requestAdapter didn't settle in ${Qz/1e3} s`);
        return (0, SC.H)(null !== (cC = null === CC || void 0 === CC ? void 0 : CC.info) && void 0 !== cC ? cC : {}, IC)
      } catch (gC) {
        return gC instanceof DC.i
      }
    }

    function Iz(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, NC.pageOperatingSystem)();
      if ("webgpu" !== CC.backend) return !1;
      const wC = tz(CC, FC, "terrainFetch", "texture", "storage");
      return null !== wC ? wC : null !== CC.adapter && ((0, SC.r)(CC.adapter, zC) || (0, SC.n)(CC.adapter, IC))
    }

    function wz(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, NC.pageOperatingSystem)();
      if ("webgpu" !== CC.backend) return !1;
      const IC = tz(CC, FC, "terrainSlots", "offset", "instance");
      return null !== IC ? IC : null !== CC.adapter && null !== zC && (0, SC.j)(CC.adapter, zC)
    }

    function cz(CC, FC) {
      if ("webgpu" !== CC.backend) return !1;
      const zC = tz(CC, FC, "skyOrder", "early", "last");
      return null !== zC ? zC : null !== CC.adapter && (0, gC.f)(CC.adapter.vendor, CC.adapter.architecture) === iF
    }
    const gz = new Set(["android", "chrome_os", "linux"]);

    function yz(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, NC.pageOperatingSystem)();
      if ("webgpu" !== CC.backend) return !1;
      const IC = tz(CC, FC, "uploadCopies", "off", "on");
      return null !== IC ? IC : !("compatibility_mode" !== CC.reason || null === zC || !gz.has(zC)) || null !== CC.adapter && "powervr_rogue" === (0, gC.f)(CC.adapter.vendor, CC.adapter.architecture)
    }

    function kz(CC, FC, zC) {
      if ("webgpu" !== CC.backend) return !1;
      const IC = tz(CC, FC, "sceneDepth", "off", "on");
      return null !== IC ? IC : null !== CC.adapter && (0, SC.v)(CC.adapter, zC)
    }

    function Gz(CC, FC) {
      return "webgl" === CC.backend || "webgl1" === CC.backend ? tz(CC, FC, "instancedTerrain", "1", "0") : null
    }

    function vz(CC, FC, zC) {
      var IC;
      return "webgl" !== CC.backend ? null : null !== (IC = tz(CC, FC, "lifeformFold", "1", "0")) && void 0 !== IC ? IC : !zC && null
    }

    function pz(CC, FC, zC) {
      if ("webgl" === CC.backend) {
        var IC;
        const zC = !0 === tz(CC, FC, "glFenceTrim", "on", "off"),
          wC = !0 === tz(CC, FC, "constantArrays", "on", "off"),
          cC = null !== (IC = tz(CC, FC, "particleRecords", "inst", "tex")) && void 0 !== IC ? IC : "inst" === iC.d.infernal_records_inst_v1;
        return (zC ? TC.g : 0) | (wC ? TC.d : 0) | (cC ? TC.l : 0)
      }
      if ("webgpu" === CC.backend) {
        return (!0 === tz(CC, FC, "gpuWorkDoneTrim", "on", "off") ? TC.i : 0) | (null !== CC.adapter && (0, SC.D)(CC.adapter, zC) ? TC.p : 0) | ("vega_webgpu_pacing" === CC.vegaArm ? TC.o : 0)
      }
      return 0
    }

    function nz(CC, FC) {
      if ("webgl1" !== CC.backend) return 0;
      const zC = tz(CC, FC, "slowLinks", "on", "off");
      return null === zC ? 0 : zC ? TC.s : TC.q
    }

    function Mz(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, NC.pageOperatingSystem)();
      if ("webgl" !== CC.backend) return 0;
      const IC = tz(CC, FC, "vaoPool", "1", "0");
      if (!(null !== IC && void 0 !== IC ? IC : "ios" === zC)) return 0;
      const wC = !0 === tz(CC, FC, "vaoPoolSize", "256", "64");
      return TC.u | (wC ? TC.t : 0)
    }

    function Nz(CC, FC) {
      return "webgpu" !== CC.backend || FC && (null === CC.adapter || !(0, UC.L)(CC.adapter))
    }

    function iz(CC, FC, zC, IC) {
      const wC = new URLSearchParams(FC).get(zC),
        cC = null !== wC && void 0 !== wC ? wC : null === CC ? null : (0, GC.h)(zC);
      return null !== cC && IC(cC) ? (AF ||= null === wC && "webgpu" === (null === CC || void 0 === CC ? void 0 : CC.backend), cC) : null
    }

    function tz(CC, FC, zC, IC, wC) {
      const cC = iz(CC, FC, zC, (CC => CC === IC || CC === wC));
      return null === cC ? null : cC === IC
    }

    function Jz(CC) {
      return null !== CC && "missing" in CC
    }

    function fz(CC) {
      return 1 === CC.missing.length && CC.missing[0] === yF
    }

    function Uz(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yC.b,
        zC = arguments.length > 2 ? arguments[2] : void 0;
      try {
        const IC = "start_failed" === CC || "pipeline_failed" === CC,
          wC = (0, cF.j)(CC, zC),
          cC = FC.turnOffWebGpuAfterDeviceLoss(IC ? "visible" : (0, UC.n)((0, JC.i)()), IC, wC);
        return AF && (0, GC.u)("webgpuLoss"), FC.isWebGpuOffAfterLoss() && "webgpu" === mF(fC.k.getItem(pC.f)) && fC.k.removeItem(pC.f), (0, kC.o)("webgpuloss") && (0, vC.b)((FC => {
          var zC;
          FC.noteWebGpuLoss(cC ? CC : `${CC}, which nothing kept`, null !== (zC = wC.message) && void 0 !== zC ? zC : null)
        })), cC
      } catch {
        return !1
      }
    }

    function Sz(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Vz(),
        zC = arguments.length > 2 ? arguments[2] : void 0;
      return FC ? Uz(CC, yC.b, zC) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
    }
    const Pz = "framePacing";

    function Wz(CC, FC) {
      const zC = iz("webgpu" === (null === FC || void 0 === FC ? void 0 : FC.backend) ? FC : null, CC, Pz, (CC => /^\d{1,9}$/.test(CC)));
      return null !== zC ? Number(zC) : "webgpu" === (null === FC || void 0 === FC ? void 0 : FC.backend) && "vega_webgpu_pacing" === FC.vegaArm ? HF : void 0
    }

    function Vz() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === mF(new URLSearchParams(CC).get(pC.e))
      } catch {
        return !1
      }
    }

    function az(CC) {
      return !!Rz(CC) || CC instanceof Error && !(CC instanceof WebAssembly.RuntimeError) && CC.message.startsWith(`${EC.G.RenderSurfaceUnusable}:`)
    }
    const Hz = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function Rz(CC) {
      const FC = CC instanceof uC.e ? CC.trap : CC,
        {
          name: zC,
          message: IC
        } = null !== FC && void 0 !== FC ? FC : {};
      return "InvalidStateError" === zC && "string" === typeof IC && (IC.startsWith("GPUDevice.") || Hz.test(IC))
    }

    function Oz(CC, FC) {
      return CC === Zz ? az(FC) ? "start_failed" : null : Rz(FC) ? "frames_refused" : null
    }

    function bz(CC) {
      const FC = CC;
      return "function" === typeof FC.aK && "function" === typeof FC.lK ? FC : null
    }

    function xz(CC) {
      return "function" === typeof CC.sN ? CC : null
    }
    const Zz = "openRenderer";

    function Ez(CC, FC, zC, IC, wC, cC) {
      const gC = (0, uC.f)(CC, FC, (() => CC.sN(zC, IC, wC, cC.indirectHangs, cC.storagePullBreaks, cC.splitPassBreaks, cC.earlySky, cC.instancedTerrain, cC.cellLight, cC.framesAhead, cC.webGpuRestores, cC.bufferCopiesCrash, cC.khrWarmLinks, cC.heldFrames, cC.lifeformFold, cC.underwaterTwins, cC.iosWebKit15, cC.firstInstanceBreaks, cC.ios15SerialLinks))),
        {
          firstVertex: yC
        } = cC,
        kC = void 0 !== CC.wFC;
      return void 0 !== yC || kC ? gC.then((CC => (void 0 !== yC && (0, dC.b)(zC, yC), kC && (0, hC.e)(zC), CC))) : gC
    }
    const Qz = 5e3,
      Dz = 15e3;
    async function uz(CC, FC, zC, IC, wC, cC) {
      const gC = () => (0, DC.p)(Ez(CC, FC, zC, IC, wC, cC), Dz, `${EC.G.RenderSurfaceUnusable}: the renderer didn't open in ${Dz/1e3} s`, dz),
        yC = new qC.f(zC);
      try {
        return await gC()
      } catch (kC) {
        if (!(0, qC.g)(kC)) throw kC;
        const CC = await yC.waitForRestore();
        if ("restored" !== CC) throw kC.message += "not_restored" === CC ? `; not restored in ${qC.c/1e3} s` : "; no loss event", kC;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await gC()
      } finally {
        yC.stop()
      }
    }
    async function qz(CC, FC, zC, IC, wC, cC) {
      if ("function" !== typeof CC.NCC) throw new Error("this core has no set_renderer");
      const gC = await uz(FC, Zz, zC, wC, IC, cC);
      try {
        CC.NCC(gC)
      } catch (yC) {
        throw dz(gC), yC
      }
    }

    function dz(CC) {
      try {
        CC.free()
      } catch {}
    }
  },
  42653: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      g: () => JC,
      h: () => iC,
      k: () => tC,
      l: () => nC,
      m: () => MC,
      n: () => vC,
      q: () => pC,
      r: () => NC
    });
    class IC extends Error {
      constructor(CC) {
        super(`the join's code did not load: ${CC instanceof Error?CC.message:String(CC)}`, {
          cause: CC
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === CC || void 0 === CC ? void 0 : CC.request
      }
    }
    let wC = null,
      cC = null,
      gC = null;
    const yC = [];
    let kC = null;

    function GC(CC, FC) {
      try {
        CC(FC)
      } catch (zC) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", zC)
      }
    }

    function vC() {
      return kC
    }

    function pC(CC) {
      null === kC ? yC.push(CC) : GC(CC, kC)
    }

    function nC(CC) {
      return wC ??= Promise.all([zC.e(103), zC.e(102), zC.e(140), zC.e(230), zC.e(107), zC.e(268), zC.e(311), zC.e(166), zC.e(294), zC.e(137), zC.e(315), zC.e(293), zC.e(351), zC.e(352), zC.e(113), zC.e(114), zC.e(170), zC.e(272), zC.e(60), zC.e(128), zC.e(353), zC.e(339), zC.e(325), zC.e(310), zC.e(193), zC.e(82)]).then((() => zC(46013))).then((FC => {
        FC.loadAudio(CC), kC = FC;
        for (const CC of yC.splice(0)) GC(CC, FC);
        return FC
      })).catch((CC => {
        throw wC = null, CC
      })), wC
    }
    async function MC(CC, FC) {
      try {
        const zC = await nC(CC);
        await zC.loadClientGame(FC)
      } catch (zC) {
        throw new IC(zC)
      }
    }

    function NC(CC, FC) {
      cC = {
        running: CC,
        shell: FC
      }
    }

    function iC() {
      return gC
    }
    async function tC(CC) {
      const FC = cC;
      if ((null === FC || void 0 === FC ? void 0 : FC.running) !== CC) throw new Error("the core's session has ended");
      const zC = await nC(FC.shell.audio).catch((CC => {
        throw new IC(CC)
      }));
      if (null !== gC) return gC;
      if (cC !== FC || CC.isStopped) throw new Error("the core stopped while the game code loaded");
      if (gC = zC.startGameHost(CC, FC.shell), null === gC) throw new Error("the core's shared tables didn't read, so the game can't start");
      return gC
    }

    function JC() {
      null !== gC && (null !== kC ? kC.endGameHost(gC) : gC.closeGame()), gC = null, cC = null
    }
  },
  42480: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC
    });
    const IC = {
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
  42520: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => iC,
      g: () => JC,
      i: () => yC
    });
    var IC = zC(8458),
      wC = zC(6603),
      cC = zC(1173),
      gC = zC(6619);

    function yC() {
      return (0, wC.h)() || (0, gC.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, cC.f)() ? "low" : "classic"
    }
    const kC = {
        classic: 0,
        low: 1
      },
      GC = 0,
      vC = 1,
      pC = 2,
      nC = 3,
      MC = {
        [vC]: "another build's",
        [pC]: "altered",
        [nC]: "not a look's file"
      },
      NC = {};

    function iC(CC) {
      const FC = NC[CC] ??= ("low" === CC ? zC.e(46).then((() => zC.t(45945, 17))) : zC.e(45).then((() => zC.t(45949, 17)))).then((CC => {
        let {
          default: FC
        } = CC;
        return FC
      }));
      return FC.catch((() => {
        NC[CC] === FC && delete NC[CC]
      })), FC
    }
    class tC {
      constructor(CC) {
        this.module = CC, this.loading = {}
      }
      jU() {
        return this.module.jU()
      }
      loaded(CC) {
        return this.module.zFC(kC[CC])
      }
      ensure(CC) {
        if (this.loaded(CC)) return Promise.resolve();
        const FC = this.loading[CC] ??= iC(CC).then((FC => {
          var zC;
          const wC = this.module.IFC(kC[CC], FC);
          if (wC !== GC) throw wC === pC && (0, IC.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${CC} look's file was refused (${null!==(zC=MC[wC])&&void 0!==zC?zC:wC})`)
        }));
        return FC.catch((() => {
          this.loading[CC] === FC && delete this.loading[CC]
        })), FC
      }
    }

    function JC(CC) {
      const FC = CC;
      return "function" !== typeof FC.IFC || "function" !== typeof FC.zFC ? null : new tC(FC)
    }
  },
  42522: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      g: () => vC,
      k: () => GC
    });
    var IC = zC(1719),
      wC = zC(1080);
    const cC = "wasmNoContextWaited",
      gC = "wasmNoContextBlockedAt",
      yC = wC.d + 1e4;

    function kC(CC, FC) {
      return CC && (0, IC.f)(gC, FC, IC.c), (0, IC.f)(cC, FC, IC.c) ? "full" : CC && GC(FC) > 0 ? "blockLeft" : null
    }

    function GC(CC) {
      var FC;
      const zC = Number(null !== (FC = (0, IC.o)((0, IC.w)(), gC)) && void 0 !== FC ? FC : NaN) + yC - CC;
      return zC > 0 && zC <= yC ? zC : 0
    }

    function vC() {
      try {
        var CC;
        null === (CC = (0, IC.w)()) || void 0 === CC || CC.removeItem(gC)
      } catch {}
    }
  },
  42500: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC,
      g: () => kC,
      i: () => GC,
      l: () => NC,
      m: () => JC,
      o: () => MC,
      p: () => fC,
      q: () => tC,
      s: () => iC,
      t: () => nC,
      u: () => pC,
      y: () => WC,
      z: () => UC
    });
    var IC = zC(6653),
      wC = zC(895),
      cC = zC(119);
    const gC = 1,
      yC = 3,
      kC = 4,
      GC = 8,
      vC = 16,
      pC = 32,
      nC = 64,
      MC = 128,
      NC = 512,
      iC = 256,
      tC = 1024,
      JC = 2048,
      fC = 16384;

    function UC(CC, FC) {
      return 0 === FC ? CC : (null !== CC && void 0 !== CC ? CC : 0) | FC
    }

    function SC(CC, FC, zC, IC) {
      return (zC ? IC : "android" === FC) && "webgl" === CC ? gC : void 0
    }

    function PC(CC, FC, zC) {
      return "windows" !== FC || "webgl" !== CC && "webgpu" !== CC || "capped" !== zC ? void 0 : yC
    }

    function WC(CC) {
      var FC;
      const zC = (0, cC.pageOperatingSystem)();
      return null !== (FC = SC(CC, zC, (0, cC.isMobileApp)(), (0, IC.f)())) && void 0 !== FC ? FC : PC(CC, zC, wC.d.cpu_warm_links_v1)
    }
  },
  42471: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => fF,
      i: () => pF,
      m: () => aF,
      o: () => kF,
      s: () => RF,
      v: () => WF,
      z: () => yF,
      B: () => vF,
      F: () => cF,
      G: () => NF,
      J: () => tF,
      K: () => qF,
      N: () => dF,
      O: () => uF,
      Q: () => PF,
      R: () => nF,
      T: () => UF,
      U: () => TF,
      X: () => hF,
      _: () => SF,
      ab: () => OF,
      bb: () => VF,
      cb: () => JF,
      gb: () => BF
    });
    var IC = zC(156),
      wC = zC(29),
      cC = zC(7370),
      gC = zC(119),
      yC = zC(884),
      kC = zC(6683),
      GC = zC(2605),
      vC = zC(7712),
      pC = zC(1088),
      nC = zC(1080),
      MC = zC(53),
      NC = zC(2601),
      iC = zC(1066),
      tC = zC(42475),
      JC = zC(42520),
      fC = zC(42522),
      UC = zC(42493),
      SC = zC(42531),
      PC = zC(42500),
      WC = zC(895),
      VC = zC(42554);
    const aC = 1,
      HC = new Set(["intel_gen7_8", "intel_gen9"]),
      RC = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      OC = HC;

    function bC(CC, FC, zC) {
      return "webgl" === CC && "windows" === FC ? zC() : null
    }

    function xC(CC, FC, zC, IC) {
      const wC = bC(CC, FC, IC);
      if (null !== wC) return HC.has(wC) || RC.has(wC) && "capped" === zC ? aC : void 0
    }

    function ZC(CC) {
      return xC(CC.backend, (0, gC.pageOperatingSystem)(), WC.d.khr_warm_links_v1, (() => (0, VC.b)(CC)))
    }

    function EC(CC, FC, zC) {
      const IC = bC(CC, FC, zC);
      return null !== IC && RC.has(IC)
    }

    function QC(CC) {
      const {
        khr_warm_links_v1: FC,
        khr_later_links_v1: zC
      } = WC.d;
      return IC = CC.backend, wC = (0, gC.pageOperatingSystem)(), cC = zC, yC = () => (0, VC.b)(CC), "capped" === FC && "side_by_side" === cC && EC(IC, wC, yC) ? PC.m : 0;
      var IC, wC, cC, yC
    }

    function DC(CC) {
      return EC(CC.backend, (0, gC.pageOperatingSystem)(), (() => (0, VC.b)(CC)))
    }

    function uC(CC, FC, zC) {
      if ("android" === FC) return !1;
      const IC = bC(CC, FC, zC);
      return (null === IC || !OC.has(IC)) && void 0
    }

    function qC(CC) {
      return uC(CC.backend, (0, gC.pageOperatingSystem)(), (() => (0, VC.b)(CC)))
    }
    var dC = zC(42563),
      hC = (zC(42606), zC(42776)),
      TC = zC(1028),
      BC = zC(1031),
      XC = zC(921),
      mC = zC(965);
    const LC = new Set(["windows", "macos", "chrome_os"]);

    function lC() {
      const CC = (0, gC.getOperatingSystem)();
      if ((0, gC.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === CC ? "ios" : "other",
        os: CC
      };
      if (!(0, gC.isBlink)() || !LC.has(CC)) return null;
      const FC = (0, yC.u)();
      if (!FC || "none" !== (0, mC.c)(FC)) return null;
      const zC = (0, BC.h)(FC.vendor, FC.renderer),
        IC = (0, TC.r)("");
      return "unknown" === zC || "other" === zC || null === IC ? null : {
        vendor: (0, gC.normaliseGpuVendor)(FC.vendor),
        family: zC,
        gpuClass: IC,
        os: CC
      }
    }

    function eC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, tC.j)(),
          override: () => (0, tC.X)(!1)
        },
        FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lC;
      try {
        const zC = FC();
        if (null === zC) return !1;
        const IC = (0, tC.Nb)(CC);
        if (!("gpu" in IC) || IC.heldBack && (!CC.windows() || !(0, tC.x)(zC.family))) return !1;
        if ("windows" === zC.os && "qualcomm" === zC.vendor && void 0 === (0, tC.n)(CC, IC)) return !1;
        const wC = "windows" === zC.os && "intel_gen9" === zC.family,
          cC = {
            intelGen9: wC,
            webGlArm: wC ? null : (0, tC.w)(zC.gpuClass, zC.family, XC.siteUsed),
            webGlDefaultFamily: (0, tC.Fb)(zC.os, zC.family)
          };
        return null === (0, tC.r)(IC.source, cC, CC)
      } catch (zC) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", zC), !1
      }
    }

    function sC() {
      try {
        return (0, tC.Gb)((0, gC.getOperatingSystem)(), yC.l)
      } catch (CC) {
        return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", CC), !1
      }
    }
    var jC = zC(42588),
      KC = zC(2318),
      YC = zC(1135);

    function rC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (CC) {
        case "override":
          return `override:${null!==FC&&void 0!==FC?FC:"unknown"}`;
        case "setting":
          return `setting:${(0,YC.o)(!1,zC)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return CC;
        default:
          return CC
      }
    }

    function AC(CC) {
      if (null !== CC && !("missing" in CC) && "not_requested" === CC.reason) try {
        (0, KC.f)({
          id: "device.webgpu_not_requested",
          value: rC(CC.source, (0, tC.U)())
        })
      } catch (FC) {
        console.error("Failed to report device.webgpu_not_requested", FC)
      }
    }

    function oC(CC) {
      if (null !== CC && !("missing" in CC) && "setting" === CC.source) try {
        const CC = (0, YC.m)();
        null !== CC && (0, KC.f)({
          id: "device.webgpu_off_reset",
          value: CC
        })
      } catch (FC) {
        console.error("Failed to report the WebGPU setting given back", FC)
      }
    }
    var CF = zC(42505);
    const FF = "wasmJoinBuild";
    let zF = null,
      IF = null,
      wF = null;

    function cF(CC) {
      wF = CC
    }
    let gF = !1;

    function yF() {
      gF = !0
    }

    function kF() {
      return gF
    }
    let GF = !1;

    function vF() {
      GF = !0
    }

    function pF() {
      return GF
    }

    function nF() {
      return wF
    }
    let MF = null;

    function NF(CC) {
      MF = CC, (0, pC.d)(CC), NC.d.noteOpened()
    }
    const iF = "wasmClientRenderLost";

    function tF() {
      MC.m.setItem(iF, !0)
    }

    function JF() {
      return !0 === MC.m.getItem(iF)
    }

    function fF() {
      MF = null
    }

    function UF() {
      return MF
    }

    function SF() {
      if (null === zF) {
        MC.k.removeItem("wasmLastPick"), MC.k.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, pC.k)(), zF = (0, iC.l)().then((() => (0, tC.P)(dC.e))).then((CC => (NC.d.notePick(CC, (0, gC.pageOperatingSystem)()), AC(CC), oC(CC), zC.e(360).then((() => zC(45942))).then((CC => {
          let {
            scheduleWebGpuOffReset: FC
          } = CC;
          FC()
        }), (CC => {
          console.warn("The WebGPU setting's off reset didn't load", CC)
        })), null === CC || (0, tC.C)(CC) && (0, tC.G)(CC) || (0, fC.g)(), null === CC || (0, tC.C)(CC) || (IF = hC.e[CC.backend], (0, vC.k)(CC), wC.b.followGameGpu("webgpu" === CC.backend ? CC.adapter : null), "webgpu" === CC.backend && (0, jC.e)()), CC)))
      }
      return zF
    }

    function PF() {
      return IF
    }

    function WF(CC) {
      return CC ? CC.load() : Promise.resolve().then((function() {
        var CC = new Error("Cannot find module '@bloxd/wasm/client'");
        throw CC.code = "MODULE_NOT_FOUND", CC
      })).then((CC => CC.bloxdWasmClient))
    }

    function VF(CC) {
      MC.k.setItem(FF, CC)
    }

    function aF() {
      return null !== MC.k.getItem(FF)
    }

    function HF(CC, FC) {
      const zC = MC.k.getItem(FF);
      return null === zC ? bF(CC) : "none" === zC ? null : "string" === typeof zC && void 0 !== (0, IC.b)(CC, zC) ? zC : (FC && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(zC)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function RF() {
      if (null === dC.e) return WF(null);
      const CC = HF(dC.e, !0);
      return "webgl" === CC && (0, JC.e)((0, JC.i)()).catch((() => {})), null === CC ? null : dC.e[CC]()
    }

    function OF() {
      if (null !== zF || null === dC.e) return;
      const CC = HF(dC.e, !1);
      ("webgl" === CC || "webgpu" === CC && (0, yC.o)()) && (0, CF.c)()
    }

    function bF(CC) {
      return !1 === (0, yC.s)() ? "webgl1" : void 0 !== (0, IC.b)(CC, "webgpu") && eC() ? "webgpu" : sC() ? "webgl1" : "webgl"
    }
    let xF = null,
      ZF = null,
      EF = !1,
      QF = null,
      DF = null;

    function uF() {
      return xF ??= SF().then((async CC => {
        const FC = null !== CC && !(0, tC.C)(CC),
          zC = FC ? ZC(CC) : void 0,
          IC = FC && (0, GC.c)(),
          wC = {
            indirectHangs: FC && await (0, tC.eb)(CC, window.location.search),
            storagePullBreaks: FC && (0, tC.tb)(CC, window.location.search),
            firstInstanceBreaks: FC && (0, tC.db)(CC, window.location.search),
            splitPassBreaks: FC && (0, tC.sb)(CC, window.location.search),
            earlySky: FC && (0, tC.bb)(CC, window.location.search),
            instancedTerrain: FC ? (0, tC.hb)(CC, window.location.search) : null,
            cellLight: FC && await (0, cC.e)("cellLight"),
            framesAhead: (0, tC.u)(window.location.search, FC ? CC : null),
            webGpuRestores: !FC || (0, tC.yb)(CC, (0, SC.e)()),
            bufferCopiesCrash: FC && (0, tC.Z)(CC, window.location.search),
            firstVertex: FC ? (0, UC.d)(CC.backend, window.location.search) : void 0,
            khrWarmLinks: zC,
            underwaterTwins: FC ? qC(CC) : void 0,
            heldFrames: FC ? (0, PC.z)((0, PC.y)(CC.backend), (0, tC.pb)(CC, window.location.search) | (0, tC.xb)(CC, window.location.search) | (0, tC.qb)(CC, window.location.search) | QC(CC)) : void 0,
            lifeformFold: FC ? (0, tC.jb)(CC, window.location.search, IC) : null,
            iosWebKit15: FC ? IC : void 0,
            ios15SerialLinks: IC ? (0, kC.j)() : void 0
          };
        return ZF = wC.indirectHangs, EF = FC && DC(CC), QF = !wC.webGpuRestores, DF = FC && "webgpu" === CC.backend && null !== CC.adapter && (0, nC.L)(CC.adapter), wC
      })), xF
    }

    function qF() {
      return ZF
    }

    function dF() {
      return EF
    }

    function hF() {
      return QF
    }

    function TF() {
      return DF
    }
    async function BF() {
      const CC = null === zF ? null : await zF;
      return null !== CC && (0, tC.C)(CC) && (zF = null, xF = null, ZF = null, QF = null), SF()
    }
  },
  42493: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      d: () => cC
    });
    var IC = zC(1031);
    const wC = "provokingVertex";

    function cC(CC, FC) {
      if ("webgl" !== CC) return;
      const zC = new URLSearchParams(FC).get(wC);
      return "first" === zC || "last" !== zC && null
    }

    function gC(CC, FC, zC) {
      return zC.includes("Windows") && "adreno_6" === (0, IC.h)(CC, FC)
    }
    const yC = new WeakSet;

    function kC(CC, FC) {
      var zC, IC;
      let wC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (zC = null === (IC = globalThis.navigator) || void 0 === IC ? void 0 : IC.userAgent) && void 0 !== zC ? zC : "";
      try {
        !1 === FC || yC.has(CC) || (yC.add(CC), CC.addEventListener("webglcontextrestored", (() => {
          kC(CC, FC, wC)
        })));
        const zC = CC.getContext("webgl2");
        if (null === zC || zC.isContextLost()) return !1;
        if (!(null !== FC && void 0 !== FC ? FC : GC(zC, wC))) return !1;
        const IC = zC.getExtension("WEBGL_provoking_vertex");
        return null !== IC && (IC.provokingVertexWEBGL(IC.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (cC) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", cC), !1
      }
    }

    function GC(CC, FC) {
      var zC, IC;
      const wC = CC.getExtension("WEBGL_debug_renderer_info");
      return null !== wC && gC(String(null !== (zC = CC.getParameter(wC.UNMASKED_VENDOR_WEBGL)) && void 0 !== zC ? zC : ""), String(null !== (IC = CC.getParameter(wC.UNMASKED_RENDERER_WEBGL)) && void 0 !== IC ? IC : ""), FC)
    }
  },
  42513: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => GC,
      f: () => yC,
      j: () => vC,
      n: () => gC
    });
    var IC = zC(1104),
      wC = zC(1120);
    let cC;

    function gC(CC) {
      var FC;
      const zC = cC;
      return cC = void 0, null !== (FC = kC(CC)) && void 0 !== FC ? FC : zC
    }

    function yC(CC) {
      let FC;
      try {
        FC = kC(CC), void 0 !== FC && (cC = FC, (0, wC.g)((0, IC.o)(FC.reason, FC.message)))
      } catch (zC) {
        console.warn("Couldn't keep the WebGPU loss's cause", zC)
      }
      return FC
    }

    function kC(CC) {
      var FC;
      const zC = null === CC || void 0 === CC || null === (FC = CC.JY) || void 0 === FC ? void 0 : FC.call(CC),
        IC = null === CC || void 0 === CC ? void 0 : CC.pY();
      if (void 0 === IC) return;
      const wC = new Error(IC);
      return void 0 !== zC && (wC.reason = zC), wC
    }

    function GC(CC) {
      return CC instanceof Error ? CC : void 0
    }

    function vC(CC, FC) {
      return "lost" !== CC && "frames_refused" !== CC ? {} : (0, IC.o)("frames_refused" === CC ? CC : null === FC || void 0 === FC ? void 0 : FC.reason, null === FC || void 0 === FC ? void 0 : FC.message)
    }
  },
  42563: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tC,
      e: () => iC
    });
    var IC = zC(42568);
    const wC = new WeakSet;

    function cC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
      if (void 0 === CC || wC.has(CC.prototype)) return;
      wC.add(CC.prototype);
      const FC = CC.prototype.requestDevice;
      CC.prototype.requestDevice = function(CC) {
        var zC;
        const wC = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.requiredLimits) && void 0 !== zC ? zC : {},
          cC = Object.keys(wC).filter((CC => !(CC in this.limits)));
        if (0 === cC.length) return FC.call(this, CC);
        const gC = Object.fromEntries(Object.entries(wC).filter((CC => {
          let [FC] = CC;
          return FC in this.limits
        })));
        return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${cC.join(", ")}`), (0, IC.reportDroppedRequiredLimits)(cC), FC.call(this, {
          ...CC,
          requiredLimits: gC
        })
      }
    }
    const gC = "bloxd",
      yC = ["scene", "scene-batches", "scene-depth", "scene-depth-copy", "scene-texture", "terrain", "terrain-frame", "terrain-material", "terrain-chunk-slots", "terrain-chunk-table", "terrain-page-grow", "mesh-frame", "mesh-instances", "sun-shadow-volume", "sun-shadow-volume-work", "sun-shadow-mask", "sun-shadow-sweep", "entity-sweep", "camera-tint", "particles", "particles-frame", "particles-ring", "earth-sky", "mip-blit", "uploads", "uploads-grow"],
      kC = new WeakSet;
    let GC = !1;

    function vC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
      if (void 0 === CC || kC.has(CC.prototype)) return;
      kC.add(CC.prototype);
      const FC = CC.prototype.requestDevice;
      CC.prototype.requestDevice = function(CC) {
        const zC = FC.call(this, CC);
        return (null === CC || void 0 === CC ? void 0 : CC.label) === gC && zC.then(pC).catch((() => {})), zC
      }
    }

    function pC(CC) {
      var FC;
      const zC = CC;
      zC.addEventListener("uncapturederror", nC, {
        once: !0
      }), null === (FC = zC.lost) || void 0 === FC || FC.then((() => {
        zC.removeEventListener("uncapturederror", nC)
      })).catch((() => {}))
    }

    function nC(CC) {
      if (!GC) {
        GC = !0;
        try {
          const {
            error: FC
          } = CC;
          (0, IC.reportGpuRefused)(MC(FC), NC(null === FC || void 0 === FC ? void 0 : FC.message))
        } catch {}
      }
    }

    function MC(CC) {
      const FC = globalThis,
        zC = zC => {
          const IC = FC[zC];
          return "function" === typeof IC && CC instanceof IC
        };
      return zC("GPUValidationError") ? "validation" : zC("GPUOutOfMemoryError") ? "memory" : zC("GPUInternalError") ? "internal" : "other"
    }

    function NC(CC) {
      if ("string" !== typeof CC) return "unknown";
      for (const [, FC] of CC.matchAll(/"([a-z0-9]+(?:-[a-z0-9]+)*)"/g))
        if (FC !== gC) return yC.includes(FC) ? FC : "unlisted";
      return "unknown"
    }
    const iC = {
        webgpu: async () => (cC(), vC(), (await zC.e(7).then((() => zC(45955)))).bloxdWasmWebgpu),
        webgl: async () => (await zC.e(5).then((() => zC(45966)))).bloxdWasmWebgl,
        webgl1: async () => (await zC.e(6).then((() => zC(45981)))).bloxdWasmWebgl1
      },
      tC = async () => (await zC.e(4).then((() => zC(45991)))).compileAnimationPackInWasm
  },
  42554: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC
    });
    var IC = zC(1031),
      wC = zC(119),
      cC = zC(884);
    const gC = new Set(["android", "ios"]);

    function yC(CC, FC, zC) {
      const wC = "software_adapter" === CC.reason ? null : CC.adapter,
        cC = null === wC || "" === wC.vendor ? null : (0, IC.f)(wC.vendor, wC.architecture);
      return null !== cC && "other_intel" !== cC ? cC : gC.has(FC) ? null : zC()
    }
    let kC = null;

    function GC() {
      return kC ??= vC(), kC
    }

    function vC() {
      let CC = null;
      try {
        var FC, zC, wC;
        const gC = document.createElement("canvas"),
          yC = {
            powerPreference: cC.b
          };
        if (CC = null !== (FC = gC.getContext("webgl2", yC)) && void 0 !== FC ? FC : gC.getContext("webgl", yC), !CC) return null;
        const kC = CC.getExtension("WEBGL_debug_renderer_info");
        if (!kC) return "unknown";
        const GC = String(null !== (zC = CC.getParameter(kC.UNMASKED_RENDERER_WEBGL)) && void 0 !== zC ? zC : "");
        return "" === GC ? "unknown" : (0, IC.h)(String(null !== (wC = CC.getParameter(kC.UNMASKED_VENDOR_WEBGL)) && void 0 !== wC ? wC : ""), GC)
      } catch {
        return null
      } finally {
        try {
          var gC, yC;
          null === (gC = CC) || void 0 === gC || null === (yC = gC.getExtension("WEBGL_lose_context")) || void 0 === yC || yC.loseContext()
        } catch {}
      }
    }

    function pC(CC) {
      const FC = (0, wC.pageOperatingSystem)();
      return null === FC ? null : yC(CC, FC, GC)
    }
  },
  42505: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      f: () => kC
    });
    var IC = zC(884);
    let wC = !1;

    function cC() {
      let CC = null;
      try {
        return CC = document.createElement("canvas").getContext("webgl2"), null !== CC
      } catch {
        return !1
      } finally {
        try {
          var FC, zC;
          null === (FC = CC) || void 0 === FC || null === (zC = FC.getExtension("WEBGL_lose_context")) || void 0 === zC || zC.loseContext()
        } catch {}
      }
    }

    function gC() {
      "hidden" === document.visibilityState && (wC = !1, document.removeEventListener("visibilitychange", gC))
    }

    function yC() {
      wC || "visible" !== document.visibilityState || !(0, IC.o)() && !cC() || (wC = !0, document.addEventListener("visibilitychange", gC))
    }

    function kC() {
      return wC || cC()
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);