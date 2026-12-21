export const id = 188;
export const ids = [188];
export const modules = {
  43639: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      g: () => DE
    });
    var uE = XE(41100),
      OE = XE(43647),
      pE = XE(5969),
      lE = XE(3109);

    function UE() {
      (0, lE.g)() && (0, uE.l)()
    }

    function DE() {
      (0, pE.g)() && (0, OE.l)()
    }
  },
  43664: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE,
      f: () => CE
    });
    var uE = XE(43671),
      OE = XE(43613),
      pE = XE(6887),
      lE = XE(1040),
      UE = XE(41325),
      DE = XE(43639);
    async function qE(EE, mE) {
      return await Promise.all([(0, pE.i)(void 0, !0), (0, lE.j)()]), (0, DE.c)(), (0, DE.g)(), (0, uE.o)(EE, OE.h, {
        ...mE,
        memoryMaximumBytes: (0, UE.o)()
      })
    }
    async function CE() {
      return await (0, pE.i)(void 0, !0), (0, uE.q)((0, UE.o)())
    }
  },
  43630: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/bloxd_wasm_models_bg.bdbe2a1b2a3d04c4895c.wasm"
  },
  43621: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/bloxd_wasm_workers_bg.e2917e5b857dd4aa91ea.wasm"
  },
  43671: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => PE,
      e: () => yE,
      g: () => jE,
      h: () => eE,
      k: () => HE,
      o: () => AE,
      p: () => oE,
      q: () => TE
    });
    var uE = XE(3369),
      OE = XE(3387),
      pE = XE(41100),
      lE = XE(10102),
      UE = XE(7630),
      DE = XE(43647);
    let qE = null,
      CE = !1;
    const IE = new Map,
      cE = new Map;
    let LE = null;

    function ME(EE) {
      const mE = mE => EE.filter((EE => IE.get(EE)?.state === mE)).length,
        XE = mE("compiled");
      return XE > 0 && XE === EE.length ? "compiled" : XE + mE("compiling") > 0 ? "compiling" : "none"
    }

    function eE() {
      return LE ?? ME([...IE.keys()])
    }

    function AE(EE, mE, XE) {
      if (null === qE) qE = bE(EE, mE, XE?.memoryMaximumBytes);
      else if (function(EE, mE, XE) {
          mE !== EE.build ? console.warn(`Bloxd wasm: ${mE.name} was asked for after ${EE.build.name} started loading, which this thread keeps`) : XE.name !== EE.workers.name && console.warn(`Bloxd wasm: ${XE.name} was asked for workers after ${EE.workers.name}, which this thread keeps`)
        }(qE, EE, mE), qE.recycled && null !== qE.II.compiled) return qE = JE(qE.build, qE.workers, qE.II.compiled, XE?.memoryMaximumBytes ?? qE.memoryMaximumBytes), qE.loaded;
      return XE?.reloadFailedDownload && !CE && (0, uE.W)() && (CE = !0, qE = bE(qE.build, qE.workers, qE.memoryMaximumBytes)), qE.loaded
    }

    function PE() {
      return null !== qE && !qE.recycled && null !== qE.II.compiled && "ready" === (0, uE.y)() && (0, uE.j)() === qE.build && "function" === typeof qE.build.bindings.Zc
    }

    function oE() {
      return !(null === qE || !PE()) && (qE.build.bindings.Zc(), (0, uE.Y)(), cE.clear(), qE = {
        ...qE,
        loaded: (0, OE.i)((EE => {
          EE(!1)
        })),
        recycled: !0
      }, !0)
    }

    function JE(EE, mE, XE, OE) {
      const pE = (0, uE.F)((() => ((0, UE.q)(), cE.clear(), cE.set(EE.name, {
        path: "II",
        ms: 0
      }), cE.set(mE.name, {
        path: "II",
        ms: 0
      }), Promise.resolve(XE))), EE, OE);
      return {
        build: EE,
        workers: mE,
        memoryMaximumBytes: OE,
        loaded: pE,
        II: {
          compiled: XE
        },
        recycled: !1
      }
    }

    function TE(EE) {
      if (null === qE) return (0, OE.i)((EE => {
        EE(!1)
      }));
      if (!qE.recycled && (0, uE.U)()) {
        const {
          build: mE,
          workers: XE,
          II: uE
        } = qE, OE = EE ?? qE.memoryMaximumBytes;
        qE = null === uE.compiled ? bE(mE, XE, OE) : JE(mE, XE, uE.compiled, OE)
      }
      return qE.loaded
    }

    function yE(EE, mE, XE) {
      if (null !== qE) return (0, OE.f)([]);
      const uE = EE.filter((EE => !IE.has(EE.name))).map((EE => {
        const uE = new AbortController,
          UE = () => {
            CE.downloaded = !1, null !== qE && uE.abort()
          },
          CE = {
            compiled: (0, pE.e)((() => (0, DE.e)(EE, (0, lE.d)(EE.name, "ahead"), {
              priority: mE,
              zu: uE.signal,
              onProgress: XE,
              onDownloaded: () => {
                CE.downloaded = !0
              },
              onRefetch: UE,
              retries: {
                onRetry: UE
              }
            }))),
            cancel: uE,
            downloaded: !1,
            state: "compiling"
          };
        return IE.set(EE.name, CE), (0, OE.i)((mE => {
          (0, OE.p)(CE.compiled, (() => {
            CE.downloaded = !0, CE.state = "compiled", mE()
          }), (XE => {
            CE.state = "failed", uE.signal.aborted || console.warn(`Bloxd wasm: ${EE.name}'s compile ahead of the load failed: the load compiles it afresh`, XE), mE()
          }))
        }))
      }));
      return (0, OE.f)(uE)
    }

    function bE(EE, mE, XE) {
      LE ??= ME(mE.name === EE.name ? [EE.name] : [EE.name, mE.name]);
      const pE = {
          compiled: null
        },
        lE = (0, uE.F)((async () => {
          (0, UE.q)(), cE.clear();
          const XE = hE(EE),
            uE = mE.name === EE.name ? XE : hE(mE);
          for (const {
              cancel: EE
            }
            of IE.values()) EE.abort();
          IE.clear(), await (0, OE.f)([XE, uE]);
          const lE = await XE,
            DE = await uE;
          return (0, UE.q)(), pE.compiled = {
            module: lE,
            workerModule: DE
          }, pE.compiled
        }), EE, XE);
      return {
        build: EE,
        workers: mE,
        memoryMaximumBytes: XE,
        loaded: lE,
        II: pE,
        recycled: !1
      }
    }

    function HE(EE) {
      return cE.get(EE)
    }

    function hE(EE) {
      let mE = performance.now();
      const XE = IE.get(EE.name);
      IE.delete(EE.name);
      const uE = !0 === XE?.downloaded ? XE : void 0;
      return void 0 !== XE && void 0 === uE && XE.cancel.abort(), (0, OE.i)(((XE, lE) => {
        const UE = (uE, OE) => {
            cE.set(EE.name, {
              path: OE,
              ms: performance.now() - mE
            }), XE(uE)
          },
          DE = () => {
            (0, OE.p)(zE(EE, "load", {}, (() => {
              (0, pE.j)() && (mE = performance.now())
            })), (EE => {
              let {
                module: mE,
                path: XE
              } = EE;
              UE(mE, XE)
            }), lE)
          };
        void 0 === uE ? DE() : (0, OE.p)(uE.compiled, (EE => {
          UE(EE, "ahead")
        }), DE)
      }))
    }
    async function jE(EE, mE) {
      const {
        module: XE
      } = await zE(EE, "optional", {
        retries: mE
      });
      return XE
    }
    async function zE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        uE = arguments.length > 3 ? arguments[3] : void 0;
      const OE = () => (uE?.(), (0, DE.g)(EE, (0, lE.d)(EE.name, mE), XE));
      return await ("optional" === mE ? (0, pE.g)(OE) : (0, pE.e)(OE))
    }
  },
  43613: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      h: () => uE
    });
    const uE = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new XE.U(XE(43621))
      }
    };
    const OE = {
      name: "bloxd_wasm_models",
      url: function() {
        return new XE.U(XE(43630))
      }
    }
  },
  41100: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      g: () => qE,
      j: () => CE,
      l: () => pE
    });
    var uE = XE(3387);
    let OE = null;

    function pE() {
      if (null === OE) {
        const EE = (0, uE.i)((EE => {
          EE()
        }));
        OE = {
          core: EE,
          optional: EE
        }
      }
    }

    function lE(EE) {
      return (0, uE.i)((mE => {
        const XE = () => {
          mE()
        };
        (0, uE.p)(EE, XE, XE)
      }))
    }

    function UE(EE, mE) {
      return (0, uE.i)(((XE, OE) => {
        const pE = () => {
          let EE;
          try {
            EE = mE()
          } catch (pE) {
            return void OE(pE)
          }(0, uE.p)(EE, XE, OE)
        };
        (0, uE.p)(EE, pE, pE)
      }))
    }

    function DE(EE) {
      if (null === OE) return EE();
      const mE = UE(OE.core, EE);
      return OE.core = lE(mE), mE
    }

    function qE(EE) {
      if (null === OE) return EE();
      const mE = OE.optional,
        XE = UE((0, uE.i)((EE => {
          const XE = () => {
              EE()
            },
            pE = () => {
              (0, uE.p)((0, uE.i)((EE => {
                const mE = () => {
                  const XE = OE?.core;
                  if (void 0 === XE) return void EE();
                  const pE = () => {
                    OE?.core === XE ? EE() : mE()
                  };
                  (0, uE.p)(XE, pE, pE)
                };
                mE()
              })), XE, XE)
            };
          (0, uE.p)(mE, pE, pE)
        })), EE);
      return OE.optional = lE(XE), XE
    }

    function CE() {
      return null !== OE
    }
  },
  10102: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE
    });
    var uE = XE(3375);
    const OE = {
      bloxd_wasm: () => "8ab64c79998e3c98525adb952881b85b2701bfc7f5c347deadb1582a50be12e6",
      bloxd_wasm_client: () => "d0e1a3f2deeb3e3a92ac65d732d60a44357b361b54f97432c34aebbb13d1e54d",
      bloxd_wasm_workers: () => "ceb9bf04698174a2db7197ca1e70e01cc1a68e9102e02c9f0cb4182520883e5d",
      bloxd_wasm_models: () => "aa8ab38b7c41ed6278286976c851973bc1dad638d226ce0974319dc3c300b7a8",
      bloxd_wasm_webgpu: () => "c401bbddc6d462cc7836c0b54266651d5459a8040bfe3b375302019fd3e05464",
      bloxd_wasm_webgl: () => "8c7563d3717fa670490405d516eb56be4598f88dfdbb5010e2e76fd7d64148c7",
      bloxd_wasm_webgl1: () => "fdac81676394e1b2fbda5194c6ad97794481ea284e9aff2b7b923ca2e0376109",
      bloxd_wasm_replay: () => "a4b908ffd7f1b175046743967b33057d83fc068f2c4a7ad69349ddb7ef11e98f",
      bloxd_wasm_recorder: () => "ef589f967cfe224f0543b8baf22105b794c9e0c9010606369dc45268639e75bb",
      bloxd_wasm_anim: () => "eff941fa1e173d5055e6175b186cbac286759246731d719628e38f7503a2439e",
      bloxd_wasm_textures: () => "220e7859d45dad1ee377644a1525b9aad22de7d4e670d08194b2a9943ddefdfb",
      bloxd_wasm_shader_pack: () => "1747e0f7ea1510751652815afa1f59d663b9db6d7fa521d1b0e14c9097b8dfee"
    };
    var pE = XE(7630);

    function lE(EE, mE) {
      const XE = Object.prototype.hasOwnProperty.call(OE, EE) ? OE[EE]() : void 0;
      if (void 0 !== XE) return {
        sha256: XE,
        onMismatch: () => {
          (0, pE.m)(EE, mE)
        },
        onReloaded: () => {
          (0, pE.m)(EE, "reload")
        }
      };
      throw new uE.i(`${EE} has no release digest, so this build refuses it`)
    }
  },
  43652: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      f: () => IE,
      g: () => qE,
      k: () => DE
    });
    var uE = XE(3381),
      OE = XE(3375),
      pE = XE(43655);
    const lE = new Map;
    let UE = null;

    function DE(EE) {
      const mE = EE.url();
      lE.set(mE.href, {
        url: mE,
        replace: !0 === lE.get(mE.href)?.replace
      })
    }

    function qE(EE) {
      const mE = EE.url();
      (0, pE.f)(mE), lE.set(mE.href, {
        url: mE,
        replace: !0
      })
    }

    function CE() {
      let EE = 0;
      for (const {
          url: mE,
          replace: XE
        }
        of lE.values())(0, pE.e)(mE, XE) && EE++;
      return {
        due: lE.size - EE,
        filledBefore: EE
      }
    }

    function IE() {
      return UE ??= async function() {
        const EE = {
          downloaded: 0,
          failed: 0
        };
        for (const [XE, {
            url: UE,
            replace: DE
          }] of [...lE])
          if ((0, pE.e)(UE, DE)) lE.delete(XE);
          else {
            try {
              await (0, OE.F)(UE, {
                priority: "low",
                cache: DE ? "reload" : "default",
                keep: !1
              })
            } catch (mE) {
              console.warn(`Bloxd wasm: ${XE} didn't download for the HTTP cache: its next load takes its copy again: ${(0,uE.f)(mE)}`), EE.failed++;
              continue
            }
            lE.delete(XE), (0, pE.j)(UE, DE), EE.downloaded++
          } return EE
      }().finally((() => {
        UE = null
      })), UE
    }
  },
  43655: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE,
      e: () => eE,
      f: () => LE,
      g: () => cE,
      j: () => AE
    });
    const uE = "bloxd-wasmDownloaded",
      OE = "bloxd-wasmFilled",
      pE = 12;

    function lE(EE) {
      return EE.pathname.slice(EE.pathname.lastIndexOf("/") + 1)
    }

    function UE(EE) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const mE = JSON.parse(localStorage.getItem(EE) ?? "[]");
        return Array.isArray(mE) ? mE.filter((EE => "string" === typeof EE)) : []
      } catch (mE) {
        return console.warn(`Bloxd wasm: the record ${EE} could not be read: taking it as empty`, mE), null
      }
    }

    function DE(EE, mE, XE) {
      try {
        localStorage.setItem(EE, JSON.stringify(mE.slice(-pE)))
      } catch (uE) {
        console.warn(`Bloxd wasm: ${XE}`, uE)
      }
    }

    function qE(EE, mE) {
      return EE.filter((EE => EE !== mE))
    }

    function CE(EE, mE, XE) {
      const uE = UE(EE);
      null !== uE && DE(EE, [...qE(uE, mE), mE], XE)
    }

    function IE(EE) {
      return function(EE, mE) {
        return UE(EE)?.includes(lE(mE)) ?? !1
      }(uE, EE)
    }

    function cE(EE) {
      CE(uE, lE(EE), `${lE(EE)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function LE(EE) {
      const mE = UE(uE),
        XE = lE(EE);
      !0 === mE?.includes(XE) && DE(uE, qE(mE, XE), `${XE} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function ME(EE, mE) {
      return mE ? `${lE(EE)}#replace` : lE(EE)
    }

    function eE(EE, mE) {
      return UE(OE)?.includes(ME(EE, mE)) ?? !1
    }

    function AE(EE, mE) {
      CE(OE, ME(EE, mE), `${lE(EE)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), cE(EE)
    }
  },
  43647: (EE, mE, XE) => {
    XE.d(mE, {
      g: () => WE,
      e: () => wE,
      j: () => xE,
      l: () => fE
    });
    var uE = XE(3381),
      OE = XE(3375),
      pE = XE(3387),
      lE = XE(43652),
      UE = XE(43655),
      DE = XE(7630);
    const qE = Reflect.apply,
      CE = "undefined" === typeof Worker ? void 0 : Worker,
      IE = CE?.prototype.postMessage,
      cE = CE?.prototype.terminate,
      LE = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      ME = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      eE = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      AE = function() {
        try {
          return (0, DE.d)(CE, "Worker", !0) && (0, DE.d)(IE, "postMessage") && (0, DE.d)(cE, "terminate") && (0, DE.d)(eE, "buffer") && void 0 !== LE && void 0 !== ME
        } catch {
          return !1
        }
      }();
    let PE = !1;

    function oE() {
      return AE && !PE
    }
    class JE {
      worker = null;
      failed = !1;
      constructor() {
        if (oE()) try {
          this.worker = yE(), qE(LE, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const EE = this.worker;
        if (this.worker = null, null !== EE && this.failed) throw qE(cE, EE, []), new Error("it did not run");
        return EE
      }
      stop() {
        const EE = this.worker;
        this.worker = null, null !== EE && qE(cE, EE, [])
      }
    }
    class TE {
      decoded;
      worker;
      reject;
      constructor(EE, mE, XE, lE, UE) {
        try {
          this.worker = UE?.take() ?? yE()
        } catch (CE) {
          throw PE = !0, new Error(`The zstd decoder's worker did not start: ${(0,uE.f)(CE)}`)
        }
        const DE = this.worker;
        this.decoded = (0, pE.i)(((mE, pE) => {
          this.reject = pE;
          const UE = (EE, mE) => {
            qE(LE, DE, [EE, mE])
          };
          UE("message", (EE => {
            lE();
            try {
              const pE = qE(ME, EE, []);
              if (!0 === pE) mE();
              else {
                if ("string" === typeof pE) throw pE.startsWith(uE.e) && (PE = !0), new Error(pE);
                XE(pE, qE(OE.t, pE, []))
              }
            } catch (CE) {
              pE(CE)
            }
          })), UE("error", (() => {
            PE = !0, pE(new Error("The zstd decoder's worker did not run"))
          })), UE("messageerror", (() => {
            pE(new Error(`${EE}'s decoder sent a piece that could not be read`))
          }))
        })), (0, OE.S)(this.decoded), qE(IE, DE, [
          [EE, mE]
        ])
      }
      push(EE) {
        qE(IE, this.worker, [EE, [qE(eE, EE, [])]])
      }
      end() {
        qE(IE, this.worker, [null])
      }
      markWorkerFailed() {
        PE = !0
      }
      fail(EE) {
        this.reject(EE), this.terminate()
      }
      terminate() {
        qE(cE, this.worker, [])
      }
    }

    function yE() {
      if (globalThis.Worker !== CE) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(XE.p + XE.u(93), XE.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const bE = Reflect.apply,
      HE = ArrayBuffer,
      hE = "undefined" === typeof Response ? void 0 : Response,
      jE = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      zE = function() {
        let EE;
        void 0 !== jE && new jE({
          __proto__: null,
          start(mE) {
            const {
              enqueue: XE,
              close: uE,
              error: OE
            } = Object.getPrototypeOf(mE);
            EE = {
              enqueue: XE,
              close: uE,
              error: OE
            }
          }
        }, {
          __proto__: null
        });
        return EE
      }(),
      QE = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== zE && (0, DE.d)(hE, "Response", !0) && (0, DE.d)(jE, "ReadableStream", !0) && (0, DE.d)(zE.enqueue, "enqueue") && (0, DE.d)(zE.close, "close") && (0, DE.d)(zE.error, "error") && (0, DE.d)(OE.V, "body") && (0, DE.d)(OE.N, "getReader") && (0, DE.d)(OE.T, "read")
        } catch {
          return !1
        }
      }();
    async function SE(EE, mE, XE, lE, UE, DE, qE) {
      const CE = new HE(mE),
        {
          controller: IE,
          compiled: cE
        } = function(EE) {
          try {
            let EE;
            const mE = new jE({
                __proto__: null,
                start(mE) {
                  EE = mE
                }
              }, {
                __proto__: null
              }),
              XE = new hE(mE, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: EE,
              compiled: (0, OE.S)((0, OE.x)((0, OE.cb)(XE)))
            }
          } catch (mE) {
            throw new Error(`${EE} could not be streamed into a compile: ${(0,uE.f)(mE)}`)
          }
        }(EE),
        {
          enqueue: LE,
          close: ME,
          error: eE
        } = zE,
        AE = EE => {
          try {
            bE(eE, IE, [EE])
          } catch {}
        };
      let PE = 0;
      const oE = (XE, uE) => {
        if (PE + uE > mE) throw new Error(`${EE} decoded past its module's ${mE} bytes`);
        bE(OE.Y, new OE.m(CE), [new OE.m(XE), PE]);
        try {
          bE(LE, IE, [new OE.m(CE, PE, uE)])
        } catch {}
        PE += uE
      };
      let JE, yE;
      try {
        JE = new TE(EE, mE, oE, lE, qE)
      } catch (RE) {
        throw AE(RE), RE
      }
      const QE = EE => {
        JE.fail(EE), void 0 !== yE && iE(yE)
      };
      let SE = !1;
      XE.addEventListener("abort", (() => {
        SE && JE.markWorkerFailed(), QE(new Error(`${EE} stalled`))
      }), {
        once: !0
      }), (0, pE.p)(cE, (() => {}), QE);
      try {
        let DE;
        try {
          DE = await fetch(EE, {
            signal: XE
          })
        } catch (RE) {
          throw new Error(`Fetching ${EE} failed: ${(0,uE.f)(RE)}`)
        }
        const {
          ok: qE,
          status: CE,
          body: IE
        } = function(EE, mE) {
          try {
            const {
              ok: EE,
              status: XE
            } = mE;
            return {
              ok: EE,
              status: XE,
              body: bE(OE.V, mE, [])
            }
          } catch {
            throw new Error(`${EE} came in a response a page script made`)
          }
        }(EE, DE);
        if (!qE) throw new Error(`Fetching ${EE} failed: HTTP ${CE}`);
        lE();
        const cE = bE(OE.N, IE, []);
        yE = cE;
        const LE = () => {
          iE(cE)
        };
        for ((0, pE.p)(JE.decoded, LE, LE);;) {
          let mE;
          try {
            mE = await bE(OE.T, cE, [])
          } catch (RE) {
            throw new Error(`Downloading ${EE} failed: ${(0,uE.f)(RE)}`)
          }
          if (mE.done) break;
          lE(), JE.push(mE.value)
        }
        if (SE = !0, JE.end(), await JE.decoded, UE(), PE !== mE) throw new Error(`${EE} ended before its module did`)
      } catch (RE) {
        throw AE(RE), QE(RE), RE
      }
      JE.terminate();
      try {
        bE(ME, IE, [])
      } catch {}
      const sE = await cE;
      return void 0 !== DE && await (0, OE.w)(EE, new OE.m(CE), {
        sha256: DE.sha256,
        onMismatch: () => {}
      }), sE
    }

    function iE(EE) {
      try {
        (0, OE.S)(EE.cancel())
      } catch {}
    }
    const sE = ".zst.bin",
      RE = 1e3;
    let BE = !1;

    function fE() {
      BE = !0
    }
    let KE = null;

    function gE(EE) {
      return KE ??= function() {
        const EE = new Map,
          mE = "bloxd_wasm_webgpu:6212793,bloxd_wasm_webgl:6735644,bloxd_wasm_webgl1:5406131,bloxd_wasm_workers:346014,bloxd_wasm_models:479536,bloxd_wasm_client:3938001";
        for (const XE of mE?.split(",") ?? []) {
          const [mE = "", uE] = XE.split(":"), OE = Number(uE);
          Number.isInteger(OE) && OE > 0 && EE.set(mE, OE)
        }
        return EE
      }(), KE.get(EE)
    }
    async function WE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const DE = gE(EE.name);
      if (void 0 === DE) return FE(await wE(EE, mE, XE), "cold-wasm");
      const qE = QE && !BE ? new JE : null;
      let CE;
      try {
        if ((0, UE.b)(EE.url()) && await async function(EE) {
            const mE = new AbortController;
            let XE;
            const uE = (0, pE.i)((EE => {
              XE = setTimeout((() => {
                mE.abort(), EE(null)
              }), RE)
            }));
            try {
              const XE = fetch(EE.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: mE.signal
                }),
                lE = await (0, pE.o)([XE, uE]);
              return !!lE?.ok && ((0, OE.S)(lE.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(XE)
            }
          }(EE.url())) return qE?.stop(), await async function(EE, mE, XE, OE) {
          let pE = !1;
          const UE = XE && {
            sha256: XE.sha256,
            onMismatch: () => {
              pE = !0
            }
          };
          try {
            return FE(await wE(EE, UE, {
              ...OE,
              reloadOnMismatch: !1
            }), "warm")
          } catch (DE) {
            const UE = await GE(EE, mE, XE, null);
            if (null === UE) {
              if (!pE) throw DE;
              console.warn(`${(0,uE.f)(DE)}: downloading it again past the HTTP cache`);
              const mE = await wE(EE, XE, {
                ...OE,
                reload: !0
              });
              return XE?.onReloaded?.(), FE(mE, "warm-reloaded")
            }
            return console.warn(`${EE.url().href} from the HTTP cache failed: ${(0,uE.f)(DE)}: loaded its copy instead`), (0, lE.g)(EE), FE(UE, pE ? "warm-refused" : "warm-broken")
          }
        }(EE, DE, mE, XE);
        CE = await GE(EE, DE, mE, qE)
      } finally {
        qE?.stop()
      }
      return null !== CE ? ((0, lE.k)(EE), FE(CE, "cold-worker")) : FE(await wE(EE, mE, XE), "cold-wasm")
    }
    async function xE(EE) {
      const mE = EE.url(),
        XE = void 0 !== gE(EE.name);
      XE && (0, UE.b)(mE) || await (0, OE.F)((XE ? NE(EE) : null) ?? mE, {
        priority: "low",
        keep: !1
      })
    }

    function NE(EE) {
      return !BE && QE && oE() ? `${EE.url().href}${sE}` : null
    }

    function FE(EE, mE) {
      return {
        __proto__: null,
        module: EE,
        path: mE
      }
    }

    function wE(EE, mE, XE) {
      return void 0 === gE(EE.name) ? (0, OE.B)(EE.url(), mE, XE) : (0, OE.B)(EE.url(), mE, {
        ...XE,
        hideThen: !0,
        onDownloaded: () => {
          (0, UE.g)(EE.url()), XE.onDownloaded?.()
        }
      })
    }
    async function GE(EE, mE, XE, pE) {
      const lE = NE(EE);
      if (null === lE) return null;
      try {
        return await (0, OE.ab)(lE, ((EE, uE, OE) => SE(lE, mE, EE, uE, OE, XE, pE)))
      } catch (UE) {
        return console.warn(`${(0,uE.f)(UE)}: loading ${EE.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);