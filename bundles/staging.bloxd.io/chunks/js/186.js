export const id = 186;
export const ids = [186];
export const modules = {
  10351: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => mt
    });
    var kt = Bt(69),
      St = Bt(1989),
      Nt = Bt(790),
      gt = Bt(2571),
      Lt = Bt(1316),
      Yt = Bt(7762),
      Dt = Bt(1452),
      dt = Bt(1815),
      xt = Bt(1912),
      nt = Bt(1977),
      Ut = Bt(1902),
      Mt = Bt(7174),
      it = Bt(1366),
      Wt = Bt(1313),
      ft = Bt.n(Wt),
      Kt = Bt(1559),
      Zt = Bt(1540),
      Xt = Bt(2889),
      Qt = Bt(10359),
      wt = Bt(1338);
    const ht = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      Ot = Object.keys(ht);

    function jt(tt) {
      let {
        hidden: rt,
        setHidden: Bt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)(), [Nt, gt] = (0, kt.useState)(!1), Lt = (0, kt.useRef)(null), Yt = (0, kt.useRef)(null), xt = (0, kt.useCallback)((() => {
        gt(!1)
      }), []);
      (0, Xt.b)(Lt, xt), (0, Kt.z)("popup", Yt, xt, Nt), (0, kt.useEffect)((() => {
        if (!Nt) return;
        const tt = tt => {
          "Escape" === tt.key && (tt.stopPropagation(), xt())
        };
        return window.addEventListener("keydown", tt, !0), () => {
          window.removeEventListener("keydown", tt, !0)
        }
      }), [Nt, xt]);
      return (0, wt.jsxs)("div", {
        ref: Lt,
        className: "FriendsFeedFilter",
        onClick: tt => {
          tt.target === tt.currentTarget && gt(!Nt)
        },
        children: [(0, wt.jsxs)(Ut.g, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: Nt,
          onClick: () => {
            gt(!Nt)
          },
          children: [St("friendsFeed:filter"), (0, wt.jsx)(dt.b, {
            name: Nt ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), Nt && (0, wt.jsx)(Zt.d, {
          level: 3,
          surface: "raised",
          ref: Yt,
          className: "FriendsFeedFilterMenu",
          children: Ot.map((tt => (0, wt.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, wt.jsxs)("span", {
              className: ft()("FriendsFeedFilterTick", !rt.has(tt) && "FriendsFeedFilterTickChecked"),
              children: [(0, wt.jsx)("input", {
                type: "checkbox",
                checked: !rt.has(tt),
                onChange: () => {
                  (tt => {
                    const kt = new Set(rt);
                    kt.has(tt) ? kt.delete(tt) : kt.add(tt), Bt(kt)
                  })(tt)
                }
              }), (0, wt.jsx)(dt.b, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, wt.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${tt}`,
              children: (0, wt.jsx)(dt.b, {
                name: Qt.e[tt]
              })
            }), (0, wt.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: St(ht[tt])
            })]
          }, tt)))
        })]
      })
    }
    var Pt = Bt(10370);
    const ct = new Set,
      bt = (0, kt.lazy)((() => (0, Pt.c)().then((tt => ({
        default: tt.FriendsFeedList
      })))));

    function mt() {
      const {
        t: tt
      } = (0, Dt.B)(), rt = (0, nt.useNavigatePreserveSearch)(), Bt = (0, St.q)(), {
        userContext: Wt,
        isUserContextUpdating: ft
      } = (0, it.e)(), {
        feed: Kt,
        answer: Zt,
        refetch: Xt
      } = (0, Pt.i)(Wt, ft ? null : Pt.e), [Qt, ht] = (0, kt.useState)(ct);
      (0, kt.useEffect)((() => {
        gt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Lt.g.close({
          gameState: "landingPage"
        })
      }), [Bt.key]);
      const Ot = (0, Nt.h)({
          name: Wt.getPlayerName()
        }),
        bt = () => {
          const tt = (0, nt.getPreviousLocation)();
          ft ? (0, nt.navigateToHomePage)() : null === tt || tt.startsWith("/play") ? rt(Ot) : rt(-1)
        };
      (0, Mt.e)(bt);
      const mt = "answered" === Zt && (null === Kt || 0 === Kt.entries.length);
      return (0, kt.useEffect)((() => {
        mt && rt(Ot, {
          replace: !0
        })
      }), [mt, rt, Ot]), (0, wt.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, wt.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, wt.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Yt})`
            }
          })
        }), (0, wt.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, wt.jsx)(Ut.e, {
            onClick: bt,
            children: tt("general:back")
          })
        }), (0, wt.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, wt.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, wt.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: tt("friendsFeed:title")
            }), Kt && Kt.entries.length > 0 && (0, wt.jsx)(jt, {
              hidden: Qt,
              setHidden: ht
            })]
          }), "failed" === Zt && (0, wt.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, wt.jsx)(dt.b, {
              name: "face-dizzy"
            }), (0, wt.jsx)("div", {
              children: tt("friendsFeed:loadFailed")
            }), (0, wt.jsx)(Ut.g, {
              onClick: () => {
                Xt()
              },
              children: tt("general:tryAgain")
            })]
          }), "waiting" === Zt && (0, wt.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, wt.jsx)(xt.c, {})
          }), Kt && Kt.entries.length > 0 && (0, wt.jsx)(yt, {
            feed: Kt,
            hiddenKinds: Qt
          })]
        })]
      })
    }

    function yt(tt) {
      let {
        feed: rt,
        hiddenKinds: Bt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)(), Nt = (0, kt.useMemo)((() => (0, Qt.s)(rt.entries)), [rt]), gt = (0, kt.useMemo)((() => Nt.filter((tt => !Bt.has(tt.ffKind)))), [Nt, Bt]);
      return 0 === gt.length ? (0, wt.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: St("friendsFeed:filteredEmpty")
      }) : (0, wt.jsx)(kt.Suspense, {
        fallback: (0, wt.jsx)(xt.c, {}),
        children: (0, wt.jsx)(bt, {
          feed: rt,
          entries: gt,
          expanded: !0
        })
      })
    }
  },
  10359: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Nt,
      h: () => Xt,
      i: () => Yt,
      m: () => Lt,
      p: () => Zt,
      s: () => Kt,
      u: () => nt
    });
    var kt = Bt(10361),
      St = Bt(155);
    const Nt = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      gt = 3;

    function Lt(tt, rt, Bt, kt) {
      const St = Bt ? tt : tt.slice(0, kt);
      return {
        listed: St,
        more: Math.max(0, rt - St.length),
        canOpen: St.length < tt.length
      }
    }

    function Yt(tt, rt, Bt, kt) {
      switch (rt.ffKind) {
        case "published": {
          const tt = kt.customGamePath({
            schematicId: rt.ffSchematicId,
            urlId: rt.ffGameUrlId,
            name: rt.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: rt.ffGameName,
              path: tt
            }
          }
        }
        case "achievements": {
          const tt = rt.ffKeys.map(kt.achievementTitle).find((tt => null !== tt));
          if (tt) {
            const Bt = rt.ffCount - 1;
            return Bt > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: tt,
                count: Bt
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: tt
              },
              game: null
            }
          }
          return 1 === rt.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: rt.ffCount
            },
            game: null
          }
        }
        case "played": {
          var St;
          const Bt = function(tt) {
            const rt = [];
            for (const Bt of tt) {
              const tt = null === Bt.game.path ? rt.find((tt => null === tt.game.path && tt.game.name === Bt.game.name)) : void 0;
              tt ? tt.minutes = null === tt.minutes || null === Bt.minutes ? null : tt.minutes + Bt.minutes : rt.push({
                ...Bt
              })
            }
            return rt.sort(((tt, rt) => {
              var Bt, kt;
              return (null !== (Bt = rt.minutes) && void 0 !== Bt ? Bt : -1) - (null !== (kt = tt.minutes) && void 0 !== kt ? kt : -1)
            }))
          }((null !== (St = rt.ffPlays) && void 0 !== St ? St : [rt]).map((rt => ({
            game: Dt(tt, rt, kt),
            minutes: rt.ffMinutes
          }))));
          if (Bt.length >= 2) {
            const tt = Bt.map((tt => {
              let {
                game: rt,
                minutes: Bt
              } = tt;
              return {
                game: rt,
                time: null === Bt ? null : kt.formatMinutes(Bt)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: tt
            }
          }
          const {
            game: Nt,
            minutes: gt
          } = Bt[0];
          return null === gt ? {
            key: "friendsFeed:played",
            values: {},
            game: Nt
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: kt.formatMinutes(gt)
            },
            game: Nt
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: rt.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Bt ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: rt.ffDays
            }, game: null
          }
      }
    }

    function Dt(tt, rt, Bt) {
      const kt = rt.ffPlayed;
      var St;
      return "ffGame" in kt ? null !== (St = Bt.bloxdGame(kt.ffGame)) && void 0 !== St ? St : {
        name: tt("friendsFeed:aGame"),
        path: null
      } : null === kt.ffGameName || null === kt.ffSchematicId ? {
        name: tt("friendsFeed:aWorld"),
        path: null
      } : {
        name: kt.ffGameName,
        path: Bt.customGamePath({
          schematicId: kt.ffSchematicId,
          urlId: kt.ffGameUrlId,
          name: kt.ffGameName
        })
      }
    }
    const dt = "\0";

    function xt(tt) {
      return tt.split(dt).map(((tt, rt) => rt % 2 === 1 ? {
        ffSlotName: tt
      } : {
        ffText: tt
      }))
    }

    function nt(tt, rt) {
      return xt(tt(rt.key, {
        ...rt.values,
        player: `${dt}player${dt}`,
        game: `${dt}game${dt}`,
        games: `${dt}games${dt}`,
        more: `${dt}more${dt}`
      })).flatMap((Bt => {
        return "ffText" in Bt ? [Bt] : "games" === Bt.ffSlotName ? function(tt, rt) {
          return rt.flatMap(((rt, Bt) => {
            const kt = 0 === Bt ? [] : [{
              ffText: tt("friendsFeed:listSeparator")
            }];
            if (null === rt.time) return [...kt, {
              ffGame: rt.game
            }];
            const St = xt(tt("friendsFeed:gameFor", {
              game: `${dt}game${dt}`,
              time: rt.time
            })).map((tt => "ffText" in tt ? tt : {
              ffGame: rt.game
            }));
            return [...kt, ...St]
          }))
        }(tt, null !== (kt = rt.games) && void 0 !== kt ? kt : []) : [{
          ffSlot: Bt.ffSlotName
        }];
        var kt
      })).filter((tt => !("ffText" in tt) || "" !== tt.ffText))
    }

    function Ut(tt) {
      const rt = new Date(tt);
      return rt.setHours(0, 0, 0, 0), rt.getTime()
    }

    function Mt(tt) {
      const rt = tt.ffPlayed;
      return "ffGame" in rt || null !== rt.ffSchematicId ? "ffGame" in rt ? `g${rt.ffGame}` : `c${rt.ffSchematicId}` : null
    }

    function it(tt) {
      switch (tt.ffKind) {
        case "played":
          return `${tt.ffPlayer}|played|${Ut(tt.ffAt)}`;
        case "achievements":
          return `${tt.ffPlayer}|achievements|${Ut(tt.ffAt)}`;
        default:
          return null
      }
    }

    function Wt(tt, rt) {
      var Bt, kt;
      return (null !== (Bt = rt.ffMinutes) && void 0 !== Bt ? Bt : -1) - (null !== (kt = tt.ffMinutes) && void 0 !== kt ? kt : -1) || rt.ffAt - tt.ffAt
    }

    function ft(tt, rt) {
      if ("played" === tt.ffKind && "played" === rt.ffKind) {
        const {
          ffPlays: Bt,
          ...kt
        } = tt, St = function(tt, rt) {
          const Bt = Mt(rt),
            kt = null === Bt ? -1 : tt.findIndex((tt => Mt(tt) === Bt));
          if (-1 === kt) return [...tt, rt];
          const St = tt[kt],
            Nt = null === St.ffMinutes || null === rt.ffMinutes ? null : St.ffMinutes + rt.ffMinutes;
          return tt.map(((tt, Bt) => Bt === kt ? {
            ...St,
            ffAt: Math.max(St.ffAt, rt.ffAt),
            ffMinutes: Nt
          } : tt))
        }(null !== Bt && void 0 !== Bt ? Bt : [kt], rt), Nt = Math.max(tt.ffAt, rt.ffAt);
        if (1 === St.length) return {
          ...St[0],
          ffAt: Nt
        };
        const gt = [...St].sort(Wt);
        return {
          ...gt[0],
          ffAt: Nt,
          ffPlays: gt
        }
      }
      if ("achievements" === tt.ffKind && "achievements" === rt.ffKind) {
        const Bt = Array.from(new Set([...tt.ffKeys, ...rt.ffKeys])).slice(0, kt.e);
        return {
          ...tt,
          ffAt: Math.max(tt.ffAt, rt.ffAt),
          ffKeys: Bt,
          ffCount: tt.ffCount + rt.ffCount
        }
      }
      return tt
    }

    function Kt(tt) {
      const rt = [],
        Bt = new Map;
      for (const kt of function(tt) {
          return tt.map((tt => {
            if ("streakMilestone" !== tt.ffKind && "streakLost" !== tt.ffKind || tt.ffAt % St.d !== St.d - 1) return tt;
            const rt = new Date(tt.ffAt),
              Bt = new Date(rt.getUTCFullYear(), rt.getUTCMonth(), rt.getUTCDate(), 12).getTime();
            return {
              ...tt,
              ffAt: Math.min(tt.ffAt, Bt)
            }
          })).sort(((tt, rt) => rt.ffAt - tt.ffAt))
        }(tt)) {
        const tt = it(kt),
          St = null === tt ? void 0 : Bt.get(tt);
        void 0 === St ? (null !== tt && Bt.set(tt, rt.length), rt.push(kt)) : rt[St] = ft(rt[St], kt)
      }
      return rt
    }

    function Zt(tt) {
      const rt = [];
      for (const Bt of tt) {
        const tt = Ut(Bt.ffAt),
          kt = rt[rt.length - 1];
        (null === kt || void 0 === kt ? void 0 : kt.dayStart) === tt ? kt.entries.push(Bt) : rt.push({
          dayStart: tt,
          entries: [Bt]
        })
      }
      return rt
    }

    function Xt(tt, rt, Bt, kt) {
      const St = Ut(kt);
      if (Bt >= St) return tt("friendsFeed:today");
      const Nt = new Date(St);
      return Nt.setDate(Nt.getDate() - 1), Bt >= Nt.getTime() ? tt("friendsFeed:yesterday") : new Date(Bt).toLocaleDateString(rt, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10370: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Lt,
      i: () => Dt
    });
    var kt = Bt(69),
      St = Bt(1960),
      Nt = Bt(10376);

    function gt() {
      return Bt.e(187).then((() => Bt(43889)))
    }
    const Lt = "own";

    function Yt(tt, rt, Bt) {
      return St.e.setFriendsFeedPrivacy(tt, rt, Bt)
    }

    function Dt(tt, rt) {
      var Bt;
      const [Dt, dt] = (0, kt.useState)(null), [xt, nt] = (0, kt.useState)(null), Ut = (0, kt.useRef)({
        userContext: tt,
        target: rt
      });
      Ut.current = {
        userContext: tt,
        target: rt
      };
      const Mt = (0, kt.useRef)(0),
        it = (0, kt.useCallback)(((tt, rt) => {
          const Bt = () => Ut.current.userContext === tt && Ut.current.target === rt;
          if (!Bt()) return Promise.resolve(!1);
          const kt = ++Mt.current;
          return nt(null), St.e.getFriendsFeed(tt, rt === Lt ? null : rt).then((St => {
            if (kt !== Mt.current || !Bt()) return !1;
            const Nt = null === St.ffEntries ? null : {
              entries: St.ffEntries,
              players: St.ffPlayers,
              isOwn: rt === Lt,
              viewerName: tt.getPlayerName(),
              fetchedAt: Date.now()
            };
            return dt({
              userContext: tt,
              target: rt,
              feed: Nt,
              privacy: St.ffPrivacy
            }), nt(null), !0
          }), (St => (console.error("Failed to get the friends feed", St), kt === Mt.current && Bt() && nt({
            userContext: tt,
            target: rt
          }), !1)))
        }), []),
        Wt = (0, kt.useCallback)((() => {
          Mt.current++
        }), []),
        ft = (0, kt.useCallback)((() => null === rt ? Promise.resolve(!1) : it(tt, rt)), [tt, rt, it]),
        {
          picks: Kt,
          setPick: Zt
        } = (0, Nt.e)(tt, rt, Yt, ft, "Failed to set friends feed privacy");
      (0, kt.useEffect)((() => {
        if (null !== rt) return gt(), it(tt, rt), Wt
      }), [tt, rt, it, Wt]);
      const Xt = (null === Dt || void 0 === Dt ? void 0 : Dt.target) === rt && Dt.userContext === tt ? Dt : null,
        Qt = (0, kt.useMemo)((() => null !== Xt && void 0 !== Xt && Xt.privacy ? {
          ...Xt.privacy,
          ...Kt
        } : null), [Xt, Kt]);
      let wt = "waiting";
      return Xt ? wt = "answered" : (null === xt || void 0 === xt ? void 0 : xt.target) === rt && xt.userContext === tt && (wt = "failed"), {
        feed: null !== (Bt = null === Xt || void 0 === Xt ? void 0 : Xt.feed) && void 0 !== Bt ? Bt : null,
        privacy: Qt,
        answer: wt,
        setPrivacy: Zt,
        refetch: ft
      }
    }
  },
  10376: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(69),
      St = Bt(1781);

    function Nt(tt, rt, Bt) {
      const kt = {
        ...tt
      };
      return kt[rt] = Bt, kt
    }

    function gt(tt, rt, Bt, gt, Lt) {
      const [Yt, Dt] = (0, kt.useState)(null), [dt, xt] = (0, kt.useState)(rt);
      dt !== rt && (xt(rt), Dt(null));
      const nt = (0, kt.useRef)({}),
        Ut = (0, kt.useRef)(0),
        Mt = (0, kt.useRef)(null),
        it = (0, kt.useRef)({}),
        Wt = (0, kt.useRef)(!0);
      (0, kt.useEffect)((() => (Wt.current = !0, () => {
        Wt.current = !1
      })), []);
      const ft = (0, kt.useCallback)(((tt, rt, Bt) => {
          Dt((kt => {
            const St = (null === kt || void 0 === kt ? void 0 : kt.userContext) === tt ? kt.bySection : {};
            return {
              userContext: tt,
              bySection: Nt(St, rt, Bt)
            }
          }))
        }), []),
        Kt = (0, kt.useCallback)(((rt, kt) => {
          var Yt;
          const Dt = ++Ut.current;
          nt.current[rt] = Dt, ft(tt, rt, kt);
          const dt = () => nt.current[rt] === Dt;
          it.current[rt] = (null !== (Yt = it.current[rt]) && void 0 !== Yt ? Yt : Promise.resolve()).then((() => Bt(tt, rt, kt))).then((() => {
            var Bt;
            const St = (null === (Bt = Mt.current) || void 0 === Bt ? void 0 : Bt.userContext) === tt ? Mt.current.bySection : {};
            Mt.current = {
              userContext: tt,
              bySection: Nt(St, rt, kt)
            }, dt() && gt(rt)
          }), (Bt => {
            if (console.error(Lt, rt, Bt), dt()) {
              if (Wt.current) {
                ft(tt, rt, (() => {
                  var Bt;
                  return (null === (Bt = Mt.current) || void 0 === Bt ? void 0 : Bt.userContext) === tt ? Mt.current.bySection[rt] : void 0
                })());
                const kt = null === Bt || void 0 === Bt ? void 0 : Bt.errorMessageForUser;
                St.NotificationProvider.showAlertPopup({
                  title: null !== kt && void 0 !== kt ? kt : "general:error",
                  confirmText: "general:ok"
                })
              }
              gt(rt).then((Bt => {
                Bt && Wt.current && dt() && ft(tt, rt, void 0)
              }))
            }
          }))
        }), [tt, Bt, gt, Lt, ft]);
      return {
        picks: (0, kt.useMemo)((() => {
          const rt = {},
            Bt = (null === Yt || void 0 === Yt ? void 0 : Yt.userContext) === tt ? Yt.bySection : {};
          for (const tt of Object.keys(Bt)) {
            const kt = Bt[tt];
            void 0 !== kt && (rt[tt] = kt)
          }
          return rt
        }), [Yt, tt]),
        setPick: Kt
      }
    }
  },
  10361: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      f: () => St,
      j: () => Nt
    });
    const kt = 50,
      St = ["gameAndTime", "gameOnly", "hidden"],
      Nt = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);