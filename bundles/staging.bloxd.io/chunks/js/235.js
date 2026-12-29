export const id = 235;
export const ids = [234, 235];
export const modules = {
  13719: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      d: () => vh
    });
    var xh = Bh(886),
      Vh = Bh(2208);
    class kh {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(hh) || this.marks.set(hh, bh)
      }
      markAnswer(hh, bh) {
        this.mark("ahead" === hh ? "phase_ahead_answered" : "phase_own_answered", bh.at);
        const Bh = "ahead" === hh ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === bh.askedAt || this.asks.has(Bh) || this.asks.set(Bh, {
          sentAtMs: bh.askedAt,
          readAtMs: bh.at
        })
      }
      arrivals() {
        return xh.qb.flatMap((hh => {
          const bh = this.asks.get(hh),
            Bh = void 0 === bh ? void 0 : (0, Vh.c)(bh.sentAtMs, bh.readAtMs);
          return void 0 === Bh ? [] : [
            [hh, Bh]
          ]
        }))
      }
      marked() {
        return xh.qb.flatMap((hh => {
          var bh;
          const Bh = null !== (bh = this.marks.get(hh)) && void 0 !== bh ? bh : Oh.marks.get(hh);
          return void 0 === Bh ? [] : [
            [hh, Bh]
          ]
        }))
      }
    }
    const Oh = new kh;

    function vh(hh) {
      Oh.mark(hh)
    }
  },
  13734: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      c: () => kh,
      f: () => vh,
      j: () => Oh,
      k: () => Zh
    });
    let xh = null,
      Vh = 0;

    function kh(hh, bh) {
      return `${bh}\n${null!==hh&&void 0!==hh?hh:""}`
    }

    function Oh(hh) {
      null === hh && Vh++, xh = hh
    }

    function vh() {
      return Vh
    }

    function Zh(hh) {
      const bh = xh;
      return xh = null, null !== bh && bh.key === hh ? bh.settled : null
    }

    function Rh(hh, bh, Bh, xh) {
      let Vh = !1;
      const kh = () => {
        null !== bh && !Vh && xh() && (Vh = !0, bh())
      };
      null !== bh && setTimeout(kh, 0), hh.then((hh => {
        kh(), Bh(hh)
      }))
    }
  },
  13710: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      importClientLoad: () => Th,
      loadWasmPlay: () => mh,
      loadWasmPlayAhead: () => wh,
      loadWasmPreviews: () => lh
    });
    var xh = Bh(6654),
      Vh = Bh(3607),
      kh = Bh(3052),
      Oh = Bh(7672),
      vh = Bh(5793),
      Zh = Bh(7696),
      Rh = Bh(13719),
      nh = Bh(6408),
      oh = Bh(23);
    let Wh = null;

    function Th() {
      return Promise.all([Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(152), Bh.e(172), Bh.e(123), Bh.e(316), Bh.e(305), Bh.e(205), Bh.e(315), Bh.e(84)]).then((() => Bh(44473)))
    }

    function Hh() {
      return Promise.all([Bh.e(103), Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(166), Bh.e(152), Bh.e(172), Bh.e(123), Bh.e(316), Bh.e(305), Bh.e(312), Bh.e(290), Bh.e(205), Bh.e(349), Bh.e(335), Bh.e(311), Bh.e(322), Bh.e(315), Bh.e(126), Bh.e(91)]).then((() => Bh(44531)))
    }

    function th() {
      Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(122), Bh.e(347), Bh.e(348), Bh.e(312), Bh.e(111), Bh.e(335), Bh.e(124), Bh.e(307), Bh.e(126), Bh.e(65)]).then((() => Bh(44797))).catch((() => {}))
    }
    let fh = null,
      Xh = !1;

    function Kh() {
      Bh.e(351).then((() => Bh(44847))).then((hh => {
        hh.loadIconPack()
      }), (hh => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", hh)
      }))
    }

    function mh() {
      return Oh.c.cancelDownloadForJoin(), (0, vh.e)(), (0, Vh.e)(), (0, Zh.h)(), (0, kh.h)(), fh = null, (0, nh.j)() && (0, kh.q)(Kh), (0, nh.g)() && (Xh || (Xh = !0, oh.i.subscribe("gameJoined", (() => {
        fh = null
      })), oh.i.subscribe("gamePlayable", (() => {
        fh = performance.now()
      }))), Bh.e(54).then((() => Bh(44854))).then((hh => {
        let {
          startJsHeapCutReport: bh
        } = hh;
        bh(fh)
      })).catch((hh => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", hh)
      }))), th(), Th().then((hh => {
        let {
          startJoinLoad: bh
        } = hh;
        bh()
      }), (() => {})), Wh ??= Hh().then((hh => ((0, Rh.d)("phase_chunk"), hh.startWasmPlay(), (0, Rh.d)("phase_start"), hh.followPageUiPack((hh => {
        xh.c.showGamePack(hh)
      })), hh)), (hh => {
        throw Wh = null, hh
      })), Wh
    }

    function wh() {
      return th(), Bh.e(161).then((() => Bh(44861))).catch((() => {})), Hh().then((() => {
        (0, Rh.d)("phase_chunk")
      }))
    }

    function lh() {
      return Hh().then((hh => {
        hh.startWasmPreviews(), hh.prefetchWasmPreviews()
      }))
    }
  },
  13725: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      c: () => nh
    });
    var xh = Bh(395),
      Vh = Bh(2419),
      kh = Bh(6757),
      Oh = Bh(7205),
      vh = Bh(2372);
    const Zh = new WeakSet;

    function Rh(hh) {
      return !0 !== hh.Zh && !(0, vh.b)(hh.error)
    }

    function nh(hh) {
      const bh = hh.asError(),
        {
          debugResult: Bh
        } = bh;
      if (Zh.has(Bh) || !Rh(Bh)) return;
      Zh.add(Bh), console.log("Failed to join lobby:", bh.message);
      const vh = "timedOut" === Bh.gameServerUnreachable;
      (0, Vh.reportClientError)("matchmake_failed", bh.message, vh ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : xh.j[bh.code]);
      const {
        error: nh
      } = Bh;
      if (nh instanceof kh.o && "default" !== nh.packSource) {
        const hh = (0, Oh.f)("js", "game" === nh.packSource ? "game" : "page", (0, Oh.j)(nh));
        (0, Vh.reportClientError)("texture_pack", nh, hh)
      }
    }
  },
  13743: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      g: () => Zh,
      j: () => Rh,
      k: () => oh,
      l: () => Th
    });
    var xh = Bh(395),
      Vh = Bh(1508),
      kh = Bh(2410);
    const Oh = 5e3;

    function vh(hh) {
      return hh.code !== xh.j.REQUEST_TO_MATCHMAKING || !0 === hh.debugResult.Zh ? null : void 0 !== hh.debugResult.error ? (0, kh.e)(hh.debugResult.error) ? "unreachable" : null : hh.message === xh.l || hh.message === xh.i ? "noServer" : null
    }

    function Zh(hh, bh) {
      return Vh.c.errorWithCode(hh, xh.j.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== bh && Number.isFinite(bh) ? {
          retryAfterMs: bh
        } : {}
      })
    }

    function Rh(hh) {
      return Vh.c.errorWithCode(String(hh), xh.j.REQUEST_TO_MATCHMAKING, {
        error: hh,
        severity: "medium"
      })
    }
    const nh = new WeakSet;

    function oh(hh) {
      nh.add(hh)
    }
    class Wh {
      constructor(hh, bh) {
        this.joinSignal = hh, this.onWaiting = bh, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, nh.has(hh) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Bh = function(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const xh = Math.min(Math.max(hh * 2 ** bh, 2e3), 15e3);
            return Math.round(xh * (.75 + .5 * Bh()))
          }(hh, null === bh ? this.restartWaits : this.transientWaits),
          xh = performance.now();
        let Vh;
        return null === bh ? (this.deadline ??= xh + 18e4, Vh = this.deadline) : (this.transientDeadline ??= bh + 6e4, Vh = this.transientDeadline), xh + Bh > Vh ? "over" : (null === bh ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(hh, bh) {
            if (bh.aborted) return Promise.resolve(!1);
            return new Promise((Bh => {
              const xh = () => {
                  clearTimeout(Vh), Bh(!1)
                },
                Vh = setTimeout((() => {
                  bh.removeEventListener("abort", xh), Bh(!0)
                }), hh);
              bh.addEventListener("abort", xh, {
                once: !0
              })
            }))
          }(Bh, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Th(hh, bh, Bh) {
      let xh = hh,
        kh = !1;
      for (;;) {
        var Zh;
        if (!xh.result.isError()) return Bh.placed(), xh;
        const hh = xh.result.asError(),
          {
            retryAfterMs: Rh,
            ...nh
          } = hh.debugResult,
          oh = void 0 === Rh ? vh(hh) : null;
        if (void 0 === Rh && null === oh) return xh;
        const Wh = await Bh.waitToAskAgain(null !== Rh && void 0 !== Rh ? Rh : Oh, null === oh ? null : null !== (Zh = xh.askedAt) && void 0 !== Zh ? Zh : xh.at);
        if ("left" === Wh) return null;
        if ("over" === Wh) {
          if (null !== oh && !kh) return xh;
          return {
            result: Vh.c.errorWithCode(hh.message, hh.code, {
              ...nh,
              serverWaitEnded: !0
            }),
            at: xh.at,
            askedAt: xh.askedAt
          }
        }
        kh ||= null !== oh, xh = await bh("unreachable" === oh)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);