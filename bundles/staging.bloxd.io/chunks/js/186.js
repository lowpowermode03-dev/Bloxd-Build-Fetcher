export const id = 186;
export const ids = [186];
export const modules = {
  10717: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => aw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(7883),
      vw = xw(66),
      Ow = xw(2138),
      Ww = xw(2826),
      Sw = xw(1417),
      Cw = xw(7886),
      Hw = xw(1567),
      bw = xw(1943),
      mw = xw(2059),
      Dw = xw(2125),
      Yw = xw(2053),
      tw = xw(7656),
      Mw = xw(7950),
      nw = xw(1473),
      Vw = xw(1664),
      Iw = xw(1649),
      Nw = xw(3129),
      Pw = xw(10720),
      yw = xw(2443),
      Ew = xw(1446);
    const fw = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      Jw = Object.keys(fw);

    function pw(ww) {
      let {
        hidden: dw,
        setHidden: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)(), [ow, Ow] = (0, vw.useState)(!1), Ww = (0, vw.useRef)(null), Sw = (0, vw.useRef)(null), Cw = (0, vw.useCallback)((() => {
        Ow(!1)
      }), []);
      (0, Nw.b)(Ww, Cw), (0, Vw.s)("popup", Sw, Cw, ow), (0, vw.useEffect)((() => {
        if (!ow) return;
        const ww = ww => {
          "Escape" === ww.key && (ww.stopPropagation(), Cw())
        };
        return window.addEventListener("keydown", ww, !0), () => {
          window.removeEventListener("keydown", ww, !0)
        }
      }), [ow, Cw]);
      return (0, Ew.jsxs)("div", {
        ref: Ww,
        className: "FriendsFeedFilter",
        onClick: ww => {
          ww.target === ww.currentTarget && ((0, yw.t)(), Ow(!ow))
        },
        children: [(0, Ew.jsxs)(Yw.f, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: ow,
          onClick: () => {
            Ow(!ow)
          },
          children: [sw("friendsFeed:filter"), (0, Ew.jsx)(bw.b, {
            name: ow ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), ow && (0, Ew.jsx)(Iw.e, {
          level: 3,
          surface: "raised",
          ref: Sw,
          className: "FriendsFeedFilterMenu",
          children: Jw.map((ww => (0, Ew.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, Ew.jsxs)("span", {
              className: Kw()("FriendsFeedFilterTick", !dw.has(ww) && "FriendsFeedFilterTickChecked"),
              children: [(0, Ew.jsx)("input", {
                type: "checkbox",
                checked: !dw.has(ww),
                onChange: () => {
                  (ww => {
                    const sw = new Set(dw);
                    sw.has(ww) ? sw.delete(ww) : sw.add(ww), xw(sw)
                  })(ww)
                }
              }), (0, Ew.jsx)(bw.b, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, Ew.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${ww}`,
              children: (0, Ew.jsx)(bw.b, {
                name: Pw.g[ww]
              })
            }), (0, Ew.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: sw(fw[ww])
            })]
          }, ww)))
        })]
      })
    }
    var Tw = xw(10731);
    const Uw = new Set,
      iw = (0, vw.lazy)((() => (0, Tw.e)().then((ww => ({
        default: ww.FriendsFeedList
      })))));

    function aw() {
      const {
        t: ww
      } = (0, Hw.I)(), dw = (0, Dw.useNavigatePreserveSearch)(), xw = (0, Ow.s)(), {
        userContext: sw,
        isUserContextUpdating: Vw
      } = (0, nw.b)(), {
        feed: Iw,
        answer: Nw,
        refetch: Pw
      } = (0, Tw.j)(sw, Vw ? null : Tw.g), [yw, fw] = (0, vw.useState)(Uw);
      (0, vw.useEffect)((() => {
        Ww.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Sw.f.close({
          gameState: "landingPage"
        })
      }), [xw.key]);
      const Jw = (0, Mw.l)(),
        iw = (0, Mw.p)(Jw);
      (0, tw.e)(iw);
      const aw = "answered" === Nw && (null === Iw || 0 === Iw.entries.length);
      return (0, vw.useEffect)((() => {
        aw && dw(Jw, {
          replace: !0
        })
      }), [aw, dw, Jw]), (0, Ew.jsxs)("div", {
        className: Kw()("FriendsFeedPage", (0, ow.j)()),
        children: [(0, Ew.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, Ew.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Cw})`
            }
          })
        }), (0, Ew.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, Ew.jsx)(Yw.c, {
            onClick: iw,
            children: ww("general:back")
          })
        }), (0, Ew.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, Ew.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, Ew.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: ww("friendsFeed:title")
            }), Iw && Iw.entries.length > 0 && (0, Ew.jsx)(pw, {
              hidden: yw,
              setHidden: fw
            })]
          }), "failed" === Nw && (0, Ew.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, Ew.jsx)(bw.b, {
              name: "face-dizzy"
            }), (0, Ew.jsx)("div", {
              children: ww("friendsFeed:loadFailed")
            }), (0, Ew.jsx)(Yw.f, {
              onClick: () => {
                Pw()
              },
              children: ww("general:tryAgain")
            })]
          }), "waiting" === Nw && (0, Ew.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, Ew.jsx)(mw.b, {})
          }), Iw && Iw.entries.length > 0 && (0, Ew.jsx)(Aw, {
            feed: Iw,
            hiddenKinds: yw
          })]
        })]
      })
    }

    function Aw(ww) {
      let {
        feed: dw,
        hiddenKinds: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)(), Kw = (0, vw.useMemo)((() => (0, Pw.q)(dw.entries)), [dw]), ow = (0, vw.useMemo)((() => Kw.filter((ww => !xw.has(ww.ffKind)))), [Kw, xw]);
      return 0 === ow.length ? (0, Ew.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: sw("friendsFeed:filteredEmpty")
      }) : (0, Ew.jsx)(vw.Suspense, {
        fallback: (0, Ew.jsx)(mw.b, {}),
        children: (0, Ew.jsx)(iw, {
          feed: dw,
          entries: ow,
          expanded: !0
        })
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
  },
  10731: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      g: () => Ow,
      j: () => Sw
    });
    var sw = xw(66),
      Kw = xw(2100),
      ow = xw(10736);

    function vw() {
      return xw.e(187).then((() => xw(44364)))
    }
    const Ow = "own";

    function Ww(ww, dw, xw) {
      return Kw.d.setFriendsFeedPrivacy(ww, dw, xw)
    }

    function Sw(ww, dw) {
      var xw;
      const [Sw, Cw] = (0, sw.useState)(null), [Hw, bw] = (0, sw.useState)(null), mw = (0, sw.useRef)({
        userContext: ww,
        target: dw
      });
      mw.current = {
        userContext: ww,
        target: dw
      };
      const Dw = (0, sw.useRef)(0),
        Yw = (0, sw.useCallback)(((ww, dw) => {
          const xw = () => mw.current.userContext === ww && mw.current.target === dw;
          if (!xw()) return Promise.resolve(!1);
          const sw = ++Dw.current;
          return bw(null), Kw.d.getFriendsFeed(ww, dw === Ow ? null : dw).then((Kw => {
            if (sw !== Dw.current || !xw()) return !1;
            const ow = null === Kw.ffEntries ? null : {
              entries: Kw.ffEntries,
              players: Kw.ffPlayers,
              isOwn: dw === Ow,
              viewerName: ww.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Cw({
              userContext: ww,
              target: dw,
              feed: ow,
              privacy: Kw.ffPrivacy
            }), bw(null), !0
          }), (Kw => (console.error("Failed to get the friends feed", Kw), sw === Dw.current && xw() && bw({
            userContext: ww,
            target: dw
          }), !1)))
        }), []),
        tw = (0, sw.useCallback)((() => {
          Dw.current++
        }), []),
        Mw = (0, sw.useCallback)((() => null === dw ? Promise.resolve(!1) : Yw(ww, dw)), [ww, dw, Yw]),
        {
          picks: nw,
          setPick: Vw
        } = (0, ow.b)(ww, dw, Ww, Mw, "Failed to set friends feed privacy");
      (0, sw.useEffect)((() => {
        if (null !== dw) return vw(), Yw(ww, dw), tw
      }), [ww, dw, Yw, tw]);
      const Iw = (null === Sw || void 0 === Sw ? void 0 : Sw.target) === dw && Sw.userContext === ww ? Sw : null,
        Nw = (0, sw.useMemo)((() => null !== Iw && void 0 !== Iw && Iw.privacy ? {
          ...Iw.privacy,
          ...nw
        } : null), [Iw, nw]);
      let Pw = "waiting";
      return Iw ? Pw = "answered" : (null === Hw || void 0 === Hw ? void 0 : Hw.target) === dw && Hw.userContext === ww && (Pw = "failed"), {
        feed: null !== (xw = null === Iw || void 0 === Iw ? void 0 : Iw.feed) && void 0 !== xw ? xw : null,
        privacy: Nw,
        answer: Pw,
        setPrivacy: Vw,
        refetch: Mw
      }
    }
  },
  10736: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(66),
      Kw = xw(1897);

    function ow(ww, dw, xw) {
      const sw = {
        ...ww
      };
      return sw[dw] = xw, sw
    }

    function vw(ww, dw, xw, vw, Ow) {
      const [Ww, Sw] = (0, sw.useState)(null), [Cw, Hw] = (0, sw.useState)(dw);
      Cw !== dw && (Hw(dw), Sw(null));
      const bw = (0, sw.useRef)({}),
        mw = (0, sw.useRef)(0),
        Dw = (0, sw.useRef)(null),
        Yw = (0, sw.useRef)({}),
        tw = (0, sw.useRef)(!0);
      (0, sw.useEffect)((() => (tw.current = !0, () => {
        tw.current = !1
      })), []);
      const Mw = (0, sw.useCallback)(((ww, dw, xw) => {
          Sw((sw => {
            const Kw = (null === sw || void 0 === sw ? void 0 : sw.userContext) === ww ? sw.bySection : {};
            return {
              userContext: ww,
              bySection: ow(Kw, dw, xw)
            }
          }))
        }), []),
        nw = (0, sw.useCallback)(((dw, sw) => {
          var Ww;
          const Sw = ++mw.current;
          bw.current[dw] = Sw, Mw(ww, dw, sw);
          const Cw = () => bw.current[dw] === Sw;
          Yw.current[dw] = (null !== (Ww = Yw.current[dw]) && void 0 !== Ww ? Ww : Promise.resolve()).then((() => xw(ww, dw, sw))).then((() => {
            var xw;
            const Kw = (null === (xw = Dw.current) || void 0 === xw ? void 0 : xw.userContext) === ww ? Dw.current.bySection : {};
            Dw.current = {
              userContext: ww,
              bySection: ow(Kw, dw, sw)
            }, Cw() && vw(dw)
          }), (xw => {
            if (console.error(Ow, dw, xw), Cw()) {
              if (tw.current) {
                Mw(ww, dw, (() => {
                  var xw;
                  return (null === (xw = Dw.current) || void 0 === xw ? void 0 : xw.userContext) === ww ? Dw.current.bySection[dw] : void 0
                })());
                const sw = null === xw || void 0 === xw ? void 0 : xw.errorMessageForUser;
                Kw.NotificationProvider.showAlertPopup({
                  title: null !== sw && void 0 !== sw ? sw : "general:error",
                  confirmText: "general:ok"
                })
              }
              vw(dw).then((xw => {
                xw && tw.current && Cw() && Mw(ww, dw, void 0)
              }))
            }
          }))
        }), [ww, xw, vw, Ow, Mw]);
      return {
        picks: (0, sw.useMemo)((() => {
          const dw = {},
            xw = (null === Ww || void 0 === Ww ? void 0 : Ww.userContext) === ww ? Ww.bySection : {};
          for (const ww of Object.keys(xw)) {
            const sw = xw[ww];
            void 0 !== sw && (dw[ww] = sw)
          }
          return dw
        }), [Ww, ww]),
        setPick: nw
      }
    }
  },
  10723: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw,
      e: () => Kw,
      g: () => ow
    });
    const sw = 50,
      Kw = ["gameAndTime", "gameOnly", "hidden"],
      ow = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);