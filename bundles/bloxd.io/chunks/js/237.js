export const id = 237;
export const ids = [236, 237];
export const modules = {
  14052: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      d: () => yC
    });
    var IC = zC(984),
      wC = zC(2300);
    class cC {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(CC) || this.marks.set(CC, FC)
      }
      markAnswer(CC, FC) {
        this.mark("ahead" === CC ? "phase_ahead_answered" : "phase_own_answered", FC.at);
        const zC = "ahead" === CC ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === FC.askedAt || this.asks.has(zC) || this.asks.set(zC, {
          sentAtMs: FC.askedAt,
          readAtMs: FC.at
        })
      }
      arrivals() {
        return IC.jb.flatMap((CC => {
          const FC = this.asks.get(CC),
            zC = void 0 === FC ? void 0 : (0, wC.d)(FC.sentAtMs, FC.readAtMs);
          return void 0 === zC ? [] : [
            [CC, zC]
          ]
        }))
      }
      marked() {
        return IC.jb.flatMap((CC => {
          var FC;
          const zC = null !== (FC = this.marks.get(CC)) && void 0 !== FC ? FC : gC.marks.get(CC);
          return void 0 === zC ? [] : [
            [CC, zC]
          ]
        }))
      }
    }
    const gC = new cC;

    function yC(CC) {
      gC.mark(CC)
    }
  },
  14061: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC,
      f: () => cC,
      i: () => yC,
      k: () => gC,
      n: () => kC
    });
    let IC = null,
      wC = 0;

    function cC(CC, FC) {
      return `${FC}\n${null!==CC&&void 0!==CC?CC:""}`
    }

    function gC(CC) {
      null === CC && wC++, IC = CC
    }

    function yC() {
      return wC
    }

    function kC(CC) {
      const FC = IC;
      return IC = null, null !== FC && FC.key === CC ? FC.settled : null
    }

    function GC(CC, FC, zC, IC) {
      let wC = !1;
      const cC = () => {
        null !== FC && !wC && IC() && (wC = !0, FC())
      };
      null !== FC && setTimeout(cC, 0), CC.then((CC => {
        cC(), zC(CC)
      }))
    }
  },
  14047: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      importClientLoad: () => MC,
      loadWasmPlay: () => UC,
      loadWasmPlayAhead: () => SC,
      loadWasmPreviews: () => PC
    });
    var IC = zC(6956),
      wC = zC(3785),
      cC = zC(3230),
      gC = zC(8009),
      yC = zC(6104),
      kC = zC(8027),
      GC = zC(14052),
      vC = zC(6734),
      pC = zC(37);
    let nC = null;

    function MC() {
      return Promise.all([zC.e(107), zC.e(123), zC.e(311), zC.e(153), zC.e(173), zC.e(124), zC.e(319), zC.e(308), zC.e(207), zC.e(318), zC.e(84)]).then((() => zC(44766)))
    }

    function NC() {
      return Promise.all([zC.e(104), zC.e(107), zC.e(123), zC.e(311), zC.e(166), zC.e(153), zC.e(173), zC.e(124), zC.e(319), zC.e(315), zC.e(308), zC.e(293), zC.e(207), zC.e(353), zC.e(339), zC.e(314), zC.e(325), zC.e(318), zC.e(127), zC.e(91)]).then((() => zC(44822)))
    }

    function iC() {
      Promise.all([zC.e(103), zC.e(102), zC.e(105), zC.e(104), zC.e(106), zC.e(101), zC.e(123), zC.e(315), zC.e(351), zC.e(352), zC.e(113), zC.e(339), zC.e(125), zC.e(310), zC.e(127), zC.e(65)]).then((() => zC(45075))).catch((() => {}))
    }
    let tC = null,
      JC = !1;

    function fC() {
      zC.e(355).then((() => zC(45141))).then((CC => {
        CC.loadIconPack()
      }), (CC => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", CC)
      }))
    }

    function UC() {
      return gC.e.cancelDownloadForJoin(), (0, yC.c)(), (0, wC.f)(), (0, kC.g)(), (0, cC.k)(), tC = null, (0, vC.f)() && (0, cC.u)(fC), (0, vC.e)() && (JC || (JC = !0, pC.k.subscribe("gameJoined", (() => {
        tC = null
      })), pC.k.subscribe("gamePlayable", (() => {
        tC = performance.now()
      }))), zC.e(54).then((() => zC(45145))).then((CC => {
        let {
          startJsHeapCutReport: FC
        } = CC;
        FC(tC)
      })).catch((CC => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", CC)
      }))), iC(), MC().then((CC => {
        let {
          startJoinLoad: FC
        } = CC;
        FC()
      }), (() => {})), nC ??= NC().then((CC => ((0, GC.d)("phase_chunk"), CC.startWasmPlay(), (0, GC.d)("phase_start"), CC.followPageUiPack((CC => {
        IC.c.showGamePack(CC)
      })), CC)), (CC => {
        throw nC = null, CC
      })), nC
    }

    function SC() {
      return iC(), zC.e(162).then((() => zC(45152))).catch((() => {})), NC().then((() => {
        (0, GC.d)("phase_chunk")
      }))
    }

    function PC() {
      return NC().then((CC => {
        CC.startWasmPreviews(), CC.prefetchWasmPreviews()
      }))
    }
  },
  14056: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      g: () => vC
    });
    var IC = zC(453),
      wC = zC(2511),
      cC = zC(7059),
      gC = zC(7516),
      yC = zC(2467);
    const kC = new WeakSet;

    function GC(CC) {
      return !0 !== CC.EF && !(0, yC.b)(CC.error)
    }

    function vC(CC) {
      const FC = CC.asError(),
        {
          debugResult: zC
        } = FC;
      if (kC.has(zC) || !GC(zC)) return;
      kC.add(zC), console.log("Failed to join lobby:", FC.message);
      const yC = "timedOut" === zC.gameServerUnreachable;
      (0, wC.reportClientError)("matchmake_failed", FC.message, yC ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : IC.l[FC.code]);
      const {
        error: vC
      } = zC;
      if (vC instanceof cC.k && "default" !== vC.packSource) {
        const CC = (0, gC.h)("js", "game" === vC.packSource ? "game" : "page", (0, gC.k)(vC));
        (0, wC.reportClientError)("texture_pack", vC, CC)
      }
    }
  },
  14063: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => MC,
      e: () => GC,
      h: () => vC,
      k: () => nC,
      m: () => iC
    });
    var IC = zC(453),
      wC = zC(1574),
      cC = zC(2506);
    const gC = 5e3;

    function yC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const IC = Math.min(Math.max(CC * 2 ** FC, 2e3), 15e3);
      return Math.round(IC * (.75 + .5 * zC()))
    }

    function kC(CC) {
      return CC.code !== IC.l.REQUEST_TO_MATCHMAKING || !0 === CC.debugResult.EF ? null : void 0 !== CC.debugResult.error ? (0, cC.g)(CC.debugResult.error) ? "unreachable" : null : CC.message === IC.o || CC.message === IC.j ? "noServer" : null
    }

    function GC(CC, FC) {
      return wC.b.errorWithCode(CC, IC.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== FC && Number.isFinite(FC) ? {
          retryAfterMs: FC
        } : {}
      })
    }

    function vC(CC) {
      return wC.b.errorWithCode(String(CC), IC.l.REQUEST_TO_MATCHMAKING, {
        error: CC,
        severity: "medium"
      })
    }
    const pC = new WeakSet;

    function nC(CC) {
      pC.add(CC)
    }
    class MC {
      constructor(CC, FC) {
        this.joinSignal = CC, this.onWaiting = FC, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, pC.has(CC) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const zC = yC(CC, null === FC ? this.restartWaits : this.transientWaits),
          IC = performance.now();
        let wC;
        return null === FC ? (this.deadline ??= IC + 18e4, wC = this.deadline) : (this.transientDeadline ??= FC + 6e4, wC = this.transientDeadline), IC + zC > wC ? "over" : (null === FC ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await NC(zC, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }

    function NC(CC, FC) {
      return FC.aborted ? Promise.resolve(!1) : new Promise((zC => {
        const IC = () => {
            clearTimeout(wC), zC(!1)
          },
          wC = setTimeout((() => {
            FC.removeEventListener("abort", IC), zC(!0)
          }), CC);
        FC.addEventListener("abort", IC, {
          once: !0
        })
      }))
    }
    async function iC(CC, FC, zC) {
      let IC = CC,
        cC = !1;
      for (;;) {
        var yC;
        if (!IC.result.isError()) return zC.placed(), IC;
        const CC = IC.result.asError(),
          {
            retryAfterMs: GC,
            ...vC
          } = CC.debugResult,
          pC = void 0 === GC ? kC(CC) : null;
        if (void 0 === GC && null === pC) return IC;
        const nC = await zC.waitToAskAgain(null !== GC && void 0 !== GC ? GC : gC, null === pC ? null : null !== (yC = IC.askedAt) && void 0 !== yC ? yC : IC.at);
        if ("left" === nC) return null;
        if ("over" === nC) {
          if (null !== pC && !cC) return IC;
          return {
            result: wC.b.errorWithCode(CC.message, CC.code, {
              ...vC,
              serverWaitEnded: !0
            }),
            at: IC.at,
            askedAt: IC.askedAt
          }
        }
        cC ||= null !== pC, IC = await FC("unreachable" === pC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);