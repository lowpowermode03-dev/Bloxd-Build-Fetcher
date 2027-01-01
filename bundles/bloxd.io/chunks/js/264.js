export const id = 264;
export const ids = [264];
export const modules = {
  14307: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => ZC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(2081),
      yC = zC(1413),
      kC = zC(142),
      GC = zC(1598),
      vC = zC(2771),
      pC = zC(1992),
      nC = zC(8065),
      MC = zC(7868),
      NC = zC(2068),
      iC = zC(7363),
      tC = zC(1918),
      JC = zC(7304),
      fC = zC(1449);
    const UC = 2;

    function SC(CC) {
      return "firstPartyGame" === CC.type ? {
        type: "game",
        gameNameWithVariation: CC.gameNameWithVariation
      } : {
        type: "preview",
        preview: CC.preview
      }
    }

    function PC(CC) {
      let {
        game: FC,
        showPlaceholder: zC
      } = CC;
      return null !== FC ? (0, fC.jsx)(JC.g, {
        source: SC(FC),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : zC ? (0, fC.jsx)(JC.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function WC(CC) {
      var FC;
      let {
        category: zC,
        title: IC,
        tintColour: wC,
        layout: cC,
        gameCount: gC,
        games: yC,
        landscape: kC = !1
      } = CC;
      const GC = null !== (FC = null === yC || void 0 === yC ? void 0 : yC.slice(0, gC)) && void 0 !== FC ? FC : [],
        vC = {
          "--custom-game-place-tint": wC
        },
        pC = cC.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        nC = cC.bigTiles ? 1 : UC;
      return (0, fC.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: vC,
        children: [(0, fC.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, fC.jsxs)(NC.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(zC)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, fC.jsx)("span", {
              children: IC
            }), (0, fC.jsx)(tC.d, {
              name: "arrow-up"
            })]
          })
        }), (0, fC.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${kC?cC.columnCount:nC}, ${kC?pC:"minmax(0, 1fr)"})`,
            rowGap: kC && cC.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: gC
          }, ((CC, FC) => {
            var zC;
            return (0, fC.jsx)(PC, {
              game: null !== (zC = GC[FC]) && void 0 !== zC ? zC : null,
              showPlaceholder: !yC
            }, FC)
          }))
        })]
      })
    }
    const VC = {
      parkourPlace: CC => (0, fC.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, fC.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, fC.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, fC.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [CC(0), CC(2)]
            }), CC(1)]
          }), CC(4)]
        }), (0, fC.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [CC(3), CC(5)]
        })]
      }),
      holidayPlace: CC => (0, fC.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, fC.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [CC(0), CC(1)]
        })
      })
    };

    function aC(CC) {
      let {
        place: FC,
        categories: zC
      } = CC;
      return VC[FC]((CC => {
        const FC = zC[CC];
        return (0, fC.jsx)(WC, {
          ...FC,
          landscape: !0
        }, FC.id)
      }))
    }
    const HC = {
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
    var RC = zC(1470),
      OC = zC(14252);
    const bC = !1;

    function xC(CC) {
      const [FC, zC] = (0, cC.useState)((() => Date.now())), IC = (0, yC.v)(CC) ? (0, yC.g)(CC, FC) : null;
      return (0, cC.useEffect)((() => {
        if (null === IC) return;
        const CC = setTimeout((() => {
          zC(Date.now())
        }), Math.min(IC, vC.e));
        return () => {
          clearTimeout(CC)
        }
      }), [IC]), bC && (0, yC.v)(CC) ? (0, yC.r)(CC, FC) : null
    }

    function ZC() {
      var CC;
      const {
        t: FC
      } = (0, GC.D)(), zC = (0, gC.C)(), IC = (0, RC.B)(), cC = (0, nC.l)(), {
        label: vC,
        goBack: tC
      } = (0, MC.c)(), JC = (0, iC.b)({
        refresh: !0
      }), UC = xC(zC.customGamePlace), SC = zC.customGamePlace;
      if (!(0, yC.v)(SC)) return (0, fC.jsx)(NC.NavigatePreserveSearch, {
        to: "/"
      });
      const PC = kC.e[SC],
        VC = yC.b[SC],
        bC = null !== (CC = null === JC || void 0 === JC ? void 0 : JC[SC]) && void 0 !== CC ? CC : null,
        ZC = HC[SC],
        EC = VC.map(((CC, zC) => {
          var IC;
          return {
            id: CC.id,
            category: CC.category,
            title: FC(CC.displayTranslationKey),
            tintColour: CC.tintColour,
            layout: ZC[zC],
            gameCount: CC.maxGames,
            games: null !== (IC = null === bC || void 0 === bC ? void 0 : bC[CC.id]) && void 0 !== IC ? IC : null
          }
        }));
      return (0, fC.jsxs)("div", {
        className: wC()("CustomGamePlaceContainer", "AnimFadeIn", cC, {
          HolidayPlace: "holidayPlace" === SC
        }),
        children: [(0, fC.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${SC}/${PC.largePicture}.png)`
          }
        }), (0, fC.jsx)("h1", {
          className: "VisuallyHidden",
          children: FC(PC.title)
        }), (0, fC.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, fC.jsx)(pC.d, {
            padBack: !0,
            onClick: tC,
            children: vC
          })
        }), !IC && (0, fC.jsx)(aC, {
          place: SC,
          categories: EC
        }), IC && (0, fC.jsx)("div", {
          className: wC()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: EC.map((CC => (0, fC.jsx)(WC, {
            ...CC
          }, CC.id)))
        }), null !== UC && (0, fC.jsx)(OC.c, {
          eventName: UC,
          inPlace: !0
        })]
      })
    }
  },
  14252: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => SC
    });
    var IC = zC(1644),
      wC = zC(1416),
      cC = zC(1420),
      gC = zC.n(cC),
      yC = zC(81),
      kC = zC(2052),
      GC = zC(5884),
      vC = zC(1598),
      pC = zC(3499),
      nC = zC(2009),
      MC = zC(3487),
      NC = zC(5531),
      iC = zC(5950),
      tC = zC(1473),
      JC = zC(1449);
    const fC = 15e3,
      UC = 2500;

    function SC(CC) {
      var FC;
      let {
        eventName: zC,
        inPlace: cC = !1,
        children: kC
      } = CC;
      const {
        t: tC
      } = (0, vC.D)(), fC = wC.d[zC], [UC, SC] = (0, yC.useState)((() => Date.now() >= fC.endsAt.getTime())), [HC, RC] = (0, yC.useState)("overall"), OC = VC(zC, HC), bC = aC("loaded" === OC.status ? OC.leaderboard : null), xC = WC(OC), ZC = pC.f[`profileEffect_${fC.prizePack}`], EC = ZC ? null : (0, GC.e)(fC.prizePack);
      if (UC) return null;
      const QC = "loaded" === OC.status ? OC.leaderboard : null,
        DC = null !== (FC = null === QC || void 0 === QC ? void 0 : QC.entries) && void 0 !== FC ? FC : null,
        uC = null !== QC && void 0 !== QC && QC.own && null !== DC && !DC.some((CC => CC.isOwn)) ? QC.own : null;
      return (0, JC.jsx)("section", {
        className: gC()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: cC
        }),
        children: (0, JC.jsxs)(IC.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, JC.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, JC.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, JC.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, JC.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), tC("gameEvents:live")]
              }), (0, JC.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [tC("gameEvents:endsIn"), (0, JC.jsx)(NC.d, {
                  toTime: fC.endsAt,
                  onReachEndOfCountdown: () => {
                    SC(!0)
                  }
                })]
              })]
            }), (0, JC.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: tC(fC.titleKey)
            }), fC.descriptionKey && (0, JC.jsx)("p", {
              className: "GameEventPanelDescription",
              children: tC(fC.descriptionKey)
            }), (0, JC.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, JC.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(ZC || EC) && (0, JC.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [ZC && (0, JC.jsx)(ZC, {}), EC && (0, JC.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: EC,
                    alt: ""
                  })]
                }), (0, JC.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, JC.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: tC("gameEvents:prize")
                  }), (0, JC.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: tC(fC.prizeNameKey)
                  })]
                })]
              }), (0, JC.jsx)(PC, {
                event: fC,
                progress: xC
              })]
            })]
          }), (0, JC.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, JC.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, JC.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: tC(fC.leaderboard.titleKey)
              }), (0, JC.jsx)(iC.d, {
                ariaLabel: tC("gameEvents:leaderboardScope"),
                options: wC.c.map((CC => ({
                  value: CC,
                  label: tC(`gameEvents:${CC}Scope`)
                }))),
                value: HC,
                onChange: RC
              })]
            }), "loading" === OC.status && (0, JC.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, JC.jsx)(nC.b, {})
            }), ("unavailable" === OC.status || "loaded" === OC.status && null === DC) && (0, JC.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: tC("gameEvents:leaderboardUnavailable")
            }), null !== DC && 0 === DC.length && (0, JC.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: tC("friends" === HC ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== DC && DC.length > 0 && (0, JC.jsx)("ol", {
              className: "GameEventPanelRows",
              children: DC.map((CC => {
                const FC = bC[CC.player.name];
                return (0, JC.jsxs)("li", {
                  className: gC()("GameEventPanelRow", {
                    GameEventPanelRowOwn: CC.isOwn,
                    GameEventPanelRowTop: CC.rank <= 3
                  }),
                  children: [(0, JC.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", CC.rank]
                  }), (0, JC.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, JC.jsx)(MC.g, {
                      playerSocialPreview: {
                        ...CC.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== FC && (0, JC.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", FC.amount.toLocaleString()]
                  }, FC.key), (0, JC.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: CC.value.toLocaleString()
                  })]
                }, CC.player.name)
              }))
            }), uC && (0, JC.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, JC.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", uC.rank.toLocaleString()]
              }), (0, JC.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: tC("gameEvents:yourPlace")
              }), (0, JC.jsx)("span", {
                className: "GameEventPanelScore",
                children: uC.value.toLocaleString()
              })]
            })]
          }), kC]
        })
      })
    }

    function PC(CC) {
      let {
        event: FC,
        progress: zC
      } = CC;
      const {
        t: IC
      } = (0, vC.D)(), wC = null !== zC && FC.prizeGoals.some(((CC, FC) => zC[FC] >= CC.target));
      let cC = 1 === FC.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return wC && (cC = "gameEvents:prizeEarned"), (0, JC.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, JC.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: IC(cC)
        }), (0, JC.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: FC.prizeGoals.map(((CC, FC) => {
            const wC = null === zC ? null : Math.min(zC[FC], CC.target);
            return (0, JC.jsxs)(yC.Fragment, {
              children: [FC > 0 && (0, JC.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: IC("gameEvents:goalsOr")
              }), (0, JC.jsxs)("div", {
                className: gC()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: wC === CC.target
                }),
                children: [(0, JC.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: IC(CC.labelKey)
                }), (0, JC.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, JC.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== wC && void 0 !== wC ? wC : 0) / CC.target * 100 + "%"
                    }
                  }), null !== wC && (0, JC.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [wC.toLocaleString(), " / ", CC.target.toLocaleString()]
                  })]
                })]
              })]
            }, CC.board)
          }))
        })]
      })
    }

    function WC(CC) {
      const [FC, zC] = (0, yC.useState)(null), IC = "loaded" === CC.status ? CC.leaderboard.goalProgress : void 0;
      return (0, yC.useEffect)((() => {
        IC && zC(IC)
      }), [IC]), FC
    }

    function VC(CC, FC) {
      const {
        userContext: zC,
        isUserContextUpdating: IC
      } = (0, tC.d)(), wC = `${CC}:${FC}`, [cC, gC] = (0, yC.useState)({
        requestKey: wC,
        leaderboard: {
          status: "loading"
        }
      });
      return (0, yC.useEffect)((() => {
        if (IC) return;
        let cC, yC = !1;
        const GC = async () => {
          if ("visible" === document.visibilityState) try {
            const IC = await kC.d.getGameEventLeaderboard(zC, {
              event: CC,
              scope: FC
            });
            yC || gC({
              requestKey: wC,
              leaderboard: {
                status: "loaded",
                leaderboard: IC
              }
            })
          } catch {
            yC || gC((CC => CC.requestKey === wC && "loaded" === CC.leaderboard.status ? CC : {
              requestKey: wC,
              leaderboard: {
                status: "unavailable"
              }
            }))
          }
          yC || (cC = setTimeout(GC, fC))
        };
        return GC(), () => {
          yC = !0, clearTimeout(cC)
        }
      }), [CC, FC, wC, zC, IC]), cC.requestKey === wC ? cC.leaderboard : {
        status: "loading"
      }
    }

    function aC(CC) {
      const FC = (0, yC.useRef)(null),
        zC = (0, yC.useRef)(0),
        IC = (0, yC.useRef)(),
        [wC, cC] = (0, yC.useState)({});
      return (0, yC.useEffect)((() => {
        const wC = null === CC || void 0 === CC ? void 0 : CC.entries;
        if (!wC) return;
        const gC = new Map(wC.map((CC => [CC.player.name, CC.value]))),
          yC = FC.current;
        if (FC.current = gC, null === yC) return;
        const kC = {};
        for (const [CC, FC] of gC) {
          const IC = yC.get(CC);
          void 0 !== IC && FC > IC && (kC[CC] = {
            amount: FC - IC,
            key: zC.current++
          })
        }
        0 !== Object.keys(kC).length && (cC(kC), clearTimeout(IC.current), IC.current = setTimeout((() => {
          cC({})
        }), UC))
      }), [CC]), (0, yC.useEffect)((() => () => {
        clearTimeout(IC.current)
      }), []), wC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);