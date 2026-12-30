export const id = 185;
export const ids = [185];
export const modules = {
  39709: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      prefetchStoreOffers: () => Bm
    });
    var dm = Um(14),
      xm = Um(5438),
      Am = Um(2455),
      Dm = Um(10765);

    function Bm(mm) {
      let Hm = !1;
      (0, Am.i)((() => {
        (0, xm.p)();
        (Hm || void 0 === mm ? "landingPage" === dm.d.get("gameState") : mm) && (0, Dm.c)()
      })), Hm = !0
    }
  },
  10765: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => km,
      g: () => Im,
      i: () => lm
    });
    var dm = Um(50),
      xm = Um(2838),
      Am = Um(2803),
      Dm = Um(10725),
      Bm = Um(10733),
      Pm = Um(5438),
      Lm = Um(1988),
      Fm = Um(1385),
      hm = Um(2829);

    function bm(mm, Hm) {
      var Um;
      const dm = null !== (Um = mm.settledGames) && void 0 !== Um ? Um : null;
      if (null === dm) return null;
      if (!Hm) return mm.gamesOnly ??= {
        games: dm,
        plans: []
      }, mm.gamesOnly;
      const xm = mm.settledPlans;
      return void 0 === xm ? null : (mm.withPlans ??= {
        games: dm,
        plans: xm
      }, mm.withPlans)
    }
    const am = new class {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = mm, this.fetchPlans = Hm, this.now = Um, this.current = null
      }
      peek(mm) {
        const Hm = this.fresh();
        return null === Hm ? null : bm(Hm, mm)
      }
      async load(mm) {
        var Hm;
        const Um = null !== (Hm = this.fresh()) && void 0 !== Hm ? Hm : this.start();
        return mm && (Um.plans ??= this.fetchPlans().then((mm => (Um.settledPlans = mm, mm)))), await Promise.all([Um.games, mm ? Um.plans : null]), bm(Um, mm)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const mm = {
          staleAt: this.now() + hm.e,
          games: this.fetchGames().then((Hm => {
            let {
              games: Um
            } = Hm;
            return mm.settledGames = Um, Um
          }), (Hm => (console.error("MemberCores: loading the games to spend MemberCores in failed:", Hm), mm.settledGames = null, mm.staleAt = this.now() + 6e4, null)))
        };
        return this.current = mm, mm
      }
    }((async () => await Lm.d.makeSocialApiRequest("/social/membercore-games", await Fm.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, Bm.l)(await (0, Pm.l)(xm.R))));

    function km() {
      if (!(0, Am.memberCorePlansSold)()) return;
      am.load(!0);
      const {
        data: mm,
        failed: Hm
      } = Dm.d.getState();
      null !== mm || Hm || Dm.d.refreshUnlessFetching()
    }

    function Rm(mm, Hm) {
      const [Um, xm] = (0, dm.useState)((() => mm ? am.peek(Hm) : null));
      return (0, dm.useEffect)((() => {
        if (!mm) return;
        let Um = !1;
        return am.load(Hm).then((mm => {
          Um || xm(mm)
        })), () => {
          Um = !0
        }
      }), [mm, Hm]), mm ? Um : null
    }

    function lm() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const Hm = (0, Am.useMemberCorePlansSold)(),
        Um = Rm(mm && Hm, !0);
      return (0, dm.useMemo)((() => null === Um ? null : function(mm, Hm) {
        const [Um] = Hm;
        return void 0 === Um ? null : {
          games: mm,
          levels: Hm.map((mm => {
            let {
              cores: Hm
            } = mm;
            return Hm
          })),
          smallestPlan: Um.pkg
        }
      }(Um.games, Um.plans)), [Um])
    }

    function Im() {
      var mm, Hm;
      return null !== (mm = null === (Hm = Rm(!0, !1)) || void 0 === Hm ? void 0 : Hm.games) && void 0 !== mm ? mm : null
    }
  },
  10725: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      e: () => bm,
      g: () => hm
    });
    var dm = Um(50),
      xm = Um(3393),
      Am = Um(1988),
      Dm = Um(2191),
      Bm = Um(1376),
      Pm = Um(1385);
    class Lm extends xm.c {
      constructor() {
        super("MemberCore delegations", ((mm, Hm) => Am.d.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
          retries: Hm ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(Dm.d, "memberships")
      }
      async end(mm) {
        const Hm = {
            delegationId: mm
          },
          Um = await this.send("/social/membercores/end", Hm);
        return "ended" === Um.outcome && this.refresh(), Um
      }
      async endLockNow(mm) {
        const Hm = {
          delegationId: mm
        };
        await this.send("/social/membercores/end-lock-now", Hm), this.refresh()
      }
      async send(mm, Hm) {
        return await Am.d.makeSocialApiRequest(mm, await Pm.userContextManager.getCurrentUserContext(), Hm, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Fm = new Lm;

    function hm() {
      const {
        userContext: mm
      } = (0, Bm.e)();
      (0, dm.useEffect)((() => Fm.refetchWhileShown()), []);
      const Hm = (0, xm.f)(Fm, !0);
      return Hm.accountId === mm.whamm ? Hm : {
        ...Hm,
        data: null
      }
    }

    function bm(mm, Hm) {
      return null !== mm && 0 === mm.ownedCores && Hm.loaded && null === Hm.subscription
    }
  },
  10733: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      h: () => Lm,
      l: () => Dm,
      n: () => Fm,
      p: () => Bm,
      r: () => Am
    });
    var dm = Um(2838),
      xm = Um(10736);

    function Am(mm, Hm) {
      var Um;
      return null !== (Um = mm.find((mm => mm.cores >= Hm))) && void 0 !== Um ? Um : null
    }

    function Dm(mm) {
      return mm.flatMap((mm => {
        const Hm = (0, dm.O)(mm.productId);
        return null === Hm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
          cores: Hm,
          pkg: mm
        }]
      })).sort(((mm, Hm) => mm.cores - Hm.cores))
    }
    const Bm = {
      entitlementId: dm.L,
      placementId: dm.R
    };

    function Pm(mm) {
      return mm.flatMap((mm => {
        const Hm = (0, dm.O)(mm);
        return null === Hm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [Hm]
      }))
    }

    function Lm(mm, Hm) {
      return mm.filter((mm => Hm.includes(mm.cores)))
    }

    function Fm(mm, Hm, Um) {
      if (null === mm) return new Map;
      let dm = [];
      return mm.date.renews ? null !== Hm && (dm = (0, xm.b)(Um, Hm)) : dm = Um, new Map(dm.map((Hm => {
        let {
          delegationId: Um
        } = Hm;
        return [Um, mm.date.at]
      })))
    }
  },
  10736: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      let Um = function(mm) {
        let Hm = 0;
        for (const {
            cores: Um
          }
          of mm) Hm += Um;
        return Hm
      }(mm);
      const dm = [],
        xm = [...mm].sort(((mm, Hm) => Hm.startedAt - mm.startedAt));
      for (const Am of xm) {
        if (Um <= Hm) break;
        dm.push(Am), Um -= Am.cores
      }
      return dm
    }
    Um.d(Hm, {
      b: () => dm
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);