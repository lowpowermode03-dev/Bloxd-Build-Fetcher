export const id = 301;
export const ids = [299, 301];
export const modules = {
  45392: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      GameAchievementsPanel: () => BU,
      default: () => xU
    });
    aU(43047);
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1398),
      HU = aU(43069),
      sU = aU(45409),
      hU = aU(1609),
      DU = aU(45396),
      vU = aU(1651),
      AU = aU(2018),
      nU = aU(1932),
      MU = aU(45423),
      KU = aU(45444),
      VU = (aU(45450), aU(5324)),
      bU = aU(43058),
      CU = aU(45454),
      rU = aU(45457),
      TU = aU(45470),
      fU = aU(43085),
      WU = aU(1455);

    function qU(UU) {
      let {
        view: pU,
        className: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), cU = (0, fU.w)(EU, pU);
      return null !== cU && (0, WU.jsx)("span", {
        className: XU()("AchievementProgressNote", aU),
        title: EU("achievements:progressLimitDetail"),
        children: cU
      })
    }
    var lU = aU(45465);

    function RU(UU) {
      let {
        view: pU,
        context: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: cU
      } = (0, hU.J)(), dU = null === pU.unlockedAt, HU = (0, fU.l)(EU, pU), sU = dU || pU.toClaim ? (0, fU.V)(EU, cU.code, pU.xp) : null, DU = aU.rarities.get(pU.key), AU = (0, rU.l)(EU, cU.code, pU, Date.now()), MU = null === aU.claims && pU.scope !== VU.fb ? EU("achievements:claimIn", {
        game: (0, fU.C)(EU, pU.scope)
      }) : EU("achievements:toClaimTag");
      return (0, WU.jsxs)(vU.e, {
        level: 2,
        surface: dU ? "panel" : "card",
        className: XU()("AchievementRow", (0, CU.f)(pU.difficulty), {
          Locked: dU
        }),
        children: [(0, WU.jsx)(bU.d, {
          className: "AchievementRowIcon",
          scope: pU.scope,
          id: pU.id,
          locked: dU,
          hidden: pU.hidden
        }), (0, WU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, WU.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, WU.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, fU.K)(EU, pU), pU.tier && (0, WU.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, fU.D)(EU, pU.tier),
                children: `${(0,lU.F)(pU.tier.index)}/${(0,lU.F)(pU.tier.count)}`
              })]
            }), null !== sU && (0, WU.jsx)("span", {
              className: "AchievementRowXp",
              children: sU
            }), (0, WU.jsx)(CU.d, {
              difficulty: pU.difficulty
            })]
          }), HU && (0, WU.jsx)("span", {
            className: "AchievementRowDescription",
            children: HU
          }), (0, WU.jsx)(qU, {
            view: pU
          }), (0, WU.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [pU.progress && (0, WU.jsx)(KU.d, {
              value: pU.progress.value,
              target: pU.progress.target
            }), !dU && (0, WU.jsx)("span", {
              children: EU("achievements:unlockedOn", {
                date: (0, fU.b)(cU.code, pU.unlockedAt)
              })
            }), pU.toClaim && (0, WU.jsx)("span", {
              className: "AchievementRowToClaim",
              children: MU
            }), null !== AU && (0, WU.jsx)("span", {
              children: AU
            }), DU && (0, WU.jsx)(TU.c, {
              rarity: DU
            }), null !== pU.companion && (0, WU.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, WU.jsx)(nU.d, {
                name: "user-group"
              }), EU("achievements:earnedWith", {
                name: pU.companion
              })]
            })]
          })]
        })]
      })
    }

    function FU(UU) {
      let {
        secrets: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, hU.J)();
      return (0, WU.jsxs)(vU.e, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, WU.jsx)(bU.d, {
          className: "AchievementRowIcon",
          scope: pU[0].scope,
          id: pU[0].id,
          locked: !0,
          hidden: !0
        }), (0, WU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, WU.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === pU.length ? aU("achievements:secretCountOne") : aU("achievements:secretCountMany", {
              count: pU.length.toLocaleString(EU.code)
            })
          }), (0, lU.q)(pU).map((UU => {
            let [pU, cU] = UU;
            return (0, WU.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === cU ? aU("achievements:secretHint", {
                hint: pU
              }) : aU("achievements:secretHintShared", {
                hint: pU,
                count: cU.toLocaleString(EU.code)
              })
            }, pU)
          }))]
        })]
      })
    }
    var PU = aU(43099);
    const IU = 6;

    function ZU(UU) {
      var pU;
      return null !== (pU = HU.h.getAchievementSetsForGame((0, dU.f)(UU, !0))[0]) && void 0 !== pU ? pU : null
    }

    function xU(UU) {
      var pU;
      let {
        gameNameWithVariation: aU,
        inEventPanel: EU
      } = UU;
      const cU = ZU(aU),
        XU = (0, PU.usePlayerAchievements)(cU && {
          achScope: cU.scope
        }),
        dU = "loaded" === XU.status ? XU.response : null;
      return cU && null !== (null === dU || void 0 === dU ? void 0 : dU.achView) && (0, sU.h)(null !== (pU = null === dU || void 0 === dU ? void 0 : dU.achReleasedScopes) && void 0 !== pU ? pU : sU.c.releasedSets, cU.scope) ? (0, WU.jsx)(BU, {
        set: cU,
        response: dU,
        inEventPanel: EU
      }) : null
    }

    function zU(UU) {
      var pU, aU, EU, cU, XU, dU, HU, hU;
      return (0, DU.b)({
        hasRecord: null !== UU,
        releasedScopes: null !== (pU = null === UU || void 0 === UU ? void 0 : UU.achReleasedScopes) && void 0 !== pU ? pU : sU.c.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: null !== (aU = null === UU || void 0 === UU || null === (EU = UU.achOwnSet) || void 0 === EU ? void 0 : EU.achUnlocks) && void 0 !== aU ? aU : {},
        claims: null !== (cU = null === UU || void 0 === UU || null === (XU = UU.achOwnSet) || void 0 === XU ? void 0 : XU.achClaims) && void 0 !== cU ? cU : {},
        counters: null !== (dU = null === UU || void 0 === UU || null === (HU = UU.achOwnSet) || void 0 === HU ? void 0 : HU.achCounters) && void 0 !== dU ? dU : {},
        showcase: null !== (hU = null === UU || void 0 === UU ? void 0 : UU.achView.achShowcase) && void 0 !== hU ? hU : [],
        creatorGames: [],
        creatorSet: null,
        companions: {}
      })
    }

    function BU(UU) {
      let {
        set: pU,
        response: aU,
        inEventPanel: cU
      } = UU;
      const {
        t: dU,
        selectedLanguage: HU
      } = (0, hU.J)(), [sU, DU] = (0, EU.useState)(!1), VU = (0, EU.useMemo)((() => zU(aU)), [aU]), bU = (0, lU.r)(VU, pU), CU = bU.filter((UU => !UU.hidden)), rU = bU.filter((UU => UU.hidden)), TU = (0, lU.B)(VU, pU), fU = {
        claims: null,
        saveShowcase: null,
        rarities: (0, MU.b)(),
        friends: null
      }, qU = CU.length > IU || rU.length > 0;
      return 0 === bU.length ? null : (0, WU.jsx)("section", {
        className: XU()("GameAchievementsPanel", {
          InEventPanel: cU
        }),
        children: (0, WU.jsxs)(vU.e, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, WU.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, WU.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, WU.jsx)(nU.d, {
                name: "trophy"
              }), dU("achievementsTab:name")]
            }), null !== aU && TU.total > 0 && (0, WU.jsx)(KU.d, {
              value: TU.unlocked,
              target: TU.total,
              compact: !0
            }), null === aU && TU.total > 0 && (0, WU.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: dU("achievements:gameToEarn", {
                count: TU.total.toLocaleString(HU.code)
              })
            })]
          }), (0, WU.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(sU ? CU : CU.slice(0, IU)).map((UU => (0, WU.jsx)(RU, {
              view: UU,
              context: fU
            }, UU.key))), sU && rU.length > 0 && (0, WU.jsx)(FU, {
              secrets: rU
            })]
          }), qU && (0, WU.jsx)(AU.V, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              DU(!sU)
            },
            children: sU ? dU("achievements:showLess") : dU("achievements:showAll", {
              count: bU.length.toLocaleString(HU.code)
            })
          })]
        })
      })
    }
  },
  40494: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);