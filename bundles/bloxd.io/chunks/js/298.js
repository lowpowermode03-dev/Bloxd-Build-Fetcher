export const id = 298;
export const ids = [296, 298];
export const modules = {
  44884: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      GameAchievementsPanel: () => DK,
      default: () => CK
    });
    iK(42496);
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1309),
      VK = iK(42516),
      rK = iK(44901),
      QK = iK(1496),
      WK = iK(44889),
      UK = iK(1574),
      vK = iK(1974),
      sK = iK(1884),
      jK = iK(44911),
      tK = iK(44932),
      RK = (iK(44935), iK(5213)),
      cK = iK(42506),
      PK = iK(44942),
      uK = iK(44950),
      YK = iK(44962),
      qK = iK(42540),
      gK = iK(1368);

    function IK(KK) {
      let {
        view: wK,
        className: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), aK = (0, qK.r)(pK, wK);
      return null !== aK && (0, gK.jsx)("span", {
        className: AK()("AchievementProgressNote", iK),
        title: pK("achievements:progressLimitDetail"),
        children: aK
      })
    }
    var LK = iK(44958);

    function HK(KK) {
      let {
        view: wK,
        context: iK
      } = KK;
      const {
        t: pK,
        selectedLanguage: aK
      } = (0, QK.C)(), XK = null === wK.unlockedAt, VK = (0, qK.j)(pK, wK), rK = XK || wK.toClaim ? (0, qK.P)(pK, aK.code, wK.xp) : null, WK = iK.rarities.get(wK.key), vK = (0, uK.i)(pK, aK.code, wK, Date.now()), jK = null === iK.claims && wK.scope !== RK.V ? pK("achievements:claimIn", {
        game: (0, qK.w)(pK, wK.scope)
      }) : pK("achievements:toClaimTag");
      return (0, gK.jsxs)(UK.d, {
        level: 2,
        surface: XK ? "panel" : "card",
        className: AK()("AchievementRow", (0, PK.e)(wK.difficulty), {
          Locked: XK
        }),
        children: [(0, gK.jsx)(cK.d, {
          className: "AchievementRowIcon",
          scope: wK.scope,
          id: wK.id,
          locked: XK,
          hidden: wK.hidden
        }), (0, gK.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, gK.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, gK.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, qK.F)(pK, wK), wK.tier && (0, gK.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, qK.y)(pK, wK.tier),
                children: `${(0,LK.B)(wK.tier.index)}/${(0,LK.B)(wK.tier.count)}`
              })]
            }), null !== rK && (0, gK.jsx)("span", {
              className: "AchievementRowXp",
              children: rK
            }), (0, gK.jsx)(PK.d, {
              difficulty: wK.difficulty
            })]
          }), VK && (0, gK.jsx)("span", {
            className: "AchievementRowDescription",
            children: VK
          }), (0, gK.jsx)(IK, {
            view: wK
          }), (0, gK.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [wK.progress && (0, gK.jsx)(tK.b, {
              value: wK.progress.value,
              target: wK.progress.target
            }), !XK && (0, gK.jsx)("span", {
              children: pK("achievements:unlockedOn", {
                date: (0, qK.c)(aK.code, wK.unlockedAt)
              })
            }), wK.toClaim && (0, gK.jsx)("span", {
              className: "AchievementRowToClaim",
              children: jK
            }), null !== vK && (0, gK.jsx)("span", {
              children: vK
            }), WK && (0, gK.jsx)(YK.c, {
              rarity: WK
            }), null !== wK.companion && (0, gK.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, gK.jsx)(sK.b, {
                name: "user-group"
              }), pK("achievements:earnedWith", {
                name: wK.companion
              })]
            })]
          })]
        })]
      })
    }

    function hK(KK) {
      let {
        secrets: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, QK.C)();
      return (0, gK.jsxs)(UK.d, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, gK.jsx)(cK.d, {
          className: "AchievementRowIcon",
          scope: wK[0].scope,
          id: wK[0].id,
          locked: !0,
          hidden: !0
        }), (0, gK.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, gK.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === wK.length ? iK("achievements:secretCountOne") : iK("achievements:secretCountMany", {
              count: wK.length.toLocaleString(pK.code)
            })
          }), (0, LK.n)(wK).map((KK => {
            let [wK, aK] = KK;
            return (0, gK.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === aK ? iK("achievements:secretHint", {
                hint: wK
              }) : iK("achievements:secretHintShared", {
                hint: wK,
                count: aK.toLocaleString(pK.code)
              })
            }, wK)
          }))]
        })]
      })
    }
    var NK = iK(42552);
    const bK = 6;

    function CK(KK) {
      var wK;
      let {
        gameNameWithVariation: iK,
        inEventPanel: pK
      } = KK;
      const aK = function(KK) {
          var wK;
          return null !== (wK = VK.e.getAchievementSetsForGame((0, XK.d)(KK, !0))[0]) && void 0 !== wK ? wK : null
        }(iK),
        AK = (0, NK.usePlayerAchievements)(aK && {
          achScope: aK.scope
        }),
        QK = "loaded" === AK.status ? AK.response : null;
      return aK && null !== (null === QK || void 0 === QK ? void 0 : QK.achView) && (0, rK.h)(null !== (wK = null === QK || void 0 === QK ? void 0 : QK.achReleasedScopes) && void 0 !== wK ? wK : rK.b.releasedSets, aK.scope) ? (0, gK.jsx)(DK, {
        set: aK,
        response: QK,
        inEventPanel: pK
      }) : null
    }

    function DK(KK) {
      let {
        set: wK,
        response: iK,
        inEventPanel: aK
      } = KK;
      const {
        t: XK,
        selectedLanguage: VK
      } = (0, QK.C)(), [RK, cK] = (0, pK.useState)(!1), PK = (0, pK.useMemo)((() => function(KK) {
        var wK, iK, pK, aK, AK, XK, VK, QK;
        return (0, WK.d)({
          hasRecord: null !== KK,
          releasedScopes: null !== (wK = null === KK || void 0 === KK ? void 0 : KK.achReleasedScopes) && void 0 !== wK ? wK : rK.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (iK = null === KK || void 0 === KK || null === (pK = KK.achOwnSet) || void 0 === pK ? void 0 : pK.achUnlocks) && void 0 !== iK ? iK : {},
          claims: null !== (aK = null === KK || void 0 === KK || null === (AK = KK.achOwnSet) || void 0 === AK ? void 0 : AK.achClaims) && void 0 !== aK ? aK : {},
          counters: null !== (XK = null === KK || void 0 === KK || null === (VK = KK.achOwnSet) || void 0 === VK ? void 0 : VK.achCounters) && void 0 !== XK ? XK : {},
          showcase: null !== (QK = null === KK || void 0 === KK ? void 0 : KK.achView.achShowcase) && void 0 !== QK ? QK : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(iK)), [iK]), uK = (0, LK.q)(PK, wK), YK = uK.filter((KK => !KK.hidden)), qK = uK.filter((KK => KK.hidden)), IK = (0, LK.y)(PK, wK), NK = {
        claims: null,
        saveShowcase: null,
        rarities: (0, jK.b)(),
        friends: null
      }, CK = YK.length > bK || qK.length > 0;
      return 0 === uK.length ? null : (0, gK.jsx)("section", {
        className: AK()("GameAchievementsPanel", {
          InEventPanel: aK
        }),
        children: (0, gK.jsxs)(UK.d, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, gK.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, gK.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, gK.jsx)(sK.b, {
                name: "trophy"
              }), XK("achievementsTab:name")]
            }), null !== iK && IK.total > 0 && (0, gK.jsx)(tK.b, {
              value: IK.unlocked,
              target: IK.total,
              compact: !0
            }), null === iK && IK.total > 0 && (0, gK.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: XK("achievements:gameToEarn", {
                count: IK.total.toLocaleString(VK.code)
              })
            })]
          }), (0, gK.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(RK ? YK : YK.slice(0, bK)).map((KK => (0, gK.jsx)(HK, {
              view: KK,
              context: NK
            }, KK.key))), RK && qK.length > 0 && (0, gK.jsx)(hK, {
              secrets: qK
            })]
          }), CK && (0, gK.jsx)(vK._, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              cK(!RK)
            },
            children: RK ? XK("achievements:showLess") : XK("achievements:showAll", {
              count: uK.length.toLocaleString(VK.code)
            })
          })]
        })
      })
    }
  },
  39971: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = 10
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);