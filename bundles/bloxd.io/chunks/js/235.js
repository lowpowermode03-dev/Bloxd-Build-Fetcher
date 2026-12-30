export const id = 235;
export const ids = [234, 235];
export const modules = {
  13851: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      e: () => Bm
    });
    var dm = Um(906),
      xm = Um(2271);
    class Am {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(mm) || this.marks.set(mm, Hm)
      }
      markAnswer(mm, Hm) {
        this.mark("ahead" === mm ? "phase_ahead_answered" : "phase_own_answered", Hm.at);
        const Um = "ahead" === mm ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Hm.askedAt || this.asks.has(Um) || this.asks.set(Um, {
          sentAtMs: Hm.askedAt,
          readAtMs: Hm.at
        })
      }
      arrivals() {
        return dm.hb.flatMap((mm => {
          const Hm = this.asks.get(mm),
            Um = void 0 === Hm ? void 0 : (0, xm.g)(Hm.sentAtMs, Hm.readAtMs);
          return void 0 === Um ? [] : [
            [mm, Um]
          ]
        }))
      }
      marked() {
        return dm.hb.flatMap((mm => {
          var Hm;
          const Um = null !== (Hm = this.marks.get(mm)) && void 0 !== Hm ? Hm : Dm.marks.get(mm);
          return void 0 === Um ? [] : [
            [mm, Um]
          ]
        }))
      }
    }
    const Dm = new Am;

    function Bm(mm) {
      Dm.mark(mm)
    }
  },
  13863: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm,
      f: () => Am,
      h: () => Bm,
      j: () => Dm,
      n: () => Pm
    });
    let dm = null,
      xm = 0;

    function Am(mm, Hm) {
      return `${Hm}\n${null!==mm&&void 0!==mm?mm:""}`
    }

    function Dm(mm) {
      null === mm && xm++, dm = mm
    }

    function Bm() {
      return xm
    }

    function Pm(mm) {
      const Hm = dm;
      return dm = null, null !== Hm && Hm.key === mm ? Hm.settled : null
    }

    function Lm(mm, Hm, Um, dm) {
      let xm = !1;
      const Am = () => {
        null !== Hm && !xm && dm() && (xm = !0, Hm())
      };
      null !== Hm && setTimeout(Am, 0), mm.then((mm => {
        Am(), Um(mm)
      }))
    }
  },
  13842: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      importClientLoad: () => am,
      loadWasmPlay: () => sm,
      loadWasmPlayAhead: () => pm,
      loadWasmPreviews: () => Mm
    });
    var dm = Um(6745),
      xm = Um(3705),
      Am = Um(3166),
      Dm = Um(7843),
      Bm = Um(5891),
      Pm = Um(7872),
      Lm = Um(13851),
      Fm = Um(6530),
      hm = Um(17);
    let bm = null;

    function am() {
      return Promise.all([Um.e(106), Um.e(122), Um.e(308), Um.e(152), Um.e(172), Um.e(123), Um.e(316), Um.e(305), Um.e(205), Um.e(315), Um.e(84)]).then((() => Um(44817)))
    }

    function km() {
      return Promise.all([Um.e(103), Um.e(106), Um.e(122), Um.e(308), Um.e(166), Um.e(152), Um.e(172), Um.e(123), Um.e(316), Um.e(305), Um.e(312), Um.e(290), Um.e(205), Um.e(349), Um.e(335), Um.e(311), Um.e(322), Um.e(315), Um.e(126), Um.e(91)]).then((() => Um(44875)))
    }

    function Rm() {
      Promise.all([Um.e(102), Um.e(104), Um.e(103), Um.e(105), Um.e(101), Um.e(122), Um.e(347), Um.e(348), Um.e(312), Um.e(111), Um.e(335), Um.e(124), Um.e(307), Um.e(126), Um.e(65)]).then((() => Um(45124))).catch((() => {}))
    }
    let lm = null,
      Im = !1;

    function Nm() {
      Um.e(351).then((() => Um(45182))).then((mm => {
        mm.loadIconPack()
      }), (mm => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", mm)
      }))
    }

    function sm() {
      return Dm.b.cancelDownloadForJoin(), (0, Bm.c)(), (0, xm.f)(), (0, Pm.e)(), (0, Am.i)(), lm = null, (0, Fm.j)() && (0, Am.C)(Nm), (0, Fm.i)() && (Im || (Im = !0, hm.l.subscribe("gameJoined", (() => {
        lm = null
      })), hm.l.subscribe("gamePlayable", (() => {
        lm = performance.now()
      }))), Um.e(54).then((() => Um(45186))).then((mm => {
        let {
          startJsHeapCutReport: Hm
        } = mm;
        Hm(lm)
      })).catch((mm => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", mm)
      }))), Rm(), am().then((mm => {
        let {
          startJoinLoad: Hm
        } = mm;
        Hm()
      }), (() => {})), bm ??= km().then((mm => ((0, Lm.e)("phase_chunk"), mm.startWasmPlay(), (0, Lm.e)("phase_start"), mm.followPageUiPack((mm => {
        dm.e.showGamePack(mm)
      })), mm)), (mm => {
        throw bm = null, mm
      })), bm
    }

    function pm() {
      return Rm(), Um.e(161).then((() => Um(45191))).catch((() => {})), km().then((() => {
        (0, Lm.e)("phase_chunk")
      }))
    }

    function Mm() {
      return km().then((mm => {
        mm.startWasmPreviews(), mm.prefetchWasmPreviews()
      }))
    }
  },
  13856: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm,
      f: () => Fm
    });
    var dm = Um(454),
      xm = Um(2483),
      Am = Um(6859),
      Dm = Um(7329),
      Bm = Um(2431);
    const Pm = new WeakSet;

    function Lm(mm) {
      return !0 !== mm.Pm && !(0, Bm.b)(mm.error)
    }

    function Fm(mm) {
      const Hm = mm.asError(),
        {
          debugResult: Um
        } = Hm;
      if (Pm.has(Um) || !Lm(Um)) return;
      Pm.add(Um), console.log("Failed to join lobby:", Hm.message);
      const Bm = "timedOut" === Um.gameServerUnreachable;
      (0, xm.reportClientError)("matchmake_failed", Hm.message, Bm ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : dm.n[Hm.code]);
      const {
        error: Fm
      } = Um;
      if (Fm instanceof Am.p && "default" !== Fm.packSource) {
        const mm = (0, Dm.d)("js", "game" === Fm.packSource ? "game" : "page", (0, Dm.h)(Fm));
        (0, xm.reportClientError)("texture_pack", Fm, mm)
      }
    }
  },
  13867: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      i: () => Pm,
      k: () => Lm,
      o: () => hm,
      p: () => am
    });
    var dm = Um(454),
      xm = Um(1506),
      Am = Um(2479);
    const Dm = 5e3;

    function Bm(mm) {
      return mm.code !== dm.n.REQUEST_TO_MATCHMAKING || !0 === mm.debugResult.Pm ? null : void 0 !== mm.debugResult.error ? (0, Am.e)(mm.debugResult.error) ? "unreachable" : null : mm.message === dm.o || mm.message === dm.j ? "noServer" : null
    }

    function Pm(mm, Hm) {
      return xm.e.errorWithCode(mm, dm.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Hm && Number.isFinite(Hm) ? {
          retryAfterMs: Hm
        } : {}
      })
    }

    function Lm(mm) {
      return xm.e.errorWithCode(String(mm), dm.n.REQUEST_TO_MATCHMAKING, {
        error: mm,
        severity: "medium"
      })
    }
    const Fm = new WeakSet;

    function hm(mm) {
      Fm.add(mm)
    }
    class bm {
      constructor(mm, Hm) {
        this.joinSignal = mm, this.onWaiting = Hm, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Fm.has(mm) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Um = function(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const dm = Math.min(Math.max(mm * 2 ** Hm, 2e3), 15e3);
            return Math.round(dm * (.75 + .5 * Um()))
          }(mm, null === Hm ? this.restartWaits : this.transientWaits),
          dm = performance.now();
        let xm;
        return null === Hm ? (this.deadline ??= dm + 18e4, xm = this.deadline) : (this.transientDeadline ??= Hm + 6e4, xm = this.transientDeadline), dm + Um > xm ? "over" : (null === Hm ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(mm, Hm) {
            if (Hm.aborted) return Promise.resolve(!1);
            return new Promise((Um => {
              const dm = () => {
                  clearTimeout(xm), Um(!1)
                },
                xm = setTimeout((() => {
                  Hm.removeEventListener("abort", dm), Um(!0)
                }), mm);
              Hm.addEventListener("abort", dm, {
                once: !0
              })
            }))
          }(Um, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function am(mm, Hm, Um) {
      let dm = mm,
        Am = !1;
      for (;;) {
        var Pm;
        if (!dm.result.isError()) return Um.placed(), dm;
        const mm = dm.result.asError(),
          {
            retryAfterMs: Lm,
            ...Fm
          } = mm.debugResult,
          hm = void 0 === Lm ? Bm(mm) : null;
        if (void 0 === Lm && null === hm) return dm;
        const bm = await Um.waitToAskAgain(null !== Lm && void 0 !== Lm ? Lm : Dm, null === hm ? null : null !== (Pm = dm.askedAt) && void 0 !== Pm ? Pm : dm.at);
        if ("left" === bm) return null;
        if ("over" === bm) {
          if (null !== hm && !Am) return dm;
          return {
            result: xm.e.errorWithCode(mm.message, mm.code, {
              ...Fm,
              serverWaitEnded: !0
            }),
            at: dm.at,
            askedAt: dm.askedAt
          }
        }
        Am ||= null !== hm, dm = await Hm("unreachable" === hm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);