export const id = 184;
export const ids = [184];
export const modules = {
  43899: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      FeedRowAchievements: () => Tk,
      FriendsFeedList: () => Ek,
      default: () => ak
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(450),
      Hk = Gk(763),
      Jk = Gk(4466),
      dk = Gk(2010),
      Zk = Gk(1424),
      jk = Gk(5182),
      Mk = Gk(1500),
      nk = Gk(4191),
      ek = Gk(2948),
      Xk = Gk(1976),
      Uk = Gk(1807),
      gk = Gk(1347),
      lk = Gk(10086),
      pk = Gk(3087);
    var qk = Gk(7550),
      Ck = Gk(1322);
    const Rk = 5,
      Pk = 10,
      Lk = (0, Jk.e)() ? () => Promise.all([Gk.e(314), Gk.e(313)]).then((() => Gk(55328))) : null;

    function ik(kk, mk) {
      return "achievements" === kk.ffKind && mk ? kk.ffKeys.filter((kk => null !== mk.getFriendsFeedAchievementTitle(kk))) : []
    }

    function Ik(kk) {
      let {
        entry: mk,
        achievements: Gk,
        listed: Qk
      } = kk;
      const hk = Qk ? void 0 : ik(mk, Gk)[0],
        ck = void 0 !== hk && !0 === (null === Gk || void 0 === Gk ? void 0 : Gk.hasFriendsFeedAchievementIcon(hk)) ? hk : void 0;
      if (void 0 !== ck && Gk) return (0, Ck.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, Ck.jsx)(Gk.FriendsFeedAchievementIcon, {
          achievementKey: ck
        })
      });
      const xk = "played" === mk.ffKind && null !== mk.ffMinutes ? "stopwatch" : lk.g[mk.ffKind];
      return (0, Ck.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${mk.ffKind}`,
        children: (0, Ck.jsx)(Uk.c, {
          name: xk
        })
      })
    }

    function Tk(kk) {
      let {
        entry: mk,
        achievements: Gk,
        beyondNamed: hk
      } = kk;
      const {
        t: ck
      } = (0, Zk.F)(), [xk, Hk] = (0, Qk.useState)(!1), Jk = (0, Qk.useRef)(null), dk = ik(mk, Gk);
      if ((0, Qk.useEffect)((() => {
          var kk;
          xk && (null === (kk = Jk.current) || void 0 === kk || kk.focus())
        }), [xk]), "achievements" !== mk.ffKind || !Gk || 0 === dk.length) return null;
      if (1 === dk.length) return (0, Ck.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: Gk.getFriendsFeedAchievementDescription(dk[0])
      });
      const jk = hk ? dk.slice(1) : dk,
        Mk = dk.length - jk.length,
        nk = hk ? 1 / 0 : lk.d,
        {
          listed: ek,
          more: Xk,
          canOpen: gk
        } = (0, lk.q)(jk, mk.ffCount - Mk, xk, nk);
      return (0, Ck.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [ek.map(((kk, mk) => {
          const Qk = xk && mk === nk;
          return (0, Ck.jsxs)("li", {
            ref: Qk ? Jk : void 0,
            tabIndex: Qk ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [Gk.hasFriendsFeedAchievementIcon(kk) ? (0, Ck.jsx)(Gk.FriendsFeedAchievementIcon, {
              achievementKey: kk
            }) : (0, Ck.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, Ck.jsx)(Uk.c, {
                name: lk.g.achievements
              })
            }), (0, Ck.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, Ck.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: Gk.getFriendsFeedAchievementTitle(kk)
              }), (0, Ck.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: Gk.getFriendsFeedAchievementDescription(kk)
              })]
            })]
          }, kk)
        })), Xk > 0 && (0, Ck.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: gk ? (0, Ck.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              Hk(!0)
            },
            children: ck("friendsFeed:andMore", {
              count: Xk
            })
          }) : ck("friendsFeed:andMore", {
            count: Xk
          })
        })]
      })
    }
    const vk = (0, Qk.memo)((function(kk) {
      let {
        entry: mk,
        player: Gk,
        isYou: hk,
        names: ck,
        nowMs: Hk,
        achievements: Jk,
        expanded: dk
      } = kk;
      const {
        t: jk,
        selectedLanguage: Mk
      } = (0, Zk.F)(), nk = ik(mk, Jk).length, ek = dk && nk >= 2, [Xk, Uk] = (0, Qk.useState)(!1), gk = !ek && nk >= 2, pk = (0, lk.n)(jk, mk, hk, ek ? function(kk) {
        return {
          ...kk,
          achievementTitle: () => null
        }
      }(ck) : ck), qk = "homePage:profileTimeAgo", Rk = "streakMilestone" === mk.ffKind || "streakLost" === mk.ffKind ? null : jk(qk, {
        time: (0, xk.V)((0, Zk.o)(Mk.code, qk), mk.ffAt, Hk)
      });
      return (0, Ck.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, Ck.jsx)(Sk, {
          player: Gk,
          isYou: hk
        }), (0, Ck.jsx)(Ik, {
          entry: mk,
          achievements: Jk,
          listed: ek
        }), (0, Ck.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, lk.A)(jk, pk).map(((kk, mk) => {
            if ("ffText" in kk) return (0, Ck.jsx)("span", {
              children: kk.ffText
            }, mk);
            if ("ffGame" in kk) return (0, Ck.jsx)(Dk, {
              game: kk.ffGame
            }, mk);
            if ("more" === kk.ffSlot) {
              const kk = jk("friendsFeed:achievementMore", {
                count: pk.values.count
              });
              return gk ? (0, Ck.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": Xk,
                onClick: () => {
                  Uk((kk => !kk))
                },
                children: kk
              }, mk) : (0, Ck.jsx)("span", {
                children: kk
              }, mk)
            }
            return "player" === kk.ffSlot ? (0, Ck.jsx)(uk, {
              player: Gk,
              isYou: hk
            }, mk) : (0, Ck.jsx)(Dk, {
              game: pk.game
            }, mk)
          }))
        }), null !== Rk && (0, Ck.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: Rk
        }), (dk || gk && Xk) && (0, Ck.jsx)(Tk, {
          entry: mk,
          achievements: Jk,
          beyondNamed: !dk
        })]
      })
    }));

    function Sk(kk) {
      var mk;
      let {
        player: Gk,
        isYou: Qk
      } = kk;
      const hk = (0, Ck.jsx)(nk.c, {
        cosmetics: null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.ffCosmetics) && void 0 !== mk ? mk : {}
      });
      return Qk || !Gk ? (0, Ck.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: hk
      }) : (0, Ck.jsx)(Xk.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, Hk.d)({
          urlId: Gk.ffUrlId,
          name: Gk.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: hk
      })
    }

    function uk(kk) {
      let {
        player: mk,
        isYou: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Zk.F)();
      return Gk || !mk ? (0, Ck.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: Gk ? Qk("friendsFeed:you") : "?"
      }) : (0, Ck.jsx)(Xk.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, Hk.d)({
          urlId: mk.ffUrlId,
          name: mk.ffName
        }),
        children: mk.ffName
      })
    }

    function Dk(kk) {
      let {
        game: mk
      } = kk;
      return mk ? null === mk.path ? (0, Ck.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: mk.name
      }) : (0, Ck.jsx)(Xk.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: mk.path,
        children: mk.name
      }) : null
    }

    function ak(kk) {
      let {
        feed: mk
      } = kk;
      return 0 === mk.entries.length ? null : (0, Ck.jsx)(wk, {
        feed: mk
      })
    }

    function wk(kk) {
      let {
        feed: mk
      } = kk;
      const {
        t: Gk
      } = (0, Zk.F)(), [hk, ck] = (0, Qk.useState)(Rk), xk = (0, Qk.useMemo)((() => (0, lk.x)(mk.entries)), [mk]), Hk = hk >= xk.length;
      return (0, Ck.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, Ck.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Gk(mk.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, Ck.jsx)(Ek, {
          feed: mk,
          entries: xk.slice(0, mk.isOwn ? Rk : hk),
          expanded: !1
        }), xk.length > Rk && (mk.isOwn ? (0, Ck.jsx)(Xk.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: qk.e,
          children: Gk("friendsFeed:seeAll")
        }) : (0, Ck.jsx)(ek.b, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            ck((kk => Hk ? Rk : kk + Pk))
          },
          children: Gk(Hk ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function Ek(kk) {
      let {
        feed: mk,
        entries: Gk,
        expanded: hk
      } = kk;
      const {
        t: xk,
        selectedLanguage: Hk
      } = (0, Zk.F)(), Jk = function() {
        const [kk, mk] = (0, Qk.useState)(null);
        return (0, Qk.useEffect)((() => {
          let kk = !1;
          return null === Lk || void 0 === Lk || Lk().then((Gk => {
            kk || mk(Gk)
          })).catch((kk => {
            console.error("Failed to load achievement titles", kk)
          })), () => {
            kk = !0
          }
        }), []), kk
      }(), nk = mk.fetchedAt, ek = (0, Qk.useMemo)((() => ({
        bloxdGame: kk => function(kk, mk) {
          const Gk = (0, pk.s)(mk),
            Qk = (0, pk.c)(kk, Gk);
          return null === Qk ? null : {
            name: Qk,
            path: "classic_worlds" === Gk ? null : (0, dk.w)(Gk)
          }
        }(xk, kk),
        customGamePath: dk.i,
        achievementTitle: kk => {
          var mk;
          return null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.getFriendsFeedAchievementTitle(kk)) && void 0 !== mk ? mk : null
        },
        formatMinutes: jk.e
      })), [Hk.code, Jk]), Xk = mk.viewerName.toLowerCase(), Uk = (0, lk.t)(Gk), qk = (0, Zk.o)(Hk.code, "friendsFeed:today"), Rk = (0, gk.t)();
      return (0, Ck.jsx)(Mk.c, {
        level: 2,
        surface: "panel",
        className: ck()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: Rk
        }),
        children: Uk.map((kk => (0, Ck.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, Ck.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, lk.k)(xk, qk, kk.dayStart, nk)
          }), (0, Ck.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: kk.entries.map(((kk, Gk) => {
              const Qk = mk.players[kk.ffPlayer];
              return (0, Ck.jsx)(vk, {
                entry: kk,
                player: Qk,
                isYou: (null === Qk || void 0 === Qk ? void 0 : Qk.ffName.toLowerCase()) === Xk,
                names: ek,
                nowMs: nk,
                achievements: Jk,
                expanded: hk
              }, `${kk.ffKind}|${kk.ffPlayer}|${kk.ffAt}|${Gk}`)
            }))
          })]
        }, kk.dayStart)))
      })
    }
  },
  10086: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Mk,
      d: () => xk,
      g: () => ck,
      k: () => qk,
      n: () => Jk,
      q: () => Hk,
      t: () => pk,
      x: () => lk
    });
    var Qk = Gk(10092),
      hk = Gk(450);
    const ck = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      xk = 3;

    function Hk(kk, mk, Gk, Qk) {
      const hk = Gk ? kk : kk.slice(0, Qk);
      return {
        listed: hk,
        more: Math.max(0, mk - hk.length),
        canOpen: hk.length < kk.length
      }
    }

    function Jk(kk, mk, Gk, Qk) {
      switch (mk.ffKind) {
        case "published": {
          const kk = Qk.customGamePath({
            schematicId: mk.ffSchematicId,
            urlId: mk.ffGameUrlId,
            name: mk.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: mk.ffGameName,
              path: kk
            }
          }
        }
        case "achievements": {
          const kk = mk.ffKeys.map(Qk.achievementTitle).find((kk => null !== kk));
          if (kk) {
            const Gk = mk.ffCount - 1;
            return Gk > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: kk,
                count: Gk
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: kk
              },
              game: null
            }
          }
          return 1 === mk.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: mk.ffCount
            },
            game: null
          }
        }
        case "played": {
          var hk;
          const Gk = function(kk) {
            const mk = [];
            for (const Gk of kk) {
              const kk = null === Gk.game.path ? mk.find((kk => null === kk.game.path && kk.game.name === Gk.game.name)) : void 0;
              kk ? kk.minutes = null === kk.minutes || null === Gk.minutes ? null : kk.minutes + Gk.minutes : mk.push({
                ...Gk
              })
            }
            return mk.sort(((kk, mk) => {
              var Gk, Qk;
              return (null !== (Gk = mk.minutes) && void 0 !== Gk ? Gk : -1) - (null !== (Qk = kk.minutes) && void 0 !== Qk ? Qk : -1)
            }))
          }((null !== (hk = mk.ffPlays) && void 0 !== hk ? hk : [mk]).map((mk => ({
            game: dk(kk, mk, Qk),
            minutes: mk.ffMinutes
          }))));
          if (Gk.length >= 2) {
            const kk = Gk.map((kk => {
              let {
                game: mk,
                minutes: Gk
              } = kk;
              return {
                game: mk,
                time: null === Gk ? null : Qk.formatMinutes(Gk)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: kk
            }
          }
          const {
            game: ck,
            minutes: xk
          } = Gk[0];
          return null === xk ? {
            key: "friendsFeed:played",
            values: {},
            game: ck
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: Qk.formatMinutes(xk)
            },
            game: ck
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: mk.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Gk ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: mk.ffDays
            }, game: null
          }
      }
    }

    function dk(kk, mk, Gk) {
      const Qk = mk.ffPlayed;
      var hk;
      return "ffGame" in Qk ? null !== (hk = Gk.bloxdGame(Qk.ffGame)) && void 0 !== hk ? hk : {
        name: kk("friendsFeed:aGame"),
        path: null
      } : null === Qk.ffGameName || null === Qk.ffSchematicId ? {
        name: kk("friendsFeed:aWorld"),
        path: null
      } : {
        name: Qk.ffGameName,
        path: Gk.customGamePath({
          schematicId: Qk.ffSchematicId,
          urlId: Qk.ffGameUrlId,
          name: Qk.ffGameName
        })
      }
    }
    const Zk = "\0";

    function jk(kk) {
      return kk.split(Zk).map(((kk, mk) => mk % 2 === 1 ? {
        ffSlotName: kk
      } : {
        ffText: kk
      }))
    }

    function Mk(kk, mk) {
      return jk(kk(mk.key, {
        ...mk.values,
        player: `${Zk}player${Zk}`,
        game: `${Zk}game${Zk}`,
        games: `${Zk}games${Zk}`,
        more: `${Zk}more${Zk}`
      })).flatMap((Gk => {
        return "ffText" in Gk ? [Gk] : "games" === Gk.ffSlotName ? function(kk, mk) {
          return mk.flatMap(((mk, Gk) => {
            const Qk = 0 === Gk ? [] : [{
              ffText: kk("friendsFeed:listSeparator")
            }];
            if (null === mk.time) return [...Qk, {
              ffGame: mk.game
            }];
            const hk = jk(kk("friendsFeed:gameFor", {
              game: `${Zk}game${Zk}`,
              time: mk.time
            })).map((kk => "ffText" in kk ? kk : {
              ffGame: mk.game
            }));
            return [...Qk, ...hk]
          }))
        }(kk, null !== (Qk = mk.games) && void 0 !== Qk ? Qk : []) : [{
          ffSlot: Gk.ffSlotName
        }];
        var Qk
      })).filter((kk => !("ffText" in kk) || "" !== kk.ffText))
    }

    function nk(kk) {
      const mk = new Date(kk);
      return mk.setHours(0, 0, 0, 0), mk.getTime()
    }

    function ek(kk) {
      const mk = kk.ffPlayed;
      return "ffGame" in mk || null !== mk.ffSchematicId ? "ffGame" in mk ? `g${mk.ffGame}` : `c${mk.ffSchematicId}` : null
    }

    function Xk(kk) {
      switch (kk.ffKind) {
        case "played":
          return `${kk.ffPlayer}|played|${nk(kk.ffAt)}`;
        case "achievements":
          return `${kk.ffPlayer}|achievements|${nk(kk.ffAt)}`;
        default:
          return null
      }
    }

    function Uk(kk, mk) {
      var Gk, Qk;
      return (null !== (Gk = mk.ffMinutes) && void 0 !== Gk ? Gk : -1) - (null !== (Qk = kk.ffMinutes) && void 0 !== Qk ? Qk : -1) || mk.ffAt - kk.ffAt
    }

    function gk(kk, mk) {
      if ("played" === kk.ffKind && "played" === mk.ffKind) {
        const {
          ffPlays: Gk,
          ...Qk
        } = kk, hk = function(kk, mk) {
          const Gk = ek(mk),
            Qk = null === Gk ? -1 : kk.findIndex((kk => ek(kk) === Gk));
          if (-1 === Qk) return [...kk, mk];
          const hk = kk[Qk],
            ck = null === hk.ffMinutes || null === mk.ffMinutes ? null : hk.ffMinutes + mk.ffMinutes;
          return kk.map(((kk, Gk) => Gk === Qk ? {
            ...hk,
            ffAt: Math.max(hk.ffAt, mk.ffAt),
            ffMinutes: ck
          } : kk))
        }(null !== Gk && void 0 !== Gk ? Gk : [Qk], mk), ck = Math.max(kk.ffAt, mk.ffAt);
        if (1 === hk.length) return {
          ...hk[0],
          ffAt: ck
        };
        const xk = [...hk].sort(Uk);
        return {
          ...xk[0],
          ffAt: ck,
          ffPlays: xk
        }
      }
      if ("achievements" === kk.ffKind && "achievements" === mk.ffKind) {
        const Gk = Array.from(new Set([...kk.ffKeys, ...mk.ffKeys])).slice(0, Qk.b);
        return {
          ...kk,
          ffAt: Math.max(kk.ffAt, mk.ffAt),
          ffKeys: Gk,
          ffCount: kk.ffCount + mk.ffCount
        }
      }
      return kk
    }

    function lk(kk) {
      const mk = [],
        Gk = new Map;
      for (const Qk of function(kk) {
          return kk.map((kk => {
            if ("streakMilestone" !== kk.ffKind && "streakLost" !== kk.ffKind || kk.ffAt % hk.h !== hk.h - 1) return kk;
            const mk = new Date(kk.ffAt),
              Gk = new Date(mk.getUTCFullYear(), mk.getUTCMonth(), mk.getUTCDate(), 12).getTime();
            return {
              ...kk,
              ffAt: Math.min(kk.ffAt, Gk)
            }
          })).sort(((kk, mk) => mk.ffAt - kk.ffAt))
        }(kk)) {
        const kk = Xk(Qk),
          hk = null === kk ? void 0 : Gk.get(kk);
        void 0 === hk ? (null !== kk && Gk.set(kk, mk.length), mk.push(Qk)) : mk[hk] = gk(mk[hk], Qk)
      }
      return mk
    }

    function pk(kk) {
      const mk = [];
      for (const Gk of kk) {
        const kk = nk(Gk.ffAt),
          Qk = mk[mk.length - 1];
        (null === Qk || void 0 === Qk ? void 0 : Qk.dayStart) === kk ? Qk.entries.push(Gk) : mk.push({
          dayStart: kk,
          entries: [Gk]
        })
      }
      return mk
    }

    function qk(kk, mk, Gk, Qk) {
      const hk = nk(Qk);
      if (Gk >= hk) return kk("friendsFeed:today");
      const ck = new Date(hk);
      return ck.setDate(ck.getDate() - 1), Gk >= ck.getTime() ? kk("friendsFeed:yesterday") : new Date(Gk).toLocaleDateString(mk, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);