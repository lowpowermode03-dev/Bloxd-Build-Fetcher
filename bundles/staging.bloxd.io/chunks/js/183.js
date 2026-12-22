export const id = 183;
export const ids = [183];
export const modules = {
  9865: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => lI
    });
    var AI = eI(73),
      XI = eI(1929),
      aI = eI(748),
      KI = eI(2532),
      SI = eI(1315),
      fI = eI(7421),
      GI = eI(1438),
      uI = eI(1771),
      yI = eI(1864),
      TI = eI(1921),
      HI = eI(1853),
      vI = eI(6855),
      cI = eI(1367),
      JI = eI(1309),
      BI = eI.n(JI),
      hI = eI(1543),
      pI = eI(1533),
      zI = eI(2843),
      dI = eI(9871),
      CI = eI(1336);
    const wI = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      mI = Object.keys(wI);

    function UI(II) {
      let {
        hidden: LI,
        setHidden: eI
      } = II;
      const {
        t: XI
      } = (0, GI.C)(), [aI, KI] = (0, AI.useState)(!1), SI = (0, AI.useRef)(null), fI = (0, AI.useRef)(null), yI = (0, AI.useCallback)((() => {
        KI(!1)
      }), []);
      (0, zI.b)(SI, yI), (0, hI.p)("popup", fI, yI, aI), (0, AI.useEffect)((() => {
        if (!aI) return;
        const II = II => {
          "Escape" === II.key && (II.stopPropagation(), yI())
        };
        return window.addEventListener("keydown", II, !0), () => {
          window.removeEventListener("keydown", II, !0)
        }
      }), [aI, yI]);
      return (0, CI.jsxs)("div", {
        ref: SI,
        className: "FriendsFeedFilter",
        onClick: II => {
          II.target === II.currentTarget && KI(!aI)
        },
        children: [(0, CI.jsxs)(HI.f, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: aI,
          onClick: () => {
            KI(!aI)
          },
          children: [XI("friendsFeed:filter"), (0, CI.jsx)(uI.d, {
            name: aI ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), aI && (0, CI.jsx)(pI.b, {
          level: 3,
          surface: "raised",
          ref: fI,
          className: "FriendsFeedFilterMenu",
          children: mI.map((II => (0, CI.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, CI.jsxs)("span", {
              className: BI()("FriendsFeedFilterTick", !LI.has(II) && "FriendsFeedFilterTickChecked"),
              children: [(0, CI.jsx)("input", {
                type: "checkbox",
                checked: !LI.has(II),
                onChange: () => {
                  (II => {
                    const AI = new Set(LI);
                    AI.has(II) ? AI.delete(II) : AI.add(II), eI(AI)
                  })(II)
                }
              }), (0, CI.jsx)(uI.d, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, CI.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${II}`,
              children: (0, CI.jsx)(uI.d, {
                name: dI.h[II]
              })
            }), (0, CI.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: XI(wI[II])
            })]
          }, II)))
        })]
      })
    }
    var sI = eI(9880);
    const WI = new Set,
      FI = (0, AI.lazy)((() => (0, sI.d)().then((II => ({
        default: II.FriendsFeedList
      })))));

    function lI() {
      const {
        t: II
      } = (0, GI.C)(), LI = (0, TI.useNavigatePreserveSearch)(), eI = (0, XI.r)(), {
        userContext: JI,
        isUserContextUpdating: BI
      } = (0, cI.d)(), {
        feed: hI,
        answer: pI,
        refetch: zI
      } = (0, sI.h)(JI, BI ? null : sI.f), [dI, wI] = (0, AI.useState)(WI);
      (0, AI.useEffect)((() => {
        KI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), SI.h.close({
          gameState: "landingPage"
        })
      }), [eI.key]);
      const mI = (0, aI.h)({
          name: JI.getPlayerName()
        }),
        FI = () => {
          const II = (0, TI.getPreviousLocation)();
          BI ? (0, TI.navigateToHomePage)() : null === II || II.startsWith("/play") ? LI(mI) : LI(-1)
        };
      (0, vI.e)(FI);
      const lI = "answered" === pI && (null === hI || 0 === hI.entries.length);
      return (0, AI.useEffect)((() => {
        lI && LI(mI, {
          replace: !0
        })
      }), [lI, LI, mI]), (0, CI.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, CI.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, CI.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${fI})`
            }
          })
        }), (0, CI.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, CI.jsx)(HI.e, {
            onClick: FI,
            children: II("general:back")
          })
        }), (0, CI.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, CI.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, CI.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: II("friendsFeed:title")
            }), hI && hI.entries.length > 0 && (0, CI.jsx)(UI, {
              hidden: dI,
              setHidden: wI
            })]
          }), "failed" === pI && (0, CI.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, CI.jsx)(uI.d, {
              name: "face-dizzy"
            }), (0, CI.jsx)("div", {
              children: II("friendsFeed:loadFailed")
            }), (0, CI.jsx)(HI.f, {
              onClick: () => {
                zI()
              },
              children: II("general:tryAgain")
            })]
          }), "waiting" === pI && (0, CI.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, CI.jsx)(yI.e, {})
          }), hI && hI.entries.length > 0 && (0, CI.jsx)(nI, {
            feed: hI,
            hiddenKinds: dI
          })]
        })]
      })
    }

    function nI(II) {
      let {
        feed: LI,
        hiddenKinds: eI
      } = II;
      const {
        t: XI
      } = (0, GI.C)(), aI = (0, AI.useMemo)((() => (0, dI.q)(LI.entries)), [LI]), KI = (0, AI.useMemo)((() => aI.filter((II => !eI.has(II.ffKind)))), [aI, eI]);
      return 0 === KI.length ? (0, CI.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: XI("friendsFeed:filteredEmpty")
      }) : (0, CI.jsx)(AI.Suspense, {
        fallback: (0, CI.jsx)(yI.e, {}),
        children: (0, CI.jsx)(FI, {
          feed: LI,
          entries: KI,
          expanded: !0
        })
      })
    }
  },
  9871: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      h: () => aI,
      i: () => zI,
      k: () => fI,
      m: () => SI,
      n: () => pI,
      q: () => hI,
      s: () => TI
    });
    var AI = eI(9876),
      XI = eI(441);
    const aI = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      KI = 3;

    function SI(II, LI, eI, AI) {
      const XI = eI ? II : II.slice(0, AI);
      return {
        listed: XI,
        more: Math.max(0, LI - XI.length),
        canOpen: XI.length < II.length
      }
    }

    function fI(II, LI, eI, AI) {
      switch (LI.ffKind) {
        case "published": {
          const II = AI.customGamePath({
            schematicId: LI.ffSchematicId,
            urlId: LI.ffGameUrlId,
            name: LI.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: LI.ffGameName,
              path: II
            }
          }
        }
        case "achievements": {
          const II = LI.ffKeys.map(AI.achievementTitle).find((II => null !== II));
          if (II) {
            const eI = LI.ffCount - 1;
            return eI > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: II,
                count: eI
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: II
              },
              game: null
            }
          }
          return 1 === LI.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: LI.ffCount
            },
            game: null
          }
        }
        case "played": {
          var XI;
          const eI = function(II) {
            const LI = [];
            for (const eI of II) {
              const II = null === eI.game.path ? LI.find((II => null === II.game.path && II.game.name === eI.game.name)) : void 0;
              II ? II.minutes = null === II.minutes || null === eI.minutes ? null : II.minutes + eI.minutes : LI.push({
                ...eI
              })
            }
            return LI.sort(((II, LI) => {
              var eI, AI;
              return (null !== (eI = LI.minutes) && void 0 !== eI ? eI : -1) - (null !== (AI = II.minutes) && void 0 !== AI ? AI : -1)
            }))
          }((null !== (XI = LI.ffPlays) && void 0 !== XI ? XI : [LI]).map((LI => ({
            game: GI(II, LI, AI),
            minutes: LI.ffMinutes
          }))));
          if (eI.length >= 2) {
            const II = eI.map((II => {
              let {
                game: LI,
                minutes: eI
              } = II;
              return {
                game: LI,
                time: null === eI ? null : AI.formatMinutes(eI)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: II
            }
          }
          const {
            game: aI,
            minutes: KI
          } = eI[0];
          return null === KI ? {
            key: "friendsFeed:played",
            values: {},
            game: aI
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: AI.formatMinutes(KI)
            },
            game: aI
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: LI.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: eI ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: LI.ffDays
            }, game: null
          }
      }
    }

    function GI(II, LI, eI) {
      const AI = LI.ffPlayed;
      var XI;
      return "ffGame" in AI ? null !== (XI = eI.bloxdGame(AI.ffGame)) && void 0 !== XI ? XI : {
        name: II("friendsFeed:aGame"),
        path: null
      } : null === AI.ffGameName || null === AI.ffSchematicId ? {
        name: II("friendsFeed:aWorld"),
        path: null
      } : {
        name: AI.ffGameName,
        path: eI.customGamePath({
          schematicId: AI.ffSchematicId,
          urlId: AI.ffGameUrlId,
          name: AI.ffGameName
        })
      }
    }
    const uI = "\0";

    function yI(II) {
      return II.split(uI).map(((II, LI) => LI % 2 === 1 ? {
        ffSlotName: II
      } : {
        ffText: II
      }))
    }

    function TI(II, LI) {
      return yI(II(LI.key, {
        ...LI.values,
        player: `${uI}player${uI}`,
        game: `${uI}game${uI}`,
        games: `${uI}games${uI}`,
        more: `${uI}more${uI}`
      })).flatMap((eI => {
        return "ffText" in eI ? [eI] : "games" === eI.ffSlotName ? function(II, LI) {
          return LI.flatMap(((LI, eI) => {
            const AI = 0 === eI ? [] : [{
              ffText: II("friendsFeed:listSeparator")
            }];
            if (null === LI.time) return [...AI, {
              ffGame: LI.game
            }];
            const XI = yI(II("friendsFeed:gameFor", {
              game: `${uI}game${uI}`,
              time: LI.time
            })).map((II => "ffText" in II ? II : {
              ffGame: LI.game
            }));
            return [...AI, ...XI]
          }))
        }(II, null !== (AI = LI.games) && void 0 !== AI ? AI : []) : [{
          ffSlot: eI.ffSlotName
        }];
        var AI
      })).filter((II => !("ffText" in II) || "" !== II.ffText))
    }

    function HI(II) {
      const LI = new Date(II);
      return LI.setHours(0, 0, 0, 0), LI.getTime()
    }

    function vI(II) {
      const LI = II.ffPlayed;
      return "ffGame" in LI || null !== LI.ffSchematicId ? "ffGame" in LI ? `g${LI.ffGame}` : `c${LI.ffSchematicId}` : null
    }

    function cI(II) {
      switch (II.ffKind) {
        case "played":
          return `${II.ffPlayer}|played|${HI(II.ffAt)}`;
        case "achievements":
          return `${II.ffPlayer}|achievements|${HI(II.ffAt)}`;
        default:
          return null
      }
    }

    function JI(II, LI) {
      var eI, AI;
      return (null !== (eI = LI.ffMinutes) && void 0 !== eI ? eI : -1) - (null !== (AI = II.ffMinutes) && void 0 !== AI ? AI : -1) || LI.ffAt - II.ffAt
    }

    function BI(II, LI) {
      if ("played" === II.ffKind && "played" === LI.ffKind) {
        const {
          ffPlays: eI,
          ...AI
        } = II, XI = function(II, LI) {
          const eI = vI(LI),
            AI = null === eI ? -1 : II.findIndex((II => vI(II) === eI));
          if (-1 === AI) return [...II, LI];
          const XI = II[AI],
            aI = null === XI.ffMinutes || null === LI.ffMinutes ? null : XI.ffMinutes + LI.ffMinutes;
          return II.map(((II, eI) => eI === AI ? {
            ...XI,
            ffAt: Math.max(XI.ffAt, LI.ffAt),
            ffMinutes: aI
          } : II))
        }(null !== eI && void 0 !== eI ? eI : [AI], LI), aI = Math.max(II.ffAt, LI.ffAt);
        if (1 === XI.length) return {
          ...XI[0],
          ffAt: aI
        };
        const KI = [...XI].sort(JI);
        return {
          ...KI[0],
          ffAt: aI,
          ffPlays: KI
        }
      }
      if ("achievements" === II.ffKind && "achievements" === LI.ffKind) {
        const eI = Array.from(new Set([...II.ffKeys, ...LI.ffKeys])).slice(0, AI.d);
        return {
          ...II,
          ffAt: Math.max(II.ffAt, LI.ffAt),
          ffKeys: eI,
          ffCount: II.ffCount + LI.ffCount
        }
      }
      return II
    }

    function hI(II) {
      const LI = [],
        eI = new Map;
      for (const AI of function(II) {
          return II.map((II => {
            if ("streakMilestone" !== II.ffKind && "streakLost" !== II.ffKind || II.ffAt % XI.f !== XI.f - 1) return II;
            const LI = new Date(II.ffAt),
              eI = new Date(LI.getUTCFullYear(), LI.getUTCMonth(), LI.getUTCDate(), 12).getTime();
            return {
              ...II,
              ffAt: Math.min(II.ffAt, eI)
            }
          })).sort(((II, LI) => LI.ffAt - II.ffAt))
        }(II)) {
        const II = cI(AI),
          XI = null === II ? void 0 : eI.get(II);
        void 0 === XI ? (null !== II && eI.set(II, LI.length), LI.push(AI)) : LI[XI] = BI(LI[XI], AI)
      }
      return LI
    }

    function pI(II) {
      const LI = [];
      for (const eI of II) {
        const II = HI(eI.ffAt),
          AI = LI[LI.length - 1];
        (null === AI || void 0 === AI ? void 0 : AI.dayStart) === II ? AI.entries.push(eI) : LI.push({
          dayStart: II,
          entries: [eI]
        })
      }
      return LI
    }

    function zI(II, LI, eI, AI) {
      const XI = HI(AI);
      if (eI >= XI) return II("friendsFeed:today");
      const aI = new Date(XI);
      return aI.setDate(aI.getDate() - 1), eI >= aI.getTime() ? II("friendsFeed:yesterday") : new Date(eI).toLocaleDateString(LI, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  9880: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      f: () => SI,
      h: () => GI
    });
    var AI = eI(73),
      XI = eI(1905),
      aI = eI(9884);

    function KI() {
      return eI.e(184).then((() => eI(43807)))
    }
    const SI = "own";

    function fI(II, LI, eI) {
      return XI.b.setFriendsFeedPrivacy(II, LI, eI)
    }

    function GI(II, LI) {
      var eI;
      const [GI, uI] = (0, AI.useState)(null), [yI, TI] = (0, AI.useState)(null), HI = (0, AI.useRef)({
        userContext: II,
        target: LI
      });
      HI.current = {
        userContext: II,
        target: LI
      };
      const vI = (0, AI.useRef)(0),
        cI = (0, AI.useCallback)(((II, LI) => {
          const eI = () => HI.current.userContext === II && HI.current.target === LI;
          if (!eI()) return Promise.resolve(!1);
          const AI = ++vI.current;
          return TI(null), XI.b.getFriendsFeed(II, LI === SI ? null : LI).then((XI => {
            if (AI !== vI.current || !eI()) return !1;
            const aI = null === XI.ffEntries ? null : {
              entries: XI.ffEntries,
              players: XI.ffPlayers,
              isOwn: LI === SI,
              viewerName: II.getPlayerName(),
              fetchedAt: Date.now()
            };
            return uI({
              userContext: II,
              target: LI,
              feed: aI,
              privacy: XI.ffPrivacy
            }), TI(null), !0
          }), (XI => (console.error("Failed to get the friends feed", XI), AI === vI.current && eI() && TI({
            userContext: II,
            target: LI
          }), !1)))
        }), []),
        JI = (0, AI.useCallback)((() => {
          vI.current++
        }), []),
        BI = (0, AI.useCallback)((() => null === LI ? Promise.resolve(!1) : cI(II, LI)), [II, LI, cI]),
        {
          picks: hI,
          setPick: pI
        } = (0, aI.d)(II, LI, fI, BI, "Failed to set friends feed privacy");
      (0, AI.useEffect)((() => {
        if (null !== LI) return KI(), cI(II, LI), JI
      }), [II, LI, cI, JI]);
      const zI = (null === GI || void 0 === GI ? void 0 : GI.target) === LI && GI.userContext === II ? GI : null,
        dI = (0, AI.useMemo)((() => null !== zI && void 0 !== zI && zI.privacy ? {
          ...zI.privacy,
          ...hI
        } : null), [zI, hI]);
      let CI = "waiting";
      return zI ? CI = "answered" : (null === yI || void 0 === yI ? void 0 : yI.target) === LI && yI.userContext === II && (CI = "failed"), {
        feed: null !== (eI = null === zI || void 0 === zI ? void 0 : zI.feed) && void 0 !== eI ? eI : null,
        privacy: dI,
        answer: CI,
        setPrivacy: pI,
        refetch: BI
      }
    }
  },
  9884: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(73),
      XI = eI(1736);

    function aI(II, LI, eI) {
      const AI = {
        ...II
      };
      return AI[LI] = eI, AI
    }

    function KI(II, LI, eI, KI, SI) {
      const [fI, GI] = (0, AI.useState)(null), [uI, yI] = (0, AI.useState)(LI);
      uI !== LI && (yI(LI), GI(null));
      const TI = (0, AI.useRef)({}),
        HI = (0, AI.useRef)(0),
        vI = (0, AI.useRef)(null),
        cI = (0, AI.useRef)({}),
        JI = (0, AI.useRef)(!0);
      (0, AI.useEffect)((() => (JI.current = !0, () => {
        JI.current = !1
      })), []);
      const BI = (0, AI.useCallback)(((II, LI, eI) => {
          GI((AI => {
            const XI = (null === AI || void 0 === AI ? void 0 : AI.userContext) === II ? AI.bySection : {};
            return {
              userContext: II,
              bySection: aI(XI, LI, eI)
            }
          }))
        }), []),
        hI = (0, AI.useCallback)(((LI, AI) => {
          var fI;
          const GI = ++HI.current;
          TI.current[LI] = GI, BI(II, LI, AI);
          const uI = () => TI.current[LI] === GI;
          cI.current[LI] = (null !== (fI = cI.current[LI]) && void 0 !== fI ? fI : Promise.resolve()).then((() => eI(II, LI, AI))).then((() => {
            var eI;
            const XI = (null === (eI = vI.current) || void 0 === eI ? void 0 : eI.userContext) === II ? vI.current.bySection : {};
            vI.current = {
              userContext: II,
              bySection: aI(XI, LI, AI)
            }, uI() && KI(LI)
          }), (eI => {
            if (console.error(SI, LI, eI), uI()) {
              if (JI.current) {
                BI(II, LI, (() => {
                  var eI;
                  return (null === (eI = vI.current) || void 0 === eI ? void 0 : eI.userContext) === II ? vI.current.bySection[LI] : void 0
                })());
                const AI = null === eI || void 0 === eI ? void 0 : eI.errorMessageForUser;
                XI.NotificationProvider.showAlertPopup({
                  title: null !== AI && void 0 !== AI ? AI : "general:error",
                  confirmText: "general:ok"
                })
              }
              KI(LI).then((eI => {
                eI && JI.current && uI() && BI(II, LI, void 0)
              }))
            }
          }))
        }), [II, eI, KI, SI, BI]);
      return {
        picks: (0, AI.useMemo)((() => {
          const LI = {},
            eI = (null === fI || void 0 === fI ? void 0 : fI.userContext) === II ? fI.bySection : {};
          for (const II of Object.keys(eI)) {
            const AI = eI[II];
            void 0 !== AI && (LI[II] = AI)
          }
          return LI
        }), [fI, II]),
        setPick: hI
      }
    }
  },
  9876: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      f: () => XI,
      i: () => aI
    });
    const AI = 50,
      XI = ["gameAndTime", "gameOnly", "hidden"],
      aI = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);