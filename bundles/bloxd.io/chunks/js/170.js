export const id = 170;
export const ids = [170];
export const modules = {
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
  },
  13105: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => iL
    });
    var AI = eI(1533),
      XI = eI(435),
      aI = eI(5083),
      KI = eI(5043),
      SI = eI(5099),
      fI = eI(6367),
      GI = eI(1438),
      uI = eI(42),
      yI = eI(2294),
      TI = eI(1745),
      HI = eI(1853),
      vI = eI(1309),
      cI = eI.n(vI),
      JI = eI(2203),
      BI = eI(73),
      hI = eI(97),
      pI = eI(3030),
      zI = eI(139),
      dI = eI(2047),
      CI = eI(1367),
      wI = eI(5952),
      mI = eI(6855),
      UI = eI(4546),
      sI = eI(2492),
      WI = eI(6345),
      FI = eI(13114),
      lI = eI(1957),
      nI = eI(2024),
      DI = eI(1295),
      OI = eI(1119),
      MI = eI(1211),
      NI = eI(6332),
      ZI = eI(1336);

    function jI(II) {
      let {
        gameNameWithVariation: LI
      } = II;
      const eI = (0, lI.z)(LI),
        [AI, XI] = (0, BI.useState)(null);
      if ((0, BI.useEffect)((() => {
          if (!eI) return;
          let II = !0;
          return Promise.all([(0, nI.h)(eI), (0, OI.h)()]).then((LI => {
            let [eI] = LI;
            II && XI(eI)
          })).catch((II => {
            console.error(`Failed to load the page copy for ${eI.name}`, II)
          })), () => {
            II = !1
          }
        }), [eI]), !eI || !AI || AI.name !== eI.name) return null;
      const aI = (0, nI.f)(AI),
        KI = new Set((0, DI.d)((0, MI.o)()).map((II => (0, lI.t)(II)))),
        SI = AI.similarGames.filter((II => KI.has((0, lI.t)(II))));
      return (0, ZI.jsx)("div", {
        className: "GamePageContent",
        children: (0, ZI.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, ZI.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, ZI.jsx)("h2", {
              children: aI.whatIs
            }), AI.whatIs.map((II => (0, ZI.jsx)("p", {
              children: II
            }, II)))]
          }), (0, ZI.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, ZI.jsx)("h2", {
              children: aI.howToPlay
            }), AI.howToPlay.map((II => (0, ZI.jsx)("p", {
              children: II
            }, II)))]
          }), (0, ZI.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, ZI.jsx)("h2", {
              children: aI.features
            }), (0, ZI.jsx)("ul", {
              children: AI.features.map((II => (0, ZI.jsx)("li", {
                children: II
              }, II)))
            })]
          }), (0, ZI.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, ZI.jsx)("h2", {
              children: aI.tips
            }), (0, ZI.jsx)("ul", {
              children: AI.tips.map((II => (0, ZI.jsx)("li", {
                children: II
              }, II)))
            })]
          }), (0, ZI.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, ZI.jsx)("h2", {
              children: aI.faq
            }), AI.faq.map((II => {
              let {
                question: LI,
                answer: eI
              } = II;
              return (0, ZI.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, ZI.jsx)("h3", {
                  children: LI
                }), (0, ZI.jsx)("p", {
                  children: eI
                })]
              }, LI)
            }))]
          }), SI.length > 0 && (0, ZI.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, ZI.jsx)("h2", {
              children: aI.similarGames
            }), (0, ZI.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: SI.map((II => (0, ZI.jsx)("li", {
                children: (0, ZI.jsx)(NI.e, {
                  source: {
                    type: "game",
                    gameNameWithVariation: II
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, II)))
            })]
          })]
        })
      })
    }
    var QI = eI(1864),
      iI = eI(1771),
      VI = eI(121),
      EI = eI(1905),
      xI = eI(1374),
      YI = eI(7032),
      rI = eI(2149),
      RI = eI(1929),
      qI = eI(1921),
      tI = eI(2043),
      gI = eI(1320),
      PI = eI(1736),
      bI = eI(3010),
      kI = eI(4810),
      oI = eI(748),
      IL = eI(733),
      LL = eI(441),
      eL = eI(1285),
      AL = eI(1950),
      XL = eI(1167),
      aL = eI(1162),
      KL = eI(26),
      SL = eI(4348),
      fL = eI(1276),
      GL = eI(146),
      uL = eI(4340),
      yL = eI(424),
      TL = eI(9430),
      HL = eI(2940),
      vL = eI(1559);

    function cL(II) {
      let {
        preview: LI,
        isBroken: eI
      } = II;
      const AI = null === LI ? null : (0, KI.e)(LI, "small"),
        XI = (0, aI.c)(null !== AI && void 0 !== AI ? AI : KI.p);
      return null === LI ? (0, ZI.jsx)("div", {
        className: cI()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: eI
        }),
        children: (0, ZI.jsx)(iI.d, {
          name: eI ? "triangle-exclamation" : "star"
        })
      }) : (0, ZI.jsx)("div", {
        className: cI()("FeaturedGamesPopupSlotThumbnail", fI.j),
        style: (0, fI.h)(XI),
        role: "img",
        "aria-label": LI.name,
        children: (0, ZI.jsx)(fI.d, {
          image: XI
        })
      })
    }

    function JL(II) {
      let {
        schematicId: LI,
        gameName: eI
      } = II;
      const {
        userContext: AI
      } = (0, CI.d)(), aI = (0, HL.c)(), [KI, SI] = (0, BI.useState)(null), [fI, GI] = (0, BI.useState)(null), [uI, yI] = (0, BI.useState)(!1), TI = (0, BI.useCallback)((() => {
        GI(null), EI.b.getFeaturedGames(AI).then((II => {
          aI.current && SI(II.slots)
        })).catch((II => {
          console.error("Failed to get featured games", II), aI.current && GI("Failed to load featured games")
        }))
      }), [AI, aI]);
      (0, BI.useEffect)((() => {
        TI()
      }), [TI]);
      const vI = (II, LI) => {
        uI || (yI(!0), EI.b.setFeaturedGame(AI, II, LI).then((() => {
          aI.current && TI()
        })).catch((II => {
          console.error("Failed to set featured game", II), aI.current && GI("Failed to update the featured slot")
        })).finally((() => {
          aI.current && yI(!1)
        })))
      };
      return (0, ZI.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, ZI.jsx)(vL.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !KI && !fI && (0, ZI.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, ZI.jsx)(QI.e, {})
        }), fI && (0, ZI.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: fI
        }), KI && (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: KI.map((II => {
              const eI = II.schematicId === LI,
                AI = null === II.schematicId,
                {
                  categoryGroup: aI
                } = XI.Y[II.slotId];
              return (0, ZI.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, ZI.jsx)(cL, {
                  preview: II.preview,
                  isBroken: !AI
                }), (0, ZI.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, ZI.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, XI.Db)(aI), " \xb7 position", " ", (0, XI._)(II.slotId, XI.qc) + 1, " of", " ", (0, XI.pc)(aI, XI.qc)]
                  }), AI && (0, ZI.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !AI && null !== II.preview && (0, ZI.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: II.preview.name
                  }), !AI && null === II.preview && (0, ZI.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, ZI.jsx)(iI.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, ZI.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [AI && (0, ZI.jsxs)(HI.n, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      vI(II.slotId, LI)
                    },
                    disabled: uI,
                    children: [(0, ZI.jsx)(iI.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !AI && !eI && (0, ZI.jsxs)(HI.W, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      vI(II.slotId, LI)
                    },
                    disabled: uI,
                    children: [(0, ZI.jsx)(iI.d, {
                      name: "star"
                    }), " Replace"]
                  }), !AI && (0, ZI.jsxs)(HI.N, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      vI(II.slotId, null)
                    },
                    disabled: uI,
                    children: [(0, ZI.jsx)(iI.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, II.slotId)
            }))
          }), (0, ZI.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var BL = eI(7153),
      hL = eI(6888);
    const pL = 8,
      zL = 12;

    function dL(II) {
      let {
        customLobbies: LI,
        favouriteLobbies: eI,
        toggleLikeLobby: AI,
        showReport: XI
      } = II;
      const [aI, KI] = (0, BI.useState)(pL);
      return (0, BI.useEffect)((() => {
        if (aI >= LI.length) return;
        let II = !0;
        return (0, OI.h)().then((() => {
          II && KI(aI + zL)
        })), () => {
          II = !1
        }
      }), [aI, LI.length]), (0, ZI.jsx)(ZI.Fragment, {
        children: LI.slice(0, aI).map((II => (0, ZI.jsx)(hL.c, {
          customLobby: II,
          favouriteLobbies: eI,
          toggleLikeLobby: AI,
          showReport: XI
        }, II.name)))
      })
    }
    var CL = eI(6896),
      wL = eI(6915),
      mL = eI(6871),
      UL = eI(2073),
      sL = eI(7080),
      WL = eI(3028),
      FL = eI(1267),
      lL = eI(2102);
    var nL = eI(12915);
    var DL = eI(151);
    const OL = {
      skyblock: [eI(13120).c]
    };
    var ML = eI(725);
    const NL = {
      listedVariations: null,
      backgroundImage: KI.p,
      badges: [],
      category: null,
      title: null,
      variationTitle: null,
      description: null,
      ownerSocialPreviewWithoutLocation: null,
      ccu: null,
      favourites: null,
      isFavourite: null,
      useRejoinLastLobbyButton: null,
      showWorldsInsteadOfCustomLobbies: null,
      canCreateCustomLobbies: null,
      countdownInformation: null
    };

    function ZL(II, LI) {
      const eI = GL.j[II.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, KI.e)(II, "large"),
        badges: [],
        category: II.gameCategory,
        title: void 0 !== (null === eI || void 0 === eI ? void 0 : eI.title) ? LI(eI.title) : II.name,
        variationTitle: null,
        description: void 0 !== (null === eI || void 0 === eI ? void 0 : eI.description) ? LI(eI.description) : II.description,
        ownerSocialPreviewWithoutLocation: "owner" in II ? II.owner : null,
        ccu: II.ccu,
        favourites: II.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in II ? II.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function jL(II) {
      var LI, eI, AI;
      return null !== (LI = null !== (eI = (0, DL.h)() ? function(II) {
        for (const [LI, eI] of Object.entries(OL)) {
          const AI = [LI, ...eI.map((II => (0, LL.Hb)(LI, II)))];
          if (AI.includes(II)) return AI
        }
        return null
      }(II) : null) && void 0 !== eI ? eI : null === (AI = GL.d[II]) || void 0 === AI ? void 0 : AI.listedVariations) && void 0 !== LI ? LI : null
    }
    const QL = (0, uL.d)() ? (0, BI.lazy)((() => Promise.all([eI.e(314), eI.e(308), eI.e(312), eI.e(316), eI.e(295)]).then((() => eI(44339))))) : null;

    function iL() {
      const {
        gameNameWithVariation: II
      } = (0, RI.z)();
      if ((0, BI.useEffect)(UL.y, []), II && (0, oI.r)(II)) return (0, ZI.jsx)(VL, {
        urlId: II
      }, II);
      const LI = II && (0, IL.l)(II) ? II : "firstParty";
      return (0, ZI.jsx)(xL, {}, LI)
    }

    function VL(II) {
      let {
        urlId: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), {
        userContext: AI,
        isUserContextUpdating: XI
      } = (0, CI.d)(), aI = (0, BI.useMemo)((() => (0, rI.d)(LI)), [LI]);
      (0, BI.useMemo)((() => {
        if (null === aI) return;
        const II = xI.userContextManager.peekCurrentUserContext();
        (null !== II ? EI.b.getGame(II, aI.schematicId) : xI.userContextManager.getCurrentUserContext().then((II => EI.b.getGame(II, aI.schematicId)))).catch((II => {
          null === (0, EI.f)(II) && console.error(`Failed to get the custom game ${aI.schematicId}`, II), (0, rI.c)(LI)
        }))
      }), [aI, LI]);
      const [KI, SI] = (0, BI.useState)(null), fI = (0, YI.c)();
      (0, BI.useEffect)((() => {
        if (null !== aI || XI) return;
        let II = !0;
        return EI.b.getGameByUrlId(AI, LI).then((AI => {
          II && (AI.takenDown ? EL(eI, AI) : SI({
            urlId: LI,
            game: AI
          }))
        })).catch((AI => {
          const XI = null !== (0, EI.f)(AI);
          XI || console.error(`Failed to find the custom game with urlId ${LI}`, AI), II && (XI ? EL(eI, null) : (0, qI.navigateToHomePage)())
        })), () => {
          II = !1
        }
      }), [LI, aI, XI, AI, eI]);
      const uI = null !== aI && void 0 !== aI ? aI : (null === KI || void 0 === KI ? void 0 : KI.urlId) === LI ? KI.game : null;
      return null === uI ? (0, ZI.jsx)(QI.e, {}) : fI ? (0, ZI.jsx)(xL, {
        gameNameWithVariation: (0, IL.D)(uI.schematicId),
        knownCustomGame: uI
      }, uI.schematicId) : null
    }

    function EL(II, LI) {
      (0, qI.navigateToHomePage)(), (0, nL.e)(II, LI)
    }

    function xL(II) {
      var LI, eI, SI, vI, nI, DI, OI, MI;
      let {
        gameNameWithVariation: NI,
        knownCustomGame: QI = null
      } = II;
      const {
        t: xI
      } = (0, GI.C)();
      (0, SL.h)();
      const YI = (0, SL.p)(),
        {
          userContext: rI,
          isUserContextUpdating: gI
        } = (0, CI.d)(),
        oI = (0, mL.e)(),
        uL = (0, qI.useNavigatePreserveSearch)(),
        HL = (0, RI.z)(),
        vL = (0, BI.useMemo)((() => NI ? {
          gameNameWithVariation: NI
        } : HL), [NI, HL]),
        cL = (0, XL.n)(vL),
        pL = (0, BI.useMemo)((() => {
          const II = function(II) {
            var LI, eI;
            const AI = jL(II);
            if (!AI || 0 === AI.length || AI.includes(II)) return II;
            const XI = uI.g.getItem((0, pI.k)(II));
            return XI && AI.includes(XI) ? XI : null !== (LI = null === (eI = GL.d[II]) || void 0 === eI ? void 0 : eI.defaultListedVariation) && void 0 !== LI ? LI : AI[0]
          }(cL.gameNameWithVariation);
          return II === cL.gameNameWithVariation ? cL : {
            ...cL,
            gameNameWithVariation: II
          }
        }), [cL]);
      (0, BI.useEffect)((() => {
        const II = cL.gameNameWithVariation;
        pL.gameNameWithVariation !== II && II !== (0, LL.Ib)(II) && uL((0, lI.u)(pL.gameNameWithVariation), {
          replace: !0
        })
      }), [pL.gameNameWithVariation, cL.gameNameWithVariation, uL]);
      const zL = (0, WL.m)({
        kind: "play",
        gameNameWithVariation: pL.gameNameWithVariation,
        lobbyName: null
      });
      var UL;
      UL = cL.gameNameWithVariation, (0, BI.useEffect)((() => {
        if (!FL.c.has(UL)) return lL.d.setViewingGame(UL), () => {
          lL.d.setViewingGame(null)
        }
      }), [UL]);
      const [nL, DL] = (0, BI.useState)(""), OL = BI.useRef(null), [iL, VL] = (0, BI.useState)(), xL = (0, IL.l)(pL.gameNameWithVariation), rL = (0, BI.useMemo)((() => xL ? null : function(II, LI, eI) {
        var AI, XI;
        const aI = GL.d[II];
        return (0, ML.G)(aI) ? null : {
          listedVariations: jL(II),
          backgroundImage: (0, KI.k)(II, (0, KI.b)(aI)),
          badges: (0, yI.filterBadges)(aI.badges),
          category: aI.type,
          title: eI(aI.title),
          variationTitle: aI.variationTitle ? eI(aI.variationTitle) : null,
          description: eI(aI.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== LI ? null !== (AI = LI[II]) && void 0 !== AI ? AI : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: aI.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: aI.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (XI = aI.canCreateCustomLobbies) || void 0 === XI || XI,
          countdownInformation: (0, pI.i)(II)
        }
      }(pL.gameNameWithVariation, YI, xI)), [xL, pL.gameNameWithVariation, YI, xI]), [RL, qL] = (0, BI.useState)(!1), [tL, gL] = (0, BI.useState)(null), [PL, bL] = (0, BI.useState)((() => QI ? ZL(QI, xI) : NL)), kL = null !== rL && void 0 !== rL ? rL : PL, [oL] = (0, BI.useState)(kL === NL), Ie = (0, aI.c)(kL.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Le,
        recentlyPlayedCustomLobbies: ee
      } = (0, BI.useMemo)((() => function(II, LI, eI, AI) {
        var XI;
        const aI = II => {
            const eI = (0, IL.y)(II),
              AI = LI.find((LI => "custom" === LI.type ? LI.schematicId === eI : LI.gameNameWithVariation === II));
            return AI ? [...AI.recentLobbies] : []
          },
          KI = (0, yI.getRecentGameNameWithVariationLobbiesKey)(II),
          SI = null !== (XI = uI.g.getItem(KI)) && void 0 !== XI ? XI : [],
          fI = [...aI(II), ...SI],
          GI = [];
        for (const uI of fI)(0, yL.v)(uI) && !GI.includes(uI) && GI.push(uI);
        let TI = fI;
        if (eI) {
          const II = aI("classic_worlds"),
            LI = fI.filter((LI => !II.includes(LI)));
          TI = [...II, ...LI]
        }
        const HI = [],
          vI = !1 === AI ? [] : TI;
        for (const uI of vI)(0, yL.v)(uI) || HI.includes(uI) || HI.push(uI);
        return {
          recentlyPlayedPublicLobbies: GI,
          recentlyPlayedCustomLobbies: HI
        }
      }(pL.gameNameWithVariation, oI, kL.showWorldsInsteadOfCustomLobbies, kL.canCreateCustomLobbies)), [pL.gameNameWithVariation, oI, kL.showWorldsInsteadOfCustomLobbies, kL.canCreateCustomLobbies]), [Ae, Xe] = (0, BI.useState)(!0), [ae, Ke] = (0, BI.useState)([]), [Se, fe] = (0, BI.useState)(null), [Ge, ue] = (0, BI.useState)("explore"), ye = (0, BI.useRef)(!1), Te = (0, BI.useCallback)((II => {
        (0, hI.unstable_batchedUpdates)((() => {
          VL(II), bL((LI => ({
            ...ZL(II, xI),
            isFavourite: LI.isFavourite
          })))
        }))
      }), [xI]);
      (0, BI.useEffect)((() => {
        null === KL.e.get("gameEntrySource") && (0, KL.m)("gameInformationPageDirect")
      }), []);
      const He = (0, BI.useRef)(null);
      (0, BI.useEffect)((() => {
        const II = II => {
            He.current = II.target instanceof Element ? II.target.closest("a, button") : null
          },
          LI = II => {
            "Tab" === II.key && (He.current = null)
          };
        return document.addEventListener("pointerdown", II, !0), document.addEventListener("keydown", LI, !0), () => {
          document.removeEventListener("pointerdown", II, !0), document.removeEventListener("keydown", LI, !0)
        }
      }), []), (0, wI.c)("Enter", (II => {
        const LI = II.target instanceof Element ? II.target : null;
        if (II.defaultPrevented || null !== LI && void 0 !== LI && LI.closest("input, textarea, select")) return;
        const eI = null === LI || void 0 === LI ? void 0 : LI.closest("a, button");
        eI && eI !== He.current || (II.preventDefault(), Ue())
      })), (0, mI.e)(qI.navigateToHomePage);
      const ve = Le.length > 0 || ee.length > 0,
        ce = Le[0],
        Je = zL.asksLeader || !kL.useRejoinLastLobbyButton || 0 === Le.length,
        Be = xL && null === kL.ownerSocialPreviewWithoutLocation,
        he = rI.getPlayerName() === (null === iL || void 0 === iL || null === (LI = iL.owner) || void 0 === LI ? void 0 : LI.name),
        pe = rI.playerHasRank("developer") || rI.playerHasRank("admin") && he ? (0, eL.f)(pL.gameNameWithVariation, !0) : null,
        ze = null !== (eI = null === (SI = kL.badges.find((II => "event" === II.type))) || void 0 === SI ? void 0 : SI.event) && void 0 !== eI ? eI : null,
        de = Je ? HI.k : HI.f,
        Ce = function(II, LI, eI, AI) {
          const XI = void 0 === LI || eI ? null : AI("homePage:rejoinLobbyNumber", {
            number: LI
          });
          return II.length > 0 ? {
            target: II,
            label: AI("general:join"),
            reserveLabel: XI
          } : {
            target: LI,
            label: null !== XI && void 0 !== XI ? XI : AI("general:join"),
            reserveLabel: null
          }
        }(nL, ce, !Je, xI),
        we = (0, ZI.jsx)(TI.c, {
          tooltipInner: (0, ZI.jsx)("div", {
            children: xI("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, ZI.jsx)(de, {
            className: "GameInformationButton",
            padDefaultFocus: Je,
            disabled: zL.requested,
            onClick: () => {
              Ue()
            },
            children: (0, ZI.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Je && !zL.requested && (0, ZI.jsxs)(ZI.Fragment, {
                children: [(0, ZI.jsx)(iI.d, {
                  name: "play"
                }), " "]
              }), (0, WL.b)(xI, zL, "homePage:quickPlay")]
            })
          })
        });
      (0, BI.useEffect)((() => {
        if (!xL || gI) return;
        let II = !0;
        const LI = (0, IL.y)(pL.gameNameWithVariation);
        return EI.b.getGame(rI, LI).then((LI => {
          II && (LI.takenDown ? gL({
            ownGame: LI
          }) : Te(LI))
        })).catch((LI => {
          const eI = null !== (0, EI.f)(LI);
          eI || console.error("Failed to get Custom Game information", LI), II && (eI ? gL({
            ownGame: null
          }) : (0, qI.navigateToHomePage)())
        })), EI.b.getFavouriteGames(rI).then((eI => {
          II && bL((II => ({
            ...II,
            isFavourite: eI.includes(LI)
          })))
        })).catch((LI => {
          console.error("Failed to get favourite games", LI), II && qL(!0)
        })), () => {
          II = !1
        }
      }), [xL, gI, pL.gameNameWithVariation, Te, rI]), (0, BI.useEffect)((() => {
        null !== tL && EL(xI, tL.ownGame)
      }), [tL, xI]);
      const me = !xL && null === rL;

      function Ue(II) {
        (0, WL.j)(pL.gameNameWithVariation, null !== II && void 0 !== II ? II : null, "game_page", void 0 !== II) || function(II) {
          (0, sL.c)();
          const LI = void 0 === II ? (0, aL.f)() : null;
          uL(null !== LI && void 0 !== LI ? LI : (0, zI.d)(pL.gameNameWithVariation, II))
        }(II)
      }(0, BI.useEffect)((() => {
        me && (0, qI.navigateToHomePage)()
      }), [me]), (0, BI.useEffect)((() => {
        if (!1 === kL.canCreateCustomLobbies) return;
        let II = !0;
        return null !== kL.showWorldsInsteadOfCustomLobbies && !1 === gI && (Xe(!0), EI.b.getFavouriteLobbies(rI).then((II => {
          fe(II)
        })), EI.b.getOpenCustomLobbies(rI, {
          gameNameWithVariation: kL.showWorldsInsteadOfCustomLobbies ? "classic" : pL.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Ge,
          onlyFavouriteLobbies: "favourite" === Ge
        }).then((LI => {
          II && (0, hI.unstable_batchedUpdates)((() => {
            Ke(LI), Xe(!1)
          }))
        })).catch((LI => {
          console.error("Failed to get open custom lobbies", LI), II && Xe(!1)
        }))), () => {
          II = !1
        }
      }), [gI, pL, Ge, kL.showWorldsInsteadOfCustomLobbies, kL.canCreateCustomLobbies, rI]);
      const se = (0, BI.useCallback)((async II => {
          try {
            if (!Se) return;
            Se.includes(II) ? (EI.b.unfavouriteLobby(rI, II), fe(Se.filter((LI => LI !== II)))) : (EI.b.favouriteLobby(rI, II).catch((II => {
              console.error("Failed to favourite lobby", II)
            })), fe([...Se, II]))
          } catch (LI) {
            console.error("Failed to like lobby", LI)
          }
        }), [rI, Se]),
        We = (null === iL || void 0 === iL ? void 0 : iL.schematicId) === (0, IL.y)(cL.gameNameWithVariation) ? iL : null,
        Fe = We && (0, lI.A)(cL.gameNameWithVariation, (II => xI(II)), We);
      (0, tI.e)(We && (0, lI.u)(cL.gameNameWithVariation, We));
      const le = VI.featureFlags.canUseCustomLobbies && !0 === kL.canCreateCustomLobbies;
      (0, BI.useEffect)((() => {
        le && (0, bI.i)()
      }), [le]);
      const ne = (0, ZI.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, ZI.jsx)(jI, {
          gameNameWithVariation: pL.gameNameWithVariation
        })
      });
      return (0, ZI.jsx)(ZI.Fragment, {
        children: (0, ZI.jsxs)("article", {
          className: cI()("GameInformation", {
            GameInformationFadeIn: oL,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (vI = kL.countdownInformation) || void 0 === vI ? void 0 : vI.type)
          }),
          children: [Fe && (0, ZI.jsx)(dI.b, {
            meta: Fe
          }), (0, ZI.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, ZI.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, ZI.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, ZI.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, ZI.jsx)("div", {
                  className: cI()("GameInformationTopBackgroundImage", fI.j),
                  style: (0, fI.h)(Ie),
                  children: (0, ZI.jsx)(fI.d, {
                    image: Ie
                  })
                })]
              }), (0, ZI.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, ZI.jsx)(BL.c, {
                  gamePage: !0
                }), (0, ZI.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, ZI.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, ZI.jsxs)("div", {
                      className: cI()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Be
                      }),
                      children: [kL.badges.map((II => (0, ZI.jsx)(AI.b, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${II.type}`,
                        children: (0, ZI.jsx)(WI.e, {
                          badge: II
                        })
                      }, II.type))), xL && (0, ZI.jsx)(AI.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, ZI.jsx)(sI.b, {
                          text: (0, XI.vb)({
                            type: "playerCrafted"
                          })
                        })
                      }), kL.category && (0, ZI.jsx)(AI.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, ZI.jsx)(sI.b, {
                          text: [{
                            str: (0, XI.yb)(kL.category).toUpperCase()
                          }]
                        })
                      }), null !== kL.ccu && (0, ZI.jsxs)(AI.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, ZI.jsx)(iI.d, {
                          name: "user"
                        }), (0, yL.D)(kL.ccu), " online"]
                      }), null !== kL.ownerSocialPreviewWithoutLocation && (0, ZI.jsxs)(AI.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, ZI.jsx)("span", {
                          children: "Made by"
                        }), (0, ZI.jsx)(kI.h, {
                          playerSocialPreview: {
                            ...kL.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Be && (0, ZI.jsxs)(AI.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, ZI.jsx)("span", {
                          children: "Made by"
                        }), (0, ZI.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== kL.favourites && (null !== kL.isFavourite || xL && !RL) && (0, ZI.jsx)(HI.w, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== ye.current && (ye.current = !0, null !== kL.isFavourite)) {
                              const II = (0, IL.y)(pL.gameNameWithVariation);
                              let LI;
                              kL.isFavourite ? (LI = -1, EI.b.unfavouriteGame(rI, II).catch((II => {
                                console.error("Failed to get unfavourite game", II)
                              })).finally((() => {
                                ye.current = !1
                              }))) : (LI = 1, EI.b.favouriteGame(rI, II).catch((II => {
                                console.error("Failed to get favourite game", II)
                              })).finally((() => {
                                ye.current = !1
                              }))), bL((II => ({
                                ...II,
                                isFavourite: !II.isFavourite
                              }))), bL((II => ({
                                ...II,
                                favourites: II.favourites + LI
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (nI = kL.isFavourite) && void 0 !== nI && nI,
                        disabled: null === kL.isFavourite,
                        className: cI()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === kL.isFavourite
                        })
                      }, null === kL.isFavourite ? "pending" : "known"), xL && !Be && VI.featureFlags.useSocialFeatures && !he && (0, ZI.jsx)(CL.e, {
                        targetType: "customGame",
                        targetId: (0, IL.y)(pL.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), pe && (xL || (0, fL.h)(pe)) && (0, ZI.jsxs)(HI.k, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          uL((0, AL.u)(pe))
                        },
                        children: [(0, ZI.jsx)(iI.d, {
                          name: "star-christmas"
                        }), " ", xI("studio:viewInStudio")]
                      }), xL && rI.playerHasRank("developer") && (0, ZI.jsxs)(HI.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, TL.c)({
                            schematicId: (0, IL.y)(pL.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, ZI.jsx)(iI.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), xL && rI.playerHasRank("developer") && (0, ZI.jsxs)(HI.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          PI.NotificationProvider.showCustomPopup({
                            body: () => (0, ZI.jsx)(JL, {
                              schematicId: (0, IL.y)(pL.gameNameWithVariation),
                              gameName: kL.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, ZI.jsx)(iI.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (DI = kL.countdownInformation) || void 0 === DI ? void 0 : DI.type) && (0, ZI.jsxs)(AI.b, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, ZI.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, ZI.jsx)(UI.b, {
                            toTime: kL.countdownInformation.countdownToTime
                          })]
                        }), (0, ZI.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: kL.countdownInformation.previewText
                        })]
                      })]
                    }, Be ? "pending" : "shown"), (0, ZI.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, ZI.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, ZI.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [kL.title, " ", kL.variationTitle && (null === (OI = GL.d[pL.gameNameWithVariation]) || void 0 === OI ? void 0 : OI.variationThumbnailUseBigRatio) && (0, ZI.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: kL.variationTitle
                          })]
                        })
                      }), kL.listedVariations && kL.listedVariations.length > 1 && (0, ZI.jsx)("div", {
                        className: cI()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (MI = GL.d[pL.gameNameWithVariation]) || void 0 === MI ? void 0 : MI.variationThumbnailUseBigRatio
                        }),
                        children: kL.listedVariations.map((II => {
                          var LI, eI;
                          return (0, ZI.jsxs)(YL, {
                            variation: II,
                            isSelected: pL.gameNameWithVariation === II,
                            children: [null !== YI && (0, ZI.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, ZI.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, ZI.jsx)(iI.d, {
                                  name: "user"
                                }), " ", (0, yL.D)(null !== (LI = YI[II]) && void 0 !== LI ? LI : 0)]
                              })
                            }), (0, ZI.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: xI(null !== (eI = GL.d[II].variationTitle) && void 0 !== eI ? eI : GL.d[II].title)
                            }), (0, ZI.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, yI.filterBadges)(GL.d[II].badges).map((II => (0, ZI.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + II.type,
                                children: (0, ZI.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, ZI.jsx)(WI.e, {
                                    badge: II
                                  })
                                })
                              }, II.type)))
                            })]
                          }, II)
                        }))
                      })]
                    }), kL.description && (0, ZI.jsx)("p", {
                      className: "GameInformationDescription",
                      children: kL.description
                    })]
                  }), (0, ZI.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, ZI.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Je && (0, ZI.jsx)(TI.c, {
                        tooltipInner: (0, ZI.jsx)("div", {
                          children: xI("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, ZI.jsx)(HI.k, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            Ue(ce)
                          },
                          children: (0, ZI.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, ZI.jsx)(iI.d, {
                              name: "play"
                            }), " ", xI("homePage:rejoinLobbyNumber", {
                              number: ce
                            })]
                          })
                        })
                      }), Je && we]
                    }), (0, ZI.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Je && we, (0, ZI.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, ZI.jsx)(iI.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, ZI.jsx)(JI.c, {
                          className: "JoinLobbyInput",
                          placeholderText: xI("homePage:lobbyName"),
                          maxLength: yL.z,
                          domRef: OL,
                          onValueChange: II => {
                            II = (0, yL.cb)(II), DL(II)
                          },
                          onEnter: () => {
                            Ue(Ce.target)
                          }
                        }), (0, ZI.jsx)(HI.f, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            Ue(Ce.target)
                          },
                          children: (0, ZI.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, ZI.jsx)("span", {
                              children: Ce.label
                            }), null !== Ce.reserveLabel && (0, ZI.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Ce.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, ZI.jsxs)("section", {
                      className: cI()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !ve
                      }),
                      children: [(0, ZI.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, ZI.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, ZI.jsx)(iI.d, {
                            name: "clock-rotate-left"
                          }), ve && (0, ZI.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: xI("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, ZI.jsx)(wL.d, {
                        lobbyGroups: [Le, ee],
                        onLobbyClick: II => {
                          Ue(II)
                        },
                        keyPrefix: pL.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== ze && (0, ZI.jsx)(FI.b, {
                eventName: ze,
                children: QL && !xL && (0, ZI.jsx)(BI.Suspense, {
                  fallback: null,
                  children: (0, ZI.jsx)(QL, {
                    gameNameWithVariation: pL.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), kL.description && (0, ZI.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: kL.description
              }), QL && null === ze && !xL && (0, ZI.jsx)(BI.Suspense, {
                fallback: null,
                children: (0, ZI.jsx)(QL, {
                  gameNameWithVariation: pL.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), le && (0, ZI.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, ZI.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, ZI.jsxs)("div", {
                  className: cI()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === kL.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === kL.showWorldsInsteadOfCustomLobbies && (0, ZI.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, ZI.jsx)(iI.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, ZI.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, ZI.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), xI("game:worlds")]
                    })]
                  }), !1 === kL.showWorldsInsteadOfCustomLobbies && (0, ZI.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, ZI.jsx)(iI.d, {
                      name: "joystick"
                    }), (0, ZI.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, ZI.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), xI("homePage:customLobbies")]
                    })]
                  }), (0, ZI.jsx)(HI.W, {
                    onClick: () => {
                      ue("explore")
                    },
                    active: "explore" === Ge,
                    children: xI("general:explore")
                  }), (0, ZI.jsx)(HI.W, {
                    onClick: () => {
                      ue("favourite")
                    },
                    active: "favourite" === Ge,
                    children: xI("homePage:favouriteLobbies")
                  }), (0, ZI.jsx)(HI.W, {
                    onClick: () => {
                      ue("owned")
                    },
                    active: "owned" === Ge,
                    children: xI("homePage:ownedLobbies")
                  })]
                }), (0, ZI.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, ZI.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, ZI.jsx)(hL.b, {
                      label: "Create",
                      gameNameWithVariation: pL.gameNameWithVariation,
                      onClick: () => {
                        (0, bI.h)(pL.gameNameWithVariation)
                      }
                    }), !0 === Ae && (0, ZI.jsx)(hL.f, {}), !1 === Ae && (0, ZI.jsx)(dL, {
                      customLobbies: ae,
                      favouriteLobbies: Se,
                      toggleLikeLobby: se,
                      showReport: VI.featureFlags.useSocialFeatures && "owned" !== Ge
                    })]
                  }), ne]
                })]
              })
            })]
          }), !le && ne]
        })
      })
    }

    function YL(II) {
      let {
        variation: LI,
        isSelected: eI,
        children: XI
      } = II;
      const GI = GL.d[LI],
        yI = (0, KI.k)(LI, (0, KI.n)(GI)),
        TI = (0, aI.c)(yI),
        HI = (0, SI.e)([(0, KI.g)(LI, (0, KI.b)(GI))]);
      return (0, ZI.jsxs)(AI.b, {
        as: qI.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, lI.u)(LI),
        replace: !0,
        className: cI()("GameInformationVariation", fI.j, {
          SelectedGameInformationVariation: eI
        }),
        onClick: II => {
          if (!(0, gI.b)(II)) return;
          const eI = (0, pI.k)(LI);
          uI.g.setItem(eI, LI)
        },
        onMouseEnter: HI.start,
        onMouseLeave: HI.cancel,
        onFocus: HI.start,
        onBlur: HI.cancel,
        style: null !== TI.src ? {
          "--variation-art": `url(${TI.src})`
        } : void 0,
        children: [(0, ZI.jsx)(fI.d, {
          image: TI
        }), XI]
      })
    }
  },
  9430: (II, LI, eI) => {
    eI.d(LI, {
      c: () => pI
    });
    var AI = eI(73),
      XI = eI(1853),
      aI = eI(1905),
      KI = eI(2940),
      SI = eI(1367),
      fI = eI(1864),
      GI = eI(1745),
      uI = eI(1771),
      yI = eI(1309),
      TI = eI.n(yI),
      HI = eI(9424),
      vI = eI(1336);

    function cI(II) {
      let {
        info: LI,
        className: eI
      } = II;
      const {
        statusText: AI,
        rowText: XI
      } = (0, HI.f)();
      return (0, vI.jsxs)("div", {
        className: TI()("GameApprovalInfoDetails", eI),
        children: [(0, vI.jsxs)("div", {
          className: TI()("GameApprovalInfoSummary", LI.overallPassed ? "Passed" : "Failed"),
          children: [(0, vI.jsx)(uI.d, {
            name: LI.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, vI.jsx)("span", {
            children: AI(LI.status)
          })]
        }), LI.rows.length > 0 && (0, vI.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: LI.rows.map((II => {
            const {
              label: LI,
              value: eI
            } = XI(II);
            return (0, vI.jsxs)("div", {
              className: TI()("GameApprovalInfoRow", II.passed ? "Passed" : "Failed"),
              children: [(0, vI.jsx)(uI.d, {
                name: II.passed ? "check" : "xmark"
              }), (0, vI.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, vI.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: LI
                }), null !== eI && (0, vI.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: eI
                })]
              })]
            }, II.kind)
          }))
        })]
      })
    }
    var JI = eI(1438),
      BI = eI(1736),
      hI = eI(1559);

    function pI(II) {
      BI.NotificationProvider.showCustomPopup({
        body: () => (0, vI.jsx)(zI, {
          ...II
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function zI(II) {
      let {
        schematicId: LI,
        canOverride: eI,
        onApprovalChanged: yI
      } = II;
      const {
        t: TI
      } = (0, JI.C)(), {
        userContext: HI
      } = (0, SI.d)(), BI = (0, KI.c)(), [pI, zI] = (0, AI.useState)(null), [dI, CI] = (0, AI.useState)(null), [wI, mI] = (0, AI.useState)(!1), UI = (0, AI.useCallback)((() => {
        CI(null), aI.b.getGameApprovalInfo(HI, LI).then((II => {
          BI.current && zI(II)
        })).catch((II => {
          console.error("Failed to get game approval info", II), BI.current && CI(TI("studio:approvalLoadFailed"))
        }))
      }), [HI, LI, BI, TI]);
      (0, AI.useEffect)((() => {
        UI()
      }), [UI]);
      const sI = II => {
        wI || (mI(!0), aI.b.setGameApproval(HI, LI, II).then((() => {
          null === yI || void 0 === yI || yI(), BI.current && UI()
        })).catch((II => {
          console.error("Failed to set game approval", II)
        })).finally((() => {
          BI.current && mI(!1)
        })))
      };
      return (0, vI.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, vI.jsx)(hI.c, {
          role: "heading",
          "aria-level": 1,
          children: TI("studio:approvalTitle")
        }), !pI && !dI && (0, vI.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, vI.jsx)(fI.e, {})
        }), dI && (0, vI.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: dI
        }), pI && (0, vI.jsxs)(vI.Fragment, {
          children: [(0, vI.jsx)(cI, {
            info: pI
          }), eI && (0, vI.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== pI.manualOverride && (0, vI.jsx)(GI.c, {
              tooltipInner: (0, vI.jsx)("div", {
                children: TI("studio:approvalApproveTooltip")
              }),
              children: (0, vI.jsxs)(XI.k, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  sI(!0)
                },
                disabled: wI,
                children: [(0, vI.jsx)(uI.d, {
                  name: "check"
                }), " ", TI("studio:approvalApprove")]
              })
            }), !1 !== pI.manualOverride && (0, vI.jsx)(GI.c, {
              tooltipInner: (0, vI.jsx)("div", {
                children: TI("studio:approvalDenyTooltip")
              }),
              children: (0, vI.jsxs)(XI.N, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  sI(!1)
                },
                disabled: wI,
                children: [(0, vI.jsx)(uI.d, {
                  name: "xmark"
                }), " ", TI("studio:approvalDeny")]
              })
            }), null !== pI.manualOverride && (0, vI.jsx)(GI.c, {
              tooltipInner: (0, vI.jsx)("div", {
                children: TI("studio:approvalClearOverrideTooltip")
              }),
              children: (0, vI.jsxs)(XI.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  sI(null)
                },
                disabled: wI,
                children: [(0, vI.jsx)(uI.d, {
                  name: "arrows-rotate"
                }), " ", TI("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9424: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      f: () => KI
    });
    var AI = eI(441),
      XI = eI(1438);
    const aI = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function KI() {
      const {
        t: II,
        selectedLanguage: LI
      } = (0, XI.C)();
      return {
        statusText: LI => II(aI[LI]),
        rowText: eI => {
          const aI = (II, eI) => (0, AI.Y)((0, XI.o)(LI.code, II), 0, eI),
            KI = (LI, eI) => null === eI ? LI : II("studio:approvalWithMinDays", {
              value: LI,
              days: eI
            });
          switch (eI.kind) {
            case "ownerAccountAge": {
              const LI = eI.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: II("studio:approvalAccountAgeLabel"),
                value: KI(II(LI, {
                  age: aI(LI, eI.accountAgeMs)
                }), eI.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: II("studio:approvalSinceUnbannedLabel"), value: KI(aI("studio:approvalSinceUnbannedLabel", eI.sinceMs), eI.minDays)
              };
            case "reportHold": {
              const {
                detail: LI
              } = eI;
              if (null === LI) return {
                label: II("studio:approvalUnderInvestigation"),
                value: null
              };
              const AI = LI.weightedReporters.toFixed(1),
                XI = LI.threshold.toFixed(1),
                KI = II("studio:approvalReportHoldLabel", {
                  hours: LI.windowHours
                });
              if (null === LI.heldUntil) return {
                label: KI,
                value: II("studio:approvalReportHoldValue", {
                  weightedReporters: AI,
                  threshold: XI
                })
              };
              const SI = "studio:approvalReportHoldValueHeld";
              return {
                label: KI,
                value: II(SI, {
                  weightedReporters: AI,
                  threshold: XI,
                  time: aI(SI, LI.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function SI(II) {
      return null === II.manualOverride && II.rows.some((II => "reportHold" === II.kind && !II.passed))
    }
  },
  12915: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      e: () => BI
    });
    var AI = eI(707),
      XI = eI(896),
      aI = eI(733),
      KI = eI(1285),
      SI = eI(424),
      fI = eI(2532),
      GI = eI(3030),
      uI = eI(1905),
      yI = eI(1736),
      TI = eI(1374),
      HI = eI(12913),
      vI = eI(1921),
      cI = eI(1950);

    function JI(II, LI) {
      const eI = !0 === LI.debugResult.gameRefused,
        aI = eI || LI.code === AI.o.REQUEST_TO_MATCHMAKING ? (0, HI.h)(LI.message) : null;
      if (null !== aI) return dI(II, II((0, HI.k)(aI)), II(HI.i[aI])), !0;
      if (eI) return async function(II) {
        const {
          gameNameWithVariation: LI,
          lobbyName: eI,
          shownLobbyName: AI
        } = fI.gameBridge.latest("connectedGame"), XI = "classic" === LI && (0, SI.q)(eI) ? AI : await (0, GI.f)(II, LI, eI);
        return "" !== XI ? II("general:cantJoinGame", {
          game: XI
        }) : II("general:cantJoinThisGame")
      }(II).then((eI => {
        dI(II, eI, LI.message)
      })), !0;
      const {
        joinFailure: KI
      } = LI.debugResult, uI = "refused" === (null === KI || void 0 === KI ? void 0 : KI.at) ? KI.code : null;
      return uI === XI.e.reviewLobbyEmpty.code ? (dI(II, II("general:cantJoinThisGame"), XI.e.reviewLobbyEmpty.text), !0) : uI === XI.e.schematicNotPublished.code ? (async function(II, LI) {
        const eI = hI(),
          AI = await zI(eI);
        if (null === AI || AI.gamePublished || !await async function(II) {
            const LI = await TI.userContextManager.getCurrentUserContext();
            return !LI.playerHasRank("developer") || LI.getPlayerName() === II.owner.name
          }(AI)) return void dI(II, II("general:cantJoinThisGame"), LI);
        await pI(II, "rocket-launch", II("studio:gameNotPublishedTitle", {
          game: AI.name
        }), II("studio:publishInStudio"), eI)
      }(II, LI.message), !0) : (uI === XI.e.schematicBanned.code || uI === XI.e.customGameTakenDown.code) && (zI(hI()).then((LI => {
        BI(II, LI)
      })), !0)
    }

    function BI(II, LI) {
      !0 !== (null === LI || void 0 === LI ? void 0 : LI.takenDown) ? dI(II, II("general:cantJoinThisGame"), XI.e.customGameTakenDown.text) : pI(II, "lock", II("studio:gameTakenDownTitle", {
        game: LI.name
      }), II("studio:viewInStudio"), LI.schematicId)
    }

    function hI() {
      return (0, aI.y)(fI.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function pI(II, LI, eI, AI, XI) {
      !0 === await yI.NotificationProvider.showPromptPopup({
        icon: LI,
        title: eI,
        confirmText: AI,
        cancelText: II("general:cancel")
      }).getResult() && (0, vI.navigatePreserveSearch)((0, cI.u)((0, KI.e)(XI), "manage"))
    }
    async function zI(II) {
      try {
        return await uI.b.getGame(await TI.userContextManager.getCurrentUserContext(), II, !0)
      } catch (LI) {
        return (0, uI.c)(LI) || console.error(`Failed to get game ${II}`, LI), null
      }
    }

    function dI(II, LI, eI) {
      yI.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: LI,
        subtitle: eI,
        confirmText: II("general:ok"),
        cancelText: ""
      })
    }
  },
  12913: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      d: () => fI,
      e: () => KI,
      g: () => uI,
      h: () => yI,
      i: () => HI,
      k: () => TI
    });
    var AI = eI(896),
      XI = eI(6925);

    function aI(II) {
      return KI(II) === AI.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function KI(II) {
      return "object" === typeof II && null !== II ? II.code : void 0
    }
    const SI = new Set([AI.e.failedConnectionArgs.code, AI.e.failedConnectionArgs2.code, AI.e.failedConnectionArgs4.code, AI.e.failedConnectionArgs5.code]);

    function fI(II) {
      return "refused" === (null === II || void 0 === II ? void 0 : II.at) && SI.has(II.code)
    }
    let GI = 0;

    function uI() {
      return GI++, 1 === GI ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function yI(II) {
      var LI;
      return null !== (LI = Object.keys(XI.b).find((LI => XI.b[LI] === II))) && void 0 !== LI ? LI : null
    }

    function TI(II) {
      return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const HI = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13120: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => AI
    });
    const AI = "skyblockSkills",
      XI = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);