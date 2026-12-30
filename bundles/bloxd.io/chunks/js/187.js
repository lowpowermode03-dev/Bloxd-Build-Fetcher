export const id = 187;
export const ids = [187];
export const modules = {
  44327: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      FeedRowAchievements: () => NK,
      FriendsFeedList: () => dK,
      default: () => MK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(146),
      VK = iK(718),
      rK = iK(5217),
      QK = iK(2069),
      WK = iK(1496),
      UK = iK(5929),
      vK = iK(1574),
      sK = iK(3745),
      jK = iK(3135),
      tK = iK(2029),
      RK = iK(1884),
      cK = iK(1388),
      PK = iK(10930),
      uK = iK(3271);
    var YK = iK(8308),
      qK = iK(1368);
    const gK = 5,
      IK = 10,
      LK = (0, rK.c)() ? () => Promise.all([iK.e(319), iK.e(318)]).then((() => iK(56078))) : null;

    function HK(KK, wK) {
      return "achievements" === KK.ffKind && wK ? KK.ffKeys.filter((KK => null !== wK.getFriendsFeedAchievementTitle(KK))) : []
    }

    function hK(KK) {
      let {
        entry: wK,
        achievements: iK,
        listed: pK
      } = KK;
      const aK = pK ? void 0 : HK(wK, iK)[0],
        AK = void 0 !== aK && !0 === (null === iK || void 0 === iK ? void 0 : iK.hasFriendsFeedAchievementIcon(aK)) ? aK : void 0;
      if (void 0 !== AK && iK) return (0, qK.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, qK.jsx)(iK.FriendsFeedAchievementIcon, {
          achievementKey: AK
        })
      });
      const XK = "played" === wK.ffKind && null !== wK.ffMinutes ? "stopwatch" : PK.g[wK.ffKind];
      return (0, qK.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${wK.ffKind}`,
        children: (0, qK.jsx)(RK.b, {
          name: XK
        })
      })
    }

    function NK(KK) {
      let {
        entry: wK,
        achievements: iK,
        beyondNamed: aK
      } = KK;
      const {
        t: AK
      } = (0, WK.C)(), [XK, VK] = (0, pK.useState)(!1), rK = (0, pK.useRef)(null), QK = HK(wK, iK);
      if ((0, pK.useEffect)((() => {
          var KK;
          XK && (null === (KK = rK.current) || void 0 === KK || KK.focus())
        }), [XK]), "achievements" !== wK.ffKind || !iK || 0 === QK.length) return null;
      if (1 === QK.length) return (0, qK.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: iK.getFriendsFeedAchievementDescription(QK[0])
      });
      const UK = aK ? QK.slice(1) : QK,
        vK = QK.length - UK.length,
        sK = aK ? 1 / 0 : PK.e,
        {
          listed: jK,
          more: tK,
          canOpen: cK
        } = (0, PK.m)(UK, wK.ffCount - vK, XK, sK);
      return (0, qK.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [jK.map(((KK, wK) => {
          const pK = XK && wK === sK;
          return (0, qK.jsxs)("li", {
            ref: pK ? rK : void 0,
            tabIndex: pK ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [iK.hasFriendsFeedAchievementIcon(KK) ? (0, qK.jsx)(iK.FriendsFeedAchievementIcon, {
              achievementKey: KK
            }) : (0, qK.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, qK.jsx)(RK.b, {
                name: PK.g.achievements
              })
            }), (0, qK.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, qK.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: iK.getFriendsFeedAchievementTitle(KK)
              }), (0, qK.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: iK.getFriendsFeedAchievementDescription(KK)
              })]
            })]
          }, KK)
        })), tK > 0 && (0, qK.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: cK ? (0, qK.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              VK(!0)
            },
            children: AK("friendsFeed:andMore", {
              count: tK
            })
          }) : AK("friendsFeed:andMore", {
            count: tK
          })
        })]
      })
    }
    const bK = (0, pK.memo)((function(KK) {
      let {
        entry: wK,
        player: iK,
        isYou: aK,
        names: AK,
        nowMs: VK,
        achievements: rK,
        expanded: QK
      } = KK;
      const {
        t: UK,
        selectedLanguage: vK
      } = (0, WK.C)(), sK = HK(wK, rK).length, jK = QK && sK >= 2, [tK, RK] = (0, pK.useState)(!1), cK = !jK && sK >= 2, uK = (0, PK.j)(UK, wK, aK, jK ? function(KK) {
        return {
          ...KK,
          achievementTitle: () => null
        }
      }(AK) : AK), YK = "homePage:profileTimeAgo", gK = "streakMilestone" === wK.ffKind || "streakLost" === wK.ffKind ? null : UK(YK, {
        time: (0, XK.T)((0, WK.m)(vK.code, YK), wK.ffAt, VK)
      });
      return (0, qK.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, qK.jsx)(CK, {
          player: iK,
          isYou: aK
        }), (0, qK.jsx)(hK, {
          entry: wK,
          achievements: rK,
          listed: jK
        }), (0, qK.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, PK.s)(UK, uK).map(((KK, wK) => {
            if ("ffText" in KK) return (0, qK.jsx)("span", {
              children: KK.ffText
            }, wK);
            if ("ffGame" in KK) return (0, qK.jsx)(JK, {
              game: KK.ffGame
            }, wK);
            if ("more" === KK.ffSlot) {
              const KK = UK("friendsFeed:achievementMore", {
                count: uK.values.count
              });
              return cK ? (0, qK.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": tK,
                onClick: () => {
                  RK((KK => !KK))
                },
                children: KK
              }, wK) : (0, qK.jsx)("span", {
                children: KK
              }, wK)
            }
            return "player" === KK.ffSlot ? (0, qK.jsx)(DK, {
              player: iK,
              isYou: aK
            }, wK) : (0, qK.jsx)(JK, {
              game: uK.game
            }, wK)
          }))
        }), null !== gK && (0, qK.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: gK
        }), (QK || cK && tK) && (0, qK.jsx)(NK, {
          entry: wK,
          achievements: rK,
          beyondNamed: !QK
        })]
      })
    }));

    function CK(KK) {
      var wK;
      let {
        player: iK,
        isYou: pK
      } = KK;
      const aK = (0, qK.jsx)(sK.b, {
        cosmetics: null !== (wK = null === iK || void 0 === iK ? void 0 : iK.ffCosmetics) && void 0 !== wK ? wK : {}
      });
      return pK || !iK ? (0, qK.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: aK
      }) : (0, qK.jsx)(tK.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, VK.i)({
          urlId: iK.ffUrlId,
          name: iK.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: aK
      })
    }

    function DK(KK) {
      let {
        player: wK,
        isYou: iK
      } = KK;
      const {
        t: pK
      } = (0, WK.C)();
      return iK || !wK ? (0, qK.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: iK ? pK("friendsFeed:you") : "?"
      }) : (0, qK.jsx)(tK.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, VK.i)({
          urlId: wK.ffUrlId,
          name: wK.ffName
        }),
        children: wK.ffName
      })
    }

    function JK(KK) {
      let {
        game: wK
      } = KK;
      return wK ? null === wK.path ? (0, qK.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: wK.name
      }) : (0, qK.jsx)(tK.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: wK.path,
        children: wK.name
      }) : null
    }

    function MK(KK) {
      let {
        feed: wK
      } = KK;
      return 0 === wK.entries.length ? null : (0, qK.jsx)(OK, {
        feed: wK
      })
    }

    function OK(KK) {
      let {
        feed: wK
      } = KK;
      const {
        t: iK
      } = (0, WK.C)(), [aK, AK] = (0, pK.useState)(gK), XK = (0, pK.useMemo)((() => (0, PK.o)(wK.entries)), [wK]), VK = aK >= XK.length;
      return (0, qK.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, qK.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: iK(wK.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, qK.jsx)(dK, {
          feed: wK,
          entries: XK.slice(0, wK.isOwn ? gK : aK),
          expanded: !1
        }), XK.length > gK && (wK.isOwn ? (0, qK.jsx)(tK.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: YK.d,
          children: iK("friendsFeed:seeAll")
        }) : (0, qK.jsx)(jK.c, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            AK((KK => VK ? gK : KK + IK))
          },
          children: iK(VK ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function dK(KK) {
      let {
        feed: wK,
        entries: iK,
        expanded: aK
      } = KK;
      const {
        t: XK,
        selectedLanguage: VK
      } = (0, WK.C)(), rK = function() {
        const [KK, wK] = (0, pK.useState)(null);
        return (0, pK.useEffect)((() => {
          let KK = !1;
          return null === LK || void 0 === LK || LK().then((iK => {
            KK || wK(iK)
          })).catch((KK => {
            console.error("Failed to load achievement titles", KK)
          })), () => {
            KK = !0
          }
        }), []), KK
      }(), sK = wK.fetchedAt, jK = (0, pK.useMemo)((() => ({
        bloxdGame: KK => function(KK, wK) {
          const iK = (0, uK.p)(wK),
            pK = (0, uK.b)(KK, iK);
          return null === pK ? null : {
            name: pK,
            path: "classic_worlds" === iK ? null : (0, QK.D)(iK)
          }
        }(XK, KK),
        customGamePath: QK.n,
        achievementTitle: KK => {
          var wK;
          return null !== (wK = null === rK || void 0 === rK ? void 0 : rK.getFriendsFeedAchievementTitle(KK)) && void 0 !== wK ? wK : null
        },
        formatMinutes: UK.c
      })), [VK.code, rK]), tK = wK.viewerName.toLowerCase(), RK = (0, PK.n)(iK), YK = (0, WK.m)(VK.code, "friendsFeed:today"), gK = (0, cK.z)();
      return (0, qK.jsx)(vK.d, {
        level: 2,
        surface: "panel",
        className: AK()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: gK
        }),
        children: RK.map((KK => (0, qK.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, qK.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, PK.h)(XK, YK, KK.dayStart, sK)
          }), (0, qK.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: KK.entries.map(((KK, iK) => {
              const pK = wK.players[KK.ffPlayer];
              return (0, qK.jsx)(bK, {
                entry: KK,
                player: pK,
                isYou: (null === pK || void 0 === pK ? void 0 : pK.ffName.toLowerCase()) === tK,
                names: jK,
                nowMs: sK,
                achievements: rK,
                expanded: aK
              }, `${KK.ffKind}|${KK.ffPlayer}|${KK.ffAt}|${iK}`)
            }))
          })]
        }, KK.dayStart)))
      })
    }
  },
  10930: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      g: () => AK,
      h: () => YK,
      j: () => rK,
      m: () => VK,
      n: () => uK,
      o: () => PK,
      s: () => vK
    });
    var pK = iK(10936),
      aK = iK(146);
    const AK = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      XK = 3;

    function VK(KK, wK, iK, pK) {
      const aK = iK ? KK : KK.slice(0, pK);
      return {
        listed: aK,
        more: Math.max(0, wK - aK.length),
        canOpen: aK.length < KK.length
      }
    }

    function rK(KK, wK, iK, pK) {
      switch (wK.ffKind) {
        case "published": {
          const KK = pK.customGamePath({
            schematicId: wK.ffSchematicId,
            urlId: wK.ffGameUrlId,
            name: wK.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: wK.ffGameName,
              path: KK
            }
          }
        }
        case "achievements": {
          const KK = wK.ffKeys.map(pK.achievementTitle).find((KK => null !== KK));
          if (KK) {
            const iK = wK.ffCount - 1;
            return iK > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: KK,
                count: iK
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: KK
              },
              game: null
            }
          }
          return 1 === wK.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: wK.ffCount
            },
            game: null
          }
        }
        case "played": {
          var aK;
          const iK = function(KK) {
            const wK = [];
            for (const iK of KK) {
              const KK = null === iK.game.path ? wK.find((KK => null === KK.game.path && KK.game.name === iK.game.name)) : void 0;
              KK ? KK.minutes = null === KK.minutes || null === iK.minutes ? null : KK.minutes + iK.minutes : wK.push({
                ...iK
              })
            }
            return wK.sort(((KK, wK) => {
              var iK, pK;
              return (null !== (iK = wK.minutes) && void 0 !== iK ? iK : -1) - (null !== (pK = KK.minutes) && void 0 !== pK ? pK : -1)
            }))
          }((null !== (aK = wK.ffPlays) && void 0 !== aK ? aK : [wK]).map((wK => ({
            game: QK(KK, wK, pK),
            minutes: wK.ffMinutes
          }))));
          if (iK.length >= 2) {
            const KK = iK.map((KK => {
              let {
                game: wK,
                minutes: iK
              } = KK;
              return {
                game: wK,
                time: null === iK ? null : pK.formatMinutes(iK)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: KK
            }
          }
          const {
            game: AK,
            minutes: XK
          } = iK[0];
          return null === XK ? {
            key: "friendsFeed:played",
            values: {},
            game: AK
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: pK.formatMinutes(XK)
            },
            game: AK
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: wK.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: iK ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: wK.ffDays
            }, game: null
          }
      }
    }

    function QK(KK, wK, iK) {
      const pK = wK.ffPlayed;
      var aK;
      return "ffGame" in pK ? null !== (aK = iK.bloxdGame(pK.ffGame)) && void 0 !== aK ? aK : {
        name: KK("friendsFeed:aGame"),
        path: null
      } : null === pK.ffGameName || null === pK.ffSchematicId ? {
        name: KK("friendsFeed:aWorld"),
        path: null
      } : {
        name: pK.ffGameName,
        path: iK.customGamePath({
          schematicId: pK.ffSchematicId,
          urlId: pK.ffGameUrlId,
          name: pK.ffGameName
        })
      }
    }
    const WK = "\0";

    function UK(KK) {
      return KK.split(WK).map(((KK, wK) => wK % 2 === 1 ? {
        ffSlotName: KK
      } : {
        ffText: KK
      }))
    }

    function vK(KK, wK) {
      return UK(KK(wK.key, {
        ...wK.values,
        player: `${WK}player${WK}`,
        game: `${WK}game${WK}`,
        games: `${WK}games${WK}`,
        more: `${WK}more${WK}`
      })).flatMap((iK => {
        return "ffText" in iK ? [iK] : "games" === iK.ffSlotName ? function(KK, wK) {
          return wK.flatMap(((wK, iK) => {
            const pK = 0 === iK ? [] : [{
              ffText: KK("friendsFeed:listSeparator")
            }];
            if (null === wK.time) return [...pK, {
              ffGame: wK.game
            }];
            const aK = UK(KK("friendsFeed:gameFor", {
              game: `${WK}game${WK}`,
              time: wK.time
            })).map((KK => "ffText" in KK ? KK : {
              ffGame: wK.game
            }));
            return [...pK, ...aK]
          }))
        }(KK, null !== (pK = wK.games) && void 0 !== pK ? pK : []) : [{
          ffSlot: iK.ffSlotName
        }];
        var pK
      })).filter((KK => !("ffText" in KK) || "" !== KK.ffText))
    }

    function sK(KK) {
      const wK = new Date(KK);
      return wK.setHours(0, 0, 0, 0), wK.getTime()
    }

    function jK(KK) {
      const wK = KK.ffPlayed;
      return "ffGame" in wK || null !== wK.ffSchematicId ? "ffGame" in wK ? `g${wK.ffGame}` : `c${wK.ffSchematicId}` : null
    }

    function tK(KK) {
      switch (KK.ffKind) {
        case "played":
          return `${KK.ffPlayer}|played|${sK(KK.ffAt)}`;
        case "achievements":
          return `${KK.ffPlayer}|achievements|${sK(KK.ffAt)}`;
        default:
          return null
      }
    }

    function RK(KK, wK) {
      var iK, pK;
      return (null !== (iK = wK.ffMinutes) && void 0 !== iK ? iK : -1) - (null !== (pK = KK.ffMinutes) && void 0 !== pK ? pK : -1) || wK.ffAt - KK.ffAt
    }

    function cK(KK, wK) {
      if ("played" === KK.ffKind && "played" === wK.ffKind) {
        const {
          ffPlays: iK,
          ...pK
        } = KK, aK = function(KK, wK) {
          const iK = jK(wK),
            pK = null === iK ? -1 : KK.findIndex((KK => jK(KK) === iK));
          if (-1 === pK) return [...KK, wK];
          const aK = KK[pK],
            AK = null === aK.ffMinutes || null === wK.ffMinutes ? null : aK.ffMinutes + wK.ffMinutes;
          return KK.map(((KK, iK) => iK === pK ? {
            ...aK,
            ffAt: Math.max(aK.ffAt, wK.ffAt),
            ffMinutes: AK
          } : KK))
        }(null !== iK && void 0 !== iK ? iK : [pK], wK), AK = Math.max(KK.ffAt, wK.ffAt);
        if (1 === aK.length) return {
          ...aK[0],
          ffAt: AK
        };
        const XK = [...aK].sort(RK);
        return {
          ...XK[0],
          ffAt: AK,
          ffPlays: XK
        }
      }
      if ("achievements" === KK.ffKind && "achievements" === wK.ffKind) {
        const iK = Array.from(new Set([...KK.ffKeys, ...wK.ffKeys])).slice(0, pK.d);
        return {
          ...KK,
          ffAt: Math.max(KK.ffAt, wK.ffAt),
          ffKeys: iK,
          ffCount: KK.ffCount + wK.ffCount
        }
      }
      return KK
    }

    function PK(KK) {
      const wK = [],
        iK = new Map;
      for (const pK of function(KK) {
          return KK.map((KK => {
            if ("streakMilestone" !== KK.ffKind && "streakLost" !== KK.ffKind || KK.ffAt % aK.d !== aK.d - 1) return KK;
            const wK = new Date(KK.ffAt),
              iK = new Date(wK.getUTCFullYear(), wK.getUTCMonth(), wK.getUTCDate(), 12).getTime();
            return {
              ...KK,
              ffAt: Math.min(KK.ffAt, iK)
            }
          })).sort(((KK, wK) => wK.ffAt - KK.ffAt))
        }(KK)) {
        const KK = tK(pK),
          aK = null === KK ? void 0 : iK.get(KK);
        void 0 === aK ? (null !== KK && iK.set(KK, wK.length), wK.push(pK)) : wK[aK] = cK(wK[aK], pK)
      }
      return wK
    }

    function uK(KK) {
      const wK = [];
      for (const iK of KK) {
        const KK = sK(iK.ffAt),
          pK = wK[wK.length - 1];
        (null === pK || void 0 === pK ? void 0 : pK.dayStart) === KK ? pK.entries.push(iK) : wK.push({
          dayStart: KK,
          entries: [iK]
        })
      }
      return wK
    }

    function YK(KK, wK, iK, pK) {
      const aK = sK(pK);
      if (iK >= aK) return KK("friendsFeed:today");
      const AK = new Date(aK);
      return AK.setDate(AK.getDate() - 1), iK >= AK.getTime() ? KK("friendsFeed:yesterday") : new Date(iK).toLocaleDateString(wK, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);