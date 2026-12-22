export const id = 295;
export const ids = [293, 295];
export const modules = {
  44339: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      GameAchievementsPanel: () => nI,
      default: () => lI
    });
    eI(41922);
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1285),
      SI = eI(41942),
      fI = eI(44358),
      GI = eI(1438),
      uI = eI(44344),
      yI = eI(1533),
      TI = eI(1853),
      HI = eI(1771),
      vI = eI(44369),
      cI = eI(44387),
      JI = (eI(44396), eI(4335)),
      BI = eI(41934),
      hI = eI(44401),
      pI = eI(44410),
      zI = eI(44429),
      dI = eI(41964),
      CI = eI(1336);

    function wI(II) {
      let {
        view: LI,
        className: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)(), XI = (0, dI.r)(AI, LI);
      return null !== XI && (0, CI.jsx)("span", {
        className: aI()("AchievementProgressNote", eI),
        title: AI("achievements:progressLimitDetail"),
        children: XI
      })
    }
    var mI = eI(44423);

    function UI(II) {
      let {
        view: LI,
        context: eI
      } = II;
      const {
        t: AI,
        selectedLanguage: XI
      } = (0, GI.C)(), KI = null === LI.unlockedAt, SI = (0, dI.k)(AI, LI), fI = KI || LI.toClaim ? (0, dI.N)(AI, XI.code, LI.xp) : null, uI = eI.rarities.get(LI.key), TI = (0, pI.l)(AI, XI.code, LI, Date.now()), vI = null === eI.claims && LI.scope !== JI.eb ? AI("achievements:claimIn", {
        game: (0, dI.x)(AI, LI.scope)
      }) : AI("achievements:toClaimTag");
      return (0, CI.jsxs)(yI.b, {
        level: 2,
        surface: KI ? "panel" : "card",
        className: aI()("AchievementRow", (0, hI.e)(LI.difficulty), {
          Locked: KI
        }),
        children: [(0, CI.jsx)(BI.d, {
          className: "AchievementRowIcon",
          scope: LI.scope,
          id: LI.id,
          locked: KI,
          hidden: LI.hidden
        }), (0, CI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, CI.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, CI.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, dI.C)(AI, LI), LI.tier && (0, CI.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, dI.z)(AI, LI.tier),
                children: `${(0,mI.u)(LI.tier.index)}/${(0,mI.u)(LI.tier.count)}`
              })]
            }), null !== fI && (0, CI.jsx)("span", {
              className: "AchievementRowXp",
              children: fI
            }), (0, CI.jsx)(hI.d, {
              difficulty: LI.difficulty
            })]
          }), SI && (0, CI.jsx)("span", {
            className: "AchievementRowDescription",
            children: SI
          }), (0, CI.jsx)(wI, {
            view: LI
          }), (0, CI.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [LI.progress && (0, CI.jsx)(cI.b, {
              value: LI.progress.value,
              target: LI.progress.target
            }), !KI && (0, CI.jsx)("span", {
              children: AI("achievements:unlockedOn", {
                date: (0, dI.c)(XI.code, LI.unlockedAt)
              })
            }), LI.toClaim && (0, CI.jsx)("span", {
              className: "AchievementRowToClaim",
              children: vI
            }), null !== TI && (0, CI.jsx)("span", {
              children: TI
            }), uI && (0, CI.jsx)(zI.c, {
              rarity: uI
            }), null !== LI.companion && (0, CI.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, CI.jsx)(HI.d, {
                name: "user-group"
              }), AI("achievements:earnedWith", {
                name: LI.companion
              })]
            })]
          })]
        })]
      })
    }

    function sI(II) {
      let {
        secrets: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, GI.C)();
      return (0, CI.jsxs)(yI.b, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, CI.jsx)(BI.d, {
          className: "AchievementRowIcon",
          scope: LI[0].scope,
          id: LI[0].id,
          locked: !0,
          hidden: !0
        }), (0, CI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, CI.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === LI.length ? eI("achievements:secretCountOne") : eI("achievements:secretCountMany", {
              count: LI.length.toLocaleString(AI.code)
            })
          }), (0, mI.k)(LI).map((II => {
            let [LI, XI] = II;
            return (0, CI.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === XI ? eI("achievements:secretHint", {
                hint: LI
              }) : eI("achievements:secretHintShared", {
                hint: LI,
                count: XI.toLocaleString(AI.code)
              })
            }, LI)
          }))]
        })]
      })
    }
    var WI = eI(41975);
    const FI = 6;

    function lI(II) {
      var LI;
      let {
        gameNameWithVariation: eI,
        inEventPanel: AI
      } = II;
      const XI = function(II) {
          var LI;
          return null !== (LI = SI.d.getAchievementSetsForGame((0, KI.f)(II, !0))[0]) && void 0 !== LI ? LI : null
        }(eI),
        aI = (0, WI.usePlayerAchievements)(XI && {
          achScope: XI.scope
        }),
        GI = "loaded" === aI.status ? aI.response : null;
      return XI && null !== (null === GI || void 0 === GI ? void 0 : GI.achView) && (0, fI.m)(null !== (LI = null === GI || void 0 === GI ? void 0 : GI.achReleasedScopes) && void 0 !== LI ? LI : fI.e.releasedSets, XI.scope) ? (0, CI.jsx)(nI, {
        set: XI,
        response: GI,
        inEventPanel: AI
      }) : null
    }

    function nI(II) {
      let {
        set: LI,
        response: eI,
        inEventPanel: XI
      } = II;
      const {
        t: KI,
        selectedLanguage: SI
      } = (0, GI.C)(), [JI, BI] = (0, AI.useState)(!1), hI = (0, AI.useMemo)((() => function(II) {
        var LI, eI, AI, XI, aI, KI, SI, GI;
        return (0, uI.e)({
          hasRecord: null !== II,
          releasedScopes: null !== (LI = null === II || void 0 === II ? void 0 : II.achReleasedScopes) && void 0 !== LI ? LI : fI.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (eI = null === II || void 0 === II || null === (AI = II.achOwnSet) || void 0 === AI ? void 0 : AI.achUnlocks) && void 0 !== eI ? eI : {},
          claims: null !== (XI = null === II || void 0 === II || null === (aI = II.achOwnSet) || void 0 === aI ? void 0 : aI.achClaims) && void 0 !== XI ? XI : {},
          counters: null !== (KI = null === II || void 0 === II || null === (SI = II.achOwnSet) || void 0 === SI ? void 0 : SI.achCounters) && void 0 !== KI ? KI : {},
          showcase: null !== (GI = null === II || void 0 === II ? void 0 : II.achView.achShowcase) && void 0 !== GI ? GI : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(eI)), [eI]), pI = (0, mI.m)(hI, LI), zI = pI.filter((II => !II.hidden)), dI = pI.filter((II => II.hidden)), wI = (0, mI.r)(hI, LI), WI = {
        claims: null,
        saveShowcase: null,
        rarities: (0, vI.e)(),
        friends: null
      }, lI = zI.length > FI || dI.length > 0;
      return 0 === pI.length ? null : (0, CI.jsx)("section", {
        className: aI()("GameAchievementsPanel", {
          InEventPanel: XI
        }),
        children: (0, CI.jsxs)(yI.b, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, CI.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, CI.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, CI.jsx)(HI.d, {
                name: "trophy"
              }), KI("achievements:tab")]
            }), null !== eI && wI.total > 0 && (0, CI.jsx)(cI.b, {
              value: wI.unlocked,
              target: wI.total,
              compact: !0
            }), null === eI && wI.total > 0 && (0, CI.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: KI("achievements:gameToEarn", {
                count: wI.total.toLocaleString(SI.code)
              })
            })]
          }), (0, CI.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(JI ? zI : zI.slice(0, FI)).map((II => (0, CI.jsx)(UI, {
              view: II,
              context: WI
            }, II.key))), JI && dI.length > 0 && (0, CI.jsx)(sI, {
              secrets: dI
            })]
          }), lI && (0, CI.jsx)(TI.W, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              BI(!JI)
            },
            children: JI ? KI("achievements:showLess") : KI("achievements:showAll", {
              count: pI.length.toLocaleString(SI.code)
            })
          })]
        })
      })
    }
  },
  39339: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = 10
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);