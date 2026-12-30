export const id = 262;
export const ids = [262];
export const modules = {
  14214: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => bK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(2037),
      VK = iK(1332),
      rK = iK(117),
      QK = iK(1496),
      WK = iK(2763),
      UK = iK(1974),
      vK = iK(7949),
      sK = iK(2029),
      jK = iK(7208),
      tK = iK(1884),
      RK = iK(7142),
      cK = iK(1368);
    const PK = 2;

    function uK(KK) {
      return "firstPartyGame" === KK.type ? {
        type: "game",
        gameNameWithVariation: KK.gameNameWithVariation
      } : {
        type: "preview",
        preview: KK.preview
      }
    }

    function YK(KK) {
      let {
        game: wK,
        showPlaceholder: iK
      } = KK;
      return null !== wK ? (0, cK.jsx)(RK.i, {
        source: uK(wK),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : iK ? (0, cK.jsx)(RK.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function qK(KK) {
      var wK;
      let {
        category: iK,
        title: pK,
        tintColour: aK,
        layout: AK,
        gameCount: XK,
        games: VK,
        landscape: rK = !1
      } = KK;
      const QK = null !== (wK = null === VK || void 0 === VK ? void 0 : VK.slice(0, XK)) && void 0 !== wK ? wK : [],
        WK = {
          "--custom-game-place-tint": aK
        },
        UK = AK.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        vK = AK.bigTiles ? 1 : PK;
      return (0, cK.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: WK,
        children: [(0, cK.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, cK.jsxs)(sK.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(iK)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, cK.jsx)("span", {
              children: pK
            }), (0, cK.jsx)(tK.b, {
              name: "arrow-up"
            })]
          })
        }), (0, cK.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${rK?AK.columnCount:vK}, ${rK?UK:"minmax(0, 1fr)"})`,
            rowGap: rK && AK.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: XK
          }, ((KK, wK) => {
            var iK;
            return (0, cK.jsx)(YK, {
              game: null !== (iK = QK[wK]) && void 0 !== iK ? iK : null,
              showPlaceholder: !VK
            }, wK)
          }))
        })]
      })
    }
    const gK = {
      parkourPlace: KK => (0, cK.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, cK.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, cK.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, cK.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [KK(0), KK(2)]
            }), KK(1)]
          }), KK(4)]
        }), (0, cK.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [KK(3), KK(5)]
        })]
      }),
      holidayPlace: KK => (0, cK.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, cK.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [KK(0), KK(1)]
        })
      })
    };

    function IK(KK) {
      let {
        place: wK,
        categories: iK
      } = KK;
      return gK[wK]((KK => {
        const wK = iK[KK];
        return (0, cK.jsx)(qK, {
          ...wK,
          landscape: !0
        }, wK.id)
      }))
    }
    const LK = {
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
    var HK = iK(1388),
      hK = iK(14158);
    const NK = !1;

    function bK() {
      var KK;
      const {
        t: wK
      } = (0, QK.C)(), iK = (0, XK.z)(), pK = (0, HK.z)(), tK = (0, vK.o)(), RK = (0, jK.d)({
        refresh: !0
      }), PK = function(KK) {
        const [wK, iK] = (0, AK.useState)((() => Date.now())), pK = (0, VK.s)(KK) ? (0, VK.l)(KK, wK) : null;
        return (0, AK.useEffect)((() => {
          if (null === pK) return;
          const KK = setTimeout((() => {
            iK(Date.now())
          }), Math.min(pK, WK.b));
          return () => {
            clearTimeout(KK)
          }
        }), [pK]), NK && (0, VK.s)(KK) ? (0, VK.r)(KK, wK) : null
      }(iK.customGamePlace), uK = iK.customGamePlace;
      if (!(0, VK.s)(uK)) return (0, cK.jsx)(sK.NavigatePreserveSearch, {
        to: "/"
      });
      const YK = rK.d[uK],
        gK = VK.e[uK],
        bK = null !== (KK = null === RK || void 0 === RK ? void 0 : RK[uK]) && void 0 !== KK ? KK : null,
        CK = LK[uK],
        DK = gK.map(((KK, iK) => {
          var pK;
          return {
            id: KK.id,
            category: KK.category,
            title: wK(KK.displayTranslationKey),
            tintColour: KK.tintColour,
            layout: CK[iK],
            gameCount: KK.maxGames,
            games: null !== (pK = null === bK || void 0 === bK ? void 0 : bK[KK.id]) && void 0 !== pK ? pK : null
          }
        }));
      return (0, cK.jsxs)("div", {
        className: aK()("CustomGamePlaceContainer", "AnimFadeIn", tK, {
          HolidayPlace: "holidayPlace" === uK
        }),
        children: [(0, cK.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${uK}/${YK.largePicture}.png)`
          }
        }), (0, cK.jsx)("h1", {
          className: "VisuallyHidden",
          children: wK(YK.title)
        }), (0, cK.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, cK.jsx)(UK.b, {
            onClick: () => (0, sK.navigatePreserveSearch)("/"),
            children: wK("homePage:backToGames")
          })
        }), !pK && (0, cK.jsx)(IK, {
          place: uK,
          categories: DK
        }), pK && (0, cK.jsx)("div", {
          className: aK()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: DK.map((KK => (0, cK.jsx)(qK, {
            ...KK
          }, KK.id)))
        }), null !== PK && (0, cK.jsx)(hK.c, {
          eventName: PK,
          inPlace: !0
        })]
      })
    }
  },
  14158: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => YK
    });
    var pK = iK(1574),
      aK = iK(1338),
      AK = iK(1340),
      XK = iK.n(AK),
      VK = iK(59),
      rK = iK(2018),
      QK = iK(5766),
      WK = iK(1496),
      UK = iK(3423),
      vK = iK(1988),
      sK = iK(3406),
      jK = iK(5444),
      tK = iK(5819),
      RK = iK(1397),
      cK = iK(1368);
    const PK = 15e3,
      uK = 2500;

    function YK(KK) {
      var wK;
      let {
        eventName: iK,
        inPlace: AK = !1,
        children: YK
      } = KK;
      const {
        t: gK
      } = (0, WK.C)(), IK = aK.g[iK], [LK, HK] = (0, VK.useState)((() => Date.now() >= IK.endsAt.getTime())), [hK, NK] = (0, VK.useState)("overall"), bK = function(KK, wK) {
        const {
          userContext: iK,
          isUserContextUpdating: pK
        } = (0, RK.c)(), aK = `${KK}:${wK}`, [AK, XK] = (0, VK.useState)({
          requestKey: aK,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, VK.useEffect)((() => {
          if (pK) return;
          let AK, VK = !1;
          const QK = async () => {
            if ("visible" === document.visibilityState) try {
              const pK = await rK.e.getGameEventLeaderboard(iK, {
                event: KK,
                scope: wK
              });
              VK || XK({
                requestKey: aK,
                leaderboard: {
                  status: "loaded",
                  leaderboard: pK
                }
              })
            } catch {
              VK || XK((KK => KK.requestKey === aK && "loaded" === KK.leaderboard.status ? KK : {
                requestKey: aK,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            VK || (AK = setTimeout(QK, PK))
          };
          return QK(), () => {
            VK = !0, clearTimeout(AK)
          }
        }), [KK, wK, aK, iK, pK]), AK.requestKey === aK ? AK.leaderboard : {
          status: "loading"
        }
      }(iK, hK), CK = function(KK) {
        const wK = (0, VK.useRef)(null),
          iK = (0, VK.useRef)(0),
          pK = (0, VK.useRef)(),
          [aK, AK] = (0, VK.useState)({});
        return (0, VK.useEffect)((() => {
          const aK = null === KK || void 0 === KK ? void 0 : KK.entries;
          if (!aK) return;
          const XK = new Map(aK.map((KK => [KK.player.name, KK.value]))),
            VK = wK.current;
          if (wK.current = XK, null === VK) return;
          const rK = {};
          for (const [KK, wK] of XK) {
            const pK = VK.get(KK);
            void 0 !== pK && wK > pK && (rK[KK] = {
              amount: wK - pK,
              key: iK.current++
            })
          }
          0 !== Object.keys(rK).length && (AK(rK), clearTimeout(pK.current), pK.current = setTimeout((() => {
            AK({})
          }), uK))
        }), [KK]), (0, VK.useEffect)((() => () => {
          clearTimeout(pK.current)
        }), []), aK
      }("loaded" === bK.status ? bK.leaderboard : null), DK = function(KK) {
        const [wK, iK] = (0, VK.useState)(null), pK = "loaded" === KK.status ? KK.leaderboard.goalProgress : void 0;
        return (0, VK.useEffect)((() => {
          pK && iK(pK)
        }), [pK]), wK
      }(bK), JK = UK.g[`profileEffect_${IK.prizePack}`], MK = JK ? null : (0, QK.d)(IK.prizePack);
      if (LK) return null;
      const OK = "loaded" === bK.status ? bK.leaderboard : null,
        dK = null !== (wK = null === OK || void 0 === OK ? void 0 : OK.entries) && void 0 !== wK ? wK : null,
        fK = null !== OK && void 0 !== OK && OK.own && null !== dK && !dK.some((KK => KK.isOwn)) ? OK.own : null;
      return (0, cK.jsx)("section", {
        className: XK()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: AK
        }),
        children: (0, cK.jsxs)(pK.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, cK.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, cK.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, cK.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, cK.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), gK("gameEvents:live")]
              }), (0, cK.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [gK("gameEvents:endsIn"), (0, cK.jsx)(jK.e, {
                  toTime: IK.endsAt,
                  onReachEndOfCountdown: () => {
                    HK(!0)
                  }
                })]
              })]
            }), (0, cK.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: gK(IK.titleKey)
            }), IK.descriptionKey && (0, cK.jsx)("p", {
              className: "GameEventPanelDescription",
              children: gK(IK.descriptionKey)
            }), (0, cK.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, cK.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(JK || MK) && (0, cK.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [JK && (0, cK.jsx)(JK, {}), MK && (0, cK.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: MK,
                    alt: ""
                  })]
                }), (0, cK.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, cK.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: gK("gameEvents:prize")
                  }), (0, cK.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: gK(IK.prizeNameKey)
                  })]
                })]
              }), (0, cK.jsx)(qK, {
                event: IK,
                progress: DK
              })]
            })]
          }), (0, cK.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, cK.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, cK.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: gK(IK.leaderboard.titleKey)
              }), (0, cK.jsx)(tK.e, {
                ariaLabel: gK("gameEvents:leaderboardScope"),
                options: aK.e.map((KK => ({
                  value: KK,
                  label: gK(`gameEvents:${KK}Scope`)
                }))),
                value: hK,
                onChange: NK
              })]
            }), "loading" === bK.status && (0, cK.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, cK.jsx)(vK.e, {})
            }), ("unavailable" === bK.status || "loaded" === bK.status && null === dK) && (0, cK.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: gK("gameEvents:leaderboardUnavailable")
            }), null !== dK && 0 === dK.length && (0, cK.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: gK("friends" === hK ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== dK && dK.length > 0 && (0, cK.jsx)("ol", {
              className: "GameEventPanelRows",
              children: dK.map((KK => {
                const wK = CK[KK.player.name];
                return (0, cK.jsxs)("li", {
                  className: XK()("GameEventPanelRow", {
                    GameEventPanelRowOwn: KK.isOwn,
                    GameEventPanelRowTop: KK.rank <= 3
                  }),
                  children: [(0, cK.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", KK.rank]
                  }), (0, cK.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, cK.jsx)(sK.c, {
                      playerSocialPreview: {
                        ...KK.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== wK && (0, cK.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", wK.amount.toLocaleString()]
                  }, wK.key), (0, cK.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: KK.value.toLocaleString()
                  })]
                }, KK.player.name)
              }))
            }), fK && (0, cK.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, cK.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", fK.rank.toLocaleString()]
              }), (0, cK.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: gK("gameEvents:yourPlace")
              }), (0, cK.jsx)("span", {
                className: "GameEventPanelScore",
                children: fK.value.toLocaleString()
              })]
            })]
          }), YK]
        })
      })
    }

    function qK(KK) {
      let {
        event: wK,
        progress: iK
      } = KK;
      const {
        t: pK
      } = (0, WK.C)(), aK = null !== iK && wK.prizeGoals.some(((KK, wK) => iK[wK] >= KK.target));
      let AK = 1 === wK.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return aK && (AK = "gameEvents:prizeEarned"), (0, cK.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, cK.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: pK(AK)
        }), (0, cK.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: wK.prizeGoals.map(((KK, wK) => {
            const aK = null === iK ? null : Math.min(iK[wK], KK.target);
            return (0, cK.jsxs)(VK.Fragment, {
              children: [wK > 0 && (0, cK.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: pK("gameEvents:goalsOr")
              }), (0, cK.jsxs)("div", {
                className: XK()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: aK === KK.target
                }),
                children: [(0, cK.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: pK(KK.labelKey)
                }), (0, cK.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, cK.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== aK && void 0 !== aK ? aK : 0) / KK.target * 100 + "%"
                    }
                  }), null !== aK && (0, cK.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [aK.toLocaleString(), " / ", KK.target.toLocaleString()]
                  })]
                })]
              })]
            }, KK.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);