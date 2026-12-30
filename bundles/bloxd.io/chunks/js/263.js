export const id = 263;
export const ids = [263];
export const modules = {
  13957: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => sm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(2014),
      gm = Qm(1337),
      Ym = Qm(110),
      cm = Qm(1469),
      Km = Qm(2720),
      ym = Qm(1934),
      em = Qm(7907),
      Fm = Qm(7701),
      bm = Qm(2007),
      Vm = Qm(7189),
      Dm = Qm(1835),
      um = Qm(7145),
      Pm = Qm(1375);
    const tm = 2;

    function Jm(mm) {
      return "firstPartyGame" === mm.type ? {
        type: "game",
        gameNameWithVariation: mm.gameNameWithVariation
      } : {
        type: "preview",
        preview: mm.preview
      }
    }

    function Am(mm) {
      let {
        game: xm,
        showPlaceholder: Qm
      } = mm;
      return null !== xm ? (0, Pm.jsx)(um.f, {
        source: Jm(xm),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Qm ? (0, Pm.jsx)(um.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Zm(mm) {
      var xm;
      let {
        category: Qm,
        title: am,
        tintColour: Xm,
        layout: Om,
        gameCount: nm,
        games: gm,
        landscape: Ym = !1
      } = mm;
      const cm = null !== (xm = null === gm || void 0 === gm ? void 0 : gm.slice(0, nm)) && void 0 !== xm ? xm : [],
        Km = {
          "--custom-game-place-tint": Xm
        },
        ym = Om.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        em = Om.bigTiles ? 1 : tm;
      return (0, Pm.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Km,
        children: [(0, Pm.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Pm.jsxs)(bm.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Qm)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Pm.jsx)("span", {
              children: am
            }), (0, Pm.jsx)(Dm.d, {
              name: "arrow-up"
            })]
          })
        }), (0, Pm.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Ym?Om.columnCount:em}, ${Ym?ym:"minmax(0, 1fr)"})`,
            rowGap: Ym && Om.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: nm
          }, ((mm, xm) => {
            var Qm;
            return (0, Pm.jsx)(Am, {
              game: null !== (Qm = cm[xm]) && void 0 !== Qm ? Qm : null,
              showPlaceholder: !gm
            }, xm)
          }))
        })]
      })
    }
    const km = {
      parkourPlace: mm => (0, Pm.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Pm.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Pm.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Pm.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [mm(0), mm(2)]
            }), mm(1)]
          }), mm(4)]
        }), (0, Pm.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [mm(3), mm(5)]
        })]
      }),
      holidayPlace: mm => (0, Pm.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Pm.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [mm(0), mm(1)]
        })
      })
    };

    function om(mm) {
      let {
        place: xm,
        categories: Qm
      } = mm;
      return km[xm]((mm => {
        const xm = Qm[mm];
        return (0, Pm.jsx)(Zm, {
          ...xm,
          landscape: !0
        }, xm.id)
      }))
    }
    const Sm = {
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
    var Tm = Qm(1391),
      rm = Qm(13907);
    const dm = !1;

    function sm() {
      var mm;
      const {
        t: xm
      } = (0, cm.A)(), Qm = (0, nm.C)(), am = (0, Tm.A)(), Dm = (0, em.o)(), {
        label: um,
        goBack: tm
      } = (0, Fm.c)(), Jm = (0, Vm.e)({
        refresh: !0
      }), Am = function(mm) {
        const [xm, Qm] = (0, Om.useState)((() => Date.now())), am = (0, gm.t)(mm) ? (0, gm.i)(mm, xm) : null;
        return (0, Om.useEffect)((() => {
          if (null === am) return;
          const mm = setTimeout((() => {
            Qm(Date.now())
          }), Math.min(am, Km.c));
          return () => {
            clearTimeout(mm)
          }
        }), [am]), dm && (0, gm.t)(mm) ? (0, gm.p)(mm, xm) : null
      }(Qm.customGamePlace), km = Qm.customGamePlace;
      if (!(0, gm.t)(km)) return (0, Pm.jsx)(bm.NavigatePreserveSearch, {
        to: "/"
      });
      const sm = Ym.c[km],
        Gm = gm.e[km],
        fm = null !== (mm = null === Jm || void 0 === Jm ? void 0 : Jm[km]) && void 0 !== mm ? mm : null,
        hm = Sm[km],
        Um = Gm.map(((mm, Qm) => {
          var am;
          return {
            id: mm.id,
            category: mm.category,
            title: xm(mm.displayTranslationKey),
            tintColour: mm.tintColour,
            layout: hm[Qm],
            gameCount: mm.maxGames,
            games: null !== (am = null === fm || void 0 === fm ? void 0 : fm[mm.id]) && void 0 !== am ? am : null
          }
        }));
      return (0, Pm.jsxs)("div", {
        className: Xm()("CustomGamePlaceContainer", "AnimFadeIn", Dm, {
          HolidayPlace: "holidayPlace" === km
        }),
        children: [(0, Pm.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${km}/${sm.largePicture}.png)`
          }
        }), (0, Pm.jsx)("h1", {
          className: "VisuallyHidden",
          children: xm(sm.title)
        }), (0, Pm.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Pm.jsx)(ym.e, {
            padBack: !0,
            onClick: tm,
            children: um
          })
        }), !am && (0, Pm.jsx)(om, {
          place: km,
          categories: Um
        }), am && (0, Pm.jsx)("div", {
          className: Xm()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Um.map((mm => (0, Pm.jsx)(Zm, {
            ...mm
          }, mm.id)))
        }), null !== Am && (0, Pm.jsx)(rm.e, {
          eventName: Am,
          inPlace: !0
        })]
      })
    }
  },
  13907: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Jm
    });
    var am = Qm(1523),
      Xm = Qm(1346),
      Om = Qm(1349),
      nm = Qm.n(Om),
      gm = Qm(54),
      Ym = Qm(1994),
      cm = Qm(5862),
      Km = Qm(1469),
      ym = Qm(3400),
      em = Qm(1949),
      Fm = Qm(3392),
      bm = Qm(5508),
      Vm = Qm(5911),
      Dm = Qm(1394),
      um = Qm(1375);
    const Pm = 15e3,
      tm = 2500;

    function Jm(mm) {
      var xm;
      let {
        eventName: Qm,
        inPlace: Om = !1,
        children: Jm
      } = mm;
      const {
        t: Zm
      } = (0, Km.A)(), km = Xm.f[Qm], [om, Sm] = (0, gm.useState)((() => Date.now() >= km.endsAt.getTime())), [Tm, rm] = (0, gm.useState)("overall"), dm = function(mm, xm) {
        const {
          userContext: Qm,
          isUserContextUpdating: am
        } = (0, Dm.d)(), Xm = `${mm}:${xm}`, [Om, nm] = (0, gm.useState)({
          requestKey: Xm,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, gm.useEffect)((() => {
          if (am) return;
          let Om, gm = !1;
          const cm = async () => {
            if ("visible" === document.visibilityState) try {
              const am = await Ym.b.getGameEventLeaderboard(Qm, {
                event: mm,
                scope: xm
              });
              gm || nm({
                requestKey: Xm,
                leaderboard: {
                  status: "loaded",
                  leaderboard: am
                }
              })
            } catch {
              gm || nm((mm => mm.requestKey === Xm && "loaded" === mm.leaderboard.status ? mm : {
                requestKey: Xm,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            gm || (Om = setTimeout(cm, Pm))
          };
          return cm(), () => {
            gm = !0, clearTimeout(Om)
          }
        }), [mm, xm, Xm, Qm, am]), Om.requestKey === Xm ? Om.leaderboard : {
          status: "loading"
        }
      }(Qm, Tm), sm = function(mm) {
        const xm = (0, gm.useRef)(null),
          Qm = (0, gm.useRef)(0),
          am = (0, gm.useRef)(),
          [Xm, Om] = (0, gm.useState)({});
        return (0, gm.useEffect)((() => {
          const Xm = null === mm || void 0 === mm ? void 0 : mm.entries;
          if (!Xm) return;
          const nm = new Map(Xm.map((mm => [mm.player.name, mm.value]))),
            gm = xm.current;
          if (xm.current = nm, null === gm) return;
          const Ym = {};
          for (const [mm, xm] of nm) {
            const am = gm.get(mm);
            void 0 !== am && xm > am && (Ym[mm] = {
              amount: xm - am,
              key: Qm.current++
            })
          }
          0 !== Object.keys(Ym).length && (Om(Ym), clearTimeout(am.current), am.current = setTimeout((() => {
            Om({})
          }), tm))
        }), [mm]), (0, gm.useEffect)((() => () => {
          clearTimeout(am.current)
        }), []), Xm
      }("loaded" === dm.status ? dm.leaderboard : null), Gm = function(mm) {
        const [xm, Qm] = (0, gm.useState)(null), am = "loaded" === mm.status ? mm.leaderboard.goalProgress : void 0;
        return (0, gm.useEffect)((() => {
          am && Qm(am)
        }), [am]), xm
      }(dm), fm = ym.c[`profileEffect_${km.prizePack}`], hm = fm ? null : (0, cm.b)(km.prizePack);
      if (om) return null;
      const Um = "loaded" === dm.status ? dm.leaderboard : null,
        Nm = null !== (xm = null === Um || void 0 === Um ? void 0 : Um.entries) && void 0 !== xm ? xm : null,
        wm = null !== Um && void 0 !== Um && Um.own && null !== Nm && !Nm.some((mm => mm.isOwn)) ? Um.own : null;
      return (0, um.jsx)("section", {
        className: nm()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: Om
        }),
        children: (0, um.jsxs)(am.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, um.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, um.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, um.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, um.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Zm("gameEvents:live")]
              }), (0, um.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Zm("gameEvents:endsIn"), (0, um.jsx)(bm.e, {
                  toTime: km.endsAt,
                  onReachEndOfCountdown: () => {
                    Sm(!0)
                  }
                })]
              })]
            }), (0, um.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Zm(km.titleKey)
            }), km.descriptionKey && (0, um.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Zm(km.descriptionKey)
            }), (0, um.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, um.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(fm || hm) && (0, um.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [fm && (0, um.jsx)(fm, {}), hm && (0, um.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: hm,
                    alt: ""
                  })]
                }), (0, um.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, um.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Zm("gameEvents:prize")
                  }), (0, um.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Zm(km.prizeNameKey)
                  })]
                })]
              }), (0, um.jsx)(Am, {
                event: km,
                progress: Gm
              })]
            })]
          }), (0, um.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, um.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, um.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Zm(km.leaderboard.titleKey)
              }), (0, um.jsx)(Vm.d, {
                ariaLabel: Zm("gameEvents:leaderboardScope"),
                options: Xm.c.map((mm => ({
                  value: mm,
                  label: Zm(`gameEvents:${mm}Scope`)
                }))),
                value: Tm,
                onChange: rm
              })]
            }), "loading" === dm.status && (0, um.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, um.jsx)(em.c, {})
            }), ("unavailable" === dm.status || "loaded" === dm.status && null === Nm) && (0, um.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Zm("gameEvents:leaderboardUnavailable")
            }), null !== Nm && 0 === Nm.length && (0, um.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Zm("friends" === Tm ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Nm && Nm.length > 0 && (0, um.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Nm.map((mm => {
                const xm = sm[mm.player.name];
                return (0, um.jsxs)("li", {
                  className: nm()("GameEventPanelRow", {
                    GameEventPanelRowOwn: mm.isOwn,
                    GameEventPanelRowTop: mm.rank <= 3
                  }),
                  children: [(0, um.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", mm.rank]
                  }), (0, um.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, um.jsx)(Fm.f, {
                      playerSocialPreview: {
                        ...mm.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== xm && (0, um.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", xm.amount.toLocaleString()]
                  }, xm.key), (0, um.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: mm.value.toLocaleString()
                  })]
                }, mm.player.name)
              }))
            }), wm && (0, um.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, um.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", wm.rank.toLocaleString()]
              }), (0, um.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Zm("gameEvents:yourPlace")
              }), (0, um.jsx)("span", {
                className: "GameEventPanelScore",
                children: wm.value.toLocaleString()
              })]
            })]
          }), Jm]
        })
      })
    }

    function Am(mm) {
      let {
        event: xm,
        progress: Qm
      } = mm;
      const {
        t: am
      } = (0, Km.A)(), Xm = null !== Qm && xm.prizeGoals.some(((mm, xm) => Qm[xm] >= mm.target));
      let Om = 1 === xm.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Xm && (Om = "gameEvents:prizeEarned"), (0, um.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, um.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: am(Om)
        }), (0, um.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: xm.prizeGoals.map(((mm, xm) => {
            const Xm = null === Qm ? null : Math.min(Qm[xm], mm.target);
            return (0, um.jsxs)(gm.Fragment, {
              children: [xm > 0 && (0, um.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: am("gameEvents:goalsOr")
              }), (0, um.jsxs)("div", {
                className: nm()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Xm === mm.target
                }),
                children: [(0, um.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: am(mm.labelKey)
                }), (0, um.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, um.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Xm && void 0 !== Xm ? Xm : 0) / mm.target * 100 + "%"
                    }
                  }), null !== Xm && (0, um.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Xm.toLocaleString(), " / ", mm.target.toLocaleString()]
                  })]
                })]
              })]
            }, mm.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);