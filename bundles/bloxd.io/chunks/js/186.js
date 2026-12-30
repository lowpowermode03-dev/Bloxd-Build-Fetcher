export const id = 186;
export const ids = [186];
export const modules = {
  39718: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      prefetchStoreOffers: () => vD
    });
    var cD = aD(25),
      mD = aD(5539),
      kD = aD(2490),
      TD = aD(10795);

    function vD(DD) {
      let ED = !1;
      (0, kD.d)((() => {
        (0, mD.k)();
        (ED || void 0 === DD ? "landingPage" === cD.d.get("gameState") : DD) && (0, TD.e)()
      })), ED = !0
    }
  },
  10795: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => CD,
      i: () => VD,
      l: () => jD
    });
    var cD = aD(70),
      mD = aD(2883),
      kD = aD(2852),
      TD = aD(10754),
      vD = aD(10758),
      nD = aD(5539),
      sD = aD(2062),
      ID = aD(1456),
      uD = aD(2881);

    function yD(DD, ED) {
      var aD;
      const cD = null !== (aD = DD.settledGames) && void 0 !== aD ? aD : null;
      if (null === cD) return null;
      if (!ED) return DD.gamesOnly ??= {
        games: cD,
        plans: []
      }, DD.gamesOnly;
      const mD = DD.settledPlans;
      return void 0 === mD ? null : (DD.withPlans ??= {
        games: cD,
        plans: mD
      }, DD.withPlans)
    }
    const SD = new class {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = DD, this.fetchPlans = ED, this.now = aD, this.current = null
      }
      peek(DD) {
        const ED = this.fresh();
        return null === ED ? null : yD(ED, DD)
      }
      async load(DD) {
        var ED;
        const aD = null !== (ED = this.fresh()) && void 0 !== ED ? ED : this.start();
        return DD && (aD.plans ??= this.fetchPlans().then((DD => (aD.settledPlans = DD, DD)))), await Promise.all([aD.games, DD ? aD.plans : null]), yD(aD, DD)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const DD = {
          staleAt: this.now() + uD.c,
          games: this.fetchGames().then((ED => {
            let {
              games: aD
            } = ED;
            return DD.settledGames = aD, aD
          }), (ED => (console.error("MemberCores: loading the games to spend MemberCores in failed:", ED), DD.settledGames = null, DD.staleAt = this.now() + 6e4, null)))
        };
        return this.current = DD, DD
      }
    }((async () => await sD.b.makeSocialApiRequest("/social/membercore-games", await ID.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, vD.h)(await (0, nD.i)(mD.T))));

    function CD() {
      if (!(0, kD.memberCorePlansSold)()) return;
      SD.load(!0);
      const {
        data: DD,
        failed: ED
      } = TD.d.getState();
      null !== DD || ED || TD.d.refreshUnlessFetching()
    }

    function FD(DD, ED) {
      const [aD, mD] = (0, cD.useState)((() => DD ? SD.peek(ED) : null));
      return (0, cD.useEffect)((() => {
        if (!DD) return;
        let aD = !1;
        return SD.load(ED).then((DD => {
          aD || mD(DD)
        })), () => {
          aD = !0
        }
      }), [DD, ED]), DD ? aD : null
    }

    function jD() {
      let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const ED = (0, kD.useMemberCorePlansSold)(),
        aD = FD(DD && ED, !0);
      return (0, cD.useMemo)((() => null === aD ? null : function(DD, ED) {
        const [aD] = ED;
        return void 0 === aD ? null : {
          games: DD,
          levels: ED.map((DD => {
            let {
              cores: ED
            } = DD;
            return ED
          })),
          smallestPlan: aD.pkg
        }
      }(aD.games, aD.plans)), [aD])
    }

    function VD() {
      var DD, ED;
      return null !== (DD = null === (ED = FD(!0, !1)) || void 0 === ED ? void 0 : ED.games) && void 0 !== DD ? DD : null
    }
  },
  10754: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      g: () => yD,
      h: () => uD
    });
    var cD = aD(70),
      mD = aD(3388),
      kD = aD(2062),
      TD = aD(2246),
      vD = aD(1454),
      nD = aD(1456);
    class sD extends mD.e {
      constructor() {
        super("MemberCore delegations", ((DD, ED) => kD.b.makeSocialApiRequest("/social/membercores/mine", DD, {}, {
          retries: ED ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(TD.b, "memberships")
      }
      async end(DD) {
        const ED = {
            delegationId: DD
          },
          aD = await this.send("/social/membercores/end", ED);
        return "ended" === aD.outcome && this.refresh(), aD
      }
      async endLockNow(DD) {
        const ED = {
          delegationId: DD
        };
        await this.send("/social/membercores/end-lock-now", ED), this.refresh()
      }
      async send(DD, ED) {
        return await kD.b.makeSocialApiRequest(DD, await nD.userContextManager.getCurrentUserContext(), ED, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const ID = new sD;

    function uD() {
      const {
        userContext: DD
      } = (0, vD.d)();
      (0, cD.useEffect)((() => ID.refetchWhileShown()), []);
      const ED = (0, mD.i)(ID, !0);
      return ED.accountId === DD.whamm ? ED : {
        ...ED,
        data: null
      }
    }

    function yD(DD, ED) {
      return null !== DD && 0 === DD.ownedCores && ED.loaded && null === ED.subscription
    }
  },
  10758: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      f: () => sD,
      h: () => TD,
      i: () => ID,
      k: () => vD,
      o: () => kD
    });
    var cD = aD(2883),
      mD = aD(10762);

    function kD(DD, ED) {
      var aD;
      return null !== (aD = DD.find((DD => DD.cores >= ED))) && void 0 !== aD ? aD : null
    }

    function TD(DD) {
      return DD.flatMap((DD => {
        const ED = (0, cD.P)(DD.productId);
        return null === ED ? (console.warn(`Billing: the MemberCores placement sells ${DD.productId}, which is no MemberCore plan`), []) : [{
          cores: ED,
          pkg: DD
        }]
      })).sort(((DD, ED) => DD.cores - ED.cores))
    }
    const vD = {
      entitlementId: cD.H,
      placementId: cD.T
    };

    function nD(DD) {
      return DD.flatMap((DD => {
        const ED = (0, cD.P)(DD);
        return null === ED ? (console.warn(`Billing: a MemberCore subscription can change to ${DD}, which is no MemberCore plan`), []) : [ED]
      }))
    }

    function sD(DD, ED) {
      return DD.filter((DD => ED.includes(DD.cores)))
    }

    function ID(DD, ED, aD) {
      if (null === DD) return new Map;
      let cD = [];
      return DD.date.renews ? null !== ED && (cD = (0, mD.e)(aD, ED)) : cD = aD, new Map(cD.map((ED => {
        let {
          delegationId: aD
        } = ED;
        return [aD, DD.date.at]
      })))
    }
  },
  10762: (DD, ED, aD) => {
    function cD(DD, ED) {
      let aD = function(DD) {
        let ED = 0;
        for (const {
            cores: aD
          }
          of DD) ED += aD;
        return ED
      }(DD);
      const cD = [],
        mD = [...DD].sort(((DD, ED) => ED.startedAt - DD.startedAt));
      for (const kD of mD) {
        if (aD <= ED) break;
        cD.push(kD), aD -= kD.cores
      }
      return cD
    }
    aD.d(ED, {
      e: () => cD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);