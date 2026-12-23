export const id = 184;
export const ids = [184];
export const modules = {
  10131: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => BV
    });
    var kV = FV(76),
      iV = FV(2054),
      lV = FV(797),
      fV = FV(2645),
      KV = FV(1422),
      yV = FV(7623),
      IV = FV(1565),
      dV = FV(1897),
      XV = FV(1988),
      MV = FV(2043),
      LV = FV(1979),
      jV = FV(7053),
      RV = FV(1472),
      eV = FV(1414),
      gV = FV.n(eV),
      YV = FV(1664),
      wV = FV(1649),
      oV = FV(2941),
      OV = FV(10137),
      tV = FV(1444);
    const qV = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      AV = Object.keys(qV);

    function TV(VV) {
      let {
        hidden: GV,
        setHidden: FV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)(), [lV, fV] = (0, kV.useState)(!1), KV = (0, kV.useRef)(null), yV = (0, kV.useRef)(null), XV = (0, kV.useCallback)((() => {
        fV(!1)
      }), []);
      (0, oV.e)(KV, XV), (0, YV.v)("popup", yV, XV, lV), (0, kV.useEffect)((() => {
        if (!lV) return;
        const VV = VV => {
          "Escape" === VV.key && (VV.stopPropagation(), XV())
        };
        return window.addEventListener("keydown", VV, !0), () => {
          window.removeEventListener("keydown", VV, !0)
        }
      }), [lV, XV]);
      return (0, tV.jsxs)("div", {
        ref: KV,
        className: "FriendsFeedFilter",
        onClick: VV => {
          VV.target === VV.currentTarget && fV(!lV)
        },
        children: [(0, tV.jsxs)(LV.d, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: lV,
          onClick: () => {
            fV(!lV)
          },
          children: [iV("friendsFeed:filter"), (0, tV.jsx)(dV.e, {
            name: lV ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), lV && (0, tV.jsx)(wV.e, {
          level: 3,
          surface: "raised",
          ref: yV,
          className: "FriendsFeedFilterMenu",
          children: AV.map((VV => (0, tV.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, tV.jsxs)("span", {
              className: gV()("FriendsFeedFilterTick", !GV.has(VV) && "FriendsFeedFilterTickChecked"),
              children: [(0, tV.jsx)("input", {
                type: "checkbox",
                checked: !GV.has(VV),
                onChange: () => {
                  (VV => {
                    const kV = new Set(GV);
                    kV.has(VV) ? kV.delete(VV) : kV.add(VV), FV(kV)
                  })(VV)
                }
              }), (0, tV.jsx)(dV.e, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, tV.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${VV}`,
              children: (0, tV.jsx)(dV.e, {
                name: OV.f[VV]
              })
            }), (0, tV.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: iV(qV[VV])
            })]
          }, VV)))
        })]
      })
    }
    var cV = FV(10151);
    const pV = new Set,
      aV = (0, kV.lazy)((() => (0, cV.c)().then((VV => ({
        default: VV.FriendsFeedList
      })))));

    function BV() {
      const {
        t: VV
      } = (0, IV.D)(), GV = (0, MV.useNavigatePreserveSearch)(), FV = (0, iV.o)(), {
        userContext: eV,
        isUserContextUpdating: gV
      } = (0, RV.e)(), {
        feed: YV,
        answer: wV,
        refetch: oV
      } = (0, cV.e)(eV, gV ? null : cV.d), [OV, qV] = (0, kV.useState)(pV);
      (0, kV.useEffect)((() => {
        fV.gameBridge.send("leaveGame", {
          reloadPath: null
        }), KV.f.close({
          gameState: "landingPage"
        })
      }), [FV.key]);
      const AV = (0, lV.h)({
          name: eV.getPlayerName()
        }),
        aV = () => {
          const VV = (0, MV.getPreviousLocation)();
          gV ? (0, MV.navigateToHomePage)() : null === VV || VV.startsWith("/play") ? GV(AV) : GV(-1)
        };
      (0, jV.e)(aV);
      const BV = "answered" === wV && (null === YV || 0 === YV.entries.length);
      return (0, kV.useEffect)((() => {
        BV && GV(AV, {
          replace: !0
        })
      }), [BV, GV, AV]), (0, tV.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, tV.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, tV.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${yV})`
            }
          })
        }), (0, tV.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, tV.jsx)(LV.c, {
            onClick: aV,
            children: VV("general:back")
          })
        }), (0, tV.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, tV.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, tV.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: VV("friendsFeed:title")
            }), YV && YV.entries.length > 0 && (0, tV.jsx)(TV, {
              hidden: OV,
              setHidden: qV
            })]
          }), "failed" === wV && (0, tV.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, tV.jsx)(dV.e, {
              name: "face-dizzy"
            }), (0, tV.jsx)("div", {
              children: VV("friendsFeed:loadFailed")
            }), (0, tV.jsx)(LV.d, {
              onClick: () => {
                oV()
              },
              children: VV("general:tryAgain")
            })]
          }), "waiting" === wV && (0, tV.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, tV.jsx)(XV.c, {})
          }), YV && YV.entries.length > 0 && (0, tV.jsx)(mV, {
            feed: YV,
            hiddenKinds: OV
          })]
        })]
      })
    }

    function mV(VV) {
      let {
        feed: GV,
        hiddenKinds: FV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)(), lV = (0, kV.useMemo)((() => (0, OV.u)(GV.entries)), [GV]), fV = (0, kV.useMemo)((() => lV.filter((VV => !FV.has(VV.ffKind)))), [lV, FV]);
      return 0 === fV.length ? (0, tV.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: iV("friendsFeed:filteredEmpty")
      }) : (0, tV.jsx)(kV.Suspense, {
        fallback: (0, tV.jsx)(XV.c, {}),
        children: (0, tV.jsx)(aV, {
          feed: GV,
          entries: fV,
          expanded: !0
        })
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
  },
  10151: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      d: () => KV,
      e: () => IV
    });
    var kV = FV(76),
      iV = FV(2019),
      lV = FV(10158);

    function fV() {
      return FV.e(185).then((() => FV(43859)))
    }
    const KV = "own";

    function yV(VV, GV, FV) {
      return iV.e.setFriendsFeedPrivacy(VV, GV, FV)
    }

    function IV(VV, GV) {
      var FV;
      const [IV, dV] = (0, kV.useState)(null), [XV, MV] = (0, kV.useState)(null), LV = (0, kV.useRef)({
        userContext: VV,
        target: GV
      });
      LV.current = {
        userContext: VV,
        target: GV
      };
      const jV = (0, kV.useRef)(0),
        RV = (0, kV.useCallback)(((VV, GV) => {
          const FV = () => LV.current.userContext === VV && LV.current.target === GV;
          if (!FV()) return Promise.resolve(!1);
          const kV = ++jV.current;
          return MV(null), iV.e.getFriendsFeed(VV, GV === KV ? null : GV).then((iV => {
            if (kV !== jV.current || !FV()) return !1;
            const lV = null === iV.ffEntries ? null : {
              entries: iV.ffEntries,
              players: iV.ffPlayers,
              isOwn: GV === KV,
              viewerName: VV.getPlayerName(),
              fetchedAt: Date.now()
            };
            return dV({
              userContext: VV,
              target: GV,
              feed: lV,
              privacy: iV.ffPrivacy
            }), MV(null), !0
          }), (iV => (console.error("Failed to get the friends feed", iV), kV === jV.current && FV() && MV({
            userContext: VV,
            target: GV
          }), !1)))
        }), []),
        eV = (0, kV.useCallback)((() => {
          jV.current++
        }), []),
        gV = (0, kV.useCallback)((() => null === GV ? Promise.resolve(!1) : RV(VV, GV)), [VV, GV, RV]),
        {
          picks: YV,
          setPick: wV
        } = (0, lV.c)(VV, GV, yV, gV, "Failed to set friends feed privacy");
      (0, kV.useEffect)((() => {
        if (null !== GV) return fV(), RV(VV, GV), eV
      }), [VV, GV, RV, eV]);
      const oV = (null === IV || void 0 === IV ? void 0 : IV.target) === GV && IV.userContext === VV ? IV : null,
        OV = (0, kV.useMemo)((() => null !== oV && void 0 !== oV && oV.privacy ? {
          ...oV.privacy,
          ...YV
        } : null), [oV, YV]);
      let tV = "waiting";
      return oV ? tV = "answered" : (null === XV || void 0 === XV ? void 0 : XV.target) === GV && XV.userContext === VV && (tV = "failed"), {
        feed: null !== (FV = null === oV || void 0 === oV ? void 0 : oV.feed) && void 0 !== FV ? FV : null,
        privacy: OV,
        answer: tV,
        setPrivacy: wV,
        refetch: gV
      }
    }
  },
  10158: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(76),
      iV = FV(1863);

    function lV(VV, GV, FV) {
      const kV = {
        ...VV
      };
      return kV[GV] = FV, kV
    }

    function fV(VV, GV, FV, fV, KV) {
      const [yV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(GV);
      dV !== GV && (XV(GV), IV(null));
      const MV = (0, kV.useRef)({}),
        LV = (0, kV.useRef)(0),
        jV = (0, kV.useRef)(null),
        RV = (0, kV.useRef)({}),
        eV = (0, kV.useRef)(!0);
      (0, kV.useEffect)((() => (eV.current = !0, () => {
        eV.current = !1
      })), []);
      const gV = (0, kV.useCallback)(((VV, GV, FV) => {
          IV((kV => {
            const iV = (null === kV || void 0 === kV ? void 0 : kV.userContext) === VV ? kV.bySection : {};
            return {
              userContext: VV,
              bySection: lV(iV, GV, FV)
            }
          }))
        }), []),
        YV = (0, kV.useCallback)(((GV, kV) => {
          var yV;
          const IV = ++LV.current;
          MV.current[GV] = IV, gV(VV, GV, kV);
          const dV = () => MV.current[GV] === IV;
          RV.current[GV] = (null !== (yV = RV.current[GV]) && void 0 !== yV ? yV : Promise.resolve()).then((() => FV(VV, GV, kV))).then((() => {
            var FV;
            const iV = (null === (FV = jV.current) || void 0 === FV ? void 0 : FV.userContext) === VV ? jV.current.bySection : {};
            jV.current = {
              userContext: VV,
              bySection: lV(iV, GV, kV)
            }, dV() && fV(GV)
          }), (FV => {
            if (console.error(KV, GV, FV), dV()) {
              if (eV.current) {
                gV(VV, GV, (() => {
                  var FV;
                  return (null === (FV = jV.current) || void 0 === FV ? void 0 : FV.userContext) === VV ? jV.current.bySection[GV] : void 0
                })());
                const kV = null === FV || void 0 === FV ? void 0 : FV.errorMessageForUser;
                iV.NotificationProvider.showAlertPopup({
                  title: null !== kV && void 0 !== kV ? kV : "general:error",
                  confirmText: "general:ok"
                })
              }
              fV(GV).then((FV => {
                FV && eV.current && dV() && gV(VV, GV, void 0)
              }))
            }
          }))
        }), [VV, FV, fV, KV, gV]);
      return {
        picks: (0, kV.useMemo)((() => {
          const GV = {},
            FV = (null === yV || void 0 === yV ? void 0 : yV.userContext) === VV ? yV.bySection : {};
          for (const VV of Object.keys(FV)) {
            const kV = FV[VV];
            void 0 !== kV && (GV[VV] = kV)
          }
          return GV
        }), [yV, VV]),
        setPick: YV
      }
    }
  },
  10145: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      i: () => iV,
      m: () => lV
    });
    const kV = 50,
      iV = ["gameAndTime", "gameOnly", "hidden"],
      lV = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);