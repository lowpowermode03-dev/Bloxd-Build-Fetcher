export const id = 184;
export const ids = [184];
export const modules = {
  43979: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      FeedRowAchievements: () => tF,
      FriendsFeedList: () => WF,
      default: () => IF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(439),
      pF = yF(725),
      uF = yF(4430),
      HF = yF(2045),
      NF = yF(1469),
      rF = yF(5124),
      AF = yF(1546),
      CF = yF(4166),
      JF = yF(2950),
      GF = yF(2001),
      eF = yF(1824),
      bF = yF(1368),
      vF = yF(10045),
      QF = yF(3104);
    var MF = yF(7554),
      wF = yF(1343);
    const aF = 5,
      RF = 10,
      qF = (0, uF.b)() ? () => Promise.all([yF.e(314), yF.e(313)]).then((() => yF(55350))) : null;

    function gF(FF, LF) {
      return "achievements" === FF.ffKind && LF ? FF.ffKeys.filter((FF => null !== LF.getFriendsFeedAchievementTitle(FF))) : []
    }

    function fF(FF) {
      let {
        entry: LF,
        achievements: yF,
        listed: EF
      } = FF;
      const VF = EF ? void 0 : gF(LF, yF)[0],
        UF = void 0 !== VF && !0 === (null === yF || void 0 === yF ? void 0 : yF.hasFriendsFeedAchievementIcon(VF)) ? VF : void 0;
      if (void 0 !== UF && yF) return (0, wF.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, wF.jsx)(yF.FriendsFeedAchievementIcon, {
          achievementKey: UF
        })
      });
      const ZF = "played" === LF.ffKind && null !== LF.ffMinutes ? "stopwatch" : vF.f[LF.ffKind];
      return (0, wF.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${LF.ffKind}`,
        children: (0, wF.jsx)(eF.b, {
          name: ZF
        })
      })
    }

    function tF(FF) {
      let {
        entry: LF,
        achievements: yF,
        beyondNamed: VF
      } = FF;
      const {
        t: UF
      } = (0, NF.H)(), [ZF, pF] = (0, EF.useState)(!1), uF = (0, EF.useRef)(null), HF = gF(LF, yF);
      if ((0, EF.useEffect)((() => {
          var FF;
          ZF && (null === (FF = uF.current) || void 0 === FF || FF.focus())
        }), [ZF]), "achievements" !== LF.ffKind || !yF || 0 === HF.length) return null;
      if (1 === HF.length) return (0, wF.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: yF.getFriendsFeedAchievementDescription(HF[0])
      });
      const rF = VF ? HF.slice(1) : HF,
        AF = HF.length - rF.length,
        CF = VF ? 1 / 0 : vF.b,
        {
          listed: JF,
          more: GF,
          canOpen: bF
        } = (0, vF.i)(rF, LF.ffCount - AF, ZF, CF);
      return (0, wF.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [JF.map(((FF, LF) => {
          const EF = ZF && LF === CF;
          return (0, wF.jsxs)("li", {
            ref: EF ? uF : void 0,
            tabIndex: EF ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [yF.hasFriendsFeedAchievementIcon(FF) ? (0, wF.jsx)(yF.FriendsFeedAchievementIcon, {
              achievementKey: FF
            }) : (0, wF.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, wF.jsx)(eF.b, {
                name: vF.f.achievements
              })
            }), (0, wF.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, wF.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: yF.getFriendsFeedAchievementTitle(FF)
              }), (0, wF.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: yF.getFriendsFeedAchievementDescription(FF)
              })]
            })]
          }, FF)
        })), GF > 0 && (0, wF.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: bF ? (0, wF.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              pF(!0)
            },
            children: UF("friendsFeed:andMore", {
              count: GF
            })
          }) : UF("friendsFeed:andMore", {
            count: GF
          })
        })]
      })
    }
    const XF = (0, EF.memo)((function(FF) {
      let {
        entry: LF,
        player: yF,
        isYou: VF,
        names: UF,
        nowMs: pF,
        achievements: uF,
        expanded: HF
      } = FF;
      const {
        t: rF,
        selectedLanguage: AF
      } = (0, NF.H)(), CF = gF(LF, uF).length, JF = HF && CF >= 2, [GF, eF] = (0, EF.useState)(!1), bF = !JF && CF >= 2, QF = (0, vF.h)(rF, LF, VF, JF ? function(FF) {
        return {
          ...FF,
          achievementTitle: () => null
        }
      }(UF) : UF), MF = "homePage:profileTimeAgo", aF = "streakMilestone" === LF.ffKind || "streakLost" === LF.ffKind ? null : rF(MF, {
        time: (0, ZF.T)((0, NF.q)(AF.code, MF), LF.ffAt, pF)
      });
      return (0, wF.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, wF.jsx)(kF, {
          player: yF,
          isYou: VF
        }), (0, wF.jsx)(fF, {
          entry: LF,
          achievements: uF,
          listed: JF
        }), (0, wF.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, vF.s)(rF, QF).map(((FF, LF) => {
            if ("ffText" in FF) return (0, wF.jsx)("span", {
              children: FF.ffText
            }, LF);
            if ("ffGame" in FF) return (0, wF.jsx)(nF, {
              game: FF.ffGame
            }, LF);
            if ("more" === FF.ffSlot) {
              const FF = rF("friendsFeed:achievementMore", {
                count: QF.values.count
              });
              return bF ? (0, wF.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": GF,
                onClick: () => {
                  eF((FF => !FF))
                },
                children: FF
              }, LF) : (0, wF.jsx)("span", {
                children: FF
              }, LF)
            }
            return "player" === FF.ffSlot ? (0, wF.jsx)(PF, {
              player: yF,
              isYou: VF
            }, LF) : (0, wF.jsx)(nF, {
              game: QF.game
            }, LF)
          }))
        }), null !== aF && (0, wF.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: aF
        }), (HF || bF && GF) && (0, wF.jsx)(tF, {
          entry: LF,
          achievements: uF,
          beyondNamed: !HF
        })]
      })
    }));

    function kF(FF) {
      var LF;
      let {
        player: yF,
        isYou: EF
      } = FF;
      const VF = (0, wF.jsx)(CF.b, {
        cosmetics: null !== (LF = null === yF || void 0 === yF ? void 0 : yF.ffCosmetics) && void 0 !== LF ? LF : {}
      });
      return EF || !yF ? (0, wF.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: VF
      }) : (0, wF.jsx)(GF.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, pF.g)({
          urlId: yF.ffUrlId,
          name: yF.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: VF
      })
    }

    function PF(FF) {
      let {
        player: LF,
        isYou: yF
      } = FF;
      const {
        t: EF
      } = (0, NF.H)();
      return yF || !LF ? (0, wF.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: yF ? EF("friendsFeed:you") : "?"
      }) : (0, wF.jsx)(GF.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, pF.g)({
          urlId: LF.ffUrlId,
          name: LF.ffName
        }),
        children: LF.ffName
      })
    }

    function nF(FF) {
      let {
        game: LF
      } = FF;
      return LF ? null === LF.path ? (0, wF.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: LF.name
      }) : (0, wF.jsx)(GF.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: LF.path,
        children: LF.name
      }) : null
    }

    function IF(FF) {
      let {
        feed: LF
      } = FF;
      return 0 === LF.entries.length ? null : (0, wF.jsx)(DF, {
        feed: LF
      })
    }

    function DF(FF) {
      let {
        feed: LF
      } = FF;
      const {
        t: yF
      } = (0, NF.H)(), [VF, UF] = (0, EF.useState)(aF), ZF = (0, EF.useMemo)((() => (0, vF.o)(LF.entries)), [LF]), pF = VF >= ZF.length;
      return (0, wF.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, wF.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: yF(LF.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, wF.jsx)(WF, {
          feed: LF,
          entries: ZF.slice(0, LF.isOwn ? aF : VF),
          expanded: !1
        }), ZF.length > aF && (LF.isOwn ? (0, wF.jsx)(GF.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: MF.b,
          children: yF("friendsFeed:seeAll")
        }) : (0, wF.jsx)(JF.e, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            UF((FF => pF ? aF : FF + RF))
          },
          children: yF(pF ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function WF(FF) {
      let {
        feed: LF,
        entries: yF,
        expanded: VF
      } = FF;
      const {
        t: ZF,
        selectedLanguage: pF
      } = (0, NF.H)(), uF = function() {
        const [FF, LF] = (0, EF.useState)(null);
        return (0, EF.useEffect)((() => {
          let FF = !1;
          return null === qF || void 0 === qF || qF().then((yF => {
            FF || LF(yF)
          })).catch((FF => {
            console.error("Failed to load achievement titles", FF)
          })), () => {
            FF = !0
          }
        }), []), FF
      }(), CF = LF.fetchedAt, JF = (0, EF.useMemo)((() => ({
        bloxdGame: FF => function(FF, LF) {
          const yF = (0, QF.m)(LF),
            EF = (0, QF.e)(FF, yF);
          return null === EF ? null : {
            name: EF,
            path: "classic_worlds" === yF ? null : (0, HF.y)(yF)
          }
        }(ZF, FF),
        customGamePath: HF.n,
        achievementTitle: FF => {
          var LF;
          return null !== (LF = null === uF || void 0 === uF ? void 0 : uF.getFriendsFeedAchievementTitle(FF)) && void 0 !== LF ? LF : null
        },
        formatMinutes: rF.d
      })), [pF.code, uF]), GF = LF.viewerName.toLowerCase(), eF = (0, vF.k)(yF), MF = (0, NF.q)(pF.code, "friendsFeed:today"), aF = (0, bF.w)();
      return (0, wF.jsx)(AF.d, {
        level: 2,
        surface: "panel",
        className: UF()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: aF
        }),
        children: eF.map((FF => (0, wF.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, wF.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, vF.g)(ZF, MF, FF.dayStart, CF)
          }), (0, wF.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: FF.entries.map(((FF, yF) => {
              const EF = LF.players[FF.ffPlayer];
              return (0, wF.jsx)(XF, {
                entry: FF,
                player: EF,
                isYou: (null === EF || void 0 === EF ? void 0 : EF.ffName.toLowerCase()) === GF,
                names: JF,
                nowMs: CF,
                achievements: uF,
                expanded: VF
              }, `${FF.ffKind}|${FF.ffPlayer}|${FF.ffAt}|${yF}`)
            }))
          })]
        }, FF.dayStart)))
      })
    }
  },
  10045: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      f: () => UF,
      g: () => MF,
      h: () => uF,
      i: () => pF,
      k: () => QF,
      o: () => vF,
      s: () => AF
    });
    var EF = yF(10051),
      VF = yF(439);
    const UF = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      ZF = 3;

    function pF(FF, LF, yF, EF) {
      const VF = yF ? FF : FF.slice(0, EF);
      return {
        listed: VF,
        more: Math.max(0, LF - VF.length),
        canOpen: VF.length < FF.length
      }
    }

    function uF(FF, LF, yF, EF) {
      switch (LF.ffKind) {
        case "published": {
          const FF = EF.customGamePath({
            schematicId: LF.ffSchematicId,
            urlId: LF.ffGameUrlId,
            name: LF.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: LF.ffGameName,
              path: FF
            }
          }
        }
        case "achievements": {
          const FF = LF.ffKeys.map(EF.achievementTitle).find((FF => null !== FF));
          if (FF) {
            const yF = LF.ffCount - 1;
            return yF > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: FF,
                count: yF
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: FF
              },
              game: null
            }
          }
          return 1 === LF.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: LF.ffCount
            },
            game: null
          }
        }
        case "played": {
          var VF;
          const yF = function(FF) {
            const LF = [];
            for (const yF of FF) {
              const FF = null === yF.game.path ? LF.find((FF => null === FF.game.path && FF.game.name === yF.game.name)) : void 0;
              FF ? FF.minutes = null === FF.minutes || null === yF.minutes ? null : FF.minutes + yF.minutes : LF.push({
                ...yF
              })
            }
            return LF.sort(((FF, LF) => {
              var yF, EF;
              return (null !== (yF = LF.minutes) && void 0 !== yF ? yF : -1) - (null !== (EF = FF.minutes) && void 0 !== EF ? EF : -1)
            }))
          }((null !== (VF = LF.ffPlays) && void 0 !== VF ? VF : [LF]).map((LF => ({
            game: HF(FF, LF, EF),
            minutes: LF.ffMinutes
          }))));
          if (yF.length >= 2) {
            const FF = yF.map((FF => {
              let {
                game: LF,
                minutes: yF
              } = FF;
              return {
                game: LF,
                time: null === yF ? null : EF.formatMinutes(yF)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: FF
            }
          }
          const {
            game: UF,
            minutes: ZF
          } = yF[0];
          return null === ZF ? {
            key: "friendsFeed:played",
            values: {},
            game: UF
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: EF.formatMinutes(ZF)
            },
            game: UF
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: LF.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: yF ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: LF.ffDays
            }, game: null
          }
      }
    }

    function HF(FF, LF, yF) {
      const EF = LF.ffPlayed;
      var VF;
      return "ffGame" in EF ? null !== (VF = yF.bloxdGame(EF.ffGame)) && void 0 !== VF ? VF : {
        name: FF("friendsFeed:aGame"),
        path: null
      } : null === EF.ffGameName || null === EF.ffSchematicId ? {
        name: FF("friendsFeed:aWorld"),
        path: null
      } : {
        name: EF.ffGameName,
        path: yF.customGamePath({
          schematicId: EF.ffSchematicId,
          urlId: EF.ffGameUrlId,
          name: EF.ffGameName
        })
      }
    }
    const NF = "\0";

    function rF(FF) {
      return FF.split(NF).map(((FF, LF) => LF % 2 === 1 ? {
        ffSlotName: FF
      } : {
        ffText: FF
      }))
    }

    function AF(FF, LF) {
      return rF(FF(LF.key, {
        ...LF.values,
        player: `${NF}player${NF}`,
        game: `${NF}game${NF}`,
        games: `${NF}games${NF}`,
        more: `${NF}more${NF}`
      })).flatMap((yF => {
        return "ffText" in yF ? [yF] : "games" === yF.ffSlotName ? function(FF, LF) {
          return LF.flatMap(((LF, yF) => {
            const EF = 0 === yF ? [] : [{
              ffText: FF("friendsFeed:listSeparator")
            }];
            if (null === LF.time) return [...EF, {
              ffGame: LF.game
            }];
            const VF = rF(FF("friendsFeed:gameFor", {
              game: `${NF}game${NF}`,
              time: LF.time
            })).map((FF => "ffText" in FF ? FF : {
              ffGame: LF.game
            }));
            return [...EF, ...VF]
          }))
        }(FF, null !== (EF = LF.games) && void 0 !== EF ? EF : []) : [{
          ffSlot: yF.ffSlotName
        }];
        var EF
      })).filter((FF => !("ffText" in FF) || "" !== FF.ffText))
    }

    function CF(FF) {
      const LF = new Date(FF);
      return LF.setHours(0, 0, 0, 0), LF.getTime()
    }

    function JF(FF) {
      const LF = FF.ffPlayed;
      return "ffGame" in LF || null !== LF.ffSchematicId ? "ffGame" in LF ? `g${LF.ffGame}` : `c${LF.ffSchematicId}` : null
    }

    function GF(FF) {
      switch (FF.ffKind) {
        case "played":
          return `${FF.ffPlayer}|played|${CF(FF.ffAt)}`;
        case "achievements":
          return `${FF.ffPlayer}|achievements|${CF(FF.ffAt)}`;
        default:
          return null
      }
    }

    function eF(FF, LF) {
      var yF, EF;
      return (null !== (yF = LF.ffMinutes) && void 0 !== yF ? yF : -1) - (null !== (EF = FF.ffMinutes) && void 0 !== EF ? EF : -1) || LF.ffAt - FF.ffAt
    }

    function bF(FF, LF) {
      if ("played" === FF.ffKind && "played" === LF.ffKind) {
        const {
          ffPlays: yF,
          ...EF
        } = FF, VF = function(FF, LF) {
          const yF = JF(LF),
            EF = null === yF ? -1 : FF.findIndex((FF => JF(FF) === yF));
          if (-1 === EF) return [...FF, LF];
          const VF = FF[EF],
            UF = null === VF.ffMinutes || null === LF.ffMinutes ? null : VF.ffMinutes + LF.ffMinutes;
          return FF.map(((FF, yF) => yF === EF ? {
            ...VF,
            ffAt: Math.max(VF.ffAt, LF.ffAt),
            ffMinutes: UF
          } : FF))
        }(null !== yF && void 0 !== yF ? yF : [EF], LF), UF = Math.max(FF.ffAt, LF.ffAt);
        if (1 === VF.length) return {
          ...VF[0],
          ffAt: UF
        };
        const ZF = [...VF].sort(eF);
        return {
          ...ZF[0],
          ffAt: UF,
          ffPlays: ZF
        }
      }
      if ("achievements" === FF.ffKind && "achievements" === LF.ffKind) {
        const yF = Array.from(new Set([...FF.ffKeys, ...LF.ffKeys])).slice(0, EF.d);
        return {
          ...FF,
          ffAt: Math.max(FF.ffAt, LF.ffAt),
          ffKeys: yF,
          ffCount: FF.ffCount + LF.ffCount
        }
      }
      return FF
    }

    function vF(FF) {
      const LF = [],
        yF = new Map;
      for (const EF of function(FF) {
          return FF.map((FF => {
            if ("streakMilestone" !== FF.ffKind && "streakLost" !== FF.ffKind || FF.ffAt % VF.e !== VF.e - 1) return FF;
            const LF = new Date(FF.ffAt),
              yF = new Date(LF.getUTCFullYear(), LF.getUTCMonth(), LF.getUTCDate(), 12).getTime();
            return {
              ...FF,
              ffAt: Math.min(FF.ffAt, yF)
            }
          })).sort(((FF, LF) => LF.ffAt - FF.ffAt))
        }(FF)) {
        const FF = GF(EF),
          VF = null === FF ? void 0 : yF.get(FF);
        void 0 === VF ? (null !== FF && yF.set(FF, LF.length), LF.push(EF)) : LF[VF] = bF(LF[VF], EF)
      }
      return LF
    }

    function QF(FF) {
      const LF = [];
      for (const yF of FF) {
        const FF = CF(yF.ffAt),
          EF = LF[LF.length - 1];
        (null === EF || void 0 === EF ? void 0 : EF.dayStart) === FF ? EF.entries.push(yF) : LF.push({
          dayStart: FF,
          entries: [yF]
        })
      }
      return LF
    }

    function MF(FF, LF, yF, EF) {
      const VF = CF(EF);
      if (yF >= VF) return FF("friendsFeed:today");
      const UF = new Date(VF);
      return UF.setDate(UF.getDate() - 1), yF >= UF.getTime() ? FF("friendsFeed:yesterday") : new Date(yF).toLocaleDateString(LF, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);