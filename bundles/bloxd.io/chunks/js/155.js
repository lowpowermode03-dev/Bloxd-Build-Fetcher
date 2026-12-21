export const id = 155;
export const ids = [155, 156];
export const modules = {
  8074: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      h: () => pE
    });
    var uE = XE(1547),
      OE = XE(2032);
    async function pE(EE, mE) {
      try {
        return await OE.b.getGame(EE, mE, !0)
      } catch (XE) {
        if ((0, OE.c)(XE)) throw XE;
        return console.error("Failed to get game, asking again", XE), await OE.b.getGame(EE, mE, !0)
      }
    }
    async function lE(EE) {
      const mE = await fetch(`${uE.clientSideServerUrls.s3Url}/${EE}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === mE.status || 403 === mE.status) return null;
      if (!mE.ok) throw new Error(`Failed to download the texture pack (${mE.status})`);
      return await mE.json()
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
  },
  43936: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      gamePackSource: () => OE
    });
    var uE = XE(8074);

    function OE(EE) {
      return {
        packKey: async mE => (await (0, uE.h)(EE, mE)).customTexturePackKey,
        fetchPack: uE.d
      }
    }
  },
  54771: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      fetchGuestContext: () => ME,
      guestJoinTarget: () => yE,
      guestJoinWithPack: () => AE,
      guestPackForGame: () => eE,
      invalidateGuestTrafficCode: () => TE
    });
    var uE = XE(1575),
      OE = XE(1547),
      pE = XE(2032),
      lE = XE(129),
      UE = XE(41689),
      DE = XE(12910),
      qE = XE(1448),
      CE = XE(41354),
      IE = XE(43936),
      cE = XE(43692);

    function LE() {
      if (lE.featureFlags.useTurnstile) throw new CE.TurnstilePageError
    }

    function ME() {
      return (0, qE.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((EE => (console.warn("the guest context didn't load", EE), null)))
    }
    async function eE(EE, mE, XE, uE) {
      try {
        const OE = await XE;
        if (null === OE) return void console.warn(`the texture pack step for ${EE} has no guest context: the pack in play stays`);
        await mE.packForGame(EE, (0, IE.gamePackSource)(OE), uE)
      } catch (OE) {
        console.warn(`the texture pack step for ${EE} failed: the pack in play stays`, OE)
      }
    }
    async function AE(EE, mE, XE, uE) {
      LE();
      const OE = ME();
      return await XE(((mE, XE) => eE(EE, mE, OE, XE))), yE(EE, mE, uE(), await OE)
    }
    let PE = null,
      oE = null;
    async function JE() {
      if ((null === PE || PE.hasExpired()) && (oE ??= (0, qE.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((EE => {
          PE = EE
        })).finally((() => {
          oE = null
        })), await oE), null === PE) throw new Error("no guest context to post as");
      return PE.getMetricsCookies()
    }
    async function TE() {
      var EE;
      await (null === (EE = PE) || void 0 === EE ? void 0 : EE.invalidateTrafficCode())
    }
    async function yE(EE, mE, XE) {
      let lE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      LE();
      const CE = null !== lE && void 0 !== lE ? lE : await (0, qE.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (PE = CE, CE.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const IE = await async function(EE, mE, XE) {
        const OE = async OE => {
          const lE = performance.now();
          let qE;
          try {
            const lE = await pE.b.matchmakePlayer(EE, mE, XE, (0, UE.d)(), OE);
            qE = "gameServerHost" in lE ? uE.d.value(lE) : (0, DE.e)(lE.failReason)
          } catch (IE) {
            qE = (0, DE.f)(IE)
          }
          return {
            result: qE,
            at: performance.now(),
            askedAt: lE
          }
        }, lE = new DE.c((new AbortController).signal, (() => {})), qE = await (0, DE.k)(await OE(!1), OE, lE);
        if (!qE.result.isError()) return qE.result.getValue();
        const CE = qE.result.asError(),
          {
            error: IE
          } = CE.debugResult;
        if (IE instanceof Error) throw IE;
        if (void 0 !== IE) throw new Error(CE.message);
        throw new Error(`matchmaking refused: ${CE.message}`)
      }(CE, mE, EE), ME = performance.now(), eE = OE.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(IE.gameServerHost);
      if (eE.isError()) throw new Error(`no socket URL for ${IE.gameServerHost}: ${eE.asError().message}`);
      const AE = {
        endpoint: eE.getValue(),
        gameNameWithVariation: IE.gameNameWithVariation,
        lobbyName: IE.lobbyName
      };
      return {
        target: {
          ...await (0, cE.d)(CE, AE, XE, !1),
          postCookies: JE
        },
        matchedAt: ME,
        freshMs: cE.b
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);