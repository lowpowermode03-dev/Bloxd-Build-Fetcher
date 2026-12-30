export const id = 205;
export const ids = [205];
export const modules = {
  44528: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      e: () => rK
    });
    var pK = iK(42032),
      aK = iK(44533),
      AK = iK(6558),
      XK = iK(3299);

    function VK() {
      (0, XK.j)() && (0, pK.i)()
    }

    function rK() {
      (0, AK.h)() && (0, aK.i)()
    }
  },
  44551: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK,
      h: () => WK
    });
    var pK = iK(44559),
      aK = iK(44505),
      AK = iK(7553),
      XK = iK(956),
      VK = iK(42260),
      rK = iK(44528);
    async function QK(KK, wK) {
      return await Promise.all([(0, AK.h)(void 0, !0), (0, XK.l)()]), (0, rK.c)(), (0, rK.e)(), (0, pK.q)(KK, aK.f, {
        ...wK,
        memoryMaximumBytes: (0, VK.h)()
      })
    }
    async function WK() {
      return await (0, AK.h)(void 0, !0), (0, pK.w)((0, VK.h)())
    }
  },
  44521: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/bloxd_wasm_models_bg.a646839b82d3e97eeebf.wasm"
  },
  44514: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/bloxd_wasm_workers_bg.7d00d315806eb12fbb92.wasm"
  },
  44559: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => cK,
      e: () => qK,
      h: () => HK,
      l: () => tK,
      m: () => IK,
      q: () => RK,
      u: () => PK,
      w: () => YK
    });
    var pK = iK(4146),
      aK = iK(4166),
      AK = iK(42032),
      XK = iK(11210),
      VK = iK(8333),
      rK = iK(44533);
    let QK = null,
      WK = !1;
    const UK = new Map,
      vK = new Map;
    let sK = null;

    function jK(KK) {
      const wK = wK => KK.filter((KK => UK.get(KK)?.state === wK)).length,
        iK = wK("compiled");
      return iK > 0 && iK === KK.length ? "compiled" : iK + wK("compiling") > 0 ? "compiling" : "none"
    }

    function tK() {
      return sK ?? jK([...UK.keys()])
    }

    function RK(KK, wK, iK) {
      if (null === QK) QK = gK(KK, wK, iK?.memoryMaximumBytes);
      else if (function(KK, wK, iK) {
          wK !== KK.build ? console.warn(`Bloxd wasm: ${wK.name} was asked for after ${KK.build.name} started loading, which this thread keeps`) : iK.name !== KK.workers.name && console.warn(`Bloxd wasm: ${iK.name} was asked for workers after ${KK.workers.name}, which this thread keeps`)
        }(QK, KK, wK), QK.recycled && null !== QK.fU.compiled) return QK = uK(QK.build, QK.workers, QK.fU.compiled, iK?.memoryMaximumBytes ?? QK.memoryMaximumBytes), QK.loaded;
      return iK?.reloadFailedDownload && !WK && (0, pK.Q)() && (WK = !0, QK = gK(QK.build, QK.workers, QK.memoryMaximumBytes)), QK.loaded
    }

    function cK() {
      return null !== QK && !QK.recycled && null !== QK.fU.compiled && "ready" === (0, pK.v)() && (0, pK.j)() === QK.build && "function" === typeof QK.build.bindings.ev
    }

    function PK() {
      return !(null === QK || !cK()) && (QK.build.bindings.ev(), (0, pK.R)(), vK.clear(), QK = {
        ...QK,
        loaded: (0, aK.g)((KK => {
          KK(!1)
        })),
        recycled: !0
      }, !0)
    }

    function uK(KK, wK, iK, aK) {
      const AK = (0, pK.C)((() => ((0, VK.o)(), vK.clear(), vK.set(KK.name, {
        path: "fU",
        ms: 0
      }), vK.set(wK.name, {
        path: "fU",
        ms: 0
      }), Promise.resolve(iK))), KK, aK);
      return {
        build: KK,
        workers: wK,
        memoryMaximumBytes: aK,
        loaded: AK,
        fU: {
          compiled: iK
        },
        recycled: !1
      }
    }

    function YK(KK) {
      if (null === QK) return (0, aK.g)((KK => {
        KK(!1)
      }));
      if (!QK.recycled && (0, pK.N)()) {
        const {
          build: wK,
          workers: iK,
          fU: pK
        } = QK, aK = KK ?? QK.memoryMaximumBytes;
        QK = null === pK.compiled ? gK(wK, iK, aK) : uK(wK, iK, pK.compiled, aK)
      }
      return QK.loaded
    }

    function qK(KK, wK, iK) {
      if (null !== QK) return (0, aK.f)([]);
      const pK = KK.filter((KK => !UK.has(KK.name))).map((KK => {
        const pK = new AbortController,
          VK = () => {
            WK.downloaded = !1, null !== QK && pK.abort()
          },
          WK = {
            compiled: (0, AK.b)((() => (0, rK.d)(KK, (0, XK.c)(KK.name, "ahead"), {
              priority: wK,
              VK: pK.signal,
              onProgress: iK,
              onDownloaded: () => {
                WK.downloaded = !0
              },
              onRefetch: VK,
              retries: {
                onRetry: VK
              }
            }))),
            cancel: pK,
            downloaded: !1,
            state: "compiling"
          };
        return UK.set(KK.name, WK), (0, aK.g)((wK => {
          (0, aK.r)(WK.compiled, (() => {
            WK.downloaded = !0, WK.state = "compiled", wK()
          }), (iK => {
            WK.state = "failed", pK.signal.aborted || console.warn(`Bloxd wasm: ${KK.name}'s compile ahead of the load failed: the load compiles it afresh`, iK), wK()
          }))
        }))
      }));
      return (0, aK.f)(pK)
    }

    function gK(KK, wK, iK) {
      sK ??= jK(wK.name === KK.name ? [KK.name] : [KK.name, wK.name]);
      const AK = {
          compiled: null
        },
        XK = (0, pK.C)((async () => {
          (0, VK.o)(), vK.clear();
          const iK = LK(KK),
            pK = wK.name === KK.name ? iK : LK(wK);
          for (const {
              cancel: KK
            }
            of UK.values()) KK.abort();
          UK.clear(), await (0, aK.f)([iK, pK]);
          const XK = await iK,
            rK = await pK;
          return (0, VK.o)(), AK.compiled = {
            module: XK,
            workerModule: rK
          }, AK.compiled
        }), KK, iK);
      return {
        build: KK,
        workers: wK,
        memoryMaximumBytes: iK,
        loaded: XK,
        fU: AK,
        recycled: !1
      }
    }

    function IK(KK) {
      return vK.get(KK)
    }

    function LK(KK) {
      let wK = performance.now();
      const iK = UK.get(KK.name);
      UK.delete(KK.name);
      const pK = !0 === iK?.downloaded ? iK : void 0;
      return void 0 !== iK && void 0 === pK && iK.cancel.abort(), (0, aK.g)(((iK, XK) => {
        const VK = (pK, aK) => {
            vK.set(KK.name, {
              path: aK,
              ms: performance.now() - wK
            }), iK(pK)
          },
          rK = () => {
            (0, aK.r)(hK(KK, "load", {}, (() => {
              (0, AK.g)() && (wK = performance.now())
            })), (KK => {
              let {
                module: wK,
                path: iK
              } = KK;
              VK(wK, iK)
            }), XK)
          };
        void 0 === pK ? rK() : (0, aK.r)(pK.compiled, (KK => {
          VK(KK, "ahead")
        }), rK)
      }))
    }
    async function HK(KK, wK) {
      const {
        module: iK
      } = await hK(KK, "optional", {
        retries: wK
      });
      return iK
    }
    async function hK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        pK = arguments.length > 3 ? arguments[3] : void 0;
      const aK = () => (pK?.(), (0, rK.f)(KK, (0, XK.c)(KK.name, wK), iK));
      return await ("optional" === wK ? (0, AK.c)(aK) : (0, AK.b)(aK))
    }
  },
  44505: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => pK
    });
    const pK = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new iK.U(iK(44514))
      }
    };
    const aK = {
      name: "bloxd_wasm_models",
      url: function() {
        return new iK.U(iK(44521))
      }
    }
  },
  42032: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      c: () => QK,
      g: () => WK,
      i: () => AK
    });
    var pK = iK(4166);
    let aK = null;

    function AK() {
      if (null === aK) {
        const KK = (0, pK.g)((KK => {
          KK()
        }));
        aK = {
          core: KK,
          optional: KK
        }
      }
    }

    function XK(KK) {
      return (0, pK.g)((wK => {
        const iK = () => {
          wK()
        };
        (0, pK.r)(KK, iK, iK)
      }))
    }

    function VK(KK, wK) {
      return (0, pK.g)(((iK, aK) => {
        const AK = () => {
          let KK;
          try {
            KK = wK()
          } catch (AK) {
            return void aK(AK)
          }(0, pK.r)(KK, iK, aK)
        };
        (0, pK.r)(KK, AK, AK)
      }))
    }

    function rK(KK) {
      if (null === aK) return KK();
      const wK = VK(aK.core, KK);
      return aK.core = XK(wK), wK
    }

    function QK(KK) {
      if (null === aK) return KK();
      const wK = aK.optional,
        iK = VK((0, pK.g)((KK => {
          const iK = () => {
              KK()
            },
            AK = () => {
              (0, pK.r)((0, pK.g)((KK => {
                const wK = () => {
                  const iK = aK?.core;
                  if (void 0 === iK) return void KK();
                  const AK = () => {
                    aK?.core === iK ? KK() : wK()
                  };
                  (0, pK.r)(iK, AK, AK)
                };
                wK()
              })), iK, iK)
            };
          (0, pK.r)(wK, AK, AK)
        })), KK);
      return aK.optional = XK(iK), iK
    }

    function WK() {
      return null !== aK
    }
  },
  11210: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(4155);
    const aK = {
      bloxd_wasm: () => "48547b4c7ed06c2a1af730c90052c6ad8f9fe12ae9c4b0c857ea7f4ae5cb0b71",
      bloxd_wasm_client: () => "990ce23fc3e3fa49e3c67b8f8c83fd5e64f89986f8b29c18527ba8489375776d",
      bloxd_wasm_workers: () => "463ae99ac4fb34d8420c69f4ee289cd562e50ebca3aee3ba72ecc03f0be6902f",
      bloxd_wasm_models: () => "ca92dd2172ff81c1a146cd20fc9ade59f8da38dd4796f569fa077620dceceaf4",
      bloxd_wasm_webgpu: () => "48dcee633dd5c94871aabd6dd56c327668a84a999859fd7b3126f4079dd1366f",
      bloxd_wasm_webgl: () => "b165b4d2f2d03c287bcdb29417d61f7cca901be8657ba7f2f2c995fb0f27dc66",
      bloxd_wasm_webgl1: () => "a2cabf975acedfd1edc4df72908465bf73f17a9e77314e1c77f549ae508f3366",
      bloxd_wasm_replay: () => "511e9367cdc2b77bf3ce9f606aeddba10f23718ed4df7984b257c4a56bc7dc7f",
      bloxd_wasm_recorder: () => "1791edd68c77e8e502b5a6df12f3b3950bde66fbc5f5f3437786602b95f3f35d",
      bloxd_wasm_anim: () => "d9bed1555249882ca9d0880af9def9f2987f3779a9f56af2301c4c3df0958eff",
      bloxd_wasm_textures: () => "23986a3f318f15eac302306fdd03241361d4d6cb6f1adf5b5683817dd1dca461",
      bloxd_wasm_shader_pack: () => "9e28d41a9b1544d637a9a5fc5a911acb5db1875c89a29aaff6ce0bda6348c5be"
    };
    var AK = iK(8333);

    function XK(KK, wK) {
      const iK = Object.prototype.hasOwnProperty.call(aK, KK) ? aK[KK]() : void 0;
      if (void 0 !== iK) return {
        sha256: iK,
        onMismatch: () => {
          (0, AK.l)(KK, wK)
        },
        onReloaded: () => {
          (0, AK.l)(KK, "reload")
        }
      };
      throw new pK.g(`${KK} has no release digest, so this build refuses it`)
    }
  },
  44539: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK,
      c: () => UK,
      e: () => QK,
      i: () => rK
    });
    var pK = iK(4160),
      aK = iK(4155),
      AK = iK(44544);
    const XK = new Map;
    let VK = null;

    function rK(KK) {
      const wK = KK.url();
      XK.set(wK.href, {
        url: wK,
        replace: !0 === XK.get(wK.href)?.replace
      })
    }

    function QK(KK) {
      const wK = KK.url();
      (0, AK.k)(wK), XK.set(wK.href, {
        url: wK,
        replace: !0
      })
    }

    function WK() {
      let KK = 0;
      for (const {
          url: wK,
          replace: iK
        }
        of XK.values())(0, AK.h)(wK, iK) && KK++;
      return {
        due: XK.size - KK,
        filledBefore: KK
      }
    }

    function UK() {
      return VK ??= async function() {
        const KK = {
          downloaded: 0,
          failed: 0
        };
        for (const [iK, {
            url: VK,
            replace: rK
          }] of [...XK])
          if ((0, AK.h)(VK, rK)) XK.delete(iK);
          else {
            try {
              await (0, aK.G)(VK, {
                priority: "low",
                cache: rK ? "reload" : "default",
                keep: !1
              })
            } catch (wK) {
              console.warn(`Bloxd wasm: ${iK} didn't download for the HTTP cache: its next load takes its copy again: ${(0,pK.f)(wK)}`), KK.failed++;
              continue
            }
            XK.delete(iK), (0, AK.q)(VK, rK), KK.downloaded++
          } return KK
      }().finally((() => {
        VK = null
      })), VK
    }
  },
  44544: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK,
      h: () => tK,
      k: () => sK,
      o: () => vK,
      q: () => RK
    });
    const pK = "bloxd-wasmDownloaded",
      aK = "bloxd-wasmFilled",
      AK = 12;

    function XK(KK) {
      return KK.pathname.slice(KK.pathname.lastIndexOf("/") + 1)
    }

    function VK(KK) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const wK = JSON.parse(localStorage.getItem(KK) ?? "[]");
        return Array.isArray(wK) ? wK.filter((KK => "string" === typeof KK)) : []
      } catch (wK) {
        return console.warn(`Bloxd wasm: the record ${KK} could not be read: taking it as empty`, wK), null
      }
    }

    function rK(KK, wK, iK) {
      try {
        localStorage.setItem(KK, JSON.stringify(wK.slice(-AK)))
      } catch (pK) {
        console.warn(`Bloxd wasm: ${iK}`, pK)
      }
    }

    function QK(KK, wK) {
      return KK.filter((KK => KK !== wK))
    }

    function WK(KK, wK, iK) {
      const pK = VK(KK);
      null !== pK && rK(KK, [...QK(pK, wK), wK], iK)
    }

    function UK(KK) {
      return function(KK, wK) {
        return VK(KK)?.includes(XK(wK)) ?? !1
      }(pK, KK)
    }

    function vK(KK) {
      WK(pK, XK(KK), `${XK(KK)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function sK(KK) {
      const wK = VK(pK),
        iK = XK(KK);
      !0 === wK?.includes(iK) && rK(pK, QK(wK, iK), `${iK} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function jK(KK, wK) {
      return wK ? `${XK(KK)}#replace` : XK(KK)
    }

    function tK(KK, wK) {
      return VK(aK)?.includes(jK(KK, wK)) ?? !1
    }

    function RK(KK, wK) {
      WK(aK, jK(KK, wK), `${XK(KK)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), vK(KK)
    }
  },
  44533: (KK, wK, iK) => {
    iK.d(wK, {
      f: () => eK,
      d: () => xK,
      g: () => oK,
      i: () => OK
    });
    var pK = iK(4160),
      aK = iK(4155),
      AK = iK(4166),
      XK = iK(44539),
      VK = iK(44544),
      rK = iK(8333);
    const QK = Reflect.apply,
      WK = "undefined" === typeof Worker ? void 0 : Worker,
      UK = WK?.prototype.postMessage,
      vK = WK?.prototype.terminate,
      sK = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      jK = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      tK = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      RK = function() {
        try {
          return (0, rK.e)(WK, "Worker", !0) && (0, rK.e)(UK, "postMessage") && (0, rK.e)(vK, "terminate") && (0, rK.e)(tK, "buffer") && void 0 !== sK && void 0 !== jK
        } catch {
          return !1
        }
      }();
    let cK = !1;

    function PK() {
      return RK && !cK
    }
    class uK {
      worker = null;
      failed = !1;
      constructor() {
        if (PK()) try {
          this.worker = qK(), QK(sK, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const KK = this.worker;
        if (this.worker = null, null !== KK && this.failed) throw QK(vK, KK, []), new Error("it did not run");
        return KK
      }
      stop() {
        const KK = this.worker;
        this.worker = null, null !== KK && QK(vK, KK, [])
      }
    }
    class YK {
      decoded;
      worker;
      reject;
      constructor(KK, wK, iK, XK, VK) {
        try {
          this.worker = VK?.take() ?? qK()
        } catch (WK) {
          throw cK = !0, new Error(`The zstd decoder's worker did not start: ${(0,pK.f)(WK)}`)
        }
        const rK = this.worker;
        this.decoded = (0, AK.g)(((wK, AK) => {
          this.reject = AK;
          const VK = (KK, wK) => {
            QK(sK, rK, [KK, wK])
          };
          VK("message", (KK => {
            XK();
            try {
              const AK = QK(jK, KK, []);
              if (!0 === AK) wK();
              else {
                if ("string" === typeof AK) throw AK.startsWith(pK.c) && (cK = !0), new Error(AK);
                iK(AK, QK(aK.r, AK, []))
              }
            } catch (WK) {
              AK(WK)
            }
          })), VK("error", (() => {
            cK = !0, AK(new Error("The zstd decoder's worker did not run"))
          })), VK("messageerror", (() => {
            AK(new Error(`${KK}'s decoder sent a piece that could not be read`))
          }))
        })), (0, aK.R)(this.decoded), QK(UK, rK, [
          [KK, wK]
        ])
      }
      push(KK) {
        QK(UK, this.worker, [KK, [QK(tK, KK, [])]])
      }
      end() {
        QK(UK, this.worker, [null])
      }
      markWorkerFailed() {
        cK = !0
      }
      fail(KK) {
        this.reject(KK), this.terminate()
      }
      terminate() {
        QK(vK, this.worker, [])
      }
    }

    function qK() {
      if (globalThis.Worker !== WK) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(iK.p + iK.u(95), iK.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const gK = Reflect.apply,
      IK = ArrayBuffer,
      LK = "undefined" === typeof Response ? void 0 : Response,
      HK = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      hK = function() {
        let KK;
        void 0 !== HK && new HK({
          __proto__: null,
          start(wK) {
            const {
              enqueue: iK,
              close: pK,
              error: aK
            } = Object.getPrototypeOf(wK);
            KK = {
              enqueue: iK,
              close: pK,
              error: aK
            }
          }
        }, {
          __proto__: null
        });
        return KK
      }(),
      NK = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== hK && (0, rK.e)(LK, "Response", !0) && (0, rK.e)(HK, "ReadableStream", !0) && (0, rK.e)(hK.enqueue, "enqueue") && (0, rK.e)(hK.close, "close") && (0, rK.e)(hK.error, "error") && (0, rK.e)(aK.V, "body") && (0, rK.e)(aK.L, "getReader") && (0, rK.e)(aK.U, "read")
        } catch {
          return !1
        }
      }();
    async function bK(KK, wK, iK, XK, VK, rK, QK) {
      const WK = new IK(wK),
        {
          controller: UK,
          compiled: vK
        } = function(KK) {
          try {
            let KK;
            const wK = new HK({
                __proto__: null,
                start(wK) {
                  KK = wK
                }
              }, {
                __proto__: null
              }),
              iK = new LK(wK, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: KK,
              compiled: (0, aK.R)((0, aK.y)((0, aK.bb)(iK)))
            }
          } catch (wK) {
            throw new Error(`${KK} could not be streamed into a compile: ${(0,pK.f)(wK)}`)
          }
        }(KK),
        {
          enqueue: sK,
          close: jK,
          error: tK
        } = hK,
        RK = KK => {
          try {
            gK(tK, UK, [KK])
          } catch {}
        };
      let cK = 0;
      const PK = (iK, pK) => {
        if (cK + pK > wK) throw new Error(`${KK} decoded past its module's ${wK} bytes`);
        gK(aK.X, new aK.k(WK), [new aK.k(iK), cK]);
        try {
          gK(sK, UK, [new aK.k(WK, cK, pK)])
        } catch {}
        cK += pK
      };
      let uK, qK;
      try {
        uK = new YK(KK, wK, PK, XK, QK)
      } catch (JK) {
        throw RK(JK), JK
      }
      const NK = KK => {
        uK.fail(KK), void 0 !== qK && CK(qK)
      };
      let bK = !1;
      iK.addEventListener("abort", (() => {
        bK && uK.markWorkerFailed(), NK(new Error(`${KK} stalled`))
      }), {
        once: !0
      }), (0, AK.r)(vK, (() => {}), NK);
      try {
        let rK;
        try {
          rK = await fetch(KK, {
            signal: iK
          })
        } catch (JK) {
          throw new Error(`Fetching ${KK} failed: ${(0,pK.f)(JK)}`)
        }
        const {
          ok: QK,
          status: WK,
          body: UK
        } = function(KK, wK) {
          try {
            const {
              ok: KK,
              status: iK
            } = wK;
            return {
              ok: KK,
              status: iK,
              body: gK(aK.V, wK, [])
            }
          } catch {
            throw new Error(`${KK} came in a response a page script made`)
          }
        }(KK, rK);
        if (!QK) throw new Error(`Fetching ${KK} failed: HTTP ${WK}`);
        XK();
        const vK = gK(aK.L, UK, []);
        qK = vK;
        const sK = () => {
          CK(vK)
        };
        for ((0, AK.r)(uK.decoded, sK, sK);;) {
          let wK;
          try {
            wK = await gK(aK.U, vK, [])
          } catch (JK) {
            throw new Error(`Downloading ${KK} failed: ${(0,pK.f)(JK)}`)
          }
          if (wK.done) break;
          XK(), uK.push(wK.value)
        }
        if (bK = !0, uK.end(), await uK.decoded, VK(), cK !== wK) throw new Error(`${KK} ended before its module did`)
      } catch (JK) {
        throw RK(JK), NK(JK), JK
      }
      uK.terminate();
      try {
        gK(jK, UK, [])
      } catch {}
      const DK = await vK;
      return void 0 !== rK && await (0, aK.u)(KK, new aK.k(WK), {
        sha256: rK.sha256,
        onMismatch: () => {}
      }), DK
    }

    function CK(KK) {
      try {
        (0, aK.R)(KK.cancel())
      } catch {}
    }
    const DK = ".zst.bin",
      JK = 1e3;
    let MK = !1;

    function OK() {
      MK = !0
    }
    let dK = null;

    function fK(KK) {
      return dK ??= function() {
        const KK = new Map,
          wK = "bloxd_wasm_webgpu:6450142,bloxd_wasm_webgl:6946579,bloxd_wasm_webgl1:5609609,bloxd_wasm_workers:601455,bloxd_wasm_models:482299,bloxd_wasm_client:4116820";
        for (const iK of wK?.split(",") ?? []) {
          const [wK = "", pK] = iK.split(":"), aK = Number(pK);
          Number.isInteger(aK) && aK > 0 && KK.set(wK, aK)
        }
        return KK
      }(), dK.get(KK)
    }
    async function eK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rK = fK(KK.name);
      if (void 0 === rK) return ZK(await xK(KK, wK, iK), "cold-wasm");
      const QK = NK && !MK ? new uK : null;
      let WK;
      try {
        if ((0, VK.e)(KK.url()) && await async function(KK) {
            const wK = new AbortController;
            let iK;
            const pK = (0, AK.g)((KK => {
              iK = setTimeout((() => {
                wK.abort(), KK(null)
              }), JK)
            }));
            try {
              const iK = fetch(KK.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: wK.signal
                }),
                XK = await (0, AK.o)([iK, pK]);
              return !!XK?.ok && ((0, aK.R)(XK.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(iK)
            }
          }(KK.url())) return QK?.stop(), await async function(KK, wK, iK, aK) {
          let AK = !1;
          const VK = iK && {
            sha256: iK.sha256,
            onMismatch: () => {
              AK = !0
            }
          };
          try {
            return ZK(await xK(KK, VK, {
              ...aK,
              reloadOnMismatch: !1
            }), "warm")
          } catch (rK) {
            const VK = await yK(KK, wK, iK, null);
            if (null === VK) {
              if (!AK) throw rK;
              console.warn(`${(0,pK.f)(rK)}: downloading it again past the HTTP cache`);
              const wK = await xK(KK, iK, {
                ...aK,
                reload: !0
              });
              return iK?.onReloaded?.(), ZK(wK, "warm-reloaded")
            }
            return console.warn(`${KK.url().href} from the HTTP cache failed: ${(0,pK.f)(rK)}: loaded its copy instead`), (0, XK.e)(KK), ZK(VK, AK ? "warm-refused" : "warm-broken")
          }
        }(KK, rK, wK, iK);
        WK = await yK(KK, rK, wK, QK)
      } finally {
        QK?.stop()
      }
      return null !== WK ? ((0, XK.i)(KK), ZK(WK, "cold-worker")) : ZK(await xK(KK, wK, iK), "cold-wasm")
    }
    async function oK(KK) {
      const wK = KK.url(),
        iK = void 0 !== fK(KK.name);
      iK && (0, VK.e)(wK) || await (0, aK.G)((iK ? FK(KK) : null) ?? wK, {
        priority: "low",
        keep: !1
      })
    }

    function FK(KK) {
      return !MK && NK && PK() ? `${KK.url().href}${DK}` : null
    }

    function ZK(KK, wK) {
      return {
        __proto__: null,
        module: KK,
        path: wK
      }
    }

    function xK(KK, wK, iK) {
      return void 0 === fK(KK.name) ? (0, aK.C)(KK.url(), wK, iK) : (0, aK.C)(KK.url(), wK, {
        ...iK,
        hideThen: !0,
        onDownloaded: () => {
          (0, VK.o)(KK.url()), iK.onDownloaded?.()
        }
      })
    }
    async function yK(KK, wK, iK, AK) {
      const XK = FK(KK);
      if (null === XK) return null;
      try {
        return await (0, aK.Z)(XK, ((KK, pK, aK) => bK(XK, wK, KK, pK, aK, iK, AK)))
      } catch (VK) {
        return console.warn(`${(0,pK.f)(VK)}: loading ${KK.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);