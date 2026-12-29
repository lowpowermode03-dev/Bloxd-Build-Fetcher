export const id = 187;
export const ids = [187];
export const modules = {
  44313: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      FeedRowAchievements: () => ph,
      FriendsFeedList: () => gh,
      default: () => ah
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(133),
      vh = Bh(745),
      Zh = Bh(5060),
      Rh = Bh(2009),
      nh = Bh(1467),
      oh = Bh(5764),
      Wh = Bh(1546),
      Th = Bh(3636),
      Hh = Bh(2989),
      th = Bh(1974),
      fh = Bh(1835),
      Xh = Bh(1384),
      Kh = Bh(10617),
      mh = Bh(3138);
    var wh = Bh(8099),
      lh = Bh(1364);
    const Ch = 5,
      ih = 10,
      Yh = (0, Zh.c)() ? () => Promise.all([Bh.e(319), Bh.e(318)]).then((() => Bh(56020))) : null;

    function Qh(hh, bh) {
      return "achievements" === hh.ffKind && bh ? hh.ffKeys.filter((hh => null !== bh.getFriendsFeedAchievementTitle(hh))) : []
    }

    function Lh(hh) {
      let {
        entry: bh,
        achievements: Bh,
        listed: xh
      } = hh;
      const Vh = xh ? void 0 : Qh(bh, Bh)[0],
        kh = void 0 !== Vh && !0 === (null === Bh || void 0 === Bh ? void 0 : Bh.hasFriendsFeedAchievementIcon(Vh)) ? Vh : void 0;
      if (void 0 !== kh && Bh) return (0, lh.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, lh.jsx)(Bh.FriendsFeedAchievementIcon, {
          achievementKey: kh
        })
      });
      const Oh = "played" === bh.ffKind && null !== bh.ffMinutes ? "stopwatch" : Kh.e[bh.ffKind];
      return (0, lh.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${bh.ffKind}`,
        children: (0, lh.jsx)(fh.b, {
          name: Oh
        })
      })
    }

    function ph(hh) {
      let {
        entry: bh,
        achievements: Bh,
        beyondNamed: Vh
      } = hh;
      const {
        t: kh
      } = (0, nh.D)(), [Oh, vh] = (0, xh.useState)(!1), Zh = (0, xh.useRef)(null), Rh = Qh(bh, Bh);
      if ((0, xh.useEffect)((() => {
          var hh;
          Oh && (null === (hh = Zh.current) || void 0 === hh || hh.focus())
        }), [Oh]), "achievements" !== bh.ffKind || !Bh || 0 === Rh.length) return null;
      if (1 === Rh.length) return (0, lh.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: Bh.getFriendsFeedAchievementDescription(Rh[0])
      });
      const oh = Vh ? Rh.slice(1) : Rh,
        Wh = Rh.length - oh.length,
        Th = Vh ? 1 / 0 : Kh.b,
        {
          listed: Hh,
          more: th,
          canOpen: Xh
        } = (0, Kh.m)(oh, bh.ffCount - Wh, Oh, Th);
      return (0, lh.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [Hh.map(((hh, bh) => {
          const xh = Oh && bh === Th;
          return (0, lh.jsxs)("li", {
            ref: xh ? Zh : void 0,
            tabIndex: xh ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [Bh.hasFriendsFeedAchievementIcon(hh) ? (0, lh.jsx)(Bh.FriendsFeedAchievementIcon, {
              achievementKey: hh
            }) : (0, lh.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, lh.jsx)(fh.b, {
                name: Kh.e.achievements
              })
            }), (0, lh.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, lh.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: Bh.getFriendsFeedAchievementTitle(hh)
              }), (0, lh.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: Bh.getFriendsFeedAchievementDescription(hh)
              })]
            })]
          }, hh)
        })), th > 0 && (0, lh.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: Xh ? (0, lh.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              vh(!0)
            },
            children: kh("friendsFeed:andMore", {
              count: th
            })
          }) : kh("friendsFeed:andMore", {
            count: th
          })
        })]
      })
    }
    const dh = (0, xh.memo)((function(hh) {
      let {
        entry: bh,
        player: Bh,
        isYou: Vh,
        names: kh,
        nowMs: vh,
        achievements: Zh,
        expanded: Rh
      } = hh;
      const {
        t: oh,
        selectedLanguage: Wh
      } = (0, nh.D)(), Th = Qh(bh, Zh).length, Hh = Rh && Th >= 2, [th, fh] = (0, xh.useState)(!1), Xh = !Hh && Th >= 2, mh = (0, Kh.l)(oh, bh, Vh, Hh ? function(hh) {
        return {
          ...hh,
          achievementTitle: () => null
        }
      }(kh) : kh), wh = "homePage:profileTimeAgo", Ch = "streakMilestone" === bh.ffKind || "streakLost" === bh.ffKind ? null : oh(wh, {
        time: (0, Oh.R)((0, nh.p)(Wh.code, wh), bh.ffAt, vh)
      });
      return (0, lh.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, lh.jsx)(Ih, {
          player: Bh,
          isYou: Vh
        }), (0, lh.jsx)(Lh, {
          entry: bh,
          achievements: Zh,
          listed: Hh
        }), (0, lh.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, Kh.t)(oh, mh).map(((hh, bh) => {
            if ("ffText" in hh) return (0, lh.jsx)("span", {
              children: hh.ffText
            }, bh);
            if ("ffGame" in hh) return (0, lh.jsx)(Sh, {
              game: hh.ffGame
            }, bh);
            if ("more" === hh.ffSlot) {
              const hh = oh("friendsFeed:achievementMore", {
                count: mh.values.count
              });
              return Xh ? (0, lh.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": th,
                onClick: () => {
                  fh((hh => !hh))
                },
                children: hh
              }, bh) : (0, lh.jsx)("span", {
                children: hh
              }, bh)
            }
            return "player" === hh.ffSlot ? (0, lh.jsx)(Jh, {
              player: Bh,
              isYou: Vh
            }, bh) : (0, lh.jsx)(Sh, {
              game: mh.game
            }, bh)
          }))
        }), null !== Ch && (0, lh.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: Ch
        }), (Rh || Xh && th) && (0, lh.jsx)(ph, {
          entry: bh,
          achievements: Zh,
          beyondNamed: !Rh
        })]
      })
    }));

    function Ih(hh) {
      var bh;
      let {
        player: Bh,
        isYou: xh
      } = hh;
      const Vh = (0, lh.jsx)(Th.e, {
        cosmetics: null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.ffCosmetics) && void 0 !== bh ? bh : {}
      });
      return xh || !Bh ? (0, lh.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: Vh
      }) : (0, lh.jsx)(th.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, vh.e)({
          urlId: Bh.ffUrlId,
          name: Bh.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: Vh
      })
    }

    function Jh(hh) {
      let {
        player: bh,
        isYou: Bh
      } = hh;
      const {
        t: xh
      } = (0, nh.D)();
      return Bh || !bh ? (0, lh.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: Bh ? xh("friendsFeed:you") : "?"
      }) : (0, lh.jsx)(th.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, vh.e)({
          urlId: bh.ffUrlId,
          name: bh.ffName
        }),
        children: bh.ffName
      })
    }

    function Sh(hh) {
      let {
        game: bh
      } = hh;
      return bh ? null === bh.path ? (0, lh.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: bh.name
      }) : (0, lh.jsx)(th.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: bh.path,
        children: bh.name
      }) : null
    }

    function ah(hh) {
      let {
        feed: bh
      } = hh;
      return 0 === bh.entries.length ? null : (0, lh.jsx)(Nh, {
        feed: bh
      })
    }

    function Nh(hh) {
      let {
        feed: bh
      } = hh;
      const {
        t: Bh
      } = (0, nh.D)(), [Vh, kh] = (0, xh.useState)(Ch), Oh = (0, xh.useMemo)((() => (0, Kh.r)(bh.entries)), [bh]), vh = Vh >= Oh.length;
      return (0, lh.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, lh.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Bh(bh.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, lh.jsx)(gh, {
          feed: bh,
          entries: Oh.slice(0, bh.isOwn ? Ch : Vh),
          expanded: !1
        }), Oh.length > Ch && (bh.isOwn ? (0, lh.jsx)(th.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: wh.d,
          children: Bh("friendsFeed:seeAll")
        }) : (0, lh.jsx)(Hh.b, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            kh((hh => vh ? Ch : hh + ih))
          },
          children: Bh(vh ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function gh(hh) {
      let {
        feed: bh,
        entries: Bh,
        expanded: Vh
      } = hh;
      const {
        t: Oh,
        selectedLanguage: vh
      } = (0, nh.D)(), Zh = function() {
        const [hh, bh] = (0, xh.useState)(null);
        return (0, xh.useEffect)((() => {
          let hh = !1;
          return null === Yh || void 0 === Yh || Yh().then((Bh => {
            hh || bh(Bh)
          })).catch((hh => {
            console.error("Failed to load achievement titles", hh)
          })), () => {
            hh = !0
          }
        }), []), hh
      }(), Th = bh.fetchedAt, Hh = (0, xh.useMemo)((() => ({
        bloxdGame: hh => function(hh, bh) {
          const Bh = (0, mh.t)(bh),
            xh = (0, mh.e)(hh, Bh);
          return null === xh ? null : {
            name: xh,
            path: "classic_worlds" === Bh ? null : (0, Rh.y)(Bh)
          }
        }(Oh, hh),
        customGamePath: Rh.k,
        achievementTitle: hh => {
          var bh;
          return null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.getFriendsFeedAchievementTitle(hh)) && void 0 !== bh ? bh : null
        },
        formatMinutes: oh.e
      })), [vh.code, Zh]), th = bh.viewerName.toLowerCase(), fh = (0, Kh.n)(Bh), wh = (0, nh.p)(vh.code, "friendsFeed:today"), Ch = (0, Xh.v)();
      return (0, lh.jsx)(Wh.c, {
        level: 2,
        surface: "panel",
        className: kh()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: Ch
        }),
        children: fh.map((hh => (0, lh.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, lh.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, Kh.h)(Oh, wh, hh.dayStart, Th)
          }), (0, lh.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: hh.entries.map(((hh, Bh) => {
              const xh = bh.players[hh.ffPlayer];
              return (0, lh.jsx)(dh, {
                entry: hh,
                player: xh,
                isYou: (null === xh || void 0 === xh ? void 0 : xh.ffName.toLowerCase()) === th,
                names: Hh,
                nowMs: Th,
                achievements: Zh,
                expanded: Vh
              }, `${hh.ffKind}|${hh.ffPlayer}|${hh.ffAt}|${Bh}`)
            }))
          })]
        }, hh.dayStart)))
      })
    }
  },
  10617: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      e: () => kh,
      h: () => wh,
      l: () => Zh,
      m: () => vh,
      n: () => mh,
      r: () => Kh,
      t: () => Wh
    });
    var xh = Bh(10622),
      Vh = Bh(133);
    const kh = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      Oh = 3;

    function vh(hh, bh, Bh, xh) {
      const Vh = Bh ? hh : hh.slice(0, xh);
      return {
        listed: Vh,
        more: Math.max(0, bh - Vh.length),
        canOpen: Vh.length < hh.length
      }
    }

    function Zh(hh, bh, Bh, xh) {
      switch (bh.ffKind) {
        case "published": {
          const hh = xh.customGamePath({
            schematicId: bh.ffSchematicId,
            urlId: bh.ffGameUrlId,
            name: bh.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: bh.ffGameName,
              path: hh
            }
          }
        }
        case "achievements": {
          const hh = bh.ffKeys.map(xh.achievementTitle).find((hh => null !== hh));
          if (hh) {
            const Bh = bh.ffCount - 1;
            return Bh > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: hh,
                count: Bh
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: hh
              },
              game: null
            }
          }
          return 1 === bh.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: bh.ffCount
            },
            game: null
          }
        }
        case "played": {
          var Vh;
          const Bh = function(hh) {
            const bh = [];
            for (const Bh of hh) {
              const hh = null === Bh.game.path ? bh.find((hh => null === hh.game.path && hh.game.name === Bh.game.name)) : void 0;
              hh ? hh.minutes = null === hh.minutes || null === Bh.minutes ? null : hh.minutes + Bh.minutes : bh.push({
                ...Bh
              })
            }
            return bh.sort(((hh, bh) => {
              var Bh, xh;
              return (null !== (Bh = bh.minutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.minutes) && void 0 !== xh ? xh : -1)
            }))
          }((null !== (Vh = bh.ffPlays) && void 0 !== Vh ? Vh : [bh]).map((bh => ({
            game: Rh(hh, bh, xh),
            minutes: bh.ffMinutes
          }))));
          if (Bh.length >= 2) {
            const hh = Bh.map((hh => {
              let {
                game: bh,
                minutes: Bh
              } = hh;
              return {
                game: bh,
                time: null === Bh ? null : xh.formatMinutes(Bh)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: hh
            }
          }
          const {
            game: kh,
            minutes: Oh
          } = Bh[0];
          return null === Oh ? {
            key: "friendsFeed:played",
            values: {},
            game: kh
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: xh.formatMinutes(Oh)
            },
            game: kh
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: bh.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Bh ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: bh.ffDays
            }, game: null
          }
      }
    }

    function Rh(hh, bh, Bh) {
      const xh = bh.ffPlayed;
      var Vh;
      return "ffGame" in xh ? null !== (Vh = Bh.bloxdGame(xh.ffGame)) && void 0 !== Vh ? Vh : {
        name: hh("friendsFeed:aGame"),
        path: null
      } : null === xh.ffGameName || null === xh.ffSchematicId ? {
        name: hh("friendsFeed:aWorld"),
        path: null
      } : {
        name: xh.ffGameName,
        path: Bh.customGamePath({
          schematicId: xh.ffSchematicId,
          urlId: xh.ffGameUrlId,
          name: xh.ffGameName
        })
      }
    }
    const nh = "\0";

    function oh(hh) {
      return hh.split(nh).map(((hh, bh) => bh % 2 === 1 ? {
        ffSlotName: hh
      } : {
        ffText: hh
      }))
    }

    function Wh(hh, bh) {
      return oh(hh(bh.key, {
        ...bh.values,
        player: `${nh}player${nh}`,
        game: `${nh}game${nh}`,
        games: `${nh}games${nh}`,
        more: `${nh}more${nh}`
      })).flatMap((Bh => {
        return "ffText" in Bh ? [Bh] : "games" === Bh.ffSlotName ? function(hh, bh) {
          return bh.flatMap(((bh, Bh) => {
            const xh = 0 === Bh ? [] : [{
              ffText: hh("friendsFeed:listSeparator")
            }];
            if (null === bh.time) return [...xh, {
              ffGame: bh.game
            }];
            const Vh = oh(hh("friendsFeed:gameFor", {
              game: `${nh}game${nh}`,
              time: bh.time
            })).map((hh => "ffText" in hh ? hh : {
              ffGame: bh.game
            }));
            return [...xh, ...Vh]
          }))
        }(hh, null !== (xh = bh.games) && void 0 !== xh ? xh : []) : [{
          ffSlot: Bh.ffSlotName
        }];
        var xh
      })).filter((hh => !("ffText" in hh) || "" !== hh.ffText))
    }

    function Th(hh) {
      const bh = new Date(hh);
      return bh.setHours(0, 0, 0, 0), bh.getTime()
    }

    function Hh(hh) {
      const bh = hh.ffPlayed;
      return "ffGame" in bh || null !== bh.ffSchematicId ? "ffGame" in bh ? `g${bh.ffGame}` : `c${bh.ffSchematicId}` : null
    }

    function th(hh) {
      switch (hh.ffKind) {
        case "played":
          return `${hh.ffPlayer}|played|${Th(hh.ffAt)}`;
        case "achievements":
          return `${hh.ffPlayer}|achievements|${Th(hh.ffAt)}`;
        default:
          return null
      }
    }

    function fh(hh, bh) {
      var Bh, xh;
      return (null !== (Bh = bh.ffMinutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.ffMinutes) && void 0 !== xh ? xh : -1) || bh.ffAt - hh.ffAt
    }

    function Xh(hh, bh) {
      if ("played" === hh.ffKind && "played" === bh.ffKind) {
        const {
          ffPlays: Bh,
          ...xh
        } = hh, Vh = function(hh, bh) {
          const Bh = Hh(bh),
            xh = null === Bh ? -1 : hh.findIndex((hh => Hh(hh) === Bh));
          if (-1 === xh) return [...hh, bh];
          const Vh = hh[xh],
            kh = null === Vh.ffMinutes || null === bh.ffMinutes ? null : Vh.ffMinutes + bh.ffMinutes;
          return hh.map(((hh, Bh) => Bh === xh ? {
            ...Vh,
            ffAt: Math.max(Vh.ffAt, bh.ffAt),
            ffMinutes: kh
          } : hh))
        }(null !== Bh && void 0 !== Bh ? Bh : [xh], bh), kh = Math.max(hh.ffAt, bh.ffAt);
        if (1 === Vh.length) return {
          ...Vh[0],
          ffAt: kh
        };
        const Oh = [...Vh].sort(fh);
        return {
          ...Oh[0],
          ffAt: kh,
          ffPlays: Oh
        }
      }
      if ("achievements" === hh.ffKind && "achievements" === bh.ffKind) {
        const Bh = Array.from(new Set([...hh.ffKeys, ...bh.ffKeys])).slice(0, xh.b);
        return {
          ...hh,
          ffAt: Math.max(hh.ffAt, bh.ffAt),
          ffKeys: Bh,
          ffCount: hh.ffCount + bh.ffCount
        }
      }
      return hh
    }

    function Kh(hh) {
      const bh = [],
        Bh = new Map;
      for (const xh of function(hh) {
          return hh.map((hh => {
            if ("streakMilestone" !== hh.ffKind && "streakLost" !== hh.ffKind || hh.ffAt % Vh.g !== Vh.g - 1) return hh;
            const bh = new Date(hh.ffAt),
              Bh = new Date(bh.getUTCFullYear(), bh.getUTCMonth(), bh.getUTCDate(), 12).getTime();
            return {
              ...hh,
              ffAt: Math.min(hh.ffAt, Bh)
            }
          })).sort(((hh, bh) => bh.ffAt - hh.ffAt))
        }(hh)) {
        const hh = th(xh),
          Vh = null === hh ? void 0 : Bh.get(hh);
        void 0 === Vh ? (null !== hh && Bh.set(hh, bh.length), bh.push(xh)) : bh[Vh] = Xh(bh[Vh], xh)
      }
      return bh
    }

    function mh(hh) {
      const bh = [];
      for (const Bh of hh) {
        const hh = Th(Bh.ffAt),
          xh = bh[bh.length - 1];
        (null === xh || void 0 === xh ? void 0 : xh.dayStart) === hh ? xh.entries.push(Bh) : bh.push({
          dayStart: hh,
          entries: [Bh]
        })
      }
      return bh
    }

    function wh(hh, bh, Bh, xh) {
      const Vh = Th(xh);
      if (Bh >= Vh) return hh("friendsFeed:today");
      const kh = new Date(Vh);
      return kh.setDate(kh.getDate() - 1), Bh >= kh.getTime() ? hh("friendsFeed:yesterday") : new Date(Bh).toLocaleDateString(bh, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);