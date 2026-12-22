export const id = 226;
export const ids = [226];
export const modules = {
  12810: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(12816),
      VF = yF(698),
      UF = yF(784);

    function ZF(FF) {
      var LF, yF;
      if ((0, VF.J)(FF)) return !0;
      const ZF = null !== (LF = null === (yF = UF.siteUsedData[UF.siteUsed]) || void 0 === yF ? void 0 : yF.adConfig.showRewardedAds) && void 0 !== LF && LF;
      for (const VF in FF) {
        const LF = FF[VF];
        if (null !== LF && void 0 !== LF && LF.items)
          for (const FF in LF.items)
            if ((0, EF.j)(LF.items[FF], ZF)) return !1
      }
      return !0
    }
  },
  65208: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      getClientGameLeaderboardKey: () => EF.r,
      getClientGameMapKey: () => EF.t,
      shopIsEmpty: () => VF.d
    });
    var EF = yF(4263),
      VF = yF(12810)
  },
  12816: (FF, LF, yF) => {
    function EF(FF, LF) {
      return !FF.hidden && (LF || !FF.isRewardedAd)
    }

    function VF(FF) {
      return "object" === typeof FF ? FF.option : FF
    }

    function UF(FF, LF) {
      var yF;
      if ("dropdown" === (null === (yF = FF.userInput) || void 0 === yF ? void 0 : yF.type) && "object" === typeof FF.userInput.dropdownOptions[0]) {
        for (const yF of FF.userInput.dropdownOptions)
          if (VF(yF) === LF) return "object" === typeof yF ? yF.cost : FF.cost;
        console.error("Didn't find matching option for dropdown item. Item:", FF, "input:", LF)
      }
      return FF.cost
    }

    function ZF(FF, LF, yF) {
      var EF;
      const VF = null !== (EF = yF.excludedPlayers) && void 0 !== EF ? EF : [LF];
      return FF.filter((FF => !VF.includes(FF)))
    }
    yF.d(LF, {
      e: () => UF,
      f: () => VF,
      h: () => ZF,
      j: () => EF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);