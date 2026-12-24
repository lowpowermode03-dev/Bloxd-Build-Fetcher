export const id = 203;
export const ids = [203];
export const modules = {
  44031: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      c: () => Gi
    });
    var ei = Ui(41566),
      Ri = Ui(44040),
      Wi = Ui(6256),
      mi = Ui(3144);

    function li() {
      (0, mi.i)() && (0, ei.j)()
    }

    function Gi() {
      (0, Wi.i)() && (0, Ri.h)()
    }
  },
  44055: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii,
      f: () => vi
    });
    var ei = Ui(44058),
      Ri = Ui(44012),
      Wi = Ui(7160),
      mi = Ui(1004),
      li = Ui(41820),
      Gi = Ui(44031);
    async function Ii(ii, ui) {
      return await Promise.all([(0, Wi.g)(void 0, !0), (0, mi.i)()]), (0, Gi.b)(), (0, Gi.c)(), (0, ei.o)(ii, Ri.f, {
        ...ui,
        memoryMaximumBytes: (0, li.r)()
      })
    }
    async function vi() {
      return await (0, Wi.g)(void 0, !0), (0, ei.s)((0, li.r)())
    }
  },
  44023: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/bloxd_wasm_models_bg.50779b3ddf4f24531d13.wasm"
  },
  44017: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/bloxd_wasm_workers_bg.a41c7372a067cf488859.wasm"
  },
  44058: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => zi,
      e: () => Oi,
      f: () => gi,
      i: () => Xi,
      k: () => Ti,
      o: () => Qi,
      p: () => Yi,
      s: () => si
    });
    var ei = Ui(3390),
      Ri = Ui(3409),
      Wi = Ui(41566),
      mi = Ui(10615),
      li = Ui(7858),
      Gi = Ui(44040);
    let Ii = null,
      vi = !1;
    const Si = new Map,
      Pi = new Map;
    let Di = null;

    function Zi(ii) {
      const ui = ui => ii.filter((ii => Si.get(ii)?.state === ui)).length,
        Ui = ui("compiled");
      return Ui > 0 && Ui === ii.length ? "compiled" : Ui + ui("compiling") > 0 ? "compiling" : "none"
    }

    function Xi() {
      return Di ?? Zi([...Si.keys()])
    }

    function Qi(ii, ui, Ui) {
      if (null === Ii) Ii = ti(ii, ui, Ui?.memoryMaximumBytes);
      else if (function(ii, ui, Ui) {
          ui !== ii.build ? console.warn(`Bloxd wasm: ${ui.name} was asked for after ${ii.build.name} started loading, which this thread keeps`) : Ui.name !== ii.workers.name && console.warn(`Bloxd wasm: ${Ui.name} was asked for workers after ${ii.workers.name}, which this thread keeps`)
        }(Ii, ii, ui), Ii.recycled && null !== Ii.OS.compiled) return Ii = di(Ii.build, Ii.workers, Ii.OS.compiled, Ui?.memoryMaximumBytes ?? Ii.memoryMaximumBytes), Ii.loaded;
      return Ui?.reloadFailedDownload && !vi && (0, ei.Y)() && (vi = !0, Ii = ti(Ii.build, Ii.workers, Ii.memoryMaximumBytes)), Ii.loaded
    }

    function zi() {
      return null !== Ii && !Ii.recycled && null !== Ii.OS.compiled && "ready" === (0, ei.u)() && (0, ei.g)() === Ii.build && "function" === typeof Ii.build.bindings.ZD
    }

    function Yi() {
      return !(null === Ii || !zi()) && (Ii.build.bindings.ZD(), (0, ei._)(), Pi.clear(), Ii = {
        ...Ii,
        loaded: (0, Ri.j)((ii => {
          ii(!1)
        })),
        recycled: !0
      }, !0)
    }

    function di(ii, ui, Ui, Ri) {
      const Wi = (0, ei.F)((() => ((0, li.p)(), Pi.clear(), Pi.set(ii.name, {
        path: "OS",
        ms: 0
      }), Pi.set(ui.name, {
        path: "OS",
        ms: 0
      }), Promise.resolve(Ui))), ii, Ri);
      return {
        build: ii,
        workers: ui,
        memoryMaximumBytes: Ri,
        loaded: Wi,
        OS: {
          compiled: Ui
        },
        recycled: !1
      }
    }

    function si(ii) {
      if (null === Ii) return (0, Ri.j)((ii => {
        ii(!1)
      }));
      if (!Ii.recycled && (0, ei.V)()) {
        const {
          build: ui,
          workers: Ui,
          OS: ei
        } = Ii, Ri = ii ?? Ii.memoryMaximumBytes;
        Ii = null === ei.compiled ? ti(ui, Ui, Ri) : di(ui, Ui, ei.compiled, Ri)
      }
      return Ii.loaded
    }

    function Oi(ii, ui, Ui) {
      if (null !== Ii) return (0, Ri.f)([]);
      const ei = ii.filter((ii => !Si.has(ii.name))).map((ii => {
        const ei = new AbortController,
          li = () => {
            vi.downloaded = !1, null !== Ii && ei.abort()
          },
          vi = {
            compiled: (0, Wi.e)((() => (0, Gi.c)(ii, (0, mi.d)(ii.name, "ahead"), {
              priority: ui,
              YU: ei.signal,
              onProgress: Ui,
              onDownloaded: () => {
                vi.downloaded = !0
              },
              onRefetch: li,
              retries: {
                onRetry: li
              }
            }))),
            cancel: ei,
            downloaded: !1,
            state: "compiling"
          };
        return Si.set(ii.name, vi), (0, Ri.j)((ui => {
          (0, Ri.s)(vi.compiled, (() => {
            vi.downloaded = !0, vi.state = "compiled", ui()
          }), (Ui => {
            vi.state = "failed", ei.signal.aborted || console.warn(`Bloxd wasm: ${ii.name}'s compile ahead of the load failed: the load compiles it afresh`, Ui), ui()
          }))
        }))
      }));
      return (0, Ri.f)(ei)
    }

    function ti(ii, ui, Ui) {
      Di ??= Zi(ui.name === ii.name ? [ii.name] : [ii.name, ui.name]);
      const Wi = {
          compiled: null
        },
        mi = (0, ei.F)((async () => {
          (0, li.p)(), Pi.clear();
          const Ui = qi(ii),
            ei = ui.name === ii.name ? Ui : qi(ui);
          for (const {
              cancel: ii
            }
            of Si.values()) ii.abort();
          Si.clear(), await (0, Ri.f)([Ui, ei]);
          const mi = await Ui,
            Gi = await ei;
          return (0, li.p)(), Wi.compiled = {
            module: mi,
            workerModule: Gi
          }, Wi.compiled
        }), ii, Ui);
      return {
        build: ii,
        workers: ui,
        memoryMaximumBytes: Ui,
        loaded: mi,
        OS: Wi,
        recycled: !1
      }
    }

    function Ti(ii) {
      return Pi.get(ii)
    }

    function qi(ii) {
      let ui = performance.now();
      const Ui = Si.get(ii.name);
      Si.delete(ii.name);
      const ei = !0 === Ui?.downloaded ? Ui : void 0;
      return void 0 !== Ui && void 0 === ei && Ui.cancel.abort(), (0, Ri.j)(((Ui, mi) => {
        const li = (ei, Ri) => {
            Pi.set(ii.name, {
              path: Ri,
              ms: performance.now() - ui
            }), Ui(ei)
          },
          Gi = () => {
            (0, Ri.s)(ri(ii, "load", {}, (() => {
              (0, Wi.h)() && (ui = performance.now())
            })), (ii => {
              let {
                module: ui,
                path: Ui
              } = ii;
              li(ui, Ui)
            }), mi)
          };
        void 0 === ei ? Gi() : (0, Ri.s)(ei.compiled, (ii => {
          li(ii, "ahead")
        }), Gi)
      }))
    }
    async function gi(ii, ui) {
      const {
        module: Ui
      } = await ri(ii, "optional", {
        retries: ui
      });
      return Ui
    }
    async function ri(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        ei = arguments.length > 3 ? arguments[3] : void 0;
      const Ri = () => (ei?.(), (0, Gi.d)(ii, (0, mi.d)(ii.name, ui), Ui));
      return await ("optional" === ui ? (0, Wi.f)(Ri) : (0, Wi.e)(Ri))
    }
  },
  44012: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      f: () => ei
    });
    const ei = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Ui.U(Ui(44017))
      }
    };
    const Ri = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Ui.U(Ui(44023))
      }
    }
  },
  41566: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      f: () => Ii,
      h: () => vi,
      j: () => Wi
    });
    var ei = Ui(3409);
    let Ri = null;

    function Wi() {
      if (null === Ri) {
        const ii = (0, ei.j)((ii => {
          ii()
        }));
        Ri = {
          core: ii,
          optional: ii
        }
      }
    }

    function mi(ii) {
      return (0, ei.j)((ui => {
        const Ui = () => {
          ui()
        };
        (0, ei.s)(ii, Ui, Ui)
      }))
    }

    function li(ii, ui) {
      return (0, ei.j)(((Ui, Ri) => {
        const Wi = () => {
          let ii;
          try {
            ii = ui()
          } catch (Wi) {
            return void Ri(Wi)
          }(0, ei.s)(ii, Ui, Ri)
        };
        (0, ei.s)(ii, Wi, Wi)
      }))
    }

    function Gi(ii) {
      if (null === Ri) return ii();
      const ui = li(Ri.core, ii);
      return Ri.core = mi(ui), ui
    }

    function Ii(ii) {
      if (null === Ri) return ii();
      const ui = Ri.optional,
        Ui = li((0, ei.j)((ii => {
          const Ui = () => {
              ii()
            },
            Wi = () => {
              (0, ei.s)((0, ei.j)((ii => {
                const ui = () => {
                  const Ui = Ri?.core;
                  if (void 0 === Ui) return void ii();
                  const Wi = () => {
                    Ri?.core === Ui ? ii() : ui()
                  };
                  (0, ei.s)(Ui, Wi, Wi)
                };
                ui()
              })), Ui, Ui)
            };
          (0, ei.s)(ui, Wi, Wi)
        })), ii);
      return Ri.optional = mi(Ui), Ui
    }

    function vi() {
      return null !== Ri
    }
  },
  10615: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(3395);
    const Ri = {
      bloxd_wasm: () => "7273cec2333aa5aa6a83d9b3e8a837fd0198183210cd84b1fc4fccc4ac29b3b9",
      bloxd_wasm_client: () => "64c6e5da8987777f7fc71323a390b1fef12004cbc1eeaded25bb2c1325cb0a5a",
      bloxd_wasm_workers: () => "1a3bab9ae7bb68c71e3c0754935268a6b245ebd328fea2af324f30e8f74fc0b2",
      bloxd_wasm_models: () => "930e058839bef5b3119dca1d77fce7d3d396f8d107e18cc6c55184d468b11a9e",
      bloxd_wasm_webgpu: () => "0d599a89ab41b5baada28e683a6c05b4bec0702d22b24b47a579af57d66b6639",
      bloxd_wasm_webgl: () => "66902d6ffb10d3b11604eb175f45f8ad2bc23b3e119dfeab05a79e6e332252d6",
      bloxd_wasm_webgl1: () => "397fd6225c6c62442e3f510e4fcd7936146b3ae83262e43283c4e7a6b0c3cdd3",
      bloxd_wasm_replay: () => "e603c0d6cb51791e5f75d506c5f79d16a2b2513b1f7a77d41e50f4c653b50da1",
      bloxd_wasm_recorder: () => "bf615129b4c10c8f0b091bdfea7461fac8390cafcf96c45ed5f6a149849d7020",
      bloxd_wasm_anim: () => "3177526810935da3a50e9464e9f1f723ac4d5be4530adabc25af1090bf6ac5d1",
      bloxd_wasm_textures: () => "86b24501934a25475b54d0f3eddb5db82679b1a4a08304aac8c9ed453d4d9be4",
      bloxd_wasm_shader_pack: () => "c866b4a7080533042d4fb394e4aac1c3ebbf41d90bba7ce15b0a45599858ffd3"
    };
    var Wi = Ui(7858);

    function mi(ii, ui) {
      const Ui = Object.prototype.hasOwnProperty.call(Ri, ii) ? Ri[ii]() : void 0;
      if (void 0 !== Ui) return {
        sha256: Ui,
        onMismatch: () => {
          (0, Wi.l)(ii, ui)
        },
        onReloaded: () => {
          (0, Wi.l)(ii, "reload")
        }
      };
      throw new ei.g(`${ii} has no release digest, so this build refuses it`)
    }
  },
  44042: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      f: () => Si,
      h: () => Ii,
      l: () => Gi
    });
    var ei = Ui(3400),
      Ri = Ui(3395),
      Wi = Ui(44046);
    const mi = new Map;
    let li = null;

    function Gi(ii) {
      const ui = ii.url();
      mi.set(ui.href, {
        url: ui,
        replace: !0 === mi.get(ui.href)?.replace
      })
    }

    function Ii(ii) {
      const ui = ii.url();
      (0, Wi.k)(ui), mi.set(ui.href, {
        url: ui,
        replace: !0
      })
    }

    function vi() {
      let ii = 0;
      for (const {
          url: ui,
          replace: Ui
        }
        of mi.values())(0, Wi.h)(ui, Ui) && ii++;
      return {
        due: mi.size - ii,
        filledBefore: ii
      }
    }

    function Si() {
      return li ??= async function() {
        const ii = {
          downloaded: 0,
          failed: 0
        };
        for (const [Ui, {
            url: li,
            replace: Gi
          }] of [...mi])
          if ((0, Wi.h)(li, Gi)) mi.delete(Ui);
          else {
            try {
              await (0, Ri.I)(li, {
                priority: "low",
                cache: Gi ? "reload" : "default",
                keep: !1
              })
            } catch (ui) {
              console.warn(`Bloxd wasm: ${Ui} didn't download for the HTTP cache: its next load takes its copy again: ${(0,ei.g)(ui)}`), ii.failed++;
              continue
            }
            mi.delete(Ui), (0, Wi.q)(li, Gi), ii.downloaded++
          } return ii
      }().finally((() => {
        li = null
      })), li
    }
  },
  44046: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si,
      h: () => Xi,
      k: () => Di,
      n: () => Pi,
      q: () => Qi
    });
    const ei = "bloxd-wasmDownloaded",
      Ri = "bloxd-wasmFilled",
      Wi = 12;

    function mi(ii) {
      return ii.pathname.slice(ii.pathname.lastIndexOf("/") + 1)
    }

    function li(ii) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const ui = JSON.parse(localStorage.getItem(ii) ?? "[]");
        return Array.isArray(ui) ? ui.filter((ii => "string" === typeof ii)) : []
      } catch (ui) {
        return console.warn(`Bloxd wasm: the record ${ii} could not be read: taking it as empty`, ui), null
      }
    }

    function Gi(ii, ui, Ui) {
      try {
        localStorage.setItem(ii, JSON.stringify(ui.slice(-Wi)))
      } catch (ei) {
        console.warn(`Bloxd wasm: ${Ui}`, ei)
      }
    }

    function Ii(ii, ui) {
      return ii.filter((ii => ii !== ui))
    }

    function vi(ii, ui, Ui) {
      const ei = li(ii);
      null !== ei && Gi(ii, [...Ii(ei, ui), ui], Ui)
    }

    function Si(ii) {
      return function(ii, ui) {
        return li(ii)?.includes(mi(ui)) ?? !1
      }(ei, ii)
    }

    function Pi(ii) {
      vi(ei, mi(ii), `${mi(ii)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Di(ii) {
      const ui = li(ei),
        Ui = mi(ii);
      !0 === ui?.includes(Ui) && Gi(ei, Ii(ui, Ui), `${Ui} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Zi(ii, ui) {
      return ui ? `${mi(ii)}#replace` : mi(ii)
    }

    function Xi(ii, ui) {
      return li(Ri)?.includes(Zi(ii, ui)) ?? !1
    }

    function Qi(ii, ui) {
      vi(Ri, Zi(ii, ui), `${mi(ii)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Pi(ii)
    }
  },
  44040: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ki,
      c: () => xi,
      f: () => ci,
      h: () => fi
    });
    var ei = Ui(3400),
      Ri = Ui(3395),
      Wi = Ui(3409),
      mi = Ui(44042),
      li = Ui(44046),
      Gi = Ui(7858);
    const Ii = Reflect.apply,
      vi = "undefined" === typeof Worker ? void 0 : Worker,
      Si = vi?.prototype.postMessage,
      Pi = vi?.prototype.terminate,
      Di = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Zi = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Xi = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Qi = function() {
        try {
          return (0, Gi.d)(vi, "Worker", !0) && (0, Gi.d)(Si, "postMessage") && (0, Gi.d)(Pi, "terminate") && (0, Gi.d)(Xi, "buffer") && void 0 !== Di && void 0 !== Zi
        } catch {
          return !1
        }
      }();
    let zi = !1;

    function Yi() {
      return Qi && !zi
    }
    class di {
      worker = null;
      failed = !1;
      constructor() {
        if (Yi()) try {
          this.worker = Oi(), Ii(Di, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ii = this.worker;
        if (this.worker = null, null !== ii && this.failed) throw Ii(Pi, ii, []), new Error("it did not run");
        return ii
      }
      stop() {
        const ii = this.worker;
        this.worker = null, null !== ii && Ii(Pi, ii, [])
      }
    }
    class si {
      decoded;
      worker;
      reject;
      constructor(ii, ui, Ui, mi, li) {
        try {
          this.worker = li?.take() ?? Oi()
        } catch (vi) {
          throw zi = !0, new Error(`The zstd decoder's worker did not start: ${(0,ei.g)(vi)}`)
        }
        const Gi = this.worker;
        this.decoded = (0, Wi.j)(((ui, Wi) => {
          this.reject = Wi;
          const li = (ii, ui) => {
            Ii(Di, Gi, [ii, ui])
          };
          li("message", (ii => {
            mi();
            try {
              const Wi = Ii(Zi, ii, []);
              if (!0 === Wi) ui();
              else {
                if ("string" === typeof Wi) throw Wi.startsWith(ei.d) && (zi = !0), new Error(Wi);
                Ui(Wi, Ii(Ri.s, Wi, []))
              }
            } catch (vi) {
              Wi(vi)
            }
          })), li("error", (() => {
            zi = !0, Wi(new Error("The zstd decoder's worker did not run"))
          })), li("messageerror", (() => {
            Wi(new Error(`${ii}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Ri.X)(this.decoded), Ii(Si, Gi, [
          [ii, ui]
        ])
      }
      push(ii) {
        Ii(Si, this.worker, [ii, [Ii(Xi, ii, [])]])
      }
      end() {
        Ii(Si, this.worker, [null])
      }
      markWorkerFailed() {
        zi = !0
      }
      fail(ii) {
        this.reject(ii), this.terminate()
      }
      terminate() {
        Ii(Pi, this.worker, [])
      }
    }

    function Oi() {
      if (globalThis.Worker !== vi) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Ui.p + Ui.u(94), Ui.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const ti = Reflect.apply,
      Ti = ArrayBuffer,
      qi = "undefined" === typeof Response ? void 0 : Response,
      gi = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      ri = function() {
        let ii;
        void 0 !== gi && new gi({
          __proto__: null,
          start(ui) {
            const {
              enqueue: Ui,
              close: ei,
              error: Ri
            } = Object.getPrototypeOf(ui);
            ii = {
              enqueue: Ui,
              close: ei,
              error: Ri
            }
          }
        }, {
          __proto__: null
        });
        return ii
      }(),
      ki = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== ri && (0, Gi.d)(qi, "Response", !0) && (0, Gi.d)(gi, "ReadableStream", !0) && (0, Gi.d)(ri.enqueue, "enqueue") && (0, Gi.d)(ri.close, "close") && (0, Gi.d)(ri.error, "error") && (0, Gi.d)(Ri.bb, "body") && (0, Gi.d)(Ri.Q, "getReader") && (0, Gi.d)(Ri.Z, "read")
        } catch {
          return !1
        }
      }();
    async function ji(ii, ui, Ui, mi, li, Gi, Ii) {
      const vi = new Ti(ui),
        {
          controller: Si,
          compiled: Pi
        } = function(ii) {
          try {
            let ii;
            const ui = new gi({
                __proto__: null,
                start(ui) {
                  ii = ui
                }
              }, {
                __proto__: null
              }),
              Ui = new qi(ui, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ii,
              compiled: (0, Ri.X)((0, Ri.y)((0, Ri.hb)(Ui)))
            }
          } catch (ui) {
            throw new Error(`${ii} could not be streamed into a compile: ${(0,ei.g)(ui)}`)
          }
        }(ii),
        {
          enqueue: Di,
          close: Zi,
          error: Xi
        } = ri,
        Qi = ii => {
          try {
            ti(Xi, Si, [ii])
          } catch {}
        };
      let zi = 0;
      const Yi = (Ui, ei) => {
        if (zi + ei > ui) throw new Error(`${ii} decoded past its module's ${ui} bytes`);
        ti(Ri.db, new Ri.m(vi), [new Ri.m(Ui), zi]);
        try {
          ti(Di, Si, [new Ri.m(vi, zi, ei)])
        } catch {}
        zi += ei
      };
      let di, Oi;
      try {
        di = new si(ii, ui, Yi, mi, Ii)
      } catch (Hi) {
        throw Qi(Hi), Hi
      }
      const ki = ii => {
        di.fail(ii), void 0 !== Oi && ni(Oi)
      };
      let ji = !1;
      Ui.addEventListener("abort", (() => {
        ji && di.markWorkerFailed(), ki(new Error(`${ii} stalled`))
      }), {
        once: !0
      }), (0, Wi.s)(Pi, (() => {}), ki);
      try {
        let Gi;
        try {
          Gi = await fetch(ii, {
            signal: Ui
          })
        } catch (Hi) {
          throw new Error(`Fetching ${ii} failed: ${(0,ei.g)(Hi)}`)
        }
        const {
          ok: Ii,
          status: vi,
          body: Si
        } = function(ii, ui) {
          try {
            const {
              ok: ii,
              status: Ui
            } = ui;
            return {
              ok: ii,
              status: Ui,
              body: ti(Ri.bb, ui, [])
            }
          } catch {
            throw new Error(`${ii} came in a response a page script made`)
          }
        }(ii, Gi);
        if (!Ii) throw new Error(`Fetching ${ii} failed: HTTP ${vi}`);
        mi();
        const Pi = ti(Ri.Q, Si, []);
        Oi = Pi;
        const Di = () => {
          ni(Pi)
        };
        for ((0, Wi.s)(di.decoded, Di, Di);;) {
          let ui;
          try {
            ui = await ti(Ri.Z, Pi, [])
          } catch (Hi) {
            throw new Error(`Downloading ${ii} failed: ${(0,ei.g)(Hi)}`)
          }
          if (ui.done) break;
          mi(), di.push(ui.value)
        }
        if (ji = !0, di.end(), await di.decoded, li(), zi !== ui) throw new Error(`${ii} ended before its module did`)
      } catch (Hi) {
        throw Qi(Hi), ki(Hi), Hi
      }
      di.terminate();
      try {
        ti(Zi, Si, [])
      } catch {}
      const Vi = await Pi;
      return void 0 !== Gi && await (0, Ri.w)(ii, new Ri.m(vi), {
        sha256: Gi.sha256,
        onMismatch: () => {}
      }), Vi
    }

    function ni(ii) {
      try {
        (0, Ri.X)(ii.cancel())
      } catch {}
    }
    const Vi = ".zst.bin",
      Hi = 1e3;
    let Ei = !1;

    function fi() {
      Ei = !0
    }
    let Ni = null;

    function yi(ii) {
      return Ni ??= function() {
        const ii = new Map,
          ui = "bloxd_wasm_webgpu:6408056,bloxd_wasm_webgl:6915867,bloxd_wasm_webgl1:5580891,bloxd_wasm_workers:513989,bloxd_wasm_models:481206,bloxd_wasm_client:4097224";
        for (const Ui of ui?.split(",") ?? []) {
          const [ui = "", ei] = Ui.split(":"), Ri = Number(ei);
          Number.isInteger(Ri) && Ri > 0 && ii.set(ui, Ri)
        }
        return ii
      }(), Ni.get(ii)
    }
    async function Ki(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Gi = yi(ii.name);
      if (void 0 === Gi) return Fi(await xi(ii, ui, Ui), "cold-wasm");
      const Ii = ki && !Ei ? new di : null;
      let vi;
      try {
        if ((0, li.e)(ii.url()) && await async function(ii) {
            const ui = new AbortController;
            let Ui;
            const ei = (0, Wi.j)((ii => {
              Ui = setTimeout((() => {
                ui.abort(), ii(null)
              }), Hi)
            }));
            try {
              const Ui = fetch(ii.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: ui.signal
                }),
                mi = await (0, Wi.q)([Ui, ei]);
              return !!mi?.ok && ((0, Ri.X)(mi.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Ui)
            }
          }(ii.url())) return Ii?.stop(), await async function(ii, ui, Ui, Ri) {
          let Wi = !1;
          const li = Ui && {
            sha256: Ui.sha256,
            onMismatch: () => {
              Wi = !0
            }
          };
          try {
            return Fi(await xi(ii, li, {
              ...Ri,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Gi) {
            const li = await ai(ii, ui, Ui, null);
            if (null === li) {
              if (!Wi) throw Gi;
              console.warn(`${(0,ei.g)(Gi)}: downloading it again past the HTTP cache`);
              const ui = await xi(ii, Ui, {
                ...Ri,
                reload: !0
              });
              return Ui?.onReloaded?.(), Fi(ui, "warm-reloaded")
            }
            return console.warn(`${ii.url().href} from the HTTP cache failed: ${(0,ei.g)(Gi)}: loaded its copy instead`), (0, mi.h)(ii), Fi(li, Wi ? "warm-refused" : "warm-broken")
          }
        }(ii, Gi, ui, Ui);
        vi = await ai(ii, Gi, ui, Ii)
      } finally {
        Ii?.stop()
      }
      return null !== vi ? ((0, mi.l)(ii), Fi(vi, "cold-worker")) : Fi(await xi(ii, ui, Ui), "cold-wasm")
    }
    async function ci(ii) {
      const ui = ii.url(),
        Ui = void 0 !== yi(ii.name);
      Ui && (0, li.e)(ui) || await (0, Ri.I)((Ui ? oi(ii) : null) ?? ui, {
        priority: "low",
        keep: !1
      })
    }

    function oi(ii) {
      return !Ei && ki && Yi() ? `${ii.url().href}${Vi}` : null
    }

    function Fi(ii, ui) {
      return {
        __proto__: null,
        module: ii,
        path: ui
      }
    }

    function xi(ii, ui, Ui) {
      return void 0 === yi(ii.name) ? (0, Ri.E)(ii.url(), ui, Ui) : (0, Ri.E)(ii.url(), ui, {
        ...Ui,
        hideThen: !0,
        onDownloaded: () => {
          (0, li.n)(ii.url()), Ui.onDownloaded?.()
        }
      })
    }
    async function ai(ii, ui, Ui, Wi) {
      const mi = oi(ii);
      if (null === mi) return null;
      try {
        return await (0, Ri.eb)(mi, ((ii, ei, Ri) => ji(mi, ui, ii, ei, Ri, Ui, Wi)))
      } catch (li) {
        return console.warn(`${(0,ei.g)(li)}: loading ${ii.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);