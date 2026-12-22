export const id = 170;
export const ids = [170];
export const modules = {
  13281: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => MF
    });
    var EF = yF(1546),
      VF = yF(1295),
      UF = yF(1302),
      ZF = yF.n(UF),
      pF = yF(70),
      uF = yF(1984),
      HF = yF(4963),
      NF = yF(1469),
      rF = yF(3966),
      AF = yF(1945),
      CF = yF(4887),
      JF = yF(4633),
      GF = yF(5022),
      eF = yF(1374),
      bF = yF(1343);
    const vF = 15e3,
      QF = 2500;

    function MF(FF) {
      var LF;
      let {
        eventName: yF,
        inPlace: UF = !1,
        children: MF
      } = FF;
      const {
        t: aF
      } = (0, NF.H)(), RF = VF.f[yF], [qF, gF] = (0, pF.useState)((() => Date.now() >= RF.endsAt.getTime())), [fF, tF] = (0, pF.useState)("overall"), XF = function(FF, LF) {
        const {
          userContext: yF,
          isUserContextUpdating: EF
        } = (0, eF.e)(), VF = `${FF}:${LF}`, [UF, ZF] = (0, pF.useState)({
          requestKey: VF,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, pF.useEffect)((() => {
          if (EF) return;
          let UF, pF = !1;
          const HF = async () => {
            if ("visible" === document.visibilityState) try {
              const EF = await uF.b.getGameEventLeaderboard(yF, {
                event: FF,
                scope: LF
              });
              pF || ZF({
                requestKey: VF,
                leaderboard: {
                  status: "loaded",
                  leaderboard: EF
                }
              })
            } catch {
              pF || ZF((FF => FF.requestKey === VF && "loaded" === FF.leaderboard.status ? FF : {
                requestKey: VF,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            pF || (UF = setTimeout(HF, vF))
          };
          return HF(), () => {
            pF = !0, clearTimeout(UF)
          }
        }), [FF, LF, VF, yF, EF]), UF.requestKey === VF ? UF.leaderboard : {
          status: "loading"
        }
      }(yF, fF), kF = function(FF) {
        const LF = (0, pF.useRef)(null),
          yF = (0, pF.useRef)(0),
          EF = (0, pF.useRef)(),
          [VF, UF] = (0, pF.useState)({});
        return (0, pF.useEffect)((() => {
          const VF = null === FF || void 0 === FF ? void 0 : FF.entries;
          if (!VF) return;
          const ZF = new Map(VF.map((FF => [FF.player.name, FF.value]))),
            pF = LF.current;
          if (LF.current = ZF, null === pF) return;
          const uF = {};
          for (const [FF, LF] of ZF) {
            const EF = pF.get(FF);
            void 0 !== EF && LF > EF && (uF[FF] = {
              amount: LF - EF,
              key: yF.current++
            })
          }
          0 !== Object.keys(uF).length && (UF(uF), clearTimeout(EF.current), EF.current = setTimeout((() => {
            UF({})
          }), QF))
        }), [FF]), (0, pF.useEffect)((() => () => {
          clearTimeout(EF.current)
        }), []), VF
      }("loaded" === XF.status ? XF.leaderboard : null), PF = function(FF) {
        const [LF, yF] = (0, pF.useState)(null), EF = "loaded" === FF.status ? FF.leaderboard.goalProgress : void 0;
        return (0, pF.useEffect)((() => {
          EF && yF(EF)
        }), [EF]), LF
      }(XF), nF = rF.g[`profileEffect_${RF.prizePack}`], IF = nF ? null : (0, HF.c)(RF.prizePack);
      if (qF) return null;
      const DF = "loaded" === XF.status ? XF.leaderboard : null,
        WF = null !== (LF = null === DF || void 0 === DF ? void 0 : DF.entries) && void 0 !== LF ? LF : null,
        KF = null !== DF && void 0 !== DF && DF.own && null !== WF && !WF.some((FF => FF.isOwn)) ? DF.own : null;
      return (0, bF.jsx)("section", {
        className: ZF()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: UF
        }),
        children: (0, bF.jsxs)(EF.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, bF.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, bF.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, bF.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, bF.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), aF("gameEvents:live")]
              }), (0, bF.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [aF("gameEvents:endsIn"), (0, bF.jsx)(JF.d, {
                  toTime: RF.endsAt,
                  onReachEndOfCountdown: () => {
                    gF(!0)
                  }
                })]
              })]
            }), (0, bF.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: aF(RF.titleKey)
            }), RF.descriptionKey && (0, bF.jsx)("p", {
              className: "GameEventPanelDescription",
              children: aF(RF.descriptionKey)
            }), (0, bF.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, bF.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(nF || IF) && (0, bF.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [nF && (0, bF.jsx)(nF, {}), IF && (0, bF.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: IF,
                    alt: ""
                  })]
                }), (0, bF.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, bF.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: aF("gameEvents:prize")
                  }), (0, bF.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: aF(RF.prizeNameKey)
                  })]
                })]
              }), (0, bF.jsx)(wF, {
                event: RF,
                progress: PF
              })]
            })]
          }), (0, bF.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, bF.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, bF.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: aF(RF.leaderboard.titleKey)
              }), (0, bF.jsx)(GF.b, {
                ariaLabel: aF("gameEvents:leaderboardScope"),
                options: VF.d.map((FF => ({
                  value: FF,
                  label: aF(`gameEvents:${FF}Scope`)
                }))),
                value: fF,
                onChange: tF
              })]
            }), "loading" === XF.status && (0, bF.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, bF.jsx)(AF.c, {})
            }), ("unavailable" === XF.status || "loaded" === XF.status && null === WF) && (0, bF.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: aF("gameEvents:leaderboardUnavailable")
            }), null !== WF && 0 === WF.length && (0, bF.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: aF("friends" === fF ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== WF && WF.length > 0 && (0, bF.jsx)("ol", {
              className: "GameEventPanelRows",
              children: WF.map((FF => {
                const LF = kF[FF.player.name];
                return (0, bF.jsxs)("li", {
                  className: ZF()("GameEventPanelRow", {
                    GameEventPanelRowOwn: FF.isOwn,
                    GameEventPanelRowTop: FF.rank <= 3
                  }),
                  children: [(0, bF.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", FF.rank]
                  }), (0, bF.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, bF.jsx)(CF.i, {
                      playerSocialPreview: {
                        ...FF.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== LF && (0, bF.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", LF.amount.toLocaleString()]
                  }, LF.key), (0, bF.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: FF.value.toLocaleString()
                  })]
                }, FF.player.name)
              }))
            }), KF && (0, bF.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, bF.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", KF.rank.toLocaleString()]
              }), (0, bF.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: aF("gameEvents:yourPlace")
              }), (0, bF.jsx)("span", {
                className: "GameEventPanelScore",
                children: KF.value.toLocaleString()
              })]
            })]
          }), MF]
        })
      })
    }

    function wF(FF) {
      let {
        event: LF,
        progress: yF
      } = FF;
      const {
        t: EF
      } = (0, NF.H)(), VF = null !== yF && LF.prizeGoals.some(((FF, LF) => yF[LF] >= FF.target));
      let UF = 1 === LF.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return VF && (UF = "gameEvents:prizeEarned"), (0, bF.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, bF.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: EF(UF)
        }), (0, bF.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: LF.prizeGoals.map(((FF, LF) => {
            const VF = null === yF ? null : Math.min(yF[LF], FF.target);
            return (0, bF.jsxs)(pF.Fragment, {
              children: [LF > 0 && (0, bF.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: EF("gameEvents:goalsOr")
              }), (0, bF.jsxs)("div", {
                className: ZF()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: VF === FF.target
                }),
                children: [(0, bF.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: EF(FF.labelKey)
                }), (0, bF.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, bF.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== VF && void 0 !== VF ? VF : 0) / FF.target * 100 + "%"
                    }
                  }), null !== VF && (0, bF.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [VF.toLocaleString(), " / ", FF.target.toLocaleString()]
                  })]
                })]
              })]
            }, FF.board)
          }))
        })]
      })
    }
  },
  13275: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => hL
    });
    var EF = yF(1546),
      VF = yF(430),
      UF = yF(5181),
      ZF = yF(5126),
      pF = yF(5199),
      uF = yF(6500),
      HF = yF(1469),
      NF = yF(36),
      rF = yF(2378),
      AF = yF(1803),
      CF = yF(1936),
      JF = yF(1302),
      GF = yF.n(JF),
      eF = yF(2289),
      bF = yF(70),
      vF = yF(87),
      QF = yF(3104),
      MF = yF(120),
      wF = yF(2134),
      aF = yF(1374),
      RF = yF(6114),
      qF = yF(7023),
      gF = yF(4633),
      fF = yF(2597),
      tF = yF(6477),
      XF = yF(13281),
      kF = yF(2045),
      PF = yF(2105),
      nF = yF(1290),
      IF = yF(1084),
      DF = yF(1182),
      WF = yF(6469),
      KF = yF(1343);

    function cF(FF) {
      let {
        gameNameWithVariation: LF
      } = FF;
      const yF = (0, kF.E)(LF),
        [EF, VF] = (0, bF.useState)(null);
      if ((0, bF.useEffect)((() => {
          if (!yF) return;
          let FF = !0;
          return Promise.all([(0, PF.h)(yF), (0, IF.f)()]).then((LF => {
            let [yF] = LF;
            FF && VF(yF)
          })).catch((FF => {
            console.error(`Failed to load the page copy for ${yF.name}`, FF)
          })), () => {
            FF = !1
          }
        }), [yF]), !yF || !EF || EF.name !== yF.name) return null;
      const UF = (0, PF.f)(EF),
        ZF = new Set((0, nF.d)((0, DF.o)()).map((FF => (0, kF.u)(FF)))),
        pF = EF.similarGames.filter((FF => ZF.has((0, kF.u)(FF))));
      return (0, KF.jsx)("div", {
        className: "GamePageContent",
        children: (0, KF.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, KF.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, KF.jsx)("h2", {
              children: UF.whatIs
            }), EF.whatIs.map((FF => (0, KF.jsx)("p", {
              children: FF
            }, FF)))]
          }), (0, KF.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, KF.jsx)("h2", {
              children: UF.howToPlay
            }), EF.howToPlay.map((FF => (0, KF.jsx)("p", {
              children: FF
            }, FF)))]
          }), (0, KF.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, KF.jsx)("h2", {
              children: UF.features
            }), (0, KF.jsx)("ul", {
              children: EF.features.map((FF => (0, KF.jsx)("li", {
                children: FF
              }, FF)))
            })]
          }), (0, KF.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, KF.jsx)("h2", {
              children: UF.tips
            }), (0, KF.jsx)("ul", {
              children: EF.tips.map((FF => (0, KF.jsx)("li", {
                children: FF
              }, FF)))
            })]
          }), (0, KF.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, KF.jsx)("h2", {
              children: UF.faq
            }), EF.faq.map((FF => {
              let {
                question: LF,
                answer: yF
              } = FF;
              return (0, KF.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, KF.jsx)("h3", {
                  children: LF
                }), (0, KF.jsx)("p", {
                  children: yF
                })]
              }, LF)
            }))]
          }), pF.length > 0 && (0, KF.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, KF.jsx)("h2", {
              children: UF.similarGames
            }), (0, KF.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: pF.map((FF => (0, KF.jsx)("li", {
                children: (0, KF.jsx)(WF.g, {
                  source: {
                    type: "game",
                    gameNameWithVariation: FF
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, FF)))
            })]
          })]
        })
      })
    }
    var mF = yF(1945),
      hF = yF(1824),
      zF = yF(104),
      BF = yF(1984),
      oF = yF(1379),
      sF = yF(7178),
      SF = yF(2224),
      lF = yF(2014),
      OF = yF(2001),
      jF = yF(2129),
      YF = yF(1317),
      xF = yF(1789),
      TF = yF(3070),
      iF = yF(4887),
      dF = yF(725),
      FL = yF(713),
      LL = yF(439),
      yL = yF(1275),
      EL = yF(2038),
      VL = yF(1136),
      UL = yF(1130),
      ZL = yF(15),
      pL = yF(4442),
      uL = yF(1272),
      HL = yF(126),
      NL = yF(4430),
      rL = yF(419),
      AL = yF(9562),
      CL = yF(2992),
      JL = yF(1583);

    function GL(FF) {
      let {
        preview: LF,
        isBroken: yF
      } = FF;
      const EF = null === LF ? null : (0, ZF.e)(LF, "small"),
        VF = (0, UF.e)(null !== EF && void 0 !== EF ? EF : ZF.q);
      return null === LF ? (0, KF.jsx)("div", {
        className: GF()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: yF
        }),
        children: (0, KF.jsx)(hF.b, {
          name: yF ? "triangle-exclamation" : "star"
        })
      }) : (0, KF.jsx)("div", {
        className: GF()("FeaturedGamesPopupSlotThumbnail", uF.g),
        style: (0, uF.e)(VF),
        role: "img",
        "aria-label": LF.name,
        children: (0, KF.jsx)(uF.d, {
          image: VF
        })
      })
    }

    function eL(FF) {
      let {
        schematicId: LF,
        gameName: yF
      } = FF;
      const {
        userContext: EF
      } = (0, aF.e)(), UF = (0, CL.c)(), [ZF, pF] = (0, bF.useState)(null), [uF, HF] = (0, bF.useState)(null), [NF, rF] = (0, bF.useState)(!1), AF = (0, bF.useCallback)((() => {
        HF(null), BF.b.getFeaturedGames(EF).then((FF => {
          UF.current && pF(FF.slots)
        })).catch((FF => {
          console.error("Failed to get featured games", FF), UF.current && HF("Failed to load featured games")
        }))
      }), [EF, UF]);
      (0, bF.useEffect)((() => {
        AF()
      }), [AF]);
      const JF = (FF, LF) => {
        NF || (rF(!0), BF.b.setFeaturedGame(EF, FF, LF).then((() => {
          UF.current && AF()
        })).catch((FF => {
          console.error("Failed to set featured game", FF), UF.current && HF("Failed to update the featured slot")
        })).finally((() => {
          UF.current && rF(!1)
        })))
      };
      return (0, KF.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, KF.jsx)(JL.e, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !ZF && !uF && (0, KF.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, KF.jsx)(mF.c, {})
        }), uF && (0, KF.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: uF
        }), ZF && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: ZF.map((FF => {
              const yF = FF.schematicId === LF,
                EF = null === FF.schematicId,
                {
                  categoryGroup: UF
                } = VF.T[FF.slotId];
              return (0, KF.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, KF.jsx)(GL, {
                  preview: FF.preview,
                  isBroken: !EF
                }), (0, KF.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, KF.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, VF.Ab)(UF), " \xb7 position", " ", (0, VF.V)(FF.slotId, VF.ec) + 1, " of", " ", (0, VF.ac)(UF, VF.ec)]
                  }), EF && (0, KF.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !EF && null !== FF.preview && (0, KF.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: FF.preview.name
                  }), !EF && null === FF.preview && (0, KF.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, KF.jsx)(hF.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, KF.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [EF && (0, KF.jsxs)(CF.l, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      JF(FF.slotId, LF)
                    },
                    disabled: NF,
                    children: [(0, KF.jsx)(hF.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !EF && !yF && (0, KF.jsxs)(CF.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      JF(FF.slotId, LF)
                    },
                    disabled: NF,
                    children: [(0, KF.jsx)(hF.b, {
                      name: "star"
                    }), " Replace"]
                  }), !EF && (0, KF.jsxs)(CF.I, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      JF(FF.slotId, null)
                    },
                    disabled: NF,
                    children: [(0, KF.jsx)(hF.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, FF.slotId)
            }))
          }), (0, KF.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var bL = yF(7284),
      vL = yF(7058);
    const QL = 8,
      ML = 12;

    function wL(FF) {
      let {
        customLobbies: LF,
        favouriteLobbies: yF,
        toggleLikeLobby: EF,
        showReport: VF
      } = FF;
      const [UF, ZF] = (0, bF.useState)(QL);
      return (0, bF.useEffect)((() => {
        if (UF >= LF.length) return;
        let FF = !0;
        return (0, IF.f)().then((() => {
          FF && ZF(UF + ML)
        })), () => {
          FF = !1
        }
      }), [UF, LF.length]), (0, KF.jsx)(KF.Fragment, {
        children: LF.slice(0, UF).map((FF => (0, KF.jsx)(vL.f, {
          customLobby: FF,
          favouriteLobbies: yF,
          toggleLikeLobby: EF,
          showReport: VF
        }, FF.name)))
      })
    }
    var aL = yF(7063),
      RL = yF(7071),
      qL = yF(7038),
      gL = yF(2160),
      fL = yF(7217),
      tL = yF(3096),
      XL = yF(1255),
      kL = yF(2184);
    var PL = yF(13084);
    var nL = yF(130);
    const IL = {
      skyblock: [yF(13290).e]
    };
    var DL = yF(698);
    const WL = {
      listedVariations: null,
      backgroundImage: ZF.q,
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

    function KL(FF, LF) {
      const yF = HL.j[FF.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, ZF.e)(FF, "large"),
        badges: [],
        category: FF.gameCategory,
        title: void 0 !== (null === yF || void 0 === yF ? void 0 : yF.title) ? LF(yF.title) : FF.name,
        variationTitle: null,
        description: void 0 !== (null === yF || void 0 === yF ? void 0 : yF.description) ? LF(yF.description) : FF.description,
        ownerSocialPreviewWithoutLocation: "owner" in FF ? FF.owner : null,
        ccu: FF.ccu,
        favourites: FF.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in FF ? FF.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function cL(FF) {
      var LF, yF, EF;
      return null !== (LF = null !== (yF = (0, nL.j)() ? function(FF) {
        for (const [LF, yF] of Object.entries(IL)) {
          const EF = [LF, ...yF.map((FF => (0, LL.zb)(LF, FF)))];
          if (EF.includes(FF)) return EF
        }
        return null
      }(FF) : null) && void 0 !== yF ? yF : null === (EF = HL.b[FF]) || void 0 === EF ? void 0 : EF.listedVariations) && void 0 !== LF ? LF : null
    }
    const mL = (0, NL.b)() ? (0, bF.lazy)((() => Promise.all([yF.e(314), yF.e(308), yF.e(312), yF.e(316), yF.e(295)]).then((() => yF(44481))))) : null;

    function hL() {
      const {
        gameNameWithVariation: FF
      } = (0, lF.s)();
      if ((0, bF.useEffect)(gL.t, []), FF && (0, dF.n)(FF)) return (0, KF.jsx)(zL, {
        urlId: FF
      }, FF);
      const LF = FF && (0, FL.e)(FF) ? FF : "firstParty";
      return (0, KF.jsx)(oL, {}, LF)
    }

    function zL(FF) {
      let {
        urlId: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), {
        userContext: EF,
        isUserContextUpdating: VF
      } = (0, aF.e)(), UF = (0, bF.useMemo)((() => (0, SF.h)(LF)), [LF]);
      (0, bF.useMemo)((() => {
        if (null === UF) return;
        const FF = oF.userContextManager.peekCurrentUserContext();
        (null !== FF ? BF.b.getGame(FF, UF.schematicId) : oF.userContextManager.getCurrentUserContext().then((FF => BF.b.getGame(FF, UF.schematicId)))).catch((FF => {
          null === (0, BF.e)(FF) && console.error(`Failed to get the custom game ${UF.schematicId}`, FF), (0, SF.g)(LF)
        }))
      }), [UF, LF]);
      const [ZF, pF] = (0, bF.useState)(null), uF = (0, sF.b)();
      (0, bF.useEffect)((() => {
        if (null !== UF || VF) return;
        let FF = !0;
        return BF.b.getGameByUrlId(EF, LF).then((EF => {
          FF && (EF.takenDown ? BL(yF, EF) : pF({
            urlId: LF,
            game: EF
          }))
        })).catch((EF => {
          const VF = null !== (0, BF.e)(EF);
          VF || console.error(`Failed to find the custom game with urlId ${LF}`, EF), FF && (VF ? BL(yF, null) : (0, OF.navigateToHomePage)())
        })), () => {
          FF = !1
        }
      }), [LF, UF, VF, EF, yF]);
      const NF = null !== UF && void 0 !== UF ? UF : (null === ZF || void 0 === ZF ? void 0 : ZF.urlId) === LF ? ZF.game : null;
      return null === NF ? (0, KF.jsx)(mF.c, {}) : uF ? (0, KF.jsx)(oL, {
        gameNameWithVariation: (0, FL.s)(NF.schematicId),
        knownCustomGame: NF
      }, NF.schematicId) : null
    }

    function BL(FF, LF) {
      (0, OF.navigateToHomePage)(), (0, PL.g)(FF, LF)
    }

    function oL(FF) {
      var LF, yF, pF, JF, PF, nF, IF, DF;
      let {
        gameNameWithVariation: WF,
        knownCustomGame: mF = null
      } = FF;
      const {
        t: oF
      } = (0, HF.H)();
      (0, pL.i)();
      const sF = (0, pL.n)(),
        {
          userContext: SF,
          isUserContextUpdating: YF
        } = (0, aF.e)(),
        dF = (0, qL.f)(),
        NL = (0, OF.useNavigatePreserveSearch)(),
        CL = (0, lF.s)(),
        JL = (0, bF.useMemo)((() => WF ? {
          gameNameWithVariation: WF
        } : CL), [WF, CL]),
        GL = (0, VL.m)(JL),
        QL = (0, bF.useMemo)((() => {
          const FF = function(FF) {
            var LF, yF;
            const EF = cL(FF);
            if (!EF || 0 === EF.length || EF.includes(FF)) return FF;
            const VF = NF.g.getItem((0, QF.k)(FF));
            return VF && EF.includes(VF) ? VF : null !== (LF = null === (yF = HL.b[FF]) || void 0 === yF ? void 0 : yF.defaultListedVariation) && void 0 !== LF ? LF : EF[0]
          }(GL.gameNameWithVariation);
          return FF === GL.gameNameWithVariation ? GL : {
            ...GL,
            gameNameWithVariation: FF
          }
        }), [GL]);
      (0, bF.useEffect)((() => {
        const FF = GL.gameNameWithVariation;
        QL.gameNameWithVariation !== FF && FF !== (0, LL.Cb)(FF) && NL((0, kF.y)(QL.gameNameWithVariation), {
          replace: !0
        })
      }), [QL.gameNameWithVariation, GL.gameNameWithVariation, NL]);
      const ML = (0, tL.q)({
        kind: "play",
        gameNameWithVariation: QL.gameNameWithVariation,
        lobbyName: null
      });
      var gL;
      gL = GL.gameNameWithVariation, (0, bF.useEffect)((() => {
        if (!XL.c.has(gL)) return kL.e.setViewingGame(gL), () => {
          kL.e.setViewingGame(null)
        }
      }), [gL]);
      const [PL, nL] = (0, bF.useState)(""), IL = bF.useRef(null), [hL, zL] = (0, bF.useState)(), oL = (0, FL.e)(QL.gameNameWithVariation), SL = (0, bF.useMemo)((() => oL ? null : function(FF, LF, yF) {
        var EF, VF;
        const UF = HL.b[FF];
        return (0, DL.J)(UF) ? null : {
          listedVariations: cL(FF),
          backgroundImage: (0, ZF.l)(FF, (0, ZF.d)(UF)),
          badges: (0, rF.filterBadges)(UF.badges),
          category: UF.type,
          title: yF(UF.title),
          variationTitle: UF.variationTitle ? yF(UF.variationTitle) : null,
          description: yF(UF.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== LF ? null !== (EF = LF[FF]) && void 0 !== EF ? EF : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: UF.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: UF.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (VF = UF.canCreateCustomLobbies) || void 0 === VF || VF,
          countdownInformation: (0, QF.j)(FF)
        }
      }(QL.gameNameWithVariation, sF, oF)), [oL, QL.gameNameWithVariation, sF, oF]), [lL, OL] = (0, bF.useState)(!1), [jL, YL] = (0, bF.useState)(null), [xL, TL] = (0, bF.useState)((() => mF ? KL(mF, oF) : WL)), iL = null !== SL && void 0 !== SL ? SL : xL, [dL] = (0, bF.useState)(iL === WL), Fy = (0, UF.e)(iL.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Ly,
        recentlyPlayedCustomLobbies: yy
      } = (0, bF.useMemo)((() => function(FF, LF, yF, EF) {
        var VF;
        const UF = FF => {
            const yF = (0, FL.k)(FF),
              EF = LF.find((LF => "custom" === LF.type ? LF.schematicId === yF : LF.gameNameWithVariation === FF));
            return EF ? [...EF.recentLobbies] : []
          },
          ZF = (0, rF.getRecentGameNameWithVariationLobbiesKey)(FF),
          pF = null !== (VF = NF.g.getItem(ZF)) && void 0 !== VF ? VF : [],
          uF = [...UF(FF), ...pF],
          HF = [];
        for (const NF of uF)(0, rL.v)(NF) && !HF.includes(NF) && HF.push(NF);
        let AF = uF;
        if (yF) {
          const FF = UF("classic_worlds"),
            LF = uF.filter((LF => !FF.includes(LF)));
          AF = [...FF, ...LF]
        }
        const CF = [],
          JF = !1 === EF ? [] : AF;
        for (const NF of JF)(0, rL.v)(NF) || CF.includes(NF) || CF.push(NF);
        return {
          recentlyPlayedPublicLobbies: HF,
          recentlyPlayedCustomLobbies: CF
        }
      }(QL.gameNameWithVariation, dF, iL.showWorldsInsteadOfCustomLobbies, iL.canCreateCustomLobbies)), [QL.gameNameWithVariation, dF, iL.showWorldsInsteadOfCustomLobbies, iL.canCreateCustomLobbies]), [Ey, Vy] = (0, bF.useState)(!0), [Uy, Zy] = (0, bF.useState)([]), [py, uy] = (0, bF.useState)(null), [Hy, Ny] = (0, bF.useState)("explore"), ry = (0, bF.useRef)(!1), Ay = (0, bF.useCallback)((FF => {
        (0, vF.unstable_batchedUpdates)((() => {
          zL(FF), TL((LF => ({
            ...KL(FF, oF),
            isFavourite: LF.isFavourite
          })))
        }))
      }), [oF]);
      (0, bF.useEffect)((() => {
        null === ZL.b.get("gameEntrySource") && (0, ZL.h)("gameInformationPageDirect")
      }), []);
      const Cy = (0, bF.useRef)(null);
      (0, bF.useEffect)((() => {
        const FF = FF => {
            Cy.current = FF.target instanceof Element ? FF.target.closest("a, button") : null
          },
          LF = FF => {
            "Tab" === FF.key && (Cy.current = null)
          };
        return document.addEventListener("pointerdown", FF, !0), document.addEventListener("keydown", LF, !0), () => {
          document.removeEventListener("pointerdown", FF, !0), document.removeEventListener("keydown", LF, !0)
        }
      }), []), (0, RF.c)("Enter", (FF => {
        const LF = FF.target instanceof Element ? FF.target : null;
        if (FF.defaultPrevented || null !== LF && void 0 !== LF && LF.closest("input, textarea, select")) return;
        const yF = null === LF || void 0 === LF ? void 0 : LF.closest("a, button");
        yF && yF !== Cy.current || (FF.preventDefault(), gy())
      })), (0, qF.b)(OF.navigateToHomePage);
      const Jy = Ly.length > 0 || yy.length > 0,
        Gy = Ly[0],
        ey = ML.asksLeader || !iL.useRejoinLastLobbyButton || 0 === Ly.length,
        by = oL && null === iL.ownerSocialPreviewWithoutLocation,
        vy = SF.getPlayerName() === (null === hL || void 0 === hL || null === (LF = hL.owner) || void 0 === LF ? void 0 : LF.name),
        Qy = SF.playerHasRank("developer") || SF.playerHasRank("admin") && vy ? (0, yL.i)(QL.gameNameWithVariation, !0) : null,
        My = null !== (yF = null === (pF = iL.badges.find((FF => "event" === FF.type))) || void 0 === pF ? void 0 : pF.event) && void 0 !== yF ? yF : null,
        wy = ey ? CF.i : CF.d,
        ay = function(FF, LF, yF, EF) {
          const VF = void 0 === LF || yF ? null : EF("homePage:rejoinLobbyNumber", {
            number: LF
          });
          return FF.length > 0 ? {
            target: FF,
            label: EF("general:join"),
            reserveLabel: VF
          } : {
            target: LF,
            label: null !== VF && void 0 !== VF ? VF : EF("general:join"),
            reserveLabel: null
          }
        }(PL, Gy, !ey, oF),
        Ry = (0, KF.jsx)(AF.e, {
          tooltipInner: (0, KF.jsx)("div", {
            children: oF("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, KF.jsx)(wy, {
            className: "GameInformationButton",
            padDefaultFocus: ey,
            disabled: ML.requested,
            onClick: () => {
              gy()
            },
            children: (0, KF.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [ey && !ML.requested && (0, KF.jsxs)(KF.Fragment, {
                children: [(0, KF.jsx)(hF.b, {
                  name: "play"
                }), " "]
              }), (0, tL.d)(oF, ML, "homePage:quickPlay")]
            })
          })
        });
      (0, bF.useEffect)((() => {
        if (!oL || YF) return;
        let FF = !0;
        const LF = (0, FL.k)(QL.gameNameWithVariation);
        return BF.b.getGame(SF, LF).then((LF => {
          FF && (LF.takenDown ? YL({
            ownGame: LF
          }) : Ay(LF))
        })).catch((LF => {
          const yF = null !== (0, BF.e)(LF);
          yF || console.error("Failed to get Custom Game information", LF), FF && (yF ? YL({
            ownGame: null
          }) : (0, OF.navigateToHomePage)())
        })), BF.b.getFavouriteGames(SF).then((yF => {
          FF && TL((FF => ({
            ...FF,
            isFavourite: yF.includes(LF)
          })))
        })).catch((LF => {
          console.error("Failed to get favourite games", LF), FF && OL(!0)
        })), () => {
          FF = !1
        }
      }), [oL, YF, QL.gameNameWithVariation, Ay, SF]), (0, bF.useEffect)((() => {
        null !== jL && BL(oF, jL.ownGame)
      }), [jL, oF]);
      const qy = !oL && null === SL;

      function gy(FF) {
        (0, tL.m)(QL.gameNameWithVariation, null !== FF && void 0 !== FF ? FF : null, "game_page", void 0 !== FF) || function(FF) {
          (0, fL.e)();
          const LF = void 0 === FF ? (0, UL.i)() : null;
          NL(null !== LF && void 0 !== LF ? LF : (0, MF.e)(QL.gameNameWithVariation, FF))
        }(FF)
      }(0, bF.useEffect)((() => {
        qy && (0, OF.navigateToHomePage)()
      }), [qy]), (0, bF.useEffect)((() => {
        if (!1 === iL.canCreateCustomLobbies) return;
        let FF = !0;
        return null !== iL.showWorldsInsteadOfCustomLobbies && !1 === YF && (Vy(!0), BF.b.getFavouriteLobbies(SF).then((FF => {
          uy(FF)
        })), BF.b.getOpenCustomLobbies(SF, {
          gameNameWithVariation: iL.showWorldsInsteadOfCustomLobbies ? "classic" : QL.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Hy,
          onlyFavouriteLobbies: "favourite" === Hy
        }).then((LF => {
          FF && (0, vF.unstable_batchedUpdates)((() => {
            Zy(LF), Vy(!1)
          }))
        })).catch((LF => {
          console.error("Failed to get open custom lobbies", LF), FF && Vy(!1)
        }))), () => {
          FF = !1
        }
      }), [YF, QL, Hy, iL.showWorldsInsteadOfCustomLobbies, iL.canCreateCustomLobbies, SF]);
      const fy = (0, bF.useCallback)((async FF => {
          try {
            if (!py) return;
            py.includes(FF) ? (BF.b.unfavouriteLobby(SF, FF), uy(py.filter((LF => LF !== FF)))) : (BF.b.favouriteLobby(SF, FF).catch((FF => {
              console.error("Failed to favourite lobby", FF)
            })), uy([...py, FF]))
          } catch (LF) {
            console.error("Failed to like lobby", LF)
          }
        }), [SF, py]),
        ty = (null === hL || void 0 === hL ? void 0 : hL.schematicId) === (0, FL.k)(GL.gameNameWithVariation) ? hL : null,
        Xy = ty && (0, kF.I)(GL.gameNameWithVariation, (FF => oF(FF)), ty);
      (0, jF.h)(ty && (0, kF.y)(GL.gameNameWithVariation, ty));
      const ky = zF.featureFlags.canUseCustomLobbies && !0 === iL.canCreateCustomLobbies;
      (0, bF.useEffect)((() => {
        ky && (0, TF.k)()
      }), [ky]);
      const Py = (0, KF.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, KF.jsx)(cF, {
          gameNameWithVariation: QL.gameNameWithVariation
        })
      });
      return (0, KF.jsx)(KF.Fragment, {
        children: (0, KF.jsxs)("article", {
          className: GF()("GameInformation", {
            GameInformationFadeIn: dL,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (JF = iL.countdownInformation) || void 0 === JF ? void 0 : JF.type)
          }),
          children: [Xy && (0, KF.jsx)(wF.c, {
            meta: Xy
          }), (0, KF.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, KF.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, KF.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, KF.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, KF.jsx)("div", {
                  className: GF()("GameInformationTopBackgroundImage", uF.g),
                  style: (0, uF.e)(Fy),
                  children: (0, KF.jsx)(uF.d, {
                    image: Fy
                  })
                })]
              }), (0, KF.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, KF.jsx)(bL.d, {
                  gamePage: !0
                }), (0, KF.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, KF.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, KF.jsxs)("div", {
                      className: GF()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: by
                      }),
                      children: [iL.badges.map((FF => (0, KF.jsx)(EF.d, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${FF.type}`,
                        children: (0, KF.jsx)(tF.e, {
                          badge: FF
                        })
                      }, FF.type))), oL && (0, KF.jsx)(EF.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, KF.jsx)(fF.b, {
                          text: (0, VF.sb)({
                            type: "playerCrafted"
                          })
                        })
                      }), iL.category && (0, KF.jsx)(EF.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, KF.jsx)(fF.b, {
                          text: [{
                            str: (0, VF.tb)(iL.category).toUpperCase()
                          }]
                        })
                      }), null !== iL.ccu && (0, KF.jsxs)(EF.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, KF.jsx)(hF.b, {
                          name: "user"
                        }), (0, rL.C)(iL.ccu), " online"]
                      }), null !== iL.ownerSocialPreviewWithoutLocation && (0, KF.jsxs)(EF.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, KF.jsx)("span", {
                          children: "Made by"
                        }), (0, KF.jsx)(iF.i, {
                          playerSocialPreview: {
                            ...iL.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), by && (0, KF.jsxs)(EF.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, KF.jsx)("span", {
                          children: "Made by"
                        }), (0, KF.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== iL.favourites && (null !== iL.isFavourite || oL && !lL) && (0, KF.jsx)(CF.q, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== ry.current && (ry.current = !0, null !== iL.isFavourite)) {
                              const FF = (0, FL.k)(QL.gameNameWithVariation);
                              let LF;
                              iL.isFavourite ? (LF = -1, BF.b.unfavouriteGame(SF, FF).catch((FF => {
                                console.error("Failed to get unfavourite game", FF)
                              })).finally((() => {
                                ry.current = !1
                              }))) : (LF = 1, BF.b.favouriteGame(SF, FF).catch((FF => {
                                console.error("Failed to get favourite game", FF)
                              })).finally((() => {
                                ry.current = !1
                              }))), TL((FF => ({
                                ...FF,
                                isFavourite: !FF.isFavourite
                              }))), TL((FF => ({
                                ...FF,
                                favourites: FF.favourites + LF
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (PF = iL.isFavourite) && void 0 !== PF && PF,
                        disabled: null === iL.isFavourite,
                        className: GF()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === iL.isFavourite
                        })
                      }, null === iL.isFavourite ? "pending" : "known"), oL && !by && zF.featureFlags.useSocialFeatures && !vy && (0, KF.jsx)(aL.e, {
                        targetType: "customGame",
                        targetId: (0, FL.k)(QL.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), Qy && (oL || (0, uL.g)(Qy)) && (0, KF.jsxs)(CF.i, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          NL((0, EL.p)(Qy))
                        },
                        children: [(0, KF.jsx)(hF.b, {
                          name: "star-christmas"
                        }), " ", oF("studio:viewInStudio")]
                      }), oL && SF.playerHasRank("developer") && (0, KF.jsxs)(CF.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, AL.b)({
                            schematicId: (0, FL.k)(QL.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, KF.jsx)(hF.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), oL && SF.playerHasRank("developer") && (0, KF.jsxs)(CF.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          xF.NotificationProvider.showCustomPopup({
                            body: () => (0, KF.jsx)(eL, {
                              schematicId: (0, FL.k)(QL.gameNameWithVariation),
                              gameName: iL.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, KF.jsx)(hF.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (nF = iL.countdownInformation) || void 0 === nF ? void 0 : nF.type) && (0, KF.jsxs)(EF.d, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, KF.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, KF.jsx)(gF.d, {
                            toTime: iL.countdownInformation.countdownToTime
                          })]
                        }), (0, KF.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: iL.countdownInformation.previewText
                        })]
                      })]
                    }, by ? "pending" : "shown"), (0, KF.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, KF.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, KF.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [iL.title, " ", iL.variationTitle && (null === (IF = HL.b[QL.gameNameWithVariation]) || void 0 === IF ? void 0 : IF.variationThumbnailUseBigRatio) && (0, KF.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: iL.variationTitle
                          })]
                        })
                      }), iL.listedVariations && iL.listedVariations.length > 1 && (0, KF.jsx)("div", {
                        className: GF()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (DF = HL.b[QL.gameNameWithVariation]) || void 0 === DF ? void 0 : DF.variationThumbnailUseBigRatio
                        }),
                        children: iL.listedVariations.map((FF => {
                          var LF, yF;
                          return (0, KF.jsxs)(sL, {
                            variation: FF,
                            isSelected: QL.gameNameWithVariation === FF,
                            children: [null !== sF && (0, KF.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, KF.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, KF.jsx)(hF.b, {
                                  name: "user"
                                }), " ", (0, rL.C)(null !== (LF = sF[FF]) && void 0 !== LF ? LF : 0)]
                              })
                            }), (0, KF.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: oF(null !== (yF = HL.b[FF].variationTitle) && void 0 !== yF ? yF : HL.b[FF].title)
                            }), (0, KF.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, rF.filterBadges)(HL.b[FF].badges).map((FF => (0, KF.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + FF.type,
                                children: (0, KF.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, KF.jsx)(tF.e, {
                                    badge: FF
                                  })
                                })
                              }, FF.type)))
                            })]
                          }, FF)
                        }))
                      })]
                    }), iL.description && (0, KF.jsx)("p", {
                      className: "GameInformationDescription",
                      children: iL.description
                    })]
                  }), (0, KF.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, KF.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!ey && (0, KF.jsx)(AF.e, {
                        tooltipInner: (0, KF.jsx)("div", {
                          children: oF("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, KF.jsx)(CF.i, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            gy(Gy)
                          },
                          children: (0, KF.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, KF.jsx)(hF.b, {
                              name: "play"
                            }), " ", oF("homePage:rejoinLobbyNumber", {
                              number: Gy
                            })]
                          })
                        })
                      }), ey && Ry]
                    }), (0, KF.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!ey && Ry, (0, KF.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, KF.jsx)(hF.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, KF.jsx)(eF.e, {
                          className: "JoinLobbyInput",
                          placeholderText: oF("homePage:lobbyName"),
                          maxLength: rL.A,
                          domRef: IL,
                          onValueChange: FF => {
                            FF = (0, rL.X)(FF), nL(FF)
                          },
                          onEnter: () => {
                            gy(ay.target)
                          }
                        }), (0, KF.jsx)(CF.d, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            gy(ay.target)
                          },
                          children: (0, KF.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, KF.jsx)("span", {
                              children: ay.label
                            }), null !== ay.reserveLabel && (0, KF.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: ay.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, KF.jsxs)("section", {
                      className: GF()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Jy
                      }),
                      children: [(0, KF.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, KF.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, KF.jsx)(hF.b, {
                            name: "clock-rotate-left"
                          }), Jy && (0, KF.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: oF("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, KF.jsx)(RL.d, {
                        lobbyGroups: [Ly, yy],
                        onLobbyClick: FF => {
                          gy(FF)
                        },
                        keyPrefix: QL.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== My && (0, KF.jsx)(XF.c, {
                eventName: My,
                children: mL && !oL && (0, KF.jsx)(bF.Suspense, {
                  fallback: null,
                  children: (0, KF.jsx)(mL, {
                    gameNameWithVariation: QL.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), iL.description && (0, KF.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: iL.description
              }), mL && null === My && !oL && (0, KF.jsx)(bF.Suspense, {
                fallback: null,
                children: (0, KF.jsx)(mL, {
                  gameNameWithVariation: QL.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), ky && (0, KF.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, KF.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, KF.jsxs)("div", {
                  className: GF()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === iL.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === iL.showWorldsInsteadOfCustomLobbies && (0, KF.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, KF.jsx)(hF.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, KF.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, KF.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), oF("game:worlds")]
                    })]
                  }), !1 === iL.showWorldsInsteadOfCustomLobbies && (0, KF.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, KF.jsx)(hF.b, {
                      name: "joystick"
                    }), (0, KF.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, KF.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), oF("homePage:customLobbies")]
                    })]
                  }), (0, KF.jsx)(CF.R, {
                    onClick: () => {
                      Ny("explore")
                    },
                    active: "explore" === Hy,
                    children: oF("general:explore")
                  }), (0, KF.jsx)(CF.R, {
                    onClick: () => {
                      Ny("favourite")
                    },
                    active: "favourite" === Hy,
                    children: oF("homePage:favouriteLobbies")
                  }), (0, KF.jsx)(CF.R, {
                    onClick: () => {
                      Ny("owned")
                    },
                    active: "owned" === Hy,
                    children: oF("homePage:ownedLobbies")
                  })]
                }), (0, KF.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, KF.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, KF.jsx)(vL.c, {
                      label: "Create",
                      gameNameWithVariation: QL.gameNameWithVariation,
                      onClick: () => {
                        (0, TF.i)(QL.gameNameWithVariation)
                      }
                    }), !0 === Ey && (0, KF.jsx)(vL.j, {}), !1 === Ey && (0, KF.jsx)(wL, {
                      customLobbies: Uy,
                      favouriteLobbies: py,
                      toggleLikeLobby: fy,
                      showReport: zF.featureFlags.useSocialFeatures && "owned" !== Hy
                    })]
                  }), Py]
                })]
              })
            })]
          }), !ky && Py]
        })
      })
    }

    function sL(FF) {
      let {
        variation: LF,
        isSelected: yF,
        children: VF
      } = FF;
      const HF = HL.b[LF],
        rF = (0, ZF.l)(LF, (0, ZF.n)(HF)),
        AF = (0, UF.e)(rF),
        CF = (0, pF.d)([(0, ZF.h)(LF, (0, ZF.d)(HF))]);
      return (0, KF.jsxs)(EF.d, {
        as: OF.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, kF.y)(LF),
        replace: !0,
        className: GF()("GameInformationVariation", uF.g, {
          SelectedGameInformationVariation: yF
        }),
        onClick: FF => {
          if (!(0, YF.c)(FF)) return;
          const yF = (0, QF.k)(LF);
          NF.g.setItem(yF, LF)
        },
        onMouseEnter: CF.start,
        onMouseLeave: CF.cancel,
        onFocus: CF.start,
        onBlur: CF.cancel,
        style: null !== AF.src ? {
          "--variation-art": `url(${AF.src})`
        } : void 0,
        children: [(0, KF.jsx)(uF.d, {
          image: AF
        }), VF]
      })
    }
  },
  9562: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => QF
    });
    var EF = yF(70),
      VF = yF(1936),
      UF = yF(1984),
      ZF = yF(2992),
      pF = yF(1374),
      uF = yF(1945),
      HF = yF(1803),
      NF = yF(1824),
      rF = yF(1302),
      AF = yF.n(rF),
      CF = yF(9556),
      JF = yF(1343);

    function GF(FF) {
      let {
        info: LF,
        className: yF
      } = FF;
      const {
        statusText: EF,
        rowText: VF
      } = (0, CF.e)();
      return (0, JF.jsxs)("div", {
        className: AF()("GameApprovalInfoDetails", yF),
        children: [(0, JF.jsxs)("div", {
          className: AF()("GameApprovalInfoSummary", LF.overallPassed ? "Passed" : "Failed"),
          children: [(0, JF.jsx)(NF.b, {
            name: LF.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, JF.jsx)("span", {
            children: EF(LF.status)
          })]
        }), LF.rows.length > 0 && (0, JF.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: LF.rows.map((FF => {
            const {
              label: LF,
              value: yF
            } = VF(FF);
            return (0, JF.jsxs)("div", {
              className: AF()("GameApprovalInfoRow", FF.passed ? "Passed" : "Failed"),
              children: [(0, JF.jsx)(NF.b, {
                name: FF.passed ? "check" : "xmark"
              }), (0, JF.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, JF.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: LF
                }), null !== yF && (0, JF.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: yF
                })]
              })]
            }, FF.kind)
          }))
        })]
      })
    }
    var eF = yF(1469),
      bF = yF(1789),
      vF = yF(1583);

    function QF(FF) {
      bF.NotificationProvider.showCustomPopup({
        body: () => (0, JF.jsx)(MF, {
          ...FF
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function MF(FF) {
      let {
        schematicId: LF,
        canOverride: yF,
        onApprovalChanged: rF
      } = FF;
      const {
        t: AF
      } = (0, eF.H)(), {
        userContext: CF
      } = (0, pF.e)(), bF = (0, ZF.c)(), [QF, MF] = (0, EF.useState)(null), [wF, aF] = (0, EF.useState)(null), [RF, qF] = (0, EF.useState)(!1), gF = (0, EF.useCallback)((() => {
        aF(null), UF.b.getGameApprovalInfo(CF, LF).then((FF => {
          bF.current && MF(FF)
        })).catch((FF => {
          console.error("Failed to get game approval info", FF), bF.current && aF(AF("studio:approvalLoadFailed"))
        }))
      }), [CF, LF, bF, AF]);
      (0, EF.useEffect)((() => {
        gF()
      }), [gF]);
      const fF = FF => {
        RF || (qF(!0), UF.b.setGameApproval(CF, LF, FF).then((() => {
          null === rF || void 0 === rF || rF(), bF.current && gF()
        })).catch((FF => {
          console.error("Failed to set game approval", FF)
        })).finally((() => {
          bF.current && qF(!1)
        })))
      };
      return (0, JF.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, JF.jsx)(vF.e, {
          role: "heading",
          "aria-level": 1,
          children: AF("studio:approvalTitle")
        }), !QF && !wF && (0, JF.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, JF.jsx)(uF.c, {})
        }), wF && (0, JF.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: wF
        }), QF && (0, JF.jsxs)(JF.Fragment, {
          children: [(0, JF.jsx)(GF, {
            info: QF
          }), yF && (0, JF.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== QF.manualOverride && (0, JF.jsx)(HF.e, {
              tooltipInner: (0, JF.jsx)("div", {
                children: AF("studio:approvalApproveTooltip")
              }),
              children: (0, JF.jsxs)(VF.i, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  fF(!0)
                },
                disabled: RF,
                children: [(0, JF.jsx)(NF.b, {
                  name: "check"
                }), " ", AF("studio:approvalApprove")]
              })
            }), !1 !== QF.manualOverride && (0, JF.jsx)(HF.e, {
              tooltipInner: (0, JF.jsx)("div", {
                children: AF("studio:approvalDenyTooltip")
              }),
              children: (0, JF.jsxs)(VF.I, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  fF(!1)
                },
                disabled: RF,
                children: [(0, JF.jsx)(NF.b, {
                  name: "xmark"
                }), " ", AF("studio:approvalDeny")]
              })
            }), null !== QF.manualOverride && (0, JF.jsx)(HF.e, {
              tooltipInner: (0, JF.jsx)("div", {
                children: AF("studio:approvalClearOverrideTooltip")
              }),
              children: (0, JF.jsxs)(VF.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  fF(null)
                },
                disabled: RF,
                children: [(0, JF.jsx)(NF.b, {
                  name: "arrows-rotate"
                }), " ", AF("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9556: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      e: () => ZF
    });
    var EF = yF(439),
      VF = yF(1469);
    const UF = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function ZF() {
      const {
        t: FF,
        selectedLanguage: LF
      } = (0, VF.H)();
      return {
        statusText: LF => FF(UF[LF]),
        rowText: yF => {
          const UF = (FF, yF) => (0, EF.T)((0, VF.q)(LF.code, FF), 0, yF),
            ZF = (LF, yF) => null === yF ? LF : FF("studio:approvalWithMinDays", {
              value: LF,
              days: yF
            });
          switch (yF.kind) {
            case "ownerAccountAge": {
              const LF = yF.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: FF("studio:approvalAccountAgeLabel"),
                value: ZF(FF(LF, {
                  age: UF(LF, yF.accountAgeMs)
                }), yF.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: FF("studio:approvalSinceUnbannedLabel"), value: ZF(UF("studio:approvalSinceUnbannedLabel", yF.sinceMs), yF.minDays)
              };
            case "reportHold": {
              const {
                detail: LF
              } = yF;
              if (null === LF) return {
                label: FF("studio:approvalUnderInvestigation"),
                value: null
              };
              const EF = LF.weightedReporters.toFixed(1),
                VF = LF.threshold.toFixed(1),
                ZF = FF("studio:approvalReportHoldLabel", {
                  hours: LF.windowHours
                });
              if (null === LF.heldUntil) return {
                label: ZF,
                value: FF("studio:approvalReportHoldValue", {
                  weightedReporters: EF,
                  threshold: VF
                })
              };
              const pF = "studio:approvalReportHoldValueHeld";
              return {
                label: ZF,
                value: FF(pF, {
                  weightedReporters: EF,
                  threshold: VF,
                  time: UF(pF, LF.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function pF(FF) {
      return null === FF.manualOverride && FF.rows.some((FF => "reportHold" === FF.kind && !FF.passed))
    }
  },
  13084: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => eF,
      g: () => bF
    });
    var EF = yF(683),
      VF = yF(870),
      UF = yF(713),
      ZF = yF(1275),
      pF = yF(419),
      uF = yF(2639),
      HF = yF(3104),
      NF = yF(1984),
      rF = yF(1789),
      AF = yF(1379),
      CF = yF(13076),
      JF = yF(2001),
      GF = yF(2038);

    function eF(FF, LF) {
      const yF = !0 === LF.debugResult.gameRefused,
        UF = yF || LF.code === EF.q.REQUEST_TO_MATCHMAKING ? (0, CF.p)(LF.message) : null;
      if (null !== UF) return wF(FF, FF((0, CF.v)(UF)), FF(CF.t[UF])), !0;
      if (yF) return async function(FF) {
        const {
          gameNameWithVariation: LF,
          lobbyName: yF,
          shownLobbyName: EF
        } = uF.gameBridge.latest("connectedGame"), VF = "classic" === LF && (0, pF.q)(yF) ? EF : await (0, HF.i)(FF, LF, yF);
        return "" !== VF ? FF("general:cantJoinGame", {
          game: VF
        }) : FF("general:cantJoinThisGame")
      }(FF).then((yF => {
        wF(FF, yF, LF.message)
      })), !0;
      const {
        joinFailure: ZF
      } = LF.debugResult, NF = "refused" === (null === ZF || void 0 === ZF ? void 0 : ZF.at) ? ZF.code : null;
      return NF === VF.e.reviewLobbyEmpty.code ? (wF(FF, FF("general:cantJoinThisGame"), VF.e.reviewLobbyEmpty.text), !0) : NF === VF.e.schematicNotPublished.code ? (async function(FF, LF) {
        const yF = vF(),
          EF = await MF(yF);
        if (null === EF || EF.gamePublished || !await async function(FF) {
            const LF = await AF.userContextManager.getCurrentUserContext();
            return !LF.playerHasRank("developer") || LF.getPlayerName() === FF.owner.name
          }(EF)) return void wF(FF, FF("general:cantJoinThisGame"), LF);
        await QF(FF, "rocket-launch", FF("studio:gameNotPublishedTitle", {
          game: EF.name
        }), FF("studio:publishInStudio"), yF)
      }(FF, LF.message), !0) : (NF === VF.e.schematicBanned.code || NF === VF.e.customGameTakenDown.code) && (MF(vF()).then((LF => {
        bF(FF, LF)
      })), !0)
    }

    function bF(FF, LF) {
      !0 !== (null === LF || void 0 === LF ? void 0 : LF.takenDown) ? wF(FF, FF("general:cantJoinThisGame"), VF.e.customGameTakenDown.text) : QF(FF, "lock", FF("studio:gameTakenDownTitle", {
        game: LF.name
      }), FF("studio:viewInStudio"), LF.schematicId)
    }

    function vF() {
      return (0, UF.k)(uF.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function QF(FF, LF, yF, EF, VF) {
      !0 === await rF.NotificationProvider.showPromptPopup({
        icon: LF,
        title: yF,
        confirmText: EF,
        cancelText: FF("general:cancel")
      }).getResult() && (0, JF.navigatePreserveSearch)((0, GF.p)((0, ZF.e)(VF), "manage"))
    }
    async function MF(FF) {
      try {
        return await NF.b.getGame(await AF.userContextManager.getCurrentUserContext(), FF, !0)
      } catch (LF) {
        return (0, NF.c)(LF) || console.error(`Failed to get game ${FF}`, LF), null
      }
    }

    function wF(FF, LF, yF) {
      rF.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: LF,
        subtitle: yF,
        confirmText: FF("general:ok"),
        cancelText: ""
      })
    }
  },
  13076: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      e: () => uF,
      i: () => ZF,
      m: () => NF,
      p: () => rF,
      t: () => CF,
      v: () => AF
    });
    var EF = yF(870),
      VF = yF(7080);

    function UF(FF) {
      return ZF(FF) === EF.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function ZF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }
    const pF = new Set([EF.e.failedConnectionArgs.code, EF.e.failedConnectionArgs2.code, EF.e.failedConnectionArgs4.code, EF.e.failedConnectionArgs5.code]);

    function uF(FF) {
      return "refused" === (null === FF || void 0 === FF ? void 0 : FF.at) && pF.has(FF.code)
    }
    let HF = 0;

    function NF() {
      return HF++, 1 === HF ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function rF(FF) {
      var LF;
      return null !== (LF = Object.keys(VF.b).find((LF => VF.b[LF] === FF))) && void 0 !== LF ? LF : null
    }

    function AF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const CF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13290: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      f: () => EF
    });
    const EF = "skyblockSkills",
      VF = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);