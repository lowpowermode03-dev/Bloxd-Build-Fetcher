export const id = 160;
export const ids = [160, 161];
export const modules = {
  8845: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      f: () => AK
    });
    var pK = iK(1505),
      aK = iK(2018);
    async function AK(KK, wK) {
      try {
        return await aK.e.getGame(KK, wK, !0)
      } catch (iK) {
        if ((0, aK.f)(iK)) throw iK;
        return console.error("Failed to get game, asking again", iK), await aK.e.getGame(KK, wK, !0)
      }
    }
    async function XK(KK) {
      const wK = await fetch(`${pK.clientSideServerUrls.s3Url}/${KK}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === wK.status || 403 === wK.status) return null;
      if (!wK.ok) throw new Error(`Failed to download the texture pack (${wK.status})`);
      return await wK.json()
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
  },
  44878: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      gamePackSource: () => aK
    });
    var pK = iK(8845);

    function aK(KK) {
      return {
        packKey: async wK => (await (0, pK.f)(KK, wK)).customTexturePackKey,
        fetchPack: pK.b
      }
    }
  },
  56085: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      fetchGuestContext: () => jK,
      guestJoinTarget: () => qK,
      guestJoinWithPack: () => RK,
      guestPackForGame: () => tK,
      invalidateGuestTrafficCode: () => YK
    });
    var pK = iK(1536),
      aK = iK(1505),
      AK = iK(2018),
      XK = iK(96),
      VK = iK(42662),
      rK = iK(13988),
      QK = iK(1403),
      WK = iK(42292),
      UK = iK(44878),
      vK = iK(44595);

    function sK() {
      if (XK.featureFlags.useTurnstile) throw new WK.TurnstilePageError
    }

    function jK() {
      return (0, QK.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((KK => (console.warn("the guest context didn't load", KK), null)))
    }
    async function tK(KK, wK, iK, pK) {
      try {
        const aK = await iK;
        if (null === aK) return void console.warn(`the texture pack step for ${KK} has no guest context: the pack in play stays`);
        await wK.packForGame(KK, (0, UK.gamePackSource)(aK), pK)
      } catch (aK) {
        console.warn(`the texture pack step for ${KK} failed: the pack in play stays`, aK)
      }
    }
    async function RK(KK, wK, iK, pK) {
      sK();
      const aK = jK();
      return await iK(((wK, iK) => tK(KK, wK, aK, iK))), qK(KK, wK, pK(), await aK)
    }
    let cK = null,
      PK = null;
    async function uK() {
      if ((null === cK || cK.hasExpired()) && (PK ??= (0, QK.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((KK => {
          cK = KK
        })).finally((() => {
          PK = null
        })), await PK), null === cK) throw new Error("no guest context to post as");
      return cK.getMetricsCookies()
    }
    async function YK() {
      var KK;
      await (null === (KK = cK) || void 0 === KK ? void 0 : KK.invalidateTrafficCode())
    }
    async function qK(KK, wK, iK) {
      let XK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      sK();
      const WK = null !== XK && void 0 !== XK ? XK : await (0, QK.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (cK = WK, WK.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const UK = await async function(KK, wK, iK) {
        const aK = async aK => {
          const XK = performance.now();
          let QK;
          try {
            const XK = await AK.e.matchmakePlayer(KK, wK, iK, (0, VK.c)(), aK);
            QK = "gameServerHost" in XK ? pK.c.value(XK) : (0, rK.d)(XK.failReason)
          } catch (UK) {
            QK = (0, rK.f)(UK)
          }
          return {
            result: QK,
            at: performance.now(),
            askedAt: XK
          }
        }, XK = new rK.b((new AbortController).signal, (() => {})), QK = await (0, rK.i)(await aK(!1), aK, XK);
        if (!QK.result.isError()) return QK.result.getValue();
        const WK = QK.result.asError(),
          {
            error: UK
          } = WK.debugResult;
        if (UK instanceof Error) throw UK;
        if (void 0 !== UK) throw new Error(WK.message);
        throw new Error(`matchmaking refused: ${WK.message}`)
      }(WK, wK, KK), jK = performance.now(), tK = aK.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(UK.gameServerHost);
      if (tK.isError()) throw new Error(`no socket URL for ${UK.gameServerHost}: ${tK.asError().message}`);
      const RK = {
        endpoint: tK.getValue(),
        gameNameWithVariation: UK.gameNameWithVariation,
        lobbyName: UK.lobbyName
      };
      return {
        target: {
          ...await (0, vK.f)(WK, RK, iK, !1),
          postCookies: uK
        },
        matchedAt: jK,
        freshMs: vK.b
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);