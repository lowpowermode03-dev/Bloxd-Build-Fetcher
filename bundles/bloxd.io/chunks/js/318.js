export const id = 318;
export const ids = [318];
export const modules = {
  42634: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      h: () => ID,
      k: () => TD,
      o: () => mD,
      p: () => vD,
      q: () => sD
    });
    class cD extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function mD(DD) {
      return DD instanceof RangeError && /call stack/i.test(DD.message) || DD instanceof Error && "InternalError" === DD.name && /recursion/i.test(DD.message)
    }
    const kD = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function TD(DD) {
      var ED;
      return DD instanceof WebAssembly.RuntimeError || DD instanceof cD || mD(DD) && kD.test(null !== (ED = DD.stack) && void 0 !== ED ? ED : "")
    }

    function vD(DD, ED) {
      if (TD(DD)) throw DD;
      console.error(ED, DD)
    }

    function nD(DD, ED, aD, mD, kD) {
      if (ED % mD !== 0 || ED + aD > DD.byteLength) throw new cD(`${kD}: ${aD} bytes at ${ED}, ${mD}-aligned, outside ${DD.byteLength} bytes of memory`)
    }

    function sD(DD, ED, aD, cD, mD) {
      return 0 === aD ? null : (nD(ED, aD, cD * DD.BYTES_PER_ELEMENT, DD.BYTES_PER_ELEMENT, mD), new DD(ED, aD, cD))
    }

    function ID(DD, ED, aD, cD, mD) {
      return 0 === ED ? null : (nD(DD, ED, aD, cD, mD), new DataView(DD, ED, aD))
    }
  },
  42506: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => Wa,
      c: () => yE,
      f: () => Pa,
      g: () => KE,
      k: () => xE,
      o: () => LE,
      q: () => ya,
      u: () => NE,
      y: () => PE,
      A: () => ea,
      C: () => na,
      F: () => sa,
      J: () => ja,
      K: () => Ca,
      M: () => Aa,
      Q: () => fE,
      U: () => XE,
      V: () => rE,
      X: () => HE,
      Y: () => OE,
      ab: () => gE,
      bb: () => pE,
      db: () => YE,
      fb: () => Da,
      ib: () => Ea,
      kb: () => ba,
      lb: () => aa,
      pb: () => ca,
      sb: () => dE,
      tb: () => UE,
      vb: () => ma,
      xb: () => ka,
      yb: () => nE,
      Ab: () => sE,
      Db: () => Ia,
      Eb: () => WE,
      Gb: () => AE,
      Jb: () => Sa,
      Nb: () => iE,
      Qb: () => Va,
      Yb: () => uE,
      Ub: () => IE
    });
    var cD = aD(795),
      mD = aD(442),
      kD = aD(918),
      TD = aD(925),
      vD = aD(25),
      nD = aD(2381),
      sD = aD(1669),
      ID = aD(7662),
      uD = aD(1001),
      yD = aD(994),
      SD = aD(6482),
      CD = aD(104),
      FD = aD(785),
      jD = aD(806),
      VD = aD(985),
      eD = aD(44),
      bD = aD(979),
      WD = aD(765),
      wD = aD(6718),
      MD = aD(6959),
      AD = aD(6473),
      PD = aD(1036),
      ND = aD(1059),
      GD = aD(955),
      tD = aD(967),
      KD = aD(779),
      HD = aD(771),
      QD = aD(769),
      rD = aD(8578),
      qD = aD(42511),
      BD = aD(1144),
      JD = aD(42519),
      RD = aD(42524),
      XD = aD(42529),
      oD = aD(39963),
      LD = aD(42537),
      xD = aD(39982),
      iD = aD(42545);
    const zD = 64,
      fD = 5e3,
      lD = 8,
      hD = 4,
      YD = zD * hD,
      UD = [0, 0, 0, 255],
      pD = [{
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
      gD = 4,
      ZD = [{
        x: 16,
        y: 16,
        color: pD[0].color
      }, {
        x: 48,
        y: 16,
        color: pD[1].color
      }, {
        x: 16,
        y: 48,
        color: pD[2].color
      }, {
        x: 48,
        y: 48,
        color: pD[3].color
      }, {
        x: 28,
        y: 28,
        color: pD[4].color
      }, {
        x: 35,
        y: 35,
        color: pD[4].color
      }, {
        x: 0,
        y: 0,
        color: UD
      }, {
        x: 63,
        y: 63,
        color: UD
      }, {
        x: 1,
        y: 32,
        color: UD
      }, {
        x: 32,
        y: 1,
        color: UD
      }, {
        x: 32,
        y: 62,
        color: UD
      }, {
        x: 62,
        y: 32,
        color: UD
      }],
      OD = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function dD(DD, ED) {
      const aD = "rgba8unorm";
      DD.pushErrorScope("validation");
      const cD = DD.createShaderModule({
          code: OD
        }),
        mD = DD.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: cD,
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
            module: cD,
            entryPoint: "fs",
            targets: [{
              format: aD
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        kD = (ED, aD) => {
          const cD = DD.createBuffer({
            size: aD.byteLength,
            usage: ED | GPUBufferUsage.COPY_DST
          });
          return DD.queue.writeBuffer(cD, 0, aD), cD
        },
        TD = kD(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        vD = kD(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        nD = kD(GPUBufferUsage.VERTEX, new Uint8Array(pD.flatMap((DD => {
          let {
            color: ED
          } = DD;
          return [...ED]
        })))),
        sD = kD(GPUBufferUsage.STORAGE, new Float32Array(pD.flatMap((DD => {
          let {
            rect: ED
          } = DD;
          return [...ED]
        })))),
        ID = DD.createBindGroup({
          layout: mD.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: sD
            }
          }]
        }),
        uD = DD => {
          DD.setPipeline(mD), DD.setBindGroup(0, ID), DD.setVertexBuffer(0, TD), DD.setVertexBuffer(1, nD), DD.setIndexBuffer(vD, "uint16")
        };
      let yD = null;
      if (ED) {
        const ED = DD.createRenderBundleEncoder({
          colorFormats: [aD],
          sampleCount: 4
        });
        uD(ED), ED.drawIndexedIndirect(kD(GPUBufferUsage.INDIRECT, new Uint32Array([6, gD, 0, 0, 0])), 0), yD = ED.finish()
      }
      const SD = [zD, zD],
        CD = DD.createTexture({
          size: SD,
          format: aD,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        FD = DD.createTexture({
          size: SD,
          format: aD,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        jD = DD.createBuffer({
          size: YD * zD,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        VD = DD.createCommandEncoder(),
        eD = VD.beginRenderPass({
          colorAttachments: [{
            view: CD.createView(),
            resolveTarget: FD.createView(),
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
      return uD(eD), null === yD ? eD.drawIndexed(6, gD) : (eD.executeBundles([yD]), uD(eD)), eD.drawIndexed(6, 1, 0, 0, gD), eD.end(), VD.copyTextureToBuffer({
        texture: FD
      }, {
        buffer: jD,
        bytesPerRow: YD
      }, SD), DD.queue.submit([VD.finish()]), null !== await DD.popErrorScope() ? "error" : (await jD.mapAsync(GPUMapMode.READ), new Uint8Array(jD.getMappedRange().slice(0)))
    }
    async function DE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fD,
        cD = null,
        mD = !1;
      const kD = async () => {
        const aD = await DD.requestAdapter({
          powerPreference: HD.b
        });
        if (null === aD) return "error";
        const kD = await aD.requestDevice();
        if (mD) return kD.destroy(), "timeout";
        cD = kD;
        const TD = cD.lost.then((() => "error")),
          vD = await Promise.race([dD(cD, ED), TD]);
        return "error" === vD ? "error" : function(DD) {
          return !(DD.length < YD * zD) && ZD.every((ED => {
            let {
              x: aD,
              y: cD,
              color: mD
            } = ED;
            const kD = cD * YD + aD * hD;
            return mD.every(((ED, aD) => Math.abs(DD[kD + aD] - ED) <= lD))
          }))
        }(vD) ? "pass" : "misdraw"
      };
      try {
        return await (0, BD.l)(kD(), aD, `the old Intel draw check didn't settle in ${aD/1e3} s`)
      } catch (vD) {
        return vD instanceof BD.f ? (mD = !0, "timeout") : (console.warn("The old Intel draw check failed.", vD), "error")
      } finally {
        var TD;
        null === (TD = cD) || void 0 === TD || TD.destroy()
      }
    }
    const EE = "oldIntelDrawCheck";

    function aE() {
      try {
        return new URLSearchParams(window.location.search).has(EE)
      } catch {
        return !1
      }
    }
    async function cE(DD, ED) {
      const aD = navigator.gpu,
        cD = void 0 === aD ? "error" : await DE(aD, ED);
      return DD && (0, KD.A)(cD, ED), (0, KD.d)(cD), console.info(`Old Intel draw check: ${cD}.`), cD
    }
    var mE = aD(42551);
    const kE = "bloxd-webgpuOffAfterLoss",
      TE = "context:webgl",
      vE = "probe:threw";

    function nE(DD) {
      return DD.includes("Web page caused context loss and was blocked")
    }

    function sE(DD) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(DD) || DD.includes("disabled by enterprise policy or commandline switch") || DD.includes("WebGL is currently disabled")
    }

    function IE() {
      const DD = document.createElement("canvas");
      let ED = "";
      DD.addEventListener("webglcontextcreationerror", (DD => {
        ED = DD.statusMessage
      }));
      try {
        var aD, cD;
        null === (aD = DD.getContext("webgl")) || void 0 === aD || null === (cD = aD.getExtension("WEBGL_lose_context")) || void 0 === cD || cD.loseContext()
      } catch (mD) {
        return String(mD)
      }
      return ED
    }

    function uE(DD) {
      let ED;
      try {
        ED = DD.getContext("webgl", {
          powerPreference: HD.b
        })
      } catch {
        ED = null
      }
      if (null === ED) return null;
      let aD = null;
      try {
        const DD = ED.getParameter(ED.MAX_TEXTURE_SIZE);
        aD = "number" === typeof DD && DD > 0 ? DD : null
      } catch {
        aD = null
      }
      try {
        var cD;
        null === (cD = ED.getExtension("WEBGL_lose_context")) || void 0 === cD || cD.loseContext()
      } catch {}
      return aD
    }
    const yE = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      SE = "mali_valhall",
      CE = "mali_bifrost",
      FE = "adreno_6",
      jE = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const VE = new Set(["nvidia_pre_turing"]),
      eE = new Set(["intel_gen7_8"]),
      bE = new Set(["intel_gen11"]);

    function WE(DD, ED) {
      return eE.has(ED) || "chrome_os" === DD && bE.has(ED)
    }
    const wE = 2,
      ME = new Set(["powervr_rogue"]);

    function AE(DD, ED) {
      if ("chrome_os" !== DD) return !1;
      const aD = ED();
      return null !== aD && ME.has((0, TD.j)(aD.vendor, aD.renderer))
    }

    function PE(DD) {
      return VE.has(DD)
    }

    function NE(DD, ED, aD) {
      if ("android_qualcomm" === DD && ED === FE && "mobileAndroid" === aD) return "adreno6_webgl2";
      if (!yE.has(DD)) return null;
      if ("android_arm" === DD && ED === CE) return "bifrost_webgl2";
      if ("chromeos_intel" === DD) return "cros_intel_webgl2";
      const cD = "windows_intel_low" === DD ? jE.get(ED) : void 0;
      return void 0 !== cD ? cD : "android_arm" === DD && ED === SE && "mobileAndroid" !== aD ? "webgpu_default" : "webgl_default"
    }

    function GE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return BE((() => {
        var aD, cD, mD, vD;
        const nD = null !== (aD = null === (cD = DD.info) || void 0 === cD ? void 0 : cD.vendor) && void 0 !== aD ? aD : "";
        return "windows" === (0, CD.getOperatingSystem)() && "" !== nD && "intel" !== (0, CD.normaliseGpuVendor)(nD) ? null : ((0, CD.seedGpuVendor)(nD), (0, ND.f)() ? "webgl_default" : NE((0, kD.l)(), function(DD, ED, aD) {
          let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return aD !== CE || "" !== DD && !(0, TD.q)(DD, CE) ? cD && null !== aD && (0, TD.q)(DD, aD) ? aD : (0, TD.g)(DD, ED) : CE
        }(nD, null !== (mD = null === (vD = DD.info) || void 0 === vD ? void 0 : vD.architecture) && void 0 !== mD ? mD : "", (0, TD.s)(), ED), jD.siteUsed))
      }))
    }

    function tE(DD) {
      return BE((() => {
        var ED;
        let aD = !1,
          mD = null;
        const vD = function(DD, ED, aD) {
          const cD = ED.architecture.toLowerCase(),
            mD = DD => "" === cD || DD.includes(cD);
          if ("windows" !== DD || "amd" !== (0, CD.normaliseGpuVendor)(ED.vendor) || ![...wD.e.values()].some(mD)) return !1;
          const TD = aD(),
            vD = null === TD ? void 0 : (0, kD.n)(TD.renderer),
            nD = void 0 === vD ? void 0 : wD.e.get(vD);
          return void 0 !== nD && mD(nD)
        }(null !== (ED = (0, CD.pageOperatingSystem)()) && void 0 !== ED ? ED : "other", DD, (() => {
          var DD;
          return aD = !0, mD = null !== (DD = (0, HD.h)()) && void 0 !== DD ? DD : (0, HD.t)(), mD
        }));
        if ((0, wD.r)(vD, aD ? function(DD, ED, aD) {
            const cD = null === aD ? "unknown" : (0, wD.f)(aD.renderer);
            return DD || "other" === cD && null !== aD && function(DD, ED) {
              const aD = (0, TD.j)(ED.vendor, ED.renderer),
                cD = (0, TD.g)(DD.vendor, DD.architecture);
              if ("amd_gcn" === aD && "amd_gcn" === cD) return /vega/i.test(ED.renderer);
              return "other_amd" === aD || ("other_amd" === cD ? (0, TD.q)("amd", aD) : aD === cD)
            }(ED, aD) ? cD : "unknown"
          }(vD, DD, mD) : "" === DD.vendor ? "unknown" : "other"), !vD) return null;
        const nD = FD.b.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== nD && cD.Fb.has(nD) ? "vega_webgl2" : nD
      }))
    }

    function KE() {
      var DD;
      return {
        gpu: null !== (DD = navigator.gpu) && void 0 !== DD ? DD : null,
        webgl2: iD.i,
        webgl1: () => function(DD) {
          let ED, aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qD.c;
          try {
            ED = DD.getContext("webgl")
          } catch {
            ED = null
          }
          if (null === ED) return [TE];
          const cD = [];
          try {
            for (const mD of aD.extensions) null === ED.getExtension(mD) && cD.push(mD);
            for (const [mD, kD] of Object.entries(aD.limits)) {
              const DD = ED[mD],
                aD = "number" === typeof DD ? ED.getParameter(DD) : null;
              ("number" !== typeof aD || aD < kD) && cD.push(`limit:${mD}`)
            }
            const DD = ED.getShaderPrecisionFormat(ED.VERTEX_SHADER, ED.HIGH_FLOAT);
            (null === DD || DD.precision < aD.vertexHighFloatBits) && cD.push("precision:vertex_high_float")
          } catch {
            cD.push(vE)
          }
          try {
            var mD;
            null === (mD = ED.getExtension("WEBGL_lose_context")) || void 0 === mD || mD.loseContext()
          } catch {}
          return cD
        }(document.createElement("canvas")),
        webgl1First: () => JE((() => AE((0, CD.getOperatingSystem)(), HD.t))),
        offAfterLoss: DD => JE((() => DD ? (0, bD.K)() : vD.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: tD.e,
        firefox148: GD.d,
        winOldChromium: () => PD.k,
        oldIntelDriver: DD => JE((() => (0, WD.f)(DD))),
        intelGen9: DD => JE((() => (0, WD.o)(DD))),
        storeIntelGen9Verdict: DD => {
          eD.h.setItem(WD.D, DD)
        },
        gpuClassWebGlArm: GE,
        storeGpuClassVerdict: DD => {
          eD.h.setItem(WD.C, DD)
        },
        gpuClassOnWebGl: DD => (0, PD.c)(DD),
        webGlDefaultFamily: DD => {
          var ED;
          const aD = (0, TD.g)(DD.vendor, DD.architecture);
          return WE(null !== (ED = (0, CD.pageOperatingSystem)()) && void 0 !== ED ? ED : "other", aD) || "vega_webgl2" === tE(DD)
        },
        storeWebGlDefaultFamilyVerdict: DD => {
          eD.h.setItem(WD.M, DD);
          const ED = JE((() => {
            const ED = (0, CD.pageOperatingSystem)();
            if ("chrome_os" !== ED && "windows" !== ED) return !1;
            const aD = eD.h.getItem(WD.C);
            if ("windows" === ED && !AD.e.has(aD)) return !1;
            const cD = (0, HD.f)();
            return (0, AD.h)({
              gpuClass: (0, kD.l)(),
              webGpuSettingOn: !0 === eD.h.getItem(mD.Fc),
              classVerdict: aD,
              classVerdictOnWebGl: (0, PD.c)(aD),
              familyVerdictOnWebGl: DD,
              adapterFamily: null === cD ? null : (0, TD.g)(cD.vendor, cD.architecture)
            })
          }));
          (0, AD.i)(ED)
        },
        vegaWebGpuArm: tE,
        storeOldIntelSeen: KD.c,
        oldIntelDefault: KD.v,
        oldIntelDrawCheck: cE,
        drawsIndirect: (DD, ED) => !0 !== BE((() => ED ? hE(DD) : lE(DD, window.location.search))),
        oldIntelPassDirect: KD.i,
        drawCheckAsked: aE,
        override: () => {
          var DD, ED;
          const aD = qE();
          return QE ??= null !== (DD = null === aD || void 0 === aD ? void 0 : aD.from) && void 0 !== DD ? DD : null, null !== (ED = null === aD || void 0 === aD ? void 0 : aD.asked) && void 0 !== ED ? ED : null
        },
        claimed: () => {
          const DD = RE((0, sD.f)());
          return "webgpu" === DD && (0, ND.f)() ? null : DD
        },
        webGpuSetting: () => {
          if ((0, ND.f)()) return null;
          if ("setting" === (0, yD.m)()) return !1;
          const DD = eD.h.getItem(mD.Fc);
          return "boolean" === typeof DD ? DD : null
        },
        heldBack: () => PD.d,
        storeHoldbackSpared: DD => {
          eD.h.setItem(WD.z, DD)
        },
        intelGen9OnWebGl: () => PD.g,
        yC: () => JE((() => (0, SD.d)(CD.featureFlags.settings.canUseShaderPacks))),
        windows: () => JE((() => "windows" === (0, CD.getOperatingSystem)())),
        defaultCompatibility: xD.c
      }
    }

    function HE() {
      var DD, ED;
      return null !== (DD = null === (ED = qE(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === ED ? void 0 : ED.asked) && void 0 !== DD ? DD : null
    }
    let QE = null;

    function rE() {
      return QE
    }

    function qE() {
      let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, nD.n)("render") && "webgl1" === (0, nD.l)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const ED = [
        ["url", () => new URLSearchParams(window.location.search).get(uD.d)],
        ["key", () => eD.h.getItem(uD.f)],
        ["legacy", () => {
          const ED = localStorage.getItem(kE);
          return null !== ED && DD && localStorage.removeItem(kE), "1" === ED ? "webgl2" : null
        }]
      ];
      for (const [aD, cD] of ED) {
        let DD = null;
        try {
          DD = RE(cD())
        } catch {}
        if (null !== DD) return {
          asked: DD,
          from: aD
        }
      }
      return null
    }

    function BE(DD) {
      try {
        return DD()
      } catch {
        return null
      }
    }

    function JE(DD) {
      try {
        return DD()
      } catch {
        return !1
      }
    }

    function RE(DD) {
      return "lite" === DD ? "webgpu" : "webgl2" === DD || "babylon" === DD ? "webgl" : null
    }

    function XE(DD) {
      return "none" === DD || "compatibility_mode" === DD
    }
    async function oE() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KE();
      const ED = await async function(DD) {
        var ED, aD, cD, mD, kD, vD, nD, sD, ID, uD;
        const yD = iE(DD),
          {
            source: SD
          } = yD,
          CD = !yD.asked,
          FD = "gpu" in yD && yD.heldBack;
        let jD = {};
        const VD = function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return FD && !XE(DD) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: SD
          } : {
            reason: DD,
            adapter: ED,
            source: SD,
            ...jD
          }
        };
        if (!("gpu" in yD)) return VD(yD.refused);
        let eD;
        try {
          eD = await (0, BD.l)((0, QD.o)(yD.gpu, {
            compatibility: xE(DD, yD)
          }), wa, `requestAdapter didn't settle in ${wa/1e3} s`)
        } catch {
          return VD("adapter_error")
        }
        if ("string" === typeof eD) return VD(eD);
        const {
          adapter: bD,
          compatibility: WD
        } = eD;
        WD && (jD = {
          featureLevel: "compatibility"
        });
        const wD = (0, QD.d)(bD);
        if ((0, QD.i)(bD)) return VD("software_adapter", wD);
        const MD = DD.windows() && PE((0, TD.g)(wD.vendor, wD.architecture));
        if (DD.storeHoldbackSpared(MD), FD && !MD) return VD("webgl_holdback");
        const AD = DD.intelGen9(bD);
        DD.storeIntelGen9Verdict(AD);
        const PD = AD ? null : DD.gpuClassWebGlArm(bD, WD);
        DD.storeGpuClassVerdict(null !== PD && void 0 !== PD && PD);
        const ND = DD.webGlDefaultFamily(wD);
        DD.storeWebGlDefaultFamilyVerdict(ND);
        const GD = DD.oldIntelDriver(bD);
        null === (ED = DD.storeOldIntelSeen) || void 0 === ED || ED.call(DD, GD);
        const tD = CD && GD ? null !== (aD = null === (cD = DD.oldIntelDefault) || void 0 === cD ? void 0 : cD.call(DD)) && void 0 !== aD ? aD : "webgl2" : null,
          HD = null === tD ? null : (0, KD.l)(tD);
        if (null !== HD) return VD(HD, wD);
        const rD = VD(null !== (mD = LE(SD, {
            intelGen9: AD,
            webGlArm: PD,
            webGlDefaultFamily: ND
          }, DD)) && void 0 !== mD ? mD : WD ? "compatibility_mode" : "none", wD),
          qD = XE(rD.reason),
          JD = qD && null !== (kD = null === (vD = DD.vegaWebGpuArm) || void 0 === vD ? void 0 : vD.call(DD, wD)) && void 0 !== kD ? kD : null,
          RD = null === JD || "vega_webgl2" === JD ? rD : {
            ...rD,
            vegaArm: JD
          },
          XD = {
            backend: "webgpu",
            ...RD
          },
          oD = !qD || "check" !== tD && "passed" !== tD ? null : null === (nD = null === (sD = DD.drawsIndirect) || void 0 === sD ? void 0 : sD.call(DD, XD, !0)) || void 0 === nD || nD,
          LD = "passed" === tD && !0 === oD && !0 === (null === (ID = DD.oldIntelPassDirect) || void 0 === ID ? void 0 : ID.call(DD)),
          xD = qD && ("check" === tD || LD);
        if (qD && (xD || !0 === (null === (uD = DD.drawCheckAsked) || void 0 === uD ? void 0 : uD.call(DD)))) {
          var iD, zD, fD, lD;
          const ED = null === (iD = xD ? oD : null === (zD = DD.drawsIndirect) || void 0 === zD ? void 0 : zD.call(DD, XD, !1)) || void 0 === iD || iD;
          if ("pass" !== (null !== (fD = await (null === (lD = DD.oldIntelDrawCheck) || void 0 === lD ? void 0 : lD.call(DD, xD, ED))) && void 0 !== fD ? fD : "error")) return VD("old_intel_selftest", wD)
        }
        return RD
      }(DD).finally(KD.y);
      if (XE(ED.reason)) return {
        backend: "webgpu",
        ...ED
      };
      const aD = "webgl1" === DD.override(),
        cD = "not_requested" === ED.reason && ("override" === ED.source || "claim" === ED.source),
        mD = !aD && !cD && DD.webgl1First();
      if (!aD && !mD && DD.webgl2()) return {
        backend: "webgl",
        ...ED
      };
      const kD = DD.webgl1();
      return 0 === kD.length ? {
        backend: "webgl1",
        ...ED
      } : mD && DD.webgl2() ? {
        backend: "webgl",
        ...ED
      } : {
        missing: kD
      }
    }

    function LE(DD, ED, aD) {
      let {
        intelGen9: cD,
        webGlArm: mD,
        webGlDefaultFamily: kD
      } = ED;
      return "default" !== DD ? null : cD && aD.intelGen9OnWebGl() ? "intel_gen9" : null !== mD && aD.gpuClassOnWebGl(mD) ? "gpu_class_webgl" : kD ? "gpu_wasm_arm" : null
    }

    function xE(DD, ED) {
      let {
        source: aD
      } = ED;
      return "pack" === aD || "claim" === aD ? void 0 : (0, xD.j)(aD, DD.defaultCompatibility)
    }

    function iE(DD) {
      const ED = DD.override(),
        aD = DD.webGpuSetting(),
        cD = null === ED && !0 !== aD && DD.yC(),
        mD = null !== ED || null !== aD || cD ? null : DD.claimed(),
        kD = null !== ED ? "override" : !0 === aD ? "setting" : cD ? "pack" : !1 === aD ? "setting" : null !== mD ? "claim" : "default",
        TD = function(DD) {
          return "override" === DD || "setting" === DD
        }(kD);
      if ("webgl" === ED || "webgl1" === ED || "webgl" === mD || "setting" === kD && !1 === aD) return {
        source: kD,
        asked: TD,
        refused: "not_requested"
      };
      if (!DD.gpu) return {
        source: kD,
        asked: TD,
        refused: "no_webgpu_api"
      };
      const vD = "default" === kD && DD.heldBack();
      if (vD && !DD.windows()) return {
        source: kD,
        asked: TD,
        refused: "webgl_holdback"
      };
      const nD = TD ? null : function(DD, ED) {
        if (DD.offAfterLoss("pack" === ED)) return "off_after_loss";
        if (DD.fewWasmMemories()) return "few_wasm_memories";
        if (DD.firefox148()) return "firefox_148";
        return "default" === ED && DD.winOldChromium() ? "win_old_chromium" : null
      }(DD, kD);
      return null !== nD ? {
        source: kD,
        asked: TD,
        refused: vD ? "webgl_holdback" : nD
      } : {
        source: kD,
        asked: TD,
        heldBack: vD,
        gpu: DD.gpu
      }
    }
    let zE = !1;
    async function fE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KE();
      if (null === DD) return null;
      const aD = await oE(ED);
      zE = !("missing" in aD) && "webgpu" === aD.backend && "claim" === aD.source, (0, MD.h)(!("missing" in aD) && "webgpu" === aD.backend);
      const cD = (0, HD.h)();
      return "missing" in aD || "webgpu" === aD.backend ? (0, wD.v)() : null !== cD && (0, wD.p)(cD.renderer), "missing" in aD ? aD : {
        ...aD,
        load: DD[aD.backend]
      }
    }

    function lE(DD, ED, aD) {
      var cD;
      return "webgpu" === DD.backend && (null !== (cD = va(DD, ED, "indirectDraws", "off", "on")) && void 0 !== cD ? cD : hE(DD, aD))
    }

    function hE(DD, ED) {
      return "vega_webgpu_no_indirect" === DD.vegaArm || (!(null === DD.adapter || !(0, WD.s)(DD.adapter, ED) || "gen9_no_indirect" !== FD.b.intel_gen9_indirect_v1) || (!(null === DD.adapter || !(0, WD.r)(DD.adapter, ED)) || null))
    }
    async function YE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KE().gpu,
        cD = arguments.length > 3 ? arguments[3] : void 0;
      const mD = lE(DD, ED, cD);
      if (null !== mD) return mD;
      if (null === aD) return !1;
      try {
        var kD;
        const DD = await (0, BD.l)(aD.requestAdapter({
          powerPreference: "low-power"
        }).then((async DD => (null !== DD && await (0, QD.e)(DD), DD))), wa, `the low-power requestAdapter didn't settle in ${wa/1e3} s`);
        return (0, WD.r)(null !== (kD = null === DD || void 0 === DD ? void 0 : DD.info) && void 0 !== kD ? kD : {}, cD)
      } catch (TD) {
        return TD instanceof BD.f
      }
    }

    function UE(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, CD.pageOperatingSystem)();
      if ("webgpu" !== DD.backend) return !1;
      const mD = va(DD, ED, "terrainFetch", "texture", "storage");
      return null !== mD ? mD : null !== DD.adapter && ((0, WD.j)(DD.adapter, aD) || (0, WD.i)(DD.adapter, cD))
    }

    function pE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, CD.pageOperatingSystem)();
      if ("webgpu" !== DD.backend) return !1;
      const cD = va(DD, ED, "terrainSlots", "offset", "instance");
      return null !== cD ? cD : null !== DD.adapter && null !== aD && (0, WD.g)(DD.adapter, aD)
    }

    function gE(DD, ED) {
      if ("webgpu" !== DD.backend) return !1;
      const aD = va(DD, ED, "skyOrder", "early", "last");
      return null !== aD ? aD : null !== DD.adapter && (0, TD.g)(DD.adapter.vendor, DD.adapter.architecture) === SE
    }
    const ZE = new Set(["android", "chrome_os", "linux"]);

    function OE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, CD.pageOperatingSystem)();
      if ("webgpu" !== DD.backend) return !1;
      const cD = va(DD, ED, "uploadCopies", "off", "on");
      return null !== cD ? cD : !("compatibility_mode" !== DD.reason || null === aD || !ZE.has(aD)) || null !== DD.adapter && "powervr_rogue" === (0, TD.g)(DD.adapter.vendor, DD.adapter.architecture)
    }

    function dE(DD, ED, aD) {
      if ("webgpu" !== DD.backend) return !1;
      const cD = va(DD, ED, "sceneDepth", "off", "on");
      return null !== cD ? cD : null !== DD.adapter && (0, WD.k)(DD.adapter, aD)
    }

    function Da(DD, ED) {
      return "webgl" === DD.backend || "webgl1" === DD.backend ? va(DD, ED, "instancedTerrain", "1", "0") : null
    }

    function Ea(DD, ED, aD) {
      var cD;
      return "webgl" !== DD.backend ? null : null !== (cD = va(DD, ED, "lifeformFold", "1", "0")) && void 0 !== cD ? cD : !aD && null
    }

    function aa(DD, ED) {
      if ("webgl" === DD.backend) {
        var aD;
        const cD = !0 === va(DD, ED, "glFenceTrim", "on", "off"),
          mD = !0 === va(DD, ED, "constantArrays", "on", "off"),
          kD = null !== (aD = va(DD, ED, "particleRecords", "inst", "tex")) && void 0 !== aD ? aD : "inst" === FD.b.infernal_records_inst_v1;
        return (cD ? LD.e : 0) | (mD ? LD.c : 0) | (kD ? LD.i : 0)
      }
      if ("webgpu" === DD.backend) {
        return (!0 === va(DD, ED, "gpuWorkDoneTrim", "on", "off") ? LD.h : 0) | ("vega_webgpu_pacing" === DD.vegaArm ? LD.n : 0)
      }
      return 0
    }

    function ca(DD, ED) {
      if ("webgl1" !== DD.backend) return 0;
      const aD = va(DD, ED, "slowLinks", "on", "off");
      return null === aD ? 0 : aD ? LD.u : LD.q
    }

    function ma(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, CD.pageOperatingSystem)();
      if ("webgl" !== DD.backend) return 0;
      const cD = va(DD, ED, "vaoPool", "1", "0");
      if (!(null !== cD && void 0 !== cD ? cD : "ios" === aD)) return 0;
      const mD = !0 === va(DD, ED, "vaoPoolSize", "256", "64");
      return LD.w | (mD ? LD.v : 0)
    }

    function ka(DD, ED) {
      return "webgpu" !== DD.backend || ED && (null === DD.adapter || !(0, bD.N)(DD.adapter))
    }

    function Ta(DD, ED, aD, cD) {
      const mD = new URLSearchParams(ED).get(aD),
        kD = null !== mD && void 0 !== mD ? mD : null === DD ? null : (0, sD.e)(aD);
      return null !== kD && cD(kD) ? (zE ||= null === mD && "webgpu" === (null === DD || void 0 === DD ? void 0 : DD.backend), kD) : null
    }

    function va(DD, ED, aD, cD, mD) {
      const kD = Ta(DD, ED, aD, (DD => DD === cD || DD === mD));
      return null === kD ? null : kD === cD
    }

    function na(DD) {
      return null !== DD && "missing" in DD
    }

    function sa(DD) {
      return 1 === DD.missing.length && DD.missing[0] === TE
    }

    function Ia(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Sa(),
        aD = arguments.length > 2 ? arguments[2] : void 0;
      return ED ? function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vD.d,
          aD = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const cD = "start_failed" === DD || "pipeline_failed" === DD,
            mD = (0, mE.g)(DD, aD),
            kD = ED.turnOffWebGpuAfterDeviceLoss(cD ? "visible" : (0, bD.p)((0, VD.h)()), cD, mD);
          return zE && (0, sD.s)("webgpuLoss"), ED.isWebGpuOffAfterLoss() && "webgpu" === RE(eD.h.getItem(uD.f)) && eD.h.removeItem(uD.f), (0, nD.n)("webgpuloss") && (0, ID.c)((ED => {
            var aD;
            ED.noteWebGpuLoss(kD ? DD : `${DD}, which nothing kept`, null !== (aD = mD.message) && void 0 !== aD ? aD : null)
          })), kD
        } catch {
          return !1
        }
      }(DD, vD.d, aD) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
    }
    const ua = "framePacing";

    function ya(DD, ED) {
      const aD = Ta("webgpu" === (null === ED || void 0 === ED ? void 0 : ED.backend) ? ED : null, DD, ua, (DD => /^\d{1,9}$/.test(DD)));
      return null !== aD ? Number(aD) : "webgpu" === (null === ED || void 0 === ED ? void 0 : ED.backend) && "vega_webgpu_pacing" === ED.vegaArm ? wE : void 0
    }

    function Sa() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === RE(new URLSearchParams(DD).get(uD.d))
      } catch {
        return !1
      }
    }

    function Ca(DD) {
      return !!ja(DD) || DD instanceof Error && !(DD instanceof WebAssembly.RuntimeError) && DD.message.startsWith(`${rD.E.RenderSurfaceUnusable}:`)
    }
    const Fa = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function ja(DD) {
      const ED = DD instanceof JD.b ? DD.trap : DD,
        {
          name: aD,
          message: cD
        } = null !== ED && void 0 !== ED ? ED : {};
      return "InvalidStateError" === aD && "string" === typeof cD && (cD.startsWith("GPUDevice.") || Fa.test(cD))
    }

    function Va(DD, ED) {
      return DD === Wa ? Ca(ED) ? "start_failed" : null : ja(ED) ? "frames_refused" : null
    }

    function ea(DD) {
      const ED = DD;
      return "function" === typeof ED.VY && "function" === typeof ED.JY ? ED : null
    }

    function ba(DD) {
      return "function" === typeof DD.zC ? DD : null
    }
    const Wa = "openRenderer";
    const wa = 5e3,
      Ma = 15e3;
    async function Aa(DD, ED, aD, cD, mD, kD) {
      const TD = () => (0, BD.l)(function(DD, ED, aD, cD, mD, kD) {
          const TD = (0, JD.f)(DD, ED, (() => DD.zC(aD, cD, mD, kD.indirectHangs, kD.storagePullBreaks, kD.splitPassBreaks, kD.earlySky, kD.instancedTerrain, kD.cellLight, kD.framesAhead, kD.webGpuRestores, kD.bufferCopiesCrash, kD.khrWarmLinks, kD.heldFrames, kD.lifeformFold, kD.underwaterTwins, kD.iosWebKit15, kD.firstInstanceBreaks, kD.ios15SerialLinks))),
            {
              firstVertex: vD
            } = kD,
            nD = void 0 !== DD.pDD;
          return void 0 !== vD || nD ? TD.then((DD => (void 0 !== vD && (0, XD.e)(aD, vD), nD && (0, oD.b)(aD), DD))) : TD
        }(DD, ED, aD, cD, mD, kD), Ma, `${rD.E.RenderSurfaceUnusable}: the renderer didn't open in ${Ma/1e3} s`, Na),
        vD = new RD.c(aD);
      try {
        return await TD()
      } catch (nD) {
        if (!(0, RD.d)(nD)) throw nD;
        const DD = await vD.waitForRestore();
        if ("restored" !== DD) throw nD.message += "not_restored" === DD ? `; not restored in ${RD.b/1e3} s` : "; no loss event", nD;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await TD()
      } finally {
        vD.stop()
      }
    }
    async function Pa(DD, ED, aD, cD, mD, kD) {
      if ("function" !== typeof DD.cDD) throw new Error("this core has no set_renderer");
      const TD = await Aa(ED, Wa, aD, mD, cD, kD);
      try {
        DD.cDD(TD)
      } catch (vD) {
        throw Na(TD), vD
      }
    }

    function Na(DD) {
      try {
        DD.free()
      } catch {}
    }
  },
  42683: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD,
      d: () => VD,
      e: () => FD,
      g: () => jD,
      k: () => yD,
      n: () => SD,
      r: () => ID,
      s: () => uD,
      v: () => CD
    });
    class cD extends Error {
      constructor(DD) {
        super(`the join's code did not load: ${DD instanceof Error?DD.message:String(DD)}`, {
          cause: DD
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === DD || void 0 === DD ? void 0 : DD.request
      }
    }
    let mD = null,
      kD = null,
      TD = null;
    const vD = [];
    let nD = null;

    function sD(DD, ED) {
      try {
        DD(ED)
      } catch (aD) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", aD)
      }
    }

    function ID() {
      return nD
    }

    function uD(DD) {
      null === nD ? vD.push(DD) : sD(DD, nD)
    }

    function yD(DD) {
      return mD ??= Promise.all([aD.e(103), aD.e(102), aD.e(140), aD.e(228), aD.e(107), aD.e(267), aD.e(310), aD.e(167), aD.e(293), aD.e(137), aD.e(314), aD.e(349), aD.e(350), aD.e(112), aD.e(114), aD.e(292), aD.e(171), aD.e(271), aD.e(60), aD.e(128), aD.e(351), aD.e(337), aD.e(324), aD.e(309), aD.e(82)]).then((() => aD(46152))).then((ED => {
        ED.loadAudio(DD), nD = ED;
        for (const DD of vD.splice(0)) sD(DD, ED);
        return ED
      })).catch((DD => {
        throw mD = null, DD
      })), mD
    }
    async function SD(DD, ED) {
      try {
        const aD = await yD(DD);
        await aD.loadClientGame(ED)
      } catch (aD) {
        throw new cD(aD)
      }
    }

    function CD(DD, ED) {
      kD = {
        running: DD,
        shell: ED
      }
    }

    function FD() {
      return TD
    }
    async function jD(DD) {
      const ED = kD;
      if ((null === ED || void 0 === ED ? void 0 : ED.running) !== DD) throw new Error("the core's session has ended");
      const aD = await yD(ED.shell.audio).catch((DD => {
        throw new cD(DD)
      }));
      if (null !== TD) return TD;
      if (kD !== ED || DD.isStopped) throw new Error("the core stopped while the game code loaded");
      if (TD = aD.startGameHost(DD, ED.shell), null === TD) throw new Error("the core's shared tables didn't read, so the game can't start");
      return TD
    }

    function VD() {
      null !== TD && (null !== nD ? nD.endGameHost(TD) : TD.closeGame()), TD = null, kD = null
    }
  },
  42511: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD
    });
    const cD = {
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
  42557: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD,
      d: () => VD,
      g: () => vD
    });
    var cD = aD(8279),
      mD = aD(6484),
      kD = aD(1080),
      TD = aD(6503);

    function vD() {
      return (0, mD.j)() || (0, TD.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, kD.h)() ? "low" : "classic"
    }
    const nD = {
        classic: 0,
        low: 1
      },
      sD = 0,
      ID = 1,
      uD = 2,
      yD = 3,
      SD = {
        [ID]: "another build's",
        [uD]: "altered",
        [yD]: "not a look's file"
      },
      CD = {};

    function FD(DD) {
      const ED = CD[DD] ??= ("low" === DD ? aD.e(46).then((() => aD.t(46084, 17))) : aD.e(45).then((() => aD.t(46093, 17)))).then((DD => {
        let {
          default: ED
        } = DD;
        return ED
      }));
      return ED.catch((() => {
        CD[DD] === ED && delete CD[DD]
      })), ED
    }
    class jD {
      constructor(DD) {
        this.module = DD, this.loading = {}
      }
      DW() {
        return this.module.DW()
      }
      loaded(DD) {
        return this.module.YDD(nD[DD])
      }
      ensure(DD) {
        if (this.loaded(DD)) return Promise.resolve();
        const ED = this.loading[DD] ??= FD(DD).then((ED => {
          var aD;
          const mD = this.module.UDD(nD[DD], ED);
          if (mD !== sD) throw mD === uD && (0, cD.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${DD} look's file was refused (${null!==(aD=SD[mD])&&void 0!==aD?aD:mD})`)
        }));
        return ED.catch((() => {
          this.loading[DD] === ED && delete this.loading[DD]
        })), ED
      }
    }

    function VD(DD) {
      const ED = DD;
      return "function" !== typeof ED.UDD || "function" !== typeof ED.YDD ? null : new jD(ED)
    }
  },
  42562: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      g: () => ID,
      h: () => sD
    });
    var cD = aD(1671),
      mD = aD(979);
    const kD = "wasmNoContextWaited",
      TD = "wasmNoContextBlockedAt",
      vD = mD.e + 1e4;

    function nD(DD, ED) {
      return DD && (0, cD.i)(TD, ED, cD.e), (0, cD.i)(kD, ED, cD.e) ? "full" : DD && sD(ED) > 0 ? "blockLeft" : null
    }

    function sD(DD) {
      var ED;
      const aD = Number(null !== (ED = (0, cD.t)((0, cD.w)(), TD)) && void 0 !== ED ? ED : NaN) + vD - DD;
      return aD > 0 && aD <= vD ? aD : 0
    }

    function ID() {
      try {
        var DD;
        null === (DD = (0, cD.w)()) || void 0 === DD || DD.removeItem(TD)
      } catch {}
    }
  },
  42537: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => eD,
      c: () => ID,
      e: () => nD,
      h: () => sD,
      i: () => CD,
      j: () => VD,
      n: () => SD,
      q: () => jD,
      u: () => FD,
      v: () => yD,
      w: () => uD,
      z: () => bD
    });
    var cD = aD(6544),
      mD = aD(785),
      kD = aD(104);
    const TD = 1,
      vD = 3,
      nD = 4,
      sD = 8,
      ID = 16,
      uD = 32,
      yD = 64,
      SD = 128,
      CD = 512,
      FD = 256,
      jD = 1024,
      VD = 2048;

    function eD(DD, ED) {
      return 0 === ED ? DD : (null !== DD && void 0 !== DD ? DD : 0) | ED
    }

    function bD(DD) {
      var ED;
      const aD = (0, kD.pageOperatingSystem)();
      return null !== (ED = function(DD, ED, aD, cD) {
        return (aD ? cD : "android" === ED) && "webgl" === DD ? TD : void 0
      }(DD, aD, (0, kD.isMobileApp)(), (0, cD.h)())) && void 0 !== ED ? ED : function(DD, ED, aD) {
        return "windows" !== ED || "webgl" !== DD && "webgpu" !== DD || "capped" !== aD ? void 0 : vD
      }(DD, aD, mD.b.cpu_warm_links_v1)
    }
  },
  42498: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => yE,
      c: () => kE,
      d: () => eE,
      f: () => aE,
      g: () => WE,
      j: () => jE,
      l: () => EE,
      m: () => mE,
      q: () => dD,
      r: () => nE,
      s: () => IE,
      w: () => KE,
      A: () => HE,
      D: () => tE,
      E: () => FE,
      F: () => TE,
      H: () => SE,
      I: () => rE,
      M: () => QE,
      O: () => CE,
      R: () => wE,
      V: () => VE,
      Y: () => uE,
      $: () => qE
    });
    var cD = aD(140),
      mD = aD(25),
      kD = aD(7270),
      TD = aD(104),
      vD = aD(771),
      nD = aD(6570),
      sD = aD(2619),
      ID = aD(7594),
      uD = aD(985),
      yD = aD(979),
      SD = aD(44),
      CD = aD(2612),
      FD = aD(967),
      jD = aD(42506),
      VD = aD(42557),
      eD = aD(42562),
      bD = aD(42529),
      WD = aD(42564),
      wD = aD(42537),
      MD = aD(785),
      AD = aD(42582);
    const PD = 1,
      ND = new Set(["intel_gen7_8", "intel_gen9"]),
      GD = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      tD = ND;

    function KD(DD, ED, aD) {
      return "webgl" === DD && "windows" === ED ? aD() : null
    }

    function HD(DD) {
      return function(DD, ED, aD, cD) {
        const mD = KD(DD, ED, cD);
        if (null !== mD) return ND.has(mD) || GD.has(mD) && "capped" === aD ? PD : void 0
      }(DD.backend, (0, TD.pageOperatingSystem)(), MD.b.khr_warm_links_v1, (() => (0, AD.c)(DD)))
    }

    function QD(DD, ED, aD) {
      const cD = KD(DD, ED, aD);
      return null !== cD && GD.has(cD)
    }

    function rD(DD) {
      const {
        khr_warm_links_v1: ED,
        khr_later_links_v1: aD
      } = MD.b;
      return cD = DD.backend, mD = (0, TD.pageOperatingSystem)(), kD = aD, vD = () => (0, AD.c)(DD), "capped" === ED && "side_by_side" === kD && QD(cD, mD, vD) ? wD.j : 0;
      var cD, mD, kD, vD
    }

    function qD(DD) {
      return function(DD, ED, aD) {
        if ("android" === ED) return !1;
        const cD = KD(DD, ED, aD);
        return (null === cD || !tD.has(cD)) && void 0
      }(DD.backend, (0, TD.pageOperatingSystem)(), (() => (0, AD.c)(DD)))
    }
    var BD = aD(42587),
      JD = (aD(42637), aD(42796)),
      RD = aD(918),
      XD = aD(925),
      oD = aD(806),
      LD = aD(847);
    const xD = new Set(["windows", "macos", "chrome_os"]);

    function iD() {
      const DD = (0, TD.getOperatingSystem)();
      if ((0, TD.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === DD ? "ios" : "other",
        os: DD
      };
      if (!(0, TD.isBlink)() || !xD.has(DD)) return null;
      const ED = (0, vD.n)();
      if (!ED || "none" !== (0, LD.b)(ED)) return null;
      const aD = (0, XD.j)(ED.vendor, ED.renderer),
        cD = (0, RD.r)("");
      return "unknown" === aD || "other" === aD || null === cD ? null : {
        vendor: (0, TD.normaliseGpuVendor)(ED.vendor),
        family: aD,
        gpuClass: cD,
        os: DD
      }
    }

    function zD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, jD.g)(),
          override: () => (0, jD.X)(!1)
        },
        ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iD;
      try {
        const aD = ED();
        if (null === aD) return !1;
        const cD = (0, jD.Nb)(DD);
        if (!("gpu" in cD) || cD.heldBack && (!DD.windows() || !(0, jD.y)(aD.family))) return !1;
        if ("windows" === aD.os && "qualcomm" === aD.vendor && void 0 === (0, jD.k)(DD, cD)) return !1;
        const mD = "windows" === aD.os && "intel_gen9" === aD.family,
          kD = {
            intelGen9: mD,
            webGlArm: mD ? null : (0, jD.u)(aD.gpuClass, aD.family, oD.siteUsed),
            webGlDefaultFamily: (0, jD.Eb)(aD.os, aD.family)
          };
        return null === (0, jD.o)(cD.source, kD, DD)
      } catch (aD) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", aD), !1
      }
    }
    var fD = aD(42614),
      lD = aD(2338),
      hD = aD(1032);

    function YD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (DD) {
        case "override":
          return `override:${null!==ED&&void 0!==ED?ED:"unknown"}`;
        case "setting":
          return `setting:${(0,hD.f)(!1,aD)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return DD;
        default:
          return DD
      }
    }
    var UD = aD(42545);
    const pD = "wasmJoinBuild";
    let gD = null,
      ZD = null,
      OD = null;

    function dD(DD) {
      OD = DD
    }
    let DE = !1;

    function EE() {
      DE = !0
    }

    function aE() {
      return DE
    }
    let cE = !1;

    function mE() {
      cE = !0
    }

    function kE() {
      return cE
    }

    function TE() {
      return OD
    }
    let vE = null;

    function nE(DD) {
      vE = DD, (0, uD.c)(DD), CD.b.noteOpened()
    }
    const sE = "wasmClientRenderLost";

    function IE() {
      SD.j.setItem(sE, !0)
    }

    function uE() {
      return !0 === SD.j.getItem(sE)
    }

    function yE() {
      vE = null
    }

    function SE() {
      return vE
    }

    function CE() {
      if (null === gD) {
        SD.h.removeItem("wasmLastPick"), SD.h.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, uD.i)(), gD = (0, FD.j)().then((() => (0, jD.Q)(BD.d))).then((DD => (CD.b.notePick(DD, (0, TD.pageOperatingSystem)()), function(DD) {
          if (null !== DD && !("missing" in DD) && "not_requested" === DD.reason) try {
            (0, lD.f)({
              id: "device.webgpu_not_requested",
              value: YD(DD.source, (0, jD.V)())
            })
          } catch (ED) {
            console.error("Failed to report device.webgpu_not_requested", ED)
          }
        }(DD), aD.e(358).then((() => aD(46075))).then((DD => {
          let {
            scheduleWebGpuOffReset: ED
          } = DD;
          ED()
        }), (DD => {
          console.warn("The WebGPU setting's off reset didn't load", DD)
        })), null === DD || (0, jD.C)(DD) && (0, jD.F)(DD) || (0, eD.g)(), null === DD || (0, jD.C)(DD) || (ZD = JD.b[DD.backend], (0, ID.j)(DD), mD.d.followGameGpu("webgpu" === DD.backend ? DD.adapter : null), "webgpu" === DD.backend && (0, fD.d)()), DD)))
      }
      return gD
    }

    function FE() {
      return ZD
    }

    function jE(DD) {
      return DD ? DD.load() : Promise.resolve().then((function() {
        var DD = new Error("Cannot find module '@bloxd/wasm/client'");
        throw DD.code = "MODULE_NOT_FOUND", DD
      })).then((DD => DD.bloxdWasmClient))
    }

    function VE(DD) {
      SD.h.setItem(pD, DD)
    }

    function eE() {
      return null !== SD.h.getItem(pD)
    }

    function bE(DD, ED) {
      const aD = SD.h.getItem(pD);
      return null === aD ? function(DD) {
        if (!1 === (0, vD.j)()) return "webgl1";
        if (void 0 !== (0, cD.b)(DD, "webgpu") && zD()) return "webgpu";
        return function() {
          try {
            return (0, jD.Gb)((0, TD.getOperatingSystem)(), vD.h)
          } catch (DD) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", DD), !1
          }
        }() ? "webgl1" : "webgl"
      }(DD) : "none" === aD ? null : "string" === typeof aD && void 0 !== (0, cD.b)(DD, aD) ? aD : (ED && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(aD)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function WE() {
      if (null === BD.d) return jE(null);
      const DD = bE(BD.d, !0);
      return "webgl" === DD && (0, VD.b)((0, VD.g)()).catch((() => {})), null === DD ? null : BD.d[DD]()
    }

    function wE() {
      if (null !== gD || null === BD.d) return;
      const DD = bE(BD.d, !1);
      ("webgl" === DD || "webgpu" === DD && (0, vD.i)()) && (0, UD.e)()
    }
    let ME = null,
      AE = null,
      PE = !1,
      NE = null,
      GE = null;

    function tE() {
      return ME ??= CE().then((async DD => {
        const ED = null !== DD && !(0, jD.C)(DD),
          aD = ED ? HD(DD) : void 0,
          cD = ED && (0, sD.c)(),
          mD = {
            indirectHangs: ED && await (0, jD.db)(DD, window.location.search),
            storagePullBreaks: ED && (0, jD.tb)(DD, window.location.search),
            firstInstanceBreaks: ED && (0, jD.bb)(DD, window.location.search),
            splitPassBreaks: ED && (0, jD.sb)(DD, window.location.search),
            earlySky: ED && (0, jD.ab)(DD, window.location.search),
            instancedTerrain: ED ? (0, jD.fb)(DD, window.location.search) : null,
            cellLight: ED && await (0, kD.l)("cellLight"),
            framesAhead: (0, jD.q)(window.location.search, ED ? DD : null),
            webGpuRestores: !ED || (0, jD.xb)(DD, (0, WD.d)()),
            bufferCopiesCrash: ED && (0, jD.Y)(DD, window.location.search),
            firstVertex: ED ? (0, bD.h)(DD.backend, window.location.search) : void 0,
            khrWarmLinks: aD,
            underwaterTwins: ED ? qD(DD) : void 0,
            heldFrames: ED ? (0, wD.A)((0, wD.z)(DD.backend), (0, jD.lb)(DD, window.location.search) | (0, jD.vb)(DD, window.location.search) | (0, jD.pb)(DD, window.location.search) | rD(DD)) : void 0,
            lifeformFold: ED ? (0, jD.ib)(DD, window.location.search, cD) : null,
            iosWebKit15: ED ? cD : void 0,
            ios15SerialLinks: cD ? (0, nD.j)() : void 0
          };
        return AE = mD.indirectHangs, PE = ED && function(DD) {
          return QD(DD.backend, (0, TD.pageOperatingSystem)(), (() => (0, AD.c)(DD)))
        }(DD), NE = !mD.webGpuRestores, GE = ED && "webgpu" === DD.backend && null !== DD.adapter && (0, yD.N)(DD.adapter), mD
      })), ME
    }

    function KE() {
      return AE
    }

    function HE() {
      return PE
    }

    function QE() {
      return NE
    }

    function rE() {
      return GE
    }
    async function qE() {
      const DD = null === gD ? null : await gD;
      return null !== DD && (0, jD.C)(DD) && (gD = null, ME = null, AE = null, NE = null), CE()
    }
  },
  42529: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      h: () => kD
    });
    var cD = aD(925);
    const mD = "provokingVertex";

    function kD(DD, ED) {
      if ("webgl" !== DD) return;
      const aD = new URLSearchParams(ED).get(mD);
      return "first" === aD || "last" !== aD && null
    }
    const TD = new WeakSet;

    function vD(DD, ED) {
      var aD, mD;
      let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (aD = null === (mD = globalThis.navigator) || void 0 === mD ? void 0 : mD.userAgent) && void 0 !== aD ? aD : "";
      try {
        !1 === ED || TD.has(DD) || (TD.add(DD), DD.addEventListener("webglcontextrestored", (() => {
          vD(DD, ED, kD)
        })));
        const aD = DD.getContext("webgl2");
        if (null === aD || aD.isContextLost()) return !1;
        if (!(null !== ED && void 0 !== ED ? ED : function(DD, ED) {
            var aD, mD;
            const kD = DD.getExtension("WEBGL_debug_renderer_info");
            if (null === kD) return !1;
            return function(DD, ED, aD) {
              return aD.includes("Windows") && "adreno_6" === (0, cD.j)(DD, ED)
            }(String(null !== (aD = DD.getParameter(kD.UNMASKED_VENDOR_WEBGL)) && void 0 !== aD ? aD : ""), String(null !== (mD = DD.getParameter(kD.UNMASKED_RENDERER_WEBGL)) && void 0 !== mD ? mD : ""), ED)
          }(aD, kD))) return !1;
        const mD = aD.getExtension("WEBGL_provoking_vertex");
        return null !== mD && (mD.provokingVertexWEBGL(mD.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (nD) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", nD), !1
      }
    }
  },
  42551: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD,
      f: () => vD,
      g: () => ID,
      k: () => TD
    });
    var cD = aD(1004),
      mD = aD(1020);
    let kD;

    function TD(DD) {
      var ED;
      const aD = kD;
      return kD = void 0, null !== (ED = nD(DD)) && void 0 !== ED ? ED : aD
    }

    function vD(DD) {
      let ED;
      try {
        ED = nD(DD), void 0 !== ED && (kD = ED, (0, mD.h)((0, cD.o)(ED.reason, ED.message)))
      } catch (aD) {
        console.warn("Couldn't keep the WebGPU loss's cause", aD)
      }
      return ED
    }

    function nD(DD) {
      var ED;
      const aD = null === DD || void 0 === DD || null === (ED = DD.PU) || void 0 === ED ? void 0 : ED.call(DD),
        cD = null === DD || void 0 === DD ? void 0 : DD.IU();
      if (void 0 === cD) return;
      const mD = new Error(cD);
      return void 0 !== aD && (mD.reason = aD), mD
    }

    function sD(DD) {
      return DD instanceof Error ? DD : void 0
    }

    function ID(DD, ED) {
      return "lost" !== DD && "frames_refused" !== DD ? {} : (0, cD.o)("frames_refused" === DD ? DD : null === ED || void 0 === ED ? void 0 : ED.reason, null === ED || void 0 === ED ? void 0 : ED.message)
    }
  },
  42587: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD,
      d: () => uD
    });
    var cD = aD(42596);
    const mD = new WeakSet;
    const kD = "bloxd",
      TD = ["scene", "scene-batches", "scene-depth", "scene-depth-copy", "scene-texture", "terrain", "terrain-frame", "terrain-material", "terrain-chunk-slots", "terrain-chunk-table", "terrain-page-grow", "mesh-frame", "mesh-instances", "sun-shadow-volume", "sun-shadow-volume-work", "sun-shadow-mask", "sun-shadow-sweep", "entity-sweep", "camera-tint", "particles", "particles-frame", "particles-ring", "earth-sky", "mip-blit", "uploads", "uploads-grow"],
      vD = new WeakSet;
    let nD = !1;

    function sD(DD) {
      var ED;
      const aD = DD;
      aD.addEventListener("uncapturederror", ID, {
        once: !0
      }), null === (ED = aD.lost) || void 0 === ED || ED.then((() => {
        aD.removeEventListener("uncapturederror", ID)
      })).catch((() => {}))
    }

    function ID(DD) {
      if (!nD) {
        nD = !0;
        try {
          const {
            error: ED
          } = DD;
          (0, cD.reportGpuRefused)(function(DD) {
            const ED = globalThis,
              aD = aD => {
                const cD = ED[aD];
                return "function" === typeof cD && DD instanceof cD
              };
            return aD("GPUValidationError") ? "validation" : aD("GPUOutOfMemoryError") ? "memory" : aD("GPUInternalError") ? "internal" : "other"
          }(ED), function(DD) {
            if ("string" !== typeof DD) return "unknown";
            for (const [, ED] of DD.matchAll(/"([a-z0-9]+(?:-[a-z0-9]+)*)"/g))
              if (ED !== kD) return TD.includes(ED) ? ED : "unlisted";
            return "unknown"
          }(null === ED || void 0 === ED ? void 0 : ED.message))
        } catch {}
      }
    }
    const uD = {
        webgpu: async () => (function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === DD || mD.has(DD.prototype)) return;
          mD.add(DD.prototype);
          const ED = DD.prototype.requestDevice;
          DD.prototype.requestDevice = function(DD) {
            var aD;
            const mD = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.requiredLimits) && void 0 !== aD ? aD : {},
              kD = Object.keys(mD).filter((DD => !(DD in this.limits)));
            if (0 === kD.length) return ED.call(this, DD);
            const TD = Object.fromEntries(Object.entries(mD).filter((DD => {
              let [ED] = DD;
              return ED in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${kD.join(", ")}`), (0, cD.reportDroppedRequiredLimits)(kD), ED.call(this, {
              ...DD,
              requiredLimits: TD
            })
          }
        }(), function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === DD || vD.has(DD.prototype)) return;
          vD.add(DD.prototype);
          const ED = DD.prototype.requestDevice;
          DD.prototype.requestDevice = function(DD) {
            const aD = ED.call(this, DD);
            return (null === DD || void 0 === DD ? void 0 : DD.label) === kD && aD.then(sD).catch((() => {})), aD
          }
        }(), (await aD.e(7).then((() => aD(46099)))).bloxdWasmWebgpu),
        webgl: async () => (await aD.e(5).then((() => aD(46110)))).bloxdWasmWebgl,
        webgl1: async () => (await aD.e(6).then((() => aD(46125)))).bloxdWasmWebgl1
      },
      yD = async () => (await aD.e(4).then((() => aD(46138)))).compileAnimationPackInWasm
  },
  42582: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => sD
    });
    var cD = aD(925),
      mD = aD(104),
      kD = aD(771);
    const TD = new Set(["android", "ios"]);
    let vD = null;

    function nD() {
      return vD ??= function() {
        let DD = null;
        try {
          var ED, aD, mD;
          const TD = document.createElement("canvas"),
            vD = {
              powerPreference: kD.b
            };
          if (DD = null !== (ED = TD.getContext("webgl2", vD)) && void 0 !== ED ? ED : TD.getContext("webgl", vD), !DD) return null;
          const nD = DD.getExtension("WEBGL_debug_renderer_info");
          if (!nD) return "unknown";
          const sD = String(null !== (aD = DD.getParameter(nD.UNMASKED_RENDERER_WEBGL)) && void 0 !== aD ? aD : "");
          return "" === sD ? "unknown" : (0, cD.j)(String(null !== (mD = DD.getParameter(nD.UNMASKED_VENDOR_WEBGL)) && void 0 !== mD ? mD : ""), sD)
        } catch {
          return null
        } finally {
          try {
            var TD, vD;
            null === (TD = DD) || void 0 === TD || null === (vD = TD.getExtension("WEBGL_lose_context")) || void 0 === vD || vD.loseContext()
          } catch {}
        }
      }(), vD
    }

    function sD(DD) {
      const ED = (0, mD.pageOperatingSystem)();
      return null === ED ? null : function(DD, ED, aD) {
        const mD = "software_adapter" === DD.reason ? null : DD.adapter,
          kD = null === mD || "" === mD.vendor ? null : (0, cD.g)(mD.vendor, mD.architecture);
        return null !== kD && "other_intel" !== kD ? kD : TD.has(ED) ? null : aD()
      }(DD, ED, nD)
    }
  },
  42545: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => nD
    });
    var cD = aD(771);
    let mD = !1;

    function kD() {
      let DD = null;
      try {
        return DD = document.createElement("canvas").getContext("webgl2"), null !== DD
      } catch {
        return !1
      } finally {
        try {
          var ED, aD;
          null === (ED = DD) || void 0 === ED || null === (aD = ED.getExtension("WEBGL_lose_context")) || void 0 === aD || aD.loseContext()
        } catch {}
      }
    }

    function TD() {
      "hidden" === document.visibilityState && (mD = !1, document.removeEventListener("visibilitychange", TD))
    }

    function vD() {
      mD || "visible" !== document.visibilityState || !(0, cD.i)() && !kD() || (mD = !0, document.addEventListener("visibilitychange", TD))
    }

    function nD() {
      return mD || kD()
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);