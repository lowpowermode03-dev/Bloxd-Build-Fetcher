export const id = 183;
export const ids = [183];
export const modules = {
  10041: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => kF
    });
    var EF = yF(70),
      VF = yF(2014),
      UF = yF(725),
      ZF = yF(2639),
      pF = yF(1309),
      uF = yF(7540),
      HF = yF(1469),
      NF = yF(1824),
      rF = yF(1945),
      AF = yF(2001),
      CF = yF(1936),
      JF = yF(7023),
      GF = yF(1374),
      eF = yF(1302),
      bF = yF.n(eF),
      vF = yF(1563),
      QF = yF(1546),
      MF = yF(2920),
      wF = yF(10045),
      aF = yF(1343);
    const RF = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      qF = Object.keys(RF);

    function gF(FF) {
      let {
        hidden: LF,
        setHidden: yF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)(), [UF, ZF] = (0, EF.useState)(!1), pF = (0, EF.useRef)(null), uF = (0, EF.useRef)(null), rF = (0, EF.useCallback)((() => {
        ZF(!1)
      }), []);
      (0, MF.e)(pF, rF), (0, vF.p)("popup", uF, rF, UF), (0, EF.useEffect)((() => {
        if (!UF) return;
        const FF = FF => {
          "Escape" === FF.key && (FF.stopPropagation(), rF())
        };
        return window.addEventListener("keydown", FF, !0), () => {
          window.removeEventListener("keydown", FF, !0)
        }
      }), [UF, rF]);
      return (0, aF.jsxs)("div", {
        ref: pF,
        className: "FriendsFeedFilter",
        onClick: FF => {
          FF.target === FF.currentTarget && ZF(!UF)
        },
        children: [(0, aF.jsxs)(CF.d, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: UF,
          onClick: () => {
            ZF(!UF)
          },
          children: [VF("friendsFeed:filter"), (0, aF.jsx)(NF.b, {
            name: UF ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), UF && (0, aF.jsx)(QF.d, {
          level: 3,
          surface: "raised",
          ref: uF,
          className: "FriendsFeedFilterMenu",
          children: qF.map((FF => (0, aF.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, aF.jsxs)("span", {
              className: bF()("FriendsFeedFilterTick", !LF.has(FF) && "FriendsFeedFilterTickChecked"),
              children: [(0, aF.jsx)("input", {
                type: "checkbox",
                checked: !LF.has(FF),
                onChange: () => {
                  (FF => {
                    const EF = new Set(LF);
                    EF.has(FF) ? EF.delete(FF) : EF.add(FF), yF(EF)
                  })(FF)
                }
              }), (0, aF.jsx)(NF.b, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, aF.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${FF}`,
              children: (0, aF.jsx)(NF.b, {
                name: wF.f[FF]
              })
            }), (0, aF.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: VF(RF[FF])
            })]
          }, FF)))
        })]
      })
    }
    var fF = yF(10058);
    const tF = new Set,
      XF = (0, EF.lazy)((() => (0, fF.e)().then((FF => ({
        default: FF.FriendsFeedList
      })))));

    function kF() {
      const {
        t: FF
      } = (0, HF.H)(), LF = (0, AF.useNavigatePreserveSearch)(), yF = (0, VF.l)(), {
        userContext: eF,
        isUserContextUpdating: bF
      } = (0, GF.e)(), {
        feed: vF,
        answer: QF,
        refetch: MF
      } = (0, fF.k)(eF, bF ? null : fF.i), [wF, RF] = (0, EF.useState)(tF);
      (0, EF.useEffect)((() => {
        ZF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), pF.e.close({
          gameState: "landingPage"
        })
      }), [yF.key]);
      const qF = (0, UF.g)({
          name: eF.getPlayerName()
        }),
        XF = () => {
          const FF = (0, AF.getPreviousLocation)();
          bF ? (0, AF.navigateToHomePage)() : null === FF || FF.startsWith("/play") ? LF(qF) : LF(-1)
        };
      (0, JF.b)(XF);
      const kF = "answered" === QF && (null === vF || 0 === vF.entries.length);
      return (0, EF.useEffect)((() => {
        kF && LF(qF, {
          replace: !0
        })
      }), [kF, LF, qF]), (0, aF.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, aF.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, aF.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${uF})`
            }
          })
        }), (0, aF.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, aF.jsx)(CF.c, {
            onClick: XF,
            children: FF("general:back")
          })
        }), (0, aF.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, aF.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, aF.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: FF("friendsFeed:title")
            }), vF && vF.entries.length > 0 && (0, aF.jsx)(gF, {
              hidden: wF,
              setHidden: RF
            })]
          }), "failed" === QF && (0, aF.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, aF.jsx)(NF.b, {
              name: "face-dizzy"
            }), (0, aF.jsx)("div", {
              children: FF("friendsFeed:loadFailed")
            }), (0, aF.jsx)(CF.d, {
              onClick: () => {
                MF()
              },
              children: FF("general:tryAgain")
            })]
          }), "waiting" === QF && (0, aF.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, aF.jsx)(rF.c, {})
          }), vF && vF.entries.length > 0 && (0, aF.jsx)(PF, {
            feed: vF,
            hiddenKinds: wF
          })]
        })]
      })
    }

    function PF(FF) {
      let {
        feed: LF,
        hiddenKinds: yF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)(), UF = (0, EF.useMemo)((() => (0, wF.o)(LF.entries)), [LF]), ZF = (0, EF.useMemo)((() => UF.filter((FF => !yF.has(FF.ffKind)))), [UF, yF]);
      return 0 === ZF.length ? (0, aF.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: VF("friendsFeed:filteredEmpty")
      }) : (0, aF.jsx)(EF.Suspense, {
        fallback: (0, aF.jsx)(rF.c, {}),
        children: (0, aF.jsx)(XF, {
          feed: LF,
          entries: ZF,
          expanded: !0
        })
      })
    }
  },
  10045: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      f: () => UF,
      g: () => MF,
      h: () => uF,
      i: () => pF,
      k: () => QF,
      o: () => vF,
      s: () => AF
    });
    var EF = yF(10051),
      VF = yF(439);
    const UF = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      ZF = 3;

    function pF(FF, LF, yF, EF) {
      const VF = yF ? FF : FF.slice(0, EF);
      return {
        listed: VF,
        more: Math.max(0, LF - VF.length),
        canOpen: VF.length < FF.length
      }
    }

    function uF(FF, LF, yF, EF) {
      switch (LF.ffKind) {
        case "published": {
          const FF = EF.customGamePath({
            schematicId: LF.ffSchematicId,
            urlId: LF.ffGameUrlId,
            name: LF.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: LF.ffGameName,
              path: FF
            }
          }
        }
        case "achievements": {
          const FF = LF.ffKeys.map(EF.achievementTitle).find((FF => null !== FF));
          if (FF) {
            const yF = LF.ffCount - 1;
            return yF > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: FF,
                count: yF
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: FF
              },
              game: null
            }
          }
          return 1 === LF.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: LF.ffCount
            },
            game: null
          }
        }
        case "played": {
          var VF;
          const yF = function(FF) {
            const LF = [];
            for (const yF of FF) {
              const FF = null === yF.game.path ? LF.find((FF => null === FF.game.path && FF.game.name === yF.game.name)) : void 0;
              FF ? FF.minutes = null === FF.minutes || null === yF.minutes ? null : FF.minutes + yF.minutes : LF.push({
                ...yF
              })
            }
            return LF.sort(((FF, LF) => {
              var yF, EF;
              return (null !== (yF = LF.minutes) && void 0 !== yF ? yF : -1) - (null !== (EF = FF.minutes) && void 0 !== EF ? EF : -1)
            }))
          }((null !== (VF = LF.ffPlays) && void 0 !== VF ? VF : [LF]).map((LF => ({
            game: HF(FF, LF, EF),
            minutes: LF.ffMinutes
          }))));
          if (yF.length >= 2) {
            const FF = yF.map((FF => {
              let {
                game: LF,
                minutes: yF
              } = FF;
              return {
                game: LF,
                time: null === yF ? null : EF.formatMinutes(yF)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: FF
            }
          }
          const {
            game: UF,
            minutes: ZF
          } = yF[0];
          return null === ZF ? {
            key: "friendsFeed:played",
            values: {},
            game: UF
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: EF.formatMinutes(ZF)
            },
            game: UF
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: LF.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: yF ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: LF.ffDays
            }, game: null
          }
      }
    }

    function HF(FF, LF, yF) {
      const EF = LF.ffPlayed;
      var VF;
      return "ffGame" in EF ? null !== (VF = yF.bloxdGame(EF.ffGame)) && void 0 !== VF ? VF : {
        name: FF("friendsFeed:aGame"),
        path: null
      } : null === EF.ffGameName || null === EF.ffSchematicId ? {
        name: FF("friendsFeed:aWorld"),
        path: null
      } : {
        name: EF.ffGameName,
        path: yF.customGamePath({
          schematicId: EF.ffSchematicId,
          urlId: EF.ffGameUrlId,
          name: EF.ffGameName
        })
      }
    }
    const NF = "\0";

    function rF(FF) {
      return FF.split(NF).map(((FF, LF) => LF % 2 === 1 ? {
        ffSlotName: FF
      } : {
        ffText: FF
      }))
    }

    function AF(FF, LF) {
      return rF(FF(LF.key, {
        ...LF.values,
        player: `${NF}player${NF}`,
        game: `${NF}game${NF}`,
        games: `${NF}games${NF}`,
        more: `${NF}more${NF}`
      })).flatMap((yF => {
        return "ffText" in yF ? [yF] : "games" === yF.ffSlotName ? function(FF, LF) {
          return LF.flatMap(((LF, yF) => {
            const EF = 0 === yF ? [] : [{
              ffText: FF("friendsFeed:listSeparator")
            }];
            if (null === LF.time) return [...EF, {
              ffGame: LF.game
            }];
            const VF = rF(FF("friendsFeed:gameFor", {
              game: `${NF}game${NF}`,
              time: LF.time
            })).map((FF => "ffText" in FF ? FF : {
              ffGame: LF.game
            }));
            return [...EF, ...VF]
          }))
        }(FF, null !== (EF = LF.games) && void 0 !== EF ? EF : []) : [{
          ffSlot: yF.ffSlotName
        }];
        var EF
      })).filter((FF => !("ffText" in FF) || "" !== FF.ffText))
    }

    function CF(FF) {
      const LF = new Date(FF);
      return LF.setHours(0, 0, 0, 0), LF.getTime()
    }

    function JF(FF) {
      const LF = FF.ffPlayed;
      return "ffGame" in LF || null !== LF.ffSchematicId ? "ffGame" in LF ? `g${LF.ffGame}` : `c${LF.ffSchematicId}` : null
    }

    function GF(FF) {
      switch (FF.ffKind) {
        case "played":
          return `${FF.ffPlayer}|played|${CF(FF.ffAt)}`;
        case "achievements":
          return `${FF.ffPlayer}|achievements|${CF(FF.ffAt)}`;
        default:
          return null
      }
    }

    function eF(FF, LF) {
      var yF, EF;
      return (null !== (yF = LF.ffMinutes) && void 0 !== yF ? yF : -1) - (null !== (EF = FF.ffMinutes) && void 0 !== EF ? EF : -1) || LF.ffAt - FF.ffAt
    }

    function bF(FF, LF) {
      if ("played" === FF.ffKind && "played" === LF.ffKind) {
        const {
          ffPlays: yF,
          ...EF
        } = FF, VF = function(FF, LF) {
          const yF = JF(LF),
            EF = null === yF ? -1 : FF.findIndex((FF => JF(FF) === yF));
          if (-1 === EF) return [...FF, LF];
          const VF = FF[EF],
            UF = null === VF.ffMinutes || null === LF.ffMinutes ? null : VF.ffMinutes + LF.ffMinutes;
          return FF.map(((FF, yF) => yF === EF ? {
            ...VF,
            ffAt: Math.max(VF.ffAt, LF.ffAt),
            ffMinutes: UF
          } : FF))
        }(null !== yF && void 0 !== yF ? yF : [EF], LF), UF = Math.max(FF.ffAt, LF.ffAt);
        if (1 === VF.length) return {
          ...VF[0],
          ffAt: UF
        };
        const ZF = [...VF].sort(eF);
        return {
          ...ZF[0],
          ffAt: UF,
          ffPlays: ZF
        }
      }
      if ("achievements" === FF.ffKind && "achievements" === LF.ffKind) {
        const yF = Array.from(new Set([...FF.ffKeys, ...LF.ffKeys])).slice(0, EF.d);
        return {
          ...FF,
          ffAt: Math.max(FF.ffAt, LF.ffAt),
          ffKeys: yF,
          ffCount: FF.ffCount + LF.ffCount
        }
      }
      return FF
    }

    function vF(FF) {
      const LF = [],
        yF = new Map;
      for (const EF of function(FF) {
          return FF.map((FF => {
            if ("streakMilestone" !== FF.ffKind && "streakLost" !== FF.ffKind || FF.ffAt % VF.e !== VF.e - 1) return FF;
            const LF = new Date(FF.ffAt),
              yF = new Date(LF.getUTCFullYear(), LF.getUTCMonth(), LF.getUTCDate(), 12).getTime();
            return {
              ...FF,
              ffAt: Math.min(FF.ffAt, yF)
            }
          })).sort(((FF, LF) => LF.ffAt - FF.ffAt))
        }(FF)) {
        const FF = GF(EF),
          VF = null === FF ? void 0 : yF.get(FF);
        void 0 === VF ? (null !== FF && yF.set(FF, LF.length), LF.push(EF)) : LF[VF] = bF(LF[VF], EF)
      }
      return LF
    }

    function QF(FF) {
      const LF = [];
      for (const yF of FF) {
        const FF = CF(yF.ffAt),
          EF = LF[LF.length - 1];
        (null === EF || void 0 === EF ? void 0 : EF.dayStart) === FF ? EF.entries.push(yF) : LF.push({
          dayStart: FF,
          entries: [yF]
        })
      }
      return LF
    }

    function MF(FF, LF, yF, EF) {
      const VF = CF(EF);
      if (yF >= VF) return FF("friendsFeed:today");
      const UF = new Date(VF);
      return UF.setDate(UF.getDate() - 1), yF >= UF.getTime() ? FF("friendsFeed:yesterday") : new Date(yF).toLocaleDateString(LF, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10058: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF,
      i: () => pF,
      k: () => HF
    });
    var EF = yF(70),
      VF = yF(1984),
      UF = yF(10063);

    function ZF() {
      return yF.e(184).then((() => yF(43979)))
    }
    const pF = "own";

    function uF(FF, LF, yF) {
      return VF.b.setFriendsFeedPrivacy(FF, LF, yF)
    }

    function HF(FF, LF) {
      var yF;
      const [HF, NF] = (0, EF.useState)(null), [rF, AF] = (0, EF.useState)(null), CF = (0, EF.useRef)({
        userContext: FF,
        target: LF
      });
      CF.current = {
        userContext: FF,
        target: LF
      };
      const JF = (0, EF.useRef)(0),
        GF = (0, EF.useCallback)(((FF, LF) => {
          const yF = () => CF.current.userContext === FF && CF.current.target === LF;
          if (!yF()) return Promise.resolve(!1);
          const EF = ++JF.current;
          return AF(null), VF.b.getFriendsFeed(FF, LF === pF ? null : LF).then((VF => {
            if (EF !== JF.current || !yF()) return !1;
            const UF = null === VF.ffEntries ? null : {
              entries: VF.ffEntries,
              players: VF.ffPlayers,
              isOwn: LF === pF,
              viewerName: FF.getPlayerName(),
              fetchedAt: Date.now()
            };
            return NF({
              userContext: FF,
              target: LF,
              feed: UF,
              privacy: VF.ffPrivacy
            }), AF(null), !0
          }), (VF => (console.error("Failed to get the friends feed", VF), EF === JF.current && yF() && AF({
            userContext: FF,
            target: LF
          }), !1)))
        }), []),
        eF = (0, EF.useCallback)((() => {
          JF.current++
        }), []),
        bF = (0, EF.useCallback)((() => null === LF ? Promise.resolve(!1) : GF(FF, LF)), [FF, LF, GF]),
        {
          picks: vF,
          setPick: QF
        } = (0, UF.c)(FF, LF, uF, bF, "Failed to set friends feed privacy");
      (0, EF.useEffect)((() => {
        if (null !== LF) return ZF(), GF(FF, LF), eF
      }), [FF, LF, GF, eF]);
      const MF = (null === HF || void 0 === HF ? void 0 : HF.target) === LF && HF.userContext === FF ? HF : null,
        wF = (0, EF.useMemo)((() => null !== MF && void 0 !== MF && MF.privacy ? {
          ...MF.privacy,
          ...vF
        } : null), [MF, vF]);
      let aF = "waiting";
      return MF ? aF = "answered" : (null === rF || void 0 === rF ? void 0 : rF.target) === LF && rF.userContext === FF && (aF = "failed"), {
        feed: null !== (yF = null === MF || void 0 === MF ? void 0 : MF.feed) && void 0 !== yF ? yF : null,
        privacy: wF,
        answer: aF,
        setPrivacy: QF,
        refetch: bF
      }
    }
  },
  10063: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(70),
      VF = yF(1789);

    function UF(FF, LF, yF) {
      const EF = {
        ...FF
      };
      return EF[LF] = yF, EF
    }

    function ZF(FF, LF, yF, ZF, pF) {
      const [uF, HF] = (0, EF.useState)(null), [NF, rF] = (0, EF.useState)(LF);
      NF !== LF && (rF(LF), HF(null));
      const AF = (0, EF.useRef)({}),
        CF = (0, EF.useRef)(0),
        JF = (0, EF.useRef)(null),
        GF = (0, EF.useRef)({}),
        eF = (0, EF.useRef)(!0);
      (0, EF.useEffect)((() => (eF.current = !0, () => {
        eF.current = !1
      })), []);
      const bF = (0, EF.useCallback)(((FF, LF, yF) => {
          HF((EF => {
            const VF = (null === EF || void 0 === EF ? void 0 : EF.userContext) === FF ? EF.bySection : {};
            return {
              userContext: FF,
              bySection: UF(VF, LF, yF)
            }
          }))
        }), []),
        vF = (0, EF.useCallback)(((LF, EF) => {
          var uF;
          const HF = ++CF.current;
          AF.current[LF] = HF, bF(FF, LF, EF);
          const NF = () => AF.current[LF] === HF;
          GF.current[LF] = (null !== (uF = GF.current[LF]) && void 0 !== uF ? uF : Promise.resolve()).then((() => yF(FF, LF, EF))).then((() => {
            var yF;
            const VF = (null === (yF = JF.current) || void 0 === yF ? void 0 : yF.userContext) === FF ? JF.current.bySection : {};
            JF.current = {
              userContext: FF,
              bySection: UF(VF, LF, EF)
            }, NF() && ZF(LF)
          }), (yF => {
            if (console.error(pF, LF, yF), NF()) {
              if (eF.current) {
                bF(FF, LF, (() => {
                  var yF;
                  return (null === (yF = JF.current) || void 0 === yF ? void 0 : yF.userContext) === FF ? JF.current.bySection[LF] : void 0
                })());
                const EF = null === yF || void 0 === yF ? void 0 : yF.errorMessageForUser;
                VF.NotificationProvider.showAlertPopup({
                  title: null !== EF && void 0 !== EF ? EF : "general:error",
                  confirmText: "general:ok"
                })
              }
              ZF(LF).then((yF => {
                yF && eF.current && NF() && bF(FF, LF, void 0)
              }))
            }
          }))
        }), [FF, yF, ZF, pF, bF]);
      return {
        picks: (0, EF.useMemo)((() => {
          const LF = {},
            yF = (null === uF || void 0 === uF ? void 0 : uF.userContext) === FF ? uF.bySection : {};
          for (const FF of Object.keys(yF)) {
            const EF = yF[FF];
            void 0 !== EF && (LF[FF] = EF)
          }
          return LF
        }), [uF, FF]),
        setPick: vF
      }
    }
  },
  10051: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => VF,
      h: () => UF
    });
    const EF = 50,
      VF = ["gameAndTime", "gameOnly", "hidden"],
      UF = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);