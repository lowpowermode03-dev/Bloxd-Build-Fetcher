export const id = 350;
export const ids = [350];
export const modules = {
  44547: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      AchievementsMenuBody: () => Ik,
      AchievementsTabLabel: () => qk,
      AchievementsTabShown: () => Lk,
      default: () => Rk
    });
    Gk(41897);
    var Qk = Gk(68),
      hk = Gk(439),
      ck = Gk(1298),
      xk = Gk(1424),
      Hk = Gk(1935),
      Jk = Gk(44422),
      dk = Gk(44413),
      Zk = Gk(44511),
      jk = Gk(44527),
      Mk = Gk(44487),
      nk = Gk(44534),
      ek = Gk(44497),
      Xk = Gk(41951),
      Uk = Gk(44551),
      gk = Gk(38941),
      lk = Gk(1322);
    const pk = 9;

    function qk(kk) {
      var mk, Gk;
      let {
        nameClassName: Qk,
        short: hk = !1
      } = kk;
      const {
        t: ck,
        selectedLanguage: Hk
      } = (0, xk.F)(), {
        claimable: Jk
      } = (0, dk.d)(), Zk = (0, dk.e)(), jk = (0, Xk.usePlayerAchievements)(Zk ? null : ek.h), Mk = (0, ek.j)("loaded" === jk.status ? jk.response : null, null), nk = Zk ? Jk.length : null !== (mk = null === (Gk = Mk.snapshot) || void 0 === Gk ? void 0 : Gk.claimable.length) && void 0 !== mk ? mk : 0, Uk = Hk.code;
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)("span", {
          className: Qk,
          children: (0, lk.jsx)("span", {
            children: ck(hk ? "achievements:tabShort" : "achievements:tab")
          })
        }), nk > 0 && (0, lk.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": ck("achievements:toClaim", {
            count: nk.toLocaleString(Uk)
          }),
          children: nk > pk ? `${pk.toLocaleString(Uk)}+` : nk.toLocaleString(Uk)
        })]
      })
    }
    const Ck = {
      claim: async kk => {
        if (!Jk.achievementClientState.claim(kk)) throw new Error("The claim request wasn't sent");
        (0, Xk.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!Jk.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Xk.invalidatePlayerAchievements)()
      }
    };

    function Rk() {
      const kk = (0, dk.d)(),
        mk = !0 === kk.hidden;
      (0, Qk.useEffect)((() => {
        mk && ck.f.openPage(hk.p.SETTINGS)
      }), [mk]);
      const Gk = (0, dk.e)(),
        xk = (0, nk.f)(),
        [Jk] = (0, Qk.useState)(Uk.i);
      (0, Qk.useEffect)((() => {
        (0, Hk.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Uk.e)()
      }), []);
      const Zk = (0, Xk.usePlayerAchievements)(Gk ? null : ek.h),
        jk = (0, ek.j)("loaded" === Zk.status ? Zk.response : null, ek.d);
      return Gk || null !== jk.snapshot ? (0, lk.jsx)(Ik, {
        snapshot: Gk ? kk : jk.snapshot,
        canChange: Gk,
        saveShowcase: Gk ? ik : jk.saveShowcase,
        claims: Gk ? Ck : jk.claims,
        friends: xk,
        openOnKey: Jk
      }) : (0, lk.jsx)(Pk, {
        failed: "loading" !== Zk.status
      })
    }

    function Pk(kk) {
      let {
        failed: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)();
      return (0, lk.jsx)(gk.d, {
        className: "AchievementsMenu",
        children: (0, lk.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, lk.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: mk && (0, lk.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Gk("achievements:loadFailed")
            })
          })
        })
      })
    }

    function Lk(kk) {
      let {
        children: mk
      } = kk;
      const {
        hidden: Gk
      } = (0, dk.d)();
      return !0 === Gk ? null : (0, lk.jsx)(lk.Fragment, {
        children: mk
      })
    }
    async function ik(kk) {
      if (!Jk.achievementClientState.setShowcase(kk)) throw new Error("The showcase request wasn't sent")
    }

    function Ik(kk) {
      let {
        snapshot: mk,
        canChange: Gk,
        saveShowcase: Qk = (Gk ? ik : null),
        claims: hk = (Gk ? Ck : null),
        friends: ck,
        openOnKey: Hk = null,
        tabsInMenuBar: Jk = !0
      } = kk;
      const {
        t: nk
      } = (0, xk.F)(), ek = {
        claims: hk,
        saveShowcase: Qk,
        rarities: (0, dk.c)(),
        friends: ck
      };
      return (0, lk.jsx)(gk.d, {
        className: "AchievementsMenu",
        children: (0, lk.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, lk.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, lk.jsx)(Mk.d, {
              level: mk.level,
              wide: !0
            }), hk && (0, lk.jsx)(jk.b, {
              snapshot: mk,
              claims: hk,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !mk.hasRecord && (0, lk.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: nk("achievements:noRecordYet")
            }), !Gk && 0 === mk.claimable.length && mk.unclaimed.length > 0 && (0, lk.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: nk("achievements:readOnly")
            })]
          }), (0, lk.jsx)(Zk.e, {
            snapshot: mk,
            context: ek,
            openOnKey: Hk,
            tabsInMenuBar: Jk
          })]
        })
      })
    }
  },
  44551: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      i: () => xk,
      m: () => ck
    });
    const Qk = 5e3;
    let hk = null;

    function ck(kk) {
      hk = {
        key: kk,
        atMs: performance.now()
      }
    }

    function xk() {
      return hk && performance.now() - hk.atMs < Qk ? hk.key : null
    }

    function Hk() {
      hk = null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);