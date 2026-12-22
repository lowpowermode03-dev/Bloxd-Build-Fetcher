export const id = 229;
export const ids = [228, 229];
export const modules = {
  13101: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      g: () => pF
    });
    var EF = yF(865),
      VF = yF(2248);
    class UF {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(FF) || this.marks.set(FF, LF)
      }
      markAnswer(FF, LF) {
        this.mark("ahead" === FF ? "phase_ahead_answered" : "phase_own_answered", LF.at);
        const yF = "ahead" === FF ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === LF.askedAt || this.asks.has(yF) || this.asks.set(yF, {
          sentAtMs: LF.askedAt,
          readAtMs: LF.at
        })
      }
      arrivals() {
        return EF.Y.flatMap((FF => {
          const LF = this.asks.get(FF),
            yF = void 0 === LF ? void 0 : (0, VF.f)(LF.sentAtMs, LF.readAtMs);
          return void 0 === yF ? [] : [
            [FF, yF]
          ]
        }))
      }
      marked() {
        return EF.Y.flatMap((FF => {
          var LF;
          const yF = null !== (LF = this.marks.get(FF)) && void 0 !== LF ? LF : ZF.marks.get(FF);
          return void 0 === yF ? [] : [
            [FF, yF]
          ]
        }))
      }
    }
    const ZF = new UF;

    function pF(FF) {
      ZF.mark(FF)
    }
  },
  13113: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      d: () => UF,
      e: () => pF,
      i: () => ZF,
      k: () => uF
    });
    let EF = null,
      VF = 0;

    function UF(FF, LF) {
      return `${LF}\n${null!==FF&&void 0!==FF?FF:""}`
    }

    function ZF(FF) {
      null === FF && VF++, EF = FF
    }

    function pF() {
      return VF
    }

    function uF(FF) {
      const LF = EF;
      return EF = null, null !== LF && LF.key === FF ? LF.settled : null
    }

    function HF(FF, LF, yF, EF) {
      let VF = !1;
      const UF = () => {
        null !== LF && !VF && EF() && (VF = !0, LF())
      };
      null !== LF && setTimeout(UF, 0), FF.then((FF => {
        UF(), yF(FF)
      }))
    }
  },
  13093: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      importClientLoad: () => CF,
      loadWasmPlay: () => QF,
      loadWasmPlayAhead: () => MF,
      loadWasmPreviews: () => wF
    });
    var EF = yF(6148),
      VF = yF(3245),
      UF = yF(3014),
      ZF = yF(7180),
      pF = yF(5181),
      uF = yF(7217),
      HF = yF(13101),
      NF = yF(5953),
      rF = yF(22);
    let AF = null;

    function CF() {
      return Promise.all([yF.e(104), yF.e(119), yF.e(303), yF.e(203), yF.e(168), yF.e(286), yF.e(310), yF.e(200), yF.e(309), yF.e(82)]).then((() => yF(44129)))
    }

    function JF() {
      return Promise.all([yF.e(101), yF.e(104), yF.e(119), yF.e(162), yF.e(303), yF.e(203), yF.e(168), yF.e(286), yF.e(310), yF.e(285), yF.e(200), yF.e(345), yF.e(331), yF.e(306), yF.e(317), yF.e(309), yF.e(346), yF.e(121), yF.e(89)]).then((() => yF(44186)))
    }

    function GF() {
      Promise.all([yF.e(100), yF.e(102), yF.e(101), yF.e(103), yF.e(99), yF.e(119), yF.e(343), yF.e(344), yF.e(109), yF.e(331), yF.e(311), yF.e(302), yF.e(121), yF.e(63)]).then((() => yF(44397))).catch((() => {}))
    }
    let eF = null,
      bF = !1;

    function vF() {
      yF.e(348).then((() => yF(44461))).then((FF => {
        FF.loadIconPack()
      }), (FF => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", FF)
      }))
    }

    function QF() {
      return ZF.e.cancelDownloadForJoin(), (0, pF.c)(), (0, VF.d)(), (0, uF.e)(), (0, UF.l)(), eF = null, (0, NF.m)() && (0, UF.v)(vF), (0, NF.j)() && (bF || (bF = !0, rF.j.subscribe("gameJoined", (() => {
        eF = null
      })), rF.j.subscribe("gamePlayable", (() => {
        eF = performance.now()
      }))), yF.e(52).then((() => yF(44469))).then((FF => {
        let {
          startJsHeapCutReport: LF
        } = FF;
        LF(eF)
      })).catch((FF => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", FF)
      }))), GF(), CF().then((FF => {
        let {
          startJoinLoad: LF
        } = FF;
        LF()
      }), (() => {})), AF ??= JF().then((FF => ((0, HF.g)("phase_chunk"), FF.startWasmPlay(), (0, HF.g)("phase_start"), FF.followPageUiPack((FF => {
        EF.d.showGamePack(FF)
      })), FF)), (FF => {
        throw AF = null, FF
      })), AF
    }

    function MF() {
      return GF(), yF.e(157).then((() => yF(44473))).catch((() => {})), JF().then((() => {
        (0, HF.g)("phase_chunk")
      }))
    }

    function wF() {
      return JF().then((FF => {
        FF.startWasmPreviews(), FF.prefetchWasmPreviews()
      }))
    }
  },
  13106: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => HF,
      f: () => NF
    });
    var EF = yF(683),
      VF = yF(2426),
      UF = yF(6256),
      ZF = yF(6657),
      pF = yF(2376);
    const uF = new WeakSet;

    function HF(FF) {
      return !0 !== FF.hL && !(0, pF.b)(FF.error)
    }

    function NF(FF) {
      const LF = FF.asError(),
        {
          debugResult: yF
        } = LF;
      if (uF.has(yF) || !HF(yF)) return;
      uF.add(yF), console.log("Failed to join lobby:", LF.message);
      const pF = "timedOut" === yF.gameServerUnreachable;
      (0, VF.reportClientError)("matchmake_failed", LF.message, pF ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : EF.q[LF.code]);
      const {
        error: NF
      } = yF;
      if (NF instanceof UF.q && "default" !== NF.packSource) {
        const FF = (0, ZF.e)("js", "game" === NF.packSource ? "game" : "page", (0, ZF.h)(NF));
        (0, VF.reportClientError)("texture_pack", NF, FF)
      }
    }
  },
  13116: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => AF,
      g: () => uF,
      j: () => HF,
      n: () => rF,
      q: () => CF
    });
    var EF = yF(683),
      VF = yF(1512),
      UF = yF(2419);
    const ZF = 5e3;

    function pF(FF) {
      return FF.code !== EF.q.REQUEST_TO_MATCHMAKING || !0 === FF.debugResult.hL ? null : void 0 !== FF.debugResult.error ? (0, UF.e)(FF.debugResult.error) ? "unreachable" : null : FF.message === EF.s || FF.message === EF.m ? "noServer" : null
    }

    function uF(FF, LF) {
      return VF.d.errorWithCode(FF, EF.q.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== LF && Number.isFinite(LF) ? {
          retryAfterMs: LF
        } : {}
      })
    }

    function HF(FF) {
      return VF.d.errorWithCode(String(FF), EF.q.REQUEST_TO_MATCHMAKING, {
        error: FF,
        severity: "medium"
      })
    }
    const NF = new WeakSet;

    function rF(FF) {
      NF.add(FF)
    }
    class AF {
      constructor(FF, LF) {
        this.joinSignal = FF, this.onWaiting = LF, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, NF.has(FF) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const yF = function(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const EF = Math.min(Math.max(FF * 2 ** LF, 2e3), 15e3);
            return Math.round(EF * (.75 + .5 * yF()))
          }(FF, null === LF ? this.restartWaits : this.transientWaits),
          EF = performance.now();
        let VF;
        return null === LF ? (this.deadline ??= EF + 18e4, VF = this.deadline) : (this.transientDeadline ??= LF + 6e4, VF = this.transientDeadline), EF + yF > VF ? "over" : (null === LF ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(FF, LF) {
            if (LF.aborted) return Promise.resolve(!1);
            return new Promise((yF => {
              const EF = () => {
                  clearTimeout(VF), yF(!1)
                },
                VF = setTimeout((() => {
                  LF.removeEventListener("abort", EF), yF(!0)
                }), FF);
              LF.addEventListener("abort", EF, {
                once: !0
              })
            }))
          }(yF, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function CF(FF, LF, yF) {
      let EF = FF,
        UF = !1;
      for (;;) {
        var uF;
        if (!EF.result.isError()) return yF.placed(), EF;
        const FF = EF.result.asError(),
          {
            retryAfterMs: HF,
            ...NF
          } = FF.debugResult,
          rF = void 0 === HF ? pF(FF) : null;
        if (void 0 === HF && null === rF) return EF;
        const AF = await yF.waitToAskAgain(null !== HF && void 0 !== HF ? HF : ZF, null === rF ? null : null !== (uF = EF.askedAt) && void 0 !== uF ? uF : EF.at);
        if ("left" === AF) return null;
        if ("over" === AF) {
          if (null !== rF && !UF) return EF;
          return {
            result: VF.d.errorWithCode(FF.message, FF.code, {
              ...NF,
              serverWaitEnded: !0
            }),
            at: EF.at,
            askedAt: EF.askedAt
          }
        }
        UF ||= null !== rF, EF = await LF("unreachable" === rF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);