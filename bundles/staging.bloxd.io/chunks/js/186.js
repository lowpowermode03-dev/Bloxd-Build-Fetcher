export const id = 186;
export const ids = [186];
export const modules = {
  39666: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      prefetchStoreOffers: () => yC
    });
    var IC = zC(29),
      wC = zC(5639),
      cC = zC(2486),
      gC = zC(11001);

    function yC(CC) {
      let FC = !1;
      (0, cC.f)((() => {
        (0, wC.l)();
        (FC || void 0 === CC ? "landingPage" === IC.b.get("gameState") : CC) && (0, gC.b)()
      })), FC = !0
    }
  },
  11001: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      d: () => fC,
      e: () => JC
    });
    var IC = zC(81),
      wC = zC(2883),
      cC = zC(2846),
      gC = zC(10954),
      yC = zC(10961),
      kC = zC(5639),
      GC = zC(2052),
      vC = zC(1479),
      pC = zC(2874);

    function nC(CC, FC) {
      const [zC] = FC;
      if (void 0 === zC) return null;
      return {
        games: CC,
        levels: FC.map((CC => {
          let {
            cores: FC
          } = CC;
          return FC
        })),
        smallestPlan: zC.pkg
      }
    }

    function MC(CC, FC) {
      var zC;
      const IC = null !== (zC = CC.settledGames) && void 0 !== zC ? zC : null;
      if (null === IC) return null;
      if (!FC) return CC.gamesOnly ??= {
        games: IC,
        plans: []
      }, CC.gamesOnly;
      const wC = CC.settledPlans;
      return void 0 === wC ? null : (CC.withPlans ??= {
        games: IC,
        plans: wC
      }, CC.withPlans)
    }
    const NC = new class {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = CC, this.fetchPlans = FC, this.now = zC, this.current = null
      }
      peek(CC) {
        const FC = this.fresh();
        return null === FC ? null : MC(FC, CC)
      }
      async load(CC) {
        var FC;
        const zC = null !== (FC = this.fresh()) && void 0 !== FC ? FC : this.start();
        return CC && (zC.plans ??= this.fetchPlans().then((CC => (zC.settledPlans = CC, CC)))), await Promise.all([zC.games, CC ? zC.plans : null]), MC(zC, CC)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const CC = {
          staleAt: this.now() + pC.c,
          games: this.fetchGames().then((FC => {
            let {
              games: zC
            } = FC;
            return CC.settledGames = zC, zC
          }), (FC => (console.error("MemberCores: loading the games to spend MemberCores in failed:", FC), CC.settledGames = null, CC.staleAt = this.now() + 6e4, null)))
        };
        return this.current = CC, CC
      }
    }((async () => await GC.d.makeSocialApiRequest("/social/membercore-games", await vC.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, yC.f)(await (0, kC.j)(wC.I))));

    function iC() {
      if (!(0, cC.memberCorePlansSold)()) return;
      NC.load(!0);
      const {
        data: CC,
        failed: FC
      } = gC.d.getState();
      null !== CC || FC || gC.d.refreshUnlessFetching()
    }

    function tC(CC, FC) {
      const [zC, wC] = (0, IC.useState)((() => CC ? NC.peek(FC) : null));
      return (0, IC.useEffect)((() => {
        if (!CC) return;
        let zC = !1;
        return NC.load(FC).then((CC => {
          zC || wC(CC)
        })), () => {
          zC = !0
        }
      }), [CC, FC]), CC ? zC : null
    }

    function JC() {
      let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const FC = (0, cC.useMemberCorePlansSold)(),
        zC = tC(CC && FC, !0);
      return (0, IC.useMemo)((() => null === zC ? null : nC(zC.games, zC.plans)), [zC])
    }

    function fC() {
      var CC, FC;
      return null !== (CC = null === (FC = tC(!0, !1)) || void 0 === FC ? void 0 : FC.games) && void 0 !== CC ? CC : null
    }
  },
  10954: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC,
      e: () => nC,
      h: () => pC
    });
    var IC = zC(81),
      wC = zC(3467),
      cC = zC(2052),
      gC = zC(2239),
      yC = zC(1473),
      kC = zC(1479);
    class GC extends wC.d {
      constructor() {
        super("MemberCore delegations", ((CC, FC) => cC.d.makeSocialApiRequest("/social/membercores/mine", CC, {}, {
          retries: FC ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(gC.b, "memberships")
      }
      async end(CC) {
        const FC = {
            delegationId: CC
          },
          zC = await this.send("/social/membercores/end", FC);
        return "ended" === zC.outcome && this.refresh(), zC
      }
      async endLockNow(CC) {
        const FC = {
          delegationId: CC
        };
        await this.send("/social/membercores/end-lock-now", FC), this.refresh()
      }
      async send(CC, FC) {
        return await cC.d.makeSocialApiRequest(CC, await kC.userContextManager.getCurrentUserContext(), FC, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const vC = new GC;

    function pC() {
      const {
        userContext: CC
      } = (0, yC.d)();
      (0, IC.useEffect)((() => vC.refetchWhileShown()), []);
      const FC = (0, wC.k)(vC, !0);
      return FC.accountId === CC.whamm ? FC : {
        ...FC,
        data: null
      }
    }

    function nC(CC, FC) {
      return null !== CC && 0 === CC.ownedCores && FC.loaded && null === FC.subscription
    }
  },
  10961: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      e: () => GC,
      f: () => gC,
      j: () => vC,
      m: () => yC,
      p: () => cC
    });
    var IC = zC(2883),
      wC = zC(10963);

    function cC(CC, FC) {
      var zC;
      return null !== (zC = CC.find((CC => CC.cores >= FC))) && void 0 !== zC ? zC : null
    }

    function gC(CC) {
      return CC.flatMap((CC => {
        const FC = (0, IC.F)(CC.productId);
        return null === FC ? (console.warn(`Billing: the MemberCores placement sells ${CC.productId}, which is no MemberCore plan`), []) : [{
          cores: FC,
          pkg: CC
        }]
      })).sort(((CC, FC) => CC.cores - FC.cores))
    }
    const yC = {
      entitlementId: IC.C,
      placementId: IC.I
    };

    function kC(CC) {
      return CC.flatMap((CC => {
        const FC = (0, IC.F)(CC);
        return null === FC ? (console.warn(`Billing: a MemberCore subscription can change to ${CC}, which is no MemberCore plan`), []) : [FC]
      }))
    }

    function GC(CC, FC) {
      return CC.filter((CC => FC.includes(CC.cores)))
    }

    function vC(CC, FC, zC) {
      if (null === CC) return new Map;
      let IC = [];
      return CC.date.renews ? null !== FC && (IC = (0, wC.b)(zC, FC)) : IC = zC, new Map(IC.map((FC => {
        let {
          delegationId: zC
        } = FC;
        return [zC, CC.date.at]
      })))
    }
  },
  10963: (CC, FC, zC) => {
    function IC(CC) {
      let FC = 0;
      for (const {
          cores: zC
        }
        of CC) FC += zC;
      return FC
    }

    function wC(CC, FC) {
      let zC = IC(CC);
      const wC = [],
        cC = [...CC].sort(((CC, FC) => FC.startedAt - CC.startedAt));
      for (const IC of cC) {
        if (zC <= FC) break;
        wC.push(IC), zC -= IC.cores
      }
      return wC
    }
    zC.d(FC, {
      b: () => wC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);