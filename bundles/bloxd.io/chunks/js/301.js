export const id = 301;
export const ids = [299, 301];
export const modules = {
  45156: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      GameAchievementsPanel: () => QC,
      default: () => ZC
    });
    zC(42790);
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1398),
      yC = zC(42808),
      kC = zC(45178),
      GC = zC(1598),
      vC = zC(45162),
      pC = zC(1644),
      nC = zC(1992),
      MC = zC(1918),
      NC = zC(45185),
      iC = zC(45206),
      tC = (zC(45210), zC(5305)),
      JC = zC(42800),
      fC = zC(45218),
      UC = zC(45223),
      SC = zC(45237),
      PC = zC(42824),
      WC = zC(1449);

    function VC(CC) {
      let {
        view: FC,
        className: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), wC = (0, PC.s)(IC, FC);
      return null !== wC && (0, WC.jsx)("span", {
        className: cC()("AchievementProgressNote", zC),
        title: IC("achievements:progressLimitDetail"),
        children: wC
      })
    }
    var aC = zC(45231);

    function HC(CC) {
      let {
        view: FC,
        context: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: wC
      } = (0, GC.D)(), gC = null === FC.unlockedAt, yC = (0, PC.j)(IC, FC), kC = gC || FC.toClaim ? (0, PC.N)(IC, wC.code, FC.xp) : null, vC = zC.rarities.get(FC.key), nC = (0, UC.l)(IC, wC.code, FC, Date.now()), NC = null === zC.claims && FC.scope !== tC.db ? IC("achievements:claimIn", {
        game: (0, PC.A)(IC, FC.scope)
      }) : IC("achievements:toClaimTag");
      return (0, WC.jsxs)(pC.d, {
        level: 2,
        surface: gC ? "panel" : "card",
        className: cC()("AchievementRow", (0, fC.d)(FC.difficulty), {
          Locked: gC
        }),
        children: [(0, WC.jsx)(JC.b, {
          className: "AchievementRowIcon",
          scope: FC.scope,
          id: FC.id,
          locked: gC,
          hidden: FC.hidden
        }), (0, WC.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, WC.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, WC.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, PC.F)(IC, FC), FC.tier && (0, WC.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, PC.B)(IC, FC.tier),
                children: `${(0,aC.F)(FC.tier.index)}/${(0,aC.F)(FC.tier.count)}`
              })]
            }), null !== kC && (0, WC.jsx)("span", {
              className: "AchievementRowXp",
              children: kC
            }), (0, WC.jsx)(fC.c, {
              difficulty: FC.difficulty
            })]
          }), yC && (0, WC.jsx)("span", {
            className: "AchievementRowDescription",
            children: yC
          }), (0, WC.jsx)(VC, {
            view: FC
          }), (0, WC.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [FC.progress && (0, WC.jsx)(iC.b, {
              value: FC.progress.value,
              target: FC.progress.target
            }), !gC && (0, WC.jsx)("span", {
              children: IC("achievements:unlockedOn", {
                date: (0, PC.e)(wC.code, FC.unlockedAt)
              })
            }), FC.toClaim && (0, WC.jsx)("span", {
              className: "AchievementRowToClaim",
              children: NC
            }), null !== nC && (0, WC.jsx)("span", {
              children: nC
            }), vC && (0, WC.jsx)(SC.e, {
              rarity: vC
            }), null !== FC.companion && (0, WC.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, WC.jsx)(MC.d, {
                name: "user-group"
              }), IC("achievements:earnedWith", {
                name: FC.companion
              })]
            })]
          })]
        })]
      })
    }

    function RC(CC) {
      let {
        secrets: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, GC.D)();
      return (0, WC.jsxs)(pC.d, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, WC.jsx)(JC.b, {
          className: "AchievementRowIcon",
          scope: FC[0].scope,
          id: FC[0].id,
          locked: !0,
          hidden: !0
        }), (0, WC.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, WC.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === FC.length ? zC("achievements:secretCountOne") : zC("achievements:secretCountMany", {
              count: FC.length.toLocaleString(IC.code)
            })
          }), (0, aC.r)(FC).map((CC => {
            let [FC, wC] = CC;
            return (0, WC.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === wC ? zC("achievements:secretHint", {
                hint: FC
              }) : zC("achievements:secretHintShared", {
                hint: FC,
                count: wC.toLocaleString(IC.code)
              })
            }, FC)
          }))]
        })]
      })
    }
    var OC = zC(42835);
    const bC = 6;

    function xC(CC) {
      var FC;
      return null !== (FC = yC.e.getAchievementSetsForGame((0, gC.c)(CC, !0))[0]) && void 0 !== FC ? FC : null
    }

    function ZC(CC) {
      var FC;
      let {
        gameNameWithVariation: zC,
        inEventPanel: IC
      } = CC;
      const wC = xC(zC),
        cC = (0, OC.usePlayerAchievements)(wC && {
          achScope: wC.scope
        }),
        gC = "loaded" === cC.status ? cC.response : null;
      return wC && null !== (null === gC || void 0 === gC ? void 0 : gC.achView) && (0, kC.i)(null !== (FC = null === gC || void 0 === gC ? void 0 : gC.achReleasedScopes) && void 0 !== FC ? FC : kC.b.releasedSets, wC.scope) ? (0, WC.jsx)(QC, {
        set: wC,
        response: gC,
        inEventPanel: IC
      }) : null
    }

    function EC(CC) {
      var FC, zC, IC, wC, cC, gC, yC, GC;
      return (0, vC.d)({
        hasRecord: null !== CC,
        releasedScopes: null !== (FC = null === CC || void 0 === CC ? void 0 : CC.achReleasedScopes) && void 0 !== FC ? FC : kC.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: null !== (zC = null === CC || void 0 === CC || null === (IC = CC.achOwnSet) || void 0 === IC ? void 0 : IC.achUnlocks) && void 0 !== zC ? zC : {},
        claims: null !== (wC = null === CC || void 0 === CC || null === (cC = CC.achOwnSet) || void 0 === cC ? void 0 : cC.achClaims) && void 0 !== wC ? wC : {},
        counters: null !== (gC = null === CC || void 0 === CC || null === (yC = CC.achOwnSet) || void 0 === yC ? void 0 : yC.achCounters) && void 0 !== gC ? gC : {},
        showcase: null !== (GC = null === CC || void 0 === CC ? void 0 : CC.achView.achShowcase) && void 0 !== GC ? GC : [],
        creatorGames: [],
        creatorSet: null,
        companions: {}
      })
    }

    function QC(CC) {
      let {
        set: FC,
        response: zC,
        inEventPanel: wC
      } = CC;
      const {
        t: gC,
        selectedLanguage: yC
      } = (0, GC.D)(), [kC, vC] = (0, IC.useState)(!1), tC = (0, IC.useMemo)((() => EC(zC)), [zC]), JC = (0, aC.t)(tC, FC), fC = JC.filter((CC => !CC.hidden)), UC = JC.filter((CC => CC.hidden)), SC = (0, aC.C)(tC, FC), PC = {
        claims: null,
        saveShowcase: null,
        rarities: (0, NC.d)(),
        friends: null
      }, VC = fC.length > bC || UC.length > 0;
      return 0 === JC.length ? null : (0, WC.jsx)("section", {
        className: cC()("GameAchievementsPanel", {
          InEventPanel: wC
        }),
        children: (0, WC.jsxs)(pC.d, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, WC.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, WC.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, WC.jsx)(MC.d, {
                name: "trophy"
              }), gC("achievementsTab:name")]
            }), null !== zC && SC.total > 0 && (0, WC.jsx)(iC.b, {
              value: SC.unlocked,
              target: SC.total,
              compact: !0
            }), null === zC && SC.total > 0 && (0, WC.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: gC("achievements:gameToEarn", {
                count: SC.total.toLocaleString(yC.code)
              })
            })]
          }), (0, WC.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(kC ? fC : fC.slice(0, bC)).map((CC => (0, WC.jsx)(HC, {
              view: CC,
              context: PC
            }, CC.key))), kC && UC.length > 0 && (0, WC.jsx)(RC, {
              secrets: UC
            })]
          }), VC && (0, WC.jsx)(nC.bb, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              vC(!kC)
            },
            children: kC ? gC("achievements:showLess") : gC("achievements:showAll", {
              count: JC.length.toLocaleString(yC.code)
            })
          })]
        })
      })
    }
  },
  40189: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    const IC = 10
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);