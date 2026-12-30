export const id = 355;
export const ids = [355];
export const modules = {
  44972: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      AchievementsMenuBody: () => rm,
      AchievementsTabCount: () => Am,
      AchievementsTabShown: () => Sm,
      default: () => km
    });
    Qm(42402);
    var am = Qm(54),
      Xm = Qm(454),
      Om = Qm(1351),
      nm = Qm(1469),
      gm = Qm(1969),
      Ym = Qm(44834),
      cm = Qm(44831),
      Km = Qm(44945),
      ym = Qm(44953),
      em = Qm(44917),
      Fm = Qm(44955),
      bm = Qm(44926),
      Vm = Qm(42472),
      Dm = Qm(44975),
      um = Qm(39542),
      Pm = Qm(7907),
      tm = Qm(1375);
    const Jm = 9;

    function Am() {
      var mm, xm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, nm.A)(), {
        claimable: Xm
      } = (0, cm.f)(), Om = (0, cm.i)(), gm = (0, Vm.usePlayerAchievements)(Om ? null : bm.d), Ym = (0, bm.e)("loaded" === gm.status ? gm.response : null, null), Km = Om ? Xm.length : null !== (mm = null === (xm = Ym.snapshot) || void 0 === xm ? void 0 : xm.claimable.length) && void 0 !== mm ? mm : 0, ym = am.code;
      return 0 === Km ? null : (0, tm.jsx)("span", {
        className: "AchievementsTabCount",
        role: "img",
        "aria-label": Qm("achievements:toClaim", {
          count: Km.toLocaleString(ym)
        }),
        children: Km > Jm ? `${Jm.toLocaleString(ym)}+` : Km.toLocaleString(ym)
      })
    }
    const Zm = {
      claim: async mm => {
        if (!Ym.achievementClientState.claim(mm)) throw new Error("The claim request wasn't sent");
        (0, Vm.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!Ym.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Vm.invalidatePlayerAchievements)()
      }
    };

    function km() {
      const mm = (0, cm.f)(),
        xm = !0 === mm.hidden;
      (0, am.useEffect)((() => {
        xm && Om.d.openPage(Xm.r.SETTINGS)
      }), [xm]);
      const Qm = (0, cm.i)(),
        nm = (0, Fm.d)(),
        [Ym] = (0, am.useState)(Dm.c);
      (0, am.useEffect)((() => {
        (0, gm.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Dm.b)()
      }), []);
      const Km = (0, Vm.usePlayerAchievements)(Qm ? null : bm.d),
        ym = (0, bm.e)("loaded" === Km.status ? Km.response : null, bm.c);
      return Qm || null !== ym.snapshot ? (0, tm.jsx)(rm, {
        snapshot: Qm ? mm : ym.snapshot,
        canChange: Qm,
        saveShowcase: Qm ? Tm : ym.saveShowcase,
        claims: Qm ? Zm : ym.claims,
        friends: nm,
        openOnKey: Ym
      }) : "loading" === Km.status ? (0, tm.jsx)(Pm.d, {}) : (0, tm.jsx)(om, {})
    }

    function om() {
      const {
        t: mm
      } = (0, nm.A)();
      return (0, tm.jsx)(um.d, {
        className: "AchievementsMenu",
        children: (0, tm.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, tm.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: (0, tm.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: mm("achievements:loadFailed")
            })
          })
        })
      })
    }

    function Sm(mm) {
      let {
        children: xm
      } = mm;
      const {
        hidden: Qm
      } = (0, cm.f)();
      return !0 === Qm ? null : (0, tm.jsx)(tm.Fragment, {
        children: xm
      })
    }
    async function Tm(mm) {
      if (!Ym.achievementClientState.setShowcase(mm)) throw new Error("The showcase request wasn't sent")
    }

    function rm(mm) {
      let {
        snapshot: xm,
        canChange: Qm,
        saveShowcase: am = (Qm ? Tm : null),
        claims: Xm = (Qm ? Zm : null),
        friends: Om,
        openOnKey: gm = null,
        tabsInMenuBar: Ym = !0
      } = mm;
      const {
        t: Fm
      } = (0, nm.A)(), bm = {
        claims: Xm,
        saveShowcase: am,
        rarities: (0, cm.c)(),
        friends: Om
      };
      return (0, tm.jsx)(um.d, {
        className: "AchievementsMenu",
        children: (0, tm.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, tm.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, tm.jsx)(em.d, {
              level: xm.level,
              wide: !0
            }), Xm && (0, tm.jsx)(ym.d, {
              snapshot: xm,
              claims: Xm,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !xm.hasRecord && (0, tm.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Fm("achievements:noRecordYet")
            }), !Qm && 0 === xm.claimable.length && xm.unclaimed.length > 0 && (0, tm.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Fm("achievements:readOnly")
            })]
          }), (0, tm.jsx)(Km.b, {
            snapshot: xm,
            context: bm,
            openOnKey: gm,
            tabsInMenuBar: Ym
          })]
        })
      })
    }
  },
  44975: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      c: () => nm,
      g: () => Om
    });
    const am = 5e3;
    let Xm = null;

    function Om(mm) {
      Xm = {
        key: mm,
        atMs: performance.now()
      }
    }

    function nm() {
      return Xm && performance.now() - Xm.atMs < am ? Xm.key : null
    }

    function gm() {
      Xm = null
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);