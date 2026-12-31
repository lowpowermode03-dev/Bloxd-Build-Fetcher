export const id = 188;
export const ids = [188];
export const modules = {
  44834: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      FeedRowAchievements: () => ZU,
      FriendsFeedList: () => GU,
      default: () => NU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(153),
      HU = aU(783),
      sU = aU(5328),
      hU = aU(2105),
      DU = aU(1609),
      vU = aU(6078),
      AU = aU(1651),
      nU = aU(3787),
      MU = aU(3166),
      KU = aU(2071),
      VU = aU(1932),
      bU = aU(1473),
      CU = aU(10953),
      rU = aU(3328);

    function TU(UU, pU) {
      const aU = (0, rU.p)(pU),
        EU = (0, rU.e)(UU, aU);
      return null === EU ? null : {
        name: EU,
        path: "classic_worlds" === aU ? null : (0, hU.A)(aU)
      }
    }
    var fU = aU(8408),
      WU = aU(1455);
    const qU = 5,
      lU = 10,
      RU = (0, sU.c)() ? () => Promise.all([aU.e(322), aU.e(321)]).then((() => aU(56578))) : null;

    function FU() {
      const [UU, pU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        let UU = !1;
        return null === RU || void 0 === RU || RU().then((aU => {
          UU || pU(aU)
        })).catch((UU => {
          console.error("Failed to load achievement titles", UU)
        })), () => {
          UU = !0
        }
      }), []), UU
    }

    function PU(UU, pU) {
      return "achievements" === UU.ffKind && pU ? UU.ffKeys.filter((UU => null !== pU.getFriendsFeedAchievementTitle(UU))) : []
    }

    function IU(UU) {
      let {
        entry: pU,
        achievements: aU,
        listed: EU
      } = UU;
      const cU = EU ? void 0 : PU(pU, aU)[0],
        XU = void 0 !== cU && !0 === (null === aU || void 0 === aU ? void 0 : aU.hasFriendsFeedAchievementIcon(cU)) ? cU : void 0;
      if (void 0 !== XU && aU) return (0, WU.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, WU.jsx)(aU.FriendsFeedAchievementIcon, {
          achievementKey: XU
        })
      });
      const dU = "played" === pU.ffKind && null !== pU.ffMinutes ? "stopwatch" : CU.g[pU.ffKind];
      return (0, WU.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${pU.ffKind}`,
        children: (0, WU.jsx)(VU.d, {
          name: dU
        })
      })
    }

    function ZU(UU) {
      let {
        entry: pU,
        achievements: aU,
        beyondNamed: cU
      } = UU;
      const {
        t: XU
      } = (0, DU.J)(), [dU, HU] = (0, EU.useState)(!1), sU = (0, EU.useRef)(null), hU = PU(pU, aU);
      if ((0, EU.useEffect)((() => {
          var UU;
          dU && (null === (UU = sU.current) || void 0 === UU || UU.focus())
        }), [dU]), "achievements" !== pU.ffKind || !aU || 0 === hU.length) return null;
      if (1 === hU.length) return (0, WU.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: aU.getFriendsFeedAchievementDescription(hU[0])
      });
      const vU = cU ? hU.slice(1) : hU,
        AU = hU.length - vU.length,
        nU = cU ? 1 / 0 : CU.d,
        {
          listed: MU,
          more: KU,
          canOpen: bU
        } = (0, CU.q)(vU, pU.ffCount - AU, dU, nU);
      return (0, WU.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [MU.map(((UU, pU) => {
          const EU = dU && pU === nU;
          return (0, WU.jsxs)("li", {
            ref: EU ? sU : void 0,
            tabIndex: EU ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [aU.hasFriendsFeedAchievementIcon(UU) ? (0, WU.jsx)(aU.FriendsFeedAchievementIcon, {
              achievementKey: UU
            }) : (0, WU.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, WU.jsx)(VU.d, {
                name: CU.g.achievements
              })
            }), (0, WU.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, WU.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: aU.getFriendsFeedAchievementTitle(UU)
              }), (0, WU.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: aU.getFriendsFeedAchievementDescription(UU)
              })]
            })]
          }, UU)
        })), KU > 0 && (0, WU.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: bU ? (0, WU.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              HU(!0)
            },
            children: XU("friendsFeed:andMore", {
              count: KU
            })
          }) : XU("friendsFeed:andMore", {
            count: KU
          })
        })]
      })
    }

    function xU(UU) {
      return {
        ...UU,
        achievementTitle: () => null
      }
    }
    const zU = (0, EU.memo)((function(UU) {
      let {
        entry: pU,
        player: aU,
        isYou: cU,
        names: XU,
        nowMs: HU,
        achievements: sU,
        expanded: hU
      } = UU;
      const {
        t: vU,
        selectedLanguage: AU
      } = (0, DU.J)(), nU = PU(pU, sU).length, MU = hU && nU >= 2, [KU, VU] = (0, EU.useState)(!1), bU = !MU && nU >= 2, rU = (0, CU.n)(vU, pU, cU, MU ? xU(XU) : XU), TU = "homePage:profileTimeAgo", fU = "streakMilestone" === pU.ffKind || "streakLost" === pU.ffKind ? null : vU(TU, {
        time: (0, dU.T)((0, DU.s)(AU.code, TU), pU.ffAt, HU)
      });
      return (0, WU.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, WU.jsx)(BU, {
          player: aU,
          isYou: cU
        }), (0, WU.jsx)(IU, {
          entry: pU,
          achievements: sU,
          listed: MU
        }), (0, WU.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, CU.C)(vU, rU).map(((UU, pU) => {
            if ("ffText" in UU) return (0, WU.jsx)("span", {
              children: UU.ffText
            }, pU);
            if ("ffGame" in UU) return (0, WU.jsx)(YU, {
              game: UU.ffGame
            }, pU);
            if ("more" === UU.ffSlot) {
              const UU = vU("friendsFeed:achievementMore", {
                count: rU.values.count
              });
              return bU ? (0, WU.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": KU,
                onClick: () => {
                  VU((UU => !UU))
                },
                children: UU
              }, pU) : (0, WU.jsx)("span", {
                children: UU
              }, pU)
            }
            return "player" === UU.ffSlot ? (0, WU.jsx)(uU, {
              player: aU,
              isYou: cU
            }, pU) : (0, WU.jsx)(YU, {
              game: rU.game
            }, pU)
          }))
        }), null !== fU && (0, WU.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: fU
        }), (hU || bU && KU) && (0, WU.jsx)(ZU, {
          entry: pU,
          achievements: sU,
          beyondNamed: !hU
        })]
      })
    }));

    function BU(UU) {
      var pU;
      let {
        player: aU,
        isYou: EU
      } = UU;
      const cU = (0, WU.jsx)(nU.e, {
        cosmetics: null !== (pU = null === aU || void 0 === aU ? void 0 : aU.ffCosmetics) && void 0 !== pU ? pU : {}
      });
      return EU || !aU ? (0, WU.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: cU
      }) : (0, WU.jsx)(KU.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, HU.g)({
          urlId: aU.ffUrlId,
          name: aU.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: cU
      })
    }

    function uU(UU) {
      let {
        player: pU,
        isYou: aU
      } = UU;
      const {
        t: EU
      } = (0, DU.J)();
      return aU || !pU ? (0, WU.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: aU ? EU("friendsFeed:you") : "?"
      }) : (0, WU.jsx)(KU.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, HU.g)({
          urlId: pU.ffUrlId,
          name: pU.ffName
        }),
        children: pU.ffName
      })
    }

    function YU(UU) {
      let {
        game: pU
      } = UU;
      return pU ? null === pU.path ? (0, WU.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: pU.name
      }) : (0, WU.jsx)(KU.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: pU.path,
        children: pU.name
      }) : null
    }

    function NU(UU) {
      let {
        feed: pU
      } = UU;
      return 0 === pU.entries.length ? null : (0, WU.jsx)(LU, {
        feed: pU
      })
    }

    function LU(UU) {
      let {
        feed: pU
      } = UU;
      const {
        t: aU
      } = (0, DU.J)(), [cU, XU] = (0, EU.useState)(qU), dU = (0, EU.useMemo)((() => (0, CU.y)(pU.entries)), [pU]), HU = cU >= dU.length;
      return (0, WU.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, WU.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: aU(pU.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, WU.jsx)(GU, {
          feed: pU,
          entries: dU.slice(0, pU.isOwn ? qU : cU),
          expanded: !1
        }), dU.length > qU && (pU.isOwn ? (0, WU.jsx)(KU.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: fU.d,
          children: aU("friendsFeed:seeAll")
        }) : (0, WU.jsx)(MU.d, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            XU((UU => HU ? qU : UU + lU))
          },
          children: aU(HU ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function GU(UU) {
      let {
        feed: pU,
        entries: aU,
        expanded: cU
      } = UU;
      const {
        t: dU,
        selectedLanguage: HU
      } = (0, DU.J)(), sU = FU(), nU = pU.fetchedAt, MU = (0, EU.useMemo)((() => ({
        bloxdGame: UU => TU(dU, UU),
        customGamePath: hU.l,
        achievementTitle: UU => {
          var pU;
          return null !== (pU = null === sU || void 0 === sU ? void 0 : sU.getFriendsFeedAchievementTitle(UU)) && void 0 !== pU ? pU : null
        },
        formatMinutes: vU.b
      })), [HU.code, sU]), KU = pU.viewerName.toLowerCase(), VU = (0, CU.u)(aU), rU = (0, DU.s)(HU.code, "friendsFeed:today"), fU = (0, bU.B)();
      return (0, WU.jsx)(AU.e, {
        level: 2,
        surface: "panel",
        className: XU()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: fU
        }),
        children: VU.map((UU => (0, WU.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, WU.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, CU.k)(dU, rU, UU.dayStart, nU)
          }), (0, WU.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: UU.entries.map(((UU, aU) => {
              const EU = pU.players[UU.ffPlayer];
              return (0, WU.jsx)(zU, {
                entry: UU,
                player: EU,
                isYou: (null === EU || void 0 === EU ? void 0 : EU.ffName.toLowerCase()) === KU,
                names: MU,
                nowMs: nU,
                achievements: sU,
                expanded: cU
              }, `${UU.ffKind}|${UU.ffPlayer}|${UU.ffAt}|${aU}`)
            }))
          })]
        }, UU.dayStart)))
      })
    }
  },
  10953: (UU, pU, aU) => {
    aU.d(pU, {
      C: () => MU,
      d: () => dU,
      g: () => XU,
      k: () => lU,
      n: () => sU,
      q: () => HU,
      u: () => qU,
      y: () => fU
    });
    var EU = aU(10960),
      cU = aU(153);
    const XU = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      dU = 3;

    function HU(UU, pU, aU, EU) {
      const cU = aU ? UU : UU.slice(0, EU);
      return {
        listed: cU,
        more: Math.max(0, pU - cU.length),
        canOpen: cU.length < UU.length
      }
    }

    function sU(UU, pU, aU, EU) {
      switch (pU.ffKind) {
        case "published": {
          const UU = EU.customGamePath({
            schematicId: pU.ffSchematicId,
            urlId: pU.ffGameUrlId,
            name: pU.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: pU.ffGameName,
              path: UU
            }
          }
        }
        case "achievements": {
          const UU = pU.ffKeys.map(EU.achievementTitle).find((UU => null !== UU));
          if (UU) {
            const aU = pU.ffCount - 1;
            return aU > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: UU,
                count: aU
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: UU
              },
              game: null
            }
          }
          return 1 === pU.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: pU.ffCount
            },
            game: null
          }
        }
        case "played": {
          var cU;
          const aU = hU((null !== (cU = pU.ffPlays) && void 0 !== cU ? cU : [pU]).map((pU => ({
            game: DU(UU, pU, EU),
            minutes: pU.ffMinutes
          }))));
          if (aU.length >= 2) {
            const UU = aU.map((UU => {
              let {
                game: pU,
                minutes: aU
              } = UU;
              return {
                game: pU,
                time: null === aU ? null : EU.formatMinutes(aU)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: UU
            }
          }
          const {
            game: XU,
            minutes: dU
          } = aU[0];
          return null === dU ? {
            key: "friendsFeed:played",
            values: {},
            game: XU
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: EU.formatMinutes(dU)
            },
            game: XU
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: pU.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: aU ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: pU.ffDays
            }, game: null
          }
      }
    }

    function hU(UU) {
      const pU = [];
      for (const aU of UU) {
        const UU = null === aU.game.path ? pU.find((UU => null === UU.game.path && UU.game.name === aU.game.name)) : void 0;
        UU ? UU.minutes = null === UU.minutes || null === aU.minutes ? null : UU.minutes + aU.minutes : pU.push({
          ...aU
        })
      }
      return pU.sort(((UU, pU) => {
        var aU, EU;
        return (null !== (aU = pU.minutes) && void 0 !== aU ? aU : -1) - (null !== (EU = UU.minutes) && void 0 !== EU ? EU : -1)
      }))
    }

    function DU(UU, pU, aU) {
      const EU = pU.ffPlayed;
      var cU;
      return "ffGame" in EU ? null !== (cU = aU.bloxdGame(EU.ffGame)) && void 0 !== cU ? cU : {
        name: UU("friendsFeed:aGame"),
        path: null
      } : null === EU.ffGameName || null === EU.ffSchematicId ? {
        name: UU("friendsFeed:aWorld"),
        path: null
      } : {
        name: EU.ffGameName,
        path: aU.customGamePath({
          schematicId: EU.ffSchematicId,
          urlId: EU.ffGameUrlId,
          name: EU.ffGameName
        })
      }
    }
    const vU = "\0";

    function AU(UU) {
      return UU.split(vU).map(((UU, pU) => pU % 2 === 1 ? {
        ffSlotName: UU
      } : {
        ffText: UU
      }))
    }

    function nU(UU, pU) {
      return pU.flatMap(((pU, aU) => {
        const EU = 0 === aU ? [] : [{
          ffText: UU("friendsFeed:listSeparator")
        }];
        if (null === pU.time) return [...EU, {
          ffGame: pU.game
        }];
        const cU = AU(UU("friendsFeed:gameFor", {
          game: `${vU}game${vU}`,
          time: pU.time
        })).map((UU => "ffText" in UU ? UU : {
          ffGame: pU.game
        }));
        return [...EU, ...cU]
      }))
    }

    function MU(UU, pU) {
      return AU(UU(pU.key, {
        ...pU.values,
        player: `${vU}player${vU}`,
        game: `${vU}game${vU}`,
        games: `${vU}games${vU}`,
        more: `${vU}more${vU}`
      })).flatMap((aU => {
        return "ffText" in aU ? [aU] : "games" === aU.ffSlotName ? nU(UU, null !== (EU = pU.games) && void 0 !== EU ? EU : []) : [{
          ffSlot: aU.ffSlotName
        }];
        var EU
      })).filter((UU => !("ffText" in UU) || "" !== UU.ffText))
    }

    function KU(UU) {
      const pU = new Date(UU);
      return pU.setHours(0, 0, 0, 0), pU.getTime()
    }

    function VU(UU) {
      const pU = UU.ffPlayed;
      return "ffGame" in pU || null !== pU.ffSchematicId ? "ffGame" in pU ? `g${pU.ffGame}` : `c${pU.ffSchematicId}` : null
    }

    function bU(UU) {
      switch (UU.ffKind) {
        case "played":
          return `${UU.ffPlayer}|played|${KU(UU.ffAt)}`;
        case "achievements":
          return `${UU.ffPlayer}|achievements|${KU(UU.ffAt)}`;
        default:
          return null
      }
    }

    function CU(UU, pU) {
      const aU = VU(pU),
        EU = null === aU ? -1 : UU.findIndex((UU => VU(UU) === aU));
      if (-1 === EU) return [...UU, pU];
      const cU = UU[EU],
        XU = null === cU.ffMinutes || null === pU.ffMinutes ? null : cU.ffMinutes + pU.ffMinutes;
      return UU.map(((UU, aU) => aU === EU ? {
        ...cU,
        ffAt: Math.max(cU.ffAt, pU.ffAt),
        ffMinutes: XU
      } : UU))
    }

    function rU(UU, pU) {
      var aU, EU;
      return (null !== (aU = pU.ffMinutes) && void 0 !== aU ? aU : -1) - (null !== (EU = UU.ffMinutes) && void 0 !== EU ? EU : -1) || pU.ffAt - UU.ffAt
    }

    function TU(UU, pU) {
      if ("played" === UU.ffKind && "played" === pU.ffKind) {
        const {
          ffPlays: aU,
          ...EU
        } = UU, cU = CU(null !== aU && void 0 !== aU ? aU : [EU], pU), XU = Math.max(UU.ffAt, pU.ffAt);
        if (1 === cU.length) return {
          ...cU[0],
          ffAt: XU
        };
        const dU = [...cU].sort(rU);
        return {
          ...dU[0],
          ffAt: XU,
          ffPlays: dU
        }
      }
      if ("achievements" === UU.ffKind && "achievements" === pU.ffKind) {
        const aU = Array.from(new Set([...UU.ffKeys, ...pU.ffKeys])).slice(0, EU.d);
        return {
          ...UU,
          ffAt: Math.max(UU.ffAt, pU.ffAt),
          ffKeys: aU,
          ffCount: UU.ffCount + pU.ffCount
        }
      }
      return UU
    }

    function fU(UU) {
      const pU = [],
        aU = new Map;
      for (const EU of WU(UU)) {
        const UU = bU(EU),
          cU = null === UU ? void 0 : aU.get(UU);
        void 0 === cU ? (null !== UU && aU.set(UU, pU.length), pU.push(EU)) : pU[cU] = TU(pU[cU], EU)
      }
      return pU
    }

    function WU(UU) {
      return UU.map((UU => {
        if ("streakMilestone" !== UU.ffKind && "streakLost" !== UU.ffKind || UU.ffAt % cU.h !== cU.h - 1) return UU;
        const pU = new Date(UU.ffAt),
          aU = new Date(pU.getUTCFullYear(), pU.getUTCMonth(), pU.getUTCDate(), 12).getTime();
        return {
          ...UU,
          ffAt: Math.min(UU.ffAt, aU)
        }
      })).sort(((UU, pU) => pU.ffAt - UU.ffAt))
    }

    function qU(UU) {
      const pU = [];
      for (const aU of UU) {
        const UU = KU(aU.ffAt),
          EU = pU[pU.length - 1];
        (null === EU || void 0 === EU ? void 0 : EU.dayStart) === UU ? EU.entries.push(aU) : pU.push({
          dayStart: UU,
          entries: [aU]
        })
      }
      return pU
    }

    function lU(UU, pU, aU, EU) {
      const cU = KU(EU);
      if (aU >= cU) return UU("friendsFeed:today");
      const XU = new Date(cU);
      return XU.setDate(XU.getDate() - 1), aU >= XU.getTime() ? UU("friendsFeed:yesterday") : new Date(aU).toLocaleDateString(pU, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);