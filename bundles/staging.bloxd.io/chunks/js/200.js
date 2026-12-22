export const id = 200;
export const ids = [200];
export const modules = {
  44157: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => uF
    });
    var EF = yF(41568),
      VF = yF(44165),
      UF = yF(5945),
      ZF = yF(3133);

    function pF() {
      (0, ZF.g)() && (0, EF.m)()
    }

    function uF() {
      (0, UF.e)() && (0, VF.k)()
    }
  },
  44175: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      d: () => NF
    });
    var EF = yF(44183),
      VF = yF(44138),
      UF = yF(6834),
      ZF = yF(952),
      pF = yF(41806),
      uF = yF(44157);
    async function HF(FF, LF) {
      return await Promise.all([(0, UF.g)(void 0, !0), (0, ZF.g)()]), (0, uF.c)(), (0, uF.g)(), (0, EF.o)(FF, VF.e, {
        ...LF,
        memoryMaximumBytes: (0, pF.k)()
      })
    }
    async function NF() {
      return await (0, UF.g)(void 0, !0), (0, EF.t)((0, pF.k)())
    }
  },
  44149: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/bloxd_wasm_models_bg.c1b6e4b8b21b74fc3a64.wasm"
  },
  44141: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/bloxd_wasm_workers_bg.acfcb69e27b9cc65063d.wasm"
  },
  44183: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => bF,
      f: () => wF,
      g: () => gF,
      j: () => GF,
      l: () => RF,
      o: () => eF,
      s: () => vF,
      t: () => MF
    });
    var EF = yF(3363),
      VF = yF(3380),
      UF = yF(41568),
      ZF = yF(10305),
      pF = yF(7578),
      uF = yF(44165);
    let HF = null,
      NF = !1;
    const rF = new Map,
      AF = new Map;
    let CF = null;

    function JF(FF) {
      const LF = LF => FF.filter((FF => rF.get(FF)?.state === LF)).length,
        yF = LF("compiled");
      return yF > 0 && yF === FF.length ? "compiled" : yF + LF("compiling") > 0 ? "compiling" : "none"
    }

    function GF() {
      return CF ?? JF([...rF.keys()])
    }

    function eF(FF, LF, yF) {
      if (null === HF) HF = aF(FF, LF, yF?.memoryMaximumBytes);
      else if (function(FF, LF, yF) {
          LF !== FF.build ? console.warn(`Bloxd wasm: ${LF.name} was asked for after ${FF.build.name} started loading, which this thread keeps`) : yF.name !== FF.workers.name && console.warn(`Bloxd wasm: ${yF.name} was asked for workers after ${FF.workers.name}, which this thread keeps`)
        }(HF, FF, LF), HF.recycled && null !== HF.Ar.compiled) return HF = QF(HF.build, HF.workers, HF.Ar.compiled, yF?.memoryMaximumBytes ?? HF.memoryMaximumBytes), HF.loaded;
      return yF?.reloadFailedDownload && !NF && (0, EF.Y)() && (NF = !0, HF = aF(HF.build, HF.workers, HF.memoryMaximumBytes)), HF.loaded
    }

    function bF() {
      return null !== HF && !HF.recycled && null !== HF.Ar.compiled && "ready" === (0, EF.x)() && (0, EF.h)() === HF.build && "function" === typeof HF.build.bindings.wC
    }

    function vF() {
      return !(null === HF || !bF()) && (HF.build.bindings.wC(), (0, EF.$)(), AF.clear(), HF = {
        ...HF,
        loaded: (0, VF.j)((FF => {
          FF(!1)
        })),
        recycled: !0
      }, !0)
    }

    function QF(FF, LF, yF, VF) {
      const UF = (0, EF.C)((() => ((0, pF.q)(), AF.clear(), AF.set(FF.name, {
        path: "Ar",
        ms: 0
      }), AF.set(LF.name, {
        path: "Ar",
        ms: 0
      }), Promise.resolve(yF))), FF, VF);
      return {
        build: FF,
        workers: LF,
        memoryMaximumBytes: VF,
        loaded: UF,
        Ar: {
          compiled: yF
        },
        recycled: !1
      }
    }

    function MF(FF) {
      if (null === HF) return (0, VF.j)((FF => {
        FF(!1)
      }));
      if (!HF.recycled && (0, EF.V)()) {
        const {
          build: LF,
          workers: yF,
          Ar: EF
        } = HF, VF = FF ?? HF.memoryMaximumBytes;
        HF = null === EF.compiled ? aF(LF, yF, VF) : QF(LF, yF, EF.compiled, VF)
      }
      return HF.loaded
    }

    function wF(FF, LF, yF) {
      if (null !== HF) return (0, VF.f)([]);
      const EF = FF.filter((FF => !rF.has(FF.name))).map((FF => {
        const EF = new AbortController,
          pF = () => {
            NF.downloaded = !1, null !== HF && EF.abort()
          },
          NF = {
            compiled: (0, UF.b)((() => (0, uF.b)(FF, (0, ZF.d)(FF.name, "ahead"), {
              priority: LF,
              hL: EF.signal,
              onProgress: yF,
              onDownloaded: () => {
                NF.downloaded = !0
              },
              onRefetch: pF,
              retries: {
                onRetry: pF
              }
            }))),
            cancel: EF,
            downloaded: !1,
            state: "compiling"
          };
        return rF.set(FF.name, NF), (0, VF.j)((LF => {
          (0, VF.t)(NF.compiled, (() => {
            NF.downloaded = !0, NF.state = "compiled", LF()
          }), (yF => {
            NF.state = "failed", EF.signal.aborted || console.warn(`Bloxd wasm: ${FF.name}'s compile ahead of the load failed: the load compiles it afresh`, yF), LF()
          }))
        }))
      }));
      return (0, VF.f)(EF)
    }

    function aF(FF, LF, yF) {
      CF ??= JF(LF.name === FF.name ? [FF.name] : [FF.name, LF.name]);
      const UF = {
          compiled: null
        },
        ZF = (0, EF.C)((async () => {
          (0, pF.q)(), AF.clear();
          const yF = qF(FF),
            EF = LF.name === FF.name ? yF : qF(LF);
          for (const {
              cancel: FF
            }
            of rF.values()) FF.abort();
          rF.clear(), await (0, VF.f)([yF, EF]);
          const ZF = await yF,
            uF = await EF;
          return (0, pF.q)(), UF.compiled = {
            module: ZF,
            workerModule: uF
          }, UF.compiled
        }), FF, yF);
      return {
        build: FF,
        workers: LF,
        memoryMaximumBytes: yF,
        loaded: ZF,
        Ar: UF,
        recycled: !1
      }
    }

    function RF(FF) {
      return AF.get(FF)
    }

    function qF(FF) {
      let LF = performance.now();
      const yF = rF.get(FF.name);
      rF.delete(FF.name);
      const EF = !0 === yF?.downloaded ? yF : void 0;
      return void 0 !== yF && void 0 === EF && yF.cancel.abort(), (0, VF.j)(((yF, ZF) => {
        const pF = (EF, VF) => {
            AF.set(FF.name, {
              path: VF,
              ms: performance.now() - LF
            }), yF(EF)
          },
          uF = () => {
            (0, VF.t)(fF(FF, "load", {}, (() => {
              (0, UF.j)() && (LF = performance.now())
            })), (FF => {
              let {
                module: LF,
                path: yF
              } = FF;
              pF(LF, yF)
            }), ZF)
          };
        void 0 === EF ? uF() : (0, VF.t)(EF.compiled, (FF => {
          pF(FF, "ahead")
        }), uF)
      }))
    }
    async function gF(FF, LF) {
      const {
        module: yF
      } = await fF(FF, "optional", {
        retries: LF
      });
      return yF
    }
    async function fF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        EF = arguments.length > 3 ? arguments[3] : void 0;
      const VF = () => (EF?.(), (0, uF.d)(FF, (0, ZF.d)(FF.name, LF), yF));
      return await ("optional" === LF ? (0, UF.f)(VF) : (0, UF.b)(VF))
    }
  },
  44138: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => EF
    });
    const EF = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new yF.U(yF(44141))
      }
    };
    const VF = {
      name: "bloxd_wasm_models",
      url: function() {
        return new yF.U(yF(44149))
      }
    }
  },
  41568: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      f: () => HF,
      j: () => NF,
      m: () => UF
    });
    var EF = yF(3380);
    let VF = null;

    function UF() {
      if (null === VF) {
        const FF = (0, EF.j)((FF => {
          FF()
        }));
        VF = {
          core: FF,
          optional: FF
        }
      }
    }

    function ZF(FF) {
      return (0, EF.j)((LF => {
        const yF = () => {
          LF()
        };
        (0, EF.t)(FF, yF, yF)
      }))
    }

    function pF(FF, LF) {
      return (0, EF.j)(((yF, VF) => {
        const UF = () => {
          let FF;
          try {
            FF = LF()
          } catch (UF) {
            return void VF(UF)
          }(0, EF.t)(FF, yF, VF)
        };
        (0, EF.t)(FF, UF, UF)
      }))
    }

    function uF(FF) {
      if (null === VF) return FF();
      const LF = pF(VF.core, FF);
      return VF.core = ZF(LF), LF
    }

    function HF(FF) {
      if (null === VF) return FF();
      const LF = VF.optional,
        yF = pF((0, EF.j)((FF => {
          const yF = () => {
              FF()
            },
            UF = () => {
              (0, EF.t)((0, EF.j)((FF => {
                const LF = () => {
                  const yF = VF?.core;
                  if (void 0 === yF) return void FF();
                  const UF = () => {
                    VF?.core === yF ? FF() : LF()
                  };
                  (0, EF.t)(yF, UF, UF)
                };
                LF()
              })), yF, yF)
            };
          (0, EF.t)(LF, UF, UF)
        })), FF);
      return VF.optional = ZF(yF), yF
    }

    function NF() {
      return null !== VF
    }
  },
  10305: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(3371);
    const VF = {
      bloxd_wasm: () => "3285a8eb0912c0076a6b42ffc998734a03d9b682521224b02e367a1f45824a1f",
      bloxd_wasm_client: () => "c56eaebf766e69fb08c622498d93dfc0a51d5a4cad10d7f6f375945ddb4e8da9",
      bloxd_wasm_workers: () => "c3113c3804619866e2b76efaebc42a3c82984faa1767cc3ccdb59a2c06bd87cd",
      bloxd_wasm_models: () => "4b31569f6dbd2b5943fd5e05124366f0410883f025c46c8162faad0a6fe8a536",
      bloxd_wasm_webgpu: () => "8963a5ae4256c1f8dd56c2d4d3de6c17fd41ba27d78224149eddda88bf661fcd",
      bloxd_wasm_webgl: () => "acd870c5ded36570958ed231bdb3a6ca6064b7545cdb3887c44bb15c44aef927",
      bloxd_wasm_webgl1: () => "a2005c5d2d56906c1ef0563aca9603c399fad972282492ca73293ea4d3edcb94",
      bloxd_wasm_replay: () => "ec97a06b4c2e50b42f466cfb4069260e106813bd266cdc5541a5b26d5e0c0270",
      bloxd_wasm_recorder: () => "44e7f0c496bf317caaa447449accdaec783812f89e5e5bccc212a4831cd0849a",
      bloxd_wasm_anim: () => "fa3f3e3dc0dfab9cf9ee49fc2bdbda1451fed373597c3f276615d2bca7279064",
      bloxd_wasm_textures: () => "6cee8e6e845176daeb89a8446ec0cf8f225d55bff57c7d50d4a9612da2244cb6",
      bloxd_wasm_shader_pack: () => "12fdc2a2dfbb1b95c79f2bd3255c979bd287ec8e04cc57a80553f995bf325942"
    };
    var UF = yF(7578);

    function ZF(FF, LF) {
      const yF = Object.prototype.hasOwnProperty.call(VF, FF) ? VF[FF]() : void 0;
      if (void 0 !== yF) return {
        sha256: yF,
        onMismatch: () => {
          (0, UF.p)(FF, LF)
        },
        onReloaded: () => {
          (0, UF.p)(FF, "reload")
        }
      };
      throw new EF.h(`${FF} has no release digest, so this build refuses it`)
    }
  },
  44168: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      f: () => rF,
      i: () => HF,
      k: () => uF
    });
    var EF = yF(3377),
      VF = yF(3371),
      UF = yF(44170);
    const ZF = new Map;
    let pF = null;

    function uF(FF) {
      const LF = FF.url();
      ZF.set(LF.href, {
        url: LF,
        replace: !0 === ZF.get(LF.href)?.replace
      })
    }

    function HF(FF) {
      const LF = FF.url();
      (0, UF.f)(LF), ZF.set(LF.href, {
        url: LF,
        replace: !0
      })
    }

    function NF() {
      let FF = 0;
      for (const {
          url: LF,
          replace: yF
        }
        of ZF.values())(0, UF.d)(LF, yF) && FF++;
      return {
        due: ZF.size - FF,
        filledBefore: FF
      }
    }

    function rF() {
      return pF ??= async function() {
        const FF = {
          downloaded: 0,
          failed: 0
        };
        for (const [yF, {
            url: pF,
            replace: uF
          }] of [...ZF])
          if ((0, UF.d)(pF, uF)) ZF.delete(yF);
          else {
            try {
              await (0, VF.A)(pF, {
                priority: "low",
                cache: uF ? "reload" : "default",
                keep: !1
              })
            } catch (LF) {
              console.warn(`Bloxd wasm: ${yF} didn't download for the HTTP cache: its next load takes its copy again: ${(0,EF.h)(LF)}`), FF.failed++;
              continue
            }
            ZF.delete(yF), (0, UF.l)(pF, uF), FF.downloaded++
          } return FF
      }().finally((() => {
        pF = null
      })), pF
    }
  },
  44170: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      d: () => GF,
      f: () => CF,
      h: () => AF,
      l: () => eF
    });
    const EF = "bloxd-wasmDownloaded",
      VF = "bloxd-wasmFilled",
      UF = 12;

    function ZF(FF) {
      return FF.pathname.slice(FF.pathname.lastIndexOf("/") + 1)
    }

    function pF(FF) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const LF = JSON.parse(localStorage.getItem(FF) ?? "[]");
        return Array.isArray(LF) ? LF.filter((FF => "string" === typeof FF)) : []
      } catch (LF) {
        return console.warn(`Bloxd wasm: the record ${FF} could not be read: taking it as empty`, LF), null
      }
    }

    function uF(FF, LF, yF) {
      try {
        localStorage.setItem(FF, JSON.stringify(LF.slice(-UF)))
      } catch (EF) {
        console.warn(`Bloxd wasm: ${yF}`, EF)
      }
    }

    function HF(FF, LF) {
      return FF.filter((FF => FF !== LF))
    }

    function NF(FF, LF, yF) {
      const EF = pF(FF);
      null !== EF && uF(FF, [...HF(EF, LF), LF], yF)
    }

    function rF(FF) {
      return function(FF, LF) {
        return pF(FF)?.includes(ZF(LF)) ?? !1
      }(EF, FF)
    }

    function AF(FF) {
      NF(EF, ZF(FF), `${ZF(FF)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function CF(FF) {
      const LF = pF(EF),
        yF = ZF(FF);
      !0 === LF?.includes(yF) && uF(EF, HF(LF, yF), `${yF} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function JF(FF, LF) {
      return LF ? `${ZF(FF)}#replace` : ZF(FF)
    }

    function GF(FF, LF) {
      return pF(VF)?.includes(JF(FF, LF)) ?? !1
    }

    function eF(FF, LF) {
      NF(VF, JF(FF, LF), `${ZF(FF)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), AF(FF)
    }
  },
  44165: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => cF,
      b: () => BF,
      g: () => mF,
      k: () => DF
    });
    var EF = yF(3377),
      VF = yF(3371),
      UF = yF(3380),
      ZF = yF(44168),
      pF = yF(44170),
      uF = yF(7578);
    const HF = Reflect.apply,
      NF = "undefined" === typeof Worker ? void 0 : Worker,
      rF = NF?.prototype.postMessage,
      AF = NF?.prototype.terminate,
      CF = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      JF = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      GF = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      eF = function() {
        try {
          return (0, uF.h)(NF, "Worker", !0) && (0, uF.h)(rF, "postMessage") && (0, uF.h)(AF, "terminate") && (0, uF.h)(GF, "buffer") && void 0 !== CF && void 0 !== JF
        } catch {
          return !1
        }
      }();
    let bF = !1;

    function vF() {
      return eF && !bF
    }
    class QF {
      worker = null;
      failed = !1;
      constructor() {
        if (vF()) try {
          this.worker = wF(), HF(CF, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const FF = this.worker;
        if (this.worker = null, null !== FF && this.failed) throw HF(AF, FF, []), new Error("it did not run");
        return FF
      }
      stop() {
        const FF = this.worker;
        this.worker = null, null !== FF && HF(AF, FF, [])
      }
    }
    class MF {
      decoded;
      worker;
      reject;
      constructor(FF, LF, yF, ZF, pF) {
        try {
          this.worker = pF?.take() ?? wF()
        } catch (NF) {
          throw bF = !0, new Error(`The zstd decoder's worker did not start: ${(0,EF.h)(NF)}`)
        }
        const uF = this.worker;
        this.decoded = (0, UF.j)(((LF, UF) => {
          this.reject = UF;
          const pF = (FF, LF) => {
            HF(CF, uF, [FF, LF])
          };
          pF("message", (FF => {
            ZF();
            try {
              const UF = HF(JF, FF, []);
              if (!0 === UF) LF();
              else {
                if ("string" === typeof UF) throw UF.startsWith(EF.e) && (bF = !0), new Error(UF);
                yF(UF, HF(VF.o, UF, []))
              }
            } catch (NF) {
              UF(NF)
            }
          })), pF("error", (() => {
            bF = !0, UF(new Error("The zstd decoder's worker did not run"))
          })), pF("messageerror", (() => {
            UF(new Error(`${FF}'s decoder sent a piece that could not be read`))
          }))
        })), (0, VF.N)(this.decoded), HF(rF, uF, [
          [FF, LF]
        ])
      }
      push(FF) {
        HF(rF, this.worker, [FF, [HF(GF, FF, [])]])
      }
      end() {
        HF(rF, this.worker, [null])
      }
      markWorkerFailed() {
        bF = !0
      }
      fail(FF) {
        this.reject(FF), this.terminate()
      }
      terminate() {
        HF(AF, this.worker, [])
      }
    }

    function wF() {
      if (globalThis.Worker !== NF) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(yF.p + yF.u(93), yF.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const aF = Reflect.apply,
      RF = ArrayBuffer,
      qF = "undefined" === typeof Response ? void 0 : Response,
      gF = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      fF = function() {
        let FF;
        void 0 !== gF && new gF({
          __proto__: null,
          start(LF) {
            const {
              enqueue: yF,
              close: EF,
              error: VF
            } = Object.getPrototypeOf(LF);
            FF = {
              enqueue: yF,
              close: EF,
              error: VF
            }
          }
        }, {
          __proto__: null
        });
        return FF
      }(),
      tF = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== fF && (0, uF.h)(qF, "Response", !0) && (0, uF.h)(gF, "ReadableStream", !0) && (0, uF.h)(fF.enqueue, "enqueue") && (0, uF.h)(fF.close, "close") && (0, uF.h)(fF.error, "error") && (0, uF.h)(VF.T, "body") && (0, uF.h)(VF.I, "getReader") && (0, uF.h)(VF.P, "read")
        } catch {
          return !1
        }
      }();
    async function XF(FF, LF, yF, ZF, pF, uF, HF) {
      const NF = new RF(LF),
        {
          controller: rF,
          compiled: AF
        } = function(FF) {
          try {
            let FF;
            const LF = new gF({
                __proto__: null,
                start(LF) {
                  FF = LF
                }
              }, {
                __proto__: null
              }),
              yF = new qF(LF, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: FF,
              compiled: (0, VF.N)((0, VF.u)((0, VF.Z)(yF)))
            }
          } catch (LF) {
            throw new Error(`${FF} could not be streamed into a compile: ${(0,EF.h)(LF)}`)
          }
        }(FF),
        {
          enqueue: CF,
          close: JF,
          error: GF
        } = fF,
        eF = FF => {
          try {
            aF(GF, rF, [FF])
          } catch {}
        };
      let bF = 0;
      const vF = (yF, EF) => {
        if (bF + EF > LF) throw new Error(`${FF} decoded past its module's ${LF} bytes`);
        aF(VF.U, new VF.k(NF), [new VF.k(yF), bF]);
        try {
          aF(CF, rF, [new VF.k(NF, bF, EF)])
        } catch {}
        bF += EF
      };
      let QF, wF;
      try {
        QF = new MF(FF, LF, vF, ZF, HF)
      } catch (nF) {
        throw eF(nF), nF
      }
      const tF = FF => {
        QF.fail(FF), void 0 !== wF && kF(wF)
      };
      let XF = !1;
      yF.addEventListener("abort", (() => {
        XF && QF.markWorkerFailed(), tF(new Error(`${FF} stalled`))
      }), {
        once: !0
      }), (0, UF.t)(AF, (() => {}), tF);
      try {
        let uF;
        try {
          uF = await fetch(FF, {
            signal: yF
          })
        } catch (nF) {
          throw new Error(`Fetching ${FF} failed: ${(0,EF.h)(nF)}`)
        }
        const {
          ok: HF,
          status: NF,
          body: rF
        } = function(FF, LF) {
          try {
            const {
              ok: FF,
              status: yF
            } = LF;
            return {
              ok: FF,
              status: yF,
              body: aF(VF.T, LF, [])
            }
          } catch {
            throw new Error(`${FF} came in a response a page script made`)
          }
        }(FF, uF);
        if (!HF) throw new Error(`Fetching ${FF} failed: HTTP ${NF}`);
        ZF();
        const AF = aF(VF.I, rF, []);
        wF = AF;
        const CF = () => {
          kF(AF)
        };
        for ((0, UF.t)(QF.decoded, CF, CF);;) {
          let LF;
          try {
            LF = await aF(VF.P, AF, [])
          } catch (nF) {
            throw new Error(`Downloading ${FF} failed: ${(0,EF.h)(nF)}`)
          }
          if (LF.done) break;
          ZF(), QF.push(LF.value)
        }
        if (XF = !0, QF.end(), await QF.decoded, pF(), bF !== LF) throw new Error(`${FF} ended before its module did`)
      } catch (nF) {
        throw eF(nF), tF(nF), nF
      }
      QF.terminate();
      try {
        aF(JF, rF, [])
      } catch {}
      const PF = await AF;
      return void 0 !== uF && await (0, VF.s)(FF, new VF.k(NF), {
        sha256: uF.sha256,
        onMismatch: () => {}
      }), PF
    }

    function kF(FF) {
      try {
        (0, VF.N)(FF.cancel())
      } catch {}
    }
    const PF = ".zst.bin",
      nF = 1e3;
    let IF = !1;

    function DF() {
      IF = !0
    }
    let WF = null;

    function KF(FF) {
      return WF ??= function() {
        const FF = new Map,
          LF = "bloxd_wasm_webgpu:6311978,bloxd_wasm_webgl:6835000,bloxd_wasm_webgl1:5510730,bloxd_wasm_workers:506922,bloxd_wasm_models:479877,bloxd_wasm_client:4032678";
        for (const yF of LF?.split(",") ?? []) {
          const [LF = "", EF] = yF.split(":"), VF = Number(EF);
          Number.isInteger(VF) && VF > 0 && FF.set(LF, VF)
        }
        return FF
      }(), WF.get(FF)
    }
    async function cF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const uF = KF(FF.name);
      if (void 0 === uF) return zF(await BF(FF, LF, yF), "cold-wasm");
      const HF = tF && !IF ? new QF : null;
      let NF;
      try {
        if ((0, pF.b)(FF.url()) && await async function(FF) {
            const LF = new AbortController;
            let yF;
            const EF = (0, UF.j)((FF => {
              yF = setTimeout((() => {
                LF.abort(), FF(null)
              }), nF)
            }));
            try {
              const yF = fetch(FF.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: LF.signal
                }),
                ZF = await (0, UF.r)([yF, EF]);
              return !!ZF?.ok && ((0, VF.N)(ZF.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(yF)
            }
          }(FF.url())) return HF?.stop(), await async function(FF, LF, yF, VF) {
          let UF = !1;
          const pF = yF && {
            sha256: yF.sha256,
            onMismatch: () => {
              UF = !0
            }
          };
          try {
            return zF(await BF(FF, pF, {
              ...VF,
              reloadOnMismatch: !1
            }), "warm")
          } catch (uF) {
            const pF = await oF(FF, LF, yF, null);
            if (null === pF) {
              if (!UF) throw uF;
              console.warn(`${(0,EF.h)(uF)}: downloading it again past the HTTP cache`);
              const LF = await BF(FF, yF, {
                ...VF,
                reload: !0
              });
              return yF?.onReloaded?.(), zF(LF, "warm-reloaded")
            }
            return console.warn(`${FF.url().href} from the HTTP cache failed: ${(0,EF.h)(uF)}: loaded its copy instead`), (0, ZF.i)(FF), zF(pF, UF ? "warm-refused" : "warm-broken")
          }
        }(FF, uF, LF, yF);
        NF = await oF(FF, uF, LF, HF)
      } finally {
        HF?.stop()
      }
      return null !== NF ? ((0, ZF.k)(FF), zF(NF, "cold-worker")) : zF(await BF(FF, LF, yF), "cold-wasm")
    }
    async function mF(FF) {
      const LF = FF.url(),
        yF = void 0 !== KF(FF.name);
      yF && (0, pF.b)(LF) || await (0, VF.A)((yF ? hF(FF) : null) ?? LF, {
        priority: "low",
        keep: !1
      })
    }

    function hF(FF) {
      return !IF && tF && vF() ? `${FF.url().href}${PF}` : null
    }

    function zF(FF, LF) {
      return {
        __proto__: null,
        module: FF,
        path: LF
      }
    }

    function BF(FF, LF, yF) {
      return void 0 === KF(FF.name) ? (0, VF.z)(FF.url(), LF, yF) : (0, VF.z)(FF.url(), LF, {
        ...yF,
        hideThen: !0,
        onDownloaded: () => {
          (0, pF.h)(FF.url()), yF.onDownloaded?.()
        }
      })
    }
    async function oF(FF, LF, yF, UF) {
      const ZF = hF(FF);
      if (null === ZF) return null;
      try {
        return await (0, VF.V)(ZF, ((FF, EF, VF) => XF(ZF, LF, FF, EF, VF, yF, UF)))
      } catch (pF) {
        return console.warn(`${(0,EF.h)(pF)}: loading ${FF.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);