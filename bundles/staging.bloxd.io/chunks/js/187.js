export const id = 187;
export const ids = [187];
export const modules = {
  43889: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      FeedRowAchievements: () => ct,
      FriendsFeedList: () => Ct,
      default: () => pt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(155),
      Lt = Bt(790),
      Yt = Bt(4617),
      Dt = Bt(2005),
      dt = Bt(1452),
      xt = Bt(5311),
      nt = Bt(1540),
      Ut = Bt(4343),
      Mt = Bt(2939),
      it = Bt(1977),
      Wt = Bt(1815),
      ft = Bt(1357),
      Kt = Bt(10359),
      Zt = Bt(3078);
    var Xt = Bt(7778),
      Qt = Bt(1338);
    const wt = 5,
      ht = 10,
      Ot = (0, Yt.b)() ? () => Promise.all([Bt.e(315), Bt.e(314)]).then((() => Bt(55369))) : null;

    function jt(tt, rt) {
      return "achievements" === tt.ffKind && rt ? tt.ffKeys.filter((tt => null !== rt.getFriendsFeedAchievementTitle(tt))) : []
    }

    function Pt(tt) {
      let {
        entry: rt,
        achievements: Bt,
        listed: kt
      } = tt;
      const St = kt ? void 0 : jt(rt, Bt)[0],
        Nt = void 0 !== St && !0 === (null === Bt || void 0 === Bt ? void 0 : Bt.hasFriendsFeedAchievementIcon(St)) ? St : void 0;
      if (void 0 !== Nt && Bt) return (0, Qt.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, Qt.jsx)(Bt.FriendsFeedAchievementIcon, {
          achievementKey: Nt
        })
      });
      const gt = "played" === rt.ffKind && null !== rt.ffMinutes ? "stopwatch" : Kt.e[rt.ffKind];
      return (0, Qt.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${rt.ffKind}`,
        children: (0, Qt.jsx)(Wt.b, {
          name: gt
        })
      })
    }

    function ct(tt) {
      let {
        entry: rt,
        achievements: Bt,
        beyondNamed: St
      } = tt;
      const {
        t: Nt
      } = (0, dt.B)(), [gt, Lt] = (0, kt.useState)(!1), Yt = (0, kt.useRef)(null), Dt = jt(rt, Bt);
      if ((0, kt.useEffect)((() => {
          var tt;
          gt && (null === (tt = Yt.current) || void 0 === tt || tt.focus())
        }), [gt]), "achievements" !== rt.ffKind || !Bt || 0 === Dt.length) return null;
      if (1 === Dt.length) return (0, Qt.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: Bt.getFriendsFeedAchievementDescription(Dt[0])
      });
      const xt = St ? Dt.slice(1) : Dt,
        nt = Dt.length - xt.length,
        Ut = St ? 1 / 0 : Kt.c,
        {
          listed: Mt,
          more: it,
          canOpen: ft
        } = (0, Kt.m)(xt, rt.ffCount - nt, gt, Ut);
      return (0, Qt.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [Mt.map(((tt, rt) => {
          const kt = gt && rt === Ut;
          return (0, Qt.jsxs)("li", {
            ref: kt ? Yt : void 0,
            tabIndex: kt ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [Bt.hasFriendsFeedAchievementIcon(tt) ? (0, Qt.jsx)(Bt.FriendsFeedAchievementIcon, {
              achievementKey: tt
            }) : (0, Qt.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, Qt.jsx)(Wt.b, {
                name: Kt.e.achievements
              })
            }), (0, Qt.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, Qt.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: Bt.getFriendsFeedAchievementTitle(tt)
              }), (0, Qt.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: Bt.getFriendsFeedAchievementDescription(tt)
              })]
            })]
          }, tt)
        })), it > 0 && (0, Qt.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: ft ? (0, Qt.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              Lt(!0)
            },
            children: Nt("friendsFeed:andMore", {
              count: it
            })
          }) : Nt("friendsFeed:andMore", {
            count: it
          })
        })]
      })
    }
    const bt = (0, kt.memo)((function(tt) {
      let {
        entry: rt,
        player: Bt,
        isYou: St,
        names: Nt,
        nowMs: Lt,
        achievements: Yt,
        expanded: Dt
      } = tt;
      const {
        t: xt,
        selectedLanguage: nt
      } = (0, dt.B)(), Ut = jt(rt, Yt).length, Mt = Dt && Ut >= 2, [it, Wt] = (0, kt.useState)(!1), ft = !Mt && Ut >= 2, Zt = (0, Kt.i)(xt, rt, St, Mt ? function(tt) {
        return {
          ...tt,
          achievementTitle: () => null
        }
      }(Nt) : Nt), Xt = "homePage:profileTimeAgo", wt = "streakMilestone" === rt.ffKind || "streakLost" === rt.ffKind ? null : xt(Xt, {
        time: (0, gt.O)((0, dt.m)(nt.code, Xt), rt.ffAt, Lt)
      });
      return (0, Qt.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, Qt.jsx)(mt, {
          player: Bt,
          isYou: St
        }), (0, Qt.jsx)(Pt, {
          entry: rt,
          achievements: Yt,
          listed: Mt
        }), (0, Qt.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, Kt.u)(xt, Zt).map(((tt, rt) => {
            if ("ffText" in tt) return (0, Qt.jsx)("span", {
              children: tt.ffText
            }, rt);
            if ("ffGame" in tt) return (0, Qt.jsx)(Ft, {
              game: tt.ffGame
            }, rt);
            if ("more" === tt.ffSlot) {
              const tt = xt("friendsFeed:achievementMore", {
                count: Zt.values.count
              });
              return ft ? (0, Qt.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": it,
                onClick: () => {
                  Wt((tt => !tt))
                },
                children: tt
              }, rt) : (0, Qt.jsx)("span", {
                children: tt
              }, rt)
            }
            return "player" === tt.ffSlot ? (0, Qt.jsx)(yt, {
              player: Bt,
              isYou: St
            }, rt) : (0, Qt.jsx)(Ft, {
              game: Zt.game
            }, rt)
          }))
        }), null !== wt && (0, Qt.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: wt
        }), (Dt || ft && it) && (0, Qt.jsx)(ct, {
          entry: rt,
          achievements: Yt,
          beyondNamed: !Dt
        })]
      })
    }));

    function mt(tt) {
      var rt;
      let {
        player: Bt,
        isYou: kt
      } = tt;
      const St = (0, Qt.jsx)(Ut.c, {
        cosmetics: null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.ffCosmetics) && void 0 !== rt ? rt : {}
      });
      return kt || !Bt ? (0, Qt.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: St
      }) : (0, Qt.jsx)(it.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, Lt.h)({
          urlId: Bt.ffUrlId,
          name: Bt.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: St
      })
    }

    function yt(tt) {
      let {
        player: rt,
        isYou: Bt
      } = tt;
      const {
        t: kt
      } = (0, dt.B)();
      return Bt || !rt ? (0, Qt.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: Bt ? kt("friendsFeed:you") : "?"
      }) : (0, Qt.jsx)(it.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, Lt.h)({
          urlId: rt.ffUrlId,
          name: rt.ffName
        }),
        children: rt.ffName
      })
    }

    function Ft(tt) {
      let {
        game: rt
      } = tt;
      return rt ? null === rt.path ? (0, Qt.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: rt.name
      }) : (0, Qt.jsx)(it.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: rt.path,
        children: rt.name
      }) : null
    }

    function pt(tt) {
      let {
        feed: rt
      } = tt;
      return 0 === rt.entries.length ? null : (0, Qt.jsx)(st, {
        feed: rt
      })
    }

    function st(tt) {
      let {
        feed: rt
      } = tt;
      const {
        t: Bt
      } = (0, dt.B)(), [St, Nt] = (0, kt.useState)(wt), gt = (0, kt.useMemo)((() => (0, Kt.s)(rt.entries)), [rt]), Lt = St >= gt.length;
      return (0, Qt.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, Qt.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Bt(rt.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, Qt.jsx)(Ct, {
          feed: rt,
          entries: gt.slice(0, rt.isOwn ? wt : St),
          expanded: !1
        }), gt.length > wt && (rt.isOwn ? (0, Qt.jsx)(it.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: Xt.b,
          children: Bt("friendsFeed:seeAll")
        }) : (0, Qt.jsx)(Mt.e, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            Nt((tt => Lt ? wt : tt + ht))
          },
          children: Bt(Lt ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function Ct(tt) {
      let {
        feed: rt,
        entries: Bt,
        expanded: St
      } = tt;
      const {
        t: gt,
        selectedLanguage: Lt
      } = (0, dt.B)(), Yt = function() {
        const [tt, rt] = (0, kt.useState)(null);
        return (0, kt.useEffect)((() => {
          let tt = !1;
          return null === Ot || void 0 === Ot || Ot().then((Bt => {
            tt || rt(Bt)
          })).catch((tt => {
            console.error("Failed to load achievement titles", tt)
          })), () => {
            tt = !0
          }
        }), []), tt
      }(), Ut = rt.fetchedAt, Mt = (0, kt.useMemo)((() => ({
        bloxdGame: tt => function(tt, rt) {
          const Bt = (0, Zt.t)(rt),
            kt = (0, Zt.e)(tt, Bt);
          return null === kt ? null : {
            name: kt,
            path: "classic_worlds" === Bt ? null : (0, Dt.w)(Bt)
          }
        }(gt, tt),
        customGamePath: Dt.k,
        achievementTitle: tt => {
          var rt;
          return null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.getFriendsFeedAchievementTitle(tt)) && void 0 !== rt ? rt : null
        },
        formatMinutes: xt.c
      })), [Lt.code, Yt]), it = rt.viewerName.toLowerCase(), Wt = (0, Kt.p)(Bt), Xt = (0, dt.m)(Lt.code, "friendsFeed:today"), wt = (0, ft.y)();
      return (0, Qt.jsx)(nt.d, {
        level: 2,
        surface: "panel",
        className: Nt()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: wt
        }),
        children: Wt.map((tt => (0, Qt.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, Qt.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, Kt.h)(gt, Xt, tt.dayStart, Ut)
          }), (0, Qt.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: tt.entries.map(((tt, Bt) => {
              const kt = rt.players[tt.ffPlayer];
              return (0, Qt.jsx)(bt, {
                entry: tt,
                player: kt,
                isYou: (null === kt || void 0 === kt ? void 0 : kt.ffName.toLowerCase()) === it,
                names: Mt,
                nowMs: Ut,
                achievements: Yt,
                expanded: St
              }, `${tt.ffKind}|${tt.ffPlayer}|${tt.ffAt}|${Bt}`)
            }))
          })]
        }, tt.dayStart)))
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
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);