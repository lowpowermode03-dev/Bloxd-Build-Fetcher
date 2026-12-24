export const id = 160;
export const ids = [160, 161];
export const modules = {
  8353: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      g: () => Wi
    });
    var ei = Ui(1478),
      Ri = Ui(1996);
    async function Wi(ii, ui) {
      try {
        return await Ri.d.getGame(ii, ui, !0)
      } catch (Ui) {
        if ((0, Ri.f)(Ui)) throw Ui;
        return console.error("Failed to get game, asking again", Ui), await Ri.d.getGame(ii, ui, !0)
      }
    }
    async function mi(ii) {
      const ui = await fetch(`${ei.clientSideServerUrls.s3Url}/${ii}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ui.status || 403 === ui.status) return null;
      if (!ui.ok) throw new Error(`Failed to download the texture pack (${ui.status})`);
      return await ui.json()
    }
  },
  13466: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      g: () => Gi,
      k: () => Ii,
      l: () => Si,
      m: () => Di
    });
    var ei = Ui(433),
      Ri = Ui(1515),
      Wi = Ui(2392);
    const mi = 5e3;

    function li(ii) {
      return ii.code !== ei.i.REQUEST_TO_MATCHMAKING || !0 === ii.debugResult.YU ? null : void 0 !== ii.debugResult.error ? (0, Wi.e)(ii.debugResult.error) ? "unreachable" : null : ii.message === ei.k || ii.message === ei.h ? "noServer" : null
    }

    function Gi(ii, ui) {
      return Ri.c.errorWithCode(ii, ei.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== ui && Number.isFinite(ui) ? {
          retryAfterMs: ui
        } : {}
      })
    }

    function Ii(ii) {
      return Ri.c.errorWithCode(String(ii), ei.i.REQUEST_TO_MATCHMAKING, {
        error: ii,
        severity: "medium"
      })
    }
    const vi = new WeakSet;

    function Si(ii) {
      vi.add(ii)
    }
    class Pi {
      constructor(ii, ui) {
        this.joinSignal = ii, this.onWaiting = ui, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, vi.has(ii) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Ui = function(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const ei = Math.min(Math.max(ii * 2 ** ui, 2e3), 15e3);
            return Math.round(ei * (.75 + .5 * Ui()))
          }(ii, null === ui ? this.restartWaits : this.transientWaits),
          ei = performance.now();
        let Ri;
        return null === ui ? (this.deadline ??= ei + 18e4, Ri = this.deadline) : (this.transientDeadline ??= ui + 6e4, Ri = this.transientDeadline), ei + Ui > Ri ? "over" : (null === ui ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ii, ui) {
            if (ui.aborted) return Promise.resolve(!1);
            return new Promise((Ui => {
              const ei = () => {
                  clearTimeout(Ri), Ui(!1)
                },
                Ri = setTimeout((() => {
                  ui.removeEventListener("abort", ei), Ui(!0)
                }), ii);
              ui.addEventListener("abort", ei, {
                once: !0
              })
            }))
          }(Ui, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Di(ii, ui, Ui) {
      let ei = ii,
        Wi = !1;
      for (;;) {
        var Gi;
        if (!ei.result.isError()) return Ui.placed(), ei;
        const ii = ei.result.asError(),
          {
            retryAfterMs: Ii,
            ...vi
          } = ii.debugResult,
          Si = void 0 === Ii ? li(ii) : null;
        if (void 0 === Ii && null === Si) return ei;
        const Pi = await Ui.waitToAskAgain(null !== Ii && void 0 !== Ii ? Ii : mi, null === Si ? null : null !== (Gi = ei.askedAt) && void 0 !== Gi ? Gi : ei.at);
        if ("left" === Pi) return null;
        if ("over" === Pi) {
          if (null !== Si && !Wi) return ei;
          return {
            result: Ri.c.errorWithCode(ii.message, ii.code, {
              ...vi,
              serverWaitEnded: !0
            }),
            at: ei.at,
            askedAt: ei.askedAt
          }
        }
        Wi ||= null !== Si, ei = await ui("unreachable" === Si)
      }
    }
  },
  44338: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      gamePackSource: () => Ri
    });
    var ei = Ui(8353);

    function Ri(ii) {
      return {
        packKey: async ui => (await (0, ei.g)(ii, ui)).customTexturePackKey,
        fetchPack: ei.d
      }
    }
  },
  55511: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      fetchGuestContext: () => Zi,
      guestJoinTarget: () => Oi,
      guestJoinWithPack: () => Qi,
      guestPackForGame: () => Xi,
      invalidateGuestTrafficCode: () => si
    });
    var ei = Ui(1515),
      Ri = Ui(1478),
      Wi = Ui(1996),
      mi = Ui(121),
      li = Ui(42206),
      Gi = Ui(13466),
      Ii = Ui(1399),
      vi = Ui(41858),
      Si = Ui(44338),
      Pi = Ui(44078);

    function Di() {
      if (mi.featureFlags.useTurnstile) throw new vi.TurnstilePageError
    }

    function Zi() {
      return (0, Ii.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ii => (console.warn("the guest context didn't load", ii), null)))
    }
    async function Xi(ii, ui, Ui, ei) {
      try {
        const Ri = await Ui;
        if (null === Ri) return void console.warn(`the texture pack step for ${ii} has no guest context: the pack in play stays`);
        await ui.packForGame(ii, (0, Si.gamePackSource)(Ri), ei)
      } catch (Ri) {
        console.warn(`the texture pack step for ${ii} failed: the pack in play stays`, Ri)
      }
    }
    async function Qi(ii, ui, Ui, ei) {
      Di();
      const Ri = Zi();
      return await Ui(((ui, Ui) => Xi(ii, ui, Ri, Ui))), Oi(ii, ui, ei(), await Ri)
    }
    let zi = null,
      Yi = null;
    async function di() {
      if ((null === zi || zi.hasExpired()) && (Yi ??= (0, Ii.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ii => {
          zi = ii
        })).finally((() => {
          Yi = null
        })), await Yi), null === zi) throw new Error("no guest context to post as");
      return zi.getMetricsCookies()
    }
    async function si() {
      var ii;
      await (null === (ii = zi) || void 0 === ii ? void 0 : ii.invalidateTrafficCode())
    }
    async function Oi(ii, ui, Ui) {
      let mi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Di();
      const vi = null !== mi && void 0 !== mi ? mi : await (0, Ii.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (zi = vi, vi.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Si = await async function(ii, ui, Ui) {
        const Ri = async Ri => {
          const mi = performance.now();
          let Ii;
          try {
            const mi = await Wi.d.matchmakePlayer(ii, ui, Ui, (0, li.b)(), Ri);
            Ii = "gameServerHost" in mi ? ei.c.value(mi) : (0, Gi.g)(mi.failReason)
          } catch (Si) {
            Ii = (0, Gi.k)(Si)
          }
          return {
            result: Ii,
            at: performance.now(),
            askedAt: mi
          }
        }, mi = new Gi.c((new AbortController).signal, (() => {})), Ii = await (0, Gi.m)(await Ri(!1), Ri, mi);
        if (!Ii.result.isError()) return Ii.result.getValue();
        const vi = Ii.result.asError(),
          {
            error: Si
          } = vi.debugResult;
        if (Si instanceof Error) throw Si;
        if (void 0 !== Si) throw new Error(vi.message);
        throw new Error(`matchmaking refused: ${vi.message}`)
      }(vi, ui, ii), Zi = performance.now(), Xi = Ri.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Si.gameServerHost);
      if (Xi.isError()) throw new Error(`no socket URL for ${Si.gameServerHost}: ${Xi.asError().message}`);
      const Qi = {
        endpoint: Xi.getValue(),
        gameNameWithVariation: Si.gameNameWithVariation,
        lobbyName: Si.lobbyName
      };
      return {
        target: {
          ...await (0, Pi.d)(vi, Qi, Ui, !1),
          postCookies: di
        },
        matchedAt: Zi,
        freshMs: Pi.c
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);