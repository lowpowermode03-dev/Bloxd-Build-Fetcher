export const id = 295;
export const ids = [293, 295];
export const modules = {
  44382: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      GameAchievementsPanel: () => uk,
      default: () => Sk
    });
    Gk(41897);
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1266),
      Hk = Gk(41925),
      Jk = Gk(44400),
      dk = Gk(1424),
      Zk = Gk(44390),
      jk = Gk(1500),
      Mk = Gk(1913),
      nk = Gk(1807),
      ek = Gk(44413),
      Xk = Gk(44436),
      Uk = (Gk(44441), Gk(4458)),
      gk = Gk(41908),
      lk = Gk(44447),
      pk = Gk(44451),
      qk = Gk(44470),
      Ck = Gk(41939),
      Rk = Gk(1322);

    function Pk(kk) {
      let {
        view: mk,
        className: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)(), hk = (0, Ck.p)(Qk, mk);
      return null !== hk && (0, Rk.jsx)("span", {
        className: ck()("AchievementProgressNote", Gk),
        title: Qk("achievements:progressLimitDetail"),
        children: hk
      })
    }
    var Lk = Gk(44465);

    function ik(kk) {
      let {
        view: mk,
        context: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: hk
      } = (0, dk.F)(), xk = null === mk.unlockedAt, Hk = (0, Ck.k)(Qk, mk), Jk = xk || mk.toClaim ? (0, Ck.J)(Qk, hk.code, mk.xp) : null, Zk = Gk.rarities.get(mk.key), Mk = (0, pk.l)(Qk, hk.code, mk, Date.now()), ek = null === Gk.claims && mk.scope !== Uk.cb ? Qk("achievements:claimIn", {
        game: (0, Ck.s)(Qk, mk.scope)
      }) : Qk("achievements:toClaimTag");
      return (0, Rk.jsxs)(jk.c, {
        level: 2,
        surface: xk ? "panel" : "card",
        className: ck()("AchievementRow", (0, lk.c)(mk.difficulty), {
          Locked: xk
        }),
        children: [(0, Rk.jsx)(gk.e, {
          className: "AchievementRowIcon",
          scope: mk.scope,
          id: mk.id,
          locked: xk,
          hidden: mk.hidden
        }), (0, Rk.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Rk.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Rk.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Ck.z)(Qk, mk), mk.tier && (0, Rk.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Ck.u)(Qk, mk.tier),
                children: `${(0,Lk.v)(mk.tier.index)}/${(0,Lk.v)(mk.tier.count)}`
              })]
            }), null !== Jk && (0, Rk.jsx)("span", {
              className: "AchievementRowXp",
              children: Jk
            }), (0, Rk.jsx)(lk.b, {
              difficulty: mk.difficulty
            })]
          }), Hk && (0, Rk.jsx)("span", {
            className: "AchievementRowDescription",
            children: Hk
          }), (0, Rk.jsx)(Pk, {
            view: mk
          }), (0, Rk.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [mk.progress && (0, Rk.jsx)(Xk.d, {
              value: mk.progress.value,
              target: mk.progress.target
            }), !xk && (0, Rk.jsx)("span", {
              children: Qk("achievements:unlockedOn", {
                date: (0, Ck.e)(hk.code, mk.unlockedAt)
              })
            }), mk.toClaim && (0, Rk.jsx)("span", {
              className: "AchievementRowToClaim",
              children: ek
            }), null !== Mk && (0, Rk.jsx)("span", {
              children: Mk
            }), Zk && (0, Rk.jsx)(qk.e, {
              rarity: Zk
            }), null !== mk.companion && (0, Rk.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Rk.jsx)(nk.c, {
                name: "user-group"
              }), Qk("achievements:earnedWith", {
                name: mk.companion
              })]
            })]
          })]
        })]
      })
    }

    function Ik(kk) {
      let {
        secrets: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, dk.F)();
      return (0, Rk.jsxs)(jk.c, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Rk.jsx)(gk.e, {
          className: "AchievementRowIcon",
          scope: mk[0].scope,
          id: mk[0].id,
          locked: !0,
          hidden: !0
        }), (0, Rk.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Rk.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === mk.length ? Gk("achievements:secretCountOne") : Gk("achievements:secretCountMany", {
              count: mk.length.toLocaleString(Qk.code)
            })
          }), (0, Lk.m)(mk).map((kk => {
            let [mk, hk] = kk;
            return (0, Rk.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === hk ? Gk("achievements:secretHint", {
                hint: mk
              }) : Gk("achievements:secretHintShared", {
                hint: mk,
                count: hk.toLocaleString(Qk.code)
              })
            }, mk)
          }))]
        })]
      })
    }
    var Tk = Gk(41951);
    const vk = 6;

    function Sk(kk) {
      var mk;
      let {
        gameNameWithVariation: Gk,
        inEventPanel: Qk
      } = kk;
      const hk = function(kk) {
          var mk;
          return null !== (mk = Hk.d.getAchievementSetsForGame((0, xk.f)(kk, !0))[0]) && void 0 !== mk ? mk : null
        }(Gk),
        ck = (0, Tk.usePlayerAchievements)(hk && {
          achScope: hk.scope
        }),
        dk = "loaded" === ck.status ? ck.response : null;
      return hk && null !== (null === dk || void 0 === dk ? void 0 : dk.achView) && (0, Jk.g)(null !== (mk = null === dk || void 0 === dk ? void 0 : dk.achReleasedScopes) && void 0 !== mk ? mk : Jk.b.releasedSets, hk.scope) ? (0, Rk.jsx)(uk, {
        set: hk,
        response: dk,
        inEventPanel: Qk
      }) : null
    }

    function uk(kk) {
      let {
        set: mk,
        response: Gk,
        inEventPanel: hk
      } = kk;
      const {
        t: xk,
        selectedLanguage: Hk
      } = (0, dk.F)(), [Uk, gk] = (0, Qk.useState)(!1), lk = (0, Qk.useMemo)((() => function(kk) {
        var mk, Gk, Qk, hk, ck, xk, Hk, dk;
        return (0, Zk.d)({
          hasRecord: null !== kk,
          releasedScopes: null !== (mk = null === kk || void 0 === kk ? void 0 : kk.achReleasedScopes) && void 0 !== mk ? mk : Jk.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Gk = null === kk || void 0 === kk || null === (Qk = kk.achOwnSet) || void 0 === Qk ? void 0 : Qk.achUnlocks) && void 0 !== Gk ? Gk : {},
          claims: null !== (hk = null === kk || void 0 === kk || null === (ck = kk.achOwnSet) || void 0 === ck ? void 0 : ck.achClaims) && void 0 !== hk ? hk : {},
          counters: null !== (xk = null === kk || void 0 === kk || null === (Hk = kk.achOwnSet) || void 0 === Hk ? void 0 : Hk.achCounters) && void 0 !== xk ? xk : {},
          showcase: null !== (dk = null === kk || void 0 === kk ? void 0 : kk.achView.achShowcase) && void 0 !== dk ? dk : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Gk)), [Gk]), pk = (0, Lk.o)(lk, mk), qk = pk.filter((kk => !kk.hidden)), Ck = pk.filter((kk => kk.hidden)), Pk = (0, Lk.s)(lk, mk), Tk = {
        claims: null,
        saveShowcase: null,
        rarities: (0, ek.c)(),
        friends: null
      }, Sk = qk.length > vk || Ck.length > 0;
      return 0 === pk.length ? null : (0, Rk.jsx)("section", {
        className: ck()("GameAchievementsPanel", {
          InEventPanel: hk
        }),
        children: (0, Rk.jsxs)(jk.c, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Rk.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Rk.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Rk.jsx)(nk.c, {
                name: "trophy"
              }), xk("achievements:tab")]
            }), null !== Gk && Pk.total > 0 && (0, Rk.jsx)(Xk.d, {
              value: Pk.unlocked,
              target: Pk.total,
              compact: !0
            }), null === Gk && Pk.total > 0 && (0, Rk.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: xk("achievements:gameToEarn", {
                count: Pk.total.toLocaleString(Hk.code)
              })
            })]
          }), (0, Rk.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Uk ? qk : qk.slice(0, vk)).map((kk => (0, Rk.jsx)(ik, {
              view: kk,
              context: Tk
            }, kk.key))), Uk && Ck.length > 0 && (0, Rk.jsx)(Ik, {
              secrets: Ck
            })]
          }), Sk && (0, Rk.jsx)(Mk.ab, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              gk(!Uk)
            },
            children: Uk ? xk("achievements:showLess") : xk("achievements:showAll", {
              count: pk.length.toLocaleString(Hk.code)
            })
          })]
        })
      })
    }
  },
  39283: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = 10
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);