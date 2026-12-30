export const id = 235;
export const ids = [234, 235];
export const modules = {
  13726: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      e: () => Ow
    });
    var sw = xw(946),
      Kw = xw(2402);
    class ow {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ww) || this.marks.set(ww, dw)
      }
      markAnswer(ww, dw) {
        this.mark("ahead" === ww ? "phase_ahead_answered" : "phase_own_answered", dw.at);
        const xw = "ahead" === ww ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === dw.askedAt || this.asks.has(xw) || this.asks.set(xw, {
          sentAtMs: dw.askedAt,
          readAtMs: dw.at
        })
      }
      arrivals() {
        return sw.sb.flatMap((ww => {
          const dw = this.asks.get(ww),
            xw = void 0 === dw ? void 0 : (0, Kw.f)(dw.sentAtMs, dw.readAtMs);
          return void 0 === xw ? [] : [
            [ww, xw]
          ]
        }))
      }
      marked() {
        return sw.sb.flatMap((ww => {
          var dw;
          const xw = null !== (dw = this.marks.get(ww)) && void 0 !== dw ? dw : vw.marks.get(ww);
          return void 0 === xw ? [] : [
            [ww, xw]
          ]
        }))
      }
    }
    const vw = new ow;

    function Ow(ww) {
      vw.mark(ww)
    }
  },
  13743: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Sw,
      i: () => ow,
      l: () => Ow,
      p: () => vw,
      s: () => Ww
    });
    let sw = null,
      Kw = 0;

    function ow(ww, dw) {
      return `${dw}\n${null!==ww&&void 0!==ww?ww:""}`
    }

    function vw(ww) {
      null === ww && Kw++, sw = ww
    }

    function Ow() {
      return Kw
    }

    function Ww(ww) {
      const dw = sw;
      return sw = null, null !== dw && dw.key === ww ? dw.settled : null
    }

    function Sw(ww, dw, xw, sw) {
      let Kw = !1;
      const ow = () => {
        null !== dw && !Kw && sw() && (Kw = !0, dw())
      };
      null !== dw && setTimeout(ow, 0), ww.then((ww => {
        ow(), xw(ww)
      }))
    }
  },
  13719: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      importClientLoad: () => mw,
      loadWasmPlay: () => Vw,
      loadWasmPlayAhead: () => Iw,
      loadWasmPreviews: () => Nw
    });
    var sw = xw(6703),
      Kw = xw(3735),
      ow = xw(3236),
      vw = xw(7820),
      Ow = xw(5902),
      Ww = xw(7855),
      Sw = xw(13726),
      Cw = xw(6508),
      Hw = xw(17);
    let bw = null;

    function mw() {
      return Promise.all([xw.e(106), xw.e(122), xw.e(308), xw.e(152), xw.e(172), xw.e(123), xw.e(316), xw.e(305), xw.e(205), xw.e(315), xw.e(84)]).then((() => xw(44536)))
    }

    function Dw() {
      return Promise.all([xw.e(103), xw.e(106), xw.e(122), xw.e(308), xw.e(166), xw.e(152), xw.e(172), xw.e(123), xw.e(316), xw.e(305), xw.e(312), xw.e(290), xw.e(205), xw.e(349), xw.e(335), xw.e(311), xw.e(322), xw.e(315), xw.e(126), xw.e(91)]).then((() => xw(44596)))
    }

    function Yw() {
      Promise.all([xw.e(102), xw.e(104), xw.e(103), xw.e(105), xw.e(101), xw.e(122), xw.e(347), xw.e(348), xw.e(312), xw.e(111), xw.e(335), xw.e(124), xw.e(307), xw.e(126), xw.e(65)]).then((() => xw(44845))).catch((() => {}))
    }
    let tw = null,
      Mw = !1;

    function nw() {
      xw.e(351).then((() => xw(44905))).then((ww => {
        ww.loadIconPack()
      }), (ww => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", ww)
      }))
    }

    function Vw() {
      return vw.e.cancelDownloadForJoin(), (0, Ow.c)(), (0, Kw.f)(), (0, Ww.g)(), (0, ow.h)(), tw = null, (0, Cw.o)() && (0, ow.q)(nw), (0, Cw.k)() && (Mw || (Mw = !0, Hw.m.subscribe("gameJoined", (() => {
        tw = null
      })), Hw.m.subscribe("gamePlayable", (() => {
        tw = performance.now()
      }))), xw.e(54).then((() => xw(44912))).then((ww => {
        let {
          startJsHeapCutReport: dw
        } = ww;
        dw(tw)
      })).catch((ww => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ww)
      }))), Yw(), mw().then((ww => {
        let {
          startJoinLoad: dw
        } = ww;
        dw()
      }), (() => {})), bw ??= Dw().then((ww => ((0, Sw.e)("phase_chunk"), ww.startWasmPlay(), (0, Sw.e)("phase_start"), ww.followPageUiPack((ww => {
        sw.b.showGamePack(ww)
      })), ww)), (ww => {
        throw bw = null, ww
      })), bw
    }

    function Iw() {
      return Yw(), xw.e(161).then((() => xw(44920))).catch((() => {})), Dw().then((() => {
        (0, Sw.e)("phase_chunk")
      }))
    }

    function Nw() {
      return Dw().then((ww => {
        ww.startWasmPreviews(), ww.prefetchWasmPreviews()
      }))
    }
  },
  13734: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      h: () => Cw
    });
    var sw = xw(456),
      Kw = xw(2606),
      ow = xw(6820),
      vw = xw(7323),
      Ow = xw(2572);
    const Ww = new WeakSet;

    function Sw(ww) {
      return !0 !== ww.Sw && !(0, Ow.b)(ww.error)
    }

    function Cw(ww) {
      const dw = ww.asError(),
        {
          debugResult: xw
        } = dw;
      if (Ww.has(xw) || !Sw(xw)) return;
      Ww.add(xw), console.log("Failed to join lobby:", dw.message);
      const Ow = "timedOut" === xw.gameServerUnreachable;
      (0, Kw.reportClientError)("matchmake_failed", dw.message, Ow ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : sw.n[dw.code]);
      const {
        error: Cw
      } = xw;
      if (Cw instanceof ow.m && "default" !== Cw.packSource) {
        const ww = (0, vw.f)("js", "game" === Cw.packSource ? "game" : "page", (0, vw.h)(Cw));
        (0, Kw.reportClientError)("texture_pack", Cw, ww)
      }
    }
  },
  13747: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      e: () => Ww,
      f: () => Sw,
      i: () => Hw,
      k: () => mw
    });
    var sw = xw(456),
      Kw = xw(1612),
      ow = xw(2602);
    const vw = 5e3;

    function Ow(ww) {
      return ww.code !== sw.n.REQUEST_TO_MATCHMAKING || !0 === ww.debugResult.Sw ? null : void 0 !== ww.debugResult.error ? (0, ow.b)(ww.debugResult.error) ? "unreachable" : null : ww.message === sw.p || ww.message === sw.m ? "noServer" : null
    }

    function Ww(ww, dw) {
      return Kw.b.errorWithCode(ww, sw.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== dw && Number.isFinite(dw) ? {
          retryAfterMs: dw
        } : {}
      })
    }

    function Sw(ww) {
      return Kw.b.errorWithCode(String(ww), sw.n.REQUEST_TO_MATCHMAKING, {
        error: ww,
        severity: "medium"
      })
    }
    const Cw = new WeakSet;

    function Hw(ww) {
      Cw.add(ww)
    }
    class bw {
      constructor(ww, dw) {
        this.joinSignal = ww, this.onWaiting = dw, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Cw.has(ww) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const xw = function(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const sw = Math.min(Math.max(ww * 2 ** dw, 2e3), 15e3);
            return Math.round(sw * (.75 + .5 * xw()))
          }(ww, null === dw ? this.restartWaits : this.transientWaits),
          sw = performance.now();
        let Kw;
        return null === dw ? (this.deadline ??= sw + 18e4, Kw = this.deadline) : (this.transientDeadline ??= dw + 6e4, Kw = this.transientDeadline), sw + xw > Kw ? "over" : (null === dw ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ww, dw) {
            if (dw.aborted) return Promise.resolve(!1);
            return new Promise((xw => {
              const sw = () => {
                  clearTimeout(Kw), xw(!1)
                },
                Kw = setTimeout((() => {
                  dw.removeEventListener("abort", sw), xw(!0)
                }), ww);
              dw.addEventListener("abort", sw, {
                once: !0
              })
            }))
          }(xw, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function mw(ww, dw, xw) {
      let sw = ww,
        ow = !1;
      for (;;) {
        var Ww;
        if (!sw.result.isError()) return xw.placed(), sw;
        const ww = sw.result.asError(),
          {
            retryAfterMs: Sw,
            ...Cw
          } = ww.debugResult,
          Hw = void 0 === Sw ? Ow(ww) : null;
        if (void 0 === Sw && null === Hw) return sw;
        const bw = await xw.waitToAskAgain(null !== Sw && void 0 !== Sw ? Sw : vw, null === Hw ? null : null !== (Ww = sw.askedAt) && void 0 !== Ww ? Ww : sw.at);
        if ("left" === bw) return null;
        if ("over" === bw) {
          if (null !== Hw && !ow) return sw;
          return {
            result: Kw.b.errorWithCode(ww.message, ww.code, {
              ...Cw,
              serverWaitEnded: !0
            }),
            at: sw.at,
            askedAt: sw.askedAt
          }
        }
        ow ||= null !== Hw, sw = await dw("unreachable" === Hw)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);