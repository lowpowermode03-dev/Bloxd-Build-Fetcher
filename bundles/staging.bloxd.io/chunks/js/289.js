export const id = 289;
export const ids = [287, 289];
export const modules = {
  43940: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      GameAchievementsPanel: () => sE,
      default: () => iE
    });
    XE(41524);
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1362),
      UE = XE(41542),
      DE = XE(43962),
      qE = XE(1530),
      CE = XE(43949),
      IE = XE(1607),
      cE = XE(1991),
      LE = XE(1897),
      ME = XE(43976),
      eE = XE(44002),
      AE = (XE(44007), XE(4444)),
      PE = XE(41536),
      oE = XE(44011),
      JE = XE(44017),
      TE = XE(44034),
      yE = XE(41565),
      bE = XE(1412);

    function HE(EE) {
      let {
        view: mE,
        className: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)(), OE = (0, yE.r)(uE, mE);
      return null !== OE && (0, bE.jsx)("span", {
        className: pE()("AchievementProgressNote", XE),
        title: uE("achievements:progressLimitDetail"),
        children: OE
      })
    }
    var hE = XE(44028);

    function jE(EE) {
      let {
        view: mE,
        context: XE
      } = EE;
      const {
        t: uE,
        selectedLanguage: OE
      } = (0, qE.F)(), lE = null === mE.unlockedAt, UE = (0, yE.k)(uE, mE), DE = lE || mE.toClaim ? (0, yE.S)(uE, OE.code, mE.xp) : null, CE = XE.rarities.get(mE.key), cE = (0, JE.h)(uE, OE.code, mE, Date.now()), ME = null === XE.claims && mE.scope !== AE.bb ? uE("achievements:claimIn", {
        game: (0, yE.w)(uE, mE.scope)
      }) : uE("achievements:toClaimTag");
      return (0, bE.jsxs)(IE.e, {
        level: 2,
        surface: lE ? "panel" : "card",
        className: pE()("AchievementRow", (0, oE.g)(mE.difficulty), {
          Locked: lE
        }),
        children: [(0, bE.jsx)(PE.d, {
          className: "AchievementRowIcon",
          scope: mE.scope,
          id: mE.id,
          locked: lE,
          hidden: mE.hidden
        }), (0, bE.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, bE.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, bE.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, yE.G)(uE, mE), mE.tier && (0, bE.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, yE.A)(uE, mE.tier),
                children: `${(0,hE.x)(mE.tier.index)}/${(0,hE.x)(mE.tier.count)}`
              })]
            }), null !== DE && (0, bE.jsx)("span", {
              className: "AchievementRowXp",
              children: DE
            }), (0, bE.jsx)(oE.c, {
              difficulty: mE.difficulty
            })]
          }), UE && (0, bE.jsx)("span", {
            className: "AchievementRowDescription",
            children: UE
          }), (0, bE.jsx)(HE, {
            view: mE
          }), (0, bE.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [mE.progress && (0, bE.jsx)(eE.b, {
              value: mE.progress.value,
              target: mE.progress.target
            }), !lE && (0, bE.jsx)("span", {
              children: uE("achievements:unlockedOn", {
                date: (0, yE.c)(OE.code, mE.unlockedAt)
              })
            }), mE.toClaim && (0, bE.jsx)("span", {
              className: "AchievementRowToClaim",
              children: ME
            }), null !== cE && (0, bE.jsx)("span", {
              children: cE
            }), CE && (0, bE.jsx)(TE.b, {
              rarity: CE
            }), null !== mE.companion && (0, bE.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, bE.jsx)(LE.d, {
                name: "user-group"
              }), uE("achievements:earnedWith", {
                name: mE.companion
              })]
            })]
          })]
        })]
      })
    }

    function zE(EE) {
      let {
        secrets: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, qE.F)();
      return (0, bE.jsxs)(IE.e, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, bE.jsx)(PE.d, {
          className: "AchievementRowIcon",
          scope: mE[0].scope,
          id: mE[0].id,
          locked: !0,
          hidden: !0
        }), (0, bE.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, bE.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === mE.length ? XE("achievements:secretCountOne") : XE("achievements:secretCountMany", {
              count: mE.length.toLocaleString(uE.code)
            })
          }), (0, hE.l)(mE).map((EE => {
            let [mE, OE] = EE;
            return (0, bE.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === OE ? XE("achievements:secretHint", {
                hint: mE
              }) : XE("achievements:secretHintShared", {
                hint: mE,
                count: OE.toLocaleString(uE.code)
              })
            }, mE)
          }))]
        })]
      })
    }
    var QE = XE(41578);
    const SE = 6;

    function iE(EE) {
      var mE;
      let {
        gameNameWithVariation: XE,
        inEventPanel: uE
      } = EE;
      const OE = function(EE) {
          var mE;
          return null !== (mE = UE.h.getAchievementSetsForGame((0, lE.g)(EE, !0))[0]) && void 0 !== mE ? mE : null
        }(XE),
        pE = (0, QE.usePlayerAchievements)(OE && {
          achScope: OE.scope
        }),
        qE = "loaded" === pE.status ? pE.response : null;
      return OE && null !== (null === qE || void 0 === qE ? void 0 : qE.achView) && (0, DE.h)(null !== (mE = null === qE || void 0 === qE ? void 0 : qE.achReleasedScopes) && void 0 !== mE ? mE : DE.d.releasedSets, OE.scope) ? (0, bE.jsx)(sE, {
        set: OE,
        response: qE,
        inEventPanel: uE
      }) : null
    }

    function sE(EE) {
      let {
        set: mE,
        response: XE,
        inEventPanel: OE
      } = EE;
      const {
        t: lE,
        selectedLanguage: UE
      } = (0, qE.F)(), [AE, PE] = (0, uE.useState)(!1), oE = (0, uE.useMemo)((() => function(EE) {
        var mE, XE, uE, OE, pE, lE, UE, qE;
        return (0, CE.c)({
          hasRecord: null !== EE,
          releasedScopes: null !== (mE = null === EE || void 0 === EE ? void 0 : EE.achReleasedScopes) && void 0 !== mE ? mE : DE.d.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (XE = null === EE || void 0 === EE || null === (uE = EE.achOwnSet) || void 0 === uE ? void 0 : uE.achUnlocks) && void 0 !== XE ? XE : {},
          claims: null !== (OE = null === EE || void 0 === EE || null === (pE = EE.achOwnSet) || void 0 === pE ? void 0 : pE.achClaims) && void 0 !== OE ? OE : {},
          counters: null !== (lE = null === EE || void 0 === EE || null === (UE = EE.achOwnSet) || void 0 === UE ? void 0 : UE.achCounters) && void 0 !== lE ? lE : {},
          showcase: null !== (qE = null === EE || void 0 === EE ? void 0 : EE.achView.achShowcase) && void 0 !== qE ? qE : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(XE)), [XE]), JE = (0, hE.o)(oE, mE), TE = JE.filter((EE => !EE.hidden)), yE = JE.filter((EE => EE.hidden)), HE = (0, hE.w)(oE, mE), QE = {
        claims: null,
        saveShowcase: null,
        rarities: (0, ME.d)(),
        friends: null
      }, iE = TE.length > SE || yE.length > 0;
      return 0 === JE.length ? null : (0, bE.jsx)("section", {
        className: pE()("GameAchievementsPanel", {
          InEventPanel: OE
        }),
        children: (0, bE.jsxs)(IE.e, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, bE.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, bE.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, bE.jsx)(LE.d, {
                name: "trophy"
              }), lE("achievements:tab")]
            }), null !== XE && HE.total > 0 && (0, bE.jsx)(eE.b, {
              value: HE.unlocked,
              target: HE.total,
              compact: !0
            }), null === XE && HE.total > 0 && (0, bE.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: lE("achievements:gameToEarn", {
                count: HE.total.toLocaleString(UE.code)
              })
            })]
          }), (0, bE.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(AE ? TE : TE.slice(0, SE)).map((EE => (0, bE.jsx)(jE, {
              view: EE,
              context: QE
            }, EE.key))), AE && yE.length > 0 && (0, bE.jsx)(zE, {
              secrets: yE
            })]
          }), iE && (0, bE.jsx)(cE.V, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              PE(!AE)
            },
            children: AE ? lE("achievements:showLess") : lE("achievements:showAll", {
              count: JE.length.toLocaleString(UE.code)
            })
          })]
        })
      })
    }
  },
  38971: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    const uE = 10
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);