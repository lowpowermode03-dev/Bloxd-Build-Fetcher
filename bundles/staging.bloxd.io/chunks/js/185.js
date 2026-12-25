export const id = 185;
export const ids = [185];
export const modules = {
  38977: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      prefetchStoreOffers: () => Lt
    });
    var kt = Bt(13),
      St = Bt(4904),
      Nt = Bt(2336),
      gt = Bt(10308);

    function Lt(tt) {
      let rt = !1;
      (0, Nt.b)((() => {
        (0, St.k)();
        (rt || void 0 === tt ? "landingPage" === kt.e.get("gameState") : tt) && (0, gt.e)()
      })), rt = !0
    }
  },
  10308: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Mt,
      h: () => ft,
      j: () => Wt
    });
    var kt = Bt(69),
      St = Bt(2706),
      Nt = Bt(2662),
      gt = Bt(10262),
      Lt = Bt(10264),
      Yt = Bt(4904),
      Dt = Bt(1960),
      dt = Bt(1375),
      xt = Bt(2698);

    function nt(tt, rt) {
      var Bt;
      const kt = null !== (Bt = tt.settledGames) && void 0 !== Bt ? Bt : null;
      if (null === kt) return null;
      if (!rt) return tt.gamesOnly ??= {
        games: kt,
        plans: []
      }, tt.gamesOnly;
      const St = tt.settledPlans;
      return void 0 === St ? null : (tt.withPlans ??= {
        games: kt,
        plans: St
      }, tt.withPlans)
    }
    const Ut = new class {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = tt, this.fetchPlans = rt, this.now = Bt, this.current = null
      }
      peek(tt) {
        const rt = this.fresh();
        return null === rt ? null : nt(rt, tt)
      }
      async load(tt) {
        var rt;
        const Bt = null !== (rt = this.fresh()) && void 0 !== rt ? rt : this.start();
        return tt && (Bt.plans ??= this.fetchPlans().then((tt => (Bt.settledPlans = tt, tt)))), await Promise.all([Bt.games, tt ? Bt.plans : null]), nt(Bt, tt)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const tt = {
          staleAt: this.now() + xt.e,
          games: this.fetchGames().then((rt => {
            let {
              games: Bt
            } = rt;
            return tt.settledGames = Bt, Bt
          }), (rt => (console.error("MemberCores: loading the games to spend MemberCores in failed:", rt), tt.settledGames = null, tt.staleAt = this.now() + 6e4, null)))
        };
        return this.current = tt, tt
      }
    }((async () => await Dt.e.makeSocialApiRequest("/social/membercore-games", await dt.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, Lt.i)(await (0, Yt.i)(St.P))));

    function Mt() {
      if (!(0, Nt.memberCorePlansSold)()) return;
      Ut.load(!0);
      const {
        data: tt,
        failed: rt
      } = gt.b.getState();
      null !== tt || rt || gt.b.refreshUnlessFetching()
    }

    function it(tt, rt) {
      const [Bt, St] = (0, kt.useState)((() => tt ? Ut.peek(rt) : null));
      return (0, kt.useEffect)((() => {
        if (!tt) return;
        let Bt = !1;
        return Ut.load(rt).then((tt => {
          Bt || St(tt)
        })), () => {
          Bt = !0
        }
      }), [tt, rt]), tt ? Bt : null
    }

    function Wt() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const rt = (0, Nt.useMemberCorePlansSold)(),
        Bt = it(tt && rt, !0);
      return (0, kt.useMemo)((() => null === Bt ? null : function(tt, rt) {
        const [Bt] = rt;
        return void 0 === Bt ? null : {
          games: tt,
          levels: rt.map((tt => {
            let {
              cores: rt
            } = tt;
            return rt
          })),
          smallestPlan: Bt.pkg
        }
      }(Bt.games, Bt.plans)), [Bt])
    }

    function ft() {
      var tt, rt;
      return null !== (tt = null === (rt = it(!0, !1)) || void 0 === rt ? void 0 : rt.games) && void 0 !== tt ? tt : null
    }
  },
  10262: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      e: () => nt,
      h: () => xt
    });
    var kt = Bt(69),
      St = Bt(4833),
      Nt = Bt(1960),
      gt = Bt(2139),
      Lt = Bt(1366),
      Yt = Bt(1375);
    class Dt extends St.d {
      constructor() {
        super("MemberCore delegations", ((tt, rt) => Nt.e.makeSocialApiRequest("/social/membercores/mine", tt, {}, {
          retries: rt ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(gt.d, "memberships")
      }
      async end(tt) {
        const rt = {
            delegationId: tt
          },
          Bt = await this.send("/social/membercores/end", rt);
        return "ended" === Bt.outcome && this.refresh(), Bt
      }
      async endLockNow(tt) {
        const rt = {
          delegationId: tt
        };
        await this.send("/social/membercores/end-lock-now", rt), this.refresh()
      }
      async send(tt, rt) {
        return await Nt.e.makeSocialApiRequest(tt, await Yt.userContextManager.getCurrentUserContext(), rt, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const dt = new Dt;

    function xt() {
      const {
        userContext: tt
      } = (0, Lt.e)();
      (0, kt.useEffect)((() => dt.refetchWhileShown()), []);
      const rt = (0, St.i)(dt, !0);
      return rt.accountId === tt.whamm ? rt : {
        ...rt,
        data: null
      }
    }

    function nt(tt, rt) {
      return null !== tt && 0 === tt.ownedCores && rt.loaded && null === rt.subscription
    }
  },
  10264: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      f: () => Dt,
      i: () => gt,
      j: () => dt,
      l: () => Lt,
      o: () => Nt
    });
    var kt = Bt(2706),
      St = Bt(10271);

    function Nt(tt, rt) {
      var Bt;
      return null !== (Bt = tt.find((tt => tt.cores >= rt))) && void 0 !== Bt ? Bt : null
    }

    function gt(tt) {
      return tt.flatMap((tt => {
        const rt = (0, kt.L)(tt.productId);
        return null === rt ? (console.warn(`Billing: the MemberCores placement sells ${tt.productId}, which is no MemberCore plan`), []) : [{
          cores: rt,
          pkg: tt
        }]
      })).sort(((tt, rt) => tt.cores - rt.cores))
    }
    const Lt = {
      entitlementId: kt.G,
      placementId: kt.P
    };

    function Yt(tt) {
      return tt.flatMap((tt => {
        const rt = (0, kt.L)(tt);
        return null === rt ? (console.warn(`Billing: a MemberCore subscription can change to ${tt}, which is no MemberCore plan`), []) : [rt]
      }))
    }

    function Dt(tt, rt) {
      return tt.filter((tt => rt.includes(tt.cores)))
    }

    function dt(tt, rt, Bt) {
      if (null === tt) return new Map;
      let kt = [];
      return tt.date.renews ? null !== rt && (kt = (0, St.e)(Bt, rt)) : kt = Bt, new Map(kt.map((rt => {
        let {
          delegationId: Bt
        } = rt;
        return [Bt, tt.date.at]
      })))
    }
  },
  10271: (tt, rt, Bt) => {
    function kt(tt, rt) {
      let Bt = function(tt) {
        let rt = 0;
        for (const {
            cores: Bt
          }
          of tt) rt += Bt;
        return rt
      }(tt);
      const kt = [],
        St = [...tt].sort(((tt, rt) => rt.startedAt - tt.startedAt));
      for (const Nt of St) {
        if (Bt <= rt) break;
        kt.push(Nt), Bt -= Nt.cores
      }
      return kt
    }
    Bt.d(rt, {
      e: () => kt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);