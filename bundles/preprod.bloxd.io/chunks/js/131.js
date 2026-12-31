export const id = 131;
export const ids = [131, 151];
export const modules = {
  14196: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => TU
    });
    var EU = aU(1651),
      cU = aU(1420),
      XU = aU(1423),
      dU = aU.n(XU),
      HU = aU(76),
      sU = aU(2056),
      hU = aU(5915),
      DU = aU(1609),
      vU = aU(3455),
      AU = aU(2027),
      nU = aU(3450),
      MU = aU(5548),
      KU = aU(5980),
      VU = aU(1482),
      bU = aU(1455);
    const CU = 15e3,
      rU = 2500;

    function TU(UU) {
      var pU;
      let {
        eventName: aU,
        inPlace: XU = !1,
        children: sU
      } = UU;
      const {
        t: VU
      } = (0, DU.J)(), CU = cU.g[aU], [rU, TU] = (0, HU.useState)((() => Date.now() >= CU.endsAt.getTime())), [RU, FU] = (0, HU.useState)("overall"), PU = qU(aU, RU), IU = lU("loaded" === PU.status ? PU.leaderboard : null), ZU = WU(PU), xU = vU.e[`profileEffect_${CU.prizePack}`], zU = xU ? null : (0, hU.e)(CU.prizePack);
      if (rU) return null;
      const BU = "loaded" === PU.status ? PU.leaderboard : null,
        uU = null !== (pU = null === BU || void 0 === BU ? void 0 : BU.entries) && void 0 !== pU ? pU : null,
        YU = null !== BU && void 0 !== BU && BU.own && null !== uU && !uU.some((UU => UU.isOwn)) ? BU.own : null;
      return (0, bU.jsx)("section", {
        className: dU()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: XU
        }),
        children: (0, bU.jsxs)(EU.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, bU.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, bU.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, bU.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, bU.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), VU("gameEvents:live")]
              }), (0, bU.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [VU("gameEvents:endsIn"), (0, bU.jsx)(MU.e, {
                  toTime: CU.endsAt,
                  onReachEndOfCountdown: () => {
                    TU(!0)
                  }
                })]
              })]
            }), (0, bU.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: VU(CU.titleKey)
            }), CU.descriptionKey && (0, bU.jsx)("p", {
              className: "GameEventPanelDescription",
              children: VU(CU.descriptionKey)
            }), (0, bU.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, bU.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(xU || zU) && (0, bU.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [xU && (0, bU.jsx)(xU, {}), zU && (0, bU.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: zU,
                    alt: ""
                  })]
                }), (0, bU.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, bU.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: VU("gameEvents:prize")
                  }), (0, bU.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: VU(CU.prizeNameKey)
                  })]
                })]
              }), (0, bU.jsx)(fU, {
                event: CU,
                progress: ZU
              })]
            })]
          }), (0, bU.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, bU.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, bU.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: VU(CU.leaderboard.titleKey)
              }), (0, bU.jsx)(KU.e, {
                ariaLabel: VU("gameEvents:leaderboardScope"),
                options: cU.d.map((UU => ({
                  value: UU,
                  label: VU(`gameEvents:${UU}Scope`)
                }))),
                value: RU,
                onChange: FU
              })]
            }), "loading" === PU.status && (0, bU.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, bU.jsx)(AU.c, {})
            }), ("unavailable" === PU.status || "loaded" === PU.status && null === uU) && (0, bU.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: VU("gameEvents:leaderboardUnavailable")
            }), null !== uU && 0 === uU.length && (0, bU.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: VU("friends" === RU ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== uU && uU.length > 0 && (0, bU.jsx)("ol", {
              className: "GameEventPanelRows",
              children: uU.map((UU => {
                const pU = IU[UU.player.name];
                return (0, bU.jsxs)("li", {
                  className: dU()("GameEventPanelRow", {
                    GameEventPanelRowOwn: UU.isOwn,
                    GameEventPanelRowTop: UU.rank <= 3
                  }),
                  children: [(0, bU.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", UU.rank]
                  }), (0, bU.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, bU.jsx)(nU.g, {
                      playerSocialPreview: {
                        ...UU.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== pU && (0, bU.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", pU.amount.toLocaleString()]
                  }, pU.key), (0, bU.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: UU.value.toLocaleString()
                  })]
                }, UU.player.name)
              }))
            }), YU && (0, bU.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, bU.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", YU.rank.toLocaleString()]
              }), (0, bU.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: VU("gameEvents:yourPlace")
              }), (0, bU.jsx)("span", {
                className: "GameEventPanelScore",
                children: YU.value.toLocaleString()
              })]
            })]
          }), sU]
        })
      })
    }

    function fU(UU) {
      let {
        event: pU,
        progress: aU
      } = UU;
      const {
        t: EU
      } = (0, DU.J)(), cU = null !== aU && pU.prizeGoals.some(((UU, pU) => aU[pU] >= UU.target));
      let XU = 1 === pU.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return cU && (XU = "gameEvents:prizeEarned"), (0, bU.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, bU.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: EU(XU)
        }), (0, bU.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: pU.prizeGoals.map(((UU, pU) => {
            const cU = null === aU ? null : Math.min(aU[pU], UU.target);
            return (0, bU.jsxs)(HU.Fragment, {
              children: [pU > 0 && (0, bU.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: EU("gameEvents:goalsOr")
              }), (0, bU.jsxs)("div", {
                className: dU()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: cU === UU.target
                }),
                children: [(0, bU.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: EU(UU.labelKey)
                }), (0, bU.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, bU.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== cU && void 0 !== cU ? cU : 0) / UU.target * 100 + "%"
                    }
                  }), null !== cU && (0, bU.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [cU.toLocaleString(), " / ", UU.target.toLocaleString()]
                  })]
                })]
              })]
            }, UU.board)
          }))
        })]
      })
    }

    function WU(UU) {
      const [pU, aU] = (0, HU.useState)(null), EU = "loaded" === UU.status ? UU.leaderboard.goalProgress : void 0;
      return (0, HU.useEffect)((() => {
        EU && aU(EU)
      }), [EU]), pU
    }

    function qU(UU, pU) {
      const {
        userContext: aU,
        isUserContextUpdating: EU
      } = (0, VU.d)(), cU = `${UU}:${pU}`, [XU, dU] = (0, HU.useState)({
        requestKey: cU,
        leaderboard: {
          status: "loading"
        }
      });
      return (0, HU.useEffect)((() => {
        if (EU) return;
        let XU, HU = !1;
        const hU = async () => {
          if ("visible" === document.visibilityState) try {
            const EU = await sU.e.getGameEventLeaderboard(aU, {
              event: UU,
              scope: pU
            });
            HU || dU({
              requestKey: cU,
              leaderboard: {
                status: "loaded",
                leaderboard: EU
              }
            })
          } catch {
            HU || dU((UU => UU.requestKey === cU && "loaded" === UU.leaderboard.status ? UU : {
              requestKey: cU,
              leaderboard: {
                status: "unavailable"
              }
            }))
          }
          HU || (XU = setTimeout(hU, CU))
        };
        return hU(), () => {
          HU = !0, clearTimeout(XU)
        }
      }), [UU, pU, cU, aU, EU]), XU.requestKey === cU ? XU.leaderboard : {
        status: "loading"
      }
    }

    function lU(UU) {
      const pU = (0, HU.useRef)(null),
        aU = (0, HU.useRef)(0),
        EU = (0, HU.useRef)(),
        [cU, XU] = (0, HU.useState)({});
      return (0, HU.useEffect)((() => {
        const cU = null === UU || void 0 === UU ? void 0 : UU.entries;
        if (!cU) return;
        const dU = new Map(cU.map((UU => [UU.player.name, UU.value]))),
          HU = pU.current;
        if (pU.current = dU, null === HU) return;
        const sU = {};
        for (const [UU, pU] of dU) {
          const EU = HU.get(UU);
          void 0 !== EU && pU > EU && (sU[UU] = {
            amount: pU - EU,
            key: aU.current++
          })
        }
        0 !== Object.keys(sU).length && (XU(sU), clearTimeout(EU.current), EU.current = setTimeout((() => {
          XU({})
        }), rU))
      }), [UU]), (0, HU.useEffect)((() => () => {
        clearTimeout(EU.current)
      }), []), cU
    }
  },
  14194: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => Ga
    });
    var EU = aU(1651),
      cU = aU(467),
      XU = aU(6115),
      dU = aU(6086),
      HU = aU(6123),
      sU = aU(7324),
      hU = aU(1609),
      DU = aU(43),
      vU = aU(2485),
      AU = aU(1906),
      nU = aU(2018),
      MU = aU(1423),
      KU = aU.n(MU),
      VU = aU(2370),
      bU = aU(76),
      CU = aU(89),
      rU = aU(3328),
      TU = aU(118),
      fU = aU(2195),
      WU = aU(1482),
      qU = aU(6925),
      lU = aU(7844),
      RU = aU(5548),
      FU = aU(2716),
      PU = aU(7304),
      IU = aU(14196),
      ZU = aU(2105),
      xU = aU(2176),
      zU = aU(1409),
      BU = aU(1203),
      uU = aU(1304),
      YU = aU(7295),
      NU = aU(1455);

    function LU(UU) {
      let {
        gameNameWithVariation: pU
      } = UU;
      const aU = (0, ZU.F)(pU),
        [EU, cU] = (0, bU.useState)(null);
      if ((0, bU.useEffect)((() => {
          if (!aU) return;
          let UU = !0;
          return Promise.all([(0, xU.j)(aU), (0, BU.f)()]).then((pU => {
            let [aU] = pU;
            UU && cU(aU)
          })).catch((UU => {
            console.error(`Failed to load the page copy for ${aU.name}`, UU)
          })), () => {
            UU = !1
          }
        }), [aU]), !aU || !EU || EU.name !== aU.name) return null;
      const XU = (0, xU.h)(EU),
        dU = new Set((0, zU.e)((0, uU.q)()).map((UU => (0, ZU.w)(UU)))),
        HU = EU.similarGames.filter((UU => dU.has((0, ZU.w)(UU))));
      return (0, NU.jsx)("div", {
        className: "GamePageContent",
        children: (0, NU.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, NU.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, NU.jsx)("h2", {
              children: XU.whatIs
            }), EU.whatIs.map((UU => (0, NU.jsx)("p", {
              children: UU
            }, UU)))]
          }), (0, NU.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, NU.jsx)("h2", {
              children: XU.howToPlay
            }), EU.howToPlay.map((UU => (0, NU.jsx)("p", {
              children: UU
            }, UU)))]
          }), (0, NU.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, NU.jsx)("h2", {
              children: XU.features
            }), (0, NU.jsx)("ul", {
              children: EU.features.map((UU => (0, NU.jsx)("li", {
                children: UU
              }, UU)))
            })]
          }), (0, NU.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, NU.jsx)("h2", {
              children: XU.tips
            }), (0, NU.jsx)("ul", {
              children: EU.tips.map((UU => (0, NU.jsx)("li", {
                children: UU
              }, UU)))
            })]
          }), (0, NU.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, NU.jsx)("h2", {
              children: XU.faq
            }), EU.faq.map((UU => {
              let {
                question: pU,
                answer: aU
              } = UU;
              return (0, NU.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, NU.jsx)("h3", {
                  children: pU
                }), (0, NU.jsx)("p", {
                  children: aU
                })]
              }, pU)
            }))]
          }), HU.length > 0 && (0, NU.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, NU.jsx)("h2", {
              children: XU.similarGames
            }), (0, NU.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: HU.map((UU => (0, NU.jsx)("li", {
                children: (0, NU.jsx)(YU.d, {
                  source: {
                    type: "game",
                    gameNameWithVariation: UU
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, UU)))
            })]
          })]
        })
      })
    }
    const GU = 3,
      SU = [{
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
      iU = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function jU() {
      const UU = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SU].sort(((UU, pU) => UU.mmr - pU.mmr)),
        pU = [];
      for (let XU = 0; XU < UU.length; XU++) {
        var aU, EU, cU;
        const dU = null !== (aU = UU[XU].divisions) && void 0 !== aU ? aU : 1,
          HU = UU[XU].mmr,
          sU = null !== (EU = null === (cU = UU[XU + 1]) || void 0 === cU ? void 0 : cU.mmr) && void 0 !== EU ? EU : 1 / 0;
        for (let aU = 0; aU < dU; aU++) pU.push({
          name: 1 === dU ? UU[XU].name : `${UU[XU].name} ${iU[aU]}`,
          shorthand: 1 === dU ? "" : iU[aU],
          color: UU[XU].color,
          icon: UU[XU].icon,
          min: 1 === dU ? HU : Math.round(HU + (sU - HU) * aU / dU),
          max: 1 === dU ? sU : Math.round(HU + (sU - HU) * (aU + 1) / dU)
        })
      }
      return pU
    }

    function eU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jU();
      const pU = [];
      for (const aU of UU) {
        const UU = "" === aU.shorthand ? aU.name : aU.name.slice(0, -(aU.shorthand.length + 1)),
          EU = pU[pU.length - 1];
        (null === EU || void 0 === EU ? void 0 : EU.name) === UU ? EU.tiers.push(aU) : pU.push({
          name: UU,
          tiers: [aU]
        })
      }
      return pU.map((UU => {
        let {
          name: pU,
          tiers: aU
        } = UU;
        const {
          color: EU,
          icon: cU,
          min: XU
        } = aU[0];
        return {
          name: pU,
          color: EU,
          icon: cU,
          min: XU,
          max: aU[aU.length - 1].max,
          divisions: aU.length > 1 ? aU : []
        }
      }))
    }
    var QU = aU(153);
    jU();
    const tU = "bedwars",
      JU = ["4v4", "1v1"];

    function yU(UU) {
      return JU.includes(UU)
    }
    var kU = aU(1577),
      oU = aU(1484);
    async function gU(UU, pU) {
      try {
        const aU = await (0, oU.postJsonWithMetricsCookiesAndJsonResponse)(`${kU.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
          variation: pU
        }, {
          retries: 1
        }, UU.getMetricsCookies());
        return Array.isArray(null === aU || void 0 === aU ? void 0 : aU.standings) ? aU.standings : null
      } catch (aU) {
        return console.error("Failed to fetch ranked standing:", aU), null
      }
    }
    var mU = aU(1932),
      wU = aU(11012),
      OU = aU(14201),
      Up = aU(8170),
      pp = aU(8183),
      ap = aU(8192),
      Ep = aU(14207),
      cp = aU(14212),
      Xp = aU(14220),
      dp = aU(10318),
      Hp = aU(10325),
      sp = aU(10330),
      hp = aU(14225);
    const Dp = {
        "Wood Sword": aU(14234),
        "Iron Bar": sp,
        "Gold Bar": Hp,
        Diamond: dp,
        Moonstone: hp,
        "Magma Golem Head": Xp,
        "Draugr Knight Head": cp
      },
      vp = {
        Dirt: {
          top: Up,
          left: Up,
          right: Up,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: ap,
          left: pp,
          right: pp,
          itemType: "CubeBlock"
        },
        Stone: {
          top: Ep,
          left: Ep,
          right: Ep,
          itemType: "CubeBlock"
        }
      },
      Ap = 96,
      np = 5,
      Mp = new Map;

    function Kp(UU) {
      let pU = Mp.get(UU);
      return void 0 === pU && (pU = (0, OU.b)().then((pU => {
        let {
          drawBlockIcon: aU
        } = pU;
        return aU(UU, Ap, np, (() => vp[UU]))
      })).then((UU => UU.toDataURL())), Mp.set(UU, pU), pU.catch((() => {
        Mp.delete(UU)
      }))), pU
    }
    const Vp = SU[SU.length - 1].name;

    function bp(UU) {
      let {
        icon: pU
      } = UU;
      return Object.hasOwn(vp, pU) ? (0, NU.jsx)(Cp, {
        icon: pU
      }, pU) : (0, NU.jsx)(rp, {
        url: Dp[pU]
      })
    }

    function Cp(UU) {
      let {
        icon: pU
      } = UU;
      const [aU, EU] = (0, bU.useState)(null), [cU, XU] = (0, bU.useState)(!1);
      return (0, bU.useEffect)((() => {
        let UU = !0;
        return Kp(pU).then((pU => {
          UU && EU(pU)
        }), (aU => {
          console.error(`Failed to draw the ranked tier icon ${pU}`, aU), UU && XU(!0)
        })), () => {
          UU = !1
        }
      }), [pU]), (0, NU.jsx)(rp, {
        url: null !== aU && void 0 !== aU ? aU : cU ? vp[pU].left : void 0,
        smooth: null !== aU
      })
    }

    function rp(UU) {
      let {
        url: pU,
        smooth: aU = !1
      } = UU;
      return (0, NU.jsx)("span", {
        className: KU()("RankedTierIcon", {
          RankedTierIconSmooth: aU
        }),
        style: void 0 === pU ? void 0 : {
          backgroundImage: `url("${pU}")`
        },
        "aria-hidden": "true"
      })
    }

    function Tp(UU) {
      let {
        name: pU,
        color: aU
      } = UU;
      const EU = pU === Vp;
      return (0, NU.jsx)("span", {
        className: KU()("RankedTierName", {
          RankedTierNameTop: EU
        }),
        style: EU ? void 0 : {
          color: (0, wU.e)(aU)
        },
        children: pU
      })
    }
    var fp = aU(1897),
      Wp = aU(1702);

    function qp(UU) {
      let {
        min: pU,
        max: aU
      } = UU;
      return aU === 1 / 0 ? `${pU}+` : `${pU}\u2013${aU-1}`
    }

    function lp() {
      const {
        t: UU
      } = (0, hU.J)();
      return (0, NU.jsxs)(NU.Fragment, {
        children: [(0, NU.jsx)(Wp.c, {
          children: UU("homePage:rankGuide")
        }), (0, NU.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, NU.jsxs)("table", {
            className: "RankGuide",
            children: [(0, NU.jsx)("thead", {
              children: (0, NU.jsxs)("tr", {
                children: [(0, NU.jsx)("th", {
                  scope: "col",
                  children: UU("homePage:rankGuideRank")
                }), (0, NU.jsx)("th", {
                  scope: "col",
                  children: UU("homePage:rankGuideMmr")
                })]
              })
            }), (0, NU.jsx)("tbody", {
              children: eU().reverse().map((UU => (0, NU.jsxs)("tr", {
                children: [(0, NU.jsx)("th", {
                  scope: "row",
                  children: (0, NU.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, NU.jsx)(bp, {
                      icon: UU.icon
                    }), (0, NU.jsx)(Tp, {
                      name: UU.name,
                      color: UU.color
                    })]
                  })
                }), (0, NU.jsxs)("td", {
                  children: [(0, NU.jsx)("div", {
                    className: "RankGuideRange",
                    children: qp(UU)
                  }), UU.divisions.length > 0 && (0, NU.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: UU.divisions.map((UU => {
                      let {
                        shorthand: pU,
                        min: aU
                      } = UU;
                      return (0, NU.jsxs)("span", {
                        children: [pU, " ", aU]
                      }, pU)
                    }))
                  })]
                })]
              }, UU.name)))
            })]
          })
        })]
      })
    }
    let Rp = !1;

    function Fp() {
      if (Rp) return;
      Rp = !0;
      fp.NotificationProvider.showCustomPopup({
        body: (0, NU.jsx)(lp, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        Rp = !1
      }))
    }
    const Pp = jU();

    function Ip(UU) {
      return `rankedStandingLines:${UU}`
    }

    function Zp(UU) {
      try {
        const pU = Number(localStorage.getItem(Ip(UU)));
        return Number.isInteger(pU) && pU >= 0 && pU <= 2 ? pU : 0
      } catch {
        return 0
      }
    }

    function xp(UU, pU) {
      try {
        localStorage.setItem(Ip(UU), String(pU))
      } catch {}
    }

    function zp(UU) {
      const [pU, aU] = UU.querySelectorAll(".RankedStanding");
      return void 0 !== aU && aU.offsetTop > pU.offsetTop ? 2 : 1
    }

    function Bp(UU) {
      var pU;
      let {
        standing: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), cU = Pp.find((UU => {
        let {
          name: pU
        } = UU;
        return pU === aU.tierName
      }));
      return (0, NU.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, NU.jsx)(mU.d, {
          name: "pc" === aU.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, NU.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === aU.inputClass ? EU("homePage:rankedOnPc") : EU("homePage:rankedOnPhone")
        }), cU && (0, NU.jsx)(bp, {
          icon: cU.icon
        }), null !== aU.tierName && null !== aU.tierColor ? (0, NU.jsx)(Tp, {
          name: aU.tierName,
          color: aU.tierColor
        }) : (0, NU.jsx)("span", {
          children: EU("homePage:rankedUnranked")
        }), (0, NU.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (pU = aU.mmr) && void 0 !== pU ? pU : `${Math.min(aU.gamesPlayed,GU)}/${GU}`
        })]
      })
    }

    function Yp(UU) {
      let {
        gameNameWithVariation: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), {
        userContext: EU,
        isUserContextUpdating: cU
      } = (0, WU.d)(), XU = (0, QU.Gb)(pU), dU = (0, QU.Mb)(pU) === tU && yU(XU), [HU, sU] = (0, bU.useState)(null), DU = `${EU.getPlayerName()}|${pU}`;
      (0, bU.useEffect)((() => {
        let UU = !0;
        return dU && !cU && gU(EU, XU).then((aU => {
          UU && null !== aU && (sU({
            key: DU,
            standings: aU
          }), 0 === aU.length && xp(pU, 0))
        })), () => {
          UU = !1
        }
      }), [dU, cU, EU, XU, DU, pU]);
      const vU = (null === HU || void 0 === HU ? void 0 : HU.key) === DU ? HU.standings : null,
        AU = (0, bU.useRef)(null);
      if ((0, bU.useLayoutEffect)((() => {
          AU.current && xp(pU, zp(AU.current))
        }), [vU, pU]), !dU) return null;
      if (null === vU) {
        const UU = Zp(pU);
        return 0 === UU ? null : (0, NU.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": UU
          }
        })
      }
      return 0 === vU.length ? null : (0, NU.jsxs)("button", {
        ref: AU,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: Fp,
        children: [(0, NU.jsx)("span", {
          className: "RankedStandingsLabel",
          children: aU("homePage:rankGuide")
        }), vU.map((UU => (0, NU.jsx)(Bp, {
          standing: UU
        }, UU.inputClass)))]
      })
    }
    var Np = aU(8060),
      Lp = aU(106),
      Gp = aU(2056),
      Sp = aU(7997),
      ip = aU(2305),
      jp = aU(2082),
      ep = aU(2071),
      Qp = aU(2189),
      tp = aU(1432),
      Jp = aU(3291),
      yp = aU(3450),
      kp = aU(783),
      op = aU(144),
      gp = aU(1398),
      mp = aU(2097),
      wp = aU(1250),
      Op = aU(1247),
      Ua = aU(28),
      pa = aU(5347),
      aa = aU(1395),
      Ea = aU(125),
      ca = aU(5328),
      Xa = aU(768),
      da = aU(10464),
      Ha = aU(3212),
      sa = aU(2027);

    function ha(UU) {
      let {
        preview: pU,
        isBroken: aU
      } = UU;
      const EU = null === pU ? null : (0, dU.g)(pU, "small"),
        cU = (0, XU.g)(null !== EU && void 0 !== EU ? EU : dU.o);
      return null === pU ? (0, NU.jsx)("div", {
        className: KU()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: aU
        }),
        children: (0, NU.jsx)(mU.d, {
          name: aU ? "triangle-exclamation" : "star"
        })
      }) : (0, NU.jsx)("div", {
        className: KU()("FeaturedGamesPopupSlotThumbnail", sU.h),
        style: (0, sU.f)(cU),
        role: "img",
        "aria-label": pU.name,
        children: (0, NU.jsx)(sU.b, {
          image: cU
        })
      })
    }

    function Da(UU) {
      let {
        schematicId: pU,
        gameName: aU
      } = UU;
      const {
        userContext: EU
      } = (0, WU.d)(), XU = (0, Ha.b)(), [dU, HU] = (0, bU.useState)(null), [sU, hU] = (0, bU.useState)(null), [DU, vU] = (0, bU.useState)(!1), AU = (0, bU.useCallback)((() => {
        hU(null), Gp.e.getFeaturedGames(EU).then((UU => {
          XU.current && HU(UU.slots)
        })).catch((UU => {
          console.error("Failed to get featured games", UU), XU.current && hU("Failed to load featured games")
        }))
      }), [EU, XU]);
      (0, bU.useEffect)((() => {
        AU()
      }), [AU]);
      const MU = (UU, pU) => {
        DU || (vU(!0), Gp.e.setFeaturedGame(EU, UU, pU).then((() => {
          XU.current && AU()
        })).catch((UU => {
          console.error("Failed to set featured game", UU), XU.current && hU("Failed to update the featured slot")
        })).finally((() => {
          XU.current && vU(!1)
        })))
      };
      return (0, NU.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, NU.jsx)(Wp.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !dU && !sU && (0, NU.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, NU.jsx)(sa.c, {})
        }), sU && (0, NU.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: sU
        }), dU && (0, NU.jsxs)(NU.Fragment, {
          children: [(0, NU.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: dU.map((UU => {
              const aU = UU.schematicId === pU,
                EU = null === UU.schematicId,
                {
                  categoryGroup: XU
                } = cU._[UU.slotId];
              return (0, NU.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, NU.jsx)(ha, {
                  preview: UU.preview,
                  isBroken: !EU
                }), (0, NU.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, NU.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, cU.Gb)(XU), " \xb7 position", " ", (0, cU.$)(UU.slotId, cU.lc) + 1, " of", " ", (0, cU.kc)(XU, cU.lc)]
                  }), EU && (0, NU.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !EU && null !== UU.preview && (0, NU.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: UU.preview.name
                  }), !EU && null === UU.preview && (0, NU.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, NU.jsx)(mU.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, NU.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [EU && (0, NU.jsxs)(nU.m, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      MU(UU.slotId, pU)
                    },
                    disabled: DU,
                    children: [(0, NU.jsx)(mU.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !EU && !aU && (0, NU.jsxs)(nU.V, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      MU(UU.slotId, pU)
                    },
                    disabled: DU,
                    children: [(0, NU.jsx)(mU.d, {
                      name: "star"
                    }), " Replace"]
                  }), !EU && (0, NU.jsxs)(nU.K, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      MU(UU.slotId, null)
                    },
                    disabled: DU,
                    children: [(0, NU.jsx)(mU.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, UU.slotId)
            }))
          }), (0, NU.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var va = aU(8051),
      Aa = aU(7878);
    const na = 8,
      Ma = 12;

    function Ka(UU) {
      let {
        customLobbies: pU,
        favouriteLobbies: aU,
        toggleLikeLobby: EU,
        showReport: cU
      } = UU;
      const [XU, dU] = (0, bU.useState)(na);
      return (0, bU.useEffect)((() => {
        if (XU >= pU.length) return;
        let UU = !0;
        return (0, BU.f)().then((() => {
          UU && dU(XU + Ma)
        })), () => {
          UU = !1
        }
      }), [XU, pU.length]), (0, NU.jsx)(NU.Fragment, {
        children: pU.slice(0, XU).map((UU => (0, NU.jsx)(Aa.g, {
          customLobby: UU,
          favouriteLobbies: aU,
          toggleLikeLobby: EU,
          showReport: cU
        }, UU.name)))
      })
    }
    var Va = aU(7880),
      ba = aU(7896),
      Ca = aU(7862),
      ra = aU(2214),
      Ta = aU(8034),
      fa = aU(3322),
      Wa = aU(1373),
      qa = aU(2243);
    var la = aU(14028);

    function Ra(UU, pU, aU, EU) {
      const cU = void 0 === pU || aU ? null : EU("homePage:rejoinLobbyNumber", {
        number: pU
      });
      return UU.length > 0 ? {
        target: UU,
        label: EU("general:join"),
        reserveLabel: cU
      } : {
        target: pU,
        label: null !== cU && void 0 !== cU ? cU : EU("general:join"),
        reserveLabel: null
      }
    }
    var Fa = aU(130);
    const Pa = {
      skyblock: [aU(14237).e]
    };

    function Ia(UU) {
      for (const [pU, aU] of Object.entries(Pa)) {
        const EU = [pU, ...aU.map((UU => (0, QU.Jb)(pU, UU)))];
        if (EU.includes(UU)) return EU
      }
      return null
    }
    var Za = aU(455);
    const xa = {
      listedVariations: null,
      backgroundImage: dU.o,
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

    function za(UU, pU, aU) {
      var EU, cU;
      const XU = Ea.e[UU];
      return (0, Za.I)(XU) ? null : {
        listedVariations: Ya(UU),
        backgroundImage: (0, dU.l)(UU, (0, dU.e)(XU)),
        badges: (0, vU.filterBadges)(XU.badges),
        category: XU.type,
        title: aU(XU.title),
        variationTitle: XU.variationTitle ? aU(XU.variationTitle) : null,
        description: aU(XU.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== pU ? null !== (EU = pU[UU]) && void 0 !== EU ? EU : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: XU.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: XU.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (cU = XU.canCreateCustomLobbies) || void 0 === cU || cU,
        countdownInformation: (0, rU.l)(UU)
      }
    }

    function Ba(UU, pU) {
      const aU = Ea.j[UU.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, dU.g)(UU, "large"),
        badges: (0, vU.filterBadges)(null === aU || void 0 === aU ? void 0 : aU.badges),
        category: UU.gameCategory,
        title: void 0 !== (null === aU || void 0 === aU ? void 0 : aU.title) ? pU(aU.title) : UU.name,
        variationTitle: null,
        description: void 0 !== (null === aU || void 0 === aU ? void 0 : aU.description) ? pU(aU.description) : UU.description,
        ownerSocialPreviewWithoutLocation: "owner" in UU ? UU.owner : null,
        ccu: UU.ccu,
        favourites: UU.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in UU ? UU.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function ua(UU, pU, aU, EU) {
      var cU;
      const XU = UU => {
          const aU = (0, op.s)(UU),
            EU = pU.find((pU => "custom" === pU.type ? pU.schematicId === aU : pU.gameNameWithVariation === UU));
          return EU ? [...EU.recentLobbies] : []
        },
        dU = (0, vU.getRecentGameNameWithVariationLobbiesKey)(UU),
        HU = null !== (cU = DU.g.getItem(dU)) && void 0 !== cU ? cU : [],
        sU = [...XU(UU), ...HU],
        hU = [];
      for (const DU of sU)(0, Xa.y)(DU) && !hU.includes(DU) && hU.push(DU);
      let AU = sU;
      if (aU) {
        const UU = XU("classic_worlds"),
          pU = sU.filter((pU => !UU.includes(pU)));
        AU = [...UU, ...pU]
      }
      const nU = [],
        MU = !1 === EU ? [] : AU;
      for (const DU of MU)(0, Xa.y)(DU) || nU.includes(DU) || nU.push(DU);
      return {
        recentlyPlayedPublicLobbies: hU,
        recentlyPlayedCustomLobbies: nU
      }
    }

    function Ya(UU) {
      var pU, aU, EU;
      return null !== (pU = null !== (aU = (0, Fa.i)() ? Ia(UU) : null) && void 0 !== aU ? aU : null === (EU = Ea.e[UU]) || void 0 === EU ? void 0 : EU.listedVariations) && void 0 !== pU ? pU : null
    }

    function Na(UU) {
      var pU, aU;
      const EU = Ya(UU);
      if (!EU || 0 === EU.length || EU.includes(UU)) return UU;
      const cU = DU.g.getItem((0, rU.o)(UU));
      return cU && EU.includes(cU) ? cU : null !== (pU = null === (aU = Ea.e[UU]) || void 0 === aU ? void 0 : aU.defaultListedVariation) && void 0 !== pU ? pU : EU[0]
    }
    const La = (0, ca.c)() ? (0, bU.lazy)((() => Promise.all([aU.e(322), aU.e(317), aU.e(320), aU.e(324), aU.e(301)]).then((() => aU(45392))))) : null;

    function Ga() {
      const {
        gameNameWithVariation: UU
      } = (0, jp.B)();
      if ((0, bU.useEffect)(ra.m, []), UU && (0, kp.t)(UU)) return (0, NU.jsx)(Sa, {
        urlId: UU
      }, UU);
      const pU = UU && (0, op.i)(UU) ? UU : "firstParty";
      return (0, NU.jsx)(ja, {}, pU)
    }

    function Sa(UU) {
      let {
        urlId: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), {
        userContext: EU,
        isUserContextUpdating: cU
      } = (0, WU.d)(), XU = (0, bU.useMemo)((() => (0, ip.k)(pU)), [pU]);
      (0, bU.useMemo)((() => {
        if (null === XU) return;
        const UU = oU.userContextManager.peekCurrentUserContext();
        (null !== UU ? Gp.e.getGame(UU, XU.schematicId) : oU.userContextManager.getCurrentUserContext().then((UU => Gp.e.getGame(UU, XU.schematicId)))).catch((UU => {
          null === (0, Gp.m)(UU) && console.error(`Failed to get the custom game ${XU.schematicId}`, UU), (0, ip.h)(pU)
        }))
      }), [XU, pU]);
      const [dU, HU] = (0, bU.useState)(null), sU = (0, Sp.e)();
      (0, bU.useEffect)((() => {
        if (null !== XU || cU) return;
        let UU = !0;
        return Gp.e.getGameByUrlId(EU, pU).then((EU => {
          UU && (EU.takenDown ? ia(aU, EU) : HU({
            urlId: pU,
            game: EU
          }))
        })).catch((EU => {
          const cU = null !== (0, Gp.m)(EU);
          cU || console.error(`Failed to find the custom game with urlId ${pU}`, EU), UU && (cU ? ia(aU, null) : (0, ep.replaceWithHomePage)())
        })), () => {
          UU = !1
        }
      }), [pU, XU, cU, EU, aU]);
      const DU = null !== XU && void 0 !== XU ? XU : (null === dU || void 0 === dU ? void 0 : dU.urlId) === pU ? dU.game : null;
      return null !== DU && sU ? (0, NU.jsx)(ja, {
        gameNameWithVariation: (0, op.w)(DU.schematicId),
        knownCustomGame: DU
      }, DU.schematicId) : (0, NU.jsx)(Np.e, {})
    }

    function ia(UU, pU) {
      (0, ep.replaceWithHomePage)(), (0, la.d)(UU, pU)
    }

    function ja(UU) {
      var pU, aU, dU, HU, DU, MU, rU, xU;
      let {
        gameNameWithVariation: zU,
        knownCustomGame: BU = null
      } = UU;
      const {
        t: uU
      } = (0, hU.J)();
      (0, pa.i)();
      const YU = (0, pa.k)(),
        {
          userContext: GU,
          isUserContextUpdating: SU
        } = (0, WU.d)(),
        iU = (0, Ca.e)(),
        jU = (0, ep.useNavigatePreserveSearch)(),
        eU = (0, jp.B)(),
        tU = (0, bU.useMemo)((() => zU ? {
          gameNameWithVariation: zU
        } : eU), [zU, eU]),
        JU = (0, wp.i)(tU),
        yU = (0, bU.useMemo)((() => {
          const UU = Na(JU.gameNameWithVariation);
          return UU === JU.gameNameWithVariation ? JU : {
            ...JU,
            gameNameWithVariation: UU
          }
        }), [JU]);
      (0, bU.useEffect)((() => {
        const UU = JU.gameNameWithVariation;
        yU.gameNameWithVariation !== UU && UU !== (0, QU.Mb)(UU) && jU((0, ZU.A)(yU.gameNameWithVariation), {
          replace: !0
        })
      }), [yU.gameNameWithVariation, JU.gameNameWithVariation, jU]);
      const kU = (0, fa.p)({
        kind: "play",
        gameNameWithVariation: yU.gameNameWithVariation,
        lobbyName: null
      });
      var oU;
      oU = JU.gameNameWithVariation, (0, bU.useEffect)((() => {
        if (!Wa.g.has(oU)) return qa.e.setViewingGame(oU), () => {
          qa.e.setViewingGame(null)
        }
      }), [oU]);
      const [gU, wU] = (0, bU.useState)(""), OU = bU.useRef(null), [Up, pp] = (0, bU.useState)(), ap = (0, op.i)(yU.gameNameWithVariation), Ep = (0, bU.useMemo)((() => ap ? null : za(yU.gameNameWithVariation, YU, uU)), [ap, yU.gameNameWithVariation, YU, uU]), [cp, Xp] = (0, bU.useState)(!1), [dp, Hp] = (0, bU.useState)(null), [sp, hp] = (0, bU.useState)((() => BU ? Ba(BU, uU) : xa)), Dp = null !== Ep && void 0 !== Ep ? Ep : sp, [vp] = (0, bU.useState)(Dp === xa), Ap = (0, XU.g)(Dp.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: np,
        recentlyPlayedCustomLobbies: Mp
      } = (0, bU.useMemo)((() => ua(yU.gameNameWithVariation, iU, Dp.showWorldsInsteadOfCustomLobbies, Dp.canCreateCustomLobbies)), [yU.gameNameWithVariation, iU, Dp.showWorldsInsteadOfCustomLobbies, Dp.canCreateCustomLobbies]), [Kp, Vp] = (0, bU.useState)(!0), [bp, Cp] = (0, bU.useState)([]), [rp, Tp] = (0, bU.useState)(null), [Wp, qp] = (0, bU.useState)("explore"), lp = (0, bU.useRef)(!1), Rp = (0, bU.useCallback)((UU => {
        (0, CU.unstable_batchedUpdates)((() => {
          pp(UU), hp((pU => ({
            ...Ba(UU, uU),
            isFavourite: pU.isFavourite
          })))
        }))
      }), [uU]);
      (0, bU.useEffect)((() => {
        null === Ua.e.get("gameEntrySource") && (0, Ua.m)("gameInformationPageDirect")
      }), []);
      const Fp = (0, bU.useRef)(null);
      (0, bU.useEffect)((() => {
        const UU = UU => {
            Fp.current = UU.target instanceof Element ? UU.target.closest("a, button") : null
          },
          pU = UU => {
            "Tab" === UU.key && (Fp.current = null)
          };
        return document.addEventListener("pointerdown", UU, !0), document.addEventListener("keydown", pU, !0), () => {
          document.removeEventListener("pointerdown", UU, !0), document.removeEventListener("keydown", pU, !0)
        }
      }), []), (0, qU.c)("Enter", (UU => {
        const pU = UU.target instanceof Element ? UU.target : null;
        if (UU.defaultPrevented || null !== pU && void 0 !== pU && pU.closest("input, textarea, select")) return;
        const aU = null === pU || void 0 === pU ? void 0 : pU.closest("a, button");
        aU && aU !== Fp.current || (UU.preventDefault(), ca())
      })), (0, lU.c)((() => {
        (0, ep.navigateBackOr)(ep.getGamesPath)
      }));
      const Pp = np.length > 0 || Mp.length > 0,
        Ip = np[0],
        Zp = kU.asksLeader || !Dp.useRejoinLastLobbyButton || 0 === np.length,
        xp = ap && null === Dp.ownerSocialPreviewWithoutLocation,
        zp = GU.getPlayerName() === (null === Up || void 0 === Up || null === (pU = Up.owner) || void 0 === pU ? void 0 : pU.name),
        Bp = GU.playerHasRank("developer") || GU.playerHasRank("admin") && zp ? (0, gp.f)(yU.gameNameWithVariation, !0) : null,
        Np = null !== (aU = null === (dU = Dp.badges.find((UU => "event" === UU.type))) || void 0 === dU ? void 0 : dU.event) && void 0 !== aU ? aU : null,
        Sp = Zp ? nU.j : nU.c,
        ip = Ra(gU, Ip, !Zp, uU),
        tp = (0, NU.jsx)(AU.g, {
          tooltipInner: (0, NU.jsx)("div", {
            children: uU("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, NU.jsx)(Sp, {
            className: "GameInformationButton",
            padDefaultFocus: Zp,
            disabled: kU.requested,
            onClick: () => {
              ca()
            },
            children: (0, NU.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Zp && !kU.requested && (0, NU.jsxs)(NU.Fragment, {
                children: [(0, NU.jsx)(mU.d, {
                  name: "play"
                }), " "]
              }), (0, fa.d)(uU, kU, "homePage:quickPlay")]
            })
          })
        });
      (0, bU.useEffect)((() => {
        if (!ap || SU) return;
        let UU = !0;
        const pU = (0, op.s)(yU.gameNameWithVariation);
        return Gp.e.getGame(GU, pU).then((pU => {
          UU && (pU.takenDown ? Hp({
            ownGame: pU
          }) : Rp(pU))
        })).catch((pU => {
          const aU = null !== (0, Gp.m)(pU);
          aU || console.error("Failed to get Custom Game information", pU), UU && (aU ? Hp({
            ownGame: null
          }) : (0, ep.replaceWithHomePage)())
        })), Gp.e.getFavouriteGames(GU).then((aU => {
          UU && hp((UU => ({
            ...UU,
            isFavourite: aU.includes(pU)
          })))
        })).catch((pU => {
          console.error("Failed to get favourite games", pU), UU && Xp(!0)
        })), () => {
          UU = !1
        }
      }), [ap, SU, yU.gameNameWithVariation, Rp, GU]), (0, bU.useEffect)((() => {
        null !== dp && ia(uU, dp.ownGame)
      }), [dp, uU]);
      const kp = !ap && null === Ep;

      function ca(UU) {
        (0, fa.m)(yU.gameNameWithVariation, null !== UU && void 0 !== UU ? UU : null, "game_page", void 0 !== UU) || Ha(UU)
      }

      function Ha(UU) {
        (0, Ta.h)();
        const pU = void 0 === UU ? (0, Op.h)() : null;
        jU(null !== pU && void 0 !== pU ? pU : (0, TU.e)(yU.gameNameWithVariation, UU))
      }

      function sa() {
        if (!0 !== lp.current && (lp.current = !0, null !== Dp.isFavourite)) {
          const UU = (0, op.s)(yU.gameNameWithVariation);
          let pU;
          Dp.isFavourite ? (pU = -1, Gp.e.unfavouriteGame(GU, UU).catch((UU => {
            console.error("Failed to get unfavourite game", UU)
          })).finally((() => {
            lp.current = !1
          }))) : (pU = 1, Gp.e.favouriteGame(GU, UU).catch((UU => {
            console.error("Failed to get favourite game", UU)
          })).finally((() => {
            lp.current = !1
          }))), hp((UU => ({
            ...UU,
            isFavourite: !UU.isFavourite
          }))), hp((UU => ({
            ...UU,
            favourites: UU.favourites + pU
          })))
        }
      }(0, bU.useEffect)((() => {
        kp && (0, ep.replaceWithHomePage)()
      }), [kp]), (0, bU.useEffect)((() => {
        if (!1 === Dp.canCreateCustomLobbies) return;
        let UU = !0;
        return null !== Dp.showWorldsInsteadOfCustomLobbies && !1 === SU && (Vp(!0), Gp.e.getFavouriteLobbies(GU).then((UU => {
          Tp(UU)
        })), Gp.e.getOpenCustomLobbies(GU, {
          gameNameWithVariation: Dp.showWorldsInsteadOfCustomLobbies ? "classic" : yU.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Wp,
          onlyFavouriteLobbies: "favourite" === Wp
        }).then((pU => {
          UU && (0, CU.unstable_batchedUpdates)((() => {
            Cp(pU), Vp(!1)
          }))
        })).catch((pU => {
          console.error("Failed to get open custom lobbies", pU), UU && Vp(!1)
        }))), () => {
          UU = !1
        }
      }), [SU, yU, Wp, Dp.showWorldsInsteadOfCustomLobbies, Dp.canCreateCustomLobbies, GU]);
      const ha = (0, bU.useCallback)((async UU => {
          try {
            if (!rp) return;
            rp.includes(UU) ? (Gp.e.unfavouriteLobby(GU, UU), Tp(rp.filter((pU => pU !== UU)))) : (Gp.e.favouriteLobby(GU, UU).catch((UU => {
              console.error("Failed to favourite lobby", UU)
            })), Tp([...rp, UU]))
          } catch (pU) {
            console.error("Failed to like lobby", pU)
          }
        }), [GU, rp]),
        na = (null === Up || void 0 === Up ? void 0 : Up.schematicId) === (0, op.s)(JU.gameNameWithVariation) ? Up : null,
        Ma = na && (0, ZU.G)(JU.gameNameWithVariation, (UU => uU(UU)), na);
      (0, Qp.i)(na && (0, ZU.A)(JU.gameNameWithVariation, na));
      const ra = Lp.featureFlags.canUseCustomLobbies && !0 === Dp.canCreateCustomLobbies;
      (0, bU.useEffect)((() => {
        ra && (0, Jp.g)()
      }), [ra]);
      const la = (0, NU.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, NU.jsx)(LU, {
          gameNameWithVariation: yU.gameNameWithVariation
        })
      });
      return (0, NU.jsx)(NU.Fragment, {
        children: (0, NU.jsxs)("article", {
          className: KU()("GameInformation", {
            GameInformationFadeIn: vp,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (HU = Dp.countdownInformation) || void 0 === HU ? void 0 : HU.type)
          }),
          children: [Ma && (0, NU.jsx)(fU.d, {
            meta: Ma
          }), (0, NU.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, NU.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, NU.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, NU.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, NU.jsx)("div", {
                  className: KU()("GameInformationTopBackgroundImage", sU.h),
                  style: (0, sU.f)(Ap),
                  children: (0, NU.jsx)(sU.b, {
                    image: Ap
                  })
                })]
              }), (0, NU.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, NU.jsx)(va.b, {}), (0, NU.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, NU.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, NU.jsxs)("div", {
                      className: KU()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: xp
                      }),
                      children: [Dp.badges.map((UU => (0, NU.jsx)(EU.e, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${UU.type}`,
                        children: (0, NU.jsx)(PU.c, {
                          badge: UU
                        })
                      }, UU.type))), ap && (0, NU.jsx)(EU.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, NU.jsx)(FU.c, {
                          text: (0, cU.Ab)({
                            type: "playerCrafted"
                          })
                        })
                      }), Dp.category && (0, NU.jsx)(EU.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, NU.jsx)(FU.c, {
                          text: [{
                            str: (0, cU.Cb)(Dp.category).toUpperCase()
                          }]
                        })
                      }), null !== Dp.ccu && (0, NU.jsxs)(EU.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, NU.jsx)(mU.d, {
                          name: "user"
                        }), (0, Xa.H)(Dp.ccu), " online"]
                      }), null !== Dp.ownerSocialPreviewWithoutLocation && (0, NU.jsxs)(EU.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, NU.jsx)("span", {
                          children: "Made by"
                        }), (0, NU.jsx)(yp.g, {
                          playerSocialPreview: {
                            ...Dp.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0,
                          fullEffect: !0
                        })]
                      }), xp && (0, NU.jsxs)(EU.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, NU.jsx)("span", {
                          children: "Made by"
                        }), (0, NU.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Dp.favourites && (null !== Dp.isFavourite || ap && !cp) && (0, NU.jsx)(nU.u, {
                        onClick: () => {
                          sa()
                        },
                        isLiked: null !== (DU = Dp.isFavourite) && void 0 !== DU && DU,
                        disabled: null === Dp.isFavourite,
                        className: KU()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Dp.isFavourite
                        })
                      }, null === Dp.isFavourite ? "pending" : "known"), ap && !xp && Lp.featureFlags.useSocialFeatures && !zp && (0, NU.jsx)(Va.b, {
                        targetType: "customGame",
                        targetId: (0, op.s)(yU.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), Bp && (ap || (0, aa.f)(Bp)) && (0, NU.jsxs)(nU.j, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          jU((0, mp.t)(Bp))
                        },
                        children: [(0, NU.jsx)(mU.d, {
                          name: "star-christmas"
                        }), " ", uU("studio:viewInStudio")]
                      }), ap && GU.playerHasRank("developer") && (0, NU.jsxs)(nU.c, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, da.d)({
                            schematicId: (0, op.s)(yU.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, NU.jsx)(mU.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), ap && GU.playerHasRank("developer") && (0, NU.jsxs)(nU.c, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          fp.NotificationProvider.showCustomPopup({
                            body: () => (0, NU.jsx)(Da, {
                              schematicId: (0, op.s)(yU.gameNameWithVariation),
                              gameName: Dp.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, NU.jsx)(mU.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (MU = Dp.countdownInformation) || void 0 === MU ? void 0 : MU.type) && (0, NU.jsxs)(EU.e, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, NU.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, NU.jsx)(RU.e, {
                            toTime: Dp.countdownInformation.countdownToTime
                          })]
                        }), (0, NU.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Dp.countdownInformation.previewText
                        })]
                      })]
                    }, xp ? "pending" : "shown"), (0, NU.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, NU.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, NU.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Dp.title, " ", Dp.variationTitle && (null === (rU = Ea.e[yU.gameNameWithVariation]) || void 0 === rU ? void 0 : rU.variationThumbnailUseBigRatio) && (0, NU.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Dp.variationTitle
                          })]
                        })
                      }), Dp.listedVariations && Dp.listedVariations.length > 1 && (0, NU.jsx)("div", {
                        className: KU()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (xU = Ea.e[yU.gameNameWithVariation]) || void 0 === xU ? void 0 : xU.variationThumbnailUseBigRatio
                        }),
                        children: Dp.listedVariations.map((UU => {
                          var pU, aU;
                          return (0, NU.jsxs)(ea, {
                            variation: UU,
                            isSelected: yU.gameNameWithVariation === UU,
                            children: [null !== YU && (0, NU.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, NU.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, NU.jsx)(mU.d, {
                                  name: "user"
                                }), " ", (0, Xa.H)(null !== (pU = YU[UU]) && void 0 !== pU ? pU : 0)]
                              })
                            }), (0, NU.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: uU(null !== (aU = Ea.e[UU].variationTitle) && void 0 !== aU ? aU : Ea.e[UU].title)
                            }), (0, NU.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, vU.filterBadges)(Ea.e[UU].badges).map((UU => (0, NU.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + UU.type,
                                children: (0, NU.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, NU.jsx)(PU.c, {
                                    badge: UU
                                  })
                                })
                              }, UU.type)))
                            })]
                          }, UU)
                        }))
                      })]
                    }), Dp.description && (0, NU.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Dp.description
                    })]
                  }), !ap && (0, NU.jsx)(Yp, {
                    gameNameWithVariation: yU.gameNameWithVariation
                  }), (0, NU.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, NU.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Zp && (0, NU.jsx)(AU.g, {
                        tooltipInner: (0, NU.jsx)("div", {
                          children: uU("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, NU.jsx)(nU.j, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            ca(Ip)
                          },
                          children: (0, NU.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, NU.jsx)(mU.d, {
                              name: "play"
                            }), " ", uU("homePage:rejoinLobbyNumber", {
                              number: Ip
                            })]
                          })
                        })
                      }), Zp && tp]
                    }), (0, NU.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Zp && tp, (0, NU.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, NU.jsx)(mU.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, NU.jsx)(VU.e, {
                          className: "JoinLobbyInput",
                          placeholderText: uU("homePage:lobbyName"),
                          maxLength: Xa.G,
                          domRef: OU,
                          onValueChange: UU => {
                            UU = (0, Xa.fb)(UU), wU(UU)
                          },
                          onEnter: () => {
                            ca(ip.target)
                          }
                        }), (0, NU.jsx)(nU.c, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            ca(ip.target)
                          },
                          children: (0, NU.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, NU.jsx)("span", {
                              children: ip.label
                            }), null !== ip.reserveLabel && (0, NU.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: ip.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, NU.jsxs)("section", {
                      className: KU()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Pp
                      }),
                      children: [(0, NU.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, NU.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, NU.jsx)(mU.d, {
                            name: "clock-rotate-left"
                          }), Pp && (0, NU.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: uU("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, NU.jsx)(ba.b, {
                        lobbyGroups: [np, Mp],
                        onLobbyClick: UU => {
                          ca(UU)
                        },
                        keyPrefix: yU.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Np && (0, NU.jsx)(IU.c, {
                eventName: Np,
                children: La && !ap && (0, NU.jsx)(bU.Suspense, {
                  fallback: null,
                  children: (0, NU.jsx)(La, {
                    gameNameWithVariation: yU.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Dp.description && (0, NU.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Dp.description
              }), La && null === Np && !ap && (0, NU.jsx)(bU.Suspense, {
                fallback: null,
                children: (0, NU.jsx)(La, {
                  gameNameWithVariation: yU.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), ra && (0, NU.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, NU.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, NU.jsxs)("div", {
                  className: KU()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Dp.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Dp.showWorldsInsteadOfCustomLobbies && (0, NU.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, NU.jsx)(mU.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, NU.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, NU.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), uU("game:worlds")]
                    })]
                  }), !1 === Dp.showWorldsInsteadOfCustomLobbies && (0, NU.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, NU.jsx)(mU.d, {
                      name: "joystick"
                    }), (0, NU.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, NU.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), uU("homePage:customLobbies")]
                    })]
                  }), (0, NU.jsx)(nU.V, {
                    onClick: () => {
                      qp("explore")
                    },
                    active: "explore" === Wp,
                    children: uU("general:explore")
                  }), (0, NU.jsx)(nU.V, {
                    onClick: () => {
                      qp("favourite")
                    },
                    active: "favourite" === Wp,
                    children: uU("homePage:favouriteLobbies")
                  }), (0, NU.jsx)(nU.V, {
                    onClick: () => {
                      qp("owned")
                    },
                    active: "owned" === Wp,
                    children: uU("homePage:ownedLobbies")
                  })]
                }), (0, NU.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, NU.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, NU.jsx)(Aa.d, {
                      label: "Create",
                      gameNameWithVariation: yU.gameNameWithVariation,
                      onClick: () => {
                        (0, Jp.c)(yU.gameNameWithVariation)
                      }
                    }), !0 === Kp && (0, NU.jsx)(Aa.j, {}), !1 === Kp && (0, NU.jsx)(Ka, {
                      customLobbies: bp,
                      favouriteLobbies: rp,
                      toggleLikeLobby: ha,
                      showReport: Lp.featureFlags.useSocialFeatures && "owned" !== Wp
                    })]
                  }), la]
                })]
              })
            })]
          }), !ra && la]
        })
      })
    }

    function ea(UU) {
      let {
        variation: pU,
        isSelected: aU,
        children: cU
      } = UU;
      const hU = Ea.e[pU],
        vU = (0, dU.l)(pU, (0, dU.n)(hU)),
        AU = (0, XU.g)(vU),
        nU = (0, HU.e)([(0, dU.h)(pU, (0, dU.e)(hU))]);
      return (0, NU.jsxs)(EU.e, {
        as: ep.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, ZU.A)(pU),
        replace: !0,
        className: KU()("GameInformationVariation", sU.h, {
          SelectedGameInformationVariation: aU
        }),
        onClick: UU => {
          if (!(0, tp.c)(UU)) return;
          const aU = (0, rU.o)(pU);
          DU.g.setItem(aU, pU)
        },
        onMouseEnter: nU.start,
        onMouseLeave: nU.cancel,
        onFocus: nU.start,
        onBlur: nU.cancel,
        style: null !== AU.src ? {
          "--variation-art": `url(${AU.src})`
        } : void 0,
        children: [(0, NU.jsx)(sU.b, {
          image: AU
        }), cU]
      })
    }
  },
  11012: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      e: () => hU
    });
    var EU = aU(8700);
    const cU = "#35436e",
      XU = 3,
      dU = "#35436e",
      HU = 4.5;

    function sU(UU) {
      return DU(UU, cU, XU)
    }

    function hU(UU) {
      return DU(UU, dU, HU)
    }

    function DU(UU, pU, aU) {
      const cU = vU((0, EU.e)(pU)),
        XU = UU => {
          return pU = vU(UU), EU = cU, (Math.max(pU, EU) + .05) / (Math.min(pU, EU) + .05) >= aU;
          var pU, EU
        },
        dU = (0, EU.e)(UU);
      if (XU(dU)) return UU;
      for (let HU = 5; HU < 100; HU += 5) {
        const UU = (0, EU.e)((0, EU.i)(dU.map((UU => UU + (255 - UU) * HU / 100))));
        if (XU(UU)) return (0, EU.i)(UU)
      }
      return "#ffffff"
    }

    function vU(UU) {
      const [pU, aU, EU] = UU.map((UU => {
        const pU = UU / 255;
        return pU <= .03928 ? pU / 12.92 : ((pU + .055) / 1.055) ** 2.4
      }));
      return .2126 * pU + .7152 * aU + .0722 * EU
    }
  },
  10464: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => rU
    });
    var EU = aU(76),
      cU = aU(2018),
      XU = aU(2056),
      dU = aU(3212),
      HU = aU(1482),
      sU = aU(2027),
      hU = aU(1906),
      DU = aU(1932),
      vU = aU(1423),
      AU = aU.n(vU),
      nU = aU(10451),
      MU = aU(1455);

    function KU(UU) {
      let {
        info: pU,
        className: aU
      } = UU;
      const {
        statusText: EU,
        rowText: cU
      } = (0, nU.d)();
      return (0, MU.jsxs)("div", {
        className: AU()("GameApprovalInfoDetails", aU),
        children: [(0, MU.jsxs)("div", {
          className: AU()("GameApprovalInfoSummary", pU.overallPassed ? "Passed" : "Failed"),
          children: [(0, MU.jsx)(DU.d, {
            name: pU.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, MU.jsx)("span", {
            children: EU(pU.status)
          })]
        }), pU.rows.length > 0 && (0, MU.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: pU.rows.map((UU => {
            const {
              label: pU,
              value: aU
            } = cU(UU);
            return (0, MU.jsxs)("div", {
              className: AU()("GameApprovalInfoRow", UU.passed ? "Passed" : "Failed"),
              children: [(0, MU.jsx)(DU.d, {
                name: UU.passed ? "check" : "xmark"
              }), (0, MU.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, MU.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: pU
                }), null !== aU && (0, MU.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: aU
                })]
              })]
            }, UU.kind)
          }))
        })]
      })
    }
    var VU = aU(1609),
      bU = aU(1897),
      CU = aU(1702);

    function rU(UU) {
      bU.NotificationProvider.showCustomPopup({
        body: () => (0, MU.jsx)(TU, {
          ...UU
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function TU(UU) {
      let {
        schematicId: pU,
        canOverride: aU,
        onApprovalChanged: vU
      } = UU;
      const {
        t: AU
      } = (0, VU.J)(), {
        userContext: nU
      } = (0, HU.d)(), bU = (0, dU.b)(), [rU, TU] = (0, EU.useState)(null), [fU, WU] = (0, EU.useState)(null), [qU, lU] = (0, EU.useState)(!1), RU = (0, EU.useCallback)((() => {
        WU(null), XU.e.getGameApprovalInfo(nU, pU).then((UU => {
          bU.current && TU(UU)
        })).catch((UU => {
          console.error("Failed to get game approval info", UU), bU.current && WU(AU("studio:approvalLoadFailed"))
        }))
      }), [nU, pU, bU, AU]);
      (0, EU.useEffect)((() => {
        RU()
      }), [RU]);
      const FU = UU => {
        qU || (lU(!0), XU.e.setGameApproval(nU, pU, UU).then((() => {
          null === vU || void 0 === vU || vU(), bU.current && RU()
        })).catch((UU => {
          console.error("Failed to set game approval", UU)
        })).finally((() => {
          bU.current && lU(!1)
        })))
      };
      return (0, MU.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, MU.jsx)(CU.c, {
          role: "heading",
          "aria-level": 1,
          children: AU("studio:approvalTitle")
        }), !rU && !fU && (0, MU.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, MU.jsx)(sU.c, {})
        }), fU && (0, MU.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: fU
        }), rU && (0, MU.jsxs)(MU.Fragment, {
          children: [(0, MU.jsx)(KU, {
            info: rU
          }), aU && (0, MU.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== rU.manualOverride && (0, MU.jsx)(hU.g, {
              tooltipInner: (0, MU.jsx)("div", {
                children: AU("studio:approvalApproveTooltip")
              }),
              children: (0, MU.jsxs)(cU.j, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  FU(!0)
                },
                disabled: qU,
                children: [(0, MU.jsx)(DU.d, {
                  name: "check"
                }), " ", AU("studio:approvalApprove")]
              })
            }), !1 !== rU.manualOverride && (0, MU.jsx)(hU.g, {
              tooltipInner: (0, MU.jsx)("div", {
                children: AU("studio:approvalDenyTooltip")
              }),
              children: (0, MU.jsxs)(cU.K, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  FU(!1)
                },
                disabled: qU,
                children: [(0, MU.jsx)(DU.d, {
                  name: "xmark"
                }), " ", AU("studio:approvalDeny")]
              })
            }), null !== rU.manualOverride && (0, MU.jsx)(hU.g, {
              tooltipInner: (0, MU.jsx)("div", {
                children: AU("studio:approvalClearOverrideTooltip")
              }),
              children: (0, MU.jsxs)(cU.c, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  FU(null)
                },
                disabled: qU,
                children: [(0, MU.jsx)(DU.d, {
                  name: "arrows-rotate"
                }), " ", AU("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  10451: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      d: () => dU
    });
    var EU = aU(153),
      cU = aU(1609);
    const XU = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function dU() {
      const {
        t: UU,
        selectedLanguage: pU
      } = (0, cU.J)();
      return {
        statusText: pU => UU(XU[pU]),
        rowText: aU => {
          const XU = (UU, aU) => (0, EU.T)((0, cU.s)(pU.code, UU), 0, aU),
            dU = (pU, aU) => null === aU ? pU : UU("studio:approvalWithMinDays", {
              value: pU,
              days: aU
            }),
            HU = pU => {
              let {
                state: aU,
                sinceMs: cU,
                minDays: HU
              } = pU;
              switch (aU) {
                case "none":
                  return UU("studio:approvalNoBanOrMute");
                case "ended":
                  return dU(XU("studio:approvalSinceUnbannedLabel", cU), HU);
                case "running":
                  return dU(UU("studio:approvalBannedOrMutedNow", {
                    time: (0, EU.Z)(-cU)
                  }), HU);
                case "permanent":
                  return UU("studio:approvalPermanentlyBannedOrMuted")
              }
            };
          switch (aU.kind) {
            case "ownerAccountAge": {
              const pU = aU.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: UU("studio:approvalAccountAgeLabel"),
                value: dU(UU(pU, {
                  age: XU(pU, aU.accountAgeMs)
                }), aU.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: UU("studio:approvalSinceUnbannedLabel"), value: HU(aU)
              };
            case "reportHold": {
              const {
                detail: pU
              } = aU;
              if (null === pU) return {
                label: UU("studio:approvalUnderInvestigation"),
                value: null
              };
              const EU = pU.weightedReporters.toFixed(1),
                cU = pU.threshold.toFixed(1),
                dU = UU("studio:approvalReportHoldLabel", {
                  hours: pU.windowHours
                });
              if (null === pU.heldUntil) return {
                label: dU,
                value: UU("studio:approvalReportHoldValue", {
                  weightedReporters: EU,
                  threshold: cU
                })
              };
              const HU = "studio:approvalReportHoldValueHeld";
              return {
                label: dU,
                value: UU(HU, {
                  weightedReporters: EU,
                  threshold: cU,
                  time: XU(HU, pU.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function HU(UU) {
      return null === UU.manualOverride && UU.rows.some((UU => "reportHold" === UU.kind && !UU.passed))
    }
  },
  14028: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => bU
    });
    var EU = aU(434),
      cU = aU(951),
      XU = aU(144),
      dU = aU(1398),
      HU = aU(768),
      sU = aU(2760),
      hU = aU(3328),
      DU = aU(2056),
      vU = aU(1897),
      AU = aU(1484),
      nU = aU(14022),
      MU = aU(2071),
      KU = aU(2097);

    function VU(UU, pU) {
      const aU = !0 === pU.debugResult.gameRefused,
        XU = aU || pU.code === EU.l.REQUEST_TO_MATCHMAKING ? (0, nU.m)(pU.message) : null;
      if (null !== XU) return lU(UU, UU((0, nU.q)(XU)), UU(nU.p[XU])), !0;
      if (aU) return qU(UU).then((aU => {
        lU(UU, aU, pU.message)
      })), !0;
      const {
        joinFailure: dU
      } = pU.debugResult, HU = "refused" === (null === dU || void 0 === dU ? void 0 : dU.at) ? dU.code : null;
      return HU === cU.c.reviewLobbyEmpty.code ? (lU(UU, UU("general:cantJoinThisGame"), cU.c.reviewLobbyEmpty.text), !0) : HU === cU.c.schematicNotPublished.code ? (CU(UU, pU.message), !0) : (HU === cU.c.schematicBanned.code || HU === cU.c.customGameTakenDown.code) && (WU(TU()).then((pU => {
        bU(UU, pU)
      })), !0)
    }

    function bU(UU, pU) {
      !0 !== (null === pU || void 0 === pU ? void 0 : pU.takenDown) ? lU(UU, UU("general:cantJoinThisGame"), cU.c.customGameTakenDown.text) : fU(UU, "lock", UU("studio:gameTakenDownTitle", {
        game: pU.name
      }), UU("studio:viewInStudio"), pU.schematicId)
    }
    async function CU(UU, pU) {
      const aU = TU(),
        EU = await WU(aU);
      null !== EU && !EU.gamePublished && await rU(EU) ? await fU(UU, "rocket-launch", UU("studio:gameNotPublishedTitle", {
        game: EU.name
      }), UU("studio:publishInStudio"), aU) : lU(UU, UU("general:cantJoinThisGame"), pU)
    }
    async function rU(UU) {
      const pU = await AU.userContextManager.getCurrentUserContext();
      return !pU.playerHasRank("developer") || pU.getPlayerName() === UU.owner.name
    }

    function TU() {
      return (0, XU.s)(sU.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function fU(UU, pU, aU, EU, cU) {
      !0 === await vU.NotificationProvider.showPromptPopup({
        icon: pU,
        title: aU,
        confirmText: EU,
        cancelText: UU("general:cancel")
      }).getResult() && (0, MU.navigatePreserveSearch)((0, KU.t)((0, dU.d)(cU), "manage"))
    }
    async function WU(UU) {
      try {
        return await DU.e.getGame(await AU.userContextManager.getCurrentUserContext(), UU, !0)
      } catch (pU) {
        return (0, DU.i)(pU) || console.error(`Failed to get game ${UU}`, pU), null
      }
    }
    async function qU(UU) {
      const {
        gameNameWithVariation: pU,
        lobbyName: aU,
        shownLobbyName: EU
      } = sU.gameBridge.latest("connectedGame"), cU = "classic" === pU && (0, HU.t)(aU) ? EU : await (0, hU.h)(UU, pU, aU);
      return "" !== cU ? UU("general:cantJoinGame", {
        game: cU
      }) : UU("general:cantJoinThisGame")
    }

    function lU(UU, pU, aU) {
      vU.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: pU,
        subtitle: aU,
        confirmText: UU("general:ok"),
        cancelText: ""
      })
    }
  },
  8700: (UU, pU, aU) => {
    function EU(UU) {
      return `#${[0,1,2].map((pU=>Math.round(Math.min(255,Math.max(0,UU[pU]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function cU(UU) {
      return [parseInt(UU.slice(1, 3), 16), parseInt(UU.slice(3, 5), 16), parseInt(UU.slice(5, 7), 16)]
    }
    aU.d(pU, {
      e: () => cU,
      i: () => EU
    })
  },
  14022: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      d: () => sU,
      g: () => dU,
      k: () => DU,
      m: () => vU,
      p: () => nU,
      q: () => AU
    });
    var EU = aU(951),
      cU = aU(8806);

    function XU(UU) {
      return dU(UU) === EU.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function dU(UU) {
      return "object" === typeof UU && null !== UU ? UU.code : void 0
    }
    const HU = new Set([EU.c.failedConnectionArgs.code, EU.c.failedConnectionArgs2.code, EU.c.failedConnectionArgs4.code, EU.c.failedConnectionArgs5.code]);

    function sU(UU) {
      return "refused" === (null === UU || void 0 === UU ? void 0 : UU.at) && HU.has(UU.code)
    }
    let hU = 0;

    function DU() {
      return hU++, 1 === hU ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function vU(UU) {
      var pU;
      return null !== (pU = Object.keys(cU.e).find((pU => cU.e[pU] === UU))) && void 0 !== pU ? pU : null
    }

    function AU(UU) {
      return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const nU = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  14201: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU
    });
    let EU = null,
      cU = null;

    function XU() {
      return EU ??= Promise.all([aU.e(315), aU.e(1)]).then((() => aU(45477))).then((UU => (cU = UU, UU)), (UU => {
        throw EU = null, UU
      })), EU
    }
  },
  14237: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      h: () => EU
    });
    const EU = "skyblockSkills",
      cU = "skills_test_gym"
  },
  8806: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => KU,
      D: () => XU,
      F: () => HU,
      G: () => hU,
      e: () => dU,
      h: () => cU,
      i: () => vU,
      m: () => AU,
      p: () => VU,
      t: () => sU,
      w: () => EU,
      x: () => nU,
      z: () => MU
    });
    const EU = ["public", "unlisted", "private"],
      cU = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      XU = 20,
      dU = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      HU = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      sU = ["default", "customSchematic"],
      hU = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      DU = ["survival", "peaceful", "creative"],
      vU = ["default", "flat", "twoDimensions", "skyGrid"],
      AU = ["dayNight", "fallDamage", "survivalGuns"],
      nU = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function MU(UU) {
      return DU.includes(UU)
    }

    function KU(UU) {
      return vU.includes(UU)
    }
    const VU = ["global", "perLobby", "none"]
  },
  14207: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  14212: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  14220: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  10318: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10325: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10330: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  14225: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  14234: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);