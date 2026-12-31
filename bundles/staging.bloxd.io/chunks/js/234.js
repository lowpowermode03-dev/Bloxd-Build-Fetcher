export const id = 234;
export const ids = [234];
export const modules = {
  13855: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(13863),
      cU = aU(455),
      XU = aU(871);

    function dU(UU) {
      var pU, aU;
      if ((0, cU.I)(UU)) return !0;
      const dU = null !== (pU = null === (aU = XU.siteUsedData[XU.siteUsed]) || void 0 === aU ? void 0 : aU.adConfig.showRewardedAds) && void 0 !== pU && pU;
      for (const cU in UU) {
        const pU = UU[cU];
        if (null !== pU && void 0 !== pU && pU.items)
          for (const UU in pU.items)
            if ((0, EU.k)(pU.items[UU], dU)) return !1
      }
      return !0
    }
  },
  66517: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      getClientGameLeaderboardKey: () => EU.w,
      getClientGameMapKey: () => EU.x,
      openInviteFromKey: () => XU.g,
      shopIsEmpty: () => cU.b
    });
    var EU = aU(5128),
      cU = aU(13855),
      XU = aU(5138)
  },
  13863: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      h: () => XU,
      i: () => HU,
      k: () => cU,
      n: () => vU
    });
    var EU = aU(13869);

    function cU(UU, pU) {
      return !UU.hidden && (pU || !UU.isRewardedAd)
    }

    function XU(UU) {
      return "object" === typeof UU ? UU.option : UU
    }

    function dU(UU, pU) {
      var aU;
      if ("dropdown" === (null === (aU = UU.userInput) || void 0 === aU ? void 0 : aU.type) && "object" === typeof UU.userInput.dropdownOptions[0]) {
        for (const aU of UU.userInput.dropdownOptions)
          if (XU(aU) === pU) return "object" === typeof aU ? aU.cost : UU.cost;
        console.error("Didn't find matching option for dropdown item. Item:", UU, "input:", pU)
      }
      return UU.cost
    }

    function HU(UU, pU, aU) {
      var EU;
      const cU = null !== (EU = aU.excludedPlayers) && void 0 !== EU ? EU : [pU];
      return UU.filter((UU => !cU.includes(UU)))
    }
    const sU = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      hU = 32;

    function DU(UU) {
      return UU.length <= hU && sU.test(UU)
    }

    function vU(UU, pU) {
      var aU, cU, XU, dU;
      return "number" === (null === (aU = UU.userInput) || void 0 === aU ? void 0 : aU.type) && "string" === typeof pU && (!("" !== pU && pU !== UU.userInput.initialValue && !DU(pU)) || "creator" === (null === (cU = UU.smp) || void 0 === cU ? void 0 : cU.kind) && null !== (XU = null === (dU = (0, EU.n)(pU)) || void 0 === dU ? void 0 : dU.every(DU)) && void 0 !== XU && XU)
    }
  },
  13869: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => EU,
      i: () => sU,
      j: () => dU,
      n: () => cU
    });
    const EU = "|";

    function cU(UU) {
      const pU = UU.indexOf(EU);
      return -1 === pU ? null : [UU.slice(0, pU), UU.slice(pU + 1)]
    }
    const XU = "*";

    function dU(UU, pU) {
      const aU = Math.max(0, pU - UU.taxFreeAllowance);
      return Math.ceil(Math.round(aU * UU.rate * 1e6) / 1e6)
    }
    const HU = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function sU(UU) {
      for (const {
          threshold: pU,
          suffix: aU
        }
        of HU)
        if (UU >= pU) {
          const EU = UU / pU;
          return EU >= 100 ? `${Math.floor(EU)}${aU}` : EU >= 10 ? `${EU.toFixed(1).replace(/\.0$/,"")}${aU}` : `${EU.toFixed(2).replace(/\.?0+$/,"")}${aU}`
        } return String(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);