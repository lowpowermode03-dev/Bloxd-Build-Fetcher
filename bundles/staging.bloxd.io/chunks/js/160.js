export const id = 160;
export const ids = [160, 161];
export const modules = {
  8724: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      f: () => ow
    });
    var sw = xw(1584),
      Kw = xw(2100);
    async function ow(ww, dw) {
      try {
        return await Kw.d.getGame(ww, dw, !0)
      } catch (xw) {
        if ((0, Kw.g)(xw)) throw xw;
        return console.error("Failed to get game, asking again", xw), await Kw.d.getGame(ww, dw, !0)
      }
    }
    async function vw(ww) {
      const dw = await fetch(`${sw.clientSideServerUrls.s3Url}/${ww}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === dw.status || 403 === dw.status) return null;
      if (!dw.ok) throw new Error(`Failed to download the texture pack (${dw.status})`);
      return await dw.json()
    }
  },
  13747: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      e: () => Ww,
      f: () => Sw,
      i: () => Hw,
      k: () => mw
    });
    var sw = xw(456),
      Kw = xw(1612),
      ow = xw(2602);
    const vw = 5e3;

    function Ow(ww) {
      return ww.code !== sw.n.REQUEST_TO_MATCHMAKING || !0 === ww.debugResult.Sw ? null : void 0 !== ww.debugResult.error ? (0, ow.b)(ww.debugResult.error) ? "unreachable" : null : ww.message === sw.p || ww.message === sw.m ? "noServer" : null
    }

    function Ww(ww, dw) {
      return Kw.b.errorWithCode(ww, sw.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== dw && Number.isFinite(dw) ? {
          retryAfterMs: dw
        } : {}
      })
    }

    function Sw(ww) {
      return Kw.b.errorWithCode(String(ww), sw.n.REQUEST_TO_MATCHMAKING, {
        error: ww,
        severity: "medium"
      })
    }
    const Cw = new WeakSet;

    function Hw(ww) {
      Cw.add(ww)
    }
    class bw {
      constructor(ww, dw) {
        this.joinSignal = ww, this.onWaiting = dw, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Cw.has(ww) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const xw = function(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const sw = Math.min(Math.max(ww * 2 ** dw, 2e3), 15e3);
            return Math.round(sw * (.75 + .5 * xw()))
          }(ww, null === dw ? this.restartWaits : this.transientWaits),
          sw = performance.now();
        let Kw;
        return null === dw ? (this.deadline ??= sw + 18e4, Kw = this.deadline) : (this.transientDeadline ??= dw + 6e4, Kw = this.transientDeadline), sw + xw > Kw ? "over" : (null === dw ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ww, dw) {
            if (dw.aborted) return Promise.resolve(!1);
            return new Promise((xw => {
              const sw = () => {
                  clearTimeout(Kw), xw(!1)
                },
                Kw = setTimeout((() => {
                  dw.removeEventListener("abort", sw), xw(!0)
                }), ww);
              dw.addEventListener("abort", sw, {
                once: !0
              })
            }))
          }(xw, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function mw(ww, dw, xw) {
      let sw = ww,
        ow = !1;
      for (;;) {
        var Ww;
        if (!sw.result.isError()) return xw.placed(), sw;
        const ww = sw.result.asError(),
          {
            retryAfterMs: Sw,
            ...Cw
          } = ww.debugResult,
          Hw = void 0 === Sw ? Ow(ww) : null;
        if (void 0 === Sw && null === Hw) return sw;
        const bw = await xw.waitToAskAgain(null !== Sw && void 0 !== Sw ? Sw : vw, null === Hw ? null : null !== (Ww = sw.askedAt) && void 0 !== Ww ? Ww : sw.at);
        if ("left" === bw) return null;
        if ("over" === bw) {
          if (null !== Hw && !ow) return sw;
          return {
            result: Kw.b.errorWithCode(ww.message, ww.code, {
              ...Cw,
              serverWaitEnded: !0
            }),
            at: sw.at,
            askedAt: sw.askedAt
          }
        }
        ow ||= null !== Hw, sw = await dw("unreachable" === Hw)
      }
    }
  },
  44920: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      gamePackSource: () => Kw
    });
    var sw = xw(8724);

    function Kw(ww) {
      return {
        packKey: async dw => (await (0, sw.f)(ww, dw)).customTexturePackKey,
        fetchPack: sw.e
      }
    }
  },
  55927: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      fetchGuestContext: () => Dw,
      guestJoinTarget: () => Nw,
      guestJoinWithPack: () => tw,
      guestPackForGame: () => Yw,
      invalidateGuestTrafficCode: () => Iw
    });
    var sw = xw(1612),
      Kw = xw(1584),
      ow = xw(2100),
      vw = xw(106),
      Ow = xw(42745),
      Ww = xw(13747),
      Sw = xw(1481),
      Cw = xw(42380),
      Hw = xw(44920),
      bw = xw(44623);

    function mw() {
      if (vw.featureFlags.useTurnstile) throw new Cw.TurnstilePageError
    }

    function Dw() {
      return (0, Sw.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ww => (console.warn("the guest context didn't load", ww), null)))
    }
    async function Yw(ww, dw, xw, sw) {
      try {
        const Kw = await xw;
        if (null === Kw) return void console.warn(`the texture pack step for ${ww} has no guest context: the pack in play stays`);
        await dw.packForGame(ww, (0, Hw.gamePackSource)(Kw), sw)
      } catch (Kw) {
        console.warn(`the texture pack step for ${ww} failed: the pack in play stays`, Kw)
      }
    }
    async function tw(ww, dw, xw, sw) {
      mw();
      const Kw = Dw();
      return await xw(((dw, xw) => Yw(ww, dw, Kw, xw))), Nw(ww, dw, sw(), await Kw)
    }
    let Mw = null,
      nw = null;
    async function Vw() {
      if ((null === Mw || Mw.hasExpired()) && (nw ??= (0, Sw.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ww => {
          Mw = ww
        })).finally((() => {
          nw = null
        })), await nw), null === Mw) throw new Error("no guest context to post as");
      return Mw.getMetricsCookies()
    }
    async function Iw() {
      var ww;
      await (null === (ww = Mw) || void 0 === ww ? void 0 : ww.invalidateTrafficCode())
    }
    async function Nw(ww, dw, xw) {
      let vw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      mw();
      const Cw = null !== vw && void 0 !== vw ? vw : await (0, Sw.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (Mw = Cw, Cw.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Hw = await async function(ww, dw, xw) {
        const Kw = async Kw => {
          const vw = performance.now();
          let Sw;
          try {
            const vw = await ow.d.matchmakePlayer(ww, dw, xw, (0, Ow.c)(), Kw);
            Sw = "gameServerHost" in vw ? sw.b.value(vw) : (0, Ww.e)(vw.failReason)
          } catch (Hw) {
            Sw = (0, Ww.f)(Hw)
          }
          return {
            result: Sw,
            at: performance.now(),
            askedAt: vw
          }
        }, vw = new Ww.d((new AbortController).signal, (() => {})), Sw = await (0, Ww.k)(await Kw(!1), Kw, vw);
        if (!Sw.result.isError()) return Sw.result.getValue();
        const Cw = Sw.result.asError(),
          {
            error: Hw
          } = Cw.debugResult;
        if (Hw instanceof Error) throw Hw;
        if (void 0 !== Hw) throw new Error(Cw.message);
        throw new Error(`matchmaking refused: ${Cw.message}`)
      }(Cw, dw, ww), Dw = performance.now(), Yw = Kw.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Hw.gameServerHost);
      if (Yw.isError()) throw new Error(`no socket URL for ${Hw.gameServerHost}: ${Yw.asError().message}`);
      const tw = {
        endpoint: Yw.getValue(),
        gameNameWithVariation: Hw.gameNameWithVariation,
        lobbyName: Hw.lobbyName
      };
      return {
        target: {
          ...await (0, bw.g)(Cw, tw, xw, !1),
          postCookies: Vw
        },
        matchedAt: Dw,
        freshMs: bw.e
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);