export const id = 236;
export const ids = [235, 236];
export const modules = {
  13874: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      h: () => vD
    });
    var cD = aD(875),
      mD = aD(2326);
    class kD {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(DD) || this.marks.set(DD, ED)
      }
      markAnswer(DD, ED) {
        this.mark("ahead" === DD ? "phase_ahead_answered" : "phase_own_answered", ED.at);
        const aD = "ahead" === DD ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === ED.askedAt || this.asks.has(aD) || this.asks.set(aD, {
          sentAtMs: ED.askedAt,
          readAtMs: ED.at
        })
      }
      arrivals() {
        return cD.ub.flatMap((DD => {
          const ED = this.asks.get(DD),
            aD = void 0 === ED ? void 0 : (0, mD.h)(ED.sentAtMs, ED.readAtMs);
          return void 0 === aD ? [] : [
            [DD, aD]
          ]
        }))
      }
      marked() {
        return cD.ub.flatMap((DD => {
          var ED;
          const aD = null !== (ED = this.marks.get(DD)) && void 0 !== ED ? ED : TD.marks.get(DD);
          return void 0 === aD ? [] : [
            [DD, aD]
          ]
        }))
      }
    }
    const TD = new kD;

    function vD(DD) {
      TD.mark(DD)
    }
  },
  13879: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => sD,
      e: () => kD,
      g: () => vD,
      h: () => TD,
      k: () => nD
    });
    let cD = null,
      mD = 0;

    function kD(DD, ED) {
      return `${ED}\n${null!==DD&&void 0!==DD?DD:""}`
    }

    function TD(DD) {
      null === DD && mD++, cD = DD
    }

    function vD() {
      return mD
    }

    function nD(DD) {
      const ED = cD;
      return cD = null, null !== ED && ED.key === DD ? ED.settled : null
    }

    function sD(DD, ED, aD, cD) {
      let mD = !1;
      const kD = () => {
        null !== ED && !mD && cD() && (mD = !0, ED())
      };
      null !== ED && setTimeout(kD, 0), DD.then((DD => {
        kD(), aD(DD)
      }))
    }
  },
  13866: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      importClientLoad: () => SD,
      loadWasmPlay: () => bD,
      loadWasmPlayAhead: () => WD,
      loadWasmPreviews: () => wD
    });
    var cD = aD(6820),
      mD = aD(3737),
      kD = aD(3186),
      TD = aD(7880),
      vD = aD(6015),
      nD = aD(7911),
      sD = aD(13874),
      ID = aD(6603),
      uD = aD(28);
    let yD = null;

    function SD() {
      return Promise.all([aD.e(107), aD.e(123), aD.e(310), aD.e(153), aD.e(173), aD.e(124), aD.e(318), aD.e(307), aD.e(206), aD.e(317), aD.e(84)]).then((() => aD(44858)))
    }

    function CD() {
      return Promise.all([aD.e(104), aD.e(107), aD.e(123), aD.e(310), aD.e(167), aD.e(153), aD.e(173), aD.e(124), aD.e(318), aD.e(314), aD.e(307), aD.e(292), aD.e(206), aD.e(351), aD.e(337), aD.e(313), aD.e(324), aD.e(317), aD.e(127), aD.e(91)]).then((() => aD(44924)))
    }

    function FD() {
      Promise.all([aD.e(103), aD.e(102), aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(123), aD.e(314), aD.e(349), aD.e(350), aD.e(112), aD.e(337), aD.e(125), aD.e(309), aD.e(127), aD.e(65)]).then((() => aD(45164))).catch((() => {}))
    }
    let jD = null,
      VD = !1;

    function eD() {
      aD.e(353).then((() => aD(45219))).then((DD => {
        DD.loadIconPack()
      }), (DD => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", DD)
      }))
    }

    function bD() {
      return TD.c.cancelDownloadForJoin(), (0, vD.d)(), (0, mD.e)(), (0, nD.g)(), (0, kD.j)(), jD = null, (0, ID.h)() && (0, kD.p)(eD), (0, ID.g)() && (VD || (VD = !0, uD.l.subscribe("gameJoined", (() => {
        jD = null
      })), uD.l.subscribe("gamePlayable", (() => {
        jD = performance.now()
      }))), aD.e(54).then((() => aD(45222))).then((DD => {
        let {
          startJsHeapCutReport: ED
        } = DD;
        ED(jD)
      })).catch((DD => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", DD)
      }))), FD(), SD().then((DD => {
        let {
          startJoinLoad: ED
        } = DD;
        ED()
      }), (() => {})), yD ??= CD().then((DD => ((0, sD.h)("phase_chunk"), DD.startWasmPlay(), (0, sD.h)("phase_start"), DD.followPageUiPack((DD => {
        cD.b.showGamePack(DD)
      })), DD)), (DD => {
        throw yD = null, DD
      })), yD
    }

    function WD() {
      return FD(), aD.e(162).then((() => aD(45230))).catch((() => {})), CD().then((() => {
        (0, sD.h)("phase_chunk")
      }))
    }

    function wD() {
      return CD().then((DD => {
        DD.startWasmPreviews(), DD.prefetchWasmPreviews()
      }))
    }
  },
  13876: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => sD,
      f: () => ID
    });
    var cD = aD(412),
      mD = aD(2536),
      kD = aD(6930),
      TD = aD(7436),
      vD = aD(2475);
    const nD = new WeakSet;

    function sD(DD) {
      return !0 !== DD.ka && !(0, vD.b)(DD.error)
    }

    function ID(DD) {
      const ED = DD.asError(),
        {
          debugResult: aD
        } = ED;
      if (nD.has(aD) || !sD(aD)) return;
      nD.add(aD), console.log("Failed to join lobby:", ED.message);
      const vD = "timedOut" === aD.gameServerUnreachable;
      (0, mD.reportClientError)("matchmake_failed", ED.message, vD ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : cD.p[ED.code]);
      const {
        error: ID
      } = aD;
      if (ID instanceof kD.k && "default" !== ID.packSource) {
        const DD = (0, TD.f)("js", "game" === ID.packSource ? "game" : "page", (0, TD.i)(ID));
        (0, mD.reportClientError)("texture_pack", ID, DD)
      }
    }
  },
  13881: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD,
      e: () => nD,
      h: () => sD,
      k: () => uD,
      n: () => SD
    });
    var cD = aD(412),
      mD = aD(1555),
      kD = aD(2529);
    const TD = 5e3;

    function vD(DD) {
      return DD.code !== cD.p.REQUEST_TO_MATCHMAKING || !0 === DD.debugResult.ka ? null : void 0 !== DD.debugResult.error ? (0, kD.h)(DD.debugResult.error) ? "unreachable" : null : DD.message === cD.s || DD.message === cD.m ? "noServer" : null
    }

    function nD(DD, ED) {
      return mD.c.errorWithCode(DD, cD.p.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== ED && Number.isFinite(ED) ? {
          retryAfterMs: ED
        } : {}
      })
    }

    function sD(DD) {
      return mD.c.errorWithCode(String(DD), cD.p.REQUEST_TO_MATCHMAKING, {
        error: DD,
        severity: "medium"
      })
    }
    const ID = new WeakSet;

    function uD(DD) {
      ID.add(DD)
    }
    class yD {
      constructor(DD, ED) {
        this.joinSignal = DD, this.onWaiting = ED, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, ID.has(DD) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const aD = function(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const cD = Math.min(Math.max(DD * 2 ** ED, 2e3), 15e3);
            return Math.round(cD * (.75 + .5 * aD()))
          }(DD, null === ED ? this.restartWaits : this.transientWaits),
          cD = performance.now();
        let mD;
        return null === ED ? (this.deadline ??= cD + 18e4, mD = this.deadline) : (this.transientDeadline ??= ED + 6e4, mD = this.transientDeadline), cD + aD > mD ? "over" : (null === ED ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(DD, ED) {
            if (ED.aborted) return Promise.resolve(!1);
            return new Promise((aD => {
              const cD = () => {
                  clearTimeout(mD), aD(!1)
                },
                mD = setTimeout((() => {
                  ED.removeEventListener("abort", cD), aD(!0)
                }), DD);
              ED.addEventListener("abort", cD, {
                once: !0
              })
            }))
          }(aD, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function SD(DD, ED, aD) {
      let cD = DD,
        kD = !1;
      for (;;) {
        var nD;
        if (!cD.result.isError()) return aD.placed(), cD;
        const DD = cD.result.asError(),
          {
            retryAfterMs: sD,
            ...ID
          } = DD.debugResult,
          uD = void 0 === sD ? vD(DD) : null;
        if (void 0 === sD && null === uD) return cD;
        const yD = await aD.waitToAskAgain(null !== sD && void 0 !== sD ? sD : TD, null === uD ? null : null !== (nD = cD.askedAt) && void 0 !== nD ? nD : cD.at);
        if ("left" === yD) return null;
        if ("over" === yD) {
          if (null !== uD && !kD) return cD;
          return {
            result: mD.c.errorWithCode(DD.message, DD.code, {
              ...ID,
              serverWaitEnded: !0
            }),
            at: cD.at,
            askedAt: cD.askedAt
          }
        }
        kD ||= null !== uD, cD = await ED("unreachable" === uD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);