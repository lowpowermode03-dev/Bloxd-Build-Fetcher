export const id = 322;
export const ids = [322];
export const modules = {
  42866: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      getPlayerAchievementsRequest: () => wD,
      invalidatePlayerAchievements: () => FD,
      prefetchPlayerAchievements: () => MD,
      usePlayerAchievements: () => AD
    });
    var cD = aD(70),
      mD = aD(2295),
      kD = aD.n(mD),
      TD = aD(412),
      vD = aD(433),
      nD = aD(2536),
      sD = aD(2062),
      ID = aD(2315),
      uD = aD(2308),
      yD = aD(1454);
    const SD = new(kD())({
        ttl: 6e4,
        max: 100
      }),
      CD = new Set;

    function FD() {
      SD.clear();
      for (const DD of CD) DD()
    }

    function jD(DD) {
      var ED, aD, cD;
      return `${null!==(ED=DD.playerUrlId)&&void 0!==ED?ED:""}|${null!==(aD=DD.playerLowerCaseName)&&void 0!==aD?aD:""}|${null!==(cD=DD.achScope)&&void 0!==cD?cD:""}|${!0===DD.achAll}`
    }
    const VD = new Set([420, 435]),
      eD = new WeakSet;
    const bD = 1500;

    function WD(DD, ED) {
      const aD = jD(ED),
        cD = SD.get(aD);
      if ((null === cD || void 0 === cD ? void 0 : cD.userContext) === DD) return cD.response;
      const mD = async function(DD, ED) {
        try {
          return await DD()
        } catch (cD) {
          var aD;
          if (!(cD instanceof TD.e) || 429 !== cD.httpCode) throw cD;
          if (await (0, vD.S)((0, ID.j)(Math.max(bD, null !== (aD = cD.retryAfterMs) && void 0 !== aD ? aD : 0))), !ED()) throw eD.add(cD), cD;
          return DD()
        }
      }((() => sD.b.makeSocialApiRequest("/social/get-player-achievements", DD, ED)), (() => {
        var DD;
        return (null === (DD = SD.get(aD)) || void 0 === DD ? void 0 : DD.response) === mD
      })).then((DD => function(DD) {
        var ED, aD;
        return null === DD.achView ? DD : {
          ...DD,
          achReleasedScopes: null !== (ED = DD.achReleasedScopes) && void 0 !== ED ? ED : [],
          achOwnAll: null !== (aD = DD.achOwnAll) && void 0 !== aD ? aD : null
        }
      }(DD)));
      return SD.set(aD, {
        userContext: DD,
        response: mD
      }), mD.catch((DD => {
        var ED;
        ! function(DD) {
          DD instanceof TD.e && VD.has(DD.httpCode) || DD instanceof Error && eD.has(DD) || (0, nD.reportClientError)("uncaught", DD, `achievements_${(0,uD.e)(DD)}`)
        }(DD), (null === (ED = SD.get(aD)) || void 0 === ED ? void 0 : ED.response) === mD && SD.delete(aD)
      })), mD
    }

    function wD(DD) {
      return DD.urlId ? {
        playerUrlId: DD.urlId
      } : {
        playerLowerCaseName: DD.name.toLowerCase()
      }
    }

    function MD(DD, ED) {
      WD(DD, wD(ED))
    }

    function AD(DD) {
      const {
        userContext: ED,
        isUserContextUpdating: aD
      } = (0, yD.d)(), mD = null === DD || void 0 === DD ? void 0 : DD.playerUrlId, kD = null === DD || void 0 === DD ? void 0 : DD.playerLowerCaseName, TD = null === DD || void 0 === DD ? void 0 : DD.achScope, vD = null === DD || void 0 === DD ? void 0 : DD.achAll, nD = DD && jD(DD), [sD, ID] = (0, cD.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [uD, SD] = (0, cD.useState)(0);
      return (0, cD.useEffect)((() => {
        const DD = () => {
          SD((DD => DD + 1))
        };
        return CD.add(DD), () => {
          CD.delete(DD)
        }
      }), []), (0, cD.useEffect)((() => {
        if (null === nD || aD) return;
        let DD = !0;
        return ID((DD => DD.key === nD && DD.userContext === ED && "loaded" === DD.state.status ? DD : {
          key: nD,
          userContext: ED,
          state: {
            status: "loading"
          }
        })), WD(ED, {
          playerUrlId: mD,
          playerLowerCaseName: kD,
          achScope: TD,
          achAll: vD
        }).then((aD => {
          DD && ID({
            key: nD,
            userContext: ED,
            state: {
              status: "loaded",
              response: aD
            }
          })
        })).catch((aD => {
          console.error("Failed to load player achievements", aD), DD && ID({
            key: nD,
            userContext: ED,
            state: {
              status: "failed"
            }
          })
        })), () => {
          DD = !1
        }
      }), [nD, aD, ED, uD]), sD.key === nD ? sD.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);