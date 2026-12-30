export const id = 188;
export const ids = [188];
export const modules = {
  44290: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      FeedRowAchievements: () => rm,
      FriendsFeedList: () => Nm,
      default: () => hm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(135),
      gm = Qm(727),
      Ym = Qm(5275),
      cm = Qm(2042),
      Km = Qm(1469),
      ym = Qm(6017),
      em = Qm(1523),
      Fm = Qm(3758),
      bm = Qm(3062),
      Vm = Qm(2007),
      Dm = Qm(1835),
      um = Qm(1391),
      Pm = Qm(10788),
      tm = Qm(3233);
    var Jm = Qm(8242),
      Am = Qm(1375);
    const Zm = 5,
      km = 10,
      om = (0, Ym.d)() ? () => Promise.all([Qm.e(321), Qm.e(320)]).then((() => Qm(55884))) : null;

    function Sm(mm, xm) {
      return "achievements" === mm.ffKind && xm ? mm.ffKeys.filter((mm => null !== xm.getFriendsFeedAchievementTitle(mm))) : []
    }

    function Tm(mm) {
      let {
        entry: xm,
        achievements: Qm,
        listed: am
      } = mm;
      const Xm = am ? void 0 : Sm(xm, Qm)[0],
        Om = void 0 !== Xm && !0 === (null === Qm || void 0 === Qm ? void 0 : Qm.hasFriendsFeedAchievementIcon(Xm)) ? Xm : void 0;
      if (void 0 !== Om && Qm) return (0, Am.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, Am.jsx)(Qm.FriendsFeedAchievementIcon, {
          achievementKey: Om
        })
      });
      const nm = "played" === xm.ffKind && null !== xm.ffMinutes ? "stopwatch" : Pm.f[xm.ffKind];
      return (0, Am.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${xm.ffKind}`,
        children: (0, Am.jsx)(Dm.d, {
          name: nm
        })
      })
    }

    function rm(mm) {
      let {
        entry: xm,
        achievements: Qm,
        beyondNamed: Xm
      } = mm;
      const {
        t: Om
      } = (0, Km.A)(), [nm, gm] = (0, am.useState)(!1), Ym = (0, am.useRef)(null), cm = Sm(xm, Qm);
      if ((0, am.useEffect)((() => {
          var mm;
          nm && (null === (mm = Ym.current) || void 0 === mm || mm.focus())
        }), [nm]), "achievements" !== xm.ffKind || !Qm || 0 === cm.length) return null;
      if (1 === cm.length) return (0, Am.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: Qm.getFriendsFeedAchievementDescription(cm[0])
      });
      const ym = Xm ? cm.slice(1) : cm,
        em = cm.length - ym.length,
        Fm = Xm ? 1 / 0 : Pm.d,
        {
          listed: bm,
          more: Vm,
          canOpen: um
        } = (0, Pm.m)(ym, xm.ffCount - em, nm, Fm);
      return (0, Am.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [bm.map(((mm, xm) => {
          const am = nm && xm === Fm;
          return (0, Am.jsxs)("li", {
            ref: am ? Ym : void 0,
            tabIndex: am ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [Qm.hasFriendsFeedAchievementIcon(mm) ? (0, Am.jsx)(Qm.FriendsFeedAchievementIcon, {
              achievementKey: mm
            }) : (0, Am.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, Am.jsx)(Dm.d, {
                name: Pm.f.achievements
              })
            }), (0, Am.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, Am.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: Qm.getFriendsFeedAchievementTitle(mm)
              }), (0, Am.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: Qm.getFriendsFeedAchievementDescription(mm)
              })]
            })]
          }, mm)
        })), Vm > 0 && (0, Am.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: um ? (0, Am.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              gm(!0)
            },
            children: Om("friendsFeed:andMore", {
              count: Vm
            })
          }) : Om("friendsFeed:andMore", {
            count: Vm
          })
        })]
      })
    }
    const dm = (0, am.memo)((function(mm) {
      let {
        entry: xm,
        player: Qm,
        isYou: Xm,
        names: Om,
        nowMs: gm,
        achievements: Ym,
        expanded: cm
      } = mm;
      const {
        t: ym,
        selectedLanguage: em
      } = (0, Km.A)(), Fm = Sm(xm, Ym).length, bm = cm && Fm >= 2, [Vm, Dm] = (0, am.useState)(!1), um = !bm && Fm >= 2, tm = (0, Pm.k)(ym, xm, Xm, bm ? function(mm) {
        return {
          ...mm,
          achievementTitle: () => null
        }
      }(Om) : Om), Jm = "homePage:profileTimeAgo", Zm = "streakMilestone" === xm.ffKind || "streakLost" === xm.ffKind ? null : ym(Jm, {
        time: (0, nm.K)((0, Km.n)(em.code, Jm), xm.ffAt, gm)
      });
      return (0, Am.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, Am.jsx)(sm, {
          player: Qm,
          isYou: Xm
        }), (0, Am.jsx)(Tm, {
          entry: xm,
          achievements: Ym,
          listed: bm
        }), (0, Am.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, Pm.u)(ym, tm).map(((mm, xm) => {
            if ("ffText" in mm) return (0, Am.jsx)("span", {
              children: mm.ffText
            }, xm);
            if ("ffGame" in mm) return (0, Am.jsx)(fm, {
              game: mm.ffGame
            }, xm);
            if ("more" === mm.ffSlot) {
              const mm = ym("friendsFeed:achievementMore", {
                count: tm.values.count
              });
              return um ? (0, Am.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": Vm,
                onClick: () => {
                  Dm((mm => !mm))
                },
                children: mm
              }, xm) : (0, Am.jsx)("span", {
                children: mm
              }, xm)
            }
            return "player" === mm.ffSlot ? (0, Am.jsx)(Gm, {
              player: Qm,
              isYou: Xm
            }, xm) : (0, Am.jsx)(fm, {
              game: tm.game
            }, xm)
          }))
        }), null !== Zm && (0, Am.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: Zm
        }), (cm || um && Vm) && (0, Am.jsx)(rm, {
          entry: xm,
          achievements: Ym,
          beyondNamed: !cm
        })]
      })
    }));

    function sm(mm) {
      var xm;
      let {
        player: Qm,
        isYou: am
      } = mm;
      const Xm = (0, Am.jsx)(Fm.d, {
        cosmetics: null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.ffCosmetics) && void 0 !== xm ? xm : {}
      });
      return am || !Qm ? (0, Am.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: Xm
      }) : (0, Am.jsx)(Vm.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, gm.h)({
          urlId: Qm.ffUrlId,
          name: Qm.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: Xm
      })
    }

    function Gm(mm) {
      let {
        player: xm,
        isYou: Qm
      } = mm;
      const {
        t: am
      } = (0, Km.A)();
      return Qm || !xm ? (0, Am.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: Qm ? am("friendsFeed:you") : "?"
      }) : (0, Am.jsx)(Vm.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, gm.h)({
          urlId: xm.ffUrlId,
          name: xm.ffName
        }),
        children: xm.ffName
      })
    }

    function fm(mm) {
      let {
        game: xm
      } = mm;
      return xm ? null === xm.path ? (0, Am.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: xm.name
      }) : (0, Am.jsx)(Vm.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: xm.path,
        children: xm.name
      }) : null
    }

    function hm(mm) {
      let {
        feed: xm
      } = mm;
      return 0 === xm.entries.length ? null : (0, Am.jsx)(Um, {
        feed: xm
      })
    }

    function Um(mm) {
      let {
        feed: xm
      } = mm;
      const {
        t: Qm
      } = (0, Km.A)(), [Xm, Om] = (0, am.useState)(Zm), nm = (0, am.useMemo)((() => (0, Pm.r)(xm.entries)), [xm]), gm = Xm >= nm.length;
      return (0, Am.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, Am.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Qm(xm.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, Am.jsx)(Nm, {
          feed: xm,
          entries: nm.slice(0, xm.isOwn ? Zm : Xm),
          expanded: !1
        }), nm.length > Zm && (xm.isOwn ? (0, Am.jsx)(Vm.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: Jm.e,
          children: Qm("friendsFeed:seeAll")
        }) : (0, Am.jsx)(bm.e, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            Om((mm => gm ? Zm : mm + km))
          },
          children: Qm(gm ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function Nm(mm) {
      let {
        feed: xm,
        entries: Qm,
        expanded: Xm
      } = mm;
      const {
        t: nm,
        selectedLanguage: gm
      } = (0, Km.A)(), Ym = function() {
        const [mm, xm] = (0, am.useState)(null);
        return (0, am.useEffect)((() => {
          let mm = !1;
          return null === om || void 0 === om || om().then((Qm => {
            mm || xm(Qm)
          })).catch((mm => {
            console.error("Failed to load achievement titles", mm)
          })), () => {
            mm = !0
          }
        }), []), mm
      }(), Fm = xm.fetchedAt, bm = (0, am.useMemo)((() => ({
        bloxdGame: mm => function(mm, xm) {
          const Qm = (0, tm.r)(xm),
            am = (0, tm.e)(mm, Qm);
          return null === am ? null : {
            name: am,
            path: "classic_worlds" === Qm ? null : (0, cm.w)(Qm)
          }
        }(nm, mm),
        customGamePath: cm.k,
        achievementTitle: mm => {
          var xm;
          return null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.getFriendsFeedAchievementTitle(mm)) && void 0 !== xm ? xm : null
        },
        formatMinutes: ym.c
      })), [gm.code, Ym]), Vm = xm.viewerName.toLowerCase(), Dm = (0, Pm.q)(Qm), Jm = (0, Km.n)(gm.code, "friendsFeed:today"), Zm = (0, um.A)();
      return (0, Am.jsx)(em.e, {
        level: 2,
        surface: "panel",
        className: Om()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: Zm
        }),
        children: Dm.map((mm => (0, Am.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, Am.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, Pm.j)(nm, Jm, mm.dayStart, Fm)
          }), (0, Am.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: mm.entries.map(((mm, Qm) => {
              const am = xm.players[mm.ffPlayer];
              return (0, Am.jsx)(dm, {
                entry: mm,
                player: am,
                isYou: (null === am || void 0 === am ? void 0 : am.ffName.toLowerCase()) === Vm,
                names: bm,
                nowMs: Fm,
                achievements: Ym,
                expanded: Xm
              }, `${mm.ffKind}|${mm.ffPlayer}|${mm.ffAt}|${Qm}`)
            }))
          })]
        }, mm.dayStart)))
      })
    }
  },
  10788: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      f: () => Om,
      j: () => Jm,
      k: () => Ym,
      m: () => gm,
      q: () => tm,
      r: () => Pm,
      u: () => em
    });
    var am = Qm(10793),
      Xm = Qm(135);
    const Om = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      nm = 3;

    function gm(mm, xm, Qm, am) {
      const Xm = Qm ? mm : mm.slice(0, am);
      return {
        listed: Xm,
        more: Math.max(0, xm - Xm.length),
        canOpen: Xm.length < mm.length
      }
    }

    function Ym(mm, xm, Qm, am) {
      switch (xm.ffKind) {
        case "published": {
          const mm = am.customGamePath({
            schematicId: xm.ffSchematicId,
            urlId: xm.ffGameUrlId,
            name: xm.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: xm.ffGameName,
              path: mm
            }
          }
        }
        case "achievements": {
          const mm = xm.ffKeys.map(am.achievementTitle).find((mm => null !== mm));
          if (mm) {
            const Qm = xm.ffCount - 1;
            return Qm > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: mm,
                count: Qm
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: mm
              },
              game: null
            }
          }
          return 1 === xm.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: xm.ffCount
            },
            game: null
          }
        }
        case "played": {
          var Xm;
          const Qm = function(mm) {
            const xm = [];
            for (const Qm of mm) {
              const mm = null === Qm.game.path ? xm.find((mm => null === mm.game.path && mm.game.name === Qm.game.name)) : void 0;
              mm ? mm.minutes = null === mm.minutes || null === Qm.minutes ? null : mm.minutes + Qm.minutes : xm.push({
                ...Qm
              })
            }
            return xm.sort(((mm, xm) => {
              var Qm, am;
              return (null !== (Qm = xm.minutes) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.minutes) && void 0 !== am ? am : -1)
            }))
          }((null !== (Xm = xm.ffPlays) && void 0 !== Xm ? Xm : [xm]).map((xm => ({
            game: cm(mm, xm, am),
            minutes: xm.ffMinutes
          }))));
          if (Qm.length >= 2) {
            const mm = Qm.map((mm => {
              let {
                game: xm,
                minutes: Qm
              } = mm;
              return {
                game: xm,
                time: null === Qm ? null : am.formatMinutes(Qm)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: mm
            }
          }
          const {
            game: Om,
            minutes: nm
          } = Qm[0];
          return null === nm ? {
            key: "friendsFeed:played",
            values: {},
            game: Om
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: am.formatMinutes(nm)
            },
            game: Om
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: xm.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Qm ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: xm.ffDays
            }, game: null
          }
      }
    }

    function cm(mm, xm, Qm) {
      const am = xm.ffPlayed;
      var Xm;
      return "ffGame" in am ? null !== (Xm = Qm.bloxdGame(am.ffGame)) && void 0 !== Xm ? Xm : {
        name: mm("friendsFeed:aGame"),
        path: null
      } : null === am.ffGameName || null === am.ffSchematicId ? {
        name: mm("friendsFeed:aWorld"),
        path: null
      } : {
        name: am.ffGameName,
        path: Qm.customGamePath({
          schematicId: am.ffSchematicId,
          urlId: am.ffGameUrlId,
          name: am.ffGameName
        })
      }
    }
    const Km = "\0";

    function ym(mm) {
      return mm.split(Km).map(((mm, xm) => xm % 2 === 1 ? {
        ffSlotName: mm
      } : {
        ffText: mm
      }))
    }

    function em(mm, xm) {
      return ym(mm(xm.key, {
        ...xm.values,
        player: `${Km}player${Km}`,
        game: `${Km}game${Km}`,
        games: `${Km}games${Km}`,
        more: `${Km}more${Km}`
      })).flatMap((Qm => {
        return "ffText" in Qm ? [Qm] : "games" === Qm.ffSlotName ? function(mm, xm) {
          return xm.flatMap(((xm, Qm) => {
            const am = 0 === Qm ? [] : [{
              ffText: mm("friendsFeed:listSeparator")
            }];
            if (null === xm.time) return [...am, {
              ffGame: xm.game
            }];
            const Xm = ym(mm("friendsFeed:gameFor", {
              game: `${Km}game${Km}`,
              time: xm.time
            })).map((mm => "ffText" in mm ? mm : {
              ffGame: xm.game
            }));
            return [...am, ...Xm]
          }))
        }(mm, null !== (am = xm.games) && void 0 !== am ? am : []) : [{
          ffSlot: Qm.ffSlotName
        }];
        var am
      })).filter((mm => !("ffText" in mm) || "" !== mm.ffText))
    }

    function Fm(mm) {
      const xm = new Date(mm);
      return xm.setHours(0, 0, 0, 0), xm.getTime()
    }

    function bm(mm) {
      const xm = mm.ffPlayed;
      return "ffGame" in xm || null !== xm.ffSchematicId ? "ffGame" in xm ? `g${xm.ffGame}` : `c${xm.ffSchematicId}` : null
    }

    function Vm(mm) {
      switch (mm.ffKind) {
        case "played":
          return `${mm.ffPlayer}|played|${Fm(mm.ffAt)}`;
        case "achievements":
          return `${mm.ffPlayer}|achievements|${Fm(mm.ffAt)}`;
        default:
          return null
      }
    }

    function Dm(mm, xm) {
      var Qm, am;
      return (null !== (Qm = xm.ffMinutes) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.ffMinutes) && void 0 !== am ? am : -1) || xm.ffAt - mm.ffAt
    }

    function um(mm, xm) {
      if ("played" === mm.ffKind && "played" === xm.ffKind) {
        const {
          ffPlays: Qm,
          ...am
        } = mm, Xm = function(mm, xm) {
          const Qm = bm(xm),
            am = null === Qm ? -1 : mm.findIndex((mm => bm(mm) === Qm));
          if (-1 === am) return [...mm, xm];
          const Xm = mm[am],
            Om = null === Xm.ffMinutes || null === xm.ffMinutes ? null : Xm.ffMinutes + xm.ffMinutes;
          return mm.map(((mm, Qm) => Qm === am ? {
            ...Xm,
            ffAt: Math.max(Xm.ffAt, xm.ffAt),
            ffMinutes: Om
          } : mm))
        }(null !== Qm && void 0 !== Qm ? Qm : [am], xm), Om = Math.max(mm.ffAt, xm.ffAt);
        if (1 === Xm.length) return {
          ...Xm[0],
          ffAt: Om
        };
        const nm = [...Xm].sort(Dm);
        return {
          ...nm[0],
          ffAt: Om,
          ffPlays: nm
        }
      }
      if ("achievements" === mm.ffKind && "achievements" === xm.ffKind) {
        const Qm = Array.from(new Set([...mm.ffKeys, ...xm.ffKeys])).slice(0, am.c);
        return {
          ...mm,
          ffAt: Math.max(mm.ffAt, xm.ffAt),
          ffKeys: Qm,
          ffCount: mm.ffCount + xm.ffCount
        }
      }
      return mm
    }

    function Pm(mm) {
      const xm = [],
        Qm = new Map;
      for (const am of function(mm) {
          return mm.map((mm => {
            if ("streakMilestone" !== mm.ffKind && "streakLost" !== mm.ffKind || mm.ffAt % Xm.e !== Xm.e - 1) return mm;
            const xm = new Date(mm.ffAt),
              Qm = new Date(xm.getUTCFullYear(), xm.getUTCMonth(), xm.getUTCDate(), 12).getTime();
            return {
              ...mm,
              ffAt: Math.min(mm.ffAt, Qm)
            }
          })).sort(((mm, xm) => xm.ffAt - mm.ffAt))
        }(mm)) {
        const mm = Vm(am),
          Xm = null === mm ? void 0 : Qm.get(mm);
        void 0 === Xm ? (null !== mm && Qm.set(mm, xm.length), xm.push(am)) : xm[Xm] = um(xm[Xm], am)
      }
      return xm
    }

    function tm(mm) {
      const xm = [];
      for (const Qm of mm) {
        const mm = Fm(Qm.ffAt),
          am = xm[xm.length - 1];
        (null === am || void 0 === am ? void 0 : am.dayStart) === mm ? am.entries.push(Qm) : xm.push({
          dayStart: mm,
          entries: [Qm]
        })
      }
      return xm
    }

    function Jm(mm, xm, Qm, am) {
      const Xm = Fm(am);
      if (Qm >= Xm) return mm("friendsFeed:today");
      const Om = new Date(Xm);
      return Om.setDate(Om.getDate() - 1), Qm >= Om.getTime() ? mm("friendsFeed:yesterday") : new Date(Qm).toLocaleDateString(xm, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);