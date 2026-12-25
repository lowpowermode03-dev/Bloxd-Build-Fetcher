export const id = 229;
export const ids = [229];
export const modules = {
  13140: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt
    });
    var kt = Bt(13146),
      St = Bt(467),
      Nt = Bt(855);

    function gt(tt) {
      var rt, Bt;
      if ((0, St.D)(tt)) return !0;
      const gt = null !== (rt = null === (Bt = Nt.siteUsedData[Nt.siteUsed]) || void 0 === Bt ? void 0 : Bt.adConfig.showRewardedAds) && void 0 !== rt && rt;
      for (const St in tt) {
        const rt = tt[St];
        if (null !== rt && void 0 !== rt && rt.items)
          for (const tt in rt.items)
            if ((0, kt.j)(rt.items[tt], gt)) return !1
      }
      return !0
    }
  },
  65081: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      getClientGameLeaderboardKey: () => kt.w,
      getClientGameMapKey: () => kt.z,
      shopIsEmpty: () => St.b
    });
    var kt = Bt(4453),
      St = Bt(13140)
  },
  13146: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return !tt.hidden && (rt || !tt.isRewardedAd)
    }

    function St(tt) {
      return "object" === typeof tt ? tt.option : tt
    }

    function Nt(tt, rt) {
      var Bt;
      if ("dropdown" === (null === (Bt = tt.userInput) || void 0 === Bt ? void 0 : Bt.type) && "object" === typeof tt.userInput.dropdownOptions[0]) {
        for (const Bt of tt.userInput.dropdownOptions)
          if (St(Bt) === rt) return "object" === typeof Bt ? Bt.cost : tt.cost;
        console.error("Didn't find matching option for dropdown item. Item:", tt, "input:", rt)
      }
      return tt.cost
    }

    function gt(tt, rt, Bt) {
      var kt;
      const St = null !== (kt = Bt.excludedPlayers) && void 0 !== kt ? kt : [rt];
      return tt.filter((tt => !St.includes(tt)))
    }
    Bt.d(rt, {
      b: () => Nt,
      f: () => St,
      i: () => gt,
      j: () => kt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);