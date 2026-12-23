export const id = 201;
export const ids = [201];
export const modules = {
  44061: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      d: () => yV
    });
    var kV = FV(41465),
      iV = FV(44064),
      lV = FV(5946),
      fV = FV(3151);

    function KV() {
      (0, fV.h)() && (0, kV.n)()
    }

    function yV() {
      (0, lV.l)() && (0, iV.g)()
    }
  },
  44086: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV,
      d: () => dV
    });
    var kV = FV(44090),
      iV = FV(44042),
      lV = FV(6887),
      fV = FV(1021),
      KV = FV(41710),
      yV = FV(44061);
    async function IV(VV, GV) {
      return await Promise.all([(0, lV.k)(void 0, !0), (0, fV.p)()]), (0, yV.c)(), (0, yV.d)(), (0, kV.p)(VV, iV.f, {
        ...GV,
        memoryMaximumBytes: (0, KV.l)()
      })
    }
    async function dV() {
      return await (0, lV.k)(void 0, !0), (0, kV.s)((0, KV.l)())
    }
  },
  44053: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/bloxd_wasm_models_bg.51a9d82519648664ff67.wasm"
  },
  44051: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/bloxd_wasm_workers_bg.6f06a4c8b7c0787e2838.wasm"
  },
  44090: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => gV,
      h: () => OV,
      i: () => TV,
      k: () => RV,
      n: () => qV,
      p: () => eV,
      q: () => YV,
      s: () => oV
    });
    var kV = FV(3374),
      iV = FV(3382),
      lV = FV(41465),
      fV = FV(10381),
      KV = FV(7670),
      yV = FV(44064);
    let IV = null,
      dV = !1;
    const XV = new Map,
      MV = new Map;
    let LV = null;

    function jV(VV) {
      const GV = GV => VV.filter((VV => XV.get(VV)?.state === GV)).length,
        FV = GV("compiled");
      return FV > 0 && FV === VV.length ? "compiled" : FV + GV("compiling") > 0 ? "compiling" : "none"
    }

    function RV() {
      return LV ?? jV([...XV.keys()])
    }

    function eV(VV, GV, FV) {
      if (null === IV) IV = tV(VV, GV, FV?.memoryMaximumBytes);
      else if (function(VV, GV, FV) {
          GV !== VV.build ? console.warn(`Bloxd wasm: ${GV.name} was asked for after ${VV.build.name} started loading, which this thread keeps`) : FV.name !== VV.workers.name && console.warn(`Bloxd wasm: ${FV.name} was asked for workers after ${VV.workers.name}, which this thread keeps`)
        }(IV, VV, GV), IV.recycled && null !== IV.tX.compiled) return IV = wV(IV.build, IV.workers, IV.tX.compiled, FV?.memoryMaximumBytes ?? IV.memoryMaximumBytes), IV.loaded;
      return FV?.reloadFailedDownload && !dV && (0, kV._)() && (dV = !0, IV = tV(IV.build, IV.workers, IV.memoryMaximumBytes)), IV.loaded
    }

    function gV() {
      return null !== IV && !IV.recycled && null !== IV.tX.compiled && "ready" === (0, kV.B)() && (0, kV.k)() === IV.build && "function" === typeof IV.build.bindings.UL
    }

    function YV() {
      return !(null === IV || !gV()) && (IV.build.bindings.UL(), (0, kV.bb)(), MV.clear(), IV = {
        ...IV,
        loaded: (0, iV.k)((VV => {
          VV(!1)
        })),
        recycled: !0
      }, !0)
    }

    function wV(VV, GV, FV, iV) {
      const lV = (0, kV.G)((() => ((0, KV.l)(), MV.clear(), MV.set(VV.name, {
        path: "tX",
        ms: 0
      }), MV.set(GV.name, {
        path: "tX",
        ms: 0
      }), Promise.resolve(FV))), VV, iV);
      return {
        build: VV,
        workers: GV,
        memoryMaximumBytes: iV,
        loaded: lV,
        tX: {
          compiled: FV
        },
        recycled: !1
      }
    }

    function oV(VV) {
      if (null === IV) return (0, iV.k)((VV => {
        VV(!1)
      }));
      if (!IV.recycled && (0, kV.X)()) {
        const {
          build: GV,
          workers: FV,
          tX: kV
        } = IV, iV = VV ?? IV.memoryMaximumBytes;
        IV = null === kV.compiled ? tV(GV, FV, iV) : wV(GV, FV, kV.compiled, iV)
      }
      return IV.loaded
    }

    function OV(VV, GV, FV) {
      if (null !== IV) return (0, iV.g)([]);
      const kV = VV.filter((VV => !XV.has(VV.name))).map((VV => {
        const kV = new AbortController,
          KV = () => {
            dV.downloaded = !1, null !== IV && kV.abort()
          },
          dV = {
            compiled: (0, lV.e)((() => (0, yV.c)(VV, (0, fV.e)(VV.name, "ahead"), {
              priority: GV,
              uG: kV.signal,
              onProgress: FV,
              onDownloaded: () => {
                dV.downloaded = !0
              },
              onRefetch: KV,
              retries: {
                onRetry: KV
              }
            }))),
            cancel: kV,
            downloaded: !1,
            state: "compiling"
          };
        return XV.set(VV.name, dV), (0, iV.k)((GV => {
          (0, iV.x)(dV.compiled, (() => {
            dV.downloaded = !0, dV.state = "compiled", GV()
          }), (FV => {
            dV.state = "failed", kV.signal.aborted || console.warn(`Bloxd wasm: ${VV.name}'s compile ahead of the load failed: the load compiles it afresh`, FV), GV()
          }))
        }))
      }));
      return (0, iV.g)(kV)
    }

    function tV(VV, GV, FV) {
      LV ??= jV(GV.name === VV.name ? [VV.name] : [VV.name, GV.name]);
      const lV = {
          compiled: null
        },
        fV = (0, kV.G)((async () => {
          (0, KV.l)(), MV.clear();
          const FV = AV(VV),
            kV = GV.name === VV.name ? FV : AV(GV);
          for (const {
              cancel: VV
            }
            of XV.values()) VV.abort();
          XV.clear(), await (0, iV.g)([FV, kV]);
          const fV = await FV,
            yV = await kV;
          return (0, KV.l)(), lV.compiled = {
            module: fV,
            workerModule: yV
          }, lV.compiled
        }), VV, FV);
      return {
        build: VV,
        workers: GV,
        memoryMaximumBytes: FV,
        loaded: fV,
        tX: lV,
        recycled: !1
      }
    }

    function qV(VV) {
      return MV.get(VV)
    }

    function AV(VV) {
      let GV = performance.now();
      const FV = XV.get(VV.name);
      XV.delete(VV.name);
      const kV = !0 === FV?.downloaded ? FV : void 0;
      return void 0 !== FV && void 0 === kV && FV.cancel.abort(), (0, iV.k)(((FV, fV) => {
        const KV = (kV, iV) => {
            MV.set(VV.name, {
              path: iV,
              ms: performance.now() - GV
            }), FV(kV)
          },
          yV = () => {
            (0, iV.x)(cV(VV, "load", {}, (() => {
              (0, lV.m)() && (GV = performance.now())
            })), (VV => {
              let {
                module: GV,
                path: FV
              } = VV;
              KV(GV, FV)
            }), fV)
          };
        void 0 === kV ? yV() : (0, iV.x)(kV.compiled, (VV => {
          KV(VV, "ahead")
        }), yV)
      }))
    }
    async function TV(VV, GV) {
      const {
        module: FV
      } = await cV(VV, "optional", {
        retries: GV
      });
      return FV
    }
    async function cV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kV = arguments.length > 3 ? arguments[3] : void 0;
      const iV = () => (kV?.(), (0, yV.d)(VV, (0, fV.e)(VV.name, GV), FV));
      return await ("optional" === GV ? (0, lV.i)(iV) : (0, lV.e)(iV))
    }
  },
  44042: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      f: () => kV
    });
    const kV = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new FV.U(FV(44051))
      }
    };
    const iV = {
      name: "bloxd_wasm_models",
      url: function() {
        return new FV.U(FV(44053))
      }
    }
  },
  41465: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      i: () => IV,
      m: () => dV,
      n: () => lV
    });
    var kV = FV(3382);
    let iV = null;

    function lV() {
      if (null === iV) {
        const VV = (0, kV.k)((VV => {
          VV()
        }));
        iV = {
          core: VV,
          optional: VV
        }
      }
    }

    function fV(VV) {
      return (0, kV.k)((GV => {
        const FV = () => {
          GV()
        };
        (0, kV.x)(VV, FV, FV)
      }))
    }

    function KV(VV, GV) {
      return (0, kV.k)(((FV, iV) => {
        const lV = () => {
          let VV;
          try {
            VV = GV()
          } catch (lV) {
            return void iV(lV)
          }(0, kV.x)(VV, FV, iV)
        };
        (0, kV.x)(VV, lV, lV)
      }))
    }

    function yV(VV) {
      if (null === iV) return VV();
      const GV = KV(iV.core, VV);
      return iV.core = fV(GV), GV
    }

    function IV(VV) {
      if (null === iV) return VV();
      const GV = iV.optional,
        FV = KV((0, kV.k)((VV => {
          const FV = () => {
              VV()
            },
            lV = () => {
              (0, kV.x)((0, kV.k)((VV => {
                const GV = () => {
                  const FV = iV?.core;
                  if (void 0 === FV) return void VV();
                  const lV = () => {
                    iV?.core === FV ? VV() : GV()
                  };
                  (0, kV.x)(FV, lV, lV)
                };
                GV()
              })), FV, FV)
            };
          (0, kV.x)(GV, lV, lV)
        })), VV);
      return iV.optional = fV(FV), FV
    }

    function dV() {
      return null !== iV
    }
  },
  10381: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(3376);
    const iV = {
      bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
      bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
      bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
      bloxd_wasm_models: () => "6d517c05385089173f3e7e89cebc8c80a5ed990f832cb7d613285ad31ddf04af",
      bloxd_wasm_webgpu: () => "dd86d9a58b52af6be52186168e5f8d84e4f5d4c9b30738c8cf405044252256aa",
      bloxd_wasm_webgl: () => "8a4dbf4ae3ed201f118d3d9aa6f57159edc1265c798eb7a90547bfa45eb3786d",
      bloxd_wasm_webgl1: () => "4ff53b493098b0de453f5212531ab3adf5de525d953e812ec89fa29d6edae1b8",
      bloxd_wasm_replay: () => "cca838c5ce731a7a562d205a15913a80ccccd5ee122a7d83ba08cfe22477bd8d",
      bloxd_wasm_recorder: () => "52710b253107c2e3c4152197e18a47747e303d22ec6b8bd73ea7c4867c925438",
      bloxd_wasm_anim: () => "5e70632cea77dc935b1fdbd0a7bea2e9936a05eab563e85d2f758b02d02a00e8",
      bloxd_wasm_textures: () => "dd42de4f978ebe1c59793a92bd314bd2d168de3b7693a43a0cf54a117ca8cc95",
      bloxd_wasm_shader_pack: () => "e8024a29fc9fe6cdf07521d3714cd56f8787d87244a67aedcff14c0cfdfc9464"
    };
    var lV = FV(7670);

    function fV(VV, GV) {
      const FV = Object.prototype.hasOwnProperty.call(iV, VV) ? iV[VV]() : void 0;
      if (void 0 !== FV) return {
        sha256: FV,
        onMismatch: () => {
          (0, lV.k)(VV, GV)
        },
        onReloaded: () => {
          (0, lV.k)(VV, "reload")
        }
      };
      throw new kV.j(`${VV} has no release digest, so this build refuses it`)
    }
  },
  44073: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV,
      g: () => XV,
      k: () => IV,
      m: () => yV
    });
    var kV = FV(3379),
      iV = FV(3376),
      lV = FV(44078);
    const fV = new Map;
    let KV = null;

    function yV(VV) {
      const GV = VV.url();
      fV.set(GV.href, {
        url: GV,
        replace: !0 === fV.get(GV.href)?.replace
      })
    }

    function IV(VV) {
      const GV = VV.url();
      (0, lV.k)(GV), fV.set(GV.href, {
        url: GV,
        replace: !0
      })
    }

    function dV() {
      let VV = 0;
      for (const {
          url: GV,
          replace: FV
        }
        of fV.values())(0, lV.g)(GV, FV) && VV++;
      return {
        due: fV.size - VV,
        filledBefore: VV
      }
    }

    function XV() {
      return KV ??= async function() {
        const VV = {
          downloaded: 0,
          failed: 0
        };
        for (const [FV, {
            url: KV,
            replace: yV
          }] of [...fV])
          if ((0, lV.g)(KV, yV)) fV.delete(FV);
          else {
            try {
              await (0, iV.L)(KV, {
                priority: "low",
                cache: yV ? "reload" : "default",
                keep: !1
              })
            } catch (GV) {
              console.warn(`Bloxd wasm: ${FV} didn't download for the HTTP cache: its next load takes its copy again: ${(0,kV.g)(GV)}`), VV.failed++;
              continue
            }
            fV.delete(FV), (0, lV.r)(KV, yV), VV.downloaded++
          } return VV
      }().finally((() => {
        KV = null
      })), KV
    }
  },
  44078: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV,
      g: () => RV,
      k: () => LV,
      n: () => MV,
      r: () => eV
    });
    const kV = "bloxd-wasmDownloaded",
      iV = "bloxd-wasmFilled",
      lV = 12;

    function fV(VV) {
      return VV.pathname.slice(VV.pathname.lastIndexOf("/") + 1)
    }

    function KV(VV) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const GV = JSON.parse(localStorage.getItem(VV) ?? "[]");
        return Array.isArray(GV) ? GV.filter((VV => "string" === typeof VV)) : []
      } catch (GV) {
        return console.warn(`Bloxd wasm: the record ${VV} could not be read: taking it as empty`, GV), null
      }
    }

    function yV(VV, GV, FV) {
      try {
        localStorage.setItem(VV, JSON.stringify(GV.slice(-lV)))
      } catch (kV) {
        console.warn(`Bloxd wasm: ${FV}`, kV)
      }
    }

    function IV(VV, GV) {
      return VV.filter((VV => VV !== GV))
    }

    function dV(VV, GV, FV) {
      const kV = KV(VV);
      null !== kV && yV(VV, [...IV(kV, GV), GV], FV)
    }

    function XV(VV) {
      return function(VV, GV) {
        return KV(VV)?.includes(fV(GV)) ?? !1
      }(kV, VV)
    }

    function MV(VV) {
      dV(kV, fV(VV), `${fV(VV)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function LV(VV) {
      const GV = KV(kV),
        FV = fV(VV);
      !0 === GV?.includes(FV) && yV(kV, IV(GV, FV), `${FV} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function jV(VV, GV) {
      return GV ? `${fV(VV)}#replace` : fV(VV)
    }

    function RV(VV, GV) {
      return KV(iV)?.includes(jV(VV, GV)) ?? !1
    }

    function eV(VV, GV) {
      dV(iV, jV(VV, GV), `${fV(VV)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), MV(VV)
    }
  },
  44064: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => uV,
      c: () => vV,
      f: () => rV,
      g: () => UV
    });
    var kV = FV(3379),
      iV = FV(3376),
      lV = FV(3382),
      fV = FV(44073),
      KV = FV(44078),
      yV = FV(7670);
    const IV = Reflect.apply,
      dV = "undefined" === typeof Worker ? void 0 : Worker,
      XV = dV?.prototype.postMessage,
      MV = dV?.prototype.terminate,
      LV = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      jV = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      RV = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      eV = function() {
        try {
          return (0, yV.e)(dV, "Worker", !0) && (0, yV.e)(XV, "postMessage") && (0, yV.e)(MV, "terminate") && (0, yV.e)(RV, "buffer") && void 0 !== LV && void 0 !== jV
        } catch {
          return !1
        }
      }();
    let gV = !1;

    function YV() {
      return eV && !gV
    }
    class wV {
      worker = null;
      failed = !1;
      constructor() {
        if (YV()) try {
          this.worker = OV(), IV(LV, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const VV = this.worker;
        if (this.worker = null, null !== VV && this.failed) throw IV(MV, VV, []), new Error("it did not run");
        return VV
      }
      stop() {
        const VV = this.worker;
        this.worker = null, null !== VV && IV(MV, VV, [])
      }
    }
    class oV {
      decoded;
      worker;
      reject;
      constructor(VV, GV, FV, fV, KV) {
        try {
          this.worker = KV?.take() ?? OV()
        } catch (dV) {
          throw gV = !0, new Error(`The zstd decoder's worker did not start: ${(0,kV.g)(dV)}`)
        }
        const yV = this.worker;
        this.decoded = (0, lV.k)(((GV, lV) => {
          this.reject = lV;
          const KV = (VV, GV) => {
            IV(LV, yV, [VV, GV])
          };
          KV("message", (VV => {
            fV();
            try {
              const lV = IV(jV, VV, []);
              if (!0 === lV) GV();
              else {
                if ("string" === typeof lV) throw lV.startsWith(kV.c) && (gV = !0), new Error(lV);
                FV(lV, IV(iV.w, lV, []))
              }
            } catch (dV) {
              lV(dV)
            }
          })), KV("error", (() => {
            gV = !0, lV(new Error("The zstd decoder's worker did not run"))
          })), KV("messageerror", (() => {
            lV(new Error(`${VV}'s decoder sent a piece that could not be read`))
          }))
        })), (0, iV.W)(this.decoded), IV(XV, yV, [
          [VV, GV]
        ])
      }
      push(VV) {
        IV(XV, this.worker, [VV, [IV(RV, VV, [])]])
      }
      end() {
        IV(XV, this.worker, [null])
      }
      markWorkerFailed() {
        gV = !0
      }
      fail(VV) {
        this.reject(VV), this.terminate()
      }
      terminate() {
        IV(MV, this.worker, [])
      }
    }

    function OV() {
      if (globalThis.Worker !== dV) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(FV.p + FV.u(93), FV.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const tV = Reflect.apply,
      qV = ArrayBuffer,
      AV = "undefined" === typeof Response ? void 0 : Response,
      TV = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      cV = function() {
        let VV;
        void 0 !== TV && new TV({
          __proto__: null,
          start(GV) {
            const {
              enqueue: FV,
              close: kV,
              error: iV
            } = Object.getPrototypeOf(GV);
            VV = {
              enqueue: FV,
              close: kV,
              error: iV
            }
          }
        }, {
          __proto__: null
        });
        return VV
      }(),
      pV = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== cV && (0, yV.e)(AV, "Response", !0) && (0, yV.e)(TV, "ReadableStream", !0) && (0, yV.e)(cV.enqueue, "enqueue") && (0, yV.e)(cV.close, "close") && (0, yV.e)(cV.error, "error") && (0, yV.e)(iV.Z, "body") && (0, yV.e)(iV.Q, "getReader") && (0, yV.e)(iV.Y, "read")
        } catch {
          return !1
        }
      }();
    async function aV(VV, GV, FV, fV, KV, yV, IV) {
      const dV = new qV(GV),
        {
          controller: XV,
          compiled: MV
        } = function(VV) {
          try {
            let VV;
            const GV = new TV({
                __proto__: null,
                start(GV) {
                  VV = GV
                }
              }, {
                __proto__: null
              }),
              FV = new AV(GV, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: VV,
              compiled: (0, iV.W)((0, iV.B)((0, iV.cb)(FV)))
            }
          } catch (GV) {
            throw new Error(`${VV} could not be streamed into a compile: ${(0,kV.g)(GV)}`)
          }
        }(VV),
        {
          enqueue: LV,
          close: jV,
          error: RV
        } = cV,
        eV = VV => {
          try {
            tV(RV, XV, [VV])
          } catch {}
        };
      let gV = 0;
      const YV = (FV, kV) => {
        if (gV + kV > GV) throw new Error(`${VV} decoded past its module's ${GV} bytes`);
        tV(iV.$, new iV.q(dV), [new iV.q(FV), gV]);
        try {
          tV(LV, XV, [new iV.q(dV, gV, kV)])
        } catch {}
        gV += kV
      };
      let wV, OV;
      try {
        wV = new oV(VV, GV, YV, fV, IV)
      } catch (DV) {
        throw eV(DV), DV
      }
      const pV = VV => {
        wV.fail(VV), void 0 !== OV && BV(OV)
      };
      let aV = !1;
      FV.addEventListener("abort", (() => {
        aV && wV.markWorkerFailed(), pV(new Error(`${VV} stalled`))
      }), {
        once: !0
      }), (0, lV.x)(MV, (() => {}), pV);
      try {
        let yV;
        try {
          yV = await fetch(VV, {
            signal: FV
          })
        } catch (DV) {
          throw new Error(`Fetching ${VV} failed: ${(0,kV.g)(DV)}`)
        }
        const {
          ok: IV,
          status: dV,
          body: XV
        } = function(VV, GV) {
          try {
            const {
              ok: VV,
              status: FV
            } = GV;
            return {
              ok: VV,
              status: FV,
              body: tV(iV.Z, GV, [])
            }
          } catch {
            throw new Error(`${VV} came in a response a page script made`)
          }
        }(VV, yV);
        if (!IV) throw new Error(`Fetching ${VV} failed: HTTP ${dV}`);
        fV();
        const MV = tV(iV.Q, XV, []);
        OV = MV;
        const LV = () => {
          BV(MV)
        };
        for ((0, lV.x)(wV.decoded, LV, LV);;) {
          let GV;
          try {
            GV = await tV(iV.Y, MV, [])
          } catch (DV) {
            throw new Error(`Downloading ${VV} failed: ${(0,kV.g)(DV)}`)
          }
          if (GV.done) break;
          fV(), wV.push(GV.value)
        }
        if (aV = !0, wV.end(), await wV.decoded, KV(), gV !== GV) throw new Error(`${VV} ended before its module did`)
      } catch (DV) {
        throw eV(DV), pV(DV), DV
      }
      wV.terminate();
      try {
        tV(jV, XV, [])
      } catch {}
      const mV = await MV;
      return void 0 !== yV && await (0, iV.A)(VV, new iV.q(dV), {
        sha256: yV.sha256,
        onMismatch: () => {}
      }), mV
    }

    function BV(VV) {
      try {
        (0, iV.W)(VV.cancel())
      } catch {}
    }
    const mV = ".zst.bin",
      DV = 1e3;
    let CV = !1;

    function UV() {
      CV = !0
    }
    let JV = null;

    function EV(VV) {
      return JV ??= function() {
        const VV = new Map,
          GV = "bloxd_wasm_webgpu:6383019,bloxd_wasm_webgl:6893413,bloxd_wasm_webgl1:5569024,bloxd_wasm_workers:513989,bloxd_wasm_models:481206,bloxd_wasm_client:4090058";
        for (const FV of GV?.split(",") ?? []) {
          const [GV = "", kV] = FV.split(":"), iV = Number(kV);
          Number.isInteger(iV) && iV > 0 && VV.set(GV, iV)
        }
        return VV
      }(), JV.get(VV)
    }
    async function uV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const yV = EV(VV.name);
      if (void 0 === yV) return WV(await vV(VV, GV, FV), "cold-wasm");
      const IV = pV && !CV ? new wV : null;
      let dV;
      try {
        if ((0, KV.d)(VV.url()) && await async function(VV) {
            const GV = new AbortController;
            let FV;
            const kV = (0, lV.k)((VV => {
              FV = setTimeout((() => {
                GV.abort(), VV(null)
              }), DV)
            }));
            try {
              const FV = fetch(VV.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: GV.signal
                }),
                fV = await (0, lV.t)([FV, kV]);
              return !!fV?.ok && ((0, iV.W)(fV.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(FV)
            }
          }(VV.url())) return IV?.stop(), await async function(VV, GV, FV, iV) {
          let lV = !1;
          const KV = FV && {
            sha256: FV.sha256,
            onMismatch: () => {
              lV = !0
            }
          };
          try {
            return WV(await vV(VV, KV, {
              ...iV,
              reloadOnMismatch: !1
            }), "warm")
          } catch (yV) {
            const KV = await SV(VV, GV, FV, null);
            if (null === KV) {
              if (!lV) throw yV;
              console.warn(`${(0,kV.g)(yV)}: downloading it again past the HTTP cache`);
              const GV = await vV(VV, FV, {
                ...iV,
                reload: !0
              });
              return FV?.onReloaded?.(), WV(GV, "warm-reloaded")
            }
            return console.warn(`${VV.url().href} from the HTTP cache failed: ${(0,kV.g)(yV)}: loaded its copy instead`), (0, fV.k)(VV), WV(KV, lV ? "warm-refused" : "warm-broken")
          }
        }(VV, yV, GV, FV);
        dV = await SV(VV, yV, GV, IV)
      } finally {
        IV?.stop()
      }
      return null !== dV ? ((0, fV.m)(VV), WV(dV, "cold-worker")) : WV(await vV(VV, GV, FV), "cold-wasm")
    }
    async function rV(VV) {
      const GV = VV.url(),
        FV = void 0 !== EV(VV.name);
      FV && (0, KV.d)(GV) || await (0, iV.L)((FV ? ZV(VV) : null) ?? GV, {
        priority: "low",
        keep: !1
      })
    }

    function ZV(VV) {
      return !CV && pV && YV() ? `${VV.url().href}${mV}` : null
    }

    function WV(VV, GV) {
      return {
        __proto__: null,
        module: VV,
        path: GV
      }
    }

    function vV(VV, GV, FV) {
      return void 0 === EV(VV.name) ? (0, iV.I)(VV.url(), GV, FV) : (0, iV.I)(VV.url(), GV, {
        ...FV,
        hideThen: !0,
        onDownloaded: () => {
          (0, KV.n)(VV.url()), FV.onDownloaded?.()
        }
      })
    }
    async function SV(VV, GV, FV, lV) {
      const fV = ZV(VV);
      if (null === fV) return null;
      try {
        return await (0, iV.ab)(fV, ((VV, kV, iV) => aV(fV, GV, VV, kV, iV, FV, lV)))
      } catch (KV) {
        return console.warn(`${(0,kV.g)(KV)}: loading ${VV.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);