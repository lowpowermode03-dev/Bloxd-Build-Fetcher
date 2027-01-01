export const id = 234;
export const ids = [234];
export const modules = {
  13844: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(13851),
      wC = zC(467),
      cC = zC(921);

    function gC(CC) {
      var FC, zC;
      if ((0, wC.C)(CC)) return !0;
      const gC = null !== (FC = null === (zC = cC.siteUsedData[cC.siteUsed]) || void 0 === zC ? void 0 : zC.adConfig.showRewardedAds) && void 0 !== FC && FC;
      for (const wC in CC) {
        const FC = CC[wC];
        if (null !== FC && void 0 !== FC && FC.items)
          for (const CC in FC.items)
            if ((0, IC.l)(FC.items[CC], gC)) return !1
      }
      return !0
    }
  },
  65860: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      getClientGameLeaderboardKey: () => IC.t,
      getClientGameMapKey: () => IC.w,
      openInviteFromKey: () => cC.g,
      shopIsEmpty: () => wC.d
    });
    var IC = zC(5129),
      wC = zC(13844),
      cC = zC(5141)
  },
  13851: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      f: () => cC,
      i: () => yC,
      l: () => wC,
      p: () => pC
    });
    var IC = zC(13856);

    function wC(CC, FC) {
      return !CC.hidden && (FC || !CC.isRewardedAd)
    }

    function cC(CC) {
      return "object" === typeof CC ? CC.option : CC
    }

    function gC(CC, FC) {
      var zC;
      if ("dropdown" === (null === (zC = CC.userInput) || void 0 === zC ? void 0 : zC.type) && "object" === typeof CC.userInput.dropdownOptions[0]) {
        for (const zC of CC.userInput.dropdownOptions)
          if (cC(zC) === FC) return "object" === typeof zC ? zC.cost : CC.cost;
        console.error("Didn't find matching option for dropdown item. Item:", CC, "input:", FC)
      }
      return CC.cost
    }

    function yC(CC, FC, zC) {
      var IC;
      const wC = null !== (IC = zC.excludedPlayers) && void 0 !== IC ? IC : [FC];
      return CC.filter((CC => !wC.includes(CC)))
    }
    const kC = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      GC = 32;

    function vC(CC) {
      return CC.length <= GC && kC.test(CC)
    }

    function pC(CC, FC) {
      var zC, wC, cC, gC;
      return "number" === (null === (zC = CC.userInput) || void 0 === zC ? void 0 : zC.type) && "string" === typeof FC && (!("" !== FC && FC !== CC.userInput.initialValue && !vC(FC)) || "creator" === (null === (wC = CC.smp) || void 0 === wC ? void 0 : wC.kind) && null !== (cC = null === (gC = (0, IC.n)(FC)) || void 0 === gC ? void 0 : gC.every(vC)) && void 0 !== cC && cC)
    }
  },
  13856: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      g: () => IC,
      i: () => kC,
      j: () => gC,
      n: () => wC
    });
    const IC = "|";

    function wC(CC) {
      const FC = CC.indexOf(IC);
      return -1 === FC ? null : [CC.slice(0, FC), CC.slice(FC + 1)]
    }
    const cC = "*";

    function gC(CC, FC) {
      const zC = Math.max(0, FC - CC.taxFreeAllowance);
      return Math.ceil(Math.round(zC * CC.rate * 1e6) / 1e6)
    }
    const yC = [{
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

    function kC(CC) {
      for (const {
          threshold: FC,
          suffix: zC
        }
        of yC)
        if (CC >= FC) {
          const IC = CC / FC;
          return IC >= 100 ? `${Math.floor(IC)}${zC}` : IC >= 10 ? `${IC.toFixed(1).replace(/\.0$/,"")}${zC}` : `${IC.toFixed(2).replace(/\.?0+$/,"")}${zC}`
        } return String(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);