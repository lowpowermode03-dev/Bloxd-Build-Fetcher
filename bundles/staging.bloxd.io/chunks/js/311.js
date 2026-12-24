export const id = 311;
export const ids = [311];
export const modules = {
  41764: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Ri
    });
    const ei = "renderer",
      Ri = "bloxdRenderer"
  },
  41759: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => sU,
      e: () => su,
      f: () => Su,
      g: () => qU,
      i: () => ku,
      m: () => ou,
      p: () => cu,
      s: () => PU,
      v: () => hu,
      y: () => qu,
      C: () => YU,
      G: () => GU,
      I: () => IU,
      K: () => QU,
      N: () => ZU,
      O: () => TU,
      R: () => au,
      S: () => yu,
      W: () => Vu,
      X: () => ju,
      Y: () => Lu,
      ab: () => Bu,
      db: () => wu,
      hb: () => bu,
      jb: () => iU,
      lb: () => uU,
      mb: () => dU,
      ob: () => UU,
      pb: () => eU,
      qb: () => Cu,
      sb: () => Ju,
      vb: () => RU,
      xb: () => WU,
      Bb: () => lu,
      Fb: () => Gu,
      Hb: () => vU,
      Ib: () => du,
      Lb: () => Tu,
      Ob: () => DU,
      Sb: () => Fu,
      Wb: () => zU,
      _b: () => vu,
      Zb: () => Iu
    });
    var ei = Ui(817),
      Ri = Ui(476),
      Wi = Ui(962),
      mi = Ui(966),
      li = Ui(22),
      Gi = Ui(1653),
      Ii = Ui(1616),
      vi = Ui(7262),
      Si = Ui(41764),
      Pi = Ui(6140),
      Di = Ui(121),
      Zi = Ui(812),
      Xi = Ui(829),
      Qi = Ui(1019),
      zi = Ui(45),
      Yi = Ui(1017),
      di = Ui(792),
      si = Ui(6138),
      Oi = Ui(1047),
      ti = Ui(1064),
      Ti = Ui(993),
      qi = Ui(1004),
      gi = Ui(810),
      ri = Ui(806),
      ki = Ui(799),
      ji = Ui(8128),
      ni = Ui(41771),
      Vi = Ui(1129),
      Hi = Ui(41776),
      Ei = Ui(41783),
      fi = Ui(41788),
      Ni = Ui(39216),
      yi = Ui(41792),
      Ki = Ui(39229),
      ci = Ui(41799);
    const oi = 64,
      Fi = 5e3,
      xi = 8,
      ai = 4,
      Ai = oi * ai,
      Mi = [0, 0, 0, 255],
      bi = [{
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
      Ji = 4,
      wi = [{
        x: 16,
        y: 16,
        color: bi[0].color
      }, {
        x: 48,
        y: 16,
        color: bi[1].color
      }, {
        x: 16,
        y: 48,
        color: bi[2].color
      }, {
        x: 48,
        y: 48,
        color: bi[3].color
      }, {
        x: 28,
        y: 28,
        color: bi[4].color
      }, {
        x: 35,
        y: 35,
        color: bi[4].color
      }, {
        x: 0,
        y: 0,
        color: Mi
      }, {
        x: 63,
        y: 63,
        color: Mi
      }, {
        x: 1,
        y: 32,
        color: Mi
      }, {
        x: 32,
        y: 1,
        color: Mi
      }, {
        x: 32,
        y: 62,
        color: Mi
      }, {
        x: 62,
        y: 32,
        color: Mi
      }],
      Bi = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function Li(ii, ui) {
      const Ui = "rgba8unorm";
      ii.pushErrorScope("validation");
      const ei = ii.createShaderModule({
          code: Bi
        }),
        Ri = ii.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: ei,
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
            module: ei,
            entryPoint: "fs",
            targets: [{
              format: Ui
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        Wi = (ui, Ui) => {
          const ei = ii.createBuffer({
            size: Ui.byteLength,
            usage: ui | GPUBufferUsage.COPY_DST
          });
          return ii.queue.writeBuffer(ei, 0, Ui), ei
        },
        mi = Wi(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        li = Wi(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        Gi = Wi(GPUBufferUsage.VERTEX, new Uint8Array(bi.flatMap((ii => {
          let {
            color: ui
          } = ii;
          return [...ui]
        })))),
        Ii = Wi(GPUBufferUsage.STORAGE, new Float32Array(bi.flatMap((ii => {
          let {
            rect: ui
          } = ii;
          return [...ui]
        })))),
        vi = ii.createBindGroup({
          layout: Ri.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: Ii
            }
          }]
        }),
        Si = ii => {
          ii.setPipeline(Ri), ii.setBindGroup(0, vi), ii.setVertexBuffer(0, mi), ii.setVertexBuffer(1, Gi), ii.setIndexBuffer(li, "uint16")
        };
      let Pi = null;
      if (ui) {
        const ui = ii.createRenderBundleEncoder({
          colorFormats: [Ui],
          sampleCount: 4
        });
        Si(ui), ui.drawIndexedIndirect(Wi(GPUBufferUsage.INDIRECT, new Uint32Array([6, Ji, 0, 0, 0])), 0), Pi = ui.finish()
      }
      const Di = [oi, oi],
        Zi = ii.createTexture({
          size: Di,
          format: Ui,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        Xi = ii.createTexture({
          size: Di,
          format: Ui,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        Qi = ii.createBuffer({
          size: Ai * oi,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        zi = ii.createCommandEncoder(),
        Yi = zi.beginRenderPass({
          colorAttachments: [{
            view: Zi.createView(),
            resolveTarget: Xi.createView(),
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
      return Si(Yi), null === Pi ? Yi.drawIndexed(6, Ji) : (Yi.executeBundles([Pi]), Si(Yi)), Yi.drawIndexed(6, 1, 0, 0, Ji), Yi.end(), zi.copyTextureToBuffer({
        texture: Xi
      }, {
        buffer: Qi,
        bytesPerRow: Ai
      }, Di), ii.queue.submit([zi.finish()]), null !== await ii.popErrorScope() ? "error" : (await Qi.mapAsync(GPUMapMode.READ), new Uint8Array(Qi.getMappedRange().slice(0)))
    }
    async function Ci(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fi,
        ei = null,
        Ri = !1;
      const Wi = async () => {
        const Ui = await ii.requestAdapter({
          powerPreference: ri.c
        });
        if (null === Ui) return "error";
        const Wi = await Ui.requestDevice();
        if (Ri) return Wi.destroy(), "timeout";
        ei = Wi;
        const mi = ei.lost.then((() => "error")),
          li = await Promise.race([Li(ei, ui), mi]);
        return "error" === li ? "error" : function(ii) {
          return !(ii.length < Ai * oi) && wi.every((ui => {
            let {
              x: Ui,
              y: ei,
              color: Ri
            } = ui;
            const Wi = ei * Ai + Ui * ai;
            return Ri.every(((ui, Ui) => Math.abs(ii[Wi + Ui] - ui) <= xi))
          }))
        }(li) ? "pass" : "misdraw"
      };
      try {
        return await (0, Vi.n)(Wi(), Ui, `the old Intel draw check didn't settle in ${Ui/1e3} s`)
      } catch (li) {
        return li instanceof Vi.f ? (Ri = !0, "timeout") : (console.warn("The old Intel draw check failed.", li), "error")
      } finally {
        var mi;
        null === (mi = ei) || void 0 === mi || mi.destroy()
      }
    }
    const iu = "oldIntelDrawCheck";

    function uu() {
      try {
        return new URLSearchParams(window.location.search).has(iu)
      } catch {
        return !1
      }
    }
    async function Uu(ii, ui) {
      const Ui = navigator.gpu,
        ei = void 0 === Ui ? "error" : await Ci(Ui, ui);
      return ii && (0, gi.A)(ei, ui), (0, gi.h)(ei), console.info(`Old Intel draw check: ${ei}.`), ei
    }
    var eu = Ui(41805);
    const Ru = "bloxd-webgpuOffAfterLoss",
      Wu = "context:webgl",
      mu = "probe:threw";

    function lu(ii) {
      return ii.includes("Web page caused context loss and was blocked")
    }

    function Gu(ii) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(ii) || ii.includes("disabled by enterprise policy or commandline switch")
    }

    function Iu() {
      const ii = document.createElement("canvas");
      let ui = "";
      ii.addEventListener("webglcontextcreationerror", (ii => {
        ui = ii.statusMessage
      }));
      try {
        var Ui, ei;
        null === (Ui = ii.getContext("webgl")) || void 0 === Ui || null === (ei = Ui.getExtension("WEBGL_lose_context")) || void 0 === ei || ei.loseContext()
      } catch (Ri) {
        return String(Ri)
      }
      return ui
    }

    function vu(ii) {
      let ui;
      try {
        ui = ii.getContext("webgl", {
          powerPreference: ri.c
        })
      } catch {
        ui = null
      }
      if (null === ui) return null;
      let Ui = null;
      try {
        const ii = ui.getParameter(ui.MAX_TEXTURE_SIZE);
        Ui = "number" === typeof ii && ii > 0 ? ii : null
      } catch {
        Ui = null
      }
      try {
        var ei;
        null === (ei = ui.getExtension("WEBGL_lose_context")) || void 0 === ei || ei.loseContext()
      } catch {}
      return Ui
    }
    const Su = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Pu = "mali_valhall",
      Du = "mali_bifrost",
      Zu = "adreno_6",
      Xu = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const Qu = new Set(["nvidia_pre_turing"]),
      zu = new Set(["intel_gen7_8"]),
      Yu = new Set(["intel_gen11"]);

    function du(ii, ui) {
      return zu.has(ui) || "chrome_os" === ii && Yu.has(ui)
    }
    const su = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const Ou = 2,
      tu = new Set(["powervr_rogue"]);

    function Tu(ii, ui) {
      if ("chrome_os" !== ii) return !1;
      const Ui = ui();
      return null !== Ui && tu.has((0, mi.g)(Ui.vendor, Ui.renderer))
    }

    function qu(ii) {
      return Qu.has(ii)
    }

    function hu(ii, ui, Ui) {
      if ("android_qualcomm" === ii && ui === Zu && "mobileAndroid" === Ui) return "adreno6_webgl2";
      if (!Su.has(ii)) return null;
      if ("android_arm" === ii && ui === Du) return "bifrost_webgl2";
      if ("chromeos_intel" === ii) return "cros_intel_webgl2";
      const ei = "windows_intel_low" === ii ? Xu.get(ui) : void 0;
      return void 0 !== ei ? ei : "android_arm" === ii && ui === Pu && "mobileAndroid" !== Ui ? "webgpu_default" : "webgl_default"
    }

    function gu(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return Eu((() => {
        var Ui, ei, Ri, li;
        const Gi = null !== (Ui = null === (ei = ii.info) || void 0 === ei ? void 0 : ei.vendor) && void 0 !== Ui ? Ui : "";
        return "windows" === (0, Di.getOperatingSystem)() && "" !== Gi && "intel" !== (0, Di.normaliseGpuVendor)(Gi) ? null : ((0, Di.seedGpuVendor)(Gi), (0, ti.h)() ? "webgl_default" : hu((0, Wi.h)(), function(ii, ui, Ui) {
          let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return Ui !== Du || "" !== ii && !(0, mi.l)(ii, Du) ? ei && null !== Ui && (0, mi.l)(ii, Ui) ? Ui : (0, mi.f)(ii, ui) : Du
        }(Gi, null !== (Ri = null === (li = ii.info) || void 0 === li ? void 0 : li.architecture) && void 0 !== Ri ? Ri : "", (0, mi.n)(), ui), Xi.siteUsed))
      }))
    }

    function ru(ii) {
      return Eu((() => {
        var ui;
        const Ui = function(ii, ui, Ui) {
          const ei = ui.architecture.toLowerCase(),
            Ri = ii => "" === ei || ii.includes(ei);
          if ("windows" !== ii || "amd" !== (0, Di.normaliseGpuVendor)(ui.vendor) || ![...su.values()].some(Ri)) return !1;
          const mi = Ui(),
            li = null === mi ? void 0 : (0, Wi.l)(mi.renderer),
            Gi = void 0 === li ? void 0 : su.get(li);
          return void 0 !== Gi && Ri(Gi)
        }(null !== (ui = (0, Di.pageOperatingSystem)()) && void 0 !== ui ? ui : "other", ii, (() => {
          var ii;
          return null !== (ii = (0, ri.k)()) && void 0 !== ii ? ii : (0, ri.w)()
        }));
        if (!Ui) return null;
        const Ri = Zi.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== Ri && ei.Ib.has(Ri) ? "vega_webgl2" : Ri
      }))
    }

    function ku() {
      var ii;
      return {
        gpu: null !== (ii = navigator.gpu) && void 0 !== ii ? ii : null,
        webgl2: ci.e,
        webgl1: () => function(ii) {
          let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ni.d;
          try {
            ui = ii.getContext("webgl")
          } catch {
            ui = null
          }
          if (null === ui) return [Wu];
          const ei = [];
          try {
            for (const Ri of Ui.extensions) null === ui.getExtension(Ri) && ei.push(Ri);
            for (const [Ri, Wi] of Object.entries(Ui.limits)) {
              const ii = ui[Ri],
                Ui = "number" === typeof ii ? ui.getParameter(ii) : null;
              ("number" !== typeof Ui || Ui < Wi) && ei.push(`limit:${Ri}`)
            }
            const ii = ui.getShaderPrecisionFormat(ui.VERTEX_SHADER, ui.HIGH_FLOAT);
            (null === ii || ii.precision < Ui.vertexHighFloatBits) && ei.push("precision:vertex_high_float")
          } catch {
            ei.push(mu)
          }
          try {
            var Ri;
            null === (Ri = ui.getExtension("WEBGL_lose_context")) || void 0 === Ri || Ri.loseContext()
          } catch {}
          return ei
        }(document.createElement("canvas")),
        webgl1First: () => fu((() => Tu((0, Di.getOperatingSystem)(), ri.w))),
        offAfterLoss: ii => fu((() => ii ? (0, Yi.H)() : li.c.isWebGpuOffAfterLoss())),
        fewWasmMemories: qi.d,
        firefox148: Ti.b,
        winOldChromium: () => Oi.m,
        oldIntelDriver: ii => fu((() => (0, di.g)(ii))),
        intelGen9: ii => fu((() => (0, di.u)(ii))),
        storeIntelGen9Verdict: ii => {
          zi.i.setItem(di.K, ii)
        },
        gpuClassWebGlArm: gu,
        storeGpuClassVerdict: ii => {
          zi.i.setItem(di.H, ii)
        },
        gpuClassOnWebGl: ii => (0, Oi.d)(ii),
        webGlDefaultFamily: ii => {
          var ui;
          const Ui = (0, mi.f)(ii.vendor, ii.architecture);
          return du(null !== (ui = (0, Di.pageOperatingSystem)()) && void 0 !== ui ? ui : "other", Ui) || "vega_webgl2" === ru(ii)
        },
        storeWebGlDefaultFamilyVerdict: ii => {
          zi.i.setItem(di.P, ii);
          const ui = fu((() => {
            const ui = (0, Di.pageOperatingSystem)();
            if ("chrome_os" !== ui && "windows" !== ui) return !1;
            const Ui = zi.i.getItem(di.H);
            if ("windows" === ui && !si.c.has(Ui)) return !1;
            const ei = (0, ri.j)();
            return (0, si.g)({
              gpuClass: (0, Wi.h)(),
              webGpuSettingOn: !0 === zi.i.getItem(Ri._c),
              classVerdict: Ui,
              classVerdictOnWebGl: (0, Oi.d)(Ui),
              familyVerdictOnWebGl: ii,
              adapterFamily: null === ei ? null : (0, mi.f)(ei.vendor, ei.architecture)
            })
          }));
          (0, si.i)(ui)
        },
        vegaWebGpuArm: ru,
        storeOldIntelSeen: gi.e,
        oldIntelDefault: gi.y,
        oldIntelDrawCheck: Uu,
        drawsIndirect: (ii, ui) => !0 !== Eu((() => ui ? Mu(ii) : Au(ii, window.location.search))),
        oldIntelPassDirect: gi.l,
        drawCheckAsked: uu,
        override: () => {
          var ii, ui;
          const Ui = Hu();
          return nu ??= null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.from) && void 0 !== ii ? ii : null, null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.asked) && void 0 !== ui ? ui : null
        },
        claimed: () => {
          const ii = Nu((0, Ii.i)());
          return "webgpu" === ii && (0, ti.h)() ? null : ii
        },
        webGpuSetting: () => {
          if ((0, ti.h)()) return null;
          const ii = zi.i.getItem(Ri._c);
          return "boolean" === typeof ii ? ii : null
        },
        heldBack: () => Oi.f,
        storeHoldbackSpared: ii => {
          zi.i.setItem(di.D, ii)
        },
        intelGen9OnWebGl: () => Oi.j,
        DD: () => fu((() => (0, Pi.e)(Di.featureFlags.settings.canUseShaderPacks))),
        windows: () => fu((() => "windows" === (0, Di.getOperatingSystem)())),
        defaultCompatibility: Ki.c
      }
    }

    function ju() {
      var ii, ui;
      return null !== (ii = null === (ui = Hu(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === ui ? void 0 : ui.asked) && void 0 !== ii ? ii : null
    }
    let nu = null;

    function Vu() {
      return nu
    }

    function Hu() {
      let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Gi.q)("render") && "webgl1" === (0, Gi.p)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const ui = [
        ["url", () => new URLSearchParams(window.location.search).get(Si.d)],
        ["key", () => zi.i.getItem(Si.h)],
        ["legacy", () => {
          const ui = localStorage.getItem(Ru);
          return null !== ui && ii && localStorage.removeItem(Ru), "1" === ui ? "webgl2" : null
        }]
      ];
      for (const [Ui, ei] of ui) {
        let ii = null;
        try {
          ii = Nu(ei())
        } catch {}
        if (null !== ii) return {
          asked: ii,
          from: Ui
        }
      }
      return null
    }

    function Eu(ii) {
      try {
        return ii()
      } catch {
        return null
      }
    }

    function fu(ii) {
      try {
        return ii()
      } catch {
        return !1
      }
    }

    function Nu(ii) {
      return "lite" === ii ? "webgpu" : "webgl2" === ii || "babylon" === ii ? "webgl" : null
    }

    function yu(ii) {
      return "none" === ii || "compatibility_mode" === ii
    }
    async function Ku() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ku();
      const ui = await async function(ii) {
        var ui, Ui, ei, Ri, Wi, li, Gi, Ii, vi, Si;
        const Pi = Fu(ii),
          {
            source: Di
          } = Pi,
          Zi = !Pi.asked,
          Xi = "gpu" in Pi && Pi.heldBack;
        let Qi = {};
        const zi = function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return Xi && !yu(ii) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: Di
          } : {
            reason: ii,
            adapter: ui,
            source: Di,
            ...Qi
          }
        };
        if (!("gpu" in Pi)) return zi(Pi.refused);
        let Yi;
        try {
          Yi = await (0, Vi.n)((0, ki.n)(Pi.gpu, {
            compatibility: ou(ii, Pi)
          }), OU, `requestAdapter didn't settle in ${OU/1e3} s`)
        } catch {
          return zi("adapter_error")
        }
        if ("string" === typeof Yi) return zi(Yi);
        const {
          adapter: di,
          compatibility: si
        } = Yi;
        si && (Qi = {
          featureLevel: "compatibility"
        });
        const Oi = (0, ki.e)(di);
        if ((0, ki.j)(di)) return zi("software_adapter", Oi);
        const ti = ii.windows() && qu((0, mi.f)(Oi.vendor, Oi.architecture));
        if (ii.storeHoldbackSpared(ti), Xi && !ti) return zi("webgl_holdback");
        const Ti = ii.intelGen9(di);
        ii.storeIntelGen9Verdict(Ti);
        const qi = Ti ? null : ii.gpuClassWebGlArm(di, si);
        ii.storeGpuClassVerdict(null !== qi && void 0 !== qi && qi);
        const ri = ii.webGlDefaultFamily(Oi);
        ii.storeWebGlDefaultFamilyVerdict(ri);
        const ji = ii.oldIntelDriver(di);
        null === (ui = ii.storeOldIntelSeen) || void 0 === ui || ui.call(ii, ji);
        const ni = Zi && ji ? null !== (Ui = null === (ei = ii.oldIntelDefault) || void 0 === ei ? void 0 : ei.call(ii)) && void 0 !== Ui ? Ui : "webgl2" : null,
          Hi = null === ni ? null : (0, gi.o)(ni);
        if (null !== Hi) return zi(Hi, Oi);
        const Ei = zi(null !== (Ri = cu(Di, {
            intelGen9: Ti,
            webGlArm: qi,
            webGlDefaultFamily: ri
          }, ii)) && void 0 !== Ri ? Ri : si ? "compatibility_mode" : "none", Oi),
          fi = yu(Ei.reason),
          Ni = fi && null !== (Wi = null === (li = ii.vegaWebGpuArm) || void 0 === li ? void 0 : li.call(ii, Oi)) && void 0 !== Wi ? Wi : null,
          yi = null === Ni || "vega_webgl2" === Ni ? Ei : {
            ...Ei,
            vegaArm: Ni
          },
          Ki = {
            backend: "webgpu",
            ...yi
          },
          ci = !fi || "check" !== ni && "passed" !== ni ? null : null === (Gi = null === (Ii = ii.drawsIndirect) || void 0 === Ii ? void 0 : Ii.call(ii, Ki, !0)) || void 0 === Gi || Gi,
          oi = "passed" === ni && !0 === ci && !0 === (null === (vi = ii.oldIntelPassDirect) || void 0 === vi ? void 0 : vi.call(ii)),
          Fi = fi && ("check" === ni || oi);
        if (fi && (Fi || !0 === (null === (Si = ii.drawCheckAsked) || void 0 === Si ? void 0 : Si.call(ii)))) {
          var xi, ai, Ai, Mi;
          const ui = null === (xi = Fi ? ci : null === (ai = ii.drawsIndirect) || void 0 === ai ? void 0 : ai.call(ii, Ki, !1)) || void 0 === xi || xi;
          if ("pass" !== (null !== (Ai = await (null === (Mi = ii.oldIntelDrawCheck) || void 0 === Mi ? void 0 : Mi.call(ii, Fi, ui))) && void 0 !== Ai ? Ai : "error")) return zi("old_intel_selftest", Oi)
        }
        return yi
      }(ii).finally(gi.z);
      if (yu(ui.reason)) return {
        backend: "webgpu",
        ...ui
      };
      const Ui = "webgl1" === ii.override(),
        ei = "not_requested" === ui.reason && ("override" === ui.source || "claim" === ui.source),
        Ri = !Ui && !ei && ii.webgl1First();
      if (!Ui && !Ri && ii.webgl2()) return {
        backend: "webgl",
        ...ui
      };
      const Wi = ii.webgl1();
      return 0 === Wi.length ? {
        backend: "webgl1",
        ...ui
      } : Ri && ii.webgl2() ? {
        backend: "webgl",
        ...ui
      } : {
        missing: Wi
      }
    }

    function cu(ii, ui, Ui) {
      let {
        intelGen9: ei,
        webGlArm: Ri,
        webGlDefaultFamily: Wi
      } = ui;
      return "default" !== ii ? null : ei && Ui.intelGen9OnWebGl() ? "intel_gen9" : null !== Ri && Ui.gpuClassOnWebGl(Ri) ? "gpu_class_webgl" : Wi ? "gpu_wasm_arm" : null
    }

    function ou(ii, ui) {
      let {
        source: Ui
      } = ui;
      return "pack" === Ui || "claim" === Ui ? void 0 : (0, Ki.h)(Ui, ii.defaultCompatibility)
    }

    function Fu(ii) {
      const ui = ii.override(),
        Ui = ii.webGpuSetting(),
        ei = null === ui && !0 !== Ui && ii.DD(),
        Ri = null !== ui || null !== Ui || ei ? null : ii.claimed(),
        Wi = null !== ui ? "override" : !0 === Ui ? "setting" : ei ? "pack" : !1 === Ui ? "setting" : null !== Ri ? "claim" : "default",
        mi = function(ii) {
          return "override" === ii || "setting" === ii
        }(Wi);
      if ("webgl" === ui || "webgl1" === ui || "webgl" === Ri || "setting" === Wi && !1 === Ui) return {
        source: Wi,
        asked: mi,
        refused: "not_requested"
      };
      if (!ii.gpu) return {
        source: Wi,
        asked: mi,
        refused: "no_webgpu_api"
      };
      const li = "default" === Wi && ii.heldBack();
      if (li && !ii.windows()) return {
        source: Wi,
        asked: mi,
        refused: "webgl_holdback"
      };
      const Gi = mi ? null : function(ii, ui) {
        if (ii.offAfterLoss("pack" === ui)) return "off_after_loss";
        if (ii.fewWasmMemories()) return "few_wasm_memories";
        if (ii.firefox148()) return "firefox_148";
        return "default" === ui && ii.winOldChromium() ? "win_old_chromium" : null
      }(ii, Wi);
      return null !== Gi ? {
        source: Wi,
        asked: mi,
        refused: li ? "webgl_holdback" : Gi
      } : {
        source: Wi,
        asked: mi,
        heldBack: li,
        gpu: ii.gpu
      }
    }
    let xu = !1;
    async function au(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ku();
      if (null === ii) return null;
      const Ui = await Ku(ui);
      return xu = !("missing" in Ui) && "webgpu" === Ui.backend && "claim" === Ui.source, "missing" in Ui ? Ui : {
        ...Ui,
        load: ii[Ui.backend]
      }
    }

    function Au(ii, ui, Ui) {
      var ei;
      return "webgpu" === ii.backend && (null !== (ei = lU(ii, ui, "indirectDraws", "off", "on")) && void 0 !== ei ? ei : Mu(ii, Ui))
    }

    function Mu(ii, ui) {
      return "vega_webgpu_no_indirect" === ii.vegaArm || (!(null === ii.adapter || !(0, di.x)(ii.adapter, ui) || "gen9_no_indirect" !== Zi.c.intel_gen9_indirect_v1) || (!(null === ii.adapter || !(0, di.v)(ii.adapter, ui)) || null))
    }
    async function bu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ku().gpu,
        ei = arguments.length > 3 ? arguments[3] : void 0;
      const Ri = Au(ii, ui, ei);
      if (null !== Ri) return Ri;
      if (null === Ui) return !1;
      try {
        var Wi;
        const ii = await (0, Vi.n)(Ui.requestAdapter({
          powerPreference: "low-power"
        }).then((async ii => (null !== ii && await (0, ki.f)(ii), ii))), OU, `the low-power requestAdapter didn't settle in ${OU/1e3} s`);
        return (0, di.v)(null !== (Wi = null === ii || void 0 === ii ? void 0 : ii.info) && void 0 !== Wi ? Wi : {}, ei)
      } catch (mi) {
        return mi instanceof Vi.f
      }
    }

    function Ju(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Di.pageOperatingSystem)();
      if ("webgpu" !== ii.backend) return !1;
      const Ri = lU(ii, ui, "terrainFetch", "texture", "storage");
      return null !== Ri ? Ri : null !== ii.adapter && ((0, di.m)(ii.adapter, Ui) || (0, di.l)(ii.adapter, ei))
    }

    function wu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Di.pageOperatingSystem)();
      if ("webgpu" !== ii.backend) return !1;
      const ei = lU(ii, ui, "terrainSlots", "offset", "instance");
      return null !== ei ? ei : null !== ii.adapter && null !== Ui && (0, di.i)(ii.adapter, Ui)
    }

    function Bu(ii, ui) {
      if ("webgpu" !== ii.backend) return !1;
      const Ui = lU(ii, ui, "skyOrder", "early", "last");
      return null !== Ui ? Ui : null !== ii.adapter && (0, mi.f)(ii.adapter.vendor, ii.adapter.architecture) === Pu
    }
    const pu = new Set(["android", "chrome_os", "linux"]);

    function Lu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Di.pageOperatingSystem)();
      if ("webgpu" !== ii.backend) return !1;
      const ei = lU(ii, ui, "uploadCopies", "off", "on");
      return null !== ei ? ei : !("compatibility_mode" !== ii.reason || null === Ui || !pu.has(Ui)) || null !== ii.adapter && "powervr_rogue" === (0, mi.f)(ii.adapter.vendor, ii.adapter.architecture)
    }

    function Cu(ii, ui, Ui) {
      if ("webgpu" !== ii.backend) return !1;
      const ei = lU(ii, ui, "sceneDepth", "off", "on");
      return null !== ei ? ei : null !== ii.adapter && (0, di.q)(ii.adapter, Ui)
    }

    function iU(ii, ui) {
      return "webgl" === ii.backend || "webgl1" === ii.backend ? lU(ii, ui, "instancedTerrain", "1", "0") : null
    }

    function uU(ii, ui, Ui) {
      var ei;
      return "webgl" !== ii.backend ? null : null !== (ei = lU(ii, ui, "lifeformFold", "1", "0")) && void 0 !== ei ? ei : !Ui && null
    }

    function UU(ii, ui) {
      if ("webgl" === ii.backend) {
        var Ui;
        const ei = !0 === lU(ii, ui, "glFenceTrim", "on", "off"),
          Ri = !0 === lU(ii, ui, "constantArrays", "on", "off"),
          Wi = null !== (Ui = lU(ii, ui, "particleRecords", "inst", "tex")) && void 0 !== Ui ? Ui : "inst" === Zi.c.infernal_records_inst_v1;
        return (ei ? yi.d : 0) | (Ri ? yi.c : 0) | (Wi ? yi.j : 0)
      }
      if ("webgpu" === ii.backend) {
        return (!0 === lU(ii, ui, "gpuWorkDoneTrim", "on", "off") ? yi.g : 0) | ("vega_webgpu_pacing" === ii.vegaArm ? yi.k : 0)
      }
      return 0
    }

    function eU(ii, ui) {
      if ("webgl1" !== ii.backend) return 0;
      const Ui = lU(ii, ui, "slowLinks", "on", "off");
      return null === Ui ? 0 : Ui ? yi.p : yi.l
    }

    function RU(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Di.pageOperatingSystem)();
      if ("webgl" !== ii.backend) return 0;
      const ei = lU(ii, ui, "vaoPool", "1", "0");
      if (!(null !== ei && void 0 !== ei ? ei : "ios" === Ui)) return 0;
      const Ri = !0 === lU(ii, ui, "vaoPoolSize", "256", "64");
      return yi.u | (Ri ? yi.r : 0)
    }

    function WU(ii, ui) {
      return "webgpu" !== ii.backend || ui && (null === ii.adapter || !(0, Yi.K)(ii.adapter))
    }

    function mU(ii, ui, Ui, ei) {
      const Ri = new URLSearchParams(ui).get(Ui),
        Wi = null !== Ri && void 0 !== Ri ? Ri : null === ii ? null : (0, Ii.e)(Ui);
      return null !== Wi && ei(Wi) ? (xu ||= null === Ri && "webgpu" === (null === ii || void 0 === ii ? void 0 : ii.backend), Wi) : null
    }

    function lU(ii, ui, Ui, ei, Ri) {
      const Wi = mU(ii, ui, Ui, (ii => ii === ei || ii === Ri));
      return null === Wi ? null : Wi === ei
    }

    function GU(ii) {
      return null !== ii && "missing" in ii
    }

    function IU(ii) {
      return 1 === ii.missing.length && ii.missing[0] === Wu
    }

    function vU(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !DU(),
        Ui = arguments.length > 2 ? arguments[2] : void 0;
      return ui ? function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : li.c,
          Ui = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const ei = "start_failed" === ii || "pipeline_failed" === ii,
            Ri = (0, eu.f)(ii, Ui),
            Wi = ui.turnOffWebGpuAfterDeviceLoss(ei ? "visible" : (0, Yi.m)((0, Qi.i)()), ei, Ri);
          return xu && (0, Ii.s)("webgpuLoss"), ui.isWebGpuOffAfterLoss() && "webgpu" === Nu(zi.i.getItem(Si.h)) && zi.i.removeItem(Si.h), (0, Gi.q)("webgpuloss") && (0, vi.c)((ui => {
            var Ui;
            ui.noteWebGpuLoss(Wi ? ii : `${ii}, which storage didn't keep`, null !== (Ui = Ri.message) && void 0 !== Ui ? Ui : null)
          })), Wi
        } catch {
          return !1
        }
      }(ii, li.c, Ui) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const SU = "framePacing";

    function PU(ii, ui) {
      const Ui = mU("webgpu" === (null === ui || void 0 === ui ? void 0 : ui.backend) ? ui : null, ii, SU, (ii => /^\d{1,9}$/.test(ii)));
      return null !== Ui ? Number(Ui) : "webgpu" === (null === ui || void 0 === ui ? void 0 : ui.backend) && "vega_webgpu_pacing" === ui.vegaArm ? Ou : void 0
    }

    function DU() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Nu(new URLSearchParams(ii).get(Si.d))
      } catch {
        return !1
      }
    }

    function ZU(ii) {
      return !!QU(ii) || ii instanceof Error && !(ii instanceof WebAssembly.RuntimeError) && ii.message.startsWith(`${ji.z.RenderSurfaceUnusable}:`)
    }
    const XU = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function QU(ii) {
      const ui = ii instanceof Hi.c ? ii.trap : ii,
        {
          name: Ui,
          message: ei
        } = null !== ui && void 0 !== ui ? ui : {};
      return "InvalidStateError" === Ui && "string" === typeof ei && (ei.startsWith("GPUDevice.") || XU.test(ei))
    }

    function zU(ii, ui) {
      return ii === sU ? ZU(ui) ? "start_failed" : null : QU(ui) ? "frames_refused" : null
    }

    function YU(ii) {
      const ui = ii;
      return "function" === typeof ui.HJ && "function" === typeof ui.bJ ? ui : null
    }

    function dU(ii) {
      return "function" === typeof ii.yD ? ii : null
    }
    const sU = "openRenderer";
    const OU = 5e3,
      tU = 15e3;
    async function TU(ii, ui, Ui, ei, Ri, Wi) {
      const mi = () => (0, Vi.n)(function(ii, ui, Ui, ei, Ri, Wi) {
          const mi = (0, Hi.d)(ii, ui, (() => ii.yD(Ui, ei, Ri, Wi.indirectHangs, Wi.storagePullBreaks, Wi.splitPassBreaks, Wi.earlySky, Wi.instancedTerrain, Wi.cellLight, Wi.framesAhead, Wi.webGpuRestores, Wi.bufferCopiesCrash, Wi.khrWarmLinks, Wi.heldFrames, Wi.lifeformFold, Wi.underwaterTwins, Wi.khrWarmGate, Wi.iosWebKit15, Wi.firstInstanceBreaks, Wi.ios15SerialLinks))),
            {
              firstVertex: li
            } = Wi,
            Gi = void 0 !== ii.yii;
          return void 0 !== li || Gi ? mi.then((ii => (void 0 !== li && (0, fi.d)(Ui, li), Gi && (0, Ni.b)(Ui), ii))) : mi
        }(ii, ui, Ui, ei, Ri, Wi), tU, `${ji.z.RenderSurfaceUnusable}: the renderer didn't open in ${tU/1e3} s`, hU),
        li = new Ei.h(Ui);
      try {
        return await mi()
      } catch (Gi) {
        if (!(0, Ei.i)(Gi)) throw Gi;
        const ii = await li.waitForRestore();
        if ("restored" !== ii) throw Gi.message += "not_restored" === ii ? `; not restored in ${Ei.e/1e3} s` : "; no loss event", Gi;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await mi()
      } finally {
        li.stop()
      }
    }
    async function qU(ii, ui, Ui, ei, Ri, Wi) {
      if ("function" !== typeof ii.N7) throw new Error("this core has no set_renderer");
      const mi = await TU(ui, sU, Ui, Ri, ei, Wi);
      try {
        ii.N7(mi)
      } catch (li) {
        throw hU(mi), li
      }
    }

    function hU(ii) {
      try {
        ii.free()
      } catch {}
    }
  },
  41771: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = {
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
  41814: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      i: () => zi,
      l: () => li
    });
    var ei = Ui(7858),
      Ri = Ui(6149),
      Wi = Ui(1085),
      mi = Ui(6167);

    function li() {
      return (0, Ri.j)() || (0, mi.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Wi.g)() ? "low" : "classic"
    }
    const Gi = {
        classic: 0,
        low: 1
      },
      Ii = 0,
      vi = 1,
      Si = 2,
      Pi = 3,
      Di = {
        [vi]: "another build's",
        [Si]: "altered",
        [Pi]: "not a look's file"
      },
      Zi = {};

    function Xi(ii) {
      const ui = Zi[ii] ??= ("low" === ii ? Ui.e(46).then((() => Ui.t(45246, 17))) : Ui.e(45).then((() => Ui.t(45253, 17)))).then((ii => {
        let {
          default: ui
        } = ii;
        return ui
      }));
      return ui.catch((() => {
        Zi[ii] === ui && delete Zi[ii]
      })), ui
    }
    class Qi {
      constructor(ii) {
        this.module = ii, this.loading = {}
      }
      mY() {
        return this.module.mY()
      }
      loaded(ii) {
        return this.module.fii(Gi[ii])
      }
      ensure(ii) {
        if (this.loaded(ii)) return Promise.resolve();
        const ui = this.loading[ii] ??= Xi(ii).then((ui => {
          var Ui;
          const Ri = this.module.Nii(Gi[ii], ui);
          if (Ri !== Ii) throw Ri === Si && (0, ei.l)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${ii} look's file was refused (${null!==(Ui=Di[Ri])&&void 0!==Ui?Ui:Ri})`)
        }));
        return ui.catch((() => {
          this.loading[ii] === ui && delete this.loading[ii]
        })), ui
      }
    }

    function zi(ii) {
      const ui = ii;
      return "function" !== typeof ui.Nii || "function" !== typeof ui.fii ? null : new Qi(ui)
    }
  },
  41783: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      h: () => mi,
      i: () => Ri,
      m: () => Wi
    });
    const ei = 1e4;

    function Ri(ii) {
      return ii instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ii.message)
    }

    function Wi(ii) {
      return ii instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ii.message)
    }
    class mi {
      constructor(ii) {
        var ui, Ui;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ii => {
          var ui;
          ii.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (ui = this.wake) || void 0 === ui || ui.call(this)
        }, this.onRestored = () => {
          var ii;
          this.restoredSeen = !0, null === (ii = this.wake) || void 0 === ii || ii.call(this)
        };
        const ei = ii;
        this.target = "function" === typeof(null === ei || void 0 === ei ? void 0 : ei.addEventListener) && "function" === typeof ei.removeEventListener ? ei : null, null === (ui = this.target) || void 0 === ui || ui.addEventListener("webglcontextlost", this.onLost), null === (Ui = this.target) || void 0 === Ui || Ui.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const ii = Date.now();
        return new Promise((ui => {
          let Ui = null;
          const Ri = ii => {
              this.wake = null, null !== Ui && clearTimeout(Ui), ui(ii)
            },
            Wi = () => {
              if (this.restoredSeen) return void Ri("restored");
              null !== Ui && clearTimeout(Ui);
              const ui = Date.now() - ii,
                mi = this.lossSeen ? ei : 1e3;
              ui >= mi ? Ri(this.lossSeen ? "not_restored" : "no_loss_event") : Ui = setTimeout(Wi, mi - ui)
            };
          this.wake = Wi, Wi()
        }))
      }
      stop() {
        var ii, ui;
        this.wake = null, null === (ii = this.target) || void 0 === ii || ii.removeEventListener("webglcontextlost", this.onLost), null === (ui = this.target) || void 0 === ui || ui.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41792: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => zi,
      c: () => vi,
      d: () => Gi,
      g: () => Ii,
      j: () => Zi,
      k: () => Di,
      l: () => Qi,
      p: () => Xi,
      r: () => Pi,
      u: () => Si,
      w: () => Yi
    });
    var ei = Ui(812),
      Ri = Ui(121);
    const Wi = 1,
      mi = 2,
      li = 3,
      Gi = 4,
      Ii = 8,
      vi = 16,
      Si = 32,
      Pi = 64,
      Di = 128,
      Zi = 512,
      Xi = 256,
      Qi = 1024;

    function zi(ii, ui) {
      return 0 === ui ? ii : (null !== ii && void 0 !== ii ? ii : 0) | ui
    }

    function Yi(ii) {
      var ui;
      const Ui = (0, Ri.pageOperatingSystem)();
      return null !== (ui = function(ii, ui, Ui, ei) {
        if ("android" === ui && !Ui) return "flush" === ei ? "webgl" === ii ? Wi : void 0 : "pause_compiles" !== ei || "webgl" !== ii && "webgpu" !== ii ? void 0 : mi
      }(ii, Ui, (0, Ri.isMobileApp)(), ei.c.android_held_frames_v1)) && void 0 !== ui ? ui : function(ii, ui, Ui) {
        return "windows" !== ui || "webgl" !== ii && "webgpu" !== ii || "capped" !== Ui ? void 0 : li
      }(ii, Ui, ei.c.cpu_warm_links_v1)
    }
  },
  41756: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Iu,
      g: () => Uu,
      h: () => Xu,
      k: () => Ci,
      o: () => zu,
      q: () => Du,
      r: () => Li,
      u: () => uu,
      v: () => wi,
      z: () => Wu,
      A: () => lu,
      B: () => qu,
      C: () => Tu,
      E: () => Pu,
      I: () => eu,
      M: () => vu,
      N: () => gu,
      P: () => hu,
      Q: () => Su,
      U: () => Yu,
      V: () => Zu,
      Z: () => Gu,
      ab: () => ru
    });
    var ei = Ui(159),
      Ri = Ui(22),
      Wi = Ui(6867),
      mi = Ui(121),
      li = Ui(806),
      Gi = Ui(6219),
      Ii = Ui(2468),
      vi = Ui(1019),
      Si = Ui(1017),
      Pi = Ui(45),
      Di = Ui(2463),
      Zi = Ui(1004),
      Xi = Ui(41759),
      Qi = Ui(41814),
      zi = Ui(41788),
      Yi = Ui(41820),
      di = Ui(41792),
      si = Ui(812),
      Oi = Ui(41846);
    const ti = 1,
      Ti = new Set(["intel_gen7_8", "intel_gen9"]),
      qi = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      gi = Ti;

    function ri(ii) {
      return function(ii, ui, Ui, ei) {
        if ("webgl" !== ii || "windows" !== ui) return;
        const Ri = ei();
        return null !== Ri && (Ti.has(Ri) || qi.has(Ri) && "capped" === Ui) ? ti : void 0
      }(ii.backend, (0, mi.pageOperatingSystem)(), si.c.khr_warm_links_v1, (() => (0, Oi.d)(ii)))
    }

    function ki(ii) {
      return function(ii, ui, Ui) {
        if ("android" === ui) return !1;
        if ("webgl" !== ii || "windows" !== ui) return;
        const ei = Ui();
        return (null === ei || !gi.has(ei)) && void 0
      }(ii.backend, (0, mi.pageOperatingSystem)(), (() => (0, Oi.d)(ii)))
    }
    var ji = Ui(41855),
      ni = (Ui(41891), Ui(42009)),
      Vi = Ui(962),
      Hi = Ui(966),
      Ei = Ui(829),
      fi = Ui(885);
    const Ni = new Set(["windows", "macos", "chrome_os"]);

    function yi() {
      const ii = (0, mi.getOperatingSystem)();
      if ((0, mi.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === ii ? "ios" : "other",
        os: ii
      };
      if (!(0, mi.isBlink)() || !Ni.has(ii)) return null;
      const ui = (0, li.r)();
      if (!ui || "none" !== (0, fi.b)(ui)) return null;
      const Ui = (0, Hi.g)(ui.vendor, ui.renderer),
        ei = (0, Vi.p)("");
      return "unknown" === Ui || "other" === Ui || null === ei ? null : {
        vendor: (0, mi.normaliseGpuVendor)(ui.vendor),
        family: Ui,
        gpuClass: ei,
        os: ii
      }
    }

    function Ki() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, Xi.i)(),
          override: () => (0, Xi.X)(!1)
        },
        ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yi;
      try {
        const Ui = ui();
        if (null === Ui) return !1;
        const ei = (0, Xi.Sb)(ii);
        if (!("gpu" in ei) || ei.heldBack && (!ii.windows() || !(0, Xi.y)(Ui.family))) return !1;
        if ("windows" === Ui.os && "qualcomm" === Ui.vendor && void 0 === (0, Xi.m)(ii, ei)) return !1;
        const Ri = "windows" === Ui.os && "intel_gen9" === Ui.family,
          Wi = {
            intelGen9: Ri,
            webGlArm: Ri ? null : (0, Xi.v)(Ui.gpuClass, Ui.family, Ei.siteUsed),
            webGlDefaultFamily: (0, Xi.Ib)(Ui.os, Ui.family)
          };
        return null === (0, Xi.p)(ei.source, Wi, ii)
      } catch (Ui) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Ui), !1
      }
    }
    var ci = Ui(41876),
      oi = Ui(2277),
      Fi = Ui(1043);

    function xi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (ii) {
        case "override":
          return `override:${null!==ui&&void 0!==ui?ui:"unknown"}`;
        case "setting":
          return `setting:${(0,Fi.l)(!1,Ui)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return ii;
        default:
          return ii
      }
    }
    var ai = Ui(41799);
    const Ai = "wasmJoinBuild";
    let Mi = null,
      bi = null,
      Ji = null;

    function wi(ii) {
      Ji = ii
    }
    let Bi = !1;

    function Li() {
      Bi = !0
    }

    function Ci() {
      return Bi
    }
    let iu = !1;

    function uu() {
      iu = !0
    }

    function Uu() {
      return iu
    }

    function eu() {
      return Ji
    }
    let Ru = null;

    function Wu(ii) {
      Ru = ii, (0, vi.b)(ii), Di.e.noteOpened()
    }
    const mu = "wasmClientRenderLost";

    function lu() {
      Pi.l.setItem(mu, !0)
    }

    function Gu() {
      return !0 === Pi.l.getItem(mu)
    }

    function Iu() {
      Ru = null
    }

    function vu() {
      return Ru
    }

    function Su() {
      if (null === Mi) {
        Pi.i.removeItem("wasmLastPick"), Pi.i.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, vi.l)(), Mi = (0, Zi.i)().then((() => (0, Xi.R)(ji.d))).then((ii => (Di.e.notePick(ii, (0, mi.pageOperatingSystem)()), function(ii) {
          if (null !== ii && !("missing" in ii) && "not_requested" === ii.reason) try {
            (0, oi.g)({
              id: "device.webgpu_not_requested",
              value: xi(ii.source, (0, Xi.W)())
            })
          } catch (ui) {
            console.error("Failed to report device.webgpu_not_requested", ui)
          }
        }(ii), Ui.e(354).then((() => Ui(45242))).then((ii => {
          let {
            scheduleWebGpuOffReset: ui
          } = ii;
          ui()
        }), (ii => {
          console.warn("The WebGPU setting's off reset didn't load", ii)
        })), null === ii || (0, Xi.G)(ii) || (bi = ni.b[ii.backend], Ri.c.followGameGpu("webgpu" === ii.backend ? ii.adapter : null), "webgpu" === ii.backend && (0, ci.d)()), ii)))
      }
      return Mi
    }

    function Pu() {
      return bi
    }

    function Du(ii) {
      return ii ? ii.load() : Promise.resolve().then((function() {
        var ii = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ii.code = "MODULE_NOT_FOUND", ii
      })).then((ii => ii.bloxdWasmClient))
    }

    function Zu(ii) {
      Pi.i.setItem(Ai, ii)
    }

    function Xu() {
      return null !== Pi.i.getItem(Ai)
    }

    function Qu(ii, ui) {
      const Ui = Pi.i.getItem(Ai);
      return null === Ui ? function(ii) {
        if (!1 === (0, li.n)()) return "webgl1";
        if (void 0 !== (0, ei.e)(ii, "webgpu") && Ki()) return "webgpu";
        return function() {
          try {
            return (0, Xi.Lb)((0, mi.getOperatingSystem)(), li.k)
          } catch (ii) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ii), !1
          }
        }() ? "webgl1" : "webgl"
      }(ii) : "none" === Ui ? null : "string" === typeof Ui && void 0 !== (0, ei.e)(ii, Ui) ? Ui : (ui && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Ui)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function zu() {
      if (null === ji.d) return Du(null);
      const ii = Qu(ji.d, !0);
      return "webgl" === ii && (0, Qi.e)((0, Qi.l)()).catch((() => {})), null === ii ? null : ji.d[ii]()
    }

    function Yu() {
      if (null !== Mi || null === ji.d) return;
      const ii = Qu(ji.d, !1);
      ("webgl" === ii || "webgpu" === ii && (0, li.m)()) && (0, ai.d)()
    }
    let du = null,
      su = null,
      Ou = null,
      tu = null;

    function Tu() {
      return du ??= Su().then((async ii => {
        const ui = null !== ii && !(0, Xi.G)(ii),
          Ui = ui ? ri(ii) : void 0,
          ei = ui && (0, Ii.c)(),
          Ri = {
            indirectHangs: ui && await (0, Xi.hb)(ii, window.location.search),
            storagePullBreaks: ui && (0, Xi.sb)(ii, window.location.search),
            firstInstanceBreaks: ui && (0, Xi.db)(ii, window.location.search),
            splitPassBreaks: ui && (0, Xi.qb)(ii, window.location.search),
            earlySky: ui && (0, Xi.ab)(ii, window.location.search),
            instancedTerrain: ui ? (0, Xi.jb)(ii, window.location.search) : null,
            cellLight: ui && await (0, Wi.j)("cellLight"),
            framesAhead: (0, Xi.s)(window.location.search, ui ? ii : null),
            webGpuRestores: !ui || (0, Xi.xb)(ii, (0, Yi.e)()),
            bufferCopiesCrash: ui && (0, Xi.Y)(ii, window.location.search),
            firstVertex: ui ? (0, zi.g)(ii.backend, window.location.search) : void 0,
            khrWarmLinks: Ui,
            khrWarmGate: (mi = Ui, function(ii, ui) {
              return (void 0 === ii || "gate_off" !== ui) && void 0
            }(mi, si.c.khr_warm_gate_v1)),
            underwaterTwins: ui ? ki(ii) : void 0,
            heldFrames: ui ? (0, di.A)((0, di.w)(ii.backend), (0, Xi.ob)(ii, window.location.search) | (0, Xi.vb)(ii, window.location.search) | (0, Xi.pb)(ii, window.location.search)) : void 0,
            lifeformFold: ui ? (0, Xi.lb)(ii, window.location.search, ei) : null,
            iosWebKit15: ui ? ei : void 0,
            ios15SerialLinks: ei ? (0, Gi.f)() : void 0
          };
        var mi;
        return su = Ri.indirectHangs, Ou = !Ri.webGpuRestores, tu = ui && "webgpu" === ii.backend && null !== ii.adapter && (0, Si.K)(ii.adapter), Ri
      })), du
    }

    function qu() {
      return su
    }

    function hu() {
      return Ou
    }

    function gu() {
      return tu
    }
    async function ru() {
      const ii = null === Mi ? null : await Mi;
      return null !== ii && (0, Xi.G)(ii) && (Mi = null, du = null, su = null, Ou = null), Su()
    }
  },
  41788: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      g: () => Wi
    });
    var ei = Ui(966);
    const Ri = "provokingVertex";

    function Wi(ii, ui) {
      if ("webgl" !== ii) return;
      const Ui = new URLSearchParams(ui).get(Ri);
      return "first" === Ui || "last" !== Ui && null
    }
    const mi = new WeakSet;

    function li(ii, ui) {
      var Ui, Ri;
      let Wi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ui = null === (Ri = globalThis.navigator) || void 0 === Ri ? void 0 : Ri.userAgent) && void 0 !== Ui ? Ui : "";
      try {
        !1 === ui || mi.has(ii) || (mi.add(ii), ii.addEventListener("webglcontextrestored", (() => {
          li(ii, ui, Wi)
        })));
        const Ui = ii.getContext("webgl2");
        if (null === Ui || Ui.isContextLost()) return !1;
        if (!(null !== ui && void 0 !== ui ? ui : function(ii, ui) {
            var Ui, Ri;
            const Wi = ii.getExtension("WEBGL_debug_renderer_info");
            if (null === Wi) return !1;
            return function(ii, ui, Ui) {
              return Ui.includes("Windows") && "adreno_6" === (0, ei.g)(ii, ui)
            }(String(null !== (Ui = ii.getParameter(Wi.UNMASKED_VENDOR_WEBGL)) && void 0 !== Ui ? Ui : ""), String(null !== (Ri = ii.getParameter(Wi.UNMASKED_RENDERER_WEBGL)) && void 0 !== Ri ? Ri : ""), ui)
          }(Ui, Wi))) return !1;
        const Ri = Ui.getExtension("WEBGL_provoking_vertex");
        return null !== Ri && (Ri.provokingVertexWEBGL(Ri.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Gi) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Gi), !1
      }
    }
  },
  41805: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii,
      d: () => li,
      f: () => vi,
      g: () => mi
    });
    var ei = Ui(1026),
      Ri = Ui(1037);
    let Wi;

    function mi(ii) {
      var ui;
      const Ui = Wi;
      return Wi = void 0, null !== (ui = Gi(ii)) && void 0 !== ui ? ui : Ui
    }

    function li(ii) {
      let ui;
      try {
        ui = Gi(ii), void 0 !== ui && (Wi = ui, (0, Ri.d)((0, ei.t)(ui.reason, ui.message)))
      } catch (Ui) {
        console.warn("Couldn't keep the WebGPU loss's cause", Ui)
      }
      return ui
    }

    function Gi(ii) {
      var ui;
      const Ui = null === ii || void 0 === ii || null === (ui = ii.Mw) || void 0 === ui ? void 0 : ui.call(ii),
        ei = null === ii || void 0 === ii ? void 0 : ii.Xw();
      if (void 0 === ei) return;
      const Ri = new Error(ei);
      return void 0 !== Ui && (Ri.reason = Ui), Ri
    }

    function Ii(ii) {
      return ii instanceof Error ? ii : void 0
    }

    function vi(ii, ui) {
      return "lost" !== ii && "frames_refused" !== ii ? {} : (0, ei.t)("frames_refused" === ii ? ii : null === ui || void 0 === ui ? void 0 : ui.reason, null === ui || void 0 === ui ? void 0 : ui.message)
    }
  },
  41855: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      d: () => Wi
    });
    var ei = Ui(41858);
    const Ri = new WeakSet;
    const Wi = {
        webgpu: async () => (function() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ii || Ri.has(ii.prototype)) return;
          Ri.add(ii.prototype);
          const ui = ii.prototype.requestDevice;
          ii.prototype.requestDevice = function(ii) {
            var Ui;
            const Ri = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.requiredLimits) && void 0 !== Ui ? Ui : {},
              Wi = Object.keys(Ri).filter((ii => !(ii in this.limits)));
            if (0 === Wi.length) return ui.call(this, ii);
            const mi = Object.fromEntries(Object.entries(Ri).filter((ii => {
              let [ui] = ii;
              return ui in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Wi.join(", ")}`), (0, ei.reportDroppedRequiredLimits)(Wi), ui.call(this, {
              ...ii,
              requiredLimits: mi
            })
          }
        }(), (await Ui.e(7).then((() => Ui(45261)))).bloxdWasmWebgpu),
        webgl: async () => (await Ui.e(5).then((() => Ui(45275)))).bloxdWasmWebgl,
        webgl1: async () => (await Ui.e(6).then((() => Ui(45292)))).bloxdWasmWebgl1
      },
      mi = async () => (await Ui.e(4).then((() => Ui(45304)))).compileAnimationPackInWasm
  },
  41846: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii
    });
    var ei = Ui(966),
      Ri = Ui(121),
      Wi = Ui(806);
    const mi = new Set(["android", "ios"]);
    let li = null;

    function Gi() {
      return li ??= function() {
        let ii = null;
        try {
          var ui, Ui, Ri;
          const mi = document.createElement("canvas"),
            li = {
              powerPreference: Wi.c
            };
          if (ii = null !== (ui = mi.getContext("webgl2", li)) && void 0 !== ui ? ui : mi.getContext("webgl", li), !ii) return null;
          const Gi = ii.getExtension("WEBGL_debug_renderer_info");
          if (!Gi) return "unknown";
          const Ii = String(null !== (Ui = ii.getParameter(Gi.UNMASKED_RENDERER_WEBGL)) && void 0 !== Ui ? Ui : "");
          return "" === Ii ? "unknown" : (0, ei.g)(String(null !== (Ri = ii.getParameter(Gi.UNMASKED_VENDOR_WEBGL)) && void 0 !== Ri ? Ri : ""), Ii)
        } catch {
          return null
        } finally {
          try {
            var mi, li;
            null === (mi = ii) || void 0 === mi || null === (li = mi.getExtension("WEBGL_lose_context")) || void 0 === li || li.loseContext()
          } catch {}
        }
      }(), li
    }

    function Ii(ii) {
      const ui = (0, Ri.pageOperatingSystem)();
      return null === ui ? null : function(ii, ui, Ui) {
        const Ri = "software_adapter" === ii.reason ? null : ii.adapter,
          Wi = null === Ri || "" === Ri.vendor ? null : (0, ei.f)(Ri.vendor, Ri.architecture);
        return null !== Wi && "other_intel" !== Wi ? Wi : mi.has(ui) ? null : Ui()
      }(ii, ui, Gi)
    }
  },
  41799: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      e: () => Gi
    });
    var ei = Ui(806);
    let Ri = !1;

    function Wi() {
      let ii = null;
      try {
        return ii = document.createElement("canvas").getContext("webgl2"), null !== ii
      } catch {
        return !1
      } finally {
        try {
          var ui, Ui;
          null === (ui = ii) || void 0 === ui || null === (Ui = ui.getExtension("WEBGL_lose_context")) || void 0 === Ui || Ui.loseContext()
        } catch {}
      }
    }

    function mi() {
      "hidden" === document.visibilityState && (Ri = !1, document.removeEventListener("visibilitychange", mi))
    }

    function li() {
      Ri || "visible" !== document.visibilityState || !(0, ei.m)() && !Wi() || (Ri = !0, document.addEventListener("visibilitychange", mi))
    }

    function Gi() {
      return Ri || Wi()
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);