export const id = 187;
export const ids = [187];
export const modules = {
  44651: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      FeedRowAchievements: () => tm,
      FriendsFeedList: () => Jm,
      default: () => om
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(151),
      Bm = Um(785),
      Pm = Um(5138),
      Lm = Um(2036),
      Fm = Um(1471),
      hm = Um(5853),
      bm = Um(1544),
      am = Um(3734),
      km = Um(3097),
      Rm = Um(1997),
      lm = Um(1844),
      Im = Um(1373),
      Nm = Um(10805),
      sm = Um(3255);
    var pm = Um(8250),
      Mm = Um(1361);
    const Km = 5,
      Qm = 10,
      qm = (0, Pm.d)() ? () => Promise.all([Um.e(319), Um.e(318)]).then((() => Um(56142))) : null;

    function cm(mm, Hm) {
      return "achievements" === mm.ffKind && Hm ? mm.ffKeys.filter((mm => null !== Hm.getFriendsFeedAchievementTitle(mm))) : []
    }

    function Xm(mm) {
      let {
        entry: Hm,
        achievements: Um,
        listed: dm
      } = mm;
      const xm = dm ? void 0 : cm(Hm, Um)[0],
        Am = void 0 !== xm && !0 === (null === Um || void 0 === Um ? void 0 : Um.hasFriendsFeedAchievementIcon(xm)) ? xm : void 0;
      if (void 0 !== Am && Um) return (0, Mm.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, Mm.jsx)(Um.FriendsFeedAchievementIcon, {
          achievementKey: Am
        })
      });
      const Dm = "played" === Hm.ffKind && null !== Hm.ffMinutes ? "stopwatch" : Nm.h[Hm.ffKind];
      return (0, Mm.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${Hm.ffKind}`,
        children: (0, Mm.jsx)(lm.d, {
          name: Dm
        })
      })
    }

    function tm(mm) {
      let {
        entry: Hm,
        achievements: Um,
        beyondNamed: xm
      } = mm;
      const {
        t: Am
      } = (0, Fm.I)(), [Dm, Bm] = (0, dm.useState)(!1), Pm = (0, dm.useRef)(null), Lm = cm(Hm, Um);
      if ((0, dm.useEffect)((() => {
          var mm;
          Dm && (null === (mm = Pm.current) || void 0 === mm || mm.focus())
        }), [Dm]), "achievements" !== Hm.ffKind || !Um || 0 === Lm.length) return null;
      if (1 === Lm.length) return (0, Mm.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: Um.getFriendsFeedAchievementDescription(Lm[0])
      });
      const hm = xm ? Lm.slice(1) : Lm,
        bm = Lm.length - hm.length,
        am = xm ? 1 / 0 : Nm.d,
        {
          listed: km,
          more: Rm,
          canOpen: Im
        } = (0, Nm.l)(hm, Hm.ffCount - bm, Dm, am);
      return (0, Mm.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [km.map(((mm, Hm) => {
          const dm = Dm && Hm === am;
          return (0, Mm.jsxs)("li", {
            ref: dm ? Pm : void 0,
            tabIndex: dm ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [Um.hasFriendsFeedAchievementIcon(mm) ? (0, Mm.jsx)(Um.FriendsFeedAchievementIcon, {
              achievementKey: mm
            }) : (0, Mm.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, Mm.jsx)(lm.d, {
                name: Nm.h.achievements
              })
            }), (0, Mm.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, Mm.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: Um.getFriendsFeedAchievementTitle(mm)
              }), (0, Mm.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: Um.getFriendsFeedAchievementDescription(mm)
              })]
            })]
          }, mm)
        })), Rm > 0 && (0, Mm.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: Im ? (0, Mm.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              Bm(!0)
            },
            children: Am("friendsFeed:andMore", {
              count: Rm
            })
          }) : Am("friendsFeed:andMore", {
            count: Rm
          })
        })]
      })
    }
    const jm = (0, dm.memo)((function(mm) {
      let {
        entry: Hm,
        player: Um,
        isYou: xm,
        names: Am,
        nowMs: Bm,
        achievements: Pm,
        expanded: Lm
      } = mm;
      const {
        t: hm,
        selectedLanguage: bm
      } = (0, Fm.I)(), am = cm(Hm, Pm).length, km = Lm && am >= 2, [Rm, lm] = (0, dm.useState)(!1), Im = !km && am >= 2, sm = (0, Nm.j)(hm, Hm, xm, km ? function(mm) {
        return {
          ...mm,
          achievementTitle: () => null
        }
      }(Am) : Am), pm = "homePage:profileTimeAgo", Km = "streakMilestone" === Hm.ffKind || "streakLost" === Hm.ffKind ? null : hm(pm, {
        time: (0, Dm.O)((0, Fm.s)(bm.code, pm), Hm.ffAt, Bm)
      });
      return (0, Mm.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, Mm.jsx)(Zm, {
          player: Um,
          isYou: xm
        }), (0, Mm.jsx)(Xm, {
          entry: Hm,
          achievements: Pm,
          listed: km
        }), (0, Mm.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, Nm.t)(hm, sm).map(((mm, Hm) => {
            if ("ffText" in mm) return (0, Mm.jsx)("span", {
              children: mm.ffText
            }, Hm);
            if ("ffGame" in mm) return (0, Mm.jsx)(nm, {
              game: mm.ffGame
            }, Hm);
            if ("more" === mm.ffSlot) {
              const mm = hm("friendsFeed:achievementMore", {
                count: sm.values.count
              });
              return Im ? (0, Mm.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": Rm,
                onClick: () => {
                  lm((mm => !mm))
                },
                children: mm
              }, Hm) : (0, Mm.jsx)("span", {
                children: mm
              }, Hm)
            }
            return "player" === mm.ffSlot ? (0, Mm.jsx)(Cm, {
              player: Um,
              isYou: xm
            }, Hm) : (0, Mm.jsx)(nm, {
              game: sm.game
            }, Hm)
          }))
        }), null !== Km && (0, Mm.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: Km
        }), (Lm || Im && Rm) && (0, Mm.jsx)(tm, {
          entry: Hm,
          achievements: Pm,
          beyondNamed: !Lm
        })]
      })
    }));

    function Zm(mm) {
      var Hm;
      let {
        player: Um,
        isYou: dm
      } = mm;
      const xm = (0, Mm.jsx)(am.c, {
        cosmetics: null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.ffCosmetics) && void 0 !== Hm ? Hm : {}
      });
      return dm || !Um ? (0, Mm.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: xm
      }) : (0, Mm.jsx)(Rm.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, Bm.h)({
          urlId: Um.ffUrlId,
          name: Um.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: xm
      })
    }

    function Cm(mm) {
      let {
        player: Hm,
        isYou: Um
      } = mm;
      const {
        t: dm
      } = (0, Fm.I)();
      return Um || !Hm ? (0, Mm.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: Um ? dm("friendsFeed:you") : "?"
      }) : (0, Mm.jsx)(Rm.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, Bm.h)({
          urlId: Hm.ffUrlId,
          name: Hm.ffName
        }),
        children: Hm.ffName
      })
    }

    function nm(mm) {
      let {
        game: Hm
      } = mm;
      return Hm ? null === Hm.path ? (0, Mm.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: Hm.name
      }) : (0, Mm.jsx)(Rm.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: Hm.path,
        children: Hm.name
      }) : null
    }

    function om(mm) {
      let {
        feed: Hm
      } = mm;
      return 0 === Hm.entries.length ? null : (0, Mm.jsx)(zm, {
        feed: Hm
      })
    }

    function zm(mm) {
      let {
        feed: Hm
      } = mm;
      const {
        t: Um
      } = (0, Fm.I)(), [xm, Am] = (0, dm.useState)(Km), Dm = (0, dm.useMemo)((() => (0, Nm.p)(Hm.entries)), [Hm]), Bm = xm >= Dm.length;
      return (0, Mm.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, Mm.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Um(Hm.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, Mm.jsx)(Jm, {
          feed: Hm,
          entries: Dm.slice(0, Hm.isOwn ? Km : xm),
          expanded: !1
        }), Dm.length > Km && (Hm.isOwn ? (0, Mm.jsx)(Rm.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: pm.d,
          children: Um("friendsFeed:seeAll")
        }) : (0, Mm.jsx)(km.b, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            Am((mm => Bm ? Km : mm + Qm))
          },
          children: Um(Bm ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function Jm(mm) {
      let {
        feed: Hm,
        entries: Um,
        expanded: xm
      } = mm;
      const {
        t: Dm,
        selectedLanguage: Bm
      } = (0, Fm.I)(), Pm = function() {
        const [mm, Hm] = (0, dm.useState)(null);
        return (0, dm.useEffect)((() => {
          let mm = !1;
          return null === qm || void 0 === qm || qm().then((Um => {
            mm || Hm(Um)
          })).catch((mm => {
            console.error("Failed to load achievement titles", mm)
          })), () => {
            mm = !0
          }
        }), []), mm
      }(), am = Hm.fetchedAt, km = (0, dm.useMemo)((() => ({
        bloxdGame: mm => function(mm, Hm) {
          const Um = (0, sm.k)(Hm),
            dm = (0, sm.c)(mm, Um);
          return null === dm ? null : {
            name: dm,
            path: "classic_worlds" === Um ? null : (0, Lm.z)(Um)
          }
        }(Dm, mm),
        customGamePath: Lm.n,
        achievementTitle: mm => {
          var Hm;
          return null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.getFriendsFeedAchievementTitle(mm)) && void 0 !== Hm ? Hm : null
        },
        formatMinutes: hm.c
      })), [Bm.code, Pm]), Rm = Hm.viewerName.toLowerCase(), lm = (0, Nm.n)(Um), pm = (0, Fm.s)(Bm.code, "friendsFeed:today"), Km = (0, Im.x)();
      return (0, Mm.jsx)(bm.d, {
        level: 2,
        surface: "panel",
        className: Am()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: Km
        }),
        children: lm.map((mm => (0, Mm.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, Mm.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, Nm.i)(Dm, pm, mm.dayStart, am)
          }), (0, Mm.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: mm.entries.map(((mm, Um) => {
              const dm = Hm.players[mm.ffPlayer];
              return (0, Mm.jsx)(jm, {
                entry: mm,
                player: dm,
                isYou: (null === dm || void 0 === dm ? void 0 : dm.ffName.toLowerCase()) === Rm,
                names: km,
                nowMs: am,
                achievements: Pm,
                expanded: xm
              }, `${mm.ffKind}|${mm.ffPlayer}|${mm.ffAt}|${Um}`)
            }))
          })]
        }, mm.dayStart)))
      })
    }
  },
  10805: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      h: () => Am,
      i: () => pm,
      j: () => Pm,
      l: () => Bm,
      n: () => sm,
      p: () => Nm,
      t: () => bm
    });
    var dm = Um(10809),
      xm = Um(151);
    const Am = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      Dm = 3;

    function Bm(mm, Hm, Um, dm) {
      const xm = Um ? mm : mm.slice(0, dm);
      return {
        listed: xm,
        more: Math.max(0, Hm - xm.length),
        canOpen: xm.length < mm.length
      }
    }

    function Pm(mm, Hm, Um, dm) {
      switch (Hm.ffKind) {
        case "published": {
          const mm = dm.customGamePath({
            schematicId: Hm.ffSchematicId,
            urlId: Hm.ffGameUrlId,
            name: Hm.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: Hm.ffGameName,
              path: mm
            }
          }
        }
        case "achievements": {
          const mm = Hm.ffKeys.map(dm.achievementTitle).find((mm => null !== mm));
          if (mm) {
            const Um = Hm.ffCount - 1;
            return Um > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: mm,
                count: Um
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
          return 1 === Hm.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: Hm.ffCount
            },
            game: null
          }
        }
        case "played": {
          var xm;
          const Um = function(mm) {
            const Hm = [];
            for (const Um of mm) {
              const mm = null === Um.game.path ? Hm.find((mm => null === mm.game.path && mm.game.name === Um.game.name)) : void 0;
              mm ? mm.minutes = null === mm.minutes || null === Um.minutes ? null : mm.minutes + Um.minutes : Hm.push({
                ...Um
              })
            }
            return Hm.sort(((mm, Hm) => {
              var Um, dm;
              return (null !== (Um = Hm.minutes) && void 0 !== Um ? Um : -1) - (null !== (dm = mm.minutes) && void 0 !== dm ? dm : -1)
            }))
          }((null !== (xm = Hm.ffPlays) && void 0 !== xm ? xm : [Hm]).map((Hm => ({
            game: Lm(mm, Hm, dm),
            minutes: Hm.ffMinutes
          }))));
          if (Um.length >= 2) {
            const mm = Um.map((mm => {
              let {
                game: Hm,
                minutes: Um
              } = mm;
              return {
                game: Hm,
                time: null === Um ? null : dm.formatMinutes(Um)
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
            game: Am,
            minutes: Dm
          } = Um[0];
          return null === Dm ? {
            key: "friendsFeed:played",
            values: {},
            game: Am
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: dm.formatMinutes(Dm)
            },
            game: Am
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: Hm.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Um ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: Hm.ffDays
            }, game: null
          }
      }
    }

    function Lm(mm, Hm, Um) {
      const dm = Hm.ffPlayed;
      var xm;
      return "ffGame" in dm ? null !== (xm = Um.bloxdGame(dm.ffGame)) && void 0 !== xm ? xm : {
        name: mm("friendsFeed:aGame"),
        path: null
      } : null === dm.ffGameName || null === dm.ffSchematicId ? {
        name: mm("friendsFeed:aWorld"),
        path: null
      } : {
        name: dm.ffGameName,
        path: Um.customGamePath({
          schematicId: dm.ffSchematicId,
          urlId: dm.ffGameUrlId,
          name: dm.ffGameName
        })
      }
    }
    const Fm = "\0";

    function hm(mm) {
      return mm.split(Fm).map(((mm, Hm) => Hm % 2 === 1 ? {
        ffSlotName: mm
      } : {
        ffText: mm
      }))
    }

    function bm(mm, Hm) {
      return hm(mm(Hm.key, {
        ...Hm.values,
        player: `${Fm}player${Fm}`,
        game: `${Fm}game${Fm}`,
        games: `${Fm}games${Fm}`,
        more: `${Fm}more${Fm}`
      })).flatMap((Um => {
        return "ffText" in Um ? [Um] : "games" === Um.ffSlotName ? function(mm, Hm) {
          return Hm.flatMap(((Hm, Um) => {
            const dm = 0 === Um ? [] : [{
              ffText: mm("friendsFeed:listSeparator")
            }];
            if (null === Hm.time) return [...dm, {
              ffGame: Hm.game
            }];
            const xm = hm(mm("friendsFeed:gameFor", {
              game: `${Fm}game${Fm}`,
              time: Hm.time
            })).map((mm => "ffText" in mm ? mm : {
              ffGame: Hm.game
            }));
            return [...dm, ...xm]
          }))
        }(mm, null !== (dm = Hm.games) && void 0 !== dm ? dm : []) : [{
          ffSlot: Um.ffSlotName
        }];
        var dm
      })).filter((mm => !("ffText" in mm) || "" !== mm.ffText))
    }

    function am(mm) {
      const Hm = new Date(mm);
      return Hm.setHours(0, 0, 0, 0), Hm.getTime()
    }

    function km(mm) {
      const Hm = mm.ffPlayed;
      return "ffGame" in Hm || null !== Hm.ffSchematicId ? "ffGame" in Hm ? `g${Hm.ffGame}` : `c${Hm.ffSchematicId}` : null
    }

    function Rm(mm) {
      switch (mm.ffKind) {
        case "played":
          return `${mm.ffPlayer}|played|${am(mm.ffAt)}`;
        case "achievements":
          return `${mm.ffPlayer}|achievements|${am(mm.ffAt)}`;
        default:
          return null
      }
    }

    function lm(mm, Hm) {
      var Um, dm;
      return (null !== (Um = Hm.ffMinutes) && void 0 !== Um ? Um : -1) - (null !== (dm = mm.ffMinutes) && void 0 !== dm ? dm : -1) || Hm.ffAt - mm.ffAt
    }

    function Im(mm, Hm) {
      if ("played" === mm.ffKind && "played" === Hm.ffKind) {
        const {
          ffPlays: Um,
          ...dm
        } = mm, xm = function(mm, Hm) {
          const Um = km(Hm),
            dm = null === Um ? -1 : mm.findIndex((mm => km(mm) === Um));
          if (-1 === dm) return [...mm, Hm];
          const xm = mm[dm],
            Am = null === xm.ffMinutes || null === Hm.ffMinutes ? null : xm.ffMinutes + Hm.ffMinutes;
          return mm.map(((mm, Um) => Um === dm ? {
            ...xm,
            ffAt: Math.max(xm.ffAt, Hm.ffAt),
            ffMinutes: Am
          } : mm))
        }(null !== Um && void 0 !== Um ? Um : [dm], Hm), Am = Math.max(mm.ffAt, Hm.ffAt);
        if (1 === xm.length) return {
          ...xm[0],
          ffAt: Am
        };
        const Dm = [...xm].sort(lm);
        return {
          ...Dm[0],
          ffAt: Am,
          ffPlays: Dm
        }
      }
      if ("achievements" === mm.ffKind && "achievements" === Hm.ffKind) {
        const Um = Array.from(new Set([...mm.ffKeys, ...Hm.ffKeys])).slice(0, dm.b);
        return {
          ...mm,
          ffAt: Math.max(mm.ffAt, Hm.ffAt),
          ffKeys: Um,
          ffCount: mm.ffCount + Hm.ffCount
        }
      }
      return mm
    }

    function Nm(mm) {
      const Hm = [],
        Um = new Map;
      for (const dm of function(mm) {
          return mm.map((mm => {
            if ("streakMilestone" !== mm.ffKind && "streakLost" !== mm.ffKind || mm.ffAt % xm.g !== xm.g - 1) return mm;
            const Hm = new Date(mm.ffAt),
              Um = new Date(Hm.getUTCFullYear(), Hm.getUTCMonth(), Hm.getUTCDate(), 12).getTime();
            return {
              ...mm,
              ffAt: Math.min(mm.ffAt, Um)
            }
          })).sort(((mm, Hm) => Hm.ffAt - mm.ffAt))
        }(mm)) {
        const mm = Rm(dm),
          xm = null === mm ? void 0 : Um.get(mm);
        void 0 === xm ? (null !== mm && Um.set(mm, Hm.length), Hm.push(dm)) : Hm[xm] = Im(Hm[xm], dm)
      }
      return Hm
    }

    function sm(mm) {
      const Hm = [];
      for (const Um of mm) {
        const mm = am(Um.ffAt),
          dm = Hm[Hm.length - 1];
        (null === dm || void 0 === dm ? void 0 : dm.dayStart) === mm ? dm.entries.push(Um) : Hm.push({
          dayStart: mm,
          entries: [Um]
        })
      }
      return Hm
    }

    function pm(mm, Hm, Um, dm) {
      const xm = am(dm);
      if (Um >= xm) return mm("friendsFeed:today");
      const Am = new Date(xm);
      return Am.setDate(Am.getDate() - 1), Um >= Am.getTime() ? mm("friendsFeed:yesterday") : new Date(Um).toLocaleDateString(Hm, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);