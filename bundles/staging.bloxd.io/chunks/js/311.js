export const id = 311;
export const ids = [311];
export const modules = {
  41817: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt,
      h: () => St
    });
    const kt = "renderer",
      St = "bloxdRenderer"
  },
  41808: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => ZB,
      i: () => Zr,
      m: () => dr,
      p: () => hB,
      q: () => cr,
      r: () => ur,
      v: () => Tr,
      z: () => xB,
      A: () => Or,
      D: () => hr,
      G: () => fB,
      H: () => LB,
      K: () => YB,
      L: () => iB,
      M: () => UB,
      O: () => wB,
      P: () => qr,
      R: () => Cr,
      V: () => yr,
      Z: () => br,
      $: () => Gr,
      bb: () => vr,
      eb: () => Hr,
      fb: () => or,
      hb: () => Er,
      ib: () => tB,
      kb: () => KB,
      lb: () => rB,
      mb: () => BB,
      ob: () => Rr,
      qb: () => er,
      sb: () => kB,
      ub: () => SB,
      yb: () => gr,
      Ab: () => Lr,
      Eb: () => DB,
      Fb: () => Kr,
      Gb: () => wr,
      Hb: () => nB,
      Ib: () => Jr,
      Mb: () => WB,
      Rb: () => Dr,
      Ob: () => Yr
    });
    var kt = Bt(846),
      St = Bt(471),
      Nt = Bt(967),
      gt = Bt(969),
      Lt = Bt(13),
      Yt = Bt(1652),
      Dt = Bt(1597),
      dt = Bt(7095),
      xt = Bt(41817),
      nt = Bt(6002),
      Ut = Bt(112),
      Mt = Bt(831),
      it = Bt(855),
      Wt = Bt(1005),
      ft = Bt(31),
      Kt = Bt(1003),
      Zt = Bt(814),
      Xt = Bt(5999),
      Qt = Bt(1025),
      wt = Bt(1045),
      ht = Bt(983),
      Ot = Bt(992),
      jt = Bt(827),
      Pt = Bt(824),
      ct = Bt(816),
      bt = Bt(8095),
      mt = Bt(41819),
      yt = Bt(1110),
      Ft = Bt(41822),
      pt = Bt(41824),
      st = Bt(41833),
      Ct = Bt(39279),
      Vt = Bt(41840),
      Tt = Bt(39298),
      ut = Bt(41846);
    const Jt = 64,
      At = 5e3,
      qt = 8,
      zt = 4,
      lt = Jt * zt,
      ot = [0, 0, 0, 255],
      et = [{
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
      Ht = 4,
      vt = [{
        x: 16,
        y: 16,
        color: et[0].color
      }, {
        x: 48,
        y: 16,
        color: et[1].color
      }, {
        x: 16,
        y: 48,
        color: et[2].color
      }, {
        x: 48,
        y: 48,
        color: et[3].color
      }, {
        x: 28,
        y: 28,
        color: et[4].color
      }, {
        x: 35,
        y: 35,
        color: et[4].color
      }, {
        x: 0,
        y: 0,
        color: ot
      }, {
        x: 63,
        y: 63,
        color: ot
      }, {
        x: 1,
        y: 32,
        color: ot
      }, {
        x: 32,
        y: 1,
        color: ot
      }, {
        x: 32,
        y: 62,
        color: ot
      }, {
        x: 62,
        y: 32,
        color: ot
      }],
      It = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function Gt(tt, rt) {
      const Bt = "rgba8unorm";
      tt.pushErrorScope("validation");
      const kt = tt.createShaderModule({
          code: It
        }),
        St = tt.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: kt,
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
            module: kt,
            entryPoint: "fs",
            targets: [{
              format: Bt
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        Nt = (rt, Bt) => {
          const kt = tt.createBuffer({
            size: Bt.byteLength,
            usage: rt | GPUBufferUsage.COPY_DST
          });
          return tt.queue.writeBuffer(kt, 0, Bt), kt
        },
        gt = Nt(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        Lt = Nt(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        Yt = Nt(GPUBufferUsage.VERTEX, new Uint8Array(et.flatMap((tt => {
          let {
            color: rt
          } = tt;
          return [...rt]
        })))),
        Dt = Nt(GPUBufferUsage.STORAGE, new Float32Array(et.flatMap((tt => {
          let {
            rect: rt
          } = tt;
          return [...rt]
        })))),
        dt = tt.createBindGroup({
          layout: St.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: Dt
            }
          }]
        }),
        xt = tt => {
          tt.setPipeline(St), tt.setBindGroup(0, dt), tt.setVertexBuffer(0, gt), tt.setVertexBuffer(1, Yt), tt.setIndexBuffer(Lt, "uint16")
        };
      let nt = null;
      if (rt) {
        const rt = tt.createRenderBundleEncoder({
          colorFormats: [Bt],
          sampleCount: 4
        });
        xt(rt), rt.drawIndexedIndirect(Nt(GPUBufferUsage.INDIRECT, new Uint32Array([6, Ht, 0, 0, 0])), 0), nt = rt.finish()
      }
      const Ut = [Jt, Jt],
        Mt = tt.createTexture({
          size: Ut,
          format: Bt,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        it = tt.createTexture({
          size: Ut,
          format: Bt,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        Wt = tt.createBuffer({
          size: lt * Jt,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        ft = tt.createCommandEncoder(),
        Kt = ft.beginRenderPass({
          colorAttachments: [{
            view: Mt.createView(),
            resolveTarget: it.createView(),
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
      return xt(Kt), null === nt ? Kt.drawIndexed(6, Ht) : (Kt.executeBundles([nt]), xt(Kt)), Kt.drawIndexed(6, 1, 0, 0, Ht), Kt.end(), ft.copyTextureToBuffer({
        texture: it
      }, {
        buffer: Wt,
        bytesPerRow: lt
      }, Ut), tt.queue.submit([ft.finish()]), null !== await tt.popErrorScope() ? "error" : (await Wt.mapAsync(GPUMapMode.READ), new Uint8Array(Wt.getMappedRange().slice(0)))
    }
    async function Rt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : At,
        kt = null,
        St = !1;
      const Nt = async () => {
        const Bt = await tt.requestAdapter({
          powerPreference: Pt.d
        });
        if (null === Bt) return "error";
        const Nt = await Bt.requestDevice();
        if (St) return Nt.destroy(), "timeout";
        kt = Nt;
        const gt = kt.lost.then((() => "error")),
          Lt = await Promise.race([Gt(kt, rt), gt]);
        return "error" === Lt ? "error" : function(tt) {
          return !(tt.length < lt * Jt) && vt.every((rt => {
            let {
              x: Bt,
              y: kt,
              color: St
            } = rt;
            const Nt = kt * lt + Bt * zt;
            return St.every(((rt, Bt) => Math.abs(tt[Nt + Bt] - rt) <= qt))
          }))
        }(Lt) ? "pass" : "misdraw"
      };
      try {
        return await (0, yt.i)(Nt(), Bt, `the old Intel draw check didn't settle in ${Bt/1e3} s`)
      } catch (Lt) {
        return Lt instanceof yt.f ? (St = !0, "timeout") : (console.warn("The old Intel draw check failed.", Lt), "error")
      } finally {
        var gt;
        null === (gt = kt) || void 0 === gt || gt.destroy()
      }
    }
    const Et = "oldIntelDrawCheck";

    function tr() {
      try {
        return new URLSearchParams(window.location.search).has(Et)
      } catch {
        return !1
      }
    }
    async function rr(tt, rt) {
      const Bt = navigator.gpu,
        kt = void 0 === Bt ? "error" : await Rt(Bt, rt);
      return tt && (0, jt.G)(kt, rt), (0, jt.i)(kt), console.info(`Old Intel draw check: ${kt}.`), kt
    }
    var Br = Bt(41848);
    const kr = "bloxd-webgpuOffAfterLoss",
      Sr = "context:webgl",
      Nr = "probe:threw";

    function gr(tt) {
      return tt.includes("Web page caused context loss and was blocked")
    }

    function Lr(tt) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(tt) || tt.includes("disabled by enterprise policy or commandline switch")
    }

    function Yr() {
      const tt = document.createElement("canvas");
      let rt = "";
      tt.addEventListener("webglcontextcreationerror", (tt => {
        rt = tt.statusMessage
      }));
      try {
        var Bt, kt;
        null === (Bt = tt.getContext("webgl")) || void 0 === Bt || null === (kt = Bt.getExtension("WEBGL_lose_context")) || void 0 === kt || kt.loseContext()
      } catch (St) {
        return String(St)
      }
      return rt
    }

    function Dr(tt) {
      let rt;
      try {
        rt = tt.getContext("webgl", {
          powerPreference: Pt.d
        })
      } catch {
        rt = null
      }
      if (null === rt) return null;
      let Bt = null;
      try {
        const tt = rt.getParameter(rt.MAX_TEXTURE_SIZE);
        Bt = "number" === typeof tt && tt > 0 ? tt : null
      } catch {
        Bt = null
      }
      try {
        var kt;
        null === (kt = rt.getExtension("WEBGL_lose_context")) || void 0 === kt || kt.loseContext()
      } catch {}
      return Bt
    }
    const dr = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      xr = "mali_valhall",
      nr = "mali_bifrost",
      Ur = "adreno_6",
      Mr = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const ir = new Set(["nvidia_pre_turing"]),
      Wr = new Set(["intel_gen7_8"]),
      fr = new Set(["intel_gen11"]);

    function Kr(tt, rt) {
      return Wr.has(rt) || "chrome_os" === tt && fr.has(rt)
    }
    const Zr = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const Xr = 2,
      Qr = new Set(["powervr_rogue"]);

    function wr(tt, rt) {
      if ("chrome_os" !== tt) return !1;
      const Bt = rt();
      return null !== Bt && Qr.has((0, gt.j)(Bt.vendor, Bt.renderer))
    }

    function hr(tt) {
      return ir.has(tt)
    }

    function Or(tt, rt, Bt) {
      if ("android_qualcomm" === tt && rt === Ur && "mobileAndroid" === Bt) return "adreno6_webgl2";
      if (!dr.has(tt)) return null;
      if ("android_arm" === tt && rt === nr) return "bifrost_webgl2";
      if ("chromeos_intel" === tt) return "cros_intel_webgl2";
      const kt = "windows_intel_low" === tt ? Mr.get(rt) : void 0;
      return void 0 !== kt ? kt : "android_arm" === tt && rt === xr && "mobileAndroid" !== Bt ? "webgpu_default" : "webgl_default"
    }

    function jr(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return pr((() => {
        var Bt, kt, St, Lt;
        const Yt = null !== (Bt = null === (kt = tt.info) || void 0 === kt ? void 0 : kt.vendor) && void 0 !== Bt ? Bt : "";
        return "windows" === (0, Ut.getOperatingSystem)() && "" !== Yt && "intel" !== (0, Ut.normaliseGpuVendor)(Yt) ? null : ((0, Ut.seedGpuVendor)(Yt), (0, wt.g)() ? "webgl_default" : Or((0, Nt.g)(), function(tt, rt, Bt) {
          let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return Bt !== nr || "" !== tt && !(0, gt.p)(tt, nr) ? kt && null !== Bt && (0, gt.p)(tt, Bt) ? Bt : (0, gt.f)(tt, rt) : nr
        }(Yt, null !== (St = null === (Lt = tt.info) || void 0 === Lt ? void 0 : Lt.architecture) && void 0 !== St ? St : "", (0, gt.r)(), rt), it.siteUsed))
      }))
    }

    function Pr(tt) {
      return pr((() => {
        var rt;
        const Bt = function(tt, rt, Bt) {
          const kt = rt.architecture.toLowerCase(),
            St = tt => "" === kt || tt.includes(kt);
          if ("windows" !== tt || "amd" !== (0, Ut.normaliseGpuVendor)(rt.vendor) || ![...Zr.values()].some(St)) return !1;
          const gt = Bt(),
            Lt = null === gt ? void 0 : (0, Nt.l)(gt.renderer),
            Yt = void 0 === Lt ? void 0 : Zr.get(Lt);
          return void 0 !== Yt && St(Yt)
        }(null !== (rt = (0, Ut.pageOperatingSystem)()) && void 0 !== rt ? rt : "other", tt, (() => {
          var tt;
          return null !== (tt = (0, Pt.s)()) && void 0 !== tt ? tt : (0, Pt.B)()
        }));
        if (!Bt) return null;
        const St = Mt.d.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== St && kt.Hb.has(St) ? "vega_webgl2" : St
      }))
    }

    function cr() {
      var tt;
      return {
        gpu: null !== (tt = navigator.gpu) && void 0 !== tt ? tt : null,
        webgl2: ut.e,
        webgl1: () => function(tt) {
          let rt, Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mt.c;
          try {
            rt = tt.getContext("webgl")
          } catch {
            rt = null
          }
          if (null === rt) return [Sr];
          const kt = [];
          try {
            for (const St of Bt.extensions) null === rt.getExtension(St) && kt.push(St);
            for (const [St, Nt] of Object.entries(Bt.limits)) {
              const tt = rt[St],
                Bt = "number" === typeof tt ? rt.getParameter(tt) : null;
              ("number" !== typeof Bt || Bt < Nt) && kt.push(`limit:${St}`)
            }
            const tt = rt.getShaderPrecisionFormat(rt.VERTEX_SHADER, rt.HIGH_FLOAT);
            (null === tt || tt.precision < Bt.vertexHighFloatBits) && kt.push("precision:vertex_high_float")
          } catch {
            kt.push(Nr)
          }
          try {
            var St;
            null === (St = rt.getExtension("WEBGL_lose_context")) || void 0 === St || St.loseContext()
          } catch {}
          return kt
        }(document.createElement("canvas")),
        webgl1First: () => ar((() => wr((0, Ut.getOperatingSystem)(), Pt.B))),
        offAfterLoss: tt => ar((() => tt ? (0, Kt.I)() : Lt.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: Ot.d,
        firefox148: ht.e,
        winOldChromium: () => Qt.t,
        oldIntelDriver: tt => ar((() => (0, Zt.i)(tt))),
        intelGen9: tt => ar((() => (0, Zt.v)(tt))),
        storeIntelGen9Verdict: tt => {
          ft.i.setItem(Zt.I, tt)
        },
        gpuClassWebGlArm: jr,
        storeGpuClassVerdict: tt => {
          ft.i.setItem(Zt.G, tt)
        },
        gpuClassOnWebGl: tt => (0, Qt.e)(tt),
        webGlDefaultFamily: tt => {
          var rt;
          const Bt = (0, gt.f)(tt.vendor, tt.architecture);
          return Kr(null !== (rt = (0, Ut.pageOperatingSystem)()) && void 0 !== rt ? rt : "other", Bt) || "vega_webgl2" === Pr(tt)
        },
        storeWebGlDefaultFamilyVerdict: tt => {
          ft.i.setItem(Zt.L, tt);
          const rt = ar((() => {
            const rt = (0, Ut.pageOperatingSystem)();
            if ("chrome_os" !== rt && "windows" !== rt) return !1;
            const Bt = ft.i.getItem(Zt.G);
            if ("windows" === rt && !Xt.b.has(Bt)) return !1;
            const kt = (0, Pt.p)();
            return (0, Xt.g)({
              gpuClass: (0, Nt.g)(),
              webGpuSettingOn: !0 === ft.i.getItem(St.Vc),
              classVerdict: Bt,
              classVerdictOnWebGl: (0, Qt.e)(Bt),
              familyVerdictOnWebGl: tt,
              adapterFamily: null === kt ? null : (0, gt.f)(kt.vendor, kt.architecture)
            })
          }));
          (0, Xt.j)(rt)
        },
        vegaWebGpuArm: Pr,
        storeOldIntelSeen: jt.e,
        oldIntelDefault: jt.B,
        oldIntelDrawCheck: rr,
        drawsIndirect: (tt, rt) => !0 !== pr((() => rt ? lr(tt) : zr(tt, window.location.search))),
        oldIntelPassDirect: jt.l,
        drawCheckAsked: tr,
        override: () => {
          var tt, rt;
          const Bt = Fr();
          return mr ??= null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.from) && void 0 !== tt ? tt : null, null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.asked) && void 0 !== rt ? rt : null
        },
        claimed: () => {
          const tt = sr((0, Dt.j)());
          return "webgpu" === tt && (0, wt.g)() ? null : tt
        },
        webGpuSetting: () => {
          if ((0, wt.g)()) return null;
          const tt = ft.i.getItem(St.Vc);
          return "boolean" === typeof tt ? tt : null
        },
        heldBack: () => Qt.i,
        storeHoldbackSpared: tt => {
          ft.i.setItem(Zt.F, tt)
        },
        intelGen9OnWebGl: () => Qt.m,
        jU: () => ar((() => (0, nt.i)(Ut.featureFlags.settings.canUseShaderPacks))),
        windows: () => ar((() => "windows" === (0, Ut.getOperatingSystem)())),
        defaultCompatibility: Tt.c
      }
    }

    function br() {
      var tt, rt;
      return null !== (tt = null === (rt = Fr(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === rt ? void 0 : rt.asked) && void 0 !== tt ? tt : null
    }
    let mr = null;

    function yr() {
      return mr
    }

    function Fr() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Yt.p)("render") && "webgl1" === (0, Yt.m)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const rt = [
        ["url", () => new URLSearchParams(window.location.search).get(xt.d)],
        ["key", () => ft.i.getItem(xt.h)],
        ["legacy", () => {
          const rt = localStorage.getItem(kr);
          return null !== rt && tt && localStorage.removeItem(kr), "1" === rt ? "webgl2" : null
        }]
      ];
      for (const [Bt, kt] of rt) {
        let tt = null;
        try {
          tt = sr(kt())
        } catch {}
        if (null !== tt) return {
          asked: tt,
          from: Bt
        }
      }
      return null
    }

    function pr(tt) {
      try {
        return tt()
      } catch {
        return null
      }
    }

    function ar(tt) {
      try {
        return tt()
      } catch {
        return !1
      }
    }

    function sr(tt) {
      return "lite" === tt ? "webgpu" : "webgl2" === tt || "babylon" === tt ? "webgl" : null
    }

    function Cr(tt) {
      return "none" === tt || "compatibility_mode" === tt
    }
    async function Vr() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cr();
      const rt = await async function(tt) {
        var rt, Bt, kt, St, Nt, Lt, Yt, Dt, dt, xt;
        const nt = Jr(tt),
          {
            source: Ut
          } = nt,
          Mt = !nt.asked,
          it = "gpu" in nt && nt.heldBack;
        let Wt = {};
        const ft = function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return it && !Cr(tt) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: Ut
          } : {
            reason: tt,
            adapter: rt,
            source: Ut,
            ...Wt
          }
        };
        if (!("gpu" in nt)) return ft(nt.refused);
        let Kt;
        try {
          Kt = await (0, yt.i)((0, ct.m)(nt.gpu, {
            compatibility: ur(tt, nt)
          }), XB, `requestAdapter didn't settle in ${XB/1e3} s`)
        } catch {
          return ft("adapter_error")
        }
        if ("string" === typeof Kt) return ft(Kt);
        const {
          adapter: Zt,
          compatibility: Xt
        } = Kt;
        Xt && (Wt = {
          featureLevel: "compatibility"
        });
        const Qt = (0, ct.d)(Zt);
        if ((0, ct.i)(Zt)) return ft("software_adapter", Qt);
        const wt = tt.windows() && hr((0, gt.f)(Qt.vendor, Qt.architecture));
        if (tt.storeHoldbackSpared(wt), it && !wt) return ft("webgl_holdback");
        const ht = tt.intelGen9(Zt);
        tt.storeIntelGen9Verdict(ht);
        const Ot = ht ? null : tt.gpuClassWebGlArm(Zt, Xt);
        tt.storeGpuClassVerdict(null !== Ot && void 0 !== Ot && Ot);
        const Pt = tt.webGlDefaultFamily(Qt);
        tt.storeWebGlDefaultFamilyVerdict(Pt);
        const bt = tt.oldIntelDriver(Zt);
        null === (rt = tt.storeOldIntelSeen) || void 0 === rt || rt.call(tt, bt);
        const mt = Mt && bt ? null !== (Bt = null === (kt = tt.oldIntelDefault) || void 0 === kt ? void 0 : kt.call(tt)) && void 0 !== Bt ? Bt : "webgl2" : null,
          Ft = null === mt ? null : (0, jt.s)(mt);
        if (null !== Ft) return ft(Ft, Qt);
        const pt = ft(null !== (St = Tr(Ut, {
            intelGen9: ht,
            webGlArm: Ot,
            webGlDefaultFamily: Pt
          }, tt)) && void 0 !== St ? St : Xt ? "compatibility_mode" : "none", Qt),
          st = Cr(pt.reason),
          Ct = st && null !== (Nt = null === (Lt = tt.vegaWebGpuArm) || void 0 === Lt ? void 0 : Lt.call(tt, Qt)) && void 0 !== Nt ? Nt : null,
          Vt = null === Ct || "vega_webgl2" === Ct ? pt : {
            ...pt,
            vegaArm: Ct
          },
          Tt = {
            backend: "webgpu",
            ...Vt
          },
          ut = !st || "check" !== mt && "passed" !== mt ? null : null === (Yt = null === (Dt = tt.drawsIndirect) || void 0 === Dt ? void 0 : Dt.call(tt, Tt, !0)) || void 0 === Yt || Yt,
          Jt = "passed" === mt && !0 === ut && !0 === (null === (dt = tt.oldIntelPassDirect) || void 0 === dt ? void 0 : dt.call(tt)),
          At = st && ("check" === mt || Jt);
        if (st && (At || !0 === (null === (xt = tt.drawCheckAsked) || void 0 === xt ? void 0 : xt.call(tt)))) {
          var qt, zt, lt, ot;
          const rt = null === (qt = At ? ut : null === (zt = tt.drawsIndirect) || void 0 === zt ? void 0 : zt.call(tt, Tt, !1)) || void 0 === qt || qt;
          if ("pass" !== (null !== (lt = await (null === (ot = tt.oldIntelDrawCheck) || void 0 === ot ? void 0 : ot.call(tt, At, rt))) && void 0 !== lt ? lt : "error")) return ft("old_intel_selftest", Qt)
        }
        return Vt
      }(tt).finally(jt.E);
      if (Cr(rt.reason)) return {
        backend: "webgpu",
        ...rt
      };
      const Bt = "webgl1" === tt.override(),
        kt = "not_requested" === rt.reason && ("override" === rt.source || "claim" === rt.source),
        St = !Bt && !kt && tt.webgl1First();
      if (!Bt && !St && tt.webgl2()) return {
        backend: "webgl",
        ...rt
      };
      const Nt = tt.webgl1();
      return 0 === Nt.length ? {
        backend: "webgl1",
        ...rt
      } : St && tt.webgl2() ? {
        backend: "webgl",
        ...rt
      } : {
        missing: Nt
      }
    }

    function Tr(tt, rt, Bt) {
      let {
        intelGen9: kt,
        webGlArm: St,
        webGlDefaultFamily: Nt
      } = rt;
      return "default" !== tt ? null : kt && Bt.intelGen9OnWebGl() ? "intel_gen9" : null !== St && Bt.gpuClassOnWebGl(St) ? "gpu_class_webgl" : Nt ? "gpu_wasm_arm" : null
    }

    function ur(tt, rt) {
      let {
        source: Bt
      } = rt;
      return "pack" === Bt || "claim" === Bt ? void 0 : (0, Tt.e)(Bt, tt.defaultCompatibility)
    }

    function Jr(tt) {
      const rt = tt.override(),
        Bt = tt.webGpuSetting(),
        kt = null === rt && !0 !== Bt && tt.jU(),
        St = null !== rt || null !== Bt || kt ? null : tt.claimed(),
        Nt = null !== rt ? "override" : !0 === Bt ? "setting" : kt ? "pack" : !1 === Bt ? "setting" : null !== St ? "claim" : "default",
        gt = function(tt) {
          return "override" === tt || "setting" === tt
        }(Nt);
      if ("webgl" === rt || "webgl1" === rt || "webgl" === St || "setting" === Nt && !1 === Bt) return {
        source: Nt,
        asked: gt,
        refused: "not_requested"
      };
      if (!tt.gpu) return {
        source: Nt,
        asked: gt,
        refused: "no_webgpu_api"
      };
      const Lt = "default" === Nt && tt.heldBack();
      if (Lt && !tt.windows()) return {
        source: Nt,
        asked: gt,
        refused: "webgl_holdback"
      };
      const Yt = gt ? null : function(tt, rt) {
        if (tt.offAfterLoss("pack" === rt)) return "off_after_loss";
        if (tt.fewWasmMemories()) return "few_wasm_memories";
        if (tt.firefox148()) return "firefox_148";
        return "default" === rt && tt.winOldChromium() ? "win_old_chromium" : null
      }(tt, Nt);
      return null !== Yt ? {
        source: Nt,
        asked: gt,
        refused: Lt ? "webgl_holdback" : Yt
      } : {
        source: Nt,
        asked: gt,
        heldBack: Lt,
        gpu: tt.gpu
      }
    }
    let Ar = !1;
    async function qr(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cr();
      if (null === tt) return null;
      const Bt = await Vr(rt);
      return Ar = !("missing" in Bt) && "webgpu" === Bt.backend && "claim" === Bt.source, "missing" in Bt ? Bt : {
        ...Bt,
        load: tt[Bt.backend]
      }
    }

    function zr(tt, rt, Bt) {
      var kt;
      return "webgpu" === tt.backend && (null !== (kt = gB(tt, rt, "indirectDraws", "off", "on")) && void 0 !== kt ? kt : lr(tt, Bt))
    }

    function lr(tt, rt) {
      return "vega_webgpu_no_indirect" === tt.vegaArm || (!(null === tt.adapter || !(0, Zt.x)(tt.adapter, rt) || "gen9_no_indirect" !== Mt.d.intel_gen9_indirect_v1) || (!(null === tt.adapter || !(0, Zt.w)(tt.adapter, rt)) || null))
    }
    async function or(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cr().gpu,
        kt = arguments.length > 3 ? arguments[3] : void 0;
      const St = zr(tt, rt, kt);
      if (null !== St) return St;
      if (null === Bt) return !1;
      try {
        var Nt;
        const tt = await (0, yt.i)(Bt.requestAdapter({
          powerPreference: "low-power"
        }).then((async tt => (null !== tt && await (0, ct.h)(tt), tt))), XB, `the low-power requestAdapter didn't settle in ${XB/1e3} s`);
        return (0, Zt.w)(null !== (Nt = null === tt || void 0 === tt ? void 0 : tt.info) && void 0 !== Nt ? Nt : {}, kt)
      } catch (gt) {
        return gt instanceof yt.f
      }
    }

    function er(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ut.pageOperatingSystem)();
      if ("webgpu" !== tt.backend) return !1;
      const St = gB(tt, rt, "terrainFetch", "texture", "storage");
      return null !== St ? St : null !== tt.adapter && ((0, Zt.s)(tt.adapter, Bt) || (0, Zt.q)(tt.adapter, kt))
    }

    function Hr(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Ut.pageOperatingSystem)();
      if ("webgpu" !== tt.backend) return !1;
      const kt = gB(tt, rt, "terrainSlots", "offset", "instance");
      return null !== kt ? kt : null !== tt.adapter && null !== Bt && (0, Zt.m)(tt.adapter, Bt)
    }

    function vr(tt, rt) {
      if ("webgpu" !== tt.backend) return !1;
      const Bt = gB(tt, rt, "skyOrder", "early", "last");
      return null !== Bt ? Bt : null !== tt.adapter && (0, gt.f)(tt.adapter.vendor, tt.adapter.architecture) === xr
    }
    const Ir = new Set(["android", "chrome_os", "linux"]);

    function Gr(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Ut.pageOperatingSystem)();
      if ("webgpu" !== tt.backend) return !1;
      const kt = gB(tt, rt, "uploadCopies", "off", "on");
      return null !== kt ? kt : !("compatibility_mode" !== tt.reason || null === Bt || !Ir.has(Bt)) || null !== tt.adapter && "powervr_rogue" === (0, gt.f)(tt.adapter.vendor, tt.adapter.architecture)
    }

    function Rr(tt, rt, Bt) {
      if ("webgpu" !== tt.backend) return !1;
      const kt = gB(tt, rt, "sceneDepth", "off", "on");
      return null !== kt ? kt : null !== tt.adapter && (0, Zt.u)(tt.adapter, Bt)
    }

    function Er(tt, rt) {
      return "webgl" === tt.backend || "webgl1" === tt.backend ? gB(tt, rt, "instancedTerrain", "1", "0") : null
    }

    function tB(tt, rt, Bt) {
      var kt;
      return "webgl" !== tt.backend ? null : null !== (kt = gB(tt, rt, "lifeformFold", "1", "0")) && void 0 !== kt ? kt : !Bt && null
    }

    function rB(tt, rt) {
      if ("webgl" === tt.backend) {
        var Bt;
        const kt = !0 === gB(tt, rt, "glFenceTrim", "on", "off"),
          St = !0 === gB(tt, rt, "constantArrays", "on", "off"),
          Nt = null !== (Bt = gB(tt, rt, "particleRecords", "inst", "tex")) && void 0 !== Bt ? Bt : "inst" === Mt.d.infernal_records_inst_v1;
        return (kt ? Vt.e : 0) | (St ? Vt.b : 0) | (Nt ? Vt.l : 0)
      }
      if ("webgpu" === tt.backend) {
        return (!0 === gB(tt, rt, "gpuWorkDoneTrim", "on", "off") ? Vt.i : 0) | ("vega_webgpu_pacing" === tt.vegaArm ? Vt.p : 0)
      }
      return 0
    }

    function BB(tt, rt) {
      if ("webgl1" !== tt.backend) return 0;
      const Bt = gB(tt, rt, "slowLinks", "on", "off");
      return null === Bt ? 0 : Bt ? Vt.t : Vt.s
    }

    function kB(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Ut.pageOperatingSystem)();
      if ("webgl" !== tt.backend) return 0;
      const kt = gB(tt, rt, "vaoPool", "1", "0");
      if (!(null !== kt && void 0 !== kt ? kt : "ios" === Bt)) return 0;
      const St = !0 === gB(tt, rt, "vaoPoolSize", "256", "64");
      return Vt.x | (St ? Vt.v : 0)
    }

    function SB(tt, rt) {
      return "webgpu" !== tt.backend || rt && (null === tt.adapter || !(0, Kt.J)(tt.adapter))
    }

    function NB(tt, rt, Bt, kt) {
      const St = new URLSearchParams(rt).get(Bt),
        Nt = null !== St && void 0 !== St ? St : null === tt ? null : (0, Dt.f)(Bt);
      return null !== Nt && kt(Nt) ? (Ar ||= null === St && "webgpu" === (null === tt || void 0 === tt ? void 0 : tt.backend), Nt) : null
    }

    function gB(tt, rt, Bt, kt, St) {
      const Nt = NB(tt, rt, Bt, (tt => tt === kt || tt === St));
      return null === Nt ? null : Nt === kt
    }

    function LB(tt) {
      return null !== tt && "missing" in tt
    }

    function YB(tt) {
      return 1 === tt.missing.length && tt.missing[0] === Sr
    }

    function DB(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !nB(),
        Bt = arguments.length > 2 ? arguments[2] : void 0;
      return rt ? function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.e,
          Bt = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const kt = "start_failed" === tt || "pipeline_failed" === tt,
            St = (0, Br.g)(tt, Bt),
            Nt = rt.turnOffWebGpuAfterDeviceLoss(kt ? "visible" : (0, Kt.n)((0, Wt.f)()), kt, St);
          return Ar && (0, Dt.s)("webgpuLoss"), rt.isWebGpuOffAfterLoss() && "webgpu" === sr(ft.i.getItem(xt.h)) && ft.i.removeItem(xt.h), (0, Yt.p)("webgpuloss") && (0, dt.e)((rt => {
            var Bt;
            rt.noteWebGpuLoss(Nt ? tt : `${tt}, which storage didn't keep`, null !== (Bt = St.message) && void 0 !== Bt ? Bt : null)
          })), Nt
        } catch {
          return !1
        }
      }(tt, Lt.e, Bt) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const dB = "framePacing";

    function xB(tt, rt) {
      const Bt = NB("webgpu" === (null === rt || void 0 === rt ? void 0 : rt.backend) ? rt : null, tt, dB, (tt => /^\d{1,9}$/.test(tt)));
      return null !== Bt ? Number(Bt) : "webgpu" === (null === rt || void 0 === rt ? void 0 : rt.backend) && "vega_webgpu_pacing" === rt.vegaArm ? Xr : void 0
    }

    function nB() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === sr(new URLSearchParams(tt).get(xt.d))
      } catch {
        return !1
      }
    }

    function UB(tt) {
      return !!iB(tt) || tt instanceof Error && !(tt instanceof WebAssembly.RuntimeError) && tt.message.startsWith(`${bt.D.RenderSurfaceUnusable}:`)
    }
    const MB = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function iB(tt) {
      const rt = tt instanceof Ft.e ? tt.trap : tt,
        {
          name: Bt,
          message: kt
        } = null !== rt && void 0 !== rt ? rt : {};
      return "InvalidStateError" === Bt && "string" === typeof kt && (kt.startsWith("GPUDevice.") || MB.test(kt))
    }

    function WB(tt, rt) {
      return tt === ZB ? UB(rt) ? "start_failed" : null : iB(rt) ? "frames_refused" : null
    }

    function fB(tt) {
      const rt = tt;
      return "function" === typeof rt.zI && "function" === typeof rt.nG ? rt : null
    }

    function KB(tt) {
      return "function" === typeof tt.rM ? tt : null
    }
    const ZB = "openRenderer";
    const XB = 5e3,
      QB = 15e3;
    async function wB(tt, rt, Bt, kt, St, Nt) {
      const gt = () => (0, yt.i)(function(tt, rt, Bt, kt, St, Nt) {
          const gt = (0, Ft.g)(tt, rt, (() => tt.rM(Bt, kt, St, Nt.indirectHangs, Nt.storagePullBreaks, Nt.splitPassBreaks, Nt.earlySky, Nt.instancedTerrain, Nt.cellLight, Nt.framesAhead, Nt.webGpuRestores, Nt.bufferCopiesCrash, Nt.khrWarmLinks, Nt.heldFrames, Nt.lifeformFold, Nt.underwaterTwins, Nt.khrWarmGate, Nt.iosWebKit15, Nt.firstInstanceBreaks, Nt.ios15SerialLinks))),
            {
              firstVertex: Lt
            } = Nt,
            Yt = void 0 !== tt.Jtt;
          return void 0 !== Lt || Yt ? gt.then((tt => (void 0 !== Lt && (0, st.e)(Bt, Lt), Yt && (0, Ct.d)(Bt), tt))) : gt
        }(tt, rt, Bt, kt, St, Nt), QB, `${bt.D.RenderSurfaceUnusable}: the renderer didn't open in ${QB/1e3} s`, OB),
        Lt = new pt.f(Bt);
      try {
        return await gt()
      } catch (Yt) {
        if (!(0, pt.j)(Yt)) throw Yt;
        const tt = await Lt.waitForRestore();
        if ("restored" !== tt) throw Yt.message += "not_restored" === tt ? `; not restored in ${pt.d/1e3} s` : "; no loss event", Yt;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await gt()
      } finally {
        Lt.stop()
      }
    }
    async function hB(tt, rt, Bt, kt, St, Nt) {
      if ("function" !== typeof tt.J9) throw new Error("this core has no set_renderer");
      const gt = await wB(rt, ZB, Bt, St, kt, Nt);
      try {
        tt.J9(gt)
      } catch (Lt) {
        throw OB(gt), Lt
      }
    }

    function OB(tt) {
      try {
        tt.free()
      } catch {}
    }
  },
  41819: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    const kt = {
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
  41854: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      f: () => ft,
      g: () => Lt
    });
    var kt = Bt(7806),
      St = Bt(6008),
      Nt = Bt(1073),
      gt = Bt(6027);

    function Lt() {
      return (0, St.h)() || (0, gt.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Nt.c)() ? "low" : "classic"
    }
    const Yt = {
        classic: 0,
        low: 1
      },
      Dt = 0,
      dt = 1,
      xt = 2,
      nt = 3,
      Ut = {
        [dt]: "another build's",
        [xt]: "altered",
        [nt]: "not a look's file"
      },
      Mt = {};

    function it(tt) {
      const rt = Mt[tt] ??= ("low" === tt ? Bt.e(46).then((() => Bt.t(45257, 17))) : Bt.e(45).then((() => Bt.t(45259, 17)))).then((tt => {
        let {
          default: rt
        } = tt;
        return rt
      }));
      return rt.catch((() => {
        Mt[tt] === rt && delete Mt[tt]
      })), rt
    }
    class Wt {
      constructor(tt) {
        this.module = tt, this.loading = {}
      }
      hK() {
        return this.module.hK()
      }
      loaded(tt) {
        return this.module.Ttt(Yt[tt])
      }
      ensure(tt) {
        if (this.loaded(tt)) return Promise.resolve();
        const rt = this.loading[tt] ??= it(tt).then((rt => {
          var Bt;
          const St = this.module.utt(Yt[tt], rt);
          if (St !== Dt) throw St === xt && (0, kt.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${tt} look's file was refused (${null!==(Bt=Ut[St])&&void 0!==Bt?Bt:St})`)
        }));
        return rt.catch((() => {
          this.loading[tt] === rt && delete this.loading[tt]
        })), rt
      }
    }

    function ft(tt) {
      const rt = tt;
      return "function" !== typeof rt.utt || "function" !== typeof rt.Ttt ? null : new Wt(rt)
    }
  },
  41824: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt,
      f: () => gt,
      j: () => St,
      l: () => Nt
    });
    const kt = 1e4;

    function St(tt) {
      return tt instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(tt.message)
    }

    function Nt(tt) {
      return tt instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(tt.message)
    }
    class gt {
      constructor(tt) {
        var rt, Bt;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = tt => {
          var rt;
          tt.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (rt = this.wake) || void 0 === rt || rt.call(this)
        }, this.onRestored = () => {
          var tt;
          this.restoredSeen = !0, null === (tt = this.wake) || void 0 === tt || tt.call(this)
        };
        const kt = tt;
        this.target = "function" === typeof(null === kt || void 0 === kt ? void 0 : kt.addEventListener) && "function" === typeof kt.removeEventListener ? kt : null, null === (rt = this.target) || void 0 === rt || rt.addEventListener("webglcontextlost", this.onLost), null === (Bt = this.target) || void 0 === Bt || Bt.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const tt = Date.now();
        return new Promise((rt => {
          let Bt = null;
          const St = tt => {
              this.wake = null, null !== Bt && clearTimeout(Bt), rt(tt)
            },
            Nt = () => {
              if (this.restoredSeen) return void St("restored");
              null !== Bt && clearTimeout(Bt);
              const rt = Date.now() - tt,
                gt = this.lossSeen ? kt : 1e3;
              rt >= gt ? St(this.lossSeen ? "not_restored" : "no_loss_event") : Bt = setTimeout(Nt, gt - rt)
            };
          this.wake = Nt, Nt()
        }))
      }
      stop() {
        var tt, rt;
        this.wake = null, null === (tt = this.target) || void 0 === tt || tt.removeEventListener("webglcontextlost", this.onLost), null === (rt = this.target) || void 0 === rt || rt.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41840: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      e: () => Yt,
      i: () => Dt,
      l: () => Mt,
      p: () => Ut,
      s: () => Wt,
      t: () => it,
      v: () => nt,
      x: () => xt,
      y: () => Kt,
      z: () => ft
    });
    var kt = Bt(831),
      St = Bt(112);
    const Nt = 1,
      gt = 2,
      Lt = 3,
      Yt = 4,
      Dt = 8,
      dt = 16,
      xt = 32,
      nt = 64,
      Ut = 128,
      Mt = 512,
      it = 256,
      Wt = 1024;

    function ft(tt, rt) {
      return 0 === rt ? tt : (null !== tt && void 0 !== tt ? tt : 0) | rt
    }

    function Kt(tt) {
      var rt;
      const Bt = (0, St.pageOperatingSystem)();
      return null !== (rt = function(tt, rt, Bt, kt) {
        if ("android" === rt && !Bt) return "flush" === kt ? "webgl" === tt ? Nt : void 0 : "pause_compiles" !== kt || "webgl" !== tt && "webgpu" !== tt ? void 0 : gt
      }(tt, Bt, (0, St.isMobileApp)(), kt.d.android_held_frames_v1)) && void 0 !== rt ? rt : function(tt, rt, Bt) {
        return "windows" !== rt || "webgl" !== tt && "webgpu" !== tt || "capped" !== Bt ? void 0 : Lt
      }(tt, Bt, kt.d.cpu_warm_links_v1)
    }
  },
  41806: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yr,
      e: () => rr,
      i: () => Mr,
      l: () => Rt,
      m: () => Wr,
      p: () => nr,
      s: () => Gt,
      v: () => tr,
      z: () => vt,
      B: () => Sr,
      E: () => gr,
      F: () => hr,
      J: () => wr,
      M: () => xr,
      Q: () => Br,
      T: () => Dr,
      X: () => jr,
      $: () => Or,
      ab: () => dr,
      bb: () => fr,
      db: () => Ur,
      fb: () => Lr,
      hb: () => Pr
    });
    var kt = Bt(147),
      St = Bt(13),
      Nt = Bt(6669),
      gt = Bt(112),
      Lt = Bt(824),
      Yt = Bt(6082),
      Dt = Bt(2429),
      dt = Bt(1005),
      xt = Bt(1003),
      nt = Bt(31),
      Ut = Bt(2427),
      Mt = Bt(992),
      it = Bt(41808),
      Wt = Bt(41854),
      ft = Bt(41833),
      Kt = Bt(41861),
      Zt = Bt(41840),
      Xt = Bt(831),
      Qt = Bt(41886);
    const wt = 1,
      ht = new Set(["intel_gen7_8", "intel_gen9"]),
      Ot = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      jt = ht;

    function Pt(tt) {
      return function(tt, rt, Bt, kt) {
        if ("webgl" !== tt || "windows" !== rt) return;
        const St = kt();
        return null !== St && (ht.has(St) || Ot.has(St) && "capped" === Bt) ? wt : void 0
      }(tt.backend, (0, gt.pageOperatingSystem)(), Xt.d.khr_warm_links_v1, (() => (0, Qt.e)(tt)))
    }

    function ct(tt) {
      return function(tt, rt, Bt) {
        if ("android" === rt) return !1;
        if ("webgl" !== tt || "windows" !== rt) return;
        const kt = Bt();
        return (null === kt || !jt.has(kt)) && void 0
      }(tt.backend, (0, gt.pageOperatingSystem)(), (() => (0, Qt.e)(tt)))
    }
    var bt = Bt(41888),
      mt = (Bt(41935), Bt(42084)),
      yt = Bt(967),
      Ft = Bt(969),
      pt = Bt(855),
      st = Bt(910);
    const Ct = new Set(["windows", "macos", "chrome_os"]);

    function Vt() {
      const tt = (0, gt.getOperatingSystem)();
      if ((0, gt.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === tt ? "ios" : "other",
        os: tt
      };
      if (!(0, gt.isBlink)() || !Ct.has(tt)) return null;
      const rt = (0, Lt.y)();
      if (!rt || "none" !== (0, st.b)(rt)) return null;
      const Bt = (0, Ft.j)(rt.vendor, rt.renderer),
        kt = (0, yt.m)("");
      return "unknown" === Bt || "other" === Bt || null === kt ? null : {
        vendor: (0, gt.normaliseGpuVendor)(rt.vendor),
        family: Bt,
        gpuClass: kt,
        os: tt
      }
    }

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, it.q)(),
          override: () => (0, it.Z)(!1)
        },
        rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vt;
      try {
        const Bt = rt();
        if (null === Bt) return !1;
        const kt = (0, it.Ib)(tt);
        if (!("gpu" in kt) || kt.heldBack && (!tt.windows() || !(0, it.D)(Bt.family))) return !1;
        if ("windows" === Bt.os && "qualcomm" === Bt.vendor && void 0 === (0, it.r)(tt, kt)) return !1;
        const St = "windows" === Bt.os && "intel_gen9" === Bt.family,
          Nt = {
            intelGen9: St,
            webGlArm: St ? null : (0, it.A)(Bt.gpuClass, Bt.family, pt.siteUsed),
            webGlDefaultFamily: (0, it.Fb)(Bt.os, Bt.family)
          };
        return null === (0, it.v)(kt.source, Nt, tt)
      } catch (Bt) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Bt), !1
      }
    }
    var ut = Bt(41916),
      Jt = Bt(2227),
      At = Bt(1021);

    function qt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (tt) {
        case "override":
          return `override:${null!==rt&&void 0!==rt?rt:"unknown"}`;
        case "setting":
          return `setting:${(0,At.n)(!1,Bt)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return tt;
        default:
          return tt
      }
    }
    var zt = Bt(41846);
    const lt = "wasmJoinBuild";
    let ot = null,
      et = null,
      Ht = null;

    function vt(tt) {
      Ht = tt
    }
    let It = !1;

    function Gt() {
      It = !0
    }

    function Rt() {
      return It
    }
    let Et = !1;

    function tr() {
      Et = !0
    }

    function rr() {
      return Et
    }

    function Br() {
      return Ht
    }
    let kr = null;

    function Sr(tt) {
      kr = tt, (0, dt.b)(tt), Ut.c.noteOpened()
    }
    const Nr = "wasmClientRenderLost";

    function gr() {
      nt.m.setItem(Nr, !0)
    }

    function Lr() {
      return !0 === nt.m.getItem(Nr)
    }

    function Yr() {
      kr = null
    }

    function Dr() {
      return kr
    }

    function dr() {
      if (null === ot) {
        nt.i.removeItem("wasmLastPick"), nt.i.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, dt.j)(), ot = (0, Mt.k)().then((() => (0, it.P)(bt.g))).then((tt => (Ut.c.notePick(tt, (0, gt.pageOperatingSystem)()), function(tt) {
          if (null !== tt && !("missing" in tt) && "not_requested" === tt.reason) try {
            (0, Jt.g)({
              id: "device.webgpu_not_requested",
              value: qt(tt.source, (0, it.V)())
            })
          } catch (rt) {
            console.error("Failed to report device.webgpu_not_requested", rt)
          }
        }(tt), Bt.e(354).then((() => Bt(45251))).then((tt => {
          let {
            scheduleWebGpuOffReset: rt
          } = tt;
          rt()
        }), (tt => {
          console.warn("The WebGPU setting's off reset didn't load", tt)
        })), null === tt || (0, it.H)(tt) || (et = mt.c[tt.backend], St.e.followGameGpu("webgpu" === tt.backend ? tt.adapter : null), "webgpu" === tt.backend && (0, ut.f)()), tt)))
      }
      return ot
    }

    function xr() {
      return et
    }

    function nr(tt) {
      return tt ? tt.load() : Promise.resolve().then((function() {
        var tt = new Error("Cannot find module '@bloxd/wasm/client'");
        throw tt.code = "MODULE_NOT_FOUND", tt
      })).then((tt => tt.bloxdWasmClient))
    }

    function Ur(tt) {
      nt.i.setItem(lt, tt)
    }

    function Mr() {
      return null !== nt.i.getItem(lt)
    }

    function ir(tt, rt) {
      const Bt = nt.i.getItem(lt);
      return null === Bt ? function(tt) {
        if (!1 === (0, Lt.x)()) return "webgl1";
        if (void 0 !== (0, kt.c)(tt, "webgpu") && Tt()) return "webgpu";
        return function() {
          try {
            return (0, it.Gb)((0, gt.getOperatingSystem)(), Lt.s)
          } catch (tt) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", tt), !1
          }
        }() ? "webgl1" : "webgl"
      }(tt) : "none" === Bt ? null : "string" === typeof Bt && void 0 !== (0, kt.c)(tt, Bt) ? Bt : (rt && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Bt)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Wr() {
      if (null === bt.g) return nr(null);
      const tt = ir(bt.g, !0);
      return "webgl" === tt && (0, Wt.b)((0, Wt.g)()).catch((() => {})), null === tt ? null : bt.g[tt]()
    }

    function fr() {
      if (null !== ot || null === bt.g) return;
      const tt = ir(bt.g, !1);
      ("webgl" === tt || "webgpu" === tt && (0, Lt.u)()) && (0, zt.c)()
    }
    let Kr = null,
      Zr = null,
      Xr = null,
      Qr = null;

    function wr() {
      return Kr ??= dr().then((async tt => {
        const rt = null !== tt && !(0, it.H)(tt),
          Bt = rt ? Pt(tt) : void 0,
          kt = rt && (0, Dt.d)(),
          St = {
            indirectHangs: rt && await (0, it.fb)(tt, window.location.search),
            storagePullBreaks: rt && (0, it.qb)(tt, window.location.search),
            firstInstanceBreaks: rt && (0, it.eb)(tt, window.location.search),
            splitPassBreaks: rt && (0, it.ob)(tt, window.location.search),
            earlySky: rt && (0, it.bb)(tt, window.location.search),
            instancedTerrain: rt ? (0, it.hb)(tt, window.location.search) : null,
            cellLight: rt && await (0, Nt.h)("cellLight"),
            framesAhead: (0, it.z)(window.location.search, rt ? tt : null),
            webGpuRestores: !rt || (0, it.ub)(tt, (0, Kt.d)()),
            bufferCopiesCrash: rt && (0, it.$)(tt, window.location.search),
            firstVertex: rt ? (0, ft.g)(tt.backend, window.location.search) : void 0,
            khrWarmLinks: Bt,
            khrWarmGate: (gt = Bt, function(tt, rt) {
              return (void 0 === tt || "gate_off" !== rt) && void 0
            }(gt, Xt.d.khr_warm_gate_v1)),
            underwaterTwins: rt ? ct(tt) : void 0,
            heldFrames: rt ? (0, Zt.z)((0, Zt.y)(tt.backend), (0, it.lb)(tt, window.location.search) | (0, it.sb)(tt, window.location.search) | (0, it.mb)(tt, window.location.search)) : void 0,
            lifeformFold: rt ? (0, it.ib)(tt, window.location.search, kt) : null,
            iosWebKit15: rt ? kt : void 0,
            ios15SerialLinks: kt ? (0, Yt.h)() : void 0
          };
        var gt;
        return Zr = St.indirectHangs, Xr = !St.webGpuRestores, Qr = rt && "webgpu" === tt.backend && null !== tt.adapter && (0, xt.J)(tt.adapter), St
      })), Kr
    }

    function hr() {
      return Zr
    }

    function Or() {
      return Xr
    }

    function jr() {
      return Qr
    }
    async function Pr() {
      const tt = null === ot ? null : await ot;
      return null !== tt && (0, it.H)(tt) && (ot = null, Kr = null, Zr = null, Xr = null), dr()
    }
  },
  41833: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      g: () => Nt
    });
    var kt = Bt(969);
    const St = "provokingVertex";

    function Nt(tt, rt) {
      if ("webgl" !== tt) return;
      const Bt = new URLSearchParams(rt).get(St);
      return "first" === Bt || "last" !== Bt && null
    }
    const gt = new WeakSet;

    function Lt(tt, rt) {
      var Bt, St;
      let Nt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Bt = null === (St = globalThis.navigator) || void 0 === St ? void 0 : St.userAgent) && void 0 !== Bt ? Bt : "";
      try {
        !1 === rt || gt.has(tt) || (gt.add(tt), tt.addEventListener("webglcontextrestored", (() => {
          Lt(tt, rt, Nt)
        })));
        const Bt = tt.getContext("webgl2");
        if (null === Bt || Bt.isContextLost()) return !1;
        if (!(null !== rt && void 0 !== rt ? rt : function(tt, rt) {
            var Bt, St;
            const Nt = tt.getExtension("WEBGL_debug_renderer_info");
            if (null === Nt) return !1;
            return function(tt, rt, Bt) {
              return Bt.includes("Windows") && "adreno_6" === (0, kt.j)(tt, rt)
            }(String(null !== (Bt = tt.getParameter(Nt.UNMASKED_VENDOR_WEBGL)) && void 0 !== Bt ? Bt : ""), String(null !== (St = tt.getParameter(Nt.UNMASKED_RENDERER_WEBGL)) && void 0 !== St ? St : ""), rt)
          }(Bt, Nt))) return !1;
        const St = Bt.getExtension("WEBGL_provoking_vertex");
        return null !== St && (St.provokingVertexWEBGL(St.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Yt) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Yt), !1
      }
    }
  },
  41848: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      f: () => Lt,
      g: () => dt,
      i: () => gt
    });
    var kt = Bt(1008),
      St = Bt(1015);
    let Nt;

    function gt(tt) {
      var rt;
      const Bt = Nt;
      return Nt = void 0, null !== (rt = Yt(tt)) && void 0 !== rt ? rt : Bt
    }

    function Lt(tt) {
      let rt;
      try {
        rt = Yt(tt), void 0 !== rt && (Nt = rt, (0, St.e)((0, kt.s)(rt.reason, rt.message)))
      } catch (Bt) {
        console.warn("Couldn't keep the WebGPU loss's cause", Bt)
      }
      return rt
    }

    function Yt(tt) {
      var rt;
      const Bt = null === tt || void 0 === tt || null === (rt = tt.uG) || void 0 === rt ? void 0 : rt.call(tt),
        kt = null === tt || void 0 === tt ? void 0 : tt.sG();
      if (void 0 === kt) return;
      const St = new Error(kt);
      return void 0 !== Bt && (St.reason = Bt), St
    }

    function Dt(tt) {
      return tt instanceof Error ? tt : void 0
    }

    function dt(tt, rt) {
      return "lost" !== tt && "frames_refused" !== tt ? {} : (0, kt.s)("frames_refused" === tt ? tt : null === rt || void 0 === rt ? void 0 : rt.reason, null === rt || void 0 === rt ? void 0 : rt.message)
    }
  },
  41888: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      g: () => Nt
    });
    var kt = Bt(41893);
    const St = new WeakSet;
    const Nt = {
        webgpu: async () => (function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === tt || St.has(tt.prototype)) return;
          St.add(tt.prototype);
          const rt = tt.prototype.requestDevice;
          tt.prototype.requestDevice = function(tt) {
            var Bt;
            const St = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.requiredLimits) && void 0 !== Bt ? Bt : {},
              Nt = Object.keys(St).filter((tt => !(tt in this.limits)));
            if (0 === Nt.length) return rt.call(this, tt);
            const gt = Object.fromEntries(Object.entries(St).filter((tt => {
              let [rt] = tt;
              return rt in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Nt.join(", ")}`), (0, kt.reportDroppedRequiredLimits)(Nt), rt.call(this, {
              ...tt,
              requiredLimits: gt
            })
          }
        }(), (await Bt.e(7).then((() => Bt(45267)))).bloxdWasmWebgpu),
        webgl: async () => (await Bt.e(5).then((() => Bt(45280)))).bloxdWasmWebgl,
        webgl1: async () => (await Bt.e(6).then((() => Bt(45298)))).bloxdWasmWebgl1
      },
      gt = async () => (await Bt.e(4).then((() => Bt(45308)))).compileAnimationPackInWasm
  },
  41886: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt
    });
    var kt = Bt(969),
      St = Bt(112),
      Nt = Bt(824);
    const gt = new Set(["android", "ios"]);
    let Lt = null;

    function Yt() {
      return Lt ??= function() {
        let tt = null;
        try {
          var rt, Bt, St;
          const gt = document.createElement("canvas"),
            Lt = {
              powerPreference: Nt.d
            };
          if (tt = null !== (rt = gt.getContext("webgl2", Lt)) && void 0 !== rt ? rt : gt.getContext("webgl", Lt), !tt) return null;
          const Yt = tt.getExtension("WEBGL_debug_renderer_info");
          if (!Yt) return "unknown";
          const Dt = String(null !== (Bt = tt.getParameter(Yt.UNMASKED_RENDERER_WEBGL)) && void 0 !== Bt ? Bt : "");
          return "" === Dt ? "unknown" : (0, kt.j)(String(null !== (St = tt.getParameter(Yt.UNMASKED_VENDOR_WEBGL)) && void 0 !== St ? St : ""), Dt)
        } catch {
          return null
        } finally {
          try {
            var gt, Lt;
            null === (gt = tt) || void 0 === gt || null === (Lt = gt.getExtension("WEBGL_lose_context")) || void 0 === Lt || Lt.loseContext()
          } catch {}
        }
      }(), Lt
    }

    function Dt(tt) {
      const rt = (0, St.pageOperatingSystem)();
      return null === rt ? null : function(tt, rt, Bt) {
        const St = "software_adapter" === tt.reason ? null : tt.adapter,
          Nt = null === St || "" === St.vendor ? null : (0, kt.f)(St.vendor, St.architecture);
        return null !== Nt && "other_intel" !== Nt ? Nt : gt.has(rt) ? null : Bt()
      }(tt, rt, Yt)
    }
  },
  41846: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      e: () => Yt
    });
    var kt = Bt(824);
    let St = !1;

    function Nt() {
      let tt = null;
      try {
        return tt = document.createElement("canvas").getContext("webgl2"), null !== tt
      } catch {
        return !1
      } finally {
        try {
          var rt, Bt;
          null === (rt = tt) || void 0 === rt || null === (Bt = rt.getExtension("WEBGL_lose_context")) || void 0 === Bt || Bt.loseContext()
        } catch {}
      }
    }

    function gt() {
      "hidden" === document.visibilityState && (St = !1, document.removeEventListener("visibilitychange", gt))
    }

    function Lt() {
      St || "visible" !== document.visibilityState || !(0, kt.u)() && !Nt() || (St = !0, document.addEventListener("visibilitychange", gt))
    }

    function Yt() {
      return St || Nt()
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);