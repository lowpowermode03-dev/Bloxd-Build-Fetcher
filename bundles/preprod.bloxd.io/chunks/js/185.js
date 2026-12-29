export const id = 185;
export const ids = [185];
export const modules = {
  39430: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      prefetchStoreOffers: () => vh
    });
    var xh = Bh(19),
      Vh = Bh(5382),
      kh = Bh(2389),
      Oh = Bh(10576);

    function vh(hh) {
      let bh = !1;
      (0, kh.f)((() => {
        (0, Vh.k)();
        (bh || void 0 === hh ? "landingPage" === xh.d.get("gameState") : hh) && (0, Oh.c)()
      })), bh = !0
    }
  },
  10576: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Hh,
      d: () => Xh,
      e: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(2773),
      kh = Bh(2748),
      Oh = Bh(10534),
      vh = Bh(10539),
      Zh = Bh(5382),
      Rh = Bh(1965),
      nh = Bh(1391),
      oh = Bh(2770);

    function Wh(hh, bh) {
      var Bh;
      const xh = null !== (Bh = hh.settledGames) && void 0 !== Bh ? Bh : null;
      if (null === xh) return null;
      if (!bh) return hh.gamesOnly ??= {
        games: xh,
        plans: []
      }, hh.gamesOnly;
      const Vh = hh.settledPlans;
      return void 0 === Vh ? null : (hh.withPlans ??= {
        games: xh,
        plans: Vh
      }, hh.withPlans)
    }
    const Th = new class {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = hh, this.fetchPlans = bh, this.now = Bh, this.current = null
      }
      peek(hh) {
        const bh = this.fresh();
        return null === bh ? null : Wh(bh, hh)
      }
      async load(hh) {
        var bh;
        const Bh = null !== (bh = this.fresh()) && void 0 !== bh ? bh : this.start();
        return hh && (Bh.plans ??= this.fetchPlans().then((hh => (Bh.settledPlans = hh, hh)))), await Promise.all([Bh.games, hh ? Bh.plans : null]), Wh(Bh, hh)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const hh = {
          staleAt: this.now() + oh.c,
          games: this.fetchGames().then((bh => {
            let {
              games: Bh
            } = bh;
            return hh.settledGames = Bh, Bh
          }), (bh => (console.error("MemberCores: loading the games to spend MemberCores in failed:", bh), hh.settledGames = null, hh.staleAt = this.now() + 6e4, null)))
        };
        return this.current = hh, hh
      }
    }((async () => await Rh.c.makeSocialApiRequest("/social/membercore-games", await nh.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, vh.h)(await (0, Zh.g)(Vh.J))));

    function Hh() {
      if (!(0, kh.memberCorePlansSold)()) return;
      Th.load(!0);
      const {
        data: hh,
        failed: bh
      } = Oh.c.getState();
      null !== hh || bh || Oh.c.refreshUnlessFetching()
    }

    function th(hh, bh) {
      const [Bh, Vh] = (0, xh.useState)((() => hh ? Th.peek(bh) : null));
      return (0, xh.useEffect)((() => {
        if (!hh) return;
        let Bh = !1;
        return Th.load(bh).then((hh => {
          Bh || Vh(hh)
        })), () => {
          Bh = !0
        }
      }), [hh, bh]), hh ? Bh : null
    }

    function fh() {
      let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const bh = (0, kh.useMemberCorePlansSold)(),
        Bh = th(hh && bh, !0);
      return (0, xh.useMemo)((() => null === Bh ? null : function(hh, bh) {
        const [Bh] = bh;
        return void 0 === Bh ? null : {
          games: hh,
          levels: bh.map((hh => {
            let {
              cores: bh
            } = hh;
            return bh
          })),
          smallestPlan: Bh.pkg
        }
      }(Bh.games, Bh.plans)), [Bh])
    }

    function Xh() {
      var hh, bh;
      return null !== (hh = null === (bh = th(!0, !1)) || void 0 === bh ? void 0 : bh.games) && void 0 !== hh ? hh : null
    }
  },
  10534: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      g: () => Wh,
      i: () => oh
    });
    var xh = Bh(52),
      Vh = Bh(3286),
      kh = Bh(1965),
      Oh = Bh(2139),
      vh = Bh(1388),
      Zh = Bh(1391);
    class Rh extends Vh.b {
      constructor() {
        super("MemberCore delegations", ((hh, bh) => kh.c.makeSocialApiRequest("/social/membercores/mine", hh, {}, {
          retries: bh ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(Oh.d, "memberships")
      }
      async end(hh) {
        const bh = {
            delegationId: hh
          },
          Bh = await this.send("/social/membercores/end", bh);
        return "ended" === Bh.outcome && this.refresh(), Bh
      }
      async endLockNow(hh) {
        const bh = {
          delegationId: hh
        };
        await this.send("/social/membercores/end-lock-now", bh), this.refresh()
      }
      async send(hh, bh) {
        return await kh.c.makeSocialApiRequest(hh, await Zh.userContextManager.getCurrentUserContext(), bh, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const nh = new Rh;

    function oh() {
      const {
        userContext: hh
      } = (0, vh.e)();
      (0, xh.useEffect)((() => nh.refetchWhileShown()), []);
      const bh = (0, Vh.f)(nh, !0);
      return bh.accountId === hh.whamm ? bh : {
        ...bh,
        data: null
      }
    }

    function Wh(hh, bh) {
      return null !== hh && 0 === hh.ownedCores && bh.loaded && null === bh.subscription
    }
  },
  10539: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      g: () => Rh,
      h: () => Oh,
      j: () => nh,
      m: () => vh,
      n: () => kh
    });
    var xh = Bh(2773),
      Vh = Bh(10547);

    function kh(hh, bh) {
      var Bh;
      return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
    }

    function Oh(hh) {
      return hh.flatMap((hh => {
        const bh = (0, xh.I)(hh.productId);
        return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
          cores: bh,
          pkg: hh
        }]
      })).sort(((hh, bh) => hh.cores - bh.cores))
    }
    const vh = {
      entitlementId: xh.F,
      placementId: xh.J
    };

    function Zh(hh) {
      return hh.flatMap((hh => {
        const bh = (0, xh.I)(hh);
        return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
      }))
    }

    function Rh(hh, bh) {
      return hh.filter((hh => bh.includes(hh.cores)))
    }

    function nh(hh, bh, Bh) {
      if (null === hh) return new Map;
      let xh = [];
      return hh.date.renews ? null !== bh && (xh = (0, Vh.e)(Bh, bh)) : xh = Bh, new Map(xh.map((bh => {
        let {
          delegationId: Bh
        } = bh;
        return [Bh, hh.date.at]
      })))
    }
  },
  10547: (hh, bh, Bh) => {
    function xh(hh, bh) {
      let Bh = function(hh) {
        let bh = 0;
        for (const {
            cores: Bh
          }
          of hh) bh += Bh;
        return bh
      }(hh);
      const xh = [],
        Vh = [...hh].sort(((hh, bh) => bh.startedAt - hh.startedAt));
      for (const kh of Vh) {
        if (Bh <= bh) break;
        xh.push(kh), Bh -= kh.cores
      }
      return xh
    }
    Bh.d(bh, {
      e: () => xh
    })
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);