export const id = 232;
export const ids = [232];
export const modules = {
  13774: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK
    });
    var pK = iK(13782),
      aK = iK(430),
      AK = iK(775);

    function XK(KK) {
      var wK, iK;
      if ((0, aK.K)(KK)) return !0;
      const XK = null !== (wK = null === (iK = AK.siteUsedData[AK.siteUsed]) || void 0 === iK ? void 0 : iK.adConfig.showRewardedAds) && void 0 !== wK && wK;
      for (const aK in KK) {
        const wK = KK[aK];
        if (null !== wK && void 0 !== wK && wK.items)
          for (const KK in wK.items)
            if ((0, pK.g)(wK.items[KK], XK)) return !1
      }
      return !0
    }
  },
  65970: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      getClientGameLeaderboardKey: () => pK.q,
      getClientGameMapKey: () => pK.s,
      shopIsEmpty: () => aK.d
    });
    var pK = iK(5036),
      aK = iK(13774)
  },
  13782: (KK, wK, iK) => {
    function pK(KK, wK) {
      return !KK.hidden && (wK || !KK.isRewardedAd)
    }

    function aK(KK) {
      return "object" === typeof KK ? KK.option : KK
    }

    function AK(KK, wK) {
      var iK;
      if ("dropdown" === (null === (iK = KK.userInput) || void 0 === iK ? void 0 : iK.type) && "object" === typeof KK.userInput.dropdownOptions[0]) {
        for (const iK of KK.userInput.dropdownOptions)
          if (aK(iK) === wK) return "object" === typeof iK ? iK.cost : KK.cost;
        console.error("Didn't find matching option for dropdown item. Item:", KK, "input:", wK)
      }
      return KK.cost
    }

    function XK(KK, wK, iK) {
      var pK;
      const aK = null !== (pK = iK.excludedPlayers) && void 0 !== pK ? pK : [wK];
      return KK.filter((KK => !aK.includes(KK)))
    }
    iK.d(wK, {
      b: () => AK,
      c: () => aK,
      e: () => XK,
      g: () => pK
    })
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);