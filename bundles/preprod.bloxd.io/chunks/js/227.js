export const id = 227;
export const ids = [227];
export const modules = {
  12874: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV
    });
    var kV = FV(12876),
      iV = FV(472),
      lV = FV(862);

    function fV(VV) {
      var GV, FV;
      if ((0, iV.E)(VV)) return !0;
      const fV = null !== (GV = null === (FV = lV.siteUsedData[lV.siteUsed]) || void 0 === FV ? void 0 : FV.adConfig.showRewardedAds) && void 0 !== GV && GV;
      for (const iV in VV) {
        const GV = VV[iV];
        if (null !== GV && void 0 !== GV && GV.items)
          for (const VV in GV.items)
            if ((0, kV.n)(GV.items[VV], fV)) return !1
      }
      return !0
    }
  },
  65160: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      getClientGameLeaderboardKey: () => kV.t,
      getClientGameMapKey: () => kV.u,
      shopIsEmpty: () => iV.b
    });
    var kV = FV(4327),
      iV = FV(12874)
  },
  12876: (VV, GV, FV) => {
    function kV(VV, GV) {
      return !VV.hidden && (GV || !VV.isRewardedAd)
    }

    function iV(VV) {
      return "object" === typeof VV ? VV.option : VV
    }

    function lV(VV, GV) {
      var FV;
      if ("dropdown" === (null === (FV = VV.userInput) || void 0 === FV ? void 0 : FV.type) && "object" === typeof VV.userInput.dropdownOptions[0]) {
        for (const FV of VV.userInput.dropdownOptions)
          if (iV(FV) === GV) return "object" === typeof FV ? FV.cost : VV.cost;
        console.error("Didn't find matching option for dropdown item. Item:", VV, "input:", GV)
      }
      return VV.cost
    }

    function fV(VV, GV, FV) {
      var kV;
      const iV = null !== (kV = FV.excludedPlayers) && void 0 !== kV ? kV : [GV];
      return VV.filter((VV => !iV.includes(VV)))
    }
    FV.d(GV, {
      e: () => lV,
      i: () => iV,
      j: () => fV,
      n: () => kV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);