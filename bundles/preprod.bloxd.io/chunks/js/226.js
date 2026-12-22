export const id = 226;
export const ids = [226];
export const modules = {
  12837: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk
    });
    var Qk = Gk(12840),
      hk = Gk(745),
      ck = Gk(822);

    function xk(kk) {
      var mk, Gk;
      if ((0, hk.F)(kk)) return !0;
      const xk = null !== (mk = null === (Gk = ck.siteUsedData[ck.siteUsed]) || void 0 === Gk ? void 0 : Gk.adConfig.showRewardedAds) && void 0 !== mk && mk;
      for (const hk in kk) {
        const mk = kk[hk];
        if (null !== mk && void 0 !== mk && mk.items)
          for (const kk in mk.items)
            if ((0, Qk.i)(mk.items[kk], xk)) return !1
      }
      return !0
    }
  },
  65253: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      getClientGameLeaderboardKey: () => Qk.x,
      getClientGameMapKey: () => Qk.z,
      shopIsEmpty: () => hk.b
    });
    var Qk = Gk(4287),
      hk = Gk(12837)
  },
  12840: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return !kk.hidden && (mk || !kk.isRewardedAd)
    }

    function hk(kk) {
      return "object" === typeof kk ? kk.option : kk
    }

    function ck(kk, mk) {
      var Gk;
      if ("dropdown" === (null === (Gk = kk.userInput) || void 0 === Gk ? void 0 : Gk.type) && "object" === typeof kk.userInput.dropdownOptions[0]) {
        for (const Gk of kk.userInput.dropdownOptions)
          if (hk(Gk) === mk) return "object" === typeof Gk ? Gk.cost : kk.cost;
        console.error("Didn't find matching option for dropdown item. Item:", kk, "input:", mk)
      }
      return kk.cost
    }

    function xk(kk, mk, Gk) {
      var Qk;
      const hk = null !== (Qk = Gk.excludedPlayers) && void 0 !== Qk ? Qk : [mk];
      return kk.filter((kk => !hk.includes(kk)))
    }
    Gk.d(mk, {
      d: () => ck,
      e: () => hk,
      f: () => xk,
      i: () => Qk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);