export const id = 350;
export const ids = [350];
export const modules = {
  44636: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      AchievementsMenuBody: () => fF,
      AchievementsTabLabel: () => MF,
      AchievementsTabShown: () => qF,
      default: () => aF
    });
    yF(42027);
    var EF = yF(70),
      VF = yF(430),
      UF = yF(1309),
      ZF = yF(1469),
      pF = yF(1965),
      uF = yF(44512),
      HF = yF(44509),
      NF = yF(44604),
      rF = yF(44611),
      AF = yF(44580),
      CF = yF(44617),
      JF = yF(44585),
      GF = yF(42083),
      eF = yF(44645),
      bF = yF(39073),
      vF = yF(1343);
    const QF = 9;

    function MF(FF) {
      var LF, yF;
      let {
        nameClassName: EF,
        short: VF = !1
      } = FF;
      const {
        t: UF,
        selectedLanguage: pF
      } = (0, ZF.H)(), {
        claimable: uF
      } = (0, HF.c)(), NF = (0, HF.g)(), rF = (0, GF.usePlayerAchievements)(NF ? null : JF.h), AF = (0, JF.j)("loaded" === rF.status ? rF.response : null, null), CF = NF ? uF.length : null !== (LF = null === (yF = AF.snapshot) || void 0 === yF ? void 0 : yF.claimable.length) && void 0 !== LF ? LF : 0, eF = pF.code;
      return (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsx)("span", {
          className: EF,
          children: (0, vF.jsx)("span", {
            children: UF(VF ? "achievements:tabShort" : "achievements:tab")
          })
        }), CF > 0 && (0, vF.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": UF("achievements:toClaim", {
            count: CF.toLocaleString(eF)
          }),
          children: CF > QF ? `${QF.toLocaleString(eF)}+` : CF.toLocaleString(eF)
        })]
      })
    }
    const wF = {
      claim: async FF => {
        if (!uF.achievementClientState.claim(FF)) throw new Error("The claim request wasn't sent");
        (0, GF.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!uF.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, GF.invalidatePlayerAchievements)()
      }
    };

    function aF() {
      const FF = (0, HF.c)(),
        LF = !0 === FF.hidden;
      (0, EF.useEffect)((() => {
        LF && UF.e.openPage(VF.m.SETTINGS)
      }), [LF]);
      const yF = (0, HF.g)(),
        ZF = (0, CF.e)(),
        [uF] = (0, EF.useState)(eF.d);
      (0, EF.useEffect)((() => {
        (0, pF.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, eF.b)()
      }), []);
      const NF = (0, GF.usePlayerAchievements)(yF ? null : JF.h),
        rF = (0, JF.j)("loaded" === NF.status ? NF.response : null, JF.e);
      return yF || null !== rF.snapshot ? (0, vF.jsx)(fF, {
        snapshot: yF ? FF : rF.snapshot,
        canChange: yF,
        saveShowcase: yF ? gF : rF.saveShowcase,
        claims: yF ? wF : rF.claims,
        friends: ZF,
        openOnKey: uF
      }) : (0, vF.jsx)(RF, {
        failed: "loading" !== NF.status
      })
    }

    function RF(FF) {
      let {
        failed: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)();
      return (0, vF.jsx)(bF.c, {
        className: "AchievementsMenu",
        children: (0, vF.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, vF.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: LF && (0, vF.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: yF("achievements:loadFailed")
            })
          })
        })
      })
    }

    function qF(FF) {
      let {
        children: LF
      } = FF;
      const {
        hidden: yF
      } = (0, HF.c)();
      return !0 === yF ? null : (0, vF.jsx)(vF.Fragment, {
        children: LF
      })
    }
    async function gF(FF) {
      if (!uF.achievementClientState.setShowcase(FF)) throw new Error("The showcase request wasn't sent")
    }

    function fF(FF) {
      let {
        snapshot: LF,
        canChange: yF,
        saveShowcase: EF = (yF ? gF : null),
        claims: VF = (yF ? wF : null),
        friends: UF,
        openOnKey: pF = null,
        tabsInMenuBar: uF = !0
      } = FF;
      const {
        t: CF
      } = (0, ZF.H)(), JF = {
        claims: VF,
        saveShowcase: EF,
        rarities: (0, HF.b)(),
        friends: UF
      };
      return (0, vF.jsx)(bF.c, {
        className: "AchievementsMenu",
        children: (0, vF.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, vF.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, vF.jsx)(AF.d, {
              level: LF.level,
              wide: !0
            }), VF && (0, vF.jsx)(rF.d, {
              snapshot: LF,
              claims: VF,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !LF.hasRecord && (0, vF.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: CF("achievements:noRecordYet")
            }), !yF && 0 === LF.claimable.length && LF.unclaimed.length > 0 && (0, vF.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: CF("achievements:readOnly")
            })]
          }), (0, vF.jsx)(NF.d, {
            snapshot: LF,
            context: JF,
            openOnKey: pF,
            tabsInMenuBar: uF
          })]
        })
      })
    }
  },
  44645: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      d: () => ZF,
      g: () => UF
    });
    const EF = 5e3;
    let VF = null;

    function UF(FF) {
      VF = {
        key: FF,
        atMs: performance.now()
      }
    }

    function ZF() {
      return VF && performance.now() - VF.atMs < EF ? VF.key : null
    }

    function pF() {
      VF = null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);