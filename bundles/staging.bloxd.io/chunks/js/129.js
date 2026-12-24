export const id = 129;
export const ids = [129];
export const modules = {
  13617: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => si
    });
    var ei = Ui(1557),
      Ri = Ui(1313),
      Wi = Ui(1320),
      mi = Ui.n(Wi),
      li = Ui(80),
      Gi = Ui(1996),
      Ii = Ui(5259),
      vi = Ui(1470),
      Si = Ui(4056),
      Pi = Ui(1956),
      Di = Ui(5191),
      Zi = Ui(4933),
      Xi = Ui(5328),
      Qi = Ui(1397),
      zi = Ui(1366);
    const Yi = 15e3,
      di = 2500;

    function si(ii) {
      var ui;
      let {
        eventName: Ui,
        inPlace: Wi = !1,
        children: si
      } = ii;
      const {
        t: ti
      } = (0, vi.H)(), Ti = Ri.e[Ui], [qi, gi] = (0, li.useState)((() => Date.now() >= Ti.endsAt.getTime())), [ri, ki] = (0, li.useState)("overall"), ji = function(ii, ui) {
        const {
          userContext: Ui,
          isUserContextUpdating: ei
        } = (0, Qi.d)(), Ri = `${ii}:${ui}`, [Wi, mi] = (0, li.useState)({
          requestKey: Ri,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, li.useEffect)((() => {
          if (ei) return;
          let Wi, li = !1;
          const Ii = async () => {
            if ("visible" === document.visibilityState) try {
              const ei = await Gi.d.getGameEventLeaderboard(Ui, {
                event: ii,
                scope: ui
              });
              li || mi({
                requestKey: Ri,
                leaderboard: {
                  status: "loaded",
                  leaderboard: ei
                }
              })
            } catch {
              li || mi((ii => ii.requestKey === Ri && "loaded" === ii.leaderboard.status ? ii : {
                requestKey: Ri,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            li || (Wi = setTimeout(Ii, Yi))
          };
          return Ii(), () => {
            li = !0, clearTimeout(Wi)
          }
        }), [ii, ui, Ri, Ui, ei]), Wi.requestKey === Ri ? Wi.leaderboard : {
          status: "loading"
        }
      }(Ui, ri), ni = function(ii) {
        const ui = (0, li.useRef)(null),
          Ui = (0, li.useRef)(0),
          ei = (0, li.useRef)(),
          [Ri, Wi] = (0, li.useState)({});
        return (0, li.useEffect)((() => {
          const Ri = null === ii || void 0 === ii ? void 0 : ii.entries;
          if (!Ri) return;
          const mi = new Map(Ri.map((ii => [ii.player.name, ii.value]))),
            li = ui.current;
          if (ui.current = mi, null === li) return;
          const Gi = {};
          for (const [ii, ui] of mi) {
            const ei = li.get(ii);
            void 0 !== ei && ui > ei && (Gi[ii] = {
              amount: ui - ei,
              key: Ui.current++
            })
          }
          0 !== Object.keys(Gi).length && (Wi(Gi), clearTimeout(ei.current), ei.current = setTimeout((() => {
            Wi({})
          }), di))
        }), [ii]), (0, li.useEffect)((() => () => {
          clearTimeout(ei.current)
        }), []), Ri
      }("loaded" === ji.status ? ji.leaderboard : null), Vi = function(ii) {
        const [ui, Ui] = (0, li.useState)(null), ei = "loaded" === ii.status ? ii.leaderboard.goalProgress : void 0;
        return (0, li.useEffect)((() => {
          ei && Ui(ei)
        }), [ei]), ui
      }(ji), Hi = Si.f[`profileEffect_${Ti.prizePack}`], Ei = Hi ? null : (0, Ii.c)(Ti.prizePack);
      if (qi) return null;
      const fi = "loaded" === ji.status ? ji.leaderboard : null,
        Ni = null !== (ui = null === fi || void 0 === fi ? void 0 : fi.entries) && void 0 !== ui ? ui : null,
        yi = null !== fi && void 0 !== fi && fi.own && null !== Ni && !Ni.some((ii => ii.isOwn)) ? fi.own : null;
      return (0, zi.jsx)("section", {
        className: mi()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: Wi
        }),
        children: (0, zi.jsxs)(ei.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, zi.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, zi.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, zi.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, zi.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), ti("gameEvents:live")]
              }), (0, zi.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [ti("gameEvents:endsIn"), (0, zi.jsx)(Zi.d, {
                  toTime: Ti.endsAt,
                  onReachEndOfCountdown: () => {
                    gi(!0)
                  }
                })]
              })]
            }), (0, zi.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: ti(Ti.titleKey)
            }), Ti.descriptionKey && (0, zi.jsx)("p", {
              className: "GameEventPanelDescription",
              children: ti(Ti.descriptionKey)
            }), (0, zi.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, zi.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Hi || Ei) && (0, zi.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Hi && (0, zi.jsx)(Hi, {}), Ei && (0, zi.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Ei,
                    alt: ""
                  })]
                }), (0, zi.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, zi.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: ti("gameEvents:prize")
                  }), (0, zi.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: ti(Ti.prizeNameKey)
                  })]
                })]
              }), (0, zi.jsx)(Oi, {
                event: Ti,
                progress: Vi
              })]
            })]
          }), (0, zi.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, zi.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, zi.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: ti(Ti.leaderboard.titleKey)
              }), (0, zi.jsx)(Xi.e, {
                ariaLabel: ti("gameEvents:leaderboardScope"),
                options: Ri.c.map((ii => ({
                  value: ii,
                  label: ti(`gameEvents:${ii}Scope`)
                }))),
                value: ri,
                onChange: ki
              })]
            }), "loading" === ji.status && (0, zi.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, zi.jsx)(Pi.e, {})
            }), ("unavailable" === ji.status || "loaded" === ji.status && null === Ni) && (0, zi.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: ti("gameEvents:leaderboardUnavailable")
            }), null !== Ni && 0 === Ni.length && (0, zi.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: ti("friends" === ri ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Ni && Ni.length > 0 && (0, zi.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Ni.map((ii => {
                const ui = ni[ii.player.name];
                return (0, zi.jsxs)("li", {
                  className: mi()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ii.isOwn,
                    GameEventPanelRowTop: ii.rank <= 3
                  }),
                  children: [(0, zi.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ii.rank]
                  }), (0, zi.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, zi.jsx)(Di.h, {
                      playerSocialPreview: {
                        ...ii.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== ui && (0, zi.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", ui.amount.toLocaleString()]
                  }, ui.key), (0, zi.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ii.value.toLocaleString()
                  })]
                }, ii.player.name)
              }))
            }), yi && (0, zi.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, zi.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", yi.rank.toLocaleString()]
              }), (0, zi.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: ti("gameEvents:yourPlace")
              }), (0, zi.jsx)("span", {
                className: "GameEventPanelScore",
                children: yi.value.toLocaleString()
              })]
            })]
          }), si]
        })
      })
    }

    function Oi(ii) {
      let {
        event: ui,
        progress: Ui
      } = ii;
      const {
        t: ei
      } = (0, vi.H)(), Ri = null !== Ui && ui.prizeGoals.some(((ii, ui) => Ui[ui] >= ii.target));
      let Wi = 1 === ui.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Ri && (Wi = "gameEvents:prizeEarned"), (0, zi.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, zi.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: ei(Wi)
        }), (0, zi.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: ui.prizeGoals.map(((ii, ui) => {
            const Ri = null === Ui ? null : Math.min(Ui[ui], ii.target);
            return (0, zi.jsxs)(li.Fragment, {
              children: [ui > 0 && (0, zi.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: ei("gameEvents:goalsOr")
              }), (0, zi.jsxs)("div", {
                className: mi()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Ri === ii.target
                }),
                children: [(0, zi.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: ei(ii.labelKey)
                }), (0, zi.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, zi.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Ri && void 0 !== Ri ? Ri : 0) / ii.target * 100 + "%"
                    }
                  }), null !== Ri && (0, zi.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Ri.toLocaleString(), " / ", ii.target.toLocaleString()]
                  })]
                })]
              })]
            }, ii.board)
          }))
        })]
      })
    }
  },
  13609: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => kU
    });
    var ei = Ui(1557),
      Ri = Ui(476),
      Wi = Ui(5526),
      mi = Ui(5444),
      li = Ui(5547),
      Gi = Ui(6831),
      Ii = Ui(1470),
      vi = Ui(45),
      Si = Ui(2365),
      Pi = Ui(1815),
      Di = Ui(1939),
      Zi = Ui(1320),
      Xi = Ui.n(Zi),
      Qi = Ui(2304),
      zi = Ui(80),
      Yi = Ui(96),
      di = Ui(3120),
      si = Ui(138),
      Oi = Ui(2145),
      ti = Ui(1397),
      Ti = Ui(6445),
      qi = Ui(7315),
      gi = Ui(4933),
      ri = Ui(2579),
      ki = Ui(6809),
      ji = Ui(13617),
      ni = Ui(2046),
      Vi = Ui(2114),
      Hi = Ui(1300),
      Ei = Ui(1153),
      fi = Ui(1214),
      Ni = Ui(6801),
      yi = Ui(1366);

    function Ki(ii) {
      let {
        gameNameWithVariation: ui
      } = ii;
      const Ui = (0, ni.F)(ui),
        [ei, Ri] = (0, zi.useState)(null);
      if ((0, zi.useEffect)((() => {
          if (!Ui) return;
          let ii = !0;
          return Promise.all([(0, Vi.g)(Ui), (0, Ei.e)()]).then((ui => {
            let [Ui] = ui;
            ii && Ri(Ui)
          })).catch((ii => {
            console.error(`Failed to load the page copy for ${Ui.name}`, ii)
          })), () => {
            ii = !1
          }
        }), [Ui]), !Ui || !ei || ei.name !== Ui.name) return null;
      const Wi = (0, Vi.e)(ei),
        mi = new Set((0, Hi.b)((0, fi.o)()).map((ii => (0, ni.y)(ii)))),
        li = ei.similarGames.filter((ii => mi.has((0, ni.y)(ii))));
      return (0, yi.jsx)("div", {
        className: "GamePageContent",
        children: (0, yi.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, yi.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, yi.jsx)("h2", {
              children: Wi.whatIs
            }), ei.whatIs.map((ii => (0, yi.jsx)("p", {
              children: ii
            }, ii)))]
          }), (0, yi.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, yi.jsx)("h2", {
              children: Wi.howToPlay
            }), ei.howToPlay.map((ii => (0, yi.jsx)("p", {
              children: ii
            }, ii)))]
          }), (0, yi.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, yi.jsx)("h2", {
              children: Wi.features
            }), (0, yi.jsx)("ul", {
              children: ei.features.map((ii => (0, yi.jsx)("li", {
                children: ii
              }, ii)))
            })]
          }), (0, yi.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, yi.jsx)("h2", {
              children: Wi.tips
            }), (0, yi.jsx)("ul", {
              children: ei.tips.map((ii => (0, yi.jsx)("li", {
                children: ii
              }, ii)))
            })]
          }), (0, yi.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, yi.jsx)("h2", {
              children: Wi.faq
            }), ei.faq.map((ii => {
              let {
                question: ui,
                answer: Ui
              } = ii;
              return (0, yi.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, yi.jsx)("h3", {
                  children: ui
                }), (0, yi.jsx)("p", {
                  children: Ui
                })]
              }, ui)
            }))]
          }), li.length > 0 && (0, yi.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, yi.jsx)("h2", {
              children: Wi.similarGames
            }), (0, yi.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: li.map((ii => (0, yi.jsx)("li", {
                children: (0, yi.jsx)(Ni.g, {
                  source: {
                    type: "game",
                    gameNameWithVariation: ii
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, ii)))
            })]
          })]
        })
      })
    }
    const ci = 3,
      oi = [{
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
      Fi = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function xi() {
      const ii = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oi].sort(((ii, ui) => ii.mmr - ui.mmr)),
        ui = [];
      for (let Wi = 0; Wi < ii.length; Wi++) {
        var Ui, ei, Ri;
        const mi = null !== (Ui = ii[Wi].divisions) && void 0 !== Ui ? Ui : 1,
          li = ii[Wi].mmr,
          Gi = null !== (ei = null === (Ri = ii[Wi + 1]) || void 0 === Ri ? void 0 : Ri.mmr) && void 0 !== ei ? ei : 1 / 0;
        for (let Ui = 0; Ui < mi; Ui++) ui.push({
          name: 1 === mi ? ii[Wi].name : `${ii[Wi].name} ${Fi[Ui]}`,
          shorthand: 1 === mi ? "" : Fi[Ui],
          color: ii[Wi].color,
          icon: ii[Wi].icon,
          min: 1 === mi ? li : Math.round(li + (Gi - li) * Ui / mi),
          max: 1 === mi ? Gi : Math.round(li + (Gi - li) * (Ui + 1) / mi)
        })
      }
      return ui
    }

    function ai() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xi();
      const ui = [];
      for (const Ui of ii) {
        const ii = "" === Ui.shorthand ? Ui.name : Ui.name.slice(0, -(Ui.shorthand.length + 1)),
          ei = ui[ui.length - 1];
        (null === ei || void 0 === ei ? void 0 : ei.name) === ii ? ei.tiers.push(Ui) : ui.push({
          name: ii,
          tiers: [Ui]
        })
      }
      return ui.map((ii => {
        let {
          name: ui,
          tiers: Ui
        } = ii;
        const {
          color: ei,
          icon: Ri,
          min: Wi
        } = Ui[0];
        return {
          name: ui,
          color: ei,
          icon: Ri,
          min: Wi,
          max: Ui[Ui.length - 1].max,
          divisions: Ui.length > 1 ? Ui : []
        }
      }))
    }
    var Ai = Ui(171);
    xi();
    const Mi = "bedwars",
      bi = ["4v4", "1v1"];
    var Ji = Ui(1478),
      wi = Ui(1399);
    var Bi = Ui(2298),
      Li = Ui(1845),
      Ci = Ui(10417),
      iu = Ui(13623),
      uu = Ui(7599),
      Uu = Ui(7619),
      eu = Ui(7626),
      Ru = Ui(13626),
      Wu = Ui(13635),
      mu = Ui(13641),
      lu = Ui(9742),
      Gu = Ui(9748),
      Iu = Ui(9755),
      vu = Ui(13644);
    const Su = {
        "Wood Sword": Ui(13647),
        "Iron Bar": Iu,
        "Gold Bar": Gu,
        Diamond: lu,
        Moonstone: vu,
        "Magma Golem Head": mu,
        "Draugr Knight Head": Wu
      },
      Pu = {
        Dirt: {
          top: uu,
          left: uu,
          right: uu,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: eu,
          left: Uu,
          right: Uu,
          itemType: "CubeBlock"
        },
        Stone: {
          top: Ru,
          left: Ru,
          right: Ru,
          itemType: "CubeBlock"
        }
      },
      Du = 96,
      Zu = 5,
      Xu = new Map;
    const Qu = oi[oi.length - 1].name;

    function zu(ii) {
      let {
        icon: ui
      } = ii;
      return Object.hasOwn(Pu, ui) ? (0, yi.jsx)(Yu, {
        icon: ui
      }, ui) : (0, yi.jsx)(du, {
        url: Su[ui]
      })
    }

    function Yu(ii) {
      let {
        icon: ui
      } = ii;
      const [Ui, ei] = (0, zi.useState)(null), [Ri, Wi] = (0, zi.useState)(!1);
      return (0, zi.useEffect)((() => {
        let ii = !0;
        return function(ii) {
          let ui = Xu.get(ii);
          return void 0 === ui && (ui = (0, iu.d)().then((ui => {
            let {
              drawBlockIcon: Ui
            } = ui;
            return Ui(ii, Du, Zu, (() => Pu[ii]))
          })).then((ii => ii.toDataURL())), Xu.set(ii, ui), ui.catch((() => {
            Xu.delete(ii)
          }))), ui
        }(ui).then((ui => {
          ii && ei(ui)
        }), (Ui => {
          console.error(`Failed to draw the ranked tier icon ${ui}`, Ui), ii && Wi(!0)
        })), () => {
          ii = !1
        }
      }), [ui]), (0, yi.jsx)(du, {
        url: null !== Ui && void 0 !== Ui ? Ui : Ri ? Pu[ui].left : void 0,
        smooth: null !== Ui
      })
    }

    function du(ii) {
      let {
        url: ui,
        smooth: Ui = !1
      } = ii;
      return (0, yi.jsx)("span", {
        className: Xi()("RankedTierIcon", {
          RankedTierIconSmooth: Ui
        }),
        style: void 0 === ui ? void 0 : {
          backgroundImage: `url("${ui}")`
        },
        "aria-hidden": "true"
      })
    }

    function su(ii) {
      let {
        name: ui,
        color: Ui
      } = ii;
      const ei = ui === Qu;
      return (0, yi.jsx)("span", {
        className: Xi()("RankedTierName", {
          RankedTierNameTop: ei
        }),
        style: ei ? void 0 : {
          color: (0, Ci.f)(Ui)
        },
        children: ui
      })
    }
    var Ou = Ui(1803),
      tu = Ui(1590);

    function Tu(ii) {
      let {
        min: ui,
        max: Ui
      } = ii;
      return Ui === 1 / 0 ? `${ui}+` : `${ui}\u2013${Ui-1}`
    }

    function qu() {
      const {
        t: ii
      } = (0, Ii.H)();
      return (0, yi.jsxs)(yi.Fragment, {
        children: [(0, yi.jsx)(tu.c, {
          children: ii("homePage:rankGuide")
        }), (0, yi.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, yi.jsxs)("table", {
            className: "RankGuide",
            children: [(0, yi.jsx)("thead", {
              children: (0, yi.jsxs)("tr", {
                children: [(0, yi.jsx)("th", {
                  scope: "col",
                  children: ii("homePage:rankGuideRank")
                }), (0, yi.jsx)("th", {
                  scope: "col",
                  children: ii("homePage:rankGuideMmr")
                })]
              })
            }), (0, yi.jsx)("tbody", {
              children: ai().reverse().map((ii => (0, yi.jsxs)("tr", {
                children: [(0, yi.jsx)("th", {
                  scope: "row",
                  children: (0, yi.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, yi.jsx)(zu, {
                      icon: ii.icon
                    }), (0, yi.jsx)(su, {
                      name: ii.name,
                      color: ii.color
                    })]
                  })
                }), (0, yi.jsxs)("td", {
                  children: [(0, yi.jsx)("div", {
                    className: "RankGuideRange",
                    children: Tu(ii)
                  }), ii.divisions.length > 0 && (0, yi.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: ii.divisions.map((ii => {
                      let {
                        shorthand: ui,
                        min: Ui
                      } = ii;
                      return (0, yi.jsxs)("span", {
                        children: [ui, " ", Ui]
                      }, ui)
                    }))
                  })]
                })]
              }, ii.name)))
            })]
          })
        })]
      })
    }
    let hu = !1;

    function gu() {
      if (hu) return;
      hu = !0;
      Ou.NotificationProvider.showCustomPopup({
        body: (0, yi.jsx)(qu, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        hu = !1
      }))
    }
    const ru = xi();

    function ku(ii) {
      return `rankedStandingLines:${ii}`
    }

    function ju(ii, ui) {
      try {
        localStorage.setItem(ku(ii), String(ui))
      } catch {}
    }

    function nu(ii) {
      var ui;
      let {
        standing: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), Ri = ru.find((ii => {
        let {
          name: ui
        } = ii;
        return ui === Ui.tierName
      }));
      return (0, yi.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, yi.jsx)(Li.e, {
          name: "pc" === Ui.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, yi.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === Ui.inputClass ? ei("homePage:rankedOnPc") : ei("homePage:rankedOnPhone")
        }), Ri && (0, yi.jsx)(zu, {
          icon: Ri.icon
        }), null !== Ui.tierName && null !== Ui.tierColor ? (0, yi.jsx)(su, {
          name: Ui.tierName,
          color: Ui.tierColor
        }) : (0, yi.jsx)("span", {
          children: ei("homePage:rankedUnranked")
        }), (0, yi.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (ui = Ui.mmr) && void 0 !== ui ? ui : `${Math.min(Ui.gamesPlayed,ci)}/${ci}`
        })]
      })
    }

    function Vu(ii) {
      let {
        gameNameWithVariation: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), {
        userContext: ei,
        isUserContextUpdating: Ri
      } = (0, ti.d)(), Wi = (0, Ai.Fb)(ui), mi = (0, Ai.Lb)(ui) === Mi && function(ii) {
        return bi.includes(ii)
      }(Wi), [li, Gi] = (0, zi.useState)(null), vi = `${ei.getPlayerName()}|${ui}`;
      (0, zi.useEffect)((() => {
        let ii = !0;
        return mi && !Ri && async function(ii, ui) {
          try {
            const Ui = await (0, wi.postJsonWithMetricsCookiesAndJsonResponse)(`${Ji.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: ui
            }, {
              retries: 1
            }, ii.getMetricsCookies());
            return Array.isArray(null === Ui || void 0 === Ui ? void 0 : Ui.standings) ? Ui.standings : null
          } catch (Ui) {
            return console.error("Failed to fetch ranked standing:", Ui), null
          }
        }(ei, Wi).then((Ui => {
          ii && (Gi({
            key: vi,
            standings: Ui
          }), 0 === (null === Ui || void 0 === Ui ? void 0 : Ui.length) && ju(ui, 0))
        })), () => {
          ii = !1
        }
      }), [mi, Ri, ei, Wi, vi, ui]);
      const Si = (null === li || void 0 === li ? void 0 : li.key) === vi ? li.standings : null,
        Pi = (0, zi.useRef)(null);
      if ((0, zi.useLayoutEffect)((() => {
          Pi.current && ju(ui, function(ii) {
            const [ui, Ui] = ii.querySelectorAll(".RankedStanding");
            return void 0 !== Ui && Ui.offsetTop > ui.offsetTop ? 2 : 1
          }(Pi.current))
        }), [Si, ui]), !mi) return null;
      if (null === Si) {
        const ii = function(ii) {
          try {
            const ui = Number(localStorage.getItem(ku(ii)));
            return Number.isInteger(ui) && ui >= 0 && ui <= 2 ? ui : 0
          } catch {
            return 0
          }
        }(ui);
        return 0 === ii ? null : (0, yi.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": ii
          }
        })
      }
      return 0 === Si.length ? null : (0, yi.jsxs)("button", {
        ref: Pi,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: (0, Bi.d)(gu),
        children: [(0, yi.jsx)("span", {
          className: "RankedStandingsLabel",
          children: Ui("homePage:rankGuide")
        }), Si.map((ii => (0, yi.jsx)(nu, {
          standing: ii
        }, ii.inputClass)))]
      })
    }
    var Hu = Ui(1956),
      Eu = Ui(121),
      fu = Ui(1996),
      Nu = Ui(7470),
      yu = Ui(2244),
      Ku = Ui(2020),
      cu = Ui(2013),
      ou = Ui(2140),
      Fu = Ui(1338),
      xu = Ui(3087),
      au = Ui(5191),
      Au = Ui(778),
      Mu = Ui(162),
      bu = Ui(1294),
      Ju = Ui(2038),
      wu = Ui(1187),
      Bu = Ui(1185),
      pu = Ui(22),
      Lu = Ui(4753),
      Cu = Ui(1292),
      iU = Ui(143),
      uU = Ui(4733),
      UU = Ui(764),
      eU = Ui(9879),
      RU = Ui(3028);

    function WU(ii) {
      let {
        preview: ui,
        isBroken: Ui
      } = ii;
      const ei = null === ui ? null : (0, mi.c)(ui, "small"),
        Ri = (0, Wi.f)(null !== ei && void 0 !== ei ? ei : mi.l);
      return null === ui ? (0, yi.jsx)("div", {
        className: Xi()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Ui
        }),
        children: (0, yi.jsx)(Li.e, {
          name: Ui ? "triangle-exclamation" : "star"
        })
      }) : (0, yi.jsx)("div", {
        className: Xi()("FeaturedGamesPopupSlotThumbnail", Gi.j),
        style: (0, Gi.g)(Ri),
        role: "img",
        "aria-label": ui.name,
        children: (0, yi.jsx)(Gi.d, {
          image: Ri
        })
      })
    }

    function mU(ii) {
      let {
        schematicId: ui,
        gameName: Ui
      } = ii;
      const {
        userContext: ei
      } = (0, ti.d)(), Wi = (0, RU.d)(), [mi, li] = (0, zi.useState)(null), [Gi, Ii] = (0, zi.useState)(null), [vi, Si] = (0, zi.useState)(!1), Pi = (0, zi.useCallback)((() => {
        Ii(null), fu.d.getFeaturedGames(ei).then((ii => {
          Wi.current && li(ii.slots)
        })).catch((ii => {
          console.error("Failed to get featured games", ii), Wi.current && Ii("Failed to load featured games")
        }))
      }), [ei, Wi]);
      (0, zi.useEffect)((() => {
        Pi()
      }), [Pi]);
      const Zi = (ii, ui) => {
        vi || (Si(!0), fu.d.setFeaturedGame(ei, ii, ui).then((() => {
          Wi.current && Pi()
        })).catch((ii => {
          console.error("Failed to set featured game", ii), Wi.current && Ii("Failed to update the featured slot")
        })).finally((() => {
          Wi.current && Si(!1)
        })))
      };
      return (0, yi.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, yi.jsx)(tu.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !mi && !Gi && (0, yi.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, yi.jsx)(Hu.e, {})
        }), Gi && (0, yi.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Gi
        }), mi && (0, yi.jsxs)(yi.Fragment, {
          children: [(0, yi.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: mi.map((ii => {
              const Ui = ii.schematicId === ui,
                ei = null === ii.schematicId,
                {
                  categoryGroup: Wi
                } = Ri.db[ii.slotId];
              return (0, yi.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, yi.jsx)(WU, {
                  preview: ii.preview,
                  isBroken: !ei
                }), (0, yi.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, yi.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Ri.Kb)(Wi), " \xb7 position", " ", (0, Ri.eb)(ii.slotId, Ri.yc) + 1, " of", " ", (0, Ri.uc)(Wi, Ri.yc)]
                  }), ei && (0, yi.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !ei && null !== ii.preview && (0, yi.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ii.preview.name
                  }), !ei && null === ii.preview && (0, yi.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, yi.jsx)(Li.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, yi.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [ei && (0, yi.jsxs)(Di.p, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Zi(ii.slotId, ui)
                    },
                    disabled: vi,
                    children: [(0, yi.jsx)(Li.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !ei && !Ui && (0, yi.jsxs)(Di.U, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Zi(ii.slotId, ui)
                    },
                    disabled: vi,
                    children: [(0, yi.jsx)(Li.e, {
                      name: "star"
                    }), " Replace"]
                  }), !ei && (0, yi.jsxs)(Di.N, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Zi(ii.slotId, null)
                    },
                    disabled: vi,
                    children: [(0, yi.jsx)(Li.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ii.slotId)
            }))
          }), (0, yi.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var lU = Ui(7569),
      GU = Ui(7347);
    const IU = 8,
      vU = 12;

    function SU(ii) {
      let {
        customLobbies: ui,
        favouriteLobbies: Ui,
        toggleLikeLobby: ei,
        showReport: Ri
      } = ii;
      const [Wi, mi] = (0, zi.useState)(IU);
      return (0, zi.useEffect)((() => {
        if (Wi >= ui.length) return;
        let ii = !0;
        return (0, Ei.e)().then((() => {
          ii && mi(Wi + vU)
        })), () => {
          ii = !1
        }
      }), [Wi, ui.length]), (0, yi.jsx)(yi.Fragment, {
        children: ui.slice(0, Wi).map((ii => (0, yi.jsx)(GU.e, {
          customLobby: ii,
          favouriteLobbies: Ui,
          toggleLikeLobby: ei,
          showReport: Ri
        }, ii.name)))
      })
    }
    var PU = Ui(7350),
      DU = Ui(7375),
      ZU = Ui(7327),
      XU = Ui(2168),
      QU = Ui(7513),
      zU = Ui(3111),
      YU = Ui(1272),
      dU = Ui(2199);
    var sU = Ui(13436);
    var OU = Ui(147);
    const tU = {
      skyblock: [Ui(13656).b]
    };
    var TU = Ui(458);
    const qU = {
      listedVariations: null,
      backgroundImage: mi.l,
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

    function hU(ii, ui) {
      const Ui = iU.j[ii.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, mi.c)(ii, "large"),
        badges: (0, Si.filterBadges)(null === Ui || void 0 === Ui ? void 0 : Ui.badges),
        category: ii.gameCategory,
        title: void 0 !== (null === Ui || void 0 === Ui ? void 0 : Ui.title) ? ui(Ui.title) : ii.name,
        variationTitle: null,
        description: void 0 !== (null === Ui || void 0 === Ui ? void 0 : Ui.description) ? ui(Ui.description) : ii.description,
        ownerSocialPreviewWithoutLocation: "owner" in ii ? ii.owner : null,
        ccu: ii.ccu,
        favourites: ii.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in ii ? ii.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function gU(ii) {
      var ui, Ui, ei;
      return null !== (ui = null !== (Ui = (0, OU.n)() ? function(ii) {
        for (const [ui, Ui] of Object.entries(tU)) {
          const ei = [ui, ...Ui.map((ii => (0, Ai.Hb)(ui, ii)))];
          if (ei.includes(ii)) return ei
        }
        return null
      }(ii) : null) && void 0 !== Ui ? Ui : null === (ei = iU.d[ii]) || void 0 === ei ? void 0 : ei.listedVariations) && void 0 !== ui ? ui : null
    }
    const rU = (0, uU.d)() ? (0, zi.lazy)((() => Promise.all([Ui.e(315), Ui.e(309), Ui.e(313), Ui.e(317), Ui.e(295)]).then((() => Ui(44344))))) : null;

    function kU() {
      const {
        gameNameWithVariation: ii
      } = (0, Ku.C)();
      if ((0, zi.useEffect)(XU.p, []), ii && (0, Au.t)(ii)) return (0, yi.jsx)(jU, {
        urlId: ii
      }, ii);
      const ui = ii && (0, Mu.j)(ii) ? ii : "firstParty";
      return (0, yi.jsx)(VU, {}, ui)
    }

    function jU(ii) {
      let {
        urlId: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), {
        userContext: ei,
        isUserContextUpdating: Ri
      } = (0, ti.d)(), Wi = (0, zi.useMemo)((() => (0, yu.g)(ui)), [ui]);
      (0, zi.useMemo)((() => {
        if (null === Wi) return;
        const ii = wi.userContextManager.peekCurrentUserContext();
        (null !== ii ? fu.d.getGame(ii, Wi.schematicId) : wi.userContextManager.getCurrentUserContext().then((ii => fu.d.getGame(ii, Wi.schematicId)))).catch((ii => {
          null === (0, fu.j)(ii) && console.error(`Failed to get the custom game ${Wi.schematicId}`, ii), (0, yu.f)(ui)
        }))
      }), [Wi, ui]);
      const [mi, li] = (0, zi.useState)(null), Gi = (0, Nu.b)();
      (0, zi.useEffect)((() => {
        if (null !== Wi || Ri) return;
        let ii = !0;
        return fu.d.getGameByUrlId(ei, ui).then((ei => {
          ii && (ei.takenDown ? nU(Ui, ei) : li({
            urlId: ui,
            game: ei
          }))
        })).catch((ei => {
          const Ri = null !== (0, fu.j)(ei);
          Ri || console.error(`Failed to find the custom game with urlId ${ui}`, ei), ii && (Ri ? nU(Ui, null) : (0, cu.navigateToHomePage)())
        })), () => {
          ii = !1
        }
      }), [ui, Wi, Ri, ei, Ui]);
      const vi = null !== Wi && void 0 !== Wi ? Wi : (null === mi || void 0 === mi ? void 0 : mi.urlId) === ui ? mi.game : null;
      return null === vi ? (0, yi.jsx)(Hu.e, {}) : Gi ? (0, yi.jsx)(VU, {
        gameNameWithVariation: (0, Mu.A)(vi.schematicId),
        knownCustomGame: vi
      }, vi.schematicId) : null
    }

    function nU(ii, ui) {
      (0, cu.navigateToHomePage)(), (0, sU.g)(ii, ui)
    }

    function VU(ii) {
      var ui, Ui, li, Zi, Vi, Hi, Ei, fi;
      let {
        gameNameWithVariation: Ni,
        knownCustomGame: ci = null
      } = ii;
      const {
        t: oi
      } = (0, Ii.H)();
      (0, Lu.f)();
      const Fi = (0, Lu.j)(),
        {
          userContext: xi,
          isUserContextUpdating: ai
        } = (0, ti.d)(),
        Mi = (0, ZU.g)(),
        bi = (0, cu.useNavigatePreserveSearch)(),
        Ji = (0, Ku.C)(),
        wi = (0, zi.useMemo)((() => Ni ? {
          gameNameWithVariation: Ni
        } : Ji), [Ni, Ji]),
        Bi = (0, wu.n)(wi),
        Ci = (0, zi.useMemo)((() => {
          const ii = function(ii) {
            var ui, Ui;
            const ei = gU(ii);
            if (!ei || 0 === ei.length || ei.includes(ii)) return ii;
            const Ri = vi.i.getItem((0, di.m)(ii));
            return Ri && ei.includes(Ri) ? Ri : null !== (ui = null === (Ui = iU.d[ii]) || void 0 === Ui ? void 0 : Ui.defaultListedVariation) && void 0 !== ui ? ui : ei[0]
          }(Bi.gameNameWithVariation);
          return ii === Bi.gameNameWithVariation ? Bi : {
            ...Bi,
            gameNameWithVariation: ii
          }
        }), [Bi]);
      (0, zi.useEffect)((() => {
        const ii = Bi.gameNameWithVariation;
        Ci.gameNameWithVariation !== ii && ii !== (0, Ai.Lb)(ii) && bi((0, ni.z)(Ci.gameNameWithVariation), {
          replace: !0
        })
      }), [Ci.gameNameWithVariation, Bi.gameNameWithVariation, bi]);
      const iu = (0, zU.k)({
        kind: "play",
        gameNameWithVariation: Ci.gameNameWithVariation,
        lobbyName: null
      });
      var uu;
      uu = Bi.gameNameWithVariation, (0, zi.useEffect)((() => {
        if (!YU.f.has(uu)) return dU.b.setViewingGame(uu), () => {
          dU.b.setViewingGame(null)
        }
      }), [uu]);
      const [Uu, eu] = (0, zi.useState)(""), Ru = zi.useRef(null), [Wu, mu] = (0, zi.useState)(), lu = (0, Mu.j)(Ci.gameNameWithVariation), Gu = (0, zi.useMemo)((() => lu ? null : function(ii, ui, Ui) {
        var ei, Ri;
        const Wi = iU.d[ii];
        return (0, TU.C)(Wi) ? null : {
          listedVariations: gU(ii),
          backgroundImage: (0, mi.g)(ii, (0, mi.b)(Wi)),
          badges: (0, Si.filterBadges)(Wi.badges),
          category: Wi.type,
          title: Ui(Wi.title),
          variationTitle: Wi.variationTitle ? Ui(Wi.variationTitle) : null,
          description: Ui(Wi.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== ui ? null !== (ei = ui[ii]) && void 0 !== ei ? ei : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Wi.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Wi.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Ri = Wi.canCreateCustomLobbies) || void 0 === Ri || Ri,
          countdownInformation: (0, di.j)(ii)
        }
      }(Ci.gameNameWithVariation, Fi, oi)), [lu, Ci.gameNameWithVariation, Fi, oi]), [Iu, vu] = (0, zi.useState)(!1), [Su, Pu] = (0, zi.useState)(null), [Du, Zu] = (0, zi.useState)((() => ci ? hU(ci, oi) : qU)), Xu = null !== Gu && void 0 !== Gu ? Gu : Du, [Qu] = (0, zi.useState)(Xu === qU), zu = (0, Wi.f)(Xu.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Yu,
        recentlyPlayedCustomLobbies: du
      } = (0, zi.useMemo)((() => function(ii, ui, Ui, ei) {
        var Ri;
        const Wi = ii => {
            const Ui = (0, Mu.t)(ii),
              ei = ui.find((ui => "custom" === ui.type ? ui.schematicId === Ui : ui.gameNameWithVariation === ii));
            return ei ? [...ei.recentLobbies] : []
          },
          mi = (0, Si.getRecentGameNameWithVariationLobbiesKey)(ii),
          li = null !== (Ri = vi.i.getItem(mi)) && void 0 !== Ri ? Ri : [],
          Gi = [...Wi(ii), ...li],
          Ii = [];
        for (const vi of Gi)(0, UU.G)(vi) && !Ii.includes(vi) && Ii.push(vi);
        let Pi = Gi;
        if (Ui) {
          const ii = Wi("classic_worlds"),
            ui = Gi.filter((ui => !ii.includes(ui)));
          Pi = [...ii, ...ui]
        }
        const Di = [],
          Zi = !1 === ei ? [] : Pi;
        for (const vi of Zi)(0, UU.G)(vi) || Di.includes(vi) || Di.push(vi);
        return {
          recentlyPlayedPublicLobbies: Ii,
          recentlyPlayedCustomLobbies: Di
        }
      }(Ci.gameNameWithVariation, Mi, Xu.showWorldsInsteadOfCustomLobbies, Xu.canCreateCustomLobbies)), [Ci.gameNameWithVariation, Mi, Xu.showWorldsInsteadOfCustomLobbies, Xu.canCreateCustomLobbies]), [su, tu] = (0, zi.useState)(!0), [Tu, qu] = (0, zi.useState)([]), [hu, gu] = (0, zi.useState)(null), [ru, ku] = (0, zi.useState)("explore"), ju = (0, zi.useRef)(!1), nu = (0, zi.useCallback)((ii => {
        (0, Yi.unstable_batchedUpdates)((() => {
          mu(ii), Zu((ui => ({
            ...hU(ii, oi),
            isFavourite: ui.isFavourite
          })))
        }))
      }), [oi]);
      (0, zi.useEffect)((() => {
        null === pu.c.get("gameEntrySource") && (0, pu.h)("gameInformationPageDirect")
      }), []);
      const Hu = (0, zi.useRef)(null);
      (0, zi.useEffect)((() => {
        const ii = ii => {
            Hu.current = ii.target instanceof Element ? ii.target.closest("a, button") : null
          },
          ui = ii => {
            "Tab" === ii.key && (Hu.current = null)
          };
        return document.addEventListener("pointerdown", ii, !0), document.addEventListener("keydown", ui, !0), () => {
          document.removeEventListener("pointerdown", ii, !0), document.removeEventListener("keydown", ui, !0)
        }
      }), []), (0, Ti.d)("Enter", (ii => {
        const ui = ii.target instanceof Element ? ii.target : null;
        if (ii.defaultPrevented || null !== ui && void 0 !== ui && ui.closest("input, textarea, select")) return;
        const Ui = null === ui || void 0 === ui ? void 0 : ui.closest("a, button");
        Ui && Ui !== Hu.current || (ii.preventDefault(), OU())
      })), (0, qi.d)(cu.navigateToHomePage);
      const Nu = Yu.length > 0 || du.length > 0,
        yu = Yu[0],
        Fu = iu.asksLeader || !Xu.useRejoinLastLobbyButton || 0 === Yu.length,
        Au = lu && null === Xu.ownerSocialPreviewWithoutLocation,
        uU = xi.getPlayerName() === (null === Wu || void 0 === Wu || null === (ui = Wu.owner) || void 0 === ui ? void 0 : ui.name),
        RU = xi.playerHasRank("developer") || xi.playerHasRank("admin") && uU ? (0, bu.e)(Ci.gameNameWithVariation, !0) : null,
        WU = null !== (Ui = null === (li = Xu.badges.find((ii => "event" === ii.type))) || void 0 === li ? void 0 : li.event) && void 0 !== Ui ? Ui : null,
        IU = Fu ? Di.j : Di.e,
        vU = function(ii, ui, Ui, ei) {
          const Ri = void 0 === ui || Ui ? null : ei("homePage:rejoinLobbyNumber", {
            number: ui
          });
          return ii.length > 0 ? {
            target: ii,
            label: ei("general:join"),
            reserveLabel: Ri
          } : {
            target: ui,
            label: null !== Ri && void 0 !== Ri ? Ri : ei("general:join"),
            reserveLabel: null
          }
        }(Uu, yu, !Fu, oi),
        XU = (0, yi.jsx)(Pi.i, {
          tooltipInner: (0, yi.jsx)("div", {
            children: oi("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, yi.jsx)(IU, {
            className: "GameInformationButton",
            padDefaultFocus: Fu,
            disabled: iu.requested,
            onClick: () => {
              OU()
            },
            children: (0, yi.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Fu && !iu.requested && (0, yi.jsxs)(yi.Fragment, {
                children: [(0, yi.jsx)(Li.e, {
                  name: "play"
                }), " "]
              }), (0, zU.b)(oi, iu, "homePage:quickPlay")]
            })
          })
        });
      (0, zi.useEffect)((() => {
        if (!lu || ai) return;
        let ii = !0;
        const ui = (0, Mu.t)(Ci.gameNameWithVariation);
        return fu.d.getGame(xi, ui).then((ui => {
          ii && (ui.takenDown ? Pu({
            ownGame: ui
          }) : nu(ui))
        })).catch((ui => {
          const Ui = null !== (0, fu.j)(ui);
          Ui || console.error("Failed to get Custom Game information", ui), ii && (Ui ? Pu({
            ownGame: null
          }) : (0, cu.navigateToHomePage)())
        })), fu.d.getFavouriteGames(xi).then((Ui => {
          ii && Zu((ii => ({
            ...ii,
            isFavourite: Ui.includes(ui)
          })))
        })).catch((ui => {
          console.error("Failed to get favourite games", ui), ii && vu(!0)
        })), () => {
          ii = !1
        }
      }), [lu, ai, Ci.gameNameWithVariation, nu, xi]), (0, zi.useEffect)((() => {
        null !== Su && nU(oi, Su.ownGame)
      }), [Su, oi]);
      const sU = !lu && null === Gu;

      function OU(ii) {
        (0, zU.h)(Ci.gameNameWithVariation, null !== ii && void 0 !== ii ? ii : null, "game_page", void 0 !== ii) || function(ii) {
          (0, QU.g)();
          const ui = void 0 === ii ? (0, Bu.j)() : null;
          bi(null !== ui && void 0 !== ui ? ui : (0, si.b)(Ci.gameNameWithVariation, ii))
        }(ii)
      }(0, zi.useEffect)((() => {
        sU && (0, cu.navigateToHomePage)()
      }), [sU]), (0, zi.useEffect)((() => {
        if (!1 === Xu.canCreateCustomLobbies) return;
        let ii = !0;
        return null !== Xu.showWorldsInsteadOfCustomLobbies && !1 === ai && (tu(!0), fu.d.getFavouriteLobbies(xi).then((ii => {
          gu(ii)
        })), fu.d.getOpenCustomLobbies(xi, {
          gameNameWithVariation: Xu.showWorldsInsteadOfCustomLobbies ? "classic" : Ci.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === ru,
          onlyFavouriteLobbies: "favourite" === ru
        }).then((ui => {
          ii && (0, Yi.unstable_batchedUpdates)((() => {
            qu(ui), tu(!1)
          }))
        })).catch((ui => {
          console.error("Failed to get open custom lobbies", ui), ii && tu(!1)
        }))), () => {
          ii = !1
        }
      }), [ai, Ci, ru, Xu.showWorldsInsteadOfCustomLobbies, Xu.canCreateCustomLobbies, xi]);
      const tU = (0, zi.useCallback)((async ii => {
          try {
            if (!hu) return;
            hu.includes(ii) ? (fu.d.unfavouriteLobby(xi, ii), gu(hu.filter((ui => ui !== ii)))) : (fu.d.favouriteLobby(xi, ii).catch((ii => {
              console.error("Failed to favourite lobby", ii)
            })), gu([...hu, ii]))
          } catch (ui) {
            console.error("Failed to like lobby", ui)
          }
        }), [xi, hu]),
        kU = (null === Wu || void 0 === Wu ? void 0 : Wu.schematicId) === (0, Mu.t)(Bi.gameNameWithVariation) ? Wu : null,
        jU = kU && (0, ni.J)(Bi.gameNameWithVariation, (ii => oi(ii)), kU);
      (0, ou.f)(kU && (0, ni.z)(Bi.gameNameWithVariation, kU));
      const VU = Eu.featureFlags.canUseCustomLobbies && !0 === Xu.canCreateCustomLobbies;
      (0, zi.useEffect)((() => {
        VU && (0, xu.h)()
      }), [VU]);
      const EU = (0, yi.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, yi.jsx)(Ki, {
          gameNameWithVariation: Ci.gameNameWithVariation
        })
      });
      return (0, yi.jsx)(yi.Fragment, {
        children: (0, yi.jsxs)("article", {
          className: Xi()("GameInformation", {
            GameInformationFadeIn: Qu,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Zi = Xu.countdownInformation) || void 0 === Zi ? void 0 : Zi.type)
          }),
          children: [jU && (0, yi.jsx)(Oi.b, {
            meta: jU
          }), (0, yi.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, yi.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, yi.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, yi.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, yi.jsx)("div", {
                  className: Xi()("GameInformationTopBackgroundImage", Gi.j),
                  style: (0, Gi.g)(zu),
                  children: (0, yi.jsx)(Gi.d, {
                    image: zu
                  })
                })]
              }), (0, yi.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, yi.jsx)(lU.e, {
                  gamePage: !0
                }), (0, yi.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, yi.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, yi.jsxs)("div", {
                      className: Xi()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Au
                      }),
                      children: [Xu.badges.map((ii => (0, yi.jsx)(ei.e, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ii.type}`,
                        children: (0, yi.jsx)(ki.c, {
                          badge: ii
                        })
                      }, ii.type))), lu && (0, yi.jsx)(ei.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, yi.jsx)(ri.b, {
                          text: (0, Ri.Cb)({
                            type: "playerCrafted"
                          })
                        })
                      }), Xu.category && (0, yi.jsx)(ei.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, yi.jsx)(ri.b, {
                          text: [{
                            str: (0, Ri.Db)(Xu.category).toUpperCase()
                          }]
                        })
                      }), null !== Xu.ccu && (0, yi.jsxs)(ei.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, yi.jsx)(Li.e, {
                          name: "user"
                        }), (0, UU.Q)(Xu.ccu), " online"]
                      }), null !== Xu.ownerSocialPreviewWithoutLocation && (0, yi.jsxs)(ei.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, yi.jsx)("span", {
                          children: "Made by"
                        }), (0, yi.jsx)(au.h, {
                          playerSocialPreview: {
                            ...Xu.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Au && (0, yi.jsxs)(ei.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, yi.jsx)("span", {
                          children: "Made by"
                        }), (0, yi.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Xu.favourites && (null !== Xu.isFavourite || lu && !Iu) && (0, yi.jsx)(Di.x, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== ju.current && (ju.current = !0, null !== Xu.isFavourite)) {
                              const ii = (0, Mu.t)(Ci.gameNameWithVariation);
                              let ui;
                              Xu.isFavourite ? (ui = -1, fu.d.unfavouriteGame(xi, ii).catch((ii => {
                                console.error("Failed to get unfavourite game", ii)
                              })).finally((() => {
                                ju.current = !1
                              }))) : (ui = 1, fu.d.favouriteGame(xi, ii).catch((ii => {
                                console.error("Failed to get favourite game", ii)
                              })).finally((() => {
                                ju.current = !1
                              }))), Zu((ii => ({
                                ...ii,
                                isFavourite: !ii.isFavourite
                              }))), Zu((ii => ({
                                ...ii,
                                favourites: ii.favourites + ui
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Vi = Xu.isFavourite) && void 0 !== Vi && Vi,
                        disabled: null === Xu.isFavourite,
                        className: Xi()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Xu.isFavourite
                        })
                      }, null === Xu.isFavourite ? "pending" : "known"), lu && !Au && Eu.featureFlags.useSocialFeatures && !uU && (0, yi.jsx)(PU.d, {
                        targetType: "customGame",
                        targetId: (0, Mu.t)(Ci.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), RU && (lu || (0, Cu.g)(RU)) && (0, yi.jsxs)(Di.j, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          bi((0, Ju.w)(RU))
                        },
                        children: [(0, yi.jsx)(Li.e, {
                          name: "star-christmas"
                        }), " ", oi("studio:viewInStudio")]
                      }), lu && xi.playerHasRank("developer") && (0, yi.jsxs)(Di.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, eU.c)({
                            schematicId: (0, Mu.t)(Ci.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, yi.jsx)(Li.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), lu && xi.playerHasRank("developer") && (0, yi.jsxs)(Di.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Ou.NotificationProvider.showCustomPopup({
                            body: () => (0, yi.jsx)(mU, {
                              schematicId: (0, Mu.t)(Ci.gameNameWithVariation),
                              gameName: Xu.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, yi.jsx)(Li.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Hi = Xu.countdownInformation) || void 0 === Hi ? void 0 : Hi.type) && (0, yi.jsxs)(ei.e, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, yi.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, yi.jsx)(gi.d, {
                            toTime: Xu.countdownInformation.countdownToTime
                          })]
                        }), (0, yi.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Xu.countdownInformation.previewText
                        })]
                      })]
                    }, Au ? "pending" : "shown"), (0, yi.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, yi.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, yi.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Xu.title, " ", Xu.variationTitle && (null === (Ei = iU.d[Ci.gameNameWithVariation]) || void 0 === Ei ? void 0 : Ei.variationThumbnailUseBigRatio) && (0, yi.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Xu.variationTitle
                          })]
                        })
                      }), Xu.listedVariations && Xu.listedVariations.length > 1 && (0, yi.jsx)("div", {
                        className: Xi()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (fi = iU.d[Ci.gameNameWithVariation]) || void 0 === fi ? void 0 : fi.variationThumbnailUseBigRatio
                        }),
                        children: Xu.listedVariations.map((ii => {
                          var ui, Ui;
                          return (0, yi.jsxs)(HU, {
                            variation: ii,
                            isSelected: Ci.gameNameWithVariation === ii,
                            children: [null !== Fi && (0, yi.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, yi.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, yi.jsx)(Li.e, {
                                  name: "user"
                                }), " ", (0, UU.Q)(null !== (ui = Fi[ii]) && void 0 !== ui ? ui : 0)]
                              })
                            }), (0, yi.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: oi(null !== (Ui = iU.d[ii].variationTitle) && void 0 !== Ui ? Ui : iU.d[ii].title)
                            }), (0, yi.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Si.filterBadges)(iU.d[ii].badges).map((ii => (0, yi.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ii.type,
                                children: (0, yi.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, yi.jsx)(ki.c, {
                                    badge: ii
                                  })
                                })
                              }, ii.type)))
                            })]
                          }, ii)
                        }))
                      })]
                    }), Xu.description && (0, yi.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Xu.description
                    })]
                  }), !lu && (0, yi.jsx)(Vu, {
                    gameNameWithVariation: Ci.gameNameWithVariation
                  }), (0, yi.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, yi.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Fu && (0, yi.jsx)(Pi.i, {
                        tooltipInner: (0, yi.jsx)("div", {
                          children: oi("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, yi.jsx)(Di.j, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            OU(yu)
                          },
                          children: (0, yi.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, yi.jsx)(Li.e, {
                              name: "play"
                            }), " ", oi("homePage:rejoinLobbyNumber", {
                              number: yu
                            })]
                          })
                        })
                      }), Fu && XU]
                    }), (0, yi.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Fu && XU, (0, yi.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, yi.jsx)(Li.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, yi.jsx)(Qi.c, {
                          className: "JoinLobbyInput",
                          placeholderText: oi("homePage:lobbyName"),
                          maxLength: UU.N,
                          domRef: Ru,
                          onValueChange: ii => {
                            ii = (0, UU.kb)(ii), eu(ii)
                          },
                          onEnter: () => {
                            OU(vU.target)
                          }
                        }), (0, yi.jsx)(Di.e, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            OU(vU.target)
                          },
                          children: (0, yi.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, yi.jsx)("span", {
                              children: vU.label
                            }), null !== vU.reserveLabel && (0, yi.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: vU.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, yi.jsxs)("section", {
                      className: Xi()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Nu
                      }),
                      children: [(0, yi.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, yi.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, yi.jsx)(Li.e, {
                            name: "clock-rotate-left"
                          }), Nu && (0, yi.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: oi("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, yi.jsx)(DU.d, {
                        lobbyGroups: [Yu, du],
                        onLobbyClick: ii => {
                          OU(ii)
                        },
                        keyPrefix: Ci.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== WU && (0, yi.jsx)(ji.b, {
                eventName: WU,
                children: rU && !lu && (0, yi.jsx)(zi.Suspense, {
                  fallback: null,
                  children: (0, yi.jsx)(rU, {
                    gameNameWithVariation: Ci.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Xu.description && (0, yi.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Xu.description
              }), rU && null === WU && !lu && (0, yi.jsx)(zi.Suspense, {
                fallback: null,
                children: (0, yi.jsx)(rU, {
                  gameNameWithVariation: Ci.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), VU && (0, yi.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, yi.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, yi.jsxs)("div", {
                  className: Xi()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Xu.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Xu.showWorldsInsteadOfCustomLobbies && (0, yi.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, yi.jsx)(Li.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, yi.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, yi.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), oi("game:worlds")]
                    })]
                  }), !1 === Xu.showWorldsInsteadOfCustomLobbies && (0, yi.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, yi.jsx)(Li.e, {
                      name: "joystick"
                    }), (0, yi.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, yi.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), oi("homePage:customLobbies")]
                    })]
                  }), (0, yi.jsx)(Di.U, {
                    onClick: () => {
                      ku("explore")
                    },
                    active: "explore" === ru,
                    children: oi("general:explore")
                  }), (0, yi.jsx)(Di.U, {
                    onClick: () => {
                      ku("favourite")
                    },
                    active: "favourite" === ru,
                    children: oi("homePage:favouriteLobbies")
                  }), (0, yi.jsx)(Di.U, {
                    onClick: () => {
                      ku("owned")
                    },
                    active: "owned" === ru,
                    children: oi("homePage:ownedLobbies")
                  })]
                }), (0, yi.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, yi.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, yi.jsx)(GU.d, {
                      label: "Create",
                      gameNameWithVariation: Ci.gameNameWithVariation,
                      onClick: () => {
                        (0, xu.g)(Ci.gameNameWithVariation)
                      }
                    }), !0 === su && (0, yi.jsx)(GU.h, {}), !1 === su && (0, yi.jsx)(SU, {
                      customLobbies: Tu,
                      favouriteLobbies: hu,
                      toggleLikeLobby: tU,
                      showReport: Eu.featureFlags.useSocialFeatures && "owned" !== ru
                    })]
                  }), EU]
                })]
              })
            })]
          }), !VU && EU]
        })
      })
    }

    function HU(ii) {
      let {
        variation: ui,
        isSelected: Ui,
        children: Ri
      } = ii;
      const Ii = iU.d[ui],
        Si = (0, mi.g)(ui, (0, mi.h)(Ii)),
        Pi = (0, Wi.f)(Si),
        Di = (0, li.d)([(0, mi.f)(ui, (0, mi.b)(Ii))]);
      return (0, yi.jsxs)(ei.e, {
        as: cu.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, ni.z)(ui),
        replace: !0,
        className: Xi()("GameInformationVariation", Gi.j, {
          SelectedGameInformationVariation: Ui
        }),
        onClick: ii => {
          if (!(0, Fu.e)(ii)) return;
          const Ui = (0, di.m)(ui);
          vi.i.setItem(Ui, ui)
        },
        onMouseEnter: Di.start,
        onMouseLeave: Di.cancel,
        onFocus: Di.start,
        onBlur: Di.cancel,
        style: null !== Pi.src ? {
          "--variation-art": `url(${Pi.src})`
        } : void 0,
        children: [(0, yi.jsx)(Gi.d, {
          image: Pi
        }), Ri]
      })
    }
  },
  10417: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      f: () => Ii
    });
    var ei = Ui(8154);
    const Ri = "#35436e",
      Wi = 3,
      mi = "#35436e",
      li = 4.5;

    function Gi(ii) {
      return vi(ii, Ri, Wi)
    }

    function Ii(ii) {
      return vi(ii, mi, li)
    }

    function vi(ii, ui, Ui) {
      const Ri = Si((0, ei.e)(ui)),
        Wi = ii => {
          return ui = Si(ii), ei = Ri, (Math.max(ui, ei) + .05) / (Math.min(ui, ei) + .05) >= Ui;
          var ui, ei
        },
        mi = (0, ei.e)(ii);
      if (Wi(mi)) return ii;
      for (let li = 5; li < 100; li += 5) {
        const ii = (0, ei.e)((0, ei.f)(mi.map((ii => ii + (255 - ii) * li / 100))));
        if (Wi(ii)) return (0, ei.f)(ii)
      }
      return "#ffffff"
    }

    function Si(ii) {
      const [ui, Ui, ei] = ii.map((ii => {
        const ui = ii / 255;
        return ui <= .03928 ? ui / 12.92 : ((ui + .055) / 1.055) ** 2.4
      }));
      return .2126 * ui + .7152 * Ui + .0722 * ei
    }
  },
  9879: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => di
    });
    var ei = Ui(80),
      Ri = Ui(1939),
      Wi = Ui(1996),
      mi = Ui(3028),
      li = Ui(1397),
      Gi = Ui(1956),
      Ii = Ui(1815),
      vi = Ui(1845),
      Si = Ui(1320),
      Pi = Ui.n(Si),
      Di = Ui(9876),
      Zi = Ui(1366);

    function Xi(ii) {
      let {
        info: ui,
        className: Ui
      } = ii;
      const {
        statusText: ei,
        rowText: Ri
      } = (0, Di.d)();
      return (0, Zi.jsxs)("div", {
        className: Pi()("GameApprovalInfoDetails", Ui),
        children: [(0, Zi.jsxs)("div", {
          className: Pi()("GameApprovalInfoSummary", ui.overallPassed ? "Passed" : "Failed"),
          children: [(0, Zi.jsx)(vi.e, {
            name: ui.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Zi.jsx)("span", {
            children: ei(ui.status)
          })]
        }), ui.rows.length > 0 && (0, Zi.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: ui.rows.map((ii => {
            const {
              label: ui,
              value: Ui
            } = Ri(ii);
            return (0, Zi.jsxs)("div", {
              className: Pi()("GameApprovalInfoRow", ii.passed ? "Passed" : "Failed"),
              children: [(0, Zi.jsx)(vi.e, {
                name: ii.passed ? "check" : "xmark"
              }), (0, Zi.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Zi.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: ui
                }), null !== Ui && (0, Zi.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Ui
                })]
              })]
            }, ii.kind)
          }))
        })]
      })
    }
    var Qi = Ui(1470),
      zi = Ui(1803),
      Yi = Ui(1590);

    function di(ii) {
      zi.NotificationProvider.showCustomPopup({
        body: () => (0, Zi.jsx)(si, {
          ...ii
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function si(ii) {
      let {
        schematicId: ui,
        canOverride: Ui,
        onApprovalChanged: Si
      } = ii;
      const {
        t: Pi
      } = (0, Qi.H)(), {
        userContext: Di
      } = (0, li.d)(), zi = (0, mi.d)(), [di, si] = (0, ei.useState)(null), [Oi, ti] = (0, ei.useState)(null), [Ti, qi] = (0, ei.useState)(!1), gi = (0, ei.useCallback)((() => {
        ti(null), Wi.d.getGameApprovalInfo(Di, ui).then((ii => {
          zi.current && si(ii)
        })).catch((ii => {
          console.error("Failed to get game approval info", ii), zi.current && ti(Pi("studio:approvalLoadFailed"))
        }))
      }), [Di, ui, zi, Pi]);
      (0, ei.useEffect)((() => {
        gi()
      }), [gi]);
      const ri = ii => {
        Ti || (qi(!0), Wi.d.setGameApproval(Di, ui, ii).then((() => {
          null === Si || void 0 === Si || Si(), zi.current && gi()
        })).catch((ii => {
          console.error("Failed to set game approval", ii)
        })).finally((() => {
          zi.current && qi(!1)
        })))
      };
      return (0, Zi.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Zi.jsx)(Yi.c, {
          role: "heading",
          "aria-level": 1,
          children: Pi("studio:approvalTitle")
        }), !di && !Oi && (0, Zi.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Zi.jsx)(Gi.e, {})
        }), Oi && (0, Zi.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Oi
        }), di && (0, Zi.jsxs)(Zi.Fragment, {
          children: [(0, Zi.jsx)(Xi, {
            info: di
          }), Ui && (0, Zi.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== di.manualOverride && (0, Zi.jsx)(Ii.i, {
              tooltipInner: (0, Zi.jsx)("div", {
                children: Pi("studio:approvalApproveTooltip")
              }),
              children: (0, Zi.jsxs)(Ri.j, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ri(!0)
                },
                disabled: Ti,
                children: [(0, Zi.jsx)(vi.e, {
                  name: "check"
                }), " ", Pi("studio:approvalApprove")]
              })
            }), !1 !== di.manualOverride && (0, Zi.jsx)(Ii.i, {
              tooltipInner: (0, Zi.jsx)("div", {
                children: Pi("studio:approvalDenyTooltip")
              }),
              children: (0, Zi.jsxs)(Ri.N, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ri(!1)
                },
                disabled: Ti,
                children: [(0, Zi.jsx)(vi.e, {
                  name: "xmark"
                }), " ", Pi("studio:approvalDeny")]
              })
            }), null !== di.manualOverride && (0, Zi.jsx)(Ii.i, {
              tooltipInner: (0, Zi.jsx)("div", {
                children: Pi("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Zi.jsxs)(Ri.e, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ri(null)
                },
                disabled: Ti,
                children: [(0, Zi.jsx)(vi.e, {
                  name: "arrows-rotate"
                }), " ", Pi("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9876: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      d: () => mi
    });
    var ei = Ui(171),
      Ri = Ui(1470);
    const Wi = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function mi() {
      const {
        t: ii,
        selectedLanguage: ui
      } = (0, Ri.H)();
      return {
        statusText: ui => ii(Wi[ui]),
        rowText: Ui => {
          const Wi = (ii, Ui) => (0, ei.W)((0, Ri.s)(ui.code, ii), 0, Ui),
            mi = (ui, Ui) => null === Ui ? ui : ii("studio:approvalWithMinDays", {
              value: ui,
              days: Ui
            });
          switch (Ui.kind) {
            case "ownerAccountAge": {
              const ui = Ui.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ii("studio:approvalAccountAgeLabel"),
                value: mi(ii(ui, {
                  age: Wi(ui, Ui.accountAgeMs)
                }), Ui.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ii("studio:approvalSinceUnbannedLabel"), value: mi(Wi("studio:approvalSinceUnbannedLabel", Ui.sinceMs), Ui.minDays)
              };
            case "reportHold": {
              const {
                detail: ui
              } = Ui;
              if (null === ui) return {
                label: ii("studio:approvalUnderInvestigation"),
                value: null
              };
              const ei = ui.weightedReporters.toFixed(1),
                Ri = ui.threshold.toFixed(1),
                mi = ii("studio:approvalReportHoldLabel", {
                  hours: ui.windowHours
                });
              if (null === ui.heldUntil) return {
                label: mi,
                value: ii("studio:approvalReportHoldValue", {
                  weightedReporters: ei,
                  threshold: Ri
                })
              };
              const li = "studio:approvalReportHoldValueHeld";
              return {
                label: mi,
                value: ii(li, {
                  weightedReporters: ei,
                  threshold: Ri,
                  time: Wi(li, ui.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function li(ii) {
      return null === ii.manualOverride && ii.rows.some((ii => "reportHold" === ii.kind && !ii.passed))
    }
  },
  13436: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Qi,
      g: () => zi
    });
    var ei = Ui(433),
      Ri = Ui(914),
      Wi = Ui(162),
      mi = Ui(1294),
      li = Ui(764),
      Gi = Ui(2616),
      Ii = Ui(3120),
      vi = Ui(1996),
      Si = Ui(1803),
      Pi = Ui(1399),
      Di = Ui(13429),
      Zi = Ui(2013),
      Xi = Ui(2038);

    function Qi(ii, ui) {
      const Ui = !0 === ui.debugResult.gameRefused,
        Wi = Ui || ui.code === ei.i.REQUEST_TO_MATCHMAKING ? (0, Di.m)(ui.message) : null;
      if (null !== Wi) return Oi(ii, ii((0, Di.r)(Wi)), ii(Di.p[Wi])), !0;
      if (Ui) return async function(ii) {
        const {
          gameNameWithVariation: ui,
          lobbyName: Ui,
          shownLobbyName: ei
        } = Gi.gameBridge.latest("connectedGame"), Ri = "classic" === ui && (0, li.z)(Ui) ? ei : await (0, Ii.f)(ii, ui, Ui);
        return "" !== Ri ? ii("general:cantJoinGame", {
          game: Ri
        }) : ii("general:cantJoinThisGame")
      }(ii).then((Ui => {
        Oi(ii, Ui, ui.message)
      })), !0;
      const {
        joinFailure: mi
      } = ui.debugResult, vi = "refused" === (null === mi || void 0 === mi ? void 0 : mi.at) ? mi.code : null;
      return vi === Ri.d.reviewLobbyEmpty.code ? (Oi(ii, ii("general:cantJoinThisGame"), Ri.d.reviewLobbyEmpty.text), !0) : vi === Ri.d.schematicNotPublished.code ? (async function(ii, ui) {
        const Ui = Yi(),
          ei = await si(Ui);
        if (null === ei || ei.gamePublished || !await async function(ii) {
            const ui = await Pi.userContextManager.getCurrentUserContext();
            return !ui.playerHasRank("developer") || ui.getPlayerName() === ii.owner.name
          }(ei)) return void Oi(ii, ii("general:cantJoinThisGame"), ui);
        await di(ii, "rocket-launch", ii("studio:gameNotPublishedTitle", {
          game: ei.name
        }), ii("studio:publishInStudio"), Ui)
      }(ii, ui.message), !0) : (vi === Ri.d.schematicBanned.code || vi === Ri.d.customGameTakenDown.code) && (si(Yi()).then((ui => {
        zi(ii, ui)
      })), !0)
    }

    function zi(ii, ui) {
      !0 !== (null === ui || void 0 === ui ? void 0 : ui.takenDown) ? Oi(ii, ii("general:cantJoinThisGame"), Ri.d.customGameTakenDown.text) : di(ii, "lock", ii("studio:gameTakenDownTitle", {
        game: ui.name
      }), ii("studio:viewInStudio"), ui.schematicId)
    }

    function Yi() {
      return (0, Wi.t)(Gi.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function di(ii, ui, Ui, ei, Ri) {
      !0 === await Si.NotificationProvider.showPromptPopup({
        icon: ui,
        title: Ui,
        confirmText: ei,
        cancelText: ii("general:cancel")
      }).getResult() && (0, Zi.navigatePreserveSearch)((0, Xi.w)((0, mi.b)(Ri), "manage"))
    }
    async function si(ii) {
      try {
        return await vi.d.getGame(await Pi.userContextManager.getCurrentUserContext(), ii, !0)
      } catch (ui) {
        return (0, vi.f)(ui) || console.error(`Failed to get game ${ii}`, ui), null
      }
    }

    function Oi(ii, ui, Ui) {
      Si.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ui,
        subtitle: Ui,
        confirmText: ii("general:ok"),
        cancelText: ""
      })
    }
  },
  8154: (ii, ui, Ui) => {
    function ei(ii) {
      return `#${[0,1,2].map((ui=>Math.round(Math.min(255,Math.max(0,ii[ui]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Ri(ii) {
      return [parseInt(ii.slice(1, 3), 16), parseInt(ii.slice(3, 5), 16), parseInt(ii.slice(5, 7), 16)]
    }
    Ui.d(ui, {
      e: () => Ri,
      f: () => ei
    })
  },
  13429: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      h: () => Gi,
      k: () => mi,
      l: () => vi,
      m: () => Si,
      p: () => Di,
      r: () => Pi
    });
    var ei = Ui(914),
      Ri = Ui(7387);

    function Wi(ii) {
      return mi(ii) === ei.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function mi(ii) {
      return "object" === typeof ii && null !== ii ? ii.code : void 0
    }
    const li = new Set([ei.d.failedConnectionArgs.code, ei.d.failedConnectionArgs2.code, ei.d.failedConnectionArgs4.code, ei.d.failedConnectionArgs5.code]);

    function Gi(ii) {
      return "refused" === (null === ii || void 0 === ii ? void 0 : ii.at) && li.has(ii.code)
    }
    let Ii = 0;

    function vi() {
      return Ii++, 1 === Ii ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Si(ii) {
      var ui;
      return null !== (ui = Object.keys(Ri.c).find((ui => Ri.c[ui] === ii))) && void 0 !== ui ? ui : null
    }

    function Pi(ii) {
      return "notWhitelisted" === ii ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Di = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13623: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    let ei = null,
      Ri = null;

    function Wi() {
      return ei ??= Promise.all([Ui.e(307), Ui.e(1)]).then((() => Ui(44436))).then((ii => (Ri = ii, ii)), (ii => {
        throw ei = null, ii
      })), ei
    }
  },
  13656: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      e: () => ei
    });
    const ei = "skyblockSkills",
      Ri = "skills_test_gym"
  },
  13626: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  13635: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  13641: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  9742: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9748: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9755: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  13644: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  13647: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);