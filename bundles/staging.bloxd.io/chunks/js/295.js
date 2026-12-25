export const id = 295;
export const ids = [293, 295];
export const modules = {
  44401: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      GameAchievementsPanel: () => yt,
      default: () => mt
    });
    Bt(42091);
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1289),
      Lt = Bt(42123),
      Yt = Bt(44416),
      Dt = Bt(1452),
      dt = Bt(44406),
      xt = Bt(1540),
      nt = Bt(1902),
      Ut = Bt(1815),
      Mt = Bt(44422),
      it = Bt(44447),
      Wt = (Bt(44453), Bt(4610)),
      ft = Bt(42105),
      Kt = Bt(44458),
      Zt = Bt(44461),
      Xt = Bt(44471),
      Qt = Bt(42139),
      wt = Bt(1338);

    function ht(tt) {
      let {
        view: rt,
        className: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), St = (0, Qt.q)(kt, rt);
      return null !== St && (0, wt.jsx)("span", {
        className: Nt()("AchievementProgressNote", Bt),
        title: kt("achievements:progressLimitDetail"),
        children: St
      })
    }
    var Ot = Bt(44468);

    function jt(tt) {
      let {
        view: rt,
        context: Bt
      } = tt;
      const {
        t: kt,
        selectedLanguage: St
      } = (0, Dt.B)(), gt = null === rt.unlockedAt, Lt = (0, Qt.j)(kt, rt), Yt = gt || rt.toClaim ? (0, Qt.M)(kt, St.code, rt.xp) : null, dt = Bt.rarities.get(rt.key), nt = (0, Zt.k)(kt, St.code, rt, Date.now()), Mt = null === Bt.claims && rt.scope !== Wt.db ? kt("achievements:claimIn", {
        game: (0, Qt.t)(kt, rt.scope)
      }) : kt("achievements:toClaimTag");
      return (0, wt.jsxs)(xt.d, {
        level: 2,
        surface: gt ? "panel" : "card",
        className: Nt()("AchievementRow", (0, Kt.e)(rt.difficulty), {
          Locked: gt
        }),
        children: [(0, wt.jsx)(ft.c, {
          className: "AchievementRowIcon",
          scope: rt.scope,
          id: rt.id,
          locked: gt,
          hidden: rt.hidden
        }), (0, wt.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, wt.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, wt.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Qt.B)(kt, rt), rt.tier && (0, wt.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Qt.w)(kt, rt.tier),
                children: `${(0,Ot.C)(rt.tier.index)}/${(0,Ot.C)(rt.tier.count)}`
              })]
            }), null !== Yt && (0, wt.jsx)("span", {
              className: "AchievementRowXp",
              children: Yt
            }), (0, wt.jsx)(Kt.b, {
              difficulty: rt.difficulty
            })]
          }), Lt && (0, wt.jsx)("span", {
            className: "AchievementRowDescription",
            children: Lt
          }), (0, wt.jsx)(ht, {
            view: rt
          }), (0, wt.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [rt.progress && (0, wt.jsx)(it.c, {
              value: rt.progress.value,
              target: rt.progress.target
            }), !gt && (0, wt.jsx)("span", {
              children: kt("achievements:unlockedOn", {
                date: (0, Qt.c)(St.code, rt.unlockedAt)
              })
            }), rt.toClaim && (0, wt.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Mt
            }), null !== nt && (0, wt.jsx)("span", {
              children: nt
            }), dt && (0, wt.jsx)(Xt.e, {
              rarity: dt
            }), null !== rt.companion && (0, wt.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, wt.jsx)(Ut.b, {
                name: "user-group"
              }), kt("achievements:earnedWith", {
                name: rt.companion
              })]
            })]
          })]
        })]
      })
    }

    function Pt(tt) {
      let {
        secrets: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, Dt.B)();
      return (0, wt.jsxs)(xt.d, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, wt.jsx)(ft.c, {
          className: "AchievementRowIcon",
          scope: rt[0].scope,
          id: rt[0].id,
          locked: !0,
          hidden: !0
        }), (0, wt.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, wt.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === rt.length ? Bt("achievements:secretCountOne") : Bt("achievements:secretCountMany", {
              count: rt.length.toLocaleString(kt.code)
            })
          }), (0, Ot.q)(rt).map((tt => {
            let [rt, St] = tt;
            return (0, wt.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === St ? Bt("achievements:secretHint", {
                hint: rt
              }) : Bt("achievements:secretHintShared", {
                hint: rt,
                count: St.toLocaleString(kt.code)
              })
            }, rt)
          }))]
        })]
      })
    }
    var ct = Bt(42152);
    const bt = 6;

    function mt(tt) {
      var rt;
      let {
        gameNameWithVariation: Bt,
        inEventPanel: kt
      } = tt;
      const St = function(tt) {
          var rt;
          return null !== (rt = Lt.d.getAchievementSetsForGame((0, gt.g)(tt, !0))[0]) && void 0 !== rt ? rt : null
        }(Bt),
        Nt = (0, ct.usePlayerAchievements)(St && {
          achScope: St.scope
        }),
        Dt = "loaded" === Nt.status ? Nt.response : null;
      return St && null !== (null === Dt || void 0 === Dt ? void 0 : Dt.achView) && (0, Yt.h)(null !== (rt = null === Dt || void 0 === Dt ? void 0 : Dt.achReleasedScopes) && void 0 !== rt ? rt : Yt.e.releasedSets, St.scope) ? (0, wt.jsx)(yt, {
        set: St,
        response: Dt,
        inEventPanel: kt
      }) : null
    }

    function yt(tt) {
      let {
        set: rt,
        response: Bt,
        inEventPanel: St
      } = tt;
      const {
        t: gt,
        selectedLanguage: Lt
      } = (0, Dt.B)(), [Wt, ft] = (0, kt.useState)(!1), Kt = (0, kt.useMemo)((() => function(tt) {
        var rt, Bt, kt, St, Nt, gt, Lt, Dt;
        return (0, dt.e)({
          hasRecord: null !== tt,
          releasedScopes: null !== (rt = null === tt || void 0 === tt ? void 0 : tt.achReleasedScopes) && void 0 !== rt ? rt : Yt.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Bt = null === tt || void 0 === tt || null === (kt = tt.achOwnSet) || void 0 === kt ? void 0 : kt.achUnlocks) && void 0 !== Bt ? Bt : {},
          claims: null !== (St = null === tt || void 0 === tt || null === (Nt = tt.achOwnSet) || void 0 === Nt ? void 0 : Nt.achClaims) && void 0 !== St ? St : {},
          counters: null !== (gt = null === tt || void 0 === tt || null === (Lt = tt.achOwnSet) || void 0 === Lt ? void 0 : Lt.achCounters) && void 0 !== gt ? gt : {},
          showcase: null !== (Dt = null === tt || void 0 === tt ? void 0 : tt.achView.achShowcase) && void 0 !== Dt ? Dt : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Bt)), [Bt]), Zt = (0, Ot.t)(Kt, rt), Xt = Zt.filter((tt => !tt.hidden)), Qt = Zt.filter((tt => tt.hidden)), ht = (0, Ot.B)(Kt, rt), ct = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Mt.d)(),
        friends: null
      }, mt = Xt.length > bt || Qt.length > 0;
      return 0 === Zt.length ? null : (0, wt.jsx)("section", {
        className: Nt()("GameAchievementsPanel", {
          InEventPanel: St
        }),
        children: (0, wt.jsxs)(xt.d, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, wt.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, wt.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, wt.jsx)(Ut.b, {
                name: "trophy"
              }), gt("achievements:tab")]
            }), null !== Bt && ht.total > 0 && (0, wt.jsx)(it.c, {
              value: ht.unlocked,
              target: ht.total,
              compact: !0
            }), null === Bt && ht.total > 0 && (0, wt.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: gt("achievements:gameToEarn", {
                count: ht.total.toLocaleString(Lt.code)
              })
            })]
          }), (0, wt.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Wt ? Xt : Xt.slice(0, bt)).map((tt => (0, wt.jsx)(jt, {
              view: tt,
              context: ct
            }, tt.key))), Wt && Qt.length > 0 && (0, wt.jsx)(Pt, {
              secrets: Qt
            })]
          }), mt && (0, wt.jsx)(nt.X, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              ft(!Wt)
            },
            children: Wt ? gt("achievements:showLess") : gt("achievements:showAll", {
              count: Zt.length.toLocaleString(Lt.code)
            })
          })]
        })
      })
    }
  },
  39491: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = 10
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);