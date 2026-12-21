export const id = 177;
export const ids = [177];
export const modules = {
  43475: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      FeedRowAchievements: () => QE,
      FriendsFeedList: () => KE,
      default: () => BE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(460),
      UE = XE(780),
      DE = XE(4449),
      qE = XE(2078),
      CE = XE(1530),
      IE = XE(5145),
      cE = XE(1607),
      LE = XE(4206),
      ME = XE(2936),
      eE = XE(2050),
      AE = XE(1897),
      PE = XE(1433),
      oE = XE(9992),
      JE = XE(3089);
    var TE = XE(7604),
      yE = XE(1412);
    const bE = 5,
      HE = 10,
      hE = (0, DE.b)() ? () => Promise.all([XE.e(307), XE.e(306)]).then((() => XE(54761))) : null;

    function jE(EE, mE) {
      return "achievements" === EE.ffKind && mE ? EE.ffKeys.filter((EE => null !== mE.getFriendsFeedAchievementTitle(EE))) : []
    }

    function zE(EE) {
      let {
        entry: mE,
        achievements: XE,
        listed: uE
      } = EE;
      const OE = uE ? void 0 : jE(mE, XE)[0],
        pE = void 0 !== OE && !0 === (null === XE || void 0 === XE ? void 0 : XE.hasFriendsFeedAchievementIcon(OE)) ? OE : void 0;
      if (void 0 !== pE && XE) return (0, yE.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, yE.jsx)(XE.FriendsFeedAchievementIcon, {
          achievementKey: pE
        })
      });
      const lE = "played" === mE.ffKind && null !== mE.ffMinutes ? "stopwatch" : oE.d[mE.ffKind];
      return (0, yE.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${mE.ffKind}`,
        children: (0, yE.jsx)(AE.d, {
          name: lE
        })
      })
    }

    function QE(EE) {
      let {
        entry: mE,
        achievements: XE,
        beyondNamed: OE
      } = EE;
      const {
        t: pE
      } = (0, CE.F)(), [lE, UE] = (0, uE.useState)(!1), DE = (0, uE.useRef)(null), qE = jE(mE, XE);
      if ((0, uE.useEffect)((() => {
          var EE;
          lE && (null === (EE = DE.current) || void 0 === EE || EE.focus())
        }), [lE]), "achievements" !== mE.ffKind || !XE || 0 === qE.length) return null;
      if (1 === qE.length) return (0, yE.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: XE.getFriendsFeedAchievementDescription(qE[0])
      });
      const IE = OE ? qE.slice(1) : qE,
        cE = qE.length - IE.length,
        LE = OE ? 1 / 0 : oE.b,
        {
          listed: ME,
          more: eE,
          canOpen: PE
        } = (0, oE.h)(IE, mE.ffCount - cE, lE, LE);
      return (0, yE.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [ME.map(((EE, mE) => {
          const uE = lE && mE === LE;
          return (0, yE.jsxs)("li", {
            ref: uE ? DE : void 0,
            tabIndex: uE ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [XE.hasFriendsFeedAchievementIcon(EE) ? (0, yE.jsx)(XE.FriendsFeedAchievementIcon, {
              achievementKey: EE
            }) : (0, yE.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, yE.jsx)(AE.d, {
                name: oE.d.achievements
              })
            }), (0, yE.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, yE.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: XE.getFriendsFeedAchievementTitle(EE)
              }), (0, yE.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: XE.getFriendsFeedAchievementDescription(EE)
              })]
            })]
          }, EE)
        })), eE > 0 && (0, yE.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: PE ? (0, yE.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              UE(!0)
            },
            children: pE("friendsFeed:andMore", {
              count: eE
            })
          }) : pE("friendsFeed:andMore", {
            count: eE
          })
        })]
      })
    }
    const SE = (0, uE.memo)((function(EE) {
      let {
        entry: mE,
        player: XE,
        isYou: OE,
        names: pE,
        nowMs: UE,
        achievements: DE,
        expanded: qE
      } = EE;
      const {
        t: IE,
        selectedLanguage: cE
      } = (0, CE.F)(), LE = jE(mE, DE).length, ME = qE && LE >= 2, [eE, AE] = (0, uE.useState)(!1), PE = !ME && LE >= 2, JE = (0, oE.f)(IE, mE, OE, ME ? function(EE) {
        return {
          ...EE,
          achievementTitle: () => null
        }
      }(pE) : pE), TE = "homePage:profileTimeAgo", bE = "streakMilestone" === mE.ffKind || "streakLost" === mE.ffKind ? null : IE(TE, {
        time: (0, lE.O)((0, CE.q)(cE.code, TE), mE.ffAt, UE)
      });
      return (0, yE.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, yE.jsx)(iE, {
          player: XE,
          isYou: OE
        }), (0, yE.jsx)(zE, {
          entry: mE,
          achievements: DE,
          listed: ME
        }), (0, yE.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, oE.r)(IE, JE).map(((EE, mE) => {
            if ("ffText" in EE) return (0, yE.jsx)("span", {
              children: EE.ffText
            }, mE);
            if ("more" === EE.ffSlot) {
              const EE = IE("friendsFeed:achievementMore", {
                count: JE.values.count
              });
              return PE ? (0, yE.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": eE,
                onClick: () => {
                  AE((EE => !EE))
                },
                children: EE
              }, mE) : (0, yE.jsx)("span", {
                children: EE
              }, mE)
            }
            return "player" === EE.ffSlot ? (0, yE.jsx)(sE, {
              player: XE,
              isYou: OE
            }, mE) : (0, yE.jsx)(RE, {
              game: JE.game
            }, mE)
          }))
        }), null !== bE && (0, yE.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: bE
        }), (qE || PE && eE) && (0, yE.jsx)(QE, {
          entry: mE,
          achievements: DE,
          beyondNamed: !qE
        })]
      })
    }));

    function iE(EE) {
      var mE;
      let {
        player: XE,
        isYou: uE
      } = EE;
      const OE = (0, yE.jsx)(LE.e, {
        cosmetics: null !== (mE = null === XE || void 0 === XE ? void 0 : XE.ffCosmetics) && void 0 !== mE ? mE : {}
      });
      return uE || !XE ? (0, yE.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: OE
      }) : (0, yE.jsx)(eE.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, UE.i)({
          urlId: XE.ffUrlId,
          name: XE.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: OE
      })
    }

    function sE(EE) {
      let {
        player: mE,
        isYou: XE
      } = EE;
      const {
        t: uE
      } = (0, CE.F)();
      return XE || !mE ? (0, yE.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: XE ? uE("friendsFeed:you") : "?"
      }) : (0, yE.jsx)(eE.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, UE.i)({
          urlId: mE.ffUrlId,
          name: mE.ffName
        }),
        children: mE.ffName
      })
    }

    function RE(EE) {
      let {
        game: mE
      } = EE;
      return mE ? null === mE.path ? (0, yE.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: mE.name
      }) : (0, yE.jsx)(eE.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: mE.path,
        children: mE.name
      }) : null
    }

    function BE(EE) {
      let {
        feed: mE
      } = EE;
      return 0 === mE.entries.length ? null : (0, yE.jsx)(fE, {
        feed: mE
      })
    }

    function fE(EE) {
      let {
        feed: mE
      } = EE;
      const {
        t: XE
      } = (0, CE.F)(), [OE, pE] = (0, uE.useState)(bE), lE = (0, uE.useMemo)((() => (0, oE.o)(mE.entries)), [mE]), UE = OE >= lE.length;
      return (0, yE.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, yE.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: XE(mE.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, yE.jsx)(KE, {
          feed: mE,
          entries: lE.slice(0, mE.isOwn ? bE : OE),
          expanded: !1
        }), lE.length > bE && (mE.isOwn ? (0, yE.jsx)(eE.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: TE.d,
          children: XE("friendsFeed:seeAll")
        }) : (0, yE.jsx)(ME.e, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            pE((EE => UE ? bE : EE + HE))
          },
          children: XE(UE ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function KE(EE) {
      let {
        feed: mE,
        entries: XE,
        expanded: OE
      } = EE;
      const {
        t: lE,
        selectedLanguage: UE
      } = (0, CE.F)(), DE = function() {
        const [EE, mE] = (0, uE.useState)(null);
        return (0, uE.useEffect)((() => {
          let EE = !1;
          return null === hE || void 0 === hE || hE().then((XE => {
            EE || mE(XE)
          })).catch((EE => {
            console.error("Failed to load achievement titles", EE)
          })), () => {
            EE = !0
          }
        }), []), EE
      }(), LE = mE.fetchedAt, ME = (0, uE.useMemo)((() => ({
        bloxdGame: EE => function(EE, mE) {
          const XE = (0, JE.r)(mE),
            uE = (0, JE.e)(EE, XE);
          return null === uE ? null : {
            name: uE,
            path: "classic_worlds" === XE ? null : (0, qE.A)(XE)
          }
        }(lE, EE),
        customGamePath: qE.l,
        achievementTitle: EE => {
          var mE;
          return null !== (mE = null === DE || void 0 === DE ? void 0 : DE.getFriendsFeedAchievementTitle(EE)) && void 0 !== mE ? mE : null
        },
        formatMinutes: IE.e
      })), [UE.code, DE]), eE = mE.viewerName.toLowerCase(), AE = (0, oE.k)(XE), TE = (0, CE.q)(UE.code, "friendsFeed:today"), bE = (0, PE.s)();
      return (0, yE.jsx)(cE.e, {
        level: 2,
        surface: "panel",
        className: pE()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: bE
        }),
        children: AE.map((EE => (0, yE.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, yE.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, oE.e)(lE, TE, EE.dayStart, LE)
          }), (0, yE.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: EE.entries.map(((EE, XE) => {
              const uE = mE.players[EE.ffPlayer];
              return (0, yE.jsx)(SE, {
                entry: EE,
                player: uE,
                isYou: (null === uE || void 0 === uE ? void 0 : uE.ffName.toLowerCase()) === eE,
                names: ME,
                nowMs: LE,
                achievements: DE,
                expanded: OE
              }, `${EE.ffKind}|${EE.ffPlayer}|${EE.ffAt}|${XE}`)
            }))
          })]
        }, EE.dayStart)))
      })
    }
  },
  9992: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      d: () => pE,
      e: () => AE,
      f: () => DE,
      h: () => UE,
      k: () => eE,
      o: () => ME,
      r: () => CE
    });
    var uE = XE(9999),
      OE = XE(460);
    const pE = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      lE = 3;

    function UE(EE, mE, XE, uE) {
      const OE = XE ? EE : EE.slice(0, uE);
      return {
        listed: OE,
        more: Math.max(0, mE - OE.length),
        canOpen: OE.length < EE.length
      }
    }

    function DE(EE, mE, XE, uE) {
      switch (mE.ffKind) {
        case "published": {
          const EE = uE.customGamePath({
            schematicId: mE.ffSchematicId,
            urlId: mE.ffGameUrlId,
            name: mE.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: mE.ffGameName,
              path: EE
            }
          }
        }
        case "achievements": {
          const EE = mE.ffKeys.map(uE.achievementTitle).find((EE => null !== EE));
          if (EE) {
            const XE = mE.ffCount - 1;
            return XE > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: EE,
                count: XE
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: EE
              },
              game: null
            }
          }
          return 1 === mE.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: mE.ffCount
            },
            game: null
          }
        }
        case "played": {
          const XE = mE.ffPlayed;
          let pE;
          var OE;
          if ("ffGame" in XE) pE = null !== (OE = uE.bloxdGame(XE.ffGame)) && void 0 !== OE ? OE : {
            name: EE("friendsFeed:aGame"),
            path: null
          };
          else pE = null === XE.ffGameName || null === XE.ffSchematicId ? {
            name: EE("friendsFeed:aWorld"),
            path: null
          } : {
            name: XE.ffGameName,
            path: uE.customGamePath({
              schematicId: XE.ffSchematicId,
              urlId: XE.ffGameUrlId,
              name: XE.ffGameName
            })
          };
          return null === mE.ffMinutes ? {
            key: "friendsFeed:played",
            values: {},
            game: pE
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: uE.formatMinutes(mE.ffMinutes)
            },
            game: pE
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: mE.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: XE ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: mE.ffDays
            }, game: null
          }
      }
    }
    const qE = "\0";

    function CE(EE, mE) {
      return EE(mE.key, {
        ...mE.values,
        player: `${qE}player${qE}`,
        game: `${qE}game${qE}`,
        more: `${qE}more${qE}`
      }).split(qE).map(((EE, mE) => mE % 2 === 1 ? {
        ffSlot: EE
      } : {
        ffText: EE
      })).filter((EE => !("ffText" in EE) || "" !== EE.ffText))
    }

    function IE(EE) {
      const mE = new Date(EE);
      return mE.setHours(0, 0, 0, 0), mE.getTime()
    }

    function cE(EE) {
      switch (EE.ffKind) {
        case "played": {
          const mE = EE.ffPlayed;
          if (!("ffGame" in mE) && null === mE.ffSchematicId) return null;
          const XE = "ffGame" in mE ? `g${mE.ffGame}` : `c${mE.ffSchematicId}`;
          return `${EE.ffPlayer}|played|${XE}|${IE(EE.ffAt)}`
        }
        case "achievements":
          return `${EE.ffPlayer}|achievements|${IE(EE.ffAt)}`;
        default:
          return null
      }
    }

    function LE(EE, mE) {
      if ("played" === EE.ffKind && "played" === mE.ffKind) {
        const XE = null === EE.ffMinutes || null === mE.ffMinutes ? null : EE.ffMinutes + mE.ffMinutes;
        return {
          ...EE,
          ffAt: Math.max(EE.ffAt, mE.ffAt),
          ffMinutes: XE
        }
      }
      if ("achievements" === EE.ffKind && "achievements" === mE.ffKind) {
        const XE = Array.from(new Set([...EE.ffKeys, ...mE.ffKeys])).slice(0, uE.b);
        return {
          ...EE,
          ffAt: Math.max(EE.ffAt, mE.ffAt),
          ffKeys: XE,
          ffCount: EE.ffCount + mE.ffCount
        }
      }
      return EE
    }

    function ME(EE) {
      const mE = [],
        XE = new Map;
      for (const uE of function(EE) {
          return EE.map((EE => {
            if ("streakMilestone" !== EE.ffKind && "streakLost" !== EE.ffKind || EE.ffAt % OE.f !== OE.f - 1) return EE;
            const mE = new Date(EE.ffAt),
              XE = new Date(mE.getUTCFullYear(), mE.getUTCMonth(), mE.getUTCDate(), 12).getTime();
            return {
              ...EE,
              ffAt: Math.min(EE.ffAt, XE)
            }
          })).sort(((EE, mE) => mE.ffAt - EE.ffAt))
        }(EE)) {
        const EE = cE(uE),
          OE = null === EE ? void 0 : XE.get(EE);
        void 0 === OE ? (null !== EE && XE.set(EE, mE.length), mE.push(uE)) : mE[OE] = LE(mE[OE], uE)
      }
      return mE
    }

    function eE(EE) {
      const mE = [];
      for (const XE of EE) {
        const EE = IE(XE.ffAt),
          uE = mE[mE.length - 1];
        (null === uE || void 0 === uE ? void 0 : uE.dayStart) === EE ? uE.entries.push(XE) : mE.push({
          dayStart: EE,
          entries: [XE]
        })
      }
      return mE
    }

    function AE(EE, mE, XE, uE) {
      const OE = IE(uE);
      if (XE >= OE) return EE("friendsFeed:today");
      const pE = new Date(OE);
      return pE.setDate(pE.getDate() - 1), XE >= pE.getTime() ? EE("friendsFeed:yesterday") : new Date(XE).toLocaleDateString(mE, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);