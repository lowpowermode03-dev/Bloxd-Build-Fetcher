export const id = 186;
export const ids = [186];
export const modules = {
  10353: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => ni
    });
    var ei = Ui(80),
      Ri = Ui(2020),
      Wi = Ui(778),
      mi = Ui(2616),
      li = Ui(1329),
      Gi = Ui(7820),
      Ii = Ui(1470),
      vi = Ui(1845),
      Si = Ui(1956),
      Pi = Ui(2013),
      Di = Ui(1939),
      Zi = Ui(7315),
      Xi = Ui(1397),
      Qi = Ui(1320),
      zi = Ui.n(Qi),
      Yi = Ui(1569),
      di = Ui(1557),
      si = Ui(2921),
      Oi = Ui(10356),
      ti = Ui(1366);
    const Ti = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      qi = Object.keys(Ti);

    function gi(ii) {
      let {
        hidden: ui,
        setHidden: Ui
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)(), [Wi, mi] = (0, ei.useState)(!1), li = (0, ei.useRef)(null), Gi = (0, ei.useRef)(null), Si = (0, ei.useCallback)((() => {
        mi(!1)
      }), []);
      (0, si.b)(li, Si), (0, Yi.q)("popup", Gi, Si, Wi), (0, ei.useEffect)((() => {
        if (!Wi) return;
        const ii = ii => {
          "Escape" === ii.key && (ii.stopPropagation(), Si())
        };
        return window.addEventListener("keydown", ii, !0), () => {
          window.removeEventListener("keydown", ii, !0)
        }
      }), [Wi, Si]);
      return (0, ti.jsxs)("div", {
        ref: li,
        className: "FriendsFeedFilter",
        onClick: ii => {
          ii.target === ii.currentTarget && mi(!Wi)
        },
        children: [(0, ti.jsxs)(Di.e, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: Wi,
          onClick: () => {
            mi(!Wi)
          },
          children: [Ri("friendsFeed:filter"), (0, ti.jsx)(vi.e, {
            name: Wi ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), Wi && (0, ti.jsx)(di.e, {
          level: 3,
          surface: "raised",
          ref: Gi,
          className: "FriendsFeedFilterMenu",
          children: qi.map((ii => (0, ti.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, ti.jsxs)("span", {
              className: zi()("FriendsFeedFilterTick", !ui.has(ii) && "FriendsFeedFilterTickChecked"),
              children: [(0, ti.jsx)("input", {
                type: "checkbox",
                checked: !ui.has(ii),
                onChange: () => {
                  (ii => {
                    const ei = new Set(ui);
                    ei.has(ii) ? ei.delete(ii) : ei.add(ii), Ui(ei)
                  })(ii)
                }
              }), (0, ti.jsx)(vi.e, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, ti.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${ii}`,
              children: (0, ti.jsx)(vi.e, {
                name: Oi.d[ii]
              })
            }), (0, ti.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: Ri(Ti[ii])
            })]
          }, ii)))
        })]
      })
    }
    var ri = Ui(10364);
    const ki = new Set,
      ji = (0, ei.lazy)((() => (0, ri.e)().then((ii => ({
        default: ii.FriendsFeedList
      })))));

    function ni() {
      const {
        t: ii
      } = (0, Ii.H)(), ui = (0, Pi.useNavigatePreserveSearch)(), Ui = (0, Ri.x)(), {
        userContext: Qi,
        isUserContextUpdating: zi
      } = (0, Xi.d)(), {
        feed: Yi,
        answer: di,
        refetch: si
      } = (0, ri.k)(Qi, zi ? null : ri.h), [Oi, Ti] = (0, ei.useState)(ki);
      (0, ei.useEffect)((() => {
        mi.gameBridge.send("leaveGame", {
          reloadPath: null
        }), li.h.close({
          gameState: "landingPage"
        })
      }), [Ui.key]);
      const qi = (0, Wi.k)({
          name: Qi.getPlayerName()
        }),
        ji = () => {
          const ii = (0, Pi.getPreviousLocation)();
          zi ? (0, Pi.navigateToHomePage)() : null === ii || ii.startsWith("/play") ? ui(qi) : ui(-1)
        };
      (0, Zi.d)(ji);
      const ni = "answered" === di && (null === Yi || 0 === Yi.entries.length);
      return (0, ei.useEffect)((() => {
        ni && ui(qi, {
          replace: !0
        })
      }), [ni, ui, qi]), (0, ti.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, ti.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, ti.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Gi})`
            }
          })
        }), (0, ti.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, ti.jsx)(Di.b, {
            onClick: ji,
            children: ii("general:back")
          })
        }), (0, ti.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, ti.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, ti.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: ii("friendsFeed:title")
            }), Yi && Yi.entries.length > 0 && (0, ti.jsx)(gi, {
              hidden: Oi,
              setHidden: Ti
            })]
          }), "failed" === di && (0, ti.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, ti.jsx)(vi.e, {
              name: "face-dizzy"
            }), (0, ti.jsx)("div", {
              children: ii("friendsFeed:loadFailed")
            }), (0, ti.jsx)(Di.e, {
              onClick: () => {
                si()
              },
              children: ii("general:tryAgain")
            })]
          }), "waiting" === di && (0, ti.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, ti.jsx)(Si.e, {})
          }), Yi && Yi.entries.length > 0 && (0, ti.jsx)(Vi, {
            feed: Yi,
            hiddenKinds: Oi
          })]
        })]
      })
    }

    function Vi(ii) {
      let {
        feed: ui,
        hiddenKinds: Ui
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)(), Wi = (0, ei.useMemo)((() => (0, Oi.r)(ui.entries)), [ui]), mi = (0, ei.useMemo)((() => Wi.filter((ii => !Ui.has(ii.ffKind)))), [Wi, Ui]);
      return 0 === mi.length ? (0, ti.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: Ri("friendsFeed:filteredEmpty")
      }) : (0, ti.jsx)(ei.Suspense, {
        fallback: (0, ti.jsx)(Si.e, {}),
        children: (0, ti.jsx)(ji, {
          feed: ui,
          entries: mi,
          expanded: !0
        })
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
  },
  10364: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      h: () => li,
      k: () => Ii
    });
    var ei = Ui(80),
      Ri = Ui(1996),
      Wi = Ui(10372);

    function mi() {
      return Ui.e(187).then((() => Ui(43839)))
    }
    const li = "own";

    function Gi(ii, ui, Ui) {
      return Ri.d.setFriendsFeedPrivacy(ii, ui, Ui)
    }

    function Ii(ii, ui) {
      var Ui;
      const [Ii, vi] = (0, ei.useState)(null), [Si, Pi] = (0, ei.useState)(null), Di = (0, ei.useRef)({
        userContext: ii,
        target: ui
      });
      Di.current = {
        userContext: ii,
        target: ui
      };
      const Zi = (0, ei.useRef)(0),
        Xi = (0, ei.useCallback)(((ii, ui) => {
          const Ui = () => Di.current.userContext === ii && Di.current.target === ui;
          if (!Ui()) return Promise.resolve(!1);
          const ei = ++Zi.current;
          return Pi(null), Ri.d.getFriendsFeed(ii, ui === li ? null : ui).then((Ri => {
            if (ei !== Zi.current || !Ui()) return !1;
            const Wi = null === Ri.ffEntries ? null : {
              entries: Ri.ffEntries,
              players: Ri.ffPlayers,
              isOwn: ui === li,
              viewerName: ii.getPlayerName(),
              fetchedAt: Date.now()
            };
            return vi({
              userContext: ii,
              target: ui,
              feed: Wi,
              privacy: Ri.ffPrivacy
            }), Pi(null), !0
          }), (Ri => (console.error("Failed to get the friends feed", Ri), ei === Zi.current && Ui() && Pi({
            userContext: ii,
            target: ui
          }), !1)))
        }), []),
        Qi = (0, ei.useCallback)((() => {
          Zi.current++
        }), []),
        zi = (0, ei.useCallback)((() => null === ui ? Promise.resolve(!1) : Xi(ii, ui)), [ii, ui, Xi]),
        {
          picks: Yi,
          setPick: di
        } = (0, Wi.b)(ii, ui, Gi, zi, "Failed to set friends feed privacy");
      (0, ei.useEffect)((() => {
        if (null !== ui) return mi(), Xi(ii, ui), Qi
      }), [ii, ui, Xi, Qi]);
      const si = (null === Ii || void 0 === Ii ? void 0 : Ii.target) === ui && Ii.userContext === ii ? Ii : null,
        Oi = (0, ei.useMemo)((() => null !== si && void 0 !== si && si.privacy ? {
          ...si.privacy,
          ...Yi
        } : null), [si, Yi]);
      let ti = "waiting";
      return si ? ti = "answered" : (null === Si || void 0 === Si ? void 0 : Si.target) === ui && Si.userContext === ii && (ti = "failed"), {
        feed: null !== (Ui = null === si || void 0 === si ? void 0 : si.feed) && void 0 !== Ui ? Ui : null,
        privacy: Oi,
        answer: ti,
        setPrivacy: di,
        refetch: zi
      }
    }
  },
  10372: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi
    });
    var ei = Ui(80),
      Ri = Ui(1803);

    function Wi(ii, ui, Ui) {
      const ei = {
        ...ii
      };
      return ei[ui] = Ui, ei
    }

    function mi(ii, ui, Ui, mi, li) {
      const [Gi, Ii] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)(ui);
      vi !== ui && (Si(ui), Ii(null));
      const Pi = (0, ei.useRef)({}),
        Di = (0, ei.useRef)(0),
        Zi = (0, ei.useRef)(null),
        Xi = (0, ei.useRef)({}),
        Qi = (0, ei.useRef)(!0);
      (0, ei.useEffect)((() => (Qi.current = !0, () => {
        Qi.current = !1
      })), []);
      const zi = (0, ei.useCallback)(((ii, ui, Ui) => {
          Ii((ei => {
            const Ri = (null === ei || void 0 === ei ? void 0 : ei.userContext) === ii ? ei.bySection : {};
            return {
              userContext: ii,
              bySection: Wi(Ri, ui, Ui)
            }
          }))
        }), []),
        Yi = (0, ei.useCallback)(((ui, ei) => {
          var Gi;
          const Ii = ++Di.current;
          Pi.current[ui] = Ii, zi(ii, ui, ei);
          const vi = () => Pi.current[ui] === Ii;
          Xi.current[ui] = (null !== (Gi = Xi.current[ui]) && void 0 !== Gi ? Gi : Promise.resolve()).then((() => Ui(ii, ui, ei))).then((() => {
            var Ui;
            const Ri = (null === (Ui = Zi.current) || void 0 === Ui ? void 0 : Ui.userContext) === ii ? Zi.current.bySection : {};
            Zi.current = {
              userContext: ii,
              bySection: Wi(Ri, ui, ei)
            }, vi() && mi(ui)
          }), (Ui => {
            if (console.error(li, ui, Ui), vi()) {
              if (Qi.current) {
                zi(ii, ui, (() => {
                  var Ui;
                  return (null === (Ui = Zi.current) || void 0 === Ui ? void 0 : Ui.userContext) === ii ? Zi.current.bySection[ui] : void 0
                })());
                const ei = null === Ui || void 0 === Ui ? void 0 : Ui.errorMessageForUser;
                Ri.NotificationProvider.showAlertPopup({
                  title: null !== ei && void 0 !== ei ? ei : "general:error",
                  confirmText: "general:ok"
                })
              }
              mi(ui).then((Ui => {
                Ui && Qi.current && vi() && zi(ii, ui, void 0)
              }))
            }
          }))
        }), [ii, Ui, mi, li, zi]);
      return {
        picks: (0, ei.useMemo)((() => {
          const ui = {},
            Ui = (null === Gi || void 0 === Gi ? void 0 : Gi.userContext) === ii ? Gi.bySection : {};
          for (const ii of Object.keys(Ui)) {
            const ei = Ui[ii];
            void 0 !== ei && (ui[ii] = ei)
          }
          return ui
        }), [Gi, ii]),
        setPick: Yi
      }
    }
  },
  10358: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei,
      c: () => Ri,
      f: () => Wi
    });
    const ei = 50,
      Ri = ["gameAndTime", "gameOnly", "hidden"],
      Wi = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);