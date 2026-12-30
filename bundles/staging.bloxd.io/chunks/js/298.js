export const id = 298;
export const ids = [296, 298];
export const modules = {
  44922: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      GameAchievementsPanel: () => iw,
      default: () => Uw
    });
    xw(42584);
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1390),
      Ow = xw(42611),
      Ww = xw(44940),
      Sw = xw(1567),
      Cw = xw(44929),
      Hw = xw(1649),
      bw = xw(2053),
      mw = xw(1943),
      Dw = xw(44957),
      Yw = xw(44979),
      tw = (xw(44982), xw(5185)),
      Mw = xw(42597),
      nw = xw(44988),
      Vw = xw(44994),
      Iw = xw(45014),
      Nw = xw(42626),
      Pw = xw(1446);

    function yw(ww) {
      let {
        view: dw,
        className: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), Kw = (0, Nw.s)(sw, dw);
      return null !== Kw && (0, Pw.jsx)("span", {
        className: ow()("AchievementProgressNote", xw),
        title: sw("achievements:progressLimitDetail"),
        children: Kw
      })
    }
    var Ew = xw(45006);

    function fw(ww) {
      let {
        view: dw,
        context: xw
      } = ww;
      const {
        t: sw,
        selectedLanguage: Kw
      } = (0, Sw.I)(), vw = null === dw.unlockedAt, Ow = (0, Nw.k)(sw, dw), Ww = vw || dw.toClaim ? (0, Nw.M)(sw, Kw.code, dw.xp) : null, Cw = xw.rarities.get(dw.key), bw = (0, Vw.i)(sw, Kw.code, dw, Date.now()), Dw = null === xw.claims && dw.scope !== tw.vb ? sw("achievements:claimIn", {
        game: (0, Nw.z)(sw, dw.scope)
      }) : sw("achievements:toClaimTag");
      return (0, Pw.jsxs)(Hw.e, {
        level: 2,
        surface: vw ? "panel" : "card",
        className: ow()("AchievementRow", (0, nw.f)(dw.difficulty), {
          Locked: vw
        }),
        children: [(0, Pw.jsx)(Mw.c, {
          className: "AchievementRowIcon",
          scope: dw.scope,
          id: dw.id,
          locked: vw,
          hidden: dw.hidden
        }), (0, Pw.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Pw.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Pw.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Nw.E)(sw, dw), dw.tier && (0, Pw.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Nw.A)(sw, dw.tier),
                children: `${(0,Ew.x)(dw.tier.index)}/${(0,Ew.x)(dw.tier.count)}`
              })]
            }), null !== Ww && (0, Pw.jsx)("span", {
              className: "AchievementRowXp",
              children: Ww
            }), (0, Pw.jsx)(nw.c, {
              difficulty: dw.difficulty
            })]
          }), Ow && (0, Pw.jsx)("span", {
            className: "AchievementRowDescription",
            children: Ow
          }), (0, Pw.jsx)(yw, {
            view: dw
          }), (0, Pw.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [dw.progress && (0, Pw.jsx)(Yw.e, {
              value: dw.progress.value,
              target: dw.progress.target
            }), !vw && (0, Pw.jsx)("span", {
              children: sw("achievements:unlockedOn", {
                date: (0, Nw.c)(Kw.code, dw.unlockedAt)
              })
            }), dw.toClaim && (0, Pw.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Dw
            }), null !== bw && (0, Pw.jsx)("span", {
              children: bw
            }), Cw && (0, Pw.jsx)(Iw.b, {
              rarity: Cw
            }), null !== dw.companion && (0, Pw.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Pw.jsx)(mw.b, {
                name: "user-group"
              }), sw("achievements:earnedWith", {
                name: dw.companion
              })]
            })]
          })]
        })]
      })
    }

    function Jw(ww) {
      let {
        secrets: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, Sw.I)();
      return (0, Pw.jsxs)(Hw.e, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Pw.jsx)(Mw.c, {
          className: "AchievementRowIcon",
          scope: dw[0].scope,
          id: dw[0].id,
          locked: !0,
          hidden: !0
        }), (0, Pw.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Pw.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === dw.length ? xw("achievements:secretCountOne") : xw("achievements:secretCountMany", {
              count: dw.length.toLocaleString(sw.code)
            })
          }), (0, Ew.l)(dw).map((ww => {
            let [dw, Kw] = ww;
            return (0, Pw.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Kw ? xw("achievements:secretHint", {
                hint: dw
              }) : xw("achievements:secretHintShared", {
                hint: dw,
                count: Kw.toLocaleString(sw.code)
              })
            }, dw)
          }))]
        })]
      })
    }
    var pw = xw(42638);
    const Tw = 6;

    function Uw(ww) {
      var dw;
      let {
        gameNameWithVariation: xw,
        inEventPanel: sw
      } = ww;
      const Kw = function(ww) {
          var dw;
          return null !== (dw = Ow.h.getAchievementSetsForGame((0, vw.g)(ww, !0))[0]) && void 0 !== dw ? dw : null
        }(xw),
        ow = (0, pw.usePlayerAchievements)(Kw && {
          achScope: Kw.scope
        }),
        Sw = "loaded" === ow.status ? ow.response : null;
      return Kw && null !== (null === Sw || void 0 === Sw ? void 0 : Sw.achView) && (0, Ww.l)(null !== (dw = null === Sw || void 0 === Sw ? void 0 : Sw.achReleasedScopes) && void 0 !== dw ? dw : Ww.e.releasedSets, Kw.scope) ? (0, Pw.jsx)(iw, {
        set: Kw,
        response: Sw,
        inEventPanel: sw
      }) : null
    }

    function iw(ww) {
      let {
        set: dw,
        response: xw,
        inEventPanel: Kw
      } = ww;
      const {
        t: vw,
        selectedLanguage: Ow
      } = (0, Sw.I)(), [tw, Mw] = (0, sw.useState)(!1), nw = (0, sw.useMemo)((() => function(ww) {
        var dw, xw, sw, Kw, ow, vw, Ow, Sw;
        return (0, Cw.e)({
          hasRecord: null !== ww,
          releasedScopes: null !== (dw = null === ww || void 0 === ww ? void 0 : ww.achReleasedScopes) && void 0 !== dw ? dw : Ww.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (xw = null === ww || void 0 === ww || null === (sw = ww.achOwnSet) || void 0 === sw ? void 0 : sw.achUnlocks) && void 0 !== xw ? xw : {},
          claims: null !== (Kw = null === ww || void 0 === ww || null === (ow = ww.achOwnSet) || void 0 === ow ? void 0 : ow.achClaims) && void 0 !== Kw ? Kw : {},
          counters: null !== (vw = null === ww || void 0 === ww || null === (Ow = ww.achOwnSet) || void 0 === Ow ? void 0 : Ow.achCounters) && void 0 !== vw ? vw : {},
          showcase: null !== (Sw = null === ww || void 0 === ww ? void 0 : ww.achView.achShowcase) && void 0 !== Sw ? Sw : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(xw)), [xw]), Vw = (0, Ew.n)(nw, dw), Iw = Vw.filter((ww => !ww.hidden)), Nw = Vw.filter((ww => ww.hidden)), yw = (0, Ew.w)(nw, dw), pw = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Dw.c)(),
        friends: null
      }, Uw = Iw.length > Tw || Nw.length > 0;
      return 0 === Vw.length ? null : (0, Pw.jsx)("section", {
        className: ow()("GameAchievementsPanel", {
          InEventPanel: Kw
        }),
        children: (0, Pw.jsxs)(Hw.e, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Pw.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Pw.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Pw.jsx)(mw.b, {
                name: "trophy"
              }), vw("achievementsTab:name")]
            }), null !== xw && yw.total > 0 && (0, Pw.jsx)(Yw.e, {
              value: yw.unlocked,
              target: yw.total,
              compact: !0
            }), null === xw && yw.total > 0 && (0, Pw.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: vw("achievements:gameToEarn", {
                count: yw.total.toLocaleString(Ow.code)
              })
            })]
          }), (0, Pw.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(tw ? Iw : Iw.slice(0, Tw)).map((ww => (0, Pw.jsx)(fw, {
              view: ww,
              context: pw
            }, ww.key))), tw && Nw.length > 0 && (0, Pw.jsx)(Jw, {
              secrets: Nw
            })]
          }), Uw && (0, Pw.jsx)(bw.Y, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Mw(!tw)
            },
            children: tw ? vw("achievements:showLess") : vw("achievements:showAll", {
              count: Vw.length.toLocaleString(Ow.code)
            })
          })]
        })
      })
    }
  },
  40047: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = 10
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);