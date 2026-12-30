export const id = 185;
export const ids = [185];
export const modules = {
  39462: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      prefetchStoreOffers: () => VK
    });
    var pK = iK(26),
      aK = iK(5551),
      AK = iK(2482),
      XK = iK(10900);

    function VK(KK) {
      let wK = !1;
      (0, AK.d)((() => {
        (0, aK.k)();
        (wK || void 0 === KK ? "landingPage" === pK.e.get("gameState") : KK) && (0, XK.e)()
      })), wK = !0
    }
  },
  10900: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => jK,
      f: () => cK,
      j: () => RK
    });
    var pK = iK(59),
      aK = iK(2867),
      AK = iK(2836),
      XK = iK(10859),
      VK = iK(10864),
      rK = iK(5551),
      QK = iK(2018),
      WK = iK(1403),
      UK = iK(2862);

    function vK(KK, wK) {
      var iK;
      const pK = null !== (iK = KK.settledGames) && void 0 !== iK ? iK : null;
      if (null === pK) return null;
      if (!wK) return KK.gamesOnly ??= {
        games: pK,
        plans: []
      }, KK.gamesOnly;
      const aK = KK.settledPlans;
      return void 0 === aK ? null : (KK.withPlans ??= {
        games: pK,
        plans: aK
      }, KK.withPlans)
    }
    const sK = new class {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = KK, this.fetchPlans = wK, this.now = iK, this.current = null
      }
      peek(KK) {
        const wK = this.fresh();
        return null === wK ? null : vK(wK, KK)
      }
      async load(KK) {
        var wK;
        const iK = null !== (wK = this.fresh()) && void 0 !== wK ? wK : this.start();
        return KK && (iK.plans ??= this.fetchPlans().then((KK => (iK.settledPlans = KK, KK)))), await Promise.all([iK.games, KK ? iK.plans : null]), vK(iK, KK)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const KK = {
          staleAt: this.now() + UK.e,
          games: this.fetchGames().then((wK => {
            let {
              games: iK
            } = wK;
            return KK.settledGames = iK, iK
          }), (wK => (console.error("MemberCores: loading the games to spend MemberCores in failed:", wK), KK.settledGames = null, KK.staleAt = this.now() + 6e4, null)))
        };
        return this.current = KK, KK
      }
    }((async () => await QK.e.makeSocialApiRequest("/social/membercore-games", await WK.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, VK.i)(await (0, rK.j)(aK.N))));

    function jK() {
      if (!(0, AK.memberCorePlansSold)()) return;
      sK.load(!0);
      const {
        data: KK,
        failed: wK
      } = XK.d.getState();
      null !== KK || wK || XK.d.refreshUnlessFetching()
    }

    function tK(KK, wK) {
      const [iK, aK] = (0, pK.useState)((() => KK ? sK.peek(wK) : null));
      return (0, pK.useEffect)((() => {
        if (!KK) return;
        let iK = !1;
        return sK.load(wK).then((KK => {
          iK || aK(KK)
        })), () => {
          iK = !0
        }
      }), [KK, wK]), KK ? iK : null
    }

    function RK() {
      let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const wK = (0, AK.useMemberCorePlansSold)(),
        iK = tK(KK && wK, !0);
      return (0, pK.useMemo)((() => null === iK ? null : function(KK, wK) {
        const [iK] = wK;
        return void 0 === iK ? null : {
          games: KK,
          levels: wK.map((KK => {
            let {
              cores: wK
            } = KK;
            return wK
          })),
          smallestPlan: iK.pkg
        }
      }(iK.games, iK.plans)), [iK])
    }

    function cK() {
      var KK, wK;
      return null !== (KK = null === (wK = tK(!0, !1)) || void 0 === wK ? void 0 : wK.games) && void 0 !== KK ? KK : null
    }
  },
  10859: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      e: () => vK,
      g: () => UK
    });
    var pK = iK(59),
      aK = iK(3389),
      AK = iK(2018),
      XK = iK(2198),
      VK = iK(1397),
      rK = iK(1403);
    class QK extends aK.d {
      constructor() {
        super("MemberCore delegations", ((KK, wK) => AK.e.makeSocialApiRequest("/social/membercores/mine", KK, {}, {
          retries: wK ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(XK.c, "memberships")
      }
      async end(KK) {
        const wK = {
            delegationId: KK
          },
          iK = await this.send("/social/membercores/end", wK);
        return "ended" === iK.outcome && this.refresh(), iK
      }
      async endLockNow(KK) {
        const wK = {
          delegationId: KK
        };
        await this.send("/social/membercores/end-lock-now", wK), this.refresh()
      }
      async send(KK, wK) {
        return await AK.e.makeSocialApiRequest(KK, await rK.userContextManager.getCurrentUserContext(), wK, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const WK = new QK;

    function UK() {
      const {
        userContext: KK
      } = (0, VK.c)();
      (0, pK.useEffect)((() => WK.refetchWhileShown()), []);
      const wK = (0, aK.g)(WK, !0);
      return wK.accountId === KK.whamm ? wK : {
        ...wK,
        data: null
      }
    }

    function vK(KK, wK) {
      return null !== KK && 0 === KK.ownedCores && wK.loaded && null === wK.subscription
    }
  },
  10864: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK,
      f: () => QK,
      i: () => XK,
      k: () => WK,
      o: () => VK,
      r: () => AK
    });
    var pK = iK(2867),
      aK = iK(10866);

    function AK(KK, wK) {
      var iK;
      return null !== (iK = KK.find((KK => KK.cores >= wK))) && void 0 !== iK ? iK : null
    }

    function XK(KK) {
      return KK.flatMap((KK => {
        const wK = (0, pK.J)(KK.productId);
        return null === wK ? (console.warn(`Billing: the MemberCores placement sells ${KK.productId}, which is no MemberCore plan`), []) : [{
          cores: wK,
          pkg: KK
        }]
      })).sort(((KK, wK) => KK.cores - wK.cores))
    }
    const VK = {
      entitlementId: pK.E,
      placementId: pK.N
    };

    function rK(KK) {
      return KK.flatMap((KK => {
        const wK = (0, pK.J)(KK);
        return null === wK ? (console.warn(`Billing: a MemberCore subscription can change to ${KK}, which is no MemberCore plan`), []) : [wK]
      }))
    }

    function QK(KK, wK) {
      return KK.filter((KK => wK.includes(KK.cores)))
    }

    function WK(KK, wK, iK) {
      if (null === KK) return new Map;
      let pK = [];
      return KK.date.renews ? null !== wK && (pK = (0, aK.d)(iK, wK)) : pK = iK, new Map(pK.map((wK => {
        let {
          delegationId: iK
        } = wK;
        return [iK, KK.date.at]
      })))
    }
  },
  10866: (KK, wK, iK) => {
    function pK(KK, wK) {
      let iK = function(KK) {
        let wK = 0;
        for (const {
            cores: iK
          }
          of KK) wK += iK;
        return wK
      }(KK);
      const pK = [],
        aK = [...KK].sort(((KK, wK) => wK.startedAt - KK.startedAt));
      for (const AK of aK) {
        if (iK <= wK) break;
        pK.push(AK), iK -= AK.cores
      }
      return pK
    }
    iK.d(wK, {
      d: () => pK
    })
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);