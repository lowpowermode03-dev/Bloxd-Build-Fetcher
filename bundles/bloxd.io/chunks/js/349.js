export const id = 349;
export const ids = [349];
export const modules = {
  44549: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      AchievementsMenuBody: () => cV,
      AchievementsTabLabel: () => oV,
      AchievementsTabShown: () => AV,
      default: () => tV
    });
    FV(41924);
    var kV = FV(76),
      iV = FV(481),
      lV = FV(1422),
      fV = FV(1565),
      KV = FV(1996),
      yV = FV(44411),
      IV = FV(44403),
      dV = FV(44526),
      XV = FV(44531),
      MV = FV(44489),
      LV = FV(44537),
      jV = FV(44506),
      RV = FV(41979),
      eV = FV(44556),
      gV = FV(39062),
      YV = FV(1444);
    const wV = 9;

    function oV(VV) {
      var GV, FV;
      let {
        nameClassName: kV,
        short: iV = !1
      } = VV;
      const {
        t: lV,
        selectedLanguage: KV
      } = (0, fV.D)(), {
        claimable: yV
      } = (0, IV.d)(), dV = (0, IV.e)(), XV = (0, RV.usePlayerAchievements)(dV ? null : jV.f), MV = (0, jV.i)("loaded" === XV.status ? XV.response : null, null), LV = dV ? yV.length : null !== (GV = null === (FV = MV.snapshot) || void 0 === FV ? void 0 : FV.claimable.length) && void 0 !== GV ? GV : 0, eV = KV.code;
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)("span", {
          className: kV,
          children: (0, YV.jsx)("span", {
            children: lV(iV ? "achievements:tabShort" : "achievements:tab")
          })
        }), LV > 0 && (0, YV.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": lV("achievements:toClaim", {
            count: LV.toLocaleString(eV)
          }),
          children: LV > wV ? `${wV.toLocaleString(eV)}+` : LV.toLocaleString(eV)
        })]
      })
    }
    const OV = {
      claim: async VV => {
        if (!yV.achievementClientState.claim(VV)) throw new Error("The claim request wasn't sent");
        (0, RV.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!yV.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, RV.invalidatePlayerAchievements)()
      }
    };

    function tV() {
      const VV = (0, IV.d)(),
        GV = !0 === VV.hidden;
      (0, kV.useEffect)((() => {
        GV && lV.f.openPage(iV.j.SETTINGS)
      }), [GV]);
      const FV = (0, IV.e)(),
        fV = (0, LV.h)(),
        [yV] = (0, kV.useState)(eV.f);
      (0, kV.useEffect)((() => {
        (0, KV.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, eV.c)()
      }), []);
      const dV = (0, RV.usePlayerAchievements)(FV ? null : jV.f),
        XV = (0, jV.i)("loaded" === dV.status ? dV.response : null, jV.b);
      return FV || null !== XV.snapshot ? (0, YV.jsx)(cV, {
        snapshot: FV ? VV : XV.snapshot,
        canChange: FV,
        saveShowcase: FV ? TV : XV.saveShowcase,
        claims: FV ? OV : XV.claims,
        friends: fV,
        openOnKey: yV
      }) : (0, YV.jsx)(qV, {
        failed: "loading" !== dV.status
      })
    }

    function qV(VV) {
      let {
        failed: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)();
      return (0, YV.jsx)(gV.c, {
        className: "AchievementsMenu",
        children: (0, YV.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, YV.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: GV && (0, YV.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: FV("achievements:loadFailed")
            })
          })
        })
      })
    }

    function AV(VV) {
      let {
        children: GV
      } = VV;
      const {
        hidden: FV
      } = (0, IV.d)();
      return !0 === FV ? null : (0, YV.jsx)(YV.Fragment, {
        children: GV
      })
    }
    async function TV(VV) {
      if (!yV.achievementClientState.setShowcase(VV)) throw new Error("The showcase request wasn't sent")
    }

    function cV(VV) {
      let {
        snapshot: GV,
        canChange: FV,
        saveShowcase: kV = (FV ? TV : null),
        claims: iV = (FV ? OV : null),
        friends: lV,
        openOnKey: KV = null,
        tabsInMenuBar: yV = !0
      } = VV;
      const {
        t: LV
      } = (0, fV.D)(), jV = {
        claims: iV,
        saveShowcase: kV,
        rarities: (0, IV.c)(),
        friends: lV
      };
      return (0, YV.jsx)(gV.c, {
        className: "AchievementsMenu",
        children: (0, YV.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, YV.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, YV.jsx)(MV.d, {
              level: GV.level,
              wide: !0
            }), iV && (0, YV.jsx)(XV.b, {
              snapshot: GV,
              claims: iV,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !GV.hasRecord && (0, YV.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: LV("achievements:noRecordYet")
            }), !FV && 0 === GV.claimable.length && GV.unclaimed.length > 0 && (0, YV.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: LV("achievements:readOnly")
            })]
          }), (0, YV.jsx)(dV.b, {
            snapshot: GV,
            context: jV,
            openOnKey: KV,
            tabsInMenuBar: yV
          })]
        })
      })
    }
  },
  44556: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      f: () => fV,
      g: () => lV
    });
    const kV = 5e3;
    let iV = null;

    function lV(VV) {
      iV = {
        key: VV,
        atMs: performance.now()
      }
    }

    function fV() {
      return iV && performance.now() - iV.atMs < kV ? iV.key : null
    }

    function KV() {
      iV = null
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);