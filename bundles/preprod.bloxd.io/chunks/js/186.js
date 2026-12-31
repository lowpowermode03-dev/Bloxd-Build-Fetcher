export const id = 186;
export const ids = [186];
export const modules = {
  39981: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      prefetchStoreOffers: () => HU
    });
    var EU = aU(28),
      cU = aU(5660),
      XU = aU(2497),
      dU = aU(10914);

    function HU(UU) {
      let pU = !1;
      (0, XU.d)((() => {
        (0, cU.i)();
        (pU || void 0 === UU ? "landingPage" === EU.e.get("gameState") : UU) && (0, dU.d)()
      })), pU = !0
    }
  },
  10914: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => KU,
      e: () => CU,
      g: () => bU
    });
    var EU = aU(76),
      cU = aU(2894),
      XU = aU(2865),
      dU = aU(10871),
      HU = aU(10880),
      sU = aU(5660),
      hU = aU(2056),
      DU = aU(1484),
      vU = aU(2891);

    function AU(UU, pU) {
      const [aU] = pU;
      if (void 0 === aU) return null;
      return {
        games: UU,
        levels: pU.map((UU => {
          let {
            cores: pU
          } = UU;
          return pU
        })),
        smallestPlan: aU.pkg
      }
    }

    function nU(UU, pU) {
      var aU;
      const EU = null !== (aU = UU.settledGames) && void 0 !== aU ? aU : null;
      if (null === EU) return null;
      if (!pU) return UU.gamesOnly ??= {
        games: EU,
        plans: []
      }, UU.gamesOnly;
      const cU = UU.settledPlans;
      return void 0 === cU ? null : (UU.withPlans ??= {
        games: EU,
        plans: cU
      }, UU.withPlans)
    }
    const MU = new class {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = UU, this.fetchPlans = pU, this.now = aU, this.current = null
      }
      peek(UU) {
        const pU = this.fresh();
        return null === pU ? null : nU(pU, UU)
      }
      async load(UU) {
        var pU;
        const aU = null !== (pU = this.fresh()) && void 0 !== pU ? pU : this.start();
        return UU && (aU.plans ??= this.fetchPlans().then((UU => (aU.settledPlans = UU, UU)))), await Promise.all([aU.games, UU ? aU.plans : null]), nU(aU, UU)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const UU = {
          staleAt: this.now() + vU.b,
          games: this.fetchGames().then((pU => {
            let {
              games: aU
            } = pU;
            return UU.settledGames = aU, aU
          }), (pU => (console.error("MemberCores: loading the games to spend MemberCores in failed:", pU), UU.settledGames = null, UU.staleAt = this.now() + 6e4, null)))
        };
        return this.current = UU, UU
      }
    }((async () => await hU.e.makeSocialApiRequest("/social/membercore-games", await DU.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, HU.m)(await (0, sU.g)(cU.U))));

    function KU() {
      if (!(0, XU.memberCorePlansSold)()) return;
      MU.load(!0);
      const {
        data: UU,
        failed: pU
      } = dU.e.getState();
      null !== UU || pU || dU.e.refreshUnlessFetching()
    }

    function VU(UU, pU) {
      const [aU, cU] = (0, EU.useState)((() => UU ? MU.peek(pU) : null));
      return (0, EU.useEffect)((() => {
        if (!UU) return;
        let aU = !1;
        return MU.load(pU).then((UU => {
          aU || cU(UU)
        })), () => {
          aU = !0
        }
      }), [UU, pU]), UU ? aU : null
    }

    function bU() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const pU = (0, XU.useMemberCorePlansSold)(),
        aU = VU(UU && pU, !0);
      return (0, EU.useMemo)((() => null === aU ? null : AU(aU.games, aU.plans)), [aU])
    }

    function CU() {
      var UU, pU;
      return null !== (UU = null === (pU = VU(!0, !1)) || void 0 === pU ? void 0 : pU.games) && void 0 !== UU ? UU : null
    }
  },
  10871: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      g: () => AU,
      k: () => vU
    });
    var EU = aU(76),
      cU = aU(3436),
      XU = aU(2056),
      dU = aU(2243),
      HU = aU(1482),
      sU = aU(1484);
    class hU extends cU.b {
      constructor() {
        super("MemberCore delegations", ((UU, pU) => XU.e.makeSocialApiRequest("/social/membercores/mine", UU, {}, {
          retries: pU ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(dU.e, "memberships")
      }
      async end(UU) {
        const pU = {
            delegationId: UU
          },
          aU = await this.send("/social/membercores/end", pU);
        return "ended" === aU.outcome && this.refresh(), aU
      }
      async endLockNow(UU) {
        const pU = {
          delegationId: UU
        };
        await this.send("/social/membercores/end-lock-now", pU), this.refresh()
      }
      async send(UU, pU) {
        return await XU.e.makeSocialApiRequest(UU, await sU.userContextManager.getCurrentUserContext(), pU, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const DU = new hU;

    function vU() {
      const {
        userContext: UU
      } = (0, HU.d)();
      (0, EU.useEffect)((() => DU.refetchWhileShown()), []);
      const pU = (0, cU.f)(DU, !0);
      return pU.accountId === UU.whamm ? pU : {
        ...pU,
        data: null
      }
    }

    function AU(UU, pU) {
      return null !== UU && 0 === UU.ownedCores && pU.loaded && null === pU.subscription
    }
  },
  10880: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      i: () => hU,
      m: () => dU,
      p: () => DU,
      s: () => HU,
      w: () => XU
    });
    var EU = aU(2894),
      cU = aU(10882);

    function XU(UU, pU) {
      var aU;
      return null !== (aU = UU.find((UU => UU.cores >= pU))) && void 0 !== aU ? aU : null
    }

    function dU(UU) {
      return UU.flatMap((UU => {
        const pU = (0, EU.Q)(UU.productId);
        return null === pU ? (console.warn(`Billing: the MemberCores placement sells ${UU.productId}, which is no MemberCore plan`), []) : [{
          cores: pU,
          pkg: UU
        }]
      })).sort(((UU, pU) => UU.cores - pU.cores))
    }
    const HU = {
      entitlementId: EU.K,
      placementId: EU.U
    };

    function sU(UU) {
      return UU.flatMap((UU => {
        const pU = (0, EU.Q)(UU);
        return null === pU ? (console.warn(`Billing: a MemberCore subscription can change to ${UU}, which is no MemberCore plan`), []) : [pU]
      }))
    }

    function hU(UU, pU) {
      return UU.filter((UU => pU.includes(UU.cores)))
    }

    function DU(UU, pU, aU) {
      if (null === UU) return new Map;
      let EU = [];
      return UU.date.renews ? null !== pU && (EU = (0, cU.e)(aU, pU)) : EU = aU, new Map(EU.map((pU => {
        let {
          delegationId: aU
        } = pU;
        return [aU, UU.date.at]
      })))
    }
  },
  10882: (UU, pU, aU) => {
    function EU(UU) {
      let pU = 0;
      for (const {
          cores: aU
        }
        of UU) pU += aU;
      return pU
    }

    function cU(UU, pU) {
      let aU = EU(UU);
      const cU = [],
        XU = [...UU].sort(((UU, pU) => pU.startedAt - UU.startedAt));
      for (const EU of XU) {
        if (aU <= pU) break;
        cU.push(EU), aU -= EU.cores
      }
      return cU
    }
    aU.d(pU, {
      e: () => cU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);