export const id = 175;
export const ids = [175];
export const modules = {
  38322: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      prefetchStoreOffers: () => UE
    });
    var uE = XE(25),
      OE = XE(4731),
      pE = XE(2407),
      lE = XE(9968);

    function UE(EE) {
      let mE = !1;
      (0, pE.d)((() => {
        (0, OE.k)();
        (mE || void 0 === EE ? "landingPage" === uE.e.get("gameState") : EE) && (0, lE.c)()
      })), mE = !0
    }
  },
  9968: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => ME,
      f: () => PE,
      h: () => AE
    });
    var uE = XE(86),
      OE = XE(2742),
      pE = XE(2714),
      lE = XE(9945),
      UE = XE(9950),
      DE = XE(4731),
      qE = XE(2032),
      CE = XE(1448),
      IE = XE(2739);

    function cE(EE, mE) {
      var XE;
      const uE = null !== (XE = EE.settledGames) && void 0 !== XE ? XE : null;
      if (null === uE) return null;
      if (!mE) return EE.gamesOnly ??= {
        games: uE,
        plans: []
      }, EE.gamesOnly;
      const OE = EE.settledPlans;
      return void 0 === OE ? null : (EE.withPlans ??= {
        games: uE,
        plans: OE
      }, EE.withPlans)
    }
    const LE = new class {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = EE, this.fetchPlans = mE, this.now = XE, this.current = null
      }
      peek(EE) {
        const mE = this.fresh();
        return null === mE ? null : cE(mE, EE)
      }
      async load(EE) {
        var mE;
        const XE = null !== (mE = this.fresh()) && void 0 !== mE ? mE : this.start();
        return EE && (XE.plans ??= this.fetchPlans().then((EE => (XE.settledPlans = EE, EE)))), await Promise.all([XE.games, EE ? XE.plans : null]), cE(XE, EE)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const EE = {
          staleAt: this.now() + IE.b,
          games: this.fetchGames().then((mE => {
            let {
              games: XE
            } = mE;
            return EE.settledGames = XE, XE
          }), (mE => (console.error("MemberCores: loading the games to spend MemberCores in failed:", mE), EE.settledGames = null, EE.staleAt = this.now() + 6e4, null)))
        };
        return this.current = EE, EE
      }
    }((async () => await qE.b.makeSocialApiRequest("/social/membercore-games", await CE.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, UE.j)(await (0, DE.h)(OE.N))));

    function ME() {
      if (!(0, pE.memberCorePlansSold)()) return;
      LE.load(!0);
      const {
        data: EE,
        failed: mE
      } = lE.e.getState();
      null !== EE || mE || lE.e.refreshUnlessFetching()
    }

    function eE(EE, mE) {
      const [XE, OE] = (0, uE.useState)((() => EE ? LE.peek(mE) : null));
      return (0, uE.useEffect)((() => {
        if (!EE) return;
        let XE = !1;
        return LE.load(mE).then((EE => {
          XE || OE(EE)
        })), () => {
          XE = !0
        }
      }), [EE, mE]), EE ? XE : null
    }

    function AE() {
      let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const mE = (0, pE.useMemberCorePlansSold)(),
        XE = eE(EE && mE, !0);
      return (0, uE.useMemo)((() => null === XE ? null : function(EE, mE) {
        const [XE] = mE;
        return 0 === EE.length || void 0 === XE ? null : {
          games: EE,
          smallestPlan: XE.pkg
        }
      }(XE.games, XE.plans)), [XE])
    }

    function PE() {
      var EE, mE;
      return null !== (EE = null === (mE = eE(!0, !1)) || void 0 === mE ? void 0 : mE.games) && void 0 !== EE ? EE : null
    }
  },
  9945: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      i: () => cE,
      j: () => IE
    });
    var uE = XE(86),
      OE = XE(4642),
      pE = XE(2032),
      lE = XE(2210),
      UE = XE(1441),
      DE = XE(1448);
    class qE extends OE.e {
      constructor() {
        super("MemberCore delegations", ((EE, mE) => pE.b.makeSocialApiRequest("/social/membercores/mine", EE, {}, {
          retries: mE ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(lE.e, "memberships")
      }
      async end(EE) {
        const mE = {
            delegationId: EE
          },
          XE = await this.send("/social/membercores/end", mE);
        return "ended" === XE.outcome && this.refresh(), XE
      }
      async endLockNow(EE) {
        const mE = {
          delegationId: EE
        };
        await this.send("/social/membercores/end-lock-now", mE), this.refresh()
      }
      async send(EE, mE) {
        return await pE.b.makeSocialApiRequest(EE, await DE.userContextManager.getCurrentUserContext(), mE, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const CE = new qE;

    function IE() {
      const {
        userContext: EE
      } = (0, UE.d)();
      (0, uE.useEffect)((() => CE.refetchWhileShown()), []);
      const mE = (0, OE.h)(CE, !0);
      return mE.accountId === EE.whamm ? mE : {
        ...mE,
        data: null
      }
    }

    function cE(EE, mE) {
      return null !== EE && 0 === EE.ownedCores && mE.loaded && null === mE.subscription
    }
  },
  9950: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      h: () => DE,
      j: () => pE,
      m: () => lE,
      p: () => OE
    });
    var uE = XE(2742);

    function OE(EE, mE) {
      var XE;
      return null !== (XE = EE.find((EE => EE.cores >= mE))) && void 0 !== XE ? XE : null
    }

    function pE(EE) {
      return EE.flatMap((EE => {
        const mE = (0, uE.K)(EE.productId);
        return null === mE ? (console.warn(`Billing: the MemberCores placement sells ${EE.productId}, which is no MemberCore plan`), []) : [{
          cores: mE,
          pkg: EE
        }]
      })).sort(((EE, mE) => EE.cores - mE.cores))
    }
    const lE = {
      entitlementId: uE.F,
      placementId: uE.N
    };

    function UE(EE) {
      return EE.flatMap((EE => {
        const mE = (0, uE.K)(EE);
        return null === mE ? (console.warn(`Billing: a MemberCore subscription can change to ${EE}, which is no MemberCore plan`), []) : [mE]
      }))
    }

    function DE(EE, mE) {
      return EE.filter((EE => mE.includes(EE.cores)))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);