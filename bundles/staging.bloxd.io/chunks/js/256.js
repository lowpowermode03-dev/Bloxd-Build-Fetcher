export const id = 256;
export const ids = [256];
export const modules = {
  13296: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => tF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(2014),
      pF = yF(1293),
      uF = yF(126),
      HF = yF(1469),
      NF = yF(2660),
      rF = yF(1936),
      AF = yF(2001),
      CF = yF(6532),
      JF = yF(1824),
      GF = yF(6469),
      eF = yF(1343);
    const bF = 2;

    function vF(FF) {
      return "firstPartyGame" === FF.type ? {
        type: "game",
        gameNameWithVariation: FF.gameNameWithVariation
      } : {
        type: "preview",
        preview: FF.preview
      }
    }

    function QF(FF) {
      let {
        game: LF,
        showPlaceholder: yF
      } = FF;
      return null !== LF ? (0, eF.jsx)(GF.g, {
        source: vF(LF),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : yF ? (0, eF.jsx)(GF.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function MF(FF) {
      var LF;
      let {
        category: yF,
        title: EF,
        tintColour: VF,
        layout: UF,
        gameCount: ZF,
        games: pF,
        landscape: uF = !1
      } = FF;
      const HF = null !== (LF = null === pF || void 0 === pF ? void 0 : pF.slice(0, ZF)) && void 0 !== LF ? LF : [],
        NF = {
          "--custom-game-place-tint": VF
        },
        rF = UF.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        CF = UF.bigTiles ? 1 : bF;
      return (0, eF.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: NF,
        children: [(0, eF.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, eF.jsxs)(AF.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(yF)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, eF.jsx)("span", {
              children: EF
            }), (0, eF.jsx)(JF.b, {
              name: "arrow-up"
            })]
          })
        }), (0, eF.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${uF?UF.columnCount:CF}, ${uF?rF:"minmax(0, 1fr)"})`,
            rowGap: uF && UF.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: ZF
          }, ((FF, LF) => {
            var yF;
            return (0, eF.jsx)(QF, {
              game: null !== (yF = HF[LF]) && void 0 !== yF ? yF : null,
              showPlaceholder: !pF
            }, LF)
          }))
        })]
      })
    }
    const wF = {
      parkourPlace: FF => (0, eF.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, eF.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, eF.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, eF.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [FF(0), FF(2)]
            }), FF(1)]
          }), FF(4)]
        }), (0, eF.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [FF(3), FF(5)]
        })]
      }),
      holidayPlace: FF => (0, eF.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, eF.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [FF(0), FF(1)]
        })
      })
    };

    function aF(FF) {
      let {
        place: LF,
        categories: yF
      } = FF;
      return wF[LF]((FF => {
        const LF = yF[FF];
        return (0, eF.jsx)(MF, {
          ...LF,
          landscape: !0
        }, LF.id)
      }))
    }
    const RF = {
      parkourPlace: [{
        columnCount: 2
      }, {
        columnCount: 6
      }, {
        columnCount: 4
      }, {
        columnCount: 3
      }, {
        columnCount: 1
      }, {
        columnCount: 4
      }],
      holidayPlace: [{
        columnCount: 1,
        bigTiles: !0
      }, {
        columnCount: 5
      }]
    };
    var qF = yF(1368),
      gF = yF(13281);
    const fF = !1;

    function tF() {
      var FF;
      const {
        t: LF
      } = (0, HF.H)(), yF = (0, ZF.s)(), EF = (0, qF.w)(), JF = (0, CF.e)({
        refresh: !0
      }), GF = function(FF) {
        const [LF, yF] = (0, UF.useState)((() => Date.now())), EF = (0, pF.u)(FF) ? (0, pF.j)(FF, LF) : null;
        return (0, UF.useEffect)((() => {
          if (null === EF) return;
          const FF = setTimeout((() => {
            yF(Date.now())
          }), Math.min(EF, NF.c));
          return () => {
            clearTimeout(FF)
          }
        }), [EF]), fF && (0, pF.u)(FF) ? (0, pF.q)(FF, LF) : null
      }(yF.customGamePlace), bF = yF.customGamePlace;
      if (!(0, pF.u)(bF)) return (0, eF.jsx)(AF.NavigatePreserveSearch, {
        to: "/"
      });
      const vF = uF.b[bF],
        QF = pF.e[bF],
        wF = null !== (FF = null === JF || void 0 === JF ? void 0 : JF[bF]) && void 0 !== FF ? FF : null,
        tF = RF[bF],
        XF = QF.map(((FF, yF) => {
          var EF;
          return {
            id: FF.id,
            category: FF.category,
            title: LF(FF.displayTranslationKey),
            tintColour: FF.tintColour,
            layout: tF[yF],
            gameCount: FF.maxGames,
            games: null !== (EF = null === wF || void 0 === wF ? void 0 : wF[FF.id]) && void 0 !== EF ? EF : null
          }
        }));
      return (0, eF.jsxs)("div", {
        className: VF()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === bF
        }),
        children: [(0, eF.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${bF}/${vF.largePicture}.png)`
          }
        }), (0, eF.jsx)("h1", {
          className: "VisuallyHidden",
          children: LF(vF.title)
        }), (0, eF.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, eF.jsx)(rF.c, {
            onClick: () => (0, AF.navigatePreserveSearch)("/"),
            children: LF("homePage:backToGames")
          })
        }), !EF && (0, eF.jsx)(aF, {
          place: bF,
          categories: XF
        }), EF && (0, eF.jsx)("div", {
          className: VF()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: XF.map((FF => (0, eF.jsx)(MF, {
            ...FF
          }, FF.id)))
        }), null !== GF && (0, eF.jsx)(gF.c, {
          eventName: GF,
          inPlace: !0
        })]
      })
    }
  },
  13281: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => MF
    });
    var EF = yF(1546),
      VF = yF(1295),
      UF = yF(1302),
      ZF = yF.n(UF),
      pF = yF(70),
      uF = yF(1984),
      HF = yF(4963),
      NF = yF(1469),
      rF = yF(3966),
      AF = yF(1945),
      CF = yF(4887),
      JF = yF(4633),
      GF = yF(5022),
      eF = yF(1374),
      bF = yF(1343);
    const vF = 15e3,
      QF = 2500;

    function MF(FF) {
      var LF;
      let {
        eventName: yF,
        inPlace: UF = !1,
        children: MF
      } = FF;
      const {
        t: aF
      } = (0, NF.H)(), RF = VF.f[yF], [qF, gF] = (0, pF.useState)((() => Date.now() >= RF.endsAt.getTime())), [fF, tF] = (0, pF.useState)("overall"), XF = function(FF, LF) {
        const {
          userContext: yF,
          isUserContextUpdating: EF
        } = (0, eF.e)(), VF = `${FF}:${LF}`, [UF, ZF] = (0, pF.useState)({
          requestKey: VF,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, pF.useEffect)((() => {
          if (EF) return;
          let UF, pF = !1;
          const HF = async () => {
            if ("visible" === document.visibilityState) try {
              const EF = await uF.b.getGameEventLeaderboard(yF, {
                event: FF,
                scope: LF
              });
              pF || ZF({
                requestKey: VF,
                leaderboard: {
                  status: "loaded",
                  leaderboard: EF
                }
              })
            } catch {
              pF || ZF((FF => FF.requestKey === VF && "loaded" === FF.leaderboard.status ? FF : {
                requestKey: VF,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            pF || (UF = setTimeout(HF, vF))
          };
          return HF(), () => {
            pF = !0, clearTimeout(UF)
          }
        }), [FF, LF, VF, yF, EF]), UF.requestKey === VF ? UF.leaderboard : {
          status: "loading"
        }
      }(yF, fF), kF = function(FF) {
        const LF = (0, pF.useRef)(null),
          yF = (0, pF.useRef)(0),
          EF = (0, pF.useRef)(),
          [VF, UF] = (0, pF.useState)({});
        return (0, pF.useEffect)((() => {
          const VF = null === FF || void 0 === FF ? void 0 : FF.entries;
          if (!VF) return;
          const ZF = new Map(VF.map((FF => [FF.player.name, FF.value]))),
            pF = LF.current;
          if (LF.current = ZF, null === pF) return;
          const uF = {};
          for (const [FF, LF] of ZF) {
            const EF = pF.get(FF);
            void 0 !== EF && LF > EF && (uF[FF] = {
              amount: LF - EF,
              key: yF.current++
            })
          }
          0 !== Object.keys(uF).length && (UF(uF), clearTimeout(EF.current), EF.current = setTimeout((() => {
            UF({})
          }), QF))
        }), [FF]), (0, pF.useEffect)((() => () => {
          clearTimeout(EF.current)
        }), []), VF
      }("loaded" === XF.status ? XF.leaderboard : null), PF = function(FF) {
        const [LF, yF] = (0, pF.useState)(null), EF = "loaded" === FF.status ? FF.leaderboard.goalProgress : void 0;
        return (0, pF.useEffect)((() => {
          EF && yF(EF)
        }), [EF]), LF
      }(XF), nF = rF.g[`profileEffect_${RF.prizePack}`], IF = nF ? null : (0, HF.c)(RF.prizePack);
      if (qF) return null;
      const DF = "loaded" === XF.status ? XF.leaderboard : null,
        WF = null !== (LF = null === DF || void 0 === DF ? void 0 : DF.entries) && void 0 !== LF ? LF : null,
        KF = null !== DF && void 0 !== DF && DF.own && null !== WF && !WF.some((FF => FF.isOwn)) ? DF.own : null;
      return (0, bF.jsx)("section", {
        className: ZF()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: UF
        }),
        children: (0, bF.jsxs)(EF.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, bF.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, bF.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, bF.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, bF.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), aF("gameEvents:live")]
              }), (0, bF.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [aF("gameEvents:endsIn"), (0, bF.jsx)(JF.d, {
                  toTime: RF.endsAt,
                  onReachEndOfCountdown: () => {
                    gF(!0)
                  }
                })]
              })]
            }), (0, bF.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: aF(RF.titleKey)
            }), RF.descriptionKey && (0, bF.jsx)("p", {
              className: "GameEventPanelDescription",
              children: aF(RF.descriptionKey)
            }), (0, bF.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, bF.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(nF || IF) && (0, bF.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [nF && (0, bF.jsx)(nF, {}), IF && (0, bF.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: IF,
                    alt: ""
                  })]
                }), (0, bF.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, bF.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: aF("gameEvents:prize")
                  }), (0, bF.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: aF(RF.prizeNameKey)
                  })]
                })]
              }), (0, bF.jsx)(wF, {
                event: RF,
                progress: PF
              })]
            })]
          }), (0, bF.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, bF.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, bF.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: aF(RF.leaderboard.titleKey)
              }), (0, bF.jsx)(GF.b, {
                ariaLabel: aF("gameEvents:leaderboardScope"),
                options: VF.d.map((FF => ({
                  value: FF,
                  label: aF(`gameEvents:${FF}Scope`)
                }))),
                value: fF,
                onChange: tF
              })]
            }), "loading" === XF.status && (0, bF.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, bF.jsx)(AF.c, {})
            }), ("unavailable" === XF.status || "loaded" === XF.status && null === WF) && (0, bF.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: aF("gameEvents:leaderboardUnavailable")
            }), null !== WF && 0 === WF.length && (0, bF.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: aF("friends" === fF ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== WF && WF.length > 0 && (0, bF.jsx)("ol", {
              className: "GameEventPanelRows",
              children: WF.map((FF => {
                const LF = kF[FF.player.name];
                return (0, bF.jsxs)("li", {
                  className: ZF()("GameEventPanelRow", {
                    GameEventPanelRowOwn: FF.isOwn,
                    GameEventPanelRowTop: FF.rank <= 3
                  }),
                  children: [(0, bF.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", FF.rank]
                  }), (0, bF.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, bF.jsx)(CF.i, {
                      playerSocialPreview: {
                        ...FF.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== LF && (0, bF.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", LF.amount.toLocaleString()]
                  }, LF.key), (0, bF.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: FF.value.toLocaleString()
                  })]
                }, FF.player.name)
              }))
            }), KF && (0, bF.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, bF.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", KF.rank.toLocaleString()]
              }), (0, bF.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: aF("gameEvents:yourPlace")
              }), (0, bF.jsx)("span", {
                className: "GameEventPanelScore",
                children: KF.value.toLocaleString()
              })]
            })]
          }), MF]
        })
      })
    }

    function wF(FF) {
      let {
        event: LF,
        progress: yF
      } = FF;
      const {
        t: EF
      } = (0, NF.H)(), VF = null !== yF && LF.prizeGoals.some(((FF, LF) => yF[LF] >= FF.target));
      let UF = 1 === LF.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return VF && (UF = "gameEvents:prizeEarned"), (0, bF.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, bF.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: EF(UF)
        }), (0, bF.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: LF.prizeGoals.map(((FF, LF) => {
            const VF = null === yF ? null : Math.min(yF[LF], FF.target);
            return (0, bF.jsxs)(pF.Fragment, {
              children: [LF > 0 && (0, bF.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: EF("gameEvents:goalsOr")
              }), (0, bF.jsxs)("div", {
                className: ZF()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: VF === FF.target
                }),
                children: [(0, bF.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: EF(FF.labelKey)
                }), (0, bF.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, bF.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== VF && void 0 !== VF ? VF : 0) / FF.target * 100 + "%"
                    }
                  }), null !== VF && (0, bF.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [VF.toLocaleString(), " / ", FF.target.toLocaleString()]
                  })]
                })]
              })]
            }, FF.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);