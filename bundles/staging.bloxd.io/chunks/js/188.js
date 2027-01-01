export const id = 188;
export const ids = [188];
export const modules = {
  44626: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      FeedRowAchievements: () => xC,
      FriendsFeedList: () => hC,
      default: () => qC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(169),
      yC = zC(822),
      kC = zC(5311),
      GC = zC(2107),
      vC = zC(1598),
      pC = zC(6068),
      nC = zC(1644),
      MC = zC(3819),
      NC = zC(3168),
      iC = zC(2068),
      tC = zC(1918),
      JC = zC(1470),
      fC = zC(11047),
      UC = zC(3322);

    function SC(CC, FC) {
      const zC = (0, UC.p)(FC),
        IC = (0, UC.c)(CC, zC);
      return null === IC ? null : {
        name: IC,
        path: "classic_worlds" === zC ? null : (0, GC.w)(zC)
      }
    }
    var PC = zC(8425),
      WC = zC(1449);
    const VC = 5,
      aC = 10,
      HC = (0, kC.e)() ? () => Promise.all([zC.e(322), zC.e(321)]).then((() => zC(56105))) : null;

    function RC() {
      const [CC, FC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        let CC = !1;
        return null === HC || void 0 === HC || HC().then((zC => {
          CC || FC(zC)
        })).catch((CC => {
          console.error("Failed to load achievement titles", CC)
        })), () => {
          CC = !0
        }
      }), []), CC
    }

    function OC(CC, FC) {
      return "achievements" === CC.ffKind && FC ? CC.ffKeys.filter((CC => null !== FC.getFriendsFeedAchievementTitle(CC))) : []
    }

    function bC(CC) {
      let {
        entry: FC,
        achievements: zC,
        listed: IC
      } = CC;
      const wC = IC ? void 0 : OC(FC, zC)[0],
        cC = void 0 !== wC && !0 === (null === zC || void 0 === zC ? void 0 : zC.hasFriendsFeedAchievementIcon(wC)) ? wC : void 0;
      if (void 0 !== cC && zC) return (0, WC.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, WC.jsx)(zC.FriendsFeedAchievementIcon, {
          achievementKey: cC
        })
      });
      const gC = "played" === FC.ffKind && null !== FC.ffMinutes ? "stopwatch" : fC.d[FC.ffKind];
      return (0, WC.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${FC.ffKind}`,
        children: (0, WC.jsx)(tC.d, {
          name: gC
        })
      })
    }

    function xC(CC) {
      let {
        entry: FC,
        achievements: zC,
        beyondNamed: wC
      } = CC;
      const {
        t: cC
      } = (0, vC.D)(), [gC, yC] = (0, IC.useState)(!1), kC = (0, IC.useRef)(null), GC = OC(FC, zC);
      if ((0, IC.useEffect)((() => {
          var CC;
          gC && (null === (CC = kC.current) || void 0 === CC || CC.focus())
        }), [gC]), "achievements" !== FC.ffKind || !zC || 0 === GC.length) return null;
      if (1 === GC.length) return (0, WC.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: zC.getFriendsFeedAchievementDescription(GC[0])
      });
      const pC = wC ? GC.slice(1) : GC,
        nC = GC.length - pC.length,
        MC = wC ? 1 / 0 : fC.b,
        {
          listed: NC,
          more: iC,
          canOpen: JC
        } = (0, fC.j)(pC, FC.ffCount - nC, gC, MC);
      return (0, WC.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [NC.map(((CC, FC) => {
          const IC = gC && FC === MC;
          return (0, WC.jsxs)("li", {
            ref: IC ? kC : void 0,
            tabIndex: IC ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [zC.hasFriendsFeedAchievementIcon(CC) ? (0, WC.jsx)(zC.FriendsFeedAchievementIcon, {
              achievementKey: CC
            }) : (0, WC.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, WC.jsx)(tC.d, {
                name: fC.d.achievements
              })
            }), (0, WC.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, WC.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: zC.getFriendsFeedAchievementTitle(CC)
              }), (0, WC.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: zC.getFriendsFeedAchievementDescription(CC)
              })]
            })]
          }, CC)
        })), iC > 0 && (0, WC.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: JC ? (0, WC.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              yC(!0)
            },
            children: cC("friendsFeed:andMore", {
              count: iC
            })
          }) : cC("friendsFeed:andMore", {
            count: iC
          })
        })]
      })
    }

    function ZC(CC) {
      return {
        ...CC,
        achievementTitle: () => null
      }
    }
    const EC = (0, IC.memo)((function(CC) {
      let {
        entry: FC,
        player: zC,
        isYou: wC,
        names: cC,
        nowMs: yC,
        achievements: kC,
        expanded: GC
      } = CC;
      const {
        t: pC,
        selectedLanguage: nC
      } = (0, vC.D)(), MC = OC(FC, kC).length, NC = GC && MC >= 2, [iC, tC] = (0, IC.useState)(!1), JC = !NC && MC >= 2, UC = (0, fC.i)(pC, FC, wC, NC ? ZC(cC) : cC), SC = "homePage:profileTimeAgo", PC = "streakMilestone" === FC.ffKind || "streakLost" === FC.ffKind ? null : pC(SC, {
        time: (0, gC.Y)((0, vC.q)(nC.code, SC), FC.ffAt, yC)
      });
      return (0, WC.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, WC.jsx)(QC, {
          player: zC,
          isYou: wC
        }), (0, WC.jsx)(bC, {
          entry: FC,
          achievements: kC,
          listed: NC
        }), (0, WC.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, fC.n)(pC, UC).map(((CC, FC) => {
            if ("ffText" in CC) return (0, WC.jsx)("span", {
              children: CC.ffText
            }, FC);
            if ("ffGame" in CC) return (0, WC.jsx)(uC, {
              game: CC.ffGame
            }, FC);
            if ("more" === CC.ffSlot) {
              const CC = pC("friendsFeed:achievementMore", {
                count: UC.values.count
              });
              return JC ? (0, WC.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": iC,
                onClick: () => {
                  tC((CC => !CC))
                },
                children: CC
              }, FC) : (0, WC.jsx)("span", {
                children: CC
              }, FC)
            }
            return "player" === CC.ffSlot ? (0, WC.jsx)(DC, {
              player: zC,
              isYou: wC
            }, FC) : (0, WC.jsx)(uC, {
              game: UC.game
            }, FC)
          }))
        }), null !== PC && (0, WC.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: PC
        }), (GC || JC && iC) && (0, WC.jsx)(xC, {
          entry: FC,
          achievements: kC,
          beyondNamed: !GC
        })]
      })
    }));

    function QC(CC) {
      var FC;
      let {
        player: zC,
        isYou: IC
      } = CC;
      const wC = (0, WC.jsx)(MC.c, {
        cosmetics: null !== (FC = null === zC || void 0 === zC ? void 0 : zC.ffCosmetics) && void 0 !== FC ? FC : {}
      });
      return IC || !zC ? (0, WC.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: wC
      }) : (0, WC.jsx)(iC.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, yC.f)({
          urlId: zC.ffUrlId,
          name: zC.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: wC
      })
    }

    function DC(CC) {
      let {
        player: FC,
        isYou: zC
      } = CC;
      const {
        t: IC
      } = (0, vC.D)();
      return zC || !FC ? (0, WC.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: zC ? IC("friendsFeed:you") : "?"
      }) : (0, WC.jsx)(iC.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, yC.f)({
          urlId: FC.ffUrlId,
          name: FC.ffName
        }),
        children: FC.ffName
      })
    }

    function uC(CC) {
      let {
        game: FC
      } = CC;
      return FC ? null === FC.path ? (0, WC.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: FC.name
      }) : (0, WC.jsx)(iC.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: FC.path,
        children: FC.name
      }) : null
    }

    function qC(CC) {
      let {
        feed: FC
      } = CC;
      return 0 === FC.entries.length ? null : (0, WC.jsx)(dC, {
        feed: FC
      })
    }

    function dC(CC) {
      let {
        feed: FC
      } = CC;
      const {
        t: zC
      } = (0, vC.D)(), [wC, cC] = (0, IC.useState)(VC), gC = (0, IC.useMemo)((() => (0, fC.m)(FC.entries)), [FC]), yC = wC >= gC.length;
      return (0, WC.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, WC.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: zC(FC.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, WC.jsx)(hC, {
          feed: FC,
          entries: gC.slice(0, FC.isOwn ? VC : wC),
          expanded: !1
        }), gC.length > VC && (FC.isOwn ? (0, WC.jsx)(iC.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: PC.c,
          children: zC("friendsFeed:seeAll")
        }) : (0, WC.jsx)(NC.b, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            cC((CC => yC ? VC : CC + aC))
          },
          children: zC(yC ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function hC(CC) {
      let {
        feed: FC,
        entries: zC,
        expanded: wC
      } = CC;
      const {
        t: gC,
        selectedLanguage: yC
      } = (0, vC.D)(), kC = RC(), MC = FC.fetchedAt, NC = (0, IC.useMemo)((() => ({
        bloxdGame: CC => SC(gC, CC),
        customGamePath: GC.m,
        achievementTitle: CC => {
          var FC;
          return null !== (FC = null === kC || void 0 === kC ? void 0 : kC.getFriendsFeedAchievementTitle(CC)) && void 0 !== FC ? FC : null
        },
        formatMinutes: pC.e
      })), [yC.code, kC]), iC = FC.viewerName.toLowerCase(), tC = (0, fC.k)(zC), UC = (0, vC.q)(yC.code, "friendsFeed:today"), PC = (0, JC.B)();
      return (0, WC.jsx)(nC.d, {
        level: 2,
        surface: "panel",
        className: cC()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: PC
        }),
        children: tC.map((CC => (0, WC.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, WC.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, fC.g)(gC, UC, CC.dayStart, MC)
          }), (0, WC.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: CC.entries.map(((CC, zC) => {
              const IC = FC.players[CC.ffPlayer];
              return (0, WC.jsx)(EC, {
                entry: CC,
                player: IC,
                isYou: (null === IC || void 0 === IC ? void 0 : IC.ffName.toLowerCase()) === iC,
                names: NC,
                nowMs: MC,
                achievements: kC,
                expanded: wC
              }, `${CC.ffKind}|${CC.ffPlayer}|${CC.ffAt}|${zC}`)
            }))
          })]
        }, CC.dayStart)))
      })
    }
  },
  11047: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      d: () => cC,
      g: () => aC,
      i: () => kC,
      j: () => yC,
      k: () => VC,
      m: () => PC,
      n: () => NC
    });
    var IC = zC(11054),
      wC = zC(169);
    const cC = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      gC = 3;

    function yC(CC, FC, zC, IC) {
      const wC = zC ? CC : CC.slice(0, IC);
      return {
        listed: wC,
        more: Math.max(0, FC - wC.length),
        canOpen: wC.length < CC.length
      }
    }

    function kC(CC, FC, zC, IC) {
      switch (FC.ffKind) {
        case "published": {
          const CC = IC.customGamePath({
            schematicId: FC.ffSchematicId,
            urlId: FC.ffGameUrlId,
            name: FC.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: FC.ffGameName,
              path: CC
            }
          }
        }
        case "achievements": {
          const CC = FC.ffKeys.map(IC.achievementTitle).find((CC => null !== CC));
          if (CC) {
            const zC = FC.ffCount - 1;
            return zC > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: CC,
                count: zC
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: CC
              },
              game: null
            }
          }
          return 1 === FC.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: FC.ffCount
            },
            game: null
          }
        }
        case "played": {
          var wC;
          const zC = GC((null !== (wC = FC.ffPlays) && void 0 !== wC ? wC : [FC]).map((FC => ({
            game: vC(CC, FC, IC),
            minutes: FC.ffMinutes
          }))));
          if (zC.length >= 2) {
            const CC = zC.map((CC => {
              let {
                game: FC,
                minutes: zC
              } = CC;
              return {
                game: FC,
                time: null === zC ? null : IC.formatMinutes(zC)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: CC
            }
          }
          const {
            game: cC,
            minutes: gC
          } = zC[0];
          return null === gC ? {
            key: "friendsFeed:played",
            values: {},
            game: cC
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: IC.formatMinutes(gC)
            },
            game: cC
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: FC.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: zC ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: FC.ffDays
            }, game: null
          }
      }
    }

    function GC(CC) {
      const FC = [];
      for (const zC of CC) {
        const CC = null === zC.game.path ? FC.find((CC => null === CC.game.path && CC.game.name === zC.game.name)) : void 0;
        CC ? CC.minutes = null === CC.minutes || null === zC.minutes ? null : CC.minutes + zC.minutes : FC.push({
          ...zC
        })
      }
      return FC.sort(((CC, FC) => {
        var zC, IC;
        return (null !== (zC = FC.minutes) && void 0 !== zC ? zC : -1) - (null !== (IC = CC.minutes) && void 0 !== IC ? IC : -1)
      }))
    }

    function vC(CC, FC, zC) {
      const IC = FC.ffPlayed;
      var wC;
      return "ffGame" in IC ? null !== (wC = zC.bloxdGame(IC.ffGame)) && void 0 !== wC ? wC : {
        name: CC("friendsFeed:aGame"),
        path: null
      } : null === IC.ffGameName || null === IC.ffSchematicId ? {
        name: CC("friendsFeed:aWorld"),
        path: null
      } : {
        name: IC.ffGameName,
        path: zC.customGamePath({
          schematicId: IC.ffSchematicId,
          urlId: IC.ffGameUrlId,
          name: IC.ffGameName
        })
      }
    }
    const pC = "\0";

    function nC(CC) {
      return CC.split(pC).map(((CC, FC) => FC % 2 === 1 ? {
        ffSlotName: CC
      } : {
        ffText: CC
      }))
    }

    function MC(CC, FC) {
      return FC.flatMap(((FC, zC) => {
        const IC = 0 === zC ? [] : [{
          ffText: CC("friendsFeed:listSeparator")
        }];
        if (null === FC.time) return [...IC, {
          ffGame: FC.game
        }];
        const wC = nC(CC("friendsFeed:gameFor", {
          game: `${pC}game${pC}`,
          time: FC.time
        })).map((CC => "ffText" in CC ? CC : {
          ffGame: FC.game
        }));
        return [...IC, ...wC]
      }))
    }

    function NC(CC, FC) {
      return nC(CC(FC.key, {
        ...FC.values,
        player: `${pC}player${pC}`,
        game: `${pC}game${pC}`,
        games: `${pC}games${pC}`,
        more: `${pC}more${pC}`
      })).flatMap((zC => {
        return "ffText" in zC ? [zC] : "games" === zC.ffSlotName ? MC(CC, null !== (IC = FC.games) && void 0 !== IC ? IC : []) : [{
          ffSlot: zC.ffSlotName
        }];
        var IC
      })).filter((CC => !("ffText" in CC) || "" !== CC.ffText))
    }

    function iC(CC) {
      const FC = new Date(CC);
      return FC.setHours(0, 0, 0, 0), FC.getTime()
    }

    function tC(CC) {
      const FC = CC.ffPlayed;
      return "ffGame" in FC || null !== FC.ffSchematicId ? "ffGame" in FC ? `g${FC.ffGame}` : `c${FC.ffSchematicId}` : null
    }

    function JC(CC) {
      switch (CC.ffKind) {
        case "played":
          return `${CC.ffPlayer}|played|${iC(CC.ffAt)}`;
        case "achievements":
          return `${CC.ffPlayer}|achievements|${iC(CC.ffAt)}`;
        default:
          return null
      }
    }

    function fC(CC, FC) {
      const zC = tC(FC),
        IC = null === zC ? -1 : CC.findIndex((CC => tC(CC) === zC));
      if (-1 === IC) return [...CC, FC];
      const wC = CC[IC],
        cC = null === wC.ffMinutes || null === FC.ffMinutes ? null : wC.ffMinutes + FC.ffMinutes;
      return CC.map(((CC, zC) => zC === IC ? {
        ...wC,
        ffAt: Math.max(wC.ffAt, FC.ffAt),
        ffMinutes: cC
      } : CC))
    }

    function UC(CC, FC) {
      var zC, IC;
      return (null !== (zC = FC.ffMinutes) && void 0 !== zC ? zC : -1) - (null !== (IC = CC.ffMinutes) && void 0 !== IC ? IC : -1) || FC.ffAt - CC.ffAt
    }

    function SC(CC, FC) {
      if ("played" === CC.ffKind && "played" === FC.ffKind) {
        const {
          ffPlays: zC,
          ...IC
        } = CC, wC = fC(null !== zC && void 0 !== zC ? zC : [IC], FC), cC = Math.max(CC.ffAt, FC.ffAt);
        if (1 === wC.length) return {
          ...wC[0],
          ffAt: cC
        };
        const gC = [...wC].sort(UC);
        return {
          ...gC[0],
          ffAt: cC,
          ffPlays: gC
        }
      }
      if ("achievements" === CC.ffKind && "achievements" === FC.ffKind) {
        const zC = Array.from(new Set([...CC.ffKeys, ...FC.ffKeys])).slice(0, IC.e);
        return {
          ...CC,
          ffAt: Math.max(CC.ffAt, FC.ffAt),
          ffKeys: zC,
          ffCount: CC.ffCount + FC.ffCount
        }
      }
      return CC
    }

    function PC(CC) {
      const FC = [],
        zC = new Map;
      for (const IC of WC(CC)) {
        const CC = JC(IC),
          wC = null === CC ? void 0 : zC.get(CC);
        void 0 === wC ? (null !== CC && zC.set(CC, FC.length), FC.push(IC)) : FC[wC] = SC(FC[wC], IC)
      }
      return FC
    }

    function WC(CC) {
      return CC.map((CC => {
        if ("streakMilestone" !== CC.ffKind && "streakLost" !== CC.ffKind || CC.ffAt % wC.h !== wC.h - 1) return CC;
        const FC = new Date(CC.ffAt),
          zC = new Date(FC.getUTCFullYear(), FC.getUTCMonth(), FC.getUTCDate(), 12).getTime();
        return {
          ...CC,
          ffAt: Math.min(CC.ffAt, zC)
        }
      })).sort(((CC, FC) => FC.ffAt - CC.ffAt))
    }

    function VC(CC) {
      const FC = [];
      for (const zC of CC) {
        const CC = iC(zC.ffAt),
          IC = FC[FC.length - 1];
        (null === IC || void 0 === IC ? void 0 : IC.dayStart) === CC ? IC.entries.push(zC) : FC.push({
          dayStart: CC,
          entries: [zC]
        })
      }
      return FC
    }

    function aC(CC, FC, zC, IC) {
      const wC = iC(IC);
      if (zC >= wC) return CC("friendsFeed:today");
      const cC = new Date(wC);
      return cC.setDate(cC.getDate() - 1), zC >= cC.getTime() ? CC("friendsFeed:yesterday") : new Date(zC).toLocaleDateString(FC, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);