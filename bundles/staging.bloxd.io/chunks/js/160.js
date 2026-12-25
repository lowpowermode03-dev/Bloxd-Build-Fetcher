export const id = 160;
export const ids = [160, 161];
export const modules = {
  8299: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Nt
    });
    var kt = Bt(1465),
      St = Bt(1960);
    async function Nt(tt, rt) {
      try {
        return await St.e.getGame(tt, rt, !0)
      } catch (Bt) {
        if ((0, St.i)(Bt)) throw Bt;
        return console.error("Failed to get game, asking again", Bt), await St.e.getGame(tt, rt, !0)
      }
    }
    async function gt(tt) {
      const rt = await fetch(`${kt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === rt.status || 403 === rt.status) return null;
      if (!rt.ok) throw new Error(`Failed to download the texture pack (${rt.status})`);
      return await rt.json()
    }
  },
  13381: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => nt,
      f: () => Yt,
      i: () => Dt,
      l: () => xt,
      p: () => Ut
    });
    var kt = Bt(459),
      St = Bt(1501),
      Nt = Bt(2358);
    const gt = 5e3;

    function Lt(tt) {
      return tt.code !== kt.n.REQUEST_TO_MATCHMAKING || !0 === tt.debugResult.PB ? null : void 0 !== tt.debugResult.error ? (0, Nt.d)(tt.debugResult.error) ? "unreachable" : null : tt.message === kt.r || tt.message === kt.j ? "noServer" : null
    }

    function Yt(tt, rt) {
      return St.b.errorWithCode(tt, kt.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== rt && Number.isFinite(rt) ? {
          retryAfterMs: rt
        } : {}
      })
    }

    function Dt(tt) {
      return St.b.errorWithCode(String(tt), kt.n.REQUEST_TO_MATCHMAKING, {
        error: tt,
        severity: "medium"
      })
    }
    const dt = new WeakSet;

    function xt(tt) {
      dt.add(tt)
    }
    class nt {
      constructor(tt, rt) {
        this.joinSignal = tt, this.onWaiting = rt, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, dt.has(tt) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Bt = function(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const kt = Math.min(Math.max(tt * 2 ** rt, 2e3), 15e3);
            return Math.round(kt * (.75 + .5 * Bt()))
          }(tt, null === rt ? this.restartWaits : this.transientWaits),
          kt = performance.now();
        let St;
        return null === rt ? (this.deadline ??= kt + 18e4, St = this.deadline) : (this.transientDeadline ??= rt + 6e4, St = this.transientDeadline), kt + Bt > St ? "over" : (null === rt ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(tt, rt) {
            if (rt.aborted) return Promise.resolve(!1);
            return new Promise((Bt => {
              const kt = () => {
                  clearTimeout(St), Bt(!1)
                },
                St = setTimeout((() => {
                  rt.removeEventListener("abort", kt), Bt(!0)
                }), tt);
              rt.addEventListener("abort", kt, {
                once: !0
              })
            }))
          }(Bt, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Ut(tt, rt, Bt) {
      let kt = tt,
        Nt = !1;
      for (;;) {
        var Yt;
        if (!kt.result.isError()) return Bt.placed(), kt;
        const tt = kt.result.asError(),
          {
            retryAfterMs: Dt,
            ...dt
          } = tt.debugResult,
          xt = void 0 === Dt ? Lt(tt) : null;
        if (void 0 === Dt && null === xt) return kt;
        const nt = await Bt.waitToAskAgain(null !== Dt && void 0 !== Dt ? Dt : gt, null === xt ? null : null !== (Yt = kt.askedAt) && void 0 !== Yt ? Yt : kt.at);
        if ("left" === nt) return null;
        if ("over" === nt) {
          if (null !== xt && !Nt) return kt;
          return {
            result: St.b.errorWithCode(tt.message, tt.code, {
              ...dt,
              serverWaitEnded: !0
            }),
            at: kt.at,
            askedAt: kt.askedAt
          }
        }
        Nt ||= null !== xt, kt = await rt("unreachable" === xt)
      }
    }
  },
  44392: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      gamePackSource: () => St
    });
    var kt = Bt(8299);

    function St(tt) {
      return {
        packKey: async rt => (await (0, kt.e)(tt, rt)).customTexturePackKey,
        fetchPack: kt.c
      }
    }
  },
  55385: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      fetchGuestContext: () => Mt,
      guestJoinTarget: () => Qt,
      guestJoinWithPack: () => Wt,
      guestPackForGame: () => it,
      invalidateGuestTrafficCode: () => Xt
    });
    var kt = Bt(1501),
      St = Bt(1465),
      Nt = Bt(1960),
      gt = Bt(112),
      Lt = Bt(42283),
      Yt = Bt(13381),
      Dt = Bt(1375),
      dt = Bt(41893),
      xt = Bt(44392),
      nt = Bt(44143);

    function Ut() {
      if (gt.featureFlags.useTurnstile) throw new dt.TurnstilePageError
    }

    function Mt() {
      return (0, Dt.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((tt => (console.warn("the guest context didn't load", tt), null)))
    }
    async function it(tt, rt, Bt, kt) {
      try {
        const St = await Bt;
        if (null === St) return void console.warn(`the texture pack step for ${tt} has no guest context: the pack in play stays`);
        await rt.packForGame(tt, (0, xt.gamePackSource)(St), kt)
      } catch (St) {
        console.warn(`the texture pack step for ${tt} failed: the pack in play stays`, St)
      }
    }
    async function Wt(tt, rt, Bt, kt) {
      Ut();
      const St = Mt();
      return await Bt(((rt, Bt) => it(tt, rt, St, Bt))), Qt(tt, rt, kt(), await St)
    }
    let ft = null,
      Kt = null;
    async function Zt() {
      if ((null === ft || ft.hasExpired()) && (Kt ??= (0, Dt.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((tt => {
          ft = tt
        })).finally((() => {
          Kt = null
        })), await Kt), null === ft) throw new Error("no guest context to post as");
      return ft.getMetricsCookies()
    }
    async function Xt() {
      var tt;
      await (null === (tt = ft) || void 0 === tt ? void 0 : tt.invalidateTrafficCode())
    }
    async function Qt(tt, rt, Bt) {
      let gt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Ut();
      const dt = null !== gt && void 0 !== gt ? gt : await (0, Dt.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (ft = dt, dt.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const xt = await async function(tt, rt, Bt) {
        const St = async St => {
          const gt = performance.now();
          let Dt;
          try {
            const gt = await Nt.e.matchmakePlayer(tt, rt, Bt, (0, Lt.d)(), St);
            Dt = "gameServerHost" in gt ? kt.b.value(gt) : (0, Yt.f)(gt.failReason)
          } catch (xt) {
            Dt = (0, Yt.i)(xt)
          }
          return {
            result: Dt,
            at: performance.now(),
            askedAt: gt
          }
        }, gt = new Yt.c((new AbortController).signal, (() => {})), Dt = await (0, Yt.p)(await St(!1), St, gt);
        if (!Dt.result.isError()) return Dt.result.getValue();
        const dt = Dt.result.asError(),
          {
            error: xt
          } = dt.debugResult;
        if (xt instanceof Error) throw xt;
        if (void 0 !== xt) throw new Error(dt.message);
        throw new Error(`matchmaking refused: ${dt.message}`)
      }(dt, rt, tt), Mt = performance.now(), it = St.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(xt.gameServerHost);
      if (it.isError()) throw new Error(`no socket URL for ${xt.gameServerHost}: ${it.asError().message}`);
      const Wt = {
        endpoint: it.getValue(),
        gameNameWithVariation: xt.gameNameWithVariation,
        lobbyName: xt.lobbyName
      };
      return {
        target: {
          ...await (0, nt.h)(dt, Wt, Bt, !1),
          postCookies: Zt
        },
        matchedAt: Mt,
        freshMs: nt.d
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);