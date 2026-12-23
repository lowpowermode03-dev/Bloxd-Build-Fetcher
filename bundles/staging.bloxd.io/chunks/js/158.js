export const id = 158;
export const ids = [158, 159];
export const modules = {
  8101: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      c: () => lV
    });
    var kV = FV(1572),
      iV = FV(2019);
    async function lV(VV, GV) {
      try {
        return await iV.e.getGame(VV, GV, !0)
      } catch (FV) {
        if ((0, iV.f)(FV)) throw FV;
        return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
      }
    }
    async function fV(VV) {
      const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === GV.status || 403 === GV.status) return null;
      if (!GV.ok) throw new Error(`Failed to download the texture pack (${GV.status})`);
      return await GV.json()
    }
  },
  13157: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => MV,
      h: () => yV,
      l: () => IV,
      n: () => XV,
      q: () => LV
    });
    var kV = FV(453),
      iV = FV(1614),
      lV = FV(2459);
    const fV = 5e3;

    function KV(VV) {
      return VV.code !== kV.o.REQUEST_TO_MATCHMAKING || !0 === VV.debugResult.uG ? null : void 0 !== VV.debugResult.error ? (0, lV.c)(VV.debugResult.error) ? "unreachable" : null : VV.message === kV.p || VV.message === kV.m ? "noServer" : null
    }

    function yV(VV, GV) {
      return iV.c.errorWithCode(VV, kV.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== GV && Number.isFinite(GV) ? {
          retryAfterMs: GV
        } : {}
      })
    }

    function IV(VV) {
      return iV.c.errorWithCode(String(VV), kV.o.REQUEST_TO_MATCHMAKING, {
        error: VV,
        severity: "medium"
      })
    }
    const dV = new WeakSet;

    function XV(VV) {
      dV.add(VV)
    }
    class MV {
      constructor(VV, GV) {
        this.joinSignal = VV, this.onWaiting = GV, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, dV.has(VV) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const FV = function(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const kV = Math.min(Math.max(VV * 2 ** GV, 2e3), 15e3);
            return Math.round(kV * (.75 + .5 * FV()))
          }(VV, null === GV ? this.restartWaits : this.transientWaits),
          kV = performance.now();
        let iV;
        return null === GV ? (this.deadline ??= kV + 18e4, iV = this.deadline) : (this.transientDeadline ??= GV + 6e4, iV = this.transientDeadline), kV + FV > iV ? "over" : (null === GV ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(VV, GV) {
            if (GV.aborted) return Promise.resolve(!1);
            return new Promise((FV => {
              const kV = () => {
                  clearTimeout(iV), FV(!1)
                },
                iV = setTimeout((() => {
                  GV.removeEventListener("abort", kV), FV(!0)
                }), VV);
              GV.addEventListener("abort", kV, {
                once: !0
              })
            }))
          }(FV, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function LV(VV, GV, FV) {
      let kV = VV,
        lV = !1;
      for (;;) {
        var yV;
        if (!kV.result.isError()) return FV.placed(), kV;
        const VV = kV.result.asError(),
          {
            retryAfterMs: IV,
            ...dV
          } = VV.debugResult,
          XV = void 0 === IV ? KV(VV) : null;
        if (void 0 === IV && null === XV) return kV;
        const MV = await FV.waitToAskAgain(null !== IV && void 0 !== IV ? IV : fV, null === XV ? null : null !== (yV = kV.askedAt) && void 0 !== yV ? yV : kV.at);
        if ("left" === MV) return null;
        if ("over" === MV) {
          if (null !== XV && !lV) return kV;
          return {
            result: iV.c.errorWithCode(VV.message, VV.code, {
              ...dV,
              serverWaitEnded: !0
            }),
            at: kV.at,
            askedAt: kV.askedAt
          }
        }
        lV ||= null !== XV, kV = await GV("unreachable" === XV)
      }
    }
  },
  44358: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      gamePackSource: () => iV
    });
    var kV = FV(8101);

    function iV(VV) {
      return {
        packKey: async GV => (await (0, kV.c)(VV, GV)).customTexturePackKey,
        fetchPack: kV.b
      }
    }
  },
  55208: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      fetchGuestContext: () => jV,
      guestJoinTarget: () => OV,
      guestJoinWithPack: () => eV,
      guestPackForGame: () => RV,
      invalidateGuestTrafficCode: () => oV
    });
    var kV = FV(1614),
      iV = FV(1572),
      lV = FV(2019),
      fV = FV(116),
      KV = FV(42102),
      yV = FV(13157),
      IV = FV(1475),
      dV = FV(41744),
      XV = FV(44358),
      MV = FV(44127);

    function LV() {
      if (fV.featureFlags.useTurnstile) throw new dV.TurnstilePageError
    }

    function jV() {
      return (0, IV.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((VV => (console.warn("the guest context didn't load", VV), null)))
    }
    async function RV(VV, GV, FV, kV) {
      try {
        const iV = await FV;
        if (null === iV) return void console.warn(`the texture pack step for ${VV} has no guest context: the pack in play stays`);
        await GV.packForGame(VV, (0, XV.gamePackSource)(iV), kV)
      } catch (iV) {
        console.warn(`the texture pack step for ${VV} failed: the pack in play stays`, iV)
      }
    }
    async function eV(VV, GV, FV, kV) {
      LV();
      const iV = jV();
      return await FV(((GV, FV) => RV(VV, GV, iV, FV))), OV(VV, GV, kV(), await iV)
    }
    let gV = null,
      YV = null;
    async function wV() {
      if ((null === gV || gV.hasExpired()) && (YV ??= (0, IV.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((VV => {
          gV = VV
        })).finally((() => {
          YV = null
        })), await YV), null === gV) throw new Error("no guest context to post as");
      return gV.getMetricsCookies()
    }
    async function oV() {
      var VV;
      await (null === (VV = gV) || void 0 === VV ? void 0 : VV.invalidateTrafficCode())
    }
    async function OV(VV, GV, FV) {
      let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      LV();
      const dV = null !== fV && void 0 !== fV ? fV : await (0, IV.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (gV = dV, dV.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const XV = await async function(VV, GV, FV) {
        const iV = async iV => {
          const fV = performance.now();
          let IV;
          try {
            const fV = await lV.e.matchmakePlayer(VV, GV, FV, (0, KV.d)(), iV);
            IV = "gameServerHost" in fV ? kV.c.value(fV) : (0, yV.h)(fV.failReason)
          } catch (XV) {
            IV = (0, yV.l)(XV)
          }
          return {
            result: IV,
            at: performance.now(),
            askedAt: fV
          }
        }, fV = new yV.e((new AbortController).signal, (() => {})), IV = await (0, yV.q)(await iV(!1), iV, fV);
        if (!IV.result.isError()) return IV.result.getValue();
        const dV = IV.result.asError(),
          {
            error: XV
          } = dV.debugResult;
        if (XV instanceof Error) throw XV;
        if (void 0 !== XV) throw new Error(dV.message);
        throw new Error(`matchmaking refused: ${dV.message}`)
      }(dV, GV, VV), jV = performance.now(), RV = iV.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(XV.gameServerHost);
      if (RV.isError()) throw new Error(`no socket URL for ${XV.gameServerHost}: ${RV.asError().message}`);
      const eV = {
        endpoint: RV.getValue(),
        gameNameWithVariation: XV.gameNameWithVariation,
        lobbyName: XV.lobbyName
      };
      return {
        target: {
          ...await (0, MV.h)(dV, eV, FV, !1),
          postCookies: wV
        },
        matchedAt: jV,
        freshMs: MV.d
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);