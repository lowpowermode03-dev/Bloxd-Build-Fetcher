export const id = 300;
export const ids = [298, 300];
export const modules = {
  45236: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      GameAchievementsPanel: () => QD,
      default: () => HD
    });
    aD(42806);
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1366),
      vD = aD(42840),
      nD = aD(45250),
      sD = aD(1522),
      ID = aD(45242),
      uD = aD(1583),
      yD = aD(2012),
      SD = aD(1911),
      CD = aD(45263),
      FD = aD(45283),
      jD = (aD(45285), aD(5182)),
      VD = aD(42823),
      eD = aD(45292),
      bD = aD(45297),
      WD = aD(45314),
      wD = aD(42854),
      MD = aD(1435);

    function AD(DD) {
      let {
        view: ED,
        className: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), mD = (0, wD.u)(cD, ED);
      return null !== mD && (0, MD.jsx)("span", {
        className: kD()("AchievementProgressNote", aD),
        title: cD("achievements:progressLimitDetail"),
        children: mD
      })
    }
    var PD = aD(45309);

    function ND(DD) {
      let {
        view: ED,
        context: aD
      } = DD;
      const {
        t: cD,
        selectedLanguage: mD
      } = (0, sD.H)(), TD = null === ED.unlockedAt, vD = (0, wD.l)(cD, ED), nD = TD || ED.toClaim ? (0, wD.M)(cD, mD.code, ED.xp) : null, ID = aD.rarities.get(ED.key), yD = (0, bD.h)(cD, mD.code, ED, Date.now()), CD = null === aD.claims && ED.scope !== jD.db ? cD("achievements:claimIn", {
        game: (0, wD.w)(cD, ED.scope)
      }) : cD("achievements:toClaimTag");
      return (0, MD.jsxs)(uD.c, {
        level: 2,
        surface: TD ? "panel" : "card",
        className: kD()("AchievementRow", (0, eD.e)(ED.difficulty), {
          Locked: TD
        }),
        children: [(0, MD.jsx)(VD.d, {
          className: "AchievementRowIcon",
          scope: ED.scope,
          id: ED.id,
          locked: TD,
          hidden: ED.hidden
        }), (0, MD.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, MD.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, MD.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, wD.E)(cD, ED), ED.tier && (0, MD.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, wD.x)(cD, ED.tier),
                children: `${(0,PD.w)(ED.tier.index)}/${(0,PD.w)(ED.tier.count)}`
              })]
            }), null !== nD && (0, MD.jsx)("span", {
              className: "AchievementRowXp",
              children: nD
            }), (0, MD.jsx)(eD.c, {
              difficulty: ED.difficulty
            })]
          }), vD && (0, MD.jsx)("span", {
            className: "AchievementRowDescription",
            children: vD
          }), (0, MD.jsx)(AD, {
            view: ED
          }), (0, MD.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ED.progress && (0, MD.jsx)(FD.e, {
              value: ED.progress.value,
              target: ED.progress.target
            }), !TD && (0, MD.jsx)("span", {
              children: cD("achievements:unlockedOn", {
                date: (0, wD.c)(mD.code, ED.unlockedAt)
              })
            }), ED.toClaim && (0, MD.jsx)("span", {
              className: "AchievementRowToClaim",
              children: CD
            }), null !== yD && (0, MD.jsx)("span", {
              children: yD
            }), ID && (0, MD.jsx)(WD.d, {
              rarity: ID
            }), null !== ED.companion && (0, MD.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, MD.jsx)(SD.e, {
                name: "user-group"
              }), cD("achievements:earnedWith", {
                name: ED.companion
              })]
            })]
          })]
        })]
      })
    }

    function GD(DD) {
      let {
        secrets: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, sD.H)();
      return (0, MD.jsxs)(uD.c, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, MD.jsx)(VD.d, {
          className: "AchievementRowIcon",
          scope: ED[0].scope,
          id: ED[0].id,
          locked: !0,
          hidden: !0
        }), (0, MD.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, MD.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === ED.length ? aD("achievements:secretCountOne") : aD("achievements:secretCountMany", {
              count: ED.length.toLocaleString(cD.code)
            })
          }), (0, PD.l)(ED).map((DD => {
            let [ED, mD] = DD;
            return (0, MD.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === mD ? aD("achievements:secretHint", {
                hint: ED
              }) : aD("achievements:secretHintShared", {
                hint: ED,
                count: mD.toLocaleString(cD.code)
              })
            }, ED)
          }))]
        })]
      })
    }
    var tD = aD(42866);
    const KD = 6;

    function HD(DD) {
      var ED;
      let {
        gameNameWithVariation: aD,
        inEventPanel: cD
      } = DD;
      const mD = function(DD) {
          var ED;
          return null !== (ED = vD.d.getAchievementSetsForGame((0, TD.f)(DD, !0))[0]) && void 0 !== ED ? ED : null
        }(aD),
        kD = (0, tD.usePlayerAchievements)(mD && {
          achScope: mD.scope
        }),
        sD = "loaded" === kD.status ? kD.response : null;
      return mD && null !== (null === sD || void 0 === sD ? void 0 : sD.achView) && (0, nD.g)(null !== (ED = null === sD || void 0 === sD ? void 0 : sD.achReleasedScopes) && void 0 !== ED ? ED : nD.b.releasedSets, mD.scope) ? (0, MD.jsx)(QD, {
        set: mD,
        response: sD,
        inEventPanel: cD
      }) : null
    }

    function QD(DD) {
      let {
        set: ED,
        response: aD,
        inEventPanel: mD
      } = DD;
      const {
        t: TD,
        selectedLanguage: vD
      } = (0, sD.H)(), [jD, VD] = (0, cD.useState)(!1), eD = (0, cD.useMemo)((() => function(DD) {
        var ED, aD, cD, mD, kD, TD, vD, sD;
        return (0, ID.d)({
          hasRecord: null !== DD,
          releasedScopes: null !== (ED = null === DD || void 0 === DD ? void 0 : DD.achReleasedScopes) && void 0 !== ED ? ED : nD.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (aD = null === DD || void 0 === DD || null === (cD = DD.achOwnSet) || void 0 === cD ? void 0 : cD.achUnlocks) && void 0 !== aD ? aD : {},
          claims: null !== (mD = null === DD || void 0 === DD || null === (kD = DD.achOwnSet) || void 0 === kD ? void 0 : kD.achClaims) && void 0 !== mD ? mD : {},
          counters: null !== (TD = null === DD || void 0 === DD || null === (vD = DD.achOwnSet) || void 0 === vD ? void 0 : vD.achCounters) && void 0 !== TD ? TD : {},
          showcase: null !== (sD = null === DD || void 0 === DD ? void 0 : DD.achView.achShowcase) && void 0 !== sD ? sD : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(aD)), [aD]), bD = (0, PD.m)(eD, ED), WD = bD.filter((DD => !DD.hidden)), wD = bD.filter((DD => DD.hidden)), AD = (0, PD.s)(eD, ED), tD = {
        claims: null,
        saveShowcase: null,
        rarities: (0, CD.d)(),
        friends: null
      }, HD = WD.length > KD || wD.length > 0;
      return 0 === bD.length ? null : (0, MD.jsx)("section", {
        className: kD()("GameAchievementsPanel", {
          InEventPanel: mD
        }),
        children: (0, MD.jsxs)(uD.c, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, MD.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, MD.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, MD.jsx)(SD.e, {
                name: "trophy"
              }), TD("achievementsTab:name")]
            }), null !== aD && AD.total > 0 && (0, MD.jsx)(FD.e, {
              value: AD.unlocked,
              target: AD.total,
              compact: !0
            }), null === aD && AD.total > 0 && (0, MD.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: TD("achievements:gameToEarn", {
                count: AD.total.toLocaleString(vD.code)
              })
            })]
          }), (0, MD.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(jD ? WD : WD.slice(0, KD)).map((DD => (0, MD.jsx)(ND, {
              view: DD,
              context: tD
            }, DD.key))), jD && wD.length > 0 && (0, MD.jsx)(GD, {
              secrets: wD
            })]
          }), HD && (0, MD.jsx)(yD.Y, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              VD(!jD)
            },
            children: jD ? TD("achievements:showLess") : TD("achievements:showAll", {
              count: bD.length.toLocaleString(vD.code)
            })
          })]
        })
      })
    }
  },
  40229: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = 10
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);