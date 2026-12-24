export const id = 229;
export const ids = [229];
export const modules = {
  13241: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(13250),
      Ri = Ui(458),
      Wi = Ui(829);

    function mi(ii) {
      var ui, Ui;
      if ((0, Ri.C)(ii)) return !0;
      const mi = null !== (ui = null === (Ui = Wi.siteUsedData[Wi.siteUsed]) || void 0 === Ui ? void 0 : Ui.adConfig.showRewardedAds) && void 0 !== ui && ui;
      for (const Ri in ii) {
        const ui = ii[Ri];
        if (null !== ui && void 0 !== ui && ui.items)
          for (const ii in ui.items)
            if ((0, ei.i)(ui.items[ii], mi)) return !1
      }
      return !0
    }
  },
  65220: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      getClientGameLeaderboardKey: () => ei.p,
      getClientGameMapKey: () => ei.q,
      shopIsEmpty: () => Ri.e
    });
    var ei = Ui(4573),
      Ri = Ui(13241)
  },
  13250: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return !ii.hidden && (ui || !ii.isRewardedAd)
    }

    function Ri(ii) {
      return "object" === typeof ii ? ii.option : ii
    }

    function Wi(ii, ui) {
      var Ui;
      if ("dropdown" === (null === (Ui = ii.userInput) || void 0 === Ui ? void 0 : Ui.type) && "object" === typeof ii.userInput.dropdownOptions[0]) {
        for (const Ui of ii.userInput.dropdownOptions)
          if (Ri(Ui) === ui) return "object" === typeof Ui ? Ui.cost : ii.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ii, "input:", ui)
      }
      return ii.cost
    }

    function mi(ii, ui, Ui) {
      var ei;
      const Ri = null !== (ei = Ui.excludedPlayers) && void 0 !== ei ? ei : [ui];
      return ii.filter((ii => !Ri.includes(ii)))
    }
    Ui.d(ui, {
      c: () => Wi,
      e: () => Ri,
      h: () => mi,
      i: () => ei
    })
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);