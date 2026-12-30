export const id = 262;
export const ids = [262];
export const modules = {
  14054: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => jm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(2008),
      Bm = Um(1308),
      Pm = Um(121),
      Lm = Um(1471),
      Fm = Um(2723),
      hm = Um(1946),
      bm = Um(7897),
      am = Um(1997),
      km = Um(7171),
      Rm = Um(1844),
      lm = Um(7108),
      Im = Um(1361);
    const Nm = 2;

    function sm(mm) {
      return "firstPartyGame" === mm.type ? {
        type: "game",
        gameNameWithVariation: mm.gameNameWithVariation
      } : {
        type: "preview",
        preview: mm.preview
      }
    }

    function pm(mm) {
      let {
        game: Hm,
        showPlaceholder: Um
      } = mm;
      return null !== Hm ? (0, Im.jsx)(lm.e, {
        source: sm(Hm),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Um ? (0, Im.jsx)(lm.c, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Mm(mm) {
      var Hm;
      let {
        category: Um,
        title: dm,
        tintColour: xm,
        layout: Am,
        gameCount: Dm,
        games: Bm,
        landscape: Pm = !1
      } = mm;
      const Lm = null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.slice(0, Dm)) && void 0 !== Hm ? Hm : [],
        Fm = {
          "--custom-game-place-tint": xm
        },
        hm = Am.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        bm = Am.bigTiles ? 1 : Nm;
      return (0, Im.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Fm,
        children: [(0, Im.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Im.jsxs)(am.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Um)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Im.jsx)("span", {
              children: dm
            }), (0, Im.jsx)(Rm.d, {
              name: "arrow-up"
            })]
          })
        }), (0, Im.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Pm?Am.columnCount:bm}, ${Pm?hm:"minmax(0, 1fr)"})`,
            rowGap: Pm && Am.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Dm
          }, ((mm, Hm) => {
            var Um;
            return (0, Im.jsx)(pm, {
              game: null !== (Um = Lm[Hm]) && void 0 !== Um ? Um : null,
              showPlaceholder: !Bm
            }, Hm)
          }))
        })]
      })
    }
    const Km = {
      parkourPlace: mm => (0, Im.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Im.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Im.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Im.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [mm(0), mm(2)]
            }), mm(1)]
          }), mm(4)]
        }), (0, Im.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [mm(3), mm(5)]
        })]
      }),
      holidayPlace: mm => (0, Im.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Im.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [mm(0), mm(1)]
        })
      })
    };

    function Qm(mm) {
      let {
        place: Hm,
        categories: Um
      } = mm;
      return Km[Hm]((mm => {
        const Hm = Um[mm];
        return (0, Im.jsx)(Mm, {
          ...Hm,
          landscape: !0
        }, Hm.id)
      }))
    }
    const qm = {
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
    var cm = Um(1373),
      Xm = Um(14025);
    const tm = !1;

    function jm() {
      var mm;
      const {
        t: Hm
      } = (0, Lm.I)(), Um = (0, Dm.A)(), dm = (0, cm.x)(), Rm = (0, bm.k)(), lm = (0, km.b)({
        refresh: !0
      }), Nm = function(mm) {
        const [Hm, Um] = (0, Am.useState)((() => Date.now())), dm = (0, Bm.t)(mm) ? (0, Bm.g)(mm, Hm) : null;
        return (0, Am.useEffect)((() => {
          if (null === dm) return;
          const mm = setTimeout((() => {
            Um(Date.now())
          }), Math.min(dm, Fm.b));
          return () => {
            clearTimeout(mm)
          }
        }), [dm]), tm && (0, Bm.t)(mm) ? (0, Bm.p)(mm, Hm) : null
      }(Um.customGamePlace), sm = Um.customGamePlace;
      if (!(0, Bm.t)(sm)) return (0, Im.jsx)(am.NavigatePreserveSearch, {
        to: "/"
      });
      const pm = Pm.b[sm],
        Km = Bm.c[sm],
        jm = null !== (mm = null === lm || void 0 === lm ? void 0 : lm[sm]) && void 0 !== mm ? mm : null,
        Zm = qm[sm],
        Cm = Km.map(((mm, Um) => {
          var dm;
          return {
            id: mm.id,
            category: mm.category,
            title: Hm(mm.displayTranslationKey),
            tintColour: mm.tintColour,
            layout: Zm[Um],
            gameCount: mm.maxGames,
            games: null !== (dm = null === jm || void 0 === jm ? void 0 : jm[mm.id]) && void 0 !== dm ? dm : null
          }
        }));
      return (0, Im.jsxs)("div", {
        className: xm()("CustomGamePlaceContainer", "AnimFadeIn", Rm, {
          HolidayPlace: "holidayPlace" === sm
        }),
        children: [(0, Im.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${sm}/${pm.largePicture}.png)`
          }
        }), (0, Im.jsx)("h1", {
          className: "VisuallyHidden",
          children: Hm(pm.title)
        }), (0, Im.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Im.jsx)(hm.b, {
            onClick: () => (0, am.navigatePreserveSearch)("/"),
            children: Hm("homePage:backToGames")
          })
        }), !dm && (0, Im.jsx)(Qm, {
          place: sm,
          categories: Cm
        }), dm && (0, Im.jsx)("div", {
          className: xm()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Cm.map((mm => (0, Im.jsx)(Mm, {
            ...mm
          }, mm.id)))
        }), null !== Nm && (0, Im.jsx)(Xm.d, {
          eventName: Nm,
          inPlace: !0
        })]
      })
    }
  },
  14025: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => pm
    });
    var dm = Um(1544),
      xm = Um(1314),
      Am = Um(1319),
      Dm = Um.n(Am),
      Bm = Um(50),
      Pm = Um(1988),
      Lm = Um(5682),
      Fm = Um(1471),
      hm = Um(3431),
      bm = Um(1957),
      am = Um(3420),
      km = Um(5346),
      Rm = Um(5755),
      lm = Um(1376),
      Im = Um(1361);
    const Nm = 15e3,
      sm = 2500;

    function pm(mm) {
      var Hm;
      let {
        eventName: Um,
        inPlace: Am = !1,
        children: pm
      } = mm;
      const {
        t: Km
      } = (0, Fm.I)(), Qm = xm.f[Um], [qm, cm] = (0, Bm.useState)((() => Date.now() >= Qm.endsAt.getTime())), [Xm, tm] = (0, Bm.useState)("overall"), jm = function(mm, Hm) {
        const {
          userContext: Um,
          isUserContextUpdating: dm
        } = (0, lm.e)(), xm = `${mm}:${Hm}`, [Am, Dm] = (0, Bm.useState)({
          requestKey: xm,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Bm.useEffect)((() => {
          if (dm) return;
          let Am, Bm = !1;
          const Lm = async () => {
            if ("visible" === document.visibilityState) try {
              const dm = await Pm.d.getGameEventLeaderboard(Um, {
                event: mm,
                scope: Hm
              });
              Bm || Dm({
                requestKey: xm,
                leaderboard: {
                  status: "loaded",
                  leaderboard: dm
                }
              })
            } catch {
              Bm || Dm((mm => mm.requestKey === xm && "loaded" === mm.leaderboard.status ? mm : {
                requestKey: xm,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Bm || (Am = setTimeout(Lm, Nm))
          };
          return Lm(), () => {
            Bm = !0, clearTimeout(Am)
          }
        }), [mm, Hm, xm, Um, dm]), Am.requestKey === xm ? Am.leaderboard : {
          status: "loading"
        }
      }(Um, Xm), Zm = function(mm) {
        const Hm = (0, Bm.useRef)(null),
          Um = (0, Bm.useRef)(0),
          dm = (0, Bm.useRef)(),
          [xm, Am] = (0, Bm.useState)({});
        return (0, Bm.useEffect)((() => {
          const xm = null === mm || void 0 === mm ? void 0 : mm.entries;
          if (!xm) return;
          const Dm = new Map(xm.map((mm => [mm.player.name, mm.value]))),
            Bm = Hm.current;
          if (Hm.current = Dm, null === Bm) return;
          const Pm = {};
          for (const [mm, Hm] of Dm) {
            const dm = Bm.get(mm);
            void 0 !== dm && Hm > dm && (Pm[mm] = {
              amount: Hm - dm,
              key: Um.current++
            })
          }
          0 !== Object.keys(Pm).length && (Am(Pm), clearTimeout(dm.current), dm.current = setTimeout((() => {
            Am({})
          }), sm))
        }), [mm]), (0, Bm.useEffect)((() => () => {
          clearTimeout(dm.current)
        }), []), xm
      }("loaded" === jm.status ? jm.leaderboard : null), Cm = function(mm) {
        const [Hm, Um] = (0, Bm.useState)(null), dm = "loaded" === mm.status ? mm.leaderboard.goalProgress : void 0;
        return (0, Bm.useEffect)((() => {
          dm && Um(dm)
        }), [dm]), Hm
      }(jm), nm = hm.f[`profileEffect_${Qm.prizePack}`], om = nm ? null : (0, Lm.c)(Qm.prizePack);
      if (qm) return null;
      const zm = "loaded" === jm.status ? jm.leaderboard : null,
        Jm = null !== (Hm = null === zm || void 0 === zm ? void 0 : zm.entries) && void 0 !== Hm ? Hm : null,
        um = null !== zm && void 0 !== zm && zm.own && null !== Jm && !Jm.some((mm => mm.isOwn)) ? zm.own : null;
      return (0, Im.jsx)("section", {
        className: Dm()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: Am
        }),
        children: (0, Im.jsxs)(dm.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, Im.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Im.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Im.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Im.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Km("gameEvents:live")]
              }), (0, Im.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Km("gameEvents:endsIn"), (0, Im.jsx)(km.e, {
                  toTime: Qm.endsAt,
                  onReachEndOfCountdown: () => {
                    cm(!0)
                  }
                })]
              })]
            }), (0, Im.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Km(Qm.titleKey)
            }), Qm.descriptionKey && (0, Im.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Km(Qm.descriptionKey)
            }), (0, Im.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Im.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(nm || om) && (0, Im.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [nm && (0, Im.jsx)(nm, {}), om && (0, Im.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: om,
                    alt: ""
                  })]
                }), (0, Im.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Im.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Km("gameEvents:prize")
                  }), (0, Im.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Km(Qm.prizeNameKey)
                  })]
                })]
              }), (0, Im.jsx)(Mm, {
                event: Qm,
                progress: Cm
              })]
            })]
          }), (0, Im.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Im.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Im.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Km(Qm.leaderboard.titleKey)
              }), (0, Im.jsx)(Rm.e, {
                ariaLabel: Km("gameEvents:leaderboardScope"),
                options: xm.e.map((mm => ({
                  value: mm,
                  label: Km(`gameEvents:${mm}Scope`)
                }))),
                value: Xm,
                onChange: tm
              })]
            }), "loading" === jm.status && (0, Im.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Im.jsx)(bm.e, {})
            }), ("unavailable" === jm.status || "loaded" === jm.status && null === Jm) && (0, Im.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Km("gameEvents:leaderboardUnavailable")
            }), null !== Jm && 0 === Jm.length && (0, Im.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Km("friends" === Xm ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Jm && Jm.length > 0 && (0, Im.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Jm.map((mm => {
                const Hm = Zm[mm.player.name];
                return (0, Im.jsxs)("li", {
                  className: Dm()("GameEventPanelRow", {
                    GameEventPanelRowOwn: mm.isOwn,
                    GameEventPanelRowTop: mm.rank <= 3
                  }),
                  children: [(0, Im.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", mm.rank]
                  }), (0, Im.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Im.jsx)(am.e, {
                      playerSocialPreview: {
                        ...mm.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Hm && (0, Im.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Hm.amount.toLocaleString()]
                  }, Hm.key), (0, Im.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: mm.value.toLocaleString()
                  })]
                }, mm.player.name)
              }))
            }), um && (0, Im.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Im.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", um.rank.toLocaleString()]
              }), (0, Im.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Km("gameEvents:yourPlace")
              }), (0, Im.jsx)("span", {
                className: "GameEventPanelScore",
                children: um.value.toLocaleString()
              })]
            })]
          }), pm]
        })
      })
    }

    function Mm(mm) {
      let {
        event: Hm,
        progress: Um
      } = mm;
      const {
        t: dm
      } = (0, Fm.I)(), xm = null !== Um && Hm.prizeGoals.some(((mm, Hm) => Um[Hm] >= mm.target));
      let Am = 1 === Hm.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return xm && (Am = "gameEvents:prizeEarned"), (0, Im.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Im.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: dm(Am)
        }), (0, Im.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Hm.prizeGoals.map(((mm, Hm) => {
            const xm = null === Um ? null : Math.min(Um[Hm], mm.target);
            return (0, Im.jsxs)(Bm.Fragment, {
              children: [Hm > 0 && (0, Im.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: dm("gameEvents:goalsOr")
              }), (0, Im.jsxs)("div", {
                className: Dm()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: xm === mm.target
                }),
                children: [(0, Im.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: dm(mm.labelKey)
                }), (0, Im.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Im.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== xm && void 0 !== xm ? xm : 0) / mm.target * 100 + "%"
                    }
                  }), null !== xm && (0, Im.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [xm.toLocaleString(), " / ", mm.target.toLocaleString()]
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