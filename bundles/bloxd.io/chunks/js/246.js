export const id = 246;
export const ids = [246];
export const modules = {
  13106: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => QE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(2059),
      UE = XE(1381),
      DE = XE(148),
      qE = XE(1530),
      CE = XE(2649),
      IE = XE(1991),
      cE = XE(2050),
      LE = XE(6581),
      ME = XE(1897),
      eE = XE(6525),
      AE = XE(1412);
    const PE = 2;

    function oE(EE) {
      return "firstPartyGame" === EE.type ? {
        type: "game",
        gameNameWithVariation: EE.gameNameWithVariation
      } : {
        type: "preview",
        preview: EE.preview
      }
    }

    function JE(EE) {
      let {
        game: mE,
        showPlaceholder: XE
      } = EE;
      return null !== mE ? (0, AE.jsx)(eE.f, {
        source: oE(mE),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : XE ? (0, AE.jsx)(eE.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function TE(EE) {
      var mE;
      let {
        category: XE,
        title: uE,
        tintColour: OE,
        layout: pE,
        gameCount: lE,
        games: UE,
        landscape: DE = !1
      } = EE;
      const qE = null !== (mE = null === UE || void 0 === UE ? void 0 : UE.slice(0, lE)) && void 0 !== mE ? mE : [],
        CE = {
          "--custom-game-place-tint": OE
        },
        IE = pE.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        LE = pE.bigTiles ? 1 : PE;
      return (0, AE.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: CE,
        children: [(0, AE.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, AE.jsxs)(cE.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(XE)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, AE.jsx)("span", {
              children: uE
            }), (0, AE.jsx)(ME.d, {
              name: "arrow-up"
            })]
          })
        }), (0, AE.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${DE?pE.columnCount:LE}, ${DE?IE:"minmax(0, 1fr)"})`,
            rowGap: DE && pE.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: lE
          }, ((EE, mE) => {
            var XE;
            return (0, AE.jsx)(JE, {
              game: null !== (XE = qE[mE]) && void 0 !== XE ? XE : null,
              showPlaceholder: !UE
            }, mE)
          }))
        })]
      })
    }
    const yE = {
      parkourPlace: EE => (0, AE.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, AE.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, AE.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, AE.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [EE(0), EE(2)]
            }), EE(1)]
          }), EE(4)]
        }), (0, AE.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [EE(3), EE(5)]
        })]
      }),
      holidayPlace: EE => (0, AE.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, AE.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [EE(0), EE(1)]
        })
      })
    };

    function bE(EE) {
      let {
        place: mE,
        categories: XE
      } = EE;
      return yE[mE]((EE => {
        const mE = XE[EE];
        return (0, AE.jsx)(TE, {
          ...mE,
          landscape: !0
        }, mE.id)
      }))
    }
    const HE = {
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
    var hE = XE(1433),
      jE = XE(13094);
    const zE = !1;

    function QE() {
      var EE;
      const {
        t: mE
      } = (0, qE.F)(), XE = (0, lE.E)(), uE = (0, hE.s)(), ME = (0, LE.b)({
        refresh: !0
      }), eE = function(EE) {
        const [mE, XE] = (0, pE.useState)((() => Date.now())), uE = (0, UE.o)(EE) ? (0, UE.e)(EE, mE) : null;
        return (0, pE.useEffect)((() => {
          if (null === uE) return;
          const EE = setTimeout((() => {
            XE(Date.now())
          }), Math.min(uE, CE.b));
          return () => {
            clearTimeout(EE)
          }
        }), [uE]), zE && (0, UE.o)(EE) ? (0, UE.m)(EE, mE) : null
      }(XE.customGamePlace), PE = XE.customGamePlace;
      if (!(0, UE.o)(PE)) return (0, AE.jsx)(cE.NavigatePreserveSearch, {
        to: "/"
      });
      const oE = DE.c[PE],
        JE = UE.c[PE],
        yE = null !== (EE = null === ME || void 0 === ME ? void 0 : ME[PE]) && void 0 !== EE ? EE : null,
        QE = HE[PE],
        SE = JE.map(((EE, XE) => {
          var uE;
          return {
            id: EE.id,
            category: EE.category,
            title: mE(EE.displayTranslationKey),
            tintColour: EE.tintColour,
            layout: QE[XE],
            gameCount: EE.maxGames,
            games: null !== (uE = null === yE || void 0 === yE ? void 0 : yE[EE.id]) && void 0 !== uE ? uE : null
          }
        }));
      return (0, AE.jsxs)("div", {
        className: OE()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === PE
        }),
        children: [(0, AE.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${PE}/${oE.largePicture}.png)`
          }
        }), (0, AE.jsx)("h1", {
          className: "VisuallyHidden",
          children: mE(oE.title)
        }), (0, AE.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, AE.jsx)(IE.d, {
            onClick: () => (0, cE.navigatePreserveSearch)("/"),
            children: mE("homePage:backToGames")
          })
        }), !uE && (0, AE.jsx)(bE, {
          place: PE,
          categories: SE
        }), uE && (0, AE.jsx)("div", {
          className: OE()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: SE.map((EE => (0, AE.jsx)(TE, {
            ...EE
          }, EE.id)))
        }), null !== eE && (0, AE.jsx)(jE.c, {
          eventName: eE,
          inPlace: !0
        })]
      })
    }
  },
  13094: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => TE
    });
    var uE = XE(1607),
      OE = XE(1383),
      pE = XE(1392),
      lE = XE.n(pE),
      UE = XE(86),
      DE = XE(2032),
      qE = XE(4976),
      CE = XE(1530),
      IE = XE(4019),
      cE = XE(2001),
      LE = XE(4915),
      ME = XE(4623),
      eE = XE(5044),
      AE = XE(1441),
      PE = XE(1412);
    const oE = 15e3,
      JE = 2500;

    function TE(EE) {
      var mE;
      let {
        eventName: XE,
        inPlace: pE = !1,
        children: TE
      } = EE;
      const {
        t: bE
      } = (0, CE.F)(), HE = OE.g[XE], [hE, jE] = (0, UE.useState)((() => Date.now() >= HE.endsAt.getTime())), [zE, QE] = (0, UE.useState)("overall"), SE = function(EE, mE) {
        const {
          userContext: XE,
          isUserContextUpdating: uE
        } = (0, AE.d)(), OE = `${EE}:${mE}`, [pE, lE] = (0, UE.useState)({
          requestKey: OE,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, UE.useEffect)((() => {
          if (uE) return;
          let pE, UE = !1;
          const qE = async () => {
            if ("visible" === document.visibilityState) try {
              const uE = await DE.b.getGameEventLeaderboard(XE, {
                event: EE,
                scope: mE
              });
              UE || lE({
                requestKey: OE,
                leaderboard: {
                  status: "loaded",
                  leaderboard: uE
                }
              })
            } catch {
              UE || lE((EE => EE.requestKey === OE && "loaded" === EE.leaderboard.status ? EE : {
                requestKey: OE,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            UE || (pE = setTimeout(qE, oE))
          };
          return qE(), () => {
            UE = !0, clearTimeout(pE)
          }
        }), [EE, mE, OE, XE, uE]), pE.requestKey === OE ? pE.leaderboard : {
          status: "loading"
        }
      }(XE, zE), iE = function(EE) {
        const mE = (0, UE.useRef)(null),
          XE = (0, UE.useRef)(0),
          uE = (0, UE.useRef)(),
          [OE, pE] = (0, UE.useState)({});
        return (0, UE.useEffect)((() => {
          const OE = null === EE || void 0 === EE ? void 0 : EE.entries;
          if (!OE) return;
          const lE = new Map(OE.map((EE => [EE.player.name, EE.value]))),
            UE = mE.current;
          if (mE.current = lE, null === UE) return;
          const DE = {};
          for (const [EE, mE] of lE) {
            const uE = UE.get(EE);
            void 0 !== uE && mE > uE && (DE[EE] = {
              amount: mE - uE,
              key: XE.current++
            })
          }
          0 !== Object.keys(DE).length && (pE(DE), clearTimeout(uE.current), uE.current = setTimeout((() => {
            pE({})
          }), JE))
        }), [EE]), (0, UE.useEffect)((() => () => {
          clearTimeout(uE.current)
        }), []), OE
      }("loaded" === SE.status ? SE.leaderboard : null), sE = function(EE) {
        const [mE, XE] = (0, UE.useState)(null), uE = "loaded" === EE.status ? EE.leaderboard.goalProgress : void 0;
        return (0, UE.useEffect)((() => {
          uE && XE(uE)
        }), [uE]), mE
      }(SE), RE = IE.h[`profileEffect_${HE.prizePack}`], BE = RE ? null : (0, qE.c)(HE.prizePack);
      if (hE) return null;
      const fE = "loaded" === SE.status ? SE.leaderboard : null,
        KE = null !== (mE = null === fE || void 0 === fE ? void 0 : fE.entries) && void 0 !== mE ? mE : null,
        gE = null !== fE && void 0 !== fE && fE.own && null !== KE && !KE.some((EE => EE.isOwn)) ? fE.own : null;
      return (0, PE.jsx)("section", {
        className: lE()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: pE
        }),
        children: (0, PE.jsxs)(uE.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, PE.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, PE.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, PE.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, PE.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), bE("gameEvents:live")]
              }), (0, PE.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [bE("gameEvents:endsIn"), (0, PE.jsx)(ME.d, {
                  toTime: HE.endsAt,
                  onReachEndOfCountdown: () => {
                    jE(!0)
                  }
                })]
              })]
            }), (0, PE.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: bE(HE.titleKey)
            }), HE.descriptionKey && (0, PE.jsx)("p", {
              className: "GameEventPanelDescription",
              children: bE(HE.descriptionKey)
            }), (0, PE.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, PE.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(RE || BE) && (0, PE.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [RE && (0, PE.jsx)(RE, {}), BE && (0, PE.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: BE,
                    alt: ""
                  })]
                }), (0, PE.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, PE.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: bE("gameEvents:prize")
                  }), (0, PE.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: bE(HE.prizeNameKey)
                  })]
                })]
              }), (0, PE.jsx)(yE, {
                event: HE,
                progress: sE
              })]
            })]
          }), (0, PE.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, PE.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, PE.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: bE(HE.leaderboard.titleKey)
              }), (0, PE.jsx)(eE.c, {
                ariaLabel: bE("gameEvents:leaderboardScope"),
                options: OE.d.map((EE => ({
                  value: EE,
                  label: bE(`gameEvents:${EE}Scope`)
                }))),
                value: zE,
                onChange: QE
              })]
            }), "loading" === SE.status && (0, PE.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, PE.jsx)(cE.b, {})
            }), ("unavailable" === SE.status || "loaded" === SE.status && null === KE) && (0, PE.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: bE("gameEvents:leaderboardUnavailable")
            }), null !== KE && 0 === KE.length && (0, PE.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: bE("friends" === zE ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== KE && KE.length > 0 && (0, PE.jsx)("ol", {
              className: "GameEventPanelRows",
              children: KE.map((EE => {
                const mE = iE[EE.player.name];
                return (0, PE.jsxs)("li", {
                  className: lE()("GameEventPanelRow", {
                    GameEventPanelRowOwn: EE.isOwn,
                    GameEventPanelRowTop: EE.rank <= 3
                  }),
                  children: [(0, PE.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", EE.rank]
                  }), (0, PE.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, PE.jsx)(LE.h, {
                      playerSocialPreview: {
                        ...EE.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== mE && (0, PE.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", mE.amount.toLocaleString()]
                  }, mE.key), (0, PE.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: EE.value.toLocaleString()
                  })]
                }, EE.player.name)
              }))
            }), gE && (0, PE.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, PE.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", gE.rank.toLocaleString()]
              }), (0, PE.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: bE("gameEvents:yourPlace")
              }), (0, PE.jsx)("span", {
                className: "GameEventPanelScore",
                children: gE.value.toLocaleString()
              })]
            })]
          }), TE]
        })
      })
    }

    function yE(EE) {
      let {
        event: mE,
        progress: XE
      } = EE;
      const {
        t: uE
      } = (0, CE.F)(), OE = null !== XE && mE.prizeGoals.some(((EE, mE) => XE[mE] >= EE.target));
      let pE = 1 === mE.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return OE && (pE = "gameEvents:prizeEarned"), (0, PE.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, PE.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: uE(pE)
        }), (0, PE.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: mE.prizeGoals.map(((EE, mE) => {
            const OE = null === XE ? null : Math.min(XE[mE], EE.target);
            return (0, PE.jsxs)(UE.Fragment, {
              children: [mE > 0 && (0, PE.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: uE("gameEvents:goalsOr")
              }), (0, PE.jsxs)("div", {
                className: lE()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: OE === EE.target
                }),
                children: [(0, PE.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: uE(EE.labelKey)
                }), (0, PE.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, PE.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== OE && void 0 !== OE ? OE : 0) / EE.target * 100 + "%"
                    }
                  }), null !== OE && (0, PE.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [OE.toLocaleString(), " / ", EE.target.toLocaleString()]
                  })]
                })]
              })]
            }, EE.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);