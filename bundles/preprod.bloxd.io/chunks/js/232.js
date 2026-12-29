export const id = 232;
export const ids = [232];
export const modules = {
  13501: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(13504),
      Vh = Bh(419),
      kh = Bh(810);

    function Oh(hh) {
      var bh, Bh;
      if ((0, Vh.K)(hh)) return !0;
      const Oh = null !== (bh = null === (Bh = kh.siteUsedData[kh.siteUsed]) || void 0 === Bh ? void 0 : Bh.adConfig.showRewardedAds) && void 0 !== bh && bh;
      for (const Vh in hh) {
        const bh = hh[Vh];
        if (null !== bh && void 0 !== bh && bh.items)
          for (const hh in bh.items)
            if ((0, xh.i)(bh.items[hh], Oh)) return !1
      }
      return !0
    }
  },
  65944: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      getClientGameLeaderboardKey: () => xh.x,
      getClientGameMapKey: () => xh.z,
      shopIsEmpty: () => Vh.c
    });
    var xh = Bh(4905),
      Vh = Bh(13501)
  },
  13504: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return !hh.hidden && (bh || !hh.isRewardedAd)
    }

    function Vh(hh) {
      return "object" === typeof hh ? hh.option : hh
    }

    function kh(hh, bh) {
      var Bh;
      if ("dropdown" === (null === (Bh = hh.userInput) || void 0 === Bh ? void 0 : Bh.type) && "object" === typeof hh.userInput.dropdownOptions[0]) {
        for (const Bh of hh.userInput.dropdownOptions)
          if (Vh(Bh) === bh) return "object" === typeof Bh ? Bh.cost : hh.cost;
        console.error("Didn't find matching option for dropdown item. Item:", hh, "input:", bh)
      }
      return hh.cost
    }

    function Oh(hh, bh, Bh) {
      var xh;
      const Vh = null !== (xh = Bh.excludedPlayers) && void 0 !== xh ? xh : [bh];
      return hh.filter((hh => !Vh.includes(hh)))
    }
    Bh.d(bh, {
      c: () => kh,
      f: () => Vh,
      h: () => Oh,
      i: () => xh
    })
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);