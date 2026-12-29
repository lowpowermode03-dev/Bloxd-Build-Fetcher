export const id = 205;
export const ids = [205];
export const modules = {
  44495: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      d: () => Zh
    });
    var xh = Bh(42003),
      Vh = Bh(44504),
      kh = Bh(6402),
      Oh = Bh(3171);

    function vh() {
      (0, Oh.j)() && (0, xh.g)()
    }

    function Zh() {
      (0, kh.l)() && (0, Vh.m)()
    }
  },
  44519: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Rh,
      g: () => nh
    });
    var xh = Bh(44525),
      Vh = Bh(44481),
      kh = Bh(7359),
      Oh = Bh(974),
      vh = Bh(42262),
      Zh = Bh(44495);
    async function Rh(hh, bh) {
      return await Promise.all([(0, kh.h)(void 0, !0), (0, Oh.m)()]), (0, Zh.c)(), (0, Zh.d)(), (0, xh.q)(hh, Vh.f, {
        ...bh,
        memoryMaximumBytes: (0, vh.n)()
      })
    }
    async function nh() {
      return await (0, kh.h)(void 0, !0), (0, xh.v)((0, vh.n)())
    }
  },
  44488: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/bloxd_wasm_models_bg.6c9204ebb9359d3b0756.wasm"
  },
  44483: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/bloxd_wasm_workers_bg.da0cd2108cc37bcf6fdc.wasm"
  },
  44525: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Xh,
      e: () => lh,
      i: () => Qh,
      j: () => th,
      n: () => ih,
      q: () => fh,
      u: () => Kh,
      v: () => wh
    });
    var xh = Bh(4033),
      Vh = Bh(4049),
      kh = Bh(42003),
      Oh = Bh(10888),
      vh = Bh(8124),
      Zh = Bh(44504);
    let Rh = null,
      nh = !1;
    const oh = new Map,
      Wh = new Map;
    let Th = null;

    function Hh(hh) {
      const bh = bh => hh.filter((hh => oh.get(hh)?.state === bh)).length,
        Bh = bh("compiled");
      return Bh > 0 && Bh === hh.length ? "compiled" : Bh + bh("compiling") > 0 ? "compiling" : "none"
    }

    function th() {
      return Th ?? Hh([...oh.keys()])
    }

    function fh(hh, bh, Bh) {
      if (null === Rh) Rh = Ch(hh, bh, Bh?.memoryMaximumBytes);
      else if (function(hh, bh, Bh) {
          bh !== hh.build ? console.warn(`Bloxd wasm: ${bh.name} was asked for after ${hh.build.name} started loading, which this thread keeps`) : Bh.name !== hh.workers.name && console.warn(`Bloxd wasm: ${Bh.name} was asked for workers after ${hh.workers.name}, which this thread keeps`)
        }(Rh, hh, bh), Rh.recycled && null !== Rh.ZW.compiled) return Rh = mh(Rh.build, Rh.workers, Rh.ZW.compiled, Bh?.memoryMaximumBytes ?? Rh.memoryMaximumBytes), Rh.loaded;
      return Bh?.reloadFailedDownload && !nh && (0, xh.P)() && (nh = !0, Rh = Ch(Rh.build, Rh.workers, Rh.memoryMaximumBytes)), Rh.loaded
    }

    function Xh() {
      return null !== Rh && !Rh.recycled && null !== Rh.ZW.compiled && "ready" === (0, xh.s)() && (0, xh.h)() === Rh.build && "function" === typeof Rh.build.bindings.hT
    }

    function Kh() {
      return !(null === Rh || !Xh()) && (Rh.build.bindings.hT(), (0, xh.R)(), Wh.clear(), Rh = {
        ...Rh,
        loaded: (0, Vh.h)((hh => {
          hh(!1)
        })),
        recycled: !0
      }, !0)
    }

    function mh(hh, bh, Bh, Vh) {
      const kh = (0, xh.x)((() => ((0, vh.m)(), Wh.clear(), Wh.set(hh.name, {
        path: "ZW",
        ms: 0
      }), Wh.set(bh.name, {
        path: "ZW",
        ms: 0
      }), Promise.resolve(Bh))), hh, Vh);
      return {
        build: hh,
        workers: bh,
        memoryMaximumBytes: Vh,
        loaded: kh,
        ZW: {
          compiled: Bh
        },
        recycled: !1
      }
    }

    function wh(hh) {
      if (null === Rh) return (0, Vh.h)((hh => {
        hh(!1)
      }));
      if (!Rh.recycled && (0, xh.L)()) {
        const {
          build: bh,
          workers: Bh,
          ZW: xh
        } = Rh, Vh = hh ?? Rh.memoryMaximumBytes;
        Rh = null === xh.compiled ? Ch(bh, Bh, Vh) : mh(bh, Bh, xh.compiled, Vh)
      }
      return Rh.loaded
    }

    function lh(hh, bh, Bh) {
      if (null !== Rh) return (0, Vh.f)([]);
      const xh = hh.filter((hh => !oh.has(hh.name))).map((hh => {
        const xh = new AbortController,
          vh = () => {
            nh.downloaded = !1, null !== Rh && xh.abort()
          },
          nh = {
            compiled: (0, kh.c)((() => (0, Zh.e)(hh, (0, Oh.c)(hh.name, "ahead"), {
              priority: bh,
              Zh: xh.signal,
              onProgress: Bh,
              onDownloaded: () => {
                nh.downloaded = !0
              },
              onRefetch: vh,
              retries: {
                onRetry: vh
              }
            }))),
            cancel: xh,
            downloaded: !1,
            state: "compiling"
          };
        return oh.set(hh.name, nh), (0, Vh.h)((bh => {
          (0, Vh.u)(nh.compiled, (() => {
            nh.downloaded = !0, nh.state = "compiled", bh()
          }), (Bh => {
            nh.state = "failed", xh.signal.aborted || console.warn(`Bloxd wasm: ${hh.name}'s compile ahead of the load failed: the load compiles it afresh`, Bh), bh()
          }))
        }))
      }));
      return (0, Vh.f)(xh)
    }

    function Ch(hh, bh, Bh) {
      Th ??= Hh(bh.name === hh.name ? [hh.name] : [hh.name, bh.name]);
      const kh = {
          compiled: null
        },
        Oh = (0, xh.x)((async () => {
          (0, vh.m)(), Wh.clear();
          const Bh = Yh(hh),
            xh = bh.name === hh.name ? Bh : Yh(bh);
          for (const {
              cancel: hh
            }
            of oh.values()) hh.abort();
          oh.clear(), await (0, Vh.f)([Bh, xh]);
          const Oh = await Bh,
            Zh = await xh;
          return (0, vh.m)(), kh.compiled = {
            module: Oh,
            workerModule: Zh
          }, kh.compiled
        }), hh, Bh);
      return {
        build: hh,
        workers: bh,
        memoryMaximumBytes: Bh,
        loaded: Oh,
        ZW: kh,
        recycled: !1
      }
    }

    function ih(hh) {
      return Wh.get(hh)
    }

    function Yh(hh) {
      let bh = performance.now();
      const Bh = oh.get(hh.name);
      oh.delete(hh.name);
      const xh = !0 === Bh?.downloaded ? Bh : void 0;
      return void 0 !== Bh && void 0 === xh && Bh.cancel.abort(), (0, Vh.h)(((Bh, Oh) => {
        const vh = (xh, Vh) => {
            Wh.set(hh.name, {
              path: Vh,
              ms: performance.now() - bh
            }), Bh(xh)
          },
          Zh = () => {
            (0, Vh.u)(Lh(hh, "load", {}, (() => {
              (0, kh.f)() && (bh = performance.now())
            })), (hh => {
              let {
                module: bh,
                path: Bh
              } = hh;
              vh(bh, Bh)
            }), Oh)
          };
        void 0 === xh ? Zh() : (0, Vh.u)(xh.compiled, (hh => {
          vh(hh, "ahead")
        }), Zh)
      }))
    }
    async function Qh(hh, bh) {
      const {
        module: Bh
      } = await Lh(hh, "optional", {
        retries: bh
      });
      return Bh
    }
    async function Lh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        xh = arguments.length > 3 ? arguments[3] : void 0;
      const Vh = () => (xh?.(), (0, Zh.h)(hh, (0, Oh.c)(hh.name, bh), Bh));
      return await ("optional" === bh ? (0, kh.d)(Vh) : (0, kh.c)(Vh))
    }
  },
  44481: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      f: () => xh
    });
    const xh = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Bh.U(Bh(44483))
      }
    };
    const Vh = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Bh.U(Bh(44488))
      }
    }
  },
  42003: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Zh,
      d: () => Rh,
      f: () => nh,
      g: () => kh
    });
    var xh = Bh(4049);
    let Vh = null;

    function kh() {
      if (null === Vh) {
        const hh = (0, xh.h)((hh => {
          hh()
        }));
        Vh = {
          core: hh,
          optional: hh
        }
      }
    }

    function Oh(hh) {
      return (0, xh.h)((bh => {
        const Bh = () => {
          bh()
        };
        (0, xh.u)(hh, Bh, Bh)
      }))
    }

    function vh(hh, bh) {
      return (0, xh.h)(((Bh, Vh) => {
        const kh = () => {
          let hh;
          try {
            hh = bh()
          } catch (kh) {
            return void Vh(kh)
          }(0, xh.u)(hh, Bh, Vh)
        };
        (0, xh.u)(hh, kh, kh)
      }))
    }

    function Zh(hh) {
      if (null === Vh) return hh();
      const bh = vh(Vh.core, hh);
      return Vh.core = Oh(bh), bh
    }

    function Rh(hh) {
      if (null === Vh) return hh();
      const bh = Vh.optional,
        Bh = vh((0, xh.h)((hh => {
          const Bh = () => {
              hh()
            },
            kh = () => {
              (0, xh.u)((0, xh.h)((hh => {
                const bh = () => {
                  const Bh = Vh?.core;
                  if (void 0 === Bh) return void hh();
                  const kh = () => {
                    Vh?.core === Bh ? hh() : bh()
                  };
                  (0, xh.u)(Bh, kh, kh)
                };
                bh()
              })), Bh, Bh)
            };
          (0, xh.u)(bh, kh, kh)
        })), hh);
      return Vh.optional = Oh(Bh), Bh
    }

    function nh() {
      return null !== Vh
    }
  },
  10888: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(4039);
    const Vh = {
      bloxd_wasm: () => "f3a0cb5b65978d6a5b81c33463cfa84e7848be6337498e9eb1fed6b4906e1cbb",
      bloxd_wasm_client: () => "1ad084aa2782ff2dfc6a27e837e4462ccd3267a2b6ca1c85b94c4744c2bf48c6",
      bloxd_wasm_workers: () => "318fa6f5eef158ef63c9cfa23340fe0e412ef8ea1a144a43e2b99b05a11bcf40",
      bloxd_wasm_models: () => "9936a6f874235bc422b2869b6b50a92eca8b2f498dfe1b6f9900e69d404d9fea",
      bloxd_wasm_webgpu: () => "4e8d2ea538cc18875d6149e1f0e8681f56fe2d2b1c72261698da3c5abbdd903d",
      bloxd_wasm_webgl: () => "b36e61e9c24fb3af4080ab2a146a40643a7c7e87cb3ff1c7391af7b73bad02cd",
      bloxd_wasm_webgl1: () => "8dc1751b8ccfc80e7ba53d3f036e63194ecda975663f9ed6d92798e320fb5d3b",
      bloxd_wasm_replay: () => "854a75fb4c5e84aa1d430cb33a5dc9d113d2fd877107b642b6e80374291cdbfe",
      bloxd_wasm_recorder: () => "f43902b686ce39ea6e9d8037ab2eb7bf24f9d0686bdfd310e51a59413d92cf59",
      bloxd_wasm_anim: () => "8de4fab54e03dcafa49eff076c407aeeaee2017b44bb262085860a7ba3fe70da",
      bloxd_wasm_textures: () => "91fdbcab2f77381a55639cb21824888820bbdba54523b2d4c03fc00edef11900",
      bloxd_wasm_shader_pack: () => "cbdbbe832300b9b2a79f910c7ae033666cfc49e860e9004a177cea17570c1d20"
    };
    var kh = Bh(8124);

    function Oh(hh, bh) {
      const Bh = Object.prototype.hasOwnProperty.call(Vh, hh) ? Vh[hh]() : void 0;
      if (void 0 !== Bh) return {
        sha256: Bh,
        onMismatch: () => {
          (0, kh.j)(hh, bh)
        },
        onReloaded: () => {
          (0, kh.j)(hh, "reload")
        }
      };
      throw new xh.f(`${hh} has no release digest, so this build refuses it`)
    }
  },
  44510: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      f: () => oh,
      g: () => Rh,
      h: () => Zh
    });
    var xh = Bh(4044),
      Vh = Bh(4039),
      kh = Bh(44512);
    const Oh = new Map;
    let vh = null;

    function Zh(hh) {
      const bh = hh.url();
      Oh.set(bh.href, {
        url: bh,
        replace: !0 === Oh.get(bh.href)?.replace
      })
    }

    function Rh(hh) {
      const bh = hh.url();
      (0, kh.h)(bh), Oh.set(bh.href, {
        url: bh,
        replace: !0
      })
    }

    function nh() {
      let hh = 0;
      for (const {
          url: bh,
          replace: Bh
        }
        of Oh.values())(0, kh.g)(bh, Bh) && hh++;
      return {
        due: Oh.size - hh,
        filledBefore: hh
      }
    }

    function oh() {
      return vh ??= async function() {
        const hh = {
          downloaded: 0,
          failed: 0
        };
        for (const [Bh, {
            url: vh,
            replace: Zh
          }] of [...Oh])
          if ((0, kh.g)(vh, Zh)) Oh.delete(Bh);
          else {
            try {
              await (0, Vh.I)(vh, {
                priority: "low",
                cache: Zh ? "reload" : "default",
                keep: !1
              })
            } catch (bh) {
              console.warn(`Bloxd wasm: ${Bh} didn't download for the HTTP cache: its next load takes its copy again: ${(0,xh.f)(bh)}`), hh.failed++;
              continue
            }
            Oh.delete(Bh), (0, kh.n)(vh, Zh), hh.downloaded++
          } return hh
      }().finally((() => {
        vh = null
      })), vh
    }
  },
  44512: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => oh,
      g: () => th,
      h: () => Th,
      l: () => Wh,
      n: () => fh
    });
    const xh = "bloxd-wasmDownloaded",
      Vh = "bloxd-wasmFilled",
      kh = 12;

    function Oh(hh) {
      return hh.pathname.slice(hh.pathname.lastIndexOf("/") + 1)
    }

    function vh(hh) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const bh = JSON.parse(localStorage.getItem(hh) ?? "[]");
        return Array.isArray(bh) ? bh.filter((hh => "string" === typeof hh)) : []
      } catch (bh) {
        return console.warn(`Bloxd wasm: the record ${hh} could not be read: taking it as empty`, bh), null
      }
    }

    function Zh(hh, bh, Bh) {
      try {
        localStorage.setItem(hh, JSON.stringify(bh.slice(-kh)))
      } catch (xh) {
        console.warn(`Bloxd wasm: ${Bh}`, xh)
      }
    }

    function Rh(hh, bh) {
      return hh.filter((hh => hh !== bh))
    }

    function nh(hh, bh, Bh) {
      const xh = vh(hh);
      null !== xh && Zh(hh, [...Rh(xh, bh), bh], Bh)
    }

    function oh(hh) {
      return function(hh, bh) {
        return vh(hh)?.includes(Oh(bh)) ?? !1
      }(xh, hh)
    }

    function Wh(hh) {
      nh(xh, Oh(hh), `${Oh(hh)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Th(hh) {
      const bh = vh(xh),
        Bh = Oh(hh);
      !0 === bh?.includes(Bh) && Zh(xh, Rh(bh, Bh), `${Bh} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Hh(hh, bh) {
      return bh ? `${Oh(hh)}#replace` : Oh(hh)
    }

    function th(hh, bh) {
      return vh(Vh)?.includes(Hh(hh, bh)) ?? !1
    }

    function fh(hh, bh) {
      nh(Vh, Hh(hh, bh), `${Oh(hh)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Wh(hh)
    }
  },
  44504: (hh, bh, Bh) => {
    Bh.d(bh, {
      h: () => sh,
      e: () => Dh,
      i: () => qh,
      m: () => Nh
    });
    var xh = Bh(4044),
      Vh = Bh(4039),
      kh = Bh(4049),
      Oh = Bh(44510),
      vh = Bh(44512),
      Zh = Bh(8124);
    const Rh = Reflect.apply,
      nh = "undefined" === typeof Worker ? void 0 : Worker,
      oh = nh?.prototype.postMessage,
      Wh = nh?.prototype.terminate,
      Th = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Hh = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      th = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      fh = function() {
        try {
          return (0, Zh.e)(nh, "Worker", !0) && (0, Zh.e)(oh, "postMessage") && (0, Zh.e)(Wh, "terminate") && (0, Zh.e)(th, "buffer") && void 0 !== Th && void 0 !== Hh
        } catch {
          return !1
        }
      }();
    let Xh = !1;

    function Kh() {
      return fh && !Xh
    }
    class mh {
      worker = null;
      failed = !1;
      constructor() {
        if (Kh()) try {
          this.worker = lh(), Rh(Th, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const hh = this.worker;
        if (this.worker = null, null !== hh && this.failed) throw Rh(Wh, hh, []), new Error("it did not run");
        return hh
      }
      stop() {
        const hh = this.worker;
        this.worker = null, null !== hh && Rh(Wh, hh, [])
      }
    }
    class wh {
      decoded;
      worker;
      reject;
      constructor(hh, bh, Bh, Oh, vh) {
        try {
          this.worker = vh?.take() ?? lh()
        } catch (nh) {
          throw Xh = !0, new Error(`The zstd decoder's worker did not start: ${(0,xh.f)(nh)}`)
        }
        const Zh = this.worker;
        this.decoded = (0, kh.h)(((bh, kh) => {
          this.reject = kh;
          const vh = (hh, bh) => {
            Rh(Th, Zh, [hh, bh])
          };
          vh("message", (hh => {
            Oh();
            try {
              const kh = Rh(Hh, hh, []);
              if (!0 === kh) bh();
              else {
                if ("string" === typeof kh) throw kh.startsWith(xh.e) && (Xh = !0), new Error(kh);
                Bh(kh, Rh(Vh.s, kh, []))
              }
            } catch (nh) {
              kh(nh)
            }
          })), vh("error", (() => {
            Xh = !0, kh(new Error("The zstd decoder's worker did not run"))
          })), vh("messageerror", (() => {
            kh(new Error(`${hh}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Vh.V)(this.decoded), Rh(oh, Zh, [
          [hh, bh]
        ])
      }
      push(hh) {
        Rh(oh, this.worker, [hh, [Rh(th, hh, [])]])
      }
      end() {
        Rh(oh, this.worker, [null])
      }
      markWorkerFailed() {
        Xh = !0
      }
      fail(hh) {
        this.reject(hh), this.terminate()
      }
      terminate() {
        Rh(Wh, this.worker, [])
      }
    }

    function lh() {
      if (globalThis.Worker !== nh) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Bh.p + Bh.u(95), Bh.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Ch = Reflect.apply,
      ih = ArrayBuffer,
      Yh = "undefined" === typeof Response ? void 0 : Response,
      Qh = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Lh = function() {
        let hh;
        void 0 !== Qh && new Qh({
          __proto__: null,
          start(bh) {
            const {
              enqueue: Bh,
              close: xh,
              error: Vh
            } = Object.getPrototypeOf(bh);
            hh = {
              enqueue: Bh,
              close: xh,
              error: Vh
            }
          }
        }, {
          __proto__: null
        });
        return hh
      }(),
      ph = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Lh && (0, Zh.e)(Yh, "Response", !0) && (0, Zh.e)(Qh, "ReadableStream", !0) && (0, Zh.e)(Lh.enqueue, "enqueue") && (0, Zh.e)(Lh.close, "close") && (0, Zh.e)(Lh.error, "error") && (0, Zh.e)(Vh.Z, "body") && (0, Zh.e)(Vh.N, "getReader") && (0, Zh.e)(Vh.Y, "read")
        } catch {
          return !1
        }
      }();
    async function dh(hh, bh, Bh, Oh, vh, Zh, Rh) {
      const nh = new ih(bh),
        {
          controller: oh,
          compiled: Wh
        } = function(hh) {
          try {
            let hh;
            const bh = new Qh({
                __proto__: null,
                start(bh) {
                  hh = bh
                }
              }, {
                __proto__: null
              }),
              Bh = new Yh(bh, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: hh,
              compiled: (0, Vh.V)((0, Vh.y)((0, Vh.eb)(Bh)))
            }
          } catch (bh) {
            throw new Error(`${hh} could not be streamed into a compile: ${(0,xh.f)(bh)}`)
          }
        }(hh),
        {
          enqueue: Th,
          close: Hh,
          error: th
        } = Lh,
        fh = hh => {
          try {
            Ch(th, oh, [hh])
          } catch {}
        };
      let Xh = 0;
      const Kh = (Bh, xh) => {
        if (Xh + xh > bh) throw new Error(`${hh} decoded past its module's ${bh} bytes`);
        Ch(Vh.$, new Vh.k(nh), [new Vh.k(Bh), Xh]);
        try {
          Ch(Th, oh, [new Vh.k(nh, Xh, xh)])
        } catch {}
        Xh += xh
      };
      let mh, lh;
      try {
        mh = new wh(hh, bh, Kh, Oh, Rh)
      } catch (Sh) {
        throw fh(Sh), Sh
      }
      const ph = hh => {
        mh.fail(hh), void 0 !== lh && Ih(lh)
      };
      let dh = !1;
      Bh.addEventListener("abort", (() => {
        dh && mh.markWorkerFailed(), ph(new Error(`${hh} stalled`))
      }), {
        once: !0
      }), (0, kh.u)(Wh, (() => {}), ph);
      try {
        let Zh;
        try {
          Zh = await fetch(hh, {
            signal: Bh
          })
        } catch (Sh) {
          throw new Error(`Fetching ${hh} failed: ${(0,xh.f)(Sh)}`)
        }
        const {
          ok: Rh,
          status: nh,
          body: oh
        } = function(hh, bh) {
          try {
            const {
              ok: hh,
              status: Bh
            } = bh;
            return {
              ok: hh,
              status: Bh,
              body: Ch(Vh.Z, bh, [])
            }
          } catch {
            throw new Error(`${hh} came in a response a page script made`)
          }
        }(hh, Zh);
        if (!Rh) throw new Error(`Fetching ${hh} failed: HTTP ${nh}`);
        Oh();
        const Wh = Ch(Vh.N, oh, []);
        lh = Wh;
        const Th = () => {
          Ih(Wh)
        };
        for ((0, kh.u)(mh.decoded, Th, Th);;) {
          let bh;
          try {
            bh = await Ch(Vh.Y, Wh, [])
          } catch (Sh) {
            throw new Error(`Downloading ${hh} failed: ${(0,xh.f)(Sh)}`)
          }
          if (bh.done) break;
          Oh(), mh.push(bh.value)
        }
        if (dh = !0, mh.end(), await mh.decoded, vh(), Xh !== bh) throw new Error(`${hh} ended before its module did`)
      } catch (Sh) {
        throw fh(Sh), ph(Sh), Sh
      }
      mh.terminate();
      try {
        Ch(Hh, oh, [])
      } catch {}
      const Jh = await Wh;
      return void 0 !== Zh && await (0, Vh.w)(hh, new Vh.k(nh), {
        sha256: Zh.sha256,
        onMismatch: () => {}
      }), Jh
    }

    function Ih(hh) {
      try {
        (0, Vh.V)(hh.cancel())
      } catch {}
    }
    const Jh = ".zst.bin",
      Sh = 1e3;
    let ah = !1;

    function Nh() {
      ah = !0
    }
    let gh = null;

    function Fh(hh) {
      return gh ??= function() {
        const hh = new Map,
          bh = "bloxd_wasm_webgpu:6449215,bloxd_wasm_webgl:6945762,bloxd_wasm_webgl1:5608811,bloxd_wasm_workers:601215,bloxd_wasm_models:482059,bloxd_wasm_client:4116227";
        for (const Bh of bh?.split(",") ?? []) {
          const [bh = "", xh] = Bh.split(":"), Vh = Number(xh);
          Number.isInteger(Vh) && Vh > 0 && hh.set(bh, Vh)
        }
        return hh
      }(), gh.get(hh)
    }
    async function sh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zh = Fh(hh.name);
      if (void 0 === Zh) return ch(await Dh(hh, bh, Bh), "cold-wasm");
      const Rh = ph && !ah ? new mh : null;
      let nh;
      try {
        if ((0, vh.e)(hh.url()) && await async function(hh) {
            const bh = new AbortController;
            let Bh;
            const xh = (0, kh.h)((hh => {
              Bh = setTimeout((() => {
                bh.abort(), hh(null)
              }), Sh)
            }));
            try {
              const Bh = fetch(hh.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: bh.signal
                }),
                Oh = await (0, kh.q)([Bh, xh]);
              return !!Oh?.ok && ((0, Vh.V)(Oh.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Bh)
            }
          }(hh.url())) return Rh?.stop(), await async function(hh, bh, Bh, Vh) {
          let kh = !1;
          const vh = Bh && {
            sha256: Bh.sha256,
            onMismatch: () => {
              kh = !0
            }
          };
          try {
            return ch(await Dh(hh, vh, {
              ...Vh,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Zh) {
            const vh = await jh(hh, bh, Bh, null);
            if (null === vh) {
              if (!kh) throw Zh;
              console.warn(`${(0,xh.f)(Zh)}: downloading it again past the HTTP cache`);
              const bh = await Dh(hh, Bh, {
                ...Vh,
                reload: !0
              });
              return Bh?.onReloaded?.(), ch(bh, "warm-reloaded")
            }
            return console.warn(`${hh.url().href} from the HTTP cache failed: ${(0,xh.f)(Zh)}: loaded its copy instead`), (0, Oh.g)(hh), ch(vh, kh ? "warm-refused" : "warm-broken")
          }
        }(hh, Zh, bh, Bh);
        nh = await jh(hh, Zh, bh, Rh)
      } finally {
        Rh?.stop()
      }
      return null !== nh ? ((0, Oh.h)(hh), ch(nh, "cold-worker")) : ch(await Dh(hh, bh, Bh), "cold-wasm")
    }
    async function qh(hh) {
      const bh = hh.url(),
        Bh = void 0 !== Fh(hh.name);
      Bh && (0, vh.e)(bh) || await (0, Vh.I)((Bh ? zh(hh) : null) ?? bh, {
        priority: "low",
        keep: !1
      })
    }

    function zh(hh) {
      return !ah && ph && Kh() ? `${hh.url().href}${Jh}` : null
    }

    function ch(hh, bh) {
      return {
        __proto__: null,
        module: hh,
        path: bh
      }
    }

    function Dh(hh, bh, Bh) {
      return void 0 === Fh(hh.name) ? (0, Vh.F)(hh.url(), bh, Bh) : (0, Vh.F)(hh.url(), bh, {
        ...Bh,
        hideThen: !0,
        onDownloaded: () => {
          (0, vh.l)(hh.url()), Bh.onDownloaded?.()
        }
      })
    }
    async function jh(hh, bh, Bh, kh) {
      const Oh = zh(hh);
      if (null === Oh) return null;
      try {
        return await (0, Vh.db)(Oh, ((hh, xh, Vh) => dh(Oh, bh, hh, xh, Vh, Bh, kh)))
      } catch (vh) {
        return console.warn(`${(0,xh.f)(vh)}: loading ${hh.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);