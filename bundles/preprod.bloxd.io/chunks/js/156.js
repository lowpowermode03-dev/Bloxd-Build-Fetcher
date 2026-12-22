export const id = 156;
export const ids = [156, 157];
export const modules = {
  8023: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      g: () => ck
    });
    var Qk = Gk(1439),
      hk = Gk(1958);
    async function ck(kk, mk) {
      try {
        return await hk.b.getGame(kk, mk, !0)
      } catch (Gk) {
        if ((0, hk.f)(Gk)) throw Gk;
        return console.error("Failed to get game, asking again", Gk), await hk.b.getGame(kk, mk, !0)
      }
    }
    async function xk(kk) {
      const mk = await fetch(`${Qk.clientSideServerUrls.s3Url}/${kk}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === mk.status || 403 === mk.status) return null;
      if (!mk.ok) throw new Error(`Failed to download the texture pack (${mk.status})`);
      return await mk.json()
    }
  },
  13136: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Mk,
      h: () => Jk,
      i: () => dk,
      k: () => jk,
      o: () => nk
    });
    var Qk = Gk(730),
      hk = Gk(1473),
      ck = Gk(2345);
    const xk = 5e3;

    function Hk(kk) {
      return kk.code !== Qk.i.REQUEST_TO_MATCHMAKING || !0 === kk.debugResult.Nm ? null : void 0 !== kk.debugResult.error ? (0, ck.c)(kk.debugResult.error) ? "unreachable" : null : kk.message === Qk.j || kk.message === Qk.f ? "noServer" : null
    }

    function Jk(kk, mk) {
      return hk.d.errorWithCode(kk, Qk.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== mk && Number.isFinite(mk) ? {
          retryAfterMs: mk
        } : {}
      })
    }

    function dk(kk) {
      return hk.d.errorWithCode(String(kk), Qk.i.REQUEST_TO_MATCHMAKING, {
        error: kk,
        severity: "medium"
      })
    }
    const Zk = new WeakSet;

    function jk(kk) {
      Zk.add(kk)
    }
    class Mk {
      constructor(kk, mk) {
        this.joinSignal = kk, this.onWaiting = mk, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Zk.has(kk) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Gk = function(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Qk = Math.min(Math.max(kk * 2 ** mk, 2e3), 15e3);
            return Math.round(Qk * (.75 + .5 * Gk()))
          }(kk, null === mk ? this.restartWaits : this.transientWaits),
          Qk = performance.now();
        let hk;
        return null === mk ? (this.deadline ??= Qk + 18e4, hk = this.deadline) : (this.transientDeadline ??= mk + 6e4, hk = this.transientDeadline), Qk + Gk > hk ? "over" : (null === mk ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(kk, mk) {
            if (mk.aborted) return Promise.resolve(!1);
            return new Promise((Gk => {
              const Qk = () => {
                  clearTimeout(hk), Gk(!1)
                },
                hk = setTimeout((() => {
                  mk.removeEventListener("abort", Qk), Gk(!0)
                }), kk);
              mk.addEventListener("abort", Qk, {
                once: !0
              })
            }))
          }(Gk, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function nk(kk, mk, Gk) {
      let Qk = kk,
        ck = !1;
      for (;;) {
        var Jk;
        if (!Qk.result.isError()) return Gk.placed(), Qk;
        const kk = Qk.result.asError(),
          {
            retryAfterMs: dk,
            ...Zk
          } = kk.debugResult,
          jk = void 0 === dk ? Hk(kk) : null;
        if (void 0 === dk && null === jk) return Qk;
        const Mk = await Gk.waitToAskAgain(null !== dk && void 0 !== dk ? dk : xk, null === jk ? null : null !== (Jk = Qk.askedAt) && void 0 !== Jk ? Jk : Qk.at);
        if ("left" === Mk) return null;
        if ("over" === Mk) {
          if (null !== jk && !ck) return Qk;
          return {
            result: hk.d.errorWithCode(kk.message, kk.code, {
              ...Zk,
              serverWaitEnded: !0
            }),
            at: Qk.at,
            askedAt: Qk.askedAt
          }
        }
        ck ||= null !== jk, Qk = await mk("unreachable" === jk)
      }
    }
  },
  44377: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      gamePackSource: () => hk
    });
    var Qk = Gk(8023);

    function hk(kk) {
      return {
        packKey: async mk => (await (0, Qk.g)(kk, mk)).customTexturePackKey,
        fetchPack: Qk.e
      }
    }
  },
  55342: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      fetchGuestContext: () => ek,
      guestJoinTarget: () => Ck,
      guestJoinWithPack: () => Uk,
      guestPackForGame: () => Xk,
      invalidateGuestTrafficCode: () => qk
    });
    var Qk = Gk(1473),
      hk = Gk(1439),
      ck = Gk(1958),
      xk = Gk(110),
      Hk = Gk(42074),
      Jk = Gk(13136),
      dk = Gk(1362),
      Zk = Gk(41708),
      jk = Gk(44377),
      Mk = Gk(44128);

    function nk() {
      if (xk.featureFlags.useTurnstile) throw new Zk.TurnstilePageError
    }

    function ek() {
      return (0, dk.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((kk => (console.warn("the guest context didn't load", kk), null)))
    }
    async function Xk(kk, mk, Gk, Qk) {
      try {
        const hk = await Gk;
        if (null === hk) return void console.warn(`the texture pack step for ${kk} has no guest context: the pack in play stays`);
        await mk.packForGame(kk, (0, jk.gamePackSource)(hk), Qk)
      } catch (hk) {
        console.warn(`the texture pack step for ${kk} failed: the pack in play stays`, hk)
      }
    }
    async function Uk(kk, mk, Gk, Qk) {
      nk();
      const hk = ek();
      return await Gk(((mk, Gk) => Xk(kk, mk, hk, Gk))), Ck(kk, mk, Qk(), await hk)
    }
    let gk = null,
      lk = null;
    async function pk() {
      if ((null === gk || gk.hasExpired()) && (lk ??= (0, dk.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((kk => {
          gk = kk
        })).finally((() => {
          lk = null
        })), await lk), null === gk) throw new Error("no guest context to post as");
      return gk.getMetricsCookies()
    }
    async function qk() {
      var kk;
      await (null === (kk = gk) || void 0 === kk ? void 0 : kk.invalidateTrafficCode())
    }
    async function Ck(kk, mk, Gk) {
      let xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      nk();
      const Zk = null !== xk && void 0 !== xk ? xk : await (0, dk.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (gk = Zk, Zk.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const jk = await async function(kk, mk, Gk) {
        const hk = async hk => {
          const xk = performance.now();
          let dk;
          try {
            const xk = await ck.b.matchmakePlayer(kk, mk, Gk, (0, Hk.b)(), hk);
            dk = "gameServerHost" in xk ? Qk.d.value(xk) : (0, Jk.h)(xk.failReason)
          } catch (jk) {
            dk = (0, Jk.i)(jk)
          }
          return {
            result: dk,
            at: performance.now(),
            askedAt: xk
          }
        }, xk = new Jk.e((new AbortController).signal, (() => {})), dk = await (0, Jk.o)(await hk(!1), hk, xk);
        if (!dk.result.isError()) return dk.result.getValue();
        const Zk = dk.result.asError(),
          {
            error: jk
          } = Zk.debugResult;
        if (jk instanceof Error) throw jk;
        if (void 0 !== jk) throw new Error(Zk.message);
        throw new Error(`matchmaking refused: ${Zk.message}`)
      }(Zk, mk, kk), ek = performance.now(), Xk = hk.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(jk.gameServerHost);
      if (Xk.isError()) throw new Error(`no socket URL for ${jk.gameServerHost}: ${Xk.asError().message}`);
      const Uk = {
        endpoint: Xk.getValue(),
        gameNameWithVariation: jk.gameNameWithVariation,
        lobbyName: jk.lobbyName
      };
      return {
        target: {
          ...await (0, Mk.e)(Zk, Uk, Gk, !1),
          postCookies: pk
        },
        matchedAt: ek,
        freshMs: Mk.b
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);