export const id = 207;
export const ids = [207];
export const modules = {
  44783: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => yC,
      i: () => kC
    });
    var IC = zC(42287),
      wC = zC(44789),
      cC = zC(6729),
      gC = zC(3357);

    function yC() {
      (0, gC.f)() && (0, IC.m)()
    }

    function kC() {
      (0, cC.f)() && (0, wC.o)()
    }
  },
  44808: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      d: () => vC
    });
    var IC = zC(44816),
      wC = zC(44769),
      cC = zC(7717),
      gC = zC(1066),
      yC = zC(42531),
      kC = zC(44783);
    async function GC(CC, FC) {
      return await Promise.all([(0, cC.n)(), (0, gC.l)()]), (0, kC.e)(), (0, kC.i)(), (0, IC.p)(CC, wC.f, {
        ...FC,
        memoryMaximumBytes: (0, yC.n)()
      })
    }
    async function vC() {
      return await (0, cC.n)(), (0, IC.x)((0, yC.n)())
    }
  },
  44778: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/bloxd_wasm_models_bg.34504409c3371d6d1ca3.wasm"
  },
  44774: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/bloxd_wasm_workers_bg.0013645409974a07b15f.wasm"
  },
  44816: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => bC,
      f: () => QC,
      j: () => dC,
      k: () => HC,
      l: () => uC,
      p: () => RC,
      t: () => xC,
      x: () => EC
    });
    var IC = zC(1535),
      wC = zC(4243);
    const cC = 1e3,
      gC = 5,
      yC = 15,
      kC = 256e3;

    function GC(CC) {
      return "compiling" === CC.state && !CC.downloaded && !CC.cancel.signal.aborted
    }

    function vC(CC) {
      return CC.takeArriving && GC(CC) && CC.bytes > 0
    }

    function pC(CC, FC) {
      let {
        copy: zC,
        taken: IC,
        fresh: cC
      } = FC;
      const gC = performance.now();
      let yC = null;
      const kC = () => (yC ??= performance.now() - gC, yC);
      let GC = !1,
        vC = !1,
        pC = "not started";
      const MC = new AbortController,
        NC = (FC, zC) => {
          if (GC) return;
          GC = !0;
          ("ahead" === zC ? MC : CC.cancel).abort(), IC(FC, zC, kC())
        },
        iC = () => {
          !GC && vC && "running" !== pC && (GC = !0, cC("failed" === pC, kC()))
        },
        tC = () => {
          GC || vC || (vC = !0, CC.cancel.abort(), iC())
        };
      CC.onRestart = tC, (0, wC.s)(CC.compiled, (CC => {
        NC(CC, "ahead")
      }), tC), nC(CC, (() => {
        pC = "running", kC();
        const FC = FC => {
          null === FC ? (pC = "failed", iC(), GC || nC(CC, tC)) : NC(FC, "copy")
        };
        (0, wC.s)(zC(MC.signal), FC, (() => {
          FC(null)
        }))
      }))
    }

    function nC(CC, FC) {
      const zC = performance.now(),
        IC = [];
      for (let gC = Math.min(yC, Math.floor((zC - CC.pieceAt) / cC)); gC >= 0; gC--) IC.push({
        bytes: CC.bytes,
        at: zC - gC * cC
      });
      const wC = () => {
        GC(CC) && (IC.push({
          bytes: CC.bytes,
          at: performance.now()
        }), IC.length > yC + 1 && IC.shift(), MC(IC) ? FC() : setTimeout(wC, cC))
      };
      setTimeout(wC, cC)
    }

    function MC(CC) {
      const FC = CC.length - 1,
        {
          bytes: zC
        } = CC[FC],
        wC = CC[FC - gC];
      return void 0 !== wC && (zC === wC.bytes ? (0, IC.m)(0) || CC[FC - yC]?.bytes === zC : zC - wC.bytes < kC && (0, IC.m)(wC.at))
    }
    var NC = zC(4226),
      iC = zC(42287),
      tC = zC(11352),
      JC = zC(8458),
      fC = zC(44789);
    let UC = null,
      SC = !1;
    const PC = new Map,
      WC = new Map;
    let VC = null;

    function aC(CC) {
      const FC = FC => CC.filter((CC => PC.get(CC)?.state === FC)).length,
        zC = FC("compiled");
      return zC > 0 && zC === CC.length ? "compiled" : zC + FC("compiling") > 0 ? "compiling" : "none"
    }

    function HC() {
      return VC ?? aC([...PC.keys()])
    }

    function RC(CC, FC, zC) {
      if (null === UC) UC = DC(CC, FC, zC?.memoryMaximumBytes);
      else if (OC(UC, CC, FC), UC.recycled && null !== UC.Kp.compiled) return UC = ZC(UC.build, UC.workers, UC.Kp.compiled, zC?.memoryMaximumBytes ?? UC.memoryMaximumBytes), UC.loaded;
      return zC?.reloadFailedDownload && !SC && (0, NC.R)() && (SC = !0, UC = DC(UC.build, UC.workers, UC.memoryMaximumBytes)), UC.loaded
    }

    function OC(CC, FC, zC) {
      FC !== CC.build ? console.warn(`Bloxd wasm: ${FC.name} was asked for after ${CC.build.name} started loading, which this thread keeps`) : zC.name !== CC.workers.name && console.warn(`Bloxd wasm: ${zC.name} was asked for workers after ${CC.workers.name}, which this thread keeps`)
    }

    function bC() {
      return null !== UC && !UC.recycled && null !== UC.Kp.compiled && "ready" === (0, NC.r)() && (0, NC.e)() === UC.build && "function" === typeof UC.build.bindings.Yn
    }

    function xC() {
      return !(null === UC || !bC()) && (UC.build.bindings.Yn(), (0, NC.U)(), WC.clear(), UC = {
        ...UC,
        loaded: (0, wC.j)((CC => {
          CC(!1)
        })),
        recycled: !0
      }, !0)
    }

    function ZC(CC, FC, zC, IC) {
      const wC = (0, NC.B)((() => ((0, JC.r)(), WC.clear(), WC.set(CC.name, {
        path: "Kp",
        ms: 0
      }), WC.set(FC.name, {
        path: "Kp",
        ms: 0
      }), Promise.resolve(zC))), CC, IC);
      return {
        build: CC,
        workers: FC,
        memoryMaximumBytes: IC,
        loaded: wC,
        Kp: {
          compiled: zC
        },
        recycled: !1
      }
    }

    function EC(CC) {
      if (null === UC) return (0, wC.j)((CC => {
        CC(!1)
      }));
      if (!UC.recycled && (0, NC.P)()) {
        const {
          build: FC,
          workers: zC,
          Kp: IC
        } = UC, wC = CC ?? UC.memoryMaximumBytes;
        UC = null === IC.compiled ? DC(FC, zC, wC) : ZC(FC, zC, IC.compiled, wC)
      }
      return UC.loaded
    }

    function QC(CC, FC) {
      let {
        onProgress: zC,
        takeArriving: IC = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if (null !== UC) return (0, wC.g)([]);
      const cC = CC.filter((CC => !PC.has(CC.name))).map((CC => {
        const cC = new AbortController,
          gC = () => {
            yC.downloaded = !1, yC.bytes = 0, null !== UC && (cC.abort(), yC.onRestart?.())
          },
          yC = {
            compiled: (0, iC.b)((() => (0, fC.f)(CC, (0, tC.e)(CC.name, "ahead"), {
              priority: FC,
              EF: cC.signal,
              onProgress: CC => {
                yC.bytes += CC, yC.pieceAt = performance.now(), zC?.()
              },
              onDownloaded: () => {
                yC.downloaded = !0
              },
              onRefetch: gC,
              retries: {
                onRetry: gC
              }
            }))),
            cancel: cC,
            downloaded: !1,
            bytes: 0,
            pieceAt: 0,
            takeArriving: IC,
            state: "compiling"
          };
        return PC.set(CC.name, yC), (0, wC.j)((FC => {
          (0, wC.s)(yC.compiled, (() => {
            yC.downloaded = !0, yC.state = "compiled", FC()
          }), (zC => {
            yC.state = "failed", cC.signal.aborted || console.warn(`Bloxd wasm: ${CC.name}'s compile ahead of the load failed: the load compiles it afresh`, zC), FC()
          }))
        }))
      }));
      return (0, wC.g)(cC)
    }

    function DC(CC, FC, zC) {
      VC ??= aC(FC.name === CC.name ? [CC.name] : [CC.name, FC.name]);
      const IC = {
          compiled: null
        },
        cC = (0, NC.B)((async () => {
          (0, JC.r)(), WC.clear();
          const zC = qC(CC),
            cC = FC.name === CC.name ? zC : qC(FC);
          for (const {
              cancel: CC
            }
            of PC.values()) CC.abort();
          PC.clear(), await (0, wC.g)([zC, cC]);
          const gC = await zC,
            yC = await cC;
          return (0, JC.r)(), IC.compiled = {
            module: gC,
            workerModule: yC
          }, IC.compiled
        }), CC, zC);
      return {
        build: CC,
        workers: FC,
        memoryMaximumBytes: zC,
        loaded: cC,
        Kp: IC,
        recycled: !1
      }
    }

    function uC(CC) {
      return WC.get(CC)
    }

    function qC(CC) {
      let FC = performance.now();
      const zC = PC.get(CC.name);
      PC.delete(CC.name);
      const IC = void 0 !== zC && vC(zC),
        cC = IC || !0 === zC?.downloaded ? zC : void 0;
      return void 0 !== zC && void 0 === cC && zC.cancel.abort(), (0, wC.j)(((zC, gC) => {
        const yC = (IC, wC, cC) => {
            WC.set(CC.name, {
              path: wC,
              ms: performance.now() - FC,
              ...void 0 !== cC && {
                aloneMs: cC
              }
            }), zC(IC)
          },
          kC = function() {
            let zC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              IC = arguments.length > 1 ? arguments[1] : void 0;
            (0, wC.s)(hC(CC, "load", {
              skipCopy: zC
            }, (() => {
              (0, iC.j)() && (FC = performance.now())
            })), (CC => {
              let {
                module: FC,
                path: zC
              } = CC;
              yC(FC, zC, IC)
            }), gC)
          };
        void 0 !== cC ? IC ? pC(cC, {
          copy: FC => (0, fC.d)(CC, (0, tC.e)(CC.name, "load"), FC),
          taken: (CC, FC, zC) => {
            yC(CC, "ahead" === FC ? "ahead-arriving" : "cold-worker", zC)
          },
          fresh: kC
        }) : (0, wC.s)(cC.compiled, (CC => {
          yC(CC, "ahead")
        }), (() => {
          kC()
        })) : kC()
      }))
    }
    async function dC(CC, FC) {
      const {
        module: zC
      } = await hC(CC, "optional", {
        retries: FC
      });
      return zC
    }
    async function hC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        IC = arguments.length > 3 ? arguments[3] : void 0;
      const wC = () => (IC?.(), (0, fC.g)(CC, (0, tC.e)(CC.name, FC), zC));
      return await ("optional" === FC ? (0, iC.f)(wC) : (0, iC.b)(wC))
    }
  },
  44769: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC,
      f: () => IC
    });
    const IC = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new zC.U(zC(44774))
      }
    };
    const wC = {
      name: "bloxd_wasm_models",
      url: function() {
        return new zC.U(zC(44778))
      }
    }
  },
  42287: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      f: () => GC,
      j: () => vC,
      m: () => cC
    });
    var IC = zC(4243);
    let wC = null;

    function cC() {
      if (null === wC) {
        const CC = (0, IC.j)((CC => {
          CC()
        }));
        wC = {
          core: CC,
          optional: CC
        }
      }
    }

    function gC(CC) {
      return (0, IC.j)((FC => {
        const zC = () => {
          FC()
        };
        (0, IC.s)(CC, zC, zC)
      }))
    }

    function yC(CC, FC) {
      return (0, IC.j)(((zC, wC) => {
        const cC = () => {
          let CC;
          try {
            CC = FC()
          } catch (cC) {
            return void wC(cC)
          }(0, IC.s)(CC, zC, wC)
        };
        (0, IC.s)(CC, cC, cC)
      }))
    }

    function kC(CC) {
      if (null === wC) return CC();
      const FC = yC(wC.core, CC);
      return wC.core = gC(FC), FC
    }

    function GC(CC) {
      if (null === wC) return CC();
      const FC = wC.optional,
        zC = yC((0, IC.j)((CC => {
          const zC = () => {
              CC()
            },
            cC = () => {
              (0, IC.s)((0, IC.j)((CC => {
                const FC = () => {
                  const zC = wC?.core;
                  if (void 0 === zC) return void CC();
                  const cC = () => {
                    wC?.core === zC ? CC() : FC()
                  };
                  (0, IC.s)(zC, cC, cC)
                };
                FC()
              })), zC, zC)
            };
          (0, IC.s)(FC, cC, cC)
        })), CC);
      return wC.optional = gC(zC), zC
    }

    function vC() {
      return null !== wC
    }
  },
  11352: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC
    });
    var IC = zC(4229);
    const wC = {
      bloxd_wasm: () => "aeeaeaa597b200ee14b600391feefdfa9da87a7e3535dd5c581fa3febfe43892",
      bloxd_wasm_client: () => "d0c1e52cb534ac51de760c990dde6cf5a74244de2e228cc5a3a05c29ef7dc430",
      bloxd_wasm_workers: () => "735ae4efbba45215ea74f42cdb17e3708882aebbca40ff3482932acce2c214d4",
      bloxd_wasm_models: () => "13418edd6d8e412fea48baf002bf5b9b5f1c75cde18a1d14a3cc6edd42113c83",
      bloxd_wasm_webgpu: () => "6204341f4722b299297a9c59c13c483cd650379f51a99545da4beb595f1250ca",
      bloxd_wasm_webgl: () => "98707d5493f3445dec59f4e7027bc66e0ce50fbf4559f3e50680169255dab261",
      bloxd_wasm_webgl1: () => "3e314163de91428b6236f0ce05d724bc446277b69c37113f8c5ef85c6740f4fb",
      bloxd_wasm_replay: () => "16b9a0b5fa0f19299fb41e5dc8f94f75946b903b9f187d0a3aaf507fb916817b",
      bloxd_wasm_recorder: () => "b296d003195b9603696cca9cfa7792818833d76adff504076e1a92a0cfde6d74",
      bloxd_wasm_anim: () => "07b8e182a189145d76dcf96b16afcc52898db48deac969917376a188e0db4ef4",
      bloxd_wasm_textures: () => "6c5ff4a856f656f6ebe588cba1c900a1c2b004962dc0488747674013958f0528",
      bloxd_wasm_shader_pack: () => "634cb6fc7731215775dc40383dc153328ca9487336512a3f152da895bac9207a"
    };
    var cC = zC(8458);

    function gC(CC, FC) {
      const zC = Object.prototype.hasOwnProperty.call(wC, CC) ? wC[CC]() : void 0;
      if (void 0 !== zC) return {
        sha256: zC,
        onMismatch: () => {
          (0, cC.o)(CC, FC)
        },
        onReloaded: () => {
          (0, cC.o)(CC, "reload")
        }
      };
      throw new IC.f(`${CC} has no release digest, so this build refuses it`)
    }
  },
  44792: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      f: () => pC,
      j: () => GC,
      n: () => kC
    });
    var IC = zC(4234),
      wC = zC(4229),
      cC = zC(44796);
    const gC = new Map;
    let yC = null;

    function kC(CC) {
      const FC = CC.url();
      gC.set(FC.href, {
        url: FC,
        replace: !0 === gC.get(FC.href)?.replace
      })
    }

    function GC(CC) {
      const FC = CC.url();
      (0, cC.h)(FC), gC.set(FC.href, {
        url: FC,
        replace: !0
      })
    }

    function vC() {
      let CC = 0;
      for (const {
          url: FC,
          replace: zC
        }
        of gC.values())(0, cC.d)(FC, zC) && CC++;
      return {
        due: gC.size - CC,
        filledBefore: CC
      }
    }

    function pC() {
      return yC ??= nC().finally((() => {
        yC = null
      })), yC
    }
    async function nC() {
      const CC = {
        downloaded: 0,
        failed: 0
      };
      for (const [zC, {
          url: yC,
          replace: kC
        }] of [...gC])
        if ((0, cC.d)(yC, kC)) gC.delete(zC);
        else {
          try {
            await (0, wC.y)(yC, {
              priority: "low",
              cache: kC ? "reload" : "default",
              keep: !1
            })
          } catch (FC) {
            console.warn(`Bloxd wasm: ${zC} didn't download for the HTTP cache: its next load takes its copy again: ${(0,IC.d)(FC)}`), CC.failed++;
            continue
          }
          gC.delete(zC), (0, cC.n)(yC, kC), CC.downloaded++
        } return CC
    }
  },
  44796: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC,
      d: () => tC,
      h: () => NC,
      j: () => MC,
      n: () => JC
    });
    const IC = "bloxd-wasmDownloaded",
      wC = "bloxd-wasmFilled",
      cC = 12;

    function gC(CC) {
      return CC.pathname.slice(CC.pathname.lastIndexOf("/") + 1)
    }

    function yC(CC) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const FC = JSON.parse(localStorage.getItem(CC) ?? "[]");
        return Array.isArray(FC) ? FC.filter((CC => "string" === typeof CC)) : []
      } catch (FC) {
        return console.warn(`Bloxd wasm: the record ${CC} could not be read: taking it as empty`, FC), null
      }
    }

    function kC(CC, FC) {
      return yC(CC)?.includes(gC(FC)) ?? !1
    }

    function GC(CC, FC, zC) {
      try {
        localStorage.setItem(CC, JSON.stringify(FC.slice(-cC)))
      } catch (IC) {
        console.warn(`Bloxd wasm: ${zC}`, IC)
      }
    }

    function vC(CC, FC) {
      return CC.filter((CC => CC !== FC))
    }

    function pC(CC, FC, zC) {
      const IC = yC(CC);
      null !== IC && GC(CC, [...vC(IC, FC), FC], zC)
    }

    function nC(CC) {
      return kC(IC, CC)
    }

    function MC(CC) {
      pC(IC, gC(CC), `${gC(CC)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function NC(CC) {
      const FC = yC(IC),
        zC = gC(CC);
      !0 === FC?.includes(zC) && GC(IC, vC(FC, zC), `${zC} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function iC(CC, FC) {
      return FC ? `${gC(CC)}#replace` : gC(CC)
    }

    function tC(CC, FC) {
      return yC(wC)?.includes(iC(CC, FC)) ?? !1
    }

    function JC(CC, FC) {
      pC(wC, iC(CC, FC), `${gC(CC)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), MC(CC)
    }
  },
  44789: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => mC,
      g: () => XC,
      f: () => jC,
      k: () => LC,
      o: () => qC
    });
    var IC = zC(4234),
      wC = zC(4229),
      cC = zC(4243),
      gC = zC(44792),
      yC = zC(44796),
      kC = zC(8458);
    const GC = Reflect.apply,
      vC = "undefined" === typeof Worker ? void 0 : Worker,
      pC = vC?.prototype.postMessage,
      nC = vC?.prototype.terminate,
      MC = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      NC = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      iC = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      tC = function() {
        try {
          return (0, kC.g)(vC, "Worker", !0) && (0, kC.g)(pC, "postMessage") && (0, kC.g)(nC, "terminate") && (0, kC.g)(iC, "buffer") && void 0 !== MC && void 0 !== NC
        } catch {
          return !1
        }
      }();
    let JC = !1;

    function fC() {
      return tC && !JC
    }
    class UC {
      worker = null;
      failed = !1;
      constructor() {
        if (fC()) try {
          this.worker = PC(), GC(MC, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const CC = this.worker;
        if (this.worker = null, null !== CC && this.failed) throw GC(nC, CC, []), new Error("it did not run");
        return CC
      }
      stop() {
        const CC = this.worker;
        this.worker = null, null !== CC && GC(nC, CC, [])
      }
    }
    class SC {
      decoded;
      worker;
      reject;
      constructor(CC, FC, zC, gC, yC) {
        try {
          this.worker = yC?.take() ?? PC()
        } catch (vC) {
          throw JC = !0, new Error(`The zstd decoder's worker did not start: ${(0,IC.d)(vC)}`)
        }
        const kC = this.worker;
        this.decoded = (0, cC.j)(((FC, cC) => {
          this.reject = cC;
          const yC = (CC, FC) => {
            GC(MC, kC, [CC, FC])
          };
          yC("message", (CC => {
            gC();
            try {
              const cC = GC(NC, CC, []);
              if (!0 === cC) FC();
              else {
                if ("string" === typeof cC) throw cC.startsWith(IC.b) && (JC = !0), new Error(cC);
                zC(cC, GC(wC.m, cC, []))
              }
            } catch (vC) {
              cC(vC)
            }
          })), yC("error", (() => {
            JC = !0, cC(new Error("The zstd decoder's worker did not run"))
          })), yC("messageerror", (() => {
            cC(new Error(`${CC}'s decoder sent a piece that could not be read`))
          }))
        })), (0, wC.L)(this.decoded), GC(pC, kC, [
          [CC, FC]
        ])
      }
      push(CC) {
        GC(pC, this.worker, [CC, [GC(iC, CC, [])]])
      }
      end() {
        GC(pC, this.worker, [null])
      }
      markWorkerFailed() {
        JC = !0
      }
      fail(CC) {
        this.reject(CC), this.terminate()
      }
      terminate() {
        GC(nC, this.worker, [])
      }
    }

    function PC() {
      if (globalThis.Worker !== vC) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(zC.p + zC.u(95), zC.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const WC = Reflect.apply,
      VC = ArrayBuffer,
      aC = "undefined" === typeof Response ? void 0 : Response,
      HC = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      RC = function() {
        let CC;
        void 0 !== HC && new HC({
          __proto__: null,
          start(FC) {
            const {
              enqueue: zC,
              close: IC,
              error: wC
            } = Object.getPrototypeOf(FC);
            CC = {
              enqueue: zC,
              close: IC,
              error: wC
            }
          }
        }, {
          __proto__: null
        });
        return CC
      }(),
      OC = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== RC && (0, kC.g)(aC, "Response", !0) && (0, kC.g)(HC, "ReadableStream", !0) && (0, kC.g)(RC.enqueue, "enqueue") && (0, kC.g)(RC.close, "close") && (0, kC.g)(RC.error, "error") && (0, kC.g)(wC.S, "body") && (0, kC.g)(wC.D, "getReader") && (0, kC.g)(wC.P, "read")
        } catch {
          return !1
        }
      }();
    async function bC(CC, FC, zC, gC, yC, kC) {
      let {
        integrity: GC,
        spare: vC,
        EF: pC
      } = kC;
      const nC = new VC(FC),
        {
          controller: MC,
          compiled: NC
        } = ZC(CC),
        {
          enqueue: iC,
          close: tC,
          error: JC
        } = RC,
        fC = CC => {
          try {
            WC(JC, MC, [CC])
          } catch {}
        };
      let UC = 0;
      const PC = (zC, IC) => {
        if (UC + IC > FC) throw new Error(`${CC} decoded past its module's ${FC} bytes`);
        WC(wC.V, new wC.j(nC), [new wC.j(zC), UC]);
        try {
          WC(iC, MC, [new wC.j(nC, UC, IC)])
        } catch {}
        UC += IC
      };
      let aC, HC;
      try {
        aC = new SC(CC, FC, PC, gC, vC)
      } catch (DC) {
        throw fC(DC), DC
      }
      const OC = CC => {
        aC.fail(CC), void 0 !== HC && EC(HC)
      };
      let bC = !1;
      zC.addEventListener("abort", (() => {
        bC && !pC?.aborted && aC.markWorkerFailed(), OC(new Error(`${CC} stalled`))
      }), {
        once: !0
      }), (0, cC.s)(NC, (() => {}), OC);
      try {
        let kC;
        try {
          kC = await fetch(CC, {
            signal: zC
          })
        } catch (DC) {
          throw new Error(`Fetching ${CC} failed: ${(0,IC.d)(DC)}`)
        }
        const {
          ok: GC,
          status: vC,
          body: pC
        } = xC(CC, kC);
        if (!GC) throw new Error(`Fetching ${CC} failed: HTTP ${vC}`);
        gC();
        const nC = WC(wC.D, pC, []);
        HC = nC;
        const MC = () => {
          EC(nC)
        };
        for ((0, cC.s)(aC.decoded, MC, MC);;) {
          let FC;
          try {
            FC = await WC(wC.P, nC, [])
          } catch (DC) {
            throw new Error(`Downloading ${CC} failed: ${(0,IC.d)(DC)}`)
          }
          if (FC.done) break;
          gC(), aC.push(FC.value)
        }
        if (bC = !0, aC.end(), await aC.decoded, yC(), UC !== FC) throw new Error(`${CC} ended before its module did`)
      } catch (DC) {
        throw fC(DC), OC(DC), DC
      }
      aC.terminate();
      try {
        WC(tC, MC, [])
      } catch {}
      const QC = await NC;
      return void 0 !== GC && await (0, wC.q)(CC, new wC.j(nC), {
        sha256: GC.sha256,
        onMismatch: () => {}
      }), QC
    }

    function xC(CC, FC) {
      try {
        const {
          ok: CC,
          status: zC
        } = FC;
        return {
          ok: CC,
          status: zC,
          body: WC(wC.S, FC, [])
        }
      } catch {
        throw new Error(`${CC} came in a response a page script made`)
      }
    }

    function ZC(CC) {
      try {
        let CC;
        const FC = new HC({
            __proto__: null,
            start(FC) {
              CC = FC
            }
          }, {
            __proto__: null
          }),
          zC = new aC(FC, {
            __proto__: null,
            headers: {
              __proto__: null,
              "Content-Type": "application/wasm"
            }
          });
        return {
          controller: CC,
          compiled: (0, wC.L)((0, wC.r)((0, wC.ab)(zC)))
        }
      } catch (FC) {
        throw new Error(`${CC} could not be streamed into a compile: ${(0,IC.d)(FC)}`)
      }
    }

    function EC(CC) {
      try {
        (0, wC.L)(CC.cancel())
      } catch {}
    }
    const QC = ".zst.bin",
      DC = 1e3;
    let uC = !1;

    function qC() {
      uC = !0
    }
    let dC = null;

    function hC(CC) {
      return dC ??= TC(), dC.get(CC)
    }

    function TC() {
      const CC = new Map;
      for (const FC of "bloxd_wasm_webgpu:6467231,bloxd_wasm_webgl:6989133,bloxd_wasm_webgl1:5626298,bloxd_wasm_workers:609749,bloxd_wasm_models:482059,bloxd_wasm_client:4131018"?.split(",") ?? []) {
        const [zC = "", IC] = FC.split(":"), wC = Number(IC);
        Number.isInteger(wC) && wC > 0 && CC.set(zC, wC)
      }
      return CC
    }
    async function BC(CC) {
      const FC = new AbortController;
      let zC;
      const IC = (0, cC.j)((CC => {
        zC = setTimeout((() => {
          FC.abort(), CC(null)
        }), DC)
      }));
      try {
        const zC = fetch(CC.href, {
            cache: "only-if-cached",
            mode: "same-origin",
            signal: FC.signal
          }),
          gC = await (0, cC.q)([zC, IC]);
        return !!gC?.ok && ((0, wC.L)(gC.body.cancel()), !0)
      } catch {
        return !1
      } finally {
        clearTimeout(zC)
      }
    }
    async function XC(CC, FC) {
      let {
        skipCopy: zC = !1,
        ...IC
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const wC = hC(CC.name);
      if (void 0 === wC || zC) return sC(await jC(CC, FC, IC), "cold-wasm");
      const cC = OC && !uC ? new UC : null;
      let kC;
      try {
        if ((0, yC.b)(CC.url()) && await BC(CC.url())) return cC?.stop(), await eC(CC, wC, FC, IC);
        kC = await KC(CC, wC, FC, cC)
      } finally {
        cC?.stop()
      }
      return null !== kC ? ((0, gC.n)(CC), sC(kC, "cold-worker")) : sC(await jC(CC, FC, IC), "cold-wasm")
    }
    async function mC(CC, FC, zC) {
      const IC = hC(CC.name);
      if (void 0 === IC) return null;
      const wC = await KC(CC, IC, FC, null, zC);
      return null === wC || zC.aborted || (0, gC.n)(CC), wC
    }
    async function LC(CC) {
      const FC = CC.url(),
        zC = void 0 !== hC(CC.name);
      zC && (0, yC.b)(FC) || await (0, wC.y)((zC ? lC(CC) : null) ?? FC, {
        priority: "low",
        keep: !1
      })
    }

    function lC(CC) {
      return !uC && OC && fC() ? `${CC.url().href}${QC}` : null
    }
    async function eC(CC, FC, zC, wC) {
      let cC = !1;
      const yC = zC && {
        sha256: zC.sha256,
        onMismatch: () => {
          cC = !0
        }
      };
      try {
        return sC(await jC(CC, yC, {
          ...wC,
          reloadOnMismatch: !1
        }), "warm")
      } catch (kC) {
        const yC = await KC(CC, FC, zC, null);
        if (null === yC) {
          if (!cC) throw kC;
          console.warn(`${(0,IC.d)(kC)}: downloading it again past the HTTP cache`);
          const FC = await jC(CC, zC, {
            ...wC,
            reload: !0
          });
          return zC?.onReloaded?.(), sC(FC, "warm-reloaded")
        }
        return console.warn(`${CC.url().href} from the HTTP cache failed: ${(0,IC.d)(kC)}: loaded its copy instead`), (0, gC.j)(CC), sC(yC, cC ? "warm-refused" : "warm-broken")
      }
    }

    function sC(CC, FC) {
      return {
        __proto__: null,
        module: CC,
        path: FC
      }
    }

    function jC(CC, FC, zC) {
      return void 0 === hC(CC.name) ? (0, wC.u)(CC.url(), FC, zC) : (0, wC.u)(CC.url(), FC, {
        ...zC,
        hideThen: !0,
        onDownloaded: () => {
          (0, yC.j)(CC.url()), zC.onDownloaded?.()
        }
      })
    }
    async function KC(CC, FC, zC, cC, gC) {
      const yC = lC(CC);
      if (null === yC) return null;
      try {
        return await (0, wC.Z)(yC, ((CC, IC, wC) => bC(yC, FC, CC, IC, wC, {
          integrity: zC,
          spare: cC,
          EF: gC
        })), gC)
      } catch (kC) {
        return gC?.aborted || console.warn(`${(0,IC.d)(kC)}: loading ${CC.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);