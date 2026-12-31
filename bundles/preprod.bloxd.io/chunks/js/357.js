export const id = 357;
export const ids = [357];
export const modules = {
  45559: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      AchievementsMenuBody: () => PU,
      AchievementsTabCount: () => fU,
      AchievementsTabShown: () => RU,
      default: () => qU
    });
    aU(43047);
    var EU = aU(76),
      cU = aU(467),
      XU = aU(1428),
      dU = aU(1609),
      HU = aU(2038),
      sU = aU(45428),
      hU = aU(45423),
      DU = aU(45519),
      vU = aU(45529),
      AU = aU(45488),
      nU = aU(45538),
      MU = aU(45499),
      KU = aU(43099),
      VU = aU(45568),
      bU = aU(40111),
      CU = aU(8060),
      rU = aU(1455);
    const TU = 9;

    function fU() {
      var UU, pU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, dU.J)(), {
        claimable: cU
      } = (0, hU.f)(), XU = (0, hU.g)(), HU = (0, KU.usePlayerAchievements)(XU ? null : MU.f), sU = (0, MU.g)("loaded" === HU.status ? HU.response : null, null), DU = XU ? cU.length : null !== (UU = null === (pU = sU.snapshot) || void 0 === pU ? void 0 : pU.claimable.length) && void 0 !== UU ? UU : 0, vU = EU.code;
      return 0 === DU ? null : (0, rU.jsx)("span", {
        className: "AchievementsTabCount",
        role: "img",
        "aria-label": aU("achievements:toClaim", {
          count: DU.toLocaleString(vU)
        }),
        children: DU > TU ? `${TU.toLocaleString(vU)}+` : DU.toLocaleString(vU)
      })
    }
    const WU = {
      claim: async UU => {
        if (!sU.achievementClientState.claim(UU)) throw new Error("The claim request wasn't sent");
        (0, KU.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!sU.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, KU.invalidatePlayerAchievements)()
      }
    };

    function qU() {
      const UU = (0, hU.f)(),
        pU = !0 === UU.hidden;
      (0, EU.useEffect)((() => {
        pU && XU.d.openPage(cU.t.SETTINGS)
      }), [pU]);
      const aU = (0, hU.g)(),
        dU = (0, nU.g)(),
        [sU] = (0, EU.useState)(VU.g);
      (0, EU.useEffect)((() => {
        (0, HU.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, VU.d)()
      }), []);
      const DU = (0, KU.usePlayerAchievements)(aU ? null : MU.f),
        vU = (0, MU.g)("loaded" === DU.status ? DU.response : null, MU.e);
      return aU || null !== vU.snapshot ? (0, rU.jsx)(PU, {
        snapshot: aU ? UU : vU.snapshot,
        canChange: aU,
        saveShowcase: aU ? FU : vU.saveShowcase,
        claims: aU ? WU : vU.claims,
        friends: dU,
        openOnKey: sU
      }) : "loading" === DU.status ? (0, rU.jsx)(CU.b, {}) : (0, rU.jsx)(lU, {})
    }

    function lU() {
      const {
        t: UU
      } = (0, dU.J)();
      return (0, rU.jsx)(bU.c, {
        className: "AchievementsMenu",
        children: (0, rU.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, rU.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: (0, rU.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: UU("achievements:loadFailed")
            })
          })
        })
      })
    }

    function RU(UU) {
      let {
        children: pU
      } = UU;
      const {
        hidden: aU
      } = (0, hU.f)();
      return !0 === aU ? null : (0, rU.jsx)(rU.Fragment, {
        children: pU
      })
    }
    async function FU(UU) {
      if (!sU.achievementClientState.setShowcase(UU)) throw new Error("The showcase request wasn't sent")
    }

    function PU(UU) {
      let {
        snapshot: pU,
        canChange: aU,
        saveShowcase: EU = (aU ? FU : null),
        claims: cU = (aU ? WU : null),
        friends: XU,
        openOnKey: HU = null,
        tabsInMenuBar: sU = !0
      } = UU;
      const {
        t: nU
      } = (0, dU.J)(), MU = {
        claims: cU,
        saveShowcase: EU,
        rarities: (0, hU.b)(),
        friends: XU
      };
      return (0, rU.jsx)(bU.c, {
        className: "AchievementsMenu",
        children: (0, rU.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, rU.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, rU.jsx)(AU.e, {
              level: pU.level,
              wide: !0
            }), cU && (0, rU.jsx)(vU.b, {
              snapshot: pU,
              claims: cU,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !pU.hasRecord && (0, rU.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: nU("achievements:noRecordYet")
            }), !aU && 0 === pU.claimable.length && pU.unclaimed.length > 0 && (0, rU.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: nU("achievements:readOnly")
            })]
          }), (0, rU.jsx)(DU.d, {
            snapshot: pU,
            context: MU,
            openOnKey: HU,
            tabsInMenuBar: sU
          })]
        })
      })
    }
  },
  45568: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      g: () => dU,
      j: () => XU
    });
    const EU = 5e3;
    let cU = null;

    function XU(UU) {
      cU = {
        key: UU,
        atMs: performance.now()
      }
    }

    function dU() {
      return cU && performance.now() - cU.atMs < EU ? cU.key : null
    }

    function HU() {
      cU = null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);