export const id = 315;
export const ids = [315];
export const modules = {
  41975: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      getPlayerAchievementsRequest: () => dI,
      invalidatePlayerAchievements: () => cI,
      prefetchPlayerAchievements: () => CI,
      usePlayerAchievements: () => wI
    });
    var AI = eI(73),
      XI = eI(2145),
      aI = eI.n(XI),
      KI = eI(707),
      SI = eI(725),
      fI = eI(2337),
      GI = eI(1905),
      uI = eI(2156),
      yI = eI(2151),
      TI = eI(1367);
    const HI = new(aI())({
        ttl: 6e4,
        max: 100
      }),
      vI = new Set;

    function cI() {
      HI.clear();
      for (const II of vI) II()
    }

    function JI(II) {
      var LI, eI, AI;
      return `${null!==(LI=II.playerUrlId)&&void 0!==LI?LI:""}|${null!==(eI=II.playerLowerCaseName)&&void 0!==eI?eI:""}|${null!==(AI=II.achScope)&&void 0!==AI?AI:""}|${!0===II.achAll}`
    }
    const BI = new Set([420, 435]),
      hI = new WeakSet;
    const pI = 1500;

    function zI(II, LI) {
      const eI = JI(LI),
        AI = HI.get(eI);
      if ((null === AI || void 0 === AI ? void 0 : AI.userContext) === II) return AI.response;
      const XI = async function(II, LI) {
        try {
          return await II()
        } catch (AI) {
          var eI;
          if (!(AI instanceof KI.d) || 429 !== AI.httpCode) throw AI;
          if (await (0, SI.L)((0, uI.k)(Math.max(pI, null !== (eI = AI.retryAfterMs) && void 0 !== eI ? eI : 0))), !LI()) throw hI.add(AI), AI;
          return II()
        }
      }((() => GI.b.makeSocialApiRequest("/social/get-player-achievements", II, LI)), (() => {
        var II;
        return (null === (II = HI.get(eI)) || void 0 === II ? void 0 : II.response) === XI
      })).then((II => function(II) {
        var LI, eI;
        return null === II.achView ? II : {
          ...II,
          achReleasedScopes: null !== (LI = II.achReleasedScopes) && void 0 !== LI ? LI : [],
          achOwnAll: null !== (eI = II.achOwnAll) && void 0 !== eI ? eI : null
        }
      }(II)));
      return HI.set(eI, {
        userContext: II,
        response: XI
      }), XI.catch((II => {
        var LI;
        ! function(II) {
          II instanceof KI.d && BI.has(II.httpCode) || II instanceof Error && hI.has(II) || (0, fI.reportClientError)("uncaught", II, `achievements_${(0,yI.k)(II)}`)
        }(II), (null === (LI = HI.get(eI)) || void 0 === LI ? void 0 : LI.response) === XI && HI.delete(eI)
      })), XI
    }

    function dI(II) {
      return II.urlId ? {
        playerUrlId: II.urlId
      } : {
        playerLowerCaseName: II.name.toLowerCase()
      }
    }

    function CI(II, LI) {
      zI(II, dI(LI))
    }

    function wI(II) {
      const {
        userContext: LI,
        isUserContextUpdating: eI
      } = (0, TI.d)(), XI = null === II || void 0 === II ? void 0 : II.playerUrlId, aI = null === II || void 0 === II ? void 0 : II.playerLowerCaseName, KI = null === II || void 0 === II ? void 0 : II.achScope, SI = null === II || void 0 === II ? void 0 : II.achAll, fI = II && JI(II), [GI, uI] = (0, AI.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [yI, HI] = (0, AI.useState)(0);
      return (0, AI.useEffect)((() => {
        const II = () => {
          HI((II => II + 1))
        };
        return vI.add(II), () => {
          vI.delete(II)
        }
      }), []), (0, AI.useEffect)((() => {
        if (null === fI || eI) return;
        let II = !0;
        return uI((II => II.key === fI && II.userContext === LI && "loaded" === II.state.status ? II : {
          key: fI,
          userContext: LI,
          state: {
            status: "loading"
          }
        })), zI(LI, {
          playerUrlId: XI,
          playerLowerCaseName: aI,
          achScope: KI,
          achAll: SI
        }).then((eI => {
          II && uI({
            key: fI,
            userContext: LI,
            state: {
              status: "loaded",
              response: eI
            }
          })
        })).catch((eI => {
          console.error("Failed to load player achievements", eI), II && uI({
            key: fI,
            userContext: LI,
            state: {
              status: "failed"
            }
          })
        })), () => {
          II = !1
        }
      }), [fI, eI, LI, yI]), GI.key === fI ? GI.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);