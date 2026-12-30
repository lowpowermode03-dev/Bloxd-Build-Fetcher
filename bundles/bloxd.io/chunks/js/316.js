export const id = 316;
export const ids = [316];
export const modules = {
  42339: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      d: () => WK,
      h: () => XK,
      l: () => aK,
      p: () => VK,
      q: () => QK
    });
    class pK extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function aK(KK) {
      return KK instanceof RangeError && /call stack/i.test(KK.message) || KK instanceof Error && "InternalError" === KK.name && /recursion/i.test(KK.message)
    }
    const AK = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function XK(KK) {
      var wK;
      return KK instanceof WebAssembly.RuntimeError || KK instanceof pK || aK(KK) && AK.test(null !== (wK = KK.stack) && void 0 !== wK ? wK : "")
    }

    function VK(KK, wK) {
      if (XK(KK)) throw KK;
      console.error(wK, KK)
    }

    function rK(KK, wK, iK, aK, AK) {
      if (wK % aK !== 0 || wK + iK > KK.byteLength) throw new pK(`${AK}: ${iK} bytes at ${wK}, ${aK}-aligned, outside ${KK.byteLength} bytes of memory`)
    }

    function QK(KK, wK, iK, pK, aK) {
      return 0 === iK ? null : (rK(wK, iK, pK * KK.BYTES_PER_ELEMENT, KK.BYTES_PER_ELEMENT, aK), new KK(wK, iK, pK))
    }

    function WK(KK, wK, iK, pK, aK) {
      return 0 === wK ? null : (rK(KK, wK, iK, pK, aK), new DataView(KK, wK, iK))
    }
  },
  42202: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => gi,
      i: () => vw,
      k: () => Ni,
      l: () => Cw,
      o: () => xw,
      p: () => Zw,
      t: () => ji,
      u: () => hw,
      y: () => Hw,
      A: () => Yi,
      E: () => Wi,
      G: () => Ui,
      K: () => Pi,
      N: () => Ri,
      Q: () => Hi,
      T: () => Sw,
      U: () => ow,
      Y: () => Mw,
      ab: () => Dw,
      bb: () => Bw,
      eb: () => lw,
      fb: () => kw,
      gb: () => Gw,
      hb: () => wi,
      lb: () => ii,
      ob: () => qi,
      pb: () => ai,
      tb: () => Ai,
      vb: () => Ki,
      zb: () => Ew,
      Cb: () => Xi,
      Eb: () => Vi,
      Hb: () => rw,
      Ib: () => Qw,
      Jb: () => vi,
      Kb: () => qw,
      Mb: () => Lw,
      Pb: () => ti,
      Qb: () => yw,
      Tb: () => ui,
      _b: () => Uw,
      Wb: () => Ww
    });
    var pK = iK(770),
      aK = iK(438),
      AK = iK(900),
      XK = iK(905),
      VK = iK(26),
      rK = iK(2373),
      QK = iK(1632),
      WK = iK(7657),
      UK = iK(986),
      vK = iK(979),
      sK = iK(6452),
      jK = iK(96),
      tK = iK(755),
      RK = iK(775),
      cK = iK(977),
      PK = iK(36),
      uK = iK(970),
      YK = iK(739),
      qK = iK(6655),
      gK = iK(6901),
      IK = iK(6446),
      LK = iK(1018),
      HK = iK(1034),
      hK = iK(944),
      NK = iK(956),
      bK = iK(750),
      CK = iK(746),
      DK = iK(743),
      JK = iK(8645),
      MK = iK(42211),
      OK = iK(1116),
      dK = iK(42220),
      fK = iK(42226),
      eK = iK(42232),
      oK = iK(39700),
      FK = iK(42239),
      ZK = iK(39710),
      xK = iK(42247);
    const yK = 64,
      zK = 5e3,
      SK = 8,
      mK = 4,
      TK = yK * mK,
      GK = [0, 0, 0, 255],
      EK = [{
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
      kK = 4,
      lK = [{
        x: 16,
        y: 16,
        color: EK[0].color
      }, {
        x: 48,
        y: 16,
        color: EK[1].color
      }, {
        x: 16,
        y: 48,
        color: EK[2].color
      }, {
        x: 48,
        y: 48,
        color: EK[3].color
      }, {
        x: 28,
        y: 28,
        color: EK[4].color
      }, {
        x: 35,
        y: 35,
        color: EK[4].color
      }, {
        x: 0,
        y: 0,
        color: GK
      }, {
        x: 63,
        y: 63,
        color: GK
      }, {
        x: 1,
        y: 32,
        color: GK
      }, {
        x: 32,
        y: 1,
        color: GK
      }, {
        x: 32,
        y: 62,
        color: GK
      }, {
        x: 62,
        y: 32,
        color: GK
      }],
      nK = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function BK(KK, wK) {
      const iK = "rgba8unorm";
      KK.pushErrorScope("validation");
      const pK = KK.createShaderModule({
          code: nK
        }),
        aK = KK.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: pK,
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
            module: pK,
            entryPoint: "fs",
            targets: [{
              format: iK
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        AK = (wK, iK) => {
          const pK = KK.createBuffer({
            size: iK.byteLength,
            usage: wK | GPUBufferUsage.COPY_DST
          });
          return KK.queue.writeBuffer(pK, 0, iK), pK
        },
        XK = AK(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        VK = AK(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        rK = AK(GPUBufferUsage.VERTEX, new Uint8Array(EK.flatMap((KK => {
          let {
            color: wK
          } = KK;
          return [...wK]
        })))),
        QK = AK(GPUBufferUsage.STORAGE, new Float32Array(EK.flatMap((KK => {
          let {
            rect: wK
          } = KK;
          return [...wK]
        })))),
        WK = KK.createBindGroup({
          layout: aK.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: QK
            }
          }]
        }),
        UK = KK => {
          KK.setPipeline(aK), KK.setBindGroup(0, WK), KK.setVertexBuffer(0, XK), KK.setVertexBuffer(1, rK), KK.setIndexBuffer(VK, "uint16")
        };
      let vK = null;
      if (wK) {
        const wK = KK.createRenderBundleEncoder({
          colorFormats: [iK],
          sampleCount: 4
        });
        UK(wK), wK.drawIndexedIndirect(AK(GPUBufferUsage.INDIRECT, new Uint32Array([6, kK, 0, 0, 0])), 0), vK = wK.finish()
      }
      const sK = [yK, yK],
        jK = KK.createTexture({
          size: sK,
          format: iK,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        tK = KK.createTexture({
          size: sK,
          format: iK,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        RK = KK.createBuffer({
          size: TK * yK,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        cK = KK.createCommandEncoder(),
        PK = cK.beginRenderPass({
          colorAttachments: [{
            view: jK.createView(),
            resolveTarget: tK.createView(),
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
      return UK(PK), null === vK ? PK.drawIndexed(6, kK) : (PK.executeBundles([vK]), UK(PK)), PK.drawIndexed(6, 1, 0, 0, kK), PK.end(), cK.copyTextureToBuffer({
        texture: tK
      }, {
        buffer: RK,
        bytesPerRow: TK
      }, sK), KK.queue.submit([cK.finish()]), null !== await KK.popErrorScope() ? "error" : (await RK.mapAsync(GPUMapMode.READ), new Uint8Array(RK.getMappedRange().slice(0)))
    }
    async function Kw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zK,
        pK = null,
        aK = !1;
      const AK = async () => {
        const iK = await KK.requestAdapter({
          powerPreference: CK.b
        });
        if (null === iK) return "error";
        const AK = await iK.requestDevice();
        if (aK) return AK.destroy(), "timeout";
        pK = AK;
        const XK = pK.lost.then((() => "error")),
          VK = await Promise.race([BK(pK, wK), XK]);
        return "error" === VK ? "error" : function(KK) {
          return !(KK.length < TK * yK) && lK.every((wK => {
            let {
              x: iK,
              y: pK,
              color: aK
            } = wK;
            const AK = pK * TK + iK * mK;
            return aK.every(((wK, iK) => Math.abs(KK[AK + iK] - wK) <= SK))
          }))
        }(VK) ? "pass" : "misdraw"
      };
      try {
        return await (0, OK.l)(AK(), iK, `the old Intel draw check didn't settle in ${iK/1e3} s`)
      } catch (VK) {
        return VK instanceof OK.g ? (aK = !0, "timeout") : (console.warn("The old Intel draw check failed.", VK), "error")
      } finally {
        var XK;
        null === (XK = pK) || void 0 === XK || XK.destroy()
      }
    }
    const ww = "oldIntelDrawCheck";

    function iw() {
      try {
        return new URLSearchParams(window.location.search).has(ww)
      } catch {
        return !1
      }
    }
    async function pw(KK, wK) {
      const iK = navigator.gpu,
        pK = void 0 === iK ? "error" : await Kw(iK, wK);
      return KK && (0, bK.C)(pK, wK), (0, bK.f)(pK), console.info(`Old Intel draw check: ${pK}.`), pK
    }
    var aw = iK(42253);
    const Aw = "bloxd-webgpuOffAfterLoss",
      Xw = "context:webgl",
      Vw = "probe:threw";

    function rw(KK) {
      return KK.includes("Web page caused context loss and was blocked")
    }

    function Qw(KK) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(KK) || KK.includes("disabled by enterprise policy or commandline switch") || KK.includes("WebGL is currently disabled")
    }

    function Ww() {
      const KK = document.createElement("canvas");
      let wK = "";
      KK.addEventListener("webglcontextcreationerror", (KK => {
        wK = KK.statusMessage
      }));
      try {
        var iK, pK;
        null === (iK = KK.getContext("webgl")) || void 0 === iK || null === (pK = iK.getExtension("WEBGL_lose_context")) || void 0 === pK || pK.loseContext()
      } catch (aK) {
        return String(aK)
      }
      return wK
    }

    function Uw(KK) {
      let wK;
      try {
        wK = KK.getContext("webgl", {
          powerPreference: CK.b
        })
      } catch {
        wK = null
      }
      if (null === wK) return null;
      let iK = null;
      try {
        const KK = wK.getParameter(wK.MAX_TEXTURE_SIZE);
        iK = "number" === typeof KK && KK > 0 ? KK : null
      } catch {
        iK = null
      }
      try {
        var pK;
        null === (pK = wK.getExtension("WEBGL_lose_context")) || void 0 === pK || pK.loseContext()
      } catch {}
      return iK
    }
    const vw = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      sw = "mali_valhall",
      jw = "mali_bifrost",
      tw = "adreno_6",
      Rw = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const Pw = new Set(["nvidia_pre_turing"]),
      uw = new Set(["intel_gen7_8"]),
      Yw = new Set(["intel_gen11"]);

    function qw(KK, wK) {
      return uw.has(wK) || "chrome_os" === KK && Yw.has(wK)
    }
    const gw = 2,
      Iw = new Set(["powervr_rogue"]);

    function Lw(KK, wK) {
      if ("chrome_os" !== KK) return !1;
      const iK = wK();
      return null !== iK && Iw.has((0, XK.k)(iK.vendor, iK.renderer))
    }

    function Hw(KK) {
      return Pw.has(KK)
    }

    function hw(KK, wK, iK) {
      if ("android_qualcomm" === KK && wK === tw && "mobileAndroid" === iK) return "adreno6_webgl2";
      if (!vw.has(KK)) return null;
      if ("android_arm" === KK && wK === jw) return "bifrost_webgl2";
      if ("chromeos_intel" === KK) return "cros_intel_webgl2";
      const pK = "windows_intel_low" === KK ? Rw.get(wK) : void 0;
      return void 0 !== pK ? pK : "android_arm" === KK && wK === sw && "mobileAndroid" !== iK ? "webgpu_default" : "webgl_default"
    }

    function Nw(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return dw((() => {
        var iK, pK, aK, VK;
        const rK = null !== (iK = null === (pK = KK.info) || void 0 === pK ? void 0 : pK.vendor) && void 0 !== iK ? iK : "";
        return "windows" === (0, jK.getOperatingSystem)() && "" !== rK && "intel" !== (0, jK.normaliseGpuVendor)(rK) ? null : ((0, jK.seedGpuVendor)(rK), (0, HK.i)() ? "webgl_default" : hw((0, AK.i)(), function(KK, wK, iK) {
          let pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return iK !== jw || "" !== KK && !(0, XK.p)(KK, jw) ? pK && null !== iK && (0, XK.p)(KK, iK) ? iK : (0, XK.g)(KK, wK) : jw
        }(rK, null !== (aK = null === (VK = KK.info) || void 0 === VK ? void 0 : VK.architecture) && void 0 !== aK ? aK : "", (0, XK.q)(), wK), RK.siteUsed))
      }))
    }

    function bw(KK) {
      return dw((() => {
        var wK;
        let iK = !1,
          aK = null;
        const VK = function(KK, wK, iK) {
          const pK = wK.architecture.toLowerCase(),
            aK = KK => "" === pK || KK.includes(pK);
          if ("windows" !== KK || "amd" !== (0, jK.normaliseGpuVendor)(wK.vendor) || ![...qK.d.values()].some(aK)) return !1;
          const XK = iK(),
            VK = null === XK ? void 0 : (0, AK.m)(XK.renderer),
            rK = void 0 === VK ? void 0 : qK.d.get(VK);
          return void 0 !== rK && aK(rK)
        }(null !== (wK = (0, jK.pageOperatingSystem)()) && void 0 !== wK ? wK : "other", KK, (() => {
          var KK;
          return iK = !0, aK = null !== (KK = (0, CK.j)()) && void 0 !== KK ? KK : (0, CK.t)(), aK
        }));
        if ((0, qK.o)(VK, iK ? function(KK, wK, iK) {
            const pK = null === iK ? "unknown" : (0, qK.e)(iK.renderer);
            return KK || "other" === pK && null !== iK && function(KK, wK) {
              const iK = (0, XK.k)(wK.vendor, wK.renderer),
                pK = (0, XK.g)(KK.vendor, KK.architecture);
              if ("amd_gcn" === iK && "amd_gcn" === pK) return /vega/i.test(wK.renderer);
              return "other_amd" === iK || ("other_amd" === pK ? (0, XK.p)("amd", iK) : iK === pK)
            }(wK, iK) ? pK : "unknown"
          }(VK, KK, aK) : "" === KK.vendor ? "unknown" : "other"), !VK) return null;
        const rK = tK.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== rK && pK.Bb.has(rK) ? "vega_webgl2" : rK
      }))
    }

    function Cw() {
      var KK;
      return {
        gpu: null !== (KK = navigator.gpu) && void 0 !== KK ? KK : null,
        webgl2: xK.f,
        webgl1: () => function(KK) {
          let wK, iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MK.b;
          try {
            wK = KK.getContext("webgl")
          } catch {
            wK = null
          }
          if (null === wK) return [Xw];
          const pK = [];
          try {
            for (const aK of iK.extensions) null === wK.getExtension(aK) && pK.push(aK);
            for (const [aK, AK] of Object.entries(iK.limits)) {
              const KK = wK[aK],
                iK = "number" === typeof KK ? wK.getParameter(KK) : null;
              ("number" !== typeof iK || iK < AK) && pK.push(`limit:${aK}`)
            }
            const KK = wK.getShaderPrecisionFormat(wK.VERTEX_SHADER, wK.HIGH_FLOAT);
            (null === KK || KK.precision < iK.vertexHighFloatBits) && pK.push("precision:vertex_high_float")
          } catch {
            pK.push(Vw)
          }
          try {
            var aK;
            null === (aK = wK.getExtension("WEBGL_lose_context")) || void 0 === aK || aK.loseContext()
          } catch {}
          return pK
        }(document.createElement("canvas")),
        webgl1First: () => fw((() => Lw((0, jK.getOperatingSystem)(), CK.t))),
        offAfterLoss: KK => fw((() => KK ? (0, uK.N)() : VK.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: NK.c,
        firefox148: hK.d,
        winOldChromium: () => LK.k,
        oldIntelDriver: KK => fw((() => (0, YK.e)(KK))),
        intelGen9: KK => fw((() => (0, YK.p)(KK))),
        storeIntelGen9Verdict: KK => {
          PK.f.setItem(YK.J, KK)
        },
        gpuClassWebGlArm: Nw,
        storeGpuClassVerdict: KK => {
          PK.f.setItem(YK.F, KK)
        },
        gpuClassOnWebGl: KK => (0, LK.d)(KK),
        webGlDefaultFamily: KK => {
          var wK;
          const iK = (0, XK.g)(KK.vendor, KK.architecture);
          return qw(null !== (wK = (0, jK.pageOperatingSystem)()) && void 0 !== wK ? wK : "other", iK) || "vega_webgl2" === bw(KK)
        },
        storeWebGlDefaultFamilyVerdict: KK => {
          PK.f.setItem(YK.Q, KK);
          const wK = fw((() => {
            const wK = (0, jK.pageOperatingSystem)();
            if ("chrome_os" !== wK && "windows" !== wK) return !1;
            const iK = PK.f.getItem(YK.F);
            if ("windows" === wK && !IK.d.has(iK)) return !1;
            const pK = (0, CK.i)();
            return (0, IK.g)({
              gpuClass: (0, AK.i)(),
              webGpuSettingOn: !0 === PK.f.getItem(aK.Xc),
              classVerdict: iK,
              classVerdictOnWebGl: (0, LK.d)(iK),
              familyVerdictOnWebGl: KK,
              adapterFamily: null === pK ? null : (0, XK.g)(pK.vendor, pK.architecture)
            })
          }));
          (0, IK.i)(wK)
        },
        vegaWebGpuArm: bw,
        storeOldIntelSeen: bK.c,
        oldIntelDefault: bK.z,
        oldIntelDrawCheck: pw,
        drawsIndirect: (KK, wK) => !0 !== dw((() => wK ? Tw(KK) : mw(KK, window.location.search))),
        oldIntelPassDirect: bK.m,
        drawCheckAsked: iw,
        override: () => {
          var KK, wK;
          const iK = Ow();
          return Jw ??= null !== (KK = null === iK || void 0 === iK ? void 0 : iK.from) && void 0 !== KK ? KK : null, null !== (wK = null === iK || void 0 === iK ? void 0 : iK.asked) && void 0 !== wK ? wK : null
        },
        claimed: () => {
          const KK = ew((0, QK.i)());
          return "webgpu" === KK && (0, HK.i)() ? null : KK
        },
        webGpuSetting: () => {
          if ((0, HK.i)()) return null;
          if ("setting" === (0, vK.l)()) return !1;
          const KK = PK.f.getItem(aK.Xc);
          return "boolean" === typeof KK ? KK : null
        },
        heldBack: () => LK.e,
        storeHoldbackSpared: KK => {
          PK.f.setItem(YK.B, KK)
        },
        intelGen9OnWebGl: () => LK.h,
        Ts: () => fw((() => (0, sK.f)(jK.featureFlags.settings.canUseShaderPacks))),
        windows: () => fw((() => "windows" === (0, jK.getOperatingSystem)())),
        defaultCompatibility: ZK.e
      }
    }

    function Dw() {
      var KK, wK;
      return null !== (KK = null === (wK = Ow(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === wK ? void 0 : wK.asked) && void 0 !== KK ? KK : null
    }
    let Jw = null;

    function Mw() {
      return Jw
    }

    function Ow() {
      let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, rK.p)("render") && "webgl1" === (0, rK.m)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const wK = [
        ["url", () => new URLSearchParams(window.location.search).get(UK.e)],
        ["key", () => PK.f.getItem(UK.g)],
        ["legacy", () => {
          const wK = localStorage.getItem(Aw);
          return null !== wK && KK && localStorage.removeItem(Aw), "1" === wK ? "webgl2" : null
        }]
      ];
      for (const [iK, pK] of wK) {
        let KK = null;
        try {
          KK = ew(pK())
        } catch {}
        if (null !== KK) return {
          asked: KK,
          from: iK
        }
      }
      return null
    }

    function dw(KK) {
      try {
        return KK()
      } catch {
        return null
      }
    }

    function fw(KK) {
      try {
        return KK()
      } catch {
        return !1
      }
    }

    function ew(KK) {
      return "lite" === KK ? "webgpu" : "webgl2" === KK || "babylon" === KK ? "webgl" : null
    }

    function ow(KK) {
      return "none" === KK || "compatibility_mode" === KK
    }
    async function Fw() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cw();
      const wK = await async function(KK) {
        var wK, iK, pK, aK, AK, VK, rK, QK, WK, UK;
        const vK = yw(KK),
          {
            source: sK
          } = vK,
          jK = !vK.asked,
          tK = "gpu" in vK && vK.heldBack;
        let RK = {};
        const cK = function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return tK && !ow(KK) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: sK
          } : {
            reason: KK,
            adapter: wK,
            source: sK,
            ...RK
          }
        };
        if (!("gpu" in vK)) return cK(vK.refused);
        let PK;
        try {
          PK = await (0, OK.l)((0, DK.l)(vK.gpu, {
            compatibility: xw(KK, vK)
          }), Ii, `requestAdapter didn't settle in ${Ii/1e3} s`)
        } catch {
          return cK("adapter_error")
        }
        if ("string" === typeof PK) return cK(PK);
        const {
          adapter: uK,
          compatibility: YK
        } = PK;
        YK && (RK = {
          featureLevel: "compatibility"
        });
        const qK = (0, DK.d)(uK);
        if ((0, DK.f)(uK)) return cK("software_adapter", qK);
        const gK = KK.windows() && Hw((0, XK.g)(qK.vendor, qK.architecture));
        if (KK.storeHoldbackSpared(gK), tK && !gK) return cK("webgl_holdback");
        const IK = KK.intelGen9(uK);
        KK.storeIntelGen9Verdict(IK);
        const LK = IK ? null : KK.gpuClassWebGlArm(uK, YK);
        KK.storeGpuClassVerdict(null !== LK && void 0 !== LK && LK);
        const HK = KK.webGlDefaultFamily(qK);
        KK.storeWebGlDefaultFamilyVerdict(HK);
        const hK = KK.oldIntelDriver(uK);
        null === (wK = KK.storeOldIntelSeen) || void 0 === wK || wK.call(KK, hK);
        const NK = jK && hK ? null !== (iK = null === (pK = KK.oldIntelDefault) || void 0 === pK ? void 0 : pK.call(KK)) && void 0 !== iK ? iK : "webgl2" : null,
          CK = null === NK ? null : (0, bK.r)(NK);
        if (null !== CK) return cK(CK, qK);
        const JK = cK(null !== (aK = Zw(sK, {
            intelGen9: IK,
            webGlArm: LK,
            webGlDefaultFamily: HK
          }, KK)) && void 0 !== aK ? aK : YK ? "compatibility_mode" : "none", qK),
          MK = ow(JK.reason),
          dK = MK && null !== (AK = null === (VK = KK.vegaWebGpuArm) || void 0 === VK ? void 0 : VK.call(KK, qK)) && void 0 !== AK ? AK : null,
          fK = null === dK || "vega_webgl2" === dK ? JK : {
            ...JK,
            vegaArm: dK
          },
          eK = {
            backend: "webgpu",
            ...fK
          },
          oK = !MK || "check" !== NK && "passed" !== NK ? null : null === (rK = null === (QK = KK.drawsIndirect) || void 0 === QK ? void 0 : QK.call(KK, eK, !0)) || void 0 === rK || rK,
          FK = "passed" === NK && !0 === oK && !0 === (null === (WK = KK.oldIntelPassDirect) || void 0 === WK ? void 0 : WK.call(KK)),
          ZK = MK && ("check" === NK || FK);
        if (MK && (ZK || !0 === (null === (UK = KK.drawCheckAsked) || void 0 === UK ? void 0 : UK.call(KK)))) {
          var xK, yK, zK, SK;
          const wK = null === (xK = ZK ? oK : null === (yK = KK.drawsIndirect) || void 0 === yK ? void 0 : yK.call(KK, eK, !1)) || void 0 === xK || xK;
          if ("pass" !== (null !== (zK = await (null === (SK = KK.oldIntelDrawCheck) || void 0 === SK ? void 0 : SK.call(KK, ZK, wK))) && void 0 !== zK ? zK : "error")) return cK("old_intel_selftest", qK)
        }
        return fK
      }(KK).finally(bK.B);
      if (ow(wK.reason)) return {
        backend: "webgpu",
        ...wK
      };
      const iK = "webgl1" === KK.override(),
        pK = "not_requested" === wK.reason && ("override" === wK.source || "claim" === wK.source),
        aK = !iK && !pK && KK.webgl1First();
      if (!iK && !aK && KK.webgl2()) return {
        backend: "webgl",
        ...wK
      };
      const AK = KK.webgl1();
      return 0 === AK.length ? {
        backend: "webgl1",
        ...wK
      } : aK && KK.webgl2() ? {
        backend: "webgl",
        ...wK
      } : {
        missing: AK
      }
    }

    function Zw(KK, wK, iK) {
      let {
        intelGen9: pK,
        webGlArm: aK,
        webGlDefaultFamily: AK
      } = wK;
      return "default" !== KK ? null : pK && iK.intelGen9OnWebGl() ? "intel_gen9" : null !== aK && iK.gpuClassOnWebGl(aK) ? "gpu_class_webgl" : AK ? "gpu_wasm_arm" : null
    }

    function xw(KK, wK) {
      let {
        source: iK
      } = wK;
      return "pack" === iK || "claim" === iK ? void 0 : (0, ZK.k)(iK, KK.defaultCompatibility)
    }

    function yw(KK) {
      const wK = KK.override(),
        iK = KK.webGpuSetting(),
        pK = null === wK && !0 !== iK && KK.Ts(),
        aK = null !== wK || null !== iK || pK ? null : KK.claimed(),
        AK = null !== wK ? "override" : !0 === iK ? "setting" : pK ? "pack" : !1 === iK ? "setting" : null !== aK ? "claim" : "default",
        XK = function(KK) {
          return "override" === KK || "setting" === KK
        }(AK);
      if ("webgl" === wK || "webgl1" === wK || "webgl" === aK || "setting" === AK && !1 === iK) return {
        source: AK,
        asked: XK,
        refused: "not_requested"
      };
      if (!KK.gpu) return {
        source: AK,
        asked: XK,
        refused: "no_webgpu_api"
      };
      const VK = "default" === AK && KK.heldBack();
      if (VK && !KK.windows()) return {
        source: AK,
        asked: XK,
        refused: "webgl_holdback"
      };
      const rK = XK ? null : function(KK, wK) {
        if (KK.offAfterLoss("pack" === wK)) return "off_after_loss";
        if (KK.fewWasmMemories()) return "few_wasm_memories";
        if (KK.firefox148()) return "firefox_148";
        return "default" === wK && KK.winOldChromium() ? "win_old_chromium" : null
      }(KK, AK);
      return null !== rK ? {
        source: AK,
        asked: XK,
        refused: VK ? "webgl_holdback" : rK
      } : {
        source: AK,
        asked: XK,
        heldBack: VK,
        gpu: KK.gpu
      }
    }
    let zw = !1;
    async function Sw(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cw();
      if (null === KK) return null;
      const iK = await Fw(wK);
      zw = !("missing" in iK) && "webgpu" === iK.backend && "claim" === iK.source, (0, gK.g)(!("missing" in iK) && "webgpu" === iK.backend);
      const pK = (0, CK.j)();
      return "missing" in iK || "webgpu" === iK.backend ? (0, qK.t)() : null !== pK && (0, qK.l)(pK.renderer), "missing" in iK ? iK : {
        ...iK,
        load: KK[iK.backend]
      }
    }

    function mw(KK, wK, iK) {
      var pK;
      return "webgpu" === KK.backend && (null !== (pK = Qi(KK, wK, "indirectDraws", "off", "on")) && void 0 !== pK ? pK : Tw(KK, iK))
    }

    function Tw(KK, wK) {
      return "vega_webgpu_no_indirect" === KK.vegaArm || (!(null === KK.adapter || !(0, YK.w)(KK.adapter, wK) || "gen9_no_indirect" !== tK.c.intel_gen9_indirect_v1) || (!(null === KK.adapter || !(0, YK.s)(KK.adapter, wK)) || null))
    }
    async function Gw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cw().gpu,
        pK = arguments.length > 3 ? arguments[3] : void 0;
      const aK = mw(KK, wK, pK);
      if (null !== aK) return aK;
      if (null === iK) return !1;
      try {
        var AK;
        const KK = await (0, OK.l)(iK.requestAdapter({
          powerPreference: "low-power"
        }).then((async KK => (null !== KK && await (0, DK.e)(KK), KK))), Ii, `the low-power requestAdapter didn't settle in ${Ii/1e3} s`);
        return (0, YK.s)(null !== (AK = null === KK || void 0 === KK ? void 0 : KK.info) && void 0 !== AK ? AK : {}, pK)
      } catch (XK) {
        return XK instanceof OK.g
      }
    }

    function Ew(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, jK.pageOperatingSystem)();
      if ("webgpu" !== KK.backend) return !1;
      const aK = Qi(KK, wK, "terrainFetch", "texture", "storage");
      return null !== aK ? aK : null !== KK.adapter && ((0, YK.j)(KK.adapter, iK) || (0, YK.h)(KK.adapter, pK))
    }

    function kw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jK.pageOperatingSystem)();
      if ("webgpu" !== KK.backend) return !1;
      const pK = Qi(KK, wK, "terrainSlots", "offset", "instance");
      return null !== pK ? pK : null !== KK.adapter && null !== iK && (0, YK.g)(KK.adapter, iK)
    }

    function lw(KK, wK) {
      if ("webgpu" !== KK.backend) return !1;
      const iK = Qi(KK, wK, "skyOrder", "early", "last");
      return null !== iK ? iK : null !== KK.adapter && (0, XK.g)(KK.adapter.vendor, KK.adapter.architecture) === sw
    }
    const nw = new Set(["android", "chrome_os", "linux"]);

    function Bw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jK.pageOperatingSystem)();
      if ("webgpu" !== KK.backend) return !1;
      const pK = Qi(KK, wK, "uploadCopies", "off", "on");
      return null !== pK ? pK : !("compatibility_mode" !== KK.reason || null === iK || !nw.has(iK)) || null !== KK.adapter && "powervr_rogue" === (0, XK.g)(KK.adapter.vendor, KK.adapter.architecture)
    }

    function Ki(KK, wK, iK) {
      if ("webgpu" !== KK.backend) return !1;
      const pK = Qi(KK, wK, "sceneDepth", "off", "on");
      return null !== pK ? pK : null !== KK.adapter && (0, YK.m)(KK.adapter, iK)
    }

    function wi(KK, wK) {
      return "webgl" === KK.backend || "webgl1" === KK.backend ? Qi(KK, wK, "instancedTerrain", "1", "0") : null
    }

    function ii(KK, wK, iK) {
      var pK;
      return "webgl" !== KK.backend ? null : null !== (pK = Qi(KK, wK, "lifeformFold", "1", "0")) && void 0 !== pK ? pK : !iK && null
    }

    function ai(KK, wK) {
      if ("webgl" === KK.backend) {
        var iK;
        const pK = !0 === Qi(KK, wK, "glFenceTrim", "on", "off"),
          aK = !0 === Qi(KK, wK, "constantArrays", "on", "off"),
          AK = null !== (iK = Qi(KK, wK, "particleRecords", "inst", "tex")) && void 0 !== iK ? iK : "inst" === tK.c.infernal_records_inst_v1;
        return (pK ? FK.f : 0) | (aK ? FK.e : 0) | (AK ? FK.m : 0)
      }
      if ("webgpu" === KK.backend) {
        return (!0 === Qi(KK, wK, "gpuWorkDoneTrim", "on", "off") ? FK.j : 0) | ("vega_webgpu_pacing" === KK.vegaArm ? FK.t : 0)
      }
      return 0
    }

    function Ai(KK, wK) {
      if ("webgl1" !== KK.backend) return 0;
      const iK = Qi(KK, wK, "slowLinks", "on", "off");
      return null === iK ? 0 : iK ? FK.y : FK.v
    }

    function Xi(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jK.pageOperatingSystem)();
      if ("webgl" !== KK.backend) return 0;
      const pK = Qi(KK, wK, "vaoPool", "1", "0");
      if (!(null !== pK && void 0 !== pK ? pK : "ios" === iK)) return 0;
      const aK = !0 === Qi(KK, wK, "vaoPoolSize", "256", "64");
      return FK.C | (aK ? FK.A : 0)
    }

    function Vi(KK, wK) {
      return "webgpu" !== KK.backend || wK && (null === KK.adapter || !(0, uK.O)(KK.adapter))
    }

    function ri(KK, wK, iK, pK) {
      const aK = new URLSearchParams(wK).get(iK),
        AK = null !== aK && void 0 !== aK ? aK : null === KK ? null : (0, QK.f)(iK);
      return null !== AK && pK(AK) ? (zw ||= null === aK && "webgpu" === (null === KK || void 0 === KK ? void 0 : KK.backend), AK) : null
    }

    function Qi(KK, wK, iK, pK, aK) {
      const AK = ri(KK, wK, iK, (KK => KK === pK || KK === aK));
      return null === AK ? null : AK === pK
    }

    function Wi(KK) {
      return null !== KK && "missing" in KK
    }

    function Ui(KK) {
      return 1 === KK.missing.length && KK.missing[0] === Xw
    }

    function vi(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !ti(),
        iK = arguments.length > 2 ? arguments[2] : void 0;
      return wK ? function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VK.e,
          iK = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const pK = "start_failed" === KK || "pipeline_failed" === KK,
            aK = (0, aw.j)(KK, iK),
            AK = wK.turnOffWebGpuAfterDeviceLoss(pK ? "visible" : (0, uK.l)((0, cK.g)()), pK, aK);
          return zw && (0, QK.p)("webgpuLoss"), wK.isWebGpuOffAfterLoss() && "webgpu" === ew(PK.f.getItem(UK.g)) && PK.f.removeItem(UK.g), (0, rK.p)("webgpuloss") && (0, WK.d)((wK => {
            var iK;
            wK.noteWebGpuLoss(AK ? KK : `${KK}, which nothing kept`, null !== (iK = aK.message) && void 0 !== iK ? iK : null)
          })), AK
        } catch {
          return !1
        }
      }(KK, VK.e, iK) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
    }
    const si = "framePacing";

    function ji(KK, wK) {
      const iK = ri("webgpu" === (null === wK || void 0 === wK ? void 0 : wK.backend) ? wK : null, KK, si, (KK => /^\d{1,9}$/.test(KK)));
      return null !== iK ? Number(iK) : "webgpu" === (null === wK || void 0 === wK ? void 0 : wK.backend) && "vega_webgpu_pacing" === wK.vegaArm ? gw : void 0
    }

    function ti() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === ew(new URLSearchParams(KK).get(UK.e))
      } catch {
        return !1
      }
    }

    function Ri(KK) {
      return !!Pi(KK) || KK instanceof Error && !(KK instanceof WebAssembly.RuntimeError) && KK.message.startsWith(`${JK.J.RenderSurfaceUnusable}:`)
    }
    const ci = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function Pi(KK) {
      const wK = KK instanceof dK.b ? KK.trap : KK,
        {
          name: iK,
          message: pK
        } = null !== wK && void 0 !== wK ? wK : {};
      return "InvalidStateError" === iK && "string" === typeof pK && (pK.startsWith("GPUDevice.") || ci.test(pK))
    }

    function ui(KK, wK) {
      return KK === gi ? Ri(wK) ? "start_failed" : null : Pi(wK) ? "frames_refused" : null
    }

    function Yi(KK) {
      const wK = KK;
      return "function" === typeof wK.WE && "function" === typeof wK.yE ? wK : null
    }

    function qi(KK) {
      return "function" === typeof KK.tj ? KK : null
    }
    const gi = "openRenderer";
    const Ii = 5e3,
      Li = 15e3;
    async function Hi(KK, wK, iK, pK, aK, AK) {
      const XK = () => (0, OK.l)(function(KK, wK, iK, pK, aK, AK) {
          const XK = (0, dK.c)(KK, wK, (() => KK.tj(iK, pK, aK, AK.indirectHangs, AK.storagePullBreaks, AK.splitPassBreaks, AK.earlySky, AK.instancedTerrain, AK.cellLight, AK.framesAhead, AK.webGpuRestores, AK.bufferCopiesCrash, AK.khrWarmLinks, AK.heldFrames, AK.lifeformFold, AK.underwaterTwins, AK.iosWebKit15, AK.firstInstanceBreaks, AK.ios15SerialLinks))),
            {
              firstVertex: VK
            } = AK,
            rK = void 0 !== KK.pwK;
          return void 0 !== VK || rK ? XK.then((KK => (void 0 !== VK && (0, eK.c)(iK, VK), rK && (0, oK.b)(iK), KK))) : XK
        }(KK, wK, iK, pK, aK, AK), Li, `${JK.J.RenderSurfaceUnusable}: the renderer didn't open in ${Li/1e3} s`, bi),
        VK = new fK.f(iK);
      try {
        return await XK()
      } catch (rK) {
        if (!(0, fK.h)(rK)) throw rK;
        const KK = await VK.waitForRestore();
        if ("restored" !== KK) throw rK.message += "not_restored" === KK ? `; not restored in ${fK.d/1e3} s` : "; no loss event", rK;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await XK()
      } finally {
        VK.stop()
      }
    }
    async function Ni(KK, wK, iK, pK, aK, AK) {
      if ("function" !== typeof KK.jKK) throw new Error("this core has no set_renderer");
      const XK = await Hi(wK, gi, iK, aK, pK, AK);
      try {
        KK.jKK(XK)
      } catch (VK) {
        throw bi(XK), VK
      }
    }

    function bi(KK) {
      try {
        KK.free()
      } catch {}
    }
  },
  42387: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      g: () => cK,
      j: () => tK,
      m: () => RK,
      o: () => vK,
      q: () => sK,
      r: () => WK,
      t: () => UK,
      u: () => jK
    });
    class pK extends Error {
      constructor(KK) {
        super(`the join's code did not load: ${KK instanceof Error?KK.message:String(KK)}`, {
          cause: KK
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === KK || void 0 === KK ? void 0 : KK.request
      }
    }
    let aK = null,
      AK = null,
      XK = null;
    const VK = [];
    let rK = null;

    function QK(KK, wK) {
      try {
        KK(wK)
      } catch (iK) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", iK)
      }
    }

    function WK() {
      return rK
    }

    function UK(KK) {
      null === rK ? VK.push(KK) : QK(KK, rK)
    }

    function vK(KK) {
      return aK ??= Promise.all([iK.e(102), iK.e(139), iK.e(227), iK.e(106), iK.e(265), iK.e(308), iK.e(166), iK.e(291), iK.e(136), iK.e(347), iK.e(348), iK.e(312), iK.e(111), iK.e(113), iK.e(290), iK.e(170), iK.e(269), iK.e(60), iK.e(127), iK.e(349), iK.e(335), iK.e(322), iK.e(307), iK.e(82)]).then((() => iK(45786))).then((wK => {
        wK.loadAudio(KK), rK = wK;
        for (const KK of VK.splice(0)) QK(KK, wK);
        return wK
      })).catch((KK => {
        throw aK = null, KK
      })), aK
    }
    async function sK(KK, wK) {
      try {
        const iK = await vK(KK);
        await iK.loadClientGame(wK)
      } catch (iK) {
        throw new pK(iK)
      }
    }

    function jK(KK, wK) {
      AK = {
        running: KK,
        shell: wK
      }
    }

    function tK() {
      return XK
    }
    async function RK(KK) {
      const wK = AK;
      if ((null === wK || void 0 === wK ? void 0 : wK.running) !== KK) throw new Error("the core's session has ended");
      const iK = await vK(wK.shell.audio).catch((KK => {
        throw new pK(KK)
      }));
      if (null !== XK) return XK;
      if (AK !== wK || KK.isStopped) throw new Error("the core stopped while the game code loaded");
      if (XK = iK.startGameHost(KK, wK.shell), null === XK) throw new Error("the core's shared tables didn't read, so the game can't start");
      return XK
    }

    function cK() {
      null !== XK && (null !== rK ? rK.endGameHost(XK) : XK.closeGame()), XK = null, AK = null
    }
  },
  42211: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK
    });
    const pK = {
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
  42255: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => tK,
      f: () => cK,
      g: () => VK
    });
    var pK = iK(8333),
      aK = iK(6456),
      AK = iK(1055),
      XK = iK(6471);

    function VK() {
      return (0, aK.h)() || (0, XK.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, AK.h)() ? "low" : "classic"
    }
    const rK = {
        classic: 0,
        low: 1
      },
      QK = 0,
      WK = 1,
      UK = 2,
      vK = 3,
      sK = {
        [WK]: "another build's",
        [UK]: "altered",
        [vK]: "not a look's file"
      },
      jK = {};

    function tK(KK) {
      const wK = jK[KK] ??= ("low" === KK ? iK.e(46).then((() => iK.t(45732, 17))) : iK.e(45).then((() => iK.t(45740, 17)))).then((KK => {
        let {
          default: wK
        } = KK;
        return wK
      }));
      return wK.catch((() => {
        jK[KK] === wK && delete jK[KK]
      })), wK
    }
    class RK {
      constructor(KK) {
        this.module = KK, this.loading = {}
      }
      Iq() {
        return this.module.Iq()
      }
      loaded(KK) {
        return this.module.wwK(rK[KK])
      }
      ensure(KK) {
        if (this.loaded(KK)) return Promise.resolve();
        const wK = this.loading[KK] ??= tK(KK).then((wK => {
          var iK;
          const aK = this.module.iwK(rK[KK], wK);
          if (aK !== QK) throw aK === UK && (0, pK.l)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${KK} look's file was refused (${null!==(iK=sK[aK])&&void 0!==iK?iK:aK})`)
        }));
        return wK.catch((() => {
          this.loading[KK] === wK && delete this.loading[KK]
        })), wK
      }
    }

    function cK(KK) {
      const wK = KK;
      return "function" !== typeof wK.iwK || "function" !== typeof wK.wwK ? null : new RK(wK)
    }
  },
  42257: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      g: () => WK,
      i: () => QK
    });
    var pK = iK(1635),
      aK = iK(970);
    const AK = "wasmNoContextWaited",
      XK = "wasmNoContextBlockedAt",
      VK = aK.b + 1e4;

    function rK(KK, wK) {
      return KK && (0, pK.e)(XK, wK, pK.b), (0, pK.e)(AK, wK, pK.b) ? "full" : KK && QK(wK) > 0 ? "blockLeft" : null
    }

    function QK(KK) {
      var wK;
      const iK = Number(null !== (wK = (0, pK.m)((0, pK.w)(), XK)) && void 0 !== wK ? wK : NaN) + VK - KK;
      return iK > 0 && iK <= VK ? iK : 0
    }

    function WK() {
      try {
        var KK;
        null === (KK = (0, pK.w)()) || void 0 === KK || KK.removeItem(XK)
      } catch {}
    }
  },
  42239: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => vK,
      C: () => UK,
      D: () => uK,
      G: () => PK,
      e: () => WK,
      f: () => rK,
      j: () => QK,
      m: () => jK,
      p: () => cK,
      t: () => sK,
      v: () => RK,
      y: () => tK
    });
    var pK = iK(6503),
      aK = iK(755),
      AK = iK(96);
    const XK = 1,
      VK = 3,
      rK = 4,
      QK = 8,
      WK = 16,
      UK = 32,
      vK = 64,
      sK = 128,
      jK = 512,
      tK = 256,
      RK = 1024,
      cK = 2048;

    function PK(KK, wK) {
      return 0 === wK ? KK : (null !== KK && void 0 !== KK ? KK : 0) | wK
    }

    function uK(KK) {
      var wK;
      const iK = (0, AK.pageOperatingSystem)();
      return null !== (wK = function(KK, wK, iK, pK) {
        return (iK ? pK : "android" === wK) && "webgl" === KK ? XK : void 0
      }(KK, iK, (0, AK.isMobileApp)(), (0, pK.f)())) && void 0 !== wK ? wK : function(KK, wK, iK) {
        return "windows" !== wK || "webgl" !== KK && "webgpu" !== KK || "capped" !== iK ? void 0 : VK
      }(KK, iK, aK.c.cpu_warm_links_v1)
    }
  },
  42197: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vw,
      d: () => Aw,
      e: () => uw,
      f: () => iw,
      h: () => qw,
      k: () => Rw,
      o: () => ww,
      s: () => aw,
      t: () => BK,
      v: () => rw,
      w: () => Ww,
      A: () => Cw,
      B: () => Dw,
      D: () => bw,
      E: () => tw,
      H: () => Xw,
      K: () => sw,
      O: () => Mw,
      Q: () => Jw,
      S: () => jw,
      W: () => gw,
      X: () => Pw,
      $: () => Uw,
      db: () => Ow
    });
    var pK = iK(137),
      aK = iK(26),
      AK = iK(7210),
      XK = iK(96),
      VK = iK(746),
      rK = iK(6522),
      QK = iK(2592),
      WK = iK(7540),
      UK = iK(977),
      vK = iK(970),
      sK = iK(36),
      jK = iK(2586),
      tK = iK(956),
      RK = iK(42202),
      cK = iK(42255),
      PK = iK(42257),
      uK = iK(42232),
      YK = iK(42260),
      qK = iK(42239),
      gK = iK(755),
      IK = iK(42286);
    const LK = 1,
      HK = new Set(["intel_gen7_8", "intel_gen9"]),
      hK = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      NK = HK;

    function bK(KK, wK, iK) {
      return "webgl" === KK && "windows" === wK ? iK() : null
    }

    function CK(KK) {
      return function(KK, wK, iK, pK) {
        const aK = bK(KK, wK, pK);
        if (null !== aK) return HK.has(aK) || hK.has(aK) && "capped" === iK ? LK : void 0
      }(KK.backend, (0, XK.pageOperatingSystem)(), gK.c.khr_warm_links_v1, (() => (0, IK.d)(KK)))
    }

    function DK(KK, wK, iK) {
      const pK = bK(KK, wK, iK);
      return null !== pK && hK.has(pK)
    }

    function JK(KK) {
      const {
        khr_warm_links_v1: wK,
        khr_later_links_v1: iK
      } = gK.c;
      return pK = KK.backend, aK = (0, XK.pageOperatingSystem)(), AK = iK, VK = () => (0, IK.d)(KK), "capped" === wK && "side_by_side" === AK && DK(pK, aK, VK) ? qK.p : 0;
      var pK, aK, AK, VK
    }

    function MK(KK) {
      return function(KK, wK, iK) {
        if ("android" === wK) return !1;
        const pK = bK(KK, wK, iK);
        return (null === pK || !NK.has(pK)) && void 0
      }(KK.backend, (0, XK.pageOperatingSystem)(), (() => (0, IK.d)(KK)))
    }
    var OK = iK(42288),
      dK = (iK(42343), iK(42481)),
      fK = iK(900),
      eK = iK(905),
      oK = iK(775),
      FK = iK(831);
    const ZK = new Set(["windows", "macos", "chrome_os"]);

    function xK() {
      const KK = (0, XK.getOperatingSystem)();
      if ((0, XK.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === KK ? "ios" : "other",
        os: KK
      };
      if (!(0, XK.isBlink)() || !ZK.has(KK)) return null;
      const wK = (0, VK.o)();
      if (!wK || "none" !== (0, FK.c)(wK)) return null;
      const iK = (0, eK.k)(wK.vendor, wK.renderer),
        pK = (0, fK.p)("");
      return "unknown" === iK || "other" === iK || null === pK ? null : {
        vendor: (0, XK.normaliseGpuVendor)(wK.vendor),
        family: iK,
        gpuClass: pK,
        os: KK
      }
    }

    function yK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, RK.l)(),
          override: () => (0, RK.ab)(!1)
        },
        wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xK;
      try {
        const iK = wK();
        if (null === iK) return !1;
        const pK = (0, RK.Qb)(KK);
        if (!("gpu" in pK) || pK.heldBack && (!KK.windows() || !(0, RK.y)(iK.family))) return !1;
        if ("windows" === iK.os && "qualcomm" === iK.vendor && void 0 === (0, RK.o)(KK, pK)) return !1;
        const aK = "windows" === iK.os && "intel_gen9" === iK.family,
          AK = {
            intelGen9: aK,
            webGlArm: aK ? null : (0, RK.u)(iK.gpuClass, iK.family, oK.siteUsed),
            webGlDefaultFamily: (0, RK.Kb)(iK.os, iK.family)
          };
        return null === (0, RK.p)(pK.source, AK, KK)
      } catch (iK) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", iK), !1
      }
    }
    var zK = iK(42310),
      SK = iK(2305),
      mK = iK(1009);

    function TK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (KK) {
        case "override":
          return `override:${null!==wK&&void 0!==wK?wK:"unknown"}`;
        case "setting":
          return `setting:${(0,mK.j)(!1,iK)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return KK;
        default:
          return KK
      }
    }
    var GK = iK(42247);
    const EK = "wasmJoinBuild";
    let kK = null,
      lK = null,
      nK = null;

    function BK(KK) {
      nK = KK
    }
    let Kw = !1;

    function ww() {
      Kw = !0
    }

    function iw() {
      return Kw
    }
    let pw = !1;

    function aw() {
      pw = !0
    }

    function Aw() {
      return pw
    }

    function Xw() {
      return nK
    }
    let Vw = null;

    function rw(KK) {
      Vw = KK, (0, UK.b)(KK), jK.e.noteOpened()
    }
    const Qw = "wasmClientRenderLost";

    function Ww() {
      sK.g.setItem(Qw, !0)
    }

    function Uw() {
      return !0 === sK.g.getItem(Qw)
    }

    function vw() {
      Vw = null
    }

    function sw() {
      return Vw
    }

    function jw() {
      if (null === kK) {
        sK.f.removeItem("wasmLastPick"), sK.f.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, UK.j)(), kK = (0, tK.l)().then((() => (0, RK.T)(OK.e))).then((KK => (jK.e.notePick(KK, (0, XK.pageOperatingSystem)()), function(KK) {
          if (null !== KK && !("missing" in KK) && "not_requested" === KK.reason) try {
            (0, SK.d)({
              id: "device.webgpu_not_requested",
              value: TK(KK.source, (0, RK.Y)())
            })
          } catch (wK) {
            console.error("Failed to report device.webgpu_not_requested", wK)
          }
        }(KK), iK.e(356).then((() => iK(45727))).then((KK => {
          let {
            scheduleWebGpuOffReset: wK
          } = KK;
          wK()
        }), (KK => {
          console.warn("The WebGPU setting's off reset didn't load", KK)
        })), null === KK || (0, RK.E)(KK) && (0, RK.G)(KK) || (0, PK.g)(), null === KK || (0, RK.E)(KK) || (lK = dK.b[KK.backend], (0, WK.q)(KK), aK.e.followGameGpu("webgpu" === KK.backend ? KK.adapter : null), "webgpu" === KK.backend && (0, zK.e)()), KK)))
      }
      return kK
    }

    function tw() {
      return lK
    }

    function Rw(KK) {
      return KK ? KK.load() : Promise.resolve().then((function() {
        var KK = new Error("Cannot find module '@bloxd/wasm/client'");
        throw KK.code = "MODULE_NOT_FOUND", KK
      })).then((KK => KK.bloxdWasmClient))
    }

    function Pw(KK) {
      sK.f.setItem(EK, KK)
    }

    function uw() {
      return null !== sK.f.getItem(EK)
    }

    function Yw(KK, wK) {
      const iK = sK.f.getItem(EK);
      return null === iK ? function(KK) {
        if (!1 === (0, VK.n)()) return "webgl1";
        if (void 0 !== (0, pK.b)(KK, "webgpu") && yK()) return "webgpu";
        return function() {
          try {
            return (0, RK.Mb)((0, XK.getOperatingSystem)(), VK.j)
          } catch (KK) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", KK), !1
          }
        }() ? "webgl1" : "webgl"
      }(KK) : "none" === iK ? null : "string" === typeof iK && void 0 !== (0, pK.b)(KK, iK) ? iK : (wK && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(iK)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function qw() {
      if (null === OK.e) return Rw(null);
      const KK = Yw(OK.e, !0);
      return "webgl" === KK && (0, cK.b)((0, cK.g)()).catch((() => {})), null === KK ? null : OK.e[KK]()
    }

    function gw() {
      if (null !== kK || null === OK.e) return;
      const KK = Yw(OK.e, !1);
      ("webgl" === KK || "webgpu" === KK && (0, VK.m)()) && (0, GK.c)()
    }
    let Iw = null,
      Lw = null,
      Hw = !1,
      hw = null,
      Nw = null;

    function bw() {
      return Iw ??= jw().then((async KK => {
        const wK = null !== KK && !(0, RK.E)(KK),
          iK = wK ? CK(KK) : void 0,
          pK = wK && (0, QK.d)(),
          aK = {
            indirectHangs: wK && await (0, RK.gb)(KK, window.location.search),
            storagePullBreaks: wK && (0, RK.zb)(KK, window.location.search),
            firstInstanceBreaks: wK && (0, RK.fb)(KK, window.location.search),
            splitPassBreaks: wK && (0, RK.vb)(KK, window.location.search),
            earlySky: wK && (0, RK.eb)(KK, window.location.search),
            instancedTerrain: wK ? (0, RK.hb)(KK, window.location.search) : null,
            cellLight: wK && await (0, AK.i)("cellLight"),
            framesAhead: (0, RK.t)(window.location.search, wK ? KK : null),
            webGpuRestores: !wK || (0, RK.Eb)(KK, (0, YK.d)()),
            bufferCopiesCrash: wK && (0, RK.bb)(KK, window.location.search),
            firstVertex: wK ? (0, uK.e)(KK.backend, window.location.search) : void 0,
            khrWarmLinks: iK,
            underwaterTwins: wK ? MK(KK) : void 0,
            heldFrames: wK ? (0, qK.G)((0, qK.D)(KK.backend), (0, RK.pb)(KK, window.location.search) | (0, RK.Cb)(KK, window.location.search) | (0, RK.tb)(KK, window.location.search) | JK(KK)) : void 0,
            lifeformFold: wK ? (0, RK.lb)(KK, window.location.search, pK) : null,
            iosWebKit15: wK ? pK : void 0,
            ios15SerialLinks: pK ? (0, rK.h)() : void 0
          };
        return Lw = aK.indirectHangs, Hw = wK && function(KK) {
          return DK(KK.backend, (0, XK.pageOperatingSystem)(), (() => (0, IK.d)(KK)))
        }(KK), hw = !aK.webGpuRestores, Nw = wK && "webgpu" === KK.backend && null !== KK.adapter && (0, vK.O)(KK.adapter), aK
      })), Iw
    }

    function Cw() {
      return Lw
    }

    function Dw() {
      return Hw
    }

    function Jw() {
      return hw
    }

    function Mw() {
      return Nw
    }
    async function Ow() {
      const KK = null === kK ? null : await kK;
      return null !== KK && (0, RK.E)(KK) && (kK = null, Iw = null, Lw = null, hw = null), jw()
    }
  },
  42232: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      e: () => AK
    });
    var pK = iK(905);
    const aK = "provokingVertex";

    function AK(KK, wK) {
      if ("webgl" !== KK) return;
      const iK = new URLSearchParams(wK).get(aK);
      return "first" === iK || "last" !== iK && null
    }
    const XK = new WeakSet;

    function VK(KK, wK) {
      var iK, aK;
      let AK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (iK = null === (aK = globalThis.navigator) || void 0 === aK ? void 0 : aK.userAgent) && void 0 !== iK ? iK : "";
      try {
        !1 === wK || XK.has(KK) || (XK.add(KK), KK.addEventListener("webglcontextrestored", (() => {
          VK(KK, wK, AK)
        })));
        const iK = KK.getContext("webgl2");
        if (null === iK || iK.isContextLost()) return !1;
        if (!(null !== wK && void 0 !== wK ? wK : function(KK, wK) {
            var iK, aK;
            const AK = KK.getExtension("WEBGL_debug_renderer_info");
            if (null === AK) return !1;
            return function(KK, wK, iK) {
              return iK.includes("Windows") && "adreno_6" === (0, pK.k)(KK, wK)
            }(String(null !== (iK = KK.getParameter(AK.UNMASKED_VENDOR_WEBGL)) && void 0 !== iK ? iK : ""), String(null !== (aK = KK.getParameter(AK.UNMASKED_RENDERER_WEBGL)) && void 0 !== aK ? aK : ""), wK)
          }(iK, AK))) return !1;
        const aK = iK.getExtension("WEBGL_provoking_vertex");
        return null !== aK && (aK.provokingVertexWEBGL(aK.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (rK) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", rK), !1
      }
    }
  },
  42253: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK,
      f: () => VK,
      j: () => WK,
      n: () => XK
    });
    var pK = iK(990),
      aK = iK(1e3);
    let AK;

    function XK(KK) {
      var wK;
      const iK = AK;
      return AK = void 0, null !== (wK = rK(KK)) && void 0 !== wK ? wK : iK
    }

    function VK(KK) {
      let wK;
      try {
        wK = rK(KK), void 0 !== wK && (AK = wK, (0, aK.h)((0, pK.v)(wK.reason, wK.message)))
      } catch (iK) {
        console.warn("Couldn't keep the WebGPU loss's cause", iK)
      }
      return wK
    }

    function rK(KK) {
      var wK;
      const iK = null === KK || void 0 === KK || null === (wK = KK.Rk) || void 0 === wK ? void 0 : wK.call(KK),
        pK = null === KK || void 0 === KK ? void 0 : KK.Wk();
      if (void 0 === pK) return;
      const aK = new Error(pK);
      return void 0 !== iK && (aK.reason = iK), aK
    }

    function QK(KK) {
      return KK instanceof Error ? KK : void 0
    }

    function WK(KK, wK) {
      return "lost" !== KK && "frames_refused" !== KK ? {} : (0, pK.v)("frames_refused" === KK ? KK : null === wK || void 0 === wK ? void 0 : wK.reason, null === wK || void 0 === wK ? void 0 : wK.message)
    }
  },
  42288: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      e: () => AK
    });
    var pK = iK(42292);
    const aK = new WeakSet;
    const AK = {
        webgpu: async () => (function() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === KK || aK.has(KK.prototype)) return;
          aK.add(KK.prototype);
          const wK = KK.prototype.requestDevice;
          KK.prototype.requestDevice = function(KK) {
            var iK;
            const aK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.requiredLimits) && void 0 !== iK ? iK : {},
              AK = Object.keys(aK).filter((KK => !(KK in this.limits)));
            if (0 === AK.length) return wK.call(this, KK);
            const XK = Object.fromEntries(Object.entries(aK).filter((KK => {
              let [wK] = KK;
              return wK in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${AK.join(", ")}`), (0, pK.reportDroppedRequiredLimits)(AK), wK.call(this, {
              ...KK,
              requiredLimits: XK
            })
          }
        }(), (await iK.e(7).then((() => iK(45745)))).bloxdWasmWebgpu),
        webgl: async () => (await iK.e(5).then((() => iK(45750)))).bloxdWasmWebgl,
        webgl1: async () => (await iK.e(6).then((() => iK(45761)))).bloxdWasmWebgl1
      },
      XK = async () => (await iK.e(4).then((() => iK(45769)))).compileAnimationPackInWasm
  },
  42286: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK
    });
    var pK = iK(905),
      aK = iK(96),
      AK = iK(746);
    const XK = new Set(["android", "ios"]);
    let VK = null;

    function rK() {
      return VK ??= function() {
        let KK = null;
        try {
          var wK, iK, aK;
          const XK = document.createElement("canvas"),
            VK = {
              powerPreference: AK.b
            };
          if (KK = null !== (wK = XK.getContext("webgl2", VK)) && void 0 !== wK ? wK : XK.getContext("webgl", VK), !KK) return null;
          const rK = KK.getExtension("WEBGL_debug_renderer_info");
          if (!rK) return "unknown";
          const QK = String(null !== (iK = KK.getParameter(rK.UNMASKED_RENDERER_WEBGL)) && void 0 !== iK ? iK : "");
          return "" === QK ? "unknown" : (0, pK.k)(String(null !== (aK = KK.getParameter(rK.UNMASKED_VENDOR_WEBGL)) && void 0 !== aK ? aK : ""), QK)
        } catch {
          return null
        } finally {
          try {
            var XK, VK;
            null === (XK = KK) || void 0 === XK || null === (VK = XK.getExtension("WEBGL_lose_context")) || void 0 === VK || VK.loseContext()
          } catch {}
        }
      }(), VK
    }

    function QK(KK) {
      const wK = (0, aK.pageOperatingSystem)();
      return null === wK ? null : function(KK, wK, iK) {
        const aK = "software_adapter" === KK.reason ? null : KK.adapter,
          AK = null === aK || "" === aK.vendor ? null : (0, pK.g)(aK.vendor, aK.architecture);
        return null !== AK && "other_intel" !== AK ? AK : XK.has(wK) ? null : iK()
      }(KK, wK, rK)
    }
  },
  42247: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      f: () => rK
    });
    var pK = iK(746);
    let aK = !1;

    function AK() {
      let KK = null;
      try {
        return KK = document.createElement("canvas").getContext("webgl2"), null !== KK
      } catch {
        return !1
      } finally {
        try {
          var wK, iK;
          null === (wK = KK) || void 0 === wK || null === (iK = wK.getExtension("WEBGL_lose_context")) || void 0 === iK || iK.loseContext()
        } catch {}
      }
    }

    function XK() {
      "hidden" === document.visibilityState && (aK = !1, document.removeEventListener("visibilitychange", XK))
    }

    function VK() {
      aK || "visible" !== document.visibilityState || !(0, pK.m)() && !AK() || (aK = !0, document.addEventListener("visibilitychange", XK))
    }

    function rK() {
      return aK || AK()
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);