export const id = 182;
export const ids = [182];
export const modules = {
  38806: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      prefetchStoreOffers: () => SI
    });
    var AI = eI(26),
      XI = eI(4638),
      aI = eI(2309),
      KI = eI(9826);

    function SI(II) {
      let LI = !1;
      (0, aI.c)((() => {
        (0, XI.o)();
        (LI || void 0 === II ? "landingPage" === AI.e.get("gameState") : II) && (0, KI.d)()
      })), LI = !0
    }
  },
  9826: (II, LI, eI) => {
    eI.d(LI, {
      d: () => vI,
      f: () => BI,
      i: () => JI
    });
    var AI = eI(73),
      XI = eI(2665),
      aI = eI(2629),
      KI = eI(9772),
      SI = eI(9779),
      fI = eI(4638),
      GI = eI(1905),
      uI = eI(1374),
      yI = eI(2660);

    function TI(II, LI) {
      var eI;
      const AI = null !== (eI = II.settledGames) && void 0 !== eI ? eI : null;
      if (null === AI) return null;
      if (!LI) return II.gamesOnly ??= {
        games: AI,
        plans: []
      }, II.gamesOnly;
      const XI = II.settledPlans;
      return void 0 === XI ? null : (II.withPlans ??= {
        games: AI,
        plans: XI
      }, II.withPlans)
    }
    const HI = new class {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = II, this.fetchPlans = LI, this.now = eI, this.current = null
      }
      peek(II) {
        const LI = this.fresh();
        return null === LI ? null : TI(LI, II)
      }
      async load(II) {
        var LI;
        const eI = null !== (LI = this.fresh()) && void 0 !== LI ? LI : this.start();
        return II && (eI.plans ??= this.fetchPlans().then((II => (eI.settledPlans = II, II)))), await Promise.all([eI.games, II ? eI.plans : null]), TI(eI, II)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const II = {
          staleAt: this.now() + yI.e,
          games: this.fetchGames().then((LI => {
            let {
              games: eI
            } = LI;
            return II.settledGames = eI, eI
          }), (LI => (console.error("MemberCores: loading the games to spend MemberCores in failed:", LI), II.settledGames = null, II.staleAt = this.now() + 6e4, null)))
        };
        return this.current = II, II
      }
    }((async () => await GI.b.makeSocialApiRequest("/social/membercore-games", await uI.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, SI.f)(await (0, fI.k)(XI.Q))));

    function vI() {
      if (!(0, aI.memberCorePlansSold)()) return;
      HI.load(!0);
      const {
        data: II,
        failed: LI
      } = KI.e.getState();
      null !== II || LI || KI.e.refreshUnlessFetching()
    }

    function cI(II, LI) {
      const [eI, XI] = (0, AI.useState)((() => II ? HI.peek(LI) : null));
      return (0, AI.useEffect)((() => {
        if (!II) return;
        let eI = !1;
        return HI.load(LI).then((II => {
          eI || XI(II)
        })), () => {
          eI = !0
        }
      }), [II, LI]), II ? eI : null
    }

    function JI() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const LI = (0, aI.useMemberCorePlansSold)(),
        eI = cI(II && LI, !0);
      return (0, AI.useMemo)((() => null === eI ? null : function(II, LI) {
        const [eI] = LI;
        return void 0 === eI ? null : {
          games: II,
          levels: LI.map((II => {
            let {
              cores: LI
            } = II;
            return LI
          })),
          smallestPlan: eI.pkg
        }
      }(eI.games, eI.plans)), [eI])
    }

    function BI() {
      var II, LI;
      return null !== (II = null === (LI = cI(!0, !1)) || void 0 === LI ? void 0 : LI.games) && void 0 !== II ? II : null
    }
  },
  9772: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      f: () => TI,
      h: () => yI
    });
    var AI = eI(73),
      XI = eI(4563),
      aI = eI(1905),
      KI = eI(2102),
      SI = eI(1367),
      fI = eI(1374);
    class GI extends XI.e {
      constructor() {
        super("MemberCore delegations", ((II, LI) => aI.b.makeSocialApiRequest("/social/membercores/mine", II, {}, {
          retries: LI ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(KI.d, "memberships")
      }
      async end(II) {
        const LI = {
            delegationId: II
          },
          eI = await this.send("/social/membercores/end", LI);
        return "ended" === eI.outcome && this.refresh(), eI
      }
      async endLockNow(II) {
        const LI = {
          delegationId: II
        };
        await this.send("/social/membercores/end-lock-now", LI), this.refresh()
      }
      async send(II, LI) {
        return await aI.b.makeSocialApiRequest(II, await fI.userContextManager.getCurrentUserContext(), LI, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const uI = new GI;

    function yI() {
      const {
        userContext: II
      } = (0, SI.d)();
      (0, AI.useEffect)((() => uI.refetchWhileShown()), []);
      const LI = (0, XI.i)(uI, !0);
      return LI.accountId === II.whamm ? LI : {
        ...LI,
        data: null
      }
    }

    function TI(II, LI) {
      return null !== II && 0 === II.ownedCores && LI.loaded && null === LI.subscription
    }
  },
  9779: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI,
      d: () => GI,
      f: () => KI,
      h: () => uI,
      l: () => SI,
      o: () => aI
    });
    var AI = eI(2665),
      XI = eI(9787);

    function aI(II, LI) {
      var eI;
      return null !== (eI = II.find((II => II.cores >= LI))) && void 0 !== eI ? eI : null
    }

    function KI(II) {
      return II.flatMap((II => {
        const LI = (0, AI.M)(II.productId);
        return null === LI ? (console.warn(`Billing: the MemberCores placement sells ${II.productId}, which is no MemberCore plan`), []) : [{
          cores: LI,
          pkg: II
        }]
      })).sort(((II, LI) => II.cores - LI.cores))
    }
    const SI = {
      entitlementId: AI.F,
      placementId: AI.Q
    };

    function fI(II) {
      return II.flatMap((II => {
        const LI = (0, AI.M)(II);
        return null === LI ? (console.warn(`Billing: a MemberCore subscription can change to ${II}, which is no MemberCore plan`), []) : [LI]
      }))
    }

    function GI(II, LI) {
      return II.filter((II => LI.includes(II.cores)))
    }

    function uI(II, LI, eI) {
      if (null === II) return new Map;
      let AI = [];
      return II.date.renews ? null !== LI && (AI = (0, XI.c)(eI, LI)) : AI = eI, new Map(AI.map((LI => {
        let {
          delegationId: eI
        } = LI;
        return [eI, II.date.at]
      })))
    }
  },
  9787: (II, LI, eI) => {
    function AI(II, LI) {
      let eI = function(II) {
        let LI = 0;
        for (const {
            cores: eI
          }
          of II) LI += eI;
        return LI
      }(II);
      const AI = [],
        XI = [...II].sort(((II, LI) => LI.startedAt - II.startedAt));
      for (const aI of XI) {
        if (eI <= LI) break;
        AI.push(aI), eI -= aI.cores
      }
      return AI
    }
    eI.d(LI, {
      c: () => AI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);