export const id = 183;
export const ids = [183];
export const modules = {
  38892: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      prefetchStoreOffers: () => KV
    });
    var kV = FV(21),
      iV = FV(4801),
      lV = FV(2444),
      fV = FV(10102);

    function KV(VV) {
      let GV = !1;
      (0, lV.d)((() => {
        (0, iV.l)();
        (GV || void 0 === VV ? "landingPage" === kV.e.get("gameState") : VV) && (0, fV.d)()
      })), GV = !0
    }
  },
  10102: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => jV,
      e: () => gV,
      h: () => eV
    });
    var kV = FV(76),
      iV = FV(2762),
      lV = FV(2727),
      fV = FV(10066),
      KV = FV(10068),
      yV = FV(4801),
      IV = FV(2019),
      dV = FV(1475),
      XV = FV(2760);

    function MV(VV, GV) {
      var FV;
      const kV = null !== (FV = VV.settledGames) && void 0 !== FV ? FV : null;
      if (null === kV) return null;
      if (!GV) return VV.gamesOnly ??= {
        games: kV,
        plans: []
      }, VV.gamesOnly;
      const iV = VV.settledPlans;
      return void 0 === iV ? null : (VV.withPlans ??= {
        games: kV,
        plans: iV
      }, VV.withPlans)
    }
    const LV = new class {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = VV, this.fetchPlans = GV, this.now = FV, this.current = null
      }
      peek(VV) {
        const GV = this.fresh();
        return null === GV ? null : MV(GV, VV)
      }
      async load(VV) {
        var GV;
        const FV = null !== (GV = this.fresh()) && void 0 !== GV ? GV : this.start();
        return VV && (FV.plans ??= this.fetchPlans().then((VV => (FV.settledPlans = VV, VV)))), await Promise.all([FV.games, VV ? FV.plans : null]), MV(FV, VV)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const VV = {
          staleAt: this.now() + XV.e,
          games: this.fetchGames().then((GV => {
            let {
              games: FV
            } = GV;
            return VV.settledGames = FV, FV
          }), (GV => (console.error("MemberCores: loading the games to spend MemberCores in failed:", GV), VV.settledGames = null, VV.staleAt = this.now() + 6e4, null)))
        };
        return this.current = VV, VV
      }
    }((async () => await IV.e.makeSocialApiRequest("/social/membercore-games", await dV.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, KV.e)(await (0, yV.i)(iV.J))));

    function jV() {
      if (!(0, lV.memberCorePlansSold)()) return;
      LV.load(!0);
      const {
        data: VV,
        failed: GV
      } = fV.b.getState();
      null !== VV || GV || fV.b.refreshUnlessFetching()
    }

    function RV(VV, GV) {
      const [FV, iV] = (0, kV.useState)((() => VV ? LV.peek(GV) : null));
      return (0, kV.useEffect)((() => {
        if (!VV) return;
        let FV = !1;
        return LV.load(GV).then((VV => {
          FV || iV(VV)
        })), () => {
          FV = !0
        }
      }), [VV, GV]), VV ? FV : null
    }

    function eV() {
      let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const GV = (0, lV.useMemberCorePlansSold)(),
        FV = RV(VV && GV, !0);
      return (0, kV.useMemo)((() => null === FV ? null : function(VV, GV) {
        const [FV] = GV;
        return void 0 === FV ? null : {
          games: VV,
          levels: GV.map((VV => {
            let {
              cores: GV
            } = VV;
            return GV
          })),
          smallestPlan: FV.pkg
        }
      }(FV.games, FV.plans)), [FV])
    }

    function gV() {
      var VV, GV;
      return null !== (VV = null === (GV = RV(!0, !1)) || void 0 === GV ? void 0 : GV.games) && void 0 !== VV ? VV : null
    }
  },
  10066: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      f: () => MV,
      j: () => XV
    });
    var kV = FV(76),
      iV = FV(4722),
      lV = FV(2019),
      fV = FV(2223),
      KV = FV(1472),
      yV = FV(1475);
    class IV extends iV.d {
      constructor() {
        super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
          retries: GV ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
      }
      async end(VV) {
        const GV = {
            delegationId: VV
          },
          FV = await this.send("/social/membercores/end", GV);
        return "ended" === FV.outcome && this.refresh(), FV
      }
      async endLockNow(VV) {
        const GV = {
          delegationId: VV
        };
        await this.send("/social/membercores/end-lock-now", GV), this.refresh()
      }
      async send(VV, GV) {
        return await lV.e.makeSocialApiRequest(VV, await yV.userContextManager.getCurrentUserContext(), GV, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const dV = new IV;

    function XV() {
      const {
        userContext: VV
      } = (0, KV.e)();
      (0, kV.useEffect)((() => dV.refetchWhileShown()), []);
      const GV = (0, iV.i)(dV, !0);
      return GV.accountId === VV.whamm ? GV : {
        ...GV,
        data: null
      }
    }

    function MV(VV, GV) {
      return null !== VV && 0 === VV.ownedCores && GV.loaded && null === GV.subscription
    }
  },
  10068: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV,
      d: () => IV,
      e: () => fV,
      h: () => dV,
      i: () => KV,
      k: () => lV
    });
    var kV = FV(2762),
      iV = FV(10071);

    function lV(VV, GV) {
      var FV;
      return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
    }

    function fV(VV) {
      return VV.flatMap((VV => {
        const GV = (0, kV.I)(VV.productId);
        return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
          cores: GV,
          pkg: VV
        }]
      })).sort(((VV, GV) => VV.cores - GV.cores))
    }
    const KV = {
      entitlementId: kV.C,
      placementId: kV.J
    };

    function yV(VV) {
      return VV.flatMap((VV => {
        const GV = (0, kV.I)(VV);
        return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
      }))
    }

    function IV(VV, GV) {
      return VV.filter((VV => GV.includes(VV.cores)))
    }

    function dV(VV, GV, FV) {
      if (null === VV) return new Map;
      let kV = [];
      return VV.date.renews ? null !== GV && (kV = (0, iV.d)(FV, GV)) : kV = FV, new Map(kV.map((GV => {
        let {
          delegationId: FV
        } = GV;
        return [FV, VV.date.at]
      })))
    }
  },
  10071: (VV, GV, FV) => {
    function kV(VV, GV) {
      let FV = function(VV) {
        let GV = 0;
        for (const {
            cores: FV
          }
          of VV) GV += FV;
        return GV
      }(VV);
      const kV = [],
        iV = [...VV].sort(((VV, GV) => GV.startedAt - VV.startedAt));
      for (const lV of iV) {
        if (FV <= GV) break;
        kV.push(lV), FV -= lV.cores
      }
      return kV
    }
    FV.d(GV, {
      d: () => kV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);