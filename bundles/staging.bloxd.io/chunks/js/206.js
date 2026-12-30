export const id = 206;
export const ids = [206];
export const modules = {
  44492: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      g: () => Ym
    });
    var am = Qm(41947),
      Xm = Qm(44496),
      Om = Qm(6608),
      nm = Qm(3265);

    function gm() {
      (0, nm.i)() && (0, am.g)()
    }

    function Ym() {
      (0, Om.h)() && (0, Xm.k)()
    }
  },
  44511: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm,
      d: () => Km
    });
    var am = Qm(44513),
      Xm = Qm(44475),
      Om = Qm(7528),
      nm = Qm(978),
      gm = Qm(42204),
      Ym = Qm(44492);
    async function cm(mm, xm) {
      return await Promise.all([(0, Om.g)(), (0, nm.k)()]), (0, Ym.c)(), (0, Ym.g)(), (0, am.p)(mm, Xm.g, {
        ...xm,
        memoryMaximumBytes: (0, gm.o)()
      })
    }
    async function Km() {
      return await (0, Om.g)(), (0, am.t)((0, gm.o)())
    }
  },
  44489: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/bloxd_wasm_models_bg.cee4d6e73210392de78a.wasm"
  },
  44483: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/bloxd_wasm_workers_bg.7761e691a0742e23df49.wasm"
  },
  44513: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => um,
      e: () => Am,
      g: () => Sm,
      k: () => Vm,
      m: () => km,
      p: () => Dm,
      r: () => Pm,
      t: () => Jm
    });
    var am = Qm(4168),
      Xm = Qm(4182),
      Om = Qm(41947),
      nm = Qm(11069),
      gm = Qm(8265),
      Ym = Qm(44496);
    let cm = null,
      Km = !1;
    const ym = new Map,
      em = new Map;
    let Fm = null;

    function bm(mm) {
      const xm = xm => mm.filter((mm => ym.get(mm)?.state === xm)).length,
        Qm = xm("compiled");
      return Qm > 0 && Qm === mm.length ? "compiled" : Qm + xm("compiling") > 0 ? "compiling" : "none"
    }

    function Vm() {
      return Fm ?? bm([...ym.keys()])
    }

    function Dm(mm, xm, Qm) {
      if (null === cm) cm = Zm(mm, xm, Qm?.memoryMaximumBytes);
      else if (function(mm, xm, Qm) {
          xm !== mm.build ? console.warn(`Bloxd wasm: ${xm.name} was asked for after ${mm.build.name} started loading, which this thread keeps`) : Qm.name !== mm.workers.name && console.warn(`Bloxd wasm: ${Qm.name} was asked for workers after ${mm.workers.name}, which this thread keeps`)
        }(cm, mm, xm), cm.recycled && null !== cm.RK.compiled) return cm = tm(cm.build, cm.workers, cm.RK.compiled, Qm?.memoryMaximumBytes ?? cm.memoryMaximumBytes), cm.loaded;
      return Qm?.reloadFailedDownload && !Km && (0, am.$)() && (Km = !0, cm = Zm(cm.build, cm.workers, cm.memoryMaximumBytes)), cm.loaded
    }

    function um() {
      return null !== cm && !cm.recycled && null !== cm.RK.compiled && "ready" === (0, am.y)() && (0, am.k)() === cm.build && "function" === typeof cm.build.bindings.Hy
    }

    function Pm() {
      return !(null === cm || !um()) && (cm.build.bindings.Hy(), (0, am.ab)(), em.clear(), cm = {
        ...cm,
        loaded: (0, Xm.l)((mm => {
          mm(!1)
        })),
        recycled: !0
      }, !0)
    }

    function tm(mm, xm, Qm, Xm) {
      const Om = (0, am.F)((() => ((0, gm.p)(), em.clear(), em.set(mm.name, {
        path: "RK",
        ms: 0
      }), em.set(xm.name, {
        path: "RK",
        ms: 0
      }), Promise.resolve(Qm))), mm, Xm);
      return {
        build: mm,
        workers: xm,
        memoryMaximumBytes: Xm,
        loaded: Om,
        RK: {
          compiled: Qm
        },
        recycled: !1
      }
    }

    function Jm(mm) {
      if (null === cm) return (0, Xm.l)((mm => {
        mm(!1)
      }));
      if (!cm.recycled && (0, am.Z)()) {
        const {
          build: xm,
          workers: Qm,
          RK: am
        } = cm, Xm = mm ?? cm.memoryMaximumBytes;
        cm = null === am.compiled ? Zm(xm, Qm, Xm) : tm(xm, Qm, am.compiled, Xm)
      }
      return cm.loaded
    }

    function Am(mm, xm, Qm) {
      if (null !== cm) return (0, Xm.h)([]);
      const am = mm.filter((mm => !ym.has(mm.name))).map((mm => {
        const am = new AbortController,
          gm = () => {
            Km.downloaded = !1, null !== cm && am.abort()
          },
          Km = {
            compiled: (0, Om.c)((() => (0, Ym.d)(mm, (0, nm.d)(mm.name, "ahead"), {
              priority: xm,
              bQ: am.signal,
              onProgress: Qm,
              onDownloaded: () => {
                Km.downloaded = !0
              },
              onRefetch: gm,
              retries: {
                onRetry: gm
              }
            }))),
            cancel: am,
            downloaded: !1,
            state: "compiling"
          };
        return ym.set(mm.name, Km), (0, Xm.l)((xm => {
          (0, Xm.u)(Km.compiled, (() => {
            Km.downloaded = !0, Km.state = "compiled", xm()
          }), (Qm => {
            Km.state = "failed", am.signal.aborted || console.warn(`Bloxd wasm: ${mm.name}'s compile ahead of the load failed: the load compiles it afresh`, Qm), xm()
          }))
        }))
      }));
      return (0, Xm.h)(am)
    }

    function Zm(mm, xm, Qm) {
      Fm ??= bm(xm.name === mm.name ? [mm.name] : [mm.name, xm.name]);
      const Om = {
          compiled: null
        },
        nm = (0, am.F)((async () => {
          (0, gm.p)(), em.clear();
          const Qm = om(mm),
            am = xm.name === mm.name ? Qm : om(xm);
          for (const {
              cancel: mm
            }
            of ym.values()) mm.abort();
          ym.clear(), await (0, Xm.h)([Qm, am]);
          const nm = await Qm,
            Ym = await am;
          return (0, gm.p)(), Om.compiled = {
            module: nm,
            workerModule: Ym
          }, Om.compiled
        }), mm, Qm);
      return {
        build: mm,
        workers: xm,
        memoryMaximumBytes: Qm,
        loaded: nm,
        RK: Om,
        recycled: !1
      }
    }

    function km(mm) {
      return em.get(mm)
    }

    function om(mm) {
      let xm = performance.now();
      const Qm = ym.get(mm.name);
      ym.delete(mm.name);
      const am = !0 === Qm?.downloaded ? Qm : void 0;
      return void 0 !== Qm && void 0 === am && Qm.cancel.abort(), (0, Xm.l)(((Qm, nm) => {
        const gm = (am, Xm) => {
            em.set(mm.name, {
              path: Xm,
              ms: performance.now() - xm
            }), Qm(am)
          },
          Ym = () => {
            (0, Xm.u)(Tm(mm, "load", {}, (() => {
              (0, Om.f)() && (xm = performance.now())
            })), (mm => {
              let {
                module: xm,
                path: Qm
              } = mm;
              gm(xm, Qm)
            }), nm)
          };
        void 0 === am ? Ym() : (0, Xm.u)(am.compiled, (mm => {
          gm(mm, "ahead")
        }), Ym)
      }))
    }
    async function Sm(mm, xm) {
      const {
        module: Qm
      } = await Tm(mm, "optional", {
        retries: xm
      });
      return Qm
    }
    async function Tm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        am = arguments.length > 3 ? arguments[3] : void 0;
      const Xm = () => (am?.(), (0, Ym.g)(mm, (0, nm.d)(mm.name, xm), Qm));
      return await ("optional" === xm ? (0, Om.e)(Xm) : (0, Om.c)(Xm))
    }
  },
  44475: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm,
      g: () => am
    });
    const am = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Qm.U(Qm(44483))
      }
    };
    const Xm = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Qm.U(Qm(44489))
      }
    }
  },
  41947: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      e: () => cm,
      f: () => Km,
      g: () => Om
    });
    var am = Qm(4182);
    let Xm = null;

    function Om() {
      if (null === Xm) {
        const mm = (0, am.l)((mm => {
          mm()
        }));
        Xm = {
          core: mm,
          optional: mm
        }
      }
    }

    function nm(mm) {
      return (0, am.l)((xm => {
        const Qm = () => {
          xm()
        };
        (0, am.u)(mm, Qm, Qm)
      }))
    }

    function gm(mm, xm) {
      return (0, am.l)(((Qm, Xm) => {
        const Om = () => {
          let mm;
          try {
            mm = xm()
          } catch (Om) {
            return void Xm(Om)
          }(0, am.u)(mm, Qm, Xm)
        };
        (0, am.u)(mm, Om, Om)
      }))
    }

    function Ym(mm) {
      if (null === Xm) return mm();
      const xm = gm(Xm.core, mm);
      return Xm.core = nm(xm), xm
    }

    function cm(mm) {
      if (null === Xm) return mm();
      const xm = Xm.optional,
        Qm = gm((0, am.l)((mm => {
          const Qm = () => {
              mm()
            },
            Om = () => {
              (0, am.u)((0, am.l)((mm => {
                const xm = () => {
                  const Qm = Xm?.core;
                  if (void 0 === Qm) return void mm();
                  const Om = () => {
                    Xm?.core === Qm ? mm() : xm()
                  };
                  (0, am.u)(Qm, Om, Om)
                };
                xm()
              })), Qm, Qm)
            };
          (0, am.u)(xm, Om, Om)
        })), mm);
      return Xm.optional = nm(Qm), Qm
    }

    function Km() {
      return null !== Xm
    }
  },
  11069: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(4176);
    const Xm = {
      bloxd_wasm: () => "322627dcd18ed9f5187fcd654a44696aa56bc474c4c7f3d77d111ea4e4bc6ef2",
      bloxd_wasm_client: () => "83b73ae97fa9fb1271c2edbb583493976ce846b9e946979e3306c290b2f723b6",
      bloxd_wasm_workers: () => "6f724ba16b49b043c32a2f47e75d3e35b65afa513bfa6cbaacbce7cb3fd8af88",
      bloxd_wasm_models: () => "1ec358e5f84606ca5d427b4ef51fbccf6c64d5b312cbbe9b4f0de44d06da9bdc",
      bloxd_wasm_webgpu: () => "b400becfde18e5bad49f30950f1ac018cec5ac378ad3908ca7875bc761c1b7d3",
      bloxd_wasm_webgl: () => "20120ac1b09ddc62d0fe7b080febbc4c501ef97ae07b82c75495d4ac0f8ad684",
      bloxd_wasm_webgl1: () => "8a769de1ef15ebe1c9d9f219fa7dcf2cdf1474fd7bee7b101af69ab96550e9c8",
      bloxd_wasm_replay: () => "4b599687275f9463da17222c8dd82e12898ce899197fe8e3559739c055742fe3",
      bloxd_wasm_recorder: () => "c6b414eb38ae8354fbcbf981a5d45e6884be2b5aee62bb43ac77f86b503dca49",
      bloxd_wasm_anim: () => "e974d3dc478344047d0475be9d3bf84ceefb2eba62f3043f502328b4fc40d05d",
      bloxd_wasm_textures: () => "0c46d9a17a7f7b3692f8bc1e14281a93ef62655a6a788ff5deefe242545f3bc5",
      bloxd_wasm_shader_pack: () => "a729c00b2d3047b6338485eb9fa6eb683834e184f209428e66c201123348b328"
    };
    var Om = Qm(8265);

    function nm(mm, xm) {
      const Qm = Object.prototype.hasOwnProperty.call(Xm, mm) ? Xm[mm]() : void 0;
      if (void 0 !== Qm) return {
        sha256: Qm,
        onMismatch: () => {
          (0, Om.o)(mm, xm)
        },
        onReloaded: () => {
          (0, Om.o)(mm, "reload")
        }
      };
      throw new am.h(`${mm} has no release digest, so this build refuses it`)
    }
  },
  44499: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Km,
      g: () => ym,
      k: () => cm,
      o: () => Ym
    });
    var am = Qm(4180),
      Xm = Qm(4176),
      Om = Qm(44502);
    const nm = new Map;
    let gm = null;

    function Ym(mm) {
      const xm = mm.url();
      nm.set(xm.href, {
        url: xm,
        replace: !0 === nm.get(xm.href)?.replace
      })
    }

    function cm(mm) {
      const xm = mm.url();
      (0, Om.h)(xm), nm.set(xm.href, {
        url: xm,
        replace: !0
      })
    }

    function Km() {
      let mm = 0;
      for (const {
          url: xm,
          replace: Qm
        }
        of nm.values())(0, Om.d)(xm, Qm) && mm++;
      return {
        due: nm.size - mm,
        filledBefore: mm
      }
    }

    function ym() {
      return gm ??= async function() {
        const mm = {
          downloaded: 0,
          failed: 0
        };
        for (const [Qm, {
            url: gm,
            replace: Ym
          }] of [...nm])
          if ((0, Om.d)(gm, Ym)) nm.delete(Qm);
          else {
            try {
              await (0, Xm.C)(gm, {
                priority: "low",
                cache: Ym ? "reload" : "default",
                keep: !1
              })
            } catch (xm) {
              console.warn(`Bloxd wasm: ${Qm} didn't download for the HTTP cache: its next load takes its copy again: ${(0,am.g)(xm)}`), mm.failed++;
              continue
            }
            nm.delete(Qm), (0, Om.l)(gm, Ym), mm.downloaded++
          } return mm
      }().finally((() => {
        gm = null
      })), gm
    }
  },
  44502: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      d: () => Vm,
      h: () => Fm,
      i: () => em,
      l: () => Dm
    });
    const am = "bloxd-wasmDownloaded",
      Xm = "bloxd-wasmFilled",
      Om = 12;

    function nm(mm) {
      return mm.pathname.slice(mm.pathname.lastIndexOf("/") + 1)
    }

    function gm(mm) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const xm = JSON.parse(localStorage.getItem(mm) ?? "[]");
        return Array.isArray(xm) ? xm.filter((mm => "string" === typeof mm)) : []
      } catch (xm) {
        return console.warn(`Bloxd wasm: the record ${mm} could not be read: taking it as empty`, xm), null
      }
    }

    function Ym(mm, xm, Qm) {
      try {
        localStorage.setItem(mm, JSON.stringify(xm.slice(-Om)))
      } catch (am) {
        console.warn(`Bloxd wasm: ${Qm}`, am)
      }
    }

    function cm(mm, xm) {
      return mm.filter((mm => mm !== xm))
    }

    function Km(mm, xm, Qm) {
      const am = gm(mm);
      null !== am && Ym(mm, [...cm(am, xm), xm], Qm)
    }

    function ym(mm) {
      return function(mm, xm) {
        return gm(mm)?.includes(nm(xm)) ?? !1
      }(am, mm)
    }

    function em(mm) {
      Km(am, nm(mm), `${nm(mm)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Fm(mm) {
      const xm = gm(am),
        Qm = nm(mm);
      !0 === xm?.includes(Qm) && Ym(am, cm(xm, Qm), `${Qm} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function bm(mm, xm) {
      return xm ? `${nm(mm)}#replace` : nm(mm)
    }

    function Vm(mm, xm) {
      return gm(Xm)?.includes(bm(mm, xm)) ?? !1
    }

    function Dm(mm, xm) {
      Km(Xm, bm(mm, xm), `${nm(mm)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), em(mm)
    }
  },
  44496: (mm, xm, Qm) => {
    Qm.d(xm, {
      g: () => Im,
      d: () => lm,
      h: () => Em,
      k: () => Um
    });
    var am = Qm(4180),
      Xm = Qm(4176),
      Om = Qm(4182),
      nm = Qm(44499),
      gm = Qm(44502),
      Ym = Qm(8265);
    const cm = Reflect.apply,
      Km = "undefined" === typeof Worker ? void 0 : Worker,
      ym = Km?.prototype.postMessage,
      em = Km?.prototype.terminate,
      Fm = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      bm = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Vm = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Dm = function() {
        try {
          return (0, Ym.g)(Km, "Worker", !0) && (0, Ym.g)(ym, "postMessage") && (0, Ym.g)(em, "terminate") && (0, Ym.g)(Vm, "buffer") && void 0 !== Fm && void 0 !== bm
        } catch {
          return !1
        }
      }();
    let um = !1;

    function Pm() {
      return Dm && !um
    }
    class tm {
      worker = null;
      failed = !1;
      constructor() {
        if (Pm()) try {
          this.worker = Am(), cm(Fm, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const mm = this.worker;
        if (this.worker = null, null !== mm && this.failed) throw cm(em, mm, []), new Error("it did not run");
        return mm
      }
      stop() {
        const mm = this.worker;
        this.worker = null, null !== mm && cm(em, mm, [])
      }
    }
    class Jm {
      decoded;
      worker;
      reject;
      constructor(mm, xm, Qm, nm, gm) {
        try {
          this.worker = gm?.take() ?? Am()
        } catch (Km) {
          throw um = !0, new Error(`The zstd decoder's worker did not start: ${(0,am.g)(Km)}`)
        }
        const Ym = this.worker;
        this.decoded = (0, Om.l)(((xm, Om) => {
          this.reject = Om;
          const gm = (mm, xm) => {
            cm(Fm, Ym, [mm, xm])
          };
          gm("message", (mm => {
            nm();
            try {
              const Om = cm(bm, mm, []);
              if (!0 === Om) xm();
              else {
                if ("string" === typeof Om) throw Om.startsWith(am.c) && (um = !0), new Error(Om);
                Qm(Om, cm(Xm.s, Om, []))
              }
            } catch (Km) {
              Om(Km)
            }
          })), gm("error", (() => {
            um = !0, Om(new Error("The zstd decoder's worker did not run"))
          })), gm("messageerror", (() => {
            Om(new Error(`${mm}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Xm.L)(this.decoded), cm(ym, Ym, [
          [mm, xm]
        ])
      }
      push(mm) {
        cm(ym, this.worker, [mm, [cm(Vm, mm, [])]])
      }
      end() {
        cm(ym, this.worker, [null])
      }
      markWorkerFailed() {
        um = !0
      }
      fail(mm) {
        this.reject(mm), this.terminate()
      }
      terminate() {
        cm(em, this.worker, [])
      }
    }

    function Am() {
      if (globalThis.Worker !== Km) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Qm.p + Qm.u(95), Qm.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Zm = Reflect.apply,
      km = ArrayBuffer,
      om = "undefined" === typeof Response ? void 0 : Response,
      Sm = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Tm = function() {
        let mm;
        void 0 !== Sm && new Sm({
          __proto__: null,
          start(xm) {
            const {
              enqueue: Qm,
              close: am,
              error: Xm
            } = Object.getPrototypeOf(xm);
            mm = {
              enqueue: Qm,
              close: am,
              error: Xm
            }
          }
        }, {
          __proto__: null
        });
        return mm
      }(),
      rm = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Tm && (0, Ym.g)(om, "Response", !0) && (0, Ym.g)(Sm, "ReadableStream", !0) && (0, Ym.g)(Tm.enqueue, "enqueue") && (0, Ym.g)(Tm.close, "close") && (0, Ym.g)(Tm.error, "error") && (0, Ym.g)(Xm.Q, "body") && (0, Ym.g)(Xm.F, "getReader") && (0, Ym.g)(Xm.M, "read")
        } catch {
          return !1
        }
      }();
    async function dm(mm, xm, Qm, nm, gm, Ym, cm) {
      const Km = new km(xm),
        {
          controller: ym,
          compiled: em
        } = function(mm) {
          try {
            let mm;
            const xm = new Sm({
                __proto__: null,
                start(xm) {
                  mm = xm
                }
              }, {
                __proto__: null
              }),
              Qm = new om(xm, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: mm,
              compiled: (0, Xm.L)((0, Xm.x)((0, Xm.W)(Qm)))
            }
          } catch (xm) {
            throw new Error(`${mm} could not be streamed into a compile: ${(0,am.g)(xm)}`)
          }
        }(mm),
        {
          enqueue: Fm,
          close: bm,
          error: Vm
        } = Tm,
        Dm = mm => {
          try {
            Zm(Vm, ym, [mm])
          } catch {}
        };
      let um = 0;
      const Pm = (Qm, am) => {
        if (um + am > xm) throw new Error(`${mm} decoded past its module's ${xm} bytes`);
        Zm(Xm.T, new Xm.l(Km), [new Xm.l(Qm), um]);
        try {
          Zm(Fm, ym, [new Xm.l(Km, um, am)])
        } catch {}
        um += am
      };
      let tm, Am;
      try {
        tm = new Jm(mm, xm, Pm, nm, cm)
      } catch (fm) {
        throw Dm(fm), fm
      }
      const rm = mm => {
        tm.fail(mm), void 0 !== Am && sm(Am)
      };
      let dm = !1;
      Qm.addEventListener("abort", (() => {
        dm && tm.markWorkerFailed(), rm(new Error(`${mm} stalled`))
      }), {
        once: !0
      }), (0, Om.u)(em, (() => {}), rm);
      try {
        let Ym;
        try {
          Ym = await fetch(mm, {
            signal: Qm
          })
        } catch (fm) {
          throw new Error(`Fetching ${mm} failed: ${(0,am.g)(fm)}`)
        }
        const {
          ok: cm,
          status: Km,
          body: ym
        } = function(mm, xm) {
          try {
            const {
              ok: mm,
              status: Qm
            } = xm;
            return {
              ok: mm,
              status: Qm,
              body: Zm(Xm.Q, xm, [])
            }
          } catch {
            throw new Error(`${mm} came in a response a page script made`)
          }
        }(mm, Ym);
        if (!cm) throw new Error(`Fetching ${mm} failed: HTTP ${Km}`);
        nm();
        const em = Zm(Xm.F, ym, []);
        Am = em;
        const Fm = () => {
          sm(em)
        };
        for ((0, Om.u)(tm.decoded, Fm, Fm);;) {
          let xm;
          try {
            xm = await Zm(Xm.M, em, [])
          } catch (fm) {
            throw new Error(`Downloading ${mm} failed: ${(0,am.g)(fm)}`)
          }
          if (xm.done) break;
          nm(), tm.push(xm.value)
        }
        if (dm = !0, tm.end(), await tm.decoded, gm(), um !== xm) throw new Error(`${mm} ended before its module did`)
      } catch (fm) {
        throw Dm(fm), rm(fm), fm
      }
      tm.terminate();
      try {
        Zm(bm, ym, [])
      } catch {}
      const Gm = await em;
      return void 0 !== Ym && await (0, Xm.v)(mm, new Xm.l(Km), {
        sha256: Ym.sha256,
        onMismatch: () => {}
      }), Gm
    }

    function sm(mm) {
      try {
        (0, Xm.L)(mm.cancel())
      } catch {}
    }
    const Gm = ".zst.bin",
      fm = 1e3;
    let hm = !1;

    function Um() {
      hm = !0
    }
    let Nm = null;

    function wm(mm) {
      return Nm ??= function() {
        const mm = new Map,
          xm = "bloxd_wasm_webgpu:6460947,bloxd_wasm_webgl:6980774,bloxd_wasm_webgl1:5615019,bloxd_wasm_workers:609749,bloxd_wasm_models:482059,bloxd_wasm_client:4120375";
        for (const Qm of xm?.split(",") ?? []) {
          const [xm = "", am] = Qm.split(":"), Xm = Number(am);
          Number.isInteger(Xm) && Xm > 0 && mm.set(xm, Xm)
        }
        return mm
      }(), Nm.get(mm)
    }
    async function Im(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ym = wm(mm.name);
      if (void 0 === Ym) return pm(await lm(mm, xm, Qm), "cold-wasm");
      const cm = rm && !hm ? new tm : null;
      let Km;
      try {
        if ((0, gm.c)(mm.url()) && await async function(mm) {
            const xm = new AbortController;
            let Qm;
            const am = (0, Om.l)((mm => {
              Qm = setTimeout((() => {
                xm.abort(), mm(null)
              }), fm)
            }));
            try {
              const Qm = fetch(mm.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: xm.signal
                }),
                nm = await (0, Om.q)([Qm, am]);
              return !!nm?.ok && ((0, Xm.L)(nm.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Qm)
            }
          }(mm.url())) return cm?.stop(), await async function(mm, xm, Qm, Xm) {
          let Om = !1;
          const gm = Qm && {
            sha256: Qm.sha256,
            onMismatch: () => {
              Om = !0
            }
          };
          try {
            return pm(await lm(mm, gm, {
              ...Xm,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Ym) {
            const gm = await Mm(mm, xm, Qm, null);
            if (null === gm) {
              if (!Om) throw Ym;
              console.warn(`${(0,am.g)(Ym)}: downloading it again past the HTTP cache`);
              const xm = await lm(mm, Qm, {
                ...Xm,
                reload: !0
              });
              return Qm?.onReloaded?.(), pm(xm, "warm-reloaded")
            }
            return console.warn(`${mm.url().href} from the HTTP cache failed: ${(0,am.g)(Ym)}: loaded its copy instead`), (0, nm.k)(mm), pm(gm, Om ? "warm-refused" : "warm-broken")
          }
        }(mm, Ym, xm, Qm);
        Km = await Mm(mm, Ym, xm, cm)
      } finally {
        cm?.stop()
      }
      return null !== Km ? ((0, nm.o)(mm), pm(Km, "cold-worker")) : pm(await lm(mm, xm, Qm), "cold-wasm")
    }
    async function Em(mm) {
      const xm = mm.url(),
        Qm = void 0 !== wm(mm.name);
      Qm && (0, gm.c)(xm) || await (0, Xm.C)((Qm ? Bm(mm) : null) ?? xm, {
        priority: "low",
        keep: !1
      })
    }

    function Bm(mm) {
      return !hm && rm && Pm() ? `${mm.url().href}${Gm}` : null
    }

    function pm(mm, xm) {
      return {
        __proto__: null,
        module: mm,
        path: xm
      }
    }

    function lm(mm, xm, Qm) {
      return void 0 === wm(mm.name) ? (0, Xm.B)(mm.url(), xm, Qm) : (0, Xm.B)(mm.url(), xm, {
        ...Qm,
        hideThen: !0,
        onDownloaded: () => {
          (0, gm.i)(mm.url()), Qm.onDownloaded?.()
        }
      })
    }
    async function Mm(mm, xm, Qm, Om) {
      const nm = Bm(mm);
      if (null === nm) return null;
      try {
        return await (0, Xm.V)(nm, ((mm, am, Xm) => dm(nm, xm, mm, am, Xm, Qm, Om)))
      } catch (gm) {
        return console.warn(`${(0,am.g)(gm)}: loading ${mm.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);