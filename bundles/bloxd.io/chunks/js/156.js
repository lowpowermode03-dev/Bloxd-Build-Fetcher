export const id = 156;
export const ids = [156, 157];
export const modules = {
  7897: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      h: () => aI
    });
    var AI = eI(1451),
      XI = eI(1905);
    async function aI(II, LI) {
      try {
        return await XI.b.getGame(II, LI, !0)
      } catch (eI) {
        if ((0, XI.c)(eI)) throw eI;
        return console.error("Failed to get game, asking again", eI), await XI.b.getGame(II, LI, !0)
      }
    }
    async function KI(II) {
      const LI = await fetch(`${AI.clientSideServerUrls.s3Url}/${II}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === LI.status || 403 === LI.status) return null;
      if (!LI.ok) throw new Error(`Failed to download the texture pack (${LI.status})`);
      return await LI.json()
    }
  },
  12943: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI,
      d: () => fI,
      g: () => GI,
      j: () => yI,
      m: () => HI
    });
    var AI = eI(707),
      XI = eI(1490),
      aI = eI(2331);
    const KI = 5e3;

    function SI(II) {
      return II.code !== AI.o.REQUEST_TO_MATCHMAKING || !0 === II.debugResult.VL ? null : void 0 !== II.debugResult.error ? (0, aI.b)(II.debugResult.error) ? "unreachable" : null : II.message === AI.r || II.message === AI.k ? "noServer" : null
    }

    function fI(II, LI) {
      return XI.c.errorWithCode(II, AI.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== LI && Number.isFinite(LI) ? {
          retryAfterMs: LI
        } : {}
      })
    }

    function GI(II) {
      return XI.c.errorWithCode(String(II), AI.o.REQUEST_TO_MATCHMAKING, {
        error: II,
        severity: "medium"
      })
    }
    const uI = new WeakSet;

    function yI(II) {
      uI.add(II)
    }
    class TI {
      constructor(II, LI) {
        this.joinSignal = II, this.onWaiting = LI, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, uI.has(II) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const eI = function(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const AI = Math.min(Math.max(II * 2 ** LI, 2e3), 15e3);
            return Math.round(AI * (.75 + .5 * eI()))
          }(II, null === LI ? this.restartWaits : this.transientWaits),
          AI = performance.now();
        let XI;
        return null === LI ? (this.deadline ??= AI + 18e4, XI = this.deadline) : (this.transientDeadline ??= LI + 6e4, XI = this.transientDeadline), AI + eI > XI ? "over" : (null === LI ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(II, LI) {
            if (LI.aborted) return Promise.resolve(!1);
            return new Promise((eI => {
              const AI = () => {
                  clearTimeout(XI), eI(!1)
                },
                XI = setTimeout((() => {
                  LI.removeEventListener("abort", AI), eI(!0)
                }), II);
              LI.addEventListener("abort", AI, {
                once: !0
              })
            }))
          }(eI, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function HI(II, LI, eI) {
      let AI = II,
        aI = !1;
      for (;;) {
        var fI;
        if (!AI.result.isError()) return eI.placed(), AI;
        const II = AI.result.asError(),
          {
            retryAfterMs: GI,
            ...uI
          } = II.debugResult,
          yI = void 0 === GI ? SI(II) : null;
        if (void 0 === GI && null === yI) return AI;
        const TI = await eI.waitToAskAgain(null !== GI && void 0 !== GI ? GI : KI, null === yI ? null : null !== (fI = AI.askedAt) && void 0 !== fI ? fI : AI.at);
        if ("left" === TI) return null;
        if ("over" === TI) {
          if (null !== yI && !aI) return AI;
          return {
            result: XI.c.errorWithCode(II.message, II.code, {
              ...uI,
              serverWaitEnded: !0
            }),
            at: AI.at,
            askedAt: AI.askedAt
          }
        }
        aI ||= null !== yI, AI = await LI("unreachable" === yI)
      }
    }
  },
  44331: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      gamePackSource: () => XI
    });
    var AI = eI(7897);

    function XI(II) {
      return {
        packKey: async LI => (await (0, AI.h)(II, LI)).customTexturePackKey,
        fetchPack: AI.e
      }
    }
  },
  55451: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      fetchGuestContext: () => vI,
      guestJoinTarget: () => dI,
      guestJoinWithPack: () => JI,
      guestPackForGame: () => cI,
      invalidateGuestTrafficCode: () => zI
    });
    var AI = eI(1490),
      XI = eI(1451),
      aI = eI(1905),
      KI = eI(121),
      SI = eI(42085),
      fI = eI(12943),
      GI = eI(1374),
      uI = eI(41746),
      yI = eI(44331),
      TI = eI(44066);

    function HI() {
      if (KI.featureFlags.useTurnstile) throw new uI.TurnstilePageError
    }

    function vI() {
      return (0, GI.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((II => (console.warn("the guest context didn't load", II), null)))
    }
    async function cI(II, LI, eI, AI) {
      try {
        const XI = await eI;
        if (null === XI) return void console.warn(`the texture pack step for ${II} has no guest context: the pack in play stays`);
        await LI.packForGame(II, (0, yI.gamePackSource)(XI), AI)
      } catch (XI) {
        console.warn(`the texture pack step for ${II} failed: the pack in play stays`, XI)
      }
    }
    async function JI(II, LI, eI, AI) {
      HI();
      const XI = vI();
      return await eI(((LI, eI) => cI(II, LI, XI, eI))), dI(II, LI, AI(), await XI)
    }
    let BI = null,
      hI = null;
    async function pI() {
      if ((null === BI || BI.hasExpired()) && (hI ??= (0, GI.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((II => {
          BI = II
        })).finally((() => {
          hI = null
        })), await hI), null === BI) throw new Error("no guest context to post as");
      return BI.getMetricsCookies()
    }
    async function zI() {
      var II;
      await (null === (II = BI) || void 0 === II ? void 0 : II.invalidateTrafficCode())
    }
    async function dI(II, LI, eI) {
      let KI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      HI();
      const uI = null !== KI && void 0 !== KI ? KI : await (0, GI.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (BI = uI, uI.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const yI = await async function(II, LI, eI) {
        const XI = async XI => {
          const KI = performance.now();
          let GI;
          try {
            const KI = await aI.b.matchmakePlayer(II, LI, eI, (0, SI.d)(), XI);
            GI = "gameServerHost" in KI ? AI.c.value(KI) : (0, fI.d)(KI.failReason)
          } catch (yI) {
            GI = (0, fI.g)(yI)
          }
          return {
            result: GI,
            at: performance.now(),
            askedAt: KI
          }
        }, KI = new fI.b((new AbortController).signal, (() => {})), GI = await (0, fI.m)(await XI(!1), XI, KI);
        if (!GI.result.isError()) return GI.result.getValue();
        const uI = GI.result.asError(),
          {
            error: yI
          } = uI.debugResult;
        if (yI instanceof Error) throw yI;
        if (void 0 !== yI) throw new Error(uI.message);
        throw new Error(`matchmaking refused: ${uI.message}`)
      }(uI, LI, II), vI = performance.now(), cI = XI.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(yI.gameServerHost);
      if (cI.isError()) throw new Error(`no socket URL for ${yI.gameServerHost}: ${cI.asError().message}`);
      const JI = {
        endpoint: cI.getValue(),
        gameNameWithVariation: yI.gameNameWithVariation,
        lobbyName: yI.lobbyName
      };
      return {
        target: {
          ...await (0, TI.d)(uI, JI, eI, !1),
          postCookies: pI
        },
        matchedAt: vI,
        freshMs: TI.c
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);