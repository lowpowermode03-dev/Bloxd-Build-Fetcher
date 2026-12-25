export const id = 232;
export const ids = [231, 232];
export const modules = {
  13369: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      i: () => Lt
    });
    var kt = Bt(928),
      St = Bt(2211);
    class Nt {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(tt) || this.marks.set(tt, rt)
      }
      markAnswer(tt, rt) {
        this.mark("ahead" === tt ? "phase_ahead_answered" : "phase_own_answered", rt.at);
        const Bt = "ahead" === tt ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === rt.askedAt || this.asks.has(Bt) || this.asks.set(Bt, {
          sentAtMs: rt.askedAt,
          readAtMs: rt.at
        })
      }
      arrivals() {
        return kt.Z.flatMap((tt => {
          const rt = this.asks.get(tt),
            Bt = void 0 === rt ? void 0 : (0, St.e)(rt.sentAtMs, rt.readAtMs);
          return void 0 === Bt ? [] : [
            [tt, Bt]
          ]
        }))
      }
      marked() {
        return kt.Z.flatMap((tt => {
          var rt;
          const Bt = null !== (rt = this.marks.get(tt)) && void 0 !== rt ? rt : gt.marks.get(tt);
          return void 0 === Bt ? [] : [
            [tt, Bt]
          ]
        }))
      }
    }
    const gt = new Nt;

    function Lt(tt) {
      gt.mark(tt)
    }
  },
  13377: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      h: () => Nt,
      j: () => Lt,
      m: () => gt,
      n: () => Yt
    });
    let kt = null,
      St = 0;

    function Nt(tt, rt) {
      return `${rt}\n${null!==tt&&void 0!==tt?tt:""}`
    }

    function gt(tt) {
      null === tt && St++, kt = tt
    }

    function Lt() {
      return St
    }

    function Yt(tt) {
      const rt = kt;
      return kt = null, null !== rt && rt.key === tt ? rt.settled : null
    }

    function Dt(tt, rt, Bt, kt) {
      let St = !1;
      const Nt = () => {
        null !== rt && !St && kt() && (St = !0, rt())
      };
      null !== rt && setTimeout(Nt, 0), tt.then((tt => {
        Nt(), Bt(tt)
      }))
    }
  },
  13360: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      importClientLoad: () => Ut,
      loadWasmPlay: () => Zt,
      loadWasmPlayAhead: () => Xt,
      loadWasmPreviews: () => Qt
    });
    var kt = Bt(6299),
      St = Bt(3199),
      Nt = Bt(2998),
      gt = Bt(7359),
      Lt = Bt(5407),
      Yt = Bt(7400),
      Dt = Bt(13369),
      dt = Bt(6111),
      xt = Bt(19);
    let nt = null;

    function Ut() {
      return Promise.all([Bt.e(105), Bt.e(121), Bt.e(303), Bt.e(206), Bt.e(172), Bt.e(123), Bt.e(311), Bt.e(312), Bt.e(203), Bt.e(310), Bt.e(83)]).then((() => Bt(44073)))
    }

    function Mt() {
      return Promise.all([Bt.e(102), Bt.e(105), Bt.e(166), Bt.e(121), Bt.e(303), Bt.e(206), Bt.e(172), Bt.e(123), Bt.e(311), Bt.e(312), Bt.e(307), Bt.e(287), Bt.e(203), Bt.e(346), Bt.e(332), Bt.e(306), Bt.e(318), Bt.e(310), Bt.e(347), Bt.e(125), Bt.e(90)]).then((() => Bt(44119)))
    }

    function it() {
      Promise.all([Bt.e(101), Bt.e(103), Bt.e(102), Bt.e(104), Bt.e(100), Bt.e(121), Bt.e(344), Bt.e(345), Bt.e(307), Bt.e(110), Bt.e(332), Bt.e(124), Bt.e(302), Bt.e(125), Bt.e(64)]).then((() => Bt(44347))).catch((() => {}))
    }
    let Wt = null,
      ft = !1;

    function Kt() {
      Bt.e(349).then((() => Bt(44378))).then((tt => {
        tt.loadIconPack()
      }), (tt => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", tt)
      }))
    }

    function Zt() {
      return gt.e.cancelDownloadForJoin(), (0, Lt.b)(), (0, St.f)(), (0, Yt.d)(), (0, Nt.l)(), Wt = null, (0, dt.l)() && (0, Nt.y)(Kt), (0, dt.i)() && (ft || (ft = !0, xt.g.subscribe("gameJoined", (() => {
        Wt = null
      })), xt.g.subscribe("gamePlayable", (() => {
        Wt = performance.now()
      }))), Bt.e(53).then((() => Bt(44387))).then((tt => {
        let {
          startJsHeapCutReport: rt
        } = tt;
        rt(Wt)
      })).catch((tt => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", tt)
      }))), it(), Ut().then((tt => {
        let {
          startJoinLoad: rt
        } = tt;
        rt()
      }), (() => {})), nt ??= Mt().then((tt => ((0, Dt.i)("phase_chunk"), tt.startWasmPlay(), (0, Dt.i)("phase_start"), tt.followPageUiPack((tt => {
        kt.b.showGamePack(tt)
      })), tt)), (tt => {
        throw nt = null, tt
      })), nt
    }

    function Xt() {
      return it(), Bt.e(161).then((() => Bt(44392))).catch((() => {})), Mt().then((() => {
        (0, Dt.i)("phase_chunk")
      }))
    }

    function Qt() {
      return Mt().then((tt => {
        tt.startWasmPreviews(), tt.prefetchWasmPreviews()
      }))
    }
  },
  13372: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      g: () => dt
    });
    var kt = Bt(459),
      St = Bt(2362),
      Nt = Bt(6406),
      gt = Bt(6818),
      Lt = Bt(2312);
    const Yt = new WeakSet;

    function Dt(tt) {
      return !0 !== tt.PB && !(0, Lt.e)(tt.error)
    }

    function dt(tt) {
      const rt = tt.asError(),
        {
          debugResult: Bt
        } = rt;
      if (Yt.has(Bt) || !Dt(Bt)) return;
      Yt.add(Bt), console.log("Failed to join lobby:", rt.message);
      const Lt = "timedOut" === Bt.gameServerUnreachable;
      (0, St.reportClientError)("matchmake_failed", rt.message, Lt ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : kt.n[rt.code]);
      const {
        error: dt
      } = Bt;
      if (dt instanceof Nt.l && "default" !== dt.packSource) {
        const tt = (0, gt.h)("js", "game" === dt.packSource ? "game" : "page", (0, gt.j)(dt));
        (0, St.reportClientError)("texture_pack", dt, tt)
      }
    }
  },
  13381: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => nt,
      f: () => Yt,
      i: () => Dt,
      l: () => xt,
      p: () => Ut
    });
    var kt = Bt(459),
      St = Bt(1501),
      Nt = Bt(2358);
    const gt = 5e3;

    function Lt(tt) {
      return tt.code !== kt.n.REQUEST_TO_MATCHMAKING || !0 === tt.debugResult.PB ? null : void 0 !== tt.debugResult.error ? (0, Nt.d)(tt.debugResult.error) ? "unreachable" : null : tt.message === kt.r || tt.message === kt.j ? "noServer" : null
    }

    function Yt(tt, rt) {
      return St.b.errorWithCode(tt, kt.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== rt && Number.isFinite(rt) ? {
          retryAfterMs: rt
        } : {}
      })
    }

    function Dt(tt) {
      return St.b.errorWithCode(String(tt), kt.n.REQUEST_TO_MATCHMAKING, {
        error: tt,
        severity: "medium"
      })
    }
    const dt = new WeakSet;

    function xt(tt) {
      dt.add(tt)
    }
    class nt {
      constructor(tt, rt) {
        this.joinSignal = tt, this.onWaiting = rt, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, dt.has(tt) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Bt = function(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const kt = Math.min(Math.max(tt * 2 ** rt, 2e3), 15e3);
            return Math.round(kt * (.75 + .5 * Bt()))
          }(tt, null === rt ? this.restartWaits : this.transientWaits),
          kt = performance.now();
        let St;
        return null === rt ? (this.deadline ??= kt + 18e4, St = this.deadline) : (this.transientDeadline ??= rt + 6e4, St = this.transientDeadline), kt + Bt > St ? "over" : (null === rt ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(tt, rt) {
            if (rt.aborted) return Promise.resolve(!1);
            return new Promise((Bt => {
              const kt = () => {
                  clearTimeout(St), Bt(!1)
                },
                St = setTimeout((() => {
                  rt.removeEventListener("abort", kt), Bt(!0)
                }), tt);
              rt.addEventListener("abort", kt, {
                once: !0
              })
            }))
          }(Bt, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Ut(tt, rt, Bt) {
      let kt = tt,
        Nt = !1;
      for (;;) {
        var Yt;
        if (!kt.result.isError()) return Bt.placed(), kt;
        const tt = kt.result.asError(),
          {
            retryAfterMs: Dt,
            ...dt
          } = tt.debugResult,
          xt = void 0 === Dt ? Lt(tt) : null;
        if (void 0 === Dt && null === xt) return kt;
        const nt = await Bt.waitToAskAgain(null !== Dt && void 0 !== Dt ? Dt : gt, null === xt ? null : null !== (Yt = kt.askedAt) && void 0 !== Yt ? Yt : kt.at);
        if ("left" === nt) return null;
        if ("over" === nt) {
          if (null !== xt && !Nt) return kt;
          return {
            result: St.b.errorWithCode(tt.message, tt.code, {
              ...dt,
              serverWaitEnded: !0
            }),
            at: kt.at,
            askedAt: kt.askedAt
          }
        }
        Nt ||= null !== xt, kt = await rt("unreachable" === xt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);