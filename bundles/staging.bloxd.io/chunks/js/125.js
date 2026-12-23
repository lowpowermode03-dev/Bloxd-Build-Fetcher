export const id = 125;
export const ids = [125];
export const modules = {
  13311: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => oV
    });
    var kV = FV(1649),
      iV = FV(1410),
      lV = FV(1414),
      fV = FV.n(lV),
      KV = FV(76),
      yV = FV(2019),
      IV = FV(5029),
      dV = FV(1565),
      XV = FV(4056),
      MV = FV(1988),
      LV = FV(4969),
      jV = FV(4703),
      RV = FV(5086),
      eV = FV(1472),
      gV = FV(1444);
    const YV = 15e3,
      wV = 2500;

    function oV(VV) {
      var GV;
      let {
        eventName: FV,
        inPlace: lV = !1,
        children: oV
      } = VV;
      const {
        t: tV
      } = (0, dV.D)(), qV = iV.f[FV], [AV, TV] = (0, KV.useState)((() => Date.now() >= qV.endsAt.getTime())), [cV, pV] = (0, KV.useState)("overall"), aV = function(VV, GV) {
        const {
          userContext: FV,
          isUserContextUpdating: kV
        } = (0, eV.e)(), iV = `${VV}:${GV}`, [lV, fV] = (0, KV.useState)({
          requestKey: iV,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, KV.useEffect)((() => {
          if (kV) return;
          let lV, KV = !1;
          const IV = async () => {
            if ("visible" === document.visibilityState) try {
              const kV = await yV.e.getGameEventLeaderboard(FV, {
                event: VV,
                scope: GV
              });
              KV || fV({
                requestKey: iV,
                leaderboard: {
                  status: "loaded",
                  leaderboard: kV
                }
              })
            } catch {
              KV || fV((VV => VV.requestKey === iV && "loaded" === VV.leaderboard.status ? VV : {
                requestKey: iV,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            KV || (lV = setTimeout(IV, YV))
          };
          return IV(), () => {
            KV = !0, clearTimeout(lV)
          }
        }), [VV, GV, iV, FV, kV]), lV.requestKey === iV ? lV.leaderboard : {
          status: "loading"
        }
      }(FV, cV), BV = function(VV) {
        const GV = (0, KV.useRef)(null),
          FV = (0, KV.useRef)(0),
          kV = (0, KV.useRef)(),
          [iV, lV] = (0, KV.useState)({});
        return (0, KV.useEffect)((() => {
          const iV = null === VV || void 0 === VV ? void 0 : VV.entries;
          if (!iV) return;
          const fV = new Map(iV.map((VV => [VV.player.name, VV.value]))),
            KV = GV.current;
          if (GV.current = fV, null === KV) return;
          const yV = {};
          for (const [VV, GV] of fV) {
            const kV = KV.get(VV);
            void 0 !== kV && GV > kV && (yV[VV] = {
              amount: GV - kV,
              key: FV.current++
            })
          }
          0 !== Object.keys(yV).length && (lV(yV), clearTimeout(kV.current), kV.current = setTimeout((() => {
            lV({})
          }), wV))
        }), [VV]), (0, KV.useEffect)((() => () => {
          clearTimeout(kV.current)
        }), []), iV
      }("loaded" === aV.status ? aV.leaderboard : null), mV = function(VV) {
        const [GV, FV] = (0, KV.useState)(null), kV = "loaded" === VV.status ? VV.leaderboard.goalProgress : void 0;
        return (0, KV.useEffect)((() => {
          kV && FV(kV)
        }), [kV]), GV
      }(aV), DV = XV.g[`profileEffect_${qV.prizePack}`], CV = DV ? null : (0, IV.d)(qV.prizePack);
      if (AV) return null;
      const UV = "loaded" === aV.status ? aV.leaderboard : null,
        JV = null !== (GV = null === UV || void 0 === UV ? void 0 : UV.entries) && void 0 !== GV ? GV : null,
        EV = null !== UV && void 0 !== UV && UV.own && null !== JV && !JV.some((VV => VV.isOwn)) ? UV.own : null;
      return (0, gV.jsx)("section", {
        className: fV()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: lV
        }),
        children: (0, gV.jsxs)(kV.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, gV.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, gV.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, gV.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, gV.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), tV("gameEvents:live")]
              }), (0, gV.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [tV("gameEvents:endsIn"), (0, gV.jsx)(jV.b, {
                  toTime: qV.endsAt,
                  onReachEndOfCountdown: () => {
                    TV(!0)
                  }
                })]
              })]
            }), (0, gV.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: tV(qV.titleKey)
            }), qV.descriptionKey && (0, gV.jsx)("p", {
              className: "GameEventPanelDescription",
              children: tV(qV.descriptionKey)
            }), (0, gV.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, gV.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(DV || CV) && (0, gV.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [DV && (0, gV.jsx)(DV, {}), CV && (0, gV.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: CV,
                    alt: ""
                  })]
                }), (0, gV.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, gV.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: tV("gameEvents:prize")
                  }), (0, gV.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: tV(qV.prizeNameKey)
                  })]
                })]
              }), (0, gV.jsx)(OV, {
                event: qV,
                progress: mV
              })]
            })]
          }), (0, gV.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, gV.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, gV.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: tV(qV.leaderboard.titleKey)
              }), (0, gV.jsx)(RV.c, {
                ariaLabel: tV("gameEvents:leaderboardScope"),
                options: iV.c.map((VV => ({
                  value: VV,
                  label: tV(`gameEvents:${VV}Scope`)
                }))),
                value: cV,
                onChange: pV
              })]
            }), "loading" === aV.status && (0, gV.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, gV.jsx)(MV.c, {})
            }), ("unavailable" === aV.status || "loaded" === aV.status && null === JV) && (0, gV.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: tV("gameEvents:leaderboardUnavailable")
            }), null !== JV && 0 === JV.length && (0, gV.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: tV("friends" === cV ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== JV && JV.length > 0 && (0, gV.jsx)("ol", {
              className: "GameEventPanelRows",
              children: JV.map((VV => {
                const GV = BV[VV.player.name];
                return (0, gV.jsxs)("li", {
                  className: fV()("GameEventPanelRow", {
                    GameEventPanelRowOwn: VV.isOwn,
                    GameEventPanelRowTop: VV.rank <= 3
                  }),
                  children: [(0, gV.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", VV.rank]
                  }), (0, gV.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, gV.jsx)(LV.f, {
                      playerSocialPreview: {
                        ...VV.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== GV && (0, gV.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", GV.amount.toLocaleString()]
                  }, GV.key), (0, gV.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: VV.value.toLocaleString()
                  })]
                }, VV.player.name)
              }))
            }), EV && (0, gV.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, gV.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", EV.rank.toLocaleString()]
              }), (0, gV.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: tV("gameEvents:yourPlace")
              }), (0, gV.jsx)("span", {
                className: "GameEventPanelScore",
                children: EV.value.toLocaleString()
              })]
            })]
          }), oV]
        })
      })
    }

    function OV(VV) {
      let {
        event: GV,
        progress: FV
      } = VV;
      const {
        t: kV
      } = (0, dV.D)(), iV = null !== FV && GV.prizeGoals.some(((VV, GV) => FV[GV] >= VV.target));
      let lV = 1 === GV.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return iV && (lV = "gameEvents:prizeEarned"), (0, gV.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, gV.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: kV(lV)
        }), (0, gV.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: GV.prizeGoals.map(((VV, GV) => {
            const iV = null === FV ? null : Math.min(FV[GV], VV.target);
            return (0, gV.jsxs)(KV.Fragment, {
              children: [GV > 0 && (0, gV.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: kV("gameEvents:goalsOr")
              }), (0, gV.jsxs)("div", {
                className: fV()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: iV === VV.target
                }),
                children: [(0, gV.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: kV(VV.labelKey)
                }), (0, gV.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, gV.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== iV && void 0 !== iV ? iV : 0) / VV.target * 100 + "%"
                    }
                  }), null !== iV && (0, gV.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [iV.toLocaleString(), " / ", VV.target.toLocaleString()]
                  })]
                })]
              })]
            }, VV.board)
          }))
        })]
      })
    }
  },
  13305: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => cF
    });
    var kV = FV(1649),
      iV = FV(481),
      lV = FV(5241),
      fV = FV(5179),
      KV = FV(5254),
      yV = FV(6555),
      IV = FV(1565),
      dV = FV(36),
      XV = FV(2423),
      MV = FV(1878),
      LV = FV(1979),
      jV = FV(1414),
      RV = FV.n(jV),
      eV = FV(2351),
      gV = FV(76),
      YV = FV(89),
      wV = FV(3122),
      oV = FV(138),
      OV = FV(2168),
      tV = FV(1472),
      qV = FV(6121),
      AV = FV(7053),
      TV = FV(4703),
      cV = FV(2605),
      pV = FV(6525),
      aV = FV(13311),
      BV = FV(2076),
      mV = FV(2140),
      DV = FV(1399),
      CV = FV(1194),
      UV = FV(1281),
      JV = FV(6512),
      EV = FV(1444);

    function uV(VV) {
      let {
        gameNameWithVariation: GV
      } = VV;
      const FV = (0, BV.C)(GV),
        [kV, iV] = (0, gV.useState)(null);
      if ((0, gV.useEffect)((() => {
          if (!FV) return;
          let VV = !0;
          return Promise.all([(0, mV.j)(FV), (0, CV.h)()]).then((GV => {
            let [FV] = GV;
            VV && iV(FV)
          })).catch((VV => {
            console.error(`Failed to load the page copy for ${FV.name}`, VV)
          })), () => {
            VV = !1
          }
        }), [FV]), !FV || !kV || kV.name !== FV.name) return null;
      const lV = (0, mV.h)(kV),
        fV = new Set((0, DV.d)((0, UV.l)()).map((VV => (0, BV.t)(VV)))),
        KV = kV.similarGames.filter((VV => fV.has((0, BV.t)(VV))));
      return (0, EV.jsx)("div", {
        className: "GamePageContent",
        children: (0, EV.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, EV.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, EV.jsx)("h2", {
              children: lV.whatIs
            }), kV.whatIs.map((VV => (0, EV.jsx)("p", {
              children: VV
            }, VV)))]
          }), (0, EV.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, EV.jsx)("h2", {
              children: lV.howToPlay
            }), kV.howToPlay.map((VV => (0, EV.jsx)("p", {
              children: VV
            }, VV)))]
          }), (0, EV.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, EV.jsx)("h2", {
              children: lV.features
            }), (0, EV.jsx)("ul", {
              children: kV.features.map((VV => (0, EV.jsx)("li", {
                children: VV
              }, VV)))
            })]
          }), (0, EV.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, EV.jsx)("h2", {
              children: lV.tips
            }), (0, EV.jsx)("ul", {
              children: kV.tips.map((VV => (0, EV.jsx)("li", {
                children: VV
              }, VV)))
            })]
          }), (0, EV.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, EV.jsx)("h2", {
              children: lV.faq
            }), kV.faq.map((VV => {
              let {
                question: GV,
                answer: FV
              } = VV;
              return (0, EV.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, EV.jsx)("h3", {
                  children: GV
                }), (0, EV.jsx)("p", {
                  children: FV
                })]
              }, GV)
            }))]
          }), KV.length > 0 && (0, EV.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, EV.jsx)("h2", {
              children: lV.similarGames
            }), (0, EV.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: KV.map((VV => (0, EV.jsx)("li", {
                children: (0, EV.jsx)(JV.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: VV
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, VV)))
            })]
          })]
        })
      })
    }
    const rV = 3,
      ZV = [{
        name: "DIRT",
        mmr: 0,
        color: "#815846",
        icon: "Dirt",
        divisions: 3
      }, {
        name: "GRASS",
        mmr: 1700,
        color: "#68A14D",
        icon: "Grass Block",
        divisions: 3
      }, {
        name: "WOOD",
        mmr: 1900,
        color: "#A37845",
        icon: "Wood Sword",
        divisions: 3
      }, {
        name: "STONE",
        mmr: 2100,
        color: "#928E8E",
        icon: "Stone",
        divisions: 3
      }, {
        name: "IRON",
        mmr: 2300,
        color: "#FBFEFE",
        icon: "Iron Bar",
        divisions: 3
      }, {
        name: "GOLD",
        mmr: 2600,
        color: "#FCEC32",
        icon: "Gold Bar",
        divisions: 3
      }, {
        name: "DIAMOND",
        mmr: 3e3,
        color: "#3FEFC9",
        icon: "Diamond",
        divisions: 3
      }, {
        name: "MOONSTONE",
        mmr: 3500,
        color: "#E0E1FF",
        icon: "Moonstone",
        divisions: 3
      }, {
        name: "MAGMA GOLEM",
        mmr: 4e3,
        color: "#ED7012",
        icon: "Magma Golem Head"
      }, {
        name: "DRAUGR KNIGHT",
        mmr: 4500,
        color: "#352F4A",
        icon: "Draugr Knight Head"
      }],
      WV = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function vV() {
      const VV = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZV].sort(((VV, GV) => VV.mmr - GV.mmr)),
        GV = [];
      for (let lV = 0; lV < VV.length; lV++) {
        var FV, kV, iV;
        const fV = null !== (FV = VV[lV].divisions) && void 0 !== FV ? FV : 1,
          KV = VV[lV].mmr,
          yV = null !== (kV = null === (iV = VV[lV + 1]) || void 0 === iV ? void 0 : iV.mmr) && void 0 !== kV ? kV : 1 / 0;
        for (let FV = 0; FV < fV; FV++) GV.push({
          name: 1 === fV ? VV[lV].name : `${VV[lV].name} ${WV[FV]}`,
          shorthand: 1 === fV ? "" : WV[FV],
          color: VV[lV].color,
          icon: VV[lV].icon,
          min: 1 === fV ? KV : Math.round(KV + (yV - KV) * FV / fV),
          max: 1 === fV ? yV : Math.round(KV + (yV - KV) * (FV + 1) / fV)
        })
      }
      return GV
    }

    function SV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vV();
      const GV = [];
      for (const FV of VV) {
        const VV = "" === FV.shorthand ? FV.name : FV.name.slice(0, -(FV.shorthand.length + 1)),
          kV = GV[GV.length - 1];
        (null === kV || void 0 === kV ? void 0 : kV.name) === VV ? kV.tiers.push(FV) : GV.push({
          name: VV,
          tiers: [FV]
        })
      }
      return GV.map((VV => {
        let {
          name: GV,
          tiers: FV
        } = VV;
        const {
          color: kV,
          icon: iV,
          min: lV
        } = FV[0];
        return {
          name: GV,
          color: kV,
          icon: iV,
          min: lV,
          max: FV[FV.length - 1].max,
          divisions: FV.length > 1 ? FV : []
        }
      }))
    }
    var PV = FV(169);
    vV();
    const HV = "bedwars",
      nV = ["4v4", "1v1"];
    var xV = FV(1572),
      sV = FV(1475);
    var NV = FV(2343),
      zV = FV(1897),
      bV = FV(10196),
      hV = FV(13317),
      QV = FV(7376),
      VG = FV(7398),
      GG = FV(7403),
      FG = FV(13324),
      kG = FV(13327),
      iG = FV(13334),
      lG = FV(9538),
      fG = FV(9547),
      KG = FV(9550),
      yG = FV(13341);
    const IG = {
        "Wood Sword": FV(13350),
        "Iron Bar": KG,
        "Gold Bar": fG,
        Diamond: lG,
        Moonstone: yG,
        "Magma Golem Head": iG,
        "Draugr Knight Head": kG
      },
      dG = {
        Dirt: {
          top: QV,
          left: QV,
          right: QV,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: GG,
          left: VG,
          right: VG,
          itemType: "CubeBlock"
        },
        Stone: {
          top: FG,
          left: FG,
          right: FG,
          itemType: "CubeBlock"
        }
      },
      XG = 96,
      MG = 5,
      LG = new Map;
    const jG = ZV[ZV.length - 1].name;

    function RG(VV) {
      let {
        icon: GV
      } = VV;
      return Object.hasOwn(dG, GV) ? (0, EV.jsx)(eG, {
        icon: GV
      }, GV) : (0, EV.jsx)(gG, {
        url: IG[GV]
      })
    }

    function eG(VV) {
      let {
        icon: GV
      } = VV;
      const [FV, kV] = (0, gV.useState)(null), [iV, lV] = (0, gV.useState)(!1);
      return (0, gV.useEffect)((() => {
        let VV = !0;
        return function(VV) {
          let GV = LG.get(VV);
          return void 0 === GV && (GV = (0, hV.e)().then((GV => {
            let {
              drawBlockIcon: FV
            } = GV;
            return FV(VV, XG, MG, (() => dG[VV]))
          })).then((VV => VV.toDataURL())), LG.set(VV, GV), GV.catch((() => {
            LG.delete(VV)
          }))), GV
        }(GV).then((GV => {
          VV && kV(GV)
        }), (FV => {
          console.error(`Failed to draw the ranked tier icon ${GV}`, FV), VV && lV(!0)
        })), () => {
          VV = !1
        }
      }), [GV]), (0, EV.jsx)(gG, {
        url: null !== FV && void 0 !== FV ? FV : iV ? dG[GV].left : void 0,
        smooth: null !== FV
      })
    }

    function gG(VV) {
      let {
        url: GV,
        smooth: FV = !1
      } = VV;
      return (0, EV.jsx)("span", {
        className: RV()("RankedTierIcon", {
          RankedTierIconSmooth: FV
        }),
        style: void 0 === GV ? void 0 : {
          backgroundImage: `url("${GV}")`
        },
        "aria-hidden": "true"
      })
    }

    function YG(VV) {
      let {
        name: GV,
        color: FV
      } = VV;
      const kV = GV === jG;
      return (0, EV.jsx)("span", {
        className: RV()("RankedTierName", {
          RankedTierNameTop: kV
        }),
        style: kV ? void 0 : {
          color: (0, bV.e)(FV)
        },
        children: GV
      })
    }
    var wG = FV(1863),
      oG = FV(1683);

    function OG(VV) {
      let {
        min: GV,
        max: FV
      } = VV;
      return FV === 1 / 0 ? `${GV}+` : `${GV}\u2013${FV-1}`
    }

    function tG() {
      const {
        t: VV
      } = (0, IV.D)();
      return (0, EV.jsxs)(EV.Fragment, {
        children: [(0, EV.jsx)(oG.d, {
          children: VV("homePage:rankGuide")
        }), (0, EV.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, EV.jsxs)("table", {
            className: "RankGuide",
            children: [(0, EV.jsx)("thead", {
              children: (0, EV.jsxs)("tr", {
                children: [(0, EV.jsx)("th", {
                  scope: "col",
                  children: VV("homePage:rankGuideRank")
                }), (0, EV.jsx)("th", {
                  scope: "col",
                  children: VV("homePage:rankGuideMmr")
                })]
              })
            }), (0, EV.jsx)("tbody", {
              children: SV().reverse().map((VV => (0, EV.jsxs)("tr", {
                children: [(0, EV.jsx)("th", {
                  scope: "row",
                  children: (0, EV.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, EV.jsx)(RG, {
                      icon: VV.icon
                    }), (0, EV.jsx)(YG, {
                      name: VV.name,
                      color: VV.color
                    })]
                  })
                }), (0, EV.jsxs)("td", {
                  children: [(0, EV.jsx)("div", {
                    className: "RankGuideRange",
                    children: OG(VV)
                  }), VV.divisions.length > 0 && (0, EV.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: VV.divisions.map((VV => {
                      let {
                        shorthand: GV,
                        min: FV
                      } = VV;
                      return (0, EV.jsxs)("span", {
                        children: [GV, " ", FV]
                      }, GV)
                    }))
                  })]
                })]
              }, VV.name)))
            })]
          })
        })]
      })
    }
    let qG = !1;

    function AG() {
      if (qG) return;
      qG = !0;
      wG.NotificationProvider.showCustomPopup({
        body: (0, EV.jsx)(tG, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        qG = !1
      }))
    }
    const TG = vV();

    function cG(VV) {
      return `rankedStandingLines:${VV}`
    }

    function pG(VV, GV) {
      try {
        localStorage.setItem(cG(VV), String(GV))
      } catch {}
    }

    function aG(VV) {
      var GV;
      let {
        standing: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), iV = TG.find((VV => {
        let {
          name: GV
        } = VV;
        return GV === FV.tierName
      }));
      return (0, EV.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, EV.jsx)(zV.e, {
          name: "pc" === FV.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, EV.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === FV.inputClass ? kV("homePage:rankedOnPc") : kV("homePage:rankedOnPhone")
        }), iV && (0, EV.jsx)(RG, {
          icon: iV.icon
        }), null !== FV.tierName && null !== FV.tierColor ? (0, EV.jsx)(YG, {
          name: FV.tierName,
          color: FV.tierColor
        }) : (0, EV.jsx)("span", {
          children: kV("homePage:rankedUnranked")
        }), (0, EV.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (GV = FV.mmr) && void 0 !== GV ? GV : `${Math.min(FV.gamesPlayed,rV)}/${rV}`
        })]
      })
    }

    function BG(VV) {
      let {
        gameNameWithVariation: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), {
        userContext: kV,
        isUserContextUpdating: iV
      } = (0, tV.e)(), lV = (0, PV.vb)(GV), fV = (0, PV.Ab)(GV) === HV && function(VV) {
        return nV.includes(VV)
      }(lV), [KV, yV] = (0, gV.useState)(null), dV = `${kV.getPlayerName()}|${GV}`;
      (0, gV.useEffect)((() => {
        let VV = !0;
        return fV && !iV && async function(VV, GV) {
          try {
            const FV = await (0, sV.postJsonWithMetricsCookiesAndJsonResponse)(`${xV.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: GV
            }, {
              retries: 1
            }, VV.getMetricsCookies());
            return Array.isArray(null === FV || void 0 === FV ? void 0 : FV.standings) ? FV.standings : null
          } catch (FV) {
            return console.error("Failed to fetch ranked standing:", FV), null
          }
        }(kV, lV).then((FV => {
          VV && (yV({
            key: dV,
            standings: FV
          }), 0 === (null === FV || void 0 === FV ? void 0 : FV.length) && pG(GV, 0))
        })), () => {
          VV = !1
        }
      }), [fV, iV, kV, lV, dV, GV]);
      const XV = (null === KV || void 0 === KV ? void 0 : KV.key) === dV ? KV.standings : null,
        MV = (0, gV.useRef)(null);
      if ((0, gV.useLayoutEffect)((() => {
          MV.current && pG(GV, function(VV) {
            const [GV, FV] = VV.querySelectorAll(".RankedStanding");
            return void 0 !== FV && FV.offsetTop > GV.offsetTop ? 2 : 1
          }(MV.current))
        }), [XV, GV]), !fV) return null;
      if (null === XV) {
        const VV = function(VV) {
          try {
            const GV = Number(localStorage.getItem(cG(VV)));
            return Number.isInteger(GV) && GV >= 0 && GV <= 2 ? GV : 0
          } catch {
            return 0
          }
        }(GV);
        return 0 === VV ? null : (0, EV.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": VV
          }
        })
      }
      return 0 === XV.length ? null : (0, EV.jsxs)("button", {
        ref: MV,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: (0, NV.f)(AG),
        children: [(0, EV.jsx)("span", {
          className: "RankedStandingsLabel",
          children: FV("homePage:rankGuide")
        }), XV.map((VV => (0, EV.jsx)(aG, {
          standing: VV
        }, VV.inputClass)))]
      })
    }
    var mG = FV(1988),
      DG = FV(116),
      CG = FV(2019),
      UG = FV(7231),
      JG = FV(2272),
      EG = FV(2054),
      uG = FV(2043),
      rG = FV(2159),
      ZG = FV(1425),
      WG = FV(3096),
      vG = FV(4969),
      SG = FV(797),
      PG = FV(167),
      HG = FV(1387),
      nG = FV(2069),
      xG = FV(1244),
      sG = FV(1235),
      NG = FV(21),
      zG = FV(4512),
      bG = FV(1378),
      hG = FV(146),
      QG = FV(4503),
      VF = FV(786),
      GF = FV(9679),
      FF = FV(3024);

    function kF(VV) {
      let {
        preview: GV,
        isBroken: FV
      } = VV;
      const kV = null === GV ? null : (0, fV.h)(GV, "small"),
        iV = (0, lV.g)(null !== kV && void 0 !== kV ? kV : fV.o);
      return null === GV ? (0, EV.jsx)("div", {
        className: RV()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: FV
        }),
        children: (0, EV.jsx)(zV.e, {
          name: FV ? "triangle-exclamation" : "star"
        })
      }) : (0, EV.jsx)("div", {
        className: RV()("FeaturedGamesPopupSlotThumbnail", yV.h),
        style: (0, yV.g)(iV),
        role: "img",
        "aria-label": GV.name,
        children: (0, EV.jsx)(yV.d, {
          image: iV
        })
      })
    }

    function iF(VV) {
      let {
        schematicId: GV,
        gameName: FV
      } = VV;
      const {
        userContext: kV
      } = (0, tV.e)(), lV = (0, FF.d)(), [fV, KV] = (0, gV.useState)(null), [yV, IV] = (0, gV.useState)(null), [dV, XV] = (0, gV.useState)(!1), MV = (0, gV.useCallback)((() => {
        IV(null), CG.e.getFeaturedGames(kV).then((VV => {
          lV.current && KV(VV.slots)
        })).catch((VV => {
          console.error("Failed to get featured games", VV), lV.current && IV("Failed to load featured games")
        }))
      }), [kV, lV]);
      (0, gV.useEffect)((() => {
        MV()
      }), [MV]);
      const jV = (VV, GV) => {
        dV || (XV(!0), CG.e.setFeaturedGame(kV, VV, GV).then((() => {
          lV.current && MV()
        })).catch((VV => {
          console.error("Failed to set featured game", VV), lV.current && IV("Failed to update the featured slot")
        })).finally((() => {
          lV.current && XV(!1)
        })))
      };
      return (0, EV.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, EV.jsx)(oG.d, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !fV && !yV && (0, EV.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, EV.jsx)(mG.c, {})
        }), yV && (0, EV.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: yV
        }), fV && (0, EV.jsxs)(EV.Fragment, {
          children: [(0, EV.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: fV.map((VV => {
              const FV = VV.schematicId === GV,
                kV = null === VV.schematicId,
                {
                  categoryGroup: lV
                } = iV.X[VV.slotId];
              return (0, EV.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, EV.jsx)(kF, {
                  preview: VV.preview,
                  isBroken: !kV
                }), (0, EV.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, EV.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, iV.Gb)(lV), " \xb7 position", " ", (0, iV.Y)(VV.slotId, iV.tc) + 1, " of", " ", (0, iV.pc)(lV, iV.tc)]
                  }), kV && (0, EV.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !kV && null !== VV.preview && (0, EV.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: VV.preview.name
                  }), !kV && null === VV.preview && (0, EV.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, EV.jsx)(zV.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, EV.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [kV && (0, EV.jsxs)(LV.l, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      jV(VV.slotId, GV)
                    },
                    disabled: dV,
                    children: [(0, EV.jsx)(zV.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !kV && !FV && (0, EV.jsxs)(LV.W, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      jV(VV.slotId, GV)
                    },
                    disabled: dV,
                    children: [(0, EV.jsx)(zV.e, {
                      name: "star"
                    }), " Replace"]
                  }), !kV && (0, EV.jsxs)(LV.N, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      jV(VV.slotId, null)
                    },
                    disabled: dV,
                    children: [(0, EV.jsx)(zV.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, VV.slotId)
            }))
          }), (0, EV.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var lF = FV(7344),
      fF = FV(7091);
    const KF = 8,
      yF = 12;

    function IF(VV) {
      let {
        customLobbies: GV,
        favouriteLobbies: FV,
        toggleLikeLobby: kV,
        showReport: iV
      } = VV;
      const [lV, fV] = (0, gV.useState)(KF);
      return (0, gV.useEffect)((() => {
        if (lV >= GV.length) return;
        let VV = !0;
        return (0, CV.h)().then((() => {
          VV && fV(lV + yF)
        })), () => {
          VV = !1
        }
      }), [lV, GV.length]), (0, EV.jsx)(EV.Fragment, {
        children: GV.slice(0, lV).map((VV => (0, EV.jsx)(fF.e, {
          customLobby: VV,
          favouriteLobbies: FV,
          toggleLikeLobby: kV,
          showReport: iV
        }, VV.name)))
      })
    }
    var dF = FV(7100),
      XF = FV(7121),
      MF = FV(7073),
      LF = FV(2189),
      jF = FV(7282),
      RF = FV(3114),
      eF = FV(1356),
      gF = FV(2223);
    var YF = FV(13133);
    var wF = FV(153);
    const oF = {
      skyblock: [FV(13358).c]
    };
    var OF = FV(472);
    const tF = {
      listedVariations: null,
      backgroundImage: fV.o,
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

    function qF(VV, GV) {
      const FV = hG.j[VV.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, fV.h)(VV, "large"),
        badges: (0, XV.filterBadges)(null === FV || void 0 === FV ? void 0 : FV.badges),
        category: VV.gameCategory,
        title: void 0 !== (null === FV || void 0 === FV ? void 0 : FV.title) ? GV(FV.title) : VV.name,
        variationTitle: null,
        description: void 0 !== (null === FV || void 0 === FV ? void 0 : FV.description) ? GV(FV.description) : VV.description,
        ownerSocialPreviewWithoutLocation: "owner" in VV ? VV.owner : null,
        ccu: VV.ccu,
        favourites: VV.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in VV ? VV.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function AF(VV) {
      var GV, FV, kV;
      return null !== (GV = null !== (FV = (0, wF.n)() ? function(VV) {
        for (const [GV, FV] of Object.entries(oF)) {
          const kV = [GV, ...FV.map((VV => (0, PV.yb)(GV, VV)))];
          if (kV.includes(VV)) return kV
        }
        return null
      }(VV) : null) && void 0 !== FV ? FV : null === (kV = hG.d[VV]) || void 0 === kV ? void 0 : kV.listedVariations) && void 0 !== GV ? GV : null
    }
    const TF = (0, QG.d)() ? (0, gV.lazy)((() => Promise.all([FV.e(313), FV.e(307), FV.e(311), FV.e(315), FV.e(294)]).then((() => FV(44367))))) : null;

    function cF() {
      const {
        gameNameWithVariation: VV
      } = (0, EG.r)();
      if ((0, gV.useEffect)(LF.p, []), VV && (0, SG.v)(VV)) return (0, EV.jsx)(pF, {
        urlId: VV
      }, VV);
      const GV = VV && (0, PG.j)(VV) ? VV : "firstParty";
      return (0, EV.jsx)(BF, {}, GV)
    }

    function pF(VV) {
      let {
        urlId: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), {
        userContext: kV,
        isUserContextUpdating: iV
      } = (0, tV.e)(), lV = (0, gV.useMemo)((() => (0, JG.k)(GV)), [GV]);
      (0, gV.useMemo)((() => {
        if (null === lV) return;
        const VV = sV.userContextManager.peekCurrentUserContext();
        (null !== VV ? CG.e.getGame(VV, lV.schematicId) : sV.userContextManager.getCurrentUserContext().then((VV => CG.e.getGame(VV, lV.schematicId)))).catch((VV => {
          null === (0, CG.i)(VV) && console.error(`Failed to get the custom game ${lV.schematicId}`, VV), (0, JG.i)(GV)
        }))
      }), [lV, GV]);
      const [fV, KV] = (0, gV.useState)(null), yV = (0, UG.b)();
      (0, gV.useEffect)((() => {
        if (null !== lV || iV) return;
        let VV = !0;
        return CG.e.getGameByUrlId(kV, GV).then((kV => {
          VV && (kV.takenDown ? aF(FV, kV) : KV({
            urlId: GV,
            game: kV
          }))
        })).catch((kV => {
          const iV = null !== (0, CG.i)(kV);
          iV || console.error(`Failed to find the custom game with urlId ${GV}`, kV), VV && (iV ? aF(FV, null) : (0, uG.navigateToHomePage)())
        })), () => {
          VV = !1
        }
      }), [GV, lV, iV, kV, FV]);
      const dV = null !== lV && void 0 !== lV ? lV : (null === fV || void 0 === fV ? void 0 : fV.urlId) === GV ? fV.game : null;
      return null === dV ? (0, EV.jsx)(mG.c, {}) : yV ? (0, EV.jsx)(BF, {
        gameNameWithVariation: (0, PG.C)(dV.schematicId),
        knownCustomGame: dV
      }, dV.schematicId) : null
    }

    function aF(VV, GV) {
      (0, uG.navigateToHomePage)(), (0, YF.i)(VV, GV)
    }

    function BF(VV) {
      var GV, FV, KV, jV, mV, DV, CV, UV;
      let {
        gameNameWithVariation: JV,
        knownCustomGame: rV = null
      } = VV;
      const {
        t: ZV
      } = (0, IV.D)();
      (0, zG.g)();
      const WV = (0, zG.i)(),
        {
          userContext: vV,
          isUserContextUpdating: SV
        } = (0, tV.e)(),
        HV = (0, MF.g)(),
        nV = (0, uG.useNavigatePreserveSearch)(),
        xV = (0, EG.r)(),
        sV = (0, gV.useMemo)((() => JV ? {
          gameNameWithVariation: JV
        } : xV), [JV, xV]),
        NV = (0, xG.o)(sV),
        bV = (0, gV.useMemo)((() => {
          const VV = function(VV) {
            var GV, FV;
            const kV = AF(VV);
            if (!kV || 0 === kV.length || kV.includes(VV)) return VV;
            const iV = dV.j.getItem((0, wV.p)(VV));
            return iV && kV.includes(iV) ? iV : null !== (GV = null === (FV = hG.d[VV]) || void 0 === FV ? void 0 : FV.defaultListedVariation) && void 0 !== GV ? GV : kV[0]
          }(NV.gameNameWithVariation);
          return VV === NV.gameNameWithVariation ? NV : {
            ...NV,
            gameNameWithVariation: VV
          }
        }), [NV]);
      (0, gV.useEffect)((() => {
        const VV = NV.gameNameWithVariation;
        bV.gameNameWithVariation !== VV && VV !== (0, PV.Ab)(VV) && nV((0, BV.x)(bV.gameNameWithVariation), {
          replace: !0
        })
      }), [bV.gameNameWithVariation, NV.gameNameWithVariation, nV]);
      const hV = (0, RF.n)({
        kind: "play",
        gameNameWithVariation: bV.gameNameWithVariation,
        lobbyName: null
      });
      var QV;
      QV = NV.gameNameWithVariation, (0, gV.useEffect)((() => {
        if (!eF.g.has(QV)) return gF.c.setViewingGame(QV), () => {
          gF.c.setViewingGame(null)
        }
      }), [QV]);
      const [VG, GG] = (0, gV.useState)(""), FG = gV.useRef(null), [kG, iG] = (0, gV.useState)(), lG = (0, PG.j)(bV.gameNameWithVariation), fG = (0, gV.useMemo)((() => lG ? null : function(VV, GV, FV) {
        var kV, iV;
        const lV = hG.d[VV];
        return (0, OF.E)(lV) ? null : {
          listedVariations: AF(VV),
          backgroundImage: (0, fV.j)(VV, (0, fV.e)(lV)),
          badges: (0, XV.filterBadges)(lV.badges),
          category: lV.type,
          title: FV(lV.title),
          variationTitle: lV.variationTitle ? FV(lV.variationTitle) : null,
          description: FV(lV.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== GV ? null !== (kV = GV[VV]) && void 0 !== kV ? kV : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: lV.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: lV.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (iV = lV.canCreateCustomLobbies) || void 0 === iV || iV,
          countdownInformation: (0, wV.l)(VV)
        }
      }(bV.gameNameWithVariation, WV, ZV)), [lG, bV.gameNameWithVariation, WV, ZV]), [KG, yG] = (0, gV.useState)(!1), [IG, dG] = (0, gV.useState)(null), [XG, MG] = (0, gV.useState)((() => rV ? qF(rV, ZV) : tF)), LG = null !== fG && void 0 !== fG ? fG : XG, [jG] = (0, gV.useState)(LG === tF), RG = (0, lV.g)(LG.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: eG,
        recentlyPlayedCustomLobbies: gG
      } = (0, gV.useMemo)((() => function(VV, GV, FV, kV) {
        var iV;
        const lV = VV => {
            const FV = (0, PG.v)(VV),
              kV = GV.find((GV => "custom" === GV.type ? GV.schematicId === FV : GV.gameNameWithVariation === VV));
            return kV ? [...kV.recentLobbies] : []
          },
          fV = (0, XV.getRecentGameNameWithVariationLobbiesKey)(VV),
          KV = null !== (iV = dV.j.getItem(fV)) && void 0 !== iV ? iV : [],
          yV = [...lV(VV), ...KV],
          IV = [];
        for (const dV of yV)(0, VF.B)(dV) && !IV.includes(dV) && IV.push(dV);
        let MV = yV;
        if (FV) {
          const VV = lV("classic_worlds"),
            GV = yV.filter((GV => !VV.includes(GV)));
          MV = [...VV, ...GV]
        }
        const LV = [],
          jV = !1 === kV ? [] : MV;
        for (const dV of jV)(0, VF.B)(dV) || LV.includes(dV) || LV.push(dV);
        return {
          recentlyPlayedPublicLobbies: IV,
          recentlyPlayedCustomLobbies: LV
        }
      }(bV.gameNameWithVariation, HV, LG.showWorldsInsteadOfCustomLobbies, LG.canCreateCustomLobbies)), [bV.gameNameWithVariation, HV, LG.showWorldsInsteadOfCustomLobbies, LG.canCreateCustomLobbies]), [YG, oG] = (0, gV.useState)(!0), [OG, tG] = (0, gV.useState)([]), [qG, AG] = (0, gV.useState)(null), [TG, cG] = (0, gV.useState)("explore"), pG = (0, gV.useRef)(!1), aG = (0, gV.useCallback)((VV => {
        (0, YV.unstable_batchedUpdates)((() => {
          iG(VV), MG((GV => ({
            ...qF(VV, ZV),
            isFavourite: GV.isFavourite
          })))
        }))
      }), [ZV]);
      (0, gV.useEffect)((() => {
        null === NG.e.get("gameEntrySource") && (0, NG.j)("gameInformationPageDirect")
      }), []);
      const mG = (0, gV.useRef)(null);
      (0, gV.useEffect)((() => {
        const VV = VV => {
            mG.current = VV.target instanceof Element ? VV.target.closest("a, button") : null
          },
          GV = VV => {
            "Tab" === VV.key && (mG.current = null)
          };
        return document.addEventListener("pointerdown", VV, !0), document.addEventListener("keydown", GV, !0), () => {
          document.removeEventListener("pointerdown", VV, !0), document.removeEventListener("keydown", GV, !0)
        }
      }), []), (0, qV.c)("Enter", (VV => {
        const GV = VV.target instanceof Element ? VV.target : null;
        if (VV.defaultPrevented || null !== GV && void 0 !== GV && GV.closest("input, textarea, select")) return;
        const FV = null === GV || void 0 === GV ? void 0 : GV.closest("a, button");
        FV && FV !== mG.current || (VV.preventDefault(), wF())
      })), (0, AV.e)(uG.navigateToHomePage);
      const UG = eG.length > 0 || gG.length > 0,
        JG = eG[0],
        ZG = hV.asksLeader || !LG.useRejoinLastLobbyButton || 0 === eG.length,
        SG = lG && null === LG.ownerSocialPreviewWithoutLocation,
        QG = vV.getPlayerName() === (null === kG || void 0 === kG || null === (GV = kG.owner) || void 0 === GV ? void 0 : GV.name),
        FF = vV.playerHasRank("developer") || vV.playerHasRank("admin") && QG ? (0, HG.f)(bV.gameNameWithVariation, !0) : null,
        kF = null !== (FV = null === (KV = LG.badges.find((VV => "event" === VV.type))) || void 0 === KV ? void 0 : KV.event) && void 0 !== FV ? FV : null,
        KF = ZG ? LV.h : LV.d,
        yF = function(VV, GV, FV, kV) {
          const iV = void 0 === GV || FV ? null : kV("homePage:rejoinLobbyNumber", {
            number: GV
          });
          return VV.length > 0 ? {
            target: VV,
            label: kV("general:join"),
            reserveLabel: iV
          } : {
            target: GV,
            label: null !== iV && void 0 !== iV ? iV : kV("general:join"),
            reserveLabel: null
          }
        }(VG, JG, !ZG, ZV),
        LF = (0, EV.jsx)(MV.i, {
          tooltipInner: (0, EV.jsx)("div", {
            children: ZV("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, EV.jsx)(KF, {
            className: "GameInformationButton",
            padDefaultFocus: ZG,
            disabled: hV.requested,
            onClick: () => {
              wF()
            },
            children: (0, EV.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [ZG && !hV.requested && (0, EV.jsxs)(EV.Fragment, {
                children: [(0, EV.jsx)(zV.e, {
                  name: "play"
                }), " "]
              }), (0, RF.d)(ZV, hV, "homePage:quickPlay")]
            })
          })
        });
      (0, gV.useEffect)((() => {
        if (!lG || SV) return;
        let VV = !0;
        const GV = (0, PG.v)(bV.gameNameWithVariation);
        return CG.e.getGame(vV, GV).then((GV => {
          VV && (GV.takenDown ? dG({
            ownGame: GV
          }) : aG(GV))
        })).catch((GV => {
          const FV = null !== (0, CG.i)(GV);
          FV || console.error("Failed to get Custom Game information", GV), VV && (FV ? dG({
            ownGame: null
          }) : (0, uG.navigateToHomePage)())
        })), CG.e.getFavouriteGames(vV).then((FV => {
          VV && MG((VV => ({
            ...VV,
            isFavourite: FV.includes(GV)
          })))
        })).catch((GV => {
          console.error("Failed to get favourite games", GV), VV && yG(!0)
        })), () => {
          VV = !1
        }
      }), [lG, SV, bV.gameNameWithVariation, aG, vV]), (0, gV.useEffect)((() => {
        null !== IG && aF(ZV, IG.ownGame)
      }), [IG, ZV]);
      const YF = !lG && null === fG;

      function wF(VV) {
        (0, RF.j)(bV.gameNameWithVariation, null !== VV && void 0 !== VV ? VV : null, "game_page", void 0 !== VV) || function(VV) {
          (0, jF.f)();
          const GV = void 0 === VV ? (0, sG.j)() : null;
          nV(null !== GV && void 0 !== GV ? GV : (0, oV.b)(bV.gameNameWithVariation, VV))
        }(VV)
      }(0, gV.useEffect)((() => {
        YF && (0, uG.navigateToHomePage)()
      }), [YF]), (0, gV.useEffect)((() => {
        if (!1 === LG.canCreateCustomLobbies) return;
        let VV = !0;
        return null !== LG.showWorldsInsteadOfCustomLobbies && !1 === SV && (oG(!0), CG.e.getFavouriteLobbies(vV).then((VV => {
          AG(VV)
        })), CG.e.getOpenCustomLobbies(vV, {
          gameNameWithVariation: LG.showWorldsInsteadOfCustomLobbies ? "classic" : bV.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === TG,
          onlyFavouriteLobbies: "favourite" === TG
        }).then((GV => {
          VV && (0, YV.unstable_batchedUpdates)((() => {
            tG(GV), oG(!1)
          }))
        })).catch((GV => {
          console.error("Failed to get open custom lobbies", GV), VV && oG(!1)
        }))), () => {
          VV = !1
        }
      }), [SV, bV, TG, LG.showWorldsInsteadOfCustomLobbies, LG.canCreateCustomLobbies, vV]);
      const oF = (0, gV.useCallback)((async VV => {
          try {
            if (!qG) return;
            qG.includes(VV) ? (CG.e.unfavouriteLobby(vV, VV), AG(qG.filter((GV => GV !== VV)))) : (CG.e.favouriteLobby(vV, VV).catch((VV => {
              console.error("Failed to favourite lobby", VV)
            })), AG([...qG, VV]))
          } catch (GV) {
            console.error("Failed to like lobby", GV)
          }
        }), [vV, qG]),
        cF = (null === kG || void 0 === kG ? void 0 : kG.schematicId) === (0, PG.v)(NV.gameNameWithVariation) ? kG : null,
        pF = cF && (0, BV.E)(NV.gameNameWithVariation, (VV => ZV(VV)), cF);
      (0, rG.h)(cF && (0, BV.x)(NV.gameNameWithVariation, cF));
      const BF = DG.featureFlags.canUseCustomLobbies && !0 === LG.canCreateCustomLobbies;
      (0, gV.useEffect)((() => {
        BF && (0, WG.g)()
      }), [BF]);
      const DF = (0, EV.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, EV.jsx)(uV, {
          gameNameWithVariation: bV.gameNameWithVariation
        })
      });
      return (0, EV.jsx)(EV.Fragment, {
        children: (0, EV.jsxs)("article", {
          className: RV()("GameInformation", {
            GameInformationFadeIn: jG,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (jV = LG.countdownInformation) || void 0 === jV ? void 0 : jV.type)
          }),
          children: [pF && (0, EV.jsx)(OV.e, {
            meta: pF
          }), (0, EV.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, EV.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, EV.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, EV.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, EV.jsx)("div", {
                  className: RV()("GameInformationTopBackgroundImage", yV.h),
                  style: (0, yV.g)(RG),
                  children: (0, EV.jsx)(yV.d, {
                    image: RG
                  })
                })]
              }), (0, EV.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, EV.jsx)(lF.b, {
                  gamePage: !0
                }), (0, EV.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, EV.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, EV.jsxs)("div", {
                      className: RV()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: SG
                      }),
                      children: [LG.badges.map((VV => (0, EV.jsx)(kV.e, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${VV.type}`,
                        children: (0, EV.jsx)(pV.c, {
                          badge: VV
                        })
                      }, VV.type))), lG && (0, EV.jsx)(kV.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, EV.jsx)(cV.c, {
                          text: (0, iV.xb)({
                            type: "playerCrafted"
                          })
                        })
                      }), LG.category && (0, EV.jsx)(kV.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, EV.jsx)(cV.c, {
                          text: [{
                            str: (0, iV.zb)(LG.category).toUpperCase()
                          }]
                        })
                      }), null !== LG.ccu && (0, EV.jsxs)(kV.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, EV.jsx)(zV.e, {
                          name: "user"
                        }), (0, VF.I)(LG.ccu), " online"]
                      }), null !== LG.ownerSocialPreviewWithoutLocation && (0, EV.jsxs)(kV.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, EV.jsx)("span", {
                          children: "Made by"
                        }), (0, EV.jsx)(vG.f, {
                          playerSocialPreview: {
                            ...LG.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), SG && (0, EV.jsxs)(kV.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, EV.jsx)("span", {
                          children: "Made by"
                        }), (0, EV.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== LG.favourites && (null !== LG.isFavourite || lG && !KG) && (0, EV.jsx)(LV.r, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== pG.current && (pG.current = !0, null !== LG.isFavourite)) {
                              const VV = (0, PG.v)(bV.gameNameWithVariation);
                              let GV;
                              LG.isFavourite ? (GV = -1, CG.e.unfavouriteGame(vV, VV).catch((VV => {
                                console.error("Failed to get unfavourite game", VV)
                              })).finally((() => {
                                pG.current = !1
                              }))) : (GV = 1, CG.e.favouriteGame(vV, VV).catch((VV => {
                                console.error("Failed to get favourite game", VV)
                              })).finally((() => {
                                pG.current = !1
                              }))), MG((VV => ({
                                ...VV,
                                isFavourite: !VV.isFavourite
                              }))), MG((VV => ({
                                ...VV,
                                favourites: VV.favourites + GV
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (mV = LG.isFavourite) && void 0 !== mV && mV,
                        disabled: null === LG.isFavourite,
                        className: RV()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === LG.isFavourite
                        })
                      }, null === LG.isFavourite ? "pending" : "known"), lG && !SG && DG.featureFlags.useSocialFeatures && !QG && (0, EV.jsx)(dF.c, {
                        targetType: "customGame",
                        targetId: (0, PG.v)(bV.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), FF && (lG || (0, bG.d)(FF)) && (0, EV.jsxs)(LV.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          nV((0, nG.q)(FF))
                        },
                        children: [(0, EV.jsx)(zV.e, {
                          name: "star-christmas"
                        }), " ", ZV("studio:viewInStudio")]
                      }), lG && vV.playerHasRank("developer") && (0, EV.jsxs)(LV.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, GF.e)({
                            schematicId: (0, PG.v)(bV.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, EV.jsx)(zV.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), lG && vV.playerHasRank("developer") && (0, EV.jsxs)(LV.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          wG.NotificationProvider.showCustomPopup({
                            body: () => (0, EV.jsx)(iF, {
                              schematicId: (0, PG.v)(bV.gameNameWithVariation),
                              gameName: LG.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, EV.jsx)(zV.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (DV = LG.countdownInformation) || void 0 === DV ? void 0 : DV.type) && (0, EV.jsxs)(kV.e, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, EV.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, EV.jsx)(TV.b, {
                            toTime: LG.countdownInformation.countdownToTime
                          })]
                        }), (0, EV.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: LG.countdownInformation.previewText
                        })]
                      })]
                    }, SG ? "pending" : "shown"), (0, EV.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, EV.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, EV.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [LG.title, " ", LG.variationTitle && (null === (CV = hG.d[bV.gameNameWithVariation]) || void 0 === CV ? void 0 : CV.variationThumbnailUseBigRatio) && (0, EV.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: LG.variationTitle
                          })]
                        })
                      }), LG.listedVariations && LG.listedVariations.length > 1 && (0, EV.jsx)("div", {
                        className: RV()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (UV = hG.d[bV.gameNameWithVariation]) || void 0 === UV ? void 0 : UV.variationThumbnailUseBigRatio
                        }),
                        children: LG.listedVariations.map((VV => {
                          var GV, FV;
                          return (0, EV.jsxs)(mF, {
                            variation: VV,
                            isSelected: bV.gameNameWithVariation === VV,
                            children: [null !== WV && (0, EV.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, EV.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, EV.jsx)(zV.e, {
                                  name: "user"
                                }), " ", (0, VF.I)(null !== (GV = WV[VV]) && void 0 !== GV ? GV : 0)]
                              })
                            }), (0, EV.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: ZV(null !== (FV = hG.d[VV].variationTitle) && void 0 !== FV ? FV : hG.d[VV].title)
                            }), (0, EV.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, XV.filterBadges)(hG.d[VV].badges).map((VV => (0, EV.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + VV.type,
                                children: (0, EV.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, EV.jsx)(pV.c, {
                                    badge: VV
                                  })
                                })
                              }, VV.type)))
                            })]
                          }, VV)
                        }))
                      })]
                    }), LG.description && (0, EV.jsx)("p", {
                      className: "GameInformationDescription",
                      children: LG.description
                    })]
                  }), !lG && (0, EV.jsx)(BG, {
                    gameNameWithVariation: bV.gameNameWithVariation
                  }), (0, EV.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, EV.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!ZG && (0, EV.jsx)(MV.i, {
                        tooltipInner: (0, EV.jsx)("div", {
                          children: ZV("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, EV.jsx)(LV.h, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            wF(JG)
                          },
                          children: (0, EV.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, EV.jsx)(zV.e, {
                              name: "play"
                            }), " ", ZV("homePage:rejoinLobbyNumber", {
                              number: JG
                            })]
                          })
                        })
                      }), ZG && LF]
                    }), (0, EV.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!ZG && LF, (0, EV.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, EV.jsx)(zV.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, EV.jsx)(eV.c, {
                          className: "JoinLobbyInput",
                          placeholderText: ZV("homePage:lobbyName"),
                          maxLength: VF.G,
                          domRef: FG,
                          onValueChange: VV => {
                            VV = (0, VF.ib)(VV), GG(VV)
                          },
                          onEnter: () => {
                            wF(yF.target)
                          }
                        }), (0, EV.jsx)(LV.d, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            wF(yF.target)
                          },
                          children: (0, EV.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, EV.jsx)("span", {
                              children: yF.label
                            }), null !== yF.reserveLabel && (0, EV.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: yF.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, EV.jsxs)("section", {
                      className: RV()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !UG
                      }),
                      children: [(0, EV.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, EV.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, EV.jsx)(zV.e, {
                            name: "clock-rotate-left"
                          }), UG && (0, EV.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: ZV("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, EV.jsx)(XF.d, {
                        lobbyGroups: [eG, gG],
                        onLobbyClick: VV => {
                          wF(VV)
                        },
                        keyPrefix: bV.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== kF && (0, EV.jsx)(aV.c, {
                eventName: kF,
                children: TF && !lG && (0, EV.jsx)(gV.Suspense, {
                  fallback: null,
                  children: (0, EV.jsx)(TF, {
                    gameNameWithVariation: bV.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), LG.description && (0, EV.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: LG.description
              }), TF && null === kF && !lG && (0, EV.jsx)(gV.Suspense, {
                fallback: null,
                children: (0, EV.jsx)(TF, {
                  gameNameWithVariation: bV.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), BF && (0, EV.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, EV.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, EV.jsxs)("div", {
                  className: RV()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === LG.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === LG.showWorldsInsteadOfCustomLobbies && (0, EV.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, EV.jsx)(zV.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, EV.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, EV.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), ZV("game:worlds")]
                    })]
                  }), !1 === LG.showWorldsInsteadOfCustomLobbies && (0, EV.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, EV.jsx)(zV.e, {
                      name: "joystick"
                    }), (0, EV.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, EV.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), ZV("homePage:customLobbies")]
                    })]
                  }), (0, EV.jsx)(LV.W, {
                    onClick: () => {
                      cG("explore")
                    },
                    active: "explore" === TG,
                    children: ZV("general:explore")
                  }), (0, EV.jsx)(LV.W, {
                    onClick: () => {
                      cG("favourite")
                    },
                    active: "favourite" === TG,
                    children: ZV("homePage:favouriteLobbies")
                  }), (0, EV.jsx)(LV.W, {
                    onClick: () => {
                      cG("owned")
                    },
                    active: "owned" === TG,
                    children: ZV("homePage:ownedLobbies")
                  })]
                }), (0, EV.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, EV.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, EV.jsx)(fF.d, {
                      label: "Create",
                      gameNameWithVariation: bV.gameNameWithVariation,
                      onClick: () => {
                        (0, WG.e)(bV.gameNameWithVariation)
                      }
                    }), !0 === YG && (0, EV.jsx)(fF.h, {}), !1 === YG && (0, EV.jsx)(IF, {
                      customLobbies: OG,
                      favouriteLobbies: qG,
                      toggleLikeLobby: oF,
                      showReport: DG.featureFlags.useSocialFeatures && "owned" !== TG
                    })]
                  }), DF]
                })]
              })
            })]
          }), !BF && DF]
        })
      })
    }

    function mF(VV) {
      let {
        variation: GV,
        isSelected: FV,
        children: iV
      } = VV;
      const IV = hG.d[GV],
        XV = (0, fV.j)(GV, (0, fV.m)(IV)),
        MV = (0, lV.g)(XV),
        LV = (0, KV.i)([(0, fV.i)(GV, (0, fV.e)(IV))]);
      return (0, EV.jsxs)(kV.e, {
        as: uG.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, BV.x)(GV),
        replace: !0,
        className: RV()("GameInformationVariation", yV.h, {
          SelectedGameInformationVariation: FV
        }),
        onClick: VV => {
          if (!(0, ZG.b)(VV)) return;
          const FV = (0, wV.p)(GV);
          dV.j.setItem(FV, GV)
        },
        onMouseEnter: LV.start,
        onMouseLeave: LV.cancel,
        onFocus: LV.start,
        onBlur: LV.cancel,
        style: null !== MV.src ? {
          "--variation-art": `url(${MV.src})`
        } : void 0,
        children: [(0, EV.jsx)(yV.d, {
          image: MV
        }), iV]
      })
    }
  },
  10196: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      e: () => IV
    });
    var kV = FV(7907);
    const iV = "#35436e",
      lV = 3,
      fV = "#35436e",
      KV = 4.5;

    function yV(VV) {
      return dV(VV, iV, lV)
    }

    function IV(VV) {
      return dV(VV, fV, KV)
    }

    function dV(VV, GV, FV) {
      const iV = XV((0, kV.d)(GV)),
        lV = VV => {
          return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
          var GV, kV
        },
        fV = (0, kV.d)(VV);
      if (lV(fV)) return VV;
      for (let KV = 5; KV < 100; KV += 5) {
        const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
        if (lV(VV)) return (0, kV.f)(VV)
      }
      return "#ffffff"
    }

    function XV(VV) {
      const [GV, FV, kV] = VV.map((VV => {
        const GV = VV / 255;
        return GV <= .03928 ? GV / 12.92 : ((GV + .055) / 1.055) ** 2.4
      }));
      return .2126 * GV + .7152 * FV + .0722 * kV
    }
  },
  9679: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => wV
    });
    var kV = FV(76),
      iV = FV(1979),
      lV = FV(2019),
      fV = FV(3024),
      KV = FV(1472),
      yV = FV(1988),
      IV = FV(1878),
      dV = FV(1897),
      XV = FV(1414),
      MV = FV.n(XV),
      LV = FV(9675),
      jV = FV(1444);

    function RV(VV) {
      let {
        info: GV,
        className: FV
      } = VV;
      const {
        statusText: kV,
        rowText: iV
      } = (0, LV.f)();
      return (0, jV.jsxs)("div", {
        className: MV()("GameApprovalInfoDetails", FV),
        children: [(0, jV.jsxs)("div", {
          className: MV()("GameApprovalInfoSummary", GV.overallPassed ? "Passed" : "Failed"),
          children: [(0, jV.jsx)(dV.e, {
            name: GV.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, jV.jsx)("span", {
            children: kV(GV.status)
          })]
        }), GV.rows.length > 0 && (0, jV.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: GV.rows.map((VV => {
            const {
              label: GV,
              value: FV
            } = iV(VV);
            return (0, jV.jsxs)("div", {
              className: MV()("GameApprovalInfoRow", VV.passed ? "Passed" : "Failed"),
              children: [(0, jV.jsx)(dV.e, {
                name: VV.passed ? "check" : "xmark"
              }), (0, jV.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, jV.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: GV
                }), null !== FV && (0, jV.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: FV
                })]
              })]
            }, VV.kind)
          }))
        })]
      })
    }
    var eV = FV(1565),
      gV = FV(1863),
      YV = FV(1683);

    function wV(VV) {
      gV.NotificationProvider.showCustomPopup({
        body: () => (0, jV.jsx)(oV, {
          ...VV
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function oV(VV) {
      let {
        schematicId: GV,
        canOverride: FV,
        onApprovalChanged: XV
      } = VV;
      const {
        t: MV
      } = (0, eV.D)(), {
        userContext: LV
      } = (0, KV.e)(), gV = (0, fV.d)(), [wV, oV] = (0, kV.useState)(null), [OV, tV] = (0, kV.useState)(null), [qV, AV] = (0, kV.useState)(!1), TV = (0, kV.useCallback)((() => {
        tV(null), lV.e.getGameApprovalInfo(LV, GV).then((VV => {
          gV.current && oV(VV)
        })).catch((VV => {
          console.error("Failed to get game approval info", VV), gV.current && tV(MV("studio:approvalLoadFailed"))
        }))
      }), [LV, GV, gV, MV]);
      (0, kV.useEffect)((() => {
        TV()
      }), [TV]);
      const cV = VV => {
        qV || (AV(!0), lV.e.setGameApproval(LV, GV, VV).then((() => {
          null === XV || void 0 === XV || XV(), gV.current && TV()
        })).catch((VV => {
          console.error("Failed to set game approval", VV)
        })).finally((() => {
          gV.current && AV(!1)
        })))
      };
      return (0, jV.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, jV.jsx)(YV.d, {
          role: "heading",
          "aria-level": 1,
          children: MV("studio:approvalTitle")
        }), !wV && !OV && (0, jV.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, jV.jsx)(yV.c, {})
        }), OV && (0, jV.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: OV
        }), wV && (0, jV.jsxs)(jV.Fragment, {
          children: [(0, jV.jsx)(RV, {
            info: wV
          }), FV && (0, jV.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== wV.manualOverride && (0, jV.jsx)(IV.i, {
              tooltipInner: (0, jV.jsx)("div", {
                children: MV("studio:approvalApproveTooltip")
              }),
              children: (0, jV.jsxs)(iV.h, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  cV(!0)
                },
                disabled: qV,
                children: [(0, jV.jsx)(dV.e, {
                  name: "check"
                }), " ", MV("studio:approvalApprove")]
              })
            }), !1 !== wV.manualOverride && (0, jV.jsx)(IV.i, {
              tooltipInner: (0, jV.jsx)("div", {
                children: MV("studio:approvalDenyTooltip")
              }),
              children: (0, jV.jsxs)(iV.N, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  cV(!1)
                },
                disabled: qV,
                children: [(0, jV.jsx)(dV.e, {
                  name: "xmark"
                }), " ", MV("studio:approvalDeny")]
              })
            }), null !== wV.manualOverride && (0, jV.jsx)(IV.i, {
              tooltipInner: (0, jV.jsx)("div", {
                children: MV("studio:approvalClearOverrideTooltip")
              }),
              children: (0, jV.jsxs)(iV.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  cV(null)
                },
                disabled: qV,
                children: [(0, jV.jsx)(dV.e, {
                  name: "arrows-rotate"
                }), " ", MV("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9675: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      f: () => fV
    });
    var kV = FV(169),
      iV = FV(1565);
    const lV = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function fV() {
      const {
        t: VV,
        selectedLanguage: GV
      } = (0, iV.D)();
      return {
        statusText: GV => VV(lV[GV]),
        rowText: FV => {
          const lV = (VV, FV) => (0, kV.R)((0, iV.p)(GV.code, VV), 0, FV),
            fV = (GV, FV) => null === FV ? GV : VV("studio:approvalWithMinDays", {
              value: GV,
              days: FV
            });
          switch (FV.kind) {
            case "ownerAccountAge": {
              const GV = FV.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: VV("studio:approvalAccountAgeLabel"),
                value: fV(VV(GV, {
                  age: lV(GV, FV.accountAgeMs)
                }), FV.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: VV("studio:approvalSinceUnbannedLabel"), value: fV(lV("studio:approvalSinceUnbannedLabel", FV.sinceMs), FV.minDays)
              };
            case "reportHold": {
              const {
                detail: GV
              } = FV;
              if (null === GV) return {
                label: VV("studio:approvalUnderInvestigation"),
                value: null
              };
              const kV = GV.weightedReporters.toFixed(1),
                iV = GV.threshold.toFixed(1),
                fV = VV("studio:approvalReportHoldLabel", {
                  hours: GV.windowHours
                });
              if (null === GV.heldUntil) return {
                label: fV,
                value: VV("studio:approvalReportHoldValue", {
                  weightedReporters: kV,
                  threshold: iV
                })
              };
              const KV = "studio:approvalReportHoldValueHeld";
              return {
                label: fV,
                value: VV(KV, {
                  weightedReporters: kV,
                  threshold: iV,
                  time: lV(KV, GV.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function KV(VV) {
      return null === VV.manualOverride && VV.rows.some((VV => "reportHold" === VV.kind && !VV.passed))
    }
  },
  13133: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      i: () => gV
    });
    var kV = FV(453),
      iV = FV(948),
      lV = FV(167),
      fV = FV(1387),
      KV = FV(786),
      yV = FV(2645),
      IV = FV(3122),
      dV = FV(2019),
      XV = FV(1863),
      MV = FV(1475),
      LV = FV(13126),
      jV = FV(2043),
      RV = FV(2069);

    function eV(VV, GV) {
      const FV = !0 === GV.debugResult.gameRefused,
        lV = FV || GV.code === kV.o.REQUEST_TO_MATCHMAKING ? (0, LV.p)(GV.message) : null;
      if (null !== lV) return OV(VV, VV((0, LV.v)(lV)), VV(LV.t[lV])), !0;
      if (FV) return async function(VV) {
        const {
          gameNameWithVariation: GV,
          lobbyName: FV,
          shownLobbyName: kV
        } = yV.gameBridge.latest("connectedGame"), iV = "classic" === GV && (0, KV.w)(FV) ? kV : await (0, IV.k)(VV, GV, FV);
        return "" !== iV ? VV("general:cantJoinGame", {
          game: iV
        }) : VV("general:cantJoinThisGame")
      }(VV).then((FV => {
        OV(VV, FV, GV.message)
      })), !0;
      const {
        joinFailure: fV
      } = GV.debugResult, dV = "refused" === (null === fV || void 0 === fV ? void 0 : fV.at) ? fV.code : null;
      return dV === iV.e.reviewLobbyEmpty.code ? (OV(VV, VV("general:cantJoinThisGame"), iV.e.reviewLobbyEmpty.text), !0) : dV === iV.e.schematicNotPublished.code ? (async function(VV, GV) {
        const FV = YV(),
          kV = await oV(FV);
        if (null === kV || kV.gamePublished || !await async function(VV) {
            const GV = await MV.userContextManager.getCurrentUserContext();
            return !GV.playerHasRank("developer") || GV.getPlayerName() === VV.owner.name
          }(kV)) return void OV(VV, VV("general:cantJoinThisGame"), GV);
        await wV(VV, "rocket-launch", VV("studio:gameNotPublishedTitle", {
          game: kV.name
        }), VV("studio:publishInStudio"), FV)
      }(VV, GV.message), !0) : (dV === iV.e.schematicBanned.code || dV === iV.e.customGameTakenDown.code) && (oV(YV()).then((GV => {
        gV(VV, GV)
      })), !0)
    }

    function gV(VV, GV) {
      !0 !== (null === GV || void 0 === GV ? void 0 : GV.takenDown) ? OV(VV, VV("general:cantJoinThisGame"), iV.e.customGameTakenDown.text) : wV(VV, "lock", VV("studio:gameTakenDownTitle", {
        game: GV.name
      }), VV("studio:viewInStudio"), GV.schematicId)
    }

    function YV() {
      return (0, lV.v)(yV.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function wV(VV, GV, FV, kV, iV) {
      !0 === await XV.NotificationProvider.showPromptPopup({
        icon: GV,
        title: FV,
        confirmText: kV,
        cancelText: VV("general:cancel")
      }).getResult() && (0, jV.navigatePreserveSearch)((0, RV.q)((0, fV.c)(iV), "manage"))
    }
    async function oV(VV) {
      try {
        return await dV.e.getGame(await MV.userContextManager.getCurrentUserContext(), VV, !0)
      } catch (GV) {
        return (0, dV.f)(GV) || console.error(`Failed to get game ${VV}`, GV), null
      }
    }

    function OV(VV, GV, FV) {
      XV.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: GV,
        subtitle: FV,
        confirmText: VV("general:ok"),
        cancelText: ""
      })
    }
  },
  7907: (VV, GV, FV) => {
    function kV(VV) {
      return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function iV(VV) {
      return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
    }
    FV.d(GV, {
      d: () => iV,
      f: () => kV
    })
  },
  13126: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      f: () => yV,
      i: () => fV,
      m: () => dV,
      p: () => XV,
      t: () => LV,
      v: () => MV
    });
    var kV = FV(948),
      iV = FV(7126);

    function lV(VV) {
      return fV(VV) === kV.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function fV(VV) {
      return "object" === typeof VV && null !== VV ? VV.code : void 0
    }
    const KV = new Set([kV.e.failedConnectionArgs.code, kV.e.failedConnectionArgs2.code, kV.e.failedConnectionArgs4.code, kV.e.failedConnectionArgs5.code]);

    function yV(VV) {
      return "refused" === (null === VV || void 0 === VV ? void 0 : VV.at) && KV.has(VV.code)
    }
    let IV = 0;

    function dV() {
      return IV++, 1 === IV ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function XV(VV) {
      var GV;
      return null !== (GV = Object.keys(iV.b).find((GV => iV.b[GV] === VV))) && void 0 !== GV ? GV : null
    }

    function MV(VV) {
      return "notWhitelisted" === VV ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LV = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13317: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    let kV = null,
      iV = null;

    function lV() {
      return kV ??= FV.e(1).then((() => FV(44467))).then((VV => (iV = VV, VV)), (VV => {
        throw kV = null, VV
      })), kV
    }
  },
  13358: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV,
      g: () => kV
    });
    const kV = "skyblockSkills",
      iV = "skills_test_gym"
  },
  13324: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  13327: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  13334: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  9538: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9547: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9550: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  13341: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  13350: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);