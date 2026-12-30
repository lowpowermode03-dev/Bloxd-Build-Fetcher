export const id = 298;
export const ids = [296, 298];
export const modules = {
  45196: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      GameAchievementsPanel: () => Cm,
      default: () => Zm
    });
    Um(42846);
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1299),
      Bm = Um(42873),
      Pm = Um(45215),
      Lm = Um(1471),
      Fm = Um(45204),
      hm = Um(1544),
      bm = Um(1946),
      am = Um(1844),
      km = Um(45229),
      Rm = Um(45258),
      lm = (Um(45264), Um(5132)),
      Im = Um(42858),
      Nm = Um(45273),
      sm = Um(45276),
      pm = Um(45295),
      Mm = Um(42888),
      Km = Um(1361);

    function Qm(mm) {
      let {
        view: Hm,
        className: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), xm = (0, Mm.t)(dm, Hm);
      return null !== xm && (0, Km.jsx)("span", {
        className: Am()("AchievementProgressNote", Um),
        title: dm("achievements:progressLimitDetail"),
        children: xm
      })
    }
    var qm = Um(45289);

    function cm(mm) {
      let {
        view: Hm,
        context: Um
      } = mm;
      const {
        t: dm,
        selectedLanguage: xm
      } = (0, Lm.I)(), Dm = null === Hm.unlockedAt, Bm = (0, Mm.k)(dm, Hm), Pm = Dm || Hm.toClaim ? (0, Mm.Q)(dm, xm.code, Hm.xp) : null, Fm = Um.rarities.get(Hm.key), bm = (0, sm.k)(dm, xm.code, Hm, Date.now()), km = null === Um.claims && Hm.scope !== lm.cb ? dm("achievements:claimIn", {
        game: (0, Mm.A)(dm, Hm.scope)
      }) : dm("achievements:toClaimTag");
      return (0, Km.jsxs)(hm.d, {
        level: 2,
        surface: Dm ? "panel" : "card",
        className: Am()("AchievementRow", (0, Nm.e)(Hm.difficulty), {
          Locked: Dm
        }),
        children: [(0, Km.jsx)(Im.d, {
          className: "AchievementRowIcon",
          scope: Hm.scope,
          id: Hm.id,
          locked: Dm,
          hidden: Hm.hidden
        }), (0, Km.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Km.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Km.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Mm.D)(dm, Hm), Hm.tier && (0, Km.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Mm.B)(dm, Hm.tier),
                children: `${(0,qm.J)(Hm.tier.index)}/${(0,qm.J)(Hm.tier.count)}`
              })]
            }), null !== Pm && (0, Km.jsx)("span", {
              className: "AchievementRowXp",
              children: Pm
            }), (0, Km.jsx)(Nm.c, {
              difficulty: Hm.difficulty
            })]
          }), Bm && (0, Km.jsx)("span", {
            className: "AchievementRowDescription",
            children: Bm
          }), (0, Km.jsx)(Qm, {
            view: Hm
          }), (0, Km.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Hm.progress && (0, Km.jsx)(Rm.d, {
              value: Hm.progress.value,
              target: Hm.progress.target
            }), !Dm && (0, Km.jsx)("span", {
              children: dm("achievements:unlockedOn", {
                date: (0, Mm.d)(xm.code, Hm.unlockedAt)
              })
            }), Hm.toClaim && (0, Km.jsx)("span", {
              className: "AchievementRowToClaim",
              children: km
            }), null !== bm && (0, Km.jsx)("span", {
              children: bm
            }), Fm && (0, Km.jsx)(pm.b, {
              rarity: Fm
            }), null !== Hm.companion && (0, Km.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Km.jsx)(am.d, {
                name: "user-group"
              }), dm("achievements:earnedWith", {
                name: Hm.companion
              })]
            })]
          })]
        })]
      })
    }

    function Xm(mm) {
      let {
        secrets: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Lm.I)();
      return (0, Km.jsxs)(hm.d, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Km.jsx)(Im.d, {
          className: "AchievementRowIcon",
          scope: Hm[0].scope,
          id: Hm[0].id,
          locked: !0,
          hidden: !0
        }), (0, Km.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Km.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === Hm.length ? Um("achievements:secretCountOne") : Um("achievements:secretCountMany", {
              count: Hm.length.toLocaleString(dm.code)
            })
          }), (0, qm.t)(Hm).map((mm => {
            let [Hm, xm] = mm;
            return (0, Km.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === xm ? Um("achievements:secretHint", {
                hint: Hm
              }) : Um("achievements:secretHintShared", {
                hint: Hm,
                count: xm.toLocaleString(dm.code)
              })
            }, Hm)
          }))]
        })]
      })
    }
    var tm = Um(42899);
    const jm = 6;

    function Zm(mm) {
      var Hm;
      let {
        gameNameWithVariation: Um,
        inEventPanel: dm
      } = mm;
      const xm = function(mm) {
          var Hm;
          return null !== (Hm = Bm.i.getAchievementSetsForGame((0, Dm.i)(mm, !0))[0]) && void 0 !== Hm ? Hm : null
        }(Um),
        Am = (0, tm.usePlayerAchievements)(xm && {
          achScope: xm.scope
        }),
        Lm = "loaded" === Am.status ? Am.response : null;
      return xm && null !== (null === Lm || void 0 === Lm ? void 0 : Lm.achView) && (0, Pm.h)(null !== (Hm = null === Lm || void 0 === Lm ? void 0 : Lm.achReleasedScopes) && void 0 !== Hm ? Hm : Pm.c.releasedSets, xm.scope) ? (0, Km.jsx)(Cm, {
        set: xm,
        response: Lm,
        inEventPanel: dm
      }) : null
    }

    function Cm(mm) {
      let {
        set: Hm,
        response: Um,
        inEventPanel: xm
      } = mm;
      const {
        t: Dm,
        selectedLanguage: Bm
      } = (0, Lm.I)(), [lm, Im] = (0, dm.useState)(!1), Nm = (0, dm.useMemo)((() => function(mm) {
        var Hm, Um, dm, xm, Am, Dm, Bm, Lm;
        return (0, Fm.d)({
          hasRecord: null !== mm,
          releasedScopes: null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.achReleasedScopes) && void 0 !== Hm ? Hm : Pm.c.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Um = null === mm || void 0 === mm || null === (dm = mm.achOwnSet) || void 0 === dm ? void 0 : dm.achUnlocks) && void 0 !== Um ? Um : {},
          claims: null !== (xm = null === mm || void 0 === mm || null === (Am = mm.achOwnSet) || void 0 === Am ? void 0 : Am.achClaims) && void 0 !== xm ? xm : {},
          counters: null !== (Dm = null === mm || void 0 === mm || null === (Bm = mm.achOwnSet) || void 0 === Bm ? void 0 : Bm.achCounters) && void 0 !== Dm ? Dm : {},
          showcase: null !== (Lm = null === mm || void 0 === mm ? void 0 : mm.achView.achShowcase) && void 0 !== Lm ? Lm : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Um)), [Um]), sm = (0, qm.x)(Nm, Hm), pm = sm.filter((mm => !mm.hidden)), Mm = sm.filter((mm => mm.hidden)), Qm = (0, qm.I)(Nm, Hm), tm = {
        claims: null,
        saveShowcase: null,
        rarities: (0, km.e)(),
        friends: null
      }, Zm = pm.length > jm || Mm.length > 0;
      return 0 === sm.length ? null : (0, Km.jsx)("section", {
        className: Am()("GameAchievementsPanel", {
          InEventPanel: xm
        }),
        children: (0, Km.jsxs)(hm.d, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Km.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Km.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Km.jsx)(am.d, {
                name: "trophy"
              }), Dm("achievementsTab:name")]
            }), null !== Um && Qm.total > 0 && (0, Km.jsx)(Rm.d, {
              value: Qm.unlocked,
              target: Qm.total,
              compact: !0
            }), null === Um && Qm.total > 0 && (0, Km.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Dm("achievements:gameToEarn", {
                count: Qm.total.toLocaleString(Bm.code)
              })
            })]
          }), (0, Km.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(lm ? pm : pm.slice(0, jm)).map((mm => (0, Km.jsx)(cm, {
              view: mm,
              context: tm
            }, mm.key))), lm && Mm.length > 0 && (0, Km.jsx)(Xm, {
              secrets: Mm
            })]
          }), Zm && (0, Km.jsx)(bm.X, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Im(!lm)
            },
            children: lm ? Dm("achievements:showLess") : Dm("achievements:showAll", {
              count: sm.length.toLocaleString(Bm.code)
            })
          })]
        })
      })
    }
  },
  40201: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = 10
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);