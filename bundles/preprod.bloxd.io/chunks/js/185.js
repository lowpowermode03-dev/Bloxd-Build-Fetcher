export const id = 185;
export const ids = [185];
export const modules = {
  38919: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      prefetchStoreOffers: () => li
    });
    var ei = Ui(22),
      Ri = Ui(5011),
      Wi = Ui(2375),
      mi = Ui(10318);

    function li(ii) {
      let ui = !1;
      (0, Wi.d)((() => {
        (0, Ri.i)();
        (ui || void 0 === ii ? "landingPage" === ei.c.get("gameState") : ii) && (0, mi.b)()
      })), ui = !0
    }
  },
  10318: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Zi,
      c: () => zi,
      g: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(2735),
      Wi = Ui(2696),
      mi = Ui(10270),
      li = Ui(10278),
      Gi = Ui(5011),
      Ii = Ui(1996),
      vi = Ui(1399),
      Si = Ui(2727);

    function Pi(ii, ui) {
      var Ui;
      const ei = null !== (Ui = ii.settledGames) && void 0 !== Ui ? Ui : null;
      if (null === ei) return null;
      if (!ui) return ii.gamesOnly ??= {
        games: ei,
        plans: []
      }, ii.gamesOnly;
      const Ri = ii.settledPlans;
      return void 0 === Ri ? null : (ii.withPlans ??= {
        games: ei,
        plans: Ri
      }, ii.withPlans)
    }
    const Di = new class {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = ii, this.fetchPlans = ui, this.now = Ui, this.current = null
      }
      peek(ii) {
        const ui = this.fresh();
        return null === ui ? null : Pi(ui, ii)
      }
      async load(ii) {
        var ui;
        const Ui = null !== (ui = this.fresh()) && void 0 !== ui ? ui : this.start();
        return ii && (Ui.plans ??= this.fetchPlans().then((ii => (Ui.settledPlans = ii, ii)))), await Promise.all([Ui.games, ii ? Ui.plans : null]), Pi(Ui, ii)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const ii = {
          staleAt: this.now() + Si.b,
          games: this.fetchGames().then((ui => {
            let {
              games: Ui
            } = ui;
            return ii.settledGames = Ui, Ui
          }), (ui => (console.error("MemberCores: loading the games to spend MemberCores in failed:", ui), ii.settledGames = null, ii.staleAt = this.now() + 6e4, null)))
        };
        return this.current = ii, ii
      }
    }((async () => await Ii.d.makeSocialApiRequest("/social/membercore-games", await vi.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, li.m)(await (0, Gi.h)(Ri.I))));

    function Zi() {
      if (!(0, Wi.memberCorePlansSold)()) return;
      Di.load(!0);
      const {
        data: ii,
        failed: ui
      } = mi.b.getState();
      null !== ii || ui || mi.b.refreshUnlessFetching()
    }

    function Xi(ii, ui) {
      const [Ui, Ri] = (0, ei.useState)((() => ii ? Di.peek(ui) : null));
      return (0, ei.useEffect)((() => {
        if (!ii) return;
        let Ui = !1;
        return Di.load(ui).then((ii => {
          Ui || Ri(ii)
        })), () => {
          Ui = !0
        }
      }), [ii, ui]), ii ? Ui : null
    }

    function Qi() {
      let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const ui = (0, Wi.useMemberCorePlansSold)(),
        Ui = Xi(ii && ui, !0);
      return (0, ei.useMemo)((() => null === Ui ? null : function(ii, ui) {
        const [Ui] = ui;
        return void 0 === Ui ? null : {
          games: ii,
          levels: ui.map((ii => {
            let {
              cores: ui
            } = ii;
            return ui
          })),
          smallestPlan: Ui.pkg
        }
      }(Ui.games, Ui.plans)), [Ui])
    }

    function zi() {
      var ii, ui;
      return null !== (ii = null === (ui = Xi(!0, !1)) || void 0 === ui ? void 0 : ui.games) && void 0 !== ii ? ii : null
    }
  },
  10270: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      e: () => Pi,
      g: () => Si
    });
    var ei = Ui(80),
      Ri = Ui(4943),
      Wi = Ui(1996),
      mi = Ui(2199),
      li = Ui(1397),
      Gi = Ui(1399);
    class Ii extends Ri.e {
      constructor() {
        super("MemberCore delegations", ((ii, ui) => Wi.d.makeSocialApiRequest("/social/membercores/mine", ii, {}, {
          retries: ui ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(mi.b, "memberships")
      }
      async end(ii) {
        const ui = {
            delegationId: ii
          },
          Ui = await this.send("/social/membercores/end", ui);
        return "ended" === Ui.outcome && this.refresh(), Ui
      }
      async endLockNow(ii) {
        const ui = {
          delegationId: ii
        };
        await this.send("/social/membercores/end-lock-now", ui), this.refresh()
      }
      async send(ii, ui) {
        return await Wi.d.makeSocialApiRequest(ii, await Gi.userContextManager.getCurrentUserContext(), ui, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const vi = new Ii;

    function Si() {
      const {
        userContext: ii
      } = (0, li.d)();
      (0, ei.useEffect)((() => vi.refetchWhileShown()), []);
      const ui = (0, Ri.i)(vi, !0);
      return ui.accountId === ii.whamm ? ui : {
        ...ui,
        data: null
      }
    }

    function Pi(ii, ui) {
      return null !== ii && 0 === ii.ownedCores && ui.loaded && null === ui.subscription
    }
  },
  10278: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      i: () => Ii,
      m: () => mi,
      q: () => vi,
      u: () => li,
      v: () => Wi
    });
    var ei = Ui(2735),
      Ri = Ui(10283);

    function Wi(ii, ui) {
      var Ui;
      return null !== (Ui = ii.find((ii => ii.cores >= ui))) && void 0 !== Ui ? Ui : null
    }

    function mi(ii) {
      return ii.flatMap((ii => {
        const ui = (0, ei.E)(ii.productId);
        return null === ui ? (console.warn(`Billing: the MemberCores placement sells ${ii.productId}, which is no MemberCore plan`), []) : [{
          cores: ui,
          pkg: ii
        }]
      })).sort(((ii, ui) => ii.cores - ui.cores))
    }
    const li = {
      entitlementId: ei.A,
      placementId: ei.I
    };

    function Gi(ii) {
      return ii.flatMap((ii => {
        const ui = (0, ei.E)(ii);
        return null === ui ? (console.warn(`Billing: a MemberCore subscription can change to ${ii}, which is no MemberCore plan`), []) : [ui]
      }))
    }

    function Ii(ii, ui) {
      return ii.filter((ii => ui.includes(ii.cores)))
    }

    function vi(ii, ui, Ui) {
      if (null === ii) return new Map;
      let ei = [];
      return ii.date.renews ? null !== ui && (ei = (0, Ri.d)(Ui, ui)) : ei = Ui, new Map(ei.map((ui => {
        let {
          delegationId: Ui
        } = ui;
        return [Ui, ii.date.at]
      })))
    }
  },
  10283: (ii, ui, Ui) => {
    function ei(ii, ui) {
      let Ui = function(ii) {
        let ui = 0;
        for (const {
            cores: Ui
          }
          of ii) ui += Ui;
        return ui
      }(ii);
      const ei = [],
        Ri = [...ii].sort(((ii, ui) => ui.startedAt - ii.startedAt));
      for (const Wi of Ri) {
        if (Ui <= ui) break;
        ei.push(Wi), Ui -= Wi.cores
      }
      return ei
    }
    Ui.d(ui, {
      d: () => ei
    })
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);