export const id = 204;
export const ids = [204];
export const modules = {
  44566: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => rZ
    });
    var aZ = QZ(42060),
      sZ = QZ(44573),
      GZ = QZ(6344),
      pZ = QZ(3180);

    function yZ() {
      (0, pZ.l)() && (0, aZ.l)()
    }

    function rZ() {
      (0, GZ.h)() && (0, sZ.l)()
    }
  },
  44594: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ,
      g: () => gZ
    });
    var aZ = QZ(44596),
      sZ = QZ(44553),
      GZ = QZ(7313),
      pZ = QZ(1003),
      yZ = QZ(42321),
      rZ = QZ(44566);
    async function NZ(ZZ, fZ) {
      return await Promise.all([(0, GZ.k)(void 0, !0), (0, pZ.m)()]), (0, rZ.c)(), (0, rZ.e)(), (0, aZ.q)(ZZ, sZ.f, {
        ...fZ,
        memoryMaximumBytes: (0, yZ.k)()
      })
    }
    async function gZ() {
      return await (0, GZ.k)(void 0, !0), (0, aZ.u)((0, yZ.k)())
    }
  },
  44559: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/bloxd_wasm_models_bg.47c415bea4ea461bbb0a.wasm"
  },
  44556: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/bloxd_wasm_workers_bg.05e988c4aaac3e2e8aec.wasm"
  },
  44596: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => zZ,
      g: () => JZ,
      k: () => WZ,
      l: () => uZ,
      o: () => bZ,
      q: () => qZ,
      s: () => hZ,
      u: () => nZ
    });
    var aZ = QZ(3416),
      sZ = QZ(3432),
      GZ = QZ(42060),
      pZ = QZ(10848),
      yZ = QZ(8099),
      rZ = QZ(44573);
    let NZ = null,
      gZ = !1;
    const IZ = new Map,
      CZ = new Map;
    let KZ = null;

    function vZ(ZZ) {
      const fZ = fZ => ZZ.filter((ZZ => IZ.get(ZZ)?.state === fZ)).length,
        QZ = fZ("compiled");
      return QZ > 0 && QZ === ZZ.length ? "compiled" : QZ + fZ("compiling") > 0 ? "compiling" : "none"
    }

    function uZ() {
      return KZ ?? vZ([...IZ.keys()])
    }

    function qZ(ZZ, fZ, QZ) {
      if (null === NZ) NZ = cZ(ZZ, fZ, QZ?.memoryMaximumBytes);
      else if (function(ZZ, fZ, QZ) {
          fZ !== ZZ.build ? console.warn(`Bloxd wasm: ${fZ.name} was asked for after ${ZZ.build.name} started loading, which this thread keeps`) : QZ.name !== ZZ.workers.name && console.warn(`Bloxd wasm: ${QZ.name} was asked for workers after ${ZZ.workers.name}, which this thread keeps`)
        }(NZ, ZZ, fZ), NZ.recycled && null !== NZ.ZC.compiled) return NZ = oZ(NZ.build, NZ.workers, NZ.ZC.compiled, QZ?.memoryMaximumBytes ?? NZ.memoryMaximumBytes), NZ.loaded;
      return QZ?.reloadFailedDownload && !gZ && (0, aZ.X)() && (gZ = !0, NZ = cZ(NZ.build, NZ.workers, NZ.memoryMaximumBytes)), NZ.loaded
    }

    function zZ() {
      return null !== NZ && !NZ.recycled && null !== NZ.ZC.compiled && "ready" === (0, aZ.v)() && (0, aZ.h)() === NZ.build && "function" === typeof NZ.build.bindings.YK
    }

    function hZ() {
      return !(null === NZ || !zZ()) && (NZ.build.bindings.YK(), (0, aZ.$)(), CZ.clear(), NZ = {
        ...NZ,
        loaded: (0, sZ.i)((ZZ => {
          ZZ(!1)
        })),
        recycled: !0
      }, !0)
    }

    function oZ(ZZ, fZ, QZ, sZ) {
      const GZ = (0, aZ.C)((() => ((0, yZ.q)(), CZ.clear(), CZ.set(ZZ.name, {
        path: "ZC",
        ms: 0
      }), CZ.set(fZ.name, {
        path: "ZC",
        ms: 0
      }), Promise.resolve(QZ))), ZZ, sZ);
      return {
        build: ZZ,
        workers: fZ,
        memoryMaximumBytes: sZ,
        loaded: GZ,
        ZC: {
          compiled: QZ
        },
        recycled: !1
      }
    }

    function nZ(ZZ) {
      if (null === NZ) return (0, sZ.i)((ZZ => {
        ZZ(!1)
      }));
      if (!NZ.recycled && (0, aZ.V)()) {
        const {
          build: fZ,
          workers: QZ,
          ZC: aZ
        } = NZ, sZ = ZZ ?? NZ.memoryMaximumBytes;
        NZ = null === aZ.compiled ? cZ(fZ, QZ, sZ) : oZ(fZ, QZ, aZ.compiled, sZ)
      }
      return NZ.loaded
    }

    function JZ(ZZ, fZ, QZ) {
      if (null !== NZ) return (0, sZ.g)([]);
      const aZ = ZZ.filter((ZZ => !IZ.has(ZZ.name))).map((ZZ => {
        const aZ = new AbortController,
          yZ = () => {
            gZ.downloaded = !1, null !== NZ && aZ.abort()
          },
          gZ = {
            compiled: (0, GZ.d)((() => (0, rZ.e)(ZZ, (0, pZ.e)(ZZ.name, "ahead"), {
              priority: fZ,
              GZ: aZ.signal,
              onProgress: QZ,
              onDownloaded: () => {
                gZ.downloaded = !0
              },
              onRefetch: yZ,
              retries: {
                onRetry: yZ
              }
            }))),
            cancel: aZ,
            downloaded: !1,
            state: "compiling"
          };
        return IZ.set(ZZ.name, gZ), (0, sZ.i)((fZ => {
          (0, sZ.q)(gZ.compiled, (() => {
            gZ.downloaded = !0, gZ.state = "compiled", fZ()
          }), (QZ => {
            gZ.state = "failed", aZ.signal.aborted || console.warn(`Bloxd wasm: ${ZZ.name}'s compile ahead of the load failed: the load compiles it afresh`, QZ), fZ()
          }))
        }))
      }));
      return (0, sZ.g)(aZ)
    }

    function cZ(ZZ, fZ, QZ) {
      KZ ??= vZ(fZ.name === ZZ.name ? [ZZ.name] : [ZZ.name, fZ.name]);
      const GZ = {
          compiled: null
        },
        pZ = (0, aZ.C)((async () => {
          (0, yZ.q)(), CZ.clear();
          const QZ = AZ(ZZ),
            aZ = fZ.name === ZZ.name ? QZ : AZ(fZ);
          for (const {
              cancel: ZZ
            }
            of IZ.values()) ZZ.abort();
          IZ.clear(), await (0, sZ.g)([QZ, aZ]);
          const pZ = await QZ,
            rZ = await aZ;
          return (0, yZ.q)(), GZ.compiled = {
            module: pZ,
            workerModule: rZ
          }, GZ.compiled
        }), ZZ, QZ);
      return {
        build: ZZ,
        workers: fZ,
        memoryMaximumBytes: QZ,
        loaded: pZ,
        ZC: GZ,
        recycled: !1
      }
    }

    function bZ(ZZ) {
      return CZ.get(ZZ)
    }

    function AZ(ZZ) {
      let fZ = performance.now();
      const QZ = IZ.get(ZZ.name);
      IZ.delete(ZZ.name);
      const aZ = !0 === QZ?.downloaded ? QZ : void 0;
      return void 0 !== QZ && void 0 === aZ && QZ.cancel.abort(), (0, sZ.i)(((QZ, pZ) => {
        const yZ = (aZ, sZ) => {
            CZ.set(ZZ.name, {
              path: sZ,
              ms: performance.now() - fZ
            }), QZ(aZ)
          },
          rZ = () => {
            (0, sZ.q)(SZ(ZZ, "load", {}, (() => {
              (0, GZ.i)() && (fZ = performance.now())
            })), (ZZ => {
              let {
                module: fZ,
                path: QZ
              } = ZZ;
              yZ(fZ, QZ)
            }), pZ)
          };
        void 0 === aZ ? rZ() : (0, sZ.q)(aZ.compiled, (ZZ => {
          yZ(ZZ, "ahead")
        }), rZ)
      }))
    }
    async function WZ(ZZ, fZ) {
      const {
        module: QZ
      } = await SZ(ZZ, "optional", {
        retries: fZ
      });
      return QZ
    }
    async function SZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        aZ = arguments.length > 3 ? arguments[3] : void 0;
      const sZ = () => (aZ?.(), (0, rZ.g)(ZZ, (0, pZ.e)(ZZ.name, fZ), QZ));
      return await ("optional" === fZ ? (0, GZ.h)(sZ) : (0, GZ.d)(sZ))
    }
  },
  44553: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      f: () => aZ
    });
    const aZ = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new QZ.U(QZ(44556))
      }
    };
    const sZ = {
      name: "bloxd_wasm_models",
      url: function() {
        return new QZ.U(QZ(44559))
      }
    }
  },
  42060: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      h: () => NZ,
      i: () => gZ,
      l: () => GZ
    });
    var aZ = QZ(3432);
    let sZ = null;

    function GZ() {
      if (null === sZ) {
        const ZZ = (0, aZ.i)((ZZ => {
          ZZ()
        }));
        sZ = {
          core: ZZ,
          optional: ZZ
        }
      }
    }

    function pZ(ZZ) {
      return (0, aZ.i)((fZ => {
        const QZ = () => {
          fZ()
        };
        (0, aZ.q)(ZZ, QZ, QZ)
      }))
    }

    function yZ(ZZ, fZ) {
      return (0, aZ.i)(((QZ, sZ) => {
        const GZ = () => {
          let ZZ;
          try {
            ZZ = fZ()
          } catch (GZ) {
            return void sZ(GZ)
          }(0, aZ.q)(ZZ, QZ, sZ)
        };
        (0, aZ.q)(ZZ, GZ, GZ)
      }))
    }

    function rZ(ZZ) {
      if (null === sZ) return ZZ();
      const fZ = yZ(sZ.core, ZZ);
      return sZ.core = pZ(fZ), fZ
    }

    function NZ(ZZ) {
      if (null === sZ) return ZZ();
      const fZ = sZ.optional,
        QZ = yZ((0, aZ.i)((ZZ => {
          const QZ = () => {
              ZZ()
            },
            GZ = () => {
              (0, aZ.q)((0, aZ.i)((ZZ => {
                const fZ = () => {
                  const QZ = sZ?.core;
                  if (void 0 === QZ) return void ZZ();
                  const GZ = () => {
                    sZ?.core === QZ ? ZZ() : fZ()
                  };
                  (0, aZ.q)(QZ, GZ, GZ)
                };
                fZ()
              })), QZ, QZ)
            };
          (0, aZ.q)(fZ, GZ, GZ)
        })), ZZ);
      return sZ.optional = pZ(QZ), QZ
    }

    function gZ() {
      return null !== sZ
    }
  },
  10848: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(3420);
    const sZ = {
      bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
      bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
      bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
      bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
      bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
      bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
      bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
      bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
      bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
      bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
      bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
      bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
    };
    var GZ = QZ(8099);

    function pZ(ZZ, fZ) {
      const QZ = Object.prototype.hasOwnProperty.call(sZ, ZZ) ? sZ[ZZ]() : void 0;
      if (void 0 !== QZ) return {
        sha256: QZ,
        onMismatch: () => {
          (0, GZ.p)(ZZ, fZ)
        },
        onReloaded: () => {
          (0, GZ.p)(ZZ, "reload")
        }
      };
      throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
    }
  },
  44579: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => gZ,
      e: () => IZ,
      f: () => NZ,
      j: () => rZ
    });
    var aZ = QZ(3425),
      sZ = QZ(3420),
      GZ = QZ(44588);
    const pZ = new Map;
    let yZ = null;

    function rZ(ZZ) {
      const fZ = ZZ.url();
      pZ.set(fZ.href, {
        url: fZ,
        replace: !0 === pZ.get(fZ.href)?.replace
      })
    }

    function NZ(ZZ) {
      const fZ = ZZ.url();
      (0, GZ.j)(fZ), pZ.set(fZ.href, {
        url: fZ,
        replace: !0
      })
    }

    function gZ() {
      let ZZ = 0;
      for (const {
          url: fZ,
          replace: QZ
        }
        of pZ.values())(0, GZ.g)(fZ, QZ) && ZZ++;
      return {
        due: pZ.size - ZZ,
        filledBefore: ZZ
      }
    }

    function IZ() {
      return yZ ??= async function() {
        const ZZ = {
          downloaded: 0,
          failed: 0
        };
        for (const [QZ, {
            url: yZ,
            replace: rZ
          }] of [...pZ])
          if ((0, GZ.g)(yZ, rZ)) pZ.delete(QZ);
          else {
            try {
              await (0, sZ.v)(yZ, {
                priority: "low",
                cache: rZ ? "reload" : "default",
                keep: !1
              })
            } catch (fZ) {
              console.warn(`Bloxd wasm: ${QZ} didn't download for the HTTP cache: its next load takes its copy again: ${(0,aZ.h)(fZ)}`), ZZ.failed++;
              continue
            }
            pZ.delete(QZ), (0, GZ.o)(yZ, rZ), ZZ.downloaded++
          } return ZZ
      }().finally((() => {
        yZ = null
      })), yZ
    }
  },
  44588: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ,
      g: () => uZ,
      j: () => KZ,
      l: () => CZ,
      o: () => qZ
    });
    const aZ = "bloxd-wasmDownloaded",
      sZ = "bloxd-wasmFilled",
      GZ = 12;

    function pZ(ZZ) {
      return ZZ.pathname.slice(ZZ.pathname.lastIndexOf("/") + 1)
    }

    function yZ(ZZ) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const fZ = JSON.parse(localStorage.getItem(ZZ) ?? "[]");
        return Array.isArray(fZ) ? fZ.filter((ZZ => "string" === typeof ZZ)) : []
      } catch (fZ) {
        return console.warn(`Bloxd wasm: the record ${ZZ} could not be read: taking it as empty`, fZ), null
      }
    }

    function rZ(ZZ, fZ, QZ) {
      try {
        localStorage.setItem(ZZ, JSON.stringify(fZ.slice(-GZ)))
      } catch (aZ) {
        console.warn(`Bloxd wasm: ${QZ}`, aZ)
      }
    }

    function NZ(ZZ, fZ) {
      return ZZ.filter((ZZ => ZZ !== fZ))
    }

    function gZ(ZZ, fZ, QZ) {
      const aZ = yZ(ZZ);
      null !== aZ && rZ(ZZ, [...NZ(aZ, fZ), fZ], QZ)
    }

    function IZ(ZZ) {
      return function(ZZ, fZ) {
        return yZ(ZZ)?.includes(pZ(fZ)) ?? !1
      }(aZ, ZZ)
    }

    function CZ(ZZ) {
      gZ(aZ, pZ(ZZ), `${pZ(ZZ)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function KZ(ZZ) {
      const fZ = yZ(aZ),
        QZ = pZ(ZZ);
      !0 === fZ?.includes(QZ) && rZ(aZ, NZ(fZ, QZ), `${QZ} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function vZ(ZZ, fZ) {
      return fZ ? `${pZ(ZZ)}#replace` : pZ(ZZ)
    }

    function uZ(ZZ, fZ) {
      return yZ(sZ)?.includes(vZ(ZZ, fZ)) ?? !1
    }

    function qZ(ZZ, fZ) {
      gZ(sZ, vZ(ZZ, fZ), `${pZ(ZZ)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), CZ(ZZ)
    }
  },
  44573: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      g: () => PZ,
      e: () => DZ,
      h: () => UZ,
      l: () => tZ
    });
    var aZ = QZ(3425),
      sZ = QZ(3420),
      GZ = QZ(3432),
      pZ = QZ(44579),
      yZ = QZ(44588),
      rZ = QZ(8099);
    const NZ = Reflect.apply,
      gZ = "undefined" === typeof Worker ? void 0 : Worker,
      IZ = gZ?.prototype.postMessage,
      CZ = gZ?.prototype.terminate,
      KZ = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      vZ = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      uZ = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      qZ = function() {
        try {
          return (0, rZ.e)(gZ, "Worker", !0) && (0, rZ.e)(IZ, "postMessage") && (0, rZ.e)(CZ, "terminate") && (0, rZ.e)(uZ, "buffer") && void 0 !== KZ && void 0 !== vZ
        } catch {
          return !1
        }
      }();
    let zZ = !1;

    function hZ() {
      return qZ && !zZ
    }
    class oZ {
      worker = null;
      failed = !1;
      constructor() {
        if (hZ()) try {
          this.worker = JZ(), NZ(KZ, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ZZ = this.worker;
        if (this.worker = null, null !== ZZ && this.failed) throw NZ(CZ, ZZ, []), new Error("it did not run");
        return ZZ
      }
      stop() {
        const ZZ = this.worker;
        this.worker = null, null !== ZZ && NZ(CZ, ZZ, [])
      }
    }
    class nZ {
      decoded;
      worker;
      reject;
      constructor(ZZ, fZ, QZ, pZ, yZ) {
        try {
          this.worker = yZ?.take() ?? JZ()
        } catch (gZ) {
          throw zZ = !0, new Error(`The zstd decoder's worker did not start: ${(0,aZ.h)(gZ)}`)
        }
        const rZ = this.worker;
        this.decoded = (0, GZ.i)(((fZ, GZ) => {
          this.reject = GZ;
          const yZ = (ZZ, fZ) => {
            NZ(KZ, rZ, [ZZ, fZ])
          };
          yZ("message", (ZZ => {
            pZ();
            try {
              const GZ = NZ(vZ, ZZ, []);
              if (!0 === GZ) fZ();
              else {
                if ("string" === typeof GZ) throw GZ.startsWith(aZ.e) && (zZ = !0), new Error(GZ);
                QZ(GZ, NZ(sZ.m, GZ, []))
              }
            } catch (gZ) {
              GZ(gZ)
            }
          })), yZ("error", (() => {
            zZ = !0, GZ(new Error("The zstd decoder's worker did not run"))
          })), yZ("messageerror", (() => {
            GZ(new Error(`${ZZ}'s decoder sent a piece that could not be read`))
          }))
        })), (0, sZ.F)(this.decoded), NZ(IZ, rZ, [
          [ZZ, fZ]
        ])
      }
      push(ZZ) {
        NZ(IZ, this.worker, [ZZ, [NZ(uZ, ZZ, [])]])
      }
      end() {
        NZ(IZ, this.worker, [null])
      }
      markWorkerFailed() {
        zZ = !0
      }
      fail(ZZ) {
        this.reject(ZZ), this.terminate()
      }
      terminate() {
        NZ(CZ, this.worker, [])
      }
    }

    function JZ() {
      if (globalThis.Worker !== gZ) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(QZ.p + QZ.u(94), QZ.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const cZ = Reflect.apply,
      bZ = ArrayBuffer,
      AZ = "undefined" === typeof Response ? void 0 : Response,
      WZ = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      SZ = function() {
        let ZZ;
        void 0 !== WZ && new WZ({
          __proto__: null,
          start(fZ) {
            const {
              enqueue: QZ,
              close: aZ,
              error: sZ
            } = Object.getPrototypeOf(fZ);
            ZZ = {
              enqueue: QZ,
              close: aZ,
              error: sZ
            }
          }
        }, {
          __proto__: null
        });
        return ZZ
      }(),
      LZ = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== SZ && (0, rZ.e)(AZ, "Response", !0) && (0, rZ.e)(WZ, "ReadableStream", !0) && (0, rZ.e)(SZ.enqueue, "enqueue") && (0, rZ.e)(SZ.close, "close") && (0, rZ.e)(SZ.error, "error") && (0, rZ.e)(sZ.J, "body") && (0, rZ.e)(sZ.z, "getReader") && (0, rZ.e)(sZ.H, "read")
        } catch {
          return !1
        }
      }();
    async function eZ(ZZ, fZ, QZ, pZ, yZ, rZ, NZ) {
      const gZ = new bZ(fZ),
        {
          controller: IZ,
          compiled: CZ
        } = function(ZZ) {
          try {
            let ZZ;
            const fZ = new WZ({
                __proto__: null,
                start(fZ) {
                  ZZ = fZ
                }
              }, {
                __proto__: null
              }),
              QZ = new AZ(fZ, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ZZ,
              compiled: (0, sZ.F)((0, sZ.p)((0, sZ.Q)(QZ)))
            }
          } catch (fZ) {
            throw new Error(`${ZZ} could not be streamed into a compile: ${(0,aZ.h)(fZ)}`)
          }
        }(ZZ),
        {
          enqueue: KZ,
          close: vZ,
          error: uZ
        } = SZ,
        qZ = ZZ => {
          try {
            cZ(uZ, IZ, [ZZ])
          } catch {}
        };
      let zZ = 0;
      const hZ = (QZ, aZ) => {
        if (zZ + aZ > fZ) throw new Error(`${ZZ} decoded past its module's ${fZ} bytes`);
        cZ(sZ.M, new sZ.k(gZ), [new sZ.k(QZ), zZ]);
        try {
          cZ(KZ, IZ, [new sZ.k(gZ, zZ, aZ)])
        } catch {}
        zZ += aZ
      };
      let oZ, JZ;
      try {
        oZ = new nZ(ZZ, fZ, hZ, pZ, NZ)
      } catch (dZ) {
        throw qZ(dZ), dZ
      }
      const LZ = ZZ => {
        oZ.fail(ZZ), void 0 !== JZ && MZ(JZ)
      };
      let eZ = !1;
      QZ.addEventListener("abort", (() => {
        eZ && oZ.markWorkerFailed(), LZ(new Error(`${ZZ} stalled`))
      }), {
        once: !0
      }), (0, GZ.q)(CZ, (() => {}), LZ);
      try {
        let rZ;
        try {
          rZ = await fetch(ZZ, {
            signal: QZ
          })
        } catch (dZ) {
          throw new Error(`Fetching ${ZZ} failed: ${(0,aZ.h)(dZ)}`)
        }
        const {
          ok: NZ,
          status: gZ,
          body: IZ
        } = function(ZZ, fZ) {
          try {
            const {
              ok: ZZ,
              status: QZ
            } = fZ;
            return {
              ok: ZZ,
              status: QZ,
              body: cZ(sZ.J, fZ, [])
            }
          } catch {
            throw new Error(`${ZZ} came in a response a page script made`)
          }
        }(ZZ, rZ);
        if (!NZ) throw new Error(`Fetching ${ZZ} failed: HTTP ${gZ}`);
        pZ();
        const CZ = cZ(sZ.z, IZ, []);
        JZ = CZ;
        const KZ = () => {
          MZ(CZ)
        };
        for ((0, GZ.q)(oZ.decoded, KZ, KZ);;) {
          let fZ;
          try {
            fZ = await cZ(sZ.H, CZ, [])
          } catch (dZ) {
            throw new Error(`Downloading ${ZZ} failed: ${(0,aZ.h)(dZ)}`)
          }
          if (fZ.done) break;
          pZ(), oZ.push(fZ.value)
        }
        if (eZ = !0, oZ.end(), await oZ.decoded, yZ(), zZ !== fZ) throw new Error(`${ZZ} ended before its module did`)
      } catch (dZ) {
        throw qZ(dZ), LZ(dZ), dZ
      }
      oZ.terminate();
      try {
        cZ(vZ, IZ, [])
      } catch {}
      const XZ = await CZ;
      return void 0 !== rZ && await (0, sZ.n)(ZZ, new sZ.k(gZ), {
        sha256: rZ.sha256,
        onMismatch: () => {}
      }), XZ
    }

    function MZ(ZZ) {
      try {
        (0, sZ.F)(ZZ.cancel())
      } catch {}
    }
    const XZ = ".zst.bin",
      dZ = 1e3;
    let EZ = !1;

    function tZ() {
      EZ = !0
    }
    let iZ = null;

    function HZ(ZZ) {
      return iZ ??= function() {
        const ZZ = new Map,
          fZ = "bloxd_wasm_webgpu:6435206,bloxd_wasm_webgl:6935119,bloxd_wasm_webgl1:5600134,bloxd_wasm_workers:515341,bloxd_wasm_models:482059,bloxd_wasm_client:4110141";
        for (const QZ of fZ?.split(",") ?? []) {
          const [fZ = "", aZ] = QZ.split(":"), sZ = Number(aZ);
          Number.isInteger(sZ) && sZ > 0 && ZZ.set(fZ, sZ)
        }
        return ZZ
      }(), iZ.get(ZZ)
    }
    async function PZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rZ = HZ(ZZ.name);
      if (void 0 === rZ) return VZ(await DZ(ZZ, fZ, QZ), "cold-wasm");
      const NZ = LZ && !EZ ? new oZ : null;
      let gZ;
      try {
        if ((0, yZ.c)(ZZ.url()) && await async function(ZZ) {
            const fZ = new AbortController;
            let QZ;
            const aZ = (0, GZ.i)((ZZ => {
              QZ = setTimeout((() => {
                fZ.abort(), ZZ(null)
              }), dZ)
            }));
            try {
              const QZ = fetch(ZZ.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: fZ.signal
                }),
                pZ = await (0, GZ.p)([QZ, aZ]);
              return !!pZ?.ok && ((0, sZ.F)(pZ.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(QZ)
            }
          }(ZZ.url())) return NZ?.stop(), await async function(ZZ, fZ, QZ, sZ) {
          let GZ = !1;
          const yZ = QZ && {
            sha256: QZ.sha256,
            onMismatch: () => {
              GZ = !0
            }
          };
          try {
            return VZ(await DZ(ZZ, yZ, {
              ...sZ,
              reloadOnMismatch: !1
            }), "warm")
          } catch (rZ) {
            const yZ = await YZ(ZZ, fZ, QZ, null);
            if (null === yZ) {
              if (!GZ) throw rZ;
              console.warn(`${(0,aZ.h)(rZ)}: downloading it again past the HTTP cache`);
              const fZ = await DZ(ZZ, QZ, {
                ...sZ,
                reload: !0
              });
              return QZ?.onReloaded?.(), VZ(fZ, "warm-reloaded")
            }
            return console.warn(`${ZZ.url().href} from the HTTP cache failed: ${(0,aZ.h)(rZ)}: loaded its copy instead`), (0, pZ.f)(ZZ), VZ(yZ, GZ ? "warm-refused" : "warm-broken")
          }
        }(ZZ, rZ, fZ, QZ);
        gZ = await YZ(ZZ, rZ, fZ, NZ)
      } finally {
        NZ?.stop()
      }
      return null !== gZ ? ((0, pZ.j)(ZZ), VZ(gZ, "cold-worker")) : VZ(await DZ(ZZ, fZ, QZ), "cold-wasm")
    }
    async function UZ(ZZ) {
      const fZ = ZZ.url(),
        QZ = void 0 !== HZ(ZZ.name);
      QZ && (0, yZ.c)(fZ) || await (0, sZ.v)((QZ ? kZ(ZZ) : null) ?? fZ, {
        priority: "low",
        keep: !1
      })
    }

    function kZ(ZZ) {
      return !EZ && LZ && hZ() ? `${ZZ.url().href}${XZ}` : null
    }

    function VZ(ZZ, fZ) {
      return {
        __proto__: null,
        module: ZZ,
        path: fZ
      }
    }

    function DZ(ZZ, fZ, QZ) {
      return void 0 === HZ(ZZ.name) ? (0, sZ.u)(ZZ.url(), fZ, QZ) : (0, sZ.u)(ZZ.url(), fZ, {
        ...QZ,
        hideThen: !0,
        onDownloaded: () => {
          (0, yZ.l)(ZZ.url()), QZ.onDownloaded?.()
        }
      })
    }
    async function YZ(ZZ, fZ, QZ, GZ) {
      const pZ = kZ(ZZ);
      if (null === pZ) return null;
      try {
        return await (0, sZ.P)(pZ, ((ZZ, aZ, sZ) => eZ(pZ, fZ, ZZ, aZ, sZ, QZ, GZ)))
      } catch (yZ) {
        return console.warn(`${(0,aZ.h)(yZ)}: loading ${ZZ.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);