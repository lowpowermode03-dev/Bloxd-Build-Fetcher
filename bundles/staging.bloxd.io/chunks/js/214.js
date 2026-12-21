export const id = 214;
export const ids = [214];
export const modules = {
  12604: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(12613),
      OE = XE(756),
      pE = XE(848);

    function lE(EE) {
      var mE, XE;
      if ((0, OE.H)(EE)) return !0;
      const lE = null !== (mE = null === (XE = pE.siteUsedData[pE.siteUsed]) || void 0 === XE ? void 0 : XE.adConfig.showRewardedAds) && void 0 !== mE && mE;
      for (const OE in EE) {
        const mE = EE[OE];
        if (null !== mE && void 0 !== mE && mE.items)
          for (const EE in mE.items)
            if ((0, uE.m)(mE.items[EE], lE)) return !1
      }
      return !0
    }
  },
  64337: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      getClientGameLeaderboardKey: () => uE.w,
      getClientGameMapKey: () => uE.z,
      shopIsEmpty: () => OE.e
    });
    var uE = XE(4274),
      OE = XE(12604)
  },
  12613: (EE, mE, XE) => {
    function uE(EE, mE) {
      return !EE.hidden && (mE || !EE.isRewardedAd)
    }

    function OE(EE) {
      return "object" === typeof EE ? EE.option : EE
    }

    function pE(EE, mE) {
      var XE;
      if ("dropdown" === (null === (XE = EE.userInput) || void 0 === XE ? void 0 : XE.type) && "object" === typeof EE.userInput.dropdownOptions[0]) {
        for (const XE of EE.userInput.dropdownOptions)
          if (OE(XE) === mE) return "object" === typeof XE ? XE.cost : EE.cost;
        console.error("Didn't find matching option for dropdown item. Item:", EE, "input:", mE)
      }
      return EE.cost
    }

    function lE(EE, mE, XE) {
      var uE;
      const OE = null !== (uE = XE.excludedPlayers) && void 0 !== uE ? uE : [mE];
      return EE.filter((EE => !OE.includes(EE)))
    }
    XE.d(mE, {
      d: () => pE,
      g: () => OE,
      j: () => lE,
      m: () => uE
    })
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);