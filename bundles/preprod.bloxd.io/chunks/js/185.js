export const id = 185;
export const ids = [185];
export const modules = {
  43859: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      FeedRowAchievements: () => pV,
      FriendsFeedList: () => JV,
      default: () => CV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(169),
      KV = FV(797),
      yV = FV(4503),
      IV = FV(2076),
      dV = FV(1565),
      XV = FV(5171),
      MV = FV(1649),
      LV = FV(4254),
      jV = FV(2991),
      RV = FV(2043),
      eV = FV(1897),
      gV = FV(1463),
      YV = FV(10137),
      wV = FV(3122);
    var oV = FV(7636),
      OV = FV(1444);
    const tV = 5,
      qV = 10,
      AV = (0, yV.d)() ? () => Promise.all([FV.e(313), FV.e(312)]).then((() => FV(55202))) : null;

    function TV(VV, GV) {
      return "achievements" === VV.ffKind && GV ? VV.ffKeys.filter((VV => null !== GV.getFriendsFeedAchievementTitle(VV))) : []
    }

    function cV(VV) {
      let {
        entry: GV,
        achievements: FV,
        listed: kV
      } = VV;
      const iV = kV ? void 0 : TV(GV, FV)[0],
        lV = void 0 !== iV && !0 === (null === FV || void 0 === FV ? void 0 : FV.hasFriendsFeedAchievementIcon(iV)) ? iV : void 0;
      if (void 0 !== lV && FV) return (0, OV.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, OV.jsx)(FV.FriendsFeedAchievementIcon, {
          achievementKey: lV
        })
      });
      const fV = "played" === GV.ffKind && null !== GV.ffMinutes ? "stopwatch" : YV.f[GV.ffKind];
      return (0, OV.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${GV.ffKind}`,
        children: (0, OV.jsx)(eV.e, {
          name: fV
        })
      })
    }

    function pV(VV) {
      let {
        entry: GV,
        achievements: FV,
        beyondNamed: iV
      } = VV;
      const {
        t: lV
      } = (0, dV.D)(), [fV, KV] = (0, kV.useState)(!1), yV = (0, kV.useRef)(null), IV = TV(GV, FV);
      if ((0, kV.useEffect)((() => {
          var VV;
          fV && (null === (VV = yV.current) || void 0 === VV || VV.focus())
        }), [fV]), "achievements" !== GV.ffKind || !FV || 0 === IV.length) return null;
      if (1 === IV.length) return (0, OV.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: FV.getFriendsFeedAchievementDescription(IV[0])
      });
      const XV = iV ? IV.slice(1) : IV,
        MV = IV.length - XV.length,
        LV = iV ? 1 / 0 : YV.b,
        {
          listed: jV,
          more: RV,
          canOpen: gV
        } = (0, YV.p)(XV, GV.ffCount - MV, fV, LV);
      return (0, OV.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [jV.map(((VV, GV) => {
          const kV = fV && GV === LV;
          return (0, OV.jsxs)("li", {
            ref: kV ? yV : void 0,
            tabIndex: kV ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [FV.hasFriendsFeedAchievementIcon(VV) ? (0, OV.jsx)(FV.FriendsFeedAchievementIcon, {
              achievementKey: VV
            }) : (0, OV.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, OV.jsx)(eV.e, {
                name: YV.f.achievements
              })
            }), (0, OV.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, OV.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: FV.getFriendsFeedAchievementTitle(VV)
              }), (0, OV.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: FV.getFriendsFeedAchievementDescription(VV)
              })]
            })]
          }, VV)
        })), RV > 0 && (0, OV.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: gV ? (0, OV.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              KV(!0)
            },
            children: lV("friendsFeed:andMore", {
              count: RV
            })
          }) : lV("friendsFeed:andMore", {
            count: RV
          })
        })]
      })
    }
    const aV = (0, kV.memo)((function(VV) {
      let {
        entry: GV,
        player: FV,
        isYou: iV,
        names: lV,
        nowMs: KV,
        achievements: yV,
        expanded: IV
      } = VV;
      const {
        t: XV,
        selectedLanguage: MV
      } = (0, dV.D)(), LV = TV(GV, yV).length, jV = IV && LV >= 2, [RV, eV] = (0, kV.useState)(!1), gV = !jV && LV >= 2, wV = (0, YV.n)(XV, GV, iV, jV ? function(VV) {
        return {
          ...VV,
          achievementTitle: () => null
        }
      }(lV) : lV), oV = "homePage:profileTimeAgo", tV = "streakMilestone" === GV.ffKind || "streakLost" === GV.ffKind ? null : XV(oV, {
        time: (0, fV.R)((0, dV.p)(MV.code, oV), GV.ffAt, KV)
      });
      return (0, OV.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, OV.jsx)(BV, {
          player: FV,
          isYou: iV
        }), (0, OV.jsx)(cV, {
          entry: GV,
          achievements: yV,
          listed: jV
        }), (0, OV.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, YV.y)(XV, wV).map(((VV, GV) => {
            if ("ffText" in VV) return (0, OV.jsx)("span", {
              children: VV.ffText
            }, GV);
            if ("ffGame" in VV) return (0, OV.jsx)(DV, {
              game: VV.ffGame
            }, GV);
            if ("more" === VV.ffSlot) {
              const VV = XV("friendsFeed:achievementMore", {
                count: wV.values.count
              });
              return gV ? (0, OV.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": RV,
                onClick: () => {
                  eV((VV => !VV))
                },
                children: VV
              }, GV) : (0, OV.jsx)("span", {
                children: VV
              }, GV)
            }
            return "player" === VV.ffSlot ? (0, OV.jsx)(mV, {
              player: FV,
              isYou: iV
            }, GV) : (0, OV.jsx)(DV, {
              game: wV.game
            }, GV)
          }))
        }), null !== tV && (0, OV.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: tV
        }), (IV || gV && RV) && (0, OV.jsx)(pV, {
          entry: GV,
          achievements: yV,
          beyondNamed: !IV
        })]
      })
    }));

    function BV(VV) {
      var GV;
      let {
        player: FV,
        isYou: kV
      } = VV;
      const iV = (0, OV.jsx)(LV.d, {
        cosmetics: null !== (GV = null === FV || void 0 === FV ? void 0 : FV.ffCosmetics) && void 0 !== GV ? GV : {}
      });
      return kV || !FV ? (0, OV.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: iV
      }) : (0, OV.jsx)(RV.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, KV.h)({
          urlId: FV.ffUrlId,
          name: FV.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: iV
      })
    }

    function mV(VV) {
      let {
        player: GV,
        isYou: FV
      } = VV;
      const {
        t: kV
      } = (0, dV.D)();
      return FV || !GV ? (0, OV.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: FV ? kV("friendsFeed:you") : "?"
      }) : (0, OV.jsx)(RV.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, KV.h)({
          urlId: GV.ffUrlId,
          name: GV.ffName
        }),
        children: GV.ffName
      })
    }

    function DV(VV) {
      let {
        game: GV
      } = VV;
      return GV ? null === GV.path ? (0, OV.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: GV.name
      }) : (0, OV.jsx)(RV.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: GV.path,
        children: GV.name
      }) : null
    }

    function CV(VV) {
      let {
        feed: GV
      } = VV;
      return 0 === GV.entries.length ? null : (0, OV.jsx)(UV, {
        feed: GV
      })
    }

    function UV(VV) {
      let {
        feed: GV
      } = VV;
      const {
        t: FV
      } = (0, dV.D)(), [iV, lV] = (0, kV.useState)(tV), fV = (0, kV.useMemo)((() => (0, YV.u)(GV.entries)), [GV]), KV = iV >= fV.length;
      return (0, OV.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, OV.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: FV(GV.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, OV.jsx)(JV, {
          feed: GV,
          entries: fV.slice(0, GV.isOwn ? tV : iV),
          expanded: !1
        }), fV.length > tV && (GV.isOwn ? (0, OV.jsx)(RV.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: oV.b,
          children: FV("friendsFeed:seeAll")
        }) : (0, OV.jsx)(jV.c, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            lV((VV => KV ? tV : VV + qV))
          },
          children: FV(KV ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function JV(VV) {
      let {
        feed: GV,
        entries: FV,
        expanded: iV
      } = VV;
      const {
        t: fV,
        selectedLanguage: KV
      } = (0, dV.D)(), yV = function() {
        const [VV, GV] = (0, kV.useState)(null);
        return (0, kV.useEffect)((() => {
          let VV = !1;
          return null === AV || void 0 === AV || AV().then((FV => {
            VV || GV(FV)
          })).catch((VV => {
            console.error("Failed to load achievement titles", VV)
          })), () => {
            VV = !0
          }
        }), []), VV
      }(), LV = GV.fetchedAt, jV = (0, kV.useMemo)((() => ({
        bloxdGame: VV => function(VV, GV) {
          const FV = (0, wV.t)(GV),
            kV = (0, wV.d)(VV, FV);
          return null === kV ? null : {
            name: kV,
            path: "classic_worlds" === FV ? null : (0, IV.x)(FV)
          }
        }(fV, VV),
        customGamePath: IV.i,
        achievementTitle: VV => {
          var GV;
          return null !== (GV = null === yV || void 0 === yV ? void 0 : yV.getFriendsFeedAchievementTitle(VV)) && void 0 !== GV ? GV : null
        },
        formatMinutes: XV.c
      })), [KV.code, yV]), RV = GV.viewerName.toLowerCase(), eV = (0, YV.r)(FV), oV = (0, dV.p)(KV.code, "friendsFeed:today"), tV = (0, gV.y)();
      return (0, OV.jsx)(MV.e, {
        level: 2,
        surface: "panel",
        className: lV()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: tV
        }),
        children: eV.map((VV => (0, OV.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, OV.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, YV.j)(fV, oV, VV.dayStart, LV)
          }), (0, OV.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: VV.entries.map(((VV, FV) => {
              const kV = GV.players[VV.ffPlayer];
              return (0, OV.jsx)(aV, {
                entry: VV,
                player: kV,
                isYou: (null === kV || void 0 === kV ? void 0 : kV.ffName.toLowerCase()) === RV,
                names: jV,
                nowMs: LV,
                achievements: yV,
                expanded: iV
              }, `${VV.ffKind}|${VV.ffPlayer}|${VV.ffAt}|${FV}`)
            }))
          })]
        }, VV.dayStart)))
      })
    }
  },
  10137: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      f: () => lV,
      j: () => oV,
      n: () => yV,
      p: () => KV,
      r: () => wV,
      u: () => YV,
      y: () => MV
    });
    var kV = FV(10145),
      iV = FV(169);
    const lV = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      fV = 3;

    function KV(VV, GV, FV, kV) {
      const iV = FV ? VV : VV.slice(0, kV);
      return {
        listed: iV,
        more: Math.max(0, GV - iV.length),
        canOpen: iV.length < VV.length
      }
    }

    function yV(VV, GV, FV, kV) {
      switch (GV.ffKind) {
        case "published": {
          const VV = kV.customGamePath({
            schematicId: GV.ffSchematicId,
            urlId: GV.ffGameUrlId,
            name: GV.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: GV.ffGameName,
              path: VV
            }
          }
        }
        case "achievements": {
          const VV = GV.ffKeys.map(kV.achievementTitle).find((VV => null !== VV));
          if (VV) {
            const FV = GV.ffCount - 1;
            return FV > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: VV,
                count: FV
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: VV
              },
              game: null
            }
          }
          return 1 === GV.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: GV.ffCount
            },
            game: null
          }
        }
        case "played": {
          var iV;
          const FV = function(VV) {
            const GV = [];
            for (const FV of VV) {
              const VV = null === FV.game.path ? GV.find((VV => null === VV.game.path && VV.game.name === FV.game.name)) : void 0;
              VV ? VV.minutes = null === VV.minutes || null === FV.minutes ? null : VV.minutes + FV.minutes : GV.push({
                ...FV
              })
            }
            return GV.sort(((VV, GV) => {
              var FV, kV;
              return (null !== (FV = GV.minutes) && void 0 !== FV ? FV : -1) - (null !== (kV = VV.minutes) && void 0 !== kV ? kV : -1)
            }))
          }((null !== (iV = GV.ffPlays) && void 0 !== iV ? iV : [GV]).map((GV => ({
            game: IV(VV, GV, kV),
            minutes: GV.ffMinutes
          }))));
          if (FV.length >= 2) {
            const VV = FV.map((VV => {
              let {
                game: GV,
                minutes: FV
              } = VV;
              return {
                game: GV,
                time: null === FV ? null : kV.formatMinutes(FV)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: VV
            }
          }
          const {
            game: lV,
            minutes: fV
          } = FV[0];
          return null === fV ? {
            key: "friendsFeed:played",
            values: {},
            game: lV
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: kV.formatMinutes(fV)
            },
            game: lV
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: GV.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: FV ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: GV.ffDays
            }, game: null
          }
      }
    }

    function IV(VV, GV, FV) {
      const kV = GV.ffPlayed;
      var iV;
      return "ffGame" in kV ? null !== (iV = FV.bloxdGame(kV.ffGame)) && void 0 !== iV ? iV : {
        name: VV("friendsFeed:aGame"),
        path: null
      } : null === kV.ffGameName || null === kV.ffSchematicId ? {
        name: VV("friendsFeed:aWorld"),
        path: null
      } : {
        name: kV.ffGameName,
        path: FV.customGamePath({
          schematicId: kV.ffSchematicId,
          urlId: kV.ffGameUrlId,
          name: kV.ffGameName
        })
      }
    }
    const dV = "\0";

    function XV(VV) {
      return VV.split(dV).map(((VV, GV) => GV % 2 === 1 ? {
        ffSlotName: VV
      } : {
        ffText: VV
      }))
    }

    function MV(VV, GV) {
      return XV(VV(GV.key, {
        ...GV.values,
        player: `${dV}player${dV}`,
        game: `${dV}game${dV}`,
        games: `${dV}games${dV}`,
        more: `${dV}more${dV}`
      })).flatMap((FV => {
        return "ffText" in FV ? [FV] : "games" === FV.ffSlotName ? function(VV, GV) {
          return GV.flatMap(((GV, FV) => {
            const kV = 0 === FV ? [] : [{
              ffText: VV("friendsFeed:listSeparator")
            }];
            if (null === GV.time) return [...kV, {
              ffGame: GV.game
            }];
            const iV = XV(VV("friendsFeed:gameFor", {
              game: `${dV}game${dV}`,
              time: GV.time
            })).map((VV => "ffText" in VV ? VV : {
              ffGame: GV.game
            }));
            return [...kV, ...iV]
          }))
        }(VV, null !== (kV = GV.games) && void 0 !== kV ? kV : []) : [{
          ffSlot: FV.ffSlotName
        }];
        var kV
      })).filter((VV => !("ffText" in VV) || "" !== VV.ffText))
    }

    function LV(VV) {
      const GV = new Date(VV);
      return GV.setHours(0, 0, 0, 0), GV.getTime()
    }

    function jV(VV) {
      const GV = VV.ffPlayed;
      return "ffGame" in GV || null !== GV.ffSchematicId ? "ffGame" in GV ? `g${GV.ffGame}` : `c${GV.ffSchematicId}` : null
    }

    function RV(VV) {
      switch (VV.ffKind) {
        case "played":
          return `${VV.ffPlayer}|played|${LV(VV.ffAt)}`;
        case "achievements":
          return `${VV.ffPlayer}|achievements|${LV(VV.ffAt)}`;
        default:
          return null
      }
    }

    function eV(VV, GV) {
      var FV, kV;
      return (null !== (FV = GV.ffMinutes) && void 0 !== FV ? FV : -1) - (null !== (kV = VV.ffMinutes) && void 0 !== kV ? kV : -1) || GV.ffAt - VV.ffAt
    }

    function gV(VV, GV) {
      if ("played" === VV.ffKind && "played" === GV.ffKind) {
        const {
          ffPlays: FV,
          ...kV
        } = VV, iV = function(VV, GV) {
          const FV = jV(GV),
            kV = null === FV ? -1 : VV.findIndex((VV => jV(VV) === FV));
          if (-1 === kV) return [...VV, GV];
          const iV = VV[kV],
            lV = null === iV.ffMinutes || null === GV.ffMinutes ? null : iV.ffMinutes + GV.ffMinutes;
          return VV.map(((VV, FV) => FV === kV ? {
            ...iV,
            ffAt: Math.max(iV.ffAt, GV.ffAt),
            ffMinutes: lV
          } : VV))
        }(null !== FV && void 0 !== FV ? FV : [kV], GV), lV = Math.max(VV.ffAt, GV.ffAt);
        if (1 === iV.length) return {
          ...iV[0],
          ffAt: lV
        };
        const fV = [...iV].sort(eV);
        return {
          ...fV[0],
          ffAt: lV,
          ffPlays: fV
        }
      }
      if ("achievements" === VV.ffKind && "achievements" === GV.ffKind) {
        const FV = Array.from(new Set([...VV.ffKeys, ...GV.ffKeys])).slice(0, kV.e);
        return {
          ...VV,
          ffAt: Math.max(VV.ffAt, GV.ffAt),
          ffKeys: FV,
          ffCount: VV.ffCount + GV.ffCount
        }
      }
      return VV
    }

    function YV(VV) {
      const GV = [],
        FV = new Map;
      for (const kV of function(VV) {
          return VV.map((VV => {
            if ("streakMilestone" !== VV.ffKind && "streakLost" !== VV.ffKind || VV.ffAt % iV.f !== iV.f - 1) return VV;
            const GV = new Date(VV.ffAt),
              FV = new Date(GV.getUTCFullYear(), GV.getUTCMonth(), GV.getUTCDate(), 12).getTime();
            return {
              ...VV,
              ffAt: Math.min(VV.ffAt, FV)
            }
          })).sort(((VV, GV) => GV.ffAt - VV.ffAt))
        }(VV)) {
        const VV = RV(kV),
          iV = null === VV ? void 0 : FV.get(VV);
        void 0 === iV ? (null !== VV && FV.set(VV, GV.length), GV.push(kV)) : GV[iV] = gV(GV[iV], kV)
      }
      return GV
    }

    function wV(VV) {
      const GV = [];
      for (const FV of VV) {
        const VV = LV(FV.ffAt),
          kV = GV[GV.length - 1];
        (null === kV || void 0 === kV ? void 0 : kV.dayStart) === VV ? kV.entries.push(FV) : GV.push({
          dayStart: VV,
          entries: [FV]
        })
      }
      return GV
    }

    function oV(VV, GV, FV, kV) {
      const iV = LV(kV);
      if (FV >= iV) return VV("friendsFeed:today");
      const lV = new Date(iV);
      return lV.setDate(lV.getDate() - 1), FV >= lV.getTime() ? VV("friendsFeed:yesterday") : new Date(FV).toLocaleDateString(GV, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);