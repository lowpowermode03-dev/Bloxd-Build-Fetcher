export const id = 164;
export const ids = [164];
export const modules = {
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
  },
  13088: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => Nm
    });
    var uE = XE(1607),
      OE = XE(452),
      pE = XE(5207),
      lE = XE(5154),
      UE = XE(5219),
      DE = XE(6553),
      qE = XE(1530),
      CE = XE(51),
      IE = XE(2391),
      cE = XE(1865),
      LE = XE(1991),
      ME = XE(1392),
      eE = XE.n(ME),
      AE = XE(2306),
      PE = XE(86),
      oE = XE(105),
      JE = XE(3089),
      TE = XE(146),
      yE = XE(2164),
      bE = XE(1441),
      HE = XE(6151),
      hE = XE(7050),
      jE = XE(4623),
      zE = XE(2599),
      QE = XE(6535),
      SE = XE(13094),
      iE = XE(2078),
      sE = XE(2141),
      RE = XE(1377),
      BE = XE(1190),
      fE = XE(1265),
      KE = XE(6525),
      gE = XE(1412);

    function WE(EE) {
      let {
        gameNameWithVariation: mE
      } = EE;
      const XE = (0, iE.I)(mE),
        [uE, OE] = (0, PE.useState)(null);
      if ((0, PE.useEffect)((() => {
          if (!XE) return;
          let EE = !0;
          return Promise.all([(0, sE.j)(XE), (0, BE.f)()]).then((mE => {
            let [XE] = mE;
            EE && OE(XE)
          })).catch((EE => {
            console.error(`Failed to load the page copy for ${XE.name}`, EE)
          })), () => {
            EE = !1
          }
        }), [XE]), !XE || !uE || uE.name !== XE.name) return null;
      const pE = (0, sE.g)(uE),
        lE = new Set((0, RE.d)((0, fE.p)()).map((EE => (0, iE.x)(EE)))),
        UE = uE.similarGames.filter((EE => lE.has((0, iE.x)(EE))));
      return (0, gE.jsx)("div", {
        className: "GamePageContent",
        children: (0, gE.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, gE.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, gE.jsx)("h2", {
              children: pE.whatIs
            }), uE.whatIs.map((EE => (0, gE.jsx)("p", {
              children: EE
            }, EE)))]
          }), (0, gE.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, gE.jsx)("h2", {
              children: pE.howToPlay
            }), uE.howToPlay.map((EE => (0, gE.jsx)("p", {
              children: EE
            }, EE)))]
          }), (0, gE.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, gE.jsx)("h2", {
              children: pE.features
            }), (0, gE.jsx)("ul", {
              children: uE.features.map((EE => (0, gE.jsx)("li", {
                children: EE
              }, EE)))
            })]
          }), (0, gE.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, gE.jsx)("h2", {
              children: pE.tips
            }), (0, gE.jsx)("ul", {
              children: uE.tips.map((EE => (0, gE.jsx)("li", {
                children: EE
              }, EE)))
            })]
          }), (0, gE.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, gE.jsx)("h2", {
              children: pE.faq
            }), uE.faq.map((EE => {
              let {
                question: mE,
                answer: XE
              } = EE;
              return (0, gE.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, gE.jsx)("h3", {
                  children: mE
                }), (0, gE.jsx)("p", {
                  children: XE
                })]
              }, mE)
            }))]
          }), UE.length > 0 && (0, gE.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, gE.jsx)("h2", {
              children: pE.similarGames
            }), (0, gE.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: UE.map((EE => (0, gE.jsx)("li", {
                children: (0, gE.jsx)(KE.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: EE
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, EE)))
            })]
          })]
        })
      })
    }
    var xE = XE(2001),
      NE = XE(1897),
      FE = XE(129),
      wE = XE(2032),
      GE = XE(1448),
      vE = XE(7216),
      nE = XE(2251),
      VE = XE(2059),
      YE = XE(2050),
      kE = XE(2158),
      rE = XE(1396),
      ZE = XE(1850),
      dE = XE(3054),
      aE = XE(4915),
      tE = XE(780),
      Em = XE(769),
      mm = XE(460),
      Xm = XE(1362),
      um = XE(2071),
      Om = XE(1236),
      pm = XE(1228),
      lm = XE(25),
      Um = XE(4456),
      Dm = XE(1353),
      qm = XE(148),
      Cm = XE(4449),
      Im = XE(441),
      cm = XE(9618),
      Lm = XE(2978),
      Mm = XE(1640);

    function em(EE) {
      let {
        preview: mE,
        isBroken: XE
      } = EE;
      const uE = null === mE ? null : (0, lE.e)(mE, "small"),
        OE = (0, pE.g)(null !== uE && void 0 !== uE ? uE : lE.p);
      return null === mE ? (0, gE.jsx)("div", {
        className: eE()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: XE
        }),
        children: (0, gE.jsx)(NE.d, {
          name: XE ? "triangle-exclamation" : "star"
        })
      }) : (0, gE.jsx)("div", {
        className: eE()("FeaturedGamesPopupSlotThumbnail", DE.k),
        style: (0, DE.g)(OE),
        role: "img",
        "aria-label": mE.name,
        children: (0, gE.jsx)(DE.d, {
          image: OE
        })
      })
    }

    function Am(EE) {
      let {
        schematicId: mE,
        gameName: XE
      } = EE;
      const {
        userContext: uE
      } = (0, bE.d)(), pE = (0, Lm.c)(), [lE, UE] = (0, PE.useState)(null), [DE, qE] = (0, PE.useState)(null), [CE, IE] = (0, PE.useState)(!1), cE = (0, PE.useCallback)((() => {
        qE(null), wE.b.getFeaturedGames(uE).then((EE => {
          pE.current && UE(EE.slots)
        })).catch((EE => {
          console.error("Failed to get featured games", EE), pE.current && qE("Failed to load featured games")
        }))
      }), [uE, pE]);
      (0, PE.useEffect)((() => {
        cE()
      }), [cE]);
      const ME = (EE, mE) => {
        CE || (IE(!0), wE.b.setFeaturedGame(uE, EE, mE).then((() => {
          pE.current && cE()
        })).catch((EE => {
          console.error("Failed to set featured game", EE), pE.current && qE("Failed to update the featured slot")
        })).finally((() => {
          pE.current && IE(!1)
        })))
      };
      return (0, gE.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, gE.jsx)(Mm.b, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !lE && !DE && (0, gE.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, gE.jsx)(xE.b, {})
        }), DE && (0, gE.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: DE
        }), lE && (0, gE.jsxs)(gE.Fragment, {
          children: [(0, gE.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: lE.map((EE => {
              const XE = EE.schematicId === mE,
                uE = null === EE.schematicId,
                {
                  categoryGroup: pE
                } = OE.Z[EE.slotId];
              return (0, gE.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, gE.jsx)(em, {
                  preview: EE.preview,
                  isBroken: !uE
                }), (0, gE.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, gE.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, OE.Jb)(pE), " \xb7 position", " ", (0, OE.$)(EE.slotId, OE.rc) + 1, " of", " ", (0, OE.qc)(pE, OE.rc)]
                  }), uE && (0, gE.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !uE && null !== EE.preview && (0, gE.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: EE.preview.name
                  }), !uE && null === EE.preview && (0, gE.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, gE.jsx)(NE.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, gE.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [uE && (0, gE.jsxs)(LE.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      ME(EE.slotId, mE)
                    },
                    disabled: CE,
                    children: [(0, gE.jsx)(NE.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !uE && !XE && (0, gE.jsxs)(LE.V, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      ME(EE.slotId, mE)
                    },
                    disabled: CE,
                    children: [(0, gE.jsx)(NE.d, {
                      name: "star"
                    }), " Replace"]
                  }), !uE && (0, gE.jsxs)(LE.P, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      ME(EE.slotId, null)
                    },
                    disabled: CE,
                    children: [(0, gE.jsx)(NE.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, EE.slotId)
            }))
          }), (0, gE.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var Pm = XE(7334),
      om = XE(7076);
    const Jm = 8,
      Tm = 12;

    function ym(EE) {
      let {
        customLobbies: mE,
        favouriteLobbies: XE,
        toggleLikeLobby: uE,
        showReport: OE
      } = EE;
      const [pE, lE] = (0, PE.useState)(Jm);
      return (0, PE.useEffect)((() => {
        if (pE >= mE.length) return;
        let EE = !0;
        return (0, BE.f)().then((() => {
          EE && lE(pE + Tm)
        })), () => {
          EE = !1
        }
      }), [pE, mE.length]), (0, gE.jsx)(gE.Fragment, {
        children: mE.slice(0, pE).map((EE => (0, gE.jsx)(om.e, {
          customLobby: EE,
          favouriteLobbies: XE,
          toggleLikeLobby: uE,
          showReport: OE
        }, EE.name)))
      })
    }
    var bm = XE(7078),
      Hm = XE(7088),
      hm = XE(7065),
      jm = XE(2189),
      zm = XE(7263),
      Qm = XE(3083),
      Sm = XE(1334),
      im = XE(2210);
    var sm = XE(12860);
    var Rm = XE(157);
    const Bm = {
      skyblock: [XE(13100).c]
    };
    var fm = XE(756);
    const Km = {
      listedVariations: null,
      backgroundImage: lE.p,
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

    function gm(EE, mE) {
      const XE = qm.g[EE.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, lE.e)(EE, "large"),
        badges: [],
        category: EE.gameCategory,
        title: void 0 !== (null === XE || void 0 === XE ? void 0 : XE.title) ? mE(XE.title) : EE.name,
        variationTitle: null,
        description: void 0 !== (null === XE || void 0 === XE ? void 0 : XE.description) ? mE(XE.description) : EE.description,
        ownerSocialPreviewWithoutLocation: "owner" in EE ? EE.owner : null,
        ccu: EE.ccu,
        favourites: EE.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in EE ? EE.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Wm(EE) {
      var mE, XE, uE;
      return null !== (mE = null !== (XE = (0, Rm.l)() ? function(EE) {
        for (const [mE, XE] of Object.entries(Bm)) {
          const uE = [mE, ...XE.map((EE => (0, mm.xb)(mE, EE)))];
          if (uE.includes(EE)) return uE
        }
        return null
      }(EE) : null) && void 0 !== XE ? XE : null === (uE = qm.c[EE]) || void 0 === uE ? void 0 : uE.listedVariations) && void 0 !== mE ? mE : null
    }
    const xm = (0, Cm.b)() ? (0, PE.lazy)((() => Promise.all([XE.e(307), XE.e(301), XE.e(305), XE.e(309), XE.e(289)]).then((() => XE(43940))))) : null;

    function Nm() {
      const {
        gameNameWithVariation: EE
      } = (0, VE.E)();
      if ((0, PE.useEffect)(jm.t, []), EE && (0, tE.u)(EE)) return (0, gE.jsx)(Fm, {
        urlId: EE
      }, EE);
      const mE = EE && (0, Em.k)(EE) ? EE : "firstParty";
      return (0, gE.jsx)(Gm, {}, mE)
    }

    function Fm(EE) {
      let {
        urlId: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), {
        userContext: uE,
        isUserContextUpdating: OE
      } = (0, bE.d)(), pE = (0, PE.useMemo)((() => (0, nE.h)(mE)), [mE]);
      (0, PE.useMemo)((() => {
        if (null === pE) return;
        const EE = GE.userContextManager.peekCurrentUserContext();
        (null !== EE ? wE.b.getGame(EE, pE.schematicId) : GE.userContextManager.getCurrentUserContext().then((EE => wE.b.getGame(EE, pE.schematicId)))).catch((EE => {
          null === (0, wE.g)(EE) && console.error(`Failed to get the custom game ${pE.schematicId}`, EE), (0, nE.g)(mE)
        }))
      }), [pE, mE]);
      const [lE, UE] = (0, PE.useState)(null), DE = (0, vE.c)();
      (0, PE.useEffect)((() => {
        if (null !== pE || OE) return;
        let EE = !0;
        return wE.b.getGameByUrlId(uE, mE).then((uE => {
          EE && (uE.takenDown ? wm(XE, uE) : UE({
            urlId: mE,
            game: uE
          }))
        })).catch((uE => {
          const OE = null !== (0, wE.g)(uE);
          OE || console.error(`Failed to find the custom game with urlId ${mE}`, uE), EE && (OE ? wm(XE, null) : (0, YE.navigateToHomePage)())
        })), () => {
          EE = !1
        }
      }), [mE, pE, OE, uE, XE]);
      const CE = null !== pE && void 0 !== pE ? pE : (null === lE || void 0 === lE ? void 0 : lE.urlId) === mE ? lE.game : null;
      return null === CE ? (0, gE.jsx)(xE.b, {}) : DE ? (0, gE.jsx)(Gm, {
        gameNameWithVariation: (0, Em.z)(CE.schematicId),
        knownCustomGame: CE
      }, CE.schematicId) : null
    }

    function wm(EE, mE) {
      (0, YE.navigateToHomePage)(), (0, sm.g)(EE, mE)
    }

    function Gm(EE) {
      var mE, XE, UE, ME, sE, RE, BE, fE;
      let {
        gameNameWithVariation: KE,
        knownCustomGame: xE = null
      } = EE;
      const {
        t: GE
      } = (0, qE.F)();
      (0, Um.j)();
      const vE = (0, Um.r)(),
        {
          userContext: nE,
          isUserContextUpdating: rE
        } = (0, bE.d)(),
        tE = (0, hm.d)(),
        Cm = (0, YE.useNavigatePreserveSearch)(),
        Lm = (0, VE.E)(),
        Mm = (0, PE.useMemo)((() => KE ? {
          gameNameWithVariation: KE
        } : Lm), [KE, Lm]),
        em = (0, Om.m)(Mm),
        Jm = (0, PE.useMemo)((() => {
          const EE = function(EE) {
            var mE, XE;
            const uE = Wm(EE);
            if (!uE || 0 === uE.length || uE.includes(EE)) return EE;
            const OE = CE.f.getItem((0, JE.o)(EE));
            return OE && uE.includes(OE) ? OE : null !== (mE = null === (XE = qm.c[EE]) || void 0 === XE ? void 0 : XE.defaultListedVariation) && void 0 !== mE ? mE : uE[0]
          }(em.gameNameWithVariation);
          return EE === em.gameNameWithVariation ? em : {
            ...em,
            gameNameWithVariation: EE
          }
        }), [em]);
      (0, PE.useEffect)((() => {
        const EE = em.gameNameWithVariation;
        Jm.gameNameWithVariation !== EE && EE !== (0, mm.Ab)(EE) && Cm((0, iE.A)(Jm.gameNameWithVariation), {
          replace: !0
        })
      }), [Jm.gameNameWithVariation, em.gameNameWithVariation, Cm]);
      const Tm = (0, Qm.o)({
        kind: "play",
        gameNameWithVariation: Jm.gameNameWithVariation,
        lobbyName: null
      });
      var jm;
      jm = em.gameNameWithVariation, (0, PE.useEffect)((() => {
        if (!Sm.d.has(jm)) return im.e.setViewingGame(jm), () => {
          im.e.setViewingGame(null)
        }
      }), [jm]);
      const [sm, Rm] = (0, PE.useState)(""), Bm = PE.useRef(null), [Nm, Fm] = (0, PE.useState)(), Gm = (0, Em.k)(Jm.gameNameWithVariation), Vm = (0, PE.useMemo)((() => Gm ? null : function(EE, mE, XE) {
        var uE, OE;
        const pE = qm.c[EE];
        return (0, fm.H)(pE) ? null : {
          listedVariations: Wm(EE),
          backgroundImage: (0, lE.h)(EE, (0, lE.c)(pE)),
          badges: (0, IE.filterBadges)(pE.badges),
          category: pE.type,
          title: XE(pE.title),
          variationTitle: pE.variationTitle ? XE(pE.variationTitle) : null,
          description: XE(pE.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== mE ? null !== (uE = mE[EE]) && void 0 !== uE ? uE : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: pE.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: pE.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (OE = pE.canCreateCustomLobbies) || void 0 === OE || OE,
          countdownInformation: (0, JE.l)(EE)
        }
      }(Jm.gameNameWithVariation, vE, GE)), [Gm, Jm.gameNameWithVariation, vE, GE]), [Ym, km] = (0, PE.useState)(!1), [rm, Zm] = (0, PE.useState)(null), [dm, am] = (0, PE.useState)((() => xE ? gm(xE, GE) : Km)), tm = null !== Vm && void 0 !== Vm ? Vm : dm, [EX] = (0, PE.useState)(tm === Km), mX = (0, pE.g)(tm.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: XX,
        recentlyPlayedCustomLobbies: uX
      } = (0, PE.useMemo)((() => function(EE, mE, XE, uE) {
        var OE;
        const pE = EE => {
            const XE = (0, Em.u)(EE),
              uE = mE.find((mE => "custom" === mE.type ? mE.schematicId === XE : mE.gameNameWithVariation === EE));
            return uE ? [...uE.recentLobbies] : []
          },
          lE = (0, IE.getRecentGameNameWithVariationLobbiesKey)(EE),
          UE = null !== (OE = CE.f.getItem(lE)) && void 0 !== OE ? OE : [],
          DE = [...pE(EE), ...UE],
          qE = [];
        for (const CE of DE)(0, Im.y)(CE) && !qE.includes(CE) && qE.push(CE);
        let cE = DE;
        if (XE) {
          const EE = pE("classic_worlds"),
            mE = DE.filter((mE => !EE.includes(mE)));
          cE = [...EE, ...mE]
        }
        const LE = [],
          ME = !1 === uE ? [] : cE;
        for (const CE of ME)(0, Im.y)(CE) || LE.includes(CE) || LE.push(CE);
        return {
          recentlyPlayedPublicLobbies: qE,
          recentlyPlayedCustomLobbies: LE
        }
      }(Jm.gameNameWithVariation, tE, tm.showWorldsInsteadOfCustomLobbies, tm.canCreateCustomLobbies)), [Jm.gameNameWithVariation, tE, tm.showWorldsInsteadOfCustomLobbies, tm.canCreateCustomLobbies]), [OX, pX] = (0, PE.useState)(!0), [lX, UX] = (0, PE.useState)([]), [DX, qX] = (0, PE.useState)(null), [CX, IX] = (0, PE.useState)("explore"), cX = (0, PE.useRef)(!1), LX = (0, PE.useCallback)((EE => {
        (0, oE.unstable_batchedUpdates)((() => {
          Fm(EE), am((mE => ({
            ...gm(EE, GE),
            isFavourite: mE.isFavourite
          })))
        }))
      }), [GE]);
      (0, PE.useEffect)((() => {
        null === lm.e.get("gameEntrySource") && (0, lm.l)("gameInformationPageDirect")
      }), []);
      const MX = (0, PE.useRef)(null);
      (0, PE.useEffect)((() => {
        const EE = EE => {
            MX.current = EE.target instanceof Element ? EE.target.closest("a, button") : null
          },
          mE = EE => {
            "Tab" === EE.key && (MX.current = null)
          };
        return document.addEventListener("pointerdown", EE, !0), document.addEventListener("keydown", mE, !0), () => {
          document.removeEventListener("pointerdown", EE, !0), document.removeEventListener("keydown", mE, !0)
        }
      }), []), (0, HE.e)("Enter", (EE => {
        const mE = EE.target instanceof Element ? EE.target : null;
        if (EE.defaultPrevented || null !== mE && void 0 !== mE && mE.closest("input, textarea, select")) return;
        const XE = null === mE || void 0 === mE ? void 0 : mE.closest("a, button");
        XE && XE !== MX.current || (EE.preventDefault(), zX())
      })), (0, hE.d)(YE.navigateToHomePage);
      const eX = XX.length > 0 || uX.length > 0,
        AX = XX[0],
        PX = Tm.asksLeader || !tm.useRejoinLastLobbyButton || 0 === XX.length,
        oX = Gm && null === tm.ownerSocialPreviewWithoutLocation,
        JX = nE.getPlayerName() === (null === Nm || void 0 === Nm || null === (mE = Nm.owner) || void 0 === mE ? void 0 : mE.name),
        TX = nE.playerHasRank("developer") || nE.playerHasRank("admin") && JX ? (0, Xm.g)(Jm.gameNameWithVariation, !0) : null,
        yX = null !== (XE = null === (UE = tm.badges.find((EE => "event" === EE.type))) || void 0 === UE ? void 0 : UE.event) && void 0 !== XE ? XE : null,
        bX = PX ? LE.o : LE.f,
        HX = function(EE, mE, XE, uE) {
          const OE = void 0 === mE || XE ? null : uE("homePage:rejoinLobbyNumber", {
            number: mE
          });
          return EE.length > 0 ? {
            target: EE,
            label: uE("general:join"),
            reserveLabel: OE
          } : {
            target: mE,
            label: null !== OE && void 0 !== OE ? OE : uE("general:join"),
            reserveLabel: null
          }
        }(sm, AX, !PX, GE),
        hX = (0, gE.jsx)(cE.g, {
          tooltipInner: (0, gE.jsx)("div", {
            children: GE("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, gE.jsx)(bX, {
            className: "GameInformationButton",
            padDefaultFocus: PX,
            disabled: Tm.requested,
            onClick: () => {
              zX()
            },
            children: (0, gE.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [PX && !Tm.requested && (0, gE.jsxs)(gE.Fragment, {
                children: [(0, gE.jsx)(NE.d, {
                  name: "play"
                }), " "]
              }), (0, Qm.e)(GE, Tm, "homePage:quickPlay")]
            })
          })
        });
      (0, PE.useEffect)((() => {
        if (!Gm || rE) return;
        let EE = !0;
        const mE = (0, Em.u)(Jm.gameNameWithVariation);
        return wE.b.getGame(nE, mE).then((mE => {
          EE && (mE.takenDown ? Zm({
            ownGame: mE
          }) : LX(mE))
        })).catch((mE => {
          const XE = null !== (0, wE.g)(mE);
          XE || console.error("Failed to get Custom Game information", mE), EE && (XE ? Zm({
            ownGame: null
          }) : (0, YE.navigateToHomePage)())
        })), wE.b.getFavouriteGames(nE).then((XE => {
          EE && am((EE => ({
            ...EE,
            isFavourite: XE.includes(mE)
          })))
        })).catch((mE => {
          console.error("Failed to get favourite games", mE), EE && km(!0)
        })), () => {
          EE = !1
        }
      }), [Gm, rE, Jm.gameNameWithVariation, LX, nE]), (0, PE.useEffect)((() => {
        null !== rm && wm(GE, rm.ownGame)
      }), [rm, GE]);
      const jX = !Gm && null === Vm;

      function zX(EE) {
        (0, Qm.m)(Jm.gameNameWithVariation, null !== EE && void 0 !== EE ? EE : null, "game_page", void 0 !== EE) || function(EE) {
          (0, zm.f)();
          const mE = void 0 === EE ? (0, pm.i)() : null;
          Cm(null !== mE && void 0 !== mE ? mE : (0, TE.c)(Jm.gameNameWithVariation, EE))
        }(EE)
      }(0, PE.useEffect)((() => {
        jX && (0, YE.navigateToHomePage)()
      }), [jX]), (0, PE.useEffect)((() => {
        if (!1 === tm.canCreateCustomLobbies) return;
        let EE = !0;
        return null !== tm.showWorldsInsteadOfCustomLobbies && !1 === rE && (pX(!0), wE.b.getFavouriteLobbies(nE).then((EE => {
          qX(EE)
        })), wE.b.getOpenCustomLobbies(nE, {
          gameNameWithVariation: tm.showWorldsInsteadOfCustomLobbies ? "classic" : Jm.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === CX,
          onlyFavouriteLobbies: "favourite" === CX
        }).then((mE => {
          EE && (0, oE.unstable_batchedUpdates)((() => {
            UX(mE), pX(!1)
          }))
        })).catch((mE => {
          console.error("Failed to get open custom lobbies", mE), EE && pX(!1)
        }))), () => {
          EE = !1
        }
      }), [rE, Jm, CX, tm.showWorldsInsteadOfCustomLobbies, tm.canCreateCustomLobbies, nE]);
      const QX = (0, PE.useCallback)((async EE => {
          try {
            if (!DX) return;
            DX.includes(EE) ? (wE.b.unfavouriteLobby(nE, EE), qX(DX.filter((mE => mE !== EE)))) : (wE.b.favouriteLobby(nE, EE).catch((EE => {
              console.error("Failed to favourite lobby", EE)
            })), qX([...DX, EE]))
          } catch (mE) {
            console.error("Failed to like lobby", mE)
          }
        }), [nE, DX]),
        SX = (null === Nm || void 0 === Nm ? void 0 : Nm.schematicId) === (0, Em.u)(em.gameNameWithVariation) ? Nm : null,
        iX = SX && (0, iE.M)(em.gameNameWithVariation, (EE => GE(EE)), SX);
      (0, kE.j)(SX && (0, iE.A)(em.gameNameWithVariation, SX));
      const sX = FE.featureFlags.canUseCustomLobbies && !0 === tm.canCreateCustomLobbies;
      (0, PE.useEffect)((() => {
        sX && (0, dE.e)()
      }), [sX]);
      const RX = (0, gE.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, gE.jsx)(WE, {
          gameNameWithVariation: Jm.gameNameWithVariation
        })
      });
      return (0, gE.jsx)(gE.Fragment, {
        children: (0, gE.jsxs)("article", {
          className: eE()("GameInformation", {
            GameInformationFadeIn: EX,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (ME = tm.countdownInformation) || void 0 === ME ? void 0 : ME.type)
          }),
          children: [iX && (0, gE.jsx)(yE.d, {
            meta: iX
          }), (0, gE.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, gE.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, gE.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, gE.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, gE.jsx)("div", {
                  className: eE()("GameInformationTopBackgroundImage", DE.k),
                  style: (0, DE.g)(mX),
                  children: (0, gE.jsx)(DE.d, {
                    image: mX
                  })
                })]
              }), (0, gE.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, gE.jsx)(Pm.c, {
                  gamePage: !0
                }), (0, gE.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, gE.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, gE.jsxs)("div", {
                      className: eE()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: oX
                      }),
                      children: [tm.badges.map((EE => (0, gE.jsx)(uE.e, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${EE.type}`,
                        children: (0, gE.jsx)(QE.e, {
                          badge: EE
                        })
                      }, EE.type))), Gm && (0, gE.jsx)(uE.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, gE.jsx)(zE.c, {
                          text: (0, OE.Ab)({
                            type: "playerCrafted"
                          })
                        })
                      }), tm.category && (0, gE.jsx)(uE.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, gE.jsx)(zE.c, {
                          text: [{
                            str: (0, OE.Bb)(tm.category).toUpperCase()
                          }]
                        })
                      }), null !== tm.ccu && (0, gE.jsxs)(uE.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, gE.jsx)(NE.d, {
                          name: "user"
                        }), (0, Im.F)(tm.ccu), " online"]
                      }), null !== tm.ownerSocialPreviewWithoutLocation && (0, gE.jsxs)(uE.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, gE.jsx)("span", {
                          children: "Made by"
                        }), (0, gE.jsx)(aE.h, {
                          playerSocialPreview: {
                            ...tm.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), oX && (0, gE.jsxs)(uE.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, gE.jsx)("span", {
                          children: "Made by"
                        }), (0, gE.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== tm.favourites && (null !== tm.isFavourite || Gm && !Ym) && (0, gE.jsx)(LE.A, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== cX.current && (cX.current = !0, null !== tm.isFavourite)) {
                              const EE = (0, Em.u)(Jm.gameNameWithVariation);
                              let mE;
                              tm.isFavourite ? (mE = -1, wE.b.unfavouriteGame(nE, EE).catch((EE => {
                                console.error("Failed to get unfavourite game", EE)
                              })).finally((() => {
                                cX.current = !1
                              }))) : (mE = 1, wE.b.favouriteGame(nE, EE).catch((EE => {
                                console.error("Failed to get favourite game", EE)
                              })).finally((() => {
                                cX.current = !1
                              }))), am((EE => ({
                                ...EE,
                                isFavourite: !EE.isFavourite
                              }))), am((EE => ({
                                ...EE,
                                favourites: EE.favourites + mE
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (sE = tm.isFavourite) && void 0 !== sE && sE,
                        disabled: null === tm.isFavourite,
                        className: eE()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === tm.isFavourite
                        })
                      }, null === tm.isFavourite ? "pending" : "known"), Gm && !oX && FE.featureFlags.useSocialFeatures && !JX && (0, gE.jsx)(bm.c, {
                        targetType: "customGame",
                        targetId: (0, Em.u)(Jm.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), TX && (Gm || (0, Dm.d)(TX)) && (0, gE.jsxs)(LE.o, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Cm((0, um.r)(TX))
                        },
                        children: [(0, gE.jsx)(NE.d, {
                          name: "star-christmas"
                        }), " ", GE("studio:viewInStudio")]
                      }), Gm && nE.playerHasRank("developer") && (0, gE.jsxs)(LE.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, cm.d)({
                            schematicId: (0, Em.u)(Jm.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, gE.jsx)(NE.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Gm && nE.playerHasRank("developer") && (0, gE.jsxs)(LE.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          ZE.NotificationProvider.showCustomPopup({
                            body: () => (0, gE.jsx)(Am, {
                              schematicId: (0, Em.u)(Jm.gameNameWithVariation),
                              gameName: tm.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, gE.jsx)(NE.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (RE = tm.countdownInformation) || void 0 === RE ? void 0 : RE.type) && (0, gE.jsxs)(uE.e, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, gE.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, gE.jsx)(jE.d, {
                            toTime: tm.countdownInformation.countdownToTime
                          })]
                        }), (0, gE.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: tm.countdownInformation.previewText
                        })]
                      })]
                    }, oX ? "pending" : "shown"), (0, gE.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, gE.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, gE.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [tm.title, " ", tm.variationTitle && (null === (BE = qm.c[Jm.gameNameWithVariation]) || void 0 === BE ? void 0 : BE.variationThumbnailUseBigRatio) && (0, gE.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: tm.variationTitle
                          })]
                        })
                      }), tm.listedVariations && tm.listedVariations.length > 1 && (0, gE.jsx)("div", {
                        className: eE()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (fE = qm.c[Jm.gameNameWithVariation]) || void 0 === fE ? void 0 : fE.variationThumbnailUseBigRatio
                        }),
                        children: tm.listedVariations.map((EE => {
                          var mE, XE;
                          return (0, gE.jsxs)(nm, {
                            variation: EE,
                            isSelected: Jm.gameNameWithVariation === EE,
                            children: [null !== vE && (0, gE.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, gE.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, gE.jsx)(NE.d, {
                                  name: "user"
                                }), " ", (0, Im.F)(null !== (mE = vE[EE]) && void 0 !== mE ? mE : 0)]
                              })
                            }), (0, gE.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: GE(null !== (XE = qm.c[EE].variationTitle) && void 0 !== XE ? XE : qm.c[EE].title)
                            }), (0, gE.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, IE.filterBadges)(qm.c[EE].badges).map((EE => (0, gE.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + EE.type,
                                children: (0, gE.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, gE.jsx)(QE.e, {
                                    badge: EE
                                  })
                                })
                              }, EE.type)))
                            })]
                          }, EE)
                        }))
                      })]
                    }), tm.description && (0, gE.jsx)("p", {
                      className: "GameInformationDescription",
                      children: tm.description
                    })]
                  }), (0, gE.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, gE.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!PX && (0, gE.jsx)(cE.g, {
                        tooltipInner: (0, gE.jsx)("div", {
                          children: GE("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, gE.jsx)(LE.o, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            zX(AX)
                          },
                          children: (0, gE.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, gE.jsx)(NE.d, {
                              name: "play"
                            }), " ", GE("homePage:rejoinLobbyNumber", {
                              number: AX
                            })]
                          })
                        })
                      }), PX && hX]
                    }), (0, gE.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!PX && hX, (0, gE.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, gE.jsx)(NE.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, gE.jsx)(AE.e, {
                          className: "JoinLobbyInput",
                          placeholderText: GE("homePage:lobbyName"),
                          maxLength: Im.B,
                          domRef: Bm,
                          onValueChange: EE => {
                            EE = (0, Im.$)(EE), Rm(EE)
                          },
                          onEnter: () => {
                            zX(HX.target)
                          }
                        }), (0, gE.jsx)(LE.f, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            zX(HX.target)
                          },
                          children: (0, gE.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, gE.jsx)("span", {
                              children: HX.label
                            }), null !== HX.reserveLabel && (0, gE.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: HX.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, gE.jsxs)("section", {
                      className: eE()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !eX
                      }),
                      children: [(0, gE.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, gE.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, gE.jsx)(NE.d, {
                            name: "clock-rotate-left"
                          }), eX && (0, gE.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: GE("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, gE.jsx)(Hm.d, {
                        lobbyGroups: [XX, uX],
                        onLobbyClick: EE => {
                          zX(EE)
                        },
                        keyPrefix: Jm.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== yX && (0, gE.jsx)(SE.c, {
                eventName: yX,
                children: xm && !Gm && (0, gE.jsx)(PE.Suspense, {
                  fallback: null,
                  children: (0, gE.jsx)(xm, {
                    gameNameWithVariation: Jm.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), tm.description && (0, gE.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: tm.description
              }), xm && null === yX && !Gm && (0, gE.jsx)(PE.Suspense, {
                fallback: null,
                children: (0, gE.jsx)(xm, {
                  gameNameWithVariation: Jm.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), sX && (0, gE.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, gE.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, gE.jsxs)("div", {
                  className: eE()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === tm.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === tm.showWorldsInsteadOfCustomLobbies && (0, gE.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, gE.jsx)(NE.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, gE.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, gE.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), GE("game:worlds")]
                    })]
                  }), !1 === tm.showWorldsInsteadOfCustomLobbies && (0, gE.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, gE.jsx)(NE.d, {
                      name: "joystick"
                    }), (0, gE.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, gE.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), GE("homePage:customLobbies")]
                    })]
                  }), (0, gE.jsx)(LE.V, {
                    onClick: () => {
                      IX("explore")
                    },
                    active: "explore" === CX,
                    children: GE("general:explore")
                  }), (0, gE.jsx)(LE.V, {
                    onClick: () => {
                      IX("favourite")
                    },
                    active: "favourite" === CX,
                    children: GE("homePage:favouriteLobbies")
                  }), (0, gE.jsx)(LE.V, {
                    onClick: () => {
                      IX("owned")
                    },
                    active: "owned" === CX,
                    children: GE("homePage:ownedLobbies")
                  })]
                }), (0, gE.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, gE.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, gE.jsx)(om.b, {
                      label: "Create",
                      gameNameWithVariation: Jm.gameNameWithVariation,
                      onClick: () => {
                        (0, dE.c)(Jm.gameNameWithVariation)
                      }
                    }), !0 === OX && (0, gE.jsx)(om.f, {}), !1 === OX && (0, gE.jsx)(ym, {
                      customLobbies: lX,
                      favouriteLobbies: DX,
                      toggleLikeLobby: QX,
                      showReport: FE.featureFlags.useSocialFeatures && "owned" !== CX
                    })]
                  }), RX]
                })]
              })
            })]
          }), !sX && RX]
        })
      })
    }

    function nm(EE) {
      let {
        variation: mE,
        isSelected: XE,
        children: OE
      } = EE;
      const qE = qm.c[mE],
        IE = (0, lE.h)(mE, (0, lE.l)(qE)),
        cE = (0, pE.g)(IE),
        LE = (0, UE.i)([(0, lE.g)(mE, (0, lE.c)(qE))]);
      return (0, gE.jsxs)(uE.e, {
        as: YE.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, iE.A)(mE),
        replace: !0,
        className: eE()("GameInformationVariation", DE.k, {
          SelectedGameInformationVariation: XE
        }),
        onClick: EE => {
          if (!(0, rE.e)(EE)) return;
          const XE = (0, JE.o)(mE);
          CE.f.setItem(XE, mE)
        },
        onMouseEnter: LE.start,
        onMouseLeave: LE.cancel,
        onFocus: LE.start,
        onBlur: LE.cancel,
        style: null !== cE.src ? {
          "--variation-art": `url(${cE.src})`
        } : void 0,
        children: [(0, gE.jsx)(DE.d, {
          image: cE
        }), OE]
      })
    }
  },
  9618: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => JE
    });
    var uE = XE(86),
      OE = XE(1991),
      pE = XE(2032),
      lE = XE(2978),
      UE = XE(1441),
      DE = XE(2001),
      qE = XE(1865),
      CE = XE(1897),
      IE = XE(1392),
      cE = XE.n(IE),
      LE = XE(9613),
      ME = XE(1412);

    function eE(EE) {
      let {
        info: mE,
        className: XE
      } = EE;
      const {
        statusText: uE,
        rowText: OE
      } = (0, LE.e)();
      return (0, ME.jsxs)("div", {
        className: cE()("GameApprovalInfoDetails", XE),
        children: [(0, ME.jsxs)("div", {
          className: cE()("GameApprovalInfoSummary", mE.overallPassed ? "Passed" : "Failed"),
          children: [(0, ME.jsx)(CE.d, {
            name: mE.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, ME.jsx)("span", {
            children: uE(mE.status)
          })]
        }), mE.rows.length > 0 && (0, ME.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: mE.rows.map((EE => {
            const {
              label: mE,
              value: XE
            } = OE(EE);
            return (0, ME.jsxs)("div", {
              className: cE()("GameApprovalInfoRow", EE.passed ? "Passed" : "Failed"),
              children: [(0, ME.jsx)(CE.d, {
                name: EE.passed ? "check" : "xmark"
              }), (0, ME.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, ME.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: mE
                }), null !== XE && (0, ME.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: XE
                })]
              })]
            }, EE.kind)
          }))
        })]
      })
    }
    var AE = XE(1530),
      PE = XE(1850),
      oE = XE(1640);

    function JE(EE) {
      PE.NotificationProvider.showCustomPopup({
        body: () => (0, ME.jsx)(TE, {
          ...EE
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function TE(EE) {
      let {
        schematicId: mE,
        canOverride: XE,
        onApprovalChanged: IE
      } = EE;
      const {
        t: cE
      } = (0, AE.F)(), {
        userContext: LE
      } = (0, UE.d)(), PE = (0, lE.c)(), [JE, TE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(null), [HE, hE] = (0, uE.useState)(!1), jE = (0, uE.useCallback)((() => {
        bE(null), pE.b.getGameApprovalInfo(LE, mE).then((EE => {
          PE.current && TE(EE)
        })).catch((EE => {
          console.error("Failed to get game approval info", EE), PE.current && bE(cE("studio:approvalLoadFailed"))
        }))
      }), [LE, mE, PE, cE]);
      (0, uE.useEffect)((() => {
        jE()
      }), [jE]);
      const zE = EE => {
        HE || (hE(!0), pE.b.setGameApproval(LE, mE, EE).then((() => {
          null === IE || void 0 === IE || IE(), PE.current && jE()
        })).catch((EE => {
          console.error("Failed to set game approval", EE)
        })).finally((() => {
          PE.current && hE(!1)
        })))
      };
      return (0, ME.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, ME.jsx)(oE.b, {
          role: "heading",
          "aria-level": 1,
          children: cE("studio:approvalTitle")
        }), !JE && !yE && (0, ME.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, ME.jsx)(DE.b, {})
        }), yE && (0, ME.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: yE
        }), JE && (0, ME.jsxs)(ME.Fragment, {
          children: [(0, ME.jsx)(eE, {
            info: JE
          }), XE && (0, ME.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== JE.manualOverride && (0, ME.jsx)(qE.g, {
              tooltipInner: (0, ME.jsx)("div", {
                children: cE("studio:approvalApproveTooltip")
              }),
              children: (0, ME.jsxs)(OE.o, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  zE(!0)
                },
                disabled: HE,
                children: [(0, ME.jsx)(CE.d, {
                  name: "check"
                }), " ", cE("studio:approvalApprove")]
              })
            }), !1 !== JE.manualOverride && (0, ME.jsx)(qE.g, {
              tooltipInner: (0, ME.jsx)("div", {
                children: cE("studio:approvalDenyTooltip")
              }),
              children: (0, ME.jsxs)(OE.P, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  zE(!1)
                },
                disabled: HE,
                children: [(0, ME.jsx)(CE.d, {
                  name: "xmark"
                }), " ", cE("studio:approvalDeny")]
              })
            }), null !== JE.manualOverride && (0, ME.jsx)(qE.g, {
              tooltipInner: (0, ME.jsx)("div", {
                children: cE("studio:approvalClearOverrideTooltip")
              }),
              children: (0, ME.jsxs)(OE.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  zE(null)
                },
                disabled: HE,
                children: [(0, ME.jsx)(CE.d, {
                  name: "arrows-rotate"
                }), " ", cE("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9613: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      e: () => lE
    });
    var uE = XE(460),
      OE = XE(1530);
    const pE = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function lE() {
      const {
        t: EE,
        selectedLanguage: mE
      } = (0, OE.F)();
      return {
        statusText: mE => EE(pE[mE]),
        rowText: XE => {
          const pE = (EE, XE) => (0, uE.O)((0, OE.q)(mE.code, EE), 0, XE),
            lE = (mE, XE) => null === XE ? mE : EE("studio:approvalWithMinDays", {
              value: mE,
              days: XE
            });
          switch (XE.kind) {
            case "ownerAccountAge": {
              const mE = XE.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: EE("studio:approvalAccountAgeLabel"),
                value: lE(EE(mE, {
                  age: pE(mE, XE.accountAgeMs)
                }), XE.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: EE("studio:approvalSinceUnbannedLabel"), value: lE(pE("studio:approvalSinceUnbannedLabel", XE.sinceMs), XE.minDays)
              };
            case "reportHold": {
              const {
                detail: mE
              } = XE;
              if (null === mE) return {
                label: EE("studio:approvalUnderInvestigation"),
                value: null
              };
              const uE = mE.weightedReporters.toFixed(1),
                OE = mE.threshold.toFixed(1),
                lE = EE("studio:approvalReportHoldLabel", {
                  hours: mE.windowHours
                });
              if (null === mE.heldUntil) return {
                label: lE,
                value: EE("studio:approvalReportHoldValue", {
                  weightedReporters: uE,
                  threshold: OE
                })
              };
              const UE = "studio:approvalReportHoldValueHeld";
              return {
                label: lE,
                value: EE(UE, {
                  weightedReporters: uE,
                  threshold: OE,
                  time: pE(UE, mE.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function UE(EE) {
      return null === EE.manualOverride && EE.rows.some((EE => "reportHold" === EE.kind && !EE.passed))
    }
  },
  12860: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => AE,
      g: () => PE
    });
    var uE = XE(739),
      OE = XE(939),
      pE = XE(769),
      lE = XE(1362),
      UE = XE(441),
      DE = XE(2630),
      qE = XE(3089),
      CE = XE(2032),
      IE = XE(1850),
      cE = XE(1448),
      LE = XE(12858),
      ME = XE(2050),
      eE = XE(2071);

    function AE(EE, mE) {
      const XE = !0 === mE.debugResult.gameRefused,
        pE = XE || mE.code === uE.o.REQUEST_TO_MATCHMAKING ? (0, LE.m)(mE.message) : null;
      if (null !== pE) return yE(EE, EE((0, LE.p)(pE)), EE(LE.o[pE])), !0;
      if (XE) return async function(EE) {
        const {
          gameNameWithVariation: mE,
          lobbyName: XE,
          shownLobbyName: uE
        } = DE.gameBridge.latest("connectedGame"), OE = "classic" === mE && (0, UE.u)(XE) ? uE : await (0, qE.h)(EE, mE, XE);
        return "" !== OE ? EE("general:cantJoinGame", {
          game: OE
        }) : EE("general:cantJoinThisGame")
      }(EE).then((XE => {
        yE(EE, XE, mE.message)
      })), !0;
      const {
        joinFailure: lE
      } = mE.debugResult, CE = "refused" === (null === lE || void 0 === lE ? void 0 : lE.at) ? lE.code : null;
      return CE === OE.e.reviewLobbyEmpty.code ? (yE(EE, EE("general:cantJoinThisGame"), OE.e.reviewLobbyEmpty.text), !0) : CE === OE.e.schematicNotPublished.code ? (async function(EE, mE) {
        const XE = oE(),
          uE = await TE(XE);
        if (null === uE || uE.gamePublished || !await async function(EE) {
            const mE = await cE.userContextManager.getCurrentUserContext();
            return !mE.playerHasRank("developer") || mE.getPlayerName() === EE.owner.name
          }(uE)) return void yE(EE, EE("general:cantJoinThisGame"), mE);
        await JE(EE, "rocket-launch", EE("studio:gameNotPublishedTitle", {
          game: uE.name
        }), EE("studio:publishInStudio"), XE)
      }(EE, mE.message), !0) : (CE === OE.e.schematicBanned.code || CE === OE.e.customGameTakenDown.code) && (TE(oE()).then((mE => {
        PE(EE, mE)
      })), !0)
    }

    function PE(EE, mE) {
      !0 !== (null === mE || void 0 === mE ? void 0 : mE.takenDown) ? yE(EE, EE("general:cantJoinThisGame"), OE.e.customGameTakenDown.text) : JE(EE, "lock", EE("studio:gameTakenDownTitle", {
        game: mE.name
      }), EE("studio:viewInStudio"), mE.schematicId)
    }

    function oE() {
      return (0, pE.u)(DE.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function JE(EE, mE, XE, uE, OE) {
      !0 === await IE.NotificationProvider.showPromptPopup({
        icon: mE,
        title: XE,
        confirmText: uE,
        cancelText: EE("general:cancel")
      }).getResult() && (0, ME.navigatePreserveSearch)((0, eE.r)((0, lE.d)(OE), "manage"))
    }
    async function TE(EE) {
      try {
        return await CE.b.getGame(await cE.userContextManager.getCurrentUserContext(), EE, !0)
      } catch (mE) {
        return (0, CE.c)(mE) || console.error(`Failed to get game ${EE}`, mE), null
      }
    }

    function yE(EE, mE, XE) {
      IE.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: mE,
        subtitle: XE,
        confirmText: EE("general:ok"),
        cancelText: ""
      })
    }
  },
  12858: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      e: () => DE,
      h: () => lE,
      k: () => CE,
      m: () => IE,
      o: () => LE,
      p: () => cE
    });
    var uE = XE(939),
      OE = XE(7094);

    function pE(EE) {
      return lE(EE) === uE.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function lE(EE) {
      return "object" === typeof EE && null !== EE ? EE.code : void 0
    }
    const UE = new Set([uE.e.failedConnectionArgs.code, uE.e.failedConnectionArgs2.code, uE.e.failedConnectionArgs4.code, uE.e.failedConnectionArgs5.code]);

    function DE(EE) {
      return "refused" === (null === EE || void 0 === EE ? void 0 : EE.at) && UE.has(EE.code)
    }
    let qE = 0;

    function CE() {
      return qE++, 1 === qE ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function IE(EE) {
      var mE;
      return null !== (mE = Object.keys(OE.c).find((mE => OE.c[mE] === EE))) && void 0 !== mE ? mE : null
    }

    function cE(EE) {
      return "notWhitelisted" === EE ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LE = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13100: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      d: () => uE
    });
    const uE = "skyblockSkills",
      OE = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);