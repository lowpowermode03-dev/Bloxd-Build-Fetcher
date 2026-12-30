export const id = 300;
export const ids = [298, 300];
export const modules = {
  44805: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      GameAchievementsPanel: () => Gm,
      default: () => sm
    });
    Qm(42402);
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1319),
      gm = Qm(42432),
      Ym = Qm(44819),
      cm = Qm(1469),
      Km = Qm(44807),
      ym = Qm(1523),
      em = Qm(1934),
      Fm = Qm(1835),
      bm = Qm(44831),
      Vm = Qm(44851),
      Dm = (Qm(44855), Qm(5268)),
      um = Qm(42416),
      Pm = Qm(44864),
      tm = Qm(44869),
      Jm = Qm(44890),
      Am = Qm(42456),
      Zm = Qm(1375);

    function km(mm) {
      let {
        view: xm,
        className: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), Xm = (0, Am.s)(am, xm);
      return null !== Xm && (0, Zm.jsx)("span", {
        className: Om()("AchievementProgressNote", Qm),
        title: am("achievements:progressLimitDetail"),
        children: Xm
      })
    }
    var om = Qm(44884);

    function Sm(mm) {
      let {
        view: xm,
        context: Qm
      } = mm;
      const {
        t: am,
        selectedLanguage: Xm
      } = (0, cm.A)(), nm = null === xm.unlockedAt, gm = (0, Am.n)(am, xm), Ym = nm || xm.toClaim ? (0, Am.P)(am, Xm.code, xm.xp) : null, Km = Qm.rarities.get(xm.key), em = (0, tm.i)(am, Xm.code, xm, Date.now()), bm = null === Qm.claims && xm.scope !== Dm._ ? am("achievements:claimIn", {
        game: (0, Am.y)(am, xm.scope)
      }) : am("achievements:toClaimTag");
      return (0, Zm.jsxs)(ym.e, {
        level: 2,
        surface: nm ? "panel" : "card",
        className: Om()("AchievementRow", (0, Pm.f)(xm.difficulty), {
          Locked: nm
        }),
        children: [(0, Zm.jsx)(um.e, {
          className: "AchievementRowIcon",
          scope: xm.scope,
          id: xm.id,
          locked: nm,
          hidden: xm.hidden
        }), (0, Zm.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Zm.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Zm.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Am.G)(am, xm), xm.tier && (0, Zm.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Am.C)(am, xm.tier),
                children: `${(0,om.G)(xm.tier.index)}/${(0,om.G)(xm.tier.count)}`
              })]
            }), null !== Ym && (0, Zm.jsx)("span", {
              className: "AchievementRowXp",
              children: Ym
            }), (0, Zm.jsx)(Pm.e, {
              difficulty: xm.difficulty
            })]
          }), gm && (0, Zm.jsx)("span", {
            className: "AchievementRowDescription",
            children: gm
          }), (0, Zm.jsx)(km, {
            view: xm
          }), (0, Zm.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [xm.progress && (0, Zm.jsx)(Vm.d, {
              value: xm.progress.value,
              target: xm.progress.target
            }), !nm && (0, Zm.jsx)("span", {
              children: am("achievements:unlockedOn", {
                date: (0, Am.e)(Xm.code, xm.unlockedAt)
              })
            }), xm.toClaim && (0, Zm.jsx)("span", {
              className: "AchievementRowToClaim",
              children: bm
            }), null !== em && (0, Zm.jsx)("span", {
              children: em
            }), Km && (0, Zm.jsx)(Jm.c, {
              rarity: Km
            }), null !== xm.companion && (0, Zm.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Zm.jsx)(Fm.d, {
                name: "user-group"
              }), am("achievements:earnedWith", {
                name: xm.companion
              })]
            })]
          })]
        })]
      })
    }

    function Tm(mm) {
      let {
        secrets: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, cm.A)();
      return (0, Zm.jsxs)(ym.e, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Zm.jsx)(um.e, {
          className: "AchievementRowIcon",
          scope: xm[0].scope,
          id: xm[0].id,
          locked: !0,
          hidden: !0
        }), (0, Zm.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Zm.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === xm.length ? Qm("achievements:secretCountOne") : Qm("achievements:secretCountMany", {
              count: xm.length.toLocaleString(am.code)
            })
          }), (0, om.p)(xm).map((mm => {
            let [xm, Xm] = mm;
            return (0, Zm.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Xm ? Qm("achievements:secretHint", {
                hint: xm
              }) : Qm("achievements:secretHintShared", {
                hint: xm,
                count: Xm.toLocaleString(am.code)
              })
            }, xm)
          }))]
        })]
      })
    }
    var rm = Qm(42472);
    const dm = 6;

    function sm(mm) {
      var xm;
      let {
        gameNameWithVariation: Qm,
        inEventPanel: am
      } = mm;
      const Xm = function(mm) {
          var xm;
          return null !== (xm = gm.f.getAchievementSetsForGame((0, nm.h)(mm, !0))[0]) && void 0 !== xm ? xm : null
        }(Qm),
        Om = (0, rm.usePlayerAchievements)(Xm && {
          achScope: Xm.scope
        }),
        cm = "loaded" === Om.status ? Om.response : null;
      return Xm && null !== (null === cm || void 0 === cm ? void 0 : cm.achView) && (0, Ym.j)(null !== (xm = null === cm || void 0 === cm ? void 0 : cm.achReleasedScopes) && void 0 !== xm ? xm : Ym.d.releasedSets, Xm.scope) ? (0, Zm.jsx)(Gm, {
        set: Xm,
        response: cm,
        inEventPanel: am
      }) : null
    }

    function Gm(mm) {
      let {
        set: xm,
        response: Qm,
        inEventPanel: Xm
      } = mm;
      const {
        t: nm,
        selectedLanguage: gm
      } = (0, cm.A)(), [Dm, um] = (0, am.useState)(!1), Pm = (0, am.useMemo)((() => function(mm) {
        var xm, Qm, am, Xm, Om, nm, gm, cm;
        return (0, Km.c)({
          hasRecord: null !== mm,
          releasedScopes: null !== (xm = null === mm || void 0 === mm ? void 0 : mm.achReleasedScopes) && void 0 !== xm ? xm : Ym.d.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Qm = null === mm || void 0 === mm || null === (am = mm.achOwnSet) || void 0 === am ? void 0 : am.achUnlocks) && void 0 !== Qm ? Qm : {},
          claims: null !== (Xm = null === mm || void 0 === mm || null === (Om = mm.achOwnSet) || void 0 === Om ? void 0 : Om.achClaims) && void 0 !== Xm ? Xm : {},
          counters: null !== (nm = null === mm || void 0 === mm || null === (gm = mm.achOwnSet) || void 0 === gm ? void 0 : gm.achCounters) && void 0 !== nm ? nm : {},
          showcase: null !== (cm = null === mm || void 0 === mm ? void 0 : mm.achView.achShowcase) && void 0 !== cm ? cm : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Qm)), [Qm]), tm = (0, om.s)(Pm, xm), Jm = tm.filter((mm => !mm.hidden)), Am = tm.filter((mm => mm.hidden)), km = (0, om.C)(Pm, xm), rm = {
        claims: null,
        saveShowcase: null,
        rarities: (0, bm.c)(),
        friends: null
      }, sm = Jm.length > dm || Am.length > 0;
      return 0 === tm.length ? null : (0, Zm.jsx)("section", {
        className: Om()("GameAchievementsPanel", {
          InEventPanel: Xm
        }),
        children: (0, Zm.jsxs)(ym.e, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Zm.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Zm.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Zm.jsx)(Fm.d, {
                name: "trophy"
              }), nm("achievementsTab:name")]
            }), null !== Qm && km.total > 0 && (0, Zm.jsx)(Vm.d, {
              value: km.unlocked,
              target: km.total,
              compact: !0
            }), null === Qm && km.total > 0 && (0, Zm.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: nm("achievements:gameToEarn", {
                count: km.total.toLocaleString(gm.code)
              })
            })]
          }), (0, Zm.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Dm ? Jm : Jm.slice(0, dm)).map((mm => (0, Zm.jsx)(Sm, {
              view: mm,
              context: rm
            }, mm.key))), Dm && Am.length > 0 && (0, Zm.jsx)(Tm, {
              secrets: Am
            })]
          }), sm && (0, Zm.jsx)(em._, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              um(!Dm)
            },
            children: Dm ? nm("achievements:showLess") : nm("achievements:showAll", {
              count: tm.length.toLocaleString(gm.code)
            })
          })]
        })
      })
    }
  },
  39912: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = 10
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);