export const id = 161;
export const ids = [161, 162];
export const modules = {
  8782: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      i: () => kD
    });
    var cD = aD(1530),
      mD = aD(2062);
    async function kD(DD, ED) {
      try {
        return await mD.b.getGame(DD, ED, !0)
      } catch (aD) {
        if ((0, mD.c)(aD)) throw aD;
        return console.error("Failed to get game, asking again", aD), await mD.b.getGame(DD, ED, !0)
      }
    }
    async function TD(DD) {
      const ED = await fetch(`${cD.clientSideServerUrls.s3Url}/${DD}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ED.status || 403 === ED.status) return null;
      if (!ED.ok) throw new Error(`Failed to download the texture pack (${ED.status})`);
      return await ED.json()
    }
  },
  13881: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD,
      e: () => nD,
      h: () => sD,
      k: () => uD,
      n: () => SD
    });
    var cD = aD(412),
      mD = aD(1555),
      kD = aD(2529);
    const TD = 5e3;

    function vD(DD) {
      return DD.code !== cD.p.REQUEST_TO_MATCHMAKING || !0 === DD.debugResult.ka ? null : void 0 !== DD.debugResult.error ? (0, kD.h)(DD.debugResult.error) ? "unreachable" : null : DD.message === cD.s || DD.message === cD.m ? "noServer" : null
    }

    function nD(DD, ED) {
      return mD.c.errorWithCode(DD, cD.p.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== ED && Number.isFinite(ED) ? {
          retryAfterMs: ED
        } : {}
      })
    }

    function sD(DD) {
      return mD.c.errorWithCode(String(DD), cD.p.REQUEST_TO_MATCHMAKING, {
        error: DD,
        severity: "medium"
      })
    }
    const ID = new WeakSet;

    function uD(DD) {
      ID.add(DD)
    }
    class yD {
      constructor(DD, ED) {
        this.joinSignal = DD, this.onWaiting = ED, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, ID.has(DD) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const aD = function(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const cD = Math.min(Math.max(DD * 2 ** ED, 2e3), 15e3);
            return Math.round(cD * (.75 + .5 * aD()))
          }(DD, null === ED ? this.restartWaits : this.transientWaits),
          cD = performance.now();
        let mD;
        return null === ED ? (this.deadline ??= cD + 18e4, mD = this.deadline) : (this.transientDeadline ??= ED + 6e4, mD = this.transientDeadline), cD + aD > mD ? "over" : (null === ED ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(DD, ED) {
            if (ED.aborted) return Promise.resolve(!1);
            return new Promise((aD => {
              const cD = () => {
                  clearTimeout(mD), aD(!1)
                },
                mD = setTimeout((() => {
                  ED.removeEventListener("abort", cD), aD(!0)
                }), DD);
              ED.addEventListener("abort", cD, {
                once: !0
              })
            }))
          }(aD, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function SD(DD, ED, aD) {
      let cD = DD,
        kD = !1;
      for (;;) {
        var nD;
        if (!cD.result.isError()) return aD.placed(), cD;
        const DD = cD.result.asError(),
          {
            retryAfterMs: sD,
            ...ID
          } = DD.debugResult,
          uD = void 0 === sD ? vD(DD) : null;
        if (void 0 === sD && null === uD) return cD;
        const yD = await aD.waitToAskAgain(null !== sD && void 0 !== sD ? sD : TD, null === uD ? null : null !== (nD = cD.askedAt) && void 0 !== nD ? nD : cD.at);
        if ("left" === yD) return null;
        if ("over" === yD) {
          if (null !== uD && !kD) return cD;
          return {
            result: mD.c.errorWithCode(DD.message, DD.code, {
              ...ID,
              serverWaitEnded: !0
            }),
            at: cD.at,
            askedAt: cD.askedAt
          }
        }
        kD ||= null !== uD, cD = await ED("unreachable" === uD)
      }
    }
  },
  45230: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      gamePackSource: () => mD
    });
    var cD = aD(8782);

    function mD(DD) {
      return {
        packKey: async ED => (await (0, cD.i)(DD, ED)).customTexturePackKey,
        fetchPack: cD.e
      }
    }
  },
  56301: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      fetchGuestContext: () => CD,
      guestJoinTarget: () => wD,
      guestJoinWithPack: () => jD,
      guestPackForGame: () => FD,
      invalidateGuestTrafficCode: () => WD
    });
    var cD = aD(1555),
      mD = aD(1530),
      kD = aD(2062),
      TD = aD(104),
      vD = aD(42970),
      nD = aD(13881),
      sD = aD(1456),
      ID = aD(42596),
      uD = aD(45230),
      yD = aD(44948);

    function SD() {
      if (TD.featureFlags.useTurnstile) throw new ID.TurnstilePageError
    }

    function CD() {
      return (0, sD.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((DD => (console.warn("the guest context didn't load", DD), null)))
    }
    async function FD(DD, ED, aD, cD) {
      try {
        const mD = await aD;
        if (null === mD) return void console.warn(`the texture pack step for ${DD} has no guest context: the pack in play stays`);
        await ED.packForGame(DD, (0, uD.gamePackSource)(mD), cD)
      } catch (mD) {
        console.warn(`the texture pack step for ${DD} failed: the pack in play stays`, mD)
      }
    }
    async function jD(DD, ED, aD, cD) {
      SD();
      const mD = CD();
      return await aD(((ED, aD) => FD(DD, ED, mD, aD))), wD(DD, ED, cD(), await mD)
    }
    let VD = null,
      eD = null;
    async function bD() {
      if ((null === VD || VD.hasExpired()) && (eD ??= (0, sD.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((DD => {
          VD = DD
        })).finally((() => {
          eD = null
        })), await eD), null === VD) throw new Error("no guest context to post as");
      return VD.getMetricsCookies()
    }
    async function WD() {
      var DD;
      await (null === (DD = VD) || void 0 === DD ? void 0 : DD.invalidateTrafficCode())
    }
    async function wD(DD, ED, aD) {
      let TD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      SD();
      const ID = null !== TD && void 0 !== TD ? TD : await (0, sD.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (VD = ID, ID.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const uD = await async function(DD, ED, aD) {
        const mD = async mD => {
          const TD = performance.now();
          let sD;
          try {
            const TD = await kD.b.matchmakePlayer(DD, ED, aD, (0, vD.c)(), mD);
            sD = "gameServerHost" in TD ? cD.c.value(TD) : (0, nD.e)(TD.failReason)
          } catch (uD) {
            sD = (0, nD.h)(uD)
          }
          return {
            result: sD,
            at: performance.now(),
            askedAt: TD
          }
        }, TD = new nD.d((new AbortController).signal, (() => {})), sD = await (0, nD.n)(await mD(!1), mD, TD);
        if (!sD.result.isError()) return sD.result.getValue();
        const ID = sD.result.asError(),
          {
            error: uD
          } = ID.debugResult;
        if (uD instanceof Error) throw uD;
        if (void 0 !== uD) throw new Error(ID.message);
        throw new Error(`matchmaking refused: ${ID.message}`)
      }(ID, ED, DD), CD = performance.now(), FD = mD.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(uD.gameServerHost);
      if (FD.isError()) throw new Error(`no socket URL for ${uD.gameServerHost}: ${FD.asError().message}`);
      const jD = {
        endpoint: FD.getValue(),
        gameNameWithVariation: uD.gameNameWithVariation,
        lobbyName: uD.lobbyName
      };
      return {
        target: {
          ...await (0, yD.f)(ID, jD, aD, !1),
          postCookies: bD
        },
        matchedAt: CD,
        freshMs: yD.b
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);