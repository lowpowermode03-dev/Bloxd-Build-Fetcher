export const id = 188;
export const ids = [188];
export const modules = {
  44665: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      FeedRowAchievements: () => tD,
      FriendsFeedList: () => JD,
      default: () => qD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(148),
      vD = aD(724),
      nD = aD(5191),
      sD = aD(2116),
      ID = aD(1522),
      uD = aD(5980),
      yD = aD(1583),
      SD = aD(3769),
      CD = aD(3132),
      FD = aD(2079),
      jD = aD(1911),
      VD = aD(1450),
      eD = aD(10829),
      bD = aD(3274);
    var WD = aD(8258),
      wD = aD(1435);
    const MD = 5,
      AD = 10,
      PD = (0, nD.d)() ? () => Promise.all([aD.e(321), aD.e(320)]).then((() => aD(56283))) : null;

    function ND(DD, ED) {
      return "achievements" === DD.ffKind && ED ? DD.ffKeys.filter((DD => null !== ED.getFriendsFeedAchievementTitle(DD))) : []
    }

    function GD(DD) {
      let {
        entry: ED,
        achievements: aD,
        listed: cD
      } = DD;
      const mD = cD ? void 0 : ND(ED, aD)[0],
        kD = void 0 !== mD && !0 === (null === aD || void 0 === aD ? void 0 : aD.hasFriendsFeedAchievementIcon(mD)) ? mD : void 0;
      if (void 0 !== kD && aD) return (0, wD.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, wD.jsx)(aD.FriendsFeedAchievementIcon, {
          achievementKey: kD
        })
      });
      const TD = "played" === ED.ffKind && null !== ED.ffMinutes ? "stopwatch" : eD.g[ED.ffKind];
      return (0, wD.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${ED.ffKind}`,
        children: (0, wD.jsx)(jD.e, {
          name: TD
        })
      })
    }

    function tD(DD) {
      let {
        entry: ED,
        achievements: aD,
        beyondNamed: mD
      } = DD;
      const {
        t: kD
      } = (0, ID.H)(), [TD, vD] = (0, cD.useState)(!1), nD = (0, cD.useRef)(null), sD = ND(ED, aD);
      if ((0, cD.useEffect)((() => {
          var DD;
          TD && (null === (DD = nD.current) || void 0 === DD || DD.focus())
        }), [TD]), "achievements" !== ED.ffKind || !aD || 0 === sD.length) return null;
      if (1 === sD.length) return (0, wD.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: aD.getFriendsFeedAchievementDescription(sD[0])
      });
      const uD = mD ? sD.slice(1) : sD,
        yD = sD.length - uD.length,
        SD = mD ? 1 / 0 : eD.e,
        {
          listed: CD,
          more: FD,
          canOpen: VD
        } = (0, eD.o)(uD, ED.ffCount - yD, TD, SD);
      return (0, wD.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [CD.map(((DD, ED) => {
          const cD = TD && ED === SD;
          return (0, wD.jsxs)("li", {
            ref: cD ? nD : void 0,
            tabIndex: cD ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [aD.hasFriendsFeedAchievementIcon(DD) ? (0, wD.jsx)(aD.FriendsFeedAchievementIcon, {
              achievementKey: DD
            }) : (0, wD.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, wD.jsx)(jD.e, {
                name: eD.g.achievements
              })
            }), (0, wD.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, wD.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: aD.getFriendsFeedAchievementTitle(DD)
              }), (0, wD.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: aD.getFriendsFeedAchievementDescription(DD)
              })]
            })]
          }, DD)
        })), FD > 0 && (0, wD.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: VD ? (0, wD.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              vD(!0)
            },
            children: kD("friendsFeed:andMore", {
              count: FD
            })
          }) : kD("friendsFeed:andMore", {
            count: FD
          })
        })]
      })
    }
    const KD = (0, cD.memo)((function(DD) {
      let {
        entry: ED,
        player: aD,
        isYou: mD,
        names: kD,
        nowMs: vD,
        achievements: nD,
        expanded: sD
      } = DD;
      const {
        t: uD,
        selectedLanguage: yD
      } = (0, ID.H)(), SD = ND(ED, nD).length, CD = sD && SD >= 2, [FD, jD] = (0, cD.useState)(!1), VD = !CD && SD >= 2, bD = (0, eD.l)(uD, ED, mD, CD ? function(DD) {
        return {
          ...DD,
          achievementTitle: () => null
        }
      }(kD) : kD), WD = "homePage:profileTimeAgo", MD = "streakMilestone" === ED.ffKind || "streakLost" === ED.ffKind ? null : uD(WD, {
        time: (0, TD.U)((0, ID.p)(yD.code, WD), ED.ffAt, vD)
      });
      return (0, wD.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, wD.jsx)(HD, {
          player: aD,
          isYou: mD
        }), (0, wD.jsx)(GD, {
          entry: ED,
          achievements: nD,
          listed: CD
        }), (0, wD.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, eD.u)(uD, bD).map(((DD, ED) => {
            if ("ffText" in DD) return (0, wD.jsx)("span", {
              children: DD.ffText
            }, ED);
            if ("ffGame" in DD) return (0, wD.jsx)(rD, {
              game: DD.ffGame
            }, ED);
            if ("more" === DD.ffSlot) {
              const DD = uD("friendsFeed:achievementMore", {
                count: bD.values.count
              });
              return VD ? (0, wD.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": FD,
                onClick: () => {
                  jD((DD => !DD))
                },
                children: DD
              }, ED) : (0, wD.jsx)("span", {
                children: DD
              }, ED)
            }
            return "player" === DD.ffSlot ? (0, wD.jsx)(QD, {
              player: aD,
              isYou: mD
            }, ED) : (0, wD.jsx)(rD, {
              game: bD.game
            }, ED)
          }))
        }), null !== MD && (0, wD.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: MD
        }), (sD || VD && FD) && (0, wD.jsx)(tD, {
          entry: ED,
          achievements: nD,
          beyondNamed: !sD
        })]
      })
    }));

    function HD(DD) {
      var ED;
      let {
        player: aD,
        isYou: cD
      } = DD;
      const mD = (0, wD.jsx)(SD.e, {
        cosmetics: null !== (ED = null === aD || void 0 === aD ? void 0 : aD.ffCosmetics) && void 0 !== ED ? ED : {}
      });
      return cD || !aD ? (0, wD.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: mD
      }) : (0, wD.jsx)(FD.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, vD.g)({
          urlId: aD.ffUrlId,
          name: aD.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: mD
      })
    }

    function QD(DD) {
      let {
        player: ED,
        isYou: aD
      } = DD;
      const {
        t: cD
      } = (0, ID.H)();
      return aD || !ED ? (0, wD.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: aD ? cD("friendsFeed:you") : "?"
      }) : (0, wD.jsx)(FD.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, vD.g)({
          urlId: ED.ffUrlId,
          name: ED.ffName
        }),
        children: ED.ffName
      })
    }

    function rD(DD) {
      let {
        game: ED
      } = DD;
      return ED ? null === ED.path ? (0, wD.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: ED.name
      }) : (0, wD.jsx)(FD.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: ED.path,
        children: ED.name
      }) : null
    }

    function qD(DD) {
      let {
        feed: ED
      } = DD;
      return 0 === ED.entries.length ? null : (0, wD.jsx)(BD, {
        feed: ED
      })
    }

    function BD(DD) {
      let {
        feed: ED
      } = DD;
      const {
        t: aD
      } = (0, ID.H)(), [mD, kD] = (0, cD.useState)(MD), TD = (0, cD.useMemo)((() => (0, eD.s)(ED.entries)), [ED]), vD = mD >= TD.length;
      return (0, wD.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, wD.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: aD(ED.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, wD.jsx)(JD, {
          feed: ED,
          entries: TD.slice(0, ED.isOwn ? MD : mD),
          expanded: !1
        }), TD.length > MD && (ED.isOwn ? (0, wD.jsx)(FD.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: WD.d,
          children: aD("friendsFeed:seeAll")
        }) : (0, wD.jsx)(CD.e, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            kD((DD => vD ? MD : DD + AD))
          },
          children: aD(vD ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function JD(DD) {
      let {
        feed: ED,
        entries: aD,
        expanded: mD
      } = DD;
      const {
        t: TD,
        selectedLanguage: vD
      } = (0, ID.H)(), nD = function() {
        const [DD, ED] = (0, cD.useState)(null);
        return (0, cD.useEffect)((() => {
          let DD = !1;
          return null === PD || void 0 === PD || PD().then((aD => {
            DD || ED(aD)
          })).catch((DD => {
            console.error("Failed to load achievement titles", DD)
          })), () => {
            DD = !0
          }
        }), []), DD
      }(), SD = ED.fetchedAt, CD = (0, cD.useMemo)((() => ({
        bloxdGame: DD => function(DD, ED) {
          const aD = (0, bD.o)(ED),
            cD = (0, bD.e)(DD, aD);
          return null === cD ? null : {
            name: cD,
            path: "classic_worlds" === aD ? null : (0, sD.y)(aD)
          }
        }(TD, DD),
        customGamePath: sD.m,
        achievementTitle: DD => {
          var ED;
          return null !== (ED = null === nD || void 0 === nD ? void 0 : nD.getFriendsFeedAchievementTitle(DD)) && void 0 !== ED ? ED : null
        },
        formatMinutes: uD.d
      })), [vD.code, nD]), FD = ED.viewerName.toLowerCase(), jD = (0, eD.r)(aD), WD = (0, ID.p)(vD.code, "friendsFeed:today"), MD = (0, VD.r)();
      return (0, wD.jsx)(yD.c, {
        level: 2,
        surface: "panel",
        className: kD()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: MD
        }),
        children: jD.map((DD => (0, wD.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, wD.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, eD.i)(TD, WD, DD.dayStart, SD)
          }), (0, wD.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: DD.entries.map(((DD, aD) => {
              const cD = ED.players[DD.ffPlayer];
              return (0, wD.jsx)(KD, {
                entry: DD,
                player: cD,
                isYou: (null === cD || void 0 === cD ? void 0 : cD.ffName.toLowerCase()) === FD,
                names: CD,
                nowMs: SD,
                achievements: nD,
                expanded: mD
              }, `${DD.ffKind}|${DD.ffPlayer}|${DD.ffAt}|${aD}`)
            }))
          })]
        }, DD.dayStart)))
      })
    }
  },
  10829: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      g: () => kD,
      i: () => WD,
      l: () => nD,
      o: () => vD,
      r: () => bD,
      s: () => eD,
      u: () => yD
    });
    var cD = aD(10837),
      mD = aD(148);
    const kD = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      TD = 3;

    function vD(DD, ED, aD, cD) {
      const mD = aD ? DD : DD.slice(0, cD);
      return {
        listed: mD,
        more: Math.max(0, ED - mD.length),
        canOpen: mD.length < DD.length
      }
    }

    function nD(DD, ED, aD, cD) {
      switch (ED.ffKind) {
        case "published": {
          const DD = cD.customGamePath({
            schematicId: ED.ffSchematicId,
            urlId: ED.ffGameUrlId,
            name: ED.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: ED.ffGameName,
              path: DD
            }
          }
        }
        case "achievements": {
          const DD = ED.ffKeys.map(cD.achievementTitle).find((DD => null !== DD));
          if (DD) {
            const aD = ED.ffCount - 1;
            return aD > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: DD,
                count: aD
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: DD
              },
              game: null
            }
          }
          return 1 === ED.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: ED.ffCount
            },
            game: null
          }
        }
        case "played": {
          var mD;
          const aD = function(DD) {
            const ED = [];
            for (const aD of DD) {
              const DD = null === aD.game.path ? ED.find((DD => null === DD.game.path && DD.game.name === aD.game.name)) : void 0;
              DD ? DD.minutes = null === DD.minutes || null === aD.minutes ? null : DD.minutes + aD.minutes : ED.push({
                ...aD
              })
            }
            return ED.sort(((DD, ED) => {
              var aD, cD;
              return (null !== (aD = ED.minutes) && void 0 !== aD ? aD : -1) - (null !== (cD = DD.minutes) && void 0 !== cD ? cD : -1)
            }))
          }((null !== (mD = ED.ffPlays) && void 0 !== mD ? mD : [ED]).map((ED => ({
            game: sD(DD, ED, cD),
            minutes: ED.ffMinutes
          }))));
          if (aD.length >= 2) {
            const DD = aD.map((DD => {
              let {
                game: ED,
                minutes: aD
              } = DD;
              return {
                game: ED,
                time: null === aD ? null : cD.formatMinutes(aD)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: DD
            }
          }
          const {
            game: kD,
            minutes: TD
          } = aD[0];
          return null === TD ? {
            key: "friendsFeed:played",
            values: {},
            game: kD
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: cD.formatMinutes(TD)
            },
            game: kD
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: ED.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: aD ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: ED.ffDays
            }, game: null
          }
      }
    }

    function sD(DD, ED, aD) {
      const cD = ED.ffPlayed;
      var mD;
      return "ffGame" in cD ? null !== (mD = aD.bloxdGame(cD.ffGame)) && void 0 !== mD ? mD : {
        name: DD("friendsFeed:aGame"),
        path: null
      } : null === cD.ffGameName || null === cD.ffSchematicId ? {
        name: DD("friendsFeed:aWorld"),
        path: null
      } : {
        name: cD.ffGameName,
        path: aD.customGamePath({
          schematicId: cD.ffSchematicId,
          urlId: cD.ffGameUrlId,
          name: cD.ffGameName
        })
      }
    }
    const ID = "\0";

    function uD(DD) {
      return DD.split(ID).map(((DD, ED) => ED % 2 === 1 ? {
        ffSlotName: DD
      } : {
        ffText: DD
      }))
    }

    function yD(DD, ED) {
      return uD(DD(ED.key, {
        ...ED.values,
        player: `${ID}player${ID}`,
        game: `${ID}game${ID}`,
        games: `${ID}games${ID}`,
        more: `${ID}more${ID}`
      })).flatMap((aD => {
        return "ffText" in aD ? [aD] : "games" === aD.ffSlotName ? function(DD, ED) {
          return ED.flatMap(((ED, aD) => {
            const cD = 0 === aD ? [] : [{
              ffText: DD("friendsFeed:listSeparator")
            }];
            if (null === ED.time) return [...cD, {
              ffGame: ED.game
            }];
            const mD = uD(DD("friendsFeed:gameFor", {
              game: `${ID}game${ID}`,
              time: ED.time
            })).map((DD => "ffText" in DD ? DD : {
              ffGame: ED.game
            }));
            return [...cD, ...mD]
          }))
        }(DD, null !== (cD = ED.games) && void 0 !== cD ? cD : []) : [{
          ffSlot: aD.ffSlotName
        }];
        var cD
      })).filter((DD => !("ffText" in DD) || "" !== DD.ffText))
    }

    function SD(DD) {
      const ED = new Date(DD);
      return ED.setHours(0, 0, 0, 0), ED.getTime()
    }

    function CD(DD) {
      const ED = DD.ffPlayed;
      return "ffGame" in ED || null !== ED.ffSchematicId ? "ffGame" in ED ? `g${ED.ffGame}` : `c${ED.ffSchematicId}` : null
    }

    function FD(DD) {
      switch (DD.ffKind) {
        case "played":
          return `${DD.ffPlayer}|played|${SD(DD.ffAt)}`;
        case "achievements":
          return `${DD.ffPlayer}|achievements|${SD(DD.ffAt)}`;
        default:
          return null
      }
    }

    function jD(DD, ED) {
      var aD, cD;
      return (null !== (aD = ED.ffMinutes) && void 0 !== aD ? aD : -1) - (null !== (cD = DD.ffMinutes) && void 0 !== cD ? cD : -1) || ED.ffAt - DD.ffAt
    }

    function VD(DD, ED) {
      if ("played" === DD.ffKind && "played" === ED.ffKind) {
        const {
          ffPlays: aD,
          ...cD
        } = DD, mD = function(DD, ED) {
          const aD = CD(ED),
            cD = null === aD ? -1 : DD.findIndex((DD => CD(DD) === aD));
          if (-1 === cD) return [...DD, ED];
          const mD = DD[cD],
            kD = null === mD.ffMinutes || null === ED.ffMinutes ? null : mD.ffMinutes + ED.ffMinutes;
          return DD.map(((DD, aD) => aD === cD ? {
            ...mD,
            ffAt: Math.max(mD.ffAt, ED.ffAt),
            ffMinutes: kD
          } : DD))
        }(null !== aD && void 0 !== aD ? aD : [cD], ED), kD = Math.max(DD.ffAt, ED.ffAt);
        if (1 === mD.length) return {
          ...mD[0],
          ffAt: kD
        };
        const TD = [...mD].sort(jD);
        return {
          ...TD[0],
          ffAt: kD,
          ffPlays: TD
        }
      }
      if ("achievements" === DD.ffKind && "achievements" === ED.ffKind) {
        const aD = Array.from(new Set([...DD.ffKeys, ...ED.ffKeys])).slice(0, cD.e);
        return {
          ...DD,
          ffAt: Math.max(DD.ffAt, ED.ffAt),
          ffKeys: aD,
          ffCount: DD.ffCount + ED.ffCount
        }
      }
      return DD
    }

    function eD(DD) {
      const ED = [],
        aD = new Map;
      for (const cD of function(DD) {
          return DD.map((DD => {
            if ("streakMilestone" !== DD.ffKind && "streakLost" !== DD.ffKind || DD.ffAt % mD.g !== mD.g - 1) return DD;
            const ED = new Date(DD.ffAt),
              aD = new Date(ED.getUTCFullYear(), ED.getUTCMonth(), ED.getUTCDate(), 12).getTime();
            return {
              ...DD,
              ffAt: Math.min(DD.ffAt, aD)
            }
          })).sort(((DD, ED) => ED.ffAt - DD.ffAt))
        }(DD)) {
        const DD = FD(cD),
          mD = null === DD ? void 0 : aD.get(DD);
        void 0 === mD ? (null !== DD && aD.set(DD, ED.length), ED.push(cD)) : ED[mD] = VD(ED[mD], cD)
      }
      return ED
    }

    function bD(DD) {
      const ED = [];
      for (const aD of DD) {
        const DD = SD(aD.ffAt),
          cD = ED[ED.length - 1];
        (null === cD || void 0 === cD ? void 0 : cD.dayStart) === DD ? cD.entries.push(aD) : ED.push({
          dayStart: DD,
          entries: [aD]
        })
      }
      return ED
    }

    function WD(DD, ED, aD, cD) {
      const mD = SD(cD);
      if (aD >= mD) return DD("friendsFeed:today");
      const kD = new Date(mD);
      return kD.setDate(kD.getDate() - 1), aD >= kD.getTime() ? DD("friendsFeed:yesterday") : new Date(aD).toLocaleDateString(ED, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);