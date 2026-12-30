export const id = 186;
export const ids = [186];
export const modules = {
  10928: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => JK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(7949),
      XK = iK(59),
      VK = iK(2037),
      rK = iK(2742),
      QK = iK(1342),
      WK = iK(7958),
      UK = iK(1496),
      vK = iK(1884),
      sK = iK(1988),
      jK = iK(2029),
      tK = iK(1974),
      RK = iK(7725),
      cK = iK(8030),
      PK = iK(1397),
      uK = iK(1591),
      YK = iK(1574),
      qK = iK(3060),
      gK = iK(10930),
      IK = iK(2319),
      LK = iK(1368);
    const HK = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      hK = Object.keys(HK);

    function NK(KK) {
      let {
        hidden: wK,
        setHidden: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)(), [AK, VK] = (0, XK.useState)(!1), rK = (0, XK.useRef)(null), QK = (0, XK.useRef)(null), WK = (0, XK.useCallback)((() => {
        VK(!1)
      }), []);
      (0, qK.c)(rK, WK), (0, uK.m)("popup", QK, WK, AK), (0, XK.useEffect)((() => {
        if (!AK) return;
        const KK = KK => {
          "Escape" === KK.key && (KK.stopPropagation(), WK())
        };
        return window.addEventListener("keydown", KK, !0), () => {
          window.removeEventListener("keydown", KK, !0)
        }
      }), [AK, WK]);
      return (0, LK.jsxs)("div", {
        ref: rK,
        className: "FriendsFeedFilter",
        onClick: KK => {
          KK.target === KK.currentTarget && ((0, IK.p)(), VK(!AK))
        },
        children: [(0, LK.jsxs)(tK.f, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: AK,
          onClick: () => {
            VK(!AK)
          },
          children: [pK("friendsFeed:filter"), (0, LK.jsx)(vK.b, {
            name: AK ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), AK && (0, LK.jsx)(YK.d, {
          level: 3,
          surface: "raised",
          ref: QK,
          className: "FriendsFeedFilterMenu",
          children: hK.map((KK => (0, LK.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, LK.jsxs)("span", {
              className: aK()("FriendsFeedFilterTick", !wK.has(KK) && "FriendsFeedFilterTickChecked"),
              children: [(0, LK.jsx)("input", {
                type: "checkbox",
                checked: !wK.has(KK),
                onChange: () => {
                  (KK => {
                    const pK = new Set(wK);
                    pK.has(KK) ? pK.delete(KK) : pK.add(KK), iK(pK)
                  })(KK)
                }
              }), (0, LK.jsx)(vK.b, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, LK.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${KK}`,
              children: (0, LK.jsx)(vK.b, {
                name: gK.g[KK]
              })
            }), (0, LK.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: pK(HK[KK])
            })]
          }, KK)))
        })]
      })
    }
    var bK = iK(10938);
    const CK = new Set,
      DK = (0, XK.lazy)((() => (0, bK.c)().then((KK => ({
        default: KK.FriendsFeedList
      })))));

    function JK() {
      const {
        t: KK
      } = (0, UK.C)(), wK = (0, jK.useNavigatePreserveSearch)(), iK = (0, VK.r)(), {
        userContext: pK,
        isUserContextUpdating: uK
      } = (0, PK.c)(), {
        feed: YK,
        answer: qK,
        refetch: gK
      } = (0, bK.h)(pK, uK ? null : bK.f), [IK, HK] = (0, XK.useState)(CK);
      (0, XK.useEffect)((() => {
        rK.gameBridge.send("leaveGame", {
          reloadPath: null
        }), QK.h.close({
          gameState: "landingPage"
        })
      }), [iK.key]);
      const hK = (0, cK.h)(),
        DK = (0, cK.j)(hK);
      (0, RK.c)(DK);
      const JK = "answered" === qK && (null === YK || 0 === YK.entries.length);
      return (0, XK.useEffect)((() => {
        JK && wK(hK, {
          replace: !0
        })
      }), [JK, wK, hK]), (0, LK.jsxs)("div", {
        className: aK()("FriendsFeedPage", (0, AK.o)()),
        children: [(0, LK.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, LK.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${WK})`
            }
          })
        }), (0, LK.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, LK.jsx)(tK.b, {
            onClick: DK,
            children: KK("general:back")
          })
        }), (0, LK.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, LK.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, LK.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: KK("friendsFeed:title")
            }), YK && YK.entries.length > 0 && (0, LK.jsx)(NK, {
              hidden: IK,
              setHidden: HK
            })]
          }), "failed" === qK && (0, LK.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, LK.jsx)(vK.b, {
              name: "face-dizzy"
            }), (0, LK.jsx)("div", {
              children: KK("friendsFeed:loadFailed")
            }), (0, LK.jsx)(tK.f, {
              onClick: () => {
                gK()
              },
              children: KK("general:tryAgain")
            })]
          }), "waiting" === qK && (0, LK.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, LK.jsx)(sK.e, {})
          }), YK && YK.entries.length > 0 && (0, LK.jsx)(MK, {
            feed: YK,
            hiddenKinds: IK
          })]
        })]
      })
    }

    function MK(KK) {
      let {
        feed: wK,
        hiddenKinds: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)(), aK = (0, XK.useMemo)((() => (0, gK.o)(wK.entries)), [wK]), AK = (0, XK.useMemo)((() => aK.filter((KK => !iK.has(KK.ffKind)))), [aK, iK]);
      return 0 === AK.length ? (0, LK.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: pK("friendsFeed:filteredEmpty")
      }) : (0, LK.jsx)(XK.Suspense, {
        fallback: (0, LK.jsx)(sK.e, {}),
        children: (0, LK.jsx)(DK, {
          feed: wK,
          entries: AK,
          expanded: !0
        })
      })
    }
  },
  10930: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      g: () => AK,
      h: () => YK,
      j: () => rK,
      m: () => VK,
      n: () => uK,
      o: () => PK,
      s: () => vK
    });
    var pK = iK(10936),
      aK = iK(146);
    const AK = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      XK = 3;

    function VK(KK, wK, iK, pK) {
      const aK = iK ? KK : KK.slice(0, pK);
      return {
        listed: aK,
        more: Math.max(0, wK - aK.length),
        canOpen: aK.length < KK.length
      }
    }

    function rK(KK, wK, iK, pK) {
      switch (wK.ffKind) {
        case "published": {
          const KK = pK.customGamePath({
            schematicId: wK.ffSchematicId,
            urlId: wK.ffGameUrlId,
            name: wK.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: wK.ffGameName,
              path: KK
            }
          }
        }
        case "achievements": {
          const KK = wK.ffKeys.map(pK.achievementTitle).find((KK => null !== KK));
          if (KK) {
            const iK = wK.ffCount - 1;
            return iK > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: KK,
                count: iK
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: KK
              },
              game: null
            }
          }
          return 1 === wK.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: wK.ffCount
            },
            game: null
          }
        }
        case "played": {
          var aK;
          const iK = function(KK) {
            const wK = [];
            for (const iK of KK) {
              const KK = null === iK.game.path ? wK.find((KK => null === KK.game.path && KK.game.name === iK.game.name)) : void 0;
              KK ? KK.minutes = null === KK.minutes || null === iK.minutes ? null : KK.minutes + iK.minutes : wK.push({
                ...iK
              })
            }
            return wK.sort(((KK, wK) => {
              var iK, pK;
              return (null !== (iK = wK.minutes) && void 0 !== iK ? iK : -1) - (null !== (pK = KK.minutes) && void 0 !== pK ? pK : -1)
            }))
          }((null !== (aK = wK.ffPlays) && void 0 !== aK ? aK : [wK]).map((wK => ({
            game: QK(KK, wK, pK),
            minutes: wK.ffMinutes
          }))));
          if (iK.length >= 2) {
            const KK = iK.map((KK => {
              let {
                game: wK,
                minutes: iK
              } = KK;
              return {
                game: wK,
                time: null === iK ? null : pK.formatMinutes(iK)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: KK
            }
          }
          const {
            game: AK,
            minutes: XK
          } = iK[0];
          return null === XK ? {
            key: "friendsFeed:played",
            values: {},
            game: AK
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: pK.formatMinutes(XK)
            },
            game: AK
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: wK.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: iK ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: wK.ffDays
            }, game: null
          }
      }
    }

    function QK(KK, wK, iK) {
      const pK = wK.ffPlayed;
      var aK;
      return "ffGame" in pK ? null !== (aK = iK.bloxdGame(pK.ffGame)) && void 0 !== aK ? aK : {
        name: KK("friendsFeed:aGame"),
        path: null
      } : null === pK.ffGameName || null === pK.ffSchematicId ? {
        name: KK("friendsFeed:aWorld"),
        path: null
      } : {
        name: pK.ffGameName,
        path: iK.customGamePath({
          schematicId: pK.ffSchematicId,
          urlId: pK.ffGameUrlId,
          name: pK.ffGameName
        })
      }
    }
    const WK = "\0";

    function UK(KK) {
      return KK.split(WK).map(((KK, wK) => wK % 2 === 1 ? {
        ffSlotName: KK
      } : {
        ffText: KK
      }))
    }

    function vK(KK, wK) {
      return UK(KK(wK.key, {
        ...wK.values,
        player: `${WK}player${WK}`,
        game: `${WK}game${WK}`,
        games: `${WK}games${WK}`,
        more: `${WK}more${WK}`
      })).flatMap((iK => {
        return "ffText" in iK ? [iK] : "games" === iK.ffSlotName ? function(KK, wK) {
          return wK.flatMap(((wK, iK) => {
            const pK = 0 === iK ? [] : [{
              ffText: KK("friendsFeed:listSeparator")
            }];
            if (null === wK.time) return [...pK, {
              ffGame: wK.game
            }];
            const aK = UK(KK("friendsFeed:gameFor", {
              game: `${WK}game${WK}`,
              time: wK.time
            })).map((KK => "ffText" in KK ? KK : {
              ffGame: wK.game
            }));
            return [...pK, ...aK]
          }))
        }(KK, null !== (pK = wK.games) && void 0 !== pK ? pK : []) : [{
          ffSlot: iK.ffSlotName
        }];
        var pK
      })).filter((KK => !("ffText" in KK) || "" !== KK.ffText))
    }

    function sK(KK) {
      const wK = new Date(KK);
      return wK.setHours(0, 0, 0, 0), wK.getTime()
    }

    function jK(KK) {
      const wK = KK.ffPlayed;
      return "ffGame" in wK || null !== wK.ffSchematicId ? "ffGame" in wK ? `g${wK.ffGame}` : `c${wK.ffSchematicId}` : null
    }

    function tK(KK) {
      switch (KK.ffKind) {
        case "played":
          return `${KK.ffPlayer}|played|${sK(KK.ffAt)}`;
        case "achievements":
          return `${KK.ffPlayer}|achievements|${sK(KK.ffAt)}`;
        default:
          return null
      }
    }

    function RK(KK, wK) {
      var iK, pK;
      return (null !== (iK = wK.ffMinutes) && void 0 !== iK ? iK : -1) - (null !== (pK = KK.ffMinutes) && void 0 !== pK ? pK : -1) || wK.ffAt - KK.ffAt
    }

    function cK(KK, wK) {
      if ("played" === KK.ffKind && "played" === wK.ffKind) {
        const {
          ffPlays: iK,
          ...pK
        } = KK, aK = function(KK, wK) {
          const iK = jK(wK),
            pK = null === iK ? -1 : KK.findIndex((KK => jK(KK) === iK));
          if (-1 === pK) return [...KK, wK];
          const aK = KK[pK],
            AK = null === aK.ffMinutes || null === wK.ffMinutes ? null : aK.ffMinutes + wK.ffMinutes;
          return KK.map(((KK, iK) => iK === pK ? {
            ...aK,
            ffAt: Math.max(aK.ffAt, wK.ffAt),
            ffMinutes: AK
          } : KK))
        }(null !== iK && void 0 !== iK ? iK : [pK], wK), AK = Math.max(KK.ffAt, wK.ffAt);
        if (1 === aK.length) return {
          ...aK[0],
          ffAt: AK
        };
        const XK = [...aK].sort(RK);
        return {
          ...XK[0],
          ffAt: AK,
          ffPlays: XK
        }
      }
      if ("achievements" === KK.ffKind && "achievements" === wK.ffKind) {
        const iK = Array.from(new Set([...KK.ffKeys, ...wK.ffKeys])).slice(0, pK.d);
        return {
          ...KK,
          ffAt: Math.max(KK.ffAt, wK.ffAt),
          ffKeys: iK,
          ffCount: KK.ffCount + wK.ffCount
        }
      }
      return KK
    }

    function PK(KK) {
      const wK = [],
        iK = new Map;
      for (const pK of function(KK) {
          return KK.map((KK => {
            if ("streakMilestone" !== KK.ffKind && "streakLost" !== KK.ffKind || KK.ffAt % aK.d !== aK.d - 1) return KK;
            const wK = new Date(KK.ffAt),
              iK = new Date(wK.getUTCFullYear(), wK.getUTCMonth(), wK.getUTCDate(), 12).getTime();
            return {
              ...KK,
              ffAt: Math.min(KK.ffAt, iK)
            }
          })).sort(((KK, wK) => wK.ffAt - KK.ffAt))
        }(KK)) {
        const KK = tK(pK),
          aK = null === KK ? void 0 : iK.get(KK);
        void 0 === aK ? (null !== KK && iK.set(KK, wK.length), wK.push(pK)) : wK[aK] = cK(wK[aK], pK)
      }
      return wK
    }

    function uK(KK) {
      const wK = [];
      for (const iK of KK) {
        const KK = sK(iK.ffAt),
          pK = wK[wK.length - 1];
        (null === pK || void 0 === pK ? void 0 : pK.dayStart) === KK ? pK.entries.push(iK) : wK.push({
          dayStart: KK,
          entries: [iK]
        })
      }
      return wK
    }

    function YK(KK, wK, iK, pK) {
      const aK = sK(pK);
      if (iK >= aK) return KK("friendsFeed:today");
      const AK = new Date(aK);
      return AK.setDate(AK.getDate() - 1), iK >= AK.getTime() ? KK("friendsFeed:yesterday") : new Date(iK).toLocaleDateString(wK, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10938: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      f: () => VK,
      h: () => QK
    });
    var pK = iK(59),
      aK = iK(2018),
      AK = iK(10942);

    function XK() {
      return iK.e(187).then((() => iK(44327)))
    }
    const VK = "own";

    function rK(KK, wK, iK) {
      return aK.e.setFriendsFeedPrivacy(KK, wK, iK)
    }

    function QK(KK, wK) {
      var iK;
      const [QK, WK] = (0, pK.useState)(null), [UK, vK] = (0, pK.useState)(null), sK = (0, pK.useRef)({
        userContext: KK,
        target: wK
      });
      sK.current = {
        userContext: KK,
        target: wK
      };
      const jK = (0, pK.useRef)(0),
        tK = (0, pK.useCallback)(((KK, wK) => {
          const iK = () => sK.current.userContext === KK && sK.current.target === wK;
          if (!iK()) return Promise.resolve(!1);
          const pK = ++jK.current;
          return vK(null), aK.e.getFriendsFeed(KK, wK === VK ? null : wK).then((aK => {
            if (pK !== jK.current || !iK()) return !1;
            const AK = null === aK.ffEntries ? null : {
              entries: aK.ffEntries,
              players: aK.ffPlayers,
              isOwn: wK === VK,
              viewerName: KK.getPlayerName(),
              fetchedAt: Date.now()
            };
            return WK({
              userContext: KK,
              target: wK,
              feed: AK,
              privacy: aK.ffPrivacy
            }), vK(null), !0
          }), (aK => (console.error("Failed to get the friends feed", aK), pK === jK.current && iK() && vK({
            userContext: KK,
            target: wK
          }), !1)))
        }), []),
        RK = (0, pK.useCallback)((() => {
          jK.current++
        }), []),
        cK = (0, pK.useCallback)((() => null === wK ? Promise.resolve(!1) : tK(KK, wK)), [KK, wK, tK]),
        {
          picks: PK,
          setPick: uK
        } = (0, AK.e)(KK, wK, rK, cK, "Failed to set friends feed privacy");
      (0, pK.useEffect)((() => {
        if (null !== wK) return XK(), tK(KK, wK), RK
      }), [KK, wK, tK, RK]);
      const YK = (null === QK || void 0 === QK ? void 0 : QK.target) === wK && QK.userContext === KK ? QK : null,
        qK = (0, pK.useMemo)((() => null !== YK && void 0 !== YK && YK.privacy ? {
          ...YK.privacy,
          ...PK
        } : null), [YK, PK]);
      let gK = "waiting";
      return YK ? gK = "answered" : (null === UK || void 0 === UK ? void 0 : UK.target) === wK && UK.userContext === KK && (gK = "failed"), {
        feed: null !== (iK = null === YK || void 0 === YK ? void 0 : YK.feed) && void 0 !== iK ? iK : null,
        privacy: qK,
        answer: gK,
        setPrivacy: uK,
        refetch: cK
      }
    }
  },
  10942: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    var pK = iK(59),
      aK = iK(1854);

    function AK(KK, wK, iK) {
      const pK = {
        ...KK
      };
      return pK[wK] = iK, pK
    }

    function XK(KK, wK, iK, XK, VK) {
      const [rK, QK] = (0, pK.useState)(null), [WK, UK] = (0, pK.useState)(wK);
      WK !== wK && (UK(wK), QK(null));
      const vK = (0, pK.useRef)({}),
        sK = (0, pK.useRef)(0),
        jK = (0, pK.useRef)(null),
        tK = (0, pK.useRef)({}),
        RK = (0, pK.useRef)(!0);
      (0, pK.useEffect)((() => (RK.current = !0, () => {
        RK.current = !1
      })), []);
      const cK = (0, pK.useCallback)(((KK, wK, iK) => {
          QK((pK => {
            const aK = (null === pK || void 0 === pK ? void 0 : pK.userContext) === KK ? pK.bySection : {};
            return {
              userContext: KK,
              bySection: AK(aK, wK, iK)
            }
          }))
        }), []),
        PK = (0, pK.useCallback)(((wK, pK) => {
          var rK;
          const QK = ++sK.current;
          vK.current[wK] = QK, cK(KK, wK, pK);
          const WK = () => vK.current[wK] === QK;
          tK.current[wK] = (null !== (rK = tK.current[wK]) && void 0 !== rK ? rK : Promise.resolve()).then((() => iK(KK, wK, pK))).then((() => {
            var iK;
            const aK = (null === (iK = jK.current) || void 0 === iK ? void 0 : iK.userContext) === KK ? jK.current.bySection : {};
            jK.current = {
              userContext: KK,
              bySection: AK(aK, wK, pK)
            }, WK() && XK(wK)
          }), (iK => {
            if (console.error(VK, wK, iK), WK()) {
              if (RK.current) {
                cK(KK, wK, (() => {
                  var iK;
                  return (null === (iK = jK.current) || void 0 === iK ? void 0 : iK.userContext) === KK ? jK.current.bySection[wK] : void 0
                })());
                const pK = null === iK || void 0 === iK ? void 0 : iK.errorMessageForUser;
                aK.NotificationProvider.showAlertPopup({
                  title: null !== pK && void 0 !== pK ? pK : "general:error",
                  confirmText: "general:ok"
                })
              }
              XK(wK).then((iK => {
                iK && RK.current && WK() && cK(KK, wK, void 0)
              }))
            }
          }))
        }), [KK, iK, XK, VK, cK]);
      return {
        picks: (0, pK.useMemo)((() => {
          const wK = {},
            iK = (null === rK || void 0 === rK ? void 0 : rK.userContext) === KK ? rK.bySection : {};
          for (const KK of Object.keys(iK)) {
            const pK = iK[KK];
            void 0 !== pK && (wK[KK] = pK)
          }
          return wK
        }), [rK, KK]),
        setPick: PK
      }
    }
  },
  10936: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      f: () => aK,
      g: () => AK
    });
    const pK = 50,
      aK = ["gameAndTime", "gameOnly", "hidden"],
      AK = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);