export const id = 207;
export const ids = [207];
export const modules = {
  45028: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      c: () => sU
    });
    var EU = aU(42525),
      cU = aU(45033),
      XU = aU(6723),
      dU = aU(3351);

    function HU() {
      (0, dU.j)() && (0, EU.g)()
    }

    function sU() {
      (0, XU.i)() && (0, cU.l)()
    }
  },
  45055: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      g: () => DU
    });
    var EU = aU(45064),
      cU = aU(45014),
      XU = aU(7669),
      dU = aU(1030),
      HU = aU(42784),
      sU = aU(45028);
    async function hU(UU, pU) {
      return await Promise.all([(0, XU.n)(), (0, dU.k)()]), (0, sU.b)(), (0, sU.c)(), (0, EU.p)(UU, cU.f, {
        ...pU,
        memoryMaximumBytes: (0, HU.p)()
      })
    }
    async function DU() {
      return await (0, XU.n)(), (0, EU.v)((0, HU.p)())
    }
  },
  45022: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/bloxd_wasm_models_bg.4faa283901e8ae1aaa90.wasm"
  },
  45020: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/bloxd_wasm_workers_bg.63e27b995b233e3b37c9.wasm"
  },
  45064: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => IU,
      e: () => BU,
      i: () => LU,
      k: () => RU,
      m: () => YU,
      p: () => FU,
      s: () => ZU,
      v: () => zU
    });
    var EU = aU(1550),
      cU = aU(4245);
    const XU = 1e3,
      dU = 5,
      HU = 15,
      sU = 256e3;

    function hU(UU) {
      return "compiling" === UU.state && !UU.downloaded && !UU.cancel.signal.aborted
    }

    function DU(UU) {
      return UU.takeArriving && hU(UU) && UU.bytes > 0
    }

    function vU(UU, pU) {
      let {
        copy: aU,
        taken: EU,
        fresh: XU
      } = pU;
      const dU = performance.now();
      let HU = null;
      const sU = () => (HU ??= performance.now() - dU, HU);
      let hU = !1,
        DU = !1,
        vU = "not started";
      const nU = new AbortController,
        MU = (pU, aU) => {
          if (hU) return;
          hU = !0;
          ("ahead" === aU ? nU : UU.cancel).abort(), EU(pU, aU, sU())
        },
        KU = () => {
          !hU && DU && "running" !== vU && (hU = !0, XU("failed" === vU, sU()))
        },
        VU = () => {
          hU || DU || (DU = !0, UU.cancel.abort(), KU())
        };
      UU.onRestart = VU, (0, cU.q)(UU.compiled, (UU => {
        MU(UU, "ahead")
      }), VU), AU(UU, (() => {
        vU = "running", sU();
        const pU = pU => {
          null === pU ? (vU = "failed", KU(), hU || AU(UU, VU)) : MU(pU, "copy")
        };
        (0, cU.q)(aU(nU.signal), pU, (() => {
          pU(null)
        }))
      }))
    }

    function AU(UU, pU) {
      const aU = performance.now(),
        EU = [];
      for (let dU = Math.min(HU, Math.floor((aU - UU.pieceAt) / XU)); dU >= 0; dU--) EU.push({
        bytes: UU.bytes,
        at: aU - dU * XU
      });
      const cU = () => {
        hU(UU) && (EU.push({
          bytes: UU.bytes,
          at: performance.now()
        }), EU.length > HU + 1 && EU.shift(), nU(EU) ? pU() : setTimeout(cU, XU))
      };
      setTimeout(cU, XU)
    }

    function nU(UU) {
      const pU = UU.length - 1,
        {
          bytes: aU
        } = UU[pU],
        cU = UU[pU - dU];
      return void 0 !== cU && (aU === cU.bytes ? (0, EU.j)(0) || UU[pU - HU]?.bytes === aU : aU - cU.bytes < sU && (0, EU.j)(cU.at))
    }
    var MU = aU(4231),
      KU = aU(42525),
      VU = aU(11225),
      bU = aU(8427),
      CU = aU(45033);
    let rU = null,
      TU = !1;
    const fU = new Map,
      WU = new Map;
    let qU = null;

    function lU(UU) {
      const pU = pU => UU.filter((UU => fU.get(UU)?.state === pU)).length,
        aU = pU("compiled");
      return aU > 0 && aU === UU.length ? "compiled" : aU + pU("compiling") > 0 ? "compiling" : "none"
    }

    function RU() {
      return qU ?? lU([...fU.keys()])
    }

    function FU(UU, pU, aU) {
      if (null === rU) rU = uU(UU, pU, aU?.memoryMaximumBytes);
      else if (PU(rU, UU, pU), rU.recycled && null !== rU.pA.compiled) return rU = xU(rU.build, rU.workers, rU.pA.compiled, aU?.memoryMaximumBytes ?? rU.memoryMaximumBytes), rU.loaded;
      return aU?.reloadFailedDownload && !TU && (0, MU.V)() && (TU = !0, rU = uU(rU.build, rU.workers, rU.memoryMaximumBytes)), rU.loaded
    }

    function PU(UU, pU, aU) {
      pU !== UU.build ? console.warn(`Bloxd wasm: ${pU.name} was asked for after ${UU.build.name} started loading, which this thread keeps`) : aU.name !== UU.workers.name && console.warn(`Bloxd wasm: ${aU.name} was asked for workers after ${UU.workers.name}, which this thread keeps`)
    }

    function IU() {
      return null !== rU && !rU.recycled && null !== rU.pA.compiled && "ready" === (0, MU.s)() && (0, MU.i)() === rU.build && "function" === typeof rU.build.bindings.yA
    }

    function ZU() {
      return !(null === rU || !IU()) && (rU.build.bindings.yA(), (0, MU.X)(), WU.clear(), rU = {
        ...rU,
        loaded: (0, cU.h)((UU => {
          UU(!1)
        })),
        recycled: !0
      }, !0)
    }

    function xU(UU, pU, aU, EU) {
      const cU = (0, MU.y)((() => ((0, bU.t)(), WU.clear(), WU.set(UU.name, {
        path: "pA",
        ms: 0
      }), WU.set(pU.name, {
        path: "pA",
        ms: 0
      }), Promise.resolve(aU))), UU, EU);
      return {
        build: UU,
        workers: pU,
        memoryMaximumBytes: EU,
        loaded: cU,
        pA: {
          compiled: aU
        },
        recycled: !1
      }
    }

    function zU(UU) {
      if (null === rU) return (0, cU.h)((UU => {
        UU(!1)
      }));
      if (!rU.recycled && (0, MU.R)()) {
        const {
          build: pU,
          workers: aU,
          pA: EU
        } = rU, cU = UU ?? rU.memoryMaximumBytes;
        rU = null === EU.compiled ? uU(pU, aU, cU) : xU(pU, aU, EU.compiled, cU)
      }
      return rU.loaded
    }

    function BU(UU, pU) {
      let {
        onProgress: aU,
        takeArriving: EU = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if (null !== rU) return (0, cU.g)([]);
      const XU = UU.filter((UU => !fU.has(UU.name))).map((UU => {
        const XU = new AbortController,
          dU = () => {
            HU.downloaded = !1, HU.bytes = 0, null !== rU && (XU.abort(), HU.onRestart?.())
          },
          HU = {
            compiled: (0, KU.b)((() => (0, CU.d)(UU, (0, VU.c)(UU.name, "ahead"), {
              priority: pU,
              Fp: XU.signal,
              onProgress: UU => {
                HU.bytes += UU, HU.pieceAt = performance.now(), aU?.()
              },
              onDownloaded: () => {
                HU.downloaded = !0
              },
              onRefetch: dU,
              retries: {
                onRetry: dU
              }
            }))),
            cancel: XU,
            downloaded: !1,
            bytes: 0,
            pieceAt: 0,
            takeArriving: EU,
            state: "compiling"
          };
        return fU.set(UU.name, HU), (0, cU.h)((pU => {
          (0, cU.q)(HU.compiled, (() => {
            HU.downloaded = !0, HU.state = "compiled", pU()
          }), (aU => {
            HU.state = "failed", XU.signal.aborted || console.warn(`Bloxd wasm: ${UU.name}'s compile ahead of the load failed: the load compiles it afresh`, aU), pU()
          }))
        }))
      }));
      return (0, cU.g)(XU)
    }

    function uU(UU, pU, aU) {
      qU ??= lU(pU.name === UU.name ? [UU.name] : [UU.name, pU.name]);
      const EU = {
          compiled: null
        },
        XU = (0, MU.y)((async () => {
          (0, bU.t)(), WU.clear();
          const aU = NU(UU),
            XU = pU.name === UU.name ? aU : NU(pU);
          for (const {
              cancel: UU
            }
            of fU.values()) UU.abort();
          fU.clear(), await (0, cU.g)([aU, XU]);
          const dU = await aU,
            HU = await XU;
          return (0, bU.t)(), EU.compiled = {
            module: dU,
            workerModule: HU
          }, EU.compiled
        }), UU, aU);
      return {
        build: UU,
        workers: pU,
        memoryMaximumBytes: aU,
        loaded: XU,
        pA: EU,
        recycled: !1
      }
    }

    function YU(UU) {
      return WU.get(UU)
    }

    function NU(UU) {
      let pU = performance.now();
      const aU = fU.get(UU.name);
      fU.delete(UU.name);
      const EU = void 0 !== aU && DU(aU),
        XU = EU || !0 === aU?.downloaded ? aU : void 0;
      return void 0 !== aU && void 0 === XU && aU.cancel.abort(), (0, cU.h)(((aU, dU) => {
        const HU = (EU, cU, XU) => {
            WU.set(UU.name, {
              path: cU,
              ms: performance.now() - pU,
              ...void 0 !== XU && {
                aloneMs: XU
              }
            }), aU(EU)
          },
          sU = function() {
            let aU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              EU = arguments.length > 1 ? arguments[1] : void 0;
            (0, cU.q)(GU(UU, "load", {
              skipCopy: aU
            }, (() => {
              (0, KU.e)() && (pU = performance.now())
            })), (UU => {
              let {
                module: pU,
                path: aU
              } = UU;
              HU(pU, aU, EU)
            }), dU)
          };
        void 0 !== XU ? EU ? vU(XU, {
          copy: pU => (0, CU.c)(UU, (0, VU.c)(UU.name, "load"), pU),
          taken: (UU, pU, aU) => {
            HU(UU, "ahead" === pU ? "ahead-arriving" : "cold-worker", aU)
          },
          fresh: sU
        }) : (0, cU.q)(XU.compiled, (UU => {
          HU(UU, "ahead")
        }), (() => {
          sU()
        })) : sU()
      }))
    }
    async function LU(UU, pU) {
      const {
        module: aU
      } = await GU(UU, "optional", {
        retries: pU
      });
      return aU
    }
    async function GU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        EU = arguments.length > 3 ? arguments[3] : void 0;
      const cU = () => (EU?.(), (0, CU.f)(UU, (0, VU.c)(UU.name, pU), aU));
      return await ("optional" === pU ? (0, KU.d)(cU) : (0, KU.b)(cU))
    }
  },
  45014: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      f: () => EU
    });
    const EU = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new aU.U(aU(45020))
      }
    };
    const cU = {
      name: "bloxd_wasm_models",
      url: function() {
        return new aU.U(aU(45022))
      }
    }
  },
  42525: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      d: () => hU,
      e: () => DU,
      g: () => XU
    });
    var EU = aU(4245);
    let cU = null;

    function XU() {
      if (null === cU) {
        const UU = (0, EU.h)((UU => {
          UU()
        }));
        cU = {
          core: UU,
          optional: UU
        }
      }
    }

    function dU(UU) {
      return (0, EU.h)((pU => {
        const aU = () => {
          pU()
        };
        (0, EU.q)(UU, aU, aU)
      }))
    }

    function HU(UU, pU) {
      return (0, EU.h)(((aU, cU) => {
        const XU = () => {
          let UU;
          try {
            UU = pU()
          } catch (XU) {
            return void cU(XU)
          }(0, EU.q)(UU, aU, cU)
        };
        (0, EU.q)(UU, XU, XU)
      }))
    }

    function sU(UU) {
      if (null === cU) return UU();
      const pU = HU(cU.core, UU);
      return cU.core = dU(pU), pU
    }

    function hU(UU) {
      if (null === cU) return UU();
      const pU = cU.optional,
        aU = HU((0, EU.h)((UU => {
          const aU = () => {
              UU()
            },
            XU = () => {
              (0, EU.q)((0, EU.h)((UU => {
                const pU = () => {
                  const aU = cU?.core;
                  if (void 0 === aU) return void UU();
                  const XU = () => {
                    cU?.core === aU ? UU() : pU()
                  };
                  (0, EU.q)(aU, XU, XU)
                };
                pU()
              })), aU, aU)
            };
          (0, EU.q)(pU, XU, XU)
        })), UU);
      return cU.optional = dU(aU), aU
    }

    function DU() {
      return null !== cU
    }
  },
  11225: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(4233);
    const cU = {
      bloxd_wasm: () => "5f76b2db68b0e72fddf12ef3c4d5a4a117ee810addc6b4c9d2537eab4cfc5d4c",
      bloxd_wasm_client: () => "6d313bafed14dc0bd535c30ebbb1d1fcb16226691c5d5728a6bc7faba09780ae",
      bloxd_wasm_workers: () => "62202d5dc7ee6322c43c7f32c545fa0ed27cedcffcc10524c37ccf27f6bd0188",
      bloxd_wasm_models: () => "0e8840d7e3aa628289515d8a53958a906c6f0f82911b609a3bd65d808a342f54",
      bloxd_wasm_webgpu: () => "795774dcf08118ecf9b97bb1ed939f13101b4a8896cc9e7360912a8bb40643f0",
      bloxd_wasm_webgl: () => "5db9a26c4257ceb470f7c1cf30d4224daaf7a89cb2658ce1cc60fafce0dc48d9",
      bloxd_wasm_webgl1: () => "856fef8d833212bddcb0abea30b1c24712a9b4e24cae679674e464ecf7c47ef7",
      bloxd_wasm_replay: () => "8a445ea55730d5993c40aaa1114aeb9cac546dfc4ae6b75ebdb8b981158da4f5",
      bloxd_wasm_recorder: () => "380d065ea0885306e58cf5a2f3f234e0737384a85e911eb5b122d9f6d2f7eeba",
      bloxd_wasm_anim: () => "d5ad2c2f7e4a11b67615214d8afc9414c0a82d183b1e64f498f8ce878df24661",
      bloxd_wasm_textures: () => "dce67f5c75b80da815604eaeca2b197184f9826f1f37a56f86f08c4cc3437e8a",
      bloxd_wasm_shader_pack: () => "a4eb1972ac021f4cd37cd87ea08540a112ec14bdb6253e25d177bb99ffb4866e"
    };
    var XU = aU(8427);

    function dU(UU, pU) {
      const aU = Object.prototype.hasOwnProperty.call(cU, UU) ? cU[UU]() : void 0;
      if (void 0 !== aU) return {
        sha256: aU,
        onMismatch: () => {
          (0, XU.r)(UU, pU)
        },
        onReloaded: () => {
          (0, XU.r)(UU, "reload")
        }
      };
      throw new EU.m(`${UU} has no release digest, so this build refuses it`)
    }
  },
  45037: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU,
      h: () => vU,
      j: () => hU,
      l: () => sU
    });
    var EU = aU(4237),
      cU = aU(4233),
      XU = aU(45044);
    const dU = new Map;
    let HU = null;

    function sU(UU) {
      const pU = UU.url();
      dU.set(pU.href, {
        url: pU,
        replace: !0 === dU.get(pU.href)?.replace
      })
    }

    function hU(UU) {
      const pU = UU.url();
      (0, XU.k)(pU), dU.set(pU.href, {
        url: pU,
        replace: !0
      })
    }

    function DU() {
      let UU = 0;
      for (const {
          url: pU,
          replace: aU
        }
        of dU.values())(0, XU.h)(pU, aU) && UU++;
      return {
        due: dU.size - UU,
        filledBefore: UU
      }
    }

    function vU() {
      return HU ??= AU().finally((() => {
        HU = null
      })), HU
    }
    async function AU() {
      const UU = {
        downloaded: 0,
        failed: 0
      };
      for (const [aU, {
          url: HU,
          replace: sU
        }] of [...dU])
        if ((0, XU.h)(HU, sU)) dU.delete(aU);
        else {
          try {
            await (0, cU.J)(HU, {
              priority: "low",
              cache: sU ? "reload" : "default",
              keep: !1
            })
          } catch (pU) {
            console.warn(`Bloxd wasm: ${aU} didn't download for the HTTP cache: its next load takes its copy again: ${(0,EU.i)(pU)}`), UU.failed++;
            continue
          }
          dU.delete(aU), (0, XU.r)(HU, sU), UU.downloaded++
        } return UU
    }
  },
  45044: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      h: () => VU,
      k: () => MU,
      o: () => nU,
      r: () => bU
    });
    const EU = "bloxd-wasmDownloaded",
      cU = "bloxd-wasmFilled",
      XU = 12;

    function dU(UU) {
      return UU.pathname.slice(UU.pathname.lastIndexOf("/") + 1)
    }

    function HU(UU) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const pU = JSON.parse(localStorage.getItem(UU) ?? "[]");
        return Array.isArray(pU) ? pU.filter((UU => "string" === typeof UU)) : []
      } catch (pU) {
        return console.warn(`Bloxd wasm: the record ${UU} could not be read: taking it as empty`, pU), null
      }
    }

    function sU(UU, pU) {
      return HU(UU)?.includes(dU(pU)) ?? !1
    }

    function hU(UU, pU, aU) {
      try {
        localStorage.setItem(UU, JSON.stringify(pU.slice(-XU)))
      } catch (EU) {
        console.warn(`Bloxd wasm: ${aU}`, EU)
      }
    }

    function DU(UU, pU) {
      return UU.filter((UU => UU !== pU))
    }

    function vU(UU, pU, aU) {
      const EU = HU(UU);
      null !== EU && hU(UU, [...DU(EU, pU), pU], aU)
    }

    function AU(UU) {
      return sU(EU, UU)
    }

    function nU(UU) {
      vU(EU, dU(UU), `${dU(UU)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function MU(UU) {
      const pU = HU(EU),
        aU = dU(UU);
      !0 === pU?.includes(aU) && hU(EU, DU(pU, aU), `${aU} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function KU(UU, pU) {
      return pU ? `${dU(UU)}#replace` : dU(UU)
    }

    function VU(UU, pU) {
      return HU(cU)?.includes(KU(UU, pU)) ?? !1
    }

    function bU(UU, pU) {
      vU(cU, KU(UU, pU), `${dU(UU)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), nU(UU)
    }
  },
  45033: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => eU,
      f: () => jU,
      d: () => kU,
      h: () => QU,
      l: () => NU
    });
    var EU = aU(4237),
      cU = aU(4233),
      XU = aU(4245),
      dU = aU(45037),
      HU = aU(45044),
      sU = aU(8427);
    const hU = Reflect.apply,
      DU = "undefined" === typeof Worker ? void 0 : Worker,
      vU = DU?.prototype.postMessage,
      AU = DU?.prototype.terminate,
      nU = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      MU = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      KU = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      VU = function() {
        try {
          return (0, sU.h)(DU, "Worker", !0) && (0, sU.h)(vU, "postMessage") && (0, sU.h)(AU, "terminate") && (0, sU.h)(KU, "buffer") && void 0 !== nU && void 0 !== MU
        } catch {
          return !1
        }
      }();
    let bU = !1;

    function CU() {
      return VU && !bU
    }
    class rU {
      worker = null;
      failed = !1;
      constructor() {
        if (CU()) try {
          this.worker = fU(), hU(nU, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const UU = this.worker;
        if (this.worker = null, null !== UU && this.failed) throw hU(AU, UU, []), new Error("it did not run");
        return UU
      }
      stop() {
        const UU = this.worker;
        this.worker = null, null !== UU && hU(AU, UU, [])
      }
    }
    class TU {
      decoded;
      worker;
      reject;
      constructor(UU, pU, aU, dU, HU) {
        try {
          this.worker = HU?.take() ?? fU()
        } catch (DU) {
          throw bU = !0, new Error(`The zstd decoder's worker did not start: ${(0,EU.i)(DU)}`)
        }
        const sU = this.worker;
        this.decoded = (0, XU.h)(((pU, XU) => {
          this.reject = XU;
          const HU = (UU, pU) => {
            hU(nU, sU, [UU, pU])
          };
          HU("message", (UU => {
            dU();
            try {
              const XU = hU(MU, UU, []);
              if (!0 === XU) pU();
              else {
                if ("string" === typeof XU) throw XU.startsWith(EU.e) && (bU = !0), new Error(XU);
                aU(XU, hU(cU.x, XU, []))
              }
            } catch (DU) {
              XU(DU)
            }
          })), HU("error", (() => {
            bU = !0, XU(new Error("The zstd decoder's worker did not run"))
          })), HU("messageerror", (() => {
            XU(new Error(`${UU}'s decoder sent a piece that could not be read`))
          }))
        })), (0, cU.X)(this.decoded), hU(vU, sU, [
          [UU, pU]
        ])
      }
      push(UU) {
        hU(vU, this.worker, [UU, [hU(KU, UU, [])]])
      }
      end() {
        hU(vU, this.worker, [null])
      }
      markWorkerFailed() {
        bU = !0
      }
      fail(UU) {
        this.reject(UU), this.terminate()
      }
      terminate() {
        hU(AU, this.worker, [])
      }
    }

    function fU() {
      if (globalThis.Worker !== DU) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(aU.p + aU.u(95), aU.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const WU = Reflect.apply,
      qU = ArrayBuffer,
      lU = "undefined" === typeof Response ? void 0 : Response,
      RU = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      FU = function() {
        let UU;
        void 0 !== RU && new RU({
          __proto__: null,
          start(pU) {
            const {
              enqueue: aU,
              close: EU,
              error: cU
            } = Object.getPrototypeOf(pU);
            UU = {
              enqueue: aU,
              close: EU,
              error: cU
            }
          }
        }, {
          __proto__: null
        });
        return UU
      }(),
      PU = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== FU && (0, sU.h)(lU, "Response", !0) && (0, sU.h)(RU, "ReadableStream", !0) && (0, sU.h)(FU.enqueue, "enqueue") && (0, sU.h)(FU.close, "close") && (0, sU.h)(FU.error, "error") && (0, sU.h)(cU.db, "body") && (0, sU.h)(cU.Q, "getReader") && (0, sU.h)(cU.$, "read")
        } catch {
          return !1
        }
      }();
    async function IU(UU, pU, aU, dU, HU, sU) {
      let {
        integrity: hU,
        spare: DU,
        Fp: vU
      } = sU;
      const AU = new qU(pU),
        {
          controller: nU,
          compiled: MU
        } = xU(UU),
        {
          enqueue: KU,
          close: VU,
          error: bU
        } = FU,
        CU = UU => {
          try {
            WU(bU, nU, [UU])
          } catch {}
        };
      let rU = 0;
      const fU = (aU, EU) => {
        if (rU + EU > pU) throw new Error(`${UU} decoded past its module's ${pU} bytes`);
        WU(cU.hb, new cU.s(AU), [new cU.s(aU), rU]);
        try {
          WU(KU, nU, [new cU.s(AU, rU, EU)])
        } catch {}
        rU += EU
      };
      let lU, RU;
      try {
        lU = new TU(UU, pU, fU, dU, DU)
      } catch (uU) {
        throw CU(uU), uU
      }
      const PU = UU => {
        lU.fail(UU), void 0 !== RU && zU(RU)
      };
      let IU = !1;
      aU.addEventListener("abort", (() => {
        IU && !vU?.aborted && lU.markWorkerFailed(), PU(new Error(`${UU} stalled`))
      }), {
        once: !0
      }), (0, XU.q)(MU, (() => {}), PU);
      try {
        let sU;
        try {
          sU = await fetch(UU, {
            signal: aU
          })
        } catch (uU) {
          throw new Error(`Fetching ${UU} failed: ${(0,EU.i)(uU)}`)
        }
        const {
          ok: hU,
          status: DU,
          body: vU
        } = ZU(UU, sU);
        if (!hU) throw new Error(`Fetching ${UU} failed: HTTP ${DU}`);
        dU();
        const AU = WU(cU.Q, vU, []);
        RU = AU;
        const nU = () => {
          zU(AU)
        };
        for ((0, XU.q)(lU.decoded, nU, nU);;) {
          let pU;
          try {
            pU = await WU(cU.$, AU, [])
          } catch (uU) {
            throw new Error(`Downloading ${UU} failed: ${(0,EU.i)(uU)}`)
          }
          if (pU.done) break;
          dU(), lU.push(pU.value)
        }
        if (IU = !0, lU.end(), await lU.decoded, HU(), rU !== pU) throw new Error(`${UU} ended before its module did`)
      } catch (uU) {
        throw CU(uU), PU(uU), uU
      }
      lU.terminate();
      try {
        WU(VU, nU, [])
      } catch {}
      const BU = await MU;
      return void 0 !== hU && await (0, cU.A)(UU, new cU.s(AU), {
        sha256: hU.sha256,
        onMismatch: () => {}
      }), BU
    }

    function ZU(UU, pU) {
      try {
        const {
          ok: UU,
          status: aU
        } = pU;
        return {
          ok: UU,
          status: aU,
          body: WU(cU.db, pU, [])
        }
      } catch {
        throw new Error(`${UU} came in a response a page script made`)
      }
    }

    function xU(UU) {
      try {
        let UU;
        const pU = new RU({
            __proto__: null,
            start(pU) {
              UU = pU
            }
          }, {
            __proto__: null
          }),
          aU = new lU(pU, {
            __proto__: null,
            headers: {
              __proto__: null,
              "Content-Type": "application/wasm"
            }
          });
        return {
          controller: UU,
          compiled: (0, cU.X)((0, cU.C)((0, cU.jb)(aU)))
        }
      } catch (pU) {
        throw new Error(`${UU} could not be streamed into a compile: ${(0,EU.i)(pU)}`)
      }
    }

    function zU(UU) {
      try {
        (0, cU.X)(UU.cancel())
      } catch {}
    }
    const BU = ".zst.bin",
      uU = 1e3;
    let YU = !1;

    function NU() {
      YU = !0
    }
    let LU = null;

    function GU(UU) {
      return LU ??= SU(), LU.get(UU)
    }

    function SU() {
      const UU = new Map;
      for (const pU of "bloxd_wasm_webgpu:6467231,bloxd_wasm_webgl:6989133,bloxd_wasm_webgl1:5626298,bloxd_wasm_workers:609749,bloxd_wasm_models:482059,bloxd_wasm_client:4131018"?.split(",") ?? []) {
        const [aU = "", EU] = pU.split(":"), cU = Number(EU);
        Number.isInteger(cU) && cU > 0 && UU.set(aU, cU)
      }
      return UU
    }
    async function iU(UU) {
      const pU = new AbortController;
      let aU;
      const EU = (0, XU.h)((UU => {
        aU = setTimeout((() => {
          pU.abort(), UU(null)
        }), uU)
      }));
      try {
        const aU = fetch(UU.href, {
            cache: "only-if-cached",
            mode: "same-origin",
            signal: pU.signal
          }),
          dU = await (0, XU.p)([aU, EU]);
        return !!dU?.ok && ((0, cU.X)(dU.body.cancel()), !0)
      } catch {
        return !1
      } finally {
        clearTimeout(aU)
      }
    }
    async function jU(UU, pU) {
      let {
        skipCopy: aU = !1,
        ...EU
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const cU = GU(UU.name);
      if (void 0 === cU || aU) return yU(await kU(UU, pU, EU), "cold-wasm");
      const XU = PU && !YU ? new rU : null;
      let sU;
      try {
        if ((0, HU.e)(UU.url()) && await iU(UU.url())) return XU?.stop(), await JU(UU, cU, pU, EU);
        sU = await oU(UU, cU, pU, XU)
      } finally {
        XU?.stop()
      }
      return null !== sU ? ((0, dU.l)(UU), yU(sU, "cold-worker")) : yU(await kU(UU, pU, EU), "cold-wasm")
    }
    async function eU(UU, pU, aU) {
      const EU = GU(UU.name);
      if (void 0 === EU) return null;
      const cU = await oU(UU, EU, pU, null, aU);
      return null === cU || aU.aborted || (0, dU.l)(UU), cU
    }
    async function QU(UU) {
      const pU = UU.url(),
        aU = void 0 !== GU(UU.name);
      aU && (0, HU.e)(pU) || await (0, cU.J)((aU ? tU(UU) : null) ?? pU, {
        priority: "low",
        keep: !1
      })
    }

    function tU(UU) {
      return !YU && PU && CU() ? `${UU.url().href}${BU}` : null
    }
    async function JU(UU, pU, aU, cU) {
      let XU = !1;
      const HU = aU && {
        sha256: aU.sha256,
        onMismatch: () => {
          XU = !0
        }
      };
      try {
        return yU(await kU(UU, HU, {
          ...cU,
          reloadOnMismatch: !1
        }), "warm")
      } catch (sU) {
        const HU = await oU(UU, pU, aU, null);
        if (null === HU) {
          if (!XU) throw sU;
          console.warn(`${(0,EU.i)(sU)}: downloading it again past the HTTP cache`);
          const pU = await kU(UU, aU, {
            ...cU,
            reload: !0
          });
          return aU?.onReloaded?.(), yU(pU, "warm-reloaded")
        }
        return console.warn(`${UU.url().href} from the HTTP cache failed: ${(0,EU.i)(sU)}: loaded its copy instead`), (0, dU.j)(UU), yU(HU, XU ? "warm-refused" : "warm-broken")
      }
    }

    function yU(UU, pU) {
      return {
        __proto__: null,
        module: UU,
        path: pU
      }
    }

    function kU(UU, pU, aU) {
      return void 0 === GU(UU.name) ? (0, cU.H)(UU.url(), pU, aU) : (0, cU.H)(UU.url(), pU, {
        ...aU,
        hideThen: !0,
        onDownloaded: () => {
          (0, HU.o)(UU.url()), aU.onDownloaded?.()
        }
      })
    }
    async function oU(UU, pU, aU, XU, dU) {
      const HU = tU(UU);
      if (null === HU) return null;
      try {
        return await (0, cU.ib)(HU, ((UU, EU, cU) => IU(HU, pU, UU, EU, cU, {
          integrity: aU,
          spare: XU,
          Fp: dU
        })), dU)
      } catch (sU) {
        return dU?.aborted || console.warn(`${(0,EU.i)(sU)}: loading ${UU.url().href} instead`), null
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);