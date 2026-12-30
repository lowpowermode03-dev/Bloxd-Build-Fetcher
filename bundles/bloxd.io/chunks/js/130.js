export const id = 130;
export const ids = [130, 150];
export const modules = {
  13912: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Iw
    });
    var sw = xw(1649),
      Kw = xw(1410),
      ow = xw(1412),
      vw = xw.n(ow),
      Ow = xw(66),
      Ww = xw(2100),
      Sw = xw(5703),
      Cw = xw(1567),
      Hw = xw(3450),
      bw = xw(2059),
      mw = xw(3440),
      Dw = xw(5395),
      Yw = xw(5756),
      tw = xw(1473),
      Mw = xw(1446);
    const nw = 15e3,
      Vw = 2500;

    function Iw(ww) {
      var dw;
      let {
        eventName: xw,
        inPlace: ow = !1,
        children: Iw
      } = ww;
      const {
        t: Pw
      } = (0, Cw.I)(), yw = Kw.h[xw], [Ew, fw] = (0, Ow.useState)((() => Date.now() >= yw.endsAt.getTime())), [Jw, pw] = (0, Ow.useState)("overall"), Tw = function(ww, dw) {
        const {
          userContext: xw,
          isUserContextUpdating: sw
        } = (0, tw.b)(), Kw = `${ww}:${dw}`, [ow, vw] = (0, Ow.useState)({
          requestKey: Kw,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Ow.useEffect)((() => {
          if (sw) return;
          let ow, Ow = !1;
          const Sw = async () => {
            if ("visible" === document.visibilityState) try {
              const sw = await Ww.d.getGameEventLeaderboard(xw, {
                event: ww,
                scope: dw
              });
              Ow || vw({
                requestKey: Kw,
                leaderboard: {
                  status: "loaded",
                  leaderboard: sw
                }
              })
            } catch {
              Ow || vw((ww => ww.requestKey === Kw && "loaded" === ww.leaderboard.status ? ww : {
                requestKey: Kw,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Ow || (ow = setTimeout(Sw, nw))
          };
          return Sw(), () => {
            Ow = !0, clearTimeout(ow)
          }
        }), [ww, dw, Kw, xw, sw]), ow.requestKey === Kw ? ow.leaderboard : {
          status: "loading"
        }
      }(xw, Jw), Uw = function(ww) {
        const dw = (0, Ow.useRef)(null),
          xw = (0, Ow.useRef)(0),
          sw = (0, Ow.useRef)(),
          [Kw, ow] = (0, Ow.useState)({});
        return (0, Ow.useEffect)((() => {
          const Kw = null === ww || void 0 === ww ? void 0 : ww.entries;
          if (!Kw) return;
          const vw = new Map(Kw.map((ww => [ww.player.name, ww.value]))),
            Ow = dw.current;
          if (dw.current = vw, null === Ow) return;
          const Ww = {};
          for (const [ww, dw] of vw) {
            const sw = Ow.get(ww);
            void 0 !== sw && dw > sw && (Ww[ww] = {
              amount: dw - sw,
              key: xw.current++
            })
          }
          0 !== Object.keys(Ww).length && (ow(Ww), clearTimeout(sw.current), sw.current = setTimeout((() => {
            ow({})
          }), Vw))
        }), [ww]), (0, Ow.useEffect)((() => () => {
          clearTimeout(sw.current)
        }), []), Kw
      }("loaded" === Tw.status ? Tw.leaderboard : null), iw = function(ww) {
        const [dw, xw] = (0, Ow.useState)(null), sw = "loaded" === ww.status ? ww.leaderboard.goalProgress : void 0;
        return (0, Ow.useEffect)((() => {
          sw && xw(sw)
        }), [sw]), dw
      }(Tw), aw = Hw.e[`profileEffect_${yw.prizePack}`], Aw = aw ? null : (0, Sw.e)(yw.prizePack);
      if (Ew) return null;
      const jw = "loaded" === Tw.status ? Tw.leaderboard : null,
        hw = null !== (dw = null === jw || void 0 === jw ? void 0 : jw.entries) && void 0 !== dw ? dw : null,
        qw = null !== jw && void 0 !== jw && jw.own && null !== hw && !hw.some((ww => ww.isOwn)) ? jw.own : null;
      return (0, Mw.jsx)("section", {
        className: vw()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: ow
        }),
        children: (0, Mw.jsxs)(sw.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, Mw.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Mw.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Mw.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Mw.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Pw("gameEvents:live")]
              }), (0, Mw.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Pw("gameEvents:endsIn"), (0, Mw.jsx)(Dw.c, {
                  toTime: yw.endsAt,
                  onReachEndOfCountdown: () => {
                    fw(!0)
                  }
                })]
              })]
            }), (0, Mw.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Pw(yw.titleKey)
            }), yw.descriptionKey && (0, Mw.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Pw(yw.descriptionKey)
            }), (0, Mw.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Mw.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(aw || Aw) && (0, Mw.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [aw && (0, Mw.jsx)(aw, {}), Aw && (0, Mw.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Aw,
                    alt: ""
                  })]
                }), (0, Mw.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Mw.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Pw("gameEvents:prize")
                  }), (0, Mw.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Pw(yw.prizeNameKey)
                  })]
                })]
              }), (0, Mw.jsx)(Nw, {
                event: yw,
                progress: iw
              })]
            })]
          }), (0, Mw.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Mw.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Mw.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Pw(yw.leaderboard.titleKey)
              }), (0, Mw.jsx)(Yw.b, {
                ariaLabel: Pw("gameEvents:leaderboardScope"),
                options: Kw.d.map((ww => ({
                  value: ww,
                  label: Pw(`gameEvents:${ww}Scope`)
                }))),
                value: Jw,
                onChange: pw
              })]
            }), "loading" === Tw.status && (0, Mw.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Mw.jsx)(bw.b, {})
            }), ("unavailable" === Tw.status || "loaded" === Tw.status && null === hw) && (0, Mw.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Pw("gameEvents:leaderboardUnavailable")
            }), null !== hw && 0 === hw.length && (0, Mw.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Pw("friends" === Jw ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== hw && hw.length > 0 && (0, Mw.jsx)("ol", {
              className: "GameEventPanelRows",
              children: hw.map((ww => {
                const dw = Uw[ww.player.name];
                return (0, Mw.jsxs)("li", {
                  className: vw()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ww.isOwn,
                    GameEventPanelRowTop: ww.rank <= 3
                  }),
                  children: [(0, Mw.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ww.rank]
                  }), (0, Mw.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Mw.jsx)(mw.d, {
                      playerSocialPreview: {
                        ...ww.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== dw && (0, Mw.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", dw.amount.toLocaleString()]
                  }, dw.key), (0, Mw.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ww.value.toLocaleString()
                  })]
                }, ww.player.name)
              }))
            }), qw && (0, Mw.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Mw.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", qw.rank.toLocaleString()]
              }), (0, Mw.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Pw("gameEvents:yourPlace")
              }), (0, Mw.jsx)("span", {
                className: "GameEventPanelScore",
                children: qw.value.toLocaleString()
              })]
            })]
          }), Iw]
        })
      })
    }

    function Nw(ww) {
      let {
        event: dw,
        progress: xw
      } = ww;
      const {
        t: sw
      } = (0, Cw.I)(), Kw = null !== xw && dw.prizeGoals.some(((ww, dw) => xw[dw] >= ww.target));
      let ow = 1 === dw.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Kw && (ow = "gameEvents:prizeEarned"), (0, Mw.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Mw.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: sw(ow)
        }), (0, Mw.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: dw.prizeGoals.map(((ww, dw) => {
            const Kw = null === xw ? null : Math.min(xw[dw], ww.target);
            return (0, Mw.jsxs)(Ow.Fragment, {
              children: [dw > 0 && (0, Mw.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: sw("gameEvents:goalsOr")
              }), (0, Mw.jsxs)("div", {
                className: vw()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Kw === ww.target
                }),
                children: [(0, Mw.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: sw(ww.labelKey)
                }), (0, Mw.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Mw.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Kw && void 0 !== Kw ? Kw : 0) / ww.target * 100 + "%"
                    }
                  }), null !== Kw && (0, Mw.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Kw.toLocaleString(), " / ", ww.target.toLocaleString()]
                  })]
                })]
              })]
            }, ww.board)
          }))
        })]
      })
    }
  },
  13907: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Tx
    });
    var sw = xw(1649),
      Kw = xw(486),
      ow = xw(5902),
      vw = xw(5874),
      Ow = xw(5921),
      Ww = xw(7122),
      Sw = xw(1567),
      Cw = xw(30),
      Hw = xw(2579),
      bw = xw(1912),
      mw = xw(2053),
      Dw = xw(1412),
      Yw = xw.n(Dw),
      tw = xw(2456),
      Mw = xw(66),
      nw = xw(77),
      Vw = xw(3303),
      Iw = xw(122),
      Nw = xw(2262),
      Pw = xw(1473),
      yw = xw(6675),
      Ew = xw(7656),
      fw = xw(5395),
      Jw = xw(2797),
      pw = xw(7098),
      Tw = xw(13912),
      Uw = xw(2168),
      iw = xw(2240),
      aw = xw(1395),
      Aw = xw(1195),
      jw = xw(1284),
      hw = xw(7081),
      qw = xw(1446);

    function uw(ww) {
      let {
        gameNameWithVariation: dw
      } = ww;
      const xw = (0, Uw.u)(dw),
        [sw, Kw] = (0, Mw.useState)(null);
      if ((0, Mw.useEffect)((() => {
          if (!xw) return;
          let ww = !0;
          return Promise.all([(0, iw.g)(xw), (0, Aw.f)()]).then((dw => {
            let [xw] = dw;
            ww && Kw(xw)
          })).catch((ww => {
            console.error(`Failed to load the page copy for ${xw.name}`, ww)
          })), () => {
            ww = !1
          }
        }), [xw]), !xw || !sw || sw.name !== xw.name) return null;
      const ow = (0, iw.f)(sw),
        vw = new Set((0, aw.e)((0, jw.k)()).map((ww => (0, Uw.o)(ww)))),
        Ow = sw.similarGames.filter((ww => vw.has((0, Uw.o)(ww))));
      return (0, qw.jsx)("div", {
        className: "GamePageContent",
        children: (0, qw.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, qw.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, qw.jsx)("h2", {
              children: ow.whatIs
            }), sw.whatIs.map((ww => (0, qw.jsx)("p", {
              children: ww
            }, ww)))]
          }), (0, qw.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, qw.jsx)("h2", {
              children: ow.howToPlay
            }), sw.howToPlay.map((ww => (0, qw.jsx)("p", {
              children: ww
            }, ww)))]
          }), (0, qw.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, qw.jsx)("h2", {
              children: ow.features
            }), (0, qw.jsx)("ul", {
              children: sw.features.map((ww => (0, qw.jsx)("li", {
                children: ww
              }, ww)))
            })]
          }), (0, qw.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, qw.jsx)("h2", {
              children: ow.tips
            }), (0, qw.jsx)("ul", {
              children: sw.tips.map((ww => (0, qw.jsx)("li", {
                children: ww
              }, ww)))
            })]
          }), (0, qw.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, qw.jsx)("h2", {
              children: ow.faq
            }), sw.faq.map((ww => {
              let {
                question: dw,
                answer: xw
              } = ww;
              return (0, qw.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, qw.jsx)("h3", {
                  children: dw
                }), (0, qw.jsx)("p", {
                  children: xw
                })]
              }, dw)
            }))]
          }), Ow.length > 0 && (0, qw.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, qw.jsx)("h2", {
              children: ow.similarGames
            }), (0, qw.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Ow.map((ww => (0, qw.jsx)("li", {
                children: (0, qw.jsx)(hw.i, {
                  source: {
                    type: "game",
                    gameNameWithVariation: ww
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, ww)))
            })]
          })]
        })
      })
    }
    const rw = 3,
      lw = [{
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
      kw = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function Qw() {
      const ww = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lw].sort(((ww, dw) => ww.mmr - dw.mmr)),
        dw = [];
      for (let ow = 0; ow < ww.length; ow++) {
        var xw, sw, Kw;
        const vw = null !== (xw = ww[ow].divisions) && void 0 !== xw ? xw : 1,
          Ow = ww[ow].mmr,
          Ww = null !== (sw = null === (Kw = ww[ow + 1]) || void 0 === Kw ? void 0 : Kw.mmr) && void 0 !== sw ? sw : 1 / 0;
        for (let xw = 0; xw < vw; xw++) dw.push({
          name: 1 === vw ? ww[ow].name : `${ww[ow].name} ${kw[xw]}`,
          shorthand: 1 === vw ? "" : kw[xw],
          color: ww[ow].color,
          icon: ww[ow].icon,
          min: 1 === vw ? Ow : Math.round(Ow + (Ww - Ow) * xw / vw),
          max: 1 === vw ? Ww : Math.round(Ow + (Ww - Ow) * (xw + 1) / vw)
        })
      }
      return dw
    }

    function Rw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qw();
      const dw = [];
      for (const xw of ww) {
        const ww = "" === xw.shorthand ? xw.name : xw.name.slice(0, -(xw.shorthand.length + 1)),
          sw = dw[dw.length - 1];
        (null === sw || void 0 === sw ? void 0 : sw.name) === ww ? sw.tiers.push(xw) : dw.push({
          name: ww,
          tiers: [xw]
        })
      }
      return dw.map((ww => {
        let {
          name: dw,
          tiers: xw
        } = ww;
        const {
          color: sw,
          icon: Kw,
          min: ow
        } = xw[0];
        return {
          name: dw,
          color: sw,
          icon: Kw,
          min: ow,
          max: xw[xw.length - 1].max,
          divisions: xw.length > 1 ? xw : []
        }
      }))
    }
    var zw = xw(161);
    Qw();
    const ew = "bedwars",
      Gw = ["4v4", "1v1"];
    var Fw = xw(1584),
      Zw = xw(1481);
    var Xw = xw(1943),
      Bw = xw(10784),
      Lw = xw(13918),
      gw = xw(7987),
      wd = xw(8e3),
      dd = xw(8003),
      xd = xw(13924),
      sd = xw(13927),
      Kd = xw(13934),
      od = xw(10100),
      vd = xw(10108),
      Od = xw(10115),
      Wd = xw(13943);
    const Sd = {
        "Wood Sword": xw(13952),
        "Iron Bar": Od,
        "Gold Bar": vd,
        Diamond: od,
        Moonstone: Wd,
        "Magma Golem Head": Kd,
        "Draugr Knight Head": sd
      },
      Cd = {
        Dirt: {
          top: gw,
          left: gw,
          right: gw,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: dd,
          left: wd,
          right: wd,
          itemType: "CubeBlock"
        },
        Stone: {
          top: xd,
          left: xd,
          right: xd,
          itemType: "CubeBlock"
        }
      },
      Hd = 96,
      bd = 5,
      md = new Map;
    const Dd = lw[lw.length - 1].name;

    function Yd(ww) {
      let {
        icon: dw
      } = ww;
      return Object.hasOwn(Cd, dw) ? (0, qw.jsx)(td, {
        icon: dw
      }, dw) : (0, qw.jsx)(cd, {
        url: Sd[dw]
      })
    }

    function td(ww) {
      let {
        icon: dw
      } = ww;
      const [xw, sw] = (0, Mw.useState)(null), [Kw, ow] = (0, Mw.useState)(!1);
      return (0, Mw.useEffect)((() => {
        let ww = !0;
        return function(ww) {
          let dw = md.get(ww);
          return void 0 === dw && (dw = (0, Lw.e)().then((dw => {
            let {
              drawBlockIcon: xw
            } = dw;
            return xw(ww, Hd, bd, (() => Cd[ww]))
          })).then((ww => ww.toDataURL())), md.set(ww, dw), dw.catch((() => {
            md.delete(ww)
          }))), dw
        }(dw).then((dw => {
          ww && sw(dw)
        }), (xw => {
          console.error(`Failed to draw the ranked tier icon ${dw}`, xw), ww && ow(!0)
        })), () => {
          ww = !1
        }
      }), [dw]), (0, qw.jsx)(cd, {
        url: null !== xw && void 0 !== xw ? xw : Kw ? Cd[dw].left : void 0,
        smooth: null !== xw
      })
    }

    function cd(ww) {
      let {
        url: dw,
        smooth: xw = !1
      } = ww;
      return (0, qw.jsx)("span", {
        className: Yw()("RankedTierIcon", {
          RankedTierIconSmooth: xw
        }),
        style: void 0 === dw ? void 0 : {
          backgroundImage: `url("${dw}")`
        },
        "aria-hidden": "true"
      })
    }

    function Md(ww) {
      let {
        name: dw,
        color: xw
      } = ww;
      const sw = dw === Dd;
      return (0, qw.jsx)("span", {
        className: Yw()("RankedTierName", {
          RankedTierNameTop: sw
        }),
        style: sw ? void 0 : {
          color: (0, Bw.h)(xw)
        },
        children: dw
      })
    }
    var nd = xw(1897),
      Vd = xw(1685);

    function Id(ww) {
      let {
        min: dw,
        max: xw
      } = ww;
      return xw === 1 / 0 ? `${dw}+` : `${dw}\u2013${xw-1}`
    }

    function Nd() {
      const {
        t: ww
      } = (0, Sw.I)();
      return (0, qw.jsxs)(qw.Fragment, {
        children: [(0, qw.jsx)(Vd.d, {
          children: ww("homePage:rankGuide")
        }), (0, qw.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, qw.jsxs)("table", {
            className: "RankGuide",
            children: [(0, qw.jsx)("thead", {
              children: (0, qw.jsxs)("tr", {
                children: [(0, qw.jsx)("th", {
                  scope: "col",
                  children: ww("homePage:rankGuideRank")
                }), (0, qw.jsx)("th", {
                  scope: "col",
                  children: ww("homePage:rankGuideMmr")
                })]
              })
            }), (0, qw.jsx)("tbody", {
              children: Rw().reverse().map((ww => (0, qw.jsxs)("tr", {
                children: [(0, qw.jsx)("th", {
                  scope: "row",
                  children: (0, qw.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, qw.jsx)(Yd, {
                      icon: ww.icon
                    }), (0, qw.jsx)(Md, {
                      name: ww.name,
                      color: ww.color
                    })]
                  })
                }), (0, qw.jsxs)("td", {
                  children: [(0, qw.jsx)("div", {
                    className: "RankGuideRange",
                    children: Id(ww)
                  }), ww.divisions.length > 0 && (0, qw.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: ww.divisions.map((ww => {
                      let {
                        shorthand: dw,
                        min: xw
                      } = ww;
                      return (0, qw.jsxs)("span", {
                        children: [dw, " ", xw]
                      }, dw)
                    }))
                  })]
                })]
              }, ww.name)))
            })]
          })
        })]
      })
    }
    let Pd = !1;

    function yd() {
      if (Pd) return;
      Pd = !0;
      nd.NotificationProvider.showCustomPopup({
        body: (0, qw.jsx)(Nd, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        Pd = !1
      }))
    }
    const Ed = Qw();

    function fd(ww) {
      return `rankedStandingLines:${ww}`
    }

    function Jd(ww, dw) {
      try {
        localStorage.setItem(fd(ww), String(dw))
      } catch {}
    }

    function pd(ww) {
      var dw;
      let {
        standing: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), Kw = Ed.find((ww => {
        let {
          name: dw
        } = ww;
        return dw === xw.tierName
      }));
      return (0, qw.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, qw.jsx)(Xw.b, {
          name: "pc" === xw.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, qw.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === xw.inputClass ? sw("homePage:rankedOnPc") : sw("homePage:rankedOnPhone")
        }), Kw && (0, qw.jsx)(Yd, {
          icon: Kw.icon
        }), null !== xw.tierName && null !== xw.tierColor ? (0, qw.jsx)(Md, {
          name: xw.tierName,
          color: xw.tierColor
        }) : (0, qw.jsx)("span", {
          children: sw("homePage:rankedUnranked")
        }), (0, qw.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (dw = xw.mmr) && void 0 !== dw ? dw : `${Math.min(xw.gamesPlayed,rw)}/${rw}`
        })]
      })
    }

    function Td(ww) {
      let {
        gameNameWithVariation: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), {
        userContext: sw,
        isUserContextUpdating: Kw
      } = (0, Pw.b)(), ow = (0, zw.Bb)(dw), vw = (0, zw.Ib)(dw) === ew && function(ww) {
        return Gw.includes(ww)
      }(ow), [Ow, Ww] = (0, Mw.useState)(null), Cw = `${sw.getPlayerName()}|${dw}`;
      (0, Mw.useEffect)((() => {
        let ww = !0;
        return vw && !Kw && async function(ww, dw) {
          try {
            const xw = await (0, Zw.postJsonWithMetricsCookiesAndJsonResponse)(`${Fw.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: dw
            }, {
              retries: 1
            }, ww.getMetricsCookies());
            return Array.isArray(null === xw || void 0 === xw ? void 0 : xw.standings) ? xw.standings : null
          } catch (xw) {
            return console.error("Failed to fetch ranked standing:", xw), null
          }
        }(sw, ow).then((xw => {
          ww && null !== xw && (Ww({
            key: Cw,
            standings: xw
          }), 0 === xw.length && Jd(dw, 0))
        })), () => {
          ww = !1
        }
      }), [vw, Kw, sw, ow, Cw, dw]);
      const Hw = (null === Ow || void 0 === Ow ? void 0 : Ow.key) === Cw ? Ow.standings : null,
        bw = (0, Mw.useRef)(null);
      if ((0, Mw.useLayoutEffect)((() => {
          bw.current && Jd(dw, function(ww) {
            const [dw, xw] = ww.querySelectorAll(".RankedStanding");
            return void 0 !== xw && xw.offsetTop > dw.offsetTop ? 2 : 1
          }(bw.current))
        }), [Hw, dw]), !vw) return null;
      if (null === Hw) {
        const ww = function(ww) {
          try {
            const dw = Number(localStorage.getItem(fd(ww)));
            return Number.isInteger(dw) && dw >= 0 && dw <= 2 ? dw : 0
          } catch {
            return 0
          }
        }(dw);
        return 0 === ww ? null : (0, qw.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": ww
          }
        })
      }
      return 0 === Hw.length ? null : (0, qw.jsxs)("button", {
        ref: bw,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: yd,
        children: [(0, qw.jsx)("span", {
          className: "RankedStandingsLabel",
          children: xw("homePage:rankGuide")
        }), Hw.map((ww => (0, qw.jsx)(pd, {
          standing: ww
        }, ww.inputClass)))]
      })
    }
    var Ud = xw(7883),
      Ad = xw(106),
      jd = xw(2100),
      hd = xw(7812),
      qd = xw(2385),
      ud = xw(2138),
      rd = xw(2125),
      ld = xw(2253),
      kd = xw(1425),
      Qd = xw(3283),
      Rd = xw(3440),
      zd = xw(816),
      ed = xw(156),
      Gd = xw(1390),
      Fd = xw(2164),
      Zd = xw(1248),
      Xd = xw(1239),
      Bd = xw(14),
      Ld = xw(5207),
      gd = xw(1382),
      wx = xw(125),
      dx = xw(5192),
      xx = xw(801),
      sx = xw(10255),
      Kx = xw(3215),
      ox = xw(2059);

    function vx(ww) {
      let {
        preview: dw,
        isBroken: xw
      } = ww;
      const sw = null === dw ? null : (0, vw.f)(dw, "small"),
        Kw = (0, ow.g)(null !== sw && void 0 !== sw ? sw : vw.m);
      return null === dw ? (0, qw.jsx)("div", {
        className: Yw()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: xw
        }),
        children: (0, qw.jsx)(Xw.b, {
          name: xw ? "triangle-exclamation" : "star"
        })
      }) : (0, qw.jsx)("div", {
        className: Yw()("FeaturedGamesPopupSlotThumbnail", Ww.i),
        style: (0, Ww.e)(Kw),
        role: "img",
        "aria-label": dw.name,
        children: (0, qw.jsx)(Ww.d, {
          image: Kw
        })
      })
    }

    function Ox(ww) {
      let {
        schematicId: dw,
        gameName: xw
      } = ww;
      const {
        userContext: sw
      } = (0, Pw.b)(), ow = (0, Kx.e)(), [vw, Ow] = (0, Mw.useState)(null), [Ww, Sw] = (0, Mw.useState)(null), [Cw, Hw] = (0, Mw.useState)(!1), bw = (0, Mw.useCallback)((() => {
        Sw(null), jd.d.getFeaturedGames(sw).then((ww => {
          ow.current && Ow(ww.slots)
        })).catch((ww => {
          console.error("Failed to get featured games", ww), ow.current && Sw("Failed to load featured games")
        }))
      }), [sw, ow]);
      (0, Mw.useEffect)((() => {
        bw()
      }), [bw]);
      const Dw = (ww, dw) => {
        Cw || (Hw(!0), jd.d.setFeaturedGame(sw, ww, dw).then((() => {
          ow.current && bw()
        })).catch((ww => {
          console.error("Failed to set featured game", ww), ow.current && Sw("Failed to update the featured slot")
        })).finally((() => {
          ow.current && Hw(!1)
        })))
      };
      return (0, qw.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, qw.jsx)(Vd.d, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !vw && !Ww && (0, qw.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, qw.jsx)(ox.b, {})
        }), Ww && (0, qw.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Ww
        }), vw && (0, qw.jsxs)(qw.Fragment, {
          children: [(0, qw.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: vw.map((ww => {
              const xw = ww.schematicId === dw,
                sw = null === ww.schematicId,
                {
                  categoryGroup: ow
                } = Kw.gb[ww.slotId];
              return (0, qw.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, qw.jsx)(vx, {
                  preview: ww.preview,
                  isBroken: !sw
                }), (0, qw.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, qw.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Kw.Qb)(ow), " \xb7 position", " ", (0, Kw.ib)(ww.slotId, Kw.wc) + 1, " of", " ", (0, Kw.uc)(ow, Kw.wc)]
                  }), sw && (0, qw.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !sw && null !== ww.preview && (0, qw.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ww.preview.name
                  }), !sw && null === ww.preview && (0, qw.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, qw.jsx)(Xw.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, qw.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [sw && (0, qw.jsxs)(mw.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Dw(ww.slotId, dw)
                    },
                    disabled: Cw,
                    children: [(0, qw.jsx)(Xw.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !sw && !xw && (0, qw.jsxs)(mw.Y, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Dw(ww.slotId, dw)
                    },
                    disabled: Cw,
                    children: [(0, qw.jsx)(Xw.b, {
                      name: "star"
                    }), " Replace"]
                  }), !sw && (0, qw.jsxs)(mw.P, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Dw(ww.slotId, null)
                    },
                    disabled: Cw,
                    children: [(0, qw.jsx)(Xw.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ww.slotId)
            }))
          }), (0, qw.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var Wx = xw(7881),
      Sx = xw(7682);
    const Cx = 8,
      Hx = 12;

    function bx(ww) {
      let {
        customLobbies: dw,
        favouriteLobbies: xw,
        toggleLikeLobby: sw,
        showReport: Kw
      } = ww;
      const [ow, vw] = (0, Mw.useState)(Cx);
      return (0, Mw.useEffect)((() => {
        if (ow >= dw.length) return;
        let ww = !0;
        return (0, Aw.f)().then((() => {
          ww && vw(ow + Hx)
        })), () => {
          ww = !1
        }
      }), [ow, dw.length]), (0, qw.jsx)(qw.Fragment, {
        children: dw.slice(0, ow).map((ww => (0, qw.jsx)(Sx.g, {
          customLobby: ww,
          favouriteLobbies: xw,
          toggleLikeLobby: sw,
          showReport: Kw
        }, ww.name)))
      })
    }
    var mx = xw(7690),
      Dx = xw(7709),
      Yx = xw(7675),
      tx = xw(2279),
      cx = xw(7855),
      Mx = xw(3301),
      nx = xw(1363),
      Vx = xw(2314);
    var Ix = xw(13716);
    var Nx = xw(131);
    const Px = {
      skyblock: [xw(13960).b]
    };
    var yx = xw(476);
    const Ex = {
      listedVariations: null,
      backgroundImage: vw.m,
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

    function fx(ww, dw) {
      const xw = wx.g[ww.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, vw.f)(ww, "large"),
        badges: (0, Hw.filterBadges)(null === xw || void 0 === xw ? void 0 : xw.badges),
        category: ww.gameCategory,
        title: void 0 !== (null === xw || void 0 === xw ? void 0 : xw.title) ? dw(xw.title) : ww.name,
        variationTitle: null,
        description: void 0 !== (null === xw || void 0 === xw ? void 0 : xw.description) ? dw(xw.description) : ww.description,
        ownerSocialPreviewWithoutLocation: "owner" in ww ? ww.owner : null,
        ccu: ww.ccu,
        favourites: ww.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in ww ? ww.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Jx(ww) {
      var dw, xw, sw;
      return null !== (dw = null !== (xw = (0, Nx.l)() ? function(ww) {
        for (const [dw, xw] of Object.entries(Px)) {
          const sw = [dw, ...xw.map((ww => (0, zw.Fb)(dw, ww)))];
          if (sw.includes(ww)) return sw
        }
        return null
      }(ww) : null) && void 0 !== xw ? xw : null === (sw = wx.c[ww]) || void 0 === sw ? void 0 : sw.listedVariations) && void 0 !== dw ? dw : null
    }
    const px = (0, dx.d)() ? (0, Mw.lazy)((() => Promise.all([xw.e(319), xw.e(314), xw.e(317), xw.e(321), xw.e(298)]).then((() => xw(44922))))) : null;

    function Tx() {
      const {
        gameNameWithVariation: ww
      } = (0, ud.C)();
      if ((0, Mw.useEffect)(tx.w, []), ww && (0, zd.s)(ww)) return (0, qw.jsx)(Ux, {
        urlId: ww
      }, ww);
      const dw = ww && (0, ed.m)(ww) ? ww : "firstParty";
      return (0, qw.jsx)(ax, {}, dw)
    }

    function Ux(ww) {
      let {
        urlId: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), {
        userContext: sw,
        isUserContextUpdating: Kw
      } = (0, Pw.b)(), ow = (0, Mw.useMemo)((() => (0, qd.k)(dw)), [dw]);
      (0, Mw.useMemo)((() => {
        if (null === ow) return;
        const ww = Zw.userContextManager.peekCurrentUserContext();
        (null !== ww ? jd.d.getGame(ww, ow.schematicId) : Zw.userContextManager.getCurrentUserContext().then((ww => jd.d.getGame(ww, ow.schematicId)))).catch((ww => {
          null === (0, jd.j)(ww) && console.error(`Failed to get the custom game ${ow.schematicId}`, ww), (0, qd.g)(dw)
        }))
      }), [ow, dw]);
      const [vw, Ow] = (0, Mw.useState)(null), Ww = (0, hd.b)();
      (0, Mw.useEffect)((() => {
        if (null !== ow || Kw) return;
        let ww = !0;
        return jd.d.getGameByUrlId(sw, dw).then((sw => {
          ww && (sw.takenDown ? ix(xw, sw) : Ow({
            urlId: dw,
            game: sw
          }))
        })).catch((sw => {
          const Kw = null !== (0, jd.j)(sw);
          Kw || console.error(`Failed to find the custom game with urlId ${dw}`, sw), ww && (Kw ? ix(xw, null) : (0, rd.navigateToHomePage)())
        })), () => {
          ww = !1
        }
      }), [dw, ow, Kw, sw, xw]);
      const Cw = null !== ow && void 0 !== ow ? ow : (null === vw || void 0 === vw ? void 0 : vw.urlId) === dw ? vw.game : null;
      return null !== Cw && Ww ? (0, qw.jsx)(ax, {
        gameNameWithVariation: (0, ed.z)(Cw.schematicId),
        knownCustomGame: Cw
      }, Cw.schematicId) : (0, qw.jsx)(Ud.d, {})
    }

    function ix(ww, dw) {
      (0, rd.navigateToHomePage)(), (0, Ix.h)(ww, dw)
    }

    function ax(ww) {
      var dw, xw, Ow, Dw, iw, aw, Aw, jw;
      let {
        gameNameWithVariation: hw,
        knownCustomGame: rw = null
      } = ww;
      const {
        t: lw
      } = (0, Sw.I)();
      (0, Ld.g)();
      const kw = (0, Ld.j)(),
        {
          userContext: Qw,
          isUserContextUpdating: Rw
        } = (0, Pw.b)(),
        ew = (0, Yx.d)(),
        Gw = (0, rd.useNavigatePreserveSearch)(),
        Fw = (0, ud.C)(),
        Zw = (0, Mw.useMemo)((() => hw ? {
          gameNameWithVariation: hw
        } : Fw), [hw, Fw]),
        Bw = (0, Zd.m)(Zw),
        Lw = (0, Mw.useMemo)((() => {
          const ww = function(ww) {
            var dw, xw;
            const sw = Jx(ww);
            if (!sw || 0 === sw.length || sw.includes(ww)) return ww;
            const Kw = Cw.k.getItem((0, Vw.m)(ww));
            return Kw && sw.includes(Kw) ? Kw : null !== (dw = null === (xw = wx.c[ww]) || void 0 === xw ? void 0 : xw.defaultListedVariation) && void 0 !== dw ? dw : sw[0]
          }(Bw.gameNameWithVariation);
          return ww === Bw.gameNameWithVariation ? Bw : {
            ...Bw,
            gameNameWithVariation: ww
          }
        }), [Bw]);
      (0, Mw.useEffect)((() => {
        const ww = Bw.gameNameWithVariation;
        Lw.gameNameWithVariation !== ww && ww !== (0, zw.Ib)(ww) && Gw((0, Uw.q)(Lw.gameNameWithVariation), {
          replace: !0
        })
      }), [Lw.gameNameWithVariation, Bw.gameNameWithVariation, Gw]);
      const gw = (0, Mx.q)({
        kind: "play",
        gameNameWithVariation: Lw.gameNameWithVariation,
        lobbyName: null
      });
      var wd;
      wd = Bw.gameNameWithVariation, (0, Mw.useEffect)((() => {
        if (!nx.g.has(wd)) return Vx.c.setViewingGame(wd), () => {
          Vx.c.setViewingGame(null)
        }
      }), [wd]);
      const [dd, xd] = (0, Mw.useState)(""), sd = Mw.useRef(null), [Kd, od] = (0, Mw.useState)(), vd = (0, ed.m)(Lw.gameNameWithVariation), Od = (0, Mw.useMemo)((() => vd ? null : function(ww, dw, xw) {
        var sw, Kw;
        const ow = wx.c[ww];
        return (0, yx.J)(ow) ? null : {
          listedVariations: Jx(ww),
          backgroundImage: (0, vw.k)(ww, (0, vw.e)(ow)),
          badges: (0, Hw.filterBadges)(ow.badges),
          category: ow.type,
          title: xw(ow.title),
          variationTitle: ow.variationTitle ? xw(ow.variationTitle) : null,
          description: xw(ow.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== dw ? null !== (sw = dw[ww]) && void 0 !== sw ? sw : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: ow.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: ow.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Kw = ow.canCreateCustomLobbies) || void 0 === Kw || Kw,
          countdownInformation: (0, Vw.l)(ww)
        }
      }(Lw.gameNameWithVariation, kw, lw)), [vd, Lw.gameNameWithVariation, kw, lw]), [Wd, Sd] = (0, Mw.useState)(!1), [Cd, Hd] = (0, Mw.useState)(null), [bd, md] = (0, Mw.useState)((() => rw ? fx(rw, lw) : Ex)), Dd = null !== Od && void 0 !== Od ? Od : bd, [Yd] = (0, Mw.useState)(Dd === Ex), td = (0, ow.g)(Dd.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: cd,
        recentlyPlayedCustomLobbies: Md
      } = (0, Mw.useMemo)((() => function(ww, dw, xw, sw) {
        var Kw;
        const ow = ww => {
            const xw = (0, ed.v)(ww),
              sw = dw.find((dw => "custom" === dw.type ? dw.schematicId === xw : dw.gameNameWithVariation === ww));
            return sw ? [...sw.recentLobbies] : []
          },
          vw = (0, Hw.getRecentGameNameWithVariationLobbiesKey)(ww),
          Ow = null !== (Kw = Cw.k.getItem(vw)) && void 0 !== Kw ? Kw : [],
          Ww = [...ow(ww), ...Ow],
          Sw = [];
        for (const Cw of Ww)(0, xx.D)(Cw) && !Sw.includes(Cw) && Sw.push(Cw);
        let bw = Ww;
        if (xw) {
          const ww = ow("classic_worlds"),
            dw = Ww.filter((dw => !ww.includes(dw)));
          bw = [...ww, ...dw]
        }
        const mw = [],
          Dw = !1 === sw ? [] : bw;
        for (const Cw of Dw)(0, xx.D)(Cw) || mw.includes(Cw) || mw.push(Cw);
        return {
          recentlyPlayedPublicLobbies: Sw,
          recentlyPlayedCustomLobbies: mw
        }
      }(Lw.gameNameWithVariation, ew, Dd.showWorldsInsteadOfCustomLobbies, Dd.canCreateCustomLobbies)), [Lw.gameNameWithVariation, ew, Dd.showWorldsInsteadOfCustomLobbies, Dd.canCreateCustomLobbies]), [Vd, Id] = (0, Mw.useState)(!0), [Nd, Pd] = (0, Mw.useState)([]), [yd, Ed] = (0, Mw.useState)(null), [fd, Jd] = (0, Mw.useState)("explore"), pd = (0, Mw.useRef)(!1), Ud = (0, Mw.useCallback)((ww => {
        (0, nw.unstable_batchedUpdates)((() => {
          od(ww), md((dw => ({
            ...fx(ww, lw),
            isFavourite: dw.isFavourite
          })))
        }))
      }), [lw]);
      (0, Mw.useEffect)((() => {
        null === Bd.c.get("gameEntrySource") && (0, Bd.k)("gameInformationPageDirect")
      }), []);
      const hd = (0, Mw.useRef)(null);
      (0, Mw.useEffect)((() => {
        const ww = ww => {
            hd.current = ww.target instanceof Element ? ww.target.closest("a, button") : null
          },
          dw = ww => {
            "Tab" === ww.key && (hd.current = null)
          };
        return document.addEventListener("pointerdown", ww, !0), document.addEventListener("keydown", dw, !0), () => {
          document.removeEventListener("pointerdown", ww, !0), document.removeEventListener("keydown", dw, !0)
        }
      }), []), (0, yw.b)("Enter", (ww => {
        const dw = ww.target instanceof Element ? ww.target : null;
        if (ww.defaultPrevented || null !== dw && void 0 !== dw && dw.closest("input, textarea, select")) return;
        const xw = null === dw || void 0 === dw ? void 0 : dw.closest("a, button");
        xw && xw !== hd.current || (ww.preventDefault(), Nx())
      })), (0, Ew.e)(rd.navigateToHomePage);
      const qd = cd.length > 0 || Md.length > 0,
        kd = cd[0],
        zd = gw.asksLeader || !Dd.useRejoinLastLobbyButton || 0 === cd.length,
        dx = vd && null === Dd.ownerSocialPreviewWithoutLocation,
        Kx = Qw.getPlayerName() === (null === Kd || void 0 === Kd || null === (dw = Kd.owner) || void 0 === dw ? void 0 : dw.name),
        ox = Qw.playerHasRank("developer") || Qw.playerHasRank("admin") && Kx ? (0, Gd.g)(Lw.gameNameWithVariation, !0) : null,
        vx = null !== (xw = null === (Ow = Dd.badges.find((ww => "event" === ww.type))) || void 0 === Ow ? void 0 : Ow.event) && void 0 !== xw ? xw : null,
        Cx = zd ? mw.m : mw.f,
        Hx = function(ww, dw, xw, sw) {
          const Kw = void 0 === dw || xw ? null : sw("homePage:rejoinLobbyNumber", {
            number: dw
          });
          return ww.length > 0 ? {
            target: ww,
            label: sw("general:join"),
            reserveLabel: Kw
          } : {
            target: dw,
            label: null !== Kw && void 0 !== Kw ? Kw : sw("general:join"),
            reserveLabel: null
          }
        }(dd, kd, !zd, lw),
        tx = (0, qw.jsx)(bw.g, {
          tooltipInner: (0, qw.jsx)("div", {
            children: lw("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, qw.jsx)(Cx, {
            className: "GameInformationButton",
            padDefaultFocus: zd,
            disabled: gw.requested,
            onClick: () => {
              Nx()
            },
            children: (0, qw.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [zd && !gw.requested && (0, qw.jsxs)(qw.Fragment, {
                children: [(0, qw.jsx)(Xw.b, {
                  name: "play"
                }), " "]
              }), (0, Mx.e)(lw, gw, "homePage:quickPlay")]
            })
          })
        });
      (0, Mw.useEffect)((() => {
        if (!vd || Rw) return;
        let ww = !0;
        const dw = (0, ed.v)(Lw.gameNameWithVariation);
        return jd.d.getGame(Qw, dw).then((dw => {
          ww && (dw.takenDown ? Hd({
            ownGame: dw
          }) : Ud(dw))
        })).catch((dw => {
          const xw = null !== (0, jd.j)(dw);
          xw || console.error("Failed to get Custom Game information", dw), ww && (xw ? Hd({
            ownGame: null
          }) : (0, rd.navigateToHomePage)())
        })), jd.d.getFavouriteGames(Qw).then((xw => {
          ww && md((ww => ({
            ...ww,
            isFavourite: xw.includes(dw)
          })))
        })).catch((dw => {
          console.error("Failed to get favourite games", dw), ww && Sd(!0)
        })), () => {
          ww = !1
        }
      }), [vd, Rw, Lw.gameNameWithVariation, Ud, Qw]), (0, Mw.useEffect)((() => {
        null !== Cd && ix(lw, Cd.ownGame)
      }), [Cd, lw]);
      const Ix = !vd && null === Od;

      function Nx(ww) {
        (0, Mx.m)(Lw.gameNameWithVariation, null !== ww && void 0 !== ww ? ww : null, "game_page", void 0 !== ww) || function(ww) {
          (0, cx.g)();
          const dw = void 0 === ww ? (0, Xd.e)() : null;
          Gw(null !== dw && void 0 !== dw ? dw : (0, Iw.c)(Lw.gameNameWithVariation, ww))
        }(ww)
      }(0, Mw.useEffect)((() => {
        Ix && (0, rd.navigateToHomePage)()
      }), [Ix]), (0, Mw.useEffect)((() => {
        if (!1 === Dd.canCreateCustomLobbies) return;
        let ww = !0;
        return null !== Dd.showWorldsInsteadOfCustomLobbies && !1 === Rw && (Id(!0), jd.d.getFavouriteLobbies(Qw).then((ww => {
          Ed(ww)
        })), jd.d.getOpenCustomLobbies(Qw, {
          gameNameWithVariation: Dd.showWorldsInsteadOfCustomLobbies ? "classic" : Lw.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === fd,
          onlyFavouriteLobbies: "favourite" === fd
        }).then((dw => {
          ww && (0, nw.unstable_batchedUpdates)((() => {
            Pd(dw), Id(!1)
          }))
        })).catch((dw => {
          console.error("Failed to get open custom lobbies", dw), ww && Id(!1)
        }))), () => {
          ww = !1
        }
      }), [Rw, Lw, fd, Dd.showWorldsInsteadOfCustomLobbies, Dd.canCreateCustomLobbies, Qw]);
      const Px = (0, Mw.useCallback)((async ww => {
          try {
            if (!yd) return;
            yd.includes(ww) ? (jd.d.unfavouriteLobby(Qw, ww), Ed(yd.filter((dw => dw !== ww)))) : (jd.d.favouriteLobby(Qw, ww).catch((ww => {
              console.error("Failed to favourite lobby", ww)
            })), Ed([...yd, ww]))
          } catch (dw) {
            console.error("Failed to like lobby", dw)
          }
        }), [Qw, yd]),
        Tx = (null === Kd || void 0 === Kd ? void 0 : Kd.schematicId) === (0, ed.v)(Bw.gameNameWithVariation) ? Kd : null,
        Ux = Tx && (0, Uw.v)(Bw.gameNameWithVariation, (ww => lw(ww)), Tx);
      (0, ld.h)(Tx && (0, Uw.q)(Bw.gameNameWithVariation, Tx));
      const ax = Ad.featureFlags.canUseCustomLobbies && !0 === Dd.canCreateCustomLobbies;
      (0, Mw.useEffect)((() => {
        ax && (0, Qd.h)()
      }), [ax]);
      const jx = (0, qw.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, qw.jsx)(uw, {
          gameNameWithVariation: Lw.gameNameWithVariation
        })
      });
      return (0, qw.jsx)(qw.Fragment, {
        children: (0, qw.jsxs)("article", {
          className: Yw()("GameInformation", {
            GameInformationFadeIn: Yd,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Dw = Dd.countdownInformation) || void 0 === Dw ? void 0 : Dw.type)
          }),
          children: [Ux && (0, qw.jsx)(Nw.d, {
            meta: Ux
          }), (0, qw.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, qw.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, qw.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, qw.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, qw.jsx)("div", {
                  className: Yw()("GameInformationTopBackgroundImage", Ww.i),
                  style: (0, Ww.e)(td),
                  children: (0, qw.jsx)(Ww.d, {
                    image: td
                  })
                })]
              }), (0, qw.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, qw.jsx)(Wx.b, {
                  gamePage: !0
                }), (0, qw.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, qw.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, qw.jsxs)("div", {
                      className: Yw()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: dx
                      }),
                      children: [Dd.badges.map((ww => (0, qw.jsx)(sw.e, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ww.type}`,
                        children: (0, qw.jsx)(pw.d, {
                          badge: ww
                        })
                      }, ww.type))), vd && (0, qw.jsx)(sw.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, qw.jsx)(Jw.c, {
                          text: (0, Kw.Gb)({
                            type: "playerCrafted"
                          })
                        })
                      }), Dd.category && (0, qw.jsx)(sw.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, qw.jsx)(Jw.c, {
                          text: [{
                            str: (0, Kw.Jb)(Dd.category).toUpperCase()
                          }]
                        })
                      }), null !== Dd.ccu && (0, qw.jsxs)(sw.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, qw.jsx)(Xw.b, {
                          name: "user"
                        }), (0, xx.J)(Dd.ccu), " online"]
                      }), null !== Dd.ownerSocialPreviewWithoutLocation && (0, qw.jsxs)(sw.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, qw.jsx)("span", {
                          children: "Made by"
                        }), (0, qw.jsx)(Rd.d, {
                          playerSocialPreview: {
                            ...Dd.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), dx && (0, qw.jsxs)(sw.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, qw.jsx)("span", {
                          children: "Made by"
                        }), (0, qw.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Dd.favourites && (null !== Dd.isFavourite || vd && !Wd) && (0, qw.jsx)(mw.v, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== pd.current && (pd.current = !0, null !== Dd.isFavourite)) {
                              const ww = (0, ed.v)(Lw.gameNameWithVariation);
                              let dw;
                              Dd.isFavourite ? (dw = -1, jd.d.unfavouriteGame(Qw, ww).catch((ww => {
                                console.error("Failed to get unfavourite game", ww)
                              })).finally((() => {
                                pd.current = !1
                              }))) : (dw = 1, jd.d.favouriteGame(Qw, ww).catch((ww => {
                                console.error("Failed to get favourite game", ww)
                              })).finally((() => {
                                pd.current = !1
                              }))), md((ww => ({
                                ...ww,
                                isFavourite: !ww.isFavourite
                              }))), md((ww => ({
                                ...ww,
                                favourites: ww.favourites + dw
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (iw = Dd.isFavourite) && void 0 !== iw && iw,
                        disabled: null === Dd.isFavourite,
                        className: Yw()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Dd.isFavourite
                        })
                      }, null === Dd.isFavourite ? "pending" : "known"), vd && !dx && Ad.featureFlags.useSocialFeatures && !Kx && (0, qw.jsx)(mx.b, {
                        targetType: "customGame",
                        targetId: (0, ed.v)(Lw.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), ox && (vd || (0, gd.f)(ox)) && (0, qw.jsxs)(mw.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Gw((0, Fd.r)(ox))
                        },
                        children: [(0, qw.jsx)(Xw.b, {
                          name: "star-christmas"
                        }), " ", lw("studio:viewInStudio")]
                      }), vd && Qw.playerHasRank("developer") && (0, qw.jsxs)(mw.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, sx.c)({
                            schematicId: (0, ed.v)(Lw.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, qw.jsx)(Xw.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), vd && Qw.playerHasRank("developer") && (0, qw.jsxs)(mw.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          nd.NotificationProvider.showCustomPopup({
                            body: () => (0, qw.jsx)(Ox, {
                              schematicId: (0, ed.v)(Lw.gameNameWithVariation),
                              gameName: Dd.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, qw.jsx)(Xw.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (aw = Dd.countdownInformation) || void 0 === aw ? void 0 : aw.type) && (0, qw.jsxs)(sw.e, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, qw.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, qw.jsx)(fw.c, {
                            toTime: Dd.countdownInformation.countdownToTime
                          })]
                        }), (0, qw.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Dd.countdownInformation.previewText
                        })]
                      })]
                    }, dx ? "pending" : "shown"), (0, qw.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, qw.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, qw.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Dd.title, " ", Dd.variationTitle && (null === (Aw = wx.c[Lw.gameNameWithVariation]) || void 0 === Aw ? void 0 : Aw.variationThumbnailUseBigRatio) && (0, qw.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Dd.variationTitle
                          })]
                        })
                      }), Dd.listedVariations && Dd.listedVariations.length > 1 && (0, qw.jsx)("div", {
                        className: Yw()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (jw = wx.c[Lw.gameNameWithVariation]) || void 0 === jw ? void 0 : jw.variationThumbnailUseBigRatio
                        }),
                        children: Dd.listedVariations.map((ww => {
                          var dw, xw;
                          return (0, qw.jsxs)(Ax, {
                            variation: ww,
                            isSelected: Lw.gameNameWithVariation === ww,
                            children: [null !== kw && (0, qw.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, qw.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, qw.jsx)(Xw.b, {
                                  name: "user"
                                }), " ", (0, xx.J)(null !== (dw = kw[ww]) && void 0 !== dw ? dw : 0)]
                              })
                            }), (0, qw.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: lw(null !== (xw = wx.c[ww].variationTitle) && void 0 !== xw ? xw : wx.c[ww].title)
                            }), (0, qw.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Hw.filterBadges)(wx.c[ww].badges).map((ww => (0, qw.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ww.type,
                                children: (0, qw.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, qw.jsx)(pw.d, {
                                    badge: ww
                                  })
                                })
                              }, ww.type)))
                            })]
                          }, ww)
                        }))
                      })]
                    }), Dd.description && (0, qw.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Dd.description
                    })]
                  }), !vd && (0, qw.jsx)(Td, {
                    gameNameWithVariation: Lw.gameNameWithVariation
                  }), (0, qw.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, qw.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!zd && (0, qw.jsx)(bw.g, {
                        tooltipInner: (0, qw.jsx)("div", {
                          children: lw("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, qw.jsx)(mw.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            Nx(kd)
                          },
                          children: (0, qw.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, qw.jsx)(Xw.b, {
                              name: "play"
                            }), " ", lw("homePage:rejoinLobbyNumber", {
                              number: kd
                            })]
                          })
                        })
                      }), zd && tx]
                    }), (0, qw.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!zd && tx, (0, qw.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, qw.jsx)(Xw.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, qw.jsx)(tw.b, {
                          className: "JoinLobbyInput",
                          placeholderText: lw("homePage:lobbyName"),
                          maxLength: xx.F,
                          domRef: sd,
                          onValueChange: ww => {
                            ww = (0, xx.gb)(ww), xd(ww)
                          },
                          onEnter: () => {
                            Nx(Hx.target)
                          }
                        }), (0, qw.jsx)(mw.f, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            Nx(Hx.target)
                          },
                          children: (0, qw.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, qw.jsx)("span", {
                              children: Hx.label
                            }), null !== Hx.reserveLabel && (0, qw.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Hx.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, qw.jsxs)("section", {
                      className: Yw()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !qd
                      }),
                      children: [(0, qw.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, qw.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, qw.jsx)(Xw.b, {
                            name: "clock-rotate-left"
                          }), qd && (0, qw.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: lw("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, qw.jsx)(Dx.e, {
                        lobbyGroups: [cd, Md],
                        onLobbyClick: ww => {
                          Nx(ww)
                        },
                        keyPrefix: Lw.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== vx && (0, qw.jsx)(Tw.e, {
                eventName: vx,
                children: px && !vd && (0, qw.jsx)(Mw.Suspense, {
                  fallback: null,
                  children: (0, qw.jsx)(px, {
                    gameNameWithVariation: Lw.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Dd.description && (0, qw.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Dd.description
              }), px && null === vx && !vd && (0, qw.jsx)(Mw.Suspense, {
                fallback: null,
                children: (0, qw.jsx)(px, {
                  gameNameWithVariation: Lw.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), ax && (0, qw.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, qw.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, qw.jsxs)("div", {
                  className: Yw()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Dd.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Dd.showWorldsInsteadOfCustomLobbies && (0, qw.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, qw.jsx)(Xw.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, qw.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, qw.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), lw("game:worlds")]
                    })]
                  }), !1 === Dd.showWorldsInsteadOfCustomLobbies && (0, qw.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, qw.jsx)(Xw.b, {
                      name: "joystick"
                    }), (0, qw.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, qw.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), lw("homePage:customLobbies")]
                    })]
                  }), (0, qw.jsx)(mw.Y, {
                    onClick: () => {
                      Jd("explore")
                    },
                    active: "explore" === fd,
                    children: lw("general:explore")
                  }), (0, qw.jsx)(mw.Y, {
                    onClick: () => {
                      Jd("favourite")
                    },
                    active: "favourite" === fd,
                    children: lw("homePage:favouriteLobbies")
                  }), (0, qw.jsx)(mw.Y, {
                    onClick: () => {
                      Jd("owned")
                    },
                    active: "owned" === fd,
                    children: lw("homePage:ownedLobbies")
                  })]
                }), (0, qw.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, qw.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, qw.jsx)(Sx.c, {
                      label: "Create",
                      gameNameWithVariation: Lw.gameNameWithVariation,
                      onClick: () => {
                        (0, Qd.d)(Lw.gameNameWithVariation)
                      }
                    }), !0 === Vd && (0, qw.jsx)(Sx.i, {}), !1 === Vd && (0, qw.jsx)(bx, {
                      customLobbies: Nd,
                      favouriteLobbies: yd,
                      toggleLikeLobby: Px,
                      showReport: Ad.featureFlags.useSocialFeatures && "owned" !== fd
                    })]
                  }), jx]
                })]
              })
            })]
          }), !ax && jx]
        })
      })
    }

    function Ax(ww) {
      let {
        variation: dw,
        isSelected: xw,
        children: Kw
      } = ww;
      const Sw = wx.c[dw],
        Hw = (0, vw.k)(dw, (0, vw.l)(Sw)),
        bw = (0, ow.g)(Hw),
        mw = (0, Ow.g)([(0, vw.h)(dw, (0, vw.e)(Sw))]);
      return (0, qw.jsxs)(sw.e, {
        as: rd.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, Uw.q)(dw),
        replace: !0,
        className: Yw()("GameInformationVariation", Ww.i, {
          SelectedGameInformationVariation: xw
        }),
        onClick: ww => {
          if (!(0, kd.d)(ww)) return;
          const xw = (0, Vw.m)(dw);
          Cw.k.setItem(xw, dw)
        },
        onMouseEnter: mw.start,
        onMouseLeave: mw.cancel,
        onFocus: mw.start,
        onBlur: mw.cancel,
        style: null !== bw.src ? {
          "--variation-art": `url(${bw.src})`
        } : void 0,
        children: [(0, qw.jsx)(Ww.d, {
          image: bw
        }), Kw]
      })
    }
  },
  10784: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      h: () => Sw
    });
    var sw = xw(8553);
    const Kw = "#35436e",
      ow = 3,
      vw = "#35436e",
      Ow = 4.5;

    function Ww(ww) {
      return Cw(ww, Kw, ow)
    }

    function Sw(ww) {
      return Cw(ww, vw, Ow)
    }

    function Cw(ww, dw, xw) {
      const Kw = Hw((0, sw.e)(dw)),
        ow = ww => {
          return dw = Hw(ww), sw = Kw, (Math.max(dw, sw) + .05) / (Math.min(dw, sw) + .05) >= xw;
          var dw, sw
        },
        vw = (0, sw.e)(ww);
      if (ow(vw)) return ww;
      for (let Ow = 5; Ow < 100; Ow += 5) {
        const ww = (0, sw.e)((0, sw.i)(vw.map((ww => ww + (255 - ww) * Ow / 100))));
        if (ow(ww)) return (0, sw.i)(ww)
      }
      return "#ffffff"
    }

    function Hw(ww) {
      const [dw, xw, sw] = ww.map((ww => {
        const dw = ww / 255;
        return dw <= .03928 ? dw / 12.92 : ((dw + .055) / 1.055) ** 2.4
      }));
      return .2126 * dw + .7152 * xw + .0722 * sw
    }
  },
  10255: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Vw
    });
    var sw = xw(66),
      Kw = xw(2053),
      ow = xw(2100),
      vw = xw(3215),
      Ow = xw(1473),
      Ww = xw(2059),
      Sw = xw(1912),
      Cw = xw(1943),
      Hw = xw(1412),
      bw = xw.n(Hw),
      mw = xw(10249),
      Dw = xw(1446);

    function Yw(ww) {
      let {
        info: dw,
        className: xw
      } = ww;
      const {
        statusText: sw,
        rowText: Kw
      } = (0, mw.f)();
      return (0, Dw.jsxs)("div", {
        className: bw()("GameApprovalInfoDetails", xw),
        children: [(0, Dw.jsxs)("div", {
          className: bw()("GameApprovalInfoSummary", dw.overallPassed ? "Passed" : "Failed"),
          children: [(0, Dw.jsx)(Cw.b, {
            name: dw.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Dw.jsx)("span", {
            children: sw(dw.status)
          })]
        }), dw.rows.length > 0 && (0, Dw.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: dw.rows.map((ww => {
            const {
              label: dw,
              value: xw
            } = Kw(ww);
            return (0, Dw.jsxs)("div", {
              className: bw()("GameApprovalInfoRow", ww.passed ? "Passed" : "Failed"),
              children: [(0, Dw.jsx)(Cw.b, {
                name: ww.passed ? "check" : "xmark"
              }), (0, Dw.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Dw.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: dw
                }), null !== xw && (0, Dw.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: xw
                })]
              })]
            }, ww.kind)
          }))
        })]
      })
    }
    var tw = xw(1567),
      Mw = xw(1897),
      nw = xw(1685);

    function Vw(ww) {
      Mw.NotificationProvider.showCustomPopup({
        body: () => (0, Dw.jsx)(Iw, {
          ...ww
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Iw(ww) {
      let {
        schematicId: dw,
        canOverride: xw,
        onApprovalChanged: Hw
      } = ww;
      const {
        t: bw
      } = (0, tw.I)(), {
        userContext: mw
      } = (0, Ow.b)(), Mw = (0, vw.e)(), [Vw, Iw] = (0, sw.useState)(null), [Nw, Pw] = (0, sw.useState)(null), [yw, Ew] = (0, sw.useState)(!1), fw = (0, sw.useCallback)((() => {
        Pw(null), ow.d.getGameApprovalInfo(mw, dw).then((ww => {
          Mw.current && Iw(ww)
        })).catch((ww => {
          console.error("Failed to get game approval info", ww), Mw.current && Pw(bw("studio:approvalLoadFailed"))
        }))
      }), [mw, dw, Mw, bw]);
      (0, sw.useEffect)((() => {
        fw()
      }), [fw]);
      const Jw = ww => {
        yw || (Ew(!0), ow.d.setGameApproval(mw, dw, ww).then((() => {
          null === Hw || void 0 === Hw || Hw(), Mw.current && fw()
        })).catch((ww => {
          console.error("Failed to set game approval", ww)
        })).finally((() => {
          Mw.current && Ew(!1)
        })))
      };
      return (0, Dw.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Dw.jsx)(nw.d, {
          role: "heading",
          "aria-level": 1,
          children: bw("studio:approvalTitle")
        }), !Vw && !Nw && (0, Dw.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Dw.jsx)(Ww.b, {})
        }), Nw && (0, Dw.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Nw
        }), Vw && (0, Dw.jsxs)(Dw.Fragment, {
          children: [(0, Dw.jsx)(Yw, {
            info: Vw
          }), xw && (0, Dw.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== Vw.manualOverride && (0, Dw.jsx)(Sw.g, {
              tooltipInner: (0, Dw.jsx)("div", {
                children: bw("studio:approvalApproveTooltip")
              }),
              children: (0, Dw.jsxs)(Kw.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Jw(!0)
                },
                disabled: yw,
                children: [(0, Dw.jsx)(Cw.b, {
                  name: "check"
                }), " ", bw("studio:approvalApprove")]
              })
            }), !1 !== Vw.manualOverride && (0, Dw.jsx)(Sw.g, {
              tooltipInner: (0, Dw.jsx)("div", {
                children: bw("studio:approvalDenyTooltip")
              }),
              children: (0, Dw.jsxs)(Kw.P, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Jw(!1)
                },
                disabled: yw,
                children: [(0, Dw.jsx)(Cw.b, {
                  name: "xmark"
                }), " ", bw("studio:approvalDeny")]
              })
            }), null !== Vw.manualOverride && (0, Dw.jsx)(Sw.g, {
              tooltipInner: (0, Dw.jsx)("div", {
                children: bw("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Dw.jsxs)(Kw.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Jw(null)
                },
                disabled: yw,
                children: [(0, Dw.jsx)(Cw.b, {
                  name: "arrows-rotate"
                }), " ", bw("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  10249: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow,
      f: () => vw
    });
    var sw = xw(161),
      Kw = xw(1567);
    const ow = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function vw() {
      const {
        t: ww,
        selectedLanguage: dw
      } = (0, Kw.I)();
      return {
        statusText: dw => ww(ow[dw]),
        rowText: xw => {
          const ow = (ww, xw) => (0, sw.X)((0, Kw.t)(dw.code, ww), 0, xw),
            vw = (dw, xw) => null === xw ? dw : ww("studio:approvalWithMinDays", {
              value: dw,
              days: xw
            }),
            Ow = dw => {
              let {
                state: xw,
                sinceMs: Kw,
                minDays: Ow
              } = dw;
              switch (xw) {
                case "none":
                  return ww("studio:approvalNoBanOrMute");
                case "ended":
                  return vw(ow("studio:approvalSinceUnbannedLabel", Kw), Ow);
                case "running":
                  return vw(ww("studio:approvalBannedOrMutedNow", {
                    time: (0, sw.$)(-Kw)
                  }), Ow);
                case "permanent":
                  return ww("studio:approvalPermanentlyBannedOrMuted")
              }
            };
          switch (xw.kind) {
            case "ownerAccountAge": {
              const dw = xw.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ww("studio:approvalAccountAgeLabel"),
                value: vw(ww(dw, {
                  age: ow(dw, xw.accountAgeMs)
                }), xw.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ww("studio:approvalSinceUnbannedLabel"), value: Ow(xw)
              };
            case "reportHold": {
              const {
                detail: dw
              } = xw;
              if (null === dw) return {
                label: ww("studio:approvalUnderInvestigation"),
                value: null
              };
              const sw = dw.weightedReporters.toFixed(1),
                Kw = dw.threshold.toFixed(1),
                vw = ww("studio:approvalReportHoldLabel", {
                  hours: dw.windowHours
                });
              if (null === dw.heldUntil) return {
                label: vw,
                value: ww("studio:approvalReportHoldValue", {
                  weightedReporters: sw,
                  threshold: Kw
                })
              };
              const Ow = "studio:approvalReportHoldValueHeld";
              return {
                label: vw,
                value: ww(Ow, {
                  weightedReporters: sw,
                  threshold: Kw,
                  time: ow(Ow, dw.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Ow(ww) {
      return null === ww.manualOverride && ww.rows.some((ww => "reportHold" === ww.kind && !ww.passed))
    }
  },
  13716: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => tw,
      h: () => Mw
    });
    var sw = xw(456),
      Kw = xw(952),
      ow = xw(156),
      vw = xw(1390),
      Ow = xw(801),
      Ww = xw(2826),
      Sw = xw(3303),
      Cw = xw(2100),
      Hw = xw(1897),
      bw = xw(1481),
      mw = xw(13707),
      Dw = xw(2125),
      Yw = xw(2164);

    function tw(ww, dw) {
      const xw = !0 === dw.debugResult.gameRefused,
        ow = xw || dw.code === sw.n.REQUEST_TO_MATCHMAKING ? (0, mw.o)(dw.message) : null;
      if (null !== ow) return Nw(ww, ww((0, mw.v)(ow)), ww(mw.r[ow])), !0;
      if (xw) return async function(ww) {
        const {
          gameNameWithVariation: dw,
          lobbyName: xw,
          shownLobbyName: sw
        } = Ww.gameBridge.latest("connectedGame"), Kw = "classic" === dw && (0, Ow.y)(xw) ? sw : await (0, Sw.i)(ww, dw, xw);
        return "" !== Kw ? ww("general:cantJoinGame", {
          game: Kw
        }) : ww("general:cantJoinThisGame")
      }(ww).then((xw => {
        Nw(ww, xw, dw.message)
      })), !0;
      const {
        joinFailure: vw
      } = dw.debugResult, Cw = "refused" === (null === vw || void 0 === vw ? void 0 : vw.at) ? vw.code : null;
      return Cw === Kw.b.reviewLobbyEmpty.code ? (Nw(ww, ww("general:cantJoinThisGame"), Kw.b.reviewLobbyEmpty.text), !0) : Cw === Kw.b.schematicNotPublished.code ? (async function(ww, dw) {
        const xw = nw(),
          sw = await Iw(xw);
        if (null === sw || sw.gamePublished || !await async function(ww) {
            const dw = await bw.userContextManager.getCurrentUserContext();
            return !dw.playerHasRank("developer") || dw.getPlayerName() === ww.owner.name
          }(sw)) return void Nw(ww, ww("general:cantJoinThisGame"), dw);
        await Vw(ww, "rocket-launch", ww("studio:gameNotPublishedTitle", {
          game: sw.name
        }), ww("studio:publishInStudio"), xw)
      }(ww, dw.message), !0) : (Cw === Kw.b.schematicBanned.code || Cw === Kw.b.customGameTakenDown.code) && (Iw(nw()).then((dw => {
        Mw(ww, dw)
      })), !0)
    }

    function Mw(ww, dw) {
      !0 !== (null === dw || void 0 === dw ? void 0 : dw.takenDown) ? Nw(ww, ww("general:cantJoinThisGame"), Kw.b.customGameTakenDown.text) : Vw(ww, "lock", ww("studio:gameTakenDownTitle", {
        game: dw.name
      }), ww("studio:viewInStudio"), dw.schematicId)
    }

    function nw() {
      return (0, ow.v)(Ww.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Vw(ww, dw, xw, sw, Kw) {
      !0 === await Hw.NotificationProvider.showPromptPopup({
        icon: dw,
        title: xw,
        confirmText: sw,
        cancelText: ww("general:cancel")
      }).getResult() && (0, Dw.navigatePreserveSearch)((0, Yw.r)((0, vw.c)(Kw), "manage"))
    }
    async function Iw(ww) {
      try {
        return await Cw.d.getGame(await bw.userContextManager.getCurrentUserContext(), ww, !0)
      } catch (dw) {
        return (0, Cw.g)(dw) || console.error(`Failed to get game ${ww}`, dw), null
      }
    }

    function Nw(ww, dw, xw) {
      Hw.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: dw,
        subtitle: xw,
        confirmText: ww("general:ok"),
        cancelText: ""
      })
    }
  },
  8553: (ww, dw, xw) => {
    function sw(ww) {
      return `#${[0,1,2].map((dw=>Math.round(Math.min(255,Math.max(0,ww[dw]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Kw(ww) {
      return [parseInt(ww.slice(1, 3), 16), parseInt(ww.slice(3, 5), 16), parseInt(ww.slice(5, 7), 16)]
    }
    xw.d(dw, {
      e: () => Kw,
      i: () => sw
    })
  },
  13707: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => Ww,
      i: () => vw,
      l: () => Cw,
      o: () => Hw,
      r: () => mw,
      v: () => bw
    });
    var sw = xw(952),
      Kw = xw(8669);

    function ow(ww) {
      return vw(ww) === sw.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function vw(ww) {
      return "object" === typeof ww && null !== ww ? ww.code : void 0
    }
    const Ow = new Set([sw.b.failedConnectionArgs.code, sw.b.failedConnectionArgs2.code, sw.b.failedConnectionArgs4.code, sw.b.failedConnectionArgs5.code]);

    function Ww(ww) {
      return "refused" === (null === ww || void 0 === ww ? void 0 : ww.at) && Ow.has(ww.code)
    }
    let Sw = 0;

    function Cw() {
      return Sw++, 1 === Sw ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Hw(ww) {
      var dw;
      return null !== (dw = Object.keys(Kw.b).find((dw => Kw.b[dw] === ww))) && void 0 !== dw ? dw : null
    }

    function bw(ww) {
      return "notWhitelisted" === ww ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const mw = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13918: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow
    });
    let sw = null,
      Kw = null;

    function ow() {
      return sw ??= Promise.all([xw.e(312), xw.e(1)]).then((() => xw(45021))).then((ww => (Kw = ww, ww)), (ww => {
        throw sw = null, ww
      })), sw
    }
  },
  13960: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      d: () => sw
    });
    const sw = "skyblockSkills",
      Kw = "skills_test_gym"
  },
  8669: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => ow,
      E: () => Ow,
      H: () => Sw,
      b: () => vw,
      f: () => Kw,
      j: () => Hw,
      l: () => bw,
      m: () => tw,
      q: () => Ww,
      r: () => sw,
      t: () => mw,
      x: () => Dw,
      z: () => Yw
    });
    const sw = ["public", "unlisted", "private"],
      Kw = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      ow = 20,
      vw = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Ow = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ww = ["default", "customSchematic"],
      Sw = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Cw = ["survival", "peaceful", "creative"],
      Hw = ["default", "flat", "twoDimensions", "skyGrid"],
      bw = ["dayNight", "fallDamage", "survivalGuns"],
      mw = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Dw(ww) {
      return Cw.includes(ww)
    }

    function Yw(ww) {
      return Hw.includes(ww)
    }
    const tw = ["global", "perLobby", "none"]
  },
  13924: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  13927: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  13934: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  10100: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10108: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10115: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  13943: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  13952: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);