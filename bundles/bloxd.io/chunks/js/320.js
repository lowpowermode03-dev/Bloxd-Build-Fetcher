export const id = 320;
export const ids = [320];
export const modules = {
  42552: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      getPlayerAchievementsRequest: () => qK,
      invalidatePlayerAchievements: () => tK,
      prefetchPlayerAchievements: () => gK,
      usePlayerAchievements: () => IK
    });
    var pK = iK(59),
      aK = iK(2255),
      AK = iK.n(aK),
      XK = iK(414),
      VK = iK(430),
      rK = iK(2512),
      QK = iK(2018),
      WK = iK(2277),
      UK = iK(2273),
      vK = iK(1397);
    const sK = new(AK())({
        ttl: 6e4,
        max: 100
      }),
      jK = new Set;

    function tK() {
      sK.clear();
      for (const KK of jK) KK()
    }

    function RK(KK) {
      var wK, iK, pK;
      return `${null!==(wK=KK.playerUrlId)&&void 0!==wK?wK:""}|${null!==(iK=KK.playerLowerCaseName)&&void 0!==iK?iK:""}|${null!==(pK=KK.achScope)&&void 0!==pK?pK:""}|${!0===KK.achAll}`
    }
    const cK = new Set([420, 435]),
      PK = new WeakSet;
    const uK = 1500;

    function YK(KK, wK) {
      const iK = RK(wK),
        pK = sK.get(iK);
      if ((null === pK || void 0 === pK ? void 0 : pK.userContext) === KK) return pK.response;
      const aK = async function(KK, wK) {
        try {
          return await KK()
        } catch (pK) {
          var iK;
          if (!(pK instanceof XK.b) || 429 !== pK.httpCode) throw pK;
          if (await (0, VK.Q)((0, WK.g)(Math.max(uK, null !== (iK = pK.retryAfterMs) && void 0 !== iK ? iK : 0))), !wK()) throw PK.add(pK), pK;
          return KK()
        }
      }((() => QK.e.makeSocialApiRequest("/social/get-player-achievements", KK, wK)), (() => {
        var KK;
        return (null === (KK = sK.get(iK)) || void 0 === KK ? void 0 : KK.response) === aK
      })).then((KK => function(KK) {
        var wK, iK;
        return null === KK.achView ? KK : {
          ...KK,
          achReleasedScopes: null !== (wK = KK.achReleasedScopes) && void 0 !== wK ? wK : [],
          achOwnAll: null !== (iK = KK.achOwnAll) && void 0 !== iK ? iK : null
        }
      }(KK)));
      return sK.set(iK, {
        userContext: KK,
        response: aK
      }), aK.catch((KK => {
        var wK;
        ! function(KK) {
          KK instanceof XK.b && cK.has(KK.httpCode) || KK instanceof Error && PK.has(KK) || (0, rK.reportClientError)("uncaught", KK, `achievements_${(0,UK.i)(KK)}`)
        }(KK), (null === (wK = sK.get(iK)) || void 0 === wK ? void 0 : wK.response) === aK && sK.delete(iK)
      })), aK
    }

    function qK(KK) {
      return KK.urlId ? {
        playerUrlId: KK.urlId
      } : {
        playerLowerCaseName: KK.name.toLowerCase()
      }
    }

    function gK(KK, wK) {
      YK(KK, qK(wK))
    }

    function IK(KK) {
      const {
        userContext: wK,
        isUserContextUpdating: iK
      } = (0, vK.c)(), aK = null === KK || void 0 === KK ? void 0 : KK.playerUrlId, AK = null === KK || void 0 === KK ? void 0 : KK.playerLowerCaseName, XK = null === KK || void 0 === KK ? void 0 : KK.achScope, VK = null === KK || void 0 === KK ? void 0 : KK.achAll, rK = KK && RK(KK), [QK, WK] = (0, pK.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [UK, sK] = (0, pK.useState)(0);
      return (0, pK.useEffect)((() => {
        const KK = () => {
          sK((KK => KK + 1))
        };
        return jK.add(KK), () => {
          jK.delete(KK)
        }
      }), []), (0, pK.useEffect)((() => {
        if (null === rK || iK) return;
        let KK = !0;
        return WK((KK => KK.key === rK && KK.userContext === wK && "loaded" === KK.state.status ? KK : {
          key: rK,
          userContext: wK,
          state: {
            status: "loading"
          }
        })), YK(wK, {
          playerUrlId: aK,
          playerLowerCaseName: AK,
          achScope: XK,
          achAll: VK
        }).then((iK => {
          KK && WK({
            key: rK,
            userContext: wK,
            state: {
              status: "loaded",
              response: iK
            }
          })
        })).catch((iK => {
          console.error("Failed to load player achievements", iK), KK && WK({
            key: rK,
            userContext: wK,
            state: {
              status: "failed"
            }
          })
        })), () => {
          KK = !1
        }
      }), [rK, iK, wK, UK]), QK.key === rK ? QK.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);