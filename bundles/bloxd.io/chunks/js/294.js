export const id = 294;
export const ids = [292, 294];
export const modules = {
  44367: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      GameAchievementsPanel: () => mV,
      default: () => BV
    });
    FV(41924);
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1387),
      KV = FV(41940),
      yV = FV(44388),
      IV = FV(1565),
      dV = FV(44374),
      XV = FV(1649),
      MV = FV(1979),
      LV = FV(1897),
      jV = FV(44403),
      RV = FV(44435),
      eV = (FV(44444), FV(4500)),
      gV = FV(41933),
      YV = FV(44450),
      wV = FV(44455),
      oV = FV(44465),
      OV = FV(41961),
      tV = FV(1444);

    function qV(VV) {
      let {
        view: GV,
        className: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), iV = (0, OV.r)(kV, GV);
      return null !== iV && (0, tV.jsx)("span", {
        className: lV()("AchievementProgressNote", FV),
        title: kV("achievements:progressLimitDetail"),
        children: iV
      })
    }
    var AV = FV(44462);

    function TV(VV) {
      let {
        view: GV,
        context: FV
      } = VV;
      const {
        t: kV,
        selectedLanguage: iV
      } = (0, IV.D)(), fV = null === GV.unlockedAt, KV = (0, OV.l)(kV, GV), yV = fV || GV.toClaim ? (0, OV.I)(kV, iV.code, GV.xp) : null, dV = FV.rarities.get(GV.key), MV = (0, wV.i)(kV, iV.code, GV, Date.now()), jV = null === FV.claims && GV.scope !== eV.V ? kV("achievements:claimIn", {
        game: (0, OV.t)(kV, GV.scope)
      }) : kV("achievements:toClaimTag");
      return (0, tV.jsxs)(XV.e, {
        level: 2,
        surface: fV ? "panel" : "card",
        className: lV()("AchievementRow", (0, YV.h)(GV.difficulty), {
          Locked: fV
        }),
        children: [(0, tV.jsx)(gV.d, {
          className: "AchievementRowIcon",
          scope: GV.scope,
          id: GV.id,
          locked: fV,
          hidden: GV.hidden
        }), (0, tV.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, tV.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, tV.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, OV.x)(kV, GV), GV.tier && (0, tV.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, OV.v)(kV, GV.tier),
                children: `${(0,AV.y)(GV.tier.index)}/${(0,AV.y)(GV.tier.count)}`
              })]
            }), null !== yV && (0, tV.jsx)("span", {
              className: "AchievementRowXp",
              children: yV
            }), (0, tV.jsx)(YV.d, {
              difficulty: GV.difficulty
            })]
          }), KV && (0, tV.jsx)("span", {
            className: "AchievementRowDescription",
            children: KV
          }), (0, tV.jsx)(qV, {
            view: GV
          }), (0, tV.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [GV.progress && (0, tV.jsx)(RV.e, {
              value: GV.progress.value,
              target: GV.progress.target
            }), !fV && (0, tV.jsx)("span", {
              children: kV("achievements:unlockedOn", {
                date: (0, OV.e)(iV.code, GV.unlockedAt)
              })
            }), GV.toClaim && (0, tV.jsx)("span", {
              className: "AchievementRowToClaim",
              children: jV
            }), null !== MV && (0, tV.jsx)("span", {
              children: MV
            }), dV && (0, tV.jsx)(oV.b, {
              rarity: dV
            }), null !== GV.companion && (0, tV.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, tV.jsx)(LV.e, {
                name: "user-group"
              }), kV("achievements:earnedWith", {
                name: GV.companion
              })]
            })]
          })]
        })]
      })
    }

    function cV(VV) {
      let {
        secrets: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, IV.D)();
      return (0, tV.jsxs)(XV.e, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, tV.jsx)(gV.d, {
          className: "AchievementRowIcon",
          scope: GV[0].scope,
          id: GV[0].id,
          locked: !0,
          hidden: !0
        }), (0, tV.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, tV.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === GV.length ? FV("achievements:secretCountOne") : FV("achievements:secretCountMany", {
              count: GV.length.toLocaleString(kV.code)
            })
          }), (0, AV.n)(GV).map((VV => {
            let [GV, iV] = VV;
            return (0, tV.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === iV ? FV("achievements:secretHint", {
                hint: GV
              }) : FV("achievements:secretHintShared", {
                hint: GV,
                count: iV.toLocaleString(kV.code)
              })
            }, GV)
          }))]
        })]
      })
    }
    var pV = FV(41979);
    const aV = 6;

    function BV(VV) {
      var GV;
      let {
        gameNameWithVariation: FV,
        inEventPanel: kV
      } = VV;
      const iV = function(VV) {
          var GV;
          return null !== (GV = KV.e.getAchievementSetsForGame((0, fV.f)(VV, !0))[0]) && void 0 !== GV ? GV : null
        }(FV),
        lV = (0, pV.usePlayerAchievements)(iV && {
          achScope: iV.scope
        }),
        IV = "loaded" === lV.status ? lV.response : null;
      return iV && null !== (null === IV || void 0 === IV ? void 0 : IV.achView) && (0, yV.g)(null !== (GV = null === IV || void 0 === IV ? void 0 : IV.achReleasedScopes) && void 0 !== GV ? GV : yV.b.releasedSets, iV.scope) ? (0, tV.jsx)(mV, {
        set: iV,
        response: IV,
        inEventPanel: kV
      }) : null
    }

    function mV(VV) {
      let {
        set: GV,
        response: FV,
        inEventPanel: iV
      } = VV;
      const {
        t: fV,
        selectedLanguage: KV
      } = (0, IV.D)(), [eV, gV] = (0, kV.useState)(!1), YV = (0, kV.useMemo)((() => function(VV) {
        var GV, FV, kV, iV, lV, fV, KV, IV;
        return (0, dV.b)({
          hasRecord: null !== VV,
          releasedScopes: null !== (GV = null === VV || void 0 === VV ? void 0 : VV.achReleasedScopes) && void 0 !== GV ? GV : yV.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (FV = null === VV || void 0 === VV || null === (kV = VV.achOwnSet) || void 0 === kV ? void 0 : kV.achUnlocks) && void 0 !== FV ? FV : {},
          claims: null !== (iV = null === VV || void 0 === VV || null === (lV = VV.achOwnSet) || void 0 === lV ? void 0 : lV.achClaims) && void 0 !== iV ? iV : {},
          counters: null !== (fV = null === VV || void 0 === VV || null === (KV = VV.achOwnSet) || void 0 === KV ? void 0 : KV.achCounters) && void 0 !== fV ? fV : {},
          showcase: null !== (IV = null === VV || void 0 === VV ? void 0 : VV.achView.achShowcase) && void 0 !== IV ? IV : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(FV)), [FV]), wV = (0, AV.r)(YV, GV), oV = wV.filter((VV => !VV.hidden)), OV = wV.filter((VV => VV.hidden)), qV = (0, AV.x)(YV, GV), pV = {
        claims: null,
        saveShowcase: null,
        rarities: (0, jV.c)(),
        friends: null
      }, BV = oV.length > aV || OV.length > 0;
      return 0 === wV.length ? null : (0, tV.jsx)("section", {
        className: lV()("GameAchievementsPanel", {
          InEventPanel: iV
        }),
        children: (0, tV.jsxs)(XV.e, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, tV.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, tV.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, tV.jsx)(LV.e, {
                name: "trophy"
              }), fV("achievements:tab")]
            }), null !== FV && qV.total > 0 && (0, tV.jsx)(RV.e, {
              value: qV.unlocked,
              target: qV.total,
              compact: !0
            }), null === FV && qV.total > 0 && (0, tV.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: fV("achievements:gameToEarn", {
                count: qV.total.toLocaleString(KV.code)
              })
            })]
          }), (0, tV.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(eV ? oV : oV.slice(0, aV)).map((VV => (0, tV.jsx)(TV, {
              view: VV,
              context: pV
            }, VV.key))), eV && OV.length > 0 && (0, tV.jsx)(cV, {
              secrets: OV
            })]
          }), BV && (0, tV.jsx)(MV.W, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              gV(!eV)
            },
            children: eV ? fV("achievements:showLess") : fV("achievements:showAll", {
              count: wV.length.toLocaleString(KV.code)
            })
          })]
        })
      })
    }
  },
  39427: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = 10
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);