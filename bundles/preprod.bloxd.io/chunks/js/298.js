export const id = 298;
export const ids = [296, 298];
export const modules = {
  44867: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      GameAchievementsPanel: () => Jh,
      default: () => Ih
    });
    Bh(42515);
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1305),
      vh = Bh(42542),
      Zh = Bh(44881),
      Rh = Bh(1467),
      nh = Bh(44869),
      oh = Bh(1546),
      Wh = Bh(1924),
      Th = Bh(1835),
      Hh = Bh(44888),
      th = Bh(44902),
      fh = (Bh(44905), Bh(5052)),
      Xh = Bh(42527),
      Kh = Bh(44911),
      mh = Bh(44915),
      wh = Bh(44928),
      lh = Bh(42561),
      Ch = Bh(1364);

    function ih(hh) {
      let {
        view: bh,
        className: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), Vh = (0, lh.q)(xh, bh);
      return null !== Vh && (0, Ch.jsx)("span", {
        className: kh()("AchievementProgressNote", Bh),
        title: xh("achievements:progressLimitDetail"),
        children: Vh
      })
    }
    var Yh = Bh(44923);

    function Qh(hh) {
      let {
        view: bh,
        context: Bh
      } = hh;
      const {
        t: xh,
        selectedLanguage: Vh
      } = (0, Rh.D)(), Oh = null === bh.unlockedAt, vh = (0, lh.i)(xh, bh), Zh = Oh || bh.toClaim ? (0, lh.J)(xh, Vh.code, bh.xp) : null, nh = Bh.rarities.get(bh.key), Wh = (0, mh.l)(xh, Vh.code, bh, Date.now()), Hh = null === Bh.claims && bh.scope !== fh.qb ? xh("achievements:claimIn", {
        game: (0, lh.t)(xh, bh.scope)
      }) : xh("achievements:toClaimTag");
      return (0, Ch.jsxs)(oh.c, {
        level: 2,
        surface: Oh ? "panel" : "card",
        className: kh()("AchievementRow", (0, Kh.f)(bh.difficulty), {
          Locked: Oh
        }),
        children: [(0, Ch.jsx)(Xh.e, {
          className: "AchievementRowIcon",
          scope: bh.scope,
          id: bh.id,
          locked: Oh,
          hidden: bh.hidden
        }), (0, Ch.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Ch.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Ch.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, lh.x)(xh, bh), bh.tier && (0, Ch.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, lh.v)(xh, bh.tier),
                children: `${(0,Yh.A)(bh.tier.index)}/${(0,Yh.A)(bh.tier.count)}`
              })]
            }), null !== Zh && (0, Ch.jsx)("span", {
              className: "AchievementRowXp",
              children: Zh
            }), (0, Ch.jsx)(Kh.b, {
              difficulty: bh.difficulty
            })]
          }), vh && (0, Ch.jsx)("span", {
            className: "AchievementRowDescription",
            children: vh
          }), (0, Ch.jsx)(ih, {
            view: bh
          }), (0, Ch.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [bh.progress && (0, Ch.jsx)(th.e, {
              value: bh.progress.value,
              target: bh.progress.target
            }), !Oh && (0, Ch.jsx)("span", {
              children: xh("achievements:unlockedOn", {
                date: (0, lh.b)(Vh.code, bh.unlockedAt)
              })
            }), bh.toClaim && (0, Ch.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Hh
            }), null !== Wh && (0, Ch.jsx)("span", {
              children: Wh
            }), nh && (0, Ch.jsx)(wh.e, {
              rarity: nh
            }), null !== bh.companion && (0, Ch.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Ch.jsx)(Th.b, {
                name: "user-group"
              }), xh("achievements:earnedWith", {
                name: bh.companion
              })]
            })]
          })]
        })]
      })
    }

    function Lh(hh) {
      let {
        secrets: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, Rh.D)();
      return (0, Ch.jsxs)(oh.c, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Ch.jsx)(Xh.e, {
          className: "AchievementRowIcon",
          scope: bh[0].scope,
          id: bh[0].id,
          locked: !0,
          hidden: !0
        }), (0, Ch.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Ch.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === bh.length ? Bh("achievements:secretCountOne") : Bh("achievements:secretCountMany", {
              count: bh.length.toLocaleString(xh.code)
            })
          }), (0, Yh.m)(bh).map((hh => {
            let [bh, Vh] = hh;
            return (0, Ch.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Vh ? Bh("achievements:secretHint", {
                hint: bh
              }) : Bh("achievements:secretHintShared", {
                hint: bh,
                count: Vh.toLocaleString(xh.code)
              })
            }, bh)
          }))]
        })]
      })
    }
    var ph = Bh(42568);
    const dh = 6;

    function Ih(hh) {
      var bh;
      let {
        gameNameWithVariation: Bh,
        inEventPanel: xh
      } = hh;
      const Vh = function(hh) {
          var bh;
          return null !== (bh = vh.e.getAchievementSetsForGame((0, Oh.i)(hh, !0))[0]) && void 0 !== bh ? bh : null
        }(Bh),
        kh = (0, ph.usePlayerAchievements)(Vh && {
          achScope: Vh.scope
        }),
        Rh = "loaded" === kh.status ? kh.response : null;
      return Vh && null !== (null === Rh || void 0 === Rh ? void 0 : Rh.achView) && (0, Zh.g)(null !== (bh = null === Rh || void 0 === Rh ? void 0 : Rh.achReleasedScopes) && void 0 !== bh ? bh : Zh.d.releasedSets, Vh.scope) ? (0, Ch.jsx)(Jh, {
        set: Vh,
        response: Rh,
        inEventPanel: xh
      }) : null
    }

    function Jh(hh) {
      let {
        set: bh,
        response: Bh,
        inEventPanel: Vh
      } = hh;
      const {
        t: Oh,
        selectedLanguage: vh
      } = (0, Rh.D)(), [fh, Xh] = (0, xh.useState)(!1), Kh = (0, xh.useMemo)((() => function(hh) {
        var bh, Bh, xh, Vh, kh, Oh, vh, Rh;
        return (0, nh.e)({
          hasRecord: null !== hh,
          releasedScopes: null !== (bh = null === hh || void 0 === hh ? void 0 : hh.achReleasedScopes) && void 0 !== bh ? bh : Zh.d.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Bh = null === hh || void 0 === hh || null === (xh = hh.achOwnSet) || void 0 === xh ? void 0 : xh.achUnlocks) && void 0 !== Bh ? Bh : {},
          claims: null !== (Vh = null === hh || void 0 === hh || null === (kh = hh.achOwnSet) || void 0 === kh ? void 0 : kh.achClaims) && void 0 !== Vh ? Vh : {},
          counters: null !== (Oh = null === hh || void 0 === hh || null === (vh = hh.achOwnSet) || void 0 === vh ? void 0 : vh.achCounters) && void 0 !== Oh ? Oh : {},
          showcase: null !== (Rh = null === hh || void 0 === hh ? void 0 : hh.achView.achShowcase) && void 0 !== Rh ? Rh : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Bh)), [Bh]), mh = (0, Yh.o)(Kh, bh), wh = mh.filter((hh => !hh.hidden)), lh = mh.filter((hh => hh.hidden)), ih = (0, Yh.y)(Kh, bh), ph = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Hh.c)(),
        friends: null
      }, Ih = wh.length > dh || lh.length > 0;
      return 0 === mh.length ? null : (0, Ch.jsx)("section", {
        className: kh()("GameAchievementsPanel", {
          InEventPanel: Vh
        }),
        children: (0, Ch.jsxs)(oh.c, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Ch.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Ch.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Ch.jsx)(Th.b, {
                name: "trophy"
              }), Oh("achievementsTab:name")]
            }), null !== Bh && ih.total > 0 && (0, Ch.jsx)(th.e, {
              value: ih.unlocked,
              target: ih.total,
              compact: !0
            }), null === Bh && ih.total > 0 && (0, Ch.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Oh("achievements:gameToEarn", {
                count: ih.total.toLocaleString(vh.code)
              })
            })]
          }), (0, Ch.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(fh ? wh : wh.slice(0, dh)).map((hh => (0, Ch.jsx)(Qh, {
              view: hh,
              context: ph
            }, hh.key))), fh && lh.length > 0 && (0, Ch.jsx)(Lh, {
              secrets: lh
            })]
          }), Ih && (0, Ch.jsx)(Wh._, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Xh(!fh)
            },
            children: fh ? Oh("achievements:showLess") : Oh("achievements:showAll", {
              count: mh.length.toLocaleString(vh.code)
            })
          })]
        })
      })
    }
  },
  39936: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = 10
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);