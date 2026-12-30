export const id = 232;
export const ids = [232];
export const modules = {
  13639: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm
    });
    var dm = Um(13645),
      xm = Um(469),
      Am = Um(843);

    function Dm(mm) {
      var Hm, Um;
      if ((0, xm.L)(mm)) return !0;
      const Dm = null !== (Hm = null === (Um = Am.siteUsedData[Am.siteUsed]) || void 0 === Um ? void 0 : Um.adConfig.showRewardedAds) && void 0 !== Hm && Hm;
      for (const xm in mm) {
        const Hm = mm[xm];
        if (null !== Hm && void 0 !== Hm && Hm.items)
          for (const mm in Hm.items)
            if ((0, dm.k)(Hm.items[mm], Dm)) return !1
      }
      return !0
    }
  },
  65997: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      getClientGameLeaderboardKey: () => dm.w,
      getClientGameMapKey: () => dm.y,
      shopIsEmpty: () => xm.d
    });
    var dm = Um(5e3),
      xm = Um(13639)
  },
  13645: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return !mm.hidden && (Hm || !mm.isRewardedAd)
    }

    function xm(mm) {
      return "object" === typeof mm ? mm.option : mm
    }

    function Am(mm, Hm) {
      var Um;
      if ("dropdown" === (null === (Um = mm.userInput) || void 0 === Um ? void 0 : Um.type) && "object" === typeof mm.userInput.dropdownOptions[0]) {
        for (const Um of mm.userInput.dropdownOptions)
          if (xm(Um) === Hm) return "object" === typeof Um ? Um.cost : mm.cost;
        console.error("Didn't find matching option for dropdown item. Item:", mm, "input:", Hm)
      }
      return mm.cost
    }

    function Dm(mm, Hm, Um) {
      var dm;
      const xm = null !== (dm = Um.excludedPlayers) && void 0 !== dm ? dm : [Hm];
      return mm.filter((mm => !xm.includes(mm)))
    }
    Um.d(Hm, {
      e: () => Am,
      f: () => xm,
      i: () => Dm,
      k: () => dm
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);