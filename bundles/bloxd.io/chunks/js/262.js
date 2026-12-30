export const id = 262;
export const ids = [262];
export const modules = {
  13962: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Tw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(2138),
      Ow = xw(1403),
      Ww = xw(125),
      Sw = xw(1567),
      Cw = xw(2846),
      Hw = xw(2053),
      bw = xw(7883),
      mw = xw(2125),
      Dw = xw(7157),
      Yw = xw(1943),
      tw = xw(7081),
      Mw = xw(1446);
    const nw = 2;

    function Vw(ww) {
      return "firstPartyGame" === ww.type ? {
        type: "game",
        gameNameWithVariation: ww.gameNameWithVariation
      } : {
        type: "preview",
        preview: ww.preview
      }
    }

    function Iw(ww) {
      let {
        game: dw,
        showPlaceholder: xw
      } = ww;
      return null !== dw ? (0, Mw.jsx)(tw.i, {
        source: Vw(dw),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : xw ? (0, Mw.jsx)(tw.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Nw(ww) {
      var dw;
      let {
        category: xw,
        title: sw,
        tintColour: Kw,
        layout: ow,
        gameCount: vw,
        games: Ow,
        landscape: Ww = !1
      } = ww;
      const Sw = null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.slice(0, vw)) && void 0 !== dw ? dw : [],
        Cw = {
          "--custom-game-place-tint": Kw
        },
        Hw = ow.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        bw = ow.bigTiles ? 1 : nw;
      return (0, Mw.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Cw,
        children: [(0, Mw.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Mw.jsxs)(mw.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(xw)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Mw.jsx)("span", {
              children: sw
            }), (0, Mw.jsx)(Yw.b, {
              name: "arrow-up"
            })]
          })
        }), (0, Mw.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Ww?ow.columnCount:bw}, ${Ww?Hw:"minmax(0, 1fr)"})`,
            rowGap: Ww && ow.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: vw
          }, ((ww, dw) => {
            var xw;
            return (0, Mw.jsx)(Iw, {
              game: null !== (xw = Sw[dw]) && void 0 !== xw ? xw : null,
              showPlaceholder: !Ow
            }, dw)
          }))
        })]
      })
    }
    const Pw = {
      parkourPlace: ww => (0, Mw.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Mw.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Mw.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Mw.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ww(0), ww(2)]
            }), ww(1)]
          }), ww(4)]
        }), (0, Mw.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ww(3), ww(5)]
        })]
      }),
      holidayPlace: ww => (0, Mw.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Mw.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ww(0), ww(1)]
        })
      })
    };

    function yw(ww) {
      let {
        place: dw,
        categories: xw
      } = ww;
      return Pw[dw]((ww => {
        const dw = xw[ww];
        return (0, Mw.jsx)(Nw, {
          ...dw,
          landscape: !0
        }, dw.id)
      }))
    }
    const Ew = {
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
    var fw = xw(1470),
      Jw = xw(13912);
    const pw = !1;

    function Tw() {
      var ww;
      const {
        t: dw
      } = (0, Sw.I)(), xw = (0, vw.C)(), sw = (0, fw.r)(), Yw = (0, bw.j)(), tw = (0, Dw.e)({
        refresh: !0
      }), nw = function(ww) {
        const [dw, xw] = (0, ow.useState)((() => Date.now())), sw = (0, Ow.u)(ww) ? (0, Ow.k)(ww, dw) : null;
        return (0, ow.useEffect)((() => {
          if (null === sw) return;
          const ww = setTimeout((() => {
            xw(Date.now())
          }), Math.min(sw, Cw.c));
          return () => {
            clearTimeout(ww)
          }
        }), [sw]), pw && (0, Ow.u)(ww) ? (0, Ow.t)(ww, dw) : null
      }(xw.customGamePlace), Vw = xw.customGamePlace;
      if (!(0, Ow.u)(Vw)) return (0, Mw.jsx)(mw.NavigatePreserveSearch, {
        to: "/"
      });
      const Iw = Ww.c[Vw],
        Pw = Ow.d[Vw],
        Tw = null !== (ww = null === tw || void 0 === tw ? void 0 : tw[Vw]) && void 0 !== ww ? ww : null,
        Uw = Ew[Vw],
        iw = Pw.map(((ww, xw) => {
          var sw;
          return {
            id: ww.id,
            category: ww.category,
            title: dw(ww.displayTranslationKey),
            tintColour: ww.tintColour,
            layout: Uw[xw],
            gameCount: ww.maxGames,
            games: null !== (sw = null === Tw || void 0 === Tw ? void 0 : Tw[ww.id]) && void 0 !== sw ? sw : null
          }
        }));
      return (0, Mw.jsxs)("div", {
        className: Kw()("CustomGamePlaceContainer", "AnimFadeIn", Yw, {
          HolidayPlace: "holidayPlace" === Vw
        }),
        children: [(0, Mw.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${Vw}/${Iw.largePicture}.png)`
          }
        }), (0, Mw.jsx)("h1", {
          className: "VisuallyHidden",
          children: dw(Iw.title)
        }), (0, Mw.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Mw.jsx)(Hw.c, {
            onClick: () => (0, mw.navigatePreserveSearch)("/"),
            children: dw("homePage:backToGames")
          })
        }), !sw && (0, Mw.jsx)(yw, {
          place: Vw,
          categories: iw
        }), sw && (0, Mw.jsx)("div", {
          className: Kw()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: iw.map((ww => (0, Mw.jsx)(Nw, {
            ...ww
          }, ww.id)))
        }), null !== nw && (0, Mw.jsx)(Jw.e, {
          eventName: nw,
          inPlace: !0
        })]
      })
    }
  },
  13912: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Iw
    });
    var sw = xw(1649),
      Kw = xw(1410),
      ow = xw(1412),
      vw = xw.n(ow),
      Ow = xw(66),
      Ww = xw(2100),
      Sw = xw(5703),
      Cw = xw(1567),
      Hw = xw(3450),
      bw = xw(2059),
      mw = xw(3440),
      Dw = xw(5395),
      Yw = xw(5756),
      tw = xw(1473),
      Mw = xw(1446);
    const nw = 15e3,
      Vw = 2500;

    function Iw(ww) {
      var dw;
      let {
        eventName: xw,
        inPlace: ow = !1,
        children: Iw
      } = ww;
      const {
        t: Pw
      } = (0, Cw.I)(), yw = Kw.h[xw], [Ew, fw] = (0, Ow.useState)((() => Date.now() >= yw.endsAt.getTime())), [Jw, pw] = (0, Ow.useState)("overall"), Tw = function(ww, dw) {
        const {
          userContext: xw,
          isUserContextUpdating: sw
        } = (0, tw.b)(), Kw = `${ww}:${dw}`, [ow, vw] = (0, Ow.useState)({
          requestKey: Kw,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Ow.useEffect)((() => {
          if (sw) return;
          let ow, Ow = !1;
          const Sw = async () => {
            if ("visible" === document.visibilityState) try {
              const sw = await Ww.d.getGameEventLeaderboard(xw, {
                event: ww,
                scope: dw
              });
              Ow || vw({
                requestKey: Kw,
                leaderboard: {
                  status: "loaded",
                  leaderboard: sw
                }
              })
            } catch {
              Ow || vw((ww => ww.requestKey === Kw && "loaded" === ww.leaderboard.status ? ww : {
                requestKey: Kw,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Ow || (ow = setTimeout(Sw, nw))
          };
          return Sw(), () => {
            Ow = !0, clearTimeout(ow)
          }
        }), [ww, dw, Kw, xw, sw]), ow.requestKey === Kw ? ow.leaderboard : {
          status: "loading"
        }
      }(xw, Jw), Uw = function(ww) {
        const dw = (0, Ow.useRef)(null),
          xw = (0, Ow.useRef)(0),
          sw = (0, Ow.useRef)(),
          [Kw, ow] = (0, Ow.useState)({});
        return (0, Ow.useEffect)((() => {
          const Kw = null === ww || void 0 === ww ? void 0 : ww.entries;
          if (!Kw) return;
          const vw = new Map(Kw.map((ww => [ww.player.name, ww.value]))),
            Ow = dw.current;
          if (dw.current = vw, null === Ow) return;
          const Ww = {};
          for (const [ww, dw] of vw) {
            const sw = Ow.get(ww);
            void 0 !== sw && dw > sw && (Ww[ww] = {
              amount: dw - sw,
              key: xw.current++
            })
          }
          0 !== Object.keys(Ww).length && (ow(Ww), clearTimeout(sw.current), sw.current = setTimeout((() => {
            ow({})
          }), Vw))
        }), [ww]), (0, Ow.useEffect)((() => () => {
          clearTimeout(sw.current)
        }), []), Kw
      }("loaded" === Tw.status ? Tw.leaderboard : null), iw = function(ww) {
        const [dw, xw] = (0, Ow.useState)(null), sw = "loaded" === ww.status ? ww.leaderboard.goalProgress : void 0;
        return (0, Ow.useEffect)((() => {
          sw && xw(sw)
        }), [sw]), dw
      }(Tw), aw = Hw.e[`profileEffect_${yw.prizePack}`], Aw = aw ? null : (0, Sw.e)(yw.prizePack);
      if (Ew) return null;
      const jw = "loaded" === Tw.status ? Tw.leaderboard : null,
        hw = null !== (dw = null === jw || void 0 === jw ? void 0 : jw.entries) && void 0 !== dw ? dw : null,
        qw = null !== jw && void 0 !== jw && jw.own && null !== hw && !hw.some((ww => ww.isOwn)) ? jw.own : null;
      return (0, Mw.jsx)("section", {
        className: vw()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: ow
        }),
        children: (0, Mw.jsxs)(sw.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, Mw.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Mw.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Mw.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Mw.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Pw("gameEvents:live")]
              }), (0, Mw.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Pw("gameEvents:endsIn"), (0, Mw.jsx)(Dw.c, {
                  toTime: yw.endsAt,
                  onReachEndOfCountdown: () => {
                    fw(!0)
                  }
                })]
              })]
            }), (0, Mw.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Pw(yw.titleKey)
            }), yw.descriptionKey && (0, Mw.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Pw(yw.descriptionKey)
            }), (0, Mw.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Mw.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(aw || Aw) && (0, Mw.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [aw && (0, Mw.jsx)(aw, {}), Aw && (0, Mw.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Aw,
                    alt: ""
                  })]
                }), (0, Mw.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Mw.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Pw("gameEvents:prize")
                  }), (0, Mw.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Pw(yw.prizeNameKey)
                  })]
                })]
              }), (0, Mw.jsx)(Nw, {
                event: yw,
                progress: iw
              })]
            })]
          }), (0, Mw.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Mw.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Mw.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Pw(yw.leaderboard.titleKey)
              }), (0, Mw.jsx)(Yw.b, {
                ariaLabel: Pw("gameEvents:leaderboardScope"),
                options: Kw.d.map((ww => ({
                  value: ww,
                  label: Pw(`gameEvents:${ww}Scope`)
                }))),
                value: Jw,
                onChange: pw
              })]
            }), "loading" === Tw.status && (0, Mw.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Mw.jsx)(bw.b, {})
            }), ("unavailable" === Tw.status || "loaded" === Tw.status && null === hw) && (0, Mw.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Pw("gameEvents:leaderboardUnavailable")
            }), null !== hw && 0 === hw.length && (0, Mw.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Pw("friends" === Jw ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== hw && hw.length > 0 && (0, Mw.jsx)("ol", {
              className: "GameEventPanelRows",
              children: hw.map((ww => {
                const dw = Uw[ww.player.name];
                return (0, Mw.jsxs)("li", {
                  className: vw()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ww.isOwn,
                    GameEventPanelRowTop: ww.rank <= 3
                  }),
                  children: [(0, Mw.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ww.rank]
                  }), (0, Mw.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Mw.jsx)(mw.d, {
                      playerSocialPreview: {
                        ...ww.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== dw && (0, Mw.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", dw.amount.toLocaleString()]
                  }, dw.key), (0, Mw.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ww.value.toLocaleString()
                  })]
                }, ww.player.name)
              }))
            }), qw && (0, Mw.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Mw.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", qw.rank.toLocaleString()]
              }), (0, Mw.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Pw("gameEvents:yourPlace")
              }), (0, Mw.jsx)("span", {
                className: "GameEventPanelScore",
                children: qw.value.toLocaleString()
              })]
            })]
          }), Iw]
        })
      })
    }

    function Nw(ww) {
      let {
        event: dw,
        progress: xw
      } = ww;
      const {
        t: sw
      } = (0, Cw.I)(), Kw = null !== xw && dw.prizeGoals.some(((ww, dw) => xw[dw] >= ww.target));
      let ow = 1 === dw.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Kw && (ow = "gameEvents:prizeEarned"), (0, Mw.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Mw.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: sw(ow)
        }), (0, Mw.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: dw.prizeGoals.map(((ww, dw) => {
            const Kw = null === xw ? null : Math.min(xw[dw], ww.target);
            return (0, Mw.jsxs)(Ow.Fragment, {
              children: [dw > 0 && (0, Mw.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: sw("gameEvents:goalsOr")
              }), (0, Mw.jsxs)("div", {
                className: vw()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Kw === ww.target
                }),
                children: [(0, Mw.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: sw(ww.labelKey)
                }), (0, Mw.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Mw.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Kw && void 0 !== Kw ? Kw : 0) / ww.target * 100 + "%"
                    }
                  }), null !== Kw && (0, Mw.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Kw.toLocaleString(), " / ", ww.target.toLocaleString()]
                  })]
                })]
              })]
            }, ww.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);