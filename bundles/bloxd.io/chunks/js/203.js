export const id = 203;
export const ids = [203];
export const modules = {
  44089: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      c: () => Yt
    });
    var kt = Bt(41616),
      St = Bt(44092),
      Nt = Bt(6108),
      gt = Bt(3097);

    function Lt() {
      (0, gt.e)() && (0, kt.o)()
    }

    function Yt() {
      (0, Nt.h)() && (0, St.l)()
    }
  },
  44113: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      f: () => dt
    });
    var kt = Bt(44115),
      St = Bt(44076),
      Nt = Bt(6977),
      gt = Bt(992),
      Lt = Bt(41861),
      Yt = Bt(44089);
    async function Dt(tt, rt) {
      return await Promise.all([(0, Nt.h)(void 0, !0), (0, gt.k)()]), (0, Yt.b)(), (0, Yt.c)(), (0, kt.s)(tt, St.g, {
        ...rt,
        memoryMaximumBytes: (0, Lt.k)()
      })
    }
    async function dt() {
      return await (0, Nt.h)(void 0, !0), (0, kt.v)((0, Lt.k)())
    }
  },
  44084: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/bloxd_wasm_models_bg.ccb0fdbdd3561bdc1f19.wasm"
  },
  44078: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/bloxd_wasm_workers_bg.6a140e62cc64ffae6b06.wasm"
  },
  44115: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ft,
      f: () => Qt,
      j: () => jt,
      n: () => it,
      p: () => ht,
      s: () => Wt,
      u: () => Kt,
      v: () => Xt
    });
    var kt = Bt(3299),
      St = Bt(3318),
      Nt = Bt(41616),
      gt = Bt(10625),
      Lt = Bt(7806),
      Yt = Bt(44092);
    let Dt = null,
      dt = !1;
    const xt = new Map,
      nt = new Map;
    let Ut = null;

    function Mt(tt) {
      const rt = rt => tt.filter((tt => xt.get(tt)?.state === rt)).length,
        Bt = rt("compiled");
      return Bt > 0 && Bt === tt.length ? "compiled" : Bt + rt("compiling") > 0 ? "compiling" : "none"
    }

    function it() {
      return Ut ?? Mt([...xt.keys()])
    }

    function Wt(tt, rt, Bt) {
      if (null === Dt) Dt = wt(tt, rt, Bt?.memoryMaximumBytes);
      else if (function(tt, rt, Bt) {
          rt !== tt.build ? console.warn(`Bloxd wasm: ${rt.name} was asked for after ${tt.build.name} started loading, which this thread keeps`) : Bt.name !== tt.workers.name && console.warn(`Bloxd wasm: ${Bt.name} was asked for workers after ${tt.workers.name}, which this thread keeps`)
        }(Dt, tt, rt), Dt.recycled && null !== Dt.Vx.compiled) return Dt = Zt(Dt.build, Dt.workers, Dt.Vx.compiled, Bt?.memoryMaximumBytes ?? Dt.memoryMaximumBytes), Dt.loaded;
      return Bt?.reloadFailedDownload && !dt && (0, kt.T)() && (dt = !0, Dt = wt(Dt.build, Dt.workers, Dt.memoryMaximumBytes)), Dt.loaded
    }

    function ft() {
      return null !== Dt && !Dt.recycled && null !== Dt.Vx.compiled && "ready" === (0, kt.v)() && (0, kt.k)() === Dt.build && "function" === typeof Dt.build.bindings.PU
    }

    function Kt() {
      return !(null === Dt || !ft()) && (Dt.build.bindings.PU(), (0, kt.V)(), nt.clear(), Dt = {
        ...Dt,
        loaded: (0, St.h)((tt => {
          tt(!1)
        })),
        recycled: !0
      }, !0)
    }

    function Zt(tt, rt, Bt, St) {
      const Nt = (0, kt.B)((() => ((0, Lt.p)(), nt.clear(), nt.set(tt.name, {
        path: "Vx",
        ms: 0
      }), nt.set(rt.name, {
        path: "Vx",
        ms: 0
      }), Promise.resolve(Bt))), tt, St);
      return {
        build: tt,
        workers: rt,
        memoryMaximumBytes: St,
        loaded: Nt,
        Vx: {
          compiled: Bt
        },
        recycled: !1
      }
    }

    function Xt(tt) {
      if (null === Dt) return (0, St.h)((tt => {
        tt(!1)
      }));
      if (!Dt.recycled && (0, kt.R)()) {
        const {
          build: rt,
          workers: Bt,
          Vx: kt
        } = Dt, St = tt ?? Dt.memoryMaximumBytes;
        Dt = null === kt.compiled ? wt(rt, Bt, St) : Zt(rt, Bt, kt.compiled, St)
      }
      return Dt.loaded
    }

    function Qt(tt, rt, Bt) {
      if (null !== Dt) return (0, St.f)([]);
      const kt = tt.filter((tt => !xt.has(tt.name))).map((tt => {
        const kt = new AbortController,
          Lt = () => {
            dt.downloaded = !1, null !== Dt && kt.abort()
          },
          dt = {
            compiled: (0, Nt.e)((() => (0, Yt.d)(tt, (0, gt.c)(tt.name, "ahead"), {
              priority: rt,
              PB: kt.signal,
              onProgress: Bt,
              onDownloaded: () => {
                dt.downloaded = !0
              },
              onRefetch: Lt,
              retries: {
                onRetry: Lt
              }
            }))),
            cancel: kt,
            downloaded: !1,
            state: "compiling"
          };
        return xt.set(tt.name, dt), (0, St.h)((rt => {
          (0, St.q)(dt.compiled, (() => {
            dt.downloaded = !0, dt.state = "compiled", rt()
          }), (Bt => {
            dt.state = "failed", kt.signal.aborted || console.warn(`Bloxd wasm: ${tt.name}'s compile ahead of the load failed: the load compiles it afresh`, Bt), rt()
          }))
        }))
      }));
      return (0, St.f)(kt)
    }

    function wt(tt, rt, Bt) {
      Ut ??= Mt(rt.name === tt.name ? [tt.name] : [tt.name, rt.name]);
      const Nt = {
          compiled: null
        },
        gt = (0, kt.B)((async () => {
          (0, Lt.p)(), nt.clear();
          const Bt = Ot(tt),
            kt = rt.name === tt.name ? Bt : Ot(rt);
          for (const {
              cancel: tt
            }
            of xt.values()) tt.abort();
          xt.clear(), await (0, St.f)([Bt, kt]);
          const gt = await Bt,
            Yt = await kt;
          return (0, Lt.p)(), Nt.compiled = {
            module: gt,
            workerModule: Yt
          }, Nt.compiled
        }), tt, Bt);
      return {
        build: tt,
        workers: rt,
        memoryMaximumBytes: Bt,
        loaded: gt,
        Vx: Nt,
        recycled: !1
      }
    }

    function ht(tt) {
      return nt.get(tt)
    }

    function Ot(tt) {
      let rt = performance.now();
      const Bt = xt.get(tt.name);
      xt.delete(tt.name);
      const kt = !0 === Bt?.downloaded ? Bt : void 0;
      return void 0 !== Bt && void 0 === kt && Bt.cancel.abort(), (0, St.h)(((Bt, gt) => {
        const Lt = (kt, St) => {
            nt.set(tt.name, {
              path: St,
              ms: performance.now() - rt
            }), Bt(kt)
          },
          Yt = () => {
            (0, St.q)(Pt(tt, "load", {}, (() => {
              (0, Nt.m)() && (rt = performance.now())
            })), (tt => {
              let {
                module: rt,
                path: Bt
              } = tt;
              Lt(rt, Bt)
            }), gt)
          };
        void 0 === kt ? Yt() : (0, St.q)(kt.compiled, (tt => {
          Lt(tt, "ahead")
        }), Yt)
      }))
    }
    async function jt(tt, rt) {
      const {
        module: Bt
      } = await Pt(tt, "optional", {
        retries: rt
      });
      return Bt
    }
    async function Pt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kt = arguments.length > 3 ? arguments[3] : void 0;
      const St = () => (kt?.(), (0, Yt.g)(tt, (0, gt.c)(tt.name, rt), Bt));
      return await ("optional" === rt ? (0, Nt.i)(St) : (0, Nt.e)(St))
    }
  },
  44076: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => kt
    });
    const kt = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Bt.U(Bt(44078))
      }
    };
    const St = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Bt.U(Bt(44084))
      }
    }
  },
  41616: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      i: () => Dt,
      m: () => dt,
      o: () => Nt
    });
    var kt = Bt(3318);
    let St = null;

    function Nt() {
      if (null === St) {
        const tt = (0, kt.h)((tt => {
          tt()
        }));
        St = {
          core: tt,
          optional: tt
        }
      }
    }

    function gt(tt) {
      return (0, kt.h)((rt => {
        const Bt = () => {
          rt()
        };
        (0, kt.q)(tt, Bt, Bt)
      }))
    }

    function Lt(tt, rt) {
      return (0, kt.h)(((Bt, St) => {
        const Nt = () => {
          let tt;
          try {
            tt = rt()
          } catch (Nt) {
            return void St(Nt)
          }(0, kt.q)(tt, Bt, St)
        };
        (0, kt.q)(tt, Nt, Nt)
      }))
    }

    function Yt(tt) {
      if (null === St) return tt();
      const rt = Lt(St.core, tt);
      return St.core = gt(rt), rt
    }

    function Dt(tt) {
      if (null === St) return tt();
      const rt = St.optional,
        Bt = Lt((0, kt.h)((tt => {
          const Bt = () => {
              tt()
            },
            Nt = () => {
              (0, kt.q)((0, kt.h)((tt => {
                const rt = () => {
                  const Bt = St?.core;
                  if (void 0 === Bt) return void tt();
                  const Nt = () => {
                    St?.core === Bt ? tt() : rt()
                  };
                  (0, kt.q)(Bt, Nt, Nt)
                };
                rt()
              })), Bt, Bt)
            };
          (0, kt.q)(rt, Nt, Nt)
        })), tt);
      return St.optional = gt(Bt), Bt
    }

    function dt() {
      return null !== St
    }
  },
  10625: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(3304);
    const St = {
      bloxd_wasm: () => "5f7389f643962d30e875121f9d26d13dc41ab75955bbdc9c9d83d76cda7fa151",
      bloxd_wasm_client: () => "990ebe5a5d70b6b140df244d39bf2a36d87317efc80687fde6fce4d7b4b2c60b",
      bloxd_wasm_workers: () => "c79f956ada8c073baa8b706d63f7e27f754d249d68bf6c77046487f7f185f69e",
      bloxd_wasm_models: () => "0d2b29a44b7a68a5cbc5f27bc9f4f943589a92489cf76c409699f33c466f1482",
      bloxd_wasm_webgpu: () => "328bc911e6c7b61e1ba346d71950fc655bbf4f32cc37f3687a603d9347f66086",
      bloxd_wasm_webgl: () => "4e99985893ec8e3b0d720390c6f9bdb4493d945d989a027bed82a3ee3c81ea56",
      bloxd_wasm_webgl1: () => "9163bf7230ad525ce190bba4907a800f735e5a1516499727037531045ff6d020",
      bloxd_wasm_replay: () => "b3bf9661bddf195ab704d231fc26b010701258615c5fe16bf90b9618ca6abb5b",
      bloxd_wasm_recorder: () => "0eb91aeae1cacde729fd4c5ee43dd3df8326a3a80cf5303c5ee977ee01355214",
      bloxd_wasm_anim: () => "28a0c4feaa7d2beb551d2cca0e97647691cdaf5c0ebe9e36d5e86eab0d5f1817",
      bloxd_wasm_textures: () => "06e4393b0098acbc8fbae8d661d0569cf71d862a61ad7de0957663e882848793",
      bloxd_wasm_shader_pack: () => "9afb7c672cf3e7b4c63b97df1c3e79ec7209fc784e1e701257c7533ca37d955c"
    };
    var Nt = Bt(7806);

    function gt(tt, rt) {
      const Bt = Object.prototype.hasOwnProperty.call(St, tt) ? St[tt]() : void 0;
      if (void 0 !== Bt) return {
        sha256: Bt,
        onMismatch: () => {
          (0, Nt.o)(tt, rt)
        },
        onReloaded: () => {
          (0, Nt.o)(tt, "reload")
        }
      };
      throw new kt.j(`${tt} has no release digest, so this build refuses it`)
    }
  },
  44100: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => dt,
      h: () => xt,
      j: () => Dt,
      n: () => Yt
    });
    var kt = Bt(3313),
      St = Bt(3304),
      Nt = Bt(44105);
    const gt = new Map;
    let Lt = null;

    function Yt(tt) {
      const rt = tt.url();
      gt.set(rt.href, {
        url: rt,
        replace: !0 === gt.get(rt.href)?.replace
      })
    }

    function Dt(tt) {
      const rt = tt.url();
      (0, Nt.h)(rt), gt.set(rt.href, {
        url: rt,
        replace: !0
      })
    }

    function dt() {
      let tt = 0;
      for (const {
          url: rt,
          replace: Bt
        }
        of gt.values())(0, Nt.f)(rt, Bt) && tt++;
      return {
        due: gt.size - tt,
        filledBefore: tt
      }
    }

    function xt() {
      return Lt ??= async function() {
        const tt = {
          downloaded: 0,
          failed: 0
        };
        for (const [Bt, {
            url: Lt,
            replace: Yt
          }] of [...gt])
          if ((0, Nt.f)(Lt, Yt)) gt.delete(Bt);
          else {
            try {
              await (0, St.I)(Lt, {
                priority: "low",
                cache: Yt ? "reload" : "default",
                keep: !1
              })
            } catch (rt) {
              console.warn(`Bloxd wasm: ${Bt} didn't download for the HTTP cache: its next load takes its copy again: ${(0,kt.c)(rt)}`), tt.failed++;
              continue
            }
            gt.delete(Bt), (0, Nt.k)(Lt, Yt), tt.downloaded++
          } return tt
      }().finally((() => {
        Lt = null
      })), Lt
    }
  },
  44105: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => xt,
      f: () => it,
      h: () => Ut,
      j: () => nt,
      k: () => Wt
    });
    const kt = "bloxd-wasmDownloaded",
      St = "bloxd-wasmFilled",
      Nt = 12;

    function gt(tt) {
      return tt.pathname.slice(tt.pathname.lastIndexOf("/") + 1)
    }

    function Lt(tt) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const rt = JSON.parse(localStorage.getItem(tt) ?? "[]");
        return Array.isArray(rt) ? rt.filter((tt => "string" === typeof tt)) : []
      } catch (rt) {
        return console.warn(`Bloxd wasm: the record ${tt} could not be read: taking it as empty`, rt), null
      }
    }

    function Yt(tt, rt, Bt) {
      try {
        localStorage.setItem(tt, JSON.stringify(rt.slice(-Nt)))
      } catch (kt) {
        console.warn(`Bloxd wasm: ${Bt}`, kt)
      }
    }

    function Dt(tt, rt) {
      return tt.filter((tt => tt !== rt))
    }

    function dt(tt, rt, Bt) {
      const kt = Lt(tt);
      null !== kt && Yt(tt, [...Dt(kt, rt), rt], Bt)
    }

    function xt(tt) {
      return function(tt, rt) {
        return Lt(tt)?.includes(gt(rt)) ?? !1
      }(kt, tt)
    }

    function nt(tt) {
      dt(kt, gt(tt), `${gt(tt)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Ut(tt) {
      const rt = Lt(kt),
        Bt = gt(tt);
      !0 === rt?.includes(Bt) && Yt(kt, Dt(rt, Bt), `${Bt} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Mt(tt, rt) {
      return rt ? `${gt(tt)}#replace` : gt(tt)
    }

    function it(tt, rt) {
      return Lt(St)?.includes(Mt(tt, rt)) ?? !1
    }

    function Wt(tt, rt) {
      dt(St, Mt(tt, rt), `${gt(tt)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), nt(tt)
    }
  },
  44092: (tt, rt, Bt) => {
    Bt.d(rt, {
      g: () => Tt,
      d: () => qt,
      i: () => ut,
      l: () => st
    });
    var kt = Bt(3313),
      St = Bt(3304),
      Nt = Bt(3318),
      gt = Bt(44100),
      Lt = Bt(44105),
      Yt = Bt(7806);
    const Dt = Reflect.apply,
      dt = "undefined" === typeof Worker ? void 0 : Worker,
      xt = dt?.prototype.postMessage,
      nt = dt?.prototype.terminate,
      Ut = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Mt = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      it = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Wt = function() {
        try {
          return (0, Yt.e)(dt, "Worker", !0) && (0, Yt.e)(xt, "postMessage") && (0, Yt.e)(nt, "terminate") && (0, Yt.e)(it, "buffer") && void 0 !== Ut && void 0 !== Mt
        } catch {
          return !1
        }
      }();
    let ft = !1;

    function Kt() {
      return Wt && !ft
    }
    class Zt {
      worker = null;
      failed = !1;
      constructor() {
        if (Kt()) try {
          this.worker = Qt(), Dt(Ut, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const tt = this.worker;
        if (this.worker = null, null !== tt && this.failed) throw Dt(nt, tt, []), new Error("it did not run");
        return tt
      }
      stop() {
        const tt = this.worker;
        this.worker = null, null !== tt && Dt(nt, tt, [])
      }
    }
    class Xt {
      decoded;
      worker;
      reject;
      constructor(tt, rt, Bt, gt, Lt) {
        try {
          this.worker = Lt?.take() ?? Qt()
        } catch (dt) {
          throw ft = !0, new Error(`The zstd decoder's worker did not start: ${(0,kt.c)(dt)}`)
        }
        const Yt = this.worker;
        this.decoded = (0, Nt.h)(((rt, Nt) => {
          this.reject = Nt;
          const Lt = (tt, rt) => {
            Dt(Ut, Yt, [tt, rt])
          };
          Lt("message", (tt => {
            gt();
            try {
              const Nt = Dt(Mt, tt, []);
              if (!0 === Nt) rt();
              else {
                if ("string" === typeof Nt) throw Nt.startsWith(kt.b) && (ft = !0), new Error(Nt);
                Bt(Nt, Dt(St.w, Nt, []))
              }
            } catch (dt) {
              Nt(dt)
            }
          })), Lt("error", (() => {
            ft = !0, Nt(new Error("The zstd decoder's worker did not run"))
          })), Lt("messageerror", (() => {
            Nt(new Error(`${tt}'s decoder sent a piece that could not be read`))
          }))
        })), (0, St.W)(this.decoded), Dt(xt, Yt, [
          [tt, rt]
        ])
      }
      push(tt) {
        Dt(xt, this.worker, [tt, [Dt(it, tt, [])]])
      }
      end() {
        Dt(xt, this.worker, [null])
      }
      markWorkerFailed() {
        ft = !0
      }
      fail(tt) {
        this.reject(tt), this.terminate()
      }
      terminate() {
        Dt(nt, this.worker, [])
      }
    }

    function Qt() {
      if (globalThis.Worker !== dt) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Bt.p + Bt.u(94), Bt.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const wt = Reflect.apply,
      ht = ArrayBuffer,
      Ot = "undefined" === typeof Response ? void 0 : Response,
      jt = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Pt = function() {
        let tt;
        void 0 !== jt && new jt({
          __proto__: null,
          start(rt) {
            const {
              enqueue: Bt,
              close: kt,
              error: St
            } = Object.getPrototypeOf(rt);
            tt = {
              enqueue: Bt,
              close: kt,
              error: St
            }
          }
        }, {
          __proto__: null
        });
        return tt
      }(),
      ct = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Pt && (0, Yt.e)(Ot, "Response", !0) && (0, Yt.e)(jt, "ReadableStream", !0) && (0, Yt.e)(Pt.enqueue, "enqueue") && (0, Yt.e)(Pt.close, "close") && (0, Yt.e)(Pt.error, "error") && (0, Yt.e)(St.Y, "body") && (0, Yt.e)(St.N, "getReader") && (0, Yt.e)(St.X, "read")
        } catch {
          return !1
        }
      }();
    async function bt(tt, rt, Bt, gt, Lt, Yt, Dt) {
      const dt = new ht(rt),
        {
          controller: xt,
          compiled: nt
        } = function(tt) {
          try {
            let tt;
            const rt = new jt({
                __proto__: null,
                start(rt) {
                  tt = rt
                }
              }, {
                __proto__: null
              }),
              Bt = new Ot(rt, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: tt,
              compiled: (0, St.W)((0, St.A)((0, St.eb)(Bt)))
            }
          } catch (rt) {
            throw new Error(`${tt} could not be streamed into a compile: ${(0,kt.c)(rt)}`)
          }
        }(tt),
        {
          enqueue: Ut,
          close: Mt,
          error: it
        } = Pt,
        Wt = tt => {
          try {
            wt(it, xt, [tt])
          } catch {}
        };
      let ft = 0;
      const Kt = (Bt, kt) => {
        if (ft + kt > rt) throw new Error(`${tt} decoded past its module's ${rt} bytes`);
        wt(St._, new St.o(dt), [new St.o(Bt), ft]);
        try {
          wt(Ut, xt, [new St.o(dt, ft, kt)])
        } catch {}
        ft += kt
      };
      let Zt, Qt;
      try {
        Zt = new Xt(tt, rt, Kt, gt, Dt)
      } catch (Ft) {
        throw Wt(Ft), Ft
      }
      const ct = tt => {
        Zt.fail(tt), void 0 !== Qt && mt(Qt)
      };
      let bt = !1;
      Bt.addEventListener("abort", (() => {
        bt && Zt.markWorkerFailed(), ct(new Error(`${tt} stalled`))
      }), {
        once: !0
      }), (0, Nt.q)(nt, (() => {}), ct);
      try {
        let Yt;
        try {
          Yt = await fetch(tt, {
            signal: Bt
          })
        } catch (Ft) {
          throw new Error(`Fetching ${tt} failed: ${(0,kt.c)(Ft)}`)
        }
        const {
          ok: Dt,
          status: dt,
          body: xt
        } = function(tt, rt) {
          try {
            const {
              ok: tt,
              status: Bt
            } = rt;
            return {
              ok: tt,
              status: Bt,
              body: wt(St.Y, rt, [])
            }
          } catch {
            throw new Error(`${tt} came in a response a page script made`)
          }
        }(tt, Yt);
        if (!Dt) throw new Error(`Fetching ${tt} failed: HTTP ${dt}`);
        gt();
        const nt = wt(St.N, xt, []);
        Qt = nt;
        const Ut = () => {
          mt(nt)
        };
        for ((0, Nt.q)(Zt.decoded, Ut, Ut);;) {
          let rt;
          try {
            rt = await wt(St.X, nt, [])
          } catch (Ft) {
            throw new Error(`Downloading ${tt} failed: ${(0,kt.c)(Ft)}`)
          }
          if (rt.done) break;
          gt(), Zt.push(rt.value)
        }
        if (bt = !0, Zt.end(), await Zt.decoded, Lt(), ft !== rt) throw new Error(`${tt} ended before its module did`)
      } catch (Ft) {
        throw Wt(Ft), ct(Ft), Ft
      }
      Zt.terminate();
      try {
        wt(Mt, xt, [])
      } catch {}
      const yt = await nt;
      return void 0 !== Yt && await (0, St.y)(tt, new St.o(dt), {
        sha256: Yt.sha256,
        onMismatch: () => {}
      }), yt
    }

    function mt(tt) {
      try {
        (0, St.W)(tt.cancel())
      } catch {}
    }
    const yt = ".zst.bin",
      Ft = 1e3;
    let pt = !1;

    function st() {
      pt = !0
    }
    let Ct = null;

    function Vt(tt) {
      return Ct ??= function() {
        const tt = new Map,
          rt = "bloxd_wasm_webgpu:6408984,bloxd_wasm_webgl:6916673,bloxd_wasm_webgl1:5581685,bloxd_wasm_workers:514197,bloxd_wasm_models:481446,bloxd_wasm_client:4097818";
        for (const Bt of rt?.split(",") ?? []) {
          const [rt = "", kt] = Bt.split(":"), St = Number(kt);
          Number.isInteger(St) && St > 0 && tt.set(rt, St)
        }
        return tt
      }(), Ct.get(tt)
    }
    async function Tt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Yt = Vt(tt.name);
      if (void 0 === Yt) return At(await qt(tt, rt, Bt), "cold-wasm");
      const Dt = ct && !pt ? new Zt : null;
      let dt;
      try {
        if ((0, Lt.c)(tt.url()) && await async function(tt) {
            const rt = new AbortController;
            let Bt;
            const kt = (0, Nt.h)((tt => {
              Bt = setTimeout((() => {
                rt.abort(), tt(null)
              }), Ft)
            }));
            try {
              const Bt = fetch(tt.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: rt.signal
                }),
                gt = await (0, Nt.o)([Bt, kt]);
              return !!gt?.ok && ((0, St.W)(gt.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Bt)
            }
          }(tt.url())) return Dt?.stop(), await async function(tt, rt, Bt, St) {
          let Nt = !1;
          const Lt = Bt && {
            sha256: Bt.sha256,
            onMismatch: () => {
              Nt = !0
            }
          };
          try {
            return At(await qt(tt, Lt, {
              ...St,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Yt) {
            const Lt = await zt(tt, rt, Bt, null);
            if (null === Lt) {
              if (!Nt) throw Yt;
              console.warn(`${(0,kt.c)(Yt)}: downloading it again past the HTTP cache`);
              const rt = await qt(tt, Bt, {
                ...St,
                reload: !0
              });
              return Bt?.onReloaded?.(), At(rt, "warm-reloaded")
            }
            return console.warn(`${tt.url().href} from the HTTP cache failed: ${(0,kt.c)(Yt)}: loaded its copy instead`), (0, gt.j)(tt), At(Lt, Nt ? "warm-refused" : "warm-broken")
          }
        }(tt, Yt, rt, Bt);
        dt = await zt(tt, Yt, rt, Dt)
      } finally {
        Dt?.stop()
      }
      return null !== dt ? ((0, gt.n)(tt), At(dt, "cold-worker")) : At(await qt(tt, rt, Bt), "cold-wasm")
    }
    async function ut(tt) {
      const rt = tt.url(),
        Bt = void 0 !== Vt(tt.name);
      Bt && (0, Lt.c)(rt) || await (0, St.I)((Bt ? Jt(tt) : null) ?? rt, {
        priority: "low",
        keep: !1
      })
    }

    function Jt(tt) {
      return !pt && ct && Kt() ? `${tt.url().href}${yt}` : null
    }

    function At(tt, rt) {
      return {
        __proto__: null,
        module: tt,
        path: rt
      }
    }

    function qt(tt, rt, Bt) {
      return void 0 === Vt(tt.name) ? (0, St.F)(tt.url(), rt, Bt) : (0, St.F)(tt.url(), rt, {
        ...Bt,
        hideThen: !0,
        onDownloaded: () => {
          (0, Lt.j)(tt.url()), Bt.onDownloaded?.()
        }
      })
    }
    async function zt(tt, rt, Bt, Nt) {
      const gt = Jt(tt);
      if (null === gt) return null;
      try {
        return await (0, St.bb)(gt, ((tt, kt, St) => bt(gt, rt, tt, kt, St, Bt, Nt)))
      } catch (Lt) {
        return console.warn(`${(0,kt.c)(Lt)}: loading ${tt.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);