export const id = 161;
export const ids = [161, 162];
export const modules = {
  8921: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      i: () => cC
    });
    var IC = zC(1558),
      wC = zC(2052);
    async function cC(CC, FC) {
      try {
        return await wC.d.getGame(CC, FC, !0)
      } catch (zC) {
        if ((0, wC.e)(zC)) throw zC;
        return console.error("Failed to get game, asking again", zC), await wC.d.getGame(CC, FC, !0)
      }
    }
    async function gC(CC) {
      const FC = await fetch(`${IC.clientSideServerUrls.s3Url}/${CC}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === FC.status || 403 === FC.status) return null;
      if (!FC.ok) throw new Error(`Failed to download the texture pack (${FC.status})`);
      return await FC.json()
    }
  },
  14063: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => MC,
      e: () => GC,
      h: () => vC,
      k: () => nC,
      m: () => iC
    });
    var IC = zC(453),
      wC = zC(1574),
      cC = zC(2506);
    const gC = 5e3;

    function yC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const IC = Math.min(Math.max(CC * 2 ** FC, 2e3), 15e3);
      return Math.round(IC * (.75 + .5 * zC()))
    }

    function kC(CC) {
      return CC.code !== IC.l.REQUEST_TO_MATCHMAKING || !0 === CC.debugResult.EF ? null : void 0 !== CC.debugResult.error ? (0, cC.g)(CC.debugResult.error) ? "unreachable" : null : CC.message === IC.o || CC.message === IC.j ? "noServer" : null
    }

    function GC(CC, FC) {
      return wC.b.errorWithCode(CC, IC.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== FC && Number.isFinite(FC) ? {
          retryAfterMs: FC
        } : {}
      })
    }

    function vC(CC) {
      return wC.b.errorWithCode(String(CC), IC.l.REQUEST_TO_MATCHMAKING, {
        error: CC,
        severity: "medium"
      })
    }
    const pC = new WeakSet;

    function nC(CC) {
      pC.add(CC)
    }
    class MC {
      constructor(CC, FC) {
        this.joinSignal = CC, this.onWaiting = FC, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, pC.has(CC) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const zC = yC(CC, null === FC ? this.restartWaits : this.transientWaits),
          IC = performance.now();
        let wC;
        return null === FC ? (this.deadline ??= IC + 18e4, wC = this.deadline) : (this.transientDeadline ??= FC + 6e4, wC = this.transientDeadline), IC + zC > wC ? "over" : (null === FC ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await NC(zC, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }

    function NC(CC, FC) {
      return FC.aborted ? Promise.resolve(!1) : new Promise((zC => {
        const IC = () => {
            clearTimeout(wC), zC(!1)
          },
          wC = setTimeout((() => {
            FC.removeEventListener("abort", IC), zC(!0)
          }), CC);
        FC.addEventListener("abort", IC, {
          once: !0
        })
      }))
    }
    async function iC(CC, FC, zC) {
      let IC = CC,
        cC = !1;
      for (;;) {
        var yC;
        if (!IC.result.isError()) return zC.placed(), IC;
        const CC = IC.result.asError(),
          {
            retryAfterMs: GC,
            ...vC
          } = CC.debugResult,
          pC = void 0 === GC ? kC(CC) : null;
        if (void 0 === GC && null === pC) return IC;
        const nC = await zC.waitToAskAgain(null !== GC && void 0 !== GC ? GC : gC, null === pC ? null : null !== (yC = IC.askedAt) && void 0 !== yC ? yC : IC.at);
        if ("left" === nC) return null;
        if ("over" === nC) {
          if (null !== pC && !cC) return IC;
          return {
            result: wC.b.errorWithCode(CC.message, CC.code, {
              ...vC,
              serverWaitEnded: !0
            }),
            at: IC.at,
            askedAt: IC.askedAt
          }
        }
        cC ||= null !== pC, IC = await FC("unreachable" === pC)
      }
    }
  },
  45152: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      gamePackSource: () => wC
    });
    var IC = zC(8921);

    function wC(CC) {
      return {
        packKey: async FC => (await (0, IC.i)(CC, FC)).customTexturePackKey,
        fetchPack: IC.e
      }
    }
  },
  56114: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      fetchGuestContext: () => NC,
      guestJoinTarget: () => PC,
      guestJoinWithPack: () => tC,
      guestPackForGame: () => iC,
      invalidateGuestTrafficCode: () => SC
    });
    var IC = zC(1574),
      wC = zC(1558),
      cC = zC(2052),
      gC = zC(119),
      yC = zC(42962),
      kC = zC(14063),
      GC = zC(1479),
      vC = zC(42568),
      pC = zC(45152),
      nC = zC(44848);

    function MC() {
      if (gC.featureFlags.useTurnstile) throw new vC.TurnstilePageError
    }

    function NC() {
      return (0, GC.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((CC => (console.warn("the guest context didn't load", CC), null)))
    }
    async function iC(CC, FC, zC, IC) {
      try {
        const wC = await zC;
        if (null === wC) return void console.warn(`the texture pack step for ${CC} has no guest context: the pack in play stays`);
        await FC.packForGame(CC, (0, pC.gamePackSource)(wC), IC)
      } catch (wC) {
        console.warn(`the texture pack step for ${CC} failed: the pack in play stays`, wC)
      }
    }
    async function tC(CC, FC, zC, IC) {
      MC();
      const wC = NC();
      return await zC(((FC, zC) => iC(CC, FC, wC, zC))), PC(CC, FC, IC(), await wC)
    }
    let JC = null,
      fC = null;
    async function UC() {
      if ((null === JC || JC.hasExpired()) && (fC ??= (0, GC.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((CC => {
          JC = CC
        })).finally((() => {
          fC = null
        })), await fC), null === JC) throw new Error("no guest context to post as");
      return JC.getMetricsCookies()
    }
    async function SC() {
      var CC;
      await (null === (CC = JC) || void 0 === CC ? void 0 : CC.invalidateTrafficCode())
    }
    async function PC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      MC();
      const cC = null !== IC && void 0 !== IC ? IC : await (0, GC.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (JC = cC, cC.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const gC = await WC(cC, FC, CC),
        yC = performance.now(),
        kC = wC.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(gC.gameServerHost);
      if (kC.isError()) throw new Error(`no socket URL for ${gC.gameServerHost}: ${kC.asError().message}`);
      const vC = {
        endpoint: kC.getValue(),
        gameNameWithVariation: gC.gameNameWithVariation,
        lobbyName: gC.lobbyName
      };
      return {
        target: {
          ...await (0, nC.c)(cC, vC, zC, !1),
          postCookies: UC
        },
        matchedAt: yC,
        freshMs: nC.b
      }
    }
    async function WC(CC, FC, zC) {
      const wC = async wC => {
        const gC = performance.now();
        let GC;
        try {
          const gC = await cC.d.matchmakePlayer(CC, FC, zC, (0, yC.d)(), wC);
          GC = "gameServerHost" in gC ? IC.b.value(gC) : (0, kC.e)(gC.failReason)
        } catch (pC) {
          GC = (0, kC.h)(pC)
        }
        return {
          result: GC,
          at: performance.now(),
          askedAt: gC
        }
      }, gC = new kC.c((new AbortController).signal, (() => {})), GC = await (0, kC.m)(await wC(!1), wC, gC);
      if (!GC.result.isError()) return GC.result.getValue();
      const vC = GC.result.asError(),
        {
          error: pC
        } = vC.debugResult;
      if (pC instanceof Error) throw pC;
      if (void 0 !== pC) throw new Error(vC.message);
      throw new Error(`matchmaking refused: ${vC.message}`)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);