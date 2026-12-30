export const id = 353;
export const ids = [353];
export const modules = {
  45378: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      AchievementsMenuBody: () => tm,
      AchievementsTabCount: () => Mm,
      AchievementsTabShown: () => cm,
      default: () => Qm
    });
    Um(42846);
    var dm = Um(50),
      xm = Um(483),
      Am = Um(1321),
      Dm = Um(1471),
      Bm = Um(1972),
      Pm = Um(45238),
      Lm = Um(45229),
      Fm = Um(45349),
      hm = Um(45356),
      bm = Um(45319),
      am = Um(45362),
      km = Um(45330),
      Rm = Um(42899),
      lm = Um(45381),
      Im = Um(39828),
      Nm = Um(7897),
      sm = Um(1361);
    const pm = 9;

    function Mm() {
      var mm, Hm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Dm.I)(), {
        claimable: xm
      } = (0, Lm.f)(), Am = (0, Lm.i)(), Bm = (0, Rm.usePlayerAchievements)(Am ? null : km.f), Pm = (0, km.g)("loaded" === Bm.status ? Bm.response : null, null), Fm = Am ? xm.length : null !== (mm = null === (Hm = Pm.snapshot) || void 0 === Hm ? void 0 : Hm.claimable.length) && void 0 !== mm ? mm : 0, hm = dm.code;
      return 0 === Fm ? null : (0, sm.jsx)("span", {
        className: "AchievementsTabCount",
        role: "img",
        "aria-label": Um("achievements:toClaim", {
          count: Fm.toLocaleString(hm)
        }),
        children: Fm > pm ? `${pm.toLocaleString(hm)}+` : Fm.toLocaleString(hm)
      })
    }
    const Km = {
      claim: async mm => {
        if (!Pm.achievementClientState.claim(mm)) throw new Error("The claim request wasn't sent");
        (0, Rm.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!Pm.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Rm.invalidatePlayerAchievements)()
      }
    };

    function Qm() {
      const mm = (0, Lm.f)(),
        Hm = !0 === mm.hidden;
      (0, dm.useEffect)((() => {
        Hm && Am.d.openPage(xm.q.SETTINGS)
      }), [Hm]);
      const Um = (0, Lm.i)(),
        Dm = (0, am.h)(),
        [Pm] = (0, dm.useState)(lm.e);
      (0, dm.useEffect)((() => {
        (0, Bm.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, lm.d)()
      }), []);
      const Fm = (0, Rm.usePlayerAchievements)(Um ? null : km.f),
        hm = (0, km.g)("loaded" === Fm.status ? Fm.response : null, km.d);
      return Um || null !== hm.snapshot ? (0, sm.jsx)(tm, {
        snapshot: Um ? mm : hm.snapshot,
        canChange: Um,
        saveShowcase: Um ? Xm : hm.saveShowcase,
        claims: Um ? Km : hm.claims,
        friends: Dm,
        openOnKey: Pm
      }) : "loading" === Fm.status ? (0, sm.jsx)(Nm.b, {}) : (0, sm.jsx)(qm, {})
    }

    function qm() {
      const {
        t: mm
      } = (0, Dm.I)();
      return (0, sm.jsx)(Im.d, {
        className: "AchievementsMenu",
        children: (0, sm.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, sm.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: (0, sm.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: mm("achievements:loadFailed")
            })
          })
        })
      })
    }

    function cm(mm) {
      let {
        children: Hm
      } = mm;
      const {
        hidden: Um
      } = (0, Lm.f)();
      return !0 === Um ? null : (0, sm.jsx)(sm.Fragment, {
        children: Hm
      })
    }
    async function Xm(mm) {
      if (!Pm.achievementClientState.setShowcase(mm)) throw new Error("The showcase request wasn't sent")
    }

    function tm(mm) {
      let {
        snapshot: Hm,
        canChange: Um,
        saveShowcase: dm = (Um ? Xm : null),
        claims: xm = (Um ? Km : null),
        friends: Am,
        openOnKey: Bm = null,
        tabsInMenuBar: Pm = !0
      } = mm;
      const {
        t: am
      } = (0, Dm.I)(), km = {
        claims: xm,
        saveShowcase: dm,
        rarities: (0, Lm.e)(),
        friends: Am
      };
      return (0, sm.jsx)(Im.d, {
        className: "AchievementsMenu",
        children: (0, sm.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, sm.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, sm.jsx)(bm.c, {
              level: Hm.level,
              wide: !0
            }), xm && (0, sm.jsx)(hm.c, {
              snapshot: Hm,
              claims: xm,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Hm.hasRecord && (0, sm.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: am("achievements:noRecordYet")
            }), !Um && 0 === Hm.claimable.length && Hm.unclaimed.length > 0 && (0, sm.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: am("achievements:readOnly")
            })]
          }), (0, sm.jsx)(Fm.d, {
            snapshot: Hm,
            context: km,
            openOnKey: Bm,
            tabsInMenuBar: Pm
          })]
        })
      })
    }
  },
  45381: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      e: () => Dm,
      h: () => Am
    });
    const dm = 5e3;
    let xm = null;

    function Am(mm) {
      xm = {
        key: mm,
        atMs: performance.now()
      }
    }

    function Dm() {
      return xm && performance.now() - xm.atMs < dm ? xm.key : null
    }

    function Bm() {
      xm = null
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);