export const id = 353;
export const ids = [353];
export const modules = {
  45034: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      AchievementsMenuBody: () => NK,
      AchievementsTabCount: () => qK,
      AchievementsTabShown: () => HK,
      default: () => IK
    });
    iK(42496);
    var pK = iK(59),
      aK = iK(438),
      AK = iK(1342),
      XK = iK(1496),
      VK = iK(2004),
      rK = iK(44918),
      QK = iK(44911),
      WK = iK(45008),
      UK = iK(45020),
      vK = iK(44983),
      sK = iK(45025),
      jK = iK(44990),
      tK = iK(42552),
      RK = iK(45040),
      cK = iK(39595),
      PK = iK(7949),
      uK = iK(1368);
    const YK = 9;

    function qK() {
      var KK, wK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, XK.C)(), {
        claimable: aK
      } = (0, QK.c)(), AK = (0, QK.f)(), VK = (0, tK.usePlayerAchievements)(AK ? null : jK.h), rK = (0, jK.j)("loaded" === VK.status ? VK.response : null, null), WK = AK ? aK.length : null !== (KK = null === (wK = rK.snapshot) || void 0 === wK ? void 0 : wK.claimable.length) && void 0 !== KK ? KK : 0, UK = pK.code;
      return 0 === WK ? null : (0, uK.jsx)("span", {
        className: "AchievementsTabCount",
        role: "img",
        "aria-label": iK("achievements:toClaim", {
          count: WK.toLocaleString(UK)
        }),
        children: WK > YK ? `${YK.toLocaleString(UK)}+` : WK.toLocaleString(UK)
      })
    }
    const gK = {
      claim: async KK => {
        if (!rK.achievementClientState.claim(KK)) throw new Error("The claim request wasn't sent");
        (0, tK.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!rK.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, tK.invalidatePlayerAchievements)()
      }
    };

    function IK() {
      const KK = (0, QK.c)(),
        wK = !0 === KK.hidden;
      (0, pK.useEffect)((() => {
        wK && AK.h.openPage(aK.q.SETTINGS)
      }), [wK]);
      const iK = (0, QK.f)(),
        XK = (0, sK.h)(),
        [rK] = (0, pK.useState)(RK.e);
      (0, pK.useEffect)((() => {
        (0, VK.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, RK.d)()
      }), []);
      const WK = (0, tK.usePlayerAchievements)(iK ? null : jK.h),
        UK = (0, jK.j)("loaded" === WK.status ? WK.response : null, jK.d);
      return iK || null !== UK.snapshot ? (0, uK.jsx)(NK, {
        snapshot: iK ? KK : UK.snapshot,
        canChange: iK,
        saveShowcase: iK ? hK : UK.saveShowcase,
        claims: iK ? gK : UK.claims,
        friends: XK,
        openOnKey: rK
      }) : "loading" === WK.status ? (0, uK.jsx)(PK.d, {}) : (0, uK.jsx)(LK, {})
    }

    function LK() {
      const {
        t: KK
      } = (0, XK.C)();
      return (0, uK.jsx)(cK.d, {
        className: "AchievementsMenu",
        children: (0, uK.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, uK.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: (0, uK.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: KK("achievements:loadFailed")
            })
          })
        })
      })
    }

    function HK(KK) {
      let {
        children: wK
      } = KK;
      const {
        hidden: iK
      } = (0, QK.c)();
      return !0 === iK ? null : (0, uK.jsx)(uK.Fragment, {
        children: wK
      })
    }
    async function hK(KK) {
      if (!rK.achievementClientState.setShowcase(KK)) throw new Error("The showcase request wasn't sent")
    }

    function NK(KK) {
      let {
        snapshot: wK,
        canChange: iK,
        saveShowcase: pK = (iK ? hK : null),
        claims: aK = (iK ? gK : null),
        friends: AK,
        openOnKey: VK = null,
        tabsInMenuBar: rK = !0
      } = KK;
      const {
        t: sK
      } = (0, XK.C)(), jK = {
        claims: aK,
        saveShowcase: pK,
        rarities: (0, QK.b)(),
        friends: AK
      };
      return (0, uK.jsx)(cK.d, {
        className: "AchievementsMenu",
        children: (0, uK.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, uK.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, uK.jsx)(vK.c, {
              level: wK.level,
              wide: !0
            }), aK && (0, uK.jsx)(UK.e, {
              snapshot: wK,
              claims: aK,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !wK.hasRecord && (0, uK.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: sK("achievements:noRecordYet")
            }), !iK && 0 === wK.claimable.length && wK.unclaimed.length > 0 && (0, uK.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: sK("achievements:readOnly")
            })]
          }), (0, uK.jsx)(WK.b, {
            snapshot: wK,
            context: jK,
            openOnKey: VK,
            tabsInMenuBar: rK
          })]
        })
      })
    }
  },
  45040: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      e: () => XK,
      g: () => AK
    });
    const pK = 5e3;
    let aK = null;

    function AK(KK) {
      aK = {
        key: KK,
        atMs: performance.now()
      }
    }

    function XK() {
      return aK && performance.now() - aK.atMs < pK ? aK.key : null
    }

    function VK() {
      aK = null
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);