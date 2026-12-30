export const id = 186;
export const ids = [186];
export const modules = {
  39402: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      prefetchStoreOffers: () => gm
    });
    var am = Qm(16),
      Xm = Qm(5615),
      Om = Qm(2415),
      nm = Qm(10749);

    function gm(mm) {
      let xm = !1;
      (0, Om.g)((() => {
        (0, Xm.k)();
        (xm || void 0 === mm ? "landingPage" === am.e.get("gameState") : mm) && (0, nm.c)()
      })), xm = !0
    }
  },
  10749: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => bm,
      g: () => um,
      k: () => Dm
    });
    var am = Qm(54),
      Xm = Qm(2833),
      Om = Qm(2798),
      nm = Qm(10707),
      gm = Qm(10712),
      Ym = Qm(5615),
      cm = Qm(1994),
      Km = Qm(1397),
      ym = Qm(2826);

    function em(mm, xm) {
      var Qm;
      const am = null !== (Qm = mm.settledGames) && void 0 !== Qm ? Qm : null;
      if (null === am) return null;
      if (!xm) return mm.gamesOnly ??= {
        games: am,
        plans: []
      }, mm.gamesOnly;
      const Xm = mm.settledPlans;
      return void 0 === Xm ? null : (mm.withPlans ??= {
        games: am,
        plans: Xm
      }, mm.withPlans)
    }
    const Fm = new class {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = mm, this.fetchPlans = xm, this.now = Qm, this.current = null
      }
      peek(mm) {
        const xm = this.fresh();
        return null === xm ? null : em(xm, mm)
      }
      async load(mm) {
        var xm;
        const Qm = null !== (xm = this.fresh()) && void 0 !== xm ? xm : this.start();
        return mm && (Qm.plans ??= this.fetchPlans().then((mm => (Qm.settledPlans = mm, mm)))), await Promise.all([Qm.games, mm ? Qm.plans : null]), em(Qm, mm)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const mm = {
          staleAt: this.now() + ym.c,
          games: this.fetchGames().then((xm => {
            let {
              games: Qm
            } = xm;
            return mm.settledGames = Qm, Qm
          }), (xm => (console.error("MemberCores: loading the games to spend MemberCores in failed:", xm), mm.settledGames = null, mm.staleAt = this.now() + 6e4, null)))
        };
        return this.current = mm, mm
      }
    }((async () => await cm.b.makeSocialApiRequest("/social/membercore-games", await Km.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, gm.h)(await (0, Ym.j)(Xm.O))));

    function bm() {
      if (!(0, Om.memberCorePlansSold)()) return;
      Fm.load(!0);
      const {
        data: mm,
        failed: xm
      } = nm.b.getState();
      null !== mm || xm || nm.b.refreshUnlessFetching()
    }

    function Vm(mm, xm) {
      const [Qm, Xm] = (0, am.useState)((() => mm ? Fm.peek(xm) : null));
      return (0, am.useEffect)((() => {
        if (!mm) return;
        let Qm = !1;
        return Fm.load(xm).then((mm => {
          Qm || Xm(mm)
        })), () => {
          Qm = !0
        }
      }), [mm, xm]), mm ? Qm : null
    }

    function Dm() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const xm = (0, Om.useMemberCorePlansSold)(),
        Qm = Vm(mm && xm, !0);
      return (0, am.useMemo)((() => null === Qm ? null : function(mm, xm) {
        const [Qm] = xm;
        return void 0 === Qm ? null : {
          games: mm,
          levels: xm.map((mm => {
            let {
              cores: xm
            } = mm;
            return xm
          })),
          smallestPlan: Qm.pkg
        }
      }(Qm.games, Qm.plans)), [Qm])
    }

    function um() {
      var mm, xm;
      return null !== (mm = null === (xm = Vm(!0, !1)) || void 0 === xm ? void 0 : xm.games) && void 0 !== mm ? mm : null
    }
  },
  10707: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      c: () => em,
      g: () => ym
    });
    var am = Qm(54),
      Xm = Qm(3370),
      Om = Qm(1994),
      nm = Qm(2177),
      gm = Qm(1394),
      Ym = Qm(1397);
    class cm extends Xm.b {
      constructor() {
        super("MemberCore delegations", ((mm, xm) => Om.b.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
          retries: xm ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(nm.d, "memberships")
      }
      async end(mm) {
        const xm = {
            delegationId: mm
          },
          Qm = await this.send("/social/membercores/end", xm);
        return "ended" === Qm.outcome && this.refresh(), Qm
      }
      async endLockNow(mm) {
        const xm = {
          delegationId: mm
        };
        await this.send("/social/membercores/end-lock-now", xm), this.refresh()
      }
      async send(mm, xm) {
        return await Om.b.makeSocialApiRequest(mm, await Ym.userContextManager.getCurrentUserContext(), xm, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Km = new cm;

    function ym() {
      const {
        userContext: mm
      } = (0, gm.d)();
      (0, am.useEffect)((() => Km.refetchWhileShown()), []);
      const xm = (0, Xm.f)(Km, !0);
      return xm.accountId === mm.whamm ? xm : {
        ...xm,
        data: null
      }
    }

    function em(mm, xm) {
      return null !== mm && 0 === mm.ownedCores && xm.loaded && null === xm.subscription
    }
  },
  10712: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      f: () => cm,
      h: () => nm,
      j: () => Km,
      n: () => gm,
      r: () => Om
    });
    var am = Qm(2833),
      Xm = Qm(10716);

    function Om(mm, xm) {
      var Qm;
      return null !== (Qm = mm.find((mm => mm.cores >= xm))) && void 0 !== Qm ? Qm : null
    }

    function nm(mm) {
      return mm.flatMap((mm => {
        const xm = (0, am.M)(mm.productId);
        return null === xm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
          cores: xm,
          pkg: mm
        }]
      })).sort(((mm, xm) => mm.cores - xm.cores))
    }
    const gm = {
      entitlementId: am.H,
      placementId: am.O
    };

    function Ym(mm) {
      return mm.flatMap((mm => {
        const xm = (0, am.M)(mm);
        return null === xm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [xm]
      }))
    }

    function cm(mm, xm) {
      return mm.filter((mm => xm.includes(mm.cores)))
    }

    function Km(mm, xm, Qm) {
      if (null === mm) return new Map;
      let am = [];
      return mm.date.renews ? null !== xm && (am = (0, Xm.b)(Qm, xm)) : am = Qm, new Map(am.map((xm => {
        let {
          delegationId: Qm
        } = xm;
        return [Qm, mm.date.at]
      })))
    }
  },
  10716: (mm, xm, Qm) => {
    function am(mm, xm) {
      let Qm = function(mm) {
        let xm = 0;
        for (const {
            cores: Qm
          }
          of mm) xm += Qm;
        return xm
      }(mm);
      const am = [],
        Xm = [...mm].sort(((mm, xm) => xm.startedAt - mm.startedAt));
      for (const Om of Xm) {
        if (Qm <= xm) break;
        am.push(Om), Qm -= Om.cores
      }
      return am
    }
    Qm.d(xm, {
      b: () => am
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);