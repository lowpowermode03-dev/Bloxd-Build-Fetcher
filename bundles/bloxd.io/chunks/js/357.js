export const id = 357;
export const ids = [357];
export const modules = {
  45305: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      AchievementsMenuBody: () => OC,
      AchievementsTabCount: () => PC,
      AchievementsTabShown: () => HC,
      default: () => VC
    });
    zC(42790);
    var IC = zC(81),
      wC = zC(481),
      cC = zC(1426),
      gC = zC(1598),
      yC = zC(2028),
      kC = zC(45192),
      GC = zC(45185),
      vC = zC(45277),
      pC = zC(45284),
      nC = zC(45263),
      MC = zC(45292),
      NC = zC(45268),
      iC = zC(42835),
      tC = zC(45309),
      JC = zC(39802),
      fC = zC(8065),
      UC = zC(1449);
    const SC = 9;

    function PC() {
      var CC, FC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, gC.D)(), {
        claimable: wC
      } = (0, GC.e)(), cC = (0, GC.f)(), yC = (0, iC.usePlayerAchievements)(cC ? null : NC.g), kC = (0, NC.i)("loaded" === yC.status ? yC.response : null, null), vC = cC ? wC.length : null !== (CC = null === (FC = kC.snapshot) || void 0 === FC ? void 0 : FC.claimable.length) && void 0 !== CC ? CC : 0, pC = IC.code;
      return 0 === vC ? null : (0, UC.jsx)("span", {
        className: "AchievementsTabCount",
        role: "img",
        "aria-label": zC("achievements:toClaim", {
          count: vC.toLocaleString(pC)
        }),
        children: vC > SC ? `${SC.toLocaleString(pC)}+` : vC.toLocaleString(pC)
      })
    }
    const WC = {
      claim: async CC => {
        if (!kC.achievementClientState.claim(CC)) throw new Error("The claim request wasn't sent");
        (0, iC.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!kC.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, iC.invalidatePlayerAchievements)()
      }
    };

    function VC() {
      const CC = (0, GC.e)(),
        FC = !0 === CC.hidden;
      (0, IC.useEffect)((() => {
        FC && cC.f.openPage(wC.v.SETTINGS)
      }), [FC]);
      const zC = (0, GC.f)(),
        gC = (0, MC.g)(),
        [kC] = (0, IC.useState)(tC.i);
      (0, IC.useEffect)((() => {
        (0, yC.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, tC.e)()
      }), []);
      const vC = (0, iC.usePlayerAchievements)(zC ? null : NC.g),
        pC = (0, NC.i)("loaded" === vC.status ? vC.response : null, NC.e);
      return zC || null !== pC.snapshot ? (0, UC.jsx)(OC, {
        snapshot: zC ? CC : pC.snapshot,
        canChange: zC,
        saveShowcase: zC ? RC : pC.saveShowcase,
        claims: zC ? WC : pC.claims,
        friends: gC,
        openOnKey: kC
      }) : "loading" === vC.status ? (0, UC.jsx)(fC.e, {}) : (0, UC.jsx)(aC, {})
    }

    function aC() {
      const {
        t: CC
      } = (0, gC.D)();
      return (0, UC.jsx)(JC.e, {
        className: "AchievementsMenu",
        children: (0, UC.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, UC.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: (0, UC.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: CC("achievements:loadFailed")
            })
          })
        })
      })
    }

    function HC(CC) {
      let {
        children: FC
      } = CC;
      const {
        hidden: zC
      } = (0, GC.e)();
      return !0 === zC ? null : (0, UC.jsx)(UC.Fragment, {
        children: FC
      })
    }
    async function RC(CC) {
      if (!kC.achievementClientState.setShowcase(CC)) throw new Error("The showcase request wasn't sent")
    }

    function OC(CC) {
      let {
        snapshot: FC,
        canChange: zC,
        saveShowcase: IC = (zC ? RC : null),
        claims: wC = (zC ? WC : null),
        friends: cC,
        openOnKey: yC = null,
        tabsInMenuBar: kC = !0
      } = CC;
      const {
        t: MC
      } = (0, gC.D)(), NC = {
        claims: wC,
        saveShowcase: IC,
        rarities: (0, GC.d)(),
        friends: cC
      };
      return (0, UC.jsx)(JC.e, {
        className: "AchievementsMenu",
        children: (0, UC.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, UC.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, UC.jsx)(nC.d, {
              level: FC.level,
              wide: !0
            }), wC && (0, UC.jsx)(pC.c, {
              snapshot: FC,
              claims: wC,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !FC.hasRecord && (0, UC.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: MC("achievements:noRecordYet")
            }), !zC && 0 === FC.claimable.length && FC.unclaimed.length > 0 && (0, UC.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: MC("achievements:readOnly")
            })]
          }), (0, UC.jsx)(vC.c, {
            snapshot: FC,
            context: NC,
            openOnKey: yC,
            tabsInMenuBar: kC
          })]
        })
      })
    }
  },
  45309: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => yC,
      i: () => gC,
      l: () => cC
    });
    const IC = 5e3;
    let wC = null;

    function cC(CC) {
      wC = {
        key: CC,
        atMs: performance.now()
      }
    }

    function gC() {
      return wC && performance.now() - wC.atMs < IC ? wC.key : null
    }

    function yC() {
      wC = null
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);