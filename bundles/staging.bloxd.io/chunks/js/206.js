export const id = 206;
export const ids = [206];
export const modules = {
  44887: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      f: () => nD
    });
    var cD = aD(42315),
      mD = aD(44896),
      kD = aD(6600),
      TD = aD(3301);

    function vD() {
      (0, TD.j)() && (0, cD.j)()
    }

    function nD() {
      (0, kD.l)() && (0, mD.l)()
    }
  },
  44913: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => sD,
      g: () => ID
    });
    var cD = aD(44916),
      mD = aD(44867),
      kD = aD(7599),
      TD = aD(967),
      vD = aD(42564),
      nD = aD(44887);
    async function sD(DD, ED) {
      return await Promise.all([(0, kD.j)(), (0, TD.j)()]), (0, nD.b)(), (0, nD.f)(), (0, cD.n)(DD, mD.e, {
        ...ED,
        memoryMaximumBytes: (0, vD.k)()
      })
    }
    async function ID() {
      return await (0, kD.j)(), (0, cD.s)((0, vD.k)())
    }
  },
  44881: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bloxd_wasm_models_bg.b0a45b745b14db0d7d9e.wasm"
  },
  44875: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bloxd_wasm_workers_bg.b2467fa90518a8fc317a.wasm"
  },
  44916: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => VD,
      i: () => wD,
      j: () => ND,
      k: () => FD,
      l: () => AD,
      n: () => jD,
      p: () => eD,
      s: () => WD
    });
    var cD = aD(4146),
      mD = aD(4159),
      kD = aD(42315),
      TD = aD(11092),
      vD = aD(8279),
      nD = aD(44896);
    let sD = null,
      ID = !1;
    const uD = new Map,
      yD = new Map;
    let SD = null;

    function CD(DD) {
      const ED = ED => DD.filter((DD => uD.get(DD)?.state === ED)).length,
        aD = ED("compiled");
      return aD > 0 && aD === DD.length ? "compiled" : aD + ED("compiling") > 0 ? "compiling" : "none"
    }

    function FD() {
      return SD ?? CD([...uD.keys()])
    }

    function jD(DD, ED, aD) {
      if (null === sD) sD = MD(DD, ED, aD?.memoryMaximumBytes);
      else if (function(DD, ED, aD) {
          ED !== DD.build ? console.warn(`Bloxd wasm: ${ED.name} was asked for after ${DD.build.name} started loading, which this thread keeps`) : aD.name !== DD.workers.name && console.warn(`Bloxd wasm: ${aD.name} was asked for workers after ${DD.workers.name}, which this thread keeps`)
        }(sD, DD, ED), sD.recycled && null !== sD.Dy.compiled) return sD = bD(sD.build, sD.workers, sD.Dy.compiled, aD?.memoryMaximumBytes ?? sD.memoryMaximumBytes), sD.loaded;
      return aD?.reloadFailedDownload && !ID && (0, cD.V)() && (ID = !0, sD = MD(sD.build, sD.workers, sD.memoryMaximumBytes)), sD.loaded
    }

    function VD() {
      return null !== sD && !sD.recycled && null !== sD.Dy.compiled && "ready" === (0, cD.x)() && (0, cD.i)() === sD.build && "function" === typeof sD.build.bindings.Oy
    }

    function eD() {
      return !(null === sD || !VD()) && (sD.build.bindings.Oy(), (0, cD.Z)(), yD.clear(), sD = {
        ...sD,
        loaded: (0, mD.k)((DD => {
          DD(!1)
        })),
        recycled: !0
      }, !0)
    }

    function bD(DD, ED, aD, mD) {
      const kD = (0, cD.D)((() => ((0, vD.p)(), yD.clear(), yD.set(DD.name, {
        path: "Dy",
        ms: 0
      }), yD.set(ED.name, {
        path: "Dy",
        ms: 0
      }), Promise.resolve(aD))), DD, mD);
      return {
        build: DD,
        workers: ED,
        memoryMaximumBytes: mD,
        loaded: kD,
        Dy: {
          compiled: aD
        },
        recycled: !1
      }
    }

    function WD(DD) {
      if (null === sD) return (0, mD.k)((DD => {
        DD(!1)
      }));
      if (!sD.recycled && (0, cD.T)()) {
        const {
          build: ED,
          workers: aD,
          Dy: cD
        } = sD, mD = DD ?? sD.memoryMaximumBytes;
        sD = null === cD.compiled ? MD(ED, aD, mD) : bD(ED, aD, cD.compiled, mD)
      }
      return sD.loaded
    }

    function wD(DD, ED, aD) {
      if (null !== sD) return (0, mD.h)([]);
      const cD = DD.filter((DD => !uD.has(DD.name))).map((DD => {
        const cD = new AbortController,
          vD = () => {
            ID.downloaded = !1, null !== sD && cD.abort()
          },
          ID = {
            compiled: (0, kD.c)((() => (0, nD.e)(DD, (0, TD.b)(DD.name, "ahead"), {
              priority: ED,
              ka: cD.signal,
              onProgress: aD,
              onDownloaded: () => {
                ID.downloaded = !0
              },
              onRefetch: vD,
              retries: {
                onRetry: vD
              }
            }))),
            cancel: cD,
            downloaded: !1,
            state: "compiling"
          };
        return uD.set(DD.name, ID), (0, mD.k)((ED => {
          (0, mD.x)(ID.compiled, (() => {
            ID.downloaded = !0, ID.state = "compiled", ED()
          }), (aD => {
            ID.state = "failed", cD.signal.aborted || console.warn(`Bloxd wasm: ${DD.name}'s compile ahead of the load failed: the load compiles it afresh`, aD), ED()
          }))
        }))
      }));
      return (0, mD.h)(cD)
    }

    function MD(DD, ED, aD) {
      SD ??= CD(ED.name === DD.name ? [DD.name] : [DD.name, ED.name]);
      const kD = {
          compiled: null
        },
        TD = (0, cD.D)((async () => {
          (0, vD.p)(), yD.clear();
          const aD = PD(DD),
            cD = ED.name === DD.name ? aD : PD(ED);
          for (const {
              cancel: DD
            }
            of uD.values()) DD.abort();
          uD.clear(), await (0, mD.h)([aD, cD]);
          const TD = await aD,
            nD = await cD;
          return (0, vD.p)(), kD.compiled = {
            module: TD,
            workerModule: nD
          }, kD.compiled
        }), DD, aD);
      return {
        build: DD,
        workers: ED,
        memoryMaximumBytes: aD,
        loaded: TD,
        Dy: kD,
        recycled: !1
      }
    }

    function AD(DD) {
      return yD.get(DD)
    }

    function PD(DD) {
      let ED = performance.now();
      const aD = uD.get(DD.name);
      uD.delete(DD.name);
      const cD = !0 === aD?.downloaded ? aD : void 0;
      return void 0 !== aD && void 0 === cD && aD.cancel.abort(), (0, mD.k)(((aD, TD) => {
        const vD = (cD, mD) => {
            yD.set(DD.name, {
              path: mD,
              ms: performance.now() - ED
            }), aD(cD)
          },
          nD = () => {
            (0, mD.x)(GD(DD, "load", {}, (() => {
              (0, kD.h)() && (ED = performance.now())
            })), (DD => {
              let {
                module: ED,
                path: aD
              } = DD;
              vD(ED, aD)
            }), TD)
          };
        void 0 === cD ? nD() : (0, mD.x)(cD.compiled, (DD => {
          vD(DD, "ahead")
        }), nD)
      }))
    }
    async function ND(DD, ED) {
      const {
        module: aD
      } = await GD(DD, "optional", {
        retries: ED
      });
      return aD
    }
    async function GD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        cD = arguments.length > 3 ? arguments[3] : void 0;
      const mD = () => (cD?.(), (0, nD.h)(DD, (0, TD.b)(DD.name, ED), aD));
      return await ("optional" === ED ? (0, kD.d)(mD) : (0, kD.c)(mD))
    }
  },
  44867: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      e: () => cD
    });
    const cD = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new aD.U(aD(44875))
      }
    };
    const mD = {
      name: "bloxd_wasm_models",
      url: function() {
        return new aD.U(aD(44881))
      }
    }
  },
  42315: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      d: () => sD,
      h: () => ID,
      j: () => kD
    });
    var cD = aD(4159);
    let mD = null;

    function kD() {
      if (null === mD) {
        const DD = (0, cD.k)((DD => {
          DD()
        }));
        mD = {
          core: DD,
          optional: DD
        }
      }
    }

    function TD(DD) {
      return (0, cD.k)((ED => {
        const aD = () => {
          ED()
        };
        (0, cD.x)(DD, aD, aD)
      }))
    }

    function vD(DD, ED) {
      return (0, cD.k)(((aD, mD) => {
        const kD = () => {
          let DD;
          try {
            DD = ED()
          } catch (kD) {
            return void mD(kD)
          }(0, cD.x)(DD, aD, mD)
        };
        (0, cD.x)(DD, kD, kD)
      }))
    }

    function nD(DD) {
      if (null === mD) return DD();
      const ED = vD(mD.core, DD);
      return mD.core = TD(ED), ED
    }

    function sD(DD) {
      if (null === mD) return DD();
      const ED = mD.optional,
        aD = vD((0, cD.k)((DD => {
          const aD = () => {
              DD()
            },
            kD = () => {
              (0, cD.x)((0, cD.k)((DD => {
                const ED = () => {
                  const aD = mD?.core;
                  if (void 0 === aD) return void DD();
                  const kD = () => {
                    mD?.core === aD ? DD() : ED()
                  };
                  (0, cD.x)(aD, kD, kD)
                };
                ED()
              })), aD, aD)
            };
          (0, cD.x)(ED, kD, kD)
        })), DD);
      return mD.optional = TD(aD), aD
    }

    function ID() {
      return null !== mD
    }
  },
  11092: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(4148);
    const mD = {
      bloxd_wasm: () => "4adc6065524a0f9df2e30f3527c378babb19cd1a55bb2a16c74d01fc36467b93",
      bloxd_wasm_client: () => "fc9ba608b47dc766dcd569af78dea02115fea001a561ce9ecc370f28482c7670",
      bloxd_wasm_workers: () => "78a1a921fbf02f1f055c1b9ffad64f03ff57dd5503cb92b2030b5a5b71c7fc39",
      bloxd_wasm_models: () => "f02f6efefe166b105b14703bc7b7121c17e2a0e3551a75baccedfbde36821347",
      bloxd_wasm_webgpu: () => "6f5a16d000d186a166ebd6d9055ef9c9a044e81fdf498c454b247c1ad6547bd6",
      bloxd_wasm_webgl: () => "562bbed69e78db26a6e11349dcb7d655ac377f432065dcf4ad75e3102ed36136",
      bloxd_wasm_webgl1: () => "36160bac5cb3b628d835195cbadb8136c32c40f23b5becd3ed6d0f3cec97e9ba",
      bloxd_wasm_replay: () => "a2b1f67a47e2d1146eb05ca44923cb8fbeb26b11472f786f45967e92786f5120",
      bloxd_wasm_recorder: () => "046ccdd3271a25b186df344e1976c24478a9ef764dda1ab30916da3019f83c1f",
      bloxd_wasm_anim: () => "8c71bf769aae552c30a42bbab819ce38da539fa97e11dd9535d2ad133dbd28b7",
      bloxd_wasm_textures: () => "f894455c37ed3aac8f9cfc24d48b3d8adf68986133173e80e4e94f457ceea79c",
      bloxd_wasm_shader_pack: () => "347d37600f35091f39375138d14b5bcbd4ec1f3cc6a6c26637a0010fc06197d2"
    };
    var kD = aD(8279);

    function TD(DD, ED) {
      const aD = Object.prototype.hasOwnProperty.call(mD, DD) ? mD[DD]() : void 0;
      if (void 0 !== aD) return {
        sha256: aD,
        onMismatch: () => {
          (0, kD.o)(DD, ED)
        },
        onReloaded: () => {
          (0, kD.o)(DD, "reload")
        }
      };
      throw new cD.g(`${DD} has no release digest, so this build refuses it`)
    }
  },
  44905: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID,
      e: () => uD,
      g: () => sD,
      i: () => nD
    });
    var cD = aD(4155),
      mD = aD(4148),
      kD = aD(44910);
    const TD = new Map;
    let vD = null;

    function nD(DD) {
      const ED = DD.url();
      TD.set(ED.href, {
        url: ED,
        replace: !0 === TD.get(ED.href)?.replace
      })
    }

    function sD(DD) {
      const ED = DD.url();
      (0, kD.j)(ED), TD.set(ED.href, {
        url: ED,
        replace: !0
      })
    }

    function ID() {
      let DD = 0;
      for (const {
          url: ED,
          replace: aD
        }
        of TD.values())(0, kD.f)(ED, aD) && DD++;
      return {
        due: TD.size - DD,
        filledBefore: DD
      }
    }

    function uD() {
      return vD ??= async function() {
        const DD = {
          downloaded: 0,
          failed: 0
        };
        for (const [aD, {
            url: vD,
            replace: nD
          }] of [...TD])
          if ((0, kD.f)(vD, nD)) TD.delete(aD);
          else {
            try {
              await (0, mD.E)(vD, {
                priority: "low",
                cache: nD ? "reload" : "default",
                keep: !1
              })
            } catch (ED) {
              console.warn(`Bloxd wasm: ${aD} didn't download for the HTTP cache: its next load takes its copy again: ${(0,cD.e)(ED)}`), DD.failed++;
              continue
            }
            TD.delete(aD), (0, kD.m)(vD, nD), DD.downloaded++
          } return DD
      }().finally((() => {
        vD = null
      })), vD
    }
  },
  44910: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD,
      f: () => FD,
      j: () => SD,
      l: () => yD,
      m: () => jD
    });
    const cD = "bloxd-wasmDownloaded",
      mD = "bloxd-wasmFilled",
      kD = 12;

    function TD(DD) {
      return DD.pathname.slice(DD.pathname.lastIndexOf("/") + 1)
    }

    function vD(DD) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const ED = JSON.parse(localStorage.getItem(DD) ?? "[]");
        return Array.isArray(ED) ? ED.filter((DD => "string" === typeof DD)) : []
      } catch (ED) {
        return console.warn(`Bloxd wasm: the record ${DD} could not be read: taking it as empty`, ED), null
      }
    }

    function nD(DD, ED, aD) {
      try {
        localStorage.setItem(DD, JSON.stringify(ED.slice(-kD)))
      } catch (cD) {
        console.warn(`Bloxd wasm: ${aD}`, cD)
      }
    }

    function sD(DD, ED) {
      return DD.filter((DD => DD !== ED))
    }

    function ID(DD, ED, aD) {
      const cD = vD(DD);
      null !== cD && nD(DD, [...sD(cD, ED), ED], aD)
    }

    function uD(DD) {
      return function(DD, ED) {
        return vD(DD)?.includes(TD(ED)) ?? !1
      }(cD, DD)
    }

    function yD(DD) {
      ID(cD, TD(DD), `${TD(DD)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function SD(DD) {
      const ED = vD(cD),
        aD = TD(DD);
      !0 === ED?.includes(aD) && nD(cD, sD(ED, aD), `${aD} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function CD(DD, ED) {
      return ED ? `${TD(DD)}#replace` : TD(DD)
    }

    function FD(DD, ED) {
      return vD(mD)?.includes(CD(DD, ED)) ?? !1
    }

    function jD(DD, ED) {
      ID(mD, CD(DD, ED), `${TD(DD)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), yD(DD)
    }
  },
  44896: (DD, ED, aD) => {
    aD.d(ED, {
      h: () => XD,
      e: () => iD,
      i: () => oD,
      l: () => BD
    });
    var cD = aD(4155),
      mD = aD(4148),
      kD = aD(4159),
      TD = aD(44905),
      vD = aD(44910),
      nD = aD(8279);
    const sD = Reflect.apply,
      ID = "undefined" === typeof Worker ? void 0 : Worker,
      uD = ID?.prototype.postMessage,
      yD = ID?.prototype.terminate,
      SD = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      CD = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      FD = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      jD = function() {
        try {
          return (0, nD.g)(ID, "Worker", !0) && (0, nD.g)(uD, "postMessage") && (0, nD.g)(yD, "terminate") && (0, nD.g)(FD, "buffer") && void 0 !== SD && void 0 !== CD
        } catch {
          return !1
        }
      }();
    let VD = !1;

    function eD() {
      return jD && !VD
    }
    class bD {
      worker = null;
      failed = !1;
      constructor() {
        if (eD()) try {
          this.worker = wD(), sD(SD, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const DD = this.worker;
        if (this.worker = null, null !== DD && this.failed) throw sD(yD, DD, []), new Error("it did not run");
        return DD
      }
      stop() {
        const DD = this.worker;
        this.worker = null, null !== DD && sD(yD, DD, [])
      }
    }
    class WD {
      decoded;
      worker;
      reject;
      constructor(DD, ED, aD, TD, vD) {
        try {
          this.worker = vD?.take() ?? wD()
        } catch (ID) {
          throw VD = !0, new Error(`The zstd decoder's worker did not start: ${(0,cD.e)(ID)}`)
        }
        const nD = this.worker;
        this.decoded = (0, kD.k)(((ED, kD) => {
          this.reject = kD;
          const vD = (DD, ED) => {
            sD(SD, nD, [DD, ED])
          };
          vD("message", (DD => {
            TD();
            try {
              const kD = sD(CD, DD, []);
              if (!0 === kD) ED();
              else {
                if ("string" === typeof kD) throw kD.startsWith(cD.d) && (VD = !0), new Error(kD);
                aD(kD, sD(mD.q, kD, []))
              }
            } catch (ID) {
              kD(ID)
            }
          })), vD("error", (() => {
            VD = !0, kD(new Error("The zstd decoder's worker did not run"))
          })), vD("messageerror", (() => {
            kD(new Error(`${DD}'s decoder sent a piece that could not be read`))
          }))
        })), (0, mD.S)(this.decoded), sD(uD, nD, [
          [DD, ED]
        ])
      }
      push(DD) {
        sD(uD, this.worker, [DD, [sD(FD, DD, [])]])
      }
      end() {
        sD(uD, this.worker, [null])
      }
      markWorkerFailed() {
        VD = !0
      }
      fail(DD) {
        this.reject(DD), this.terminate()
      }
      terminate() {
        sD(yD, this.worker, [])
      }
    }

    function wD() {
      if (globalThis.Worker !== ID) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(aD.p + aD.u(95), aD.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const MD = Reflect.apply,
      AD = ArrayBuffer,
      PD = "undefined" === typeof Response ? void 0 : Response,
      ND = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      GD = function() {
        let DD;
        void 0 !== ND && new ND({
          __proto__: null,
          start(ED) {
            const {
              enqueue: aD,
              close: cD,
              error: mD
            } = Object.getPrototypeOf(ED);
            DD = {
              enqueue: aD,
              close: cD,
              error: mD
            }
          }
        }, {
          __proto__: null
        });
        return DD
      }(),
      tD = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== GD && (0, nD.g)(PD, "Response", !0) && (0, nD.g)(ND, "ReadableStream", !0) && (0, nD.g)(GD.enqueue, "enqueue") && (0, nD.g)(GD.close, "close") && (0, nD.g)(GD.error, "error") && (0, nD.g)(mD.X, "body") && (0, nD.g)(mD.H, "getReader") && (0, nD.g)(mD.T, "read")
        } catch {
          return !1
        }
      }();
    async function KD(DD, ED, aD, TD, vD, nD, sD) {
      const ID = new AD(ED),
        {
          controller: uD,
          compiled: yD
        } = function(DD) {
          try {
            let DD;
            const ED = new ND({
                __proto__: null,
                start(ED) {
                  DD = ED
                }
              }, {
                __proto__: null
              }),
              aD = new PD(ED, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: DD,
              compiled: (0, mD.S)((0, mD.v)((0, mD.cb)(aD)))
            }
          } catch (ED) {
            throw new Error(`${DD} could not be streamed into a compile: ${(0,cD.e)(ED)}`)
          }
        }(DD),
        {
          enqueue: SD,
          close: CD,
          error: FD
        } = GD,
        jD = DD => {
          try {
            MD(FD, uD, [DD])
          } catch {}
        };
      let VD = 0;
      const eD = (aD, cD) => {
        if (VD + cD > ED) throw new Error(`${DD} decoded past its module's ${ED} bytes`);
        MD(mD.Y, new mD.l(ID), [new mD.l(aD), VD]);
        try {
          MD(SD, uD, [new mD.l(ID, VD, cD)])
        } catch {}
        VD += cD
      };
      let bD, wD;
      try {
        bD = new WD(DD, ED, eD, TD, sD)
      } catch (rD) {
        throw jD(rD), rD
      }
      const tD = DD => {
        bD.fail(DD), void 0 !== wD && HD(wD)
      };
      let KD = !1;
      aD.addEventListener("abort", (() => {
        KD && bD.markWorkerFailed(), tD(new Error(`${DD} stalled`))
      }), {
        once: !0
      }), (0, kD.x)(yD, (() => {}), tD);
      try {
        let nD;
        try {
          nD = await fetch(DD, {
            signal: aD
          })
        } catch (rD) {
          throw new Error(`Fetching ${DD} failed: ${(0,cD.e)(rD)}`)
        }
        const {
          ok: sD,
          status: ID,
          body: uD
        } = function(DD, ED) {
          try {
            const {
              ok: DD,
              status: aD
            } = ED;
            return {
              ok: DD,
              status: aD,
              body: MD(mD.X, ED, [])
            }
          } catch {
            throw new Error(`${DD} came in a response a page script made`)
          }
        }(DD, nD);
        if (!sD) throw new Error(`Fetching ${DD} failed: HTTP ${ID}`);
        TD();
        const yD = MD(mD.H, uD, []);
        wD = yD;
        const SD = () => {
          HD(yD)
        };
        for ((0, kD.x)(bD.decoded, SD, SD);;) {
          let ED;
          try {
            ED = await MD(mD.T, yD, [])
          } catch (rD) {
            throw new Error(`Downloading ${DD} failed: ${(0,cD.e)(rD)}`)
          }
          if (ED.done) break;
          TD(), bD.push(ED.value)
        }
        if (KD = !0, bD.end(), await bD.decoded, vD(), VD !== ED) throw new Error(`${DD} ended before its module did`)
      } catch (rD) {
        throw jD(rD), tD(rD), rD
      }
      bD.terminate();
      try {
        MD(CD, uD, [])
      } catch {}
      const QD = await yD;
      return void 0 !== nD && await (0, mD.t)(DD, new mD.l(ID), {
        sha256: nD.sha256,
        onMismatch: () => {}
      }), QD
    }

    function HD(DD) {
      try {
        (0, mD.S)(DD.cancel())
      } catch {}
    }
    const QD = ".zst.bin",
      rD = 1e3;
    let qD = !1;

    function BD() {
      qD = !0
    }
    let JD = null;

    function RD(DD) {
      return JD ??= function() {
        const DD = new Map,
          ED = "bloxd_wasm_webgpu:6460947,bloxd_wasm_webgl:6980774,bloxd_wasm_webgl1:5615019,bloxd_wasm_workers:609749,bloxd_wasm_models:482059,bloxd_wasm_client:4120375";
        for (const aD of ED?.split(",") ?? []) {
          const [ED = "", cD] = aD.split(":"), mD = Number(cD);
          Number.isInteger(mD) && mD > 0 && DD.set(ED, mD)
        }
        return DD
      }(), JD.get(DD)
    }
    async function XD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const nD = RD(DD.name);
      if (void 0 === nD) return xD(await iD(DD, ED, aD), "cold-wasm");
      const sD = tD && !qD ? new bD : null;
      let ID;
      try {
        if ((0, vD.c)(DD.url()) && await async function(DD) {
            const ED = new AbortController;
            let aD;
            const cD = (0, kD.k)((DD => {
              aD = setTimeout((() => {
                ED.abort(), DD(null)
              }), rD)
            }));
            try {
              const aD = fetch(DD.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: ED.signal
                }),
                TD = await (0, kD.w)([aD, cD]);
              return !!TD?.ok && ((0, mD.S)(TD.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(aD)
            }
          }(DD.url())) return sD?.stop(), await async function(DD, ED, aD, mD) {
          let kD = !1;
          const vD = aD && {
            sha256: aD.sha256,
            onMismatch: () => {
              kD = !0
            }
          };
          try {
            return xD(await iD(DD, vD, {
              ...mD,
              reloadOnMismatch: !1
            }), "warm")
          } catch (nD) {
            const vD = await zD(DD, ED, aD, null);
            if (null === vD) {
              if (!kD) throw nD;
              console.warn(`${(0,cD.e)(nD)}: downloading it again past the HTTP cache`);
              const ED = await iD(DD, aD, {
                ...mD,
                reload: !0
              });
              return aD?.onReloaded?.(), xD(ED, "warm-reloaded")
            }
            return console.warn(`${DD.url().href} from the HTTP cache failed: ${(0,cD.e)(nD)}: loaded its copy instead`), (0, TD.g)(DD), xD(vD, kD ? "warm-refused" : "warm-broken")
          }
        }(DD, nD, ED, aD);
        ID = await zD(DD, nD, ED, sD)
      } finally {
        sD?.stop()
      }
      return null !== ID ? ((0, TD.i)(DD), xD(ID, "cold-worker")) : xD(await iD(DD, ED, aD), "cold-wasm")
    }
    async function oD(DD) {
      const ED = DD.url(),
        aD = void 0 !== RD(DD.name);
      aD && (0, vD.c)(ED) || await (0, mD.E)((aD ? LD(DD) : null) ?? ED, {
        priority: "low",
        keep: !1
      })
    }

    function LD(DD) {
      return !qD && tD && eD() ? `${DD.url().href}${QD}` : null
    }

    function xD(DD, ED) {
      return {
        __proto__: null,
        module: DD,
        path: ED
      }
    }

    function iD(DD, ED, aD) {
      return void 0 === RD(DD.name) ? (0, mD.B)(DD.url(), ED, aD) : (0, mD.B)(DD.url(), ED, {
        ...aD,
        hideThen: !0,
        onDownloaded: () => {
          (0, vD.l)(DD.url()), aD.onDownloaded?.()
        }
      })
    }
    async function zD(DD, ED, aD, kD) {
      const TD = LD(DD);
      if (null === TD) return null;
      try {
        return await (0, mD._)(TD, ((DD, cD, mD) => KD(TD, ED, DD, cD, mD, aD, kD)))
      } catch (vD) {
        return console.warn(`${(0,cD.e)(vD)}: loading ${DD.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);