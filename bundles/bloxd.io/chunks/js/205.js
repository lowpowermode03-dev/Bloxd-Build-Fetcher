export const id = 205;
export const ids = [205];
export const modules = {
  44558: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      h: () => Ww
    });
    var sw = xw(42100),
      Kw = xw(44565),
      ow = xw(6503),
      vw = xw(3325);

    function Ow() {
      (0, vw.h)() && (0, sw.o)()
    }

    function Ww() {
      (0, ow.g)() && (0, Kw.n)()
    }
  },
  44581: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw,
      g: () => Cw
    });
    var sw = xw(44588),
      Kw = xw(44542),
      ow = xw(7486),
      vw = xw(1049),
      Ow = xw(42354),
      Ww = xw(44558);
    async function Sw(ww, dw) {
      return await Promise.all([(0, ow.j)(void 0, !0), (0, vw.j)()]), (0, Ww.e)(), (0, Ww.h)(), (0, sw.n)(ww, Kw.e, {
        ...dw,
        memoryMaximumBytes: (0, Ow.j)()
      })
    }
    async function Cw() {
      return await (0, ow.j)(void 0, !0), (0, sw.t)((0, Ow.j)())
    }
  },
  44554: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/bloxd_wasm_models_bg.fa46271eecf6e0c67cd5.wasm"
  },
  44549: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/bloxd_wasm_workers_bg.b74ed91c99ba34816e5b.wasm"
  },
  44588: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Mw,
      c: () => Nw,
      d: () => fw,
      h: () => Yw,
      l: () => yw,
      n: () => tw,
      r: () => nw,
      t: () => Iw
    });
    var sw = xw(4179),
      Kw = xw(4193),
      ow = xw(42100),
      vw = xw(10990),
      Ow = xw(8244),
      Ww = xw(44565);
    let Sw = null,
      Cw = !1;
    const Hw = new Map,
      bw = new Map;
    let mw = null;

    function Dw(ww) {
      const dw = dw => ww.filter((ww => Hw.get(ww)?.state === dw)).length,
        xw = dw("compiled");
      return xw > 0 && xw === ww.length ? "compiled" : xw + dw("compiling") > 0 ? "compiling" : "none"
    }

    function Yw() {
      return mw ?? Dw([...Hw.keys()])
    }

    function tw(ww, dw, xw) {
      if (null === Sw) Sw = Pw(ww, dw, xw?.memoryMaximumBytes);
      else if (function(ww, dw, xw) {
          dw !== ww.build ? console.warn(`Bloxd wasm: ${dw.name} was asked for after ${ww.build.name} started loading, which this thread keeps`) : xw.name !== ww.workers.name && console.warn(`Bloxd wasm: ${xw.name} was asked for workers after ${ww.workers.name}, which this thread keeps`)
        }(Sw, ww, dw), Sw.recycled && null !== Sw.Vb.compiled) return Sw = Vw(Sw.build, Sw.workers, Sw.Vb.compiled, xw?.memoryMaximumBytes ?? Sw.memoryMaximumBytes), Sw.loaded;
      return xw?.reloadFailedDownload && !Cw && (0, sw.T)() && (Cw = !0, Sw = Pw(Sw.build, Sw.workers, Sw.memoryMaximumBytes)), Sw.loaded
    }

    function Mw() {
      return null !== Sw && !Sw.recycled && null !== Sw.Vb.compiled && "ready" === (0, sw.v)() && (0, sw.f)() === Sw.build && "function" === typeof Sw.build.bindings.xm
    }

    function nw() {
      return !(null === Sw || !Mw()) && (Sw.build.bindings.xm(), (0, sw.W)(), bw.clear(), Sw = {
        ...Sw,
        loaded: (0, Kw.h)((ww => {
          ww(!1)
        })),
        recycled: !0
      }, !0)
    }

    function Vw(ww, dw, xw, Kw) {
      const ow = (0, sw.A)((() => ((0, Ow.j)(), bw.clear(), bw.set(ww.name, {
        path: "Vb",
        ms: 0
      }), bw.set(dw.name, {
        path: "Vb",
        ms: 0
      }), Promise.resolve(xw))), ww, Kw);
      return {
        build: ww,
        workers: dw,
        memoryMaximumBytes: Kw,
        loaded: ow,
        Vb: {
          compiled: xw
        },
        recycled: !1
      }
    }

    function Iw(ww) {
      if (null === Sw) return (0, Kw.h)((ww => {
        ww(!1)
      }));
      if (!Sw.recycled && (0, sw.Q)()) {
        const {
          build: dw,
          workers: xw,
          Vb: sw
        } = Sw, Kw = ww ?? Sw.memoryMaximumBytes;
        Sw = null === sw.compiled ? Pw(dw, xw, Kw) : Vw(dw, xw, sw.compiled, Kw)
      }
      return Sw.loaded
    }

    function Nw(ww, dw, xw) {
      if (null !== Sw) return (0, Kw.d)([]);
      const sw = ww.filter((ww => !Hw.has(ww.name))).map((ww => {
        const sw = new AbortController,
          Ow = () => {
            Cw.downloaded = !1, null !== Sw && sw.abort()
          },
          Cw = {
            compiled: (0, ow.e)((() => (0, Ww.e)(ww, (0, vw.b)(ww.name, "ahead"), {
              priority: dw,
              Sw: sw.signal,
              onProgress: xw,
              onDownloaded: () => {
                Cw.downloaded = !0
              },
              onRefetch: Ow,
              retries: {
                onRetry: Ow
              }
            }))),
            cancel: sw,
            downloaded: !1,
            state: "compiling"
          };
        return Hw.set(ww.name, Cw), (0, Kw.h)((dw => {
          (0, Kw.q)(Cw.compiled, (() => {
            Cw.downloaded = !0, Cw.state = "compiled", dw()
          }), (xw => {
            Cw.state = "failed", sw.signal.aborted || console.warn(`Bloxd wasm: ${ww.name}'s compile ahead of the load failed: the load compiles it afresh`, xw), dw()
          }))
        }))
      }));
      return (0, Kw.d)(sw)
    }

    function Pw(ww, dw, xw) {
      mw ??= Dw(dw.name === ww.name ? [ww.name] : [ww.name, dw.name]);
      const ow = {
          compiled: null
        },
        vw = (0, sw.A)((async () => {
          (0, Ow.j)(), bw.clear();
          const xw = Ew(ww),
            sw = dw.name === ww.name ? xw : Ew(dw);
          for (const {
              cancel: ww
            }
            of Hw.values()) ww.abort();
          Hw.clear(), await (0, Kw.d)([xw, sw]);
          const vw = await xw,
            Ww = await sw;
          return (0, Ow.j)(), ow.compiled = {
            module: vw,
            workerModule: Ww
          }, ow.compiled
        }), ww, xw);
      return {
        build: ww,
        workers: dw,
        memoryMaximumBytes: xw,
        loaded: vw,
        Vb: ow,
        recycled: !1
      }
    }

    function yw(ww) {
      return bw.get(ww)
    }

    function Ew(ww) {
      let dw = performance.now();
      const xw = Hw.get(ww.name);
      Hw.delete(ww.name);
      const sw = !0 === xw?.downloaded ? xw : void 0;
      return void 0 !== xw && void 0 === sw && xw.cancel.abort(), (0, Kw.h)(((xw, vw) => {
        const Ow = (sw, Kw) => {
            bw.set(ww.name, {
              path: Kw,
              ms: performance.now() - dw
            }), xw(sw)
          },
          Ww = () => {
            (0, Kw.q)(Jw(ww, "load", {}, (() => {
              (0, ow.l)() && (dw = performance.now())
            })), (ww => {
              let {
                module: dw,
                path: xw
              } = ww;
              Ow(dw, xw)
            }), vw)
          };
        void 0 === sw ? Ww() : (0, Kw.q)(sw.compiled, (ww => {
          Ow(ww, "ahead")
        }), Ww)
      }))
    }
    async function fw(ww, dw) {
      const {
        module: xw
      } = await Jw(ww, "optional", {
        retries: dw
      });
      return xw
    }
    async function Jw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        sw = arguments.length > 3 ? arguments[3] : void 0;
      const Kw = () => (sw?.(), (0, Ww.i)(ww, (0, vw.b)(ww.name, dw), xw));
      return await ("optional" === dw ? (0, ow.i)(Kw) : (0, ow.e)(Kw))
    }
  },
  44542: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => sw
    });
    const sw = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new xw.U(xw(44549))
      }
    };
    const Kw = {
      name: "bloxd_wasm_models",
      url: function() {
        return new xw.U(xw(44554))
      }
    }
  },
  42100: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww,
      i: () => Sw,
      l: () => Cw,
      o: () => ow
    });
    var sw = xw(4193);
    let Kw = null;

    function ow() {
      if (null === Kw) {
        const ww = (0, sw.h)((ww => {
          ww()
        }));
        Kw = {
          core: ww,
          optional: ww
        }
      }
    }

    function vw(ww) {
      return (0, sw.h)((dw => {
        const xw = () => {
          dw()
        };
        (0, sw.q)(ww, xw, xw)
      }))
    }

    function Ow(ww, dw) {
      return (0, sw.h)(((xw, Kw) => {
        const ow = () => {
          let ww;
          try {
            ww = dw()
          } catch (ow) {
            return void Kw(ow)
          }(0, sw.q)(ww, xw, Kw)
        };
        (0, sw.q)(ww, ow, ow)
      }))
    }

    function Ww(ww) {
      if (null === Kw) return ww();
      const dw = Ow(Kw.core, ww);
      return Kw.core = vw(dw), dw
    }

    function Sw(ww) {
      if (null === Kw) return ww();
      const dw = Kw.optional,
        xw = Ow((0, sw.h)((ww => {
          const xw = () => {
              ww()
            },
            ow = () => {
              (0, sw.q)((0, sw.h)((ww => {
                const dw = () => {
                  const xw = Kw?.core;
                  if (void 0 === xw) return void ww();
                  const ow = () => {
                    Kw?.core === xw ? ww() : dw()
                  };
                  (0, sw.q)(xw, ow, ow)
                };
                dw()
              })), xw, xw)
            };
          (0, sw.q)(dw, ow, ow)
        })), ww);
      return Kw.optional = vw(xw), xw
    }

    function Cw() {
      return null !== Kw
    }
  },
  10990: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(4181);
    const Kw = {
      bloxd_wasm: () => "e3a89bc6e16df388499889a90069dc484d1c28722ef4f50e5654496322ecb535",
      bloxd_wasm_client: () => "ef91c4d3fbc573ef43a286a1653f6f6788250e2cc87dc24b9c42eefa91cad880",
      bloxd_wasm_workers: () => "0eddc6b1b4bcded0372b5756a5e704d5c22ed322e121ae7a9b1fab2536d8cfaf",
      bloxd_wasm_models: () => "429855f630664589f47966d19bef63f9a3bae0c50d22494cc50a270a3e5074d1",
      bloxd_wasm_webgpu: () => "e8bb6a8efe7a4a5a6d15f73e4012fe2d2965c3956440a18c6cc4bfced0303a9d",
      bloxd_wasm_webgl: () => "fc9d8b4c39337b6f3d66fa7cdab40e1362bfb48fbcd9d6ca6486d25f6a475f6a",
      bloxd_wasm_webgl1: () => "c9f418f4a2a04ea1109140dc389120d812144bcb3d757065c978d4a28006bedf",
      bloxd_wasm_replay: () => "153c6f3bb0455507701dab703abdc57d2b6f319fc0b5d19aa6c142c424fc2a90",
      bloxd_wasm_recorder: () => "c598d255aae0e6a438d3017ef7dab0ea25340249628c24d4cfd53096af4eacf3",
      bloxd_wasm_anim: () => "cc2e1832287c3b7256daf03442f99a8c73d5006ccd7f12449240474047b1b178",
      bloxd_wasm_textures: () => "424a8dce4eea5c72ce561490df585d0f094eb45a8011d18d3519586a3e05fe9e",
      bloxd_wasm_shader_pack: () => "2f976eae6b7185ecd186b7c3ad9cf8072a1a39c97cdab625007a2cbb29282d4f"
    };
    var ow = xw(8244);

    function vw(ww, dw) {
      const xw = Object.prototype.hasOwnProperty.call(Kw, ww) ? Kw[ww]() : void 0;
      if (void 0 !== xw) return {
        sha256: xw,
        onMismatch: () => {
          (0, ow.g)(ww, dw)
        },
        onReloaded: () => {
          (0, ow.g)(ww, "reload")
        }
      };
      throw new sw.j(`${ww} has no release digest, so this build refuses it`)
    }
  },
  44570: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      e: () => Hw,
      f: () => Sw,
      g: () => Ww
    });
    var sw = xw(4188),
      Kw = xw(4181),
      ow = xw(44576);
    const vw = new Map;
    let Ow = null;

    function Ww(ww) {
      const dw = ww.url();
      vw.set(dw.href, {
        url: dw,
        replace: !0 === vw.get(dw.href)?.replace
      })
    }

    function Sw(ww) {
      const dw = ww.url();
      (0, ow.j)(dw), vw.set(dw.href, {
        url: dw,
        replace: !0
      })
    }

    function Cw() {
      let ww = 0;
      for (const {
          url: dw,
          replace: xw
        }
        of vw.values())(0, ow.f)(dw, xw) && ww++;
      return {
        due: vw.size - ww,
        filledBefore: ww
      }
    }

    function Hw() {
      return Ow ??= async function() {
        const ww = {
          downloaded: 0,
          failed: 0
        };
        for (const [xw, {
            url: Ow,
            replace: Ww
          }] of [...vw])
          if ((0, ow.f)(Ow, Ww)) vw.delete(xw);
          else {
            try {
              await (0, Kw.C)(Ow, {
                priority: "low",
                cache: Ww ? "reload" : "default",
                keep: !1
              })
            } catch (dw) {
              console.warn(`Bloxd wasm: ${xw} didn't download for the HTTP cache: its next load takes its copy again: ${(0,sw.h)(dw)}`), ww.failed++;
              continue
            }
            vw.delete(xw), (0, ow.m)(Ow, Ww), ww.downloaded++
          } return ww
      }().finally((() => {
        Ow = null
      })), Ow
    }
  },
  44576: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw,
      f: () => Yw,
      j: () => mw,
      k: () => bw,
      m: () => tw
    });
    const sw = "bloxd-wasmDownloaded",
      Kw = "bloxd-wasmFilled",
      ow = 12;

    function vw(ww) {
      return ww.pathname.slice(ww.pathname.lastIndexOf("/") + 1)
    }

    function Ow(ww) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const dw = JSON.parse(localStorage.getItem(ww) ?? "[]");
        return Array.isArray(dw) ? dw.filter((ww => "string" === typeof ww)) : []
      } catch (dw) {
        return console.warn(`Bloxd wasm: the record ${ww} could not be read: taking it as empty`, dw), null
      }
    }

    function Ww(ww, dw, xw) {
      try {
        localStorage.setItem(ww, JSON.stringify(dw.slice(-ow)))
      } catch (sw) {
        console.warn(`Bloxd wasm: ${xw}`, sw)
      }
    }

    function Sw(ww, dw) {
      return ww.filter((ww => ww !== dw))
    }

    function Cw(ww, dw, xw) {
      const sw = Ow(ww);
      null !== sw && Ww(ww, [...Sw(sw, dw), dw], xw)
    }

    function Hw(ww) {
      return function(ww, dw) {
        return Ow(ww)?.includes(vw(dw)) ?? !1
      }(sw, ww)
    }

    function bw(ww) {
      Cw(sw, vw(ww), `${vw(ww)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function mw(ww) {
      const dw = Ow(sw),
        xw = vw(ww);
      !0 === dw?.includes(xw) && Ww(sw, Sw(dw, xw), `${xw} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Dw(ww, dw) {
      return dw ? `${vw(ww)}#replace` : vw(ww)
    }

    function Yw(ww, dw) {
      return Ow(Kw)?.includes(Dw(ww, dw)) ?? !1
    }

    function tw(ww, dw) {
      Cw(Kw, Dw(ww, dw), `${vw(ww)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), bw(ww)
    }
  },
  44565: (ww, dw, xw) => {
    xw.d(dw, {
      i: () => uw,
      e: () => Qw,
      k: () => rw,
      n: () => jw
    });
    var sw = xw(4188),
      Kw = xw(4181),
      ow = xw(4193),
      vw = xw(44570),
      Ow = xw(44576),
      Ww = xw(8244);
    const Sw = Reflect.apply,
      Cw = "undefined" === typeof Worker ? void 0 : Worker,
      Hw = Cw?.prototype.postMessage,
      bw = Cw?.prototype.terminate,
      mw = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Dw = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Yw = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      tw = function() {
        try {
          return (0, Ww.d)(Cw, "Worker", !0) && (0, Ww.d)(Hw, "postMessage") && (0, Ww.d)(bw, "terminate") && (0, Ww.d)(Yw, "buffer") && void 0 !== mw && void 0 !== Dw
        } catch {
          return !1
        }
      }();
    let Mw = !1;

    function nw() {
      return tw && !Mw
    }
    class Vw {
      worker = null;
      failed = !1;
      constructor() {
        if (nw()) try {
          this.worker = Nw(), Sw(mw, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ww = this.worker;
        if (this.worker = null, null !== ww && this.failed) throw Sw(bw, ww, []), new Error("it did not run");
        return ww
      }
      stop() {
        const ww = this.worker;
        this.worker = null, null !== ww && Sw(bw, ww, [])
      }
    }
    class Iw {
      decoded;
      worker;
      reject;
      constructor(ww, dw, xw, vw, Ow) {
        try {
          this.worker = Ow?.take() ?? Nw()
        } catch (Cw) {
          throw Mw = !0, new Error(`The zstd decoder's worker did not start: ${(0,sw.h)(Cw)}`)
        }
        const Ww = this.worker;
        this.decoded = (0, ow.h)(((dw, ow) => {
          this.reject = ow;
          const Ow = (ww, dw) => {
            Sw(mw, Ww, [ww, dw])
          };
          Ow("message", (ww => {
            vw();
            try {
              const ow = Sw(Dw, ww, []);
              if (!0 === ow) dw();
              else {
                if ("string" === typeof ow) throw ow.startsWith(sw.d) && (Mw = !0), new Error(ow);
                xw(ow, Sw(Kw.r, ow, []))
              }
            } catch (Cw) {
              ow(Cw)
            }
          })), Ow("error", (() => {
            Mw = !0, ow(new Error("The zstd decoder's worker did not run"))
          })), Ow("messageerror", (() => {
            ow(new Error(`${ww}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Kw.P)(this.decoded), Sw(Hw, Ww, [
          [ww, dw]
        ])
      }
      push(ww) {
        Sw(Hw, this.worker, [ww, [Sw(Yw, ww, [])]])
      }
      end() {
        Sw(Hw, this.worker, [null])
      }
      markWorkerFailed() {
        Mw = !0
      }
      fail(ww) {
        this.reject(ww), this.terminate()
      }
      terminate() {
        Sw(bw, this.worker, [])
      }
    }

    function Nw() {
      if (globalThis.Worker !== Cw) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(xw.p + xw.u(95), xw.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Pw = Reflect.apply,
      yw = ArrayBuffer,
      Ew = "undefined" === typeof Response ? void 0 : Response,
      fw = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Jw = function() {
        let ww;
        void 0 !== fw && new fw({
          __proto__: null,
          start(dw) {
            const {
              enqueue: xw,
              close: sw,
              error: Kw
            } = Object.getPrototypeOf(dw);
            ww = {
              enqueue: xw,
              close: sw,
              error: Kw
            }
          }
        }, {
          __proto__: null
        });
        return ww
      }(),
      pw = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Jw && (0, Ww.d)(Ew, "Response", !0) && (0, Ww.d)(fw, "ReadableStream", !0) && (0, Ww.d)(Jw.enqueue, "enqueue") && (0, Ww.d)(Jw.close, "close") && (0, Ww.d)(Jw.error, "error") && (0, Ww.d)(Kw.X, "body") && (0, Ww.d)(Kw.H, "getReader") && (0, Ww.d)(Kw.T, "read")
        } catch {
          return !1
        }
      }();
    async function Tw(ww, dw, xw, vw, Ow, Ww, Sw) {
      const Cw = new yw(dw),
        {
          controller: Hw,
          compiled: bw
        } = function(ww) {
          try {
            let ww;
            const dw = new fw({
                __proto__: null,
                start(dw) {
                  ww = dw
                }
              }, {
                __proto__: null
              }),
              xw = new Ew(dw, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ww,
              compiled: (0, Kw.P)((0, Kw.w)((0, Kw.cb)(xw)))
            }
          } catch (dw) {
            throw new Error(`${ww} could not be streamed into a compile: ${(0,sw.h)(dw)}`)
          }
        }(ww),
        {
          enqueue: mw,
          close: Dw,
          error: Yw
        } = Jw,
        tw = ww => {
          try {
            Pw(Yw, Hw, [ww])
          } catch {}
        };
      let Mw = 0;
      const nw = (xw, sw) => {
        if (Mw + sw > dw) throw new Error(`${ww} decoded past its module's ${dw} bytes`);
        Pw(Kw._, new Kw.o(Cw), [new Kw.o(xw), Mw]);
        try {
          Pw(mw, Hw, [new Kw.o(Cw, Mw, sw)])
        } catch {}
        Mw += sw
      };
      let Vw, Nw;
      try {
        Vw = new Iw(ww, dw, nw, vw, Sw)
      } catch (aw) {
        throw tw(aw), aw
      }
      const pw = ww => {
        Vw.fail(ww), void 0 !== Nw && Uw(Nw)
      };
      let Tw = !1;
      xw.addEventListener("abort", (() => {
        Tw && Vw.markWorkerFailed(), pw(new Error(`${ww} stalled`))
      }), {
        once: !0
      }), (0, ow.q)(bw, (() => {}), pw);
      try {
        let Ww;
        try {
          Ww = await fetch(ww, {
            signal: xw
          })
        } catch (aw) {
          throw new Error(`Fetching ${ww} failed: ${(0,sw.h)(aw)}`)
        }
        const {
          ok: Sw,
          status: Cw,
          body: Hw
        } = function(ww, dw) {
          try {
            const {
              ok: ww,
              status: xw
            } = dw;
            return {
              ok: ww,
              status: xw,
              body: Pw(Kw.X, dw, [])
            }
          } catch {
            throw new Error(`${ww} came in a response a page script made`)
          }
        }(ww, Ww);
        if (!Sw) throw new Error(`Fetching ${ww} failed: HTTP ${Cw}`);
        vw();
        const bw = Pw(Kw.H, Hw, []);
        Nw = bw;
        const mw = () => {
          Uw(bw)
        };
        for ((0, ow.q)(Vw.decoded, mw, mw);;) {
          let dw;
          try {
            dw = await Pw(Kw.T, bw, [])
          } catch (aw) {
            throw new Error(`Downloading ${ww} failed: ${(0,sw.h)(aw)}`)
          }
          if (dw.done) break;
          vw(), Vw.push(dw.value)
        }
        if (Tw = !0, Vw.end(), await Vw.decoded, Ow(), Mw !== dw) throw new Error(`${ww} ended before its module did`)
      } catch (aw) {
        throw tw(aw), pw(aw), aw
      }
      Vw.terminate();
      try {
        Pw(Dw, Hw, [])
      } catch {}
      const iw = await bw;
      return void 0 !== Ww && await (0, Kw.t)(ww, new Kw.o(Cw), {
        sha256: Ww.sha256,
        onMismatch: () => {}
      }), iw
    }

    function Uw(ww) {
      try {
        (0, Kw.P)(ww.cancel())
      } catch {}
    }
    const iw = ".zst.bin",
      aw = 1e3;
    let Aw = !1;

    function jw() {
      Aw = !0
    }
    let hw = null;

    function qw(ww) {
      return hw ??= function() {
        const ww = new Map,
          dw = "bloxd_wasm_webgpu:6449215,bloxd_wasm_webgl:6945762,bloxd_wasm_webgl1:5608811,bloxd_wasm_workers:601215,bloxd_wasm_models:482059,bloxd_wasm_client:4116227";
        for (const xw of dw?.split(",") ?? []) {
          const [dw = "", sw] = xw.split(":"), Kw = Number(sw);
          Number.isInteger(Kw) && Kw > 0 && ww.set(dw, Kw)
        }
        return ww
      }(), hw.get(ww)
    }
    async function uw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ww = qw(ww.name);
      if (void 0 === Ww) return kw(await Qw(ww, dw, xw), "cold-wasm");
      const Sw = pw && !Aw ? new Vw : null;
      let Cw;
      try {
        if ((0, Ow.e)(ww.url()) && await async function(ww) {
            const dw = new AbortController;
            let xw;
            const sw = (0, ow.h)((ww => {
              xw = setTimeout((() => {
                dw.abort(), ww(null)
              }), aw)
            }));
            try {
              const xw = fetch(ww.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: dw.signal
                }),
                vw = await (0, ow.n)([xw, sw]);
              return !!vw?.ok && ((0, Kw.P)(vw.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(xw)
            }
          }(ww.url())) return Sw?.stop(), await async function(ww, dw, xw, Kw) {
          let ow = !1;
          const Ow = xw && {
            sha256: xw.sha256,
            onMismatch: () => {
              ow = !0
            }
          };
          try {
            return kw(await Qw(ww, Ow, {
              ...Kw,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Ww) {
            const Ow = await Rw(ww, dw, xw, null);
            if (null === Ow) {
              if (!ow) throw Ww;
              console.warn(`${(0,sw.h)(Ww)}: downloading it again past the HTTP cache`);
              const dw = await Qw(ww, xw, {
                ...Kw,
                reload: !0
              });
              return xw?.onReloaded?.(), kw(dw, "warm-reloaded")
            }
            return console.warn(`${ww.url().href} from the HTTP cache failed: ${(0,sw.h)(Ww)}: loaded its copy instead`), (0, vw.f)(ww), kw(Ow, ow ? "warm-refused" : "warm-broken")
          }
        }(ww, Ww, dw, xw);
        Cw = await Rw(ww, Ww, dw, Sw)
      } finally {
        Sw?.stop()
      }
      return null !== Cw ? ((0, vw.g)(ww), kw(Cw, "cold-worker")) : kw(await Qw(ww, dw, xw), "cold-wasm")
    }
    async function rw(ww) {
      const dw = ww.url(),
        xw = void 0 !== qw(ww.name);
      xw && (0, Ow.e)(dw) || await (0, Kw.C)((xw ? lw(ww) : null) ?? dw, {
        priority: "low",
        keep: !1
      })
    }

    function lw(ww) {
      return !Aw && pw && nw() ? `${ww.url().href}${iw}` : null
    }

    function kw(ww, dw) {
      return {
        __proto__: null,
        module: ww,
        path: dw
      }
    }

    function Qw(ww, dw, xw) {
      return void 0 === qw(ww.name) ? (0, Kw.B)(ww.url(), dw, xw) : (0, Kw.B)(ww.url(), dw, {
        ...xw,
        hideThen: !0,
        onDownloaded: () => {
          (0, Ow.k)(ww.url()), xw.onDownloaded?.()
        }
      })
    }
    async function Rw(ww, dw, xw, ow) {
      const vw = lw(ww);
      if (null === vw) return null;
      try {
        return await (0, Kw.bb)(vw, ((ww, sw, Kw) => Tw(vw, dw, ww, sw, Kw, xw, ow)))
      } catch (Ow) {
        return console.warn(`${(0,sw.h)(Ow)}: loading ${ww.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);