export const id = 184;
export const ids = [184];
export const modules = {
  43807: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      FeedRowAchievements: () => WI,
      FriendsFeedList: () => NI,
      default: () => OI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(441),
      SI = eI(748),
      fI = eI(4340),
      GI = eI(1957),
      uI = eI(1438),
      yI = eI(5036),
      TI = eI(1533),
      HI = eI(4081),
      vI = eI(2896),
      cI = eI(1921),
      JI = eI(1771),
      BI = eI(1360),
      hI = eI(9871),
      pI = eI(3030);
    var zI = eI(7437),
      dI = eI(1336);
    const CI = 5,
      wI = 10,
      mI = (0, fI.d)() ? () => Promise.all([eI.e(314), eI.e(313)]).then((() => eI(55444))) : null;

    function UI(II, LI) {
      return "achievements" === II.ffKind && LI ? II.ffKeys.filter((II => null !== LI.getFriendsFeedAchievementTitle(II))) : []
    }

    function sI(II) {
      let {
        entry: LI,
        achievements: eI,
        listed: AI
      } = II;
      const XI = AI ? void 0 : UI(LI, eI)[0],
        aI = void 0 !== XI && !0 === (null === eI || void 0 === eI ? void 0 : eI.hasFriendsFeedAchievementIcon(XI)) ? XI : void 0;
      if (void 0 !== aI && eI) return (0, dI.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, dI.jsx)(eI.FriendsFeedAchievementIcon, {
          achievementKey: aI
        })
      });
      const KI = "played" === LI.ffKind && null !== LI.ffMinutes ? "stopwatch" : hI.h[LI.ffKind];
      return (0, dI.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${LI.ffKind}`,
        children: (0, dI.jsx)(JI.d, {
          name: KI
        })
      })
    }

    function WI(II) {
      let {
        entry: LI,
        achievements: eI,
        beyondNamed: XI
      } = II;
      const {
        t: aI
      } = (0, uI.C)(), [KI, SI] = (0, AI.useState)(!1), fI = (0, AI.useRef)(null), GI = UI(LI, eI);
      if ((0, AI.useEffect)((() => {
          var II;
          KI && (null === (II = fI.current) || void 0 === II || II.focus())
        }), [KI]), "achievements" !== LI.ffKind || !eI || 0 === GI.length) return null;
      if (1 === GI.length) return (0, dI.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: eI.getFriendsFeedAchievementDescription(GI[0])
      });
      const yI = XI ? GI.slice(1) : GI,
        TI = GI.length - yI.length,
        HI = XI ? 1 / 0 : hI.d,
        {
          listed: vI,
          more: cI,
          canOpen: BI
        } = (0, hI.m)(yI, LI.ffCount - TI, KI, HI);
      return (0, dI.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [vI.map(((II, LI) => {
          const AI = KI && LI === HI;
          return (0, dI.jsxs)("li", {
            ref: AI ? fI : void 0,
            tabIndex: AI ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [eI.hasFriendsFeedAchievementIcon(II) ? (0, dI.jsx)(eI.FriendsFeedAchievementIcon, {
              achievementKey: II
            }) : (0, dI.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, dI.jsx)(JI.d, {
                name: hI.h.achievements
              })
            }), (0, dI.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, dI.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: eI.getFriendsFeedAchievementTitle(II)
              }), (0, dI.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: eI.getFriendsFeedAchievementDescription(II)
              })]
            })]
          }, II)
        })), cI > 0 && (0, dI.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: BI ? (0, dI.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              SI(!0)
            },
            children: aI("friendsFeed:andMore", {
              count: cI
            })
          }) : aI("friendsFeed:andMore", {
            count: cI
          })
        })]
      })
    }
    const FI = (0, AI.memo)((function(II) {
      let {
        entry: LI,
        player: eI,
        isYou: XI,
        names: aI,
        nowMs: SI,
        achievements: fI,
        expanded: GI
      } = II;
      const {
        t: yI,
        selectedLanguage: TI
      } = (0, uI.C)(), HI = UI(LI, fI).length, vI = GI && HI >= 2, [cI, JI] = (0, AI.useState)(!1), BI = !vI && HI >= 2, pI = (0, hI.k)(yI, LI, XI, vI ? function(II) {
        return {
          ...II,
          achievementTitle: () => null
        }
      }(aI) : aI), zI = "homePage:profileTimeAgo", CI = "streakMilestone" === LI.ffKind || "streakLost" === LI.ffKind ? null : yI(zI, {
        time: (0, KI.Y)((0, uI.o)(TI.code, zI), LI.ffAt, SI)
      });
      return (0, dI.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, dI.jsx)(lI, {
          player: eI,
          isYou: XI
        }), (0, dI.jsx)(sI, {
          entry: LI,
          achievements: fI,
          listed: vI
        }), (0, dI.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, hI.s)(yI, pI).map(((II, LI) => {
            if ("ffText" in II) return (0, dI.jsx)("span", {
              children: II.ffText
            }, LI);
            if ("ffGame" in II) return (0, dI.jsx)(DI, {
              game: II.ffGame
            }, LI);
            if ("more" === II.ffSlot) {
              const II = yI("friendsFeed:achievementMore", {
                count: pI.values.count
              });
              return BI ? (0, dI.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": cI,
                onClick: () => {
                  JI((II => !II))
                },
                children: II
              }, LI) : (0, dI.jsx)("span", {
                children: II
              }, LI)
            }
            return "player" === II.ffSlot ? (0, dI.jsx)(nI, {
              player: eI,
              isYou: XI
            }, LI) : (0, dI.jsx)(DI, {
              game: pI.game
            }, LI)
          }))
        }), null !== CI && (0, dI.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: CI
        }), (GI || BI && cI) && (0, dI.jsx)(WI, {
          entry: LI,
          achievements: fI,
          beyondNamed: !GI
        })]
      })
    }));

    function lI(II) {
      var LI;
      let {
        player: eI,
        isYou: AI
      } = II;
      const XI = (0, dI.jsx)(HI.c, {
        cosmetics: null !== (LI = null === eI || void 0 === eI ? void 0 : eI.ffCosmetics) && void 0 !== LI ? LI : {}
      });
      return AI || !eI ? (0, dI.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: XI
      }) : (0, dI.jsx)(cI.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, SI.h)({
          urlId: eI.ffUrlId,
          name: eI.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: XI
      })
    }

    function nI(II) {
      let {
        player: LI,
        isYou: eI
      } = II;
      const {
        t: AI
      } = (0, uI.C)();
      return eI || !LI ? (0, dI.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: eI ? AI("friendsFeed:you") : "?"
      }) : (0, dI.jsx)(cI.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, SI.h)({
          urlId: LI.ffUrlId,
          name: LI.ffName
        }),
        children: LI.ffName
      })
    }

    function DI(II) {
      let {
        game: LI
      } = II;
      return LI ? null === LI.path ? (0, dI.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: LI.name
      }) : (0, dI.jsx)(cI.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: LI.path,
        children: LI.name
      }) : null
    }

    function OI(II) {
      let {
        feed: LI
      } = II;
      return 0 === LI.entries.length ? null : (0, dI.jsx)(MI, {
        feed: LI
      })
    }

    function MI(II) {
      let {
        feed: LI
      } = II;
      const {
        t: eI
      } = (0, uI.C)(), [XI, aI] = (0, AI.useState)(CI), KI = (0, AI.useMemo)((() => (0, hI.q)(LI.entries)), [LI]), SI = XI >= KI.length;
      return (0, dI.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, dI.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: eI(LI.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, dI.jsx)(NI, {
          feed: LI,
          entries: KI.slice(0, LI.isOwn ? CI : XI),
          expanded: !1
        }), KI.length > CI && (LI.isOwn ? (0, dI.jsx)(cI.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: zI.c,
          children: eI("friendsFeed:seeAll")
        }) : (0, dI.jsx)(vI.b, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            aI((II => SI ? CI : II + wI))
          },
          children: eI(SI ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function NI(II) {
      let {
        feed: LI,
        entries: eI,
        expanded: XI
      } = II;
      const {
        t: KI,
        selectedLanguage: SI
      } = (0, uI.C)(), fI = function() {
        const [II, LI] = (0, AI.useState)(null);
        return (0, AI.useEffect)((() => {
          let II = !1;
          return null === mI || void 0 === mI || mI().then((eI => {
            II || LI(eI)
          })).catch((II => {
            console.error("Failed to load achievement titles", II)
          })), () => {
            II = !0
          }
        }), []), II
      }(), HI = LI.fetchedAt, vI = (0, AI.useMemo)((() => ({
        bloxdGame: II => function(II, LI) {
          const eI = (0, pI.o)(LI),
            AI = (0, pI.b)(II, eI);
          return null === AI ? null : {
            name: AI,
            path: "classic_worlds" === eI ? null : (0, GI.u)(eI)
          }
        }(KI, II),
        customGamePath: GI.j,
        achievementTitle: II => {
          var LI;
          return null !== (LI = null === fI || void 0 === fI ? void 0 : fI.getFriendsFeedAchievementTitle(II)) && void 0 !== LI ? LI : null
        },
        formatMinutes: yI.d
      })), [SI.code, fI]), cI = LI.viewerName.toLowerCase(), JI = (0, hI.n)(eI), zI = (0, uI.o)(SI.code, "friendsFeed:today"), CI = (0, BI.u)();
      return (0, dI.jsx)(TI.b, {
        level: 2,
        surface: "panel",
        className: aI()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: CI
        }),
        children: JI.map((II => (0, dI.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, dI.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, hI.i)(KI, zI, II.dayStart, HI)
          }), (0, dI.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: II.entries.map(((II, eI) => {
              const AI = LI.players[II.ffPlayer];
              return (0, dI.jsx)(FI, {
                entry: II,
                player: AI,
                isYou: (null === AI || void 0 === AI ? void 0 : AI.ffName.toLowerCase()) === cI,
                names: vI,
                nowMs: HI,
                achievements: fI,
                expanded: XI
              }, `${II.ffKind}|${II.ffPlayer}|${II.ffAt}|${eI}`)
            }))
          })]
        }, II.dayStart)))
      })
    }
  },
  9871: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      h: () => aI,
      i: () => zI,
      k: () => fI,
      m: () => SI,
      n: () => pI,
      q: () => hI,
      s: () => TI
    });
    var AI = eI(9876),
      XI = eI(441);
    const aI = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      KI = 3;

    function SI(II, LI, eI, AI) {
      const XI = eI ? II : II.slice(0, AI);
      return {
        listed: XI,
        more: Math.max(0, LI - XI.length),
        canOpen: XI.length < II.length
      }
    }

    function fI(II, LI, eI, AI) {
      switch (LI.ffKind) {
        case "published": {
          const II = AI.customGamePath({
            schematicId: LI.ffSchematicId,
            urlId: LI.ffGameUrlId,
            name: LI.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: LI.ffGameName,
              path: II
            }
          }
        }
        case "achievements": {
          const II = LI.ffKeys.map(AI.achievementTitle).find((II => null !== II));
          if (II) {
            const eI = LI.ffCount - 1;
            return eI > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: II,
                count: eI
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: II
              },
              game: null
            }
          }
          return 1 === LI.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: LI.ffCount
            },
            game: null
          }
        }
        case "played": {
          var XI;
          const eI = function(II) {
            const LI = [];
            for (const eI of II) {
              const II = null === eI.game.path ? LI.find((II => null === II.game.path && II.game.name === eI.game.name)) : void 0;
              II ? II.minutes = null === II.minutes || null === eI.minutes ? null : II.minutes + eI.minutes : LI.push({
                ...eI
              })
            }
            return LI.sort(((II, LI) => {
              var eI, AI;
              return (null !== (eI = LI.minutes) && void 0 !== eI ? eI : -1) - (null !== (AI = II.minutes) && void 0 !== AI ? AI : -1)
            }))
          }((null !== (XI = LI.ffPlays) && void 0 !== XI ? XI : [LI]).map((LI => ({
            game: GI(II, LI, AI),
            minutes: LI.ffMinutes
          }))));
          if (eI.length >= 2) {
            const II = eI.map((II => {
              let {
                game: LI,
                minutes: eI
              } = II;
              return {
                game: LI,
                time: null === eI ? null : AI.formatMinutes(eI)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: II
            }
          }
          const {
            game: aI,
            minutes: KI
          } = eI[0];
          return null === KI ? {
            key: "friendsFeed:played",
            values: {},
            game: aI
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: AI.formatMinutes(KI)
            },
            game: aI
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: LI.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: eI ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: LI.ffDays
            }, game: null
          }
      }
    }

    function GI(II, LI, eI) {
      const AI = LI.ffPlayed;
      var XI;
      return "ffGame" in AI ? null !== (XI = eI.bloxdGame(AI.ffGame)) && void 0 !== XI ? XI : {
        name: II("friendsFeed:aGame"),
        path: null
      } : null === AI.ffGameName || null === AI.ffSchematicId ? {
        name: II("friendsFeed:aWorld"),
        path: null
      } : {
        name: AI.ffGameName,
        path: eI.customGamePath({
          schematicId: AI.ffSchematicId,
          urlId: AI.ffGameUrlId,
          name: AI.ffGameName
        })
      }
    }
    const uI = "\0";

    function yI(II) {
      return II.split(uI).map(((II, LI) => LI % 2 === 1 ? {
        ffSlotName: II
      } : {
        ffText: II
      }))
    }

    function TI(II, LI) {
      return yI(II(LI.key, {
        ...LI.values,
        player: `${uI}player${uI}`,
        game: `${uI}game${uI}`,
        games: `${uI}games${uI}`,
        more: `${uI}more${uI}`
      })).flatMap((eI => {
        return "ffText" in eI ? [eI] : "games" === eI.ffSlotName ? function(II, LI) {
          return LI.flatMap(((LI, eI) => {
            const AI = 0 === eI ? [] : [{
              ffText: II("friendsFeed:listSeparator")
            }];
            if (null === LI.time) return [...AI, {
              ffGame: LI.game
            }];
            const XI = yI(II("friendsFeed:gameFor", {
              game: `${uI}game${uI}`,
              time: LI.time
            })).map((II => "ffText" in II ? II : {
              ffGame: LI.game
            }));
            return [...AI, ...XI]
          }))
        }(II, null !== (AI = LI.games) && void 0 !== AI ? AI : []) : [{
          ffSlot: eI.ffSlotName
        }];
        var AI
      })).filter((II => !("ffText" in II) || "" !== II.ffText))
    }

    function HI(II) {
      const LI = new Date(II);
      return LI.setHours(0, 0, 0, 0), LI.getTime()
    }

    function vI(II) {
      const LI = II.ffPlayed;
      return "ffGame" in LI || null !== LI.ffSchematicId ? "ffGame" in LI ? `g${LI.ffGame}` : `c${LI.ffSchematicId}` : null
    }

    function cI(II) {
      switch (II.ffKind) {
        case "played":
          return `${II.ffPlayer}|played|${HI(II.ffAt)}`;
        case "achievements":
          return `${II.ffPlayer}|achievements|${HI(II.ffAt)}`;
        default:
          return null
      }
    }

    function JI(II, LI) {
      var eI, AI;
      return (null !== (eI = LI.ffMinutes) && void 0 !== eI ? eI : -1) - (null !== (AI = II.ffMinutes) && void 0 !== AI ? AI : -1) || LI.ffAt - II.ffAt
    }

    function BI(II, LI) {
      if ("played" === II.ffKind && "played" === LI.ffKind) {
        const {
          ffPlays: eI,
          ...AI
        } = II, XI = function(II, LI) {
          const eI = vI(LI),
            AI = null === eI ? -1 : II.findIndex((II => vI(II) === eI));
          if (-1 === AI) return [...II, LI];
          const XI = II[AI],
            aI = null === XI.ffMinutes || null === LI.ffMinutes ? null : XI.ffMinutes + LI.ffMinutes;
          return II.map(((II, eI) => eI === AI ? {
            ...XI,
            ffAt: Math.max(XI.ffAt, LI.ffAt),
            ffMinutes: aI
          } : II))
        }(null !== eI && void 0 !== eI ? eI : [AI], LI), aI = Math.max(II.ffAt, LI.ffAt);
        if (1 === XI.length) return {
          ...XI[0],
          ffAt: aI
        };
        const KI = [...XI].sort(JI);
        return {
          ...KI[0],
          ffAt: aI,
          ffPlays: KI
        }
      }
      if ("achievements" === II.ffKind && "achievements" === LI.ffKind) {
        const eI = Array.from(new Set([...II.ffKeys, ...LI.ffKeys])).slice(0, AI.d);
        return {
          ...II,
          ffAt: Math.max(II.ffAt, LI.ffAt),
          ffKeys: eI,
          ffCount: II.ffCount + LI.ffCount
        }
      }
      return II
    }

    function hI(II) {
      const LI = [],
        eI = new Map;
      for (const AI of function(II) {
          return II.map((II => {
            if ("streakMilestone" !== II.ffKind && "streakLost" !== II.ffKind || II.ffAt % XI.f !== XI.f - 1) return II;
            const LI = new Date(II.ffAt),
              eI = new Date(LI.getUTCFullYear(), LI.getUTCMonth(), LI.getUTCDate(), 12).getTime();
            return {
              ...II,
              ffAt: Math.min(II.ffAt, eI)
            }
          })).sort(((II, LI) => LI.ffAt - II.ffAt))
        }(II)) {
        const II = cI(AI),
          XI = null === II ? void 0 : eI.get(II);
        void 0 === XI ? (null !== II && eI.set(II, LI.length), LI.push(AI)) : LI[XI] = BI(LI[XI], AI)
      }
      return LI
    }

    function pI(II) {
      const LI = [];
      for (const eI of II) {
        const II = HI(eI.ffAt),
          AI = LI[LI.length - 1];
        (null === AI || void 0 === AI ? void 0 : AI.dayStart) === II ? AI.entries.push(eI) : LI.push({
          dayStart: II,
          entries: [eI]
        })
      }
      return LI
    }

    function zI(II, LI, eI, AI) {
      const XI = HI(AI);
      if (eI >= XI) return II("friendsFeed:today");
      const aI = new Date(XI);
      return aI.setDate(aI.getDate() - 1), eI >= aI.getTime() ? II("friendsFeed:yesterday") : new Date(eI).toLocaleDateString(LI, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);