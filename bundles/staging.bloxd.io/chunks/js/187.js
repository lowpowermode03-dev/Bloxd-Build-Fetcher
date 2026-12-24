export const id = 187;
export const ids = [187];
export const modules = {
  43839: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      FeedRowAchievements: () => ki,
      FriendsFeedList: () => Ni,
      default: () => Ei
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(171),
      li = Ui(778),
      Gi = Ui(4733),
      Ii = Ui(2046),
      vi = Ui(1470),
      Si = Ui(5438),
      Pi = Ui(1557),
      Di = Ui(4460),
      Zi = Ui(2990),
      Xi = Ui(2013),
      Qi = Ui(1845),
      zi = Ui(1390),
      Yi = Ui(10356),
      di = Ui(3120);
    var si = Ui(7828),
      Oi = Ui(1366);
    const ti = 5,
      Ti = 10,
      qi = (0, Gi.d)() ? () => Promise.all([Ui.e(315), Ui.e(314)]).then((() => Ui(55506))) : null;

    function gi(ii, ui) {
      return "achievements" === ii.ffKind && ui ? ii.ffKeys.filter((ii => null !== ui.getFriendsFeedAchievementTitle(ii))) : []
    }

    function ri(ii) {
      let {
        entry: ui,
        achievements: Ui,
        listed: ei
      } = ii;
      const Ri = ei ? void 0 : gi(ui, Ui)[0],
        Wi = void 0 !== Ri && !0 === (null === Ui || void 0 === Ui ? void 0 : Ui.hasFriendsFeedAchievementIcon(Ri)) ? Ri : void 0;
      if (void 0 !== Wi && Ui) return (0, Oi.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, Oi.jsx)(Ui.FriendsFeedAchievementIcon, {
          achievementKey: Wi
        })
      });
      const mi = "played" === ui.ffKind && null !== ui.ffMinutes ? "stopwatch" : Yi.d[ui.ffKind];
      return (0, Oi.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${ui.ffKind}`,
        children: (0, Oi.jsx)(Qi.e, {
          name: mi
        })
      })
    }

    function ki(ii) {
      let {
        entry: ui,
        achievements: Ui,
        beyondNamed: Ri
      } = ii;
      const {
        t: Wi
      } = (0, vi.H)(), [mi, li] = (0, ei.useState)(!1), Gi = (0, ei.useRef)(null), Ii = gi(ui, Ui);
      if ((0, ei.useEffect)((() => {
          var ii;
          mi && (null === (ii = Gi.current) || void 0 === ii || ii.focus())
        }), [mi]), "achievements" !== ui.ffKind || !Ui || 0 === Ii.length) return null;
      if (1 === Ii.length) return (0, Oi.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: Ui.getFriendsFeedAchievementDescription(Ii[0])
      });
      const Si = Ri ? Ii.slice(1) : Ii,
        Pi = Ii.length - Si.length,
        Di = Ri ? 1 / 0 : Yi.c,
        {
          listed: Zi,
          more: Xi,
          canOpen: zi
        } = (0, Yi.l)(Si, ui.ffCount - Pi, mi, Di);
      return (0, Oi.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [Zi.map(((ii, ui) => {
          const ei = mi && ui === Di;
          return (0, Oi.jsxs)("li", {
            ref: ei ? Gi : void 0,
            tabIndex: ei ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [Ui.hasFriendsFeedAchievementIcon(ii) ? (0, Oi.jsx)(Ui.FriendsFeedAchievementIcon, {
              achievementKey: ii
            }) : (0, Oi.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, Oi.jsx)(Qi.e, {
                name: Yi.d.achievements
              })
            }), (0, Oi.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, Oi.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: Ui.getFriendsFeedAchievementTitle(ii)
              }), (0, Oi.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: Ui.getFriendsFeedAchievementDescription(ii)
              })]
            })]
          }, ii)
        })), Xi > 0 && (0, Oi.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: zi ? (0, Oi.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              li(!0)
            },
            children: Wi("friendsFeed:andMore", {
              count: Xi
            })
          }) : Wi("friendsFeed:andMore", {
            count: Xi
          })
        })]
      })
    }
    const ji = (0, ei.memo)((function(ii) {
      let {
        entry: ui,
        player: Ui,
        isYou: Ri,
        names: Wi,
        nowMs: li,
        achievements: Gi,
        expanded: Ii
      } = ii;
      const {
        t: Si,
        selectedLanguage: Pi
      } = (0, vi.H)(), Di = gi(ui, Gi).length, Zi = Ii && Di >= 2, [Xi, Qi] = (0, ei.useState)(!1), zi = !Zi && Di >= 2, di = (0, Yi.h)(Si, ui, Ri, Zi ? function(ii) {
        return {
          ...ii,
          achievementTitle: () => null
        }
      }(Wi) : Wi), si = "homePage:profileTimeAgo", ti = "streakMilestone" === ui.ffKind || "streakLost" === ui.ffKind ? null : Si(si, {
        time: (0, mi.W)((0, vi.s)(Pi.code, si), ui.ffAt, li)
      });
      return (0, Oi.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, Oi.jsx)(ni, {
          player: Ui,
          isYou: Ri
        }), (0, Oi.jsx)(ri, {
          entry: ui,
          achievements: Gi,
          listed: Zi
        }), (0, Oi.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, Yi.u)(Si, di).map(((ii, ui) => {
            if ("ffText" in ii) return (0, Oi.jsx)("span", {
              children: ii.ffText
            }, ui);
            if ("ffGame" in ii) return (0, Oi.jsx)(Hi, {
              game: ii.ffGame
            }, ui);
            if ("more" === ii.ffSlot) {
              const ii = Si("friendsFeed:achievementMore", {
                count: di.values.count
              });
              return zi ? (0, Oi.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": Xi,
                onClick: () => {
                  Qi((ii => !ii))
                },
                children: ii
              }, ui) : (0, Oi.jsx)("span", {
                children: ii
              }, ui)
            }
            return "player" === ii.ffSlot ? (0, Oi.jsx)(Vi, {
              player: Ui,
              isYou: Ri
            }, ui) : (0, Oi.jsx)(Hi, {
              game: di.game
            }, ui)
          }))
        }), null !== ti && (0, Oi.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: ti
        }), (Ii || zi && Xi) && (0, Oi.jsx)(ki, {
          entry: ui,
          achievements: Gi,
          beyondNamed: !Ii
        })]
      })
    }));

    function ni(ii) {
      var ui;
      let {
        player: Ui,
        isYou: ei
      } = ii;
      const Ri = (0, Oi.jsx)(Di.b, {
        cosmetics: null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.ffCosmetics) && void 0 !== ui ? ui : {}
      });
      return ei || !Ui ? (0, Oi.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: Ri
      }) : (0, Oi.jsx)(Xi.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, li.k)({
          urlId: Ui.ffUrlId,
          name: Ui.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: Ri
      })
    }

    function Vi(ii) {
      let {
        player: ui,
        isYou: Ui
      } = ii;
      const {
        t: ei
      } = (0, vi.H)();
      return Ui || !ui ? (0, Oi.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: Ui ? ei("friendsFeed:you") : "?"
      }) : (0, Oi.jsx)(Xi.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, li.k)({
          urlId: ui.ffUrlId,
          name: ui.ffName
        }),
        children: ui.ffName
      })
    }

    function Hi(ii) {
      let {
        game: ui
      } = ii;
      return ui ? null === ui.path ? (0, Oi.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: ui.name
      }) : (0, Oi.jsx)(Xi.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: ui.path,
        children: ui.name
      }) : null
    }

    function Ei(ii) {
      let {
        feed: ui
      } = ii;
      return 0 === ui.entries.length ? null : (0, Oi.jsx)(fi, {
        feed: ui
      })
    }

    function fi(ii) {
      let {
        feed: ui
      } = ii;
      const {
        t: Ui
      } = (0, vi.H)(), [Ri, Wi] = (0, ei.useState)(ti), mi = (0, ei.useMemo)((() => (0, Yi.r)(ui.entries)), [ui]), li = Ri >= mi.length;
      return (0, Oi.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, Oi.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Ui(ui.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, Oi.jsx)(Ni, {
          feed: ui,
          entries: mi.slice(0, ui.isOwn ? ti : Ri),
          expanded: !1
        }), mi.length > ti && (ui.isOwn ? (0, Oi.jsx)(Xi.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: si.d,
          children: Ui("friendsFeed:seeAll")
        }) : (0, Oi.jsx)(Zi.d, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            Wi((ii => li ? ti : ii + Ti))
          },
          children: Ui(li ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function Ni(ii) {
      let {
        feed: ui,
        entries: Ui,
        expanded: Ri
      } = ii;
      const {
        t: mi,
        selectedLanguage: li
      } = (0, vi.H)(), Gi = function() {
        const [ii, ui] = (0, ei.useState)(null);
        return (0, ei.useEffect)((() => {
          let ii = !1;
          return null === qi || void 0 === qi || qi().then((Ui => {
            ii || ui(Ui)
          })).catch((ii => {
            console.error("Failed to load achievement titles", ii)
          })), () => {
            ii = !0
          }
        }), []), ii
      }(), Di = ui.fetchedAt, Zi = (0, ei.useMemo)((() => ({
        bloxdGame: ii => function(ii, ui) {
          const Ui = (0, di.q)(ui),
            ei = (0, di.c)(ii, Ui);
          return null === ei ? null : {
            name: ei,
            path: "classic_worlds" === Ui ? null : (0, Ii.z)(Ui)
          }
        }(mi, ii),
        customGamePath: Ii.n,
        achievementTitle: ii => {
          var ui;
          return null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.getFriendsFeedAchievementTitle(ii)) && void 0 !== ui ? ui : null
        },
        formatMinutes: Si.c
      })), [li.code, Gi]), Xi = ui.viewerName.toLowerCase(), Qi = (0, Yi.p)(Ui), si = (0, vi.s)(li.code, "friendsFeed:today"), ti = (0, zi.y)();
      return (0, Oi.jsx)(Pi.e, {
        level: 2,
        surface: "panel",
        className: Wi()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: ti
        }),
        children: Qi.map((ii => (0, Oi.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, Oi.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, Yi.f)(mi, si, ii.dayStart, Di)
          }), (0, Oi.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: ii.entries.map(((ii, Ui) => {
              const ei = ui.players[ii.ffPlayer];
              return (0, Oi.jsx)(ji, {
                entry: ii,
                player: ei,
                isYou: (null === ei || void 0 === ei ? void 0 : ei.ffName.toLowerCase()) === Xi,
                names: Zi,
                nowMs: Di,
                achievements: Gi,
                expanded: Ri
              }, `${ii.ffKind}|${ii.ffPlayer}|${ii.ffAt}|${Ui}`)
            }))
          })]
        }, ii.dayStart)))
      })
    }
  },
  10356: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Wi,
      f: () => si,
      h: () => Gi,
      l: () => li,
      p: () => di,
      r: () => Yi,
      u: () => Pi
    });
    var ei = Ui(10358),
      Ri = Ui(171);
    const Wi = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      mi = 3;

    function li(ii, ui, Ui, ei) {
      const Ri = Ui ? ii : ii.slice(0, ei);
      return {
        listed: Ri,
        more: Math.max(0, ui - Ri.length),
        canOpen: Ri.length < ii.length
      }
    }

    function Gi(ii, ui, Ui, ei) {
      switch (ui.ffKind) {
        case "published": {
          const ii = ei.customGamePath({
            schematicId: ui.ffSchematicId,
            urlId: ui.ffGameUrlId,
            name: ui.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: ui.ffGameName,
              path: ii
            }
          }
        }
        case "achievements": {
          const ii = ui.ffKeys.map(ei.achievementTitle).find((ii => null !== ii));
          if (ii) {
            const Ui = ui.ffCount - 1;
            return Ui > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: ii,
                count: Ui
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: ii
              },
              game: null
            }
          }
          return 1 === ui.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: ui.ffCount
            },
            game: null
          }
        }
        case "played": {
          var Ri;
          const Ui = function(ii) {
            const ui = [];
            for (const Ui of ii) {
              const ii = null === Ui.game.path ? ui.find((ii => null === ii.game.path && ii.game.name === Ui.game.name)) : void 0;
              ii ? ii.minutes = null === ii.minutes || null === Ui.minutes ? null : ii.minutes + Ui.minutes : ui.push({
                ...Ui
              })
            }
            return ui.sort(((ii, ui) => {
              var Ui, ei;
              return (null !== (Ui = ui.minutes) && void 0 !== Ui ? Ui : -1) - (null !== (ei = ii.minutes) && void 0 !== ei ? ei : -1)
            }))
          }((null !== (Ri = ui.ffPlays) && void 0 !== Ri ? Ri : [ui]).map((ui => ({
            game: Ii(ii, ui, ei),
            minutes: ui.ffMinutes
          }))));
          if (Ui.length >= 2) {
            const ii = Ui.map((ii => {
              let {
                game: ui,
                minutes: Ui
              } = ii;
              return {
                game: ui,
                time: null === Ui ? null : ei.formatMinutes(Ui)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: ii
            }
          }
          const {
            game: Wi,
            minutes: mi
          } = Ui[0];
          return null === mi ? {
            key: "friendsFeed:played",
            values: {},
            game: Wi
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: ei.formatMinutes(mi)
            },
            game: Wi
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: ui.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Ui ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: ui.ffDays
            }, game: null
          }
      }
    }

    function Ii(ii, ui, Ui) {
      const ei = ui.ffPlayed;
      var Ri;
      return "ffGame" in ei ? null !== (Ri = Ui.bloxdGame(ei.ffGame)) && void 0 !== Ri ? Ri : {
        name: ii("friendsFeed:aGame"),
        path: null
      } : null === ei.ffGameName || null === ei.ffSchematicId ? {
        name: ii("friendsFeed:aWorld"),
        path: null
      } : {
        name: ei.ffGameName,
        path: Ui.customGamePath({
          schematicId: ei.ffSchematicId,
          urlId: ei.ffGameUrlId,
          name: ei.ffGameName
        })
      }
    }
    const vi = "\0";

    function Si(ii) {
      return ii.split(vi).map(((ii, ui) => ui % 2 === 1 ? {
        ffSlotName: ii
      } : {
        ffText: ii
      }))
    }

    function Pi(ii, ui) {
      return Si(ii(ui.key, {
        ...ui.values,
        player: `${vi}player${vi}`,
        game: `${vi}game${vi}`,
        games: `${vi}games${vi}`,
        more: `${vi}more${vi}`
      })).flatMap((Ui => {
        return "ffText" in Ui ? [Ui] : "games" === Ui.ffSlotName ? function(ii, ui) {
          return ui.flatMap(((ui, Ui) => {
            const ei = 0 === Ui ? [] : [{
              ffText: ii("friendsFeed:listSeparator")
            }];
            if (null === ui.time) return [...ei, {
              ffGame: ui.game
            }];
            const Ri = Si(ii("friendsFeed:gameFor", {
              game: `${vi}game${vi}`,
              time: ui.time
            })).map((ii => "ffText" in ii ? ii : {
              ffGame: ui.game
            }));
            return [...ei, ...Ri]
          }))
        }(ii, null !== (ei = ui.games) && void 0 !== ei ? ei : []) : [{
          ffSlot: Ui.ffSlotName
        }];
        var ei
      })).filter((ii => !("ffText" in ii) || "" !== ii.ffText))
    }

    function Di(ii) {
      const ui = new Date(ii);
      return ui.setHours(0, 0, 0, 0), ui.getTime()
    }

    function Zi(ii) {
      const ui = ii.ffPlayed;
      return "ffGame" in ui || null !== ui.ffSchematicId ? "ffGame" in ui ? `g${ui.ffGame}` : `c${ui.ffSchematicId}` : null
    }

    function Xi(ii) {
      switch (ii.ffKind) {
        case "played":
          return `${ii.ffPlayer}|played|${Di(ii.ffAt)}`;
        case "achievements":
          return `${ii.ffPlayer}|achievements|${Di(ii.ffAt)}`;
        default:
          return null
      }
    }

    function Qi(ii, ui) {
      var Ui, ei;
      return (null !== (Ui = ui.ffMinutes) && void 0 !== Ui ? Ui : -1) - (null !== (ei = ii.ffMinutes) && void 0 !== ei ? ei : -1) || ui.ffAt - ii.ffAt
    }

    function zi(ii, ui) {
      if ("played" === ii.ffKind && "played" === ui.ffKind) {
        const {
          ffPlays: Ui,
          ...ei
        } = ii, Ri = function(ii, ui) {
          const Ui = Zi(ui),
            ei = null === Ui ? -1 : ii.findIndex((ii => Zi(ii) === Ui));
          if (-1 === ei) return [...ii, ui];
          const Ri = ii[ei],
            Wi = null === Ri.ffMinutes || null === ui.ffMinutes ? null : Ri.ffMinutes + ui.ffMinutes;
          return ii.map(((ii, Ui) => Ui === ei ? {
            ...Ri,
            ffAt: Math.max(Ri.ffAt, ui.ffAt),
            ffMinutes: Wi
          } : ii))
        }(null !== Ui && void 0 !== Ui ? Ui : [ei], ui), Wi = Math.max(ii.ffAt, ui.ffAt);
        if (1 === Ri.length) return {
          ...Ri[0],
          ffAt: Wi
        };
        const mi = [...Ri].sort(Qi);
        return {
          ...mi[0],
          ffAt: Wi,
          ffPlays: mi
        }
      }
      if ("achievements" === ii.ffKind && "achievements" === ui.ffKind) {
        const Ui = Array.from(new Set([...ii.ffKeys, ...ui.ffKeys])).slice(0, ei.b);
        return {
          ...ii,
          ffAt: Math.max(ii.ffAt, ui.ffAt),
          ffKeys: Ui,
          ffCount: ii.ffCount + ui.ffCount
        }
      }
      return ii
    }

    function Yi(ii) {
      const ui = [],
        Ui = new Map;
      for (const ei of function(ii) {
          return ii.map((ii => {
            if ("streakMilestone" !== ii.ffKind && "streakLost" !== ii.ffKind || ii.ffAt % Ri.f !== Ri.f - 1) return ii;
            const ui = new Date(ii.ffAt),
              Ui = new Date(ui.getUTCFullYear(), ui.getUTCMonth(), ui.getUTCDate(), 12).getTime();
            return {
              ...ii,
              ffAt: Math.min(ii.ffAt, Ui)
            }
          })).sort(((ii, ui) => ui.ffAt - ii.ffAt))
        }(ii)) {
        const ii = Xi(ei),
          Ri = null === ii ? void 0 : Ui.get(ii);
        void 0 === Ri ? (null !== ii && Ui.set(ii, ui.length), ui.push(ei)) : ui[Ri] = zi(ui[Ri], ei)
      }
      return ui
    }

    function di(ii) {
      const ui = [];
      for (const Ui of ii) {
        const ii = Di(Ui.ffAt),
          ei = ui[ui.length - 1];
        (null === ei || void 0 === ei ? void 0 : ei.dayStart) === ii ? ei.entries.push(Ui) : ui.push({
          dayStart: ii,
          entries: [Ui]
        })
      }
      return ui
    }

    function si(ii, ui, Ui, ei) {
      const Ri = Di(ei);
      if (Ui >= Ri) return ii("friendsFeed:today");
      const Wi = new Date(Ri);
      return Wi.setDate(Wi.getDate() - 1), Ui >= Wi.getTime() ? ii("friendsFeed:yesterday") : new Date(Ui).toLocaleDateString(ui, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);