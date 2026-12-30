export const id = 160;
export const ids = [160, 161];
export const modules = {
  8799: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      h: () => Am
    });
    var dm = Um(1478),
      xm = Um(1988);
    async function Am(mm, Hm) {
      try {
        return await xm.d.getGame(mm, Hm, !0)
      } catch (Um) {
        if ((0, xm.g)(Um)) throw Um;
        return console.error("Failed to get game, asking again", Um), await xm.d.getGame(mm, Hm, !0)
      }
    }
    async function Dm(mm) {
      const Hm = await fetch(`${dm.clientSideServerUrls.s3Url}/${mm}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Hm.status || 403 === Hm.status) return null;
      if (!Hm.ok) throw new Error(`Failed to download the texture pack (${Hm.status})`);
      return await Hm.json()
    }
  },
  13867: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      i: () => Pm,
      k: () => Lm,
      o: () => hm,
      p: () => am
    });
    var dm = Um(454),
      xm = Um(1506),
      Am = Um(2479);
    const Dm = 5e3;

    function Bm(mm) {
      return mm.code !== dm.n.REQUEST_TO_MATCHMAKING || !0 === mm.debugResult.Pm ? null : void 0 !== mm.debugResult.error ? (0, Am.e)(mm.debugResult.error) ? "unreachable" : null : mm.message === dm.o || mm.message === dm.j ? "noServer" : null
    }

    function Pm(mm, Hm) {
      return xm.e.errorWithCode(mm, dm.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Hm && Number.isFinite(Hm) ? {
          retryAfterMs: Hm
        } : {}
      })
    }

    function Lm(mm) {
      return xm.e.errorWithCode(String(mm), dm.n.REQUEST_TO_MATCHMAKING, {
        error: mm,
        severity: "medium"
      })
    }
    const Fm = new WeakSet;

    function hm(mm) {
      Fm.add(mm)
    }
    class bm {
      constructor(mm, Hm) {
        this.joinSignal = mm, this.onWaiting = Hm, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Fm.has(mm) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Um = function(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const dm = Math.min(Math.max(mm * 2 ** Hm, 2e3), 15e3);
            return Math.round(dm * (.75 + .5 * Um()))
          }(mm, null === Hm ? this.restartWaits : this.transientWaits),
          dm = performance.now();
        let xm;
        return null === Hm ? (this.deadline ??= dm + 18e4, xm = this.deadline) : (this.transientDeadline ??= Hm + 6e4, xm = this.transientDeadline), dm + Um > xm ? "over" : (null === Hm ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(mm, Hm) {
            if (Hm.aborted) return Promise.resolve(!1);
            return new Promise((Um => {
              const dm = () => {
                  clearTimeout(xm), Um(!1)
                },
                xm = setTimeout((() => {
                  Hm.removeEventListener("abort", dm), Um(!0)
                }), mm);
              Hm.addEventListener("abort", dm, {
                once: !0
              })
            }))
          }(Um, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function am(mm, Hm, Um) {
      let dm = mm,
        Am = !1;
      for (;;) {
        var Pm;
        if (!dm.result.isError()) return Um.placed(), dm;
        const mm = dm.result.asError(),
          {
            retryAfterMs: Lm,
            ...Fm
          } = mm.debugResult,
          hm = void 0 === Lm ? Bm(mm) : null;
        if (void 0 === Lm && null === hm) return dm;
        const bm = await Um.waitToAskAgain(null !== Lm && void 0 !== Lm ? Lm : Dm, null === hm ? null : null !== (Pm = dm.askedAt) && void 0 !== Pm ? Pm : dm.at);
        if ("left" === bm) return null;
        if ("over" === bm) {
          if (null !== hm && !Am) return dm;
          return {
            result: xm.e.errorWithCode(mm.message, mm.code, {
              ...Fm,
              serverWaitEnded: !0
            }),
            at: dm.at,
            askedAt: dm.askedAt
          }
        }
        Am ||= null !== hm, dm = await Hm("unreachable" === hm)
      }
    }
  },
  45191: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      gamePackSource: () => xm
    });
    var dm = Um(8799);

    function xm(mm) {
      return {
        packKey: async Hm => (await (0, dm.h)(mm, Hm)).customTexturePackKey,
        fetchPack: dm.e
      }
    }
  },
  56149: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      fetchGuestContext: () => km,
      guestJoinTarget: () => Mm,
      guestJoinWithPack: () => lm,
      guestPackForGame: () => Rm,
      invalidateGuestTrafficCode: () => pm
    });
    var dm = Um(1506),
      xm = Um(1478),
      Am = Um(1988),
      Dm = Um(92),
      Bm = Um(43025),
      Pm = Um(13867),
      Lm = Um(1385),
      Fm = Um(42636),
      hm = Um(45191),
      bm = Um(44895);

    function am() {
      if (Dm.featureFlags.useTurnstile) throw new Fm.TurnstilePageError
    }

    function km() {
      return (0, Lm.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((mm => (console.warn("the guest context didn't load", mm), null)))
    }
    async function Rm(mm, Hm, Um, dm) {
      try {
        const xm = await Um;
        if (null === xm) return void console.warn(`the texture pack step for ${mm} has no guest context: the pack in play stays`);
        await Hm.packForGame(mm, (0, hm.gamePackSource)(xm), dm)
      } catch (xm) {
        console.warn(`the texture pack step for ${mm} failed: the pack in play stays`, xm)
      }
    }
    async function lm(mm, Hm, Um, dm) {
      am();
      const xm = km();
      return await Um(((Hm, Um) => Rm(mm, Hm, xm, Um))), Mm(mm, Hm, dm(), await xm)
    }
    let Im = null,
      Nm = null;
    async function sm() {
      if ((null === Im || Im.hasExpired()) && (Nm ??= (0, Lm.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((mm => {
          Im = mm
        })).finally((() => {
          Nm = null
        })), await Nm), null === Im) throw new Error("no guest context to post as");
      return Im.getMetricsCookies()
    }
    async function pm() {
      var mm;
      await (null === (mm = Im) || void 0 === mm ? void 0 : mm.invalidateTrafficCode())
    }
    async function Mm(mm, Hm, Um) {
      let Dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      am();
      const Fm = null !== Dm && void 0 !== Dm ? Dm : await (0, Lm.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (Im = Fm, Fm.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const hm = await async function(mm, Hm, Um) {
        const xm = async xm => {
          const Dm = performance.now();
          let Lm;
          try {
            const Dm = await Am.d.matchmakePlayer(mm, Hm, Um, (0, Bm.c)(), xm);
            Lm = "gameServerHost" in Dm ? dm.e.value(Dm) : (0, Pm.i)(Dm.failReason)
          } catch (hm) {
            Lm = (0, Pm.k)(hm)
          }
          return {
            result: Lm,
            at: performance.now(),
            askedAt: Dm
          }
        }, Dm = new Pm.e((new AbortController).signal, (() => {})), Lm = await (0, Pm.p)(await xm(!1), xm, Dm);
        if (!Lm.result.isError()) return Lm.result.getValue();
        const Fm = Lm.result.asError(),
          {
            error: hm
          } = Fm.debugResult;
        if (hm instanceof Error) throw hm;
        if (void 0 !== hm) throw new Error(Fm.message);
        throw new Error(`matchmaking refused: ${Fm.message}`)
      }(Fm, Hm, mm), km = performance.now(), Rm = xm.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(hm.gameServerHost);
      if (Rm.isError()) throw new Error(`no socket URL for ${hm.gameServerHost}: ${Rm.asError().message}`);
      const lm = {
        endpoint: Rm.getValue(),
        gameNameWithVariation: hm.gameNameWithVariation,
        lobbyName: hm.lobbyName
      };
      return {
        target: {
          ...await (0, bm.g)(Fm, lm, Um, !1),
          postCookies: sm
        },
        matchedAt: km,
        freshMs: bm.e
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);