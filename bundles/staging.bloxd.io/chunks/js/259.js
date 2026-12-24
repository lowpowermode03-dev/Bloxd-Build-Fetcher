export const id = 259;
export const ids = [259];
export const modules = {
  13663: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => ki
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(2020),
      li = Ui(1308),
      Gi = Ui(143),
      Ii = Ui(1470),
      vi = Ui(2631),
      Si = Ui(1939),
      Pi = Ui(2013),
      Di = Ui(6858),
      Zi = Ui(1845),
      Xi = Ui(6801),
      Qi = Ui(1366);
    const zi = 2;

    function Yi(ii) {
      return "firstPartyGame" === ii.type ? {
        type: "game",
        gameNameWithVariation: ii.gameNameWithVariation
      } : {
        type: "preview",
        preview: ii.preview
      }
    }

    function di(ii) {
      let {
        game: ui,
        showPlaceholder: Ui
      } = ii;
      return null !== ui ? (0, Qi.jsx)(Xi.g, {
        source: Yi(ui),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Ui ? (0, Qi.jsx)(Xi.c, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function si(ii) {
      var ui;
      let {
        category: Ui,
        title: ei,
        tintColour: Ri,
        layout: Wi,
        gameCount: mi,
        games: li,
        landscape: Gi = !1
      } = ii;
      const Ii = null !== (ui = null === li || void 0 === li ? void 0 : li.slice(0, mi)) && void 0 !== ui ? ui : [],
        vi = {
          "--custom-game-place-tint": Ri
        },
        Si = Wi.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Di = Wi.bigTiles ? 1 : zi;
      return (0, Qi.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: vi,
        children: [(0, Qi.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Qi.jsxs)(Pi.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Ui)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Qi.jsx)("span", {
              children: ei
            }), (0, Qi.jsx)(Zi.e, {
              name: "arrow-up"
            })]
          })
        }), (0, Qi.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Gi?Wi.columnCount:Di}, ${Gi?Si:"minmax(0, 1fr)"})`,
            rowGap: Gi && Wi.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: mi
          }, ((ii, ui) => {
            var Ui;
            return (0, Qi.jsx)(di, {
              game: null !== (Ui = Ii[ui]) && void 0 !== Ui ? Ui : null,
              showPlaceholder: !li
            }, ui)
          }))
        })]
      })
    }
    const Oi = {
      parkourPlace: ii => (0, Qi.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Qi.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Qi.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Qi.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ii(0), ii(2)]
            }), ii(1)]
          }), ii(4)]
        }), (0, Qi.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ii(3), ii(5)]
        })]
      }),
      holidayPlace: ii => (0, Qi.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Qi.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ii(0), ii(1)]
        })
      })
    };

    function ti(ii) {
      let {
        place: ui,
        categories: Ui
      } = ii;
      return Oi[ui]((ii => {
        const ui = Ui[ii];
        return (0, Qi.jsx)(si, {
          ...ui,
          landscape: !0
        }, ui.id)
      }))
    }
    const Ti = {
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
    var qi = Ui(1390),
      gi = Ui(13617);
    const ri = !1;

    function ki() {
      var ii;
      const {
        t: ui
      } = (0, Ii.H)(), Ui = (0, mi.C)(), ei = (0, qi.y)(), Zi = (0, Di.e)({
        refresh: !0
      }), Xi = function(ii) {
        const [ui, Ui] = (0, Wi.useState)((() => Date.now())), ei = (0, li.o)(ii) ? (0, li.f)(ii, ui) : null;
        return (0, Wi.useEffect)((() => {
          if (null === ei) return;
          const ii = setTimeout((() => {
            Ui(Date.now())
          }), Math.min(ei, vi.e));
          return () => {
            clearTimeout(ii)
          }
        }), [ei]), ri && (0, li.o)(ii) ? (0, li.n)(ii, ui) : null
      }(Ui.customGamePlace), zi = Ui.customGamePlace;
      if (!(0, li.o)(zi)) return (0, Qi.jsx)(Pi.NavigatePreserveSearch, {
        to: "/"
      });
      const Yi = Gi.d[zi],
        di = li.c[zi],
        Oi = null !== (ii = null === Zi || void 0 === Zi ? void 0 : Zi[zi]) && void 0 !== ii ? ii : null,
        ki = Ti[zi],
        ji = di.map(((ii, Ui) => {
          var ei;
          return {
            id: ii.id,
            category: ii.category,
            title: ui(ii.displayTranslationKey),
            tintColour: ii.tintColour,
            layout: ki[Ui],
            gameCount: ii.maxGames,
            games: null !== (ei = null === Oi || void 0 === Oi ? void 0 : Oi[ii.id]) && void 0 !== ei ? ei : null
          }
        }));
      return (0, Qi.jsxs)("div", {
        className: Ri()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === zi
        }),
        children: [(0, Qi.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${zi}/${Yi.largePicture}.png)`
          }
        }), (0, Qi.jsx)("h1", {
          className: "VisuallyHidden",
          children: ui(Yi.title)
        }), (0, Qi.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Qi.jsx)(Si.b, {
            onClick: () => (0, Pi.navigatePreserveSearch)("/"),
            children: ui("homePage:backToGames")
          })
        }), !ei && (0, Qi.jsx)(ti, {
          place: zi,
          categories: ji
        }), ei && (0, Qi.jsx)("div", {
          className: Ri()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: ji.map((ii => (0, Qi.jsx)(si, {
            ...ii
          }, ii.id)))
        }), null !== Xi && (0, Qi.jsx)(gi.b, {
          eventName: Xi,
          inPlace: !0
        })]
      })
    }
  },
  13617: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => si
    });
    var ei = Ui(1557),
      Ri = Ui(1313),
      Wi = Ui(1320),
      mi = Ui.n(Wi),
      li = Ui(80),
      Gi = Ui(1996),
      Ii = Ui(5259),
      vi = Ui(1470),
      Si = Ui(4056),
      Pi = Ui(1956),
      Di = Ui(5191),
      Zi = Ui(4933),
      Xi = Ui(5328),
      Qi = Ui(1397),
      zi = Ui(1366);
    const Yi = 15e3,
      di = 2500;

    function si(ii) {
      var ui;
      let {
        eventName: Ui,
        inPlace: Wi = !1,
        children: si
      } = ii;
      const {
        t: ti
      } = (0, vi.H)(), Ti = Ri.e[Ui], [qi, gi] = (0, li.useState)((() => Date.now() >= Ti.endsAt.getTime())), [ri, ki] = (0, li.useState)("overall"), ji = function(ii, ui) {
        const {
          userContext: Ui,
          isUserContextUpdating: ei
        } = (0, Qi.d)(), Ri = `${ii}:${ui}`, [Wi, mi] = (0, li.useState)({
          requestKey: Ri,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, li.useEffect)((() => {
          if (ei) return;
          let Wi, li = !1;
          const Ii = async () => {
            if ("visible" === document.visibilityState) try {
              const ei = await Gi.d.getGameEventLeaderboard(Ui, {
                event: ii,
                scope: ui
              });
              li || mi({
                requestKey: Ri,
                leaderboard: {
                  status: "loaded",
                  leaderboard: ei
                }
              })
            } catch {
              li || mi((ii => ii.requestKey === Ri && "loaded" === ii.leaderboard.status ? ii : {
                requestKey: Ri,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            li || (Wi = setTimeout(Ii, Yi))
          };
          return Ii(), () => {
            li = !0, clearTimeout(Wi)
          }
        }), [ii, ui, Ri, Ui, ei]), Wi.requestKey === Ri ? Wi.leaderboard : {
          status: "loading"
        }
      }(Ui, ri), ni = function(ii) {
        const ui = (0, li.useRef)(null),
          Ui = (0, li.useRef)(0),
          ei = (0, li.useRef)(),
          [Ri, Wi] = (0, li.useState)({});
        return (0, li.useEffect)((() => {
          const Ri = null === ii || void 0 === ii ? void 0 : ii.entries;
          if (!Ri) return;
          const mi = new Map(Ri.map((ii => [ii.player.name, ii.value]))),
            li = ui.current;
          if (ui.current = mi, null === li) return;
          const Gi = {};
          for (const [ii, ui] of mi) {
            const ei = li.get(ii);
            void 0 !== ei && ui > ei && (Gi[ii] = {
              amount: ui - ei,
              key: Ui.current++
            })
          }
          0 !== Object.keys(Gi).length && (Wi(Gi), clearTimeout(ei.current), ei.current = setTimeout((() => {
            Wi({})
          }), di))
        }), [ii]), (0, li.useEffect)((() => () => {
          clearTimeout(ei.current)
        }), []), Ri
      }("loaded" === ji.status ? ji.leaderboard : null), Vi = function(ii) {
        const [ui, Ui] = (0, li.useState)(null), ei = "loaded" === ii.status ? ii.leaderboard.goalProgress : void 0;
        return (0, li.useEffect)((() => {
          ei && Ui(ei)
        }), [ei]), ui
      }(ji), Hi = Si.f[`profileEffect_${Ti.prizePack}`], Ei = Hi ? null : (0, Ii.c)(Ti.prizePack);
      if (qi) return null;
      const fi = "loaded" === ji.status ? ji.leaderboard : null,
        Ni = null !== (ui = null === fi || void 0 === fi ? void 0 : fi.entries) && void 0 !== ui ? ui : null,
        yi = null !== fi && void 0 !== fi && fi.own && null !== Ni && !Ni.some((ii => ii.isOwn)) ? fi.own : null;
      return (0, zi.jsx)("section", {
        className: mi()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: Wi
        }),
        children: (0, zi.jsxs)(ei.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, zi.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, zi.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, zi.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, zi.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), ti("gameEvents:live")]
              }), (0, zi.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [ti("gameEvents:endsIn"), (0, zi.jsx)(Zi.d, {
                  toTime: Ti.endsAt,
                  onReachEndOfCountdown: () => {
                    gi(!0)
                  }
                })]
              })]
            }), (0, zi.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: ti(Ti.titleKey)
            }), Ti.descriptionKey && (0, zi.jsx)("p", {
              className: "GameEventPanelDescription",
              children: ti(Ti.descriptionKey)
            }), (0, zi.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, zi.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Hi || Ei) && (0, zi.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Hi && (0, zi.jsx)(Hi, {}), Ei && (0, zi.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Ei,
                    alt: ""
                  })]
                }), (0, zi.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, zi.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: ti("gameEvents:prize")
                  }), (0, zi.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: ti(Ti.prizeNameKey)
                  })]
                })]
              }), (0, zi.jsx)(Oi, {
                event: Ti,
                progress: Vi
              })]
            })]
          }), (0, zi.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, zi.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, zi.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: ti(Ti.leaderboard.titleKey)
              }), (0, zi.jsx)(Xi.e, {
                ariaLabel: ti("gameEvents:leaderboardScope"),
                options: Ri.c.map((ii => ({
                  value: ii,
                  label: ti(`gameEvents:${ii}Scope`)
                }))),
                value: ri,
                onChange: ki
              })]
            }), "loading" === ji.status && (0, zi.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, zi.jsx)(Pi.e, {})
            }), ("unavailable" === ji.status || "loaded" === ji.status && null === Ni) && (0, zi.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: ti("gameEvents:leaderboardUnavailable")
            }), null !== Ni && 0 === Ni.length && (0, zi.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: ti("friends" === ri ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Ni && Ni.length > 0 && (0, zi.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Ni.map((ii => {
                const ui = ni[ii.player.name];
                return (0, zi.jsxs)("li", {
                  className: mi()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ii.isOwn,
                    GameEventPanelRowTop: ii.rank <= 3
                  }),
                  children: [(0, zi.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ii.rank]
                  }), (0, zi.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, zi.jsx)(Di.h, {
                      playerSocialPreview: {
                        ...ii.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== ui && (0, zi.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", ui.amount.toLocaleString()]
                  }, ui.key), (0, zi.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ii.value.toLocaleString()
                  })]
                }, ii.player.name)
              }))
            }), yi && (0, zi.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, zi.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", yi.rank.toLocaleString()]
              }), (0, zi.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: ti("gameEvents:yourPlace")
              }), (0, zi.jsx)("span", {
                className: "GameEventPanelScore",
                children: yi.value.toLocaleString()
              })]
            })]
          }), si]
        })
      })
    }

    function Oi(ii) {
      let {
        event: ui,
        progress: Ui
      } = ii;
      const {
        t: ei
      } = (0, vi.H)(), Ri = null !== Ui && ui.prizeGoals.some(((ii, ui) => Ui[ui] >= ii.target));
      let Wi = 1 === ui.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Ri && (Wi = "gameEvents:prizeEarned"), (0, zi.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, zi.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: ei(Wi)
        }), (0, zi.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: ui.prizeGoals.map(((ii, ui) => {
            const Ri = null === Ui ? null : Math.min(Ui[ui], ii.target);
            return (0, zi.jsxs)(li.Fragment, {
              children: [ui > 0 && (0, zi.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: ei("gameEvents:goalsOr")
              }), (0, zi.jsxs)("div", {
                className: mi()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Ri === ii.target
                }),
                children: [(0, zi.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: ei(ii.labelKey)
                }), (0, zi.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, zi.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Ri && void 0 !== Ri ? Ri : 0) / ii.target * 100 + "%"
                    }
                  }), null !== Ri && (0, zi.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Ri.toLocaleString(), " / ", ii.target.toLocaleString()]
                  })]
                })]
              })]
            }, ii.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);