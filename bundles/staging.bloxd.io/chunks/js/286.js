export const id = 286;
export const ids = [286];
export const modules = {
  41633: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      e: () => hk
    });
    const Qk = "renderer",
      hk = "bloxdRenderer"
  },
  41625: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => UG,
      h: () => gm,
      j: () => Jm,
      n: () => qG,
      p: () => Lm,
      s: () => Om,
      w: () => Ym,
      y: () => ZG,
      A: () => om,
      D: () => Cm,
      E: () => eG,
      I: () => xG,
      L: () => HG,
      N: () => nG,
      O: () => MG,
      S: () => pG,
      V: () => tm,
      X: () => wm,
      Y: () => Tm,
      ab: () => im,
      db: () => Fm,
      eb: () => Am,
      gb: () => zm,
      jb: () => Wm,
      lb: () => rm,
      pb: () => sm,
      rb: () => XG,
      ub: () => kG,
      yb: () => mG,
      Cb: () => fm,
      Eb: () => Vm,
      Ib: () => GG,
      Mb: () => QG,
      Qb: () => cm,
      Ub: () => JG,
      Xb: () => Um,
      Yb: () => qm,
      ac: () => jG,
      cc: () => Km,
      hc: () => Hm,
      dc: () => xm
    });
    var Qk = Gk(818),
      hk = Gk(439),
      ck = Gk(939),
      xk = Gk(948),
      Hk = Gk(19),
      Jk = Gk(1612),
      dk = Gk(1567),
      Zk = Gk(6915),
      jk = Gk(41633),
      Mk = Gk(5853),
      nk = Gk(110),
      ek = Gk(808),
      Xk = Gk(822),
      Uk = Gk(994),
      gk = Gk(39),
      lk = Gk(990),
      pk = Gk(787),
      qk = Gk(5847),
      Ck = Gk(1024),
      Rk = Gk(1041),
      Pk = Gk(970),
      Lk = Gk(980),
      ik = Gk(802),
      Ik = Gk(799),
      Tk = Gk(796),
      vk = Gk(7791),
      Sk = Gk(41636),
      uk = Gk(1104),
      Dk = Gk(41639),
      ak = Gk(41648),
      wk = Gk(41653),
      Ek = Gk(41655),
      Yk = Gk(39051),
      Ok = Gk(41661);
    const Kk = 64,
      bk = 5e3,
      tk = 8,
      Bk = 4,
      Nk = Kk * Bk,
      Wk = [0, 0, 0, 255],
      Vk = [{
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
      zk = 4,
      Ak = [{
        x: 16,
        y: 16,
        color: Vk[0].color
      }, {
        x: 48,
        y: 16,
        color: Vk[1].color
      }, {
        x: 16,
        y: 48,
        color: Vk[2].color
      }, {
        x: 48,
        y: 48,
        color: Vk[3].color
      }, {
        x: 28,
        y: 28,
        color: Vk[4].color
      }, {
        x: 35,
        y: 35,
        color: Vk[4].color
      }, {
        x: 0,
        y: 0,
        color: Wk
      }, {
        x: 63,
        y: 63,
        color: Wk
      }, {
        x: 1,
        y: 32,
        color: Wk
      }, {
        x: 32,
        y: 1,
        color: Wk
      }, {
        x: 32,
        y: 62,
        color: Wk
      }, {
        x: 62,
        y: 32,
        color: Wk
      }],
      yk = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function Fk(kk, mk) {
      const Gk = "rgba8unorm";
      kk.pushErrorScope("validation");
      const Qk = kk.createShaderModule({
          code: yk
        }),
        hk = kk.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: Qk,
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
            module: Qk,
            entryPoint: "fs",
            targets: [{
              format: Gk
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        ck = (mk, Gk) => {
          const Qk = kk.createBuffer({
            size: Gk.byteLength,
            usage: mk | GPUBufferUsage.COPY_DST
          });
          return kk.queue.writeBuffer(Qk, 0, Gk), Qk
        },
        xk = ck(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        Hk = ck(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        Jk = ck(GPUBufferUsage.VERTEX, new Uint8Array(Vk.flatMap((kk => {
          let {
            color: mk
          } = kk;
          return [...mk]
        })))),
        dk = ck(GPUBufferUsage.STORAGE, new Float32Array(Vk.flatMap((kk => {
          let {
            rect: mk
          } = kk;
          return [...mk]
        })))),
        Zk = kk.createBindGroup({
          layout: hk.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: dk
            }
          }]
        }),
        jk = kk => {
          kk.setPipeline(hk), kk.setBindGroup(0, Zk), kk.setVertexBuffer(0, xk), kk.setVertexBuffer(1, Jk), kk.setIndexBuffer(Hk, "uint16")
        };
      let Mk = null;
      if (mk) {
        const mk = kk.createRenderBundleEncoder({
          colorFormats: [Gk],
          sampleCount: 4
        });
        jk(mk), mk.drawIndexedIndirect(ck(GPUBufferUsage.INDIRECT, new Uint32Array([6, zk, 0, 0, 0])), 0), Mk = mk.finish()
      }
      const nk = [Kk, Kk],
        ek = kk.createTexture({
          size: nk,
          format: Gk,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        Xk = kk.createTexture({
          size: nk,
          format: Gk,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        Uk = kk.createBuffer({
          size: Nk * Kk,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        gk = kk.createCommandEncoder(),
        lk = gk.beginRenderPass({
          colorAttachments: [{
            view: ek.createView(),
            resolveTarget: Xk.createView(),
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
      return jk(lk), null === Mk ? lk.drawIndexed(6, zk) : (lk.executeBundles([Mk]), jk(lk)), lk.drawIndexed(6, 1, 0, 0, zk), lk.end(), gk.copyTextureToBuffer({
        texture: Xk
      }, {
        buffer: Uk,
        bytesPerRow: Nk
      }, nk), kk.queue.submit([gk.finish()]), null !== await kk.popErrorScope() ? "error" : (await Uk.mapAsync(GPUMapMode.READ), new Uint8Array(Uk.getMappedRange().slice(0)))
    }
    async function fk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bk,
        Qk = null,
        hk = !1;
      const ck = async () => {
        const Gk = await kk.requestAdapter({
          powerPreference: Ik.e
        });
        if (null === Gk) return "error";
        const ck = await Gk.requestDevice();
        if (hk) return ck.destroy(), "timeout";
        Qk = ck;
        const xk = Qk.lost.then((() => "error")),
          Hk = await Promise.race([Fk(Qk, mk), xk]);
        return "error" === Hk ? "error" : function(kk) {
          return !(kk.length < Nk * Kk) && Ak.every((mk => {
            let {
              x: Gk,
              y: Qk,
              color: hk
            } = mk;
            const ck = Qk * Nk + Gk * Bk;
            return hk.every(((mk, Gk) => Math.abs(kk[ck + Gk] - mk) <= tk))
          }))
        }(Hk) ? "pass" : "misdraw"
      };
      try {
        return await (0, uk.o)(ck(), Gk, `the old Intel draw check didn't settle in ${Gk/1e3} s`)
      } catch (Hk) {
        return Hk instanceof uk.i ? (hk = !0, "timeout") : (console.warn("The old Intel draw check failed.", Hk), "error")
      } finally {
        var xk;
        null === (xk = Qk) || void 0 === xk || xk.destroy()
      }
    }
    const rk = "oldIntelDrawCheck";

    function sk() {
      try {
        return new URLSearchParams(window.location.search).has(rk)
      } catch {
        return !1
      }
    }
    async function km(kk, mk) {
      const Gk = navigator.gpu,
        Qk = void 0 === Gk ? "error" : await fk(Gk, mk);
      return kk && (0, ik.E)(Qk, mk), (0, ik.c)(Qk), console.info(`Old Intel draw check: ${Qk}.`), Qk
    }
    var mm = Gk(41670);
    const Gm = "bloxd-webgpuOffAfterLoss",
      Qm = "context:webgl",
      hm = "probe:threw";

    function cm(kk) {
      return kk.includes("Web page caused context loss and was blocked")
    }

    function xm() {
      const kk = document.createElement("canvas");
      let mk = "";
      kk.addEventListener("webglcontextcreationerror", (kk => {
        mk = kk.statusMessage
      }));
      try {
        var Gk, Qk;
        null === (Gk = kk.getContext("webgl")) || void 0 === Gk || null === (Qk = Gk.getExtension("WEBGL_lose_context")) || void 0 === Qk || Qk.loseContext()
      } catch (hk) {
        return String(hk)
      }
      return mk
    }

    function Hm(kk) {
      let mk;
      try {
        mk = kk.getContext("webgl", {
          powerPreference: Ik.e
        })
      } catch {
        mk = null
      }
      if (null === mk) return null;
      let Gk = null;
      try {
        const kk = mk.getParameter(mk.MAX_TEXTURE_SIZE);
        Gk = "number" === typeof kk && kk > 0 ? kk : null
      } catch {
        Gk = null
      }
      try {
        var Qk;
        null === (Qk = mk.getExtension("WEBGL_lose_context")) || void 0 === Qk || Qk.loseContext()
      } catch {}
      return Gk
    }
    const Jm = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      dm = "mali_valhall",
      Zm = "mali_bifrost",
      jm = "adreno_6",
      Mm = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const nm = new Set(["nvidia_pre_turing"]),
      em = new Set(["intel_gen7_8"]),
      Xm = new Set(["intel_gen11"]);

    function Um(kk, mk) {
      return em.has(mk) || "chrome_os" === kk && Xm.has(mk)
    }
    const gm = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const lm = 2,
      pm = new Set(["powervr_rogue"]);

    function qm(kk, mk) {
      if ("chrome_os" !== kk) return !1;
      const Gk = mk();
      return null !== Gk && pm.has((0, xk.m)(Gk.vendor, Gk.renderer))
    }

    function Cm(kk) {
      return nm.has(kk)
    }

    function om(kk, mk, Gk) {
      if ("android_qualcomm" === kk && mk === jm && "mobileAndroid" === Gk) return "adreno6_webgl2";
      if (!Jm.has(kk)) return null;
      if ("android_arm" === kk && mk === Zm) return "bifrost_webgl2";
      if ("chromeos_intel" === kk) return "cros_intel_webgl2";
      const Qk = "windows_intel_low" === kk ? Mm.get(mk) : void 0;
      return void 0 !== Qk ? Qk : "android_arm" === kk && mk === dm && "mobileAndroid" !== Gk ? "webgpu_default" : "webgl_default"
    }

    function Rm(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return um((() => {
        var Gk, Qk, hk, Hk;
        const Jk = null !== (Gk = null === (Qk = kk.info) || void 0 === Qk ? void 0 : Qk.vendor) && void 0 !== Gk ? Gk : "";
        return "windows" === (0, nk.getOperatingSystem)() && "" !== Jk && "intel" !== (0, nk.normaliseGpuVendor)(Jk) ? null : ((0, nk.seedGpuVendor)(Jk), (0, Rk.l)() ? "webgl_default" : om((0, ck.i)(), function(kk, mk, Gk) {
          let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return Gk !== Zm || "" !== kk && !(0, xk.p)(kk, Zm) ? Qk && null !== Gk && (0, xk.p)(kk, Gk) ? Gk : (0, xk.j)(kk, mk) : Zm
        }(Jk, null !== (hk = null === (Hk = kk.info) || void 0 === Hk ? void 0 : Hk.architecture) && void 0 !== hk ? hk : "", (0, xk.t)(), mk), Xk.siteUsed))
      }))
    }

    function Pm(kk) {
      return um((() => {
        var mk;
        const Gk = function(kk, mk, Gk) {
          const Qk = mk.architecture.toLowerCase(),
            hk = kk => "" === Qk || kk.includes(Qk);
          if ("windows" !== kk || "amd" !== (0, nk.normaliseGpuVendor)(mk.vendor) || ![...gm.values()].some(hk)) return !1;
          const xk = Gk(),
            Hk = null === xk ? void 0 : (0, ck.m)(xk.renderer),
            Jk = void 0 === Hk ? void 0 : gm.get(Hk);
          return void 0 !== Jk && hk(Jk)
        }(null !== (mk = (0, nk.pageOperatingSystem)()) && void 0 !== mk ? mk : "other", kk, (() => {
          var kk;
          return null !== (kk = (0, Ik.r)()) && void 0 !== kk ? kk : (0, Ik.F)()
        }));
        if (!Gk) return null;
        const hk = ek.d.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== hk && Qk.Kb.has(hk) ? "vega_webgl2" : hk
      }))
    }

    function Lm() {
      var kk;
      return {
        gpu: null !== (kk = navigator.gpu) && void 0 !== kk ? kk : null,
        webgl2: Ok.f,
        webgl1: () => function(kk) {
          let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk.b;
          try {
            mk = kk.getContext("webgl")
          } catch {
            mk = null
          }
          if (null === mk) return [Qm];
          const Qk = [];
          try {
            for (const hk of Gk.extensions) null === mk.getExtension(hk) && Qk.push(hk);
            for (const [hk, ck] of Object.entries(Gk.limits)) {
              const kk = mk[hk],
                Gk = "number" === typeof kk ? mk.getParameter(kk) : null;
              ("number" !== typeof Gk || Gk < ck) && Qk.push(`limit:${hk}`)
            }
            const kk = mk.getShaderPrecisionFormat(mk.VERTEX_SHADER, mk.HIGH_FLOAT);
            (null === kk || kk.precision < Gk.vertexHighFloatBits) && Qk.push("precision:vertex_high_float")
          } catch {
            Qk.push(hm)
          }
          try {
            var hk;
            null === (hk = mk.getExtension("WEBGL_lose_context")) || void 0 === hk || hk.loseContext()
          } catch {}
          return Qk
        }(document.createElement("canvas")),
        webgl1First: () => Dm((() => qm((0, nk.getOperatingSystem)(), Ik.F))),
        offAfterLoss: kk => Dm((() => kk ? (0, lk.Q)() : Hk.b.isWebGpuOffAfterLoss())),
        fewWasmMemories: Lk.b,
        firefox148: Pk.e,
        winOldChromium: () => Ck.i,
        oldIntelDriver: kk => Dm((() => (0, pk.f)(kk))),
        intelGen9: kk => Dm((() => (0, pk.o)(kk))),
        storeIntelGen9Verdict: kk => {
          gk.j.setItem(pk.J, kk)
        },
        gpuClassWebGlArm: Rm,
        storeGpuClassVerdict: kk => {
          gk.j.setItem(pk.F, kk)
        },
        gpuClassOnWebGl: kk => (0, Ck.c)(kk),
        webGlDefaultFamily: kk => {
          var mk;
          const Gk = (0, xk.j)(kk.vendor, kk.architecture);
          return Um(null !== (mk = (0, nk.pageOperatingSystem)()) && void 0 !== mk ? mk : "other", Gk) || "vega_webgl2" === Pm(kk)
        },
        storeWebGlDefaultFamilyVerdict: kk => {
          gk.j.setItem(pk.P, kk);
          const mk = Dm((() => {
            const mk = (0, nk.pageOperatingSystem)();
            if ("chrome_os" !== mk && "windows" !== mk) return !1;
            const Gk = gk.j.getItem(pk.F);
            if ("windows" === mk && !qk.c.has(Gk)) return !1;
            const Qk = (0, Ik.p)();
            return (0, qk.g)({
              gpuClass: (0, ck.i)(),
              webGpuSettingOn: !0 === gk.j.getItem(hk.Gc),
              classVerdict: Gk,
              classVerdictOnWebGl: (0, Ck.c)(Gk),
              familyVerdictOnWebGl: kk,
              adapterFamily: null === Qk ? null : (0, xk.j)(Qk.vendor, Qk.architecture)
            })
          }));
          (0, qk.k)(mk)
        },
        vegaWebGpuArm: Pm,
        storeOldIntelSeen: ik.b,
        oldIntelDefault: ik.y,
        oldIntelDrawCheck: km,
        drawsIndirect: (kk, mk) => !0 !== um((() => mk ? Nm(kk) : Bm(kk, window.location.search))),
        oldIntelPassDirect: ik.k,
        drawCheckAsked: sk,
        override: () => {
          var kk, mk;
          const Gk = Sm();
          return Im ??= null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.from) && void 0 !== kk ? kk : null, null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.asked) && void 0 !== mk ? mk : null
        },
        claimed: () => {
          const kk = am((0, dk.i)());
          return "webgpu" === kk && (0, Rk.l)() ? null : kk
        },
        webGpuSetting: () => {
          if ((0, Rk.l)()) return null;
          const kk = gk.j.getItem(hk.Gc);
          return "boolean" === typeof kk ? kk : null
        },
        heldBack: () => Ck.d,
        storeHoldbackSpared: kk => {
          gk.j.setItem(pk.B, kk)
        },
        intelGen9OnWebGl: () => Ck.e,
        un: () => Dm((() => (0, Mk.f)(nk.featureFlags.settings.canUseShaderPacks))),
        windows: () => Dm((() => "windows" === (0, nk.getOperatingSystem)())),
        defaultCompatibility: Yk.b
      }
    }

    function im() {
      var kk, mk;
      return null !== (kk = null === (mk = Sm(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === mk ? void 0 : mk.asked) && void 0 !== kk ? kk : null
    }
    let Im = null;

    function Tm() {
      return Im
    }

    function Sm() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Jk.u)("render") && "webgl1" === (0, Jk.q)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const mk = [
        ["url", () => new URLSearchParams(window.location.search).get(jk.d)],
        ["key", () => gk.j.getItem(jk.e)],
        ["legacy", () => {
          const mk = localStorage.getItem(Gm);
          return null !== mk && kk && localStorage.removeItem(Gm), "1" === mk ? "webgl2" : null
        }]
      ];
      for (const [Gk, Qk] of mk) {
        let kk = null;
        try {
          kk = am(Qk())
        } catch {}
        if (null !== kk) return {
          asked: kk,
          from: Gk
        }
      }
      return null
    }

    function um(kk) {
      try {
        return kk()
      } catch {
        return null
      }
    }

    function Dm(kk) {
      try {
        return kk()
      } catch {
        return !1
      }
    }

    function am(kk) {
      return "lite" === kk ? "webgpu" : "webgl2" === kk || "babylon" === kk ? "webgl" : null
    }

    function wm(kk) {
      return "none" === kk || "compatibility_mode" === kk
    }
    async function Em() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lm();
      const mk = await async function(kk) {
        var mk, Gk, Qk, hk, ck, Hk, Jk, dk, Zk, jk;
        const Mk = Km(kk),
          {
            source: nk
          } = Mk,
          ek = !Mk.asked,
          Xk = "gpu" in Mk && Mk.heldBack;
        let Uk = {};
        const gk = function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return Xk && !wm(kk) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: nk
          } : {
            reason: kk,
            adapter: mk,
            source: nk,
            ...Uk
          }
        };
        if (!("gpu" in Mk)) return gk(Mk.refused);
        let lk;
        try {
          lk = await (0, uk.o)((0, Tk.l)(Mk.gpu, {
            compatibility: Om(kk, Mk)
          }), gG, `requestAdapter didn't settle in ${gG/1e3} s`)
        } catch {
          return gk("adapter_error")
        }
        if ("string" === typeof lk) return gk(lk);
        const {
          adapter: pk,
          compatibility: qk
        } = lk;
        qk && (Uk = {
          featureLevel: "compatibility"
        });
        const Ck = (0, Tk.b)(pk);
        if ((0, Tk.g)(pk)) return gk("software_adapter", Ck);
        const Rk = kk.windows() && Cm((0, xk.j)(Ck.vendor, Ck.architecture));
        if (kk.storeHoldbackSpared(Rk), Xk && !Rk) return gk("webgl_holdback");
        const Pk = kk.intelGen9(pk);
        kk.storeIntelGen9Verdict(Pk);
        const Lk = Pk ? null : kk.gpuClassWebGlArm(pk, qk);
        kk.storeGpuClassVerdict(null !== Lk && void 0 !== Lk && Lk);
        const Ik = kk.webGlDefaultFamily(Ck);
        kk.storeWebGlDefaultFamilyVerdict(Ik);
        const vk = kk.oldIntelDriver(pk);
        null === (mk = kk.storeOldIntelSeen) || void 0 === mk || mk.call(kk, vk);
        const Sk = ek && vk ? null !== (Gk = null === (Qk = kk.oldIntelDefault) || void 0 === Qk ? void 0 : Qk.call(kk)) && void 0 !== Gk ? Gk : "webgl2" : null,
          Dk = null === Sk ? null : (0, ik.o)(Sk);
        if (null !== Dk) return gk(Dk, Ck);
        const ak = gk(null !== (hk = Ym(nk, {
            intelGen9: Pk,
            webGlArm: Lk,
            webGlDefaultFamily: Ik
          }, kk)) && void 0 !== hk ? hk : qk ? "compatibility_mode" : "none", Ck),
          wk = wm(ak.reason),
          Ek = wk && null !== (ck = null === (Hk = kk.vegaWebGpuArm) || void 0 === Hk ? void 0 : Hk.call(kk, Ck)) && void 0 !== ck ? ck : null,
          Yk = null === Ek || "vega_webgl2" === Ek ? ak : {
            ...ak,
            vegaArm: Ek
          },
          Ok = {
            backend: "webgpu",
            ...Yk
          },
          Kk = !wk || "check" !== Sk && "passed" !== Sk ? null : null === (Jk = null === (dk = kk.drawsIndirect) || void 0 === dk ? void 0 : dk.call(kk, Ok, !0)) || void 0 === Jk || Jk,
          bk = "passed" === Sk && !0 === Kk && !0 === (null === (Zk = kk.oldIntelPassDirect) || void 0 === Zk ? void 0 : Zk.call(kk)),
          tk = wk && ("check" === Sk || bk);
        if (wk && (tk || !0 === (null === (jk = kk.drawCheckAsked) || void 0 === jk ? void 0 : jk.call(kk)))) {
          var Bk, Nk, Wk, Vk;
          const mk = null === (Bk = tk ? Kk : null === (Nk = kk.drawsIndirect) || void 0 === Nk ? void 0 : Nk.call(kk, Ok, !1)) || void 0 === Bk || Bk;
          if ("pass" !== (null !== (Wk = await (null === (Vk = kk.oldIntelDrawCheck) || void 0 === Vk ? void 0 : Vk.call(kk, tk, mk))) && void 0 !== Wk ? Wk : "error")) return gk("old_intel_selftest", Ck)
        }
        return Yk
      }(kk).finally(ik.C);
      if (wm(mk.reason)) return {
        backend: "webgpu",
        ...mk
      };
      const Gk = "webgl1" === kk.override(),
        Qk = "not_requested" === mk.reason && ("override" === mk.source || "claim" === mk.source),
        hk = !Gk && !Qk && kk.webgl1First();
      if (!Gk && !hk && kk.webgl2()) return {
        backend: "webgl",
        ...mk
      };
      const ck = kk.webgl1();
      return 0 === ck.length ? {
        backend: "webgl1",
        ...mk
      } : hk && kk.webgl2() ? {
        backend: "webgl",
        ...mk
      } : {
        missing: ck
      }
    }

    function Ym(kk, mk, Gk) {
      let {
        intelGen9: Qk,
        webGlArm: hk,
        webGlDefaultFamily: ck
      } = mk;
      return "default" !== kk ? null : Qk && Gk.intelGen9OnWebGl() ? "intel_gen9" : null !== hk && Gk.gpuClassOnWebGl(hk) ? "gpu_class_webgl" : ck ? "gpu_wasm_arm" : null
    }

    function Om(kk, mk) {
      let {
        source: Gk
      } = mk;
      return "pack" === Gk || "claim" === Gk ? void 0 : (0, Yk.g)(Gk, kk.defaultCompatibility)
    }

    function Km(kk) {
      const mk = kk.override(),
        Gk = kk.webGpuSetting(),
        Qk = null === mk && !0 !== Gk && kk.un(),
        hk = null !== mk || null !== Gk || Qk ? null : kk.claimed(),
        ck = null !== mk ? "override" : !0 === Gk ? "setting" : Qk ? "pack" : !1 === Gk ? "setting" : null !== hk ? "claim" : "default",
        xk = function(kk) {
          return "override" === kk || "setting" === kk
        }(ck);
      if ("webgl" === mk || "webgl1" === mk || "webgl" === hk || "setting" === ck && !1 === Gk) return {
        source: ck,
        asked: xk,
        refused: "not_requested"
      };
      if (!kk.gpu) return {
        source: ck,
        asked: xk,
        refused: "no_webgpu_api"
      };
      const Hk = "default" === ck && kk.heldBack();
      if (Hk && !kk.windows()) return {
        source: ck,
        asked: xk,
        refused: "webgl_holdback"
      };
      const Jk = xk ? null : function(kk, mk) {
        if (kk.offAfterLoss("pack" === mk)) return "off_after_loss";
        if (kk.fewWasmMemories()) return "few_wasm_memories";
        if (kk.firefox148()) return "firefox_148";
        return "default" === mk && kk.winOldChromium() ? "win_old_chromium" : null
      }(kk, ck);
      return null !== Jk ? {
        source: ck,
        asked: xk,
        refused: Hk ? "webgl_holdback" : Jk
      } : {
        source: ck,
        asked: xk,
        heldBack: Hk,
        gpu: kk.gpu
      }
    }
    let bm = !1;
    async function tm(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lm();
      if (null === kk) return null;
      const Gk = await Em(mk);
      return bm = !("missing" in Gk) && "webgpu" === Gk.backend && "claim" === Gk.source, "missing" in Gk ? Gk : {
        ...Gk,
        load: kk[Gk.backend]
      }
    }

    function Bm(kk, mk, Gk) {
      var Qk;
      return "webgpu" === kk.backend && (null !== (Qk = cG(kk, mk, "indirectDraws", "off", "on")) && void 0 !== Qk ? Qk : Nm(kk, Gk))
    }

    function Nm(kk, mk) {
      return "vega_webgpu_no_indirect" === kk.vegaArm || (!(null === kk.adapter || !(0, pk.s)(kk.adapter, mk) || "gen9_no_indirect" !== ek.d.intel_gen9_indirect_v1) || (!(null === kk.adapter || !(0, pk.q)(kk.adapter, mk)) || null))
    }
    async function Wm(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lm().gpu,
        Qk = arguments.length > 3 ? arguments[3] : void 0;
      const hk = Bm(kk, mk, Qk);
      if (null !== hk) return hk;
      if (null === Gk) return !1;
      try {
        var ck;
        const kk = await (0, uk.o)(Gk.requestAdapter({
          powerPreference: "low-power"
        }).then((async kk => (null !== kk && await (0, Tk.d)(kk), kk))), gG, `the low-power requestAdapter didn't settle in ${gG/1e3} s`);
        return (0, pk.q)(null !== (ck = null === kk || void 0 === kk ? void 0 : kk.info) && void 0 !== ck ? ck : {}, Qk)
      } catch (xk) {
        return xk instanceof uk.i
      }
    }

    function Vm(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, nk.pageOperatingSystem)();
      if ("webgpu" !== kk.backend) return !1;
      const hk = cG(kk, mk, "terrainFetch", "texture", "storage");
      return null !== hk ? hk : null !== kk.adapter && ((0, pk.m)(kk.adapter, Gk) || (0, pk.i)(kk.adapter, Qk))
    }

    function zm(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, nk.pageOperatingSystem)();
      if ("webgpu" !== kk.backend) return !1;
      const Qk = cG(kk, mk, "terrainSlots", "offset", "instance");
      return null !== Qk ? Qk : null !== kk.adapter && null !== Gk && (0, pk.h)(kk.adapter, Gk)
    }

    function Am(kk, mk) {
      if ("webgpu" !== kk.backend) return !1;
      const Gk = cG(kk, mk, "skyOrder", "early", "last");
      return null !== Gk ? Gk : null !== kk.adapter && (0, xk.j)(kk.adapter.vendor, kk.adapter.architecture) === dm
    }
    const ym = new Set(["android", "chrome_os", "linux"]);

    function Fm(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, nk.pageOperatingSystem)();
      if ("webgpu" !== kk.backend) return !1;
      const Qk = cG(kk, mk, "uploadCopies", "off", "on");
      return null !== Qk ? Qk : !("compatibility_mode" !== kk.reason || null === Gk || !ym.has(Gk)) || null !== kk.adapter && "powervr_rogue" === (0, xk.j)(kk.adapter.vendor, kk.adapter.architecture)
    }

    function fm(kk, mk, Gk) {
      if ("webgpu" !== kk.backend) return !1;
      const Qk = cG(kk, mk, "sceneDepth", "off", "on");
      return null !== Qk ? Qk : null !== kk.adapter && (0, pk.n)(kk.adapter, Gk)
    }

    function rm(kk, mk) {
      return "webgl" === kk.backend || "webgl1" === kk.backend ? cG(kk, mk, "instancedTerrain", "1", "0") : null
    }

    function sm(kk, mk, Gk) {
      var Qk;
      return "webgl" !== kk.backend ? null : null !== (Qk = cG(kk, mk, "lifeformFold", "1", "0")) && void 0 !== Qk ? Qk : !Gk && null
    }

    function kG(kk, mk) {
      if ("webgl" === kk.backend) {
        var Gk;
        const Qk = !0 === cG(kk, mk, "glFenceTrim", "on", "off"),
          hk = !0 === cG(kk, mk, "constantArrays", "on", "off"),
          ck = null !== (Gk = cG(kk, mk, "particleRecords", "inst", "tex")) && void 0 !== Gk ? Gk : "inst" === ek.d.infernal_records_inst_v1;
        return (Qk ? Ek.f : 0) | (hk ? Ek.b : 0) | (ck ? Ek.i : 0)
      }
      if ("webgpu" === kk.backend) {
        return (!0 === cG(kk, mk, "gpuWorkDoneTrim", "on", "off") ? Ek.h : 0) | ("vega_webgpu_pacing" === kk.vegaArm ? Ek.j : 0)
      }
      return 0
    }

    function mG(kk, mk) {
      if ("webgl1" !== kk.backend) return 0;
      const Gk = cG(kk, mk, "slowLinks", "on", "off");
      return null === Gk ? 0 : Gk ? Ek.o : Ek.m
    }

    function GG(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, nk.pageOperatingSystem)();
      if ("webgl" !== kk.backend) return 0;
      const Qk = cG(kk, mk, "vaoPool", "1", "0");
      if (!(null !== Qk && void 0 !== Qk ? Qk : "ios" === Gk)) return 0;
      const hk = !0 === cG(kk, mk, "vaoPoolSize", "256", "64");
      return Ek.t | (hk ? Ek.q : 0)
    }

    function QG(kk, mk) {
      return "webgpu" !== kk.backend || mk && (null === kk.adapter || !(0, lk.S)(kk.adapter))
    }

    function hG(kk, mk, Gk, Qk) {
      const hk = new URLSearchParams(mk).get(Gk),
        ck = null !== hk && void 0 !== hk ? hk : null === kk ? null : (0, dk.e)(Gk);
      return null !== ck && Qk(ck) ? (bm ||= null === hk && "webgpu" === (null === kk || void 0 === kk ? void 0 : kk.backend), ck) : null
    }

    function cG(kk, mk, Gk, Qk, hk) {
      const ck = hG(kk, mk, Gk, (kk => kk === Qk || kk === hk));
      return null === ck ? null : ck === Qk
    }

    function xG(kk) {
      return null !== kk && "missing" in kk
    }

    function HG(kk) {
      return 1 === kk.missing.length && kk.missing[0] === Qm
    }

    function JG(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !jG(),
        Gk = arguments.length > 2 ? arguments[2] : void 0;
      return mk ? function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hk.b,
          Gk = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Qk = "start_failed" === kk || "pipeline_failed" === kk,
            hk = (0, mm.f)(kk, Gk),
            ck = mk.turnOffWebGpuAfterDeviceLoss(Qk ? "visible" : (0, lk.n)((0, Uk.i)()), Qk, hk);
          return bm && (0, dk.v)("webgpuLoss"), mk.isWebGpuOffAfterLoss() && "webgpu" === am(gk.j.getItem(jk.e)) && gk.j.removeItem(jk.e), (0, Jk.u)("webgpuloss") && (0, Zk.e)((mk => {
            var Gk;
            mk.noteWebGpuLoss("wasm", ck ? kk : `${kk}, which storage didn't keep`, null !== (Gk = hk.message) && void 0 !== Gk ? Gk : null)
          })), ck
        } catch {
          return !1
        }
      }(kk, Hk.b, Gk) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const dG = "framePacing";

    function ZG(kk, mk) {
      const Gk = hG("webgpu" === (null === mk || void 0 === mk ? void 0 : mk.backend) ? mk : null, kk, dG, (kk => /^\d{1,9}$/.test(kk)));
      return null !== Gk ? Number(Gk) : "webgpu" === (null === mk || void 0 === mk ? void 0 : mk.backend) && "vega_webgpu_pacing" === mk.vegaArm ? lm : void 0
    }

    function jG() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === am(new URLSearchParams(kk).get(jk.d))
      } catch {
        return !1
      }
    }

    function MG(kk) {
      return !!nG(kk) || kk instanceof Error && !(kk instanceof WebAssembly.RuntimeError) && kk.message.startsWith(`${vk.x.RenderSurfaceUnusable}:`)
    }

    function nG(kk) {
      const {
        name: mk,
        message: Gk
      } = null !== kk && void 0 !== kk ? kk : {};
      return "InvalidStateError" === mk && "string" === typeof Gk && Gk.startsWith("GPUDevice.")
    }

    function eG(kk) {
      const mk = kk;
      return "function" === typeof mk.jV && "function" === typeof mk.tV ? mk : null
    }

    function XG(kk) {
      return "function" === typeof kk.He ? kk : null
    }
    const UG = "openRenderer";
    const gG = 5e3,
      lG = 15e3;
    async function pG(kk, mk, Gk, Qk, hk, ck) {
      const xk = () => (0, uk.o)(function(kk, mk, Gk, Qk, hk, ck) {
          const xk = (0, Dk.f)(kk, mk, (() => kk.He(Gk, Qk, hk, ck.indirectHangs, ck.storagePullBreaks, ck.splitPassBreaks, ck.earlySky, ck.instancedTerrain, ck.cellLight, ck.framesAhead, ck.webGpuRestores, ck.bufferCopiesCrash, ck.khrWarmLinks, ck.heldFrames, ck.lifeformFold, ck.underwaterTwins, ck.khrWarmGate, ck.iosWebKit15, ck.firstInstanceBreaks, ck.ios15SerialLinks))),
            {
              firstVertex: Hk
            } = ck;
          return void 0 === Hk ? xk : xk.then((kk => ((0, wk.c)(Gk, Hk), kk)))
        }(kk, mk, Gk, Qk, hk, ck), lG, `${vk.x.RenderSurfaceUnusable}: the renderer didn't open in ${lG/1e3} s`, CG),
        Hk = new ak.d(Gk);
      try {
        return await xk()
      } catch (Jk) {
        if (!(0, ak.g)(Jk)) throw Jk;
        const kk = await Hk.waitForRestore();
        if ("restored" !== kk) throw Jk.message += "not_restored" === kk ? `; not restored in ${ak.b/1e3} s` : "; no loss event", Jk;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await xk()
      } finally {
        Hk.stop()
      }
    }
    async function qG(kk, mk, Gk, Qk, hk, ck) {
      if ("function" !== typeof kk.jkk) throw new Error("this core has no set_renderer");
      const xk = await pG(mk, UG, Gk, hk, Qk, ck);
      try {
        kk.jkk(xk)
      } catch (Hk) {
        throw CG(xk), Hk
      }
    }

    function CG(kk) {
      try {
        kk.free()
      } catch {}
    }
  },
  41636: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = {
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
  41672: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Xk,
      e: () => gk,
      h: () => Hk
    });
    var Qk = Gk(7574),
      hk = Gk(5861),
      ck = Gk(1062),
      xk = Gk(5869);

    function Hk() {
      return (0, hk.h)() || (0, xk.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, ck.e)() ? "low" : "classic"
    }
    const Jk = {
        classic: 0,
        low: 1
      },
      dk = 0,
      Zk = 1,
      jk = 2,
      Mk = 3,
      nk = {
        [Zk]: "another build's",
        [jk]: "altered",
        [Mk]: "not a look's file"
      },
      ek = {};

    function Xk(kk) {
      const mk = ek[kk] ??= ("low" === kk ? Gk.e(46).then((() => Gk.t(45185, 17))) : Gk.e(45).then((() => Gk.t(45192, 17)))).then((kk => {
        let {
          default: mk
        } = kk;
        return mk
      }));
      return mk.catch((() => {
        ek[kk] === mk && delete ek[kk]
      })), mk
    }
    class Uk {
      constructor(kk) {
        this.module = kk, this.loading = {}
      }
      bq() {
        return this.module.bq()
      }
      loaded(kk) {
        return this.module.rkk(Jk[kk])
      }
      ensure(kk) {
        if (this.loaded(kk)) return Promise.resolve();
        const mk = this.loading[kk] ??= Xk(kk).then((mk => {
          var Gk;
          const hk = this.module.skk(Jk[kk], mk);
          if (hk !== dk) throw hk === jk && (0, Qk.p)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${kk} look's file was refused (${null!==(Gk=nk[hk])&&void 0!==Gk?Gk:hk})`)
        }));
        return mk.catch((() => {
          this.loading[kk] === mk && delete this.loading[kk]
        })), mk
      }
    }

    function gk(kk) {
      const mk = kk;
      return "function" !== typeof mk.skk || "function" !== typeof mk.rkk ? null : new Uk(mk)
    }
  },
  41648: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk,
      d: () => xk,
      g: () => hk,
      h: () => ck
    });
    const Qk = 1e4;

    function hk(kk) {
      return kk instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(kk.message)
    }

    function ck(kk) {
      return kk instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(kk.message)
    }
    class xk {
      constructor(kk) {
        var mk, Gk;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = kk => {
          var mk;
          kk.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (mk = this.wake) || void 0 === mk || mk.call(this)
        }, this.onRestored = () => {
          var kk;
          this.restoredSeen = !0, null === (kk = this.wake) || void 0 === kk || kk.call(this)
        };
        const Qk = kk;
        this.target = "function" === typeof(null === Qk || void 0 === Qk ? void 0 : Qk.addEventListener) && "function" === typeof Qk.removeEventListener ? Qk : null, null === (mk = this.target) || void 0 === mk || mk.addEventListener("webglcontextlost", this.onLost), null === (Gk = this.target) || void 0 === Gk || Gk.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const kk = Date.now();
        return new Promise((mk => {
          let Gk = null;
          const hk = kk => {
              this.wake = null, null !== Gk && clearTimeout(Gk), mk(kk)
            },
            ck = () => {
              if (this.restoredSeen) return void hk("restored");
              null !== Gk && clearTimeout(Gk);
              const mk = Date.now() - kk,
                xk = this.lossSeen ? Qk : 1e3;
              mk >= xk ? hk(this.lossSeen ? "not_restored" : "no_loss_event") : Gk = setTimeout(ck, xk - mk)
            };
          this.wake = ck, ck()
        }))
      }
      stop() {
        var kk, mk;
        this.wake = null, null === (kk = this.target) || void 0 === kk || kk.removeEventListener("webglcontextlost", this.onLost), null === (mk = this.target) || void 0 === mk || mk.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41655: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => gk,
      b: () => Zk,
      f: () => Jk,
      h: () => dk,
      i: () => ek,
      j: () => nk,
      m: () => Uk,
      o: () => Xk,
      q: () => Mk,
      t: () => jk,
      w: () => lk
    });
    var Qk = Gk(808),
      hk = Gk(110);
    const ck = 1,
      xk = 2,
      Hk = 3,
      Jk = 4,
      dk = 8,
      Zk = 16,
      jk = 32,
      Mk = 64,
      nk = 128,
      ek = 512,
      Xk = 256,
      Uk = 1024;

    function gk(kk, mk) {
      return 0 === mk ? kk : (null !== kk && void 0 !== kk ? kk : 0) | mk
    }

    function lk(kk) {
      var mk;
      const Gk = (0, hk.pageOperatingSystem)();
      return null !== (mk = function(kk, mk, Gk, Qk) {
        if ("android" === mk && !Gk) return "flush" === Qk ? "webgl" === kk ? ck : void 0 : "pause_compiles" !== Qk || "webgl" !== kk && "webgpu" !== kk ? void 0 : xk
      }(kk, Gk, (0, hk.isMobileApp)(), Qk.d.android_held_frames_v1)) && void 0 !== mk ? mk : function(kk, mk, Gk) {
        return "windows" !== mk || "webgl" !== kk && "webgpu" !== kk || "capped" !== Gk ? void 0 : Hk
      }(kk, Gk, Qk.d.cpu_warm_links_v1)
    }
  },
  41623: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jm,
      d: () => mm,
      e: () => em,
      h: () => rk,
      k: () => Um,
      n: () => Mm,
      q: () => fk,
      u: () => km,
      w: () => yk,
      x: () => hm,
      A: () => xm,
      C: () => Rm,
      F: () => om,
      G: () => jm,
      K: () => Gm,
      L: () => dm,
      M: () => Lm,
      O: () => Pm,
      S: () => Zm,
      W: () => gm,
      X: () => nm,
      _: () => Hm,
      bb: () => im
    });
    var Qk = Gk(151),
      hk = Gk(19),
      ck = Gk(6534),
      xk = Gk(110),
      Hk = Gk(799),
      Jk = Gk(5928),
      dk = Gk(2426),
      Zk = Gk(994),
      jk = Gk(990),
      Mk = Gk(39),
      nk = Gk(2423),
      ek = Gk(980),
      Xk = Gk(41625),
      Uk = Gk(41672),
      gk = Gk(41653),
      lk = Gk(41680),
      pk = Gk(41655),
      qk = Gk(808),
      Ck = Gk(41703);
    const Rk = 1,
      Pk = new Set(["intel_gen7_8", "intel_gen9"]),
      Lk = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      ik = Pk;

    function Ik(kk) {
      return function(kk, mk, Gk, Qk) {
        if ("webgl" !== kk || "windows" !== mk) return;
        const hk = Qk();
        return null !== hk && (Pk.has(hk) || Lk.has(hk) && "capped" === Gk) ? Rk : void 0
      }(kk.backend, (0, xk.pageOperatingSystem)(), qk.d.khr_warm_links_v1, (() => (0, Ck.d)(kk)))
    }

    function Tk(kk) {
      return function(kk, mk, Gk) {
        if ("android" === mk) return !1;
        if ("webgl" !== kk || "windows" !== mk) return;
        const Qk = Gk();
        return (null === Qk || !ik.has(Qk)) && void 0
      }(kk.backend, (0, xk.pageOperatingSystem)(), (() => (0, Ck.d)(kk)))
    }
    var vk = Gk(41705),
      Sk = (Gk(41752), Gk(41889)),
      uk = Gk(939),
      Dk = Gk(948),
      ak = Gk(822),
      wk = Gk(880);
    const Ek = new Set(["windows", "macos", "chrome_os"]);

    function Yk() {
      const kk = (0, xk.getOperatingSystem)();
      if ((0, xk.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === kk ? "ios" : "other",
        os: kk
      };
      if (!(0, xk.isBlink)() || !Ek.has(kk)) return null;
      const mk = (0, Hk.A)();
      if (!mk || "none" !== (0, wk.c)(mk)) return null;
      const Gk = (0, Dk.m)(mk.vendor, mk.renderer),
        Qk = (0, uk.q)("");
      return "unknown" === Gk || "other" === Gk || null === Qk ? null : {
        vendor: (0, xk.normaliseGpuVendor)(mk.vendor),
        family: Gk,
        gpuClass: Qk,
        os: kk
      }
    }

    function Ok() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, Xk.p)(),
          override: () => (0, Xk.ab)(!1)
        },
        mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk;
      try {
        const Gk = mk();
        if (null === Gk) return !1;
        const Qk = (0, Xk.cc)(kk);
        if (!("gpu" in Qk) || Qk.heldBack && (!kk.windows() || !(0, Xk.D)(Gk.family))) return !1;
        if ("windows" === Gk.os && "qualcomm" === Gk.vendor && void 0 === (0, Xk.s)(kk, Qk)) return !1;
        const hk = "windows" === Gk.os && "intel_gen9" === Gk.family,
          ck = {
            intelGen9: hk,
            webGlArm: hk ? null : (0, Xk.A)(Gk.gpuClass, Gk.family, ak.siteUsed),
            webGlDefaultFamily: (0, Xk.Xb)(Gk.os, Gk.family)
          };
        return null === (0, Xk.w)(Qk.source, ck, kk)
      } catch (Gk) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Gk), !1
      }
    }
    var Kk = Gk(41729),
      bk = Gk(2194),
      tk = Gk(1015);

    function Bk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (kk) {
        case "override":
          return `override:${null!==mk&&void 0!==mk?mk:"unknown"}`;
        case "setting":
          return `setting:${(0,tk.j)(!1,Gk)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return kk;
        default:
          return kk
      }
    }
    var Nk = Gk(41661);
    const Wk = "wasmJoinBuild";
    let Vk = null,
      zk = null,
      Ak = null;

    function yk(kk) {
      Ak = kk
    }
    let Fk = !1;

    function fk() {
      Fk = !0
    }

    function rk() {
      return Fk
    }
    let sk = !1;

    function km() {
      sk = !0
    }

    function mm() {
      return sk
    }

    function Gm() {
      return Ak
    }
    let Qm = null;

    function hm(kk) {
      Qm = kk, (0, Zk.c)(kk), nk.d.noteOpened()
    }
    const cm = "wasmClientRenderLost";

    function xm() {
      Mk.l.setItem(cm, !0)
    }

    function Hm() {
      return !0 === Mk.l.getItem(cm)
    }

    function Jm() {
      Qm = null
    }

    function dm() {
      return Qm
    }

    function Zm() {
      if (null === Vk) {
        Mk.j.removeItem("wasmLastPick"), Mk.j.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Zk.j)(), Vk = (0, ek.l)().then((() => (0, Xk.V)(vk.f))).then((kk => (nk.d.notePick(kk, (0, xk.pageOperatingSystem)()), function(kk) {
          if (null !== kk && !("missing" in kk) && "not_requested" === kk.reason) try {
            (0, bk.h)({
              id: "device.webgpu_not_requested",
              value: Bk(kk.source, (0, Xk.Y)())
            })
          } catch (mk) {
            console.error("Failed to report device.webgpu_not_requested", mk)
          }
        }(kk), Gk.e(353).then((() => Gk(45180))).then((kk => {
          let {
            scheduleWebGpuOffReset: mk
          } = kk;
          mk()
        }), (kk => {
          console.warn("The WebGPU setting's off reset didn't load", kk)
        })), null === kk || (0, Xk.I)(kk) || (zk = Sk.e[kk.backend], hk.b.followGameGpu("webgpu" === kk.backend ? kk.adapter : null), "webgpu" === kk.backend && (0, Kk.g)()), kk)))
      }
      return Vk
    }

    function jm() {
      return zk
    }

    function Mm(kk) {
      return kk ? kk.load() : Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '@bloxd/wasm/client'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      })).then((kk => kk.bloxdWasmClient))
    }

    function nm(kk) {
      Mk.j.setItem(Wk, kk)
    }

    function em() {
      return null !== Mk.j.getItem(Wk)
    }

    function Xm(kk, mk) {
      const Gk = Mk.j.getItem(Wk);
      return null === Gk ? function(kk) {
        if (!1 === (0, Hk.x)()) return "webgl1";
        if (void 0 !== (0, Qk.e)(kk, "webgpu") && Ok()) return "webgpu";
        return function() {
          try {
            return (0, Xk.Yb)((0, xk.getOperatingSystem)(), Hk.r)
          } catch (kk) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", kk), !1
          }
        }() ? "webgl1" : "webgl"
      }(kk) : "none" === Gk ? null : "string" === typeof Gk && void 0 !== (0, Qk.e)(kk, Gk) ? Gk : (mk && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Gk)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Um() {
      if (null === vk.f) return Mm(null);
      const kk = Xm(vk.f, !0);
      return "webgl" === kk && (0, Uk.d)((0, Uk.h)()).catch((() => {})), null === kk ? null : vk.f[kk]()
    }

    function gm() {
      if (null !== Vk || null === vk.f) return;
      const kk = Xm(vk.f, !1);
      ("webgl" === kk || "webgpu" === kk && (0, Hk.v)()) && (0, Nk.d)()
    }
    let lm = null,
      pm = null,
      qm = null,
      Cm = null;

    function om() {
      return lm ??= Zm().then((async kk => {
        const mk = null !== kk && !(0, Xk.I)(kk),
          Gk = mk ? Ik(kk) : void 0,
          Qk = mk && (0, dk.b)(),
          hk = {
            indirectHangs: mk && await (0, Xk.jb)(kk, window.location.search),
            storagePullBreaks: mk && (0, Xk.Eb)(kk, window.location.search),
            firstInstanceBreaks: mk && (0, Xk.gb)(kk, window.location.search),
            splitPassBreaks: mk && (0, Xk.Cb)(kk, window.location.search),
            earlySky: mk && (0, Xk.eb)(kk, window.location.search),
            instancedTerrain: mk ? (0, Xk.lb)(kk, window.location.search) : null,
            cellLight: mk && await (0, ck.h)("cellLight"),
            framesAhead: (0, Xk.y)(window.location.search, mk ? kk : null),
            webGpuRestores: !mk || (0, Xk.Mb)(kk, (0, lk.b)()),
            bufferCopiesCrash: mk && (0, Xk.db)(kk, window.location.search),
            firstVertex: mk ? (0, gk.e)(kk.backend, window.location.search) : void 0,
            khrWarmLinks: Gk,
            khrWarmGate: (xk = Gk, function(kk, mk) {
              return (void 0 === kk || "gate_off" !== mk) && void 0
            }(xk, qk.d.khr_warm_gate_v1)),
            underwaterTwins: mk ? Tk(kk) : void 0,
            heldFrames: mk ? (0, pk.A)((0, pk.w)(kk.backend), (0, Xk.ub)(kk, window.location.search) | (0, Xk.Ib)(kk, window.location.search) | (0, Xk.yb)(kk, window.location.search)) : void 0,
            lifeformFold: mk ? (0, Xk.pb)(kk, window.location.search, Qk) : null,
            iosWebKit15: mk ? Qk : void 0,
            ios15SerialLinks: Qk ? (0, Jk.i)() : void 0
          };
        var xk;
        return pm = hk.indirectHangs, qm = !hk.webGpuRestores, Cm = mk && "webgpu" === kk.backend && null !== kk.adapter && (0, jk.S)(kk.adapter), hk
      })), lm
    }

    function Rm() {
      return pm
    }

    function Pm() {
      return qm
    }

    function Lm() {
      return Cm
    }
    async function im() {
      const kk = null === Vk ? null : await Vk;
      return null !== kk && (0, Xk.I)(kk) && (Vk = null, lm = null, pm = null, qm = null), Zm()
    }
  },
  41653: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      e: () => ck
    });
    var Qk = Gk(948);
    const hk = "provokingVertex";

    function ck(kk, mk) {
      if ("webgl" !== kk) return;
      const Gk = new URLSearchParams(mk).get(hk);
      return "first" === Gk || "last" !== Gk && null
    }
    const xk = new WeakSet;

    function Hk(kk, mk) {
      var Gk, hk;
      let ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Gk = null === (hk = globalThis.navigator) || void 0 === hk ? void 0 : hk.userAgent) && void 0 !== Gk ? Gk : "";
      try {
        !1 === mk || xk.has(kk) || (xk.add(kk), kk.addEventListener("webglcontextrestored", (() => {
          Hk(kk, mk, ck)
        })));
        const Gk = kk.getContext("webgl2");
        if (null === Gk || Gk.isContextLost()) return !1;
        if (!(null !== mk && void 0 !== mk ? mk : function(kk, mk) {
            var Gk, hk;
            const ck = kk.getExtension("WEBGL_debug_renderer_info");
            if (null === ck) return !1;
            return function(kk, mk, Gk) {
              return Gk.includes("Windows") && "adreno_6" === (0, Qk.m)(kk, mk)
            }(String(null !== (Gk = kk.getParameter(ck.UNMASKED_VENDOR_WEBGL)) && void 0 !== Gk ? Gk : ""), String(null !== (hk = kk.getParameter(ck.UNMASKED_RENDERER_WEBGL)) && void 0 !== hk ? hk : ""), mk)
          }(Gk, ck))) return !1;
        const hk = Gk.getExtension("WEBGL_provoking_vertex");
        return null !== hk && (hk.provokingVertexWEBGL(hk.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Jk) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Jk), !1
      }
    }
  },
  41670: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk,
      e: () => Hk,
      f: () => Zk,
      g: () => xk
    });
    var Qk = Gk(1001),
      hk = Gk(1011);
    let ck;

    function xk(kk) {
      var mk;
      const Gk = ck;
      return ck = void 0, null !== (mk = Jk(kk)) && void 0 !== mk ? mk : Gk
    }

    function Hk(kk) {
      let mk;
      try {
        mk = Jk(kk), void 0 !== mk && (ck = mk, (0, hk.g)((0, Qk.p)(mk.reason, mk.message)))
      } catch (Gk) {
        console.warn("Couldn't keep the WebGPU loss's cause", Gk)
      }
      return mk
    }

    function Jk(kk) {
      var mk;
      const Gk = null === kk || void 0 === kk || null === (mk = kk.jy) || void 0 === mk ? void 0 : mk.call(kk),
        Qk = null === kk || void 0 === kk ? void 0 : kk.Qy();
      if (void 0 === Qk) return;
      const hk = new Error(Qk);
      return void 0 !== Gk && (hk.reason = Gk), hk
    }

    function dk(kk) {
      return kk instanceof Error ? kk : void 0
    }

    function Zk(kk, mk) {
      return "lost" !== kk && "frames_refused" !== kk ? {} : (0, Qk.p)("frames_refused" === kk ? kk : null === mk || void 0 === mk ? void 0 : mk.reason, null === mk || void 0 === mk ? void 0 : mk.message)
    }
  },
  41705: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      f: () => ck
    });
    var Qk = Gk(41708);
    const hk = new WeakSet;
    const ck = {
        webgpu: async () => (function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === kk || hk.has(kk.prototype)) return;
          hk.add(kk.prototype);
          const mk = kk.prototype.requestDevice;
          kk.prototype.requestDevice = function(kk) {
            var Gk;
            const hk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.requiredLimits) && void 0 !== Gk ? Gk : {},
              ck = Object.keys(hk).filter((kk => !(kk in this.limits)));
            if (0 === ck.length) return mk.call(this, kk);
            const xk = Object.fromEntries(Object.entries(hk).filter((kk => {
              let [mk] = kk;
              return mk in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${ck.join(", ")}`), (0, Qk.reportDroppedRequiredLimits)(ck), mk.call(this, {
              ...kk,
              requiredLimits: xk
            })
          }
        }(), (await Gk.e(7).then((() => Gk(45199)))).bloxdWasmWebgpu),
        webgl: async () => (await Gk.e(5).then((() => Gk(45207)))).bloxdWasmWebgl,
        webgl1: async () => (await Gk.e(6).then((() => Gk(45221)))).bloxdWasmWebgl1
      },
      xk = async () => (await Gk.e(4).then((() => Gk(45231)))).compileAnimationPackInWasm
  },
  41703: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk
    });
    var Qk = Gk(948),
      hk = Gk(110),
      ck = Gk(799);
    const xk = new Set(["android", "ios"]);
    let Hk = null;

    function Jk() {
      return Hk ??= function() {
        let kk = null;
        try {
          var mk, Gk, hk;
          const xk = document.createElement("canvas"),
            Hk = {
              powerPreference: ck.e
            };
          if (kk = null !== (mk = xk.getContext("webgl2", Hk)) && void 0 !== mk ? mk : xk.getContext("webgl", Hk), !kk) return null;
          const Jk = kk.getExtension("WEBGL_debug_renderer_info");
          if (!Jk) return "unknown";
          const dk = String(null !== (Gk = kk.getParameter(Jk.UNMASKED_RENDERER_WEBGL)) && void 0 !== Gk ? Gk : "");
          return "" === dk ? "unknown" : (0, Qk.m)(String(null !== (hk = kk.getParameter(Jk.UNMASKED_VENDOR_WEBGL)) && void 0 !== hk ? hk : ""), dk)
        } catch {
          return null
        } finally {
          try {
            var xk, Hk;
            null === (xk = kk) || void 0 === xk || null === (Hk = xk.getExtension("WEBGL_lose_context")) || void 0 === Hk || Hk.loseContext()
          } catch {}
        }
      }(), Hk
    }

    function dk(kk) {
      const mk = (0, hk.pageOperatingSystem)();
      return null === mk ? null : function(kk, mk, Gk) {
        const hk = "software_adapter" === kk.reason ? null : kk.adapter,
          ck = null === hk || "" === hk.vendor ? null : (0, Qk.j)(hk.vendor, hk.architecture);
        return null !== ck && "other_intel" !== ck ? ck : xk.has(mk) ? null : Gk()
      }(kk, mk, Jk)
    }
  },
  39051: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      e: () => Mk,
      g: () => jk
    });
    var Qk = Gk(948),
      hk = Gk(5939),
      ck = Gk(110),
      xk = Gk(796),
      Hk = Gk(1024);
    const Jk = new Set;

    function dk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jk;
      if (Hk.d) return;
      const mk = (0, ck.pageOperatingSystem)();
      if ("android" !== mk && "windows" !== mk) return;
      if ("windows" === mk) {
        if ((0, Hk.c)("webgl_default")) return;
        return kk => "qualcomm" === (0, ck.normaliseGpuVendor)((0, xk.b)(kk).vendor)
      }
      const Gk = (0, Qk.t)();
      return null !== Gk && kk.has(Gk) ? kk => (0, Qk.p)((0, xk.b)(kk).vendor, Gk) : "compat" === (0, hk.e)() ? function(kk) {
        if (null !== kk && hk.d.has(kk)) return;
        return mk => {
          const {
            vendor: Gk,
            architecture: Hk
          } = (0, xk.b)(mk);
          return null !== kk ? function(kk, mk) {
            return (0, Qk.p)(kk, mk) || (0, Qk.j)(kk, "") === mk
          }(Gk, kk) : !Zk.has((0, ck.normaliseGpuVendor)(Gk)) && !hk.d.has((0, Qk.j)(Gk, Hk))
        }
      }(Gk) : void 0
    }
    const Zk = new Set(["arm", "powervr"]);

    function jk(kk, mk) {
      return "override" === kk ? () => !0 : mk()
    }
    async function Mk() {
      try {
        const kk = dk(),
          mk = navigator.gpu;
        if (void 0 === kk || void 0 === mk) return !1;
        const Gk = await (0, xk.l)(mk, {
          seed: !1,
          compatibility: kk
        });
        return "string" !== typeof Gk && Gk.compatibility && !(0, xk.g)(Gk.adapter)
      } catch (kk) {
        return console.error("WebGPU compatibility-mode adapter request failed.", kk), !1
      }
    }
  },
  41661: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk,
      f: () => Jk
    });
    var Qk = Gk(799);
    let hk = !1;

    function ck() {
      let kk = null;
      try {
        return kk = document.createElement("canvas").getContext("webgl2"), null !== kk
      } catch {
        return !1
      } finally {
        try {
          var mk, Gk;
          null === (mk = kk) || void 0 === mk || null === (Gk = mk.getExtension("WEBGL_lose_context")) || void 0 === Gk || Gk.loseContext()
        } catch {}
      }
    }

    function xk() {
      "hidden" === document.visibilityState && (hk = !1, document.removeEventListener("visibilitychange", xk))
    }

    function Hk() {
      hk || "visible" !== document.visibilityState || !(0, Qk.v)() && !ck() || (hk = !0, document.addEventListener("visibilitychange", xk))
    }

    function Jk() {
      return hk || ck()
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);