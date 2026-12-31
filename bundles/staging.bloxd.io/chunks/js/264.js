export const id = 264;
export const ids = [264];
export const modules = {
  14240: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => xU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(2082),
      HU = aU(1411),
      sU = aU(125),
      hU = aU(1609),
      DU = aU(2788),
      vU = aU(2018),
      AU = aU(8060),
      nU = aU(7839),
      MU = aU(2071),
      KU = aU(7355),
      VU = aU(1932),
      bU = aU(7295),
      CU = aU(1455);
    const rU = 2;

    function TU(UU) {
      return "firstPartyGame" === UU.type ? {
        type: "game",
        gameNameWithVariation: UU.gameNameWithVariation
      } : {
        type: "preview",
        preview: UU.preview
      }
    }

    function fU(UU) {
      let {
        game: pU,
        showPlaceholder: aU
      } = UU;
      return null !== pU ? (0, CU.jsx)(bU.d, {
        source: TU(pU),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : aU ? (0, CU.jsx)(bU.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function WU(UU) {
      var pU;
      let {
        category: aU,
        title: EU,
        tintColour: cU,
        layout: XU,
        gameCount: dU,
        games: HU,
        landscape: sU = !1
      } = UU;
      const hU = null !== (pU = null === HU || void 0 === HU ? void 0 : HU.slice(0, dU)) && void 0 !== pU ? pU : [],
        DU = {
          "--custom-game-place-tint": cU
        },
        vU = XU.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        AU = XU.bigTiles ? 1 : rU;
      return (0, CU.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: DU,
        children: [(0, CU.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, CU.jsxs)(MU.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(aU)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, CU.jsx)("span", {
              children: EU
            }), (0, CU.jsx)(VU.d, {
              name: "arrow-up"
            })]
          })
        }), (0, CU.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${sU?XU.columnCount:AU}, ${sU?vU:"minmax(0, 1fr)"})`,
            rowGap: sU && XU.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: dU
          }, ((UU, pU) => {
            var aU;
            return (0, CU.jsx)(fU, {
              game: null !== (aU = hU[pU]) && void 0 !== aU ? aU : null,
              showPlaceholder: !HU
            }, pU)
          }))
        })]
      })
    }
    const qU = {
      parkourPlace: UU => (0, CU.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, CU.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, CU.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, CU.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [UU(0), UU(2)]
            }), UU(1)]
          }), UU(4)]
        }), (0, CU.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [UU(3), UU(5)]
        })]
      }),
      holidayPlace: UU => (0, CU.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, CU.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [UU(0), UU(1)]
        })
      })
    };

    function lU(UU) {
      let {
        place: pU,
        categories: aU
      } = UU;
      return qU[pU]((UU => {
        const pU = aU[UU];
        return (0, CU.jsx)(WU, {
          ...pU,
          landscape: !0
        }, pU.id)
      }))
    }
    const RU = {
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
    var FU = aU(1473),
      PU = aU(14196);
    const IU = !1;

    function ZU(UU) {
      const [pU, aU] = (0, XU.useState)((() => Date.now())), EU = (0, HU.u)(UU) ? (0, HU.i)(UU, pU) : null;
      return (0, XU.useEffect)((() => {
        if (null === EU) return;
        const UU = setTimeout((() => {
          aU(Date.now())
        }), Math.min(EU, DU.e));
        return () => {
          clearTimeout(UU)
        }
      }), [EU]), IU && (0, HU.u)(UU) ? (0, HU.r)(UU, pU) : null
    }

    function xU() {
      var UU;
      const {
        t: pU
      } = (0, hU.J)(), aU = (0, dU.B)(), EU = (0, FU.B)(), XU = (0, AU.k)(), {
        label: DU,
        goBack: VU
      } = (0, nU.e)(), bU = (0, KU.c)({
        refresh: !0
      }), rU = ZU(aU.customGamePlace), TU = aU.customGamePlace;
      if (!(0, HU.u)(TU)) return (0, CU.jsx)(MU.NavigatePreserveSearch, {
        to: "/"
      });
      const fU = sU.e[TU],
        qU = HU.d[TU],
        IU = null !== (UU = null === bU || void 0 === bU ? void 0 : bU[TU]) && void 0 !== UU ? UU : null,
        xU = RU[TU],
        zU = qU.map(((UU, aU) => {
          var EU;
          return {
            id: UU.id,
            category: UU.category,
            title: pU(UU.displayTranslationKey),
            tintColour: UU.tintColour,
            layout: xU[aU],
            gameCount: UU.maxGames,
            games: null !== (EU = null === IU || void 0 === IU ? void 0 : IU[UU.id]) && void 0 !== EU ? EU : null
          }
        }));
      return (0, CU.jsxs)("div", {
        className: cU()("CustomGamePlaceContainer", "AnimFadeIn", XU, {
          HolidayPlace: "holidayPlace" === TU
        }),
        children: [(0, CU.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${TU}/${fU.largePicture}.png)`
          }
        }), (0, CU.jsx)("h1", {
          className: "VisuallyHidden",
          children: pU(fU.title)
        }), (0, CU.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, CU.jsx)(vU.b, {
            padBack: !0,
            onClick: VU,
            children: DU
          })
        }), !EU && (0, CU.jsx)(lU, {
          place: TU,
          categories: zU
        }), EU && (0, CU.jsx)("div", {
          className: cU()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: zU.map((UU => (0, CU.jsx)(WU, {
            ...UU
          }, UU.id)))
        }), null !== rU && (0, CU.jsx)(PU.c, {
          eventName: rU,
          inPlace: !0
        })]
      })
    }
  },
  14196: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => TU
    });
    var EU = aU(1651),
      cU = aU(1420),
      XU = aU(1423),
      dU = aU.n(XU),
      HU = aU(76),
      sU = aU(2056),
      hU = aU(5915),
      DU = aU(1609),
      vU = aU(3455),
      AU = aU(2027),
      nU = aU(3450),
      MU = aU(5548),
      KU = aU(5980),
      VU = aU(1482),
      bU = aU(1455);
    const CU = 15e3,
      rU = 2500;

    function TU(UU) {
      var pU;
      let {
        eventName: aU,
        inPlace: XU = !1,
        children: sU
      } = UU;
      const {
        t: VU
      } = (0, DU.J)(), CU = cU.g[aU], [rU, TU] = (0, HU.useState)((() => Date.now() >= CU.endsAt.getTime())), [RU, FU] = (0, HU.useState)("overall"), PU = qU(aU, RU), IU = lU("loaded" === PU.status ? PU.leaderboard : null), ZU = WU(PU), xU = vU.e[`profileEffect_${CU.prizePack}`], zU = xU ? null : (0, hU.e)(CU.prizePack);
      if (rU) return null;
      const BU = "loaded" === PU.status ? PU.leaderboard : null,
        uU = null !== (pU = null === BU || void 0 === BU ? void 0 : BU.entries) && void 0 !== pU ? pU : null,
        YU = null !== BU && void 0 !== BU && BU.own && null !== uU && !uU.some((UU => UU.isOwn)) ? BU.own : null;
      return (0, bU.jsx)("section", {
        className: dU()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: XU
        }),
        children: (0, bU.jsxs)(EU.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, bU.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, bU.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, bU.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, bU.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), VU("gameEvents:live")]
              }), (0, bU.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [VU("gameEvents:endsIn"), (0, bU.jsx)(MU.e, {
                  toTime: CU.endsAt,
                  onReachEndOfCountdown: () => {
                    TU(!0)
                  }
                })]
              })]
            }), (0, bU.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: VU(CU.titleKey)
            }), CU.descriptionKey && (0, bU.jsx)("p", {
              className: "GameEventPanelDescription",
              children: VU(CU.descriptionKey)
            }), (0, bU.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, bU.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(xU || zU) && (0, bU.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [xU && (0, bU.jsx)(xU, {}), zU && (0, bU.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: zU,
                    alt: ""
                  })]
                }), (0, bU.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, bU.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: VU("gameEvents:prize")
                  }), (0, bU.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: VU(CU.prizeNameKey)
                  })]
                })]
              }), (0, bU.jsx)(fU, {
                event: CU,
                progress: ZU
              })]
            })]
          }), (0, bU.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, bU.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, bU.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: VU(CU.leaderboard.titleKey)
              }), (0, bU.jsx)(KU.e, {
                ariaLabel: VU("gameEvents:leaderboardScope"),
                options: cU.d.map((UU => ({
                  value: UU,
                  label: VU(`gameEvents:${UU}Scope`)
                }))),
                value: RU,
                onChange: FU
              })]
            }), "loading" === PU.status && (0, bU.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, bU.jsx)(AU.c, {})
            }), ("unavailable" === PU.status || "loaded" === PU.status && null === uU) && (0, bU.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: VU("gameEvents:leaderboardUnavailable")
            }), null !== uU && 0 === uU.length && (0, bU.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: VU("friends" === RU ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== uU && uU.length > 0 && (0, bU.jsx)("ol", {
              className: "GameEventPanelRows",
              children: uU.map((UU => {
                const pU = IU[UU.player.name];
                return (0, bU.jsxs)("li", {
                  className: dU()("GameEventPanelRow", {
                    GameEventPanelRowOwn: UU.isOwn,
                    GameEventPanelRowTop: UU.rank <= 3
                  }),
                  children: [(0, bU.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", UU.rank]
                  }), (0, bU.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, bU.jsx)(nU.g, {
                      playerSocialPreview: {
                        ...UU.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== pU && (0, bU.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", pU.amount.toLocaleString()]
                  }, pU.key), (0, bU.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: UU.value.toLocaleString()
                  })]
                }, UU.player.name)
              }))
            }), YU && (0, bU.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, bU.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", YU.rank.toLocaleString()]
              }), (0, bU.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: VU("gameEvents:yourPlace")
              }), (0, bU.jsx)("span", {
                className: "GameEventPanelScore",
                children: YU.value.toLocaleString()
              })]
            })]
          }), sU]
        })
      })
    }

    function fU(UU) {
      let {
        event: pU,
        progress: aU
      } = UU;
      const {
        t: EU
      } = (0, DU.J)(), cU = null !== aU && pU.prizeGoals.some(((UU, pU) => aU[pU] >= UU.target));
      let XU = 1 === pU.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return cU && (XU = "gameEvents:prizeEarned"), (0, bU.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, bU.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: EU(XU)
        }), (0, bU.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: pU.prizeGoals.map(((UU, pU) => {
            const cU = null === aU ? null : Math.min(aU[pU], UU.target);
            return (0, bU.jsxs)(HU.Fragment, {
              children: [pU > 0 && (0, bU.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: EU("gameEvents:goalsOr")
              }), (0, bU.jsxs)("div", {
                className: dU()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: cU === UU.target
                }),
                children: [(0, bU.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: EU(UU.labelKey)
                }), (0, bU.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, bU.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== cU && void 0 !== cU ? cU : 0) / UU.target * 100 + "%"
                    }
                  }), null !== cU && (0, bU.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [cU.toLocaleString(), " / ", UU.target.toLocaleString()]
                  })]
                })]
              })]
            }, UU.board)
          }))
        })]
      })
    }

    function WU(UU) {
      const [pU, aU] = (0, HU.useState)(null), EU = "loaded" === UU.status ? UU.leaderboard.goalProgress : void 0;
      return (0, HU.useEffect)((() => {
        EU && aU(EU)
      }), [EU]), pU
    }

    function qU(UU, pU) {
      const {
        userContext: aU,
        isUserContextUpdating: EU
      } = (0, VU.d)(), cU = `${UU}:${pU}`, [XU, dU] = (0, HU.useState)({
        requestKey: cU,
        leaderboard: {
          status: "loading"
        }
      });
      return (0, HU.useEffect)((() => {
        if (EU) return;
        let XU, HU = !1;
        const hU = async () => {
          if ("visible" === document.visibilityState) try {
            const EU = await sU.e.getGameEventLeaderboard(aU, {
              event: UU,
              scope: pU
            });
            HU || dU({
              requestKey: cU,
              leaderboard: {
                status: "loaded",
                leaderboard: EU
              }
            })
          } catch {
            HU || dU((UU => UU.requestKey === cU && "loaded" === UU.leaderboard.status ? UU : {
              requestKey: cU,
              leaderboard: {
                status: "unavailable"
              }
            }))
          }
          HU || (XU = setTimeout(hU, CU))
        };
        return hU(), () => {
          HU = !0, clearTimeout(XU)
        }
      }), [UU, pU, cU, aU, EU]), XU.requestKey === cU ? XU.leaderboard : {
        status: "loading"
      }
    }

    function lU(UU) {
      const pU = (0, HU.useRef)(null),
        aU = (0, HU.useRef)(0),
        EU = (0, HU.useRef)(),
        [cU, XU] = (0, HU.useState)({});
      return (0, HU.useEffect)((() => {
        const cU = null === UU || void 0 === UU ? void 0 : UU.entries;
        if (!cU) return;
        const dU = new Map(cU.map((UU => [UU.player.name, UU.value]))),
          HU = pU.current;
        if (pU.current = dU, null === HU) return;
        const sU = {};
        for (const [UU, pU] of dU) {
          const EU = HU.get(UU);
          void 0 !== EU && pU > EU && (sU[UU] = {
            amount: pU - EU,
            key: aU.current++
          })
        }
        0 !== Object.keys(sU).length && (XU(sU), clearTimeout(EU.current), EU.current = setTimeout((() => {
          XU({})
        }), rU))
      }), [UU]), (0, HU.useEffect)((() => () => {
        clearTimeout(EU.current)
      }), []), cU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);