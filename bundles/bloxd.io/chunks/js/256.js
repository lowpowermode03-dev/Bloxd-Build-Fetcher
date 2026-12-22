export const id = 256;
export const ids = [256];
export const modules = {
  13124: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => WI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(1929),
      SI = eI(1297),
      fI = eI(146),
      GI = eI(1438),
      uI = eI(2557),
      yI = eI(1853),
      TI = eI(1921),
      HI = eI(6394),
      vI = eI(1771),
      cI = eI(6332),
      JI = eI(1336);
    const BI = 2;

    function hI(II) {
      return "firstPartyGame" === II.type ? {
        type: "game",
        gameNameWithVariation: II.gameNameWithVariation
      } : {
        type: "preview",
        preview: II.preview
      }
    }

    function pI(II) {
      let {
        game: LI,
        showPlaceholder: eI
      } = II;
      return null !== LI ? (0, JI.jsx)(cI.e, {
        source: hI(LI),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : eI ? (0, JI.jsx)(cI.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function zI(II) {
      var LI;
      let {
        category: eI,
        title: AI,
        tintColour: XI,
        layout: aI,
        gameCount: KI,
        games: SI,
        landscape: fI = !1
      } = II;
      const GI = null !== (LI = null === SI || void 0 === SI ? void 0 : SI.slice(0, KI)) && void 0 !== LI ? LI : [],
        uI = {
          "--custom-game-place-tint": XI
        },
        yI = aI.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        HI = aI.bigTiles ? 1 : BI;
      return (0, JI.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: uI,
        children: [(0, JI.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, JI.jsxs)(TI.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(eI)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, JI.jsx)("span", {
              children: AI
            }), (0, JI.jsx)(vI.d, {
              name: "arrow-up"
            })]
          })
        }), (0, JI.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${fI?aI.columnCount:HI}, ${fI?yI:"minmax(0, 1fr)"})`,
            rowGap: fI && aI.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: KI
          }, ((II, LI) => {
            var eI;
            return (0, JI.jsx)(pI, {
              game: null !== (eI = GI[LI]) && void 0 !== eI ? eI : null,
              showPlaceholder: !SI
            }, LI)
          }))
        })]
      })
    }
    const dI = {
      parkourPlace: II => (0, JI.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, JI.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, JI.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, JI.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [II(0), II(2)]
            }), II(1)]
          }), II(4)]
        }), (0, JI.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [II(3), II(5)]
        })]
      }),
      holidayPlace: II => (0, JI.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, JI.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [II(0), II(1)]
        })
      })
    };

    function CI(II) {
      let {
        place: LI,
        categories: eI
      } = II;
      return dI[LI]((II => {
        const LI = eI[II];
        return (0, JI.jsx)(zI, {
          ...LI,
          landscape: !0
        }, LI.id)
      }))
    }
    const wI = {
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
    var mI = eI(1360),
      UI = eI(13114);
    const sI = !1;

    function WI() {
      var II;
      const {
        t: LI
      } = (0, GI.C)(), eI = (0, KI.z)(), AI = (0, mI.u)(), vI = (0, HI.c)({
        refresh: !0
      }), cI = function(II) {
        const [LI, eI] = (0, aI.useState)((() => Date.now())), AI = (0, SI.n)(II) ? (0, SI.e)(II, LI) : null;
        return (0, aI.useEffect)((() => {
          if (null === AI) return;
          const II = setTimeout((() => {
            eI(Date.now())
          }), Math.min(AI, uI.e));
          return () => {
            clearTimeout(II)
          }
        }), [AI]), sI && (0, SI.n)(II) ? (0, SI.l)(II, LI) : null
      }(eI.customGamePlace), BI = eI.customGamePlace;
      if (!(0, SI.n)(BI)) return (0, JI.jsx)(TI.NavigatePreserveSearch, {
        to: "/"
      });
      const hI = fI.d[BI],
        pI = SI.c[BI],
        dI = null !== (II = null === vI || void 0 === vI ? void 0 : vI[BI]) && void 0 !== II ? II : null,
        WI = wI[BI],
        FI = pI.map(((II, eI) => {
          var AI;
          return {
            id: II.id,
            category: II.category,
            title: LI(II.displayTranslationKey),
            tintColour: II.tintColour,
            layout: WI[eI],
            gameCount: II.maxGames,
            games: null !== (AI = null === dI || void 0 === dI ? void 0 : dI[II.id]) && void 0 !== AI ? AI : null
          }
        }));
      return (0, JI.jsxs)("div", {
        className: XI()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === BI
        }),
        children: [(0, JI.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${BI}/${hI.largePicture}.png)`
          }
        }), (0, JI.jsx)("h1", {
          className: "VisuallyHidden",
          children: LI(hI.title)
        }), (0, JI.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, JI.jsx)(yI.e, {
            onClick: () => (0, TI.navigatePreserveSearch)("/"),
            children: LI("homePage:backToGames")
          })
        }), !AI && (0, JI.jsx)(CI, {
          place: BI,
          categories: FI
        }), AI && (0, JI.jsx)("div", {
          className: XI()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: FI.map((II => (0, JI.jsx)(zI, {
            ...II
          }, II.id)))
        }), null !== cI && (0, JI.jsx)(UI.b, {
          eventName: cI,
          inPlace: !0
        })]
      })
    }
  },
  13114: (II, LI, eI) => {
    eI.d(LI, {
      b: () => zI
    });
    var AI = eI(1533),
      XI = eI(1304),
      aI = eI(1309),
      KI = eI.n(aI),
      SI = eI(73),
      fI = eI(1905),
      GI = eI(4895),
      uI = eI(1438),
      yI = eI(3921),
      TI = eI(1864),
      HI = eI(4810),
      vI = eI(4546),
      cI = eI(4953),
      JI = eI(1367),
      BI = eI(1336);
    const hI = 15e3,
      pI = 2500;

    function zI(II) {
      var LI;
      let {
        eventName: eI,
        inPlace: aI = !1,
        children: zI
      } = II;
      const {
        t: CI
      } = (0, uI.C)(), wI = XI.f[eI], [mI, UI] = (0, SI.useState)((() => Date.now() >= wI.endsAt.getTime())), [sI, WI] = (0, SI.useState)("overall"), FI = function(II, LI) {
        const {
          userContext: eI,
          isUserContextUpdating: AI
        } = (0, JI.d)(), XI = `${II}:${LI}`, [aI, KI] = (0, SI.useState)({
          requestKey: XI,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, SI.useEffect)((() => {
          if (AI) return;
          let aI, SI = !1;
          const GI = async () => {
            if ("visible" === document.visibilityState) try {
              const AI = await fI.b.getGameEventLeaderboard(eI, {
                event: II,
                scope: LI
              });
              SI || KI({
                requestKey: XI,
                leaderboard: {
                  status: "loaded",
                  leaderboard: AI
                }
              })
            } catch {
              SI || KI((II => II.requestKey === XI && "loaded" === II.leaderboard.status ? II : {
                requestKey: XI,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            SI || (aI = setTimeout(GI, hI))
          };
          return GI(), () => {
            SI = !0, clearTimeout(aI)
          }
        }), [II, LI, XI, eI, AI]), aI.requestKey === XI ? aI.leaderboard : {
          status: "loading"
        }
      }(eI, sI), lI = function(II) {
        const LI = (0, SI.useRef)(null),
          eI = (0, SI.useRef)(0),
          AI = (0, SI.useRef)(),
          [XI, aI] = (0, SI.useState)({});
        return (0, SI.useEffect)((() => {
          const XI = null === II || void 0 === II ? void 0 : II.entries;
          if (!XI) return;
          const KI = new Map(XI.map((II => [II.player.name, II.value]))),
            SI = LI.current;
          if (LI.current = KI, null === SI) return;
          const fI = {};
          for (const [II, LI] of KI) {
            const AI = SI.get(II);
            void 0 !== AI && LI > AI && (fI[II] = {
              amount: LI - AI,
              key: eI.current++
            })
          }
          0 !== Object.keys(fI).length && (aI(fI), clearTimeout(AI.current), AI.current = setTimeout((() => {
            aI({})
          }), pI))
        }), [II]), (0, SI.useEffect)((() => () => {
          clearTimeout(AI.current)
        }), []), XI
      }("loaded" === FI.status ? FI.leaderboard : null), nI = function(II) {
        const [LI, eI] = (0, SI.useState)(null), AI = "loaded" === II.status ? II.leaderboard.goalProgress : void 0;
        return (0, SI.useEffect)((() => {
          AI && eI(AI)
        }), [AI]), LI
      }(FI), DI = yI.c[`profileEffect_${wI.prizePack}`], OI = DI ? null : (0, GI.d)(wI.prizePack);
      if (mI) return null;
      const MI = "loaded" === FI.status ? FI.leaderboard : null,
        NI = null !== (LI = null === MI || void 0 === MI ? void 0 : MI.entries) && void 0 !== LI ? LI : null,
        ZI = null !== MI && void 0 !== MI && MI.own && null !== NI && !NI.some((II => II.isOwn)) ? MI.own : null;
      return (0, BI.jsx)("section", {
        className: KI()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: aI
        }),
        children: (0, BI.jsxs)(AI.b, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, BI.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, BI.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, BI.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, BI.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), CI("gameEvents:live")]
              }), (0, BI.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [CI("gameEvents:endsIn"), (0, BI.jsx)(vI.b, {
                  toTime: wI.endsAt,
                  onReachEndOfCountdown: () => {
                    UI(!0)
                  }
                })]
              })]
            }), (0, BI.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: CI(wI.titleKey)
            }), wI.descriptionKey && (0, BI.jsx)("p", {
              className: "GameEventPanelDescription",
              children: CI(wI.descriptionKey)
            }), (0, BI.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, BI.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(DI || OI) && (0, BI.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [DI && (0, BI.jsx)(DI, {}), OI && (0, BI.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: OI,
                    alt: ""
                  })]
                }), (0, BI.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, BI.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: CI("gameEvents:prize")
                  }), (0, BI.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: CI(wI.prizeNameKey)
                  })]
                })]
              }), (0, BI.jsx)(dI, {
                event: wI,
                progress: nI
              })]
            })]
          }), (0, BI.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, BI.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, BI.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: CI(wI.leaderboard.titleKey)
              }), (0, BI.jsx)(cI.b, {
                ariaLabel: CI("gameEvents:leaderboardScope"),
                options: XI.c.map((II => ({
                  value: II,
                  label: CI(`gameEvents:${II}Scope`)
                }))),
                value: sI,
                onChange: WI
              })]
            }), "loading" === FI.status && (0, BI.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, BI.jsx)(TI.e, {})
            }), ("unavailable" === FI.status || "loaded" === FI.status && null === NI) && (0, BI.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: CI("gameEvents:leaderboardUnavailable")
            }), null !== NI && 0 === NI.length && (0, BI.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: CI("friends" === sI ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== NI && NI.length > 0 && (0, BI.jsx)("ol", {
              className: "GameEventPanelRows",
              children: NI.map((II => {
                const LI = lI[II.player.name];
                return (0, BI.jsxs)("li", {
                  className: KI()("GameEventPanelRow", {
                    GameEventPanelRowOwn: II.isOwn,
                    GameEventPanelRowTop: II.rank <= 3
                  }),
                  children: [(0, BI.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", II.rank]
                  }), (0, BI.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, BI.jsx)(HI.h, {
                      playerSocialPreview: {
                        ...II.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== LI && (0, BI.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", LI.amount.toLocaleString()]
                  }, LI.key), (0, BI.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: II.value.toLocaleString()
                  })]
                }, II.player.name)
              }))
            }), ZI && (0, BI.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, BI.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", ZI.rank.toLocaleString()]
              }), (0, BI.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: CI("gameEvents:yourPlace")
              }), (0, BI.jsx)("span", {
                className: "GameEventPanelScore",
                children: ZI.value.toLocaleString()
              })]
            })]
          }), zI]
        })
      })
    }

    function dI(II) {
      let {
        event: LI,
        progress: eI
      } = II;
      const {
        t: AI
      } = (0, uI.C)(), XI = null !== eI && LI.prizeGoals.some(((II, LI) => eI[LI] >= II.target));
      let aI = 1 === LI.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return XI && (aI = "gameEvents:prizeEarned"), (0, BI.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, BI.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: AI(aI)
        }), (0, BI.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: LI.prizeGoals.map(((II, LI) => {
            const XI = null === eI ? null : Math.min(eI[LI], II.target);
            return (0, BI.jsxs)(SI.Fragment, {
              children: [LI > 0 && (0, BI.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: AI("gameEvents:goalsOr")
              }), (0, BI.jsxs)("div", {
                className: KI()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: XI === II.target
                }),
                children: [(0, BI.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: AI(II.labelKey)
                }), (0, BI.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, BI.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== XI && void 0 !== XI ? XI : 0) / II.target * 100 + "%"
                    }
                  }), null !== XI && (0, BI.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [XI.toLocaleString(), " / ", II.target.toLocaleString()]
                  })]
                })]
              })]
            }, II.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);