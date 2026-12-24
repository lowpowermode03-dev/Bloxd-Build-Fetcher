export const id = 232;
export const ids = [231, 232];
export const modules = {
  13444: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      f: () => li
    });
    var ei = Ui(910),
      Ri = Ui(2260);
    class Wi {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ii) || this.marks.set(ii, ui)
      }
      markAnswer(ii, ui) {
        this.mark("ahead" === ii ? "phase_ahead_answered" : "phase_own_answered", ui.at);
        const Ui = "ahead" === ii ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === ui.askedAt || this.asks.has(Ui) || this.asks.set(Ui, {
          sentAtMs: ui.askedAt,
          readAtMs: ui.at
        })
      }
      arrivals() {
        return ei.eb.flatMap((ii => {
          const ui = this.asks.get(ii),
            Ui = void 0 === ui ? void 0 : (0, Ri.f)(ui.sentAtMs, ui.readAtMs);
          return void 0 === Ui ? [] : [
            [ii, Ui]
          ]
        }))
      }
      marked() {
        return ei.eb.flatMap((ii => {
          var ui;
          const Ui = null !== (ui = this.marks.get(ii)) && void 0 !== ui ? ui : mi.marks.get(ii);
          return void 0 === Ui ? [] : [
            [ii, Ui]
          ]
        }))
      }
    }
    const mi = new Wi;

    function li(ii) {
      mi.mark(ii)
    }
  },
  13458: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii,
      h: () => Wi,
      l: () => li,
      m: () => mi,
      o: () => Gi
    });
    let ei = null,
      Ri = 0;

    function Wi(ii, ui) {
      return `${ui}\n${null!==ii&&void 0!==ii?ii:""}`
    }

    function mi(ii) {
      null === ii && Ri++, ei = ii
    }

    function li() {
      return Ri
    }

    function Gi(ii) {
      const ui = ei;
      return ei = null, null !== ui && ui.key === ii ? ui.settled : null
    }

    function Ii(ii, ui, Ui, ei) {
      let Ri = !1;
      const Wi = () => {
        null !== ui && !Ri && ei() && (Ri = !0, ui())
      };
      null !== ui && setTimeout(Wi, 0), ii.then((ii => {
        Wi(), Ui(ii)
      }))
    }
  },
  13439: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      importClientLoad: () => Di,
      loadWasmPlay: () => di,
      loadWasmPlayAhead: () => si,
      loadWasmPreviews: () => Oi
    });
    var ei = Ui(6464),
      Ri = Ui(3252),
      Wi = Ui(3045),
      mi = Ui(7473),
      li = Ui(5526),
      Gi = Ui(7513),
      Ii = Ui(13444),
      vi = Ui(6264),
      Si = Ui(31);
    let Pi = null;

    function Di() {
      return Promise.all([Ui.e(105), Ui.e(121), Ui.e(303), Ui.e(206), Ui.e(172), Ui.e(123), Ui.e(311), Ui.e(312), Ui.e(203), Ui.e(310), Ui.e(83)]).then((() => Ui(44004)))
    }

    function Zi() {
      return Promise.all([Ui.e(102), Ui.e(105), Ui.e(166), Ui.e(121), Ui.e(303), Ui.e(206), Ui.e(172), Ui.e(123), Ui.e(311), Ui.e(312), Ui.e(307), Ui.e(287), Ui.e(203), Ui.e(346), Ui.e(332), Ui.e(306), Ui.e(318), Ui.e(310), Ui.e(347), Ui.e(125), Ui.e(90)]).then((() => Ui(44063)))
    }

    function Xi() {
      Promise.all([Ui.e(101), Ui.e(103), Ui.e(102), Ui.e(104), Ui.e(100), Ui.e(121), Ui.e(344), Ui.e(345), Ui.e(307), Ui.e(110), Ui.e(332), Ui.e(124), Ui.e(302), Ui.e(125), Ui.e(64)]).then((() => Ui(44272))).catch((() => {}))
    }
    let Qi = null,
      zi = !1;

    function Yi() {
      Ui.e(349).then((() => Ui(44327))).then((ii => {
        ii.loadIconPack()
      }), (ii => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", ii)
      }))
    }

    function di() {
      return mi.c.cancelDownloadForJoin(), (0, li.e)(), (0, Ri.f)(), (0, Gi.g)(), (0, Wi.k)(), Qi = null, (0, vi.o)() && (0, Wi.y)(Yi), (0, vi.l)() && (zi || (zi = !0, Si.h.subscribe("gameJoined", (() => {
        Qi = null
      })), Si.h.subscribe("gamePlayable", (() => {
        Qi = performance.now()
      }))), Ui.e(53).then((() => Ui(44329))).then((ii => {
        let {
          startJsHeapCutReport: ui
        } = ii;
        ui(Qi)
      })).catch((ii => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ii)
      }))), Xi(), Di().then((ii => {
        let {
          startJoinLoad: ui
        } = ii;
        ui()
      }), (() => {})), Pi ??= Zi().then((ii => ((0, Ii.f)("phase_chunk"), ii.startWasmPlay(), (0, Ii.f)("phase_start"), ii.followPageUiPack((ii => {
        ei.b.showGamePack(ii)
      })), ii)), (ii => {
        throw Pi = null, ii
      })), Pi
    }

    function si() {
      return Xi(), Ui.e(161).then((() => Ui(44338))).catch((() => {})), Zi().then((() => {
        (0, Ii.f)("phase_chunk")
      }))
    }

    function Oi() {
      return Zi().then((ii => {
        ii.startWasmPreviews(), ii.prefetchWasmPreviews()
      }))
    }
  },
  13450: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii,
      h: () => vi
    });
    var ei = Ui(433),
      Ri = Ui(2396),
      Wi = Ui(6561),
      mi = Ui(6992),
      li = Ui(2363);
    const Gi = new WeakSet;

    function Ii(ii) {
      return !0 !== ii.YU && !(0, li.b)(ii.error)
    }

    function vi(ii) {
      const ui = ii.asError(),
        {
          debugResult: Ui
        } = ui;
      if (Gi.has(Ui) || !Ii(Ui)) return;
      Gi.add(Ui), console.log("Failed to join lobby:", ui.message);
      const li = "timedOut" === Ui.gameServerUnreachable;
      (0, Ri.reportClientError)("matchmake_failed", ui.message, li ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : ei.i[ui.code]);
      const {
        error: vi
      } = Ui;
      if (vi instanceof Wi.n && "default" !== vi.packSource) {
        const ii = (0, mi.g)("js", "game" === vi.packSource ? "game" : "page", (0, mi.h)(vi));
        (0, Ri.reportClientError)("texture_pack", vi, ii)
      }
    }
  },
  13466: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      g: () => Gi,
      k: () => Ii,
      l: () => Si,
      m: () => Di
    });
    var ei = Ui(433),
      Ri = Ui(1515),
      Wi = Ui(2392);
    const mi = 5e3;

    function li(ii) {
      return ii.code !== ei.i.REQUEST_TO_MATCHMAKING || !0 === ii.debugResult.YU ? null : void 0 !== ii.debugResult.error ? (0, Wi.e)(ii.debugResult.error) ? "unreachable" : null : ii.message === ei.k || ii.message === ei.h ? "noServer" : null
    }

    function Gi(ii, ui) {
      return Ri.c.errorWithCode(ii, ei.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== ui && Number.isFinite(ui) ? {
          retryAfterMs: ui
        } : {}
      })
    }

    function Ii(ii) {
      return Ri.c.errorWithCode(String(ii), ei.i.REQUEST_TO_MATCHMAKING, {
        error: ii,
        severity: "medium"
      })
    }
    const vi = new WeakSet;

    function Si(ii) {
      vi.add(ii)
    }
    class Pi {
      constructor(ii, ui) {
        this.joinSignal = ii, this.onWaiting = ui, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, vi.has(ii) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Ui = function(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const ei = Math.min(Math.max(ii * 2 ** ui, 2e3), 15e3);
            return Math.round(ei * (.75 + .5 * Ui()))
          }(ii, null === ui ? this.restartWaits : this.transientWaits),
          ei = performance.now();
        let Ri;
        return null === ui ? (this.deadline ??= ei + 18e4, Ri = this.deadline) : (this.transientDeadline ??= ui + 6e4, Ri = this.transientDeadline), ei + Ui > Ri ? "over" : (null === ui ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ii, ui) {
            if (ui.aborted) return Promise.resolve(!1);
            return new Promise((Ui => {
              const ei = () => {
                  clearTimeout(Ri), Ui(!1)
                },
                Ri = setTimeout((() => {
                  ui.removeEventListener("abort", ei), Ui(!0)
                }), ii);
              ui.addEventListener("abort", ei, {
                once: !0
              })
            }))
          }(Ui, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Di(ii, ui, Ui) {
      let ei = ii,
        Wi = !1;
      for (;;) {
        var Gi;
        if (!ei.result.isError()) return Ui.placed(), ei;
        const ii = ei.result.asError(),
          {
            retryAfterMs: Ii,
            ...vi
          } = ii.debugResult,
          Si = void 0 === Ii ? li(ii) : null;
        if (void 0 === Ii && null === Si) return ei;
        const Pi = await Ui.waitToAskAgain(null !== Ii && void 0 !== Ii ? Ii : mi, null === Si ? null : null !== (Gi = ei.askedAt) && void 0 !== Gi ? Gi : ei.at);
        if ("left" === Pi) return null;
        if ("over" === Pi) {
          if (null !== Si && !Wi) return ei;
          return {
            result: Ri.c.errorWithCode(ii.message, ii.code, {
              ...vi,
              serverWaitEnded: !0
            }),
            at: ei.at,
            askedAt: ei.askedAt
          }
        }
        Wi ||= null !== Si, ei = await ui("unreachable" === Si)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);