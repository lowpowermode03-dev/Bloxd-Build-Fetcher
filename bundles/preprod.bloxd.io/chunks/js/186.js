export const id = 186;
export const ids = [186];
export const modules = {
  44387: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      FeedRowAchievements: () => LZ,
      FriendsFeedList: () => iZ,
      default: () => EZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(167),
      yZ = QZ(757),
      rZ = QZ(4783),
      NZ = QZ(2003),
      gZ = QZ(1509),
      IZ = QZ(5594),
      CZ = QZ(1581),
      KZ = QZ(4500),
      vZ = QZ(3012),
      uZ = QZ(1970),
      qZ = QZ(1829),
      zZ = QZ(1415),
      hZ = QZ(10581),
      oZ = QZ(3146);
    var nZ = QZ(8062),
      JZ = QZ(1395);
    const cZ = 5,
      bZ = 10,
      AZ = (0, rZ.b)() ? () => Promise.all([QZ.e(316), QZ.e(315)]).then((() => QZ(55893))) : null;

    function WZ(ZZ, fZ) {
      return "achievements" === ZZ.ffKind && fZ ? ZZ.ffKeys.filter((ZZ => null !== fZ.getFriendsFeedAchievementTitle(ZZ))) : []
    }

    function SZ(ZZ) {
      let {
        entry: fZ,
        achievements: QZ,
        listed: aZ
      } = ZZ;
      const sZ = aZ ? void 0 : WZ(fZ, QZ)[0],
        GZ = void 0 !== sZ && !0 === (null === QZ || void 0 === QZ ? void 0 : QZ.hasFriendsFeedAchievementIcon(sZ)) ? sZ : void 0;
      if (void 0 !== GZ && QZ) return (0, JZ.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, JZ.jsx)(QZ.FriendsFeedAchievementIcon, {
          achievementKey: GZ
        })
      });
      const pZ = "played" === fZ.ffKind && null !== fZ.ffMinutes ? "stopwatch" : hZ.g[fZ.ffKind];
      return (0, JZ.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${fZ.ffKind}`,
        children: (0, JZ.jsx)(qZ.d, {
          name: pZ
        })
      })
    }

    function LZ(ZZ) {
      let {
        entry: fZ,
        achievements: QZ,
        beyondNamed: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, gZ.J)(), [pZ, yZ] = (0, aZ.useState)(!1), rZ = (0, aZ.useRef)(null), NZ = WZ(fZ, QZ);
      if ((0, aZ.useEffect)((() => {
          var ZZ;
          pZ && (null === (ZZ = rZ.current) || void 0 === ZZ || ZZ.focus())
        }), [pZ]), "achievements" !== fZ.ffKind || !QZ || 0 === NZ.length) return null;
      if (1 === NZ.length) return (0, JZ.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: QZ.getFriendsFeedAchievementDescription(NZ[0])
      });
      const IZ = sZ ? NZ.slice(1) : NZ,
        CZ = NZ.length - IZ.length,
        KZ = sZ ? 1 / 0 : hZ.e,
        {
          listed: vZ,
          more: uZ,
          canOpen: zZ
        } = (0, hZ.p)(IZ, fZ.ffCount - CZ, pZ, KZ);
      return (0, JZ.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [vZ.map(((ZZ, fZ) => {
          const aZ = pZ && fZ === KZ;
          return (0, JZ.jsxs)("li", {
            ref: aZ ? rZ : void 0,
            tabIndex: aZ ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [QZ.hasFriendsFeedAchievementIcon(ZZ) ? (0, JZ.jsx)(QZ.FriendsFeedAchievementIcon, {
              achievementKey: ZZ
            }) : (0, JZ.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, JZ.jsx)(qZ.d, {
                name: hZ.g.achievements
              })
            }), (0, JZ.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, JZ.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: QZ.getFriendsFeedAchievementTitle(ZZ)
              }), (0, JZ.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: QZ.getFriendsFeedAchievementDescription(ZZ)
              })]
            })]
          }, ZZ)
        })), uZ > 0 && (0, JZ.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: zZ ? (0, JZ.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              yZ(!0)
            },
            children: GZ("friendsFeed:andMore", {
              count: uZ
            })
          }) : GZ("friendsFeed:andMore", {
            count: uZ
          })
        })]
      })
    }
    const eZ = (0, aZ.memo)((function(ZZ) {
      let {
        entry: fZ,
        player: QZ,
        isYou: sZ,
        names: GZ,
        nowMs: yZ,
        achievements: rZ,
        expanded: NZ
      } = ZZ;
      const {
        t: IZ,
        selectedLanguage: CZ
      } = (0, gZ.J)(), KZ = WZ(fZ, rZ).length, vZ = NZ && KZ >= 2, [uZ, qZ] = (0, aZ.useState)(!1), zZ = !vZ && KZ >= 2, oZ = (0, hZ.l)(IZ, fZ, sZ, vZ ? function(ZZ) {
        return {
          ...ZZ,
          achievementTitle: () => null
        }
      }(GZ) : GZ), nZ = "homePage:profileTimeAgo", cZ = "streakMilestone" === fZ.ffKind || "streakLost" === fZ.ffKind ? null : IZ(nZ, {
        time: (0, pZ.W)((0, gZ.r)(CZ.code, nZ), fZ.ffAt, yZ)
      });
      return (0, JZ.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, JZ.jsx)(MZ, {
          player: QZ,
          isYou: sZ
        }), (0, JZ.jsx)(SZ, {
          entry: fZ,
          achievements: rZ,
          listed: vZ
        }), (0, JZ.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, hZ.y)(IZ, oZ).map(((ZZ, fZ) => {
            if ("ffText" in ZZ) return (0, JZ.jsx)("span", {
              children: ZZ.ffText
            }, fZ);
            if ("ffGame" in ZZ) return (0, JZ.jsx)(dZ, {
              game: ZZ.ffGame
            }, fZ);
            if ("more" === ZZ.ffSlot) {
              const ZZ = IZ("friendsFeed:achievementMore", {
                count: oZ.values.count
              });
              return zZ ? (0, JZ.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": uZ,
                onClick: () => {
                  qZ((ZZ => !ZZ))
                },
                children: ZZ
              }, fZ) : (0, JZ.jsx)("span", {
                children: ZZ
              }, fZ)
            }
            return "player" === ZZ.ffSlot ? (0, JZ.jsx)(XZ, {
              player: QZ,
              isYou: sZ
            }, fZ) : (0, JZ.jsx)(dZ, {
              game: oZ.game
            }, fZ)
          }))
        }), null !== cZ && (0, JZ.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: cZ
        }), (NZ || zZ && uZ) && (0, JZ.jsx)(LZ, {
          entry: fZ,
          achievements: rZ,
          beyondNamed: !NZ
        })]
      })
    }));

    function MZ(ZZ) {
      var fZ;
      let {
        player: QZ,
        isYou: aZ
      } = ZZ;
      const sZ = (0, JZ.jsx)(KZ.d, {
        cosmetics: null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.ffCosmetics) && void 0 !== fZ ? fZ : {}
      });
      return aZ || !QZ ? (0, JZ.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: sZ
      }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, yZ.i)({
          urlId: QZ.ffUrlId,
          name: QZ.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: sZ
      })
    }

    function XZ(ZZ) {
      let {
        player: fZ,
        isYou: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, gZ.J)();
      return QZ || !fZ ? (0, JZ.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: QZ ? aZ("friendsFeed:you") : "?"
      }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, yZ.i)({
          urlId: fZ.ffUrlId,
          name: fZ.ffName
        }),
        children: fZ.ffName
      })
    }

    function dZ(ZZ) {
      let {
        game: fZ
      } = ZZ;
      return fZ ? null === fZ.path ? (0, JZ.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: fZ.name
      }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: fZ.path,
        children: fZ.name
      }) : null
    }

    function EZ(ZZ) {
      let {
        feed: fZ
      } = ZZ;
      return 0 === fZ.entries.length ? null : (0, JZ.jsx)(tZ, {
        feed: fZ
      })
    }

    function tZ(ZZ) {
      let {
        feed: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, gZ.J)(), [sZ, GZ] = (0, aZ.useState)(cZ), pZ = (0, aZ.useMemo)((() => (0, hZ.w)(fZ.entries)), [fZ]), yZ = sZ >= pZ.length;
      return (0, JZ.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, JZ.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: QZ(fZ.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, JZ.jsx)(iZ, {
          feed: fZ,
          entries: pZ.slice(0, fZ.isOwn ? cZ : sZ),
          expanded: !1
        }), pZ.length > cZ && (fZ.isOwn ? (0, JZ.jsx)(uZ.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: nZ.d,
          children: QZ("friendsFeed:seeAll")
        }) : (0, JZ.jsx)(vZ.b, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            GZ((ZZ => yZ ? cZ : ZZ + bZ))
          },
          children: QZ(yZ ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function iZ(ZZ) {
      let {
        feed: fZ,
        entries: QZ,
        expanded: sZ
      } = ZZ;
      const {
        t: pZ,
        selectedLanguage: yZ
      } = (0, gZ.J)(), rZ = function() {
        const [ZZ, fZ] = (0, aZ.useState)(null);
        return (0, aZ.useEffect)((() => {
          let ZZ = !1;
          return null === AZ || void 0 === AZ || AZ().then((QZ => {
            ZZ || fZ(QZ)
          })).catch((ZZ => {
            console.error("Failed to load achievement titles", ZZ)
          })), () => {
            ZZ = !0
          }
        }), []), ZZ
      }(), KZ = fZ.fetchedAt, vZ = (0, aZ.useMemo)((() => ({
        bloxdGame: ZZ => function(ZZ, fZ) {
          const QZ = (0, oZ.n)(fZ),
            aZ = (0, oZ.c)(ZZ, QZ);
          return null === aZ ? null : {
            name: aZ,
            path: "classic_worlds" === QZ ? null : (0, NZ.x)(QZ)
          }
        }(pZ, ZZ),
        customGamePath: NZ.j,
        achievementTitle: ZZ => {
          var fZ;
          return null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.getFriendsFeedAchievementTitle(ZZ)) && void 0 !== fZ ? fZ : null
        },
        formatMinutes: IZ.b
      })), [yZ.code, rZ]), uZ = fZ.viewerName.toLowerCase(), qZ = (0, hZ.t)(QZ), nZ = (0, gZ.r)(yZ.code, "friendsFeed:today"), cZ = (0, zZ.s)();
      return (0, JZ.jsx)(CZ.d, {
        level: 2,
        surface: "panel",
        className: GZ()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: cZ
        }),
        children: qZ.map((ZZ => (0, JZ.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, JZ.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, hZ.k)(pZ, nZ, ZZ.dayStart, KZ)
          }), (0, JZ.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: ZZ.entries.map(((ZZ, QZ) => {
              const aZ = fZ.players[ZZ.ffPlayer];
              return (0, JZ.jsx)(eZ, {
                entry: ZZ,
                player: aZ,
                isYou: (null === aZ || void 0 === aZ ? void 0 : aZ.ffName.toLowerCase()) === uZ,
                names: vZ,
                nowMs: KZ,
                achievements: rZ,
                expanded: sZ
              }, `${ZZ.ffKind}|${ZZ.ffPlayer}|${ZZ.ffAt}|${QZ}`)
            }))
          })]
        }, ZZ.dayStart)))
      })
    }
  },
  10581: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      g: () => GZ,
      k: () => nZ,
      l: () => rZ,
      p: () => yZ,
      t: () => oZ,
      w: () => hZ,
      y: () => CZ
    });
    var aZ = QZ(10586),
      sZ = QZ(167);
    const GZ = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      pZ = 3;

    function yZ(ZZ, fZ, QZ, aZ) {
      const sZ = QZ ? ZZ : ZZ.slice(0, aZ);
      return {
        listed: sZ,
        more: Math.max(0, fZ - sZ.length),
        canOpen: sZ.length < ZZ.length
      }
    }

    function rZ(ZZ, fZ, QZ, aZ) {
      switch (fZ.ffKind) {
        case "published": {
          const ZZ = aZ.customGamePath({
            schematicId: fZ.ffSchematicId,
            urlId: fZ.ffGameUrlId,
            name: fZ.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: fZ.ffGameName,
              path: ZZ
            }
          }
        }
        case "achievements": {
          const ZZ = fZ.ffKeys.map(aZ.achievementTitle).find((ZZ => null !== ZZ));
          if (ZZ) {
            const QZ = fZ.ffCount - 1;
            return QZ > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: ZZ,
                count: QZ
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: ZZ
              },
              game: null
            }
          }
          return 1 === fZ.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: fZ.ffCount
            },
            game: null
          }
        }
        case "played": {
          var sZ;
          const QZ = function(ZZ) {
            const fZ = [];
            for (const QZ of ZZ) {
              const ZZ = null === QZ.game.path ? fZ.find((ZZ => null === ZZ.game.path && ZZ.game.name === QZ.game.name)) : void 0;
              ZZ ? ZZ.minutes = null === ZZ.minutes || null === QZ.minutes ? null : ZZ.minutes + QZ.minutes : fZ.push({
                ...QZ
              })
            }
            return fZ.sort(((ZZ, fZ) => {
              var QZ, aZ;
              return (null !== (QZ = fZ.minutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.minutes) && void 0 !== aZ ? aZ : -1)
            }))
          }((null !== (sZ = fZ.ffPlays) && void 0 !== sZ ? sZ : [fZ]).map((fZ => ({
            game: NZ(ZZ, fZ, aZ),
            minutes: fZ.ffMinutes
          }))));
          if (QZ.length >= 2) {
            const ZZ = QZ.map((ZZ => {
              let {
                game: fZ,
                minutes: QZ
              } = ZZ;
              return {
                game: fZ,
                time: null === QZ ? null : aZ.formatMinutes(QZ)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: ZZ
            }
          }
          const {
            game: GZ,
            minutes: pZ
          } = QZ[0];
          return null === pZ ? {
            key: "friendsFeed:played",
            values: {},
            game: GZ
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: aZ.formatMinutes(pZ)
            },
            game: GZ
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: fZ.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: QZ ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: fZ.ffDays
            }, game: null
          }
      }
    }

    function NZ(ZZ, fZ, QZ) {
      const aZ = fZ.ffPlayed;
      var sZ;
      return "ffGame" in aZ ? null !== (sZ = QZ.bloxdGame(aZ.ffGame)) && void 0 !== sZ ? sZ : {
        name: ZZ("friendsFeed:aGame"),
        path: null
      } : null === aZ.ffGameName || null === aZ.ffSchematicId ? {
        name: ZZ("friendsFeed:aWorld"),
        path: null
      } : {
        name: aZ.ffGameName,
        path: QZ.customGamePath({
          schematicId: aZ.ffSchematicId,
          urlId: aZ.ffGameUrlId,
          name: aZ.ffGameName
        })
      }
    }
    const gZ = "\0";

    function IZ(ZZ) {
      return ZZ.split(gZ).map(((ZZ, fZ) => fZ % 2 === 1 ? {
        ffSlotName: ZZ
      } : {
        ffText: ZZ
      }))
    }

    function CZ(ZZ, fZ) {
      return IZ(ZZ(fZ.key, {
        ...fZ.values,
        player: `${gZ}player${gZ}`,
        game: `${gZ}game${gZ}`,
        games: `${gZ}games${gZ}`,
        more: `${gZ}more${gZ}`
      })).flatMap((QZ => {
        return "ffText" in QZ ? [QZ] : "games" === QZ.ffSlotName ? function(ZZ, fZ) {
          return fZ.flatMap(((fZ, QZ) => {
            const aZ = 0 === QZ ? [] : [{
              ffText: ZZ("friendsFeed:listSeparator")
            }];
            if (null === fZ.time) return [...aZ, {
              ffGame: fZ.game
            }];
            const sZ = IZ(ZZ("friendsFeed:gameFor", {
              game: `${gZ}game${gZ}`,
              time: fZ.time
            })).map((ZZ => "ffText" in ZZ ? ZZ : {
              ffGame: fZ.game
            }));
            return [...aZ, ...sZ]
          }))
        }(ZZ, null !== (aZ = fZ.games) && void 0 !== aZ ? aZ : []) : [{
          ffSlot: QZ.ffSlotName
        }];
        var aZ
      })).filter((ZZ => !("ffText" in ZZ) || "" !== ZZ.ffText))
    }

    function KZ(ZZ) {
      const fZ = new Date(ZZ);
      return fZ.setHours(0, 0, 0, 0), fZ.getTime()
    }

    function vZ(ZZ) {
      const fZ = ZZ.ffPlayed;
      return "ffGame" in fZ || null !== fZ.ffSchematicId ? "ffGame" in fZ ? `g${fZ.ffGame}` : `c${fZ.ffSchematicId}` : null
    }

    function uZ(ZZ) {
      switch (ZZ.ffKind) {
        case "played":
          return `${ZZ.ffPlayer}|played|${KZ(ZZ.ffAt)}`;
        case "achievements":
          return `${ZZ.ffPlayer}|achievements|${KZ(ZZ.ffAt)}`;
        default:
          return null
      }
    }

    function qZ(ZZ, fZ) {
      var QZ, aZ;
      return (null !== (QZ = fZ.ffMinutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.ffMinutes) && void 0 !== aZ ? aZ : -1) || fZ.ffAt - ZZ.ffAt
    }

    function zZ(ZZ, fZ) {
      if ("played" === ZZ.ffKind && "played" === fZ.ffKind) {
        const {
          ffPlays: QZ,
          ...aZ
        } = ZZ, sZ = function(ZZ, fZ) {
          const QZ = vZ(fZ),
            aZ = null === QZ ? -1 : ZZ.findIndex((ZZ => vZ(ZZ) === QZ));
          if (-1 === aZ) return [...ZZ, fZ];
          const sZ = ZZ[aZ],
            GZ = null === sZ.ffMinutes || null === fZ.ffMinutes ? null : sZ.ffMinutes + fZ.ffMinutes;
          return ZZ.map(((ZZ, QZ) => QZ === aZ ? {
            ...sZ,
            ffAt: Math.max(sZ.ffAt, fZ.ffAt),
            ffMinutes: GZ
          } : ZZ))
        }(null !== QZ && void 0 !== QZ ? QZ : [aZ], fZ), GZ = Math.max(ZZ.ffAt, fZ.ffAt);
        if (1 === sZ.length) return {
          ...sZ[0],
          ffAt: GZ
        };
        const pZ = [...sZ].sort(qZ);
        return {
          ...pZ[0],
          ffAt: GZ,
          ffPlays: pZ
        }
      }
      if ("achievements" === ZZ.ffKind && "achievements" === fZ.ffKind) {
        const QZ = Array.from(new Set([...ZZ.ffKeys, ...fZ.ffKeys])).slice(0, aZ.d);
        return {
          ...ZZ,
          ffAt: Math.max(ZZ.ffAt, fZ.ffAt),
          ffKeys: QZ,
          ffCount: ZZ.ffCount + fZ.ffCount
        }
      }
      return ZZ
    }

    function hZ(ZZ) {
      const fZ = [],
        QZ = new Map;
      for (const aZ of function(ZZ) {
          return ZZ.map((ZZ => {
            if ("streakMilestone" !== ZZ.ffKind && "streakLost" !== ZZ.ffKind || ZZ.ffAt % sZ.e !== sZ.e - 1) return ZZ;
            const fZ = new Date(ZZ.ffAt),
              QZ = new Date(fZ.getUTCFullYear(), fZ.getUTCMonth(), fZ.getUTCDate(), 12).getTime();
            return {
              ...ZZ,
              ffAt: Math.min(ZZ.ffAt, QZ)
            }
          })).sort(((ZZ, fZ) => fZ.ffAt - ZZ.ffAt))
        }(ZZ)) {
        const ZZ = uZ(aZ),
          sZ = null === ZZ ? void 0 : QZ.get(ZZ);
        void 0 === sZ ? (null !== ZZ && QZ.set(ZZ, fZ.length), fZ.push(aZ)) : fZ[sZ] = zZ(fZ[sZ], aZ)
      }
      return fZ
    }

    function oZ(ZZ) {
      const fZ = [];
      for (const QZ of ZZ) {
        const ZZ = KZ(QZ.ffAt),
          aZ = fZ[fZ.length - 1];
        (null === aZ || void 0 === aZ ? void 0 : aZ.dayStart) === ZZ ? aZ.entries.push(QZ) : fZ.push({
          dayStart: ZZ,
          entries: [QZ]
        })
      }
      return fZ
    }

    function nZ(ZZ, fZ, QZ, aZ) {
      const sZ = KZ(aZ);
      if (QZ >= sZ) return ZZ("friendsFeed:today");
      const GZ = new Date(sZ);
      return GZ.setDate(GZ.getDate() - 1), QZ >= GZ.getTime() ? ZZ("friendsFeed:yesterday") : new Date(QZ).toLocaleDateString(fZ, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);