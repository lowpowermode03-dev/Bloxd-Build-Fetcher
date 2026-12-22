export const id = 229;
export const ids = [228, 229];
export const modules = {
  13111: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      f: () => Hk
    });
    var Qk = Gk(902),
      hk = Gk(2182);
    class ck {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(kk) || this.marks.set(kk, mk)
      }
      markAnswer(kk, mk) {
        this.mark("ahead" === kk ? "phase_ahead_answered" : "phase_own_answered", mk.at);
        const Gk = "ahead" === kk ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === mk.askedAt || this.asks.has(Gk) || this.asks.set(Gk, {
          sentAtMs: mk.askedAt,
          readAtMs: mk.at
        })
      }
      arrivals() {
        return Qk.P.flatMap((kk => {
          const mk = this.asks.get(kk),
            Gk = void 0 === mk ? void 0 : (0, hk.e)(mk.sentAtMs, mk.readAtMs);
          return void 0 === Gk ? [] : [
            [kk, Gk]
          ]
        }))
      }
      marked() {
        return Qk.P.flatMap((kk => {
          var mk;
          const Gk = null !== (mk = this.marks.get(kk)) && void 0 !== mk ? mk : xk.marks.get(kk);
          return void 0 === Gk ? [] : [
            [kk, Gk]
          ]
        }))
      }
    }
    const xk = new ck;

    function Hk(kk) {
      xk.mark(kk)
    }
  },
  13128: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk,
      g: () => ck,
      j: () => Hk,
      m: () => xk,
      q: () => Jk
    });
    let Qk = null,
      hk = 0;

    function ck(kk, mk) {
      return `${mk}\n${null!==kk&&void 0!==kk?kk:""}`
    }

    function xk(kk) {
      null === kk && hk++, Qk = kk
    }

    function Hk() {
      return hk
    }

    function Jk(kk) {
      const mk = Qk;
      return Qk = null, null !== mk && mk.key === kk ? mk.settled : null
    }

    function dk(kk, mk, Gk, Qk) {
      let hk = !1;
      const ck = () => {
        null !== mk && !hk && Qk() && (hk = !0, mk())
      };
      null !== mk && setTimeout(ck, 0), kk.then((kk => {
        ck(), Gk(kk)
      }))
    }
  },
  13108: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      importClientLoad: () => nk,
      loadWasmPlay: () => pk,
      loadWasmPlayAhead: () => qk,
      loadWasmPreviews: () => Ck
    });
    var Qk = Gk(6143),
      hk = Gk(3252),
      ck = Gk(3003),
      xk = Gk(7193),
      Hk = Gk(5240),
      Jk = Gk(7225),
      dk = Gk(13111),
      Zk = Gk(5969),
      jk = Gk(27);
    let Mk = null;

    function nk() {
      return Promise.all([Gk.e(104), Gk.e(119), Gk.e(303), Gk.e(203), Gk.e(168), Gk.e(286), Gk.e(310), Gk.e(200), Gk.e(309), Gk.e(82)]).then((() => Gk(44057)))
    }

    function ek() {
      return Promise.all([Gk.e(101), Gk.e(104), Gk.e(119), Gk.e(162), Gk.e(303), Gk.e(203), Gk.e(168), Gk.e(286), Gk.e(310), Gk.e(285), Gk.e(200), Gk.e(345), Gk.e(331), Gk.e(306), Gk.e(317), Gk.e(309), Gk.e(346), Gk.e(121), Gk.e(89)]).then((() => Gk(44103)))
    }

    function Xk() {
      Promise.all([Gk.e(100), Gk.e(102), Gk.e(101), Gk.e(103), Gk.e(99), Gk.e(119), Gk.e(343), Gk.e(344), Gk.e(109), Gk.e(331), Gk.e(311), Gk.e(302), Gk.e(121), Gk.e(63)]).then((() => Gk(44313))).catch((() => {}))
    }
    let Uk = null,
      gk = !1;

    function lk() {
      Gk.e(348).then((() => Gk(44373))).then((kk => {
        kk.loadIconPack()
      }), (kk => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", kk)
      }))
    }

    function pk() {
      return xk.e.cancelDownloadForJoin(), (0, Hk.d)(), (0, hk.e)(), (0, Jk.d)(), (0, ck.l)(), Uk = null, (0, Zk.k)() && (0, ck.w)(lk), (0, Zk.g)() && (gk || (gk = !0, jk.l.subscribe("gameJoined", (() => {
        Uk = null
      })), jk.l.subscribe("gamePlayable", (() => {
        Uk = performance.now()
      }))), Gk.e(52).then((() => Gk(44375))).then((kk => {
        let {
          startJsHeapCutReport: mk
        } = kk;
        mk(Uk)
      })).catch((kk => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", kk)
      }))), Xk(), nk().then((kk => {
        let {
          startJoinLoad: mk
        } = kk;
        mk()
      }), (() => {})), Mk ??= ek().then((kk => ((0, dk.f)("phase_chunk"), kk.startWasmPlay(), (0, dk.f)("phase_start"), kk.followPageUiPack((kk => {
        Qk.b.showGamePack(kk)
      })), kk)), (kk => {
        throw Mk = null, kk
      })), Mk
    }

    function qk() {
      return Xk(), Gk.e(157).then((() => Gk(44377))).catch((() => {})), ek().then((() => {
        (0, dk.f)("phase_chunk")
      }))
    }

    function Ck() {
      return ek().then((kk => {
        kk.startWasmPreviews(), kk.prefetchWasmPreviews()
      }))
    }
  },
  13119: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk,
      d: () => Zk
    });
    var Qk = Gk(730),
      hk = Gk(2349),
      ck = Gk(6252),
      xk = Gk(6660),
      Hk = Gk(2291);
    const Jk = new WeakSet;

    function dk(kk) {
      return !0 !== kk.Nm && !(0, Hk.b)(kk.error)
    }

    function Zk(kk) {
      const mk = kk.asError(),
        {
          debugResult: Gk
        } = mk;
      if (Jk.has(Gk) || !dk(Gk)) return;
      Jk.add(Gk), console.log("Failed to join lobby:", mk.message);
      const Hk = "timedOut" === Gk.gameServerUnreachable;
      (0, hk.reportClientError)("matchmake_failed", mk.message, Hk ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Qk.i[mk.code]);
      const {
        error: Zk
      } = Gk;
      if (Zk instanceof ck.n && "default" !== Zk.packSource) {
        const kk = (0, xk.i)("js", "game" === Zk.packSource ? "game" : "page", (0, xk.l)(Zk));
        (0, hk.reportClientError)("texture_pack", Zk, kk)
      }
    }
  },
  13136: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Mk,
      h: () => Jk,
      i: () => dk,
      k: () => jk,
      o: () => nk
    });
    var Qk = Gk(730),
      hk = Gk(1473),
      ck = Gk(2345);
    const xk = 5e3;

    function Hk(kk) {
      return kk.code !== Qk.i.REQUEST_TO_MATCHMAKING || !0 === kk.debugResult.Nm ? null : void 0 !== kk.debugResult.error ? (0, ck.c)(kk.debugResult.error) ? "unreachable" : null : kk.message === Qk.j || kk.message === Qk.f ? "noServer" : null
    }

    function Jk(kk, mk) {
      return hk.d.errorWithCode(kk, Qk.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== mk && Number.isFinite(mk) ? {
          retryAfterMs: mk
        } : {}
      })
    }

    function dk(kk) {
      return hk.d.errorWithCode(String(kk), Qk.i.REQUEST_TO_MATCHMAKING, {
        error: kk,
        severity: "medium"
      })
    }
    const Zk = new WeakSet;

    function jk(kk) {
      Zk.add(kk)
    }
    class Mk {
      constructor(kk, mk) {
        this.joinSignal = kk, this.onWaiting = mk, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Zk.has(kk) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Gk = function(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Qk = Math.min(Math.max(kk * 2 ** mk, 2e3), 15e3);
            return Math.round(Qk * (.75 + .5 * Gk()))
          }(kk, null === mk ? this.restartWaits : this.transientWaits),
          Qk = performance.now();
        let hk;
        return null === mk ? (this.deadline ??= Qk + 18e4, hk = this.deadline) : (this.transientDeadline ??= mk + 6e4, hk = this.transientDeadline), Qk + Gk > hk ? "over" : (null === mk ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(kk, mk) {
            if (mk.aborted) return Promise.resolve(!1);
            return new Promise((Gk => {
              const Qk = () => {
                  clearTimeout(hk), Gk(!1)
                },
                hk = setTimeout((() => {
                  mk.removeEventListener("abort", Qk), Gk(!0)
                }), kk);
              mk.addEventListener("abort", Qk, {
                once: !0
              })
            }))
          }(Gk, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function nk(kk, mk, Gk) {
      let Qk = kk,
        ck = !1;
      for (;;) {
        var Jk;
        if (!Qk.result.isError()) return Gk.placed(), Qk;
        const kk = Qk.result.asError(),
          {
            retryAfterMs: dk,
            ...Zk
          } = kk.debugResult,
          jk = void 0 === dk ? Hk(kk) : null;
        if (void 0 === dk && null === jk) return Qk;
        const Mk = await Gk.waitToAskAgain(null !== dk && void 0 !== dk ? dk : xk, null === jk ? null : null !== (Jk = Qk.askedAt) && void 0 !== Jk ? Jk : Qk.at);
        if ("left" === Mk) return null;
        if ("over" === Mk) {
          if (null !== jk && !ck) return Qk;
          return {
            result: hk.d.errorWithCode(kk.message, kk.code, {
              ...Zk,
              serverWaitEnded: !0
            }),
            at: Qk.at,
            askedAt: Qk.askedAt
          }
        }
        ck ||= null !== jk, Qk = await mk("unreachable" === jk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);