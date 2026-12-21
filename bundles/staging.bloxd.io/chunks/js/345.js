export const id = 345;
export const ids = [345];
export const modules = {
  44092: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      AchievementsMenuBody: () => zE,
      AchievementsTabLabel: () => TE,
      AchievementsTabShown: () => hE,
      default: () => bE
    });
    XE(41524);
    var uE = XE(86),
      OE = XE(452),
      pE = XE(1394),
      lE = XE(1530),
      UE = XE(2018),
      DE = XE(43983),
      qE = XE(43976),
      CE = XE(44070),
      IE = XE(44075),
      cE = XE(44045),
      LE = XE(44082),
      ME = XE(44052),
      eE = XE(41578),
      AE = XE(44094),
      PE = XE(38592),
      oE = XE(1412);
    const JE = 9;

    function TE(EE) {
      var mE, XE;
      let {
        nameClassName: uE,
        short: OE = !1
      } = EE;
      const {
        t: pE,
        selectedLanguage: UE
      } = (0, lE.F)(), {
        claimable: DE
      } = (0, qE.g)(), CE = (0, qE.h)(), IE = (0, eE.usePlayerAchievements)(CE ? null : ME.e), cE = (0, ME.g)("loaded" === IE.status ? IE.response : null, null), LE = CE ? DE.length : null !== (mE = null === (XE = cE.snapshot) || void 0 === XE ? void 0 : XE.claimable.length) && void 0 !== mE ? mE : 0, AE = UE.code;
      return (0, oE.jsxs)(oE.Fragment, {
        children: [(0, oE.jsx)("span", {
          className: uE,
          children: (0, oE.jsx)("span", {
            children: pE(OE ? "achievements:tabShort" : "achievements:tab")
          })
        }), LE > 0 && (0, oE.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": pE("achievements:toClaim", {
            count: LE.toLocaleString(AE)
          }),
          children: LE > JE ? `${JE.toLocaleString(AE)}+` : LE.toLocaleString(AE)
        })]
      })
    }
    const yE = {
      claim: async EE => {
        if (!DE.achievementClientState.claim(EE)) throw new Error("The claim request wasn't sent");
        (0, eE.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!DE.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, eE.invalidatePlayerAchievements)()
      }
    };

    function bE() {
      const EE = (0, qE.g)(),
        mE = !0 === EE.hidden;
      (0, uE.useEffect)((() => {
        mE && pE.f.openPage(OE.o.SETTINGS)
      }), [mE]);
      const XE = (0, qE.h)(),
        lE = (0, LE.d)(),
        [DE] = (0, uE.useState)(AE.f);
      (0, uE.useEffect)((() => {
        (0, UE.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, AE.b)()
      }), []);
      const CE = (0, eE.usePlayerAchievements)(XE ? null : ME.e),
        IE = (0, ME.g)("loaded" === CE.status ? CE.response : null, ME.c);
      return XE || null !== IE.snapshot ? (0, oE.jsx)(zE, {
        snapshot: XE ? EE : IE.snapshot,
        canChange: XE,
        saveShowcase: XE ? jE : IE.saveShowcase,
        claims: XE ? yE : IE.claims,
        friends: lE,
        openOnKey: DE
      }) : (0, oE.jsx)(HE, {
        failed: "loading" !== CE.status
      })
    }

    function HE(EE) {
      let {
        failed: mE
      } = EE;
      const {
        t: XE
      } = (0, lE.F)();
      return (0, oE.jsx)(PE.b, {
        className: "AchievementsMenu",
        children: (0, oE.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, oE.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: mE && (0, oE.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: XE("achievements:loadFailed")
            })
          })
        })
      })
    }

    function hE(EE) {
      let {
        children: mE
      } = EE;
      const {
        hidden: XE
      } = (0, qE.g)();
      return !0 === XE ? null : (0, oE.jsx)(oE.Fragment, {
        children: mE
      })
    }
    async function jE(EE) {
      if (!DE.achievementClientState.setShowcase(EE)) throw new Error("The showcase request wasn't sent")
    }

    function zE(EE) {
      let {
        snapshot: mE,
        canChange: XE,
        saveShowcase: uE = (XE ? jE : null),
        claims: OE = (XE ? yE : null),
        friends: pE,
        openOnKey: UE = null,
        tabsInMenuBar: DE = !0
      } = EE;
      const {
        t: LE
      } = (0, lE.F)(), ME = {
        claims: OE,
        saveShowcase: uE,
        rarities: (0, qE.d)(),
        friends: pE
      };
      return (0, oE.jsx)(PE.b, {
        className: "AchievementsMenu",
        children: (0, oE.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, oE.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, oE.jsx)(cE.b, {
              level: mE.level,
              wide: !0
            }), OE && (0, oE.jsx)(IE.c, {
              snapshot: mE,
              claims: OE,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !mE.hasRecord && (0, oE.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: LE("achievements:noRecordYet")
            }), !XE && 0 === mE.claimable.length && mE.unclaimed.length > 0 && (0, oE.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: LE("achievements:readOnly")
            })]
          }), (0, oE.jsx)(CE.b, {
            snapshot: mE,
            context: ME,
            openOnKey: UE,
            tabsInMenuBar: DE
          })]
        })
      })
    }
  },
  44094: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      f: () => lE,
      g: () => pE
    });
    const uE = 5e3;
    let OE = null;

    function pE(EE) {
      OE = {
        key: EE,
        atMs: performance.now()
      }
    }

    function lE() {
      return OE && performance.now() - OE.atMs < uE ? OE.key : null
    }

    function UE() {
      OE = null
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);