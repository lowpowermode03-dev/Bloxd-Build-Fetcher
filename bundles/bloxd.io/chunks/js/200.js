export const id = 200;
export const ids = [200];
export const modules = {
  44075: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk,
      e: () => Jk
    });
    var Qk = Gk(41424),
      hk = Gk(44082),
      ck = Gk(5963),
      xk = Gk(3121);

    function Hk() {
      (0, xk.g)() && (0, Qk.n)()
    }

    function Jk() {
      (0, ck.j)() && (0, hk.o)()
    }
  },
  44096: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk,
      f: () => Zk
    });
    var Qk = Gk(44099),
      hk = Gk(44061),
      ck = Gk(6829),
      xk = Gk(980),
      Hk = Gk(41680),
      Jk = Gk(44075);
    async function dk(kk, mk) {
      return await Promise.all([(0, ck.e)(void 0, !0), (0, xk.l)()]), (0, Jk.d)(), (0, Jk.e)(), (0, Qk.r)(kk, hk.g, {
        ...mk,
        memoryMaximumBytes: (0, Hk.l)()
      })
    }
    async function Zk() {
      return await (0, ck.e)(void 0, !0), (0, Qk.w)((0, Hk.l)())
    }
  },
  44070: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/bloxd_wasm_models_bg.ed78821669c1afda21e6.wasm"
  },
  44065: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/bloxd_wasm_workers_bg.79d3b6fea9ae78a1e9f4.wasm"
  },
  44099: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => gk,
      f: () => Ck,
      j: () => ik,
      m: () => Xk,
      n: () => Pk,
      r: () => Uk,
      s: () => lk,
      w: () => qk
    });
    var Qk = Gk(3358),
      hk = Gk(3378),
      ck = Gk(41424),
      xk = Gk(10358),
      Hk = Gk(7574),
      Jk = Gk(44082);
    let dk = null,
      Zk = !1;
    const jk = new Map,
      Mk = new Map;
    let nk = null;

    function ek(kk) {
      const mk = mk => kk.filter((kk => jk.get(kk)?.state === mk)).length,
        Gk = mk("compiled");
      return Gk > 0 && Gk === kk.length ? "compiled" : Gk + mk("compiling") > 0 ? "compiling" : "none"
    }

    function Xk() {
      return nk ?? ek([...jk.keys()])
    }

    function Uk(kk, mk, Gk) {
      if (null === dk) dk = Rk(kk, mk, Gk?.memoryMaximumBytes);
      else if (function(kk, mk, Gk) {
          mk !== kk.build ? console.warn(`Bloxd wasm: ${mk.name} was asked for after ${kk.build.name} started loading, which this thread keeps`) : Gk.name !== kk.workers.name && console.warn(`Bloxd wasm: ${Gk.name} was asked for workers after ${kk.workers.name}, which this thread keeps`)
        }(dk, kk, mk), dk.recycled && null !== dk.Sj.compiled) return dk = pk(dk.build, dk.workers, dk.Sj.compiled, Gk?.memoryMaximumBytes ?? dk.memoryMaximumBytes), dk.loaded;
      return Gk?.reloadFailedDownload && !Zk && (0, Qk.X)() && (Zk = !0, dk = Rk(dk.build, dk.workers, dk.memoryMaximumBytes)), dk.loaded
    }

    function gk() {
      return null !== dk && !dk.recycled && null !== dk.Sj.compiled && "ready" === (0, Qk.t)() && (0, Qk.h)() === dk.build && "function" === typeof dk.build.bindings.Dn
    }

    function lk() {
      return !(null === dk || !gk()) && (dk.build.bindings.Dn(), (0, Qk._)(), Mk.clear(), dk = {
        ...dk,
        loaded: (0, hk.h)((kk => {
          kk(!1)
        })),
        recycled: !0
      }, !0)
    }

    function pk(kk, mk, Gk, hk) {
      const ck = (0, Qk.z)((() => ((0, Hk.s)(), Mk.clear(), Mk.set(kk.name, {
        path: "Sj",
        ms: 0
      }), Mk.set(mk.name, {
        path: "Sj",
        ms: 0
      }), Promise.resolve(Gk))), kk, hk);
      return {
        build: kk,
        workers: mk,
        memoryMaximumBytes: hk,
        loaded: ck,
        Sj: {
          compiled: Gk
        },
        recycled: !1
      }
    }

    function qk(kk) {
      if (null === dk) return (0, hk.h)((kk => {
        kk(!1)
      }));
      if (!dk.recycled && (0, Qk.V)()) {
        const {
          build: mk,
          workers: Gk,
          Sj: Qk
        } = dk, hk = kk ?? dk.memoryMaximumBytes;
        dk = null === Qk.compiled ? Rk(mk, Gk, hk) : pk(mk, Gk, Qk.compiled, hk)
      }
      return dk.loaded
    }

    function Ck(kk, mk, Gk) {
      if (null !== dk) return (0, hk.g)([]);
      const Qk = kk.filter((kk => !jk.has(kk.name))).map((kk => {
        const Qk = new AbortController,
          Hk = () => {
            Zk.downloaded = !1, null !== dk && Qk.abort()
          },
          Zk = {
            compiled: (0, ck.e)((() => (0, Jk.d)(kk, (0, xk.c)(kk.name, "ahead"), {
              priority: mk,
              Nm: Qk.signal,
              onProgress: Gk,
              onDownloaded: () => {
                Zk.downloaded = !0
              },
              onRefetch: Hk,
              retries: {
                onRetry: Hk
              }
            }))),
            cancel: Qk,
            downloaded: !1,
            state: "compiling"
          };
        return jk.set(kk.name, Zk), (0, hk.h)((mk => {
          (0, hk.s)(Zk.compiled, (() => {
            Zk.downloaded = !0, Zk.state = "compiled", mk()
          }), (Gk => {
            Zk.state = "failed", Qk.signal.aborted || console.warn(`Bloxd wasm: ${kk.name}'s compile ahead of the load failed: the load compiles it afresh`, Gk), mk()
          }))
        }))
      }));
      return (0, hk.g)(Qk)
    }

    function Rk(kk, mk, Gk) {
      nk ??= ek(mk.name === kk.name ? [kk.name] : [kk.name, mk.name]);
      const ck = {
          compiled: null
        },
        xk = (0, Qk.z)((async () => {
          (0, Hk.s)(), Mk.clear();
          const Gk = Lk(kk),
            Qk = mk.name === kk.name ? Gk : Lk(mk);
          for (const {
              cancel: kk
            }
            of jk.values()) kk.abort();
          jk.clear(), await (0, hk.g)([Gk, Qk]);
          const xk = await Gk,
            Jk = await Qk;
          return (0, Hk.s)(), ck.compiled = {
            module: xk,
            workerModule: Jk
          }, ck.compiled
        }), kk, Gk);
      return {
        build: kk,
        workers: mk,
        memoryMaximumBytes: Gk,
        loaded: xk,
        Sj: ck,
        recycled: !1
      }
    }

    function Pk(kk) {
      return Mk.get(kk)
    }

    function Lk(kk) {
      let mk = performance.now();
      const Gk = jk.get(kk.name);
      jk.delete(kk.name);
      const Qk = !0 === Gk?.downloaded ? Gk : void 0;
      return void 0 !== Gk && void 0 === Qk && Gk.cancel.abort(), (0, hk.h)(((Gk, xk) => {
        const Hk = (Qk, hk) => {
            Mk.set(kk.name, {
              path: hk,
              ms: performance.now() - mk
            }), Gk(Qk)
          },
          Jk = () => {
            (0, hk.s)(Ik(kk, "load", {}, (() => {
              (0, ck.k)() && (mk = performance.now())
            })), (kk => {
              let {
                module: mk,
                path: Gk
              } = kk;
              Hk(mk, Gk)
            }), xk)
          };
        void 0 === Qk ? Jk() : (0, hk.s)(Qk.compiled, (kk => {
          Hk(kk, "ahead")
        }), Jk)
      }))
    }
    async function ik(kk, mk) {
      const {
        module: Gk
      } = await Ik(kk, "optional", {
        retries: mk
      });
      return Gk
    }
    async function Ik(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Qk = arguments.length > 3 ? arguments[3] : void 0;
      const hk = () => (Qk?.(), (0, Jk.h)(kk, (0, xk.c)(kk.name, mk), Gk));
      return await ("optional" === mk ? (0, ck.h)(hk) : (0, ck.e)(hk))
    }
  },
  44061: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      g: () => Qk
    });
    const Qk = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Gk.U(Gk(44065))
      }
    };
    const hk = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Gk.U(Gk(44070))
      }
    }
  },
  41424: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      h: () => dk,
      k: () => Zk,
      n: () => ck
    });
    var Qk = Gk(3378);
    let hk = null;

    function ck() {
      if (null === hk) {
        const kk = (0, Qk.h)((kk => {
          kk()
        }));
        hk = {
          core: kk,
          optional: kk
        }
      }
    }

    function xk(kk) {
      return (0, Qk.h)((mk => {
        const Gk = () => {
          mk()
        };
        (0, Qk.s)(kk, Gk, Gk)
      }))
    }

    function Hk(kk, mk) {
      return (0, Qk.h)(((Gk, hk) => {
        const ck = () => {
          let kk;
          try {
            kk = mk()
          } catch (ck) {
            return void hk(ck)
          }(0, Qk.s)(kk, Gk, hk)
        };
        (0, Qk.s)(kk, ck, ck)
      }))
    }

    function Jk(kk) {
      if (null === hk) return kk();
      const mk = Hk(hk.core, kk);
      return hk.core = xk(mk), mk
    }

    function dk(kk) {
      if (null === hk) return kk();
      const mk = hk.optional,
        Gk = Hk((0, Qk.h)((kk => {
          const Gk = () => {
              kk()
            },
            ck = () => {
              (0, Qk.s)((0, Qk.h)((kk => {
                const mk = () => {
                  const Gk = hk?.core;
                  if (void 0 === Gk) return void kk();
                  const ck = () => {
                    hk?.core === Gk ? kk() : mk()
                  };
                  (0, Qk.s)(Gk, ck, ck)
                };
                mk()
              })), Gk, Gk)
            };
          (0, Qk.s)(mk, ck, ck)
        })), kk);
      return hk.optional = xk(Gk), Gk
    }

    function Zk() {
      return null !== hk
    }
  },
  10358: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(3363);
    const hk = {
      bloxd_wasm: () => "1588cb9bbdee13f0053759b5a58740c0f1fa26c3a2dd67120be4d43ae1b5bbaf",
      bloxd_wasm_client: () => "76e233cfbf52a556d608282fc9ff8a1d30d2cbcb09e6f2b0ce78f6d33806433b",
      bloxd_wasm_workers: () => "acb2639dd31e8995720a2bdd32eef36e4e9961076f9378e998a8ff2ea6af3ddd",
      bloxd_wasm_models: () => "765a12d1f152b7a90d24cbe5ff2fbb41cc99e52b981225f3486e07cd111ca950",
      bloxd_wasm_webgpu: () => "87b175f232207d5be32030488dde2c6628903d144fdb599f8ef24db4c87267c3",
      bloxd_wasm_webgl: () => "22913a9318f812e94a363042831d002136b634cc4d8bcf26b0db7047e1290c58",
      bloxd_wasm_webgl1: () => "3a50a6d447ccace5c7159178f38c261aee252e6f13008c6700de2622a44947d7",
      bloxd_wasm_replay: () => "f97cd3f32f2d450e49d6c5b2f9667582524c9288e189b5bb24dd404e6b20d517",
      bloxd_wasm_recorder: () => "e85551c38d36dd885fc71dc82efcfc8501283652f763a4de1f61f61875385c06",
      bloxd_wasm_anim: () => "769b662ea827ada901daa79597f57f7037362c3ad13b2378edc432042e28b692",
      bloxd_wasm_textures: () => "bb7e919be9910aaa703af5eecd0c919a54eb1f94bf38e82f3fc3222b84713507",
      bloxd_wasm_shader_pack: () => "678d91441cee240b68f01589804c9e0dcaaf9369253c7272497c27b03035a76b"
    };
    var ck = Gk(7574);

    function xk(kk, mk) {
      const Gk = Object.prototype.hasOwnProperty.call(hk, kk) ? hk[kk]() : void 0;
      if (void 0 !== Gk) return {
        sha256: Gk,
        onMismatch: () => {
          (0, ck.p)(kk, mk)
        },
        onReloaded: () => {
          (0, ck.p)(kk, "reload")
        }
      };
      throw new Qk.l(`${kk} has no release digest, so this build refuses it`)
    }
  },
  44088: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      e: () => jk,
      h: () => dk,
      j: () => Jk
    });
    var Qk = Gk(3371),
      hk = Gk(3363),
      ck = Gk(44090);
    const xk = new Map;
    let Hk = null;

    function Jk(kk) {
      const mk = kk.url();
      xk.set(mk.href, {
        url: mk,
        replace: !0 === xk.get(mk.href)?.replace
      })
    }

    function dk(kk) {
      const mk = kk.url();
      (0, ck.j)(mk), xk.set(mk.href, {
        url: mk,
        replace: !0
      })
    }

    function Zk() {
      let kk = 0;
      for (const {
          url: mk,
          replace: Gk
        }
        of xk.values())(0, ck.f)(mk, Gk) && kk++;
      return {
        due: xk.size - kk,
        filledBefore: kk
      }
    }

    function jk() {
      return Hk ??= async function() {
        const kk = {
          downloaded: 0,
          failed: 0
        };
        for (const [Gk, {
            url: Hk,
            replace: Jk
          }] of [...xk])
          if ((0, ck.f)(Hk, Jk)) xk.delete(Gk);
          else {
            try {
              await (0, hk.H)(Hk, {
                priority: "low",
                cache: Jk ? "reload" : "default",
                keep: !1
              })
            } catch (mk) {
              console.warn(`Bloxd wasm: ${Gk} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Qk.g)(mk)}`), kk.failed++;
              continue
            }
            xk.delete(Gk), (0, ck.o)(Hk, Jk), kk.downloaded++
          } return kk
      }().finally((() => {
        Hk = null
      })), Hk
    }
  },
  44090: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => jk,
      f: () => Xk,
      j: () => nk,
      m: () => Mk,
      o: () => Uk
    });
    const Qk = "bloxd-wasmDownloaded",
      hk = "bloxd-wasmFilled",
      ck = 12;

    function xk(kk) {
      return kk.pathname.slice(kk.pathname.lastIndexOf("/") + 1)
    }

    function Hk(kk) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const mk = JSON.parse(localStorage.getItem(kk) ?? "[]");
        return Array.isArray(mk) ? mk.filter((kk => "string" === typeof kk)) : []
      } catch (mk) {
        return console.warn(`Bloxd wasm: the record ${kk} could not be read: taking it as empty`, mk), null
      }
    }

    function Jk(kk, mk, Gk) {
      try {
        localStorage.setItem(kk, JSON.stringify(mk.slice(-ck)))
      } catch (Qk) {
        console.warn(`Bloxd wasm: ${Gk}`, Qk)
      }
    }

    function dk(kk, mk) {
      return kk.filter((kk => kk !== mk))
    }

    function Zk(kk, mk, Gk) {
      const Qk = Hk(kk);
      null !== Qk && Jk(kk, [...dk(Qk, mk), mk], Gk)
    }

    function jk(kk) {
      return function(kk, mk) {
        return Hk(kk)?.includes(xk(mk)) ?? !1
      }(Qk, kk)
    }

    function Mk(kk) {
      Zk(Qk, xk(kk), `${xk(kk)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function nk(kk) {
      const mk = Hk(Qk),
        Gk = xk(kk);
      !0 === mk?.includes(Gk) && Jk(Qk, dk(mk, Gk), `${Gk} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function ek(kk, mk) {
      return mk ? `${xk(kk)}#replace` : xk(kk)
    }

    function Xk(kk, mk) {
      return Hk(hk)?.includes(ek(kk, mk)) ?? !1
    }

    function Uk(kk, mk) {
      Zk(hk, ek(kk, mk), `${xk(kk)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Mk(kk)
    }
  },
  44082: (kk, mk, Gk) => {
    Gk.d(mk, {
      h: () => Ok,
      d: () => Bk,
      k: () => Kk,
      o: () => wk
    });
    var Qk = Gk(3371),
      hk = Gk(3363),
      ck = Gk(3378),
      xk = Gk(44088),
      Hk = Gk(44090),
      Jk = Gk(7574);
    const dk = Reflect.apply,
      Zk = "undefined" === typeof Worker ? void 0 : Worker,
      jk = Zk?.prototype.postMessage,
      Mk = Zk?.prototype.terminate,
      nk = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      ek = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Xk = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Uk = function() {
        try {
          return (0, Jk.f)(Zk, "Worker", !0) && (0, Jk.f)(jk, "postMessage") && (0, Jk.f)(Mk, "terminate") && (0, Jk.f)(Xk, "buffer") && void 0 !== nk && void 0 !== ek
        } catch {
          return !1
        }
      }();
    let gk = !1;

    function lk() {
      return Uk && !gk
    }
    class pk {
      worker = null;
      failed = !1;
      constructor() {
        if (lk()) try {
          this.worker = Ck(), dk(nk, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const kk = this.worker;
        if (this.worker = null, null !== kk && this.failed) throw dk(Mk, kk, []), new Error("it did not run");
        return kk
      }
      stop() {
        const kk = this.worker;
        this.worker = null, null !== kk && dk(Mk, kk, [])
      }
    }
    class qk {
      decoded;
      worker;
      reject;
      constructor(kk, mk, Gk, xk, Hk) {
        try {
          this.worker = Hk?.take() ?? Ck()
        } catch (Zk) {
          throw gk = !0, new Error(`The zstd decoder's worker did not start: ${(0,Qk.g)(Zk)}`)
        }
        const Jk = this.worker;
        this.decoded = (0, ck.h)(((mk, ck) => {
          this.reject = ck;
          const Hk = (kk, mk) => {
            dk(nk, Jk, [kk, mk])
          };
          Hk("message", (kk => {
            xk();
            try {
              const ck = dk(ek, kk, []);
              if (!0 === ck) mk();
              else {
                if ("string" === typeof ck) throw ck.startsWith(Qk.c) && (gk = !0), new Error(ck);
                Gk(ck, dk(hk.r, ck, []))
              }
            } catch (Zk) {
              ck(Zk)
            }
          })), Hk("error", (() => {
            gk = !0, ck(new Error("The zstd decoder's worker did not run"))
          })), Hk("messageerror", (() => {
            ck(new Error(`${kk}'s decoder sent a piece that could not be read`))
          }))
        })), (0, hk.R)(this.decoded), dk(jk, Jk, [
          [kk, mk]
        ])
      }
      push(kk) {
        dk(jk, this.worker, [kk, [dk(Xk, kk, [])]])
      }
      end() {
        dk(jk, this.worker, [null])
      }
      markWorkerFailed() {
        gk = !0
      }
      fail(kk) {
        this.reject(kk), this.terminate()
      }
      terminate() {
        dk(Mk, this.worker, [])
      }
    }

    function Ck() {
      if (globalThis.Worker !== Zk) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Gk.p + Gk.u(93), Gk.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Rk = Reflect.apply,
      Pk = ArrayBuffer,
      Lk = "undefined" === typeof Response ? void 0 : Response,
      ik = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Ik = function() {
        let kk;
        void 0 !== ik && new ik({
          __proto__: null,
          start(mk) {
            const {
              enqueue: Gk,
              close: Qk,
              error: hk
            } = Object.getPrototypeOf(mk);
            kk = {
              enqueue: Gk,
              close: Qk,
              error: hk
            }
          }
        }, {
          __proto__: null
        });
        return kk
      }(),
      Tk = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Ik && (0, Jk.f)(Lk, "Response", !0) && (0, Jk.f)(ik, "ReadableStream", !0) && (0, Jk.f)(Ik.enqueue, "enqueue") && (0, Jk.f)(Ik.close, "close") && (0, Jk.f)(Ik.error, "error") && (0, Jk.f)(hk.Z, "body") && (0, Jk.f)(hk.L, "getReader") && (0, Jk.f)(hk.V, "read")
        } catch {
          return !1
        }
      }();
    async function vk(kk, mk, Gk, xk, Hk, Jk, dk) {
      const Zk = new Pk(mk),
        {
          controller: jk,
          compiled: Mk
        } = function(kk) {
          try {
            let kk;
            const mk = new ik({
                __proto__: null,
                start(mk) {
                  kk = mk
                }
              }, {
                __proto__: null
              }),
              Gk = new Lk(mk, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: kk,
              compiled: (0, hk.R)((0, hk.y)((0, hk.gb)(Gk)))
            }
          } catch (mk) {
            throw new Error(`${kk} could not be streamed into a compile: ${(0,Qk.g)(mk)}`)
          }
        }(kk),
        {
          enqueue: nk,
          close: ek,
          error: Xk
        } = Ik,
        Uk = kk => {
          try {
            Rk(Xk, jk, [kk])
          } catch {}
        };
      let gk = 0;
      const lk = (Gk, Qk) => {
        if (gk + Qk > mk) throw new Error(`${kk} decoded past its module's ${mk} bytes`);
        Rk(hk.bb, new hk.o(Zk), [new hk.o(Gk), gk]);
        try {
          Rk(nk, jk, [new hk.o(Zk, gk, Qk)])
        } catch {}
        gk += Qk
      };
      let pk, Ck;
      try {
        pk = new qk(kk, mk, lk, xk, dk)
      } catch (Dk) {
        throw Uk(Dk), Dk
      }
      const Tk = kk => {
        pk.fail(kk), void 0 !== Ck && Sk(Ck)
      };
      let vk = !1;
      Gk.addEventListener("abort", (() => {
        vk && pk.markWorkerFailed(), Tk(new Error(`${kk} stalled`))
      }), {
        once: !0
      }), (0, ck.s)(Mk, (() => {}), Tk);
      try {
        let Jk;
        try {
          Jk = await fetch(kk, {
            signal: Gk
          })
        } catch (Dk) {
          throw new Error(`Fetching ${kk} failed: ${(0,Qk.g)(Dk)}`)
        }
        const {
          ok: dk,
          status: Zk,
          body: jk
        } = function(kk, mk) {
          try {
            const {
              ok: kk,
              status: Gk
            } = mk;
            return {
              ok: kk,
              status: Gk,
              body: Rk(hk.Z, mk, [])
            }
          } catch {
            throw new Error(`${kk} came in a response a page script made`)
          }
        }(kk, Jk);
        if (!dk) throw new Error(`Fetching ${kk} failed: HTTP ${Zk}`);
        xk();
        const Mk = Rk(hk.L, jk, []);
        Ck = Mk;
        const nk = () => {
          Sk(Mk)
        };
        for ((0, ck.s)(pk.decoded, nk, nk);;) {
          let mk;
          try {
            mk = await Rk(hk.V, Mk, [])
          } catch (Dk) {
            throw new Error(`Downloading ${kk} failed: ${(0,Qk.g)(Dk)}`)
          }
          if (mk.done) break;
          xk(), pk.push(mk.value)
        }
        if (vk = !0, pk.end(), await pk.decoded, Hk(), gk !== mk) throw new Error(`${kk} ended before its module did`)
      } catch (Dk) {
        throw Uk(Dk), Tk(Dk), Dk
      }
      pk.terminate();
      try {
        Rk(ek, jk, [])
      } catch {}
      const uk = await Mk;
      return void 0 !== Jk && await (0, hk.v)(kk, new hk.o(Zk), {
        sha256: Jk.sha256,
        onMismatch: () => {}
      }), uk
    }

    function Sk(kk) {
      try {
        (0, hk.R)(kk.cancel())
      } catch {}
    }
    const uk = ".zst.bin",
      Dk = 1e3;
    let ak = !1;

    function wk() {
      ak = !0
    }
    let Ek = null;

    function Yk(kk) {
      return Ek ??= function() {
        const kk = new Map,
          mk = "bloxd_wasm_webgpu:6311038,bloxd_wasm_webgl:6834225,bloxd_wasm_webgl1:5509950,bloxd_wasm_workers:506714,bloxd_wasm_models:479637,bloxd_wasm_client:4032079";
        for (const Gk of mk?.split(",") ?? []) {
          const [mk = "", Qk] = Gk.split(":"), hk = Number(Qk);
          Number.isInteger(hk) && hk > 0 && kk.set(mk, hk)
        }
        return kk
      }(), Ek.get(kk)
    }
    async function Ok(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Jk = Yk(kk.name);
      if (void 0 === Jk) return tk(await Bk(kk, mk, Gk), "cold-wasm");
      const dk = Tk && !ak ? new pk : null;
      let Zk;
      try {
        if ((0, Hk.c)(kk.url()) && await async function(kk) {
            const mk = new AbortController;
            let Gk;
            const Qk = (0, ck.h)((kk => {
              Gk = setTimeout((() => {
                mk.abort(), kk(null)
              }), Dk)
            }));
            try {
              const Gk = fetch(kk.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: mk.signal
                }),
                xk = await (0, ck.p)([Gk, Qk]);
              return !!xk?.ok && ((0, hk.R)(xk.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Gk)
            }
          }(kk.url())) return dk?.stop(), await async function(kk, mk, Gk, hk) {
          let ck = !1;
          const Hk = Gk && {
            sha256: Gk.sha256,
            onMismatch: () => {
              ck = !0
            }
          };
          try {
            return tk(await Bk(kk, Hk, {
              ...hk,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Jk) {
            const Hk = await Nk(kk, mk, Gk, null);
            if (null === Hk) {
              if (!ck) throw Jk;
              console.warn(`${(0,Qk.g)(Jk)}: downloading it again past the HTTP cache`);
              const mk = await Bk(kk, Gk, {
                ...hk,
                reload: !0
              });
              return Gk?.onReloaded?.(), tk(mk, "warm-reloaded")
            }
            return console.warn(`${kk.url().href} from the HTTP cache failed: ${(0,Qk.g)(Jk)}: loaded its copy instead`), (0, xk.h)(kk), tk(Hk, ck ? "warm-refused" : "warm-broken")
          }
        }(kk, Jk, mk, Gk);
        Zk = await Nk(kk, Jk, mk, dk)
      } finally {
        dk?.stop()
      }
      return null !== Zk ? ((0, xk.j)(kk), tk(Zk, "cold-worker")) : tk(await Bk(kk, mk, Gk), "cold-wasm")
    }
    async function Kk(kk) {
      const mk = kk.url(),
        Gk = void 0 !== Yk(kk.name);
      Gk && (0, Hk.c)(mk) || await (0, hk.H)((Gk ? bk(kk) : null) ?? mk, {
        priority: "low",
        keep: !1
      })
    }

    function bk(kk) {
      return !ak && Tk && lk() ? `${kk.url().href}${uk}` : null
    }

    function tk(kk, mk) {
      return {
        __proto__: null,
        module: kk,
        path: mk
      }
    }

    function Bk(kk, mk, Gk) {
      return void 0 === Yk(kk.name) ? (0, hk.E)(kk.url(), mk, Gk) : (0, hk.E)(kk.url(), mk, {
        ...Gk,
        hideThen: !0,
        onDownloaded: () => {
          (0, Hk.m)(kk.url()), Gk.onDownloaded?.()
        }
      })
    }
    async function Nk(kk, mk, Gk, ck) {
      const xk = bk(kk);
      if (null === xk) return null;
      try {
        return await (0, hk.db)(xk, ((kk, Qk, hk) => vk(xk, mk, kk, Qk, hk, Gk, ck)))
      } catch (Hk) {
        return console.warn(`${(0,Qk.g)(Hk)}: loading ${kk.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);