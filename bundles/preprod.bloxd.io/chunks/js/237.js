export const id = 237;
export const ids = [236, 237];
export const modules = {
  14041: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      f: () => HU
    });
    var EU = aU(945),
      cU = aU(2336);
    class XU {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(UU) || this.marks.set(UU, pU)
      }
      markAnswer(UU, pU) {
        this.mark("ahead" === UU ? "phase_ahead_answered" : "phase_own_answered", pU.at);
        const aU = "ahead" === UU ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === pU.askedAt || this.asks.has(aU) || this.asks.set(aU, {
          sentAtMs: pU.askedAt,
          readAtMs: pU.at
        })
      }
      arrivals() {
        return EU.mb.flatMap((UU => {
          const pU = this.asks.get(UU),
            aU = void 0 === pU ? void 0 : (0, cU.d)(pU.sentAtMs, pU.readAtMs);
          return void 0 === aU ? [] : [
            [UU, aU]
          ]
        }))
      }
      marked() {
        return EU.mb.flatMap((UU => {
          var pU;
          const aU = null !== (pU = this.marks.get(UU)) && void 0 !== pU ? pU : dU.marks.get(UU);
          return void 0 === aU ? [] : [
            [UU, aU]
          ]
        }))
      }
    }
    const dU = new XU;

    function HU(UU) {
      dU.mark(UU)
    }
  },
  14047: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      g: () => XU,
      i: () => HU,
      m: () => dU,
      p: () => sU
    });
    let EU = null,
      cU = 0;

    function XU(UU, pU) {
      return `${pU}\n${null!==UU&&void 0!==UU?UU:""}`
    }

    function dU(UU) {
      null === UU && cU++, EU = UU
    }

    function HU() {
      return cU
    }

    function sU(UU) {
      const pU = EU;
      return EU = null, null !== pU && pU.key === UU ? pU.settled : null
    }

    function hU(UU, pU, aU, EU) {
      let cU = !1;
      const XU = () => {
        null !== pU && !cU && EU() && (cU = !0, pU())
      };
      null !== pU && setTimeout(XU, 0), UU.then((UU => {
        XU(), aU(UU)
      }))
    }
  },
  14034: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      importClientLoad: () => nU,
      loadWasmPlay: () => rU,
      loadWasmPlayAhead: () => TU,
      loadWasmPreviews: () => fU
    });
    var EU = aU(6952),
      cU = aU(3756),
      XU = aU(3241),
      dU = aU(8e3),
      HU = aU(6115),
      sU = aU(8034),
      hU = aU(14041),
      DU = aU(6728),
      vU = aU(31);
    let AU = null;

    function nU() {
      return Promise.all([aU.e(107), aU.e(123), aU.e(311), aU.e(153), aU.e(173), aU.e(124), aU.e(319), aU.e(308), aU.e(207), aU.e(318), aU.e(84)]).then((() => aU(45012)))
    }

    function MU() {
      return Promise.all([aU.e(104), aU.e(107), aU.e(123), aU.e(311), aU.e(166), aU.e(153), aU.e(173), aU.e(124), aU.e(319), aU.e(315), aU.e(308), aU.e(293), aU.e(207), aU.e(353), aU.e(339), aU.e(314), aU.e(325), aU.e(318), aU.e(127), aU.e(91)]).then((() => aU(45073)))
    }

    function KU() {
      Promise.all([aU.e(103), aU.e(102), aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(123), aU.e(315), aU.e(351), aU.e(352), aU.e(113), aU.e(339), aU.e(125), aU.e(310), aU.e(127), aU.e(65)]).then((() => aU(45317))).catch((() => {}))
    }
    let VU = null,
      bU = !1;

    function CU() {
      aU.e(355).then((() => aU(45379))).then((UU => {
        UU.loadIconPack()
      }), (UU => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", UU)
      }))
    }

    function rU() {
      return dU.b.cancelDownloadForJoin(), (0, HU.c)(), (0, cU.g)(), (0, sU.h)(), (0, XU.l)(), VU = null, (0, DU.k)() && (0, XU.z)(CU), (0, DU.h)() && (bU || (bU = !0, vU.n.subscribe("gameJoined", (() => {
        VU = null
      })), vU.n.subscribe("gamePlayable", (() => {
        VU = performance.now()
      }))), aU.e(54).then((() => aU(45386))).then((UU => {
        let {
          startJsHeapCutReport: pU
        } = UU;
        pU(VU)
      })).catch((UU => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", UU)
      }))), KU(), nU().then((UU => {
        let {
          startJoinLoad: pU
        } = UU;
        pU()
      }), (() => {})), AU ??= MU().then((UU => ((0, hU.f)("phase_chunk"), UU.startWasmPlay(), (0, hU.f)("phase_start"), UU.followPageUiPack((UU => {
        EU.d.showGamePack(UU)
      })), UU)), (UU => {
        throw AU = null, UU
      })), AU
    }

    function TU() {
      return KU(), aU.e(162).then((() => aU(45390))).catch((() => {})), MU().then((() => {
        (0, hU.f)("phase_chunk")
      }))
    }

    function fU() {
      return MU().then((UU => {
        UU.startWasmPreviews(), UU.prefetchWasmPreviews()
      }))
    }
  },
  14043: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      g: () => DU
    });
    var EU = aU(434),
      cU = aU(2526),
      XU = aU(7061),
      dU = aU(7508),
      HU = aU(2476);
    const sU = new WeakSet;

    function hU(UU) {
      return !0 !== UU.Fp && !(0, HU.b)(UU.error)
    }

    function DU(UU) {
      const pU = UU.asError(),
        {
          debugResult: aU
        } = pU;
      if (sU.has(aU) || !hU(aU)) return;
      sU.add(aU), console.log("Failed to join lobby:", pU.message);
      const HU = "timedOut" === aU.gameServerUnreachable;
      (0, cU.reportClientError)("matchmake_failed", pU.message, HU ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : EU.l[pU.code]);
      const {
        error: DU
      } = aU;
      if (DU instanceof XU.o && "default" !== DU.packSource) {
        const UU = (0, dU.h)("js", "game" === DU.packSource ? "game" : "page", (0, dU.j)(DU));
        (0, cU.reportClientError)("texture_pack", DU, UU)
      }
    }
  },
  14051: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => nU,
      c: () => hU,
      e: () => DU,
      f: () => AU,
      i: () => KU
    });
    var EU = aU(434),
      cU = aU(1584),
      XU = aU(2517);
    const dU = 5e3;

    function HU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const EU = Math.min(Math.max(UU * 2 ** pU, 2e3), 15e3);
      return Math.round(EU * (.75 + .5 * aU()))
    }

    function sU(UU) {
      return UU.code !== EU.l.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.Fp ? null : void 0 !== UU.debugResult.error ? (0, XU.d)(UU.debugResult.error) ? "unreachable" : null : UU.message === EU.p || UU.message === EU.k ? "noServer" : null
    }

    function hU(UU, pU) {
      return cU.c.errorWithCode(UU, EU.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== pU && Number.isFinite(pU) ? {
          retryAfterMs: pU
        } : {}
      })
    }

    function DU(UU) {
      return cU.c.errorWithCode(String(UU), EU.l.REQUEST_TO_MATCHMAKING, {
        error: UU,
        severity: "medium"
      })
    }
    const vU = new WeakSet;

    function AU(UU) {
      vU.add(UU)
    }
    class nU {
      constructor(UU, pU) {
        this.joinSignal = UU, this.onWaiting = pU, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, vU.has(UU) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const aU = HU(UU, null === pU ? this.restartWaits : this.transientWaits),
          EU = performance.now();
        let cU;
        return null === pU ? (this.deadline ??= EU + 18e4, cU = this.deadline) : (this.transientDeadline ??= pU + 6e4, cU = this.transientDeadline), EU + aU > cU ? "over" : (null === pU ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await MU(aU, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }

    function MU(UU, pU) {
      return pU.aborted ? Promise.resolve(!1) : new Promise((aU => {
        const EU = () => {
            clearTimeout(cU), aU(!1)
          },
          cU = setTimeout((() => {
            pU.removeEventListener("abort", EU), aU(!0)
          }), UU);
        pU.addEventListener("abort", EU, {
          once: !0
        })
      }))
    }
    async function KU(UU, pU, aU) {
      let EU = UU,
        XU = !1;
      for (;;) {
        var HU;
        if (!EU.result.isError()) return aU.placed(), EU;
        const UU = EU.result.asError(),
          {
            retryAfterMs: hU,
            ...DU
          } = UU.debugResult,
          vU = void 0 === hU ? sU(UU) : null;
        if (void 0 === hU && null === vU) return EU;
        const AU = await aU.waitToAskAgain(null !== hU && void 0 !== hU ? hU : dU, null === vU ? null : null !== (HU = EU.askedAt) && void 0 !== HU ? HU : EU.at);
        if ("left" === AU) return null;
        if ("over" === AU) {
          if (null !== vU && !XU) return EU;
          return {
            result: cU.c.errorWithCode(UU.message, UU.code, {
              ...DU,
              serverWaitEnded: !0
            }),
            at: EU.at,
            askedAt: EU.askedAt
          }
        }
        XU ||= null !== vU, EU = await pU("unreachable" === vU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);