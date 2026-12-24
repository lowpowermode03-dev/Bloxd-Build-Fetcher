export const id = 295;
export const ids = [293, 295];
export const modules = {
  44344: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      GameAchievementsPanel: () => Vi,
      default: () => ni
    });
    Ui(42023);
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1294),
      li = Ui(42039),
      Gi = Ui(44367),
      Ii = Ui(1470),
      vi = Ui(44350),
      Si = Ui(1557),
      Pi = Ui(1939),
      Di = Ui(1845),
      Zi = Ui(44376),
      Xi = Ui(44399),
      Qi = (Ui(44408), Ui(4729)),
      zi = Ui(42034),
      Yi = Ui(44410),
      di = Ui(44418),
      si = Ui(44433),
      Oi = Ui(42056),
      ti = Ui(1366);

    function Ti(ii) {
      let {
        view: ui,
        className: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), Ri = (0, Oi.v)(ei, ui);
      return null !== Ri && (0, ti.jsx)("span", {
        className: Wi()("AchievementProgressNote", Ui),
        title: ei("achievements:progressLimitDetail"),
        children: Ri
      })
    }
    var qi = Ui(44425);

    function gi(ii) {
      let {
        view: ui,
        context: Ui
      } = ii;
      const {
        t: ei,
        selectedLanguage: Ri
      } = (0, Ii.H)(), mi = null === ui.unlockedAt, li = (0, Oi.n)(ei, ui), Gi = mi || ui.toClaim ? (0, Oi.S)(ei, Ri.code, ui.xp) : null, vi = Ui.rarities.get(ui.key), Pi = (0, di.g)(ei, Ri.code, ui, Date.now()), Zi = null === Ui.claims && ui.scope !== Qi.mb ? ei("achievements:claimIn", {
        game: (0, Oi.B)(ei, ui.scope)
      }) : ei("achievements:toClaimTag");
      return (0, ti.jsxs)(Si.e, {
        level: 2,
        surface: mi ? "panel" : "card",
        className: Wi()("AchievementRow", (0, Yi.g)(ui.difficulty), {
          Locked: mi
        }),
        children: [(0, ti.jsx)(zi.c, {
          className: "AchievementRowIcon",
          scope: ui.scope,
          id: ui.id,
          locked: mi,
          hidden: ui.hidden
        }), (0, ti.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, ti.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, ti.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Oi.I)(ei, ui), ui.tier && (0, ti.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Oi.F)(ei, ui.tier),
                children: `${(0,qi.E)(ui.tier.index)}/${(0,qi.E)(ui.tier.count)}`
              })]
            }), null !== Gi && (0, ti.jsx)("span", {
              className: "AchievementRowXp",
              children: Gi
            }), (0, ti.jsx)(Yi.e, {
              difficulty: ui.difficulty
            })]
          }), li && (0, ti.jsx)("span", {
            className: "AchievementRowDescription",
            children: li
          }), (0, ti.jsx)(Ti, {
            view: ui
          }), (0, ti.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ui.progress && (0, ti.jsx)(Xi.d, {
              value: ui.progress.value,
              target: ui.progress.target
            }), !mi && (0, ti.jsx)("span", {
              children: ei("achievements:unlockedOn", {
                date: (0, Oi.e)(Ri.code, ui.unlockedAt)
              })
            }), ui.toClaim && (0, ti.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Zi
            }), null !== Pi && (0, ti.jsx)("span", {
              children: Pi
            }), vi && (0, ti.jsx)(si.c, {
              rarity: vi
            }), null !== ui.companion && (0, ti.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, ti.jsx)(Di.e, {
                name: "user-group"
              }), ei("achievements:earnedWith", {
                name: ui.companion
              })]
            })]
          })]
        })]
      })
    }

    function ri(ii) {
      let {
        secrets: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, Ii.H)();
      return (0, ti.jsxs)(Si.e, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, ti.jsx)(zi.c, {
          className: "AchievementRowIcon",
          scope: ui[0].scope,
          id: ui[0].id,
          locked: !0,
          hidden: !0
        }), (0, ti.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, ti.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === ui.length ? Ui("achievements:secretCountOne") : Ui("achievements:secretCountMany", {
              count: ui.length.toLocaleString(ei.code)
            })
          }), (0, qi.q)(ui).map((ii => {
            let [ui, Ri] = ii;
            return (0, ti.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Ri ? Ui("achievements:secretHint", {
                hint: ui
              }) : Ui("achievements:secretHintShared", {
                hint: ui,
                count: Ri.toLocaleString(ei.code)
              })
            }, ui)
          }))]
        })]
      })
    }
    var ki = Ui(42068);
    const ji = 6;

    function ni(ii) {
      var ui;
      let {
        gameNameWithVariation: Ui,
        inEventPanel: ei
      } = ii;
      const Ri = function(ii) {
          var ui;
          return null !== (ui = li.g.getAchievementSetsForGame((0, mi.e)(ii, !0))[0]) && void 0 !== ui ? ui : null
        }(Ui),
        Wi = (0, ki.usePlayerAchievements)(Ri && {
          achScope: Ri.scope
        }),
        Ii = "loaded" === Wi.status ? Wi.response : null;
      return Ri && null !== (null === Ii || void 0 === Ii ? void 0 : Ii.achView) && (0, Gi.i)(null !== (ui = null === Ii || void 0 === Ii ? void 0 : Ii.achReleasedScopes) && void 0 !== ui ? ui : Gi.d.releasedSets, Ri.scope) ? (0, ti.jsx)(Vi, {
        set: Ri,
        response: Ii,
        inEventPanel: ei
      }) : null
    }

    function Vi(ii) {
      let {
        set: ui,
        response: Ui,
        inEventPanel: Ri
      } = ii;
      const {
        t: mi,
        selectedLanguage: li
      } = (0, Ii.H)(), [Qi, zi] = (0, ei.useState)(!1), Yi = (0, ei.useMemo)((() => function(ii) {
        var ui, Ui, ei, Ri, Wi, mi, li, Ii;
        return (0, vi.e)({
          hasRecord: null !== ii,
          releasedScopes: null !== (ui = null === ii || void 0 === ii ? void 0 : ii.achReleasedScopes) && void 0 !== ui ? ui : Gi.d.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Ui = null === ii || void 0 === ii || null === (ei = ii.achOwnSet) || void 0 === ei ? void 0 : ei.achUnlocks) && void 0 !== Ui ? Ui : {},
          claims: null !== (Ri = null === ii || void 0 === ii || null === (Wi = ii.achOwnSet) || void 0 === Wi ? void 0 : Wi.achClaims) && void 0 !== Ri ? Ri : {},
          counters: null !== (mi = null === ii || void 0 === ii || null === (li = ii.achOwnSet) || void 0 === li ? void 0 : li.achCounters) && void 0 !== mi ? mi : {},
          showcase: null !== (Ii = null === ii || void 0 === ii ? void 0 : ii.achView.achShowcase) && void 0 !== Ii ? Ii : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Ui)), [Ui]), di = (0, qi.t)(Yi, ui), si = di.filter((ii => !ii.hidden)), Oi = di.filter((ii => ii.hidden)), Ti = (0, qi.A)(Yi, ui), ki = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Zi.e)(),
        friends: null
      }, ni = si.length > ji || Oi.length > 0;
      return 0 === di.length ? null : (0, ti.jsx)("section", {
        className: Wi()("GameAchievementsPanel", {
          InEventPanel: Ri
        }),
        children: (0, ti.jsxs)(Si.e, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, ti.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, ti.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, ti.jsx)(Di.e, {
                name: "trophy"
              }), mi("achievements:tab")]
            }), null !== Ui && Ti.total > 0 && (0, ti.jsx)(Xi.d, {
              value: Ti.unlocked,
              target: Ti.total,
              compact: !0
            }), null === Ui && Ti.total > 0 && (0, ti.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: mi("achievements:gameToEarn", {
                count: Ti.total.toLocaleString(li.code)
              })
            })]
          }), (0, ti.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Qi ? si : si.slice(0, ji)).map((ii => (0, ti.jsx)(gi, {
              view: ii,
              context: ki
            }, ii.key))), Qi && Oi.length > 0 && (0, ti.jsx)(ri, {
              secrets: Oi
            })]
          }), ni && (0, ti.jsx)(Pi.U, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              zi(!Qi)
            },
            children: Qi ? mi("achievements:showLess") : mi("achievements:showAll", {
              count: di.length.toLocaleString(li.code)
            })
          })]
        })
      })
    }
  },
  39455: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = 10
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);