export const id = 184;
export const ids = [184];
export const modules = {
  39471: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      prefetchStoreOffers: () => yZ
    });
    var aZ = QZ(20),
      sZ = QZ(5137),
      GZ = QZ(2346),
      pZ = QZ(10536);

    function yZ(ZZ) {
      let fZ = !1;
      (0, GZ.f)((() => {
        (0, sZ.i)();
        (fZ || void 0 === ZZ ? "landingPage" === aZ.e.get("gameState") : ZZ) && (0, pZ.c)()
      })), fZ = !0
    }
  },
  10536: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => vZ,
      g: () => zZ,
      h: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(2780),
      GZ = QZ(2737),
      pZ = QZ(10487),
      yZ = QZ(10492),
      rZ = QZ(5137),
      NZ = QZ(1957),
      gZ = QZ(1428),
      IZ = QZ(2771);

    function CZ(ZZ, fZ) {
      var QZ;
      const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
      if (null === aZ) return null;
      if (!fZ) return ZZ.gamesOnly ??= {
        games: aZ,
        plans: []
      }, ZZ.gamesOnly;
      const sZ = ZZ.settledPlans;
      return void 0 === sZ ? null : (ZZ.withPlans ??= {
        games: aZ,
        plans: sZ
      }, ZZ.withPlans)
    }
    const KZ = new class {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = ZZ, this.fetchPlans = fZ, this.now = QZ, this.current = null
      }
      peek(ZZ) {
        const fZ = this.fresh();
        return null === fZ ? null : CZ(fZ, ZZ)
      }
      async load(ZZ) {
        var fZ;
        const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
        return ZZ && (QZ.plans ??= this.fetchPlans().then((ZZ => (QZ.settledPlans = ZZ, ZZ)))), await Promise.all([QZ.games, ZZ ? QZ.plans : null]), CZ(QZ, ZZ)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const ZZ = {
          staleAt: this.now() + IZ.d,
          games: this.fetchGames().then((fZ => {
            let {
              games: QZ
            } = fZ;
            return ZZ.settledGames = QZ, QZ
          }), (fZ => (console.error("MemberCores: loading the games to spend MemberCores in failed:", fZ), ZZ.settledGames = null, ZZ.staleAt = this.now() + 6e4, null)))
        };
        return this.current = ZZ, ZZ
      }
    }((async () => await NZ.c.makeSocialApiRequest("/social/membercore-games", await gZ.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, yZ.h)(await (0, rZ.g)(sZ.O))));

    function vZ() {
      if (!(0, GZ.memberCorePlansSold)()) return;
      KZ.load(!0);
      const {
        data: ZZ,
        failed: fZ
      } = pZ.c.getState();
      null !== ZZ || fZ || pZ.c.refreshUnlessFetching()
    }

    function uZ(ZZ, fZ) {
      const [QZ, sZ] = (0, aZ.useState)((() => ZZ ? KZ.peek(fZ) : null));
      return (0, aZ.useEffect)((() => {
        if (!ZZ) return;
        let QZ = !1;
        return KZ.load(fZ).then((ZZ => {
          QZ || sZ(ZZ)
        })), () => {
          QZ = !0
        }
      }), [ZZ, fZ]), ZZ ? QZ : null
    }

    function qZ() {
      let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const fZ = (0, GZ.useMemberCorePlansSold)(),
        QZ = uZ(ZZ && fZ, !0);
      return (0, aZ.useMemo)((() => null === QZ ? null : function(ZZ, fZ) {
        const [QZ] = fZ;
        return void 0 === QZ ? null : {
          games: ZZ,
          levels: fZ.map((ZZ => {
            let {
              cores: fZ
            } = ZZ;
            return fZ
          })),
          smallestPlan: QZ.pkg
        }
      }(QZ.games, QZ.plans)), [QZ])
    }

    function zZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
    }
  },
  10487: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      d: () => CZ,
      e: () => IZ
    });
    var aZ = QZ(74),
      sZ = QZ(4997),
      GZ = QZ(1957),
      pZ = QZ(2143),
      yZ = QZ(1422),
      rZ = QZ(1428);
    class NZ extends sZ.e {
      constructor() {
        super("MemberCore delegations", ((ZZ, fZ) => GZ.c.makeSocialApiRequest("/social/membercores/mine", ZZ, {}, {
          retries: fZ ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(pZ.e, "memberships")
      }
      async end(ZZ) {
        const fZ = {
            delegationId: ZZ
          },
          QZ = await this.send("/social/membercores/end", fZ);
        return "ended" === QZ.outcome && this.refresh(), QZ
      }
      async endLockNow(ZZ) {
        const fZ = {
          delegationId: ZZ
        };
        await this.send("/social/membercores/end-lock-now", fZ), this.refresh()
      }
      async send(ZZ, fZ) {
        return await GZ.c.makeSocialApiRequest(ZZ, await rZ.userContextManager.getCurrentUserContext(), fZ, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const gZ = new NZ;

    function IZ() {
      const {
        userContext: ZZ
      } = (0, yZ.d)();
      (0, aZ.useEffect)((() => gZ.refetchWhileShown()), []);
      const fZ = (0, sZ.i)(gZ, !0);
      return fZ.accountId === ZZ.whamm ? fZ : {
        ...fZ,
        data: null
      }
    }

    function CZ(ZZ, fZ) {
      return null !== ZZ && 0 === ZZ.ownedCores && fZ.loaded && null === fZ.subscription
    }
  },
  10492: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      f: () => NZ,
      h: () => pZ,
      j: () => gZ,
      m: () => yZ,
      n: () => GZ
    });
    var aZ = QZ(2780),
      sZ = QZ(10501);

    function GZ(ZZ, fZ) {
      var QZ;
      return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
    }

    function pZ(ZZ) {
      return ZZ.flatMap((ZZ => {
        const fZ = (0, aZ.K)(ZZ.productId);
        return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
          cores: fZ,
          pkg: ZZ
        }]
      })).sort(((ZZ, fZ) => ZZ.cores - fZ.cores))
    }
    const yZ = {
      entitlementId: aZ.E,
      placementId: aZ.O
    };

    function rZ(ZZ) {
      return ZZ.flatMap((ZZ => {
        const fZ = (0, aZ.K)(ZZ);
        return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
      }))
    }

    function NZ(ZZ, fZ) {
      return ZZ.filter((ZZ => fZ.includes(ZZ.cores)))
    }

    function gZ(ZZ, fZ, QZ) {
      if (null === ZZ) return new Map;
      let aZ = [];
      return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
        let {
          delegationId: QZ
        } = fZ;
        return [QZ, ZZ.date.at]
      })))
    }
  },
  10501: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      let QZ = function(ZZ) {
        let fZ = 0;
        for (const {
            cores: QZ
          }
          of ZZ) fZ += QZ;
        return fZ
      }(ZZ);
      const aZ = [],
        sZ = [...ZZ].sort(((ZZ, fZ) => fZ.startedAt - ZZ.startedAt));
      for (const GZ of sZ) {
        if (QZ <= fZ) break;
        aZ.push(GZ), QZ -= GZ.cores
      }
      return aZ
    }
    QZ.d(fZ, {
      b: () => aZ
    })
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);