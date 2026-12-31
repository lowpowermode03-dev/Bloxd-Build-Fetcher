export const id = 187;
export const ids = [187];
export const modules = {
  10947: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => zU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(8060),
      dU = aU(76),
      HU = aU(2082),
      sU = aU(2760),
      hU = aU(1428),
      DU = aU(8067),
      vU = aU(1609),
      AU = aU(1932),
      nU = aU(2027),
      MU = aU(2071),
      KU = aU(2018),
      VU = aU(7844),
      bU = aU(8121),
      CU = aU(1482),
      rU = aU(1673),
      TU = aU(1651),
      fU = aU(3098),
      WU = aU(10953),
      qU = aU(2358),
      lU = aU(1455);
    const RU = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      FU = Object.keys(RU);

    function PU(UU) {
      let {
        hidden: pU,
        setHidden: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)(), [XU, HU] = (0, dU.useState)(!1), sU = (0, dU.useRef)(null), hU = (0, dU.useRef)(null), DU = (0, dU.useCallback)((() => {
        HU(!1)
      }), []);
      (0, fU.e)(sU, DU), (0, rU.x)("popup", hU, DU, XU), (0, dU.useEffect)((() => {
        if (!XU) return;
        const UU = UU => {
          "Escape" === UU.key && (UU.stopPropagation(), DU())
        };
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), [XU, DU]);
      const nU = UU => {
        const EU = new Set(pU);
        EU.has(UU) ? EU.delete(UU) : EU.add(UU), aU(EU)
      };
      return (0, lU.jsxs)("div", {
        ref: sU,
        className: "FriendsFeedFilter",
        onClick: UU => {
          UU.target === UU.currentTarget && ((0, qU.o)(), HU(!XU))
        },
        children: [(0, lU.jsxs)(KU.c, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: XU,
          onClick: () => {
            HU(!XU)
          },
          children: [EU("friendsFeed:filter"), (0, lU.jsx)(AU.d, {
            name: XU ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), XU && (0, lU.jsx)(TU.e, {
          level: 3,
          surface: "raised",
          ref: hU,
          className: "FriendsFeedFilterMenu",
          children: FU.map((UU => (0, lU.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, lU.jsxs)("span", {
              className: cU()("FriendsFeedFilterTick", !pU.has(UU) && "FriendsFeedFilterTickChecked"),
              children: [(0, lU.jsx)("input", {
                type: "checkbox",
                checked: !pU.has(UU),
                onChange: () => {
                  nU(UU)
                }
              }), (0, lU.jsx)(AU.d, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, lU.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${UU}`,
              children: (0, lU.jsx)(AU.d, {
                name: WU.g[UU]
              })
            }), (0, lU.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: EU(RU[UU])
            })]
          }, UU)))
        })]
      })
    }
    var IU = aU(10966);
    const ZU = new Set,
      xU = (0, dU.lazy)((() => (0, IU.c)().then((UU => ({
        default: UU.FriendsFeedList
      })))));

    function zU() {
      const {
        t: UU
      } = (0, vU.J)(), pU = (0, MU.useNavigatePreserveSearch)(), aU = (0, HU.u)(), {
        userContext: EU,
        isUserContextUpdating: rU
      } = (0, CU.d)(), {
        feed: TU,
        answer: fU,
        refetch: WU
      } = (0, IU.g)(EU, rU ? null : IU.f), [qU, RU] = (0, dU.useState)(ZU);
      (0, dU.useEffect)((() => {
        sU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), hU.d.close({
          gameState: "landingPage"
        })
      }), [aU.key]);
      const FU = (0, bU.l)(),
        xU = (0, bU.n)(FU);
      (0, VU.c)(xU);
      const zU = "answered" === fU && (null === TU || 0 === TU.entries.length);
      return (0, dU.useEffect)((() => {
        zU && pU(FU, {
          replace: !0
        })
      }), [zU, pU, FU]), (0, lU.jsxs)("div", {
        className: cU()("FriendsFeedPage", (0, XU.k)()),
        children: [(0, lU.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, lU.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${DU})`
            }
          })
        }), (0, lU.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, lU.jsx)(KU.b, {
            padBack: !0,
            onClick: xU,
            children: UU("general:back")
          })
        }), (0, lU.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, lU.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, lU.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: UU("friendsFeed:title")
            }), TU && TU.entries.length > 0 && (0, lU.jsx)(PU, {
              hidden: qU,
              setHidden: RU
            })]
          }), "failed" === fU && (0, lU.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, lU.jsx)(AU.d, {
              name: "face-dizzy"
            }), (0, lU.jsx)("div", {
              children: UU("friendsFeed:loadFailed")
            }), (0, lU.jsx)(KU.c, {
              onClick: () => {
                WU()
              },
              children: UU("general:tryAgain")
            })]
          }), "waiting" === fU && (0, lU.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, lU.jsx)(nU.c, {})
          }), TU && TU.entries.length > 0 && (0, lU.jsx)(BU, {
            feed: TU,
            hiddenKinds: qU
          })]
        })]
      })
    }

    function BU(UU) {
      let {
        feed: pU,
        hiddenKinds: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)(), cU = (0, dU.useMemo)((() => (0, WU.y)(pU.entries)), [pU]), XU = (0, dU.useMemo)((() => cU.filter((UU => !aU.has(UU.ffKind)))), [cU, aU]);
      return 0 === XU.length ? (0, lU.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: EU("friendsFeed:filteredEmpty")
      }) : (0, lU.jsx)(dU.Suspense, {
        fallback: (0, lU.jsx)(nU.c, {}),
        children: (0, lU.jsx)(xU, {
          feed: pU,
          entries: XU,
          expanded: !0
        })
      })
    }
  },
  10953: (UU, pU, aU) => {
    aU.d(pU, {
      C: () => MU,
      d: () => dU,
      g: () => XU,
      k: () => lU,
      n: () => sU,
      q: () => HU,
      u: () => qU,
      y: () => fU
    });
    var EU = aU(10960),
      cU = aU(153);
    const XU = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      dU = 3;

    function HU(UU, pU, aU, EU) {
      const cU = aU ? UU : UU.slice(0, EU);
      return {
        listed: cU,
        more: Math.max(0, pU - cU.length),
        canOpen: cU.length < UU.length
      }
    }

    function sU(UU, pU, aU, EU) {
      switch (pU.ffKind) {
        case "published": {
          const UU = EU.customGamePath({
            schematicId: pU.ffSchematicId,
            urlId: pU.ffGameUrlId,
            name: pU.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: pU.ffGameName,
              path: UU
            }
          }
        }
        case "achievements": {
          const UU = pU.ffKeys.map(EU.achievementTitle).find((UU => null !== UU));
          if (UU) {
            const aU = pU.ffCount - 1;
            return aU > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: UU,
                count: aU
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: UU
              },
              game: null
            }
          }
          return 1 === pU.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: pU.ffCount
            },
            game: null
          }
        }
        case "played": {
          var cU;
          const aU = hU((null !== (cU = pU.ffPlays) && void 0 !== cU ? cU : [pU]).map((pU => ({
            game: DU(UU, pU, EU),
            minutes: pU.ffMinutes
          }))));
          if (aU.length >= 2) {
            const UU = aU.map((UU => {
              let {
                game: pU,
                minutes: aU
              } = UU;
              return {
                game: pU,
                time: null === aU ? null : EU.formatMinutes(aU)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: UU
            }
          }
          const {
            game: XU,
            minutes: dU
          } = aU[0];
          return null === dU ? {
            key: "friendsFeed:played",
            values: {},
            game: XU
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: EU.formatMinutes(dU)
            },
            game: XU
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: pU.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: aU ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: pU.ffDays
            }, game: null
          }
      }
    }

    function hU(UU) {
      const pU = [];
      for (const aU of UU) {
        const UU = null === aU.game.path ? pU.find((UU => null === UU.game.path && UU.game.name === aU.game.name)) : void 0;
        UU ? UU.minutes = null === UU.minutes || null === aU.minutes ? null : UU.minutes + aU.minutes : pU.push({
          ...aU
        })
      }
      return pU.sort(((UU, pU) => {
        var aU, EU;
        return (null !== (aU = pU.minutes) && void 0 !== aU ? aU : -1) - (null !== (EU = UU.minutes) && void 0 !== EU ? EU : -1)
      }))
    }

    function DU(UU, pU, aU) {
      const EU = pU.ffPlayed;
      var cU;
      return "ffGame" in EU ? null !== (cU = aU.bloxdGame(EU.ffGame)) && void 0 !== cU ? cU : {
        name: UU("friendsFeed:aGame"),
        path: null
      } : null === EU.ffGameName || null === EU.ffSchematicId ? {
        name: UU("friendsFeed:aWorld"),
        path: null
      } : {
        name: EU.ffGameName,
        path: aU.customGamePath({
          schematicId: EU.ffSchematicId,
          urlId: EU.ffGameUrlId,
          name: EU.ffGameName
        })
      }
    }
    const vU = "\0";

    function AU(UU) {
      return UU.split(vU).map(((UU, pU) => pU % 2 === 1 ? {
        ffSlotName: UU
      } : {
        ffText: UU
      }))
    }

    function nU(UU, pU) {
      return pU.flatMap(((pU, aU) => {
        const EU = 0 === aU ? [] : [{
          ffText: UU("friendsFeed:listSeparator")
        }];
        if (null === pU.time) return [...EU, {
          ffGame: pU.game
        }];
        const cU = AU(UU("friendsFeed:gameFor", {
          game: `${vU}game${vU}`,
          time: pU.time
        })).map((UU => "ffText" in UU ? UU : {
          ffGame: pU.game
        }));
        return [...EU, ...cU]
      }))
    }

    function MU(UU, pU) {
      return AU(UU(pU.key, {
        ...pU.values,
        player: `${vU}player${vU}`,
        game: `${vU}game${vU}`,
        games: `${vU}games${vU}`,
        more: `${vU}more${vU}`
      })).flatMap((aU => {
        return "ffText" in aU ? [aU] : "games" === aU.ffSlotName ? nU(UU, null !== (EU = pU.games) && void 0 !== EU ? EU : []) : [{
          ffSlot: aU.ffSlotName
        }];
        var EU
      })).filter((UU => !("ffText" in UU) || "" !== UU.ffText))
    }

    function KU(UU) {
      const pU = new Date(UU);
      return pU.setHours(0, 0, 0, 0), pU.getTime()
    }

    function VU(UU) {
      const pU = UU.ffPlayed;
      return "ffGame" in pU || null !== pU.ffSchematicId ? "ffGame" in pU ? `g${pU.ffGame}` : `c${pU.ffSchematicId}` : null
    }

    function bU(UU) {
      switch (UU.ffKind) {
        case "played":
          return `${UU.ffPlayer}|played|${KU(UU.ffAt)}`;
        case "achievements":
          return `${UU.ffPlayer}|achievements|${KU(UU.ffAt)}`;
        default:
          return null
      }
    }

    function CU(UU, pU) {
      const aU = VU(pU),
        EU = null === aU ? -1 : UU.findIndex((UU => VU(UU) === aU));
      if (-1 === EU) return [...UU, pU];
      const cU = UU[EU],
        XU = null === cU.ffMinutes || null === pU.ffMinutes ? null : cU.ffMinutes + pU.ffMinutes;
      return UU.map(((UU, aU) => aU === EU ? {
        ...cU,
        ffAt: Math.max(cU.ffAt, pU.ffAt),
        ffMinutes: XU
      } : UU))
    }

    function rU(UU, pU) {
      var aU, EU;
      return (null !== (aU = pU.ffMinutes) && void 0 !== aU ? aU : -1) - (null !== (EU = UU.ffMinutes) && void 0 !== EU ? EU : -1) || pU.ffAt - UU.ffAt
    }

    function TU(UU, pU) {
      if ("played" === UU.ffKind && "played" === pU.ffKind) {
        const {
          ffPlays: aU,
          ...EU
        } = UU, cU = CU(null !== aU && void 0 !== aU ? aU : [EU], pU), XU = Math.max(UU.ffAt, pU.ffAt);
        if (1 === cU.length) return {
          ...cU[0],
          ffAt: XU
        };
        const dU = [...cU].sort(rU);
        return {
          ...dU[0],
          ffAt: XU,
          ffPlays: dU
        }
      }
      if ("achievements" === UU.ffKind && "achievements" === pU.ffKind) {
        const aU = Array.from(new Set([...UU.ffKeys, ...pU.ffKeys])).slice(0, EU.d);
        return {
          ...UU,
          ffAt: Math.max(UU.ffAt, pU.ffAt),
          ffKeys: aU,
          ffCount: UU.ffCount + pU.ffCount
        }
      }
      return UU
    }

    function fU(UU) {
      const pU = [],
        aU = new Map;
      for (const EU of WU(UU)) {
        const UU = bU(EU),
          cU = null === UU ? void 0 : aU.get(UU);
        void 0 === cU ? (null !== UU && aU.set(UU, pU.length), pU.push(EU)) : pU[cU] = TU(pU[cU], EU)
      }
      return pU
    }

    function WU(UU) {
      return UU.map((UU => {
        if ("streakMilestone" !== UU.ffKind && "streakLost" !== UU.ffKind || UU.ffAt % cU.h !== cU.h - 1) return UU;
        const pU = new Date(UU.ffAt),
          aU = new Date(pU.getUTCFullYear(), pU.getUTCMonth(), pU.getUTCDate(), 12).getTime();
        return {
          ...UU,
          ffAt: Math.min(UU.ffAt, aU)
        }
      })).sort(((UU, pU) => pU.ffAt - UU.ffAt))
    }

    function qU(UU) {
      const pU = [];
      for (const aU of UU) {
        const UU = KU(aU.ffAt),
          EU = pU[pU.length - 1];
        (null === EU || void 0 === EU ? void 0 : EU.dayStart) === UU ? EU.entries.push(aU) : pU.push({
          dayStart: UU,
          entries: [aU]
        })
      }
      return pU
    }

    function lU(UU, pU, aU, EU) {
      const cU = KU(EU);
      if (aU >= cU) return UU("friendsFeed:today");
      const XU = new Date(cU);
      return XU.setDate(XU.getDate() - 1), aU >= XU.getTime() ? UU("friendsFeed:yesterday") : new Date(aU).toLocaleDateString(pU, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10966: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      f: () => HU,
      g: () => hU
    });
    var EU = aU(76),
      cU = aU(2056),
      XU = aU(10973);

    function dU() {
      return aU.e(188).then((() => aU(44834)))
    }
    const HU = "own";

    function sU(UU, pU, aU) {
      return cU.e.setFriendsFeedPrivacy(UU, pU, aU)
    }

    function hU(UU, pU) {
      var aU;
      const [hU, DU] = (0, EU.useState)(null), [vU, AU] = (0, EU.useState)(null), nU = (0, EU.useRef)({
        userContext: UU,
        target: pU
      });
      nU.current = {
        userContext: UU,
        target: pU
      };
      const MU = (0, EU.useRef)(0),
        KU = (0, EU.useCallback)(((UU, pU) => {
          const aU = () => nU.current.userContext === UU && nU.current.target === pU;
          if (!aU()) return Promise.resolve(!1);
          const EU = ++MU.current;
          return AU(null), cU.e.getFriendsFeed(UU, pU === HU ? null : pU).then((cU => {
            if (EU !== MU.current || !aU()) return !1;
            const XU = null === cU.ffEntries ? null : {
              entries: cU.ffEntries,
              players: cU.ffPlayers,
              isOwn: pU === HU,
              viewerName: UU.getPlayerName(),
              fetchedAt: Date.now()
            };
            return DU({
              userContext: UU,
              target: pU,
              feed: XU,
              privacy: cU.ffPrivacy
            }), AU(null), !0
          }), (cU => (console.error("Failed to get the friends feed", cU), EU === MU.current && aU() && AU({
            userContext: UU,
            target: pU
          }), !1)))
        }), []),
        VU = (0, EU.useCallback)((() => {
          MU.current++
        }), []),
        bU = (0, EU.useCallback)((() => null === pU ? Promise.resolve(!1) : KU(UU, pU)), [UU, pU, KU]),
        {
          picks: CU,
          setPick: rU
        } = (0, XU.c)(UU, pU, sU, bU, "Failed to set friends feed privacy");
      (0, EU.useEffect)((() => {
        if (null !== pU) return dU(), KU(UU, pU), VU
      }), [UU, pU, KU, VU]);
      const TU = (null === hU || void 0 === hU ? void 0 : hU.target) === pU && hU.userContext === UU ? hU : null,
        fU = (0, EU.useMemo)((() => null !== TU && void 0 !== TU && TU.privacy ? {
          ...TU.privacy,
          ...CU
        } : null), [TU, CU]);
      let WU = "waiting";
      return TU ? WU = "answered" : (null === vU || void 0 === vU ? void 0 : vU.target) === pU && vU.userContext === UU && (WU = "failed"), {
        feed: null !== (aU = null === TU || void 0 === TU ? void 0 : TU.feed) && void 0 !== aU ? aU : null,
        privacy: fU,
        answer: WU,
        setPrivacy: rU,
        refetch: bU
      }
    }
  },
  10973: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(76),
      cU = aU(1897);

    function XU(UU, pU, aU) {
      const EU = {
        ...UU
      };
      return EU[pU] = aU, EU
    }

    function dU(UU, pU, aU, dU, HU) {
      const [sU, hU] = (0, EU.useState)(null), [DU, vU] = (0, EU.useState)(pU);
      DU !== pU && (vU(pU), hU(null));
      const AU = (0, EU.useRef)({}),
        nU = (0, EU.useRef)(0),
        MU = (0, EU.useRef)(null),
        KU = (0, EU.useRef)({}),
        VU = (0, EU.useRef)(!0);
      (0, EU.useEffect)((() => (VU.current = !0, () => {
        VU.current = !1
      })), []);
      const bU = (0, EU.useCallback)(((UU, pU, aU) => {
          hU((EU => {
            const cU = (null === EU || void 0 === EU ? void 0 : EU.userContext) === UU ? EU.bySection : {};
            return {
              userContext: UU,
              bySection: XU(cU, pU, aU)
            }
          }))
        }), []),
        CU = (0, EU.useCallback)(((pU, EU) => {
          var sU;
          const hU = ++nU.current;
          AU.current[pU] = hU, bU(UU, pU, EU);
          const DU = () => AU.current[pU] === hU,
            vU = () => {
              var aU;
              return (null === (aU = MU.current) || void 0 === aU ? void 0 : aU.userContext) === UU ? MU.current.bySection[pU] : void 0
            };
          KU.current[pU] = (null !== (sU = KU.current[pU]) && void 0 !== sU ? sU : Promise.resolve()).then((() => aU(UU, pU, EU))).then((() => {
            var aU;
            const cU = (null === (aU = MU.current) || void 0 === aU ? void 0 : aU.userContext) === UU ? MU.current.bySection : {};
            MU.current = {
              userContext: UU,
              bySection: XU(cU, pU, EU)
            }, DU() && dU(pU)
          }), (aU => {
            if (console.error(HU, pU, aU), DU()) {
              if (VU.current) {
                bU(UU, pU, vU());
                const EU = null === aU || void 0 === aU ? void 0 : aU.errorMessageForUser;
                cU.NotificationProvider.showAlertPopup({
                  title: null !== EU && void 0 !== EU ? EU : "general:error",
                  confirmText: "general:ok"
                })
              }
              dU(pU).then((aU => {
                aU && VU.current && DU() && bU(UU, pU, void 0)
              }))
            }
          }))
        }), [UU, aU, dU, HU, bU]);
      return {
        picks: (0, EU.useMemo)((() => {
          const pU = {},
            aU = (null === sU || void 0 === sU ? void 0 : sU.userContext) === UU ? sU.bySection : {};
          for (const UU of Object.keys(aU)) {
            const EU = aU[UU];
            void 0 !== EU && (pU[UU] = EU)
          }
          return pU
        }), [sU, UU]),
        setPick: CU
      }
    }
  },
  10960: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU,
      h: () => cU,
      j: () => XU
    });
    const EU = 50,
      cU = ["gameAndTime", "gameOnly", "hidden"],
      XU = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);