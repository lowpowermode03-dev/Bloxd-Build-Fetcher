export const id = 226;
export const ids = [226];
export const modules = {
  12656: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI
    });
    var AI = eI(12660),
      XI = eI(725),
      aI = eI(813);

    function KI(II) {
      var LI, eI;
      if ((0, XI.G)(II)) return !0;
      const KI = null !== (LI = null === (eI = aI.siteUsedData[aI.siteUsed]) || void 0 === eI ? void 0 : eI.adConfig.showRewardedAds) && void 0 !== LI && LI;
      for (const XI in II) {
        const LI = II[XI];
        if (null !== LI && void 0 !== LI && LI.items)
          for (const II in LI.items)
            if ((0, AI.j)(LI.items[II], KI)) return !1
      }
      return !0
    }
  },
  65300: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      getClientGameLeaderboardKey: () => AI.t,
      getClientGameMapKey: () => AI.u,
      shopIsEmpty: () => XI.e
    });
    var AI = eI(4155),
      XI = eI(12656)
  },
  12660: (II, LI, eI) => {
    function AI(II, LI) {
      return !II.hidden && (LI || !II.isRewardedAd)
    }

    function XI(II) {
      return "object" === typeof II ? II.option : II
    }

    function aI(II, LI) {
      var eI;
      if ("dropdown" === (null === (eI = II.userInput) || void 0 === eI ? void 0 : eI.type) && "object" === typeof II.userInput.dropdownOptions[0]) {
        for (const eI of II.userInput.dropdownOptions)
          if (XI(eI) === LI) return "object" === typeof eI ? eI.cost : II.cost;
        console.error("Didn't find matching option for dropdown item. Item:", II, "input:", LI)
      }
      return II.cost
    }

    function KI(II, LI, eI) {
      var AI;
      const XI = null !== (AI = eI.excludedPlayers) && void 0 !== AI ? AI : [LI];
      return II.filter((II => !XI.includes(II)))
    }
    eI.d(LI, {
      d: () => aI,
      e: () => XI,
      h: () => KI,
      j: () => AI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);