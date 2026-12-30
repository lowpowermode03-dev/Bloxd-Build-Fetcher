export const id = 205;
export const ids = [205];
export const modules = {
  44843: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      h: () => Pm
    });
    var dm = Um(42340),
      xm = Um(44848),
      Am = Um(6524),
      Dm = Um(3289);

    function Bm() {
      (0, Dm.e)() && (0, dm.i)()
    }

    function Pm() {
      (0, Am.h)() && (0, xm.i)()
    }
  },
  44866: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm,
      h: () => Fm
    });
    var dm = Um(44873),
      xm = Um(44822),
      Am = Um(7494),
      Dm = Um(966),
      Bm = Um(42589),
      Pm = Um(44843);
    async function Lm(mm, Hm) {
      return await Promise.all([(0, Am.h)(void 0, !0), (0, Dm.j)()]), (0, Pm.e)(), (0, Pm.h)(), (0, dm.m)(mm, xm.f, {
        ...Hm,
        memoryMaximumBytes: (0, Bm.n)()
      })
    }
    async function Fm() {
      return await (0, Am.h)(void 0, !0), (0, dm.p)((0, Bm.n)())
    }
  },
  44839: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/bloxd_wasm_models_bg.786be39a8fad1b8d5434.wasm"
  },
  44830: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/bloxd_wasm_workers_bg.302eccbb90bacc8adf7b.wasm"
  },
  44873: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Im,
      g: () => Mm,
      i: () => cm,
      j: () => Rm,
      l: () => Qm,
      m: () => lm,
      n: () => Nm,
      p: () => pm
    });
    var dm = Um(4159),
      xm = Um(4176),
      Am = Um(42340),
      Dm = Um(11066),
      Bm = Um(8276),
      Pm = Um(44848);
    let Lm = null,
      Fm = !1;
    const hm = new Map,
      bm = new Map;
    let am = null;

    function km(mm) {
      const Hm = Hm => mm.filter((mm => hm.get(mm)?.state === Hm)).length,
        Um = Hm("compiled");
      return Um > 0 && Um === mm.length ? "compiled" : Um + Hm("compiling") > 0 ? "compiling" : "none"
    }

    function Rm() {
      return am ?? km([...hm.keys()])
    }

    function lm(mm, Hm, Um) {
      if (null === Lm) Lm = Km(mm, Hm, Um?.memoryMaximumBytes);
      else if (function(mm, Hm, Um) {
          Hm !== mm.build ? console.warn(`Bloxd wasm: ${Hm.name} was asked for after ${mm.build.name} started loading, which this thread keeps`) : Um.name !== mm.workers.name && console.warn(`Bloxd wasm: ${Um.name} was asked for workers after ${mm.workers.name}, which this thread keeps`)
        }(Lm, mm, Hm), Lm.recycled && null !== Lm.Gh.compiled) return Lm = sm(Lm.build, Lm.workers, Lm.Gh.compiled, Um?.memoryMaximumBytes ?? Lm.memoryMaximumBytes), Lm.loaded;
      return Um?.reloadFailedDownload && !Fm && (0, dm.db)() && (Fm = !0, Lm = Km(Lm.build, Lm.workers, Lm.memoryMaximumBytes)), Lm.loaded
    }

    function Im() {
      return null !== Lm && !Lm.recycled && null !== Lm.Gh.compiled && "ready" === (0, dm.z)() && (0, dm.j)() === Lm.build && "function" === typeof Lm.build.bindings.Vb
    }

    function Nm() {
      return !(null === Lm || !Im()) && (Lm.build.bindings.Vb(), (0, dm.eb)(), bm.clear(), Lm = {
        ...Lm,
        loaded: (0, xm.g)((mm => {
          mm(!1)
        })),
        recycled: !0
      }, !0)
    }

    function sm(mm, Hm, Um, xm) {
      const Am = (0, dm.L)((() => ((0, Bm.s)(), bm.clear(), bm.set(mm.name, {
        path: "Gh",
        ms: 0
      }), bm.set(Hm.name, {
        path: "Gh",
        ms: 0
      }), Promise.resolve(Um))), mm, xm);
      return {
        build: mm,
        workers: Hm,
        memoryMaximumBytes: xm,
        loaded: Am,
        Gh: {
          compiled: Um
        },
        recycled: !1
      }
    }

    function pm(mm) {
      if (null === Lm) return (0, xm.g)((mm => {
        mm(!1)
      }));
      if (!Lm.recycled && (0, dm.ab)()) {
        const {
          build: Hm,
          workers: Um,
          Gh: dm
        } = Lm, xm = mm ?? Lm.memoryMaximumBytes;
        Lm = null === dm.compiled ? Km(Hm, Um, xm) : sm(Hm, Um, dm.compiled, xm)
      }
      return Lm.loaded
    }

    function Mm(mm, Hm, Um) {
      if (null !== Lm) return (0, xm.f)([]);
      const dm = mm.filter((mm => !hm.has(mm.name))).map((mm => {
        const dm = new AbortController,
          Bm = () => {
            Fm.downloaded = !1, null !== Lm && dm.abort()
          },
          Fm = {
            compiled: (0, Am.c)((() => (0, Pm.b)(mm, (0, Dm.b)(mm.name, "ahead"), {
              priority: Hm,
              Pm: dm.signal,
              onProgress: Um,
              onDownloaded: () => {
                Fm.downloaded = !0
              },
              onRefetch: Bm,
              retries: {
                onRetry: Bm
              }
            }))),
            cancel: dm,
            downloaded: !1,
            state: "compiling"
          };
        return hm.set(mm.name, Fm), (0, xm.g)((Hm => {
          (0, xm.l)(Fm.compiled, (() => {
            Fm.downloaded = !0, Fm.state = "compiled", Hm()
          }), (Um => {
            Fm.state = "failed", dm.signal.aborted || console.warn(`Bloxd wasm: ${mm.name}'s compile ahead of the load failed: the load compiles it afresh`, Um), Hm()
          }))
        }))
      }));
      return (0, xm.f)(dm)
    }

    function Km(mm, Hm, Um) {
      am ??= km(Hm.name === mm.name ? [mm.name] : [mm.name, Hm.name]);
      const Am = {
          compiled: null
        },
        Dm = (0, dm.L)((async () => {
          (0, Bm.s)(), bm.clear();
          const Um = qm(mm),
            dm = Hm.name === mm.name ? Um : qm(Hm);
          for (const {
              cancel: mm
            }
            of hm.values()) mm.abort();
          hm.clear(), await (0, xm.f)([Um, dm]);
          const Dm = await Um,
            Pm = await dm;
          return (0, Bm.s)(), Am.compiled = {
            module: Dm,
            workerModule: Pm
          }, Am.compiled
        }), mm, Um);
      return {
        build: mm,
        workers: Hm,
        memoryMaximumBytes: Um,
        loaded: Dm,
        Gh: Am,
        recycled: !1
      }
    }

    function Qm(mm) {
      return bm.get(mm)
    }

    function qm(mm) {
      let Hm = performance.now();
      const Um = hm.get(mm.name);
      hm.delete(mm.name);
      const dm = !0 === Um?.downloaded ? Um : void 0;
      return void 0 !== Um && void 0 === dm && Um.cancel.abort(), (0, xm.g)(((Um, Dm) => {
        const Bm = (dm, xm) => {
            bm.set(mm.name, {
              path: xm,
              ms: performance.now() - Hm
            }), Um(dm)
          },
          Pm = () => {
            (0, xm.l)(Xm(mm, "load", {}, (() => {
              (0, Am.g)() && (Hm = performance.now())
            })), (mm => {
              let {
                module: Hm,
                path: Um
              } = mm;
              Bm(Hm, Um)
            }), Dm)
          };
        void 0 === dm ? Pm() : (0, xm.l)(dm.compiled, (mm => {
          Bm(mm, "ahead")
        }), Pm)
      }))
    }
    async function cm(mm, Hm) {
      const {
        module: Um
      } = await Xm(mm, "optional", {
        retries: Hm
      });
      return Um
    }
    async function Xm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        dm = arguments.length > 3 ? arguments[3] : void 0;
      const xm = () => (dm?.(), (0, Pm.f)(mm, (0, Dm.b)(mm.name, Hm), Um));
      return await ("optional" === Hm ? (0, Am.f)(xm) : (0, Am.c)(xm))
    }
  },
  44822: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      f: () => dm
    });
    const dm = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Um.U(Um(44830))
      }
    };
    const xm = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Um.U(Um(44839))
      }
    }
  },
  42340: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      f: () => Lm,
      g: () => Fm,
      i: () => Am
    });
    var dm = Um(4176);
    let xm = null;

    function Am() {
      if (null === xm) {
        const mm = (0, dm.g)((mm => {
          mm()
        }));
        xm = {
          core: mm,
          optional: mm
        }
      }
    }

    function Dm(mm) {
      return (0, dm.g)((Hm => {
        const Um = () => {
          Hm()
        };
        (0, dm.l)(mm, Um, Um)
      }))
    }

    function Bm(mm, Hm) {
      return (0, dm.g)(((Um, xm) => {
        const Am = () => {
          let mm;
          try {
            mm = Hm()
          } catch (Am) {
            return void xm(Am)
          }(0, dm.l)(mm, Um, xm)
        };
        (0, dm.l)(mm, Am, Am)
      }))
    }

    function Pm(mm) {
      if (null === xm) return mm();
      const Hm = Bm(xm.core, mm);
      return xm.core = Dm(Hm), Hm
    }

    function Lm(mm) {
      if (null === xm) return mm();
      const Hm = xm.optional,
        Um = Bm((0, dm.g)((mm => {
          const Um = () => {
              mm()
            },
            Am = () => {
              (0, dm.l)((0, dm.g)((mm => {
                const Hm = () => {
                  const Um = xm?.core;
                  if (void 0 === Um) return void mm();
                  const Am = () => {
                    xm?.core === Um ? mm() : Hm()
                  };
                  (0, dm.l)(Um, Am, Am)
                };
                Hm()
              })), Um, Um)
            };
          (0, dm.l)(Hm, Am, Am)
        })), mm);
      return xm.optional = Dm(Um), Um
    }

    function Fm() {
      return null !== xm
    }
  },
  11066: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(4164);
    const xm = {
      bloxd_wasm: () => "080fcbd9ffbac58d49ba9377c84847c1d5dfe80b70b8fba24f0bc8e409383526",
      bloxd_wasm_client: () => "666b6bfae30aeb63e81f1018f8a6f2a248b97904b3f56df6bf3307ab64cba811",
      bloxd_wasm_workers: () => "0d16a928c179189e6ed72835047ffc10cbcf4a82b8e3c3569cb84d980695b8a9",
      bloxd_wasm_models: () => "37ce4953d6d0fb69e239b3eceb58f54ec8a2a27bce1ebc2cbb8f6f9befbccb0f",
      bloxd_wasm_webgpu: () => "78b55aa9c4c3695511bad4f0242e234c26bac055eed6d562e0c7540f55bb0466",
      bloxd_wasm_webgl: () => "08abfb1b89cb5fe1816ccde5aaedaf4fdfd933dceb3f60223a61ea7125b861e1",
      bloxd_wasm_webgl1: () => "911ba81bb545b377aeebbe66ce58dbb97db90f4a710ed6fab4a923a9508f1988",
      bloxd_wasm_replay: () => "76f9effce4c8cfb50ff0297c216d69310cdb2c54da84bf8debdded5be2c34f77",
      bloxd_wasm_recorder: () => "cbfb54e7077c7efc4f20936c2ac4b943c21d488d627ef3ada40f58b64e49bafe",
      bloxd_wasm_anim: () => "19920f553f462fb0e6c0cf2b131431ee140d429bc5bddf198b7772ae0854945e",
      bloxd_wasm_textures: () => "d055afce806e31ec8e1ce851108ef896410eb2cf2191f51783eb6409a9360780",
      bloxd_wasm_shader_pack: () => "8728b420385910319821d331bb4c3864dc3787fc95f78eac015c58bd7955d5f3"
    };
    var Am = Um(8276);

    function Dm(mm, Hm) {
      const Um = Object.prototype.hasOwnProperty.call(xm, mm) ? xm[mm]() : void 0;
      if (void 0 !== Um) return {
        sha256: Um,
        onMismatch: () => {
          (0, Am.p)(mm, Hm)
        },
        onReloaded: () => {
          (0, Am.p)(mm, "reload")
        }
      };
      throw new dm.j(`${mm} has no release digest, so this build refuses it`)
    }
  },
  44857: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      h: () => hm,
      j: () => Lm,
      m: () => Pm
    });
    var dm = Um(4171),
      xm = Um(4164),
      Am = Um(44864);
    const Dm = new Map;
    let Bm = null;

    function Pm(mm) {
      const Hm = mm.url();
      Dm.set(Hm.href, {
        url: Hm,
        replace: !0 === Dm.get(Hm.href)?.replace
      })
    }

    function Lm(mm) {
      const Hm = mm.url();
      (0, Am.g)(Hm), Dm.set(Hm.href, {
        url: Hm,
        replace: !0
      })
    }

    function Fm() {
      let mm = 0;
      for (const {
          url: Hm,
          replace: Um
        }
        of Dm.values())(0, Am.d)(Hm, Um) && mm++;
      return {
        due: Dm.size - mm,
        filledBefore: mm
      }
    }

    function hm() {
      return Bm ??= async function() {
        const mm = {
          downloaded: 0,
          failed: 0
        };
        for (const [Um, {
            url: Bm,
            replace: Pm
          }] of [...Dm])
          if ((0, Am.d)(Bm, Pm)) Dm.delete(Um);
          else {
            try {
              await (0, xm.J)(Bm, {
                priority: "low",
                cache: Pm ? "reload" : "default",
                keep: !1
              })
            } catch (Hm) {
              console.warn(`Bloxd wasm: ${Um} didn't download for the HTTP cache: its next load takes its copy again: ${(0,dm.c)(Hm)}`), mm.failed++;
              continue
            }
            Dm.delete(Um), (0, Am.j)(Bm, Pm), mm.downloaded++
          } return mm
      }().finally((() => {
        Bm = null
      })), Bm
    }
  },
  44864: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => hm,
      d: () => Rm,
      g: () => am,
      h: () => bm,
      j: () => lm
    });
    const dm = "bloxd-wasmDownloaded",
      xm = "bloxd-wasmFilled",
      Am = 12;

    function Dm(mm) {
      return mm.pathname.slice(mm.pathname.lastIndexOf("/") + 1)
    }

    function Bm(mm) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const Hm = JSON.parse(localStorage.getItem(mm) ?? "[]");
        return Array.isArray(Hm) ? Hm.filter((mm => "string" === typeof mm)) : []
      } catch (Hm) {
        return console.warn(`Bloxd wasm: the record ${mm} could not be read: taking it as empty`, Hm), null
      }
    }

    function Pm(mm, Hm, Um) {
      try {
        localStorage.setItem(mm, JSON.stringify(Hm.slice(-Am)))
      } catch (dm) {
        console.warn(`Bloxd wasm: ${Um}`, dm)
      }
    }

    function Lm(mm, Hm) {
      return mm.filter((mm => mm !== Hm))
    }

    function Fm(mm, Hm, Um) {
      const dm = Bm(mm);
      null !== dm && Pm(mm, [...Lm(dm, Hm), Hm], Um)
    }

    function hm(mm) {
      return function(mm, Hm) {
        return Bm(mm)?.includes(Dm(Hm)) ?? !1
      }(dm, mm)
    }

    function bm(mm) {
      Fm(dm, Dm(mm), `${Dm(mm)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function am(mm) {
      const Hm = Bm(dm),
        Um = Dm(mm);
      !0 === Hm?.includes(Um) && Pm(dm, Lm(Hm, Um), `${Um} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function km(mm, Hm) {
      return Hm ? `${Dm(mm)}#replace` : Dm(mm)
    }

    function Rm(mm, Hm) {
      return Bm(xm)?.includes(km(mm, Hm)) ?? !1
    }

    function lm(mm, Hm) {
      Fm(xm, km(mm, Hm), `${Dm(mm)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), bm(mm)
    }
  },
  44848: (mm, Hm, Um) => {
    Um.d(Hm, {
      f: () => Tm,
      b: () => gm,
      h: () => em,
      i: () => zm
    });
    var dm = Um(4171),
      xm = Um(4164),
      Am = Um(4176),
      Dm = Um(44857),
      Bm = Um(44864),
      Pm = Um(8276);
    const Lm = Reflect.apply,
      Fm = "undefined" === typeof Worker ? void 0 : Worker,
      hm = Fm?.prototype.postMessage,
      bm = Fm?.prototype.terminate,
      am = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      km = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Rm = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      lm = function() {
        try {
          return (0, Pm.h)(Fm, "Worker", !0) && (0, Pm.h)(hm, "postMessage") && (0, Pm.h)(bm, "terminate") && (0, Pm.h)(Rm, "buffer") && void 0 !== am && void 0 !== km
        } catch {
          return !1
        }
      }();
    let Im = !1;

    function Nm() {
      return lm && !Im
    }
    class sm {
      worker = null;
      failed = !1;
      constructor() {
        if (Nm()) try {
          this.worker = Mm(), Lm(am, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const mm = this.worker;
        if (this.worker = null, null !== mm && this.failed) throw Lm(bm, mm, []), new Error("it did not run");
        return mm
      }
      stop() {
        const mm = this.worker;
        this.worker = null, null !== mm && Lm(bm, mm, [])
      }
    }
    class pm {
      decoded;
      worker;
      reject;
      constructor(mm, Hm, Um, Dm, Bm) {
        try {
          this.worker = Bm?.take() ?? Mm()
        } catch (Fm) {
          throw Im = !0, new Error(`The zstd decoder's worker did not start: ${(0,dm.c)(Fm)}`)
        }
        const Pm = this.worker;
        this.decoded = (0, Am.g)(((Hm, Am) => {
          this.reject = Am;
          const Bm = (mm, Hm) => {
            Lm(am, Pm, [mm, Hm])
          };
          Bm("message", (mm => {
            Dm();
            try {
              const Am = Lm(km, mm, []);
              if (!0 === Am) Hm();
              else {
                if ("string" === typeof Am) throw Am.startsWith(dm.b) && (Im = !0), new Error(Am);
                Um(Am, Lm(xm.w, Am, []))
              }
            } catch (Fm) {
              Am(Fm)
            }
          })), Bm("error", (() => {
            Im = !0, Am(new Error("The zstd decoder's worker did not run"))
          })), Bm("messageerror", (() => {
            Am(new Error(`${mm}'s decoder sent a piece that could not be read`))
          }))
        })), (0, xm.V)(this.decoded), Lm(hm, Pm, [
          [mm, Hm]
        ])
      }
      push(mm) {
        Lm(hm, this.worker, [mm, [Lm(Rm, mm, [])]])
      }
      end() {
        Lm(hm, this.worker, [null])
      }
      markWorkerFailed() {
        Im = !0
      }
      fail(mm) {
        this.reject(mm), this.terminate()
      }
      terminate() {
        Lm(bm, this.worker, [])
      }
    }

    function Mm() {
      if (globalThis.Worker !== Fm) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Um.p + Um.u(95), Um.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Km = Reflect.apply,
      Qm = ArrayBuffer,
      qm = "undefined" === typeof Response ? void 0 : Response,
      cm = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Xm = function() {
        let mm;
        void 0 !== cm && new cm({
          __proto__: null,
          start(Hm) {
            const {
              enqueue: Um,
              close: dm,
              error: xm
            } = Object.getPrototypeOf(Hm);
            mm = {
              enqueue: Um,
              close: dm,
              error: xm
            }
          }
        }, {
          __proto__: null
        });
        return mm
      }(),
      tm = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Xm && (0, Pm.h)(qm, "Response", !0) && (0, Pm.h)(cm, "ReadableStream", !0) && (0, Pm.h)(Xm.enqueue, "enqueue") && (0, Pm.h)(Xm.close, "close") && (0, Pm.h)(Xm.error, "error") && (0, Pm.h)(xm.Y, "body") && (0, Pm.h)(xm.P, "getReader") && (0, Pm.h)(xm.X, "read")
        } catch {
          return !1
        }
      }();
    async function jm(mm, Hm, Um, Dm, Bm, Pm, Lm) {
      const Fm = new Qm(Hm),
        {
          controller: hm,
          compiled: bm
        } = function(mm) {
          try {
            let mm;
            const Hm = new cm({
                __proto__: null,
                start(Hm) {
                  mm = Hm
                }
              }, {
                __proto__: null
              }),
              Um = new qm(Hm, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: mm,
              compiled: (0, xm.V)((0, xm.B)((0, xm.eb)(Um)))
            }
          } catch (Hm) {
            throw new Error(`${mm} could not be streamed into a compile: ${(0,dm.c)(Hm)}`)
          }
        }(mm),
        {
          enqueue: am,
          close: km,
          error: Rm
        } = Xm,
        lm = mm => {
          try {
            Km(Rm, hm, [mm])
          } catch {}
        };
      let Im = 0;
      const Nm = (Um, dm) => {
        if (Im + dm > Hm) throw new Error(`${mm} decoded past its module's ${Hm} bytes`);
        Km(xm.Z, new xm.q(Fm), [new xm.q(Um), Im]);
        try {
          Km(am, hm, [new xm.q(Fm, Im, dm)])
        } catch {}
        Im += dm
      };
      let sm, Mm;
      try {
        sm = new pm(mm, Hm, Nm, Dm, Lm)
      } catch (nm) {
        throw lm(nm), nm
      }
      const tm = mm => {
        sm.fail(mm), void 0 !== Mm && Zm(Mm)
      };
      let jm = !1;
      Um.addEventListener("abort", (() => {
        jm && sm.markWorkerFailed(), tm(new Error(`${mm} stalled`))
      }), {
        once: !0
      }), (0, Am.l)(bm, (() => {}), tm);
      try {
        let Pm;
        try {
          Pm = await fetch(mm, {
            signal: Um
          })
        } catch (nm) {
          throw new Error(`Fetching ${mm} failed: ${(0,dm.c)(nm)}`)
        }
        const {
          ok: Lm,
          status: Fm,
          body: hm
        } = function(mm, Hm) {
          try {
            const {
              ok: mm,
              status: Um
            } = Hm;
            return {
              ok: mm,
              status: Um,
              body: Km(xm.Y, Hm, [])
            }
          } catch {
            throw new Error(`${mm} came in a response a page script made`)
          }
        }(mm, Pm);
        if (!Lm) throw new Error(`Fetching ${mm} failed: HTTP ${Fm}`);
        Dm();
        const bm = Km(xm.P, hm, []);
        Mm = bm;
        const am = () => {
          Zm(bm)
        };
        for ((0, Am.l)(sm.decoded, am, am);;) {
          let Hm;
          try {
            Hm = await Km(xm.X, bm, [])
          } catch (nm) {
            throw new Error(`Downloading ${mm} failed: ${(0,dm.c)(nm)}`)
          }
          if (Hm.done) break;
          Dm(), sm.push(Hm.value)
        }
        if (jm = !0, sm.end(), await sm.decoded, Bm(), Im !== Hm) throw new Error(`${mm} ended before its module did`)
      } catch (nm) {
        throw lm(nm), tm(nm), nm
      }
      sm.terminate();
      try {
        Km(km, hm, [])
      } catch {}
      const Cm = await bm;
      return void 0 !== Pm && await (0, xm.x)(mm, new xm.q(Fm), {
        sha256: Pm.sha256,
        onMismatch: () => {}
      }), Cm
    }

    function Zm(mm) {
      try {
        (0, xm.V)(mm.cancel())
      } catch {}
    }
    const Cm = ".zst.bin",
      nm = 1e3;
    let om = !1;

    function zm() {
      om = !0
    }
    let Jm = null;

    function um(mm) {
      return Jm ??= function() {
        const mm = new Map,
          Hm = "bloxd_wasm_webgpu:6450142,bloxd_wasm_webgl:6946579,bloxd_wasm_webgl1:5609609,bloxd_wasm_workers:601455,bloxd_wasm_models:482299,bloxd_wasm_client:4116820";
        for (const Um of Hm?.split(",") ?? []) {
          const [Hm = "", dm] = Um.split(":"), xm = Number(dm);
          Number.isInteger(xm) && xm > 0 && mm.set(Hm, xm)
        }
        return mm
      }(), Jm.get(mm)
    }
    async function Tm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Pm = um(mm.name);
      if (void 0 === Pm) return rm(await gm(mm, Hm, Um), "cold-wasm");
      const Lm = tm && !om ? new sm : null;
      let Fm;
      try {
        if ((0, Bm.c)(mm.url()) && await async function(mm) {
            const Hm = new AbortController;
            let Um;
            const dm = (0, Am.g)((mm => {
              Um = setTimeout((() => {
                Hm.abort(), mm(null)
              }), nm)
            }));
            try {
              const Um = fetch(mm.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Hm.signal
                }),
                Dm = await (0, Am.k)([Um, dm]);
              return !!Dm?.ok && ((0, xm.V)(Dm.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Um)
            }
          }(mm.url())) return Lm?.stop(), await async function(mm, Hm, Um, xm) {
          let Am = !1;
          const Bm = Um && {
            sha256: Um.sha256,
            onMismatch: () => {
              Am = !0
            }
          };
          try {
            return rm(await gm(mm, Bm, {
              ...xm,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Pm) {
            const Bm = await ym(mm, Hm, Um, null);
            if (null === Bm) {
              if (!Am) throw Pm;
              console.warn(`${(0,dm.c)(Pm)}: downloading it again past the HTTP cache`);
              const Hm = await gm(mm, Um, {
                ...xm,
                reload: !0
              });
              return Um?.onReloaded?.(), rm(Hm, "warm-reloaded")
            }
            return console.warn(`${mm.url().href} from the HTTP cache failed: ${(0,dm.c)(Pm)}: loaded its copy instead`), (0, Dm.j)(mm), rm(Bm, Am ? "warm-refused" : "warm-broken")
          }
        }(mm, Pm, Hm, Um);
        Fm = await ym(mm, Pm, Hm, Lm)
      } finally {
        Lm?.stop()
      }
      return null !== Fm ? ((0, Dm.m)(mm), rm(Fm, "cold-worker")) : rm(await gm(mm, Hm, Um), "cold-wasm")
    }
    async function em(mm) {
      const Hm = mm.url(),
        Um = void 0 !== um(mm.name);
      Um && (0, Bm.c)(Hm) || await (0, xm.J)((Um ? Sm(mm) : null) ?? Hm, {
        priority: "low",
        keep: !1
      })
    }

    function Sm(mm) {
      return !om && tm && Nm() ? `${mm.url().href}${Cm}` : null
    }

    function rm(mm, Hm) {
      return {
        __proto__: null,
        module: mm,
        path: Hm
      }
    }

    function gm(mm, Hm, Um) {
      return void 0 === um(mm.name) ? (0, xm.F)(mm.url(), Hm, Um) : (0, xm.F)(mm.url(), Hm, {
        ...Um,
        hideThen: !0,
        onDownloaded: () => {
          (0, Bm.h)(mm.url()), Um.onDownloaded?.()
        }
      })
    }
    async function ym(mm, Hm, Um, Am) {
      const Dm = Sm(mm);
      if (null === Dm) return null;
      try {
        return await (0, xm.bb)(Dm, ((mm, dm, xm) => jm(Dm, Hm, mm, dm, xm, Um, Am)))
      } catch (Bm) {
        return console.warn(`${(0,dm.c)(Bm)}: loading ${mm.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);