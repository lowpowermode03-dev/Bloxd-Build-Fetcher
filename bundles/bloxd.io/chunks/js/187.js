export const id = 187;
export const ids = [187];
export const modules = {
  44364: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      FeedRowAchievements: () => pw,
      FriendsFeedList: () => hw,
      default: () => Aw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(161),
      Ow = xw(816),
      Ww = xw(5192),
      Sw = xw(2168),
      Cw = xw(1567),
      Hw = xw(5865),
      bw = xw(1649),
      mw = xw(3765),
      Dw = xw(3179),
      Yw = xw(2125),
      tw = xw(1943),
      Mw = xw(1470),
      nw = xw(10720),
      Vw = xw(3303);
    var Iw = xw(8222),
      Nw = xw(1446);
    const Pw = 5,
      yw = 10,
      Ew = (0, Ww.d)() ? () => Promise.all([xw.e(319), xw.e(318)]).then((() => xw(55910))) : null;

    function fw(ww, dw) {
      return "achievements" === ww.ffKind && dw ? ww.ffKeys.filter((ww => null !== dw.getFriendsFeedAchievementTitle(ww))) : []
    }

    function Jw(ww) {
      let {
        entry: dw,
        achievements: xw,
        listed: sw
      } = ww;
      const Kw = sw ? void 0 : fw(dw, xw)[0],
        ow = void 0 !== Kw && !0 === (null === xw || void 0 === xw ? void 0 : xw.hasFriendsFeedAchievementIcon(Kw)) ? Kw : void 0;
      if (void 0 !== ow && xw) return (0, Nw.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, Nw.jsx)(xw.FriendsFeedAchievementIcon, {
          achievementKey: ow
        })
      });
      const vw = "played" === dw.ffKind && null !== dw.ffMinutes ? "stopwatch" : nw.g[dw.ffKind];
      return (0, Nw.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${dw.ffKind}`,
        children: (0, Nw.jsx)(tw.b, {
          name: vw
        })
      })
    }

    function pw(ww) {
      let {
        entry: dw,
        achievements: xw,
        beyondNamed: Kw
      } = ww;
      const {
        t: ow
      } = (0, Cw.I)(), [vw, Ow] = (0, sw.useState)(!1), Ww = (0, sw.useRef)(null), Sw = fw(dw, xw);
      if ((0, sw.useEffect)((() => {
          var ww;
          vw && (null === (ww = Ww.current) || void 0 === ww || ww.focus())
        }), [vw]), "achievements" !== dw.ffKind || !xw || 0 === Sw.length) return null;
      if (1 === Sw.length) return (0, Nw.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: xw.getFriendsFeedAchievementDescription(Sw[0])
      });
      const Hw = Kw ? Sw.slice(1) : Sw,
        bw = Sw.length - Hw.length,
        mw = Kw ? 1 / 0 : nw.c,
        {
          listed: Dw,
          more: Yw,
          canOpen: Mw
        } = (0, nw.m)(Hw, dw.ffCount - bw, vw, mw);
      return (0, Nw.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [Dw.map(((ww, dw) => {
          const sw = vw && dw === mw;
          return (0, Nw.jsxs)("li", {
            ref: sw ? Ww : void 0,
            tabIndex: sw ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [xw.hasFriendsFeedAchievementIcon(ww) ? (0, Nw.jsx)(xw.FriendsFeedAchievementIcon, {
              achievementKey: ww
            }) : (0, Nw.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, Nw.jsx)(tw.b, {
                name: nw.g.achievements
              })
            }), (0, Nw.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, Nw.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: xw.getFriendsFeedAchievementTitle(ww)
              }), (0, Nw.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: xw.getFriendsFeedAchievementDescription(ww)
              })]
            })]
          }, ww)
        })), Yw > 0 && (0, Nw.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: Mw ? (0, Nw.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              Ow(!0)
            },
            children: ow("friendsFeed:andMore", {
              count: Yw
            })
          }) : ow("friendsFeed:andMore", {
            count: Yw
          })
        })]
      })
    }
    const Tw = (0, sw.memo)((function(ww) {
      let {
        entry: dw,
        player: xw,
        isYou: Kw,
        names: ow,
        nowMs: Ow,
        achievements: Ww,
        expanded: Sw
      } = ww;
      const {
        t: Hw,
        selectedLanguage: bw
      } = (0, Cw.I)(), mw = fw(dw, Ww).length, Dw = Sw && mw >= 2, [Yw, tw] = (0, sw.useState)(!1), Mw = !Dw && mw >= 2, Vw = (0, nw.i)(Hw, dw, Kw, Dw ? function(ww) {
        return {
          ...ww,
          achievementTitle: () => null
        }
      }(ow) : ow), Iw = "homePage:profileTimeAgo", Pw = "streakMilestone" === dw.ffKind || "streakLost" === dw.ffKind ? null : Hw(Iw, {
        time: (0, vw.X)((0, Cw.t)(bw.code, Iw), dw.ffAt, Ow)
      });
      return (0, Nw.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, Nw.jsx)(Uw, {
          player: xw,
          isYou: Kw
        }), (0, Nw.jsx)(Jw, {
          entry: dw,
          achievements: Ww,
          listed: Dw
        }), (0, Nw.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, nw.u)(Hw, Vw).map(((ww, dw) => {
            if ("ffText" in ww) return (0, Nw.jsx)("span", {
              children: ww.ffText
            }, dw);
            if ("ffGame" in ww) return (0, Nw.jsx)(aw, {
              game: ww.ffGame
            }, dw);
            if ("more" === ww.ffSlot) {
              const ww = Hw("friendsFeed:achievementMore", {
                count: Vw.values.count
              });
              return Mw ? (0, Nw.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": Yw,
                onClick: () => {
                  tw((ww => !ww))
                },
                children: ww
              }, dw) : (0, Nw.jsx)("span", {
                children: ww
              }, dw)
            }
            return "player" === ww.ffSlot ? (0, Nw.jsx)(iw, {
              player: xw,
              isYou: Kw
            }, dw) : (0, Nw.jsx)(aw, {
              game: Vw.game
            }, dw)
          }))
        }), null !== Pw && (0, Nw.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: Pw
        }), (Sw || Mw && Yw) && (0, Nw.jsx)(pw, {
          entry: dw,
          achievements: Ww,
          beyondNamed: !Sw
        })]
      })
    }));

    function Uw(ww) {
      var dw;
      let {
        player: xw,
        isYou: sw
      } = ww;
      const Kw = (0, Nw.jsx)(mw.e, {
        cosmetics: null !== (dw = null === xw || void 0 === xw ? void 0 : xw.ffCosmetics) && void 0 !== dw ? dw : {}
      });
      return sw || !xw ? (0, Nw.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: Kw
      }) : (0, Nw.jsx)(Yw.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, Ow.i)({
          urlId: xw.ffUrlId,
          name: xw.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: Kw
      })
    }

    function iw(ww) {
      let {
        player: dw,
        isYou: xw
      } = ww;
      const {
        t: sw
      } = (0, Cw.I)();
      return xw || !dw ? (0, Nw.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: xw ? sw("friendsFeed:you") : "?"
      }) : (0, Nw.jsx)(Yw.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, Ow.i)({
          urlId: dw.ffUrlId,
          name: dw.ffName
        }),
        children: dw.ffName
      })
    }

    function aw(ww) {
      let {
        game: dw
      } = ww;
      return dw ? null === dw.path ? (0, Nw.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: dw.name
      }) : (0, Nw.jsx)(Yw.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: dw.path,
        children: dw.name
      }) : null
    }

    function Aw(ww) {
      let {
        feed: dw
      } = ww;
      return 0 === dw.entries.length ? null : (0, Nw.jsx)(jw, {
        feed: dw
      })
    }

    function jw(ww) {
      let {
        feed: dw
      } = ww;
      const {
        t: xw
      } = (0, Cw.I)(), [Kw, ow] = (0, sw.useState)(Pw), vw = (0, sw.useMemo)((() => (0, nw.q)(dw.entries)), [dw]), Ow = Kw >= vw.length;
      return (0, Nw.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, Nw.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: xw(dw.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, Nw.jsx)(hw, {
          feed: dw,
          entries: vw.slice(0, dw.isOwn ? Pw : Kw),
          expanded: !1
        }), vw.length > Pw && (dw.isOwn ? (0, Nw.jsx)(Yw.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: Iw.c,
          children: xw("friendsFeed:seeAll")
        }) : (0, Nw.jsx)(Dw.b, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            ow((ww => Ow ? Pw : ww + yw))
          },
          children: xw(Ow ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function hw(ww) {
      let {
        feed: dw,
        entries: xw,
        expanded: Kw
      } = ww;
      const {
        t: vw,
        selectedLanguage: Ow
      } = (0, Cw.I)(), Ww = function() {
        const [ww, dw] = (0, sw.useState)(null);
        return (0, sw.useEffect)((() => {
          let ww = !1;
          return null === Ew || void 0 === Ew || Ew().then((xw => {
            ww || dw(xw)
          })).catch((ww => {
            console.error("Failed to load achievement titles", ww)
          })), () => {
            ww = !0
          }
        }), []), ww
      }(), mw = dw.fetchedAt, Dw = (0, sw.useMemo)((() => ({
        bloxdGame: ww => function(ww, dw) {
          const xw = (0, Vw.q)(dw),
            sw = (0, Vw.d)(ww, xw);
          return null === sw ? null : {
            name: sw,
            path: "classic_worlds" === xw ? null : (0, Sw.q)(xw)
          }
        }(vw, ww),
        customGamePath: Sw.j,
        achievementTitle: ww => {
          var dw;
          return null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.getFriendsFeedAchievementTitle(ww)) && void 0 !== dw ? dw : null
        },
        formatMinutes: Hw.c
      })), [Ow.code, Ww]), Yw = dw.viewerName.toLowerCase(), tw = (0, nw.n)(xw), Iw = (0, Cw.t)(Ow.code, "friendsFeed:today"), Pw = (0, Mw.r)();
      return (0, Nw.jsx)(bw.e, {
        level: 2,
        surface: "panel",
        className: ow()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: Pw
        }),
        children: tw.map((ww => (0, Nw.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, Nw.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, nw.h)(vw, Iw, ww.dayStart, mw)
          }), (0, Nw.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: ww.entries.map(((ww, xw) => {
              const sw = dw.players[ww.ffPlayer];
              return (0, Nw.jsx)(Tw, {
                entry: ww,
                player: sw,
                isYou: (null === sw || void 0 === sw ? void 0 : sw.ffName.toLowerCase()) === Yw,
                names: Dw,
                nowMs: mw,
                achievements: Ww,
                expanded: Kw
              }, `${ww.ffKind}|${ww.ffPlayer}|${ww.ffAt}|${xw}`)
            }))
          })]
        }, ww.dayStart)))
      })
    }
  },
  10720: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      g: () => ow,
      h: () => Iw,
      i: () => Ww,
      m: () => Ow,
      n: () => Vw,
      q: () => nw,
      u: () => bw
    });
    var sw = xw(10723),
      Kw = xw(161);
    const ow = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      vw = 3;

    function Ow(ww, dw, xw, sw) {
      const Kw = xw ? ww : ww.slice(0, sw);
      return {
        listed: Kw,
        more: Math.max(0, dw - Kw.length),
        canOpen: Kw.length < ww.length
      }
    }

    function Ww(ww, dw, xw, sw) {
      switch (dw.ffKind) {
        case "published": {
          const ww = sw.customGamePath({
            schematicId: dw.ffSchematicId,
            urlId: dw.ffGameUrlId,
            name: dw.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: dw.ffGameName,
              path: ww
            }
          }
        }
        case "achievements": {
          const ww = dw.ffKeys.map(sw.achievementTitle).find((ww => null !== ww));
          if (ww) {
            const xw = dw.ffCount - 1;
            return xw > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: ww,
                count: xw
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: ww
              },
              game: null
            }
          }
          return 1 === dw.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: dw.ffCount
            },
            game: null
          }
        }
        case "played": {
          var Kw;
          const xw = function(ww) {
            const dw = [];
            for (const xw of ww) {
              const ww = null === xw.game.path ? dw.find((ww => null === ww.game.path && ww.game.name === xw.game.name)) : void 0;
              ww ? ww.minutes = null === ww.minutes || null === xw.minutes ? null : ww.minutes + xw.minutes : dw.push({
                ...xw
              })
            }
            return dw.sort(((ww, dw) => {
              var xw, sw;
              return (null !== (xw = dw.minutes) && void 0 !== xw ? xw : -1) - (null !== (sw = ww.minutes) && void 0 !== sw ? sw : -1)
            }))
          }((null !== (Kw = dw.ffPlays) && void 0 !== Kw ? Kw : [dw]).map((dw => ({
            game: Sw(ww, dw, sw),
            minutes: dw.ffMinutes
          }))));
          if (xw.length >= 2) {
            const ww = xw.map((ww => {
              let {
                game: dw,
                minutes: xw
              } = ww;
              return {
                game: dw,
                time: null === xw ? null : sw.formatMinutes(xw)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: ww
            }
          }
          const {
            game: ow,
            minutes: vw
          } = xw[0];
          return null === vw ? {
            key: "friendsFeed:played",
            values: {},
            game: ow
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: sw.formatMinutes(vw)
            },
            game: ow
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: dw.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: xw ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: dw.ffDays
            }, game: null
          }
      }
    }

    function Sw(ww, dw, xw) {
      const sw = dw.ffPlayed;
      var Kw;
      return "ffGame" in sw ? null !== (Kw = xw.bloxdGame(sw.ffGame)) && void 0 !== Kw ? Kw : {
        name: ww("friendsFeed:aGame"),
        path: null
      } : null === sw.ffGameName || null === sw.ffSchematicId ? {
        name: ww("friendsFeed:aWorld"),
        path: null
      } : {
        name: sw.ffGameName,
        path: xw.customGamePath({
          schematicId: sw.ffSchematicId,
          urlId: sw.ffGameUrlId,
          name: sw.ffGameName
        })
      }
    }
    const Cw = "\0";

    function Hw(ww) {
      return ww.split(Cw).map(((ww, dw) => dw % 2 === 1 ? {
        ffSlotName: ww
      } : {
        ffText: ww
      }))
    }

    function bw(ww, dw) {
      return Hw(ww(dw.key, {
        ...dw.values,
        player: `${Cw}player${Cw}`,
        game: `${Cw}game${Cw}`,
        games: `${Cw}games${Cw}`,
        more: `${Cw}more${Cw}`
      })).flatMap((xw => {
        return "ffText" in xw ? [xw] : "games" === xw.ffSlotName ? function(ww, dw) {
          return dw.flatMap(((dw, xw) => {
            const sw = 0 === xw ? [] : [{
              ffText: ww("friendsFeed:listSeparator")
            }];
            if (null === dw.time) return [...sw, {
              ffGame: dw.game
            }];
            const Kw = Hw(ww("friendsFeed:gameFor", {
              game: `${Cw}game${Cw}`,
              time: dw.time
            })).map((ww => "ffText" in ww ? ww : {
              ffGame: dw.game
            }));
            return [...sw, ...Kw]
          }))
        }(ww, null !== (sw = dw.games) && void 0 !== sw ? sw : []) : [{
          ffSlot: xw.ffSlotName
        }];
        var sw
      })).filter((ww => !("ffText" in ww) || "" !== ww.ffText))
    }

    function mw(ww) {
      const dw = new Date(ww);
      return dw.setHours(0, 0, 0, 0), dw.getTime()
    }

    function Dw(ww) {
      const dw = ww.ffPlayed;
      return "ffGame" in dw || null !== dw.ffSchematicId ? "ffGame" in dw ? `g${dw.ffGame}` : `c${dw.ffSchematicId}` : null
    }

    function Yw(ww) {
      switch (ww.ffKind) {
        case "played":
          return `${ww.ffPlayer}|played|${mw(ww.ffAt)}`;
        case "achievements":
          return `${ww.ffPlayer}|achievements|${mw(ww.ffAt)}`;
        default:
          return null
      }
    }

    function tw(ww, dw) {
      var xw, sw;
      return (null !== (xw = dw.ffMinutes) && void 0 !== xw ? xw : -1) - (null !== (sw = ww.ffMinutes) && void 0 !== sw ? sw : -1) || dw.ffAt - ww.ffAt
    }

    function Mw(ww, dw) {
      if ("played" === ww.ffKind && "played" === dw.ffKind) {
        const {
          ffPlays: xw,
          ...sw
        } = ww, Kw = function(ww, dw) {
          const xw = Dw(dw),
            sw = null === xw ? -1 : ww.findIndex((ww => Dw(ww) === xw));
          if (-1 === sw) return [...ww, dw];
          const Kw = ww[sw],
            ow = null === Kw.ffMinutes || null === dw.ffMinutes ? null : Kw.ffMinutes + dw.ffMinutes;
          return ww.map(((ww, xw) => xw === sw ? {
            ...Kw,
            ffAt: Math.max(Kw.ffAt, dw.ffAt),
            ffMinutes: ow
          } : ww))
        }(null !== xw && void 0 !== xw ? xw : [sw], dw), ow = Math.max(ww.ffAt, dw.ffAt);
        if (1 === Kw.length) return {
          ...Kw[0],
          ffAt: ow
        };
        const vw = [...Kw].sort(tw);
        return {
          ...vw[0],
          ffAt: ow,
          ffPlays: vw
        }
      }
      if ("achievements" === ww.ffKind && "achievements" === dw.ffKind) {
        const xw = Array.from(new Set([...ww.ffKeys, ...dw.ffKeys])).slice(0, sw.d);
        return {
          ...ww,
          ffAt: Math.max(ww.ffAt, dw.ffAt),
          ffKeys: xw,
          ffCount: ww.ffCount + dw.ffCount
        }
      }
      return ww
    }

    function nw(ww) {
      const dw = [],
        xw = new Map;
      for (const sw of function(ww) {
          return ww.map((ww => {
            if ("streakMilestone" !== ww.ffKind && "streakLost" !== ww.ffKind || ww.ffAt % Kw.h !== Kw.h - 1) return ww;
            const dw = new Date(ww.ffAt),
              xw = new Date(dw.getUTCFullYear(), dw.getUTCMonth(), dw.getUTCDate(), 12).getTime();
            return {
              ...ww,
              ffAt: Math.min(ww.ffAt, xw)
            }
          })).sort(((ww, dw) => dw.ffAt - ww.ffAt))
        }(ww)) {
        const ww = Yw(sw),
          Kw = null === ww ? void 0 : xw.get(ww);
        void 0 === Kw ? (null !== ww && xw.set(ww, dw.length), dw.push(sw)) : dw[Kw] = Mw(dw[Kw], sw)
      }
      return dw
    }

    function Vw(ww) {
      const dw = [];
      for (const xw of ww) {
        const ww = mw(xw.ffAt),
          sw = dw[dw.length - 1];
        (null === sw || void 0 === sw ? void 0 : sw.dayStart) === ww ? sw.entries.push(xw) : dw.push({
          dayStart: ww,
          entries: [xw]
        })
      }
      return dw
    }

    function Iw(ww, dw, xw, sw) {
      const Kw = mw(sw);
      if (xw >= Kw) return ww("friendsFeed:today");
      const ow = new Date(Kw);
      return ow.setDate(ow.getDate() - 1), xw >= ow.getTime() ? ww("friendsFeed:yesterday") : new Date(xw).toLocaleDateString(dw, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);