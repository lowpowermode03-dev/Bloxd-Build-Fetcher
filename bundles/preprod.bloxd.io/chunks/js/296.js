export const id = 296;
export const ids = [294, 296];
export const modules = {
  44922: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      GameAchievementsPanel: () => XZ,
      default: () => MZ
    });
    QZ(42554);
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1331),
      yZ = QZ(42574),
      rZ = QZ(44944),
      NZ = QZ(1509),
      gZ = QZ(44931),
      IZ = QZ(1581),
      CZ = QZ(1909),
      KZ = QZ(1829),
      vZ = QZ(44955),
      uZ = QZ(44979),
      qZ = (QZ(44987), QZ(4775)),
      zZ = QZ(42560),
      hZ = QZ(44994),
      oZ = QZ(44999),
      nZ = QZ(45023),
      JZ = QZ(42598),
      cZ = QZ(1395);

    function bZ(ZZ) {
      let {
        view: fZ,
        className: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), sZ = (0, JZ.s)(aZ, fZ);
      return null !== sZ && (0, cZ.jsx)("span", {
        className: GZ()("AchievementProgressNote", QZ),
        title: aZ("achievements:progressLimitDetail"),
        children: sZ
      })
    }
    var AZ = QZ(45015);

    function WZ(ZZ) {
      let {
        view: fZ,
        context: QZ
      } = ZZ;
      const {
        t: aZ,
        selectedLanguage: sZ
      } = (0, NZ.J)(), pZ = null === fZ.unlockedAt, yZ = (0, JZ.m)(aZ, fZ), rZ = pZ || fZ.toClaim ? (0, JZ.P)(aZ, sZ.code, fZ.xp) : null, gZ = QZ.rarities.get(fZ.key), CZ = (0, oZ.i)(aZ, sZ.code, fZ, Date.now()), vZ = null === QZ.claims && fZ.scope !== qZ.pb ? aZ("achievements:claimIn", {
        game: (0, JZ.z)(aZ, fZ.scope)
      }) : aZ("achievements:toClaimTag");
      return (0, cZ.jsxs)(IZ.d, {
        level: 2,
        surface: pZ ? "panel" : "card",
        className: GZ()("AchievementRow", (0, hZ.f)(fZ.difficulty), {
          Locked: pZ
        }),
        children: [(0, cZ.jsx)(zZ.d, {
          className: "AchievementRowIcon",
          scope: fZ.scope,
          id: fZ.id,
          locked: pZ,
          hidden: fZ.hidden
        }), (0, cZ.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, cZ.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, cZ.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, JZ.D)(aZ, fZ), fZ.tier && (0, cZ.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, JZ.B)(aZ, fZ.tier),
                children: `${(0,AZ.A)(fZ.tier.index)}/${(0,AZ.A)(fZ.tier.count)}`
              })]
            }), null !== rZ && (0, cZ.jsx)("span", {
              className: "AchievementRowXp",
              children: rZ
            }), (0, cZ.jsx)(hZ.e, {
              difficulty: fZ.difficulty
            })]
          }), yZ && (0, cZ.jsx)("span", {
            className: "AchievementRowDescription",
            children: yZ
          }), (0, cZ.jsx)(bZ, {
            view: fZ
          }), (0, cZ.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [fZ.progress && (0, cZ.jsx)(uZ.c, {
              value: fZ.progress.value,
              target: fZ.progress.target
            }), !pZ && (0, cZ.jsx)("span", {
              children: aZ("achievements:unlockedOn", {
                date: (0, JZ.c)(sZ.code, fZ.unlockedAt)
              })
            }), fZ.toClaim && (0, cZ.jsx)("span", {
              className: "AchievementRowToClaim",
              children: vZ
            }), null !== CZ && (0, cZ.jsx)("span", {
              children: CZ
            }), gZ && (0, cZ.jsx)(nZ.c, {
              rarity: gZ
            }), null !== fZ.companion && (0, cZ.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, cZ.jsx)(KZ.d, {
                name: "user-group"
              }), aZ("achievements:earnedWith", {
                name: fZ.companion
              })]
            })]
          })]
        })]
      })
    }

    function SZ(ZZ) {
      let {
        secrets: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, NZ.J)();
      return (0, cZ.jsxs)(IZ.d, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, cZ.jsx)(zZ.d, {
          className: "AchievementRowIcon",
          scope: fZ[0].scope,
          id: fZ[0].id,
          locked: !0,
          hidden: !0
        }), (0, cZ.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, cZ.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === fZ.length ? QZ("achievements:secretCountOne") : QZ("achievements:secretCountMany", {
              count: fZ.length.toLocaleString(aZ.code)
            })
          }), (0, AZ.o)(fZ).map((ZZ => {
            let [fZ, sZ] = ZZ;
            return (0, cZ.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === sZ ? QZ("achievements:secretHint", {
                hint: fZ
              }) : QZ("achievements:secretHintShared", {
                hint: fZ,
                count: sZ.toLocaleString(aZ.code)
              })
            }, fZ)
          }))]
        })]
      })
    }
    var LZ = QZ(42612);
    const eZ = 6;

    function MZ(ZZ) {
      var fZ;
      let {
        gameNameWithVariation: QZ,
        inEventPanel: aZ
      } = ZZ;
      const sZ = function(ZZ) {
          var fZ;
          return null !== (fZ = yZ.e.getAchievementSetsForGame((0, pZ.g)(ZZ, !0))[0]) && void 0 !== fZ ? fZ : null
        }(QZ),
        GZ = (0, LZ.usePlayerAchievements)(sZ && {
          achScope: sZ.scope
        }),
        NZ = "loaded" === GZ.status ? GZ.response : null;
      return sZ && null !== (null === NZ || void 0 === NZ ? void 0 : NZ.achView) && (0, rZ.i)(null !== (fZ = null === NZ || void 0 === NZ ? void 0 : NZ.achReleasedScopes) && void 0 !== fZ ? fZ : rZ.e.releasedSets, sZ.scope) ? (0, cZ.jsx)(XZ, {
        set: sZ,
        response: NZ,
        inEventPanel: aZ
      }) : null
    }

    function XZ(ZZ) {
      let {
        set: fZ,
        response: QZ,
        inEventPanel: sZ
      } = ZZ;
      const {
        t: pZ,
        selectedLanguage: yZ
      } = (0, NZ.J)(), [qZ, zZ] = (0, aZ.useState)(!1), hZ = (0, aZ.useMemo)((() => function(ZZ) {
        var fZ, QZ, aZ, sZ, GZ, pZ, yZ, NZ;
        return (0, gZ.d)({
          hasRecord: null !== ZZ,
          releasedScopes: null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : rZ.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (QZ = null === ZZ || void 0 === ZZ || null === (aZ = ZZ.achOwnSet) || void 0 === aZ ? void 0 : aZ.achUnlocks) && void 0 !== QZ ? QZ : {},
          claims: null !== (sZ = null === ZZ || void 0 === ZZ || null === (GZ = ZZ.achOwnSet) || void 0 === GZ ? void 0 : GZ.achClaims) && void 0 !== sZ ? sZ : {},
          counters: null !== (pZ = null === ZZ || void 0 === ZZ || null === (yZ = ZZ.achOwnSet) || void 0 === yZ ? void 0 : yZ.achCounters) && void 0 !== pZ ? pZ : {},
          showcase: null !== (NZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achView.achShowcase) && void 0 !== NZ ? NZ : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(QZ)), [QZ]), oZ = (0, AZ.p)(hZ, fZ), nZ = oZ.filter((ZZ => !ZZ.hidden)), JZ = oZ.filter((ZZ => ZZ.hidden)), bZ = (0, AZ.z)(hZ, fZ), LZ = {
        claims: null,
        saveShowcase: null,
        rarities: (0, vZ.c)(),
        friends: null
      }, MZ = nZ.length > eZ || JZ.length > 0;
      return 0 === oZ.length ? null : (0, cZ.jsx)("section", {
        className: GZ()("GameAchievementsPanel", {
          InEventPanel: sZ
        }),
        children: (0, cZ.jsxs)(IZ.d, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, cZ.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, cZ.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, cZ.jsx)(KZ.d, {
                name: "trophy"
              }), pZ("achievements:tab")]
            }), null !== QZ && bZ.total > 0 && (0, cZ.jsx)(uZ.c, {
              value: bZ.unlocked,
              target: bZ.total,
              compact: !0
            }), null === QZ && bZ.total > 0 && (0, cZ.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: pZ("achievements:gameToEarn", {
                count: bZ.total.toLocaleString(yZ.code)
              })
            })]
          }), (0, cZ.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(qZ ? nZ : nZ.slice(0, eZ)).map((ZZ => (0, cZ.jsx)(WZ, {
              view: ZZ,
              context: LZ
            }, ZZ.key))), qZ && JZ.length > 0 && (0, cZ.jsx)(SZ, {
              secrets: JZ
            })]
          }), MZ && (0, cZ.jsx)(CZ.U, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              zZ(!qZ)
            },
            children: qZ ? pZ("achievements:showLess") : pZ("achievements:showAll", {
              count: oZ.length.toLocaleString(yZ.code)
            })
          })]
        })
      })
    }
  },
  39965: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = 10
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);