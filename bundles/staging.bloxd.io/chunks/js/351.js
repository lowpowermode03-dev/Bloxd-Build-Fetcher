export const id = 351;
export const ids = [351];
export const modules = {
  44553: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      AchievementsMenuBody: () => Pt,
      AchievementsTabLabel: () => Xt,
      AchievementsTabShown: () => Ot,
      default: () => wt
    });
    Bt(42091);
    var kt = Bt(69),
      St = Bt(471),
      Nt = Bt(1316),
      gt = Bt(1452),
      Lt = Bt(1938),
      Yt = Bt(44427),
      Dt = Bt(44422),
      dt = Bt(44521),
      xt = Bt(44532),
      nt = Bt(44498),
      Ut = Bt(44539),
      Mt = Bt(44506),
      it = Bt(42152),
      Wt = Bt(44561),
      ft = Bt(39155),
      Kt = Bt(1338);
    const Zt = 9;

    function Xt(tt) {
      var rt, Bt;
      let {
        nameClassName: kt,
        short: St = !1
      } = tt;
      const {
        t: Nt,
        selectedLanguage: Lt
      } = (0, gt.B)(), {
        claimable: Yt
      } = (0, Dt.g)(), dt = (0, Dt.i)(), xt = (0, it.usePlayerAchievements)(dt ? null : Mt.e), nt = (0, Mt.g)("loaded" === xt.status ? xt.response : null, null), Ut = dt ? Yt.length : null !== (rt = null === (Bt = nt.snapshot) || void 0 === Bt ? void 0 : Bt.claimable.length) && void 0 !== rt ? rt : 0, Wt = Lt.code;
      return (0, Kt.jsxs)(Kt.Fragment, {
        children: [(0, Kt.jsx)("span", {
          className: kt,
          children: (0, Kt.jsx)("span", {
            children: Nt(St ? "achievements:tabShort" : "achievements:tab")
          })
        }), Ut > 0 && (0, Kt.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": Nt("achievements:toClaim", {
            count: Ut.toLocaleString(Wt)
          }),
          children: Ut > Zt ? `${Zt.toLocaleString(Wt)}+` : Ut.toLocaleString(Wt)
        })]
      })
    }
    const Qt = {
      claim: async tt => {
        if (!Yt.achievementClientState.claim(tt)) throw new Error("The claim request wasn't sent");
        (0, it.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!Yt.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, it.invalidatePlayerAchievements)()
      }
    };

    function wt() {
      const tt = (0, Dt.g)(),
        rt = !0 === tt.hidden;
      (0, kt.useEffect)((() => {
        rt && Nt.g.openPage(St.j.SETTINGS)
      }), [rt]);
      const Bt = (0, Dt.i)(),
        gt = (0, Ut.f)(),
        [Yt] = (0, kt.useState)(Wt.d);
      (0, kt.useEffect)((() => {
        (0, Lt.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Wt.b)()
      }), []);
      const dt = (0, it.usePlayerAchievements)(Bt ? null : Mt.e),
        xt = (0, Mt.g)("loaded" === dt.status ? dt.response : null, Mt.c);
      return Bt || null !== xt.snapshot ? (0, Kt.jsx)(Pt, {
        snapshot: Bt ? tt : xt.snapshot,
        canChange: Bt,
        saveShowcase: Bt ? jt : xt.saveShowcase,
        claims: Bt ? Qt : xt.claims,
        friends: gt,
        openOnKey: Yt
      }) : (0, Kt.jsx)(ht, {
        failed: "loading" !== dt.status
      })
    }

    function ht(tt) {
      let {
        failed: rt
      } = tt;
      const {
        t: Bt
      } = (0, gt.B)();
      return (0, Kt.jsx)(ft.b, {
        className: "AchievementsMenu",
        children: (0, Kt.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Kt.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: rt && (0, Kt.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Bt("achievements:loadFailed")
            })
          })
        })
      })
    }

    function Ot(tt) {
      let {
        children: rt
      } = tt;
      const {
        hidden: Bt
      } = (0, Dt.g)();
      return !0 === Bt ? null : (0, Kt.jsx)(Kt.Fragment, {
        children: rt
      })
    }
    async function jt(tt) {
      if (!Yt.achievementClientState.setShowcase(tt)) throw new Error("The showcase request wasn't sent")
    }

    function Pt(tt) {
      let {
        snapshot: rt,
        canChange: Bt,
        saveShowcase: kt = (Bt ? jt : null),
        claims: St = (Bt ? Qt : null),
        friends: Nt,
        openOnKey: Lt = null,
        tabsInMenuBar: Yt = !0
      } = tt;
      const {
        t: Ut
      } = (0, gt.B)(), Mt = {
        claims: St,
        saveShowcase: kt,
        rarities: (0, Dt.d)(),
        friends: Nt
      };
      return (0, Kt.jsx)(ft.b, {
        className: "AchievementsMenu",
        children: (0, Kt.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Kt.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Kt.jsx)(nt.b, {
              level: rt.level,
              wide: !0
            }), St && (0, Kt.jsx)(xt.e, {
              snapshot: rt,
              claims: St,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !rt.hasRecord && (0, Kt.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Ut("achievements:noRecordYet")
            }), !Bt && 0 === rt.claimable.length && rt.unclaimed.length > 0 && (0, Kt.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Ut("achievements:readOnly")
            })]
          }), (0, Kt.jsx)(dt.b, {
            snapshot: rt,
            context: Mt,
            openOnKey: Lt,
            tabsInMenuBar: Yt
          })]
        })
      })
    }
  },
  44561: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      d: () => gt,
      e: () => Nt
    });
    const kt = 5e3;
    let St = null;

    function Nt(tt) {
      St = {
        key: tt,
        atMs: performance.now()
      }
    }

    function gt() {
      return St && performance.now() - St.atMs < kt ? St.key : null
    }

    function Lt() {
      St = null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);