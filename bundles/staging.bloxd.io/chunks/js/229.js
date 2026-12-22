export const id = 229;
export const ids = [228, 229];
export const modules = {
  12928: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      f: () => SI
    });
    var AI = eI(894),
      XI = eI(2166);
    class aI {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(II) || this.marks.set(II, LI)
      }
      markAnswer(II, LI) {
        this.mark("ahead" === II ? "phase_ahead_answered" : "phase_own_answered", LI.at);
        const eI = "ahead" === II ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === LI.askedAt || this.asks.has(eI) || this.asks.set(eI, {
          sentAtMs: LI.askedAt,
          readAtMs: LI.at
        })
      }
      arrivals() {
        return AI.X.flatMap((II => {
          const LI = this.asks.get(II),
            eI = void 0 === LI ? void 0 : (0, XI.i)(LI.sentAtMs, LI.readAtMs);
          return void 0 === eI ? [] : [
            [II, eI]
          ]
        }))
      }
      marked() {
        return AI.X.flatMap((II => {
          var LI;
          const eI = null !== (LI = this.marks.get(II)) && void 0 !== LI ? LI : KI.marks.get(II);
          return void 0 === eI ? [] : [
            [II, eI]
          ]
        }))
      }
    }
    const KI = new aI;

    function SI(II) {
      KI.mark(II)
    }
  },
  12939: (II, LI, eI) => {
    eI.d(LI, {
      d: () => GI,
      f: () => aI,
      i: () => SI,
      k: () => KI,
      m: () => fI
    });
    let AI = null,
      XI = 0;

    function aI(II, LI) {
      return `${LI}\n${null!==II&&void 0!==II?II:""}`
    }

    function KI(II) {
      null === II && XI++, AI = II
    }

    function SI() {
      return XI
    }

    function fI(II) {
      const LI = AI;
      return AI = null, null !== LI && LI.key === II ? LI.settled : null
    }

    function GI(II, LI, eI, AI) {
      let XI = !1;
      const aI = () => {
        null !== LI && !XI && AI() && (XI = !0, LI())
      };
      null !== LI && setTimeout(aI, 0), II.then((II => {
        aI(), eI(II)
      }))
    }
  },
  12922: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      importClientLoad: () => HI,
      loadWasmPlay: () => pI,
      loadWasmPlayAhead: () => zI,
      loadWasmPreviews: () => dI
    });
    var AI = eI(5982),
      XI = eI(3152),
      aI = eI(2958),
      KI = eI(7041),
      SI = eI(5083),
      fI = eI(7080),
      GI = eI(12928),
      uI = eI(5806),
      yI = eI(29);
    let TI = null;

    function HI() {
      return Promise.all([eI.e(104), eI.e(119), eI.e(303), eI.e(203), eI.e(168), eI.e(286), eI.e(310), eI.e(200), eI.e(309), eI.e(82)]).then((() => eI(43991)))
    }

    function vI() {
      return Promise.all([eI.e(101), eI.e(104), eI.e(119), eI.e(162), eI.e(303), eI.e(203), eI.e(168), eI.e(286), eI.e(310), eI.e(285), eI.e(200), eI.e(345), eI.e(331), eI.e(306), eI.e(317), eI.e(309), eI.e(346), eI.e(121), eI.e(89)]).then((() => eI(44041)))
    }

    function cI() {
      Promise.all([eI.e(100), eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(119), eI.e(343), eI.e(344), eI.e(109), eI.e(331), eI.e(311), eI.e(302), eI.e(121), eI.e(63)]).then((() => eI(44269))).catch((() => {}))
    }
    let JI = null,
      BI = !1;

    function hI() {
      eI.e(348).then((() => eI(44315))).then((II => {
        II.loadIconPack()
      }), (II => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", II)
      }))
    }

    function pI() {
      return KI.d.cancelDownloadForJoin(), (0, SI.b)(), (0, XI.e)(), (0, fI.c)(), (0, aI.g)(), JI = null, (0, uI.k)() && (0, aI.u)(hI), (0, uI.g)() && (BI || (BI = !0, yI.i.subscribe("gameJoined", (() => {
        JI = null
      })), yI.i.subscribe("gamePlayable", (() => {
        JI = performance.now()
      }))), eI.e(52).then((() => eI(44324))).then((II => {
        let {
          startJsHeapCutReport: LI
        } = II;
        LI(JI)
      })).catch((II => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", II)
      }))), cI(), HI().then((II => {
        let {
          startJoinLoad: LI
        } = II;
        LI()
      }), (() => {})), TI ??= vI().then((II => ((0, GI.f)("phase_chunk"), II.startWasmPlay(), (0, GI.f)("phase_start"), II.followPageUiPack((II => {
        AI.b.showGamePack(II)
      })), II)), (II => {
        throw TI = null, II
      })), TI
    }

    function zI() {
      return cI(), eI.e(157).then((() => eI(44331))).catch((() => {})), vI().then((() => {
        (0, GI.f)("phase_chunk")
      }))
    }

    function dI() {
      return vI().then((II => {
        II.startWasmPreviews(), II.prefetchWasmPreviews()
      }))
    }
  },
  12935: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI,
      h: () => uI
    });
    var AI = eI(707),
      XI = eI(2337),
      aI = eI(6086),
      KI = eI(6524),
      SI = eI(2290);
    const fI = new WeakSet;

    function GI(II) {
      return !0 !== II.VL && !(0, SI.d)(II.error)
    }

    function uI(II) {
      const LI = II.asError(),
        {
          debugResult: eI
        } = LI;
      if (fI.has(eI) || !GI(eI)) return;
      fI.add(eI), console.log("Failed to join lobby:", LI.message);
      const SI = "timedOut" === eI.gameServerUnreachable;
      (0, XI.reportClientError)("matchmake_failed", LI.message, SI ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : AI.o[LI.code]);
      const {
        error: uI
      } = eI;
      if (uI instanceof aI.n && "default" !== uI.packSource) {
        const II = (0, KI.h)("js", "game" === uI.packSource ? "game" : "page", (0, KI.j)(uI));
        (0, XI.reportClientError)("texture_pack", uI, II)
      }
    }
  },
  12943: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI,
      d: () => fI,
      g: () => GI,
      j: () => yI,
      m: () => HI
    });
    var AI = eI(707),
      XI = eI(1490),
      aI = eI(2331);
    const KI = 5e3;

    function SI(II) {
      return II.code !== AI.o.REQUEST_TO_MATCHMAKING || !0 === II.debugResult.VL ? null : void 0 !== II.debugResult.error ? (0, aI.b)(II.debugResult.error) ? "unreachable" : null : II.message === AI.r || II.message === AI.k ? "noServer" : null
    }

    function fI(II, LI) {
      return XI.c.errorWithCode(II, AI.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== LI && Number.isFinite(LI) ? {
          retryAfterMs: LI
        } : {}
      })
    }

    function GI(II) {
      return XI.c.errorWithCode(String(II), AI.o.REQUEST_TO_MATCHMAKING, {
        error: II,
        severity: "medium"
      })
    }
    const uI = new WeakSet;

    function yI(II) {
      uI.add(II)
    }
    class TI {
      constructor(II, LI) {
        this.joinSignal = II, this.onWaiting = LI, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, uI.has(II) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const eI = function(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const AI = Math.min(Math.max(II * 2 ** LI, 2e3), 15e3);
            return Math.round(AI * (.75 + .5 * eI()))
          }(II, null === LI ? this.restartWaits : this.transientWaits),
          AI = performance.now();
        let XI;
        return null === LI ? (this.deadline ??= AI + 18e4, XI = this.deadline) : (this.transientDeadline ??= LI + 6e4, XI = this.transientDeadline), AI + eI > XI ? "over" : (null === LI ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(II, LI) {
            if (LI.aborted) return Promise.resolve(!1);
            return new Promise((eI => {
              const AI = () => {
                  clearTimeout(XI), eI(!1)
                },
                XI = setTimeout((() => {
                  LI.removeEventListener("abort", AI), eI(!0)
                }), II);
              LI.addEventListener("abort", AI, {
                once: !0
              })
            }))
          }(eI, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function HI(II, LI, eI) {
      let AI = II,
        aI = !1;
      for (;;) {
        var fI;
        if (!AI.result.isError()) return eI.placed(), AI;
        const II = AI.result.asError(),
          {
            retryAfterMs: GI,
            ...uI
          } = II.debugResult,
          yI = void 0 === GI ? SI(II) : null;
        if (void 0 === GI && null === yI) return AI;
        const TI = await eI.waitToAskAgain(null !== GI && void 0 !== GI ? GI : KI, null === yI ? null : null !== (fI = AI.askedAt) && void 0 !== fI ? fI : AI.at);
        if ("left" === TI) return null;
        if ("over" === TI) {
          if (null !== yI && !aI) return AI;
          return {
            result: XI.c.errorWithCode(II.message, II.code, {
              ...uI,
              serverWaitEnded: !0
            }),
            at: AI.at,
            askedAt: AI.askedAt
          }
        }
        aI ||= null !== yI, AI = await LI("unreachable" === yI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);