export const id = 353;
export const ids = [353];
export const modules = {
  45020: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      AchievementsMenuBody: () => ph,
      AchievementsTabCount: () => lh,
      AchievementsTabShown: () => Qh,
      default: () => ih
    });
    Bh(42515);
    var xh = Bh(52),
      Vh = Bh(429),
      kh = Bh(1334),
      Oh = Bh(1467),
      vh = Bh(1950),
      Zh = Bh(44890),
      Rh = Bh(44888),
      nh = Bh(44978),
      oh = Bh(44996),
      Wh = Bh(44951),
      Th = Bh(45002),
      Hh = Bh(44958),
      th = Bh(42568),
      fh = Bh(45023),
      Xh = Bh(39554),
      Kh = Bh(7724),
      mh = Bh(1364);
    const wh = 9;

    function lh() {
      var hh, bh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, Oh.D)(), {
        claimable: Vh
      } = (0, Rh.d)(), kh = (0, Rh.g)(), vh = (0, th.usePlayerAchievements)(kh ? null : Hh.d), Zh = (0, Hh.g)("loaded" === vh.status ? vh.response : null, null), nh = kh ? Vh.length : null !== (hh = null === (bh = Zh.snapshot) || void 0 === bh ? void 0 : bh.claimable.length) && void 0 !== hh ? hh : 0, oh = xh.code;
      return 0 === nh ? null : (0, mh.jsx)("span", {
        className: "AchievementsTabCount",
        role: "img",
        "aria-label": Bh("achievements:toClaim", {
          count: nh.toLocaleString(oh)
        }),
        children: nh > wh ? `${wh.toLocaleString(oh)}+` : nh.toLocaleString(oh)
      })
    }
    const Ch = {
      claim: async hh => {
        if (!Zh.achievementClientState.claim(hh)) throw new Error("The claim request wasn't sent");
        (0, th.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!Zh.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, th.invalidatePlayerAchievements)()
      }
    };

    function ih() {
      const hh = (0, Rh.d)(),
        bh = !0 === hh.hidden;
      (0, xh.useEffect)((() => {
        bh && kh.f.openPage(Vh.o.SETTINGS)
      }), [bh]);
      const Bh = (0, Rh.g)(),
        Oh = (0, Th.f)(),
        [Zh] = (0, xh.useState)(fh.g);
      (0, xh.useEffect)((() => {
        (0, vh.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, fh.e)()
      }), []);
      const nh = (0, th.usePlayerAchievements)(Bh ? null : Hh.d),
        oh = (0, Hh.g)("loaded" === nh.status ? nh.response : null, Hh.b);
      return Bh || null !== oh.snapshot ? (0, mh.jsx)(ph, {
        snapshot: Bh ? hh : oh.snapshot,
        canChange: Bh,
        saveShowcase: Bh ? Lh : oh.saveShowcase,
        claims: Bh ? Ch : oh.claims,
        friends: Oh,
        openOnKey: Zh
      }) : "loading" === nh.status ? (0, mh.jsx)(Kh.c, {}) : (0, mh.jsx)(Yh, {})
    }

    function Yh() {
      const {
        t: hh
      } = (0, Oh.D)();
      return (0, mh.jsx)(Xh.d, {
        className: "AchievementsMenu",
        children: (0, mh.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, mh.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: (0, mh.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: hh("achievements:loadFailed")
            })
          })
        })
      })
    }

    function Qh(hh) {
      let {
        children: bh
      } = hh;
      const {
        hidden: Bh
      } = (0, Rh.d)();
      return !0 === Bh ? null : (0, mh.jsx)(mh.Fragment, {
        children: bh
      })
    }
    async function Lh(hh) {
      if (!Zh.achievementClientState.setShowcase(hh)) throw new Error("The showcase request wasn't sent")
    }

    function ph(hh) {
      let {
        snapshot: bh,
        canChange: Bh,
        saveShowcase: xh = (Bh ? Lh : null),
        claims: Vh = (Bh ? Ch : null),
        friends: kh,
        openOnKey: vh = null,
        tabsInMenuBar: Zh = !0
      } = hh;
      const {
        t: Th
      } = (0, Oh.D)(), Hh = {
        claims: Vh,
        saveShowcase: xh,
        rarities: (0, Rh.c)(),
        friends: kh
      };
      return (0, mh.jsx)(Xh.d, {
        className: "AchievementsMenu",
        children: (0, mh.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, mh.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, mh.jsx)(Wh.e, {
              level: bh.level,
              wide: !0
            }), Vh && (0, mh.jsx)(oh.b, {
              snapshot: bh,
              claims: Vh,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !bh.hasRecord && (0, mh.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Th("achievements:noRecordYet")
            }), !Bh && 0 === bh.claimable.length && bh.unclaimed.length > 0 && (0, mh.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Th("achievements:readOnly")
            })]
          }), (0, mh.jsx)(nh.e, {
            snapshot: bh,
            context: Hh,
            openOnKey: vh,
            tabsInMenuBar: Zh
          })]
        })
      })
    }
  },
  45023: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      g: () => Oh,
      h: () => kh
    });
    const xh = 5e3;
    let Vh = null;

    function kh(hh) {
      Vh = {
        key: hh,
        atMs: performance.now()
      }
    }

    function Oh() {
      return Vh && performance.now() - Vh.atMs < xh ? Vh.key : null
    }

    function vh() {
      Vh = null
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);