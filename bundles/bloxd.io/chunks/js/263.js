export const id = 263;
export const ids = [263];
export const modules = {
  14095: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => HD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(2092),
      vD = aD(1387),
      nD = aD(128),
      sD = aD(1522),
      ID = aD(2788),
      uD = aD(2012),
      yD = aD(7929),
      SD = aD(7733),
      CD = aD(2079),
      FD = aD(7264),
      jD = aD(1911),
      VD = aD(7207),
      eD = aD(1435);
    const bD = 2;

    function WD(DD) {
      return "firstPartyGame" === DD.type ? {
        type: "game",
        gameNameWithVariation: DD.gameNameWithVariation
      } : {
        type: "preview",
        preview: DD.preview
      }
    }

    function wD(DD) {
      let {
        game: ED,
        showPlaceholder: aD
      } = DD;
      return null !== ED ? (0, eD.jsx)(VD.e, {
        source: WD(ED),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : aD ? (0, eD.jsx)(VD.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function MD(DD) {
      var ED;
      let {
        category: aD,
        title: cD,
        tintColour: mD,
        layout: kD,
        gameCount: TD,
        games: vD,
        landscape: nD = !1
      } = DD;
      const sD = null !== (ED = null === vD || void 0 === vD ? void 0 : vD.slice(0, TD)) && void 0 !== ED ? ED : [],
        ID = {
          "--custom-game-place-tint": mD
        },
        uD = kD.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        yD = kD.bigTiles ? 1 : bD;
      return (0, eD.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: ID,
        children: [(0, eD.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, eD.jsxs)(CD.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(aD)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, eD.jsx)("span", {
              children: cD
            }), (0, eD.jsx)(jD.e, {
              name: "arrow-up"
            })]
          })
        }), (0, eD.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${nD?kD.columnCount:yD}, ${nD?uD:"minmax(0, 1fr)"})`,
            rowGap: nD && kD.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: TD
          }, ((DD, ED) => {
            var aD;
            return (0, eD.jsx)(wD, {
              game: null !== (aD = sD[ED]) && void 0 !== aD ? aD : null,
              showPlaceholder: !vD
            }, ED)
          }))
        })]
      })
    }
    const AD = {
      parkourPlace: DD => (0, eD.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, eD.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, eD.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, eD.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [DD(0), DD(2)]
            }), DD(1)]
          }), DD(4)]
        }), (0, eD.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [DD(3), DD(5)]
        })]
      }),
      holidayPlace: DD => (0, eD.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, eD.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [DD(0), DD(1)]
        })
      })
    };

    function PD(DD) {
      let {
        place: ED,
        categories: aD
      } = DD;
      return AD[ED]((DD => {
        const ED = aD[DD];
        return (0, eD.jsx)(MD, {
          ...ED,
          landscape: !0
        }, ED.id)
      }))
    }
    const ND = {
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
    var GD = aD(1450),
      tD = aD(14056);
    const KD = !1;

    function HD() {
      var DD;
      const {
        t: ED
      } = (0, sD.H)(), aD = (0, TD.z)(), cD = (0, GD.r)(), jD = (0, yD.p)(), {
        label: VD,
        goBack: bD
      } = (0, SD.b)(), WD = (0, FD.c)({
        refresh: !0
      }), wD = function(DD) {
        const [ED, aD] = (0, kD.useState)((() => Date.now())), cD = (0, vD.w)(DD) ? (0, vD.j)(DD, ED) : null;
        return (0, kD.useEffect)((() => {
          if (null === cD) return;
          const DD = setTimeout((() => {
            aD(Date.now())
          }), Math.min(cD, ID.c));
          return () => {
            clearTimeout(DD)
          }
        }), [cD]), KD && (0, vD.w)(DD) ? (0, vD.u)(DD, ED) : null
      }(aD.customGamePlace), AD = aD.customGamePlace;
      if (!(0, vD.w)(AD)) return (0, eD.jsx)(CD.NavigatePreserveSearch, {
        to: "/"
      });
      const HD = nD.c[AD],
        QD = vD.e[AD],
        rD = null !== (DD = null === WD || void 0 === WD ? void 0 : WD[AD]) && void 0 !== DD ? DD : null,
        qD = ND[AD],
        BD = QD.map(((DD, aD) => {
          var cD;
          return {
            id: DD.id,
            category: DD.category,
            title: ED(DD.displayTranslationKey),
            tintColour: DD.tintColour,
            layout: qD[aD],
            gameCount: DD.maxGames,
            games: null !== (cD = null === rD || void 0 === rD ? void 0 : rD[DD.id]) && void 0 !== cD ? cD : null
          }
        }));
      return (0, eD.jsxs)("div", {
        className: mD()("CustomGamePlaceContainer", "AnimFadeIn", jD, {
          HolidayPlace: "holidayPlace" === AD
        }),
        children: [(0, eD.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${AD}/${HD.largePicture}.png)`
          }
        }), (0, eD.jsx)("h1", {
          className: "VisuallyHidden",
          children: ED(HD.title)
        }), (0, eD.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, eD.jsx)(uD.d, {
            padBack: !0,
            onClick: bD,
            children: VD
          })
        }), !cD && (0, eD.jsx)(PD, {
          place: AD,
          categories: BD
        }), cD && (0, eD.jsx)("div", {
          className: mD()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: BD.map((DD => (0, eD.jsx)(MD, {
            ...DD
          }, DD.id)))
        }), null !== wD && (0, eD.jsx)(tD.c, {
          eventName: wD,
          inPlace: !0
        })]
      })
    }
  },
  14056: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => WD
    });
    var cD = aD(1583),
      mD = aD(1394),
      kD = aD(1399),
      TD = aD.n(kD),
      vD = aD(70),
      nD = aD(2062),
      sD = aD(5801),
      ID = aD(1522),
      uD = aD(3407),
      yD = aD(2025),
      SD = aD(3401),
      CD = aD(5418),
      FD = aD(5867),
      jD = aD(1454),
      VD = aD(1435);
    const eD = 15e3,
      bD = 2500;

    function WD(DD) {
      var ED;
      let {
        eventName: aD,
        inPlace: kD = !1,
        children: WD
      } = DD;
      const {
        t: MD
      } = (0, ID.H)(), AD = mD.g[aD], [PD, ND] = (0, vD.useState)((() => Date.now() >= AD.endsAt.getTime())), [GD, tD] = (0, vD.useState)("overall"), KD = function(DD, ED) {
        const {
          userContext: aD,
          isUserContextUpdating: cD
        } = (0, jD.d)(), mD = `${DD}:${ED}`, [kD, TD] = (0, vD.useState)({
          requestKey: mD,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, vD.useEffect)((() => {
          if (cD) return;
          let kD, vD = !1;
          const sD = async () => {
            if ("visible" === document.visibilityState) try {
              const cD = await nD.b.getGameEventLeaderboard(aD, {
                event: DD,
                scope: ED
              });
              vD || TD({
                requestKey: mD,
                leaderboard: {
                  status: "loaded",
                  leaderboard: cD
                }
              })
            } catch {
              vD || TD((DD => DD.requestKey === mD && "loaded" === DD.leaderboard.status ? DD : {
                requestKey: mD,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            vD || (kD = setTimeout(sD, eD))
          };
          return sD(), () => {
            vD = !0, clearTimeout(kD)
          }
        }), [DD, ED, mD, aD, cD]), kD.requestKey === mD ? kD.leaderboard : {
          status: "loading"
        }
      }(aD, GD), HD = function(DD) {
        const ED = (0, vD.useRef)(null),
          aD = (0, vD.useRef)(0),
          cD = (0, vD.useRef)(),
          [mD, kD] = (0, vD.useState)({});
        return (0, vD.useEffect)((() => {
          const mD = null === DD || void 0 === DD ? void 0 : DD.entries;
          if (!mD) return;
          const TD = new Map(mD.map((DD => [DD.player.name, DD.value]))),
            vD = ED.current;
          if (ED.current = TD, null === vD) return;
          const nD = {};
          for (const [DD, ED] of TD) {
            const cD = vD.get(DD);
            void 0 !== cD && ED > cD && (nD[DD] = {
              amount: ED - cD,
              key: aD.current++
            })
          }
          0 !== Object.keys(nD).length && (kD(nD), clearTimeout(cD.current), cD.current = setTimeout((() => {
            kD({})
          }), bD))
        }), [DD]), (0, vD.useEffect)((() => () => {
          clearTimeout(cD.current)
        }), []), mD
      }("loaded" === KD.status ? KD.leaderboard : null), QD = function(DD) {
        const [ED, aD] = (0, vD.useState)(null), cD = "loaded" === DD.status ? DD.leaderboard.goalProgress : void 0;
        return (0, vD.useEffect)((() => {
          cD && aD(cD)
        }), [cD]), ED
      }(KD), rD = uD.h[`profileEffect_${AD.prizePack}`], qD = rD ? null : (0, sD.e)(AD.prizePack);
      if (PD) return null;
      const BD = "loaded" === KD.status ? KD.leaderboard : null,
        JD = null !== (ED = null === BD || void 0 === BD ? void 0 : BD.entries) && void 0 !== ED ? ED : null,
        RD = null !== BD && void 0 !== BD && BD.own && null !== JD && !JD.some((DD => DD.isOwn)) ? BD.own : null;
      return (0, VD.jsx)("section", {
        className: TD()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: kD
        }),
        children: (0, VD.jsxs)(cD.c, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, VD.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, VD.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, VD.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, VD.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), MD("gameEvents:live")]
              }), (0, VD.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [MD("gameEvents:endsIn"), (0, VD.jsx)(CD.c, {
                  toTime: AD.endsAt,
                  onReachEndOfCountdown: () => {
                    ND(!0)
                  }
                })]
              })]
            }), (0, VD.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: MD(AD.titleKey)
            }), AD.descriptionKey && (0, VD.jsx)("p", {
              className: "GameEventPanelDescription",
              children: MD(AD.descriptionKey)
            }), (0, VD.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, VD.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(rD || qD) && (0, VD.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [rD && (0, VD.jsx)(rD, {}), qD && (0, VD.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: qD,
                    alt: ""
                  })]
                }), (0, VD.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, VD.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: MD("gameEvents:prize")
                  }), (0, VD.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: MD(AD.prizeNameKey)
                  })]
                })]
              }), (0, VD.jsx)(wD, {
                event: AD,
                progress: QD
              })]
            })]
          }), (0, VD.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, VD.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, VD.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: MD(AD.leaderboard.titleKey)
              }), (0, VD.jsx)(FD.c, {
                ariaLabel: MD("gameEvents:leaderboardScope"),
                options: mD.e.map((DD => ({
                  value: DD,
                  label: MD(`gameEvents:${DD}Scope`)
                }))),
                value: GD,
                onChange: tD
              })]
            }), "loading" === KD.status && (0, VD.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, VD.jsx)(yD.c, {})
            }), ("unavailable" === KD.status || "loaded" === KD.status && null === JD) && (0, VD.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: MD("gameEvents:leaderboardUnavailable")
            }), null !== JD && 0 === JD.length && (0, VD.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: MD("friends" === GD ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== JD && JD.length > 0 && (0, VD.jsx)("ol", {
              className: "GameEventPanelRows",
              children: JD.map((DD => {
                const ED = HD[DD.player.name];
                return (0, VD.jsxs)("li", {
                  className: TD()("GameEventPanelRow", {
                    GameEventPanelRowOwn: DD.isOwn,
                    GameEventPanelRowTop: DD.rank <= 3
                  }),
                  children: [(0, VD.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", DD.rank]
                  }), (0, VD.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, VD.jsx)(SD.c, {
                      playerSocialPreview: {
                        ...DD.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== ED && (0, VD.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", ED.amount.toLocaleString()]
                  }, ED.key), (0, VD.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: DD.value.toLocaleString()
                  })]
                }, DD.player.name)
              }))
            }), RD && (0, VD.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, VD.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", RD.rank.toLocaleString()]
              }), (0, VD.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: MD("gameEvents:yourPlace")
              }), (0, VD.jsx)("span", {
                className: "GameEventPanelScore",
                children: RD.value.toLocaleString()
              })]
            })]
          }), WD]
        })
      })
    }

    function wD(DD) {
      let {
        event: ED,
        progress: aD
      } = DD;
      const {
        t: cD
      } = (0, ID.H)(), mD = null !== aD && ED.prizeGoals.some(((DD, ED) => aD[ED] >= DD.target));
      let kD = 1 === ED.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return mD && (kD = "gameEvents:prizeEarned"), (0, VD.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, VD.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: cD(kD)
        }), (0, VD.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: ED.prizeGoals.map(((DD, ED) => {
            const mD = null === aD ? null : Math.min(aD[ED], DD.target);
            return (0, VD.jsxs)(vD.Fragment, {
              children: [ED > 0 && (0, VD.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: cD("gameEvents:goalsOr")
              }), (0, VD.jsxs)("div", {
                className: TD()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: mD === DD.target
                }),
                children: [(0, VD.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: cD(DD.labelKey)
                }), (0, VD.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, VD.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== mD && void 0 !== mD ? mD : 0) / DD.target * 100 + "%"
                    }
                  }), null !== mD && (0, VD.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [mD.toLocaleString(), " / ", DD.target.toLocaleString()]
                  })]
                })]
              })]
            }, DD.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);