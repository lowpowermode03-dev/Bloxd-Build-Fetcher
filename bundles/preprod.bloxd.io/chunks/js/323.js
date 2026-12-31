export const id = 323;
export const ids = [323];
export const modules = {
  43099: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      getPlayerAchievementsRequest: () => lU,
      invalidatePlayerAchievements: () => VU,
      prefetchPlayerAchievements: () => RU,
      usePlayerAchievements: () => FU
    });
    var EU = aU(76),
      cU = aU(2302),
      XU = aU.n(cU),
      dU = aU(434),
      HU = aU(455),
      sU = aU(2526),
      hU = aU(2056),
      DU = aU(2322),
      vU = aU(2314),
      AU = aU(1482);

    function nU(UU) {
      var pU, aU;
      return null === UU.achView ? UU : {
        ...UU,
        achReleasedScopes: null !== (pU = UU.achReleasedScopes) && void 0 !== pU ? pU : [],
        achOwnAll: null !== (aU = UU.achOwnAll) && void 0 !== aU ? aU : null
      }
    }
    const MU = new(XU())({
        ttl: 6e4,
        max: 100
      }),
      KU = new Set;

    function VU() {
      MU.clear();
      for (const UU of KU) UU()
    }

    function bU(UU) {
      var pU, aU, EU;
      return `${null!==(pU=UU.playerUrlId)&&void 0!==pU?pU:""}|${null!==(aU=UU.playerLowerCaseName)&&void 0!==aU?aU:""}|${null!==(EU=UU.achScope)&&void 0!==EU?EU:""}|${!0===UU.achAll}`
    }
    const CU = new Set([420, 435]),
      rU = new WeakSet;

    function TU(UU) {
      UU instanceof dU.c && CU.has(UU.httpCode) || UU instanceof Error && rU.has(UU) || (0, sU.reportClientError)("uncaught", UU, `achievements_${(0,vU.i)(UU)}`)
    }
    const fU = 1500;
    async function WU(UU, pU) {
      try {
        return await UU()
      } catch (EU) {
        var aU;
        if (!(EU instanceof dU.c) || 429 !== EU.httpCode) throw EU;
        if (await (0, HU.N)((0, DU.g)(Math.max(fU, null !== (aU = EU.retryAfterMs) && void 0 !== aU ? aU : 0))), !pU()) throw rU.add(EU), EU;
        return UU()
      }
    }

    function qU(UU, pU) {
      const aU = bU(pU),
        EU = MU.get(aU);
      if ((null === EU || void 0 === EU ? void 0 : EU.userContext) === UU) return EU.response;
      const cU = WU((() => hU.e.makeSocialApiRequest("/social/get-player-achievements", UU, pU)), (() => {
        var UU;
        return (null === (UU = MU.get(aU)) || void 0 === UU ? void 0 : UU.response) === cU
      })).then((UU => nU(UU)));
      return MU.set(aU, {
        userContext: UU,
        response: cU
      }), cU.catch((UU => {
        var pU;
        TU(UU), (null === (pU = MU.get(aU)) || void 0 === pU ? void 0 : pU.response) === cU && MU.delete(aU)
      })), cU
    }

    function lU(UU) {
      return UU.urlId ? {
        playerUrlId: UU.urlId
      } : {
        playerLowerCaseName: UU.name.toLowerCase()
      }
    }

    function RU(UU, pU) {
      qU(UU, lU(pU))
    }

    function FU(UU) {
      const {
        userContext: pU,
        isUserContextUpdating: aU
      } = (0, AU.d)(), cU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, XU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, dU = null === UU || void 0 === UU ? void 0 : UU.achScope, HU = null === UU || void 0 === UU ? void 0 : UU.achAll, sU = UU && bU(UU), [hU, DU] = (0, EU.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [vU, nU] = (0, EU.useState)(0);
      return (0, EU.useEffect)((() => {
        const UU = () => {
          nU((UU => UU + 1))
        };
        return KU.add(UU), () => {
          KU.delete(UU)
        }
      }), []), (0, EU.useEffect)((() => {
        if (null === sU || aU) return;
        let UU = !0;
        return DU((UU => UU.key === sU && UU.userContext === pU && "loaded" === UU.state.status ? UU : {
          key: sU,
          userContext: pU,
          state: {
            status: "loading"
          }
        })), qU(pU, {
          playerUrlId: cU,
          playerLowerCaseName: XU,
          achScope: dU,
          achAll: HU
        }).then((aU => {
          UU && DU({
            key: sU,
            userContext: pU,
            state: {
              status: "loaded",
              response: aU
            }
          })
        })).catch((aU => {
          console.error("Failed to load player achievements", aU), UU && DU({
            key: sU,
            userContext: pU,
            state: {
              status: "failed"
            }
          })
        })), () => {
          UU = !1
        }
      }), [sU, aU, pU, vU]), hU.key === sU ? hU.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);