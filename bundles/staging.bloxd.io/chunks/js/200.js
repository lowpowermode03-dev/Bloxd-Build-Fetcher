export const id = 200;
export const ids = [200];
export const modules = {
  44017: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      c: () => fI
    });
    var AI = eI(41455),
      XI = eI(44019),
      aI = eI(5801),
      KI = eI(3058);

    function SI() {
      (0, KI.k)() && (0, AI.l)()
    }

    function fI() {
      (0, aI.i)() && (0, XI.h)()
    }
  },
  44033: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI,
      f: () => uI
    });
    var AI = eI(44036),
      XI = eI(43999),
      aI = eI(6699),
      KI = eI(977),
      SI = eI(41708),
      fI = eI(44017);
    async function GI(II, LI) {
      return await Promise.all([(0, aI.i)(void 0, !0), (0, KI.i)()]), (0, fI.b)(), (0, fI.c)(), (0, AI.l)(II, XI.h, {
        ...LI,
        memoryMaximumBytes: (0, SI.q)()
      })
    }
    async function uI() {
      return await (0, aI.i)(void 0, !0), (0, AI.s)((0, SI.q)())
    }
  },
  44008: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bloxd_wasm_models_bg.36951db0017d361d559a.wasm"
  },
  44005: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bloxd_wasm_workers_bg.6aba240116b2e491598a.wasm"
  },
  44036: (II, LI, eI) => {
    eI.d(LI, {
      c: () => BI,
      g: () => dI,
      h: () => UI,
      i: () => cI,
      j: () => wI,
      l: () => JI,
      o: () => hI,
      s: () => zI
    });
    var AI = eI(3261),
      XI = eI(3275),
      aI = eI(41455),
      KI = eI(10110),
      SI = eI(7475),
      fI = eI(44019);
    let GI = null,
      uI = !1;
    const yI = new Map,
      TI = new Map;
    let HI = null;

    function vI(II) {
      const LI = LI => II.filter((II => yI.get(II)?.state === LI)).length,
        eI = LI("compiled");
      return eI > 0 && eI === II.length ? "compiled" : eI + LI("compiling") > 0 ? "compiling" : "none"
    }

    function cI() {
      return HI ?? vI([...yI.keys()])
    }

    function JI(II, LI, eI) {
      if (null === GI) GI = CI(II, LI, eI?.memoryMaximumBytes);
      else if (function(II, LI, eI) {
          LI !== II.build ? console.warn(`Bloxd wasm: ${LI.name} was asked for after ${II.build.name} started loading, which this thread keeps`) : eI.name !== II.workers.name && console.warn(`Bloxd wasm: ${eI.name} was asked for workers after ${II.workers.name}, which this thread keeps`)
        }(GI, II, LI), GI.recycled && null !== GI.my.compiled) return GI = pI(GI.build, GI.workers, GI.my.compiled, eI?.memoryMaximumBytes ?? GI.memoryMaximumBytes), GI.loaded;
      return eI?.reloadFailedDownload && !uI && (0, AI.M)() && (uI = !0, GI = CI(GI.build, GI.workers, GI.memoryMaximumBytes)), GI.loaded
    }

    function BI() {
      return null !== GI && !GI.recycled && null !== GI.my.compiled && "ready" === (0, AI.t)() && (0, AI.g)() === GI.build && "function" === typeof GI.build.bindings.dH
    }

    function hI() {
      return !(null === GI || !BI()) && (GI.build.bindings.dH(), (0, AI.Q)(), TI.clear(), GI = {
        ...GI,
        loaded: (0, XI.e)((II => {
          II(!1)
        })),
        recycled: !0
      }, !0)
    }

    function pI(II, LI, eI, XI) {
      const aI = (0, AI.x)((() => ((0, SI.s)(), TI.clear(), TI.set(II.name, {
        path: "my",
        ms: 0
      }), TI.set(LI.name, {
        path: "my",
        ms: 0
      }), Promise.resolve(eI))), II, XI);
      return {
        build: II,
        workers: LI,
        memoryMaximumBytes: XI,
        loaded: aI,
        my: {
          compiled: eI
        },
        recycled: !1
      }
    }

    function zI(II) {
      if (null === GI) return (0, XI.e)((II => {
        II(!1)
      }));
      if (!GI.recycled && (0, AI.L)()) {
        const {
          build: LI,
          workers: eI,
          my: AI
        } = GI, XI = II ?? GI.memoryMaximumBytes;
        GI = null === AI.compiled ? CI(LI, eI, XI) : pI(LI, eI, AI.compiled, XI)
      }
      return GI.loaded
    }

    function dI(II, LI, eI) {
      if (null !== GI) return (0, XI.d)([]);
      const AI = II.filter((II => !yI.has(II.name))).map((II => {
        const AI = new AbortController,
          SI = () => {
            uI.downloaded = !1, null !== GI && AI.abort()
          },
          uI = {
            compiled: (0, aI.e)((() => (0, fI.d)(II, (0, KI.b)(II.name, "ahead"), {
              priority: LI,
              VL: AI.signal,
              onProgress: eI,
              onDownloaded: () => {
                uI.downloaded = !0
              },
              onRefetch: SI,
              retries: {
                onRetry: SI
              }
            }))),
            cancel: AI,
            downloaded: !1,
            state: "compiling"
          };
        return yI.set(II.name, uI), (0, XI.e)((LI => {
          (0, XI.n)(uI.compiled, (() => {
            uI.downloaded = !0, uI.state = "compiled", LI()
          }), (eI => {
            uI.state = "failed", AI.signal.aborted || console.warn(`Bloxd wasm: ${II.name}'s compile ahead of the load failed: the load compiles it afresh`, eI), LI()
          }))
        }))
      }));
      return (0, XI.d)(AI)
    }

    function CI(II, LI, eI) {
      HI ??= vI(LI.name === II.name ? [II.name] : [II.name, LI.name]);
      const aI = {
          compiled: null
        },
        KI = (0, AI.x)((async () => {
          (0, SI.s)(), TI.clear();
          const eI = mI(II),
            AI = LI.name === II.name ? eI : mI(LI);
          for (const {
              cancel: II
            }
            of yI.values()) II.abort();
          yI.clear(), await (0, XI.d)([eI, AI]);
          const KI = await eI,
            fI = await AI;
          return (0, SI.s)(), aI.compiled = {
            module: KI,
            workerModule: fI
          }, aI.compiled
        }), II, eI);
      return {
        build: II,
        workers: LI,
        memoryMaximumBytes: eI,
        loaded: KI,
        my: aI,
        recycled: !1
      }
    }

    function wI(II) {
      return TI.get(II)
    }

    function mI(II) {
      let LI = performance.now();
      const eI = yI.get(II.name);
      yI.delete(II.name);
      const AI = !0 === eI?.downloaded ? eI : void 0;
      return void 0 !== eI && void 0 === AI && eI.cancel.abort(), (0, XI.e)(((eI, KI) => {
        const SI = (AI, XI) => {
            TI.set(II.name, {
              path: XI,
              ms: performance.now() - LI
            }), eI(AI)
          },
          fI = () => {
            (0, XI.n)(sI(II, "load", {}, (() => {
              (0, aI.j)() && (LI = performance.now())
            })), (II => {
              let {
                module: LI,
                path: eI
              } = II;
              SI(LI, eI)
            }), KI)
          };
        void 0 === AI ? fI() : (0, XI.n)(AI.compiled, (II => {
          SI(II, "ahead")
        }), fI)
      }))
    }
    async function UI(II, LI) {
      const {
        module: eI
      } = await sI(II, "optional", {
        retries: LI
      });
      return eI
    }
    async function sI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        AI = arguments.length > 3 ? arguments[3] : void 0;
      const XI = () => (AI?.(), (0, fI.e)(II, (0, KI.b)(II.name, LI), eI));
      return await ("optional" === LI ? (0, aI.h)(XI) : (0, aI.e)(XI))
    }
  },
  43999: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      h: () => AI
    });
    const AI = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new eI.U(eI(44005))
      }
    };
    const XI = {
      name: "bloxd_wasm_models",
      url: function() {
        return new eI.U(eI(44008))
      }
    }
  },
  41455: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      h: () => GI,
      j: () => uI,
      l: () => aI
    });
    var AI = eI(3275);
    let XI = null;

    function aI() {
      if (null === XI) {
        const II = (0, AI.e)((II => {
          II()
        }));
        XI = {
          core: II,
          optional: II
        }
      }
    }

    function KI(II) {
      return (0, AI.e)((LI => {
        const eI = () => {
          LI()
        };
        (0, AI.n)(II, eI, eI)
      }))
    }

    function SI(II, LI) {
      return (0, AI.e)(((eI, XI) => {
        const aI = () => {
          let II;
          try {
            II = LI()
          } catch (aI) {
            return void XI(aI)
          }(0, AI.n)(II, eI, XI)
        };
        (0, AI.n)(II, aI, aI)
      }))
    }

    function fI(II) {
      if (null === XI) return II();
      const LI = SI(XI.core, II);
      return XI.core = KI(LI), LI
    }

    function GI(II) {
      if (null === XI) return II();
      const LI = XI.optional,
        eI = SI((0, AI.e)((II => {
          const eI = () => {
              II()
            },
            aI = () => {
              (0, AI.n)((0, AI.e)((II => {
                const LI = () => {
                  const eI = XI?.core;
                  if (void 0 === eI) return void II();
                  const aI = () => {
                    XI?.core === eI ? II() : LI()
                  };
                  (0, AI.n)(eI, aI, aI)
                };
                LI()
              })), eI, eI)
            };
          (0, AI.n)(LI, aI, aI)
        })), II);
      return XI.optional = KI(eI), eI
    }

    function uI() {
      return null !== XI
    }
  },
  10110: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(3263);
    const XI = {
      bloxd_wasm: () => "41ae748d997eb95d68b16644fe095d771e5af79406b90bcfbe0c7739217aadea",
      bloxd_wasm_client: () => "4f05507a3163c9064c5390a99f1eed9c8e3ed6cad54e97c8366cbe58ef8eefc7",
      bloxd_wasm_workers: () => "216cb6ea49d65edf1573b2acb70e83ac98f4893ec6d868f83766d49b97b514bc",
      bloxd_wasm_models: () => "ce3f20827477061bd38e91919f31f69ddf5f63954c1bb5a71862be113d24ca48",
      bloxd_wasm_webgpu: () => "215b9fce81f96f024a3e02e474d85a82191dc3d53b0a04c05587d30973d69c5e",
      bloxd_wasm_webgl: () => "aa9b1155bcfef1821d46a4c5ed09c54531e8ce0f35fa697681ac06e0069e9498",
      bloxd_wasm_webgl1: () => "1d97cb9a46c78d80f3988de9e33db874bbd2f7cd537f2b9410e45296355854e4",
      bloxd_wasm_replay: () => "d5a85dd719e2785bcaba0f10922dd299af9daf6a6b09b2f1bb256d398ae4063b",
      bloxd_wasm_recorder: () => "9d99761186d18cc043e759de6804b6dc855cb707add0965578ad185706893632",
      bloxd_wasm_anim: () => "6f849d9c182c0faa0be396880417f5e7c4a2bfce458771d023d8e2f35abddcd6",
      bloxd_wasm_textures: () => "b6a16d90710ed98f0b18fdc4649b0217140e4edf8c7ece8b5e55185a590f7024",
      bloxd_wasm_shader_pack: () => "80947b7b0efa3c4d5c4968979c77c82288f6c3c1804f29e66d000b365e44bb13"
    };
    var aI = eI(7475);

    function KI(II, LI) {
      const eI = Object.prototype.hasOwnProperty.call(XI, II) ? XI[II]() : void 0;
      if (void 0 !== eI) return {
        sha256: eI,
        onMismatch: () => {
          (0, aI.o)(II, LI)
        },
        onReloaded: () => {
          (0, aI.o)(II, "reload")
        }
      };
      throw new AI.j(`${II} has no release digest, so this build refuses it`)
    }
  },
  44028: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      d: () => yI,
      f: () => GI,
      g: () => fI
    });
    var AI = eI(3272),
      XI = eI(3263),
      aI = eI(44030);
    const KI = new Map;
    let SI = null;

    function fI(II) {
      const LI = II.url();
      KI.set(LI.href, {
        url: LI,
        replace: !0 === KI.get(LI.href)?.replace
      })
    }

    function GI(II) {
      const LI = II.url();
      (0, aI.h)(LI), KI.set(LI.href, {
        url: LI,
        replace: !0
      })
    }

    function uI() {
      let II = 0;
      for (const {
          url: LI,
          replace: eI
        }
        of KI.values())(0, aI.f)(LI, eI) && II++;
      return {
        due: KI.size - II,
        filledBefore: II
      }
    }

    function yI() {
      return SI ??= async function() {
        const II = {
          downloaded: 0,
          failed: 0
        };
        for (const [eI, {
            url: SI,
            replace: fI
          }] of [...KI])
          if ((0, aI.f)(SI, fI)) KI.delete(eI);
          else {
            try {
              await (0, XI.A)(SI, {
                priority: "low",
                cache: fI ? "reload" : "default",
                keep: !1
              })
            } catch (LI) {
              console.warn(`Bloxd wasm: ${eI} didn't download for the HTTP cache: its next load takes its copy again: ${(0,AI.h)(LI)}`), II.failed++;
              continue
            }
            KI.delete(eI), (0, aI.l)(SI, fI), II.downloaded++
          } return II
      }().finally((() => {
        SI = null
      })), SI
    }
  },
  44030: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      f: () => cI,
      h: () => HI,
      k: () => TI,
      l: () => JI
    });
    const AI = "bloxd-wasmDownloaded",
      XI = "bloxd-wasmFilled",
      aI = 12;

    function KI(II) {
      return II.pathname.slice(II.pathname.lastIndexOf("/") + 1)
    }

    function SI(II) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const LI = JSON.parse(localStorage.getItem(II) ?? "[]");
        return Array.isArray(LI) ? LI.filter((II => "string" === typeof II)) : []
      } catch (LI) {
        return console.warn(`Bloxd wasm: the record ${II} could not be read: taking it as empty`, LI), null
      }
    }

    function fI(II, LI, eI) {
      try {
        localStorage.setItem(II, JSON.stringify(LI.slice(-aI)))
      } catch (AI) {
        console.warn(`Bloxd wasm: ${eI}`, AI)
      }
    }

    function GI(II, LI) {
      return II.filter((II => II !== LI))
    }

    function uI(II, LI, eI) {
      const AI = SI(II);
      null !== AI && fI(II, [...GI(AI, LI), LI], eI)
    }

    function yI(II) {
      return function(II, LI) {
        return SI(II)?.includes(KI(LI)) ?? !1
      }(AI, II)
    }

    function TI(II) {
      uI(AI, KI(II), `${KI(II)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function HI(II) {
      const LI = SI(AI),
        eI = KI(II);
      !0 === LI?.includes(eI) && fI(AI, GI(LI, eI), `${eI} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function vI(II, LI) {
      return LI ? `${KI(II)}#replace` : KI(II)
    }

    function cI(II, LI) {
      return SI(XI)?.includes(vI(II, LI)) ?? !1
    }

    function JI(II, LI) {
      uI(XI, vI(II, LI), `${KI(II)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), TI(II)
    }
  },
  44019: (II, LI, eI) => {
    eI.d(LI, {
      e: () => jI,
      d: () => EI,
      g: () => QI,
      h: () => MI
    });
    var AI = eI(3272),
      XI = eI(3263),
      aI = eI(3275),
      KI = eI(44028),
      SI = eI(44030),
      fI = eI(7475);
    const GI = Reflect.apply,
      uI = "undefined" === typeof Worker ? void 0 : Worker,
      yI = uI?.prototype.postMessage,
      TI = uI?.prototype.terminate,
      HI = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      vI = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      cI = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      JI = function() {
        try {
          return (0, fI.f)(uI, "Worker", !0) && (0, fI.f)(yI, "postMessage") && (0, fI.f)(TI, "terminate") && (0, fI.f)(cI, "buffer") && void 0 !== HI && void 0 !== vI
        } catch {
          return !1
        }
      }();
    let BI = !1;

    function hI() {
      return JI && !BI
    }
    class pI {
      worker = null;
      failed = !1;
      constructor() {
        if (hI()) try {
          this.worker = dI(), GI(HI, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const II = this.worker;
        if (this.worker = null, null !== II && this.failed) throw GI(TI, II, []), new Error("it did not run");
        return II
      }
      stop() {
        const II = this.worker;
        this.worker = null, null !== II && GI(TI, II, [])
      }
    }
    class zI {
      decoded;
      worker;
      reject;
      constructor(II, LI, eI, KI, SI) {
        try {
          this.worker = SI?.take() ?? dI()
        } catch (uI) {
          throw BI = !0, new Error(`The zstd decoder's worker did not start: ${(0,AI.h)(uI)}`)
        }
        const fI = this.worker;
        this.decoded = (0, aI.e)(((LI, aI) => {
          this.reject = aI;
          const SI = (II, LI) => {
            GI(HI, fI, [II, LI])
          };
          SI("message", (II => {
            KI();
            try {
              const aI = GI(vI, II, []);
              if (!0 === aI) LI();
              else {
                if ("string" === typeof aI) throw aI.startsWith(AI.e) && (BI = !0), new Error(aI);
                eI(aI, GI(XI.r, aI, []))
              }
            } catch (uI) {
              aI(uI)
            }
          })), SI("error", (() => {
            BI = !0, aI(new Error("The zstd decoder's worker did not run"))
          })), SI("messageerror", (() => {
            aI(new Error(`${II}'s decoder sent a piece that could not be read`))
          }))
        })), (0, XI.M)(this.decoded), GI(yI, fI, [
          [II, LI]
        ])
      }
      push(II) {
        GI(yI, this.worker, [II, [GI(cI, II, [])]])
      }
      end() {
        GI(yI, this.worker, [null])
      }
      markWorkerFailed() {
        BI = !0
      }
      fail(II) {
        this.reject(II), this.terminate()
      }
      terminate() {
        GI(TI, this.worker, [])
      }
    }

    function dI() {
      if (globalThis.Worker !== uI) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(eI.p + eI.u(93), eI.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const CI = Reflect.apply,
      wI = ArrayBuffer,
      mI = "undefined" === typeof Response ? void 0 : Response,
      UI = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      sI = function() {
        let II;
        void 0 !== UI && new UI({
          __proto__: null,
          start(LI) {
            const {
              enqueue: eI,
              close: AI,
              error: XI
            } = Object.getPrototypeOf(LI);
            II = {
              enqueue: eI,
              close: AI,
              error: XI
            }
          }
        }, {
          __proto__: null
        });
        return II
      }(),
      WI = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== sI && (0, fI.f)(mI, "Response", !0) && (0, fI.f)(UI, "ReadableStream", !0) && (0, fI.f)(sI.enqueue, "enqueue") && (0, fI.f)(sI.close, "close") && (0, fI.f)(sI.error, "error") && (0, fI.f)(XI.P, "body") && (0, fI.f)(XI.E, "getReader") && (0, fI.f)(XI.O, "read")
        } catch {
          return !1
        }
      }();
    async function FI(II, LI, eI, KI, SI, fI, GI) {
      const uI = new wI(LI),
        {
          controller: yI,
          compiled: TI
        } = function(II) {
          try {
            let II;
            const LI = new UI({
                __proto__: null,
                start(LI) {
                  II = LI
                }
              }, {
                __proto__: null
              }),
              eI = new mI(LI, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: II,
              compiled: (0, XI.M)((0, XI.v)((0, XI.X)(eI)))
            }
          } catch (LI) {
            throw new Error(`${II} could not be streamed into a compile: ${(0,AI.h)(LI)}`)
          }
        }(II),
        {
          enqueue: HI,
          close: vI,
          error: cI
        } = sI,
        JI = II => {
          try {
            CI(cI, yI, [II])
          } catch {}
        };
      let BI = 0;
      const hI = (eI, AI) => {
        if (BI + AI > LI) throw new Error(`${II} decoded past its module's ${LI} bytes`);
        CI(XI.S, new XI.n(uI), [new XI.n(eI), BI]);
        try {
          CI(HI, yI, [new XI.n(uI, BI, AI)])
        } catch {}
        BI += AI
      };
      let pI, dI;
      try {
        pI = new zI(II, LI, hI, KI, GI)
      } catch (DI) {
        throw JI(DI), DI
      }
      const WI = II => {
        pI.fail(II), void 0 !== dI && lI(dI)
      };
      let FI = !1;
      eI.addEventListener("abort", (() => {
        FI && pI.markWorkerFailed(), WI(new Error(`${II} stalled`))
      }), {
        once: !0
      }), (0, aI.n)(TI, (() => {}), WI);
      try {
        let fI;
        try {
          fI = await fetch(II, {
            signal: eI
          })
        } catch (DI) {
          throw new Error(`Fetching ${II} failed: ${(0,AI.h)(DI)}`)
        }
        const {
          ok: GI,
          status: uI,
          body: yI
        } = function(II, LI) {
          try {
            const {
              ok: II,
              status: eI
            } = LI;
            return {
              ok: II,
              status: eI,
              body: CI(XI.P, LI, [])
            }
          } catch {
            throw new Error(`${II} came in a response a page script made`)
          }
        }(II, fI);
        if (!GI) throw new Error(`Fetching ${II} failed: HTTP ${uI}`);
        KI();
        const TI = CI(XI.E, yI, []);
        dI = TI;
        const HI = () => {
          lI(TI)
        };
        for ((0, aI.n)(pI.decoded, HI, HI);;) {
          let LI;
          try {
            LI = await CI(XI.O, TI, [])
          } catch (DI) {
            throw new Error(`Downloading ${II} failed: ${(0,AI.h)(DI)}`)
          }
          if (LI.done) break;
          KI(), pI.push(LI.value)
        }
        if (FI = !0, pI.end(), await pI.decoded, SI(), BI !== LI) throw new Error(`${II} ended before its module did`)
      } catch (DI) {
        throw JI(DI), WI(DI), DI
      }
      pI.terminate();
      try {
        CI(vI, yI, [])
      } catch {}
      const nI = await TI;
      return void 0 !== fI && await (0, XI.u)(II, new XI.n(uI), {
        sha256: fI.sha256,
        onMismatch: () => {}
      }), nI
    }

    function lI(II) {
      try {
        (0, XI.M)(II.cancel())
      } catch {}
    }
    const nI = ".zst.bin",
      DI = 1e3;
    let OI = !1;

    function MI() {
      OI = !0
    }
    let NI = null;

    function ZI(II) {
      return NI ??= function() {
        const II = new Map,
          LI = "bloxd_wasm_webgpu:6311978,bloxd_wasm_webgl:6835000,bloxd_wasm_webgl1:5510730,bloxd_wasm_workers:506922,bloxd_wasm_models:479877,bloxd_wasm_client:4032678";
        for (const eI of LI?.split(",") ?? []) {
          const [LI = "", AI] = eI.split(":"), XI = Number(AI);
          Number.isInteger(XI) && XI > 0 && II.set(LI, XI)
        }
        return II
      }(), NI.get(II)
    }
    async function jI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const fI = ZI(II.name);
      if (void 0 === fI) return VI(await EI(II, LI, eI), "cold-wasm");
      const GI = WI && !OI ? new pI : null;
      let uI;
      try {
        if ((0, SI.e)(II.url()) && await async function(II) {
            const LI = new AbortController;
            let eI;
            const AI = (0, aI.e)((II => {
              eI = setTimeout((() => {
                LI.abort(), II(null)
              }), DI)
            }));
            try {
              const eI = fetch(II.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: LI.signal
                }),
                KI = await (0, aI.l)([eI, AI]);
              return !!KI?.ok && ((0, XI.M)(KI.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(eI)
            }
          }(II.url())) return GI?.stop(), await async function(II, LI, eI, XI) {
          let aI = !1;
          const SI = eI && {
            sha256: eI.sha256,
            onMismatch: () => {
              aI = !0
            }
          };
          try {
            return VI(await EI(II, SI, {
              ...XI,
              reloadOnMismatch: !1
            }), "warm")
          } catch (fI) {
            const SI = await xI(II, LI, eI, null);
            if (null === SI) {
              if (!aI) throw fI;
              console.warn(`${(0,AI.h)(fI)}: downloading it again past the HTTP cache`);
              const LI = await EI(II, eI, {
                ...XI,
                reload: !0
              });
              return eI?.onReloaded?.(), VI(LI, "warm-reloaded")
            }
            return console.warn(`${II.url().href} from the HTTP cache failed: ${(0,AI.h)(fI)}: loaded its copy instead`), (0, KI.f)(II), VI(SI, aI ? "warm-refused" : "warm-broken")
          }
        }(II, fI, LI, eI);
        uI = await xI(II, fI, LI, GI)
      } finally {
        GI?.stop()
      }
      return null !== uI ? ((0, KI.g)(II), VI(uI, "cold-worker")) : VI(await EI(II, LI, eI), "cold-wasm")
    }
    async function QI(II) {
      const LI = II.url(),
        eI = void 0 !== ZI(II.name);
      eI && (0, SI.e)(LI) || await (0, XI.A)((eI ? iI(II) : null) ?? LI, {
        priority: "low",
        keep: !1
      })
    }

    function iI(II) {
      return !OI && WI && hI() ? `${II.url().href}${nI}` : null
    }

    function VI(II, LI) {
      return {
        __proto__: null,
        module: II,
        path: LI
      }
    }

    function EI(II, LI, eI) {
      return void 0 === ZI(II.name) ? (0, XI.z)(II.url(), LI, eI) : (0, XI.z)(II.url(), LI, {
        ...eI,
        hideThen: !0,
        onDownloaded: () => {
          (0, SI.k)(II.url()), eI.onDownloaded?.()
        }
      })
    }
    async function xI(II, LI, eI, aI) {
      const KI = iI(II);
      if (null === KI) return null;
      try {
        return await (0, XI.V)(KI, ((II, AI, XI) => FI(KI, LI, II, AI, XI, eI, aI)))
      } catch (SI) {
        return console.warn(`${(0,AI.h)(SI)}: loading ${II.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);