export const id = 257;
export const ids = [257];
export const modules = {
  13363: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => pV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(2054),
      KV = FV(1406),
      yV = FV(146),
      IV = FV(1565),
      dV = FV(2671),
      XV = FV(1979),
      MV = FV(2043),
      LV = FV(6590),
      jV = FV(1897),
      RV = FV(6512),
      eV = FV(1444);
    const gV = 2;

    function YV(VV) {
      return "firstPartyGame" === VV.type ? {
        type: "game",
        gameNameWithVariation: VV.gameNameWithVariation
      } : {
        type: "preview",
        preview: VV.preview
      }
    }

    function wV(VV) {
      let {
        game: GV,
        showPlaceholder: FV
      } = VV;
      return null !== GV ? (0, eV.jsx)(RV.f, {
        source: YV(GV),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : FV ? (0, eV.jsx)(RV.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function oV(VV) {
      var GV;
      let {
        category: FV,
        title: kV,
        tintColour: iV,
        layout: lV,
        gameCount: fV,
        games: KV,
        landscape: yV = !1
      } = VV;
      const IV = null !== (GV = null === KV || void 0 === KV ? void 0 : KV.slice(0, fV)) && void 0 !== GV ? GV : [],
        dV = {
          "--custom-game-place-tint": iV
        },
        XV = lV.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        LV = lV.bigTiles ? 1 : gV;
      return (0, eV.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: dV,
        children: [(0, eV.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, eV.jsxs)(MV.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(FV)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, eV.jsx)("span", {
              children: kV
            }), (0, eV.jsx)(jV.e, {
              name: "arrow-up"
            })]
          })
        }), (0, eV.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${yV?lV.columnCount:LV}, ${yV?XV:"minmax(0, 1fr)"})`,
            rowGap: yV && lV.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: fV
          }, ((VV, GV) => {
            var FV;
            return (0, eV.jsx)(wV, {
              game: null !== (FV = IV[GV]) && void 0 !== FV ? FV : null,
              showPlaceholder: !KV
            }, GV)
          }))
        })]
      })
    }
    const OV = {
      parkourPlace: VV => (0, eV.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, eV.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, eV.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, eV.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [VV(0), VV(2)]
            }), VV(1)]
          }), VV(4)]
        }), (0, eV.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [VV(3), VV(5)]
        })]
      }),
      holidayPlace: VV => (0, eV.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, eV.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [VV(0), VV(1)]
        })
      })
    };

    function tV(VV) {
      let {
        place: GV,
        categories: FV
      } = VV;
      return OV[GV]((VV => {
        const GV = FV[VV];
        return (0, eV.jsx)(oV, {
          ...GV,
          landscape: !0
        }, GV.id)
      }))
    }
    const qV = {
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
    var AV = FV(1463),
      TV = FV(13311);
    const cV = !1;

    function pV() {
      var VV;
      const {
        t: GV
      } = (0, IV.D)(), FV = (0, fV.r)(), kV = (0, AV.y)(), jV = (0, LV.b)({
        refresh: !0
      }), RV = function(VV) {
        const [GV, FV] = (0, lV.useState)((() => Date.now())), kV = (0, KV.r)(VV) ? (0, KV.i)(VV, GV) : null;
        return (0, lV.useEffect)((() => {
          if (null === kV) return;
          const VV = setTimeout((() => {
            FV(Date.now())
          }), Math.min(kV, dV.c));
          return () => {
            clearTimeout(VV)
          }
        }), [kV]), cV && (0, KV.r)(VV) ? (0, KV.q)(VV, GV) : null
      }(FV.customGamePlace), gV = FV.customGamePlace;
      if (!(0, KV.r)(gV)) return (0, eV.jsx)(MV.NavigatePreserveSearch, {
        to: "/"
      });
      const YV = yV.d[gV],
        wV = KV.c[gV],
        OV = null !== (VV = null === jV || void 0 === jV ? void 0 : jV[gV]) && void 0 !== VV ? VV : null,
        pV = qV[gV],
        aV = wV.map(((VV, FV) => {
          var kV;
          return {
            id: VV.id,
            category: VV.category,
            title: GV(VV.displayTranslationKey),
            tintColour: VV.tintColour,
            layout: pV[FV],
            gameCount: VV.maxGames,
            games: null !== (kV = null === OV || void 0 === OV ? void 0 : OV[VV.id]) && void 0 !== kV ? kV : null
          }
        }));
      return (0, eV.jsxs)("div", {
        className: iV()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === gV
        }),
        children: [(0, eV.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${gV}/${YV.largePicture}.png)`
          }
        }), (0, eV.jsx)("h1", {
          className: "VisuallyHidden",
          children: GV(YV.title)
        }), (0, eV.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, eV.jsx)(XV.c, {
            onClick: () => (0, MV.navigatePreserveSearch)("/"),
            children: GV("homePage:backToGames")
          })
        }), !kV && (0, eV.jsx)(tV, {
          place: gV,
          categories: aV
        }), kV && (0, eV.jsx)("div", {
          className: iV()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: aV.map((VV => (0, eV.jsx)(oV, {
            ...VV
          }, VV.id)))
        }), null !== RV && (0, eV.jsx)(TV.c, {
          eventName: RV,
          inPlace: !0
        })]
      })
    }
  },
  13311: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => oV
    });
    var kV = FV(1649),
      iV = FV(1410),
      lV = FV(1414),
      fV = FV.n(lV),
      KV = FV(76),
      yV = FV(2019),
      IV = FV(5029),
      dV = FV(1565),
      XV = FV(4056),
      MV = FV(1988),
      LV = FV(4969),
      jV = FV(4703),
      RV = FV(5086),
      eV = FV(1472),
      gV = FV(1444);
    const YV = 15e3,
      wV = 2500;

    function oV(VV) {
      var GV;
      let {
        eventName: FV,
        inPlace: lV = !1,
        children: oV
      } = VV;
      const {
        t: tV
      } = (0, dV.D)(), qV = iV.f[FV], [AV, TV] = (0, KV.useState)((() => Date.now() >= qV.endsAt.getTime())), [cV, pV] = (0, KV.useState)("overall"), aV = function(VV, GV) {
        const {
          userContext: FV,
          isUserContextUpdating: kV
        } = (0, eV.e)(), iV = `${VV}:${GV}`, [lV, fV] = (0, KV.useState)({
          requestKey: iV,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, KV.useEffect)((() => {
          if (kV) return;
          let lV, KV = !1;
          const IV = async () => {
            if ("visible" === document.visibilityState) try {
              const kV = await yV.e.getGameEventLeaderboard(FV, {
                event: VV,
                scope: GV
              });
              KV || fV({
                requestKey: iV,
                leaderboard: {
                  status: "loaded",
                  leaderboard: kV
                }
              })
            } catch {
              KV || fV((VV => VV.requestKey === iV && "loaded" === VV.leaderboard.status ? VV : {
                requestKey: iV,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            KV || (lV = setTimeout(IV, YV))
          };
          return IV(), () => {
            KV = !0, clearTimeout(lV)
          }
        }), [VV, GV, iV, FV, kV]), lV.requestKey === iV ? lV.leaderboard : {
          status: "loading"
        }
      }(FV, cV), BV = function(VV) {
        const GV = (0, KV.useRef)(null),
          FV = (0, KV.useRef)(0),
          kV = (0, KV.useRef)(),
          [iV, lV] = (0, KV.useState)({});
        return (0, KV.useEffect)((() => {
          const iV = null === VV || void 0 === VV ? void 0 : VV.entries;
          if (!iV) return;
          const fV = new Map(iV.map((VV => [VV.player.name, VV.value]))),
            KV = GV.current;
          if (GV.current = fV, null === KV) return;
          const yV = {};
          for (const [VV, GV] of fV) {
            const kV = KV.get(VV);
            void 0 !== kV && GV > kV && (yV[VV] = {
              amount: GV - kV,
              key: FV.current++
            })
          }
          0 !== Object.keys(yV).length && (lV(yV), clearTimeout(kV.current), kV.current = setTimeout((() => {
            lV({})
          }), wV))
        }), [VV]), (0, KV.useEffect)((() => () => {
          clearTimeout(kV.current)
        }), []), iV
      }("loaded" === aV.status ? aV.leaderboard : null), mV = function(VV) {
        const [GV, FV] = (0, KV.useState)(null), kV = "loaded" === VV.status ? VV.leaderboard.goalProgress : void 0;
        return (0, KV.useEffect)((() => {
          kV && FV(kV)
        }), [kV]), GV
      }(aV), DV = XV.g[`profileEffect_${qV.prizePack}`], CV = DV ? null : (0, IV.d)(qV.prizePack);
      if (AV) return null;
      const UV = "loaded" === aV.status ? aV.leaderboard : null,
        JV = null !== (GV = null === UV || void 0 === UV ? void 0 : UV.entries) && void 0 !== GV ? GV : null,
        EV = null !== UV && void 0 !== UV && UV.own && null !== JV && !JV.some((VV => VV.isOwn)) ? UV.own : null;
      return (0, gV.jsx)("section", {
        className: fV()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: lV
        }),
        children: (0, gV.jsxs)(kV.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, gV.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, gV.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, gV.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, gV.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), tV("gameEvents:live")]
              }), (0, gV.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [tV("gameEvents:endsIn"), (0, gV.jsx)(jV.b, {
                  toTime: qV.endsAt,
                  onReachEndOfCountdown: () => {
                    TV(!0)
                  }
                })]
              })]
            }), (0, gV.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: tV(qV.titleKey)
            }), qV.descriptionKey && (0, gV.jsx)("p", {
              className: "GameEventPanelDescription",
              children: tV(qV.descriptionKey)
            }), (0, gV.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, gV.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(DV || CV) && (0, gV.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [DV && (0, gV.jsx)(DV, {}), CV && (0, gV.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: CV,
                    alt: ""
                  })]
                }), (0, gV.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, gV.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: tV("gameEvents:prize")
                  }), (0, gV.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: tV(qV.prizeNameKey)
                  })]
                })]
              }), (0, gV.jsx)(OV, {
                event: qV,
                progress: mV
              })]
            })]
          }), (0, gV.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, gV.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, gV.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: tV(qV.leaderboard.titleKey)
              }), (0, gV.jsx)(RV.c, {
                ariaLabel: tV("gameEvents:leaderboardScope"),
                options: iV.c.map((VV => ({
                  value: VV,
                  label: tV(`gameEvents:${VV}Scope`)
                }))),
                value: cV,
                onChange: pV
              })]
            }), "loading" === aV.status && (0, gV.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, gV.jsx)(MV.c, {})
            }), ("unavailable" === aV.status || "loaded" === aV.status && null === JV) && (0, gV.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: tV("gameEvents:leaderboardUnavailable")
            }), null !== JV && 0 === JV.length && (0, gV.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: tV("friends" === cV ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== JV && JV.length > 0 && (0, gV.jsx)("ol", {
              className: "GameEventPanelRows",
              children: JV.map((VV => {
                const GV = BV[VV.player.name];
                return (0, gV.jsxs)("li", {
                  className: fV()("GameEventPanelRow", {
                    GameEventPanelRowOwn: VV.isOwn,
                    GameEventPanelRowTop: VV.rank <= 3
                  }),
                  children: [(0, gV.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", VV.rank]
                  }), (0, gV.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, gV.jsx)(LV.f, {
                      playerSocialPreview: {
                        ...VV.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== GV && (0, gV.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", GV.amount.toLocaleString()]
                  }, GV.key), (0, gV.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: VV.value.toLocaleString()
                  })]
                }, VV.player.name)
              }))
            }), EV && (0, gV.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, gV.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", EV.rank.toLocaleString()]
              }), (0, gV.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: tV("gameEvents:yourPlace")
              }), (0, gV.jsx)("span", {
                className: "GameEventPanelScore",
                children: EV.value.toLocaleString()
              })]
            })]
          }), oV]
        })
      })
    }

    function OV(VV) {
      let {
        event: GV,
        progress: FV
      } = VV;
      const {
        t: kV
      } = (0, dV.D)(), iV = null !== FV && GV.prizeGoals.some(((VV, GV) => FV[GV] >= VV.target));
      let lV = 1 === GV.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return iV && (lV = "gameEvents:prizeEarned"), (0, gV.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, gV.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: kV(lV)
        }), (0, gV.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: GV.prizeGoals.map(((VV, GV) => {
            const iV = null === FV ? null : Math.min(FV[GV], VV.target);
            return (0, gV.jsxs)(KV.Fragment, {
              children: [GV > 0 && (0, gV.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: kV("gameEvents:goalsOr")
              }), (0, gV.jsxs)("div", {
                className: fV()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: iV === VV.target
                }),
                children: [(0, gV.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: kV(VV.labelKey)
                }), (0, gV.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, gV.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== iV && void 0 !== iV ? iV : 0) / VV.target * 100 + "%"
                    }
                  }), null !== iV && (0, gV.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [iV.toLocaleString(), " / ", VV.target.toLocaleString()]
                  })]
                })]
              })]
            }, VV.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);