export const id = 295;
export const ids = [293, 295];
export const modules = {
  44481: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      GameAchievementsPanel: () => PF,
      default: () => kF
    });
    yF(42027);
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1275),
      pF = yF(42056),
      uF = yF(44499),
      HF = yF(1469),
      NF = yF(44490),
      rF = yF(1546),
      AF = yF(1936),
      CF = yF(1824),
      JF = yF(44509),
      GF = yF(44533),
      eF = (yF(44541), yF(4427)),
      bF = yF(42043),
      vF = yF(44543),
      QF = yF(44548),
      MF = yF(44568),
      wF = yF(42075),
      aF = yF(1343);

    function RF(FF) {
      let {
        view: LF,
        className: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)(), VF = (0, wF.t)(EF, LF);
      return null !== VF && (0, aF.jsx)("span", {
        className: UF()("AchievementProgressNote", yF),
        title: EF("achievements:progressLimitDetail"),
        children: VF
      })
    }
    var qF = yF(44561);

    function gF(FF) {
      let {
        view: LF,
        context: yF
      } = FF;
      const {
        t: EF,
        selectedLanguage: VF
      } = (0, HF.H)(), ZF = null === LF.unlockedAt, pF = (0, wF.l)(EF, LF), uF = ZF || LF.toClaim ? (0, wF.R)(EF, VF.code, LF.xp) : null, NF = yF.rarities.get(LF.key), AF = (0, QF.n)(EF, VF.code, LF, Date.now()), JF = null === yF.claims && LF.scope !== eF.pb ? EF("achievements:claimIn", {
        game: (0, wF.B)(EF, LF.scope)
      }) : EF("achievements:toClaimTag");
      return (0, aF.jsxs)(rF.d, {
        level: 2,
        surface: ZF ? "panel" : "card",
        className: UF()("AchievementRow", (0, vF.d)(LF.difficulty), {
          Locked: ZF
        }),
        children: [(0, aF.jsx)(bF.c, {
          className: "AchievementRowIcon",
          scope: LF.scope,
          id: LF.id,
          locked: ZF,
          hidden: LF.hidden
        }), (0, aF.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, aF.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, aF.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, wF.J)(EF, LF), LF.tier && (0, aF.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, wF.D)(EF, LF.tier),
                children: `${(0,qF.w)(LF.tier.index)}/${(0,qF.w)(LF.tier.count)}`
              })]
            }), null !== uF && (0, aF.jsx)("span", {
              className: "AchievementRowXp",
              children: uF
            }), (0, aF.jsx)(vF.b, {
              difficulty: LF.difficulty
            })]
          }), pF && (0, aF.jsx)("span", {
            className: "AchievementRowDescription",
            children: pF
          }), (0, aF.jsx)(RF, {
            view: LF
          }), (0, aF.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [LF.progress && (0, aF.jsx)(GF.b, {
              value: LF.progress.value,
              target: LF.progress.target
            }), !ZF && (0, aF.jsx)("span", {
              children: EF("achievements:unlockedOn", {
                date: (0, wF.c)(VF.code, LF.unlockedAt)
              })
            }), LF.toClaim && (0, aF.jsx)("span", {
              className: "AchievementRowToClaim",
              children: JF
            }), null !== AF && (0, aF.jsx)("span", {
              children: AF
            }), NF && (0, aF.jsx)(MF.d, {
              rarity: NF
            }), null !== LF.companion && (0, aF.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, aF.jsx)(CF.b, {
                name: "user-group"
              }), EF("achievements:earnedWith", {
                name: LF.companion
              })]
            })]
          })]
        })]
      })
    }

    function fF(FF) {
      let {
        secrets: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, HF.H)();
      return (0, aF.jsxs)(rF.d, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, aF.jsx)(bF.c, {
          className: "AchievementRowIcon",
          scope: LF[0].scope,
          id: LF[0].id,
          locked: !0,
          hidden: !0
        }), (0, aF.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, aF.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === LF.length ? yF("achievements:secretCountOne") : yF("achievements:secretCountMany", {
              count: LF.length.toLocaleString(EF.code)
            })
          }), (0, qF.k)(LF).map((FF => {
            let [LF, VF] = FF;
            return (0, aF.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === VF ? yF("achievements:secretHint", {
                hint: LF
              }) : yF("achievements:secretHintShared", {
                hint: LF,
                count: VF.toLocaleString(EF.code)
              })
            }, LF)
          }))]
        })]
      })
    }
    var tF = yF(42083);
    const XF = 6;

    function kF(FF) {
      var LF;
      let {
        gameNameWithVariation: yF,
        inEventPanel: EF
      } = FF;
      const VF = function(FF) {
          var LF;
          return null !== (LF = pF.d.getAchievementSetsForGame((0, ZF.i)(FF, !0))[0]) && void 0 !== LF ? LF : null
        }(yF),
        UF = (0, tF.usePlayerAchievements)(VF && {
          achScope: VF.scope
        }),
        HF = "loaded" === UF.status ? UF.response : null;
      return VF && null !== (null === HF || void 0 === HF ? void 0 : HF.achView) && (0, uF.j)(null !== (LF = null === HF || void 0 === HF ? void 0 : HF.achReleasedScopes) && void 0 !== LF ? LF : uF.b.releasedSets, VF.scope) ? (0, aF.jsx)(PF, {
        set: VF,
        response: HF,
        inEventPanel: EF
      }) : null
    }

    function PF(FF) {
      let {
        set: LF,
        response: yF,
        inEventPanel: VF
      } = FF;
      const {
        t: ZF,
        selectedLanguage: pF
      } = (0, HF.H)(), [eF, bF] = (0, EF.useState)(!1), vF = (0, EF.useMemo)((() => function(FF) {
        var LF, yF, EF, VF, UF, ZF, pF, HF;
        return (0, NF.e)({
          hasRecord: null !== FF,
          releasedScopes: null !== (LF = null === FF || void 0 === FF ? void 0 : FF.achReleasedScopes) && void 0 !== LF ? LF : uF.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (yF = null === FF || void 0 === FF || null === (EF = FF.achOwnSet) || void 0 === EF ? void 0 : EF.achUnlocks) && void 0 !== yF ? yF : {},
          claims: null !== (VF = null === FF || void 0 === FF || null === (UF = FF.achOwnSet) || void 0 === UF ? void 0 : UF.achClaims) && void 0 !== VF ? VF : {},
          counters: null !== (ZF = null === FF || void 0 === FF || null === (pF = FF.achOwnSet) || void 0 === pF ? void 0 : pF.achCounters) && void 0 !== ZF ? ZF : {},
          showcase: null !== (HF = null === FF || void 0 === FF ? void 0 : FF.achView.achShowcase) && void 0 !== HF ? HF : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(yF)), [yF]), QF = (0, qF.o)(vF, LF), MF = QF.filter((FF => !FF.hidden)), wF = QF.filter((FF => FF.hidden)), RF = (0, qF.v)(vF, LF), tF = {
        claims: null,
        saveShowcase: null,
        rarities: (0, JF.b)(),
        friends: null
      }, kF = MF.length > XF || wF.length > 0;
      return 0 === QF.length ? null : (0, aF.jsx)("section", {
        className: UF()("GameAchievementsPanel", {
          InEventPanel: VF
        }),
        children: (0, aF.jsxs)(rF.d, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, aF.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, aF.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, aF.jsx)(CF.b, {
                name: "trophy"
              }), ZF("achievements:tab")]
            }), null !== yF && RF.total > 0 && (0, aF.jsx)(GF.b, {
              value: RF.unlocked,
              target: RF.total,
              compact: !0
            }), null === yF && RF.total > 0 && (0, aF.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: ZF("achievements:gameToEarn", {
                count: RF.total.toLocaleString(pF.code)
              })
            })]
          }), (0, aF.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(eF ? MF : MF.slice(0, XF)).map((FF => (0, aF.jsx)(gF, {
              view: FF,
              context: tF
            }, FF.key))), eF && wF.length > 0 && (0, aF.jsx)(fF, {
              secrets: wF
            })]
          }), kF && (0, aF.jsx)(AF.R, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              bF(!eF)
            },
            children: eF ? ZF("achievements:showLess") : ZF("achievements:showAll", {
              count: QF.length.toLocaleString(pF.code)
            })
          })]
        })
      })
    }
  },
  39442: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF
    });
    const EF = 10
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);