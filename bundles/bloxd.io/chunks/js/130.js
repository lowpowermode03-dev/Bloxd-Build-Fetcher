export const id = 130;
export const ids = [130, 150];
export const modules = {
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
  },
  14150: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => Ci
    });
    var pK = iK(1574),
      aK = iK(438),
      AK = iK(5956),
      XK = iK(5933),
      VK = iK(5971),
      rK = iK(7173),
      QK = iK(1496),
      WK = iK(36),
      UK = iK(2477),
      vK = iK(1862),
      sK = iK(1974),
      jK = iK(1340),
      tK = iK.n(jK),
      RK = iK(2337),
      cK = iK(59),
      PK = iK(78),
      uK = iK(3271),
      YK = iK(110),
      qK = iK(2145),
      gK = iK(1397),
      IK = iK(6750),
      LK = iK(7725),
      HK = iK(5444),
      hK = iK(2713),
      NK = iK(7156),
      bK = iK(14158),
      CK = iK(2069),
      DK = iK(2122),
      JK = iK(1323),
      MK = iK(1143),
      OK = iK(1212),
      dK = iK(7142),
      fK = iK(1368);

    function eK(KK) {
      let {
        gameNameWithVariation: wK
      } = KK;
      const iK = (0, CK.H)(wK),
        [pK, aK] = (0, cK.useState)(null);
      if ((0, cK.useEffect)((() => {
          if (!iK) return;
          let KK = !0;
          return Promise.all([(0, DK.h)(iK), (0, MK.i)()]).then((wK => {
            let [iK] = wK;
            KK && aK(iK)
          })).catch((KK => {
            console.error(`Failed to load the page copy for ${iK.name}`, KK)
          })), () => {
            KK = !1
          }
        }), [iK]), !iK || !pK || pK.name !== iK.name) return null;
      const AK = (0, DK.f)(pK),
        XK = new Set((0, JK.c)((0, OK.n)()).map((KK => (0, CK.C)(KK)))),
        VK = pK.similarGames.filter((KK => XK.has((0, CK.C)(KK))));
      return (0, fK.jsx)("div", {
        className: "GamePageContent",
        children: (0, fK.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, fK.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, fK.jsx)("h2", {
              children: AK.whatIs
            }), pK.whatIs.map((KK => (0, fK.jsx)("p", {
              children: KK
            }, KK)))]
          }), (0, fK.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, fK.jsx)("h2", {
              children: AK.howToPlay
            }), pK.howToPlay.map((KK => (0, fK.jsx)("p", {
              children: KK
            }, KK)))]
          }), (0, fK.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, fK.jsx)("h2", {
              children: AK.features
            }), (0, fK.jsx)("ul", {
              children: pK.features.map((KK => (0, fK.jsx)("li", {
                children: KK
              }, KK)))
            })]
          }), (0, fK.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, fK.jsx)("h2", {
              children: AK.tips
            }), (0, fK.jsx)("ul", {
              children: pK.tips.map((KK => (0, fK.jsx)("li", {
                children: KK
              }, KK)))
            })]
          }), (0, fK.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, fK.jsx)("h2", {
              children: AK.faq
            }), pK.faq.map((KK => {
              let {
                question: wK,
                answer: iK
              } = KK;
              return (0, fK.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, fK.jsx)("h3", {
                  children: wK
                }), (0, fK.jsx)("p", {
                  children: iK
                })]
              }, wK)
            }))]
          }), VK.length > 0 && (0, fK.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, fK.jsx)("h2", {
              children: AK.similarGames
            }), (0, fK.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: VK.map((KK => (0, fK.jsx)("li", {
                children: (0, fK.jsx)(dK.i, {
                  source: {
                    type: "game",
                    gameNameWithVariation: KK
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, KK)))
            })]
          })]
        })
      })
    }
    const oK = 3,
      FK = [{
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
      ZK = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function xK() {
      const KK = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FK].sort(((KK, wK) => KK.mmr - wK.mmr)),
        wK = [];
      for (let AK = 0; AK < KK.length; AK++) {
        var iK, pK, aK;
        const XK = null !== (iK = KK[AK].divisions) && void 0 !== iK ? iK : 1,
          VK = KK[AK].mmr,
          rK = null !== (pK = null === (aK = KK[AK + 1]) || void 0 === aK ? void 0 : aK.mmr) && void 0 !== pK ? pK : 1 / 0;
        for (let iK = 0; iK < XK; iK++) wK.push({
          name: 1 === XK ? KK[AK].name : `${KK[AK].name} ${ZK[iK]}`,
          shorthand: 1 === XK ? "" : ZK[iK],
          color: KK[AK].color,
          icon: KK[AK].icon,
          min: 1 === XK ? VK : Math.round(VK + (rK - VK) * iK / XK),
          max: 1 === XK ? rK : Math.round(VK + (rK - VK) * (iK + 1) / XK)
        })
      }
      return wK
    }

    function yK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xK();
      const wK = [];
      for (const iK of KK) {
        const KK = "" === iK.shorthand ? iK.name : iK.name.slice(0, -(iK.shorthand.length + 1)),
          pK = wK[wK.length - 1];
        (null === pK || void 0 === pK ? void 0 : pK.name) === KK ? pK.tiers.push(iK) : wK.push({
          name: KK,
          tiers: [iK]
        })
      }
      return wK.map((KK => {
        let {
          name: wK,
          tiers: iK
        } = KK;
        const {
          color: pK,
          icon: aK,
          min: AK
        } = iK[0];
        return {
          name: wK,
          color: pK,
          icon: aK,
          min: AK,
          max: iK[iK.length - 1].max,
          divisions: iK.length > 1 ? iK : []
        }
      }))
    }
    var zK = iK(146);
    xK();
    const SK = "bedwars",
      mK = ["4v4", "1v1"];
    var TK = iK(1505),
      GK = iK(1403);
    var EK = iK(1884),
      kK = iK(10979),
      lK = iK(14166),
      nK = iK(8084),
      BK = iK(8098),
      Kw = iK(8105),
      ww = iK(14172),
      iw = iK(14179),
      pw = iK(14188),
      aw = iK(10278),
      Aw = iK(10282),
      Xw = iK(10286),
      Vw = iK(14196);
    const rw = {
        "Wood Sword": iK(14204),
        "Iron Bar": Xw,
        "Gold Bar": Aw,
        Diamond: aw,
        Moonstone: Vw,
        "Magma Golem Head": pw,
        "Draugr Knight Head": iw
      },
      Qw = {
        Dirt: {
          top: nK,
          left: nK,
          right: nK,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: Kw,
          left: BK,
          right: BK,
          itemType: "CubeBlock"
        },
        Stone: {
          top: ww,
          left: ww,
          right: ww,
          itemType: "CubeBlock"
        }
      },
      Ww = 96,
      Uw = 5,
      vw = new Map;
    const sw = FK[FK.length - 1].name;

    function jw(KK) {
      let {
        icon: wK
      } = KK;
      return Object.hasOwn(Qw, wK) ? (0, fK.jsx)(tw, {
        icon: wK
      }, wK) : (0, fK.jsx)(Rw, {
        url: rw[wK]
      })
    }

    function tw(KK) {
      let {
        icon: wK
      } = KK;
      const [iK, pK] = (0, cK.useState)(null), [aK, AK] = (0, cK.useState)(!1);
      return (0, cK.useEffect)((() => {
        let KK = !0;
        return function(KK) {
          let wK = vw.get(KK);
          return void 0 === wK && (wK = (0, lK.b)().then((wK => {
            let {
              drawBlockIcon: iK
            } = wK;
            return iK(KK, Ww, Uw, (() => Qw[KK]))
          })).then((KK => KK.toDataURL())), vw.set(KK, wK), wK.catch((() => {
            vw.delete(KK)
          }))), wK
        }(wK).then((wK => {
          KK && pK(wK)
        }), (iK => {
          console.error(`Failed to draw the ranked tier icon ${wK}`, iK), KK && AK(!0)
        })), () => {
          KK = !1
        }
      }), [wK]), (0, fK.jsx)(Rw, {
        url: null !== iK && void 0 !== iK ? iK : aK ? Qw[wK].left : void 0,
        smooth: null !== iK
      })
    }

    function Rw(KK) {
      let {
        url: wK,
        smooth: iK = !1
      } = KK;
      return (0, fK.jsx)("span", {
        className: tK()("RankedTierIcon", {
          RankedTierIconSmooth: iK
        }),
        style: void 0 === wK ? void 0 : {
          backgroundImage: `url("${wK}")`
        },
        "aria-hidden": "true"
      })
    }

    function Pw(KK) {
      let {
        name: wK,
        color: iK
      } = KK;
      const pK = wK === sw;
      return (0, fK.jsx)("span", {
        className: tK()("RankedTierName", {
          RankedTierNameTop: pK
        }),
        style: pK ? void 0 : {
          color: (0, kK.h)(iK)
        },
        children: wK
      })
    }
    var uw = iK(1854),
      Yw = iK(1606);

    function qw(KK) {
      let {
        min: wK,
        max: iK
      } = KK;
      return iK === 1 / 0 ? `${wK}+` : `${wK}\u2013${iK-1}`
    }

    function gw() {
      const {
        t: KK
      } = (0, QK.C)();
      return (0, fK.jsxs)(fK.Fragment, {
        children: [(0, fK.jsx)(Yw.d, {
          children: KK("homePage:rankGuide")
        }), (0, fK.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, fK.jsxs)("table", {
            className: "RankGuide",
            children: [(0, fK.jsx)("thead", {
              children: (0, fK.jsxs)("tr", {
                children: [(0, fK.jsx)("th", {
                  scope: "col",
                  children: KK("homePage:rankGuideRank")
                }), (0, fK.jsx)("th", {
                  scope: "col",
                  children: KK("homePage:rankGuideMmr")
                })]
              })
            }), (0, fK.jsx)("tbody", {
              children: yK().reverse().map((KK => (0, fK.jsxs)("tr", {
                children: [(0, fK.jsx)("th", {
                  scope: "row",
                  children: (0, fK.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, fK.jsx)(jw, {
                      icon: KK.icon
                    }), (0, fK.jsx)(Pw, {
                      name: KK.name,
                      color: KK.color
                    })]
                  })
                }), (0, fK.jsxs)("td", {
                  children: [(0, fK.jsx)("div", {
                    className: "RankGuideRange",
                    children: qw(KK)
                  }), KK.divisions.length > 0 && (0, fK.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: KK.divisions.map((KK => {
                      let {
                        shorthand: wK,
                        min: iK
                      } = KK;
                      return (0, fK.jsxs)("span", {
                        children: [wK, " ", iK]
                      }, wK)
                    }))
                  })]
                })]
              }, KK.name)))
            })]
          })
        })]
      })
    }
    let Iw = !1;

    function Lw() {
      if (Iw) return;
      Iw = !0;
      uw.NotificationProvider.showCustomPopup({
        body: (0, fK.jsx)(gw, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        Iw = !1
      }))
    }
    const Hw = xK();

    function hw(KK) {
      return `rankedStandingLines:${KK}`
    }

    function Nw(KK, wK) {
      try {
        localStorage.setItem(hw(KK), String(wK))
      } catch {}
    }

    function bw(KK) {
      var wK;
      let {
        standing: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), aK = Hw.find((KK => {
        let {
          name: wK
        } = KK;
        return wK === iK.tierName
      }));
      return (0, fK.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, fK.jsx)(EK.b, {
          name: "pc" === iK.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, fK.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === iK.inputClass ? pK("homePage:rankedOnPc") : pK("homePage:rankedOnPhone")
        }), aK && (0, fK.jsx)(jw, {
          icon: aK.icon
        }), null !== iK.tierName && null !== iK.tierColor ? (0, fK.jsx)(Pw, {
          name: iK.tierName,
          color: iK.tierColor
        }) : (0, fK.jsx)("span", {
          children: pK("homePage:rankedUnranked")
        }), (0, fK.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (wK = iK.mmr) && void 0 !== wK ? wK : `${Math.min(iK.gamesPlayed,oK)}/${oK}`
        })]
      })
    }

    function Cw(KK) {
      let {
        gameNameWithVariation: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), {
        userContext: pK,
        isUserContextUpdating: aK
      } = (0, gK.c)(), AK = (0, zK.tb)(wK), XK = (0, zK.yb)(wK) === SK && function(KK) {
        return mK.includes(KK)
      }(AK), [VK, rK] = (0, cK.useState)(null), WK = `${pK.getPlayerName()}|${wK}`;
      (0, cK.useEffect)((() => {
        let KK = !0;
        return XK && !aK && async function(KK, wK) {
          try {
            const iK = await (0, GK.postJsonWithMetricsCookiesAndJsonResponse)(`${TK.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: wK
            }, {
              retries: 1
            }, KK.getMetricsCookies());
            return Array.isArray(null === iK || void 0 === iK ? void 0 : iK.standings) ? iK.standings : null
          } catch (iK) {
            return console.error("Failed to fetch ranked standing:", iK), null
          }
        }(pK, AK).then((iK => {
          KK && null !== iK && (rK({
            key: WK,
            standings: iK
          }), 0 === iK.length && Nw(wK, 0))
        })), () => {
          KK = !1
        }
      }), [XK, aK, pK, AK, WK, wK]);
      const UK = (null === VK || void 0 === VK ? void 0 : VK.key) === WK ? VK.standings : null,
        vK = (0, cK.useRef)(null);
      if ((0, cK.useLayoutEffect)((() => {
          vK.current && Nw(wK, function(KK) {
            const [wK, iK] = KK.querySelectorAll(".RankedStanding");
            return void 0 !== iK && iK.offsetTop > wK.offsetTop ? 2 : 1
          }(vK.current))
        }), [UK, wK]), !XK) return null;
      if (null === UK) {
        const KK = function(KK) {
          try {
            const wK = Number(localStorage.getItem(hw(KK)));
            return Number.isInteger(wK) && wK >= 0 && wK <= 2 ? wK : 0
          } catch {
            return 0
          }
        }(wK);
        return 0 === KK ? null : (0, fK.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": KK
          }
        })
      }
      return 0 === UK.length ? null : (0, fK.jsxs)("button", {
        ref: vK,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: Lw,
        children: [(0, fK.jsx)("span", {
          className: "RankedStandingsLabel",
          children: iK("homePage:rankGuide")
        }), UK.map((KK => (0, fK.jsx)(bw, {
          standing: KK
        }, KK.inputClass)))]
      })
    }
    var Dw = iK(7949),
      Jw = iK(96),
      Mw = iK(2018),
      Ow = iK(7892),
      dw = iK(2264),
      fw = iK(2037),
      ew = iK(2029),
      ow = iK(2143),
      Fw = iK(1350),
      Zw = iK(3244),
      xw = iK(3406),
      yw = iK(718),
      zw = iK(140),
      Sw = iK(1309),
      mw = iK(2060),
      Tw = iK(1180),
      Gw = iK(1172),
      Ew = iK(26),
      kw = iK(5237),
      lw = iK(1303),
      nw = iK(117),
      Bw = iK(5217),
      Ki = iK(710),
      wi = iK(10443),
      ii = iK(3165),
      ai = iK(1988);

    function Ai(KK) {
      let {
        preview: wK,
        isBroken: iK
      } = KK;
      const pK = null === wK ? null : (0, XK.e)(wK, "small"),
        aK = (0, AK.g)(null !== pK && void 0 !== pK ? pK : XK.r);
      return null === wK ? (0, fK.jsx)("div", {
        className: tK()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: iK
        }),
        children: (0, fK.jsx)(EK.b, {
          name: iK ? "triangle-exclamation" : "star"
        })
      }) : (0, fK.jsx)("div", {
        className: tK()("FeaturedGamesPopupSlotThumbnail", rK.j),
        style: (0, rK.i)(aK),
        role: "img",
        "aria-label": wK.name,
        children: (0, fK.jsx)(rK.e, {
          image: aK
        })
      })
    }

    function Xi(KK) {
      let {
        schematicId: wK,
        gameName: iK
      } = KK;
      const {
        userContext: pK
      } = (0, gK.c)(), AK = (0, ii.e)(), [XK, VK] = (0, cK.useState)(null), [rK, QK] = (0, cK.useState)(null), [WK, UK] = (0, cK.useState)(!1), vK = (0, cK.useCallback)((() => {
        QK(null), Mw.e.getFeaturedGames(pK).then((KK => {
          AK.current && VK(KK.slots)
        })).catch((KK => {
          console.error("Failed to get featured games", KK), AK.current && QK("Failed to load featured games")
        }))
      }), [pK, AK]);
      (0, cK.useEffect)((() => {
        vK()
      }), [vK]);
      const jK = (KK, wK) => {
        WK || (UK(!0), Mw.e.setFeaturedGame(pK, KK, wK).then((() => {
          AK.current && vK()
        })).catch((KK => {
          console.error("Failed to set featured game", KK), AK.current && QK("Failed to update the featured slot")
        })).finally((() => {
          AK.current && UK(!1)
        })))
      };
      return (0, fK.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, fK.jsx)(Yw.d, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !XK && !rK && (0, fK.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, fK.jsx)(ai.e, {})
        }), rK && (0, fK.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: rK
        }), XK && (0, fK.jsxs)(fK.Fragment, {
          children: [(0, fK.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: XK.map((KK => {
              const iK = KK.schematicId === wK,
                pK = null === KK.schematicId,
                {
                  categoryGroup: AK
                } = aK.fb[KK.slotId];
              return (0, fK.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, fK.jsx)(Ai, {
                  preview: KK.preview,
                  isBroken: !pK
                }), (0, fK.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, fK.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, aK.Kb)(AK), " \xb7 position", " ", (0, aK.hb)(KK.slotId, aK.vc) + 1, " of", " ", (0, aK.uc)(AK, aK.vc)]
                  }), pK && (0, fK.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !pK && null !== KK.preview && (0, fK.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: KK.preview.name
                  }), !pK && null === KK.preview && (0, fK.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, fK.jsx)(EK.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, fK.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [pK && (0, fK.jsxs)(sK.q, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      jK(KK.slotId, wK)
                    },
                    disabled: WK,
                    children: [(0, fK.jsx)(EK.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !pK && !iK && (0, fK.jsxs)(sK._, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      jK(KK.slotId, wK)
                    },
                    disabled: WK,
                    children: [(0, fK.jsx)(EK.b, {
                      name: "star"
                    }), " Replace"]
                  }), !pK && (0, fK.jsxs)(sK.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      jK(KK.slotId, null)
                    },
                    disabled: WK,
                    children: [(0, fK.jsx)(EK.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, KK.slotId)
            }))
          }), (0, fK.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var Vi = iK(7947),
      ri = iK(7766);
    const Qi = 8,
      Wi = 12;

    function Ui(KK) {
      let {
        customLobbies: wK,
        favouriteLobbies: iK,
        toggleLikeLobby: pK,
        showReport: aK
      } = KK;
      const [AK, XK] = (0, cK.useState)(Qi);
      return (0, cK.useEffect)((() => {
        if (AK >= wK.length) return;
        let KK = !0;
        return (0, MK.i)().then((() => {
          KK && XK(AK + Wi)
        })), () => {
          KK = !1
        }
      }), [AK, wK.length]), (0, fK.jsx)(fK.Fragment, {
        children: wK.slice(0, AK).map((KK => (0, fK.jsx)(ri.e, {
          customLobby: KK,
          favouriteLobbies: iK,
          toggleLikeLobby: pK,
          showReport: aK
        }, KK.name)))
      })
    }
    var vi = iK(7773),
      si = iK(7791),
      ji = iK(7752),
      ti = iK(2169),
      Ri = iK(7927),
      ci = iK(3269),
      Pi = iK(1287),
      ui = iK(2198);
    var Yi = iK(13950);
    var qi = iK(124);
    const gi = {
      skyblock: [iK(14206).e]
    };
    var Ii = iK(430);
    const Li = {
      listedVariations: null,
      backgroundImage: XK.r,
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

    function Hi(KK, wK) {
      const iK = nw.j[KK.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, XK.e)(KK, "large"),
        badges: (0, UK.filterBadges)(null === iK || void 0 === iK ? void 0 : iK.badges),
        category: KK.gameCategory,
        title: void 0 !== (null === iK || void 0 === iK ? void 0 : iK.title) ? wK(iK.title) : KK.name,
        variationTitle: null,
        description: void 0 !== (null === iK || void 0 === iK ? void 0 : iK.description) ? wK(iK.description) : KK.description,
        ownerSocialPreviewWithoutLocation: "owner" in KK ? KK.owner : null,
        ccu: KK.ccu,
        favourites: KK.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in KK ? KK.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Ni(KK) {
      var wK, iK, pK;
      return null !== (wK = null !== (iK = (0, qi.h)() ? function(KK) {
        for (const [wK, iK] of Object.entries(gi)) {
          const pK = [wK, ...iK.map((KK => (0, zK.ub)(wK, KK)))];
          if (pK.includes(KK)) return pK
        }
        return null
      }(KK) : null) && void 0 !== iK ? iK : null === (pK = nw.d[KK]) || void 0 === pK ? void 0 : pK.listedVariations) && void 0 !== wK ? wK : null
    }
    const bi = (0, Bw.c)() ? (0, cK.lazy)((() => Promise.all([iK.e(319), iK.e(314), iK.e(317), iK.e(321), iK.e(298)]).then((() => iK(44884))))) : null;

    function Ci() {
      const {
        gameNameWithVariation: KK
      } = (0, fw.z)();
      if ((0, cK.useEffect)(ti.x, []), KK && (0, yw.r)(KK)) return (0, fK.jsx)(Di, {
        urlId: KK
      }, KK);
      const wK = KK && (0, zw.l)(KK) ? KK : "firstParty";
      return (0, fK.jsx)(Mi, {}, wK)
    }

    function Di(KK) {
      let {
        urlId: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), {
        userContext: pK,
        isUserContextUpdating: aK
      } = (0, gK.c)(), AK = (0, cK.useMemo)((() => (0, dw.i)(wK)), [wK]);
      (0, cK.useMemo)((() => {
        if (null === AK) return;
        const KK = GK.userContextManager.peekCurrentUserContext();
        (null !== KK ? Mw.e.getGame(KK, AK.schematicId) : GK.userContextManager.getCurrentUserContext().then((KK => Mw.e.getGame(KK, AK.schematicId)))).catch((KK => {
          null === (0, Mw.g)(KK) && console.error(`Failed to get the custom game ${AK.schematicId}`, KK), (0, dw.f)(wK)
        }))
      }), [AK, wK]);
      const [XK, VK] = (0, cK.useState)(null), rK = (0, Ow.e)();
      (0, cK.useEffect)((() => {
        if (null !== AK || aK) return;
        let KK = !0;
        return Mw.e.getGameByUrlId(pK, wK).then((pK => {
          KK && (pK.takenDown ? Ji(iK, pK) : VK({
            urlId: wK,
            game: pK
          }))
        })).catch((pK => {
          const aK = null !== (0, Mw.g)(pK);
          aK || console.error(`Failed to find the custom game with urlId ${wK}`, pK), KK && (aK ? Ji(iK, null) : (0, ew.navigateToHomePage)())
        })), () => {
          KK = !1
        }
      }), [wK, AK, aK, pK, iK]);
      const WK = null !== AK && void 0 !== AK ? AK : (null === XK || void 0 === XK ? void 0 : XK.urlId) === wK ? XK.game : null;
      return null !== WK && rK ? (0, fK.jsx)(Mi, {
        gameNameWithVariation: (0, zw.B)(WK.schematicId),
        knownCustomGame: WK
      }, WK.schematicId) : (0, fK.jsx)(Dw.g, {})
    }

    function Ji(KK, wK) {
      (0, ew.navigateToHomePage)(), (0, Yi.f)(KK, wK)
    }

    function Mi(KK) {
      var wK, iK, VK, jK, DK, JK, MK, OK;
      let {
        gameNameWithVariation: dK,
        knownCustomGame: oK = null
      } = KK;
      const {
        t: FK
      } = (0, QK.C)();
      (0, kw.l)();
      const ZK = (0, kw.t)(),
        {
          userContext: xK,
          isUserContextUpdating: yK
        } = (0, gK.c)(),
        SK = (0, ji.d)(),
        mK = (0, ew.useNavigatePreserveSearch)(),
        TK = (0, fw.z)(),
        GK = (0, cK.useMemo)((() => dK ? {
          gameNameWithVariation: dK
        } : TK), [dK, TK]),
        kK = (0, Tw.o)(GK),
        lK = (0, cK.useMemo)((() => {
          const KK = function(KK) {
            var wK, iK;
            const pK = Ni(KK);
            if (!pK || 0 === pK.length || pK.includes(KK)) return KK;
            const aK = WK.f.getItem((0, uK.n)(KK));
            return aK && pK.includes(aK) ? aK : null !== (wK = null === (iK = nw.d[KK]) || void 0 === iK ? void 0 : iK.defaultListedVariation) && void 0 !== wK ? wK : pK[0]
          }(kK.gameNameWithVariation);
          return KK === kK.gameNameWithVariation ? kK : {
            ...kK,
            gameNameWithVariation: KK
          }
        }), [kK]);
      (0, cK.useEffect)((() => {
        const KK = kK.gameNameWithVariation;
        lK.gameNameWithVariation !== KK && KK !== (0, zK.yb)(KK) && mK((0, CK.D)(lK.gameNameWithVariation), {
          replace: !0
        })
      }), [lK.gameNameWithVariation, kK.gameNameWithVariation, mK]);
      const nK = (0, ci.p)({
        kind: "play",
        gameNameWithVariation: lK.gameNameWithVariation,
        lobbyName: null
      });
      var BK;
      BK = kK.gameNameWithVariation, (0, cK.useEffect)((() => {
        if (!Pi.h.has(BK)) return ui.c.setViewingGame(BK), () => {
          ui.c.setViewingGame(null)
        }
      }), [BK]);
      const [Kw, ww] = (0, cK.useState)(""), iw = cK.useRef(null), [pw, aw] = (0, cK.useState)(), Aw = (0, zw.l)(lK.gameNameWithVariation), Xw = (0, cK.useMemo)((() => Aw ? null : function(KK, wK, iK) {
        var pK, aK;
        const AK = nw.d[KK];
        return (0, Ii.K)(AK) ? null : {
          listedVariations: Ni(KK),
          backgroundImage: (0, XK.k)(KK, (0, XK.b)(AK)),
          badges: (0, UK.filterBadges)(AK.badges),
          category: AK.type,
          title: iK(AK.title),
          variationTitle: AK.variationTitle ? iK(AK.variationTitle) : null,
          description: iK(AK.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== wK ? null !== (pK = wK[KK]) && void 0 !== pK ? pK : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: AK.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: AK.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (aK = AK.canCreateCustomLobbies) || void 0 === aK || aK,
          countdownInformation: (0, uK.k)(KK)
        }
      }(lK.gameNameWithVariation, ZK, FK)), [Aw, lK.gameNameWithVariation, ZK, FK]), [Vw, rw] = (0, cK.useState)(!1), [Qw, Ww] = (0, cK.useState)(null), [Uw, vw] = (0, cK.useState)((() => oK ? Hi(oK, FK) : Li)), sw = null !== Xw && void 0 !== Xw ? Xw : Uw, [jw] = (0, cK.useState)(sw === Li), tw = (0, AK.g)(sw.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Rw,
        recentlyPlayedCustomLobbies: Pw
      } = (0, cK.useMemo)((() => function(KK, wK, iK, pK) {
        var aK;
        const AK = KK => {
            const iK = (0, zw.w)(KK),
              pK = wK.find((wK => "custom" === wK.type ? wK.schematicId === iK : wK.gameNameWithVariation === KK));
            return pK ? [...pK.recentLobbies] : []
          },
          XK = (0, UK.getRecentGameNameWithVariationLobbiesKey)(KK),
          VK = null !== (aK = WK.f.getItem(XK)) && void 0 !== aK ? aK : [],
          rK = [...AK(KK), ...VK],
          QK = [];
        for (const WK of rK)(0, Ki.B)(WK) && !QK.includes(WK) && QK.push(WK);
        let vK = rK;
        if (iK) {
          const KK = AK("classic_worlds"),
            wK = rK.filter((wK => !KK.includes(wK)));
          vK = [...KK, ...wK]
        }
        const sK = [],
          jK = !1 === pK ? [] : vK;
        for (const WK of jK)(0, Ki.B)(WK) || sK.includes(WK) || sK.push(WK);
        return {
          recentlyPlayedPublicLobbies: QK,
          recentlyPlayedCustomLobbies: sK
        }
      }(lK.gameNameWithVariation, SK, sw.showWorldsInsteadOfCustomLobbies, sw.canCreateCustomLobbies)), [lK.gameNameWithVariation, SK, sw.showWorldsInsteadOfCustomLobbies, sw.canCreateCustomLobbies]), [Yw, qw] = (0, cK.useState)(!0), [gw, Iw] = (0, cK.useState)([]), [Lw, Hw] = (0, cK.useState)(null), [hw, Nw] = (0, cK.useState)("explore"), bw = (0, cK.useRef)(!1), Dw = (0, cK.useCallback)((KK => {
        (0, PK.unstable_batchedUpdates)((() => {
          aw(KK), vw((wK => ({
            ...Hi(KK, FK),
            isFavourite: wK.isFavourite
          })))
        }))
      }), [FK]);
      (0, cK.useEffect)((() => {
        null === Ew.e.get("gameEntrySource") && (0, Ew.p)("gameInformationPageDirect")
      }), []);
      const Ow = (0, cK.useRef)(null);
      (0, cK.useEffect)((() => {
        const KK = KK => {
            Ow.current = KK.target instanceof Element ? KK.target.closest("a, button") : null
          },
          wK = KK => {
            "Tab" === KK.key && (Ow.current = null)
          };
        return document.addEventListener("pointerdown", KK, !0), document.addEventListener("keydown", wK, !0), () => {
          document.removeEventListener("pointerdown", KK, !0), document.removeEventListener("keydown", wK, !0)
        }
      }), []), (0, IK.e)("Enter", (KK => {
        const wK = KK.target instanceof Element ? KK.target : null;
        if (KK.defaultPrevented || null !== wK && void 0 !== wK && wK.closest("input, textarea, select")) return;
        const iK = null === wK || void 0 === wK ? void 0 : wK.closest("a, button");
        iK && iK !== Ow.current || (KK.preventDefault(), qi())
      })), (0, LK.c)(ew.navigateToHomePage);
      const dw = Rw.length > 0 || Pw.length > 0,
        Fw = Rw[0],
        yw = nK.asksLeader || !sw.useRejoinLastLobbyButton || 0 === Rw.length,
        Bw = Aw && null === sw.ownerSocialPreviewWithoutLocation,
        ii = xK.getPlayerName() === (null === pw || void 0 === pw || null === (wK = pw.owner) || void 0 === wK ? void 0 : wK.name),
        ai = xK.playerHasRank("developer") || xK.playerHasRank("admin") && ii ? (0, Sw.d)(lK.gameNameWithVariation, !0) : null,
        Ai = null !== (iK = null === (VK = sw.badges.find((KK => "event" === KK.type))) || void 0 === VK ? void 0 : VK.event) && void 0 !== iK ? iK : null,
        Qi = yw ? sK.k : sK.f,
        Wi = function(KK, wK, iK, pK) {
          const aK = void 0 === wK || iK ? null : pK("homePage:rejoinLobbyNumber", {
            number: wK
          });
          return KK.length > 0 ? {
            target: KK,
            label: pK("general:join"),
            reserveLabel: aK
          } : {
            target: wK,
            label: null !== aK && void 0 !== aK ? aK : pK("general:join"),
            reserveLabel: null
          }
        }(Kw, Fw, !yw, FK),
        ti = (0, fK.jsx)(vK.d, {
          tooltipInner: (0, fK.jsx)("div", {
            children: FK("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, fK.jsx)(Qi, {
            className: "GameInformationButton",
            padDefaultFocus: yw,
            disabled: nK.requested,
            onClick: () => {
              qi()
            },
            children: (0, fK.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [yw && !nK.requested && (0, fK.jsxs)(fK.Fragment, {
                children: [(0, fK.jsx)(EK.b, {
                  name: "play"
                }), " "]
              }), (0, ci.c)(FK, nK, "homePage:quickPlay")]
            })
          })
        });
      (0, cK.useEffect)((() => {
        if (!Aw || yK) return;
        let KK = !0;
        const wK = (0, zw.w)(lK.gameNameWithVariation);
        return Mw.e.getGame(xK, wK).then((wK => {
          KK && (wK.takenDown ? Ww({
            ownGame: wK
          }) : Dw(wK))
        })).catch((wK => {
          const iK = null !== (0, Mw.g)(wK);
          iK || console.error("Failed to get Custom Game information", wK), KK && (iK ? Ww({
            ownGame: null
          }) : (0, ew.navigateToHomePage)())
        })), Mw.e.getFavouriteGames(xK).then((iK => {
          KK && vw((KK => ({
            ...KK,
            isFavourite: iK.includes(wK)
          })))
        })).catch((wK => {
          console.error("Failed to get favourite games", wK), KK && rw(!0)
        })), () => {
          KK = !1
        }
      }), [Aw, yK, lK.gameNameWithVariation, Dw, xK]), (0, cK.useEffect)((() => {
        null !== Qw && Ji(FK, Qw.ownGame)
      }), [Qw, FK]);
      const Yi = !Aw && null === Xw;

      function qi(KK) {
        (0, ci.l)(lK.gameNameWithVariation, null !== KK && void 0 !== KK ? KK : null, "game_page", void 0 !== KK) || function(KK) {
          (0, Ri.e)();
          const wK = void 0 === KK ? (0, Gw.h)() : null;
          mK(null !== wK && void 0 !== wK ? wK : (0, YK.d)(lK.gameNameWithVariation, KK))
        }(KK)
      }(0, cK.useEffect)((() => {
        Yi && (0, ew.navigateToHomePage)()
      }), [Yi]), (0, cK.useEffect)((() => {
        if (!1 === sw.canCreateCustomLobbies) return;
        let KK = !0;
        return null !== sw.showWorldsInsteadOfCustomLobbies && !1 === yK && (qw(!0), Mw.e.getFavouriteLobbies(xK).then((KK => {
          Hw(KK)
        })), Mw.e.getOpenCustomLobbies(xK, {
          gameNameWithVariation: sw.showWorldsInsteadOfCustomLobbies ? "classic" : lK.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === hw,
          onlyFavouriteLobbies: "favourite" === hw
        }).then((wK => {
          KK && (0, PK.unstable_batchedUpdates)((() => {
            Iw(wK), qw(!1)
          }))
        })).catch((wK => {
          console.error("Failed to get open custom lobbies", wK), KK && qw(!1)
        }))), () => {
          KK = !1
        }
      }), [yK, lK, hw, sw.showWorldsInsteadOfCustomLobbies, sw.canCreateCustomLobbies, xK]);
      const gi = (0, cK.useCallback)((async KK => {
          try {
            if (!Lw) return;
            Lw.includes(KK) ? (Mw.e.unfavouriteLobby(xK, KK), Hw(Lw.filter((wK => wK !== KK)))) : (Mw.e.favouriteLobby(xK, KK).catch((KK => {
              console.error("Failed to favourite lobby", KK)
            })), Hw([...Lw, KK]))
          } catch (wK) {
            console.error("Failed to like lobby", wK)
          }
        }), [xK, Lw]),
        Ci = (null === pw || void 0 === pw ? void 0 : pw.schematicId) === (0, zw.w)(kK.gameNameWithVariation) ? pw : null,
        Di = Ci && (0, CK.L)(kK.gameNameWithVariation, (KK => FK(KK)), Ci);
      (0, ow.i)(Ci && (0, CK.D)(kK.gameNameWithVariation, Ci));
      const Mi = Jw.featureFlags.canUseCustomLobbies && !0 === sw.canCreateCustomLobbies;
      (0, cK.useEffect)((() => {
        Mi && (0, Zw.f)()
      }), [Mi]);
      const di = (0, fK.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, fK.jsx)(eK, {
          gameNameWithVariation: lK.gameNameWithVariation
        })
      });
      return (0, fK.jsx)(fK.Fragment, {
        children: (0, fK.jsxs)("article", {
          className: tK()("GameInformation", {
            GameInformationFadeIn: jw,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (jK = sw.countdownInformation) || void 0 === jK ? void 0 : jK.type)
          }),
          children: [Di && (0, fK.jsx)(qK.c, {
            meta: Di
          }), (0, fK.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, fK.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, fK.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, fK.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, fK.jsx)("div", {
                  className: tK()("GameInformationTopBackgroundImage", rK.j),
                  style: (0, rK.i)(tw),
                  children: (0, fK.jsx)(rK.e, {
                    image: tw
                  })
                })]
              }), (0, fK.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, fK.jsx)(Vi.b, {
                  gamePage: !0
                }), (0, fK.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, fK.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, fK.jsxs)("div", {
                      className: tK()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Bw
                      }),
                      children: [sw.badges.map((KK => (0, fK.jsx)(pK.d, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${KK.type}`,
                        children: (0, fK.jsx)(NK.d, {
                          badge: KK
                        })
                      }, KK.type))), Aw && (0, fK.jsx)(pK.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, fK.jsx)(hK.b, {
                          text: (0, aK.Db)({
                            type: "playerCrafted"
                          })
                        })
                      }), sw.category && (0, fK.jsx)(pK.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, fK.jsx)(hK.b, {
                          text: [{
                            str: (0, aK.Hb)(sw.category).toUpperCase()
                          }]
                        })
                      }), null !== sw.ccu && (0, fK.jsxs)(pK.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, fK.jsx)(EK.b, {
                          name: "user"
                        }), (0, Ki.I)(sw.ccu), " online"]
                      }), null !== sw.ownerSocialPreviewWithoutLocation && (0, fK.jsxs)(pK.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, fK.jsx)("span", {
                          children: "Made by"
                        }), (0, fK.jsx)(xw.c, {
                          playerSocialPreview: {
                            ...sw.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Bw && (0, fK.jsxs)(pK.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, fK.jsx)("span", {
                          children: "Made by"
                        }), (0, fK.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== sw.favourites && (null !== sw.isFavourite || Aw && !Vw) && (0, fK.jsx)(sK.x, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== bw.current && (bw.current = !0, null !== sw.isFavourite)) {
                              const KK = (0, zw.w)(lK.gameNameWithVariation);
                              let wK;
                              sw.isFavourite ? (wK = -1, Mw.e.unfavouriteGame(xK, KK).catch((KK => {
                                console.error("Failed to get unfavourite game", KK)
                              })).finally((() => {
                                bw.current = !1
                              }))) : (wK = 1, Mw.e.favouriteGame(xK, KK).catch((KK => {
                                console.error("Failed to get favourite game", KK)
                              })).finally((() => {
                                bw.current = !1
                              }))), vw((KK => ({
                                ...KK,
                                isFavourite: !KK.isFavourite
                              }))), vw((KK => ({
                                ...KK,
                                favourites: KK.favourites + wK
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (DK = sw.isFavourite) && void 0 !== DK && DK,
                        disabled: null === sw.isFavourite,
                        className: tK()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === sw.isFavourite
                        })
                      }, null === sw.isFavourite ? "pending" : "known"), Aw && !Bw && Jw.featureFlags.useSocialFeatures && !ii && (0, fK.jsx)(vi.e, {
                        targetType: "customGame",
                        targetId: (0, zw.w)(lK.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), ai && (Aw || (0, lw.f)(ai)) && (0, fK.jsxs)(sK.k, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          mK((0, mw.u)(ai))
                        },
                        children: [(0, fK.jsx)(EK.b, {
                          name: "star-christmas"
                        }), " ", FK("studio:viewInStudio")]
                      }), Aw && xK.playerHasRank("developer") && (0, fK.jsxs)(sK.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, wi.c)({
                            schematicId: (0, zw.w)(lK.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, fK.jsx)(EK.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Aw && xK.playerHasRank("developer") && (0, fK.jsxs)(sK.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          uw.NotificationProvider.showCustomPopup({
                            body: () => (0, fK.jsx)(Xi, {
                              schematicId: (0, zw.w)(lK.gameNameWithVariation),
                              gameName: sw.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, fK.jsx)(EK.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (JK = sw.countdownInformation) || void 0 === JK ? void 0 : JK.type) && (0, fK.jsxs)(pK.d, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, fK.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, fK.jsx)(HK.e, {
                            toTime: sw.countdownInformation.countdownToTime
                          })]
                        }), (0, fK.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: sw.countdownInformation.previewText
                        })]
                      })]
                    }, Bw ? "pending" : "shown"), (0, fK.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, fK.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, fK.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [sw.title, " ", sw.variationTitle && (null === (MK = nw.d[lK.gameNameWithVariation]) || void 0 === MK ? void 0 : MK.variationThumbnailUseBigRatio) && (0, fK.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: sw.variationTitle
                          })]
                        })
                      }), sw.listedVariations && sw.listedVariations.length > 1 && (0, fK.jsx)("div", {
                        className: tK()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (OK = nw.d[lK.gameNameWithVariation]) || void 0 === OK ? void 0 : OK.variationThumbnailUseBigRatio
                        }),
                        children: sw.listedVariations.map((KK => {
                          var wK, iK;
                          return (0, fK.jsxs)(Oi, {
                            variation: KK,
                            isSelected: lK.gameNameWithVariation === KK,
                            children: [null !== ZK && (0, fK.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, fK.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, fK.jsx)(EK.b, {
                                  name: "user"
                                }), " ", (0, Ki.I)(null !== (wK = ZK[KK]) && void 0 !== wK ? wK : 0)]
                              })
                            }), (0, fK.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: FK(null !== (iK = nw.d[KK].variationTitle) && void 0 !== iK ? iK : nw.d[KK].title)
                            }), (0, fK.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, UK.filterBadges)(nw.d[KK].badges).map((KK => (0, fK.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + KK.type,
                                children: (0, fK.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, fK.jsx)(NK.d, {
                                    badge: KK
                                  })
                                })
                              }, KK.type)))
                            })]
                          }, KK)
                        }))
                      })]
                    }), sw.description && (0, fK.jsx)("p", {
                      className: "GameInformationDescription",
                      children: sw.description
                    })]
                  }), !Aw && (0, fK.jsx)(Cw, {
                    gameNameWithVariation: lK.gameNameWithVariation
                  }), (0, fK.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, fK.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!yw && (0, fK.jsx)(vK.d, {
                        tooltipInner: (0, fK.jsx)("div", {
                          children: FK("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, fK.jsx)(sK.k, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            qi(Fw)
                          },
                          children: (0, fK.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, fK.jsx)(EK.b, {
                              name: "play"
                            }), " ", FK("homePage:rejoinLobbyNumber", {
                              number: Fw
                            })]
                          })
                        })
                      }), yw && ti]
                    }), (0, fK.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!yw && ti, (0, fK.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, fK.jsx)(EK.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, fK.jsx)(RK.d, {
                          className: "JoinLobbyInput",
                          placeholderText: FK("homePage:lobbyName"),
                          maxLength: Ki.G,
                          domRef: iw,
                          onValueChange: KK => {
                            KK = (0, Ki.eb)(KK), ww(KK)
                          },
                          onEnter: () => {
                            qi(Wi.target)
                          }
                        }), (0, fK.jsx)(sK.f, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            qi(Wi.target)
                          },
                          children: (0, fK.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, fK.jsx)("span", {
                              children: Wi.label
                            }), null !== Wi.reserveLabel && (0, fK.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Wi.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, fK.jsxs)("section", {
                      className: tK()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !dw
                      }),
                      children: [(0, fK.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, fK.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, fK.jsx)(EK.b, {
                            name: "clock-rotate-left"
                          }), dw && (0, fK.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: FK("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, fK.jsx)(si.c, {
                        lobbyGroups: [Rw, Pw],
                        onLobbyClick: KK => {
                          qi(KK)
                        },
                        keyPrefix: lK.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Ai && (0, fK.jsx)(bK.c, {
                eventName: Ai,
                children: bi && !Aw && (0, fK.jsx)(cK.Suspense, {
                  fallback: null,
                  children: (0, fK.jsx)(bi, {
                    gameNameWithVariation: lK.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), sw.description && (0, fK.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: sw.description
              }), bi && null === Ai && !Aw && (0, fK.jsx)(cK.Suspense, {
                fallback: null,
                children: (0, fK.jsx)(bi, {
                  gameNameWithVariation: lK.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), Mi && (0, fK.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, fK.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, fK.jsxs)("div", {
                  className: tK()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === sw.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === sw.showWorldsInsteadOfCustomLobbies && (0, fK.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, fK.jsx)(EK.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, fK.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, fK.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), FK("game:worlds")]
                    })]
                  }), !1 === sw.showWorldsInsteadOfCustomLobbies && (0, fK.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, fK.jsx)(EK.b, {
                      name: "joystick"
                    }), (0, fK.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, fK.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), FK("homePage:customLobbies")]
                    })]
                  }), (0, fK.jsx)(sK._, {
                    onClick: () => {
                      Nw("explore")
                    },
                    active: "explore" === hw,
                    children: FK("general:explore")
                  }), (0, fK.jsx)(sK._, {
                    onClick: () => {
                      Nw("favourite")
                    },
                    active: "favourite" === hw,
                    children: FK("homePage:favouriteLobbies")
                  }), (0, fK.jsx)(sK._, {
                    onClick: () => {
                      Nw("owned")
                    },
                    active: "owned" === hw,
                    children: FK("homePage:ownedLobbies")
                  })]
                }), (0, fK.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, fK.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, fK.jsx)(ri.c, {
                      label: "Create",
                      gameNameWithVariation: lK.gameNameWithVariation,
                      onClick: () => {
                        (0, Zw.d)(lK.gameNameWithVariation)
                      }
                    }), !0 === Yw && (0, fK.jsx)(ri.h, {}), !1 === Yw && (0, fK.jsx)(Ui, {
                      customLobbies: gw,
                      favouriteLobbies: Lw,
                      toggleLikeLobby: gi,
                      showReport: Jw.featureFlags.useSocialFeatures && "owned" !== hw
                    })]
                  }), di]
                })]
              })
            })]
          }), !Mi && di]
        })
      })
    }

    function Oi(KK) {
      let {
        variation: wK,
        isSelected: iK,
        children: aK
      } = KK;
      const QK = nw.d[wK],
        UK = (0, XK.k)(wK, (0, XK.o)(QK)),
        vK = (0, AK.g)(UK),
        sK = (0, VK.d)([(0, XK.h)(wK, (0, XK.b)(QK))]);
      return (0, fK.jsxs)(pK.d, {
        as: ew.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, CK.D)(wK),
        replace: !0,
        className: tK()("GameInformationVariation", rK.j, {
          SelectedGameInformationVariation: iK
        }),
        onClick: KK => {
          if (!(0, Fw.d)(KK)) return;
          const iK = (0, uK.n)(wK);
          WK.f.setItem(iK, wK)
        },
        onMouseEnter: sK.start,
        onMouseLeave: sK.cancel,
        onFocus: sK.start,
        onBlur: sK.cancel,
        style: null !== vK.src ? {
          "--variation-art": `url(${vK.src})`
        } : void 0,
        children: [(0, fK.jsx)(rK.e, {
          image: vK
        }), aK]
      })
    }
  },
  10979: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      h: () => QK
    });
    var pK = iK(8677);
    const aK = "#35436e",
      AK = 3,
      XK = "#35436e",
      VK = 4.5;

    function rK(KK) {
      return WK(KK, aK, AK)
    }

    function QK(KK) {
      return WK(KK, XK, VK)
    }

    function WK(KK, wK, iK) {
      const aK = UK((0, pK.c)(wK)),
        AK = KK => {
          return wK = UK(KK), pK = aK, (Math.max(wK, pK) + .05) / (Math.min(wK, pK) + .05) >= iK;
          var wK, pK
        },
        XK = (0, pK.c)(KK);
      if (AK(XK)) return KK;
      for (let VK = 5; VK < 100; VK += 5) {
        const KK = (0, pK.c)((0, pK.f)(XK.map((KK => KK + (255 - KK) * VK / 100))));
        if (AK(KK)) return (0, pK.f)(KK)
      }
      return "#ffffff"
    }

    function UK(KK) {
      const [wK, iK, pK] = KK.map((KK => {
        const wK = KK / 255;
        return wK <= .03928 ? wK / 12.92 : ((wK + .055) / 1.055) ** 2.4
      }));
      return .2126 * wK + .7152 * iK + .0722 * pK
    }
  },
  10443: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => uK
    });
    var pK = iK(59),
      aK = iK(1974),
      AK = iK(2018),
      XK = iK(3165),
      VK = iK(1397),
      rK = iK(1988),
      QK = iK(1862),
      WK = iK(1884),
      UK = iK(1340),
      vK = iK.n(UK),
      sK = iK(10429),
      jK = iK(1368);

    function tK(KK) {
      let {
        info: wK,
        className: iK
      } = KK;
      const {
        statusText: pK,
        rowText: aK
      } = (0, sK.g)();
      return (0, jK.jsxs)("div", {
        className: vK()("GameApprovalInfoDetails", iK),
        children: [(0, jK.jsxs)("div", {
          className: vK()("GameApprovalInfoSummary", wK.overallPassed ? "Passed" : "Failed"),
          children: [(0, jK.jsx)(WK.b, {
            name: wK.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, jK.jsx)("span", {
            children: pK(wK.status)
          })]
        }), wK.rows.length > 0 && (0, jK.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: wK.rows.map((KK => {
            const {
              label: wK,
              value: iK
            } = aK(KK);
            return (0, jK.jsxs)("div", {
              className: vK()("GameApprovalInfoRow", KK.passed ? "Passed" : "Failed"),
              children: [(0, jK.jsx)(WK.b, {
                name: KK.passed ? "check" : "xmark"
              }), (0, jK.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, jK.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: wK
                }), null !== iK && (0, jK.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: iK
                })]
              })]
            }, KK.kind)
          }))
        })]
      })
    }
    var RK = iK(1496),
      cK = iK(1854),
      PK = iK(1606);

    function uK(KK) {
      cK.NotificationProvider.showCustomPopup({
        body: () => (0, jK.jsx)(YK, {
          ...KK
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function YK(KK) {
      let {
        schematicId: wK,
        canOverride: iK,
        onApprovalChanged: UK
      } = KK;
      const {
        t: vK
      } = (0, RK.C)(), {
        userContext: sK
      } = (0, VK.c)(), cK = (0, XK.e)(), [uK, YK] = (0, pK.useState)(null), [qK, gK] = (0, pK.useState)(null), [IK, LK] = (0, pK.useState)(!1), HK = (0, pK.useCallback)((() => {
        gK(null), AK.e.getGameApprovalInfo(sK, wK).then((KK => {
          cK.current && YK(KK)
        })).catch((KK => {
          console.error("Failed to get game approval info", KK), cK.current && gK(vK("studio:approvalLoadFailed"))
        }))
      }), [sK, wK, cK, vK]);
      (0, pK.useEffect)((() => {
        HK()
      }), [HK]);
      const hK = KK => {
        IK || (LK(!0), AK.e.setGameApproval(sK, wK, KK).then((() => {
          null === UK || void 0 === UK || UK(), cK.current && HK()
        })).catch((KK => {
          console.error("Failed to set game approval", KK)
        })).finally((() => {
          cK.current && LK(!1)
        })))
      };
      return (0, jK.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, jK.jsx)(PK.d, {
          role: "heading",
          "aria-level": 1,
          children: vK("studio:approvalTitle")
        }), !uK && !qK && (0, jK.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, jK.jsx)(rK.e, {})
        }), qK && (0, jK.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: qK
        }), uK && (0, jK.jsxs)(jK.Fragment, {
          children: [(0, jK.jsx)(tK, {
            info: uK
          }), iK && (0, jK.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== uK.manualOverride && (0, jK.jsx)(QK.d, {
              tooltipInner: (0, jK.jsx)("div", {
                children: vK("studio:approvalApproveTooltip")
              }),
              children: (0, jK.jsxs)(aK.k, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  hK(!0)
                },
                disabled: IK,
                children: [(0, jK.jsx)(WK.b, {
                  name: "check"
                }), " ", vK("studio:approvalApprove")]
              })
            }), !1 !== uK.manualOverride && (0, jK.jsx)(QK.d, {
              tooltipInner: (0, jK.jsx)("div", {
                children: vK("studio:approvalDenyTooltip")
              }),
              children: (0, jK.jsxs)(aK.R, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  hK(!1)
                },
                disabled: IK,
                children: [(0, jK.jsx)(WK.b, {
                  name: "xmark"
                }), " ", vK("studio:approvalDeny")]
              })
            }), null !== uK.manualOverride && (0, jK.jsx)(QK.d, {
              tooltipInner: (0, jK.jsx)("div", {
                children: vK("studio:approvalClearOverrideTooltip")
              }),
              children: (0, jK.jsxs)(aK.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  hK(null)
                },
                disabled: IK,
                children: [(0, jK.jsx)(WK.b, {
                  name: "arrows-rotate"
                }), " ", vK("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  10429: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      g: () => XK
    });
    var pK = iK(146),
      aK = iK(1496);
    const AK = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function XK() {
      const {
        t: KK,
        selectedLanguage: wK
      } = (0, aK.C)();
      return {
        statusText: wK => KK(AK[wK]),
        rowText: iK => {
          const AK = (KK, iK) => (0, pK.T)((0, aK.m)(wK.code, KK), 0, iK),
            XK = (wK, iK) => null === iK ? wK : KK("studio:approvalWithMinDays", {
              value: wK,
              days: iK
            }),
            VK = wK => {
              let {
                state: iK,
                sinceMs: aK,
                minDays: VK
              } = wK;
              switch (iK) {
                case "none":
                  return KK("studio:approvalNoBanOrMute");
                case "ended":
                  return XK(AK("studio:approvalSinceUnbannedLabel", aK), VK);
                case "running":
                  return XK(KK("studio:approvalBannedOrMutedNow", {
                    time: (0, pK.W)(-aK)
                  }), VK);
                case "permanent":
                  return KK("studio:approvalPermanentlyBannedOrMuted")
              }
            };
          switch (iK.kind) {
            case "ownerAccountAge": {
              const wK = iK.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: KK("studio:approvalAccountAgeLabel"),
                value: XK(KK(wK, {
                  age: AK(wK, iK.accountAgeMs)
                }), iK.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: KK("studio:approvalSinceUnbannedLabel"), value: VK(iK)
              };
            case "reportHold": {
              const {
                detail: wK
              } = iK;
              if (null === wK) return {
                label: KK("studio:approvalUnderInvestigation"),
                value: null
              };
              const pK = wK.weightedReporters.toFixed(1),
                aK = wK.threshold.toFixed(1),
                XK = KK("studio:approvalReportHoldLabel", {
                  hours: wK.windowHours
                });
              if (null === wK.heldUntil) return {
                label: XK,
                value: KK("studio:approvalReportHoldValue", {
                  weightedReporters: pK,
                  threshold: aK
                })
              };
              const VK = "studio:approvalReportHoldValueHeld";
              return {
                label: XK,
                value: KK(VK, {
                  weightedReporters: pK,
                  threshold: aK,
                  time: AK(VK, wK.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function VK(KK) {
      return null === KK.manualOverride && KK.rows.some((KK => "reportHold" === KK.kind && !KK.passed))
    }
  },
  13950: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => RK,
      f: () => cK
    });
    var pK = iK(414),
      aK = iK(866),
      AK = iK(140),
      XK = iK(1309),
      VK = iK(710),
      rK = iK(2742),
      QK = iK(3271),
      WK = iK(2018),
      UK = iK(1854),
      vK = iK(1403),
      sK = iK(13942),
      jK = iK(2029),
      tK = iK(2060);

    function RK(KK, wK) {
      const iK = !0 === wK.debugResult.gameRefused,
        AK = iK || wK.code === pK.m.REQUEST_TO_MATCHMAKING ? (0, sK.o)(wK.message) : null;
      if (null !== AK) return qK(KK, KK((0, sK.u)(AK)), KK(sK.r[AK])), !0;
      if (iK) return async function(KK) {
        const {
          gameNameWithVariation: wK,
          lobbyName: iK,
          shownLobbyName: pK
        } = rK.gameBridge.latest("connectedGame"), aK = "classic" === wK && (0, VK.w)(iK) ? pK : await (0, QK.i)(KK, wK, iK);
        return "" !== aK ? KK("general:cantJoinGame", {
          game: aK
        }) : KK("general:cantJoinThisGame")
      }(KK).then((iK => {
        qK(KK, iK, wK.message)
      })), !0;
      const {
        joinFailure: XK
      } = wK.debugResult, WK = "refused" === (null === XK || void 0 === XK ? void 0 : XK.at) ? XK.code : null;
      return WK === aK.e.reviewLobbyEmpty.code ? (qK(KK, KK("general:cantJoinThisGame"), aK.e.reviewLobbyEmpty.text), !0) : WK === aK.e.schematicNotPublished.code ? (async function(KK, wK) {
        const iK = PK(),
          pK = await YK(iK);
        if (null === pK || pK.gamePublished || !await async function(KK) {
            const wK = await vK.userContextManager.getCurrentUserContext();
            return !wK.playerHasRank("developer") || wK.getPlayerName() === KK.owner.name
          }(pK)) return void qK(KK, KK("general:cantJoinThisGame"), wK);
        await uK(KK, "rocket-launch", KK("studio:gameNotPublishedTitle", {
          game: pK.name
        }), KK("studio:publishInStudio"), iK)
      }(KK, wK.message), !0) : (WK === aK.e.schematicBanned.code || WK === aK.e.customGameTakenDown.code) && (YK(PK()).then((wK => {
        cK(KK, wK)
      })), !0)
    }

    function cK(KK, wK) {
      !0 !== (null === wK || void 0 === wK ? void 0 : wK.takenDown) ? qK(KK, KK("general:cantJoinThisGame"), aK.e.customGameTakenDown.text) : uK(KK, "lock", KK("studio:gameTakenDownTitle", {
        game: wK.name
      }), KK("studio:viewInStudio"), wK.schematicId)
    }

    function PK() {
      return (0, AK.w)(rK.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function uK(KK, wK, iK, pK, aK) {
      !0 === await UK.NotificationProvider.showPromptPopup({
        icon: wK,
        title: iK,
        confirmText: pK,
        cancelText: KK("general:cancel")
      }).getResult() && (0, jK.navigatePreserveSearch)((0, tK.u)((0, XK.c)(aK), "manage"))
    }
    async function YK(KK) {
      try {
        return await WK.e.getGame(await vK.userContextManager.getCurrentUserContext(), KK, !0)
      } catch (wK) {
        return (0, WK.f)(wK) || console.error(`Failed to get game ${KK}`, wK), null
      }
    }

    function qK(KK, wK, iK) {
      UK.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: wK,
        subtitle: iK,
        confirmText: KK("general:ok"),
        cancelText: ""
      })
    }
  },
  8677: (KK, wK, iK) => {
    function pK(KK) {
      return `#${[0,1,2].map((wK=>Math.round(Math.min(255,Math.max(0,KK[wK]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function aK(KK) {
      return [parseInt(KK.slice(1, 3), 16), parseInt(KK.slice(3, 5), 16), parseInt(KK.slice(5, 7), 16)]
    }
    iK.d(wK, {
      c: () => aK,
      f: () => pK
    })
  },
  13942: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      g: () => rK,
      i: () => XK,
      m: () => WK,
      o: () => UK,
      r: () => sK,
      u: () => vK
    });
    var pK = iK(866),
      aK = iK(8773);

    function AK(KK) {
      return XK(KK) === pK.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function XK(KK) {
      return "object" === typeof KK && null !== KK ? KK.code : void 0
    }
    const VK = new Set([pK.e.failedConnectionArgs.code, pK.e.failedConnectionArgs2.code, pK.e.failedConnectionArgs4.code, pK.e.failedConnectionArgs5.code]);

    function rK(KK) {
      return "refused" === (null === KK || void 0 === KK ? void 0 : KK.at) && VK.has(KK.code)
    }
    let QK = 0;

    function WK() {
      return QK++, 1 === QK ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function UK(KK) {
      var wK;
      return null !== (wK = Object.keys(aK.d).find((wK => aK.d[wK] === KK))) && void 0 !== wK ? wK : null
    }

    function vK(KK) {
      return "notWhitelisted" === KK ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const sK = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  14166: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK
    });
    let pK = null,
      aK = null;

    function AK() {
      return pK ??= Promise.all([iK.e(312), iK.e(1)]).then((() => iK(44964))).then((KK => (aK = KK, KK)), (KK => {
        throw pK = null, KK
      })), pK
    }
  },
  14206: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => pK
    });
    const pK = "skyblockSkills",
      aK = "skills_test_gym"
  },
  8773: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => jK,
      E: () => tK,
      I: () => AK,
      L: () => VK,
      P: () => QK,
      d: () => XK,
      g: () => aK,
      i: () => UK,
      m: () => vK,
      q: () => RK,
      s: () => rK,
      t: () => pK,
      x: () => sK
    });
    const pK = ["public", "unlisted", "private"],
      aK = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      AK = 20,
      XK = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      VK = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rK = ["default", "customSchematic"],
      QK = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      WK = ["survival", "peaceful", "creative"],
      UK = ["default", "flat", "twoDimensions", "skyGrid"],
      vK = ["dayNight", "fallDamage", "survivalGuns"],
      sK = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function jK(KK) {
      return WK.includes(KK)
    }

    function tK(KK) {
      return UK.includes(KK)
    }
    const RK = ["global", "perLobby", "none"]
  },
  14172: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  14179: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  14188: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  10278: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10282: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10286: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  14196: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  14204: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);