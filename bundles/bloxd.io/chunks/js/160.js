export const id = 160;
export const ids = [160, 161];
export const modules = {
  8588: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      e: () => kh
    });
    var xh = Bh(1473),
      Vh = Bh(1965);
    async function kh(hh, bh) {
      try {
        return await Vh.c.getGame(hh, bh, !0)
      } catch (Bh) {
        if ((0, Vh.f)(Bh)) throw Bh;
        return console.error("Failed to get game, asking again", Bh), await Vh.c.getGame(hh, bh, !0)
      }
    }
    async function Oh(hh) {
      const bh = await fetch(`${xh.clientSideServerUrls.s3Url}/${hh}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === bh.status || 403 === bh.status) return null;
      if (!bh.ok) throw new Error(`Failed to download the texture pack (${bh.status})`);
      return await bh.json()
    }
  },
  13743: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      g: () => Zh,
      j: () => Rh,
      k: () => oh,
      l: () => Th
    });
    var xh = Bh(395),
      Vh = Bh(1508),
      kh = Bh(2410);
    const Oh = 5e3;

    function vh(hh) {
      return hh.code !== xh.j.REQUEST_TO_MATCHMAKING || !0 === hh.debugResult.Zh ? null : void 0 !== hh.debugResult.error ? (0, kh.e)(hh.debugResult.error) ? "unreachable" : null : hh.message === xh.l || hh.message === xh.i ? "noServer" : null
    }

    function Zh(hh, bh) {
      return Vh.c.errorWithCode(hh, xh.j.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== bh && Number.isFinite(bh) ? {
          retryAfterMs: bh
        } : {}
      })
    }

    function Rh(hh) {
      return Vh.c.errorWithCode(String(hh), xh.j.REQUEST_TO_MATCHMAKING, {
        error: hh,
        severity: "medium"
      })
    }
    const nh = new WeakSet;

    function oh(hh) {
      nh.add(hh)
    }
    class Wh {
      constructor(hh, bh) {
        this.joinSignal = hh, this.onWaiting = bh, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, nh.has(hh) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Bh = function(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const xh = Math.min(Math.max(hh * 2 ** bh, 2e3), 15e3);
            return Math.round(xh * (.75 + .5 * Bh()))
          }(hh, null === bh ? this.restartWaits : this.transientWaits),
          xh = performance.now();
        let Vh;
        return null === bh ? (this.deadline ??= xh + 18e4, Vh = this.deadline) : (this.transientDeadline ??= bh + 6e4, Vh = this.transientDeadline), xh + Bh > Vh ? "over" : (null === bh ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(hh, bh) {
            if (bh.aborted) return Promise.resolve(!1);
            return new Promise((Bh => {
              const xh = () => {
                  clearTimeout(Vh), Bh(!1)
                },
                Vh = setTimeout((() => {
                  bh.removeEventListener("abort", xh), Bh(!0)
                }), hh);
              bh.addEventListener("abort", xh, {
                once: !0
              })
            }))
          }(Bh, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Th(hh, bh, Bh) {
      let xh = hh,
        kh = !1;
      for (;;) {
        var Zh;
        if (!xh.result.isError()) return Bh.placed(), xh;
        const hh = xh.result.asError(),
          {
            retryAfterMs: Rh,
            ...nh
          } = hh.debugResult,
          oh = void 0 === Rh ? vh(hh) : null;
        if (void 0 === Rh && null === oh) return xh;
        const Wh = await Bh.waitToAskAgain(null !== Rh && void 0 !== Rh ? Rh : Oh, null === oh ? null : null !== (Zh = xh.askedAt) && void 0 !== Zh ? Zh : xh.at);
        if ("left" === Wh) return null;
        if ("over" === Wh) {
          if (null !== oh && !kh) return xh;
          return {
            result: Vh.c.errorWithCode(hh.message, hh.code, {
              ...nh,
              serverWaitEnded: !0
            }),
            at: xh.at,
            askedAt: xh.askedAt
          }
        }
        kh ||= null !== oh, xh = await bh("unreachable" === oh)
      }
    }
  },
  44861: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      gamePackSource: () => Vh
    });
    var xh = Bh(8588);

    function Vh(hh) {
      return {
        packKey: async bh => (await (0, xh.e)(hh, bh)).customTexturePackKey,
        fetchPack: xh.b
      }
    }
  },
  56029: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      fetchGuestContext: () => Hh,
      guestJoinTarget: () => lh,
      guestJoinWithPack: () => fh,
      guestPackForGame: () => th,
      invalidateGuestTrafficCode: () => wh
    });
    var xh = Bh(1508),
      Vh = Bh(1473),
      kh = Bh(1965),
      Oh = Bh(87),
      vh = Bh(42701),
      Zh = Bh(13743),
      Rh = Bh(1391),
      nh = Bh(42302),
      oh = Bh(44861),
      Wh = Bh(44565);

    function Th() {
      if (Oh.featureFlags.useTurnstile) throw new nh.TurnstilePageError
    }

    function Hh() {
      return (0, Rh.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((hh => (console.warn("the guest context didn't load", hh), null)))
    }
    async function th(hh, bh, Bh, xh) {
      try {
        const Vh = await Bh;
        if (null === Vh) return void console.warn(`the texture pack step for ${hh} has no guest context: the pack in play stays`);
        await bh.packForGame(hh, (0, oh.gamePackSource)(Vh), xh)
      } catch (Vh) {
        console.warn(`the texture pack step for ${hh} failed: the pack in play stays`, Vh)
      }
    }
    async function fh(hh, bh, Bh, xh) {
      Th();
      const Vh = Hh();
      return await Bh(((bh, Bh) => th(hh, bh, Vh, Bh))), lh(hh, bh, xh(), await Vh)
    }
    let Xh = null,
      Kh = null;
    async function mh() {
      if ((null === Xh || Xh.hasExpired()) && (Kh ??= (0, Rh.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((hh => {
          Xh = hh
        })).finally((() => {
          Kh = null
        })), await Kh), null === Xh) throw new Error("no guest context to post as");
      return Xh.getMetricsCookies()
    }
    async function wh() {
      var hh;
      await (null === (hh = Xh) || void 0 === hh ? void 0 : hh.invalidateTrafficCode())
    }
    async function lh(hh, bh, Bh) {
      let Oh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Th();
      const nh = null !== Oh && void 0 !== Oh ? Oh : await (0, Rh.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (Xh = nh, nh.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const oh = await async function(hh, bh, Bh) {
        const Vh = async Vh => {
          const Oh = performance.now();
          let Rh;
          try {
            const Oh = await kh.c.matchmakePlayer(hh, bh, Bh, (0, vh.e)(), Vh);
            Rh = "gameServerHost" in Oh ? xh.c.value(Oh) : (0, Zh.g)(Oh.failReason)
          } catch (oh) {
            Rh = (0, Zh.j)(oh)
          }
          return {
            result: Rh,
            at: performance.now(),
            askedAt: Oh
          }
        }, Oh = new Zh.c((new AbortController).signal, (() => {})), Rh = await (0, Zh.l)(await Vh(!1), Vh, Oh);
        if (!Rh.result.isError()) return Rh.result.getValue();
        const nh = Rh.result.asError(),
          {
            error: oh
          } = nh.debugResult;
        if (oh instanceof Error) throw oh;
        if (void 0 !== oh) throw new Error(nh.message);
        throw new Error(`matchmaking refused: ${nh.message}`)
      }(nh, bh, hh), Hh = performance.now(), th = Vh.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(oh.gameServerHost);
      if (th.isError()) throw new Error(`no socket URL for ${oh.gameServerHost}: ${th.asError().message}`);
      const fh = {
        endpoint: th.getValue(),
        gameNameWithVariation: oh.gameNameWithVariation,
        lobbyName: oh.lobbyName
      };
      return {
        target: {
          ...await (0, Wh.e)(nh, fh, Bh, !1),
          postCookies: mh
        },
        matchedAt: Hh,
        freshMs: Wh.b
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);