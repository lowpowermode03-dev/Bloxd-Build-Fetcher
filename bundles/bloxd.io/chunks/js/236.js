export const id = 236;
export const ids = [235, 236];
export const modules = {
  13733: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      f: () => gm
    });
    var am = Qm(896),
      Xm = Qm(2255);
    class Om {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(mm) || this.marks.set(mm, xm)
      }
      markAnswer(mm, xm) {
        this.mark("ahead" === mm ? "phase_ahead_answered" : "phase_own_answered", xm.at);
        const Qm = "ahead" === mm ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === xm.askedAt || this.asks.has(Qm) || this.asks.set(Qm, {
          sentAtMs: xm.askedAt,
          readAtMs: xm.at
        })
      }
      arrivals() {
        return am.pb.flatMap((mm => {
          const xm = this.asks.get(mm),
            Qm = void 0 === xm ? void 0 : (0, Xm.f)(xm.sentAtMs, xm.readAtMs);
          return void 0 === Qm ? [] : [
            [mm, Qm]
          ]
        }))
      }
      marked() {
        return am.pb.flatMap((mm => {
          var xm;
          const Qm = null !== (xm = this.marks.get(mm)) && void 0 !== xm ? xm : nm.marks.get(mm);
          return void 0 === Qm ? [] : [
            [mm, Qm]
          ]
        }))
      }
    }
    const nm = new Om;

    function gm(mm) {
      nm.mark(mm)
    }
  },
  13740: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm,
      g: () => Om,
      j: () => gm,
      n: () => nm,
      q: () => Ym
    });
    let am = null,
      Xm = 0;

    function Om(mm, xm) {
      return `${xm}\n${null!==mm&&void 0!==mm?mm:""}`
    }

    function nm(mm) {
      null === mm && Xm++, am = mm
    }

    function gm() {
      return Xm
    }

    function Ym(mm) {
      const xm = am;
      return am = null, null !== xm && xm.key === mm ? xm.settled : null
    }

    function cm(mm, xm, Qm, am) {
      let Xm = !1;
      const Om = () => {
        null !== xm && !Xm && am() && (Xm = !0, xm())
      };
      null !== xm && setTimeout(Om, 0), mm.then((mm => {
        Om(), Qm(mm)
      }))
    }
  },
  13729: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      importClientLoad: () => Fm,
      loadWasmPlay: () => tm,
      loadWasmPlayAhead: () => Jm,
      loadWasmPreviews: () => Am
    });
    var am = Qm(6803),
      Xm = Qm(3720),
      Om = Qm(3132),
      nm = Qm(7852),
      gm = Qm(6055),
      Ym = Qm(7876),
      cm = Qm(13733),
      Km = Qm(6610),
      ym = Qm(23);
    let em = null;

    function Fm() {
      return Promise.all([Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(173), Qm.e(124), Qm.e(318), Qm.e(307), Qm.e(206), Qm.e(317), Qm.e(84)]).then((() => Qm(44473)))
    }

    function bm() {
      return Promise.all([Qm.e(104), Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(167), Qm.e(153), Qm.e(173), Qm.e(124), Qm.e(318), Qm.e(314), Qm.e(307), Qm.e(292), Qm.e(206), Qm.e(351), Qm.e(337), Qm.e(313), Qm.e(324), Qm.e(317), Qm.e(127), Qm.e(91)]).then((() => Qm(44515)))
    }

    function Vm() {
      Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(123), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(337), Qm.e(125), Qm.e(309), Qm.e(127), Qm.e(65)]).then((() => Qm(44744))).catch((() => {}))
    }
    let Dm = null,
      um = !1;

    function Pm() {
      Qm.e(353).then((() => Qm(44795))).then((mm => {
        mm.loadIconPack()
      }), (mm => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", mm)
      }))
    }

    function tm() {
      return nm.e.cancelDownloadForJoin(), (0, gm.b)(), (0, Xm.e)(), (0, Ym.f)(), (0, Om.h)(), Dm = null, (0, Km.l)() && (0, Om.v)(Pm), (0, Km.h)() && (um || (um = !0, ym.k.subscribe("gameJoined", (() => {
        Dm = null
      })), ym.k.subscribe("gamePlayable", (() => {
        Dm = performance.now()
      }))), Qm.e(54).then((() => Qm(44797))).then((mm => {
        let {
          startJsHeapCutReport: xm
        } = mm;
        xm(Dm)
      })).catch((mm => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", mm)
      }))), Vm(), Fm().then((mm => {
        let {
          startJoinLoad: xm
        } = mm;
        xm()
      }), (() => {})), em ??= bm().then((mm => ((0, cm.f)("phase_chunk"), mm.startWasmPlay(), (0, cm.f)("phase_start"), mm.followPageUiPack((mm => {
        am.b.showGamePack(mm)
      })), mm)), (mm => {
        throw em = null, mm
      })), em
    }

    function Jm() {
      return Vm(), Qm.e(162).then((() => Qm(44803))).catch((() => {})), bm().then((() => {
        (0, cm.f)("phase_chunk")
      }))
    }

    function Am() {
      return bm().then((mm => {
        mm.startWasmPreviews(), mm.prefetchWasmPreviews()
      }))
    }
  },
  13736: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm,
      h: () => Km
    });
    var am = Qm(433),
      Xm = Qm(2469),
      Om = Qm(6919),
      nm = Qm(7361),
      gm = Qm(2397);
    const Ym = new WeakSet;

    function cm(mm) {
      return !0 !== mm.bQ && !(0, gm.d)(mm.error)
    }

    function Km(mm) {
      const xm = mm.asError(),
        {
          debugResult: Qm
        } = xm;
      if (Ym.has(Qm) || !cm(Qm)) return;
      Ym.add(Qm), console.log("Failed to join lobby:", xm.message);
      const gm = "timedOut" === Qm.gameServerUnreachable;
      (0, Xm.reportClientError)("matchmake_failed", xm.message, gm ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : am.k[xm.code]);
      const {
        error: Km
      } = Qm;
      if (Km instanceof Om.r && "default" !== Km.packSource) {
        const mm = (0, nm.e)("js", "game" === Km.packSource ? "game" : "page", (0, nm.i)(Km));
        (0, Xm.reportClientError)("texture_pack", Km, mm)
      }
    }
  },
  13742: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      f: () => Ym,
      g: () => cm,
      k: () => ym,
      l: () => Fm
    });
    var am = Qm(433),
      Xm = Qm(1497),
      Om = Qm(2466);
    const nm = 5e3;

    function gm(mm) {
      return mm.code !== am.k.REQUEST_TO_MATCHMAKING || !0 === mm.debugResult.bQ ? null : void 0 !== mm.debugResult.error ? (0, Om.f)(mm.debugResult.error) ? "unreachable" : null : mm.message === am.m || mm.message === am.j ? "noServer" : null
    }

    function Ym(mm, xm) {
      return Xm.b.errorWithCode(mm, am.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== xm && Number.isFinite(xm) ? {
          retryAfterMs: xm
        } : {}
      })
    }

    function cm(mm) {
      return Xm.b.errorWithCode(String(mm), am.k.REQUEST_TO_MATCHMAKING, {
        error: mm,
        severity: "medium"
      })
    }
    const Km = new WeakSet;

    function ym(mm) {
      Km.add(mm)
    }
    class em {
      constructor(mm, xm) {
        this.joinSignal = mm, this.onWaiting = xm, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Km.has(mm) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Qm = function(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const am = Math.min(Math.max(mm * 2 ** xm, 2e3), 15e3);
            return Math.round(am * (.75 + .5 * Qm()))
          }(mm, null === xm ? this.restartWaits : this.transientWaits),
          am = performance.now();
        let Xm;
        return null === xm ? (this.deadline ??= am + 18e4, Xm = this.deadline) : (this.transientDeadline ??= xm + 6e4, Xm = this.transientDeadline), am + Qm > Xm ? "over" : (null === xm ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(mm, xm) {
            if (xm.aborted) return Promise.resolve(!1);
            return new Promise((Qm => {
              const am = () => {
                  clearTimeout(Xm), Qm(!1)
                },
                Xm = setTimeout((() => {
                  xm.removeEventListener("abort", am), Qm(!0)
                }), mm);
              xm.addEventListener("abort", am, {
                once: !0
              })
            }))
          }(Qm, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Fm(mm, xm, Qm) {
      let am = mm,
        Om = !1;
      for (;;) {
        var Ym;
        if (!am.result.isError()) return Qm.placed(), am;
        const mm = am.result.asError(),
          {
            retryAfterMs: cm,
            ...Km
          } = mm.debugResult,
          ym = void 0 === cm ? gm(mm) : null;
        if (void 0 === cm && null === ym) return am;
        const em = await Qm.waitToAskAgain(null !== cm && void 0 !== cm ? cm : nm, null === ym ? null : null !== (Ym = am.askedAt) && void 0 !== Ym ? Ym : am.at);
        if ("left" === em) return null;
        if ("over" === em) {
          if (null !== ym && !Om) return am;
          return {
            result: Xm.b.errorWithCode(mm.message, mm.code, {
              ...Km,
              serverWaitEnded: !0
            }),
            at: am.at,
            askedAt: am.askedAt
          }
        }
        Om ||= null !== ym, am = await xm("unreachable" === ym)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);