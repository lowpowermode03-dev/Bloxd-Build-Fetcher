export const id = 312;
export const ids = [312];
export const modules = {
  42259: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ,
      d: () => sZ
    });
    const aZ = "renderer",
      sZ = "bloxdRenderer"
  },
  42254: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => nQ,
      f: () => hf,
      h: () => Nf,
      l: () => AQ,
      n: () => Lf,
      o: () => Vf,
      r: () => kf,
      s: () => CQ,
      w: () => Af,
      x: () => bf,
      A: () => hQ,
      D: () => rQ,
      F: () => NQ,
      I: () => qQ,
      M: () => vQ,
      O: () => bQ,
      S: () => Of,
      T: () => Pf,
      X: () => Xf,
      Z: () => ef,
      _: () => jf,
      cb: () => xf,
      gb: () => lf,
      hb: () => Rf,
      kb: () => ZQ,
      mb: () => fQ,
      qb: () => oQ,
      ub: () => QQ,
      wb: () => aQ,
      Ab: () => Bf,
      Bb: () => mf,
      Cb: () => sQ,
      Fb: () => GQ,
      Jb: () => Gf,
      Lb: () => pf,
      Mb: () => gQ,
      Qb: () => zf,
      Rb: () => Jf,
      Tb: () => KQ,
      Vb: () => Df,
      Xb: () => zQ,
      ac: () => rf,
      Zb: () => yf
    });
    var aZ = QZ(817),
      sZ = QZ(481),
      GZ = QZ(957),
      pZ = QZ(965),
      yZ = QZ(20),
      rZ = QZ(2275),
      NZ = QZ(1626),
      gZ = QZ(7430),
      IZ = QZ(42259),
      CZ = QZ(6240),
      KZ = QZ(116),
      vZ = QZ(806),
      uZ = QZ(826),
      qZ = QZ(1024),
      zZ = QZ(34),
      hZ = QZ(1018),
      oZ = QZ(781),
      nZ = QZ(6235),
      JZ = QZ(1053),
      cZ = QZ(1071),
      bZ = QZ(995),
      AZ = QZ(1003),
      WZ = QZ(801),
      SZ = QZ(796),
      LZ = QZ(787),
      eZ = QZ(8385),
      MZ = QZ(42263),
      XZ = QZ(1149),
      dZ = QZ(42270),
      EZ = QZ(42276),
      tZ = QZ(42282),
      iZ = QZ(39726),
      HZ = QZ(42291),
      PZ = QZ(39740),
      UZ = QZ(42293);
    const kZ = 64,
      VZ = 5e3,
      DZ = 8,
      YZ = 4,
      OZ = kZ * YZ,
      FZ = [0, 0, 0, 255],
      TZ = [{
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
      RZ = 4,
      mZ = [{
        x: 16,
        y: 16,
        color: TZ[0].color
      }, {
        x: 48,
        y: 16,
        color: TZ[1].color
      }, {
        x: 16,
        y: 48,
        color: TZ[2].color
      }, {
        x: 48,
        y: 48,
        color: TZ[3].color
      }, {
        x: 28,
        y: 28,
        color: TZ[4].color
      }, {
        x: 35,
        y: 35,
        color: TZ[4].color
      }, {
        x: 0,
        y: 0,
        color: FZ
      }, {
        x: 63,
        y: 63,
        color: FZ
      }, {
        x: 1,
        y: 32,
        color: FZ
      }, {
        x: 32,
        y: 1,
        color: FZ
      }, {
        x: 32,
        y: 62,
        color: FZ
      }, {
        x: 62,
        y: 32,
        color: FZ
      }],
      lZ = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function xZ(ZZ, fZ) {
      const QZ = "rgba8unorm";
      ZZ.pushErrorScope("validation");
      const aZ = ZZ.createShaderModule({
          code: lZ
        }),
        sZ = ZZ.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: aZ,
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
            module: aZ,
            entryPoint: "fs",
            targets: [{
              format: QZ
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        GZ = (fZ, QZ) => {
          const aZ = ZZ.createBuffer({
            size: QZ.byteLength,
            usage: fZ | GPUBufferUsage.COPY_DST
          });
          return ZZ.queue.writeBuffer(aZ, 0, QZ), aZ
        },
        pZ = GZ(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        yZ = GZ(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        rZ = GZ(GPUBufferUsage.VERTEX, new Uint8Array(TZ.flatMap((ZZ => {
          let {
            color: fZ
          } = ZZ;
          return [...fZ]
        })))),
        NZ = GZ(GPUBufferUsage.STORAGE, new Float32Array(TZ.flatMap((ZZ => {
          let {
            rect: fZ
          } = ZZ;
          return [...fZ]
        })))),
        gZ = ZZ.createBindGroup({
          layout: sZ.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: NZ
            }
          }]
        }),
        IZ = ZZ => {
          ZZ.setPipeline(sZ), ZZ.setBindGroup(0, gZ), ZZ.setVertexBuffer(0, pZ), ZZ.setVertexBuffer(1, rZ), ZZ.setIndexBuffer(yZ, "uint16")
        };
      let CZ = null;
      if (fZ) {
        const fZ = ZZ.createRenderBundleEncoder({
          colorFormats: [QZ],
          sampleCount: 4
        });
        IZ(fZ), fZ.drawIndexedIndirect(GZ(GPUBufferUsage.INDIRECT, new Uint32Array([6, RZ, 0, 0, 0])), 0), CZ = fZ.finish()
      }
      const KZ = [kZ, kZ],
        vZ = ZZ.createTexture({
          size: KZ,
          format: QZ,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        uZ = ZZ.createTexture({
          size: KZ,
          format: QZ,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        qZ = ZZ.createBuffer({
          size: OZ * kZ,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        zZ = ZZ.createCommandEncoder(),
        hZ = zZ.beginRenderPass({
          colorAttachments: [{
            view: vZ.createView(),
            resolveTarget: uZ.createView(),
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
      return IZ(hZ), null === CZ ? hZ.drawIndexed(6, RZ) : (hZ.executeBundles([CZ]), IZ(hZ)), hZ.drawIndexed(6, 1, 0, 0, RZ), hZ.end(), zZ.copyTextureToBuffer({
        texture: uZ
      }, {
        buffer: qZ,
        bytesPerRow: OZ
      }, KZ), ZZ.queue.submit([zZ.finish()]), null !== await ZZ.popErrorScope() ? "error" : (await qZ.mapAsync(GPUMapMode.READ), new Uint8Array(qZ.getMappedRange().slice(0)))
    }
    async function wZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VZ,
        aZ = null,
        sZ = !1;
      const GZ = async () => {
        const QZ = await ZZ.requestAdapter({
          powerPreference: SZ.d
        });
        if (null === QZ) return "error";
        const GZ = await QZ.requestDevice();
        if (sZ) return GZ.destroy(), "timeout";
        aZ = GZ;
        const pZ = aZ.lost.then((() => "error")),
          yZ = await Promise.race([xZ(aZ, fZ), pZ]);
        return "error" === yZ ? "error" : function(ZZ) {
          return !(ZZ.length < OZ * kZ) && mZ.every((fZ => {
            let {
              x: QZ,
              y: aZ,
              color: sZ
            } = fZ;
            const GZ = aZ * OZ + QZ * YZ;
            return sZ.every(((fZ, QZ) => Math.abs(ZZ[GZ + QZ] - fZ) <= DZ))
          }))
        }(yZ) ? "pass" : "misdraw"
      };
      try {
        return await (0, XZ.i)(GZ(), QZ, `the old Intel draw check didn't settle in ${QZ/1e3} s`)
      } catch (yZ) {
        return yZ instanceof XZ.f ? (sZ = !0, "timeout") : (console.warn("The old Intel draw check failed.", yZ), "error")
      } finally {
        var pZ;
        null === (pZ = aZ) || void 0 === pZ || pZ.destroy()
      }
    }
    const jZ = "oldIntelDrawCheck";

    function BZ() {
      try {
        return new URLSearchParams(window.location.search).has(jZ)
      } catch {
        return !1
      }
    }
    async function Zf(ZZ, fZ) {
      const QZ = navigator.gpu,
        aZ = void 0 === QZ ? "error" : await wZ(QZ, fZ);
      return ZZ && (0, WZ.z)(aZ, fZ), (0, WZ.d)(aZ), console.info(`Old Intel draw check: ${aZ}.`), aZ
    }
    var ff = QZ(42302);
    const Qf = "bloxd-webgpuOffAfterLoss",
      af = "context:webgl",
      sf = "probe:threw";

    function Gf(ZZ) {
      return ZZ.includes("Web page caused context loss and was blocked")
    }

    function pf(ZZ) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(ZZ) || ZZ.includes("disabled by enterprise policy or commandline switch")
    }

    function yf() {
      const ZZ = document.createElement("canvas");
      let fZ = "";
      ZZ.addEventListener("webglcontextcreationerror", (ZZ => {
        fZ = ZZ.statusMessage
      }));
      try {
        var QZ, aZ;
        null === (QZ = ZZ.getContext("webgl")) || void 0 === QZ || null === (aZ = QZ.getExtension("WEBGL_lose_context")) || void 0 === aZ || aZ.loseContext()
      } catch (sZ) {
        return String(sZ)
      }
      return fZ
    }

    function rf(ZZ) {
      let fZ;
      try {
        fZ = ZZ.getContext("webgl", {
          powerPreference: SZ.d
        })
      } catch {
        fZ = null
      }
      if (null === fZ) return null;
      let QZ = null;
      try {
        const ZZ = fZ.getParameter(fZ.MAX_TEXTURE_SIZE);
        QZ = "number" === typeof ZZ && ZZ > 0 ? ZZ : null
      } catch {
        QZ = null
      }
      try {
        var aZ;
        null === (aZ = fZ.getExtension("WEBGL_lose_context")) || void 0 === aZ || aZ.loseContext()
      } catch {}
      return QZ
    }
    const Nf = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      gf = "mali_valhall",
      If = "mali_bifrost",
      Cf = "adreno_6",
      Kf = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const vf = new Set(["nvidia_pre_turing"]),
      uf = new Set(["intel_gen7_8"]),
      qf = new Set(["intel_gen11"]);

    function zf(ZZ, fZ) {
      return uf.has(fZ) || "chrome_os" === ZZ && qf.has(fZ)
    }
    const hf = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const of = 2, nf = new Set(["powervr_rogue"]);

    function Jf(ZZ, fZ) {
      if ("chrome_os" !== ZZ) return !1;
      const QZ = fZ();
      return null !== QZ && nf.has((0, pZ.l)(QZ.vendor, QZ.renderer))
    }

    function bf(ZZ) {
      return vf.has(ZZ)
    }

    function Af(ZZ, fZ, QZ) {
      if ("android_qualcomm" === ZZ && fZ === Cf && "mobileAndroid" === QZ) return "adreno6_webgl2";
      if (!Nf.has(ZZ)) return null;
      if ("android_arm" === ZZ && fZ === If) return "bifrost_webgl2";
      if ("chromeos_intel" === ZZ) return "cros_intel_webgl2";
      const aZ = "windows_intel_low" === ZZ ? Kf.get(fZ) : void 0;
      return void 0 !== aZ ? aZ : "android_arm" === ZZ && fZ === gf && "mobileAndroid" !== QZ ? "webgpu_default" : "webgl_default"
    }

    function Wf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return Ef((() => {
        var QZ, aZ, sZ, yZ;
        const rZ = null !== (QZ = null === (aZ = ZZ.info) || void 0 === aZ ? void 0 : aZ.vendor) && void 0 !== QZ ? QZ : "";
        return "windows" === (0, KZ.getOperatingSystem)() && "" !== rZ && "intel" !== (0, KZ.normaliseGpuVendor)(rZ) ? null : ((0, KZ.seedGpuVendor)(rZ), (0, cZ.i)() ? "webgl_default" : Af((0, GZ.e)(), function(ZZ, fZ, QZ) {
          let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return QZ !== If || "" !== ZZ && !(0, pZ.t)(ZZ, If) ? aZ && null !== QZ && (0, pZ.t)(ZZ, QZ) ? QZ : (0, pZ.h)(ZZ, fZ) : If
        }(rZ, null !== (sZ = null === (yZ = ZZ.info) || void 0 === yZ ? void 0 : yZ.architecture) && void 0 !== sZ ? sZ : "", (0, pZ.v)(), fZ), uZ.siteUsed))
      }))
    }

    function Sf(ZZ) {
      return Ef((() => {
        var fZ;
        const QZ = function(ZZ, fZ, QZ) {
          const aZ = fZ.architecture.toLowerCase(),
            sZ = ZZ => "" === aZ || ZZ.includes(aZ);
          if ("windows" !== ZZ || "amd" !== (0, KZ.normaliseGpuVendor)(fZ.vendor) || ![...hf.values()].some(sZ)) return !1;
          const pZ = QZ(),
            yZ = null === pZ ? void 0 : (0, GZ.j)(pZ.renderer),
            rZ = void 0 === yZ ? void 0 : hf.get(yZ);
          return void 0 !== rZ && sZ(rZ)
        }(null !== (fZ = (0, KZ.pageOperatingSystem)()) && void 0 !== fZ ? fZ : "other", ZZ, (() => {
          var ZZ;
          return null !== (ZZ = (0, SZ.n)()) && void 0 !== ZZ ? ZZ : (0, SZ.D)()
        }));
        if (!QZ) return null;
        const sZ = vZ.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== sZ && aZ.Db.has(sZ) ? "vega_webgl2" : sZ
      }))
    }

    function Lf() {
      var ZZ;
      return {
        gpu: null !== (ZZ = navigator.gpu) && void 0 !== ZZ ? ZZ : null,
        webgl2: UZ.g,
        webgl1: () => function(ZZ) {
          let fZ, QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MZ.b;
          try {
            fZ = ZZ.getContext("webgl")
          } catch {
            fZ = null
          }
          if (null === fZ) return [af];
          const aZ = [];
          try {
            for (const sZ of QZ.extensions) null === fZ.getExtension(sZ) && aZ.push(sZ);
            for (const [sZ, GZ] of Object.entries(QZ.limits)) {
              const ZZ = fZ[sZ],
                QZ = "number" === typeof ZZ ? fZ.getParameter(ZZ) : null;
              ("number" !== typeof QZ || QZ < GZ) && aZ.push(`limit:${sZ}`)
            }
            const ZZ = fZ.getShaderPrecisionFormat(fZ.VERTEX_SHADER, fZ.HIGH_FLOAT);
            (null === ZZ || ZZ.precision < QZ.vertexHighFloatBits) && aZ.push("precision:vertex_high_float")
          } catch {
            aZ.push(sf)
          }
          try {
            var sZ;
            null === (sZ = fZ.getExtension("WEBGL_lose_context")) || void 0 === sZ || sZ.loseContext()
          } catch {}
          return aZ
        }(document.createElement("canvas")),
        webgl1First: () => tf((() => Jf((0, KZ.getOperatingSystem)(), SZ.D))),
        offAfterLoss: ZZ => tf((() => ZZ ? (0, hZ.M)() : yZ.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: AZ.b,
        firefox148: bZ.c,
        winOldChromium: () => JZ.p,
        oldIntelDriver: ZZ => tf((() => (0, oZ.c)(ZZ))),
        intelGen9: ZZ => tf((() => (0, oZ.v)(ZZ))),
        storeIntelGen9Verdict: ZZ => {
          zZ.j.setItem(oZ.K, ZZ)
        },
        gpuClassWebGlArm: Wf,
        storeGpuClassVerdict: ZZ => {
          zZ.j.setItem(oZ.I, ZZ)
        },
        gpuClassOnWebGl: ZZ => (0, JZ.d)(ZZ),
        webGlDefaultFamily: ZZ => {
          var fZ;
          const QZ = (0, pZ.h)(ZZ.vendor, ZZ.architecture);
          return zf(null !== (fZ = (0, KZ.pageOperatingSystem)()) && void 0 !== fZ ? fZ : "other", QZ) || "vega_webgl2" === Sf(ZZ)
        },
        storeWebGlDefaultFamilyVerdict: ZZ => {
          zZ.j.setItem(oZ.Q, ZZ);
          const fZ = tf((() => {
            const fZ = (0, KZ.pageOperatingSystem)();
            if ("chrome_os" !== fZ && "windows" !== fZ) return !1;
            const QZ = zZ.j.getItem(oZ.I);
            if ("windows" === fZ && !nZ.e.has(QZ)) return !1;
            const aZ = (0, SZ.m)();
            return (0, nZ.k)({
              gpuClass: (0, GZ.e)(),
              webGpuSettingOn: !0 === zZ.j.getItem(sZ.Kc),
              classVerdict: QZ,
              classVerdictOnWebGl: (0, JZ.d)(QZ),
              familyVerdictOnWebGl: ZZ,
              adapterFamily: null === aZ ? null : (0, pZ.h)(aZ.vendor, aZ.architecture)
            })
          }));
          (0, nZ.l)(fZ)
        },
        vegaWebGpuArm: Sf,
        storeOldIntelSeen: WZ.c,
        oldIntelDefault: WZ.x,
        oldIntelDrawCheck: Zf,
        drawsIndirect: (ZZ, fZ) => !0 !== Ef((() => fZ ? Tf(ZZ) : Ff(ZZ, window.location.search))),
        oldIntelPassDirect: WZ.g,
        drawCheckAsked: BZ,
        override: () => {
          var ZZ, fZ;
          const QZ = df();
          return Mf ??= null !== (ZZ = null === QZ || void 0 === QZ ? void 0 : QZ.from) && void 0 !== ZZ ? ZZ : null, null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.asked) && void 0 !== fZ ? fZ : null
        },
        claimed: () => {
          const ZZ = Hf((0, NZ.g)());
          return "webgpu" === ZZ && (0, cZ.i)() ? null : ZZ
        },
        webGpuSetting: () => {
          if ((0, cZ.i)()) return null;
          const ZZ = zZ.j.getItem(sZ.Kc);
          return "boolean" === typeof ZZ ? ZZ : null
        },
        heldBack: () => JZ.g,
        storeHoldbackSpared: ZZ => {
          zZ.j.setItem(oZ.G, ZZ)
        },
        intelGen9OnWebGl: () => JZ.i,
        VK: () => tf((() => (0, CZ.f)(KZ.featureFlags.settings.canUseShaderPacks))),
        windows: () => tf((() => "windows" === (0, KZ.getOperatingSystem)())),
        defaultCompatibility: PZ.c
      }
    }

    function ef() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = df(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === fZ ? void 0 : fZ.asked) && void 0 !== ZZ ? ZZ : null
    }
    let Mf = null;

    function Xf() {
      return Mf
    }

    function df() {
      let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, rZ.l)("render") && "webgl1" === (0, rZ.k)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const fZ = [
        ["url", () => new URLSearchParams(window.location.search).get(IZ.c)],
        ["key", () => zZ.j.getItem(IZ.d)],
        ["legacy", () => {
          const fZ = localStorage.getItem(Qf);
          return null !== fZ && ZZ && localStorage.removeItem(Qf), "1" === fZ ? "webgl2" : null
        }]
      ];
      for (const [QZ, aZ] of fZ) {
        let ZZ = null;
        try {
          ZZ = Hf(aZ())
        } catch {}
        if (null !== ZZ) return {
          asked: ZZ,
          from: QZ
        }
      }
      return null
    }

    function Ef(ZZ) {
      try {
        return ZZ()
      } catch {
        return null
      }
    }

    function tf(ZZ) {
      try {
        return ZZ()
      } catch {
        return !1
      }
    }

    function Hf(ZZ) {
      return "lite" === ZZ ? "webgpu" : "webgl2" === ZZ || "babylon" === ZZ ? "webgl" : null
    }

    function Pf(ZZ) {
      return "none" === ZZ || "compatibility_mode" === ZZ
    }
    async function Uf() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lf();
      const fZ = await async function(ZZ) {
        var fZ, QZ, aZ, sZ, GZ, yZ, rZ, NZ, gZ, IZ;
        const CZ = Df(ZZ),
          {
            source: KZ
          } = CZ,
          vZ = !CZ.asked,
          uZ = "gpu" in CZ && CZ.heldBack;
        let qZ = {};
        const zZ = function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return uZ && !Pf(ZZ) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: KZ
          } : {
            reason: ZZ,
            adapter: fZ,
            source: KZ,
            ...qZ
          }
        };
        if (!("gpu" in CZ)) return zZ(CZ.refused);
        let hZ;
        try {
          hZ = await (0, XZ.i)((0, LZ.n)(CZ.gpu, {
            compatibility: Vf(ZZ, CZ)
          }), JQ, `requestAdapter didn't settle in ${JQ/1e3} s`)
        } catch {
          return zZ("adapter_error")
        }
        if ("string" === typeof hZ) return zZ(hZ);
        const {
          adapter: oZ,
          compatibility: nZ
        } = hZ;
        nZ && (qZ = {
          featureLevel: "compatibility"
        });
        const JZ = (0, LZ.c)(oZ);
        if ((0, LZ.h)(oZ)) return zZ("software_adapter", JZ);
        const cZ = ZZ.windows() && bf((0, pZ.h)(JZ.vendor, JZ.architecture));
        if (ZZ.storeHoldbackSpared(cZ), uZ && !cZ) return zZ("webgl_holdback");
        const bZ = ZZ.intelGen9(oZ);
        ZZ.storeIntelGen9Verdict(bZ);
        const AZ = bZ ? null : ZZ.gpuClassWebGlArm(oZ, nZ);
        ZZ.storeGpuClassVerdict(null !== AZ && void 0 !== AZ && AZ);
        const SZ = ZZ.webGlDefaultFamily(JZ);
        ZZ.storeWebGlDefaultFamilyVerdict(SZ);
        const eZ = ZZ.oldIntelDriver(oZ);
        null === (fZ = ZZ.storeOldIntelSeen) || void 0 === fZ || fZ.call(ZZ, eZ);
        const MZ = vZ && eZ ? null !== (QZ = null === (aZ = ZZ.oldIntelDefault) || void 0 === aZ ? void 0 : aZ.call(ZZ)) && void 0 !== QZ ? QZ : "webgl2" : null,
          dZ = null === MZ ? null : (0, WZ.m)(MZ);
        if (null !== dZ) return zZ(dZ, JZ);
        const EZ = zZ(null !== (sZ = kf(KZ, {
            intelGen9: bZ,
            webGlArm: AZ,
            webGlDefaultFamily: SZ
          }, ZZ)) && void 0 !== sZ ? sZ : nZ ? "compatibility_mode" : "none", JZ),
          tZ = Pf(EZ.reason),
          iZ = tZ && null !== (GZ = null === (yZ = ZZ.vegaWebGpuArm) || void 0 === yZ ? void 0 : yZ.call(ZZ, JZ)) && void 0 !== GZ ? GZ : null,
          HZ = null === iZ || "vega_webgl2" === iZ ? EZ : {
            ...EZ,
            vegaArm: iZ
          },
          PZ = {
            backend: "webgpu",
            ...HZ
          },
          UZ = !tZ || "check" !== MZ && "passed" !== MZ ? null : null === (rZ = null === (NZ = ZZ.drawsIndirect) || void 0 === NZ ? void 0 : NZ.call(ZZ, PZ, !0)) || void 0 === rZ || rZ,
          kZ = "passed" === MZ && !0 === UZ && !0 === (null === (gZ = ZZ.oldIntelPassDirect) || void 0 === gZ ? void 0 : gZ.call(ZZ)),
          VZ = tZ && ("check" === MZ || kZ);
        if (tZ && (VZ || !0 === (null === (IZ = ZZ.drawCheckAsked) || void 0 === IZ ? void 0 : IZ.call(ZZ)))) {
          var DZ, YZ, OZ, FZ;
          const fZ = null === (DZ = VZ ? UZ : null === (YZ = ZZ.drawsIndirect) || void 0 === YZ ? void 0 : YZ.call(ZZ, PZ, !1)) || void 0 === DZ || DZ;
          if ("pass" !== (null !== (OZ = await (null === (FZ = ZZ.oldIntelDrawCheck) || void 0 === FZ ? void 0 : FZ.call(ZZ, VZ, fZ))) && void 0 !== OZ ? OZ : "error")) return zZ("old_intel_selftest", JZ)
        }
        return HZ
      }(ZZ).finally(WZ.y);
      if (Pf(fZ.reason)) return {
        backend: "webgpu",
        ...fZ
      };
      const QZ = "webgl1" === ZZ.override(),
        aZ = "not_requested" === fZ.reason && ("override" === fZ.source || "claim" === fZ.source),
        sZ = !QZ && !aZ && ZZ.webgl1First();
      if (!QZ && !sZ && ZZ.webgl2()) return {
        backend: "webgl",
        ...fZ
      };
      const GZ = ZZ.webgl1();
      return 0 === GZ.length ? {
        backend: "webgl1",
        ...fZ
      } : sZ && ZZ.webgl2() ? {
        backend: "webgl",
        ...fZ
      } : {
        missing: GZ
      }
    }

    function kf(ZZ, fZ, QZ) {
      let {
        intelGen9: aZ,
        webGlArm: sZ,
        webGlDefaultFamily: GZ
      } = fZ;
      return "default" !== ZZ ? null : aZ && QZ.intelGen9OnWebGl() ? "intel_gen9" : null !== sZ && QZ.gpuClassOnWebGl(sZ) ? "gpu_class_webgl" : GZ ? "gpu_wasm_arm" : null
    }

    function Vf(ZZ, fZ) {
      let {
        source: QZ
      } = fZ;
      return "pack" === QZ || "claim" === QZ ? void 0 : (0, PZ.j)(QZ, ZZ.defaultCompatibility)
    }

    function Df(ZZ) {
      const fZ = ZZ.override(),
        QZ = ZZ.webGpuSetting(),
        aZ = null === fZ && !0 !== QZ && ZZ.VK(),
        sZ = null !== fZ || null !== QZ || aZ ? null : ZZ.claimed(),
        GZ = null !== fZ ? "override" : !0 === QZ ? "setting" : aZ ? "pack" : !1 === QZ ? "setting" : null !== sZ ? "claim" : "default",
        pZ = function(ZZ) {
          return "override" === ZZ || "setting" === ZZ
        }(GZ);
      if ("webgl" === fZ || "webgl1" === fZ || "webgl" === sZ || "setting" === GZ && !1 === QZ) return {
        source: GZ,
        asked: pZ,
        refused: "not_requested"
      };
      if (!ZZ.gpu) return {
        source: GZ,
        asked: pZ,
        refused: "no_webgpu_api"
      };
      const yZ = "default" === GZ && ZZ.heldBack();
      if (yZ && !ZZ.windows()) return {
        source: GZ,
        asked: pZ,
        refused: "webgl_holdback"
      };
      const rZ = pZ ? null : function(ZZ, fZ) {
        if (ZZ.offAfterLoss("pack" === fZ)) return "off_after_loss";
        if (ZZ.fewWasmMemories()) return "few_wasm_memories";
        if (ZZ.firefox148()) return "firefox_148";
        return "default" === fZ && ZZ.winOldChromium() ? "win_old_chromium" : null
      }(ZZ, GZ);
      return null !== rZ ? {
        source: GZ,
        asked: pZ,
        refused: yZ ? "webgl_holdback" : rZ
      } : {
        source: GZ,
        asked: pZ,
        heldBack: yZ,
        gpu: ZZ.gpu
      }
    }
    let Yf = !1;
    async function Of(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lf();
      if (null === ZZ) return null;
      const QZ = await Uf(fZ);
      return Yf = !("missing" in QZ) && "webgpu" === QZ.backend && "claim" === QZ.source, "missing" in QZ ? QZ : {
        ...QZ,
        load: ZZ[QZ.backend]
      }
    }

    function Ff(ZZ, fZ, QZ) {
      var aZ;
      return "webgpu" === ZZ.backend && (null !== (aZ = yQ(ZZ, fZ, "indirectDraws", "off", "on")) && void 0 !== aZ ? aZ : Tf(ZZ, QZ))
    }

    function Tf(ZZ, fZ) {
      return "vega_webgpu_no_indirect" === ZZ.vegaArm || (!(null === ZZ.adapter || !(0, oZ.x)(ZZ.adapter, fZ) || "gen9_no_indirect" !== vZ.c.intel_gen9_indirect_v1) || (!(null === ZZ.adapter || !(0, oZ.w)(ZZ.adapter, fZ)) || null))
    }
    async function Rf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lf().gpu,
        aZ = arguments.length > 3 ? arguments[3] : void 0;
      const sZ = Ff(ZZ, fZ, aZ);
      if (null !== sZ) return sZ;
      if (null === QZ) return !1;
      try {
        var GZ;
        const ZZ = await (0, XZ.i)(QZ.requestAdapter({
          powerPreference: "low-power"
        }).then((async ZZ => (null !== ZZ && await (0, LZ.g)(ZZ), ZZ))), JQ, `the low-power requestAdapter didn't settle in ${JQ/1e3} s`);
        return (0, oZ.w)(null !== (GZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.info) && void 0 !== GZ ? GZ : {}, aZ)
      } catch (pZ) {
        return pZ instanceof XZ.f
      }
    }

    function mf(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KZ.pageOperatingSystem)();
      if ("webgpu" !== ZZ.backend) return !1;
      const sZ = yQ(ZZ, fZ, "terrainFetch", "texture", "storage");
      return null !== sZ ? sZ : null !== ZZ.adapter && ((0, oZ.o)(ZZ.adapter, QZ) || (0, oZ.k)(ZZ.adapter, aZ))
    }

    function lf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, KZ.pageOperatingSystem)();
      if ("webgpu" !== ZZ.backend) return !1;
      const aZ = yQ(ZZ, fZ, "terrainSlots", "offset", "instance");
      return null !== aZ ? aZ : null !== ZZ.adapter && null !== QZ && (0, oZ.g)(ZZ.adapter, QZ)
    }

    function xf(ZZ, fZ) {
      if ("webgpu" !== ZZ.backend) return !1;
      const QZ = yQ(ZZ, fZ, "skyOrder", "early", "last");
      return null !== QZ ? QZ : null !== ZZ.adapter && (0, pZ.h)(ZZ.adapter.vendor, ZZ.adapter.architecture) === gf
    }
    const wf = new Set(["android", "chrome_os", "linux"]);

    function jf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, KZ.pageOperatingSystem)();
      if ("webgpu" !== ZZ.backend) return !1;
      const aZ = yQ(ZZ, fZ, "uploadCopies", "off", "on");
      return null !== aZ ? aZ : !("compatibility_mode" !== ZZ.reason || null === QZ || !wf.has(QZ)) || null !== ZZ.adapter && "powervr_rogue" === (0, pZ.h)(ZZ.adapter.vendor, ZZ.adapter.architecture)
    }

    function Bf(ZZ, fZ, QZ) {
      if ("webgpu" !== ZZ.backend) return !1;
      const aZ = yQ(ZZ, fZ, "sceneDepth", "off", "on");
      return null !== aZ ? aZ : null !== ZZ.adapter && (0, oZ.r)(ZZ.adapter, QZ)
    }

    function ZQ(ZZ, fZ) {
      return "webgl" === ZZ.backend || "webgl1" === ZZ.backend ? yQ(ZZ, fZ, "instancedTerrain", "1", "0") : null
    }

    function fQ(ZZ, fZ, QZ) {
      var aZ;
      return "webgl" !== ZZ.backend ? null : null !== (aZ = yQ(ZZ, fZ, "lifeformFold", "1", "0")) && void 0 !== aZ ? aZ : !QZ && null
    }

    function QQ(ZZ, fZ) {
      if ("webgl" === ZZ.backend) {
        var QZ;
        const aZ = !0 === yQ(ZZ, fZ, "glFenceTrim", "on", "off"),
          sZ = !0 === yQ(ZZ, fZ, "constantArrays", "on", "off"),
          GZ = null !== (QZ = yQ(ZZ, fZ, "particleRecords", "inst", "tex")) && void 0 !== QZ ? QZ : "inst" === vZ.c.infernal_records_inst_v1;
        return (aZ ? HZ.i : 0) | (sZ ? HZ.e : 0) | (GZ ? HZ.n : 0)
      }
      if ("webgpu" === ZZ.backend) {
        return (!0 === yQ(ZZ, fZ, "gpuWorkDoneTrim", "on", "off") ? HZ.m : 0) | ("vega_webgpu_pacing" === ZZ.vegaArm ? HZ.p : 0)
      }
      return 0
    }

    function aQ(ZZ, fZ) {
      if ("webgl1" !== ZZ.backend) return 0;
      const QZ = yQ(ZZ, fZ, "slowLinks", "on", "off");
      return null === QZ ? 0 : QZ ? HZ.s : HZ.q
    }

    function sQ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, KZ.pageOperatingSystem)();
      if ("webgl" !== ZZ.backend) return 0;
      const aZ = yQ(ZZ, fZ, "vaoPool", "1", "0");
      if (!(null !== aZ && void 0 !== aZ ? aZ : "ios" === QZ)) return 0;
      const sZ = !0 === yQ(ZZ, fZ, "vaoPoolSize", "256", "64");
      return HZ.v | (sZ ? HZ.u : 0)
    }

    function GQ(ZZ, fZ) {
      return "webgpu" !== ZZ.backend || fZ && (null === ZZ.adapter || !(0, hZ.P)(ZZ.adapter))
    }

    function pQ(ZZ, fZ, QZ, aZ) {
      const sZ = new URLSearchParams(fZ).get(QZ),
        GZ = null !== sZ && void 0 !== sZ ? sZ : null === ZZ ? null : (0, NZ.f)(QZ);
      return null !== GZ && aZ(GZ) ? (Yf ||= null === sZ && "webgpu" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.backend), GZ) : null
    }

    function yQ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = pQ(ZZ, fZ, QZ, (ZZ => ZZ === aZ || ZZ === sZ));
      return null === GZ ? null : GZ === aZ
    }

    function rQ(ZZ) {
      return null !== ZZ && "missing" in ZZ
    }

    function NQ(ZZ) {
      return 1 === ZZ.missing.length && ZZ.missing[0] === af
    }

    function gQ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !KQ(),
        QZ = arguments.length > 2 ? arguments[2] : void 0;
      return fZ ? function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yZ.e,
          QZ = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const aZ = "start_failed" === ZZ || "pipeline_failed" === ZZ,
            sZ = (0, ff.f)(ZZ, QZ),
            GZ = fZ.turnOffWebGpuAfterDeviceLoss(aZ ? "visible" : (0, hZ.l)((0, qZ.j)()), aZ, sZ);
          return Yf && (0, NZ.r)("webgpuLoss"), fZ.isWebGpuOffAfterLoss() && "webgpu" === Hf(zZ.j.getItem(IZ.d)) && zZ.j.removeItem(IZ.d), (0, rZ.l)("webgpuloss") && (0, gZ.d)((fZ => {
            var QZ;
            fZ.noteWebGpuLoss(GZ ? ZZ : `${ZZ}, which storage didn't keep`, null !== (QZ = sZ.message) && void 0 !== QZ ? QZ : null)
          })), GZ
        } catch {
          return !1
        }
      }(ZZ, yZ.e, QZ) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const IQ = "framePacing";

    function CQ(ZZ, fZ) {
      const QZ = pQ("webgpu" === (null === fZ || void 0 === fZ ? void 0 : fZ.backend) ? fZ : null, ZZ, IQ, (ZZ => /^\d{1,9}$/.test(ZZ)));
      return null !== QZ ? Number(QZ) : "webgpu" === (null === fZ || void 0 === fZ ? void 0 : fZ.backend) && "vega_webgpu_pacing" === fZ.vegaArm ? of : void 0
    }

    function KQ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Hf(new URLSearchParams(ZZ).get(IZ.c))
      } catch {
        return !1
      }
    }

    function vQ(ZZ) {
      return !!qQ(ZZ) || ZZ instanceof Error && !(ZZ instanceof WebAssembly.RuntimeError) && ZZ.message.startsWith(`${eZ.H.RenderSurfaceUnusable}:`)
    }
    const uQ = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function qQ(ZZ) {
      const fZ = ZZ instanceof dZ.b ? ZZ.trap : ZZ,
        {
          name: QZ,
          message: aZ
        } = null !== fZ && void 0 !== fZ ? fZ : {};
      return "InvalidStateError" === QZ && "string" === typeof aZ && (aZ.startsWith("GPUDevice.") || uQ.test(aZ))
    }

    function zQ(ZZ, fZ) {
      return ZZ === nQ ? vQ(fZ) ? "start_failed" : null : qQ(fZ) ? "frames_refused" : null
    }

    function hQ(ZZ) {
      const fZ = ZZ;
      return "function" === typeof fZ.rT && "function" === typeof fZ.jT ? fZ : null
    }

    function oQ(ZZ) {
      return "function" === typeof ZZ.Kv ? ZZ : null
    }
    const nQ = "openRenderer";
    const JQ = 5e3,
      cQ = 15e3;
    async function bQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      const pZ = () => (0, XZ.i)(function(ZZ, fZ, QZ, aZ, sZ, GZ) {
          const pZ = (0, dZ.c)(ZZ, fZ, (() => ZZ.Kv(QZ, aZ, sZ, GZ.indirectHangs, GZ.storagePullBreaks, GZ.splitPassBreaks, GZ.earlySky, GZ.instancedTerrain, GZ.cellLight, GZ.framesAhead, GZ.webGpuRestores, GZ.bufferCopiesCrash, GZ.khrWarmLinks, GZ.heldFrames, GZ.lifeformFold, GZ.underwaterTwins, GZ.khrWarmGate, GZ.iosWebKit15, GZ.firstInstanceBreaks, GZ.ios15SerialLinks))),
            {
              firstVertex: yZ
            } = GZ,
            rZ = void 0 !== ZZ.SZZ;
          return void 0 !== yZ || rZ ? pZ.then((ZZ => (void 0 !== yZ && (0, tZ.c)(QZ, yZ), rZ && (0, iZ.b)(QZ), ZZ))) : pZ
        }(ZZ, fZ, QZ, aZ, sZ, GZ), cQ, `${eZ.H.RenderSurfaceUnusable}: the renderer didn't open in ${cQ/1e3} s`, WQ),
        yZ = new EZ.e(QZ);
      try {
        return await pZ()
      } catch (rZ) {
        if (!(0, EZ.h)(rZ)) throw rZ;
        const ZZ = await yZ.waitForRestore();
        if ("restored" !== ZZ) throw rZ.message += "not_restored" === ZZ ? `; not restored in ${EZ.c/1e3} s` : "; no loss event", rZ;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await pZ()
      } finally {
        yZ.stop()
      }
    }
    async function AQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      if ("function" !== typeof ZZ.E_) throw new Error("this core has no set_renderer");
      const pZ = await bQ(fZ, nQ, QZ, sZ, aZ, GZ);
      try {
        ZZ.E_(pZ)
      } catch (yZ) {
        throw WQ(pZ), yZ
      }
    }

    function WQ(ZZ) {
      try {
        ZZ.free()
      } catch {}
    }
  },
  42263: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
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
  42310: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => uZ,
      e: () => zZ,
      f: () => yZ
    });
    var aZ = QZ(8099),
      sZ = QZ(6246),
      GZ = QZ(1093),
      pZ = QZ(6261);

    function yZ() {
      return (0, sZ.i)() || (0, pZ.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, GZ.f)() ? "low" : "classic"
    }
    const rZ = {
        classic: 0,
        low: 1
      },
      NZ = 0,
      gZ = 1,
      IZ = 2,
      CZ = 3,
      KZ = {
        [gZ]: "another build's",
        [IZ]: "altered",
        [CZ]: "not a look's file"
      },
      vZ = {};

    function uZ(ZZ) {
      const fZ = vZ[ZZ] ??= ("low" === ZZ ? QZ.e(46).then((() => QZ.t(45793, 17))) : QZ.e(45).then((() => QZ.t(45798, 17)))).then((ZZ => {
        let {
          default: fZ
        } = ZZ;
        return fZ
      }));
      return fZ.catch((() => {
        vZ[ZZ] === fZ && delete vZ[ZZ]
      })), fZ
    }
    class qZ {
      constructor(ZZ) {
        this.module = ZZ, this.loading = {}
      }
      PJ() {
        return this.module.PJ()
      }
      loaded(ZZ) {
        return this.module.AZZ(rZ[ZZ])
      }
      ensure(ZZ) {
        if (this.loaded(ZZ)) return Promise.resolve();
        const fZ = this.loading[ZZ] ??= uZ(ZZ).then((fZ => {
          var QZ;
          const sZ = this.module.WZZ(rZ[ZZ], fZ);
          if (sZ !== NZ) throw sZ === IZ && (0, aZ.p)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${ZZ} look's file was refused (${null!==(QZ=KZ[sZ])&&void 0!==QZ?QZ:sZ})`)
        }));
        return fZ.catch((() => {
          this.loading[ZZ] === fZ && delete this.loading[ZZ]
        })), fZ
      }
    }

    function zZ(ZZ) {
      const fZ = ZZ;
      return "function" !== typeof fZ.WZZ || "function" !== typeof fZ.AZZ ? null : new qZ(fZ)
    }
  },
  42276: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ,
      e: () => pZ,
      h: () => sZ,
      j: () => GZ
    });
    const aZ = 1e4;

    function sZ(ZZ) {
      return ZZ instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ZZ.message)
    }

    function GZ(ZZ) {
      return ZZ instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ZZ.message)
    }
    class pZ {
      constructor(ZZ) {
        var fZ, QZ;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ZZ => {
          var fZ;
          ZZ.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (fZ = this.wake) || void 0 === fZ || fZ.call(this)
        }, this.onRestored = () => {
          var ZZ;
          this.restoredSeen = !0, null === (ZZ = this.wake) || void 0 === ZZ || ZZ.call(this)
        };
        const aZ = ZZ;
        this.target = "function" === typeof(null === aZ || void 0 === aZ ? void 0 : aZ.addEventListener) && "function" === typeof aZ.removeEventListener ? aZ : null, null === (fZ = this.target) || void 0 === fZ || fZ.addEventListener("webglcontextlost", this.onLost), null === (QZ = this.target) || void 0 === QZ || QZ.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const ZZ = Date.now();
        return new Promise((fZ => {
          let QZ = null;
          const sZ = ZZ => {
              this.wake = null, null !== QZ && clearTimeout(QZ), fZ(ZZ)
            },
            GZ = () => {
              if (this.restoredSeen) return void sZ("restored");
              null !== QZ && clearTimeout(QZ);
              const fZ = Date.now() - ZZ,
                pZ = this.lossSeen ? aZ : 1e3;
              fZ >= pZ ? sZ(this.lossSeen ? "not_restored" : "no_loss_event") : QZ = setTimeout(GZ, pZ - fZ)
            };
          this.wake = GZ, GZ()
        }))
      }
      stop() {
        var ZZ, fZ;
        this.wake = null, null === (ZZ = this.target) || void 0 === ZZ || ZZ.removeEventListener("webglcontextlost", this.onLost), null === (fZ = this.target) || void 0 === fZ || fZ.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  42316: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ,
      g: () => gZ,
      h: () => NZ
    });
    var aZ = QZ(1631),
      sZ = QZ(1018);
    const GZ = "wasmNoContextWaited",
      pZ = "wasmNoContextBlockedAt",
      yZ = sZ.c + 1e4;

    function rZ(ZZ, fZ) {
      return ZZ && (0, aZ.f)(pZ, fZ, aZ.c), (0, aZ.f)(GZ, fZ, aZ.c) ? "full" : ZZ && NZ(fZ) > 0 ? "blockLeft" : null
    }

    function NZ(ZZ) {
      var fZ;
      const QZ = Number(null !== (fZ = (0, aZ.p)((0, aZ.v)(), pZ)) && void 0 !== fZ ? fZ : NaN) + yZ - ZZ;
      return QZ > 0 && QZ <= yZ ? QZ : 0
    }

    function gZ() {
      try {
        var ZZ;
        null === (ZZ = (0, aZ.v)()) || void 0 === ZZ || ZZ.removeItem(pZ)
      } catch {}
    }
  },
  42291: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ,
      i: () => yZ,
      m: () => rZ,
      n: () => KZ,
      p: () => CZ,
      q: () => uZ,
      s: () => vZ,
      u: () => IZ,
      v: () => gZ,
      x: () => zZ,
      z: () => qZ
    });
    var aZ = QZ(806),
      sZ = QZ(116);
    const GZ = 1,
      pZ = 3,
      yZ = 4,
      rZ = 8,
      NZ = 16,
      gZ = 32,
      IZ = 64,
      CZ = 128,
      KZ = 512,
      vZ = 256,
      uZ = 1024;

    function qZ(ZZ, fZ) {
      return 0 === fZ ? ZZ : (null !== ZZ && void 0 !== ZZ ? ZZ : 0) | fZ
    }

    function zZ(ZZ) {
      var fZ;
      const QZ = (0, sZ.pageOperatingSystem)();
      return null !== (fZ = function(ZZ, fZ, QZ) {
        return "android" !== fZ || QZ || "webgl" !== ZZ ? void 0 : GZ
      }(ZZ, QZ, (0, sZ.isMobileApp)())) && void 0 !== fZ ? fZ : function(ZZ, fZ, QZ) {
        return "windows" !== fZ || "webgl" !== ZZ && "webgpu" !== ZZ || "capped" !== QZ ? void 0 : pZ
      }(ZZ, QZ, aZ.c.cpu_warm_links_v1)
    }
  },
  42249: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rf,
      f: () => ff,
      g: () => vf,
      h: () => jZ,
      j: () => qf,
      l: () => Cf,
      n: () => wZ,
      o: () => Zf,
      q: () => lZ,
      u: () => sf,
      x: () => pf,
      z: () => Af,
      A: () => bf,
      C: () => If,
      F: () => Qf,
      H: () => Nf,
      I: () => Sf,
      L: () => Wf,
      P: () => gf,
      R: () => zf,
      T: () => Kf,
      U: () => yf,
      W: () => Lf
    });
    var aZ = QZ(155),
      sZ = QZ(20),
      GZ = QZ(6982),
      pZ = QZ(116),
      yZ = QZ(796),
      rZ = QZ(6311),
      NZ = QZ(2475),
      gZ = QZ(1024),
      IZ = QZ(1018),
      CZ = QZ(34),
      KZ = QZ(2466),
      vZ = QZ(1003),
      uZ = QZ(42254),
      qZ = QZ(42310),
      zZ = QZ(42316),
      hZ = QZ(42282),
      oZ = QZ(42321),
      nZ = QZ(42291),
      JZ = QZ(806),
      cZ = QZ(42347);
    const bZ = 1,
      AZ = new Set(["intel_gen7_8", "intel_gen9"]),
      WZ = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      SZ = AZ;

    function LZ(ZZ) {
      return function(ZZ, fZ, QZ, aZ) {
        if ("webgl" !== ZZ || "windows" !== fZ) return;
        const sZ = aZ();
        return null !== sZ && (AZ.has(sZ) || WZ.has(sZ) && "capped" === QZ) ? bZ : void 0
      }(ZZ.backend, (0, pZ.pageOperatingSystem)(), JZ.c.khr_warm_links_v1, (() => (0, cZ.b)(ZZ)))
    }

    function eZ(ZZ) {
      return function(ZZ, fZ, QZ) {
        if ("android" === fZ) return !1;
        if ("webgl" !== ZZ || "windows" !== fZ) return;
        const aZ = QZ();
        return (null === aZ || !SZ.has(aZ)) && void 0
      }(ZZ.backend, (0, pZ.pageOperatingSystem)(), (() => (0, cZ.b)(ZZ)))
    }
    var MZ = QZ(42356),
      XZ = (QZ(42411), QZ(42544)),
      dZ = QZ(957),
      EZ = QZ(965),
      tZ = QZ(826),
      iZ = QZ(877);
    const HZ = new Set(["windows", "macos", "chrome_os"]);

    function PZ() {
      const ZZ = (0, pZ.getOperatingSystem)();
      if ((0, pZ.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === ZZ ? "ios" : "other",
        os: ZZ
      };
      if (!(0, pZ.isBlink)() || !HZ.has(ZZ)) return null;
      const fZ = (0, yZ.z)();
      if (!fZ || "none" !== (0, iZ.d)(fZ)) return null;
      const QZ = (0, EZ.l)(fZ.vendor, fZ.renderer),
        aZ = (0, dZ.k)("");
      return "unknown" === QZ || "other" === QZ || null === aZ ? null : {
        vendor: (0, pZ.normaliseGpuVendor)(fZ.vendor),
        family: QZ,
        gpuClass: aZ,
        os: ZZ
      }
    }

    function UZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, uZ.n)(),
          override: () => (0, uZ.Z)(!1)
        },
        fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PZ;
      try {
        const QZ = fZ();
        if (null === QZ) return !1;
        const aZ = (0, uZ.Vb)(ZZ);
        if (!("gpu" in aZ) || aZ.heldBack && (!ZZ.windows() || !(0, uZ.x)(QZ.family))) return !1;
        if ("windows" === QZ.os && "qualcomm" === QZ.vendor && void 0 === (0, uZ.o)(ZZ, aZ)) return !1;
        const sZ = "windows" === QZ.os && "intel_gen9" === QZ.family,
          GZ = {
            intelGen9: sZ,
            webGlArm: sZ ? null : (0, uZ.w)(QZ.gpuClass, QZ.family, tZ.siteUsed),
            webGlDefaultFamily: (0, uZ.Qb)(QZ.os, QZ.family)
          };
        return null === (0, uZ.r)(aZ.source, GZ, ZZ)
      } catch (QZ) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", QZ), !1
      }
    }
    var kZ = QZ(42380),
      VZ = QZ(2232),
      DZ = QZ(1045);

    function YZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (ZZ) {
        case "override":
          return `override:${null!==fZ&&void 0!==fZ?fZ:"unknown"}`;
        case "setting":
          return `setting:${(0,DZ.l)(!1,QZ)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return ZZ;
        default:
          return ZZ
      }
    }
    var OZ = QZ(42293);
    const FZ = "wasmJoinBuild";
    let TZ = null,
      RZ = null,
      mZ = null;

    function lZ(ZZ) {
      mZ = ZZ
    }
    let xZ = !1;

    function wZ() {
      xZ = !0
    }

    function jZ() {
      return xZ
    }
    let BZ = !1;

    function Zf() {
      BZ = !0
    }

    function ff() {
      return BZ
    }

    function Qf() {
      return mZ
    }
    let af = null;

    function sf(ZZ) {
      af = ZZ, (0, gZ.e)(ZZ), KZ.b.noteOpened()
    }
    const Gf = "wasmClientRenderLost";

    function pf() {
      CZ.m.setItem(Gf, !0)
    }

    function yf() {
      return !0 === CZ.m.getItem(Gf)
    }

    function rf() {
      af = null
    }

    function Nf() {
      return af
    }

    function gf() {
      if (null === TZ) {
        CZ.j.removeItem("wasmLastPick"), CZ.j.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, gZ.m)(), TZ = (0, vZ.m)().then((() => (0, uZ.S)(MZ.f))).then((ZZ => (KZ.b.notePick(ZZ, (0, pZ.pageOperatingSystem)()), function(ZZ) {
          if (null !== ZZ && !("missing" in ZZ) && "not_requested" === ZZ.reason) try {
            (0, VZ.g)({
              id: "device.webgpu_not_requested",
              value: YZ(ZZ.source, (0, uZ.X)())
            })
          } catch (fZ) {
            console.error("Failed to report device.webgpu_not_requested", fZ)
          }
        }(ZZ), QZ.e(353).then((() => QZ(45787))).then((ZZ => {
          let {
            scheduleWebGpuOffReset: fZ
          } = ZZ;
          fZ()
        }), (ZZ => {
          console.warn("The WebGPU setting's off reset didn't load", ZZ)
        })), null === ZZ || (0, uZ.D)(ZZ) && (0, uZ.F)(ZZ) || (0, zZ.g)(), null === ZZ || (0, uZ.D)(ZZ) || (RZ = XZ.d[ZZ.backend], sZ.e.followGameGpu("webgpu" === ZZ.backend ? ZZ.adapter : null), "webgpu" === ZZ.backend && (0, kZ.f)()), ZZ)))
      }
      return TZ
    }

    function If() {
      return RZ
    }

    function Cf(ZZ) {
      return ZZ ? ZZ.load() : Promise.resolve().then((function() {
        var ZZ = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ZZ.code = "MODULE_NOT_FOUND", ZZ
      })).then((ZZ => ZZ.bloxdWasmClient))
    }

    function Kf(ZZ) {
      CZ.j.setItem(FZ, ZZ)
    }

    function vf() {
      return null !== CZ.j.getItem(FZ)
    }

    function uf(ZZ, fZ) {
      const QZ = CZ.j.getItem(FZ);
      return null === QZ ? function(ZZ) {
        if (!1 === (0, yZ.v)()) return "webgl1";
        if (void 0 !== (0, aZ.e)(ZZ, "webgpu") && UZ()) return "webgpu";
        return function() {
          try {
            return (0, uZ.Rb)((0, pZ.getOperatingSystem)(), yZ.n)
          } catch (ZZ) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ZZ), !1
          }
        }() ? "webgl1" : "webgl"
      }(ZZ) : "none" === QZ ? null : "string" === typeof QZ && void 0 !== (0, aZ.e)(ZZ, QZ) ? QZ : (fZ && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(QZ)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function qf() {
      if (null === MZ.f) return Cf(null);
      const ZZ = uf(MZ.f, !0);
      return "webgl" === ZZ && (0, qZ.b)((0, qZ.f)()).catch((() => {})), null === ZZ ? null : MZ.f[ZZ]()
    }

    function zf() {
      if (null !== TZ || null === MZ.f) return;
      const ZZ = uf(MZ.f, !1);
      ("webgl" === ZZ || "webgpu" === ZZ && (0, yZ.r)()) && (0, OZ.e)()
    }
    let hf = null,
      of = null,
      nf = null,
      Jf = null;

    function bf() {
      return hf ??= gf().then((async ZZ => {
        const fZ = null !== ZZ && !(0, uZ.D)(ZZ),
          QZ = fZ ? LZ(ZZ) : void 0,
          aZ = fZ && (0, NZ.b)(),
          sZ = {
            indirectHangs: fZ && await (0, uZ.hb)(ZZ, window.location.search),
            storagePullBreaks: fZ && (0, uZ.Bb)(ZZ, window.location.search),
            firstInstanceBreaks: fZ && (0, uZ.gb)(ZZ, window.location.search),
            splitPassBreaks: fZ && (0, uZ.Ab)(ZZ, window.location.search),
            earlySky: fZ && (0, uZ.cb)(ZZ, window.location.search),
            instancedTerrain: fZ ? (0, uZ.kb)(ZZ, window.location.search) : null,
            cellLight: fZ && await (0, GZ.i)("cellLight"),
            framesAhead: (0, uZ.s)(window.location.search, fZ ? ZZ : null),
            webGpuRestores: !fZ || (0, uZ.Fb)(ZZ, (0, oZ.d)()),
            bufferCopiesCrash: fZ && (0, uZ._)(ZZ, window.location.search),
            firstVertex: fZ ? (0, hZ.g)(ZZ.backend, window.location.search) : void 0,
            khrWarmLinks: QZ,
            khrWarmGate: (pZ = QZ, function(ZZ, fZ) {
              return (void 0 === ZZ || "gate_off" !== fZ) && void 0
            }(pZ, JZ.c.khr_warm_gate_v1)),
            underwaterTwins: fZ ? eZ(ZZ) : void 0,
            heldFrames: fZ ? (0, nZ.z)((0, nZ.x)(ZZ.backend), (0, uZ.ub)(ZZ, window.location.search) | (0, uZ.Cb)(ZZ, window.location.search) | (0, uZ.wb)(ZZ, window.location.search)) : void 0,
            lifeformFold: fZ ? (0, uZ.mb)(ZZ, window.location.search, aZ) : null,
            iosWebKit15: fZ ? aZ : void 0,
            ios15SerialLinks: aZ ? (0, rZ.l)() : void 0
          };
        var pZ;
        return of = sZ.indirectHangs, nf = !sZ.webGpuRestores, Jf = fZ && "webgpu" === ZZ.backend && null !== ZZ.adapter && (0, IZ.P)(ZZ.adapter), sZ
      })), hf
    }

    function Af() {
      return of
    }

    function Wf() {
      return nf
    }

    function Sf() {
      return Jf
    }
    async function Lf() {
      const ZZ = null === TZ ? null : await TZ;
      return null !== ZZ && (0, uZ.D)(ZZ) && (TZ = null, hf = null, of = null, nf = null), gf()
    }
  },
  42282: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      g: () => GZ
    });
    var aZ = QZ(965);
    const sZ = "provokingVertex";

    function GZ(ZZ, fZ) {
      if ("webgl" !== ZZ) return;
      const QZ = new URLSearchParams(fZ).get(sZ);
      return "first" === QZ || "last" !== QZ && null
    }
    const pZ = new WeakSet;

    function yZ(ZZ, fZ) {
      var QZ, sZ;
      let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (QZ = null === (sZ = globalThis.navigator) || void 0 === sZ ? void 0 : sZ.userAgent) && void 0 !== QZ ? QZ : "";
      try {
        !1 === fZ || pZ.has(ZZ) || (pZ.add(ZZ), ZZ.addEventListener("webglcontextrestored", (() => {
          yZ(ZZ, fZ, GZ)
        })));
        const QZ = ZZ.getContext("webgl2");
        if (null === QZ || QZ.isContextLost()) return !1;
        if (!(null !== fZ && void 0 !== fZ ? fZ : function(ZZ, fZ) {
            var QZ, sZ;
            const GZ = ZZ.getExtension("WEBGL_debug_renderer_info");
            if (null === GZ) return !1;
            return function(ZZ, fZ, QZ) {
              return QZ.includes("Windows") && "adreno_6" === (0, aZ.l)(ZZ, fZ)
            }(String(null !== (QZ = ZZ.getParameter(GZ.UNMASKED_VENDOR_WEBGL)) && void 0 !== QZ ? QZ : ""), String(null !== (sZ = ZZ.getParameter(GZ.UNMASKED_RENDERER_WEBGL)) && void 0 !== sZ ? sZ : ""), fZ)
          }(QZ, GZ))) return !1;
        const sZ = QZ.getExtension("WEBGL_provoking_vertex");
        return null !== sZ && (sZ.provokingVertexWEBGL(sZ.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (rZ) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", rZ), !1
      }
    }
  },
  42302: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ,
      e: () => yZ,
      f: () => gZ,
      h: () => pZ
    });
    var aZ = QZ(1030),
      sZ = QZ(1043);
    let GZ;

    function pZ(ZZ) {
      var fZ;
      const QZ = GZ;
      return GZ = void 0, null !== (fZ = rZ(ZZ)) && void 0 !== fZ ? fZ : QZ
    }

    function yZ(ZZ) {
      let fZ;
      try {
        fZ = rZ(ZZ), void 0 !== fZ && (GZ = fZ, (0, sZ.g)((0, aZ.r)(fZ.reason, fZ.message)))
      } catch (QZ) {
        console.warn("Couldn't keep the WebGPU loss's cause", QZ)
      }
      return fZ
    }

    function rZ(ZZ) {
      var fZ;
      const QZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.bR) || void 0 === fZ ? void 0 : fZ.call(ZZ),
        aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.JR();
      if (void 0 === aZ) return;
      const sZ = new Error(aZ);
      return void 0 !== QZ && (sZ.reason = QZ), sZ
    }

    function NZ(ZZ) {
      return ZZ instanceof Error ? ZZ : void 0
    }

    function gZ(ZZ, fZ) {
      return "lost" !== ZZ && "frames_refused" !== ZZ ? {} : (0, aZ.r)("frames_refused" === ZZ ? ZZ : null === fZ || void 0 === fZ ? void 0 : fZ.reason, null === fZ || void 0 === fZ ? void 0 : fZ.message)
    }
  },
  42356: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      f: () => GZ
    });
    var aZ = QZ(42360);
    const sZ = new WeakSet;
    const GZ = {
        webgpu: async () => (function() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ZZ || sZ.has(ZZ.prototype)) return;
          sZ.add(ZZ.prototype);
          const fZ = ZZ.prototype.requestDevice;
          ZZ.prototype.requestDevice = function(ZZ) {
            var QZ;
            const sZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.requiredLimits) && void 0 !== QZ ? QZ : {},
              GZ = Object.keys(sZ).filter((ZZ => !(ZZ in this.limits)));
            if (0 === GZ.length) return fZ.call(this, ZZ);
            const pZ = Object.fromEntries(Object.entries(sZ).filter((ZZ => {
              let [fZ] = ZZ;
              return fZ in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${GZ.join(", ")}`), (0, aZ.reportDroppedRequiredLimits)(GZ), fZ.call(this, {
              ...ZZ,
              requiredLimits: pZ
            })
          }
        }(), (await QZ.e(7).then((() => QZ(45804)))).bloxdWasmWebgpu),
        webgl: async () => (await QZ.e(5).then((() => QZ(45816)))).bloxdWasmWebgl,
        webgl1: async () => (await QZ.e(6).then((() => QZ(45833)))).bloxdWasmWebgl1
      },
      pZ = async () => (await QZ.e(4).then((() => QZ(45848)))).compileAnimationPackInWasm
  },
  42347: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => NZ
    });
    var aZ = QZ(965),
      sZ = QZ(116),
      GZ = QZ(796);
    const pZ = new Set(["android", "ios"]);
    let yZ = null;

    function rZ() {
      return yZ ??= function() {
        let ZZ = null;
        try {
          var fZ, QZ, sZ;
          const pZ = document.createElement("canvas"),
            yZ = {
              powerPreference: GZ.d
            };
          if (ZZ = null !== (fZ = pZ.getContext("webgl2", yZ)) && void 0 !== fZ ? fZ : pZ.getContext("webgl", yZ), !ZZ) return null;
          const rZ = ZZ.getExtension("WEBGL_debug_renderer_info");
          if (!rZ) return "unknown";
          const NZ = String(null !== (QZ = ZZ.getParameter(rZ.UNMASKED_RENDERER_WEBGL)) && void 0 !== QZ ? QZ : "");
          return "" === NZ ? "unknown" : (0, aZ.l)(String(null !== (sZ = ZZ.getParameter(rZ.UNMASKED_VENDOR_WEBGL)) && void 0 !== sZ ? sZ : ""), NZ)
        } catch {
          return null
        } finally {
          try {
            var pZ, yZ;
            null === (pZ = ZZ) || void 0 === pZ || null === (yZ = pZ.getExtension("WEBGL_lose_context")) || void 0 === yZ || yZ.loseContext()
          } catch {}
        }
      }(), yZ
    }

    function NZ(ZZ) {
      const fZ = (0, sZ.pageOperatingSystem)();
      return null === fZ ? null : function(ZZ, fZ, QZ) {
        const sZ = "software_adapter" === ZZ.reason ? null : ZZ.adapter,
          GZ = null === sZ || "" === sZ.vendor ? null : (0, aZ.h)(sZ.vendor, sZ.architecture);
        return null !== GZ && "other_intel" !== GZ ? GZ : pZ.has(fZ) ? null : QZ()
      }(ZZ, fZ, rZ)
    }
  },
  42293: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      g: () => rZ
    });
    var aZ = QZ(796);
    let sZ = !1;

    function GZ() {
      let ZZ = null;
      try {
        return ZZ = document.createElement("canvas").getContext("webgl2"), null !== ZZ
      } catch {
        return !1
      } finally {
        try {
          var fZ, QZ;
          null === (fZ = ZZ) || void 0 === fZ || null === (QZ = fZ.getExtension("WEBGL_lose_context")) || void 0 === QZ || QZ.loseContext()
        } catch {}
      }
    }

    function pZ() {
      "hidden" === document.visibilityState && (sZ = !1, document.removeEventListener("visibilitychange", pZ))
    }

    function yZ() {
      sZ || "visible" !== document.visibilityState || !(0, aZ.r)() && !GZ() || (sZ = !0, document.addEventListener("visibilitychange", pZ))
    }

    function rZ() {
      return sZ || GZ()
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);