export const id = 219;
export const ids = [218, 219];
export const modules = {
  12890: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      f: () => UE
    });
    var uE = XE(937),
      OE = XE(2273);
    class pE {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(EE) || this.marks.set(EE, mE)
      }
      markAnswer(EE, mE) {
        this.mark("ahead" === EE ? "phase_ahead_answered" : "phase_own_answered", mE.at);
        const XE = "ahead" === EE ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === mE.askedAt || this.asks.has(XE) || this.asks.set(XE, {
          sentAtMs: mE.askedAt,
          readAtMs: mE.at
        })
      }
      arrivals() {
        return uE.V.flatMap((EE => {
          const mE = this.asks.get(EE),
            XE = void 0 === mE ? void 0 : (0, OE.g)(mE.sentAtMs, mE.readAtMs);
          return void 0 === XE ? [] : [
            [EE, XE]
          ]
        }))
      }
      marked() {
        return uE.V.flatMap((EE => {
          var mE;
          const XE = null !== (mE = this.marks.get(EE)) && void 0 !== mE ? mE : lE.marks.get(EE);
          return void 0 === XE ? [] : [
            [EE, XE]
          ]
        }))
      }
    }
    const lE = new pE;

    function UE(EE) {
      lE.mark(EE)
    }
  },
  12901: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      h: () => pE,
      i: () => UE,
      k: () => lE,
      m: () => DE
    });
    let uE = null,
      OE = 0;

    function pE(EE, mE) {
      return `${mE}\n${null!==EE&&void 0!==EE?EE:""}`
    }

    function lE(EE) {
      null === EE && OE++, uE = EE
    }

    function UE() {
      return OE
    }

    function DE(EE) {
      const mE = uE;
      return uE = null, null !== mE && mE.key === EE ? mE.settled : null
    }

    function qE(EE, mE, XE, uE) {
      let OE = !1;
      const pE = () => {
        null !== mE && !OE && uE() && (OE = !0, mE())
      };
      null !== mE && setTimeout(pE, 0), EE.then((EE => {
        pE(), XE(EE)
      }))
    }
  },
  12882: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      importClientLoad: () => LE,
      loadWasmPlay: () => JE,
      loadWasmPlayAhead: () => TE,
      loadWasmPreviews: () => yE
    });
    var uE = XE(6181),
      OE = XE(3233),
      pE = XE(2996),
      lE = XE(7222),
      UE = XE(5207),
      DE = XE(7263),
      qE = XE(12890),
      CE = XE(5976),
      IE = XE(33);
    let cE = null;

    function LE() {
      return Promise.all([XE.e(104), XE.e(119), XE.e(296), XE.e(189), XE.e(162), XE.e(280), XE.e(303), XE.e(188), XE.e(302), XE.e(82)]).then((() => XE(43604)))
    }

    function ME() {
      return Promise.all([XE.e(101), XE.e(104), XE.e(119), XE.e(296), XE.e(189), XE.e(162), XE.e(280), XE.e(303), XE.e(279), XE.e(188), XE.e(340), XE.e(325), XE.e(299), XE.e(339), XE.e(310), XE.e(302), XE.e(122), XE.e(341), XE.e(89)]).then((() => XE(43679)))
    }

    function eE() {
      Promise.all([XE.e(100), XE.e(102), XE.e(101), XE.e(103), XE.e(99), XE.e(119), XE.e(337), XE.e(338), XE.e(109), XE.e(325), XE.e(304), XE.e(295), XE.e(122), XE.e(63)]).then((() => XE(43872))).catch((() => {}))
    }
    let AE = null,
      PE = !1;

    function oE() {
      XE.e(343).then((() => XE(43925))).then((EE => {
        EE.loadIconPack()
      }), (EE => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", EE)
      }))
    }

    function JE() {
      return lE.c.cancelDownloadForJoin(), (0, UE.d)(), (0, OE.i)(), (0, DE.f)(), (0, pE.h)(), AE = null, (0, CE.i)() && (0, pE.q)(oE), (0, CE.h)() && (PE || (PE = !0, IE.n.subscribe("gameJoined", (() => {
        AE = null
      })), IE.n.subscribe("gamePlayable", (() => {
        AE = performance.now()
      }))), XE.e(52).then((() => XE(43927))).then((EE => {
        let {
          startJsHeapCutReport: mE
        } = EE;
        mE(AE)
      })).catch((EE => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", EE)
      }))), eE(), LE().then((EE => {
        let {
          startJoinLoad: mE
        } = EE;
        mE()
      }), (() => {})), cE ??= ME().then((EE => ((0, qE.f)("phase_chunk"), EE.startWasmPlay(), (0, qE.f)("phase_start"), EE.followPageUiPack((EE => {
        uE.c.showGamePack(EE)
      })), EE)), (EE => {
        throw cE = null, EE
      })), cE
    }

    function TE() {
      return eE(), XE.e(156).then((() => XE(43936))).catch((() => {})), ME().then((() => {
        (0, qE.f)("phase_chunk")
      }))
    }

    function yE() {
      return ME().then((EE => {
        EE.startWasmPreviews(), EE.prefetchWasmPreviews()
      }))
    }
  },
  12892: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => qE,
      e: () => CE
    });
    var uE = XE(739),
      OE = XE(2433),
      pE = XE(6308),
      lE = XE(6720),
      UE = XE(2387);
    const DE = new WeakSet;

    function qE(EE) {
      return !0 !== EE.zu && !(0, UE.b)(EE.error)
    }

    function CE(EE) {
      const mE = EE.asError(),
        {
          debugResult: XE
        } = mE;
      if (DE.has(XE) || !qE(XE)) return;
      DE.add(XE), console.log("Failed to join lobby:", mE.message);
      const UE = "timedOut" === XE.gameServerUnreachable;
      (0, OE.reportClientError)("matchmake_failed", mE.message, UE ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : uE.o[mE.code]);
      const {
        error: CE
      } = XE;
      if (CE instanceof pE.m && "default" !== CE.packSource) {
        const EE = (0, lE.e)("js", "game" === CE.packSource ? "game" : "page", (0, lE.f)(CE));
        (0, OE.reportClientError)("texture_pack", CE, EE)
      }
    }
  },
  12910: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE,
      e: () => DE,
      f: () => qE,
      g: () => IE,
      k: () => LE
    });
    var uE = XE(739),
      OE = XE(1575),
      pE = XE(2429);
    const lE = 5e3;

    function UE(EE) {
      return EE.code !== uE.o.REQUEST_TO_MATCHMAKING || !0 === EE.debugResult.zu ? null : void 0 !== EE.debugResult.error ? (0, pE.b)(EE.debugResult.error) ? "unreachable" : null : EE.message === uE.r || EE.message === uE.n ? "noServer" : null
    }

    function DE(EE, mE) {
      return OE.d.errorWithCode(EE, uE.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== mE && Number.isFinite(mE) ? {
          retryAfterMs: mE
        } : {}
      })
    }

    function qE(EE) {
      return OE.d.errorWithCode(String(EE), uE.o.REQUEST_TO_MATCHMAKING, {
        error: EE,
        severity: "medium"
      })
    }
    const CE = new WeakSet;

    function IE(EE) {
      CE.add(EE)
    }
    class cE {
      constructor(EE, mE) {
        this.joinSignal = EE, this.onWaiting = mE, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, CE.has(EE) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const XE = function(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const uE = Math.min(Math.max(EE * 2 ** mE, 2e3), 15e3);
            return Math.round(uE * (.75 + .5 * XE()))
          }(EE, null === mE ? this.restartWaits : this.transientWaits),
          uE = performance.now();
        let OE;
        return null === mE ? (this.deadline ??= uE + 18e4, OE = this.deadline) : (this.transientDeadline ??= mE + 6e4, OE = this.transientDeadline), uE + XE > OE ? "over" : (null === mE ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(EE, mE) {
            if (mE.aborted) return Promise.resolve(!1);
            return new Promise((XE => {
              const uE = () => {
                  clearTimeout(OE), XE(!1)
                },
                OE = setTimeout((() => {
                  mE.removeEventListener("abort", uE), XE(!0)
                }), EE);
              mE.addEventListener("abort", uE, {
                once: !0
              })
            }))
          }(XE, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function LE(EE, mE, XE) {
      let uE = EE,
        pE = !1;
      for (;;) {
        var DE;
        if (!uE.result.isError()) return XE.placed(), uE;
        const EE = uE.result.asError(),
          {
            retryAfterMs: qE,
            ...CE
          } = EE.debugResult,
          IE = void 0 === qE ? UE(EE) : null;
        if (void 0 === qE && null === IE) return uE;
        const cE = await XE.waitToAskAgain(null !== qE && void 0 !== qE ? qE : lE, null === IE ? null : null !== (DE = uE.askedAt) && void 0 !== DE ? DE : uE.at);
        if ("left" === cE) return null;
        if ("over" === cE) {
          if (null !== IE && !pE) return uE;
          return {
            result: OE.d.errorWithCode(EE.message, EE.code, {
              ...CE,
              serverWaitEnded: !0
            }),
            at: uE.at,
            askedAt: uE.askedAt
          }
        }
        pE ||= null !== IE, uE = await mE("unreachable" === IE)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);