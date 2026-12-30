export const id = 233;
export const ids = [233];
export const modules = {
  13664: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD
    });
    var cD = aD(13670),
      mD = aD(433),
      kD = aD(806);

    function TD(DD) {
      var ED, aD;
      if ((0, mD.L)(DD)) return !0;
      const TD = null !== (ED = null === (aD = kD.siteUsedData[kD.siteUsed]) || void 0 === aD ? void 0 : aD.adConfig.showRewardedAds) && void 0 !== ED && ED;
      for (const mD in DD) {
        const ED = DD[mD];
        if (null !== ED && void 0 !== ED && ED.items)
          for (const DD in ED.items)
            if ((0, cD.m)(ED.items[DD], TD)) return !1
      }
      return !0
    }
  },
  66153: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      getClientGameLeaderboardKey: () => cD.x,
      getClientGameMapKey: () => cD.A,
      openInviteFromKey: () => kD.g,
      shopIsEmpty: () => mD.e
    });
    var cD = aD(4997),
      mD = aD(13664),
      kD = aD(5006)
  },
  13670: (DD, ED, aD) => {
    function cD(DD, ED) {
      return !DD.hidden && (ED || !DD.isRewardedAd)
    }

    function mD(DD) {
      return "object" === typeof DD ? DD.option : DD
    }

    function kD(DD, ED) {
      var aD;
      if ("dropdown" === (null === (aD = DD.userInput) || void 0 === aD ? void 0 : aD.type) && "object" === typeof DD.userInput.dropdownOptions[0]) {
        for (const aD of DD.userInput.dropdownOptions)
          if (mD(aD) === ED) return "object" === typeof aD ? aD.cost : DD.cost;
        console.error("Didn't find matching option for dropdown item. Item:", DD, "input:", ED)
      }
      return DD.cost
    }

    function TD(DD, ED, aD) {
      var cD;
      const mD = null !== (cD = aD.excludedPlayers) && void 0 !== cD ? cD : [ED];
      return DD.filter((DD => !mD.includes(DD)))
    }
    aD.d(ED, {
      d: () => kD,
      e: () => mD,
      i: () => TD,
      m: () => cD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);