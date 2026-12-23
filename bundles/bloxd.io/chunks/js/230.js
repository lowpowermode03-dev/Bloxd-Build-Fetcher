export const id = 230;
export const ids = [229, 230];
export const modules = {
  13144: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      d: () => KV
    });
    var kV = FV(940),
      iV = FV(2295);
    class lV {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(VV) || this.marks.set(VV, GV)
      }
      markAnswer(VV, GV) {
        this.mark("ahead" === VV ? "phase_ahead_answered" : "phase_own_answered", GV.at);
        const FV = "ahead" === VV ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === GV.askedAt || this.asks.has(FV) || this.asks.set(FV, {
          sentAtMs: GV.askedAt,
          readAtMs: GV.at
        })
      }
      arrivals() {
        return kV.W.flatMap((VV => {
          const GV = this.asks.get(VV),
            FV = void 0 === GV ? void 0 : (0, iV.c)(GV.sentAtMs, GV.readAtMs);
          return void 0 === FV ? [] : [
            [VV, FV]
          ]
        }))
      }
      marked() {
        return kV.W.flatMap((VV => {
          var GV;
          const FV = null !== (GV = this.marks.get(VV)) && void 0 !== GV ? GV : fV.marks.get(VV);
          return void 0 === FV ? [] : [
            [VV, FV]
          ]
        }))
      }
    }
    const fV = new lV;

    function KV(VV) {
      fV.mark(VV)
    }
  },
  13153: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV,
      f: () => lV,
      g: () => KV,
      h: () => fV,
      j: () => yV
    });
    let kV = null,
      iV = 0;

    function lV(VV, GV) {
      return `${GV}\n${null!==VV&&void 0!==VV?VV:""}`
    }

    function fV(VV) {
      null === VV && iV++, kV = VV
    }

    function KV() {
      return iV
    }

    function yV(VV) {
      const GV = kV;
      return kV = null, null !== GV && GV.key === VV ? GV.settled : null
    }

    function IV(VV, GV, FV, kV) {
      let iV = !1;
      const lV = () => {
        null !== GV && !iV && kV() && (iV = !0, GV())
      };
      null !== GV && setTimeout(lV, 0), VV.then((VV => {
        lV(), FV(VV)
      }))
    }
  },
  13140: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      importClientLoad: () => LV,
      loadWasmPlay: () => wV,
      loadWasmPlayAhead: () => oV,
      loadWasmPreviews: () => OV
    });
    var kV = FV(6143),
      iV = FV(3270),
      lV = FV(3036),
      fV = FV(7234),
      KV = FV(5241),
      yV = FV(7282),
      IV = FV(13144),
      dV = FV(5951),
      XV = FV(27);
    let MV = null;

    function LV() {
      return Promise.all([FV.e(104), FV.e(119), FV.e(302), FV.e(204), FV.e(170), FV.e(286), FV.e(309), FV.e(201), FV.e(308), FV.e(82)]).then((() => FV(44034)))
    }

    function jV() {
      return Promise.all([FV.e(101), FV.e(104), FV.e(119), FV.e(164), FV.e(302), FV.e(204), FV.e(170), FV.e(286), FV.e(309), FV.e(285), FV.e(201), FV.e(344), FV.e(330), FV.e(305), FV.e(316), FV.e(308), FV.e(345), FV.e(121), FV.e(89)]).then((() => FV(44096)))
    }

    function RV() {
      Promise.all([FV.e(100), FV.e(102), FV.e(101), FV.e(103), FV.e(99), FV.e(119), FV.e(342), FV.e(343), FV.e(109), FV.e(330), FV.e(310), FV.e(301), FV.e(121), FV.e(63)]).then((() => FV(44289))).catch((() => {}))
    }
    let eV = null,
      gV = !1;

    function YV() {
      FV.e(347).then((() => FV(44347))).then((VV => {
        VV.loadIconPack()
      }), (VV => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", VV)
      }))
    }

    function wV() {
      return fV.b.cancelDownloadForJoin(), (0, KV.e)(), (0, iV.i)(), (0, yV.f)(), (0, lV.j)(), eV = null, (0, dV.q)() && (0, lV.r)(YV), (0, dV.m)() && (gV || (gV = !0, XV.i.subscribe("gameJoined", (() => {
        eV = null
      })), XV.i.subscribe("gamePlayable", (() => {
        eV = performance.now()
      }))), FV.e(52).then((() => FV(44351))).then((VV => {
        let {
          startJsHeapCutReport: GV
        } = VV;
        GV(eV)
      })).catch((VV => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", VV)
      }))), RV(), LV().then((VV => {
        let {
          startJoinLoad: GV
        } = VV;
        GV()
      }), (() => {})), MV ??= jV().then((VV => ((0, IV.d)("phase_chunk"), VV.startWasmPlay(), (0, IV.d)("phase_start"), VV.followPageUiPack((VV => {
        kV.e.showGamePack(VV)
      })), VV)), (VV => {
        throw MV = null, VV
      })), MV
    }

    function oV() {
      return RV(), FV.e(159).then((() => FV(44358))).catch((() => {})), jV().then((() => {
        (0, IV.d)("phase_chunk")
      }))
    }

    function OV() {
      return jV().then((VV => {
        VV.startWasmPreviews(), VV.prefetchWasmPreviews()
      }))
    }
  },
  13150: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV,
      c: () => dV
    });
    var kV = FV(453),
      iV = FV(2461),
      lV = FV(6276),
      fV = FV(6708),
      KV = FV(2421);
    const yV = new WeakSet;

    function IV(VV) {
      return !0 !== VV.uG && !(0, KV.e)(VV.error)
    }

    function dV(VV) {
      const GV = VV.asError(),
        {
          debugResult: FV
        } = GV;
      if (yV.has(FV) || !IV(FV)) return;
      yV.add(FV), console.log("Failed to join lobby:", GV.message);
      const KV = "timedOut" === FV.gameServerUnreachable;
      (0, iV.reportClientError)("matchmake_failed", GV.message, KV ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : kV.o[GV.code]);
      const {
        error: dV
      } = FV;
      if (dV instanceof lV.k && "default" !== dV.packSource) {
        const VV = (0, fV.h)("js", "game" === dV.packSource ? "game" : "page", (0, fV.j)(dV));
        (0, iV.reportClientError)("texture_pack", dV, VV)
      }
    }
  },
  13157: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => MV,
      h: () => yV,
      l: () => IV,
      n: () => XV,
      q: () => LV
    });
    var kV = FV(453),
      iV = FV(1614),
      lV = FV(2459);
    const fV = 5e3;

    function KV(VV) {
      return VV.code !== kV.o.REQUEST_TO_MATCHMAKING || !0 === VV.debugResult.uG ? null : void 0 !== VV.debugResult.error ? (0, lV.c)(VV.debugResult.error) ? "unreachable" : null : VV.message === kV.p || VV.message === kV.m ? "noServer" : null
    }

    function yV(VV, GV) {
      return iV.c.errorWithCode(VV, kV.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== GV && Number.isFinite(GV) ? {
          retryAfterMs: GV
        } : {}
      })
    }

    function IV(VV) {
      return iV.c.errorWithCode(String(VV), kV.o.REQUEST_TO_MATCHMAKING, {
        error: VV,
        severity: "medium"
      })
    }
    const dV = new WeakSet;

    function XV(VV) {
      dV.add(VV)
    }
    class MV {
      constructor(VV, GV) {
        this.joinSignal = VV, this.onWaiting = GV, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, dV.has(VV) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const FV = function(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const kV = Math.min(Math.max(VV * 2 ** GV, 2e3), 15e3);
            return Math.round(kV * (.75 + .5 * FV()))
          }(VV, null === GV ? this.restartWaits : this.transientWaits),
          kV = performance.now();
        let iV;
        return null === GV ? (this.deadline ??= kV + 18e4, iV = this.deadline) : (this.transientDeadline ??= GV + 6e4, iV = this.transientDeadline), kV + FV > iV ? "over" : (null === GV ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(VV, GV) {
            if (GV.aborted) return Promise.resolve(!1);
            return new Promise((FV => {
              const kV = () => {
                  clearTimeout(iV), FV(!1)
                },
                iV = setTimeout((() => {
                  GV.removeEventListener("abort", kV), FV(!0)
                }), VV);
              GV.addEventListener("abort", kV, {
                once: !0
              })
            }))
          }(FV, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function LV(VV, GV, FV) {
      let kV = VV,
        lV = !1;
      for (;;) {
        var yV;
        if (!kV.result.isError()) return FV.placed(), kV;
        const VV = kV.result.asError(),
          {
            retryAfterMs: IV,
            ...dV
          } = VV.debugResult,
          XV = void 0 === IV ? KV(VV) : null;
        if (void 0 === IV && null === XV) return kV;
        const MV = await FV.waitToAskAgain(null !== IV && void 0 !== IV ? IV : fV, null === XV ? null : null !== (yV = kV.askedAt) && void 0 !== yV ? yV : kV.at);
        if ("left" === MV) return null;
        if ("over" === MV) {
          if (null !== XV && !lV) return kV;
          return {
            result: iV.c.errorWithCode(VV.message, VV.code, {
              ...dV,
              serverWaitEnded: !0
            }),
            at: kV.at,
            askedAt: kV.askedAt
          }
        }
        lV ||= null !== XV, kV = await GV("unreachable" === XV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);