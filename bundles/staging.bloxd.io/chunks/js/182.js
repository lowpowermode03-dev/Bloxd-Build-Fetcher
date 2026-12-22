export const id = 182;
export const ids = [182];
export const modules = {
  38893: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      prefetchStoreOffers: () => pF
    });
    var EF = yF(15),
      VF = yF(4718),
      UF = yF(2394),
      ZF = yF(9994);

    function pF(FF) {
      let LF = !1;
      (0, UF.e)((() => {
        (0, VF.j)();
        (LF || void 0 === FF ? "landingPage" === EF.b.get("gameState") : FF) && (0, ZF.b)()
      })), LF = !0
    }
  },
  9994: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => JF,
      d: () => bF,
      h: () => eF
    });
    var EF = yF(70),
      VF = yF(2753),
      UF = yF(2718),
      ZF = yF(9951),
      pF = yF(9953),
      uF = yF(4718),
      HF = yF(1984),
      NF = yF(1379),
      rF = yF(2749);

    function AF(FF, LF) {
      var yF;
      const EF = null !== (yF = FF.settledGames) && void 0 !== yF ? yF : null;
      if (null === EF) return null;
      if (!LF) return FF.gamesOnly ??= {
        games: EF,
        plans: []
      }, FF.gamesOnly;
      const VF = FF.settledPlans;
      return void 0 === VF ? null : (FF.withPlans ??= {
        games: EF,
        plans: VF
      }, FF.withPlans)
    }
    const CF = new class {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = FF, this.fetchPlans = LF, this.now = yF, this.current = null
      }
      peek(FF) {
        const LF = this.fresh();
        return null === LF ? null : AF(LF, FF)
      }
      async load(FF) {
        var LF;
        const yF = null !== (LF = this.fresh()) && void 0 !== LF ? LF : this.start();
        return FF && (yF.plans ??= this.fetchPlans().then((FF => (yF.settledPlans = FF, FF)))), await Promise.all([yF.games, FF ? yF.plans : null]), AF(yF, FF)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const FF = {
          staleAt: this.now() + rF.b,
          games: this.fetchGames().then((LF => {
            let {
              games: yF
            } = LF;
            return FF.settledGames = yF, yF
          }), (LF => (console.error("MemberCores: loading the games to spend MemberCores in failed:", LF), FF.settledGames = null, FF.staleAt = this.now() + 6e4, null)))
        };
        return this.current = FF, FF
      }
    }((async () => await HF.b.makeSocialApiRequest("/social/membercore-games", await NF.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, pF.f)(await (0, uF.i)(VF.O))));

    function JF() {
      if (!(0, UF.memberCorePlansSold)()) return;
      CF.load(!0);
      const {
        data: FF,
        failed: LF
      } = ZF.c.getState();
      null !== FF || LF || ZF.c.refreshUnlessFetching()
    }

    function GF(FF, LF) {
      const [yF, VF] = (0, EF.useState)((() => FF ? CF.peek(LF) : null));
      return (0, EF.useEffect)((() => {
        if (!FF) return;
        let yF = !1;
        return CF.load(LF).then((FF => {
          yF || VF(FF)
        })), () => {
          yF = !0
        }
      }), [FF, LF]), FF ? yF : null
    }

    function eF() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const LF = (0, UF.useMemberCorePlansSold)(),
        yF = GF(FF && LF, !0);
      return (0, EF.useMemo)((() => null === yF ? null : function(FF, LF) {
        const [yF] = LF;
        return void 0 === yF ? null : {
          games: FF,
          levels: LF.map((FF => {
            let {
              cores: LF
            } = FF;
            return LF
          })),
          smallestPlan: yF.pkg
        }
      }(yF.games, yF.plans)), [yF])
    }

    function bF() {
      var FF, LF;
      return null !== (FF = null === (LF = GF(!0, !1)) || void 0 === LF ? void 0 : LF.games) && void 0 !== FF ? FF : null
    }
  },
  9951: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      g: () => AF,
      i: () => rF
    });
    var EF = yF(70),
      VF = yF(4656),
      UF = yF(1984),
      ZF = yF(2184),
      pF = yF(1374),
      uF = yF(1379);
    class HF extends VF.b {
      constructor() {
        super("MemberCore delegations", ((FF, LF) => UF.b.makeSocialApiRequest("/social/membercores/mine", FF, {}, {
          retries: LF ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(ZF.e, "memberships")
      }
      async end(FF) {
        const LF = {
            delegationId: FF
          },
          yF = await this.send("/social/membercores/end", LF);
        return "ended" === yF.outcome && this.refresh(), yF
      }
      async endLockNow(FF) {
        const LF = {
          delegationId: FF
        };
        await this.send("/social/membercores/end-lock-now", LF), this.refresh()
      }
      async send(FF, LF) {
        return await UF.b.makeSocialApiRequest(FF, await uF.userContextManager.getCurrentUserContext(), LF, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const NF = new HF;

    function rF() {
      const {
        userContext: FF
      } = (0, pF.e)();
      (0, EF.useEffect)((() => NF.refetchWhileShown()), []);
      const LF = (0, VF.h)(NF, !0);
      return LF.accountId === FF.whamm ? LF : {
        ...LF,
        data: null
      }
    }

    function AF(FF, LF) {
      return null !== FF && 0 === FF.ownedCores && LF.loaded && null === LF.subscription
    }
  },
  9953: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      c: () => HF,
      f: () => ZF,
      g: () => NF,
      h: () => pF,
      k: () => UF
    });
    var EF = yF(2753),
      VF = yF(9955);

    function UF(FF, LF) {
      var yF;
      return null !== (yF = FF.find((FF => FF.cores >= LF))) && void 0 !== yF ? yF : null
    }

    function ZF(FF) {
      return FF.flatMap((FF => {
        const LF = (0, EF.M)(FF.productId);
        return null === LF ? (console.warn(`Billing: the MemberCores placement sells ${FF.productId}, which is no MemberCore plan`), []) : [{
          cores: LF,
          pkg: FF
        }]
      })).sort(((FF, LF) => FF.cores - LF.cores))
    }
    const pF = {
      entitlementId: EF.G,
      placementId: EF.O
    };

    function uF(FF) {
      return FF.flatMap((FF => {
        const LF = (0, EF.M)(FF);
        return null === LF ? (console.warn(`Billing: a MemberCore subscription can change to ${FF}, which is no MemberCore plan`), []) : [LF]
      }))
    }

    function HF(FF, LF) {
      return FF.filter((FF => LF.includes(FF.cores)))
    }

    function NF(FF, LF, yF) {
      if (null === FF) return new Map;
      let EF = [];
      return FF.date.renews ? null !== LF && (EF = (0, VF.e)(yF, LF)) : EF = yF, new Map(EF.map((LF => {
        let {
          delegationId: yF
        } = LF;
        return [yF, FF.date.at]
      })))
    }
  },
  9955: (FF, LF, yF) => {
    function EF(FF, LF) {
      let yF = function(FF) {
        let LF = 0;
        for (const {
            cores: yF
          }
          of FF) LF += yF;
        return LF
      }(FF);
      const EF = [],
        VF = [...FF].sort(((FF, LF) => LF.startedAt - FF.startedAt));
      for (const UF of VF) {
        if (yF <= LF) break;
        EF.push(UF), yF -= UF.cores
      }
      return EF
    }
    yF.d(LF, {
      e: () => EF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);