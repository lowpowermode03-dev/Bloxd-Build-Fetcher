export const id = 350;
export const ids = [350];
export const modules = {
  44486: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      AchievementsMenuBody: () => sI,
      AchievementsTabLabel: () => zI,
      AchievementsTabShown: () => mI,
      default: () => CI
    });
    eI(41922);
    var AI = eI(73),
      XI = eI(435),
      aI = eI(1315),
      KI = eI(1438),
      SI = eI(1887),
      fI = eI(44371),
      GI = eI(44369),
      uI = eI(44465),
      yI = eI(44469),
      TI = eI(44438),
      HI = eI(44471),
      vI = eI(44448),
      cI = eI(41975),
      JI = eI(44491),
      BI = eI(39001),
      hI = eI(1336);
    const pI = 9;

    function zI(II) {
      var LI, eI;
      let {
        nameClassName: AI,
        short: XI = !1
      } = II;
      const {
        t: aI,
        selectedLanguage: SI
      } = (0, KI.C)(), {
        claimable: fI
      } = (0, GI.f)(), uI = (0, GI.g)(), yI = (0, cI.usePlayerAchievements)(uI ? null : vI.g), TI = (0, vI.h)("loaded" === yI.status ? yI.response : null, null), HI = uI ? fI.length : null !== (LI = null === (eI = TI.snapshot) || void 0 === eI ? void 0 : eI.claimable.length) && void 0 !== LI ? LI : 0, JI = SI.code;
      return (0, hI.jsxs)(hI.Fragment, {
        children: [(0, hI.jsx)("span", {
          className: AI,
          children: (0, hI.jsx)("span", {
            children: aI(XI ? "achievements:tabShort" : "achievements:tab")
          })
        }), HI > 0 && (0, hI.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": aI("achievements:toClaim", {
            count: HI.toLocaleString(JI)
          }),
          children: HI > pI ? `${pI.toLocaleString(JI)}+` : HI.toLocaleString(JI)
        })]
      })
    }
    const dI = {
      claim: async II => {
        if (!fI.achievementClientState.claim(II)) throw new Error("The claim request wasn't sent");
        (0, cI.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!fI.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, cI.invalidatePlayerAchievements)()
      }
    };

    function CI() {
      const II = (0, GI.f)(),
        LI = !0 === II.hidden;
      (0, AI.useEffect)((() => {
        LI && aI.h.openPage(XI.r.SETTINGS)
      }), [LI]);
      const eI = (0, GI.g)(),
        KI = (0, HI.f)(),
        [fI] = (0, AI.useState)(JI.d);
      (0, AI.useEffect)((() => {
        (0, SI.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, JI.c)()
      }), []);
      const uI = (0, cI.usePlayerAchievements)(eI ? null : vI.g),
        yI = (0, vI.h)("loaded" === uI.status ? uI.response : null, vI.d);
      return eI || null !== yI.snapshot ? (0, hI.jsx)(sI, {
        snapshot: eI ? II : yI.snapshot,
        canChange: eI,
        saveShowcase: eI ? UI : yI.saveShowcase,
        claims: eI ? dI : yI.claims,
        friends: KI,
        openOnKey: fI
      }) : (0, hI.jsx)(wI, {
        failed: "loading" !== uI.status
      })
    }

    function wI(II) {
      let {
        failed: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)();
      return (0, hI.jsx)(BI.b, {
        className: "AchievementsMenu",
        children: (0, hI.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, hI.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: LI && (0, hI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: eI("achievements:loadFailed")
            })
          })
        })
      })
    }

    function mI(II) {
      let {
        children: LI
      } = II;
      const {
        hidden: eI
      } = (0, GI.f)();
      return !0 === eI ? null : (0, hI.jsx)(hI.Fragment, {
        children: LI
      })
    }
    async function UI(II) {
      if (!fI.achievementClientState.setShowcase(II)) throw new Error("The showcase request wasn't sent")
    }

    function sI(II) {
      let {
        snapshot: LI,
        canChange: eI,
        saveShowcase: AI = (eI ? UI : null),
        claims: XI = (eI ? dI : null),
        friends: aI,
        openOnKey: SI = null,
        tabsInMenuBar: fI = !0
      } = II;
      const {
        t: HI
      } = (0, KI.C)(), vI = {
        claims: XI,
        saveShowcase: AI,
        rarities: (0, GI.e)(),
        friends: aI
      };
      return (0, hI.jsx)(BI.b, {
        className: "AchievementsMenu",
        children: (0, hI.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, hI.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, hI.jsx)(TI.e, {
              level: LI.level,
              wide: !0
            }), XI && (0, hI.jsx)(yI.d, {
              snapshot: LI,
              claims: XI,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !LI.hasRecord && (0, hI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: HI("achievements:noRecordYet")
            }), !eI && 0 === LI.claimable.length && LI.unclaimed.length > 0 && (0, hI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: HI("achievements:readOnly")
            })]
          }), (0, hI.jsx)(uI.b, {
            snapshot: LI,
            context: vI,
            openOnKey: SI,
            tabsInMenuBar: fI
          })]
        })
      })
    }
  },
  44491: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      d: () => KI,
      f: () => aI
    });
    const AI = 5e3;
    let XI = null;

    function aI(II) {
      XI = {
        key: II,
        atMs: performance.now()
      }
    }

    function KI() {
      return XI && performance.now() - XI.atMs < AI ? XI.key : null
    }

    function SI() {
      XI = null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);