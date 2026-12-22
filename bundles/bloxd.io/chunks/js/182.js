export const id = 182;
export const ids = [182];
export const modules = {
  38768: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      prefetchStoreOffers: () => Hk
    });
    var Qk = Gk(19),
      hk = Gk(4738),
      ck = Gk(2319),
      xk = Gk(10045);

    function Hk(kk) {
      let mk = !1;
      (0, ck.d)((() => {
        (0, hk.j)();
        (mk || void 0 === kk ? "landingPage" === Qk.b.get("gameState") : kk) && (0, xk.b)()
      })), mk = !0
    }
  },
  10045: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ek,
      e: () => gk,
      f: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(2711),
      ck = Gk(2672),
      xk = Gk(10009),
      Hk = Gk(10014),
      Jk = Gk(4738),
      dk = Gk(1958),
      Zk = Gk(1362),
      jk = Gk(2702);

    function Mk(kk, mk) {
      var Gk;
      const Qk = null !== (Gk = kk.settledGames) && void 0 !== Gk ? Gk : null;
      if (null === Qk) return null;
      if (!mk) return kk.gamesOnly ??= {
        games: Qk,
        plans: []
      }, kk.gamesOnly;
      const hk = kk.settledPlans;
      return void 0 === hk ? null : (kk.withPlans ??= {
        games: Qk,
        plans: hk
      }, kk.withPlans)
    }
    const nk = new class {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = kk, this.fetchPlans = mk, this.now = Gk, this.current = null
      }
      peek(kk) {
        const mk = this.fresh();
        return null === mk ? null : Mk(mk, kk)
      }
      async load(kk) {
        var mk;
        const Gk = null !== (mk = this.fresh()) && void 0 !== mk ? mk : this.start();
        return kk && (Gk.plans ??= this.fetchPlans().then((kk => (Gk.settledPlans = kk, kk)))), await Promise.all([Gk.games, kk ? Gk.plans : null]), Mk(Gk, kk)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const kk = {
          staleAt: this.now() + jk.c,
          games: this.fetchGames().then((mk => {
            let {
              games: Gk
            } = mk;
            return kk.settledGames = Gk, Gk
          }), (mk => (console.error("MemberCores: loading the games to spend MemberCores in failed:", mk), kk.settledGames = null, kk.staleAt = this.now() + 6e4, null)))
        };
        return this.current = kk, kk
      }
    }((async () => await dk.b.makeSocialApiRequest("/social/membercore-games", await Zk.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, Hk.j)(await (0, Jk.i)(hk.J))));

    function ek() {
      if (!(0, ck.memberCorePlansSold)()) return;
      nk.load(!0);
      const {
        data: kk,
        failed: mk
      } = xk.d.getState();
      null !== kk || mk || xk.d.refreshUnlessFetching()
    }

    function Xk(kk, mk) {
      const [Gk, hk] = (0, Qk.useState)((() => kk ? nk.peek(mk) : null));
      return (0, Qk.useEffect)((() => {
        if (!kk) return;
        let Gk = !1;
        return nk.load(mk).then((kk => {
          Gk || hk(kk)
        })), () => {
          Gk = !0
        }
      }), [kk, mk]), kk ? Gk : null
    }

    function Uk() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const mk = (0, ck.useMemberCorePlansSold)(),
        Gk = Xk(kk && mk, !0);
      return (0, Qk.useMemo)((() => null === Gk ? null : function(kk, mk) {
        const [Gk] = mk;
        return void 0 === Gk ? null : {
          games: kk,
          levels: mk.map((kk => {
            let {
              cores: mk
            } = kk;
            return mk
          })),
          smallestPlan: Gk.pkg
        }
      }(Gk.games, Gk.plans)), [Gk])
    }

    function gk() {
      var kk, mk;
      return null !== (kk = null === (mk = Xk(!0, !1)) || void 0 === mk ? void 0 : mk.games) && void 0 !== kk ? kk : null
    }
  },
  10009: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      f: () => Mk,
      j: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(4658),
      ck = Gk(1958),
      xk = Gk(2122),
      Hk = Gk(1355),
      Jk = Gk(1362);
    class dk extends hk.b {
      constructor() {
        super("MemberCore delegations", ((kk, mk) => ck.b.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
          retries: mk ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(xk.d, "memberships")
      }
      async end(kk) {
        const mk = {
            delegationId: kk
          },
          Gk = await this.send("/social/membercores/end", mk);
        return "ended" === Gk.outcome && this.refresh(), Gk
      }
      async endLockNow(kk) {
        const mk = {
          delegationId: kk
        };
        await this.send("/social/membercores/end-lock-now", mk), this.refresh()
      }
      async send(kk, mk) {
        return await ck.b.makeSocialApiRequest(kk, await Jk.userContextManager.getCurrentUserContext(), mk, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Zk = new dk;

    function jk() {
      const {
        userContext: kk
      } = (0, Hk.b)();
      (0, Qk.useEffect)((() => Zk.refetchWhileShown()), []);
      const mk = (0, hk.h)(Zk, !0);
      return mk.accountId === kk.whamm ? mk : {
        ...mk,
        data: null
      }
    }

    function Mk(kk, mk) {
      return null !== kk && 0 === kk.ownedCores && mk.loaded && null === mk.subscription
    }
  },
  10014: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      g: () => dk,
      j: () => xk,
      n: () => Zk,
      o: () => Hk,
      s: () => ck
    });
    var Qk = Gk(2711),
      hk = Gk(10016);

    function ck(kk, mk) {
      var Gk;
      return null !== (Gk = kk.find((kk => kk.cores >= mk))) && void 0 !== Gk ? Gk : null
    }

    function xk(kk) {
      return kk.flatMap((kk => {
        const mk = (0, Qk.G)(kk.productId);
        return null === mk ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
          cores: mk,
          pkg: kk
        }]
      })).sort(((kk, mk) => kk.cores - mk.cores))
    }
    const Hk = {
      entitlementId: Qk.y,
      placementId: Qk.J
    };

    function Jk(kk) {
      return kk.flatMap((kk => {
        const mk = (0, Qk.G)(kk);
        return null === mk ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [mk]
      }))
    }

    function dk(kk, mk) {
      return kk.filter((kk => mk.includes(kk.cores)))
    }

    function Zk(kk, mk, Gk) {
      if (null === kk) return new Map;
      let Qk = [];
      return kk.date.renews ? null !== mk && (Qk = (0, hk.b)(Gk, mk)) : Qk = Gk, new Map(Qk.map((mk => {
        let {
          delegationId: Gk
        } = mk;
        return [Gk, kk.date.at]
      })))
    }
  },
  10016: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      let Gk = function(kk) {
        let mk = 0;
        for (const {
            cores: Gk
          }
          of kk) mk += Gk;
        return mk
      }(kk);
      const Qk = [],
        hk = [...kk].sort(((kk, mk) => mk.startedAt - kk.startedAt));
      for (const ck of hk) {
        if (Gk <= mk) break;
        Qk.push(ck), Gk -= ck.cores
      }
      return Qk
    }
    Gk.d(mk, {
      b: () => Qk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);