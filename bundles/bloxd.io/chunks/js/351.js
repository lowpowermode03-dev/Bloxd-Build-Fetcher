export const id = 351;
export const ids = [351];
export const modules = {
  44522: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      AchievementsMenuBody: () => ri,
      AchievementsTabLabel: () => si,
      AchievementsTabShown: () => qi,
      default: () => ti
    });
    Ui(42023);
    var ei = Ui(80),
      Ri = Ui(476),
      Wi = Ui(1329),
      mi = Ui(1470),
      li = Ui(1970),
      Gi = Ui(44385),
      Ii = Ui(44376),
      vi = Ui(44484),
      Si = Ui(44496),
      Pi = Ui(44448),
      Di = Ui(44505),
      Zi = Ui(44463),
      Xi = Ui(42068),
      Qi = Ui(44531),
      zi = Ui(39094),
      Yi = Ui(1366);
    const di = 9;

    function si(ii) {
      var ui, Ui;
      let {
        nameClassName: ei,
        short: Ri = !1
      } = ii;
      const {
        t: Wi,
        selectedLanguage: li
      } = (0, mi.H)(), {
        claimable: Gi
      } = (0, Ii.f)(), vi = (0, Ii.g)(), Si = (0, Xi.usePlayerAchievements)(vi ? null : Zi.c), Pi = (0, Zi.e)("loaded" === Si.status ? Si.response : null, null), Di = vi ? Gi.length : null !== (ui = null === (Ui = Pi.snapshot) || void 0 === Ui ? void 0 : Ui.claimable.length) && void 0 !== ui ? ui : 0, Qi = li.code;
      return (0, Yi.jsxs)(Yi.Fragment, {
        children: [(0, Yi.jsx)("span", {
          className: ei,
          children: (0, Yi.jsx)("span", {
            children: Wi(Ri ? "achievements:tabShort" : "achievements:tab")
          })
        }), Di > 0 && (0, Yi.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": Wi("achievements:toClaim", {
            count: Di.toLocaleString(Qi)
          }),
          children: Di > di ? `${di.toLocaleString(Qi)}+` : Di.toLocaleString(Qi)
        })]
      })
    }
    const Oi = {
      claim: async ii => {
        if (!Gi.achievementClientState.claim(ii)) throw new Error("The claim request wasn't sent");
        (0, Xi.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!Gi.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Xi.invalidatePlayerAchievements)()
      }
    };

    function ti() {
      const ii = (0, Ii.f)(),
        ui = !0 === ii.hidden;
      (0, ei.useEffect)((() => {
        ui && Wi.h.openPage(Ri.r.SETTINGS)
      }), [ui]);
      const Ui = (0, Ii.g)(),
        mi = (0, Di.f)(),
        [Gi] = (0, ei.useState)(Qi.f);
      (0, ei.useEffect)((() => {
        (0, li.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Qi.c)()
      }), []);
      const vi = (0, Xi.usePlayerAchievements)(Ui ? null : Zi.c),
        Si = (0, Zi.e)("loaded" === vi.status ? vi.response : null, Zi.b);
      return Ui || null !== Si.snapshot ? (0, Yi.jsx)(ri, {
        snapshot: Ui ? ii : Si.snapshot,
        canChange: Ui,
        saveShowcase: Ui ? gi : Si.saveShowcase,
        claims: Ui ? Oi : Si.claims,
        friends: mi,
        openOnKey: Gi
      }) : (0, Yi.jsx)(Ti, {
        failed: "loading" !== vi.status
      })
    }

    function Ti(ii) {
      let {
        failed: ui
      } = ii;
      const {
        t: Ui
      } = (0, mi.H)();
      return (0, Yi.jsx)(zi.c, {
        className: "AchievementsMenu",
        children: (0, Yi.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Yi.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: ui && (0, Yi.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Ui("achievements:loadFailed")
            })
          })
        })
      })
    }

    function qi(ii) {
      let {
        children: ui
      } = ii;
      const {
        hidden: Ui
      } = (0, Ii.f)();
      return !0 === Ui ? null : (0, Yi.jsx)(Yi.Fragment, {
        children: ui
      })
    }
    async function gi(ii) {
      if (!Gi.achievementClientState.setShowcase(ii)) throw new Error("The showcase request wasn't sent")
    }

    function ri(ii) {
      let {
        snapshot: ui,
        canChange: Ui,
        saveShowcase: ei = (Ui ? gi : null),
        claims: Ri = (Ui ? Oi : null),
        friends: Wi,
        openOnKey: li = null,
        tabsInMenuBar: Gi = !0
      } = ii;
      const {
        t: Di
      } = (0, mi.H)(), Zi = {
        claims: Ri,
        saveShowcase: ei,
        rarities: (0, Ii.e)(),
        friends: Wi
      };
      return (0, Yi.jsx)(zi.c, {
        className: "AchievementsMenu",
        children: (0, Yi.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Yi.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Yi.jsx)(Pi.c, {
              level: ui.level,
              wide: !0
            }), Ri && (0, Yi.jsx)(Si.c, {
              snapshot: ui,
              claims: Ri,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !ui.hasRecord && (0, Yi.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Di("achievements:noRecordYet")
            }), !Ui && 0 === ui.claimable.length && ui.unclaimed.length > 0 && (0, Yi.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Di("achievements:readOnly")
            })]
          }), (0, Yi.jsx)(vi.c, {
            snapshot: ui,
            context: Zi,
            openOnKey: li,
            tabsInMenuBar: Gi
          })]
        })
      })
    }
  },
  44531: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      f: () => mi,
      i: () => Wi
    });
    const ei = 5e3;
    let Ri = null;

    function Wi(ii) {
      Ri = {
        key: ii,
        atMs: performance.now()
      }
    }

    function mi() {
      return Ri && performance.now() - Ri.atMs < ei ? Ri.key : null
    }

    function li() {
      Ri = null
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);