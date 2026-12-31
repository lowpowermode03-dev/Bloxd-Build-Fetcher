export const id = 161;
export const ids = [161, 162];
export const modules = {
  8878: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      f: () => XU
    });
    var EU = aU(1577),
      cU = aU(2056);
    async function XU(UU, pU) {
      try {
        return await cU.e.getGame(UU, pU, !0)
      } catch (aU) {
        if ((0, cU.i)(aU)) throw aU;
        return console.error("Failed to get game, asking again", aU), await cU.e.getGame(UU, pU, !0)
      }
    }
    async function dU(UU) {
      const pU = await fetch(`${EU.clientSideServerUrls.s3Url}/${UU}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === pU.status || 403 === pU.status) return null;
      if (!pU.ok) throw new Error(`Failed to download the texture pack (${pU.status})`);
      return await pU.json()
    }
  },
  14051: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => nU,
      c: () => hU,
      e: () => DU,
      f: () => AU,
      i: () => KU
    });
    var EU = aU(434),
      cU = aU(1584),
      XU = aU(2517);
    const dU = 5e3;

    function HU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const EU = Math.min(Math.max(UU * 2 ** pU, 2e3), 15e3);
      return Math.round(EU * (.75 + .5 * aU()))
    }

    function sU(UU) {
      return UU.code !== EU.l.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.Fp ? null : void 0 !== UU.debugResult.error ? (0, XU.d)(UU.debugResult.error) ? "unreachable" : null : UU.message === EU.p || UU.message === EU.k ? "noServer" : null
    }

    function hU(UU, pU) {
      return cU.c.errorWithCode(UU, EU.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== pU && Number.isFinite(pU) ? {
          retryAfterMs: pU
        } : {}
      })
    }

    function DU(UU) {
      return cU.c.errorWithCode(String(UU), EU.l.REQUEST_TO_MATCHMAKING, {
        error: UU,
        severity: "medium"
      })
    }
    const vU = new WeakSet;

    function AU(UU) {
      vU.add(UU)
    }
    class nU {
      constructor(UU, pU) {
        this.joinSignal = UU, this.onWaiting = pU, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, vU.has(UU) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const aU = HU(UU, null === pU ? this.restartWaits : this.transientWaits),
          EU = performance.now();
        let cU;
        return null === pU ? (this.deadline ??= EU + 18e4, cU = this.deadline) : (this.transientDeadline ??= pU + 6e4, cU = this.transientDeadline), EU + aU > cU ? "over" : (null === pU ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await MU(aU, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }

    function MU(UU, pU) {
      return pU.aborted ? Promise.resolve(!1) : new Promise((aU => {
        const EU = () => {
            clearTimeout(cU), aU(!1)
          },
          cU = setTimeout((() => {
            pU.removeEventListener("abort", EU), aU(!0)
          }), UU);
        pU.addEventListener("abort", EU, {
          once: !0
        })
      }))
    }
    async function KU(UU, pU, aU) {
      let EU = UU,
        XU = !1;
      for (;;) {
        var HU;
        if (!EU.result.isError()) return aU.placed(), EU;
        const UU = EU.result.asError(),
          {
            retryAfterMs: hU,
            ...DU
          } = UU.debugResult,
          vU = void 0 === hU ? sU(UU) : null;
        if (void 0 === hU && null === vU) return EU;
        const AU = await aU.waitToAskAgain(null !== hU && void 0 !== hU ? hU : dU, null === vU ? null : null !== (HU = EU.askedAt) && void 0 !== HU ? HU : EU.at);
        if ("left" === AU) return null;
        if ("over" === AU) {
          if (null !== vU && !XU) return EU;
          return {
            result: cU.c.errorWithCode(UU.message, UU.code, {
              ...DU,
              serverWaitEnded: !0
            }),
            at: EU.at,
            askedAt: EU.askedAt
          }
        }
        XU ||= null !== vU, EU = await pU("unreachable" === vU)
      }
    }
  },
  45390: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      gamePackSource: () => cU
    });
    var EU = aU(8878);

    function cU(UU) {
      return {
        packKey: async pU => (await (0, EU.f)(UU, pU)).customTexturePackKey,
        fetchPack: EU.b
      }
    }
  },
  56587: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      fetchGuestContext: () => MU,
      guestJoinTarget: () => fU,
      guestJoinWithPack: () => VU,
      guestPackForGame: () => KU,
      invalidateGuestTrafficCode: () => TU
    });
    var EU = aU(1584),
      cU = aU(1577),
      XU = aU(2056),
      dU = aU(106),
      HU = aU(43224),
      sU = aU(14051),
      hU = aU(1484),
      DU = aU(42826),
      vU = aU(45390),
      AU = aU(45099);

    function nU() {
      if (dU.featureFlags.useTurnstile) throw new DU.TurnstilePageError
    }

    function MU() {
      return (0, hU.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((UU => (console.warn("the guest context didn't load", UU), null)))
    }
    async function KU(UU, pU, aU, EU) {
      try {
        const cU = await aU;
        if (null === cU) return void console.warn(`the texture pack step for ${UU} has no guest context: the pack in play stays`);
        await pU.packForGame(UU, (0, vU.gamePackSource)(cU), EU)
      } catch (cU) {
        console.warn(`the texture pack step for ${UU} failed: the pack in play stays`, cU)
      }
    }
    async function VU(UU, pU, aU, EU) {
      nU();
      const cU = MU();
      return await aU(((pU, aU) => KU(UU, pU, cU, aU))), fU(UU, pU, EU(), await cU)
    }
    let bU = null,
      CU = null;
    async function rU() {
      if ((null === bU || bU.hasExpired()) && (CU ??= (0, hU.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((UU => {
          bU = UU
        })).finally((() => {
          CU = null
        })), await CU), null === bU) throw new Error("no guest context to post as");
      return bU.getMetricsCookies()
    }
    async function TU() {
      var UU;
      await (null === (UU = bU) || void 0 === UU ? void 0 : UU.invalidateTrafficCode())
    }
    async function fU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      nU();
      const XU = null !== EU && void 0 !== EU ? EU : await (0, hU.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (bU = XU, XU.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const dU = await WU(XU, pU, UU),
        HU = performance.now(),
        sU = cU.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(dU.gameServerHost);
      if (sU.isError()) throw new Error(`no socket URL for ${dU.gameServerHost}: ${sU.asError().message}`);
      const DU = {
        endpoint: sU.getValue(),
        gameNameWithVariation: dU.gameNameWithVariation,
        lobbyName: dU.lobbyName
      };
      return {
        target: {
          ...await (0, AU.h)(XU, DU, aU, !1),
          postCookies: rU
        },
        matchedAt: HU,
        freshMs: AU.e
      }
    }
    async function WU(UU, pU, aU) {
      const cU = async cU => {
        const dU = performance.now();
        let hU;
        try {
          const dU = await XU.e.matchmakePlayer(UU, pU, aU, (0, HU.c)(), cU);
          hU = "gameServerHost" in dU ? EU.c.value(dU) : (0, sU.c)(dU.failReason)
        } catch (vU) {
          hU = (0, sU.e)(vU)
        }
        return {
          result: hU,
          at: performance.now(),
          askedAt: dU
        }
      }, dU = new sU.b((new AbortController).signal, (() => {})), hU = await (0, sU.i)(await cU(!1), cU, dU);
      if (!hU.result.isError()) return hU.result.getValue();
      const DU = hU.result.asError(),
        {
          error: vU
        } = DU.debugResult;
      if (vU instanceof Error) throw vU;
      if (void 0 !== vU) throw new Error(DU.message);
      throw new Error(`matchmaking refused: ${DU.message}`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);