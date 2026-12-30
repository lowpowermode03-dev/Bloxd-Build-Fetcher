export const id = 235;
export const ids = [234, 235];
export const modules = {
  13967: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      h: () => VK
    });
    var pK = iK(857),
      aK = iK(2288);
    class AK {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(KK) || this.marks.set(KK, wK)
      }
      markAnswer(KK, wK) {
        this.mark("ahead" === KK ? "phase_ahead_answered" : "phase_own_answered", wK.at);
        const iK = "ahead" === KK ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === wK.askedAt || this.asks.has(iK) || this.asks.set(iK, {
          sentAtMs: wK.askedAt,
          readAtMs: wK.at
        })
      }
      arrivals() {
        return pK.pb.flatMap((KK => {
          const wK = this.asks.get(KK),
            iK = void 0 === wK ? void 0 : (0, aK.f)(wK.sentAtMs, wK.readAtMs);
          return void 0 === iK ? [] : [
            [KK, iK]
          ]
        }))
      }
      marked() {
        return pK.pb.flatMap((KK => {
          var wK;
          const iK = null !== (wK = this.marks.get(KK)) && void 0 !== wK ? wK : XK.marks.get(KK);
          return void 0 === iK ? [] : [
            [KK, iK]
          ]
        }))
      }
    }
    const XK = new AK;

    function VK(KK) {
      XK.mark(KK)
    }
  },
  13985: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK,
      d: () => AK,
      g: () => VK,
      k: () => XK,
      l: () => rK
    });
    let pK = null,
      aK = 0;

    function AK(KK, wK) {
      return `${wK}\n${null!==KK&&void 0!==KK?KK:""}`
    }

    function XK(KK) {
      null === KK && aK++, pK = KK
    }

    function VK() {
      return aK
    }

    function rK(KK) {
      const wK = pK;
      return pK = null, null !== wK && wK.key === KK ? wK.settled : null
    }

    function QK(KK, wK, iK, pK) {
      let aK = !1;
      const AK = () => {
        null !== wK && !aK && pK() && (aK = !0, wK())
      };
      null !== wK && setTimeout(AK, 0), KK.then((KK => {
        AK(), iK(KK)
      }))
    }
  },
  13959: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      importClientLoad: () => sK,
      loadWasmPlay: () => uK,
      loadWasmPlayAhead: () => YK,
      loadWasmPreviews: () => qK
    });
    var pK = iK(6776),
      aK = iK(3705),
      AK = iK(3178),
      XK = iK(7898),
      VK = iK(5956),
      rK = iK(7927),
      QK = iK(13967),
      WK = iK(6566),
      UK = iK(29);
    let vK = null;

    function sK() {
      return Promise.all([iK.e(106), iK.e(122), iK.e(308), iK.e(152), iK.e(172), iK.e(123), iK.e(316), iK.e(305), iK.e(205), iK.e(315), iK.e(84)]).then((() => iK(44496)))
    }

    function jK() {
      return Promise.all([iK.e(103), iK.e(106), iK.e(122), iK.e(308), iK.e(166), iK.e(152), iK.e(172), iK.e(123), iK.e(316), iK.e(305), iK.e(312), iK.e(290), iK.e(205), iK.e(349), iK.e(335), iK.e(311), iK.e(322), iK.e(315), iK.e(126), iK.e(91)]).then((() => iK(44565)))
    }

    function tK() {
      Promise.all([iK.e(102), iK.e(104), iK.e(103), iK.e(105), iK.e(101), iK.e(122), iK.e(347), iK.e(348), iK.e(312), iK.e(111), iK.e(335), iK.e(124), iK.e(307), iK.e(126), iK.e(65)]).then((() => iK(44820))).catch((() => {}))
    }
    let RK = null,
      cK = !1;

    function PK() {
      iK.e(351).then((() => iK(44871))).then((KK => {
        KK.loadIconPack()
      }), (KK => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", KK)
      }))
    }

    function uK() {
      return XK.c.cancelDownloadForJoin(), (0, VK.e)(), (0, aK.f)(), (0, rK.e)(), (0, AK.i)(), RK = null, (0, WK.i)() && (0, AK.v)(PK), (0, WK.g)() && (cK || (cK = !0, UK.m.subscribe("gameJoined", (() => {
        RK = null
      })), UK.m.subscribe("gamePlayable", (() => {
        RK = performance.now()
      }))), iK.e(54).then((() => iK(44876))).then((KK => {
        let {
          startJsHeapCutReport: wK
        } = KK;
        wK(RK)
      })).catch((KK => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", KK)
      }))), tK(), sK().then((KK => {
        let {
          startJoinLoad: wK
        } = KK;
        wK()
      }), (() => {})), vK ??= jK().then((KK => ((0, QK.h)("phase_chunk"), KK.startWasmPlay(), (0, QK.h)("phase_start"), KK.followPageUiPack((KK => {
        pK.c.showGamePack(KK)
      })), KK)), (KK => {
        throw vK = null, KK
      })), vK
    }

    function YK() {
      return tK(), iK.e(161).then((() => iK(44878))).catch((() => {})), jK().then((() => {
        (0, QK.h)("phase_chunk")
      }))
    }

    function qK() {
      return jK().then((KK => {
        KK.startWasmPreviews(), KK.prefetchWasmPreviews()
      }))
    }
  },
  13976: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK,
      h: () => WK
    });
    var pK = iK(414),
      aK = iK(2512),
      AK = iK(6880),
      XK = iK(7375),
      VK = iK(2471);
    const rK = new WeakSet;

    function QK(KK) {
      return !0 !== KK.VK && !(0, VK.e)(KK.error)
    }

    function WK(KK) {
      const wK = KK.asError(),
        {
          debugResult: iK
        } = wK;
      if (rK.has(iK) || !QK(iK)) return;
      rK.add(iK), console.log("Failed to join lobby:", wK.message);
      const VK = "timedOut" === iK.gameServerUnreachable;
      (0, aK.reportClientError)("matchmake_failed", wK.message, VK ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : pK.m[wK.code]);
      const {
        error: WK
      } = iK;
      if (WK instanceof AK.j && "default" !== WK.packSource) {
        const KK = (0, XK.g)("js", "game" === WK.packSource ? "game" : "page", (0, XK.i)(WK));
        (0, aK.reportClientError)("texture_pack", WK, KK)
      }
    }
  },
  13988: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK,
      d: () => rK,
      f: () => QK,
      g: () => UK,
      i: () => sK
    });
    var pK = iK(414),
      aK = iK(1536),
      AK = iK(2509);
    const XK = 5e3;

    function VK(KK) {
      return KK.code !== pK.m.REQUEST_TO_MATCHMAKING || !0 === KK.debugResult.VK ? null : void 0 !== KK.debugResult.error ? (0, AK.d)(KK.debugResult.error) ? "unreachable" : null : KK.message === pK.q || KK.message === pK.j ? "noServer" : null
    }

    function rK(KK, wK) {
      return aK.c.errorWithCode(KK, pK.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== wK && Number.isFinite(wK) ? {
          retryAfterMs: wK
        } : {}
      })
    }

    function QK(KK) {
      return aK.c.errorWithCode(String(KK), pK.m.REQUEST_TO_MATCHMAKING, {
        error: KK,
        severity: "medium"
      })
    }
    const WK = new WeakSet;

    function UK(KK) {
      WK.add(KK)
    }
    class vK {
      constructor(KK, wK) {
        this.joinSignal = KK, this.onWaiting = wK, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, WK.has(KK) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const iK = function(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const pK = Math.min(Math.max(KK * 2 ** wK, 2e3), 15e3);
            return Math.round(pK * (.75 + .5 * iK()))
          }(KK, null === wK ? this.restartWaits : this.transientWaits),
          pK = performance.now();
        let aK;
        return null === wK ? (this.deadline ??= pK + 18e4, aK = this.deadline) : (this.transientDeadline ??= wK + 6e4, aK = this.transientDeadline), pK + iK > aK ? "over" : (null === wK ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(KK, wK) {
            if (wK.aborted) return Promise.resolve(!1);
            return new Promise((iK => {
              const pK = () => {
                  clearTimeout(aK), iK(!1)
                },
                aK = setTimeout((() => {
                  wK.removeEventListener("abort", pK), iK(!0)
                }), KK);
              wK.addEventListener("abort", pK, {
                once: !0
              })
            }))
          }(iK, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function sK(KK, wK, iK) {
      let pK = KK,
        AK = !1;
      for (;;) {
        var rK;
        if (!pK.result.isError()) return iK.placed(), pK;
        const KK = pK.result.asError(),
          {
            retryAfterMs: QK,
            ...WK
          } = KK.debugResult,
          UK = void 0 === QK ? VK(KK) : null;
        if (void 0 === QK && null === UK) return pK;
        const vK = await iK.waitToAskAgain(null !== QK && void 0 !== QK ? QK : XK, null === UK ? null : null !== (rK = pK.askedAt) && void 0 !== rK ? rK : pK.at);
        if ("left" === vK) return null;
        if ("over" === vK) {
          if (null !== UK && !AK) return pK;
          return {
            result: aK.c.errorWithCode(KK.message, KK.code, {
              ...WK,
              serverWaitEnded: !0
            }),
            at: pK.at,
            askedAt: pK.askedAt
          }
        }
        AK ||= null !== UK, pK = await wK("unreachable" === UK)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);