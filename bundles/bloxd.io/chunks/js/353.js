export const id = 353;
export const ids = [353];
export const modules = {
  45090: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      AchievementsMenuBody: () => pw,
      AchievementsTabCount: () => Nw,
      AchievementsTabShown: () => fw,
      default: () => yw
    });
    xw(42584);
    var sw = xw(66),
      Kw = xw(486),
      ow = xw(1417),
      vw = xw(1567),
      Ow = xw(2073),
      Ww = xw(44966),
      Sw = xw(44957),
      Cw = xw(45061),
      Hw = xw(45069),
      bw = xw(45031),
      mw = xw(45076),
      Dw = xw(45049),
      Yw = xw(42638),
      tw = xw(45096),
      Mw = xw(39671),
      nw = xw(7883),
      Vw = xw(1446);
    const Iw = 9;

    function Nw() {
      var ww, dw;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, vw.I)(), {
        claimable: Kw
      } = (0, Sw.d)(), ow = (0, Sw.g)(), Ow = (0, Yw.usePlayerAchievements)(ow ? null : Dw.i), Ww = (0, Dw.l)("loaded" === Ow.status ? Ow.response : null, null), Cw = ow ? Kw.length : null !== (ww = null === (dw = Ww.snapshot) || void 0 === dw ? void 0 : dw.claimable.length) && void 0 !== ww ? ww : 0, Hw = sw.code;
      return 0 === Cw ? null : (0, Vw.jsx)("span", {
        className: "AchievementsTabCount",
        role: "img",
        "aria-label": xw("achievements:toClaim", {
          count: Cw.toLocaleString(Hw)
        }),
        children: Cw > Iw ? `${Iw.toLocaleString(Hw)}+` : Cw.toLocaleString(Hw)
      })
    }
    const Pw = {
      claim: async ww => {
        if (!Ww.achievementClientState.claim(ww)) throw new Error("The claim request wasn't sent");
        (0, Yw.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!Ww.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Yw.invalidatePlayerAchievements)()
      }
    };

    function yw() {
      const ww = (0, Sw.d)(),
        dw = !0 === ww.hidden;
      (0, sw.useEffect)((() => {
        dw && ow.f.openPage(Kw.r.SETTINGS)
      }), [dw]);
      const xw = (0, Sw.g)(),
        vw = (0, mw.h)(),
        [Ww] = (0, sw.useState)(tw.g);
      (0, sw.useEffect)((() => {
        (0, Ow.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, tw.e)()
      }), []);
      const Cw = (0, Yw.usePlayerAchievements)(xw ? null : Dw.i),
        Hw = (0, Dw.l)("loaded" === Cw.status ? Cw.response : null, Dw.e);
      return xw || null !== Hw.snapshot ? (0, Vw.jsx)(pw, {
        snapshot: xw ? ww : Hw.snapshot,
        canChange: xw,
        saveShowcase: xw ? Jw : Hw.saveShowcase,
        claims: xw ? Pw : Hw.claims,
        friends: vw,
        openOnKey: Ww
      }) : "loading" === Cw.status ? (0, Vw.jsx)(nw.c, {}) : (0, Vw.jsx)(Ew, {})
    }

    function Ew() {
      const {
        t: ww
      } = (0, vw.I)();
      return (0, Vw.jsx)(Mw.c, {
        className: "AchievementsMenu",
        children: (0, Vw.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Vw.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: (0, Vw.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: ww("achievements:loadFailed")
            })
          })
        })
      })
    }

    function fw(ww) {
      let {
        children: dw
      } = ww;
      const {
        hidden: xw
      } = (0, Sw.d)();
      return !0 === xw ? null : (0, Vw.jsx)(Vw.Fragment, {
        children: dw
      })
    }
    async function Jw(ww) {
      if (!Ww.achievementClientState.setShowcase(ww)) throw new Error("The showcase request wasn't sent")
    }

    function pw(ww) {
      let {
        snapshot: dw,
        canChange: xw,
        saveShowcase: sw = (xw ? Jw : null),
        claims: Kw = (xw ? Pw : null),
        friends: ow,
        openOnKey: Ow = null,
        tabsInMenuBar: Ww = !0
      } = ww;
      const {
        t: mw
      } = (0, vw.I)(), Dw = {
        claims: Kw,
        saveShowcase: sw,
        rarities: (0, Sw.c)(),
        friends: ow
      };
      return (0, Vw.jsx)(Mw.c, {
        className: "AchievementsMenu",
        children: (0, Vw.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Vw.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Vw.jsx)(bw.e, {
              level: dw.level,
              wide: !0
            }), Kw && (0, Vw.jsx)(Hw.b, {
              snapshot: dw,
              claims: Kw,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !dw.hasRecord && (0, Vw.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: mw("achievements:noRecordYet")
            }), !xw && 0 === dw.claimable.length && dw.unclaimed.length > 0 && (0, Vw.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: mw("achievements:readOnly")
            })]
          }), (0, Vw.jsx)(Cw.d, {
            snapshot: dw,
            context: Dw,
            openOnKey: Ow,
            tabsInMenuBar: Ww
          })]
        })
      })
    }
  },
  45096: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      g: () => vw,
      k: () => ow
    });
    const sw = 5e3;
    let Kw = null;

    function ow(ww) {
      Kw = {
        key: ww,
        atMs: performance.now()
      }
    }

    function vw() {
      return Kw && performance.now() - Kw.atMs < sw ? Kw.key : null
    }

    function Ow() {
      Kw = null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);