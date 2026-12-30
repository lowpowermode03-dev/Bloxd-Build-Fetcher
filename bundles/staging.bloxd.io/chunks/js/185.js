export const id = 185;
export const ids = [185];
export const modules = {
  39548: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      prefetchStoreOffers: () => Ow
    });
    var sw = xw(14),
      Kw = xw(5493),
      ow = xw(2584),
      vw = xw(10684);

    function Ow(ww) {
      let dw = !1;
      (0, ow.e)((() => {
        (0, Kw.h)();
        (dw || void 0 === ww ? "landingPage" === sw.c.get("gameState") : ww) && (0, vw.b)()
      })), dw = !0
    }
  },
  10684: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Dw,
      d: () => Mw,
      e: () => tw
    });
    var sw = xw(66),
      Kw = xw(2945),
      ow = xw(2911),
      vw = xw(10636),
      Ow = xw(10642),
      Ww = xw(5493),
      Sw = xw(2100),
      Cw = xw(1481),
      Hw = xw(2937);

    function bw(ww, dw) {
      var xw;
      const sw = null !== (xw = ww.settledGames) && void 0 !== xw ? xw : null;
      if (null === sw) return null;
      if (!dw) return ww.gamesOnly ??= {
        games: sw,
        plans: []
      }, ww.gamesOnly;
      const Kw = ww.settledPlans;
      return void 0 === Kw ? null : (ww.withPlans ??= {
        games: sw,
        plans: Kw
      }, ww.withPlans)
    }
    const mw = new class {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = ww, this.fetchPlans = dw, this.now = xw, this.current = null
      }
      peek(ww) {
        const dw = this.fresh();
        return null === dw ? null : bw(dw, ww)
      }
      async load(ww) {
        var dw;
        const xw = null !== (dw = this.fresh()) && void 0 !== dw ? dw : this.start();
        return ww && (xw.plans ??= this.fetchPlans().then((ww => (xw.settledPlans = ww, ww)))), await Promise.all([xw.games, ww ? xw.plans : null]), bw(xw, ww)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const ww = {
          staleAt: this.now() + Hw.d,
          games: this.fetchGames().then((dw => {
            let {
              games: xw
            } = dw;
            return ww.settledGames = xw, xw
          }), (dw => (console.error("MemberCores: loading the games to spend MemberCores in failed:", dw), ww.settledGames = null, ww.staleAt = this.now() + 6e4, null)))
        };
        return this.current = ww, ww
      }
    }((async () => await Sw.d.makeSocialApiRequest("/social/membercore-games", await Cw.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, Ow.i)(await (0, Ww.e)(Kw.I))));

    function Dw() {
      if (!(0, ow.memberCorePlansSold)()) return;
      mw.load(!0);
      const {
        data: ww,
        failed: dw
      } = vw.d.getState();
      null !== ww || dw || vw.d.refreshUnlessFetching()
    }

    function Yw(ww, dw) {
      const [xw, Kw] = (0, sw.useState)((() => ww ? mw.peek(dw) : null));
      return (0, sw.useEffect)((() => {
        if (!ww) return;
        let xw = !1;
        return mw.load(dw).then((ww => {
          xw || Kw(ww)
        })), () => {
          xw = !0
        }
      }), [ww, dw]), ww ? xw : null
    }

    function tw() {
      let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const dw = (0, ow.useMemberCorePlansSold)(),
        xw = Yw(ww && dw, !0);
      return (0, sw.useMemo)((() => null === xw ? null : function(ww, dw) {
        const [xw] = dw;
        return void 0 === xw ? null : {
          games: ww,
          levels: dw.map((ww => {
            let {
              cores: dw
            } = ww;
            return dw
          })),
          smallestPlan: xw.pkg
        }
      }(xw.games, xw.plans)), [xw])
    }

    function Mw() {
      var ww, dw;
      return null !== (ww = null === (dw = Yw(!0, !1)) || void 0 === dw ? void 0 : dw.games) && void 0 !== ww ? ww : null
    }
  },
  10636: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      f: () => bw,
      h: () => Hw
    });
    var sw = xw(66),
      Kw = xw(3426),
      ow = xw(2100),
      vw = xw(2314),
      Ow = xw(1473),
      Ww = xw(1481);
    class Sw extends Kw.b {
      constructor() {
        super("MemberCore delegations", ((ww, dw) => ow.d.makeSocialApiRequest("/social/membercores/mine", ww, {}, {
          retries: dw ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(vw.c, "memberships")
      }
      async end(ww) {
        const dw = {
            delegationId: ww
          },
          xw = await this.send("/social/membercores/end", dw);
        return "ended" === xw.outcome && this.refresh(), xw
      }
      async endLockNow(ww) {
        const dw = {
          delegationId: ww
        };
        await this.send("/social/membercores/end-lock-now", dw), this.refresh()
      }
      async send(ww, dw) {
        return await ow.d.makeSocialApiRequest(ww, await Ww.userContextManager.getCurrentUserContext(), dw, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Cw = new Sw;

    function Hw() {
      const {
        userContext: ww
      } = (0, Ow.b)();
      (0, sw.useEffect)((() => Cw.refetchWhileShown()), []);
      const dw = (0, Kw.h)(Cw, !0);
      return dw.accountId === ww.whamm ? dw : {
        ...dw,
        data: null
      }
    }

    function bw(ww, dw) {
      return null !== ww && 0 === ww.ownedCores && dw.loaded && null === dw.subscription
    }
  },
  10642: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      f: () => Sw,
      i: () => vw,
      m: () => Cw,
      n: () => Ow,
      r: () => ow
    });
    var sw = xw(2945),
      Kw = xw(10651);

    function ow(ww, dw) {
      var xw;
      return null !== (xw = ww.find((ww => ww.cores >= dw))) && void 0 !== xw ? xw : null
    }

    function vw(ww) {
      return ww.flatMap((ww => {
        const dw = (0, sw.G)(ww.productId);
        return null === dw ? (console.warn(`Billing: the MemberCores placement sells ${ww.productId}, which is no MemberCore plan`), []) : [{
          cores: dw,
          pkg: ww
        }]
      })).sort(((ww, dw) => ww.cores - dw.cores))
    }
    const Ow = {
      entitlementId: sw.C,
      placementId: sw.I
    };

    function Ww(ww) {
      return ww.flatMap((ww => {
        const dw = (0, sw.G)(ww);
        return null === dw ? (console.warn(`Billing: a MemberCore subscription can change to ${ww}, which is no MemberCore plan`), []) : [dw]
      }))
    }

    function Sw(ww, dw) {
      return ww.filter((ww => dw.includes(ww.cores)))
    }

    function Cw(ww, dw, xw) {
      if (null === ww) return new Map;
      let sw = [];
      return ww.date.renews ? null !== dw && (sw = (0, Kw.d)(xw, dw)) : sw = xw, new Map(sw.map((dw => {
        let {
          delegationId: xw
        } = dw;
        return [xw, ww.date.at]
      })))
    }
  },
  10651: (ww, dw, xw) => {
    function sw(ww, dw) {
      let xw = function(ww) {
        let dw = 0;
        for (const {
            cores: xw
          }
          of ww) dw += xw;
        return dw
      }(ww);
      const sw = [],
        Kw = [...ww].sort(((ww, dw) => dw.startedAt - ww.startedAt));
      for (const ow of Kw) {
        if (xw <= dw) break;
        sw.push(ow), xw -= ow.cores
      }
      return sw
    }
    xw.d(dw, {
      d: () => sw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);