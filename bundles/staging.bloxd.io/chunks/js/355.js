export const id = 355;
export const ids = [355];
export const modules = {
  45383: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      AchievementsMenuBody: () => tD,
      AchievementsTabCount: () => wD,
      AchievementsTabShown: () => ND,
      default: () => AD
    });
    aD(42806);
    var cD = aD(70),
      mD = aD(442),
      kD = aD(1407),
      TD = aD(1522),
      vD = aD(2040),
      nD = aD(45266),
      sD = aD(45263),
      ID = aD(45352),
      uD = aD(45361),
      yD = aD(45337),
      SD = aD(45366),
      CD = aD(45343),
      FD = aD(42866),
      jD = aD(45389),
      VD = aD(39851),
      eD = aD(7929),
      bD = aD(1435);
    const WD = 9;

    function wD() {
      var DD, ED;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, TD.H)(), {
        claimable: mD
      } = (0, sD.h)(), kD = (0, sD.k)(), vD = (0, FD.usePlayerAchievements)(kD ? null : CD.e), nD = (0, CD.g)("loaded" === vD.status ? vD.response : null, null), ID = kD ? mD.length : null !== (DD = null === (ED = nD.snapshot) || void 0 === ED ? void 0 : ED.claimable.length) && void 0 !== DD ? DD : 0, uD = cD.code;
      return 0 === ID ? null : (0, bD.jsx)("span", {
        className: "AchievementsTabCount",
        role: "img",
        "aria-label": aD("achievements:toClaim", {
          count: ID.toLocaleString(uD)
        }),
        children: ID > WD ? `${WD.toLocaleString(uD)}+` : ID.toLocaleString(uD)
      })
    }
    const MD = {
      claim: async DD => {
        if (!nD.achievementClientState.claim(DD)) throw new Error("The claim request wasn't sent");
        (0, FD.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!nD.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, FD.invalidatePlayerAchievements)()
      }
    };

    function AD() {
      const DD = (0, sD.h)(),
        ED = !0 === DD.hidden;
      (0, cD.useEffect)((() => {
        ED && kD.f.openPage(mD.p.SETTINGS)
      }), [ED]);
      const aD = (0, sD.k)(),
        TD = (0, SD.c)(),
        [nD] = (0, cD.useState)(jD.c);
      (0, cD.useEffect)((() => {
        (0, vD.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, jD.b)()
      }), []);
      const ID = (0, FD.usePlayerAchievements)(aD ? null : CD.e),
        uD = (0, CD.g)("loaded" === ID.status ? ID.response : null, CD.b);
      return aD || null !== uD.snapshot ? (0, bD.jsx)(tD, {
        snapshot: aD ? DD : uD.snapshot,
        canChange: aD,
        saveShowcase: aD ? GD : uD.saveShowcase,
        claims: aD ? MD : uD.claims,
        friends: TD,
        openOnKey: nD
      }) : "loading" === ID.status ? (0, bD.jsx)(eD.d, {}) : (0, bD.jsx)(PD, {})
    }

    function PD() {
      const {
        t: DD
      } = (0, TD.H)();
      return (0, bD.jsx)(VD.e, {
        className: "AchievementsMenu",
        children: (0, bD.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, bD.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: (0, bD.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: DD("achievements:loadFailed")
            })
          })
        })
      })
    }

    function ND(DD) {
      let {
        children: ED
      } = DD;
      const {
        hidden: aD
      } = (0, sD.h)();
      return !0 === aD ? null : (0, bD.jsx)(bD.Fragment, {
        children: ED
      })
    }
    async function GD(DD) {
      if (!nD.achievementClientState.setShowcase(DD)) throw new Error("The showcase request wasn't sent")
    }

    function tD(DD) {
      let {
        snapshot: ED,
        canChange: aD,
        saveShowcase: cD = (aD ? GD : null),
        claims: mD = (aD ? MD : null),
        friends: kD,
        openOnKey: vD = null,
        tabsInMenuBar: nD = !0
      } = DD;
      const {
        t: SD
      } = (0, TD.H)(), CD = {
        claims: mD,
        saveShowcase: cD,
        rarities: (0, sD.d)(),
        friends: kD
      };
      return (0, bD.jsx)(VD.e, {
        className: "AchievementsMenu",
        children: (0, bD.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, bD.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, bD.jsx)(yD.d, {
              level: ED.level,
              wide: !0
            }), mD && (0, bD.jsx)(uD.c, {
              snapshot: ED,
              claims: mD,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !ED.hasRecord && (0, bD.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: SD("achievements:noRecordYet")
            }), !aD && 0 === ED.claimable.length && ED.unclaimed.length > 0 && (0, bD.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: SD("achievements:readOnly")
            })]
          }), (0, bD.jsx)(ID.b, {
            snapshot: ED,
            context: CD,
            openOnKey: vD,
            tabsInMenuBar: nD
          })]
        })
      })
    }
  },
  45389: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      c: () => TD,
      g: () => kD
    });
    const cD = 5e3;
    let mD = null;

    function kD(DD) {
      mD = {
        key: DD,
        atMs: performance.now()
      }
    }

    function TD() {
      return mD && performance.now() - mD.atMs < cD ? mD.key : null
    }

    function vD() {
      mD = null
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);