export const id = 131;
export const ids = [131, 151];
export const modules = {
  13907: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Jm
    });
    var am = Qm(1523),
      Xm = Qm(1346),
      Om = Qm(1349),
      nm = Qm.n(Om),
      gm = Qm(54),
      Ym = Qm(1994),
      cm = Qm(5862),
      Km = Qm(1469),
      ym = Qm(3400),
      em = Qm(1949),
      Fm = Qm(3392),
      bm = Qm(5508),
      Vm = Qm(5911),
      Dm = Qm(1394),
      um = Qm(1375);
    const Pm = 15e3,
      tm = 2500;

    function Jm(mm) {
      var xm;
      let {
        eventName: Qm,
        inPlace: Om = !1,
        children: Jm
      } = mm;
      const {
        t: Zm
      } = (0, Km.A)(), km = Xm.f[Qm], [om, Sm] = (0, gm.useState)((() => Date.now() >= km.endsAt.getTime())), [Tm, rm] = (0, gm.useState)("overall"), dm = function(mm, xm) {
        const {
          userContext: Qm,
          isUserContextUpdating: am
        } = (0, Dm.d)(), Xm = `${mm}:${xm}`, [Om, nm] = (0, gm.useState)({
          requestKey: Xm,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, gm.useEffect)((() => {
          if (am) return;
          let Om, gm = !1;
          const cm = async () => {
            if ("visible" === document.visibilityState) try {
              const am = await Ym.b.getGameEventLeaderboard(Qm, {
                event: mm,
                scope: xm
              });
              gm || nm({
                requestKey: Xm,
                leaderboard: {
                  status: "loaded",
                  leaderboard: am
                }
              })
            } catch {
              gm || nm((mm => mm.requestKey === Xm && "loaded" === mm.leaderboard.status ? mm : {
                requestKey: Xm,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            gm || (Om = setTimeout(cm, Pm))
          };
          return cm(), () => {
            gm = !0, clearTimeout(Om)
          }
        }), [mm, xm, Xm, Qm, am]), Om.requestKey === Xm ? Om.leaderboard : {
          status: "loading"
        }
      }(Qm, Tm), sm = function(mm) {
        const xm = (0, gm.useRef)(null),
          Qm = (0, gm.useRef)(0),
          am = (0, gm.useRef)(),
          [Xm, Om] = (0, gm.useState)({});
        return (0, gm.useEffect)((() => {
          const Xm = null === mm || void 0 === mm ? void 0 : mm.entries;
          if (!Xm) return;
          const nm = new Map(Xm.map((mm => [mm.player.name, mm.value]))),
            gm = xm.current;
          if (xm.current = nm, null === gm) return;
          const Ym = {};
          for (const [mm, xm] of nm) {
            const am = gm.get(mm);
            void 0 !== am && xm > am && (Ym[mm] = {
              amount: xm - am,
              key: Qm.current++
            })
          }
          0 !== Object.keys(Ym).length && (Om(Ym), clearTimeout(am.current), am.current = setTimeout((() => {
            Om({})
          }), tm))
        }), [mm]), (0, gm.useEffect)((() => () => {
          clearTimeout(am.current)
        }), []), Xm
      }("loaded" === dm.status ? dm.leaderboard : null), Gm = function(mm) {
        const [xm, Qm] = (0, gm.useState)(null), am = "loaded" === mm.status ? mm.leaderboard.goalProgress : void 0;
        return (0, gm.useEffect)((() => {
          am && Qm(am)
        }), [am]), xm
      }(dm), fm = ym.c[`profileEffect_${km.prizePack}`], hm = fm ? null : (0, cm.b)(km.prizePack);
      if (om) return null;
      const Um = "loaded" === dm.status ? dm.leaderboard : null,
        Nm = null !== (xm = null === Um || void 0 === Um ? void 0 : Um.entries) && void 0 !== xm ? xm : null,
        wm = null !== Um && void 0 !== Um && Um.own && null !== Nm && !Nm.some((mm => mm.isOwn)) ? Um.own : null;
      return (0, um.jsx)("section", {
        className: nm()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: Om
        }),
        children: (0, um.jsxs)(am.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, um.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, um.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, um.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, um.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Zm("gameEvents:live")]
              }), (0, um.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Zm("gameEvents:endsIn"), (0, um.jsx)(bm.e, {
                  toTime: km.endsAt,
                  onReachEndOfCountdown: () => {
                    Sm(!0)
                  }
                })]
              })]
            }), (0, um.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Zm(km.titleKey)
            }), km.descriptionKey && (0, um.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Zm(km.descriptionKey)
            }), (0, um.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, um.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(fm || hm) && (0, um.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [fm && (0, um.jsx)(fm, {}), hm && (0, um.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: hm,
                    alt: ""
                  })]
                }), (0, um.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, um.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Zm("gameEvents:prize")
                  }), (0, um.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Zm(km.prizeNameKey)
                  })]
                })]
              }), (0, um.jsx)(Am, {
                event: km,
                progress: Gm
              })]
            })]
          }), (0, um.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, um.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, um.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Zm(km.leaderboard.titleKey)
              }), (0, um.jsx)(Vm.d, {
                ariaLabel: Zm("gameEvents:leaderboardScope"),
                options: Xm.c.map((mm => ({
                  value: mm,
                  label: Zm(`gameEvents:${mm}Scope`)
                }))),
                value: Tm,
                onChange: rm
              })]
            }), "loading" === dm.status && (0, um.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, um.jsx)(em.c, {})
            }), ("unavailable" === dm.status || "loaded" === dm.status && null === Nm) && (0, um.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Zm("gameEvents:leaderboardUnavailable")
            }), null !== Nm && 0 === Nm.length && (0, um.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Zm("friends" === Tm ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Nm && Nm.length > 0 && (0, um.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Nm.map((mm => {
                const xm = sm[mm.player.name];
                return (0, um.jsxs)("li", {
                  className: nm()("GameEventPanelRow", {
                    GameEventPanelRowOwn: mm.isOwn,
                    GameEventPanelRowTop: mm.rank <= 3
                  }),
                  children: [(0, um.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", mm.rank]
                  }), (0, um.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, um.jsx)(Fm.f, {
                      playerSocialPreview: {
                        ...mm.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== xm && (0, um.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", xm.amount.toLocaleString()]
                  }, xm.key), (0, um.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: mm.value.toLocaleString()
                  })]
                }, mm.player.name)
              }))
            }), wm && (0, um.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, um.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", wm.rank.toLocaleString()]
              }), (0, um.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Zm("gameEvents:yourPlace")
              }), (0, um.jsx)("span", {
                className: "GameEventPanelScore",
                children: wm.value.toLocaleString()
              })]
            })]
          }), Jm]
        })
      })
    }

    function Am(mm) {
      let {
        event: xm,
        progress: Qm
      } = mm;
      const {
        t: am
      } = (0, Km.A)(), Xm = null !== Qm && xm.prizeGoals.some(((mm, xm) => Qm[xm] >= mm.target));
      let Om = 1 === xm.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Xm && (Om = "gameEvents:prizeEarned"), (0, um.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, um.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: am(Om)
        }), (0, um.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: xm.prizeGoals.map(((mm, xm) => {
            const Xm = null === Qm ? null : Math.min(Qm[xm], mm.target);
            return (0, um.jsxs)(gm.Fragment, {
              children: [xm > 0 && (0, um.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: am("gameEvents:goalsOr")
              }), (0, um.jsxs)("div", {
                className: nm()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Xm === mm.target
                }),
                children: [(0, um.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: am(mm.labelKey)
                }), (0, um.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, um.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Xm && void 0 !== Xm ? Xm : 0) / mm.target * 100 + "%"
                    }
                  }), null !== Xm && (0, um.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Xm.toLocaleString(), " / ", mm.target.toLocaleString()]
                  })]
                })]
              })]
            }, mm.board)
          }))
        })]
      })
    }
  },
  13899: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => TQ
    });
    var am = Qm(1523),
      Xm = Qm(454),
      Om = Qm(6055),
      nm = Qm(6025),
      gm = Qm(6068),
      Ym = Qm(7164),
      cm = Qm(1469),
      Km = Qm(32),
      ym = Qm(2403),
      em = Qm(1809),
      Fm = Qm(1934),
      bm = Qm(1349),
      Vm = Qm.n(bm),
      Dm = Qm(2307),
      um = Qm(54),
      Pm = Qm(63),
      tm = Qm(3233),
      Jm = Qm(104),
      Am = Qm(2127),
      Zm = Qm(1394),
      km = Qm(6771),
      om = Qm(7705),
      Sm = Qm(5508),
      Tm = Qm(2653),
      rm = Qm(7149),
      dm = Qm(13907),
      sm = Qm(2042),
      Gm = Qm(2093),
      fm = Qm(1330),
      hm = Qm(1139),
      Um = Qm(1218),
      Nm = Qm(7145),
      wm = Qm(1375);

    function Im(mm) {
      let {
        gameNameWithVariation: xm
      } = mm;
      const Qm = (0, sm.z)(xm),
        [am, Xm] = (0, um.useState)(null);
      if ((0, um.useEffect)((() => {
          if (!Qm) return;
          let mm = !0;
          return Promise.all([(0, Gm.g)(Qm), (0, hm.c)()]).then((xm => {
            let [Qm] = xm;
            mm && Xm(Qm)
          })).catch((mm => {
            console.error(`Failed to load the page copy for ${Qm.name}`, mm)
          })), () => {
            mm = !1
          }
        }), [Qm]), !Qm || !am || am.name !== Qm.name) return null;
      const Om = (0, Gm.c)(am),
        nm = new Set((0, fm.e)((0, Um.p)()).map((mm => (0, sm.t)(mm)))),
        gm = am.similarGames.filter((mm => nm.has((0, sm.t)(mm))));
      return (0, wm.jsx)("div", {
        className: "GamePageContent",
        children: (0, wm.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, wm.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, wm.jsx)("h2", {
              children: Om.whatIs
            }), am.whatIs.map((mm => (0, wm.jsx)("p", {
              children: mm
            }, mm)))]
          }), (0, wm.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, wm.jsx)("h2", {
              children: Om.howToPlay
            }), am.howToPlay.map((mm => (0, wm.jsx)("p", {
              children: mm
            }, mm)))]
          }), (0, wm.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, wm.jsx)("h2", {
              children: Om.features
            }), (0, wm.jsx)("ul", {
              children: am.features.map((mm => (0, wm.jsx)("li", {
                children: mm
              }, mm)))
            })]
          }), (0, wm.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, wm.jsx)("h2", {
              children: Om.tips
            }), (0, wm.jsx)("ul", {
              children: am.tips.map((mm => (0, wm.jsx)("li", {
                children: mm
              }, mm)))
            })]
          }), (0, wm.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, wm.jsx)("h2", {
              children: Om.faq
            }), am.faq.map((mm => {
              let {
                question: xm,
                answer: Qm
              } = mm;
              return (0, wm.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, wm.jsx)("h3", {
                  children: xm
                }), (0, wm.jsx)("p", {
                  children: Qm
                })]
              }, xm)
            }))]
          }), gm.length > 0 && (0, wm.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, wm.jsx)("h2", {
              children: Om.similarGames
            }), (0, wm.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: gm.map((mm => (0, wm.jsx)("li", {
                children: (0, wm.jsx)(Nm.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: mm
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, mm)))
            })]
          })]
        })
      })
    }
    const Em = 3,
      Bm = [{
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
      pm = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function lm() {
      const mm = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bm].sort(((mm, xm) => mm.mmr - xm.mmr)),
        xm = [];
      for (let Om = 0; Om < mm.length; Om++) {
        var Qm, am, Xm;
        const nm = null !== (Qm = mm[Om].divisions) && void 0 !== Qm ? Qm : 1,
          gm = mm[Om].mmr,
          Ym = null !== (am = null === (Xm = mm[Om + 1]) || void 0 === Xm ? void 0 : Xm.mmr) && void 0 !== am ? am : 1 / 0;
        for (let Qm = 0; Qm < nm; Qm++) xm.push({
          name: 1 === nm ? mm[Om].name : `${mm[Om].name} ${pm[Qm]}`,
          shorthand: 1 === nm ? "" : pm[Qm],
          color: mm[Om].color,
          icon: mm[Om].icon,
          min: 1 === nm ? gm : Math.round(gm + (Ym - gm) * Qm / nm),
          max: 1 === nm ? Ym : Math.round(gm + (Ym - gm) * (Qm + 1) / nm)
        })
      }
      return xm
    }

    function Mm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lm();
      const xm = [];
      for (const Qm of mm) {
        const mm = "" === Qm.shorthand ? Qm.name : Qm.name.slice(0, -(Qm.shorthand.length + 1)),
          am = xm[xm.length - 1];
        (null === am || void 0 === am ? void 0 : am.name) === mm ? am.tiers.push(Qm) : xm.push({
          name: mm,
          tiers: [Qm]
        })
      }
      return xm.map((mm => {
        let {
          name: xm,
          tiers: Qm
        } = mm;
        const {
          color: am,
          icon: Xm,
          min: Om
        } = Qm[0];
        return {
          name: xm,
          color: am,
          icon: Xm,
          min: Om,
          max: Qm[Qm.length - 1].max,
          divisions: Qm.length > 1 ? Qm : []
        }
      }))
    }
    var im = Qm(135);
    lm();
    const Wm = "bedwars",
      jm = ["4v4", "1v1"];
    var qm = Qm(1485),
      zm = Qm(1397);
    var Lm = Qm(1835),
      Cm = Qm(10850),
      Rm = Qm(13911),
      Hm = Qm(8010),
      mx = Qm(8024),
      xx = Qm(8027),
      Qx = Qm(13920),
      ax = Qm(13927),
      Xx = Qm(13934),
      Ox = Qm(10127),
      nx = Qm(10129),
      gx = Qm(10137),
      Yx = Qm(13939);
    const vx = {
        "Wood Sword": Qm(13944),
        "Iron Bar": gx,
        "Gold Bar": nx,
        Diamond: Ox,
        Moonstone: Yx,
        "Magma Golem Head": Xx,
        "Draugr Knight Head": ax
      },
      cx = {
        Dirt: {
          top: Hm,
          left: Hm,
          right: Hm,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: xx,
          left: mx,
          right: mx,
          itemType: "CubeBlock"
        },
        Stone: {
          top: Qx,
          left: Qx,
          right: Qx,
          itemType: "CubeBlock"
        }
      },
      Kx = 96,
      yx = 5,
      ex = new Map;
    const Fx = Bm[Bm.length - 1].name;

    function bx(mm) {
      let {
        icon: xm
      } = mm;
      return Object.hasOwn(cx, xm) ? (0, wm.jsx)(Vx, {
        icon: xm
      }, xm) : (0, wm.jsx)(Dx, {
        url: vx[xm]
      })
    }

    function Vx(mm) {
      let {
        icon: xm
      } = mm;
      const [Qm, am] = (0, um.useState)(null), [Xm, Om] = (0, um.useState)(!1);
      return (0, um.useEffect)((() => {
        let mm = !0;
        return function(mm) {
          let xm = ex.get(mm);
          return void 0 === xm && (xm = (0, Rm.e)().then((xm => {
            let {
              drawBlockIcon: Qm
            } = xm;
            return Qm(mm, Kx, yx, (() => cx[mm]))
          })).then((mm => mm.toDataURL())), ex.set(mm, xm), xm.catch((() => {
            ex.delete(mm)
          }))), xm
        }(xm).then((xm => {
          mm && am(xm)
        }), (Qm => {
          console.error(`Failed to draw the ranked tier icon ${xm}`, Qm), mm && Om(!0)
        })), () => {
          mm = !1
        }
      }), [xm]), (0, wm.jsx)(Dx, {
        url: null !== Qm && void 0 !== Qm ? Qm : Xm ? cx[xm].left : void 0,
        smooth: null !== Qm
      })
    }

    function Dx(mm) {
      let {
        url: xm,
        smooth: Qm = !1
      } = mm;
      return (0, wm.jsx)("span", {
        className: Vm()("RankedTierIcon", {
          RankedTierIconSmooth: Qm
        }),
        style: void 0 === xm ? void 0 : {
          backgroundImage: `url("${xm}")`
        },
        "aria-hidden": "true"
      })
    }

    function ux(mm) {
      let {
        name: xm,
        color: Qm
      } = mm;
      const am = xm === Fx;
      return (0, wm.jsx)("span", {
        className: Vm()("RankedTierName", {
          RankedTierNameTop: am
        }),
        style: am ? void 0 : {
          color: (0, Cm.g)(Qm)
        },
        children: xm
      })
    }
    var Px = Qm(1805),
      tx = Qm(1577);

    function Jx(mm) {
      let {
        min: xm,
        max: Qm
      } = mm;
      return Qm === 1 / 0 ? `${xm}+` : `${xm}\u2013${Qm-1}`
    }

    function Ax() {
      const {
        t: mm
      } = (0, cm.A)();
      return (0, wm.jsxs)(wm.Fragment, {
        children: [(0, wm.jsx)(tx.c, {
          children: mm("homePage:rankGuide")
        }), (0, wm.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, wm.jsxs)("table", {
            className: "RankGuide",
            children: [(0, wm.jsx)("thead", {
              children: (0, wm.jsxs)("tr", {
                children: [(0, wm.jsx)("th", {
                  scope: "col",
                  children: mm("homePage:rankGuideRank")
                }), (0, wm.jsx)("th", {
                  scope: "col",
                  children: mm("homePage:rankGuideMmr")
                })]
              })
            }), (0, wm.jsx)("tbody", {
              children: Mm().reverse().map((mm => (0, wm.jsxs)("tr", {
                children: [(0, wm.jsx)("th", {
                  scope: "row",
                  children: (0, wm.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, wm.jsx)(bx, {
                      icon: mm.icon
                    }), (0, wm.jsx)(ux, {
                      name: mm.name,
                      color: mm.color
                    })]
                  })
                }), (0, wm.jsxs)("td", {
                  children: [(0, wm.jsx)("div", {
                    className: "RankGuideRange",
                    children: Jx(mm)
                  }), mm.divisions.length > 0 && (0, wm.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: mm.divisions.map((mm => {
                      let {
                        shorthand: xm,
                        min: Qm
                      } = mm;
                      return (0, wm.jsxs)("span", {
                        children: [xm, " ", Qm]
                      }, xm)
                    }))
                  })]
                })]
              }, mm.name)))
            })]
          })
        })]
      })
    }
    let Zx = !1;

    function kx() {
      if (Zx) return;
      Zx = !0;
      Px.NotificationProvider.showCustomPopup({
        body: (0, wm.jsx)(Ax, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        Zx = !1
      }))
    }
    const ox = lm();

    function Sx(mm) {
      return `rankedStandingLines:${mm}`
    }

    function Tx(mm, xm) {
      try {
        localStorage.setItem(Sx(mm), String(xm))
      } catch {}
    }

    function rx(mm) {
      var xm;
      let {
        standing: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), Xm = ox.find((mm => {
        let {
          name: xm
        } = mm;
        return xm === Qm.tierName
      }));
      return (0, wm.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, wm.jsx)(Lm.d, {
          name: "pc" === Qm.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, wm.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === Qm.inputClass ? am("homePage:rankedOnPc") : am("homePage:rankedOnPhone")
        }), Xm && (0, wm.jsx)(bx, {
          icon: Xm.icon
        }), null !== Qm.tierName && null !== Qm.tierColor ? (0, wm.jsx)(ux, {
          name: Qm.tierName,
          color: Qm.tierColor
        }) : (0, wm.jsx)("span", {
          children: am("homePage:rankedUnranked")
        }), (0, wm.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (xm = Qm.mmr) && void 0 !== xm ? xm : `${Math.min(Qm.gamesPlayed,Em)}/${Em}`
        })]
      })
    }

    function dx(mm) {
      let {
        gameNameWithVariation: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), {
        userContext: am,
        isUserContextUpdating: Xm
      } = (0, Zm.d)(), Om = (0, im.ob)(xm), nm = (0, im.qb)(xm) === Wm && function(mm) {
        return jm.includes(mm)
      }(Om), [gm, Ym] = (0, um.useState)(null), Km = `${am.getPlayerName()}|${xm}`;
      (0, um.useEffect)((() => {
        let mm = !0;
        return nm && !Xm && async function(mm, xm) {
          try {
            const Qm = await (0, zm.postJsonWithMetricsCookiesAndJsonResponse)(`${qm.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: xm
            }, {
              retries: 1
            }, mm.getMetricsCookies());
            return Array.isArray(null === Qm || void 0 === Qm ? void 0 : Qm.standings) ? Qm.standings : null
          } catch (Qm) {
            return console.error("Failed to fetch ranked standing:", Qm), null
          }
        }(am, Om).then((Qm => {
          mm && null !== Qm && (Ym({
            key: Km,
            standings: Qm
          }), 0 === Qm.length && Tx(xm, 0))
        })), () => {
          mm = !1
        }
      }), [nm, Xm, am, Om, Km, xm]);
      const ym = (null === gm || void 0 === gm ? void 0 : gm.key) === Km ? gm.standings : null,
        em = (0, um.useRef)(null);
      if ((0, um.useLayoutEffect)((() => {
          em.current && Tx(xm, function(mm) {
            const [xm, Qm] = mm.querySelectorAll(".RankedStanding");
            return void 0 !== Qm && Qm.offsetTop > xm.offsetTop ? 2 : 1
          }(em.current))
        }), [ym, xm]), !nm) return null;
      if (null === ym) {
        const mm = function(mm) {
          try {
            const xm = Number(localStorage.getItem(Sx(mm)));
            return Number.isInteger(xm) && xm >= 0 && xm <= 2 ? xm : 0
          } catch {
            return 0
          }
        }(xm);
        return 0 === mm ? null : (0, wm.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": mm
          }
        })
      }
      return 0 === ym.length ? null : (0, wm.jsxs)("button", {
        ref: em,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: kx,
        children: [(0, wm.jsx)("span", {
          className: "RankedStandingsLabel",
          children: Qm("homePage:rankGuide")
        }), ym.map((mm => (0, wm.jsx)(rx, {
          standing: mm
        }, mm.inputClass)))]
      })
    }
    var sx = Qm(7907),
      Gx = Qm(89),
      fx = Qm(1994),
      hx = Qm(7848),
      Ux = Qm(2236),
      Nx = Qm(2014),
      wx = Qm(2007),
      Ix = Qm(2120),
      Ex = Qm(1358),
      Bx = Qm(3205),
      px = Qm(3392),
      lx = Qm(727),
      Mx = Qm(127),
      ix = Qm(1319),
      Wx = Qm(2033),
      jx = Qm(1178),
      qx = Qm(1169),
      zx = Qm(16),
      Lx = Qm(5298),
      Cx = Qm(1312),
      Rx = Qm(110),
      Hx = Qm(5275),
      mQ = Qm(715),
      xQ = Qm(10288),
      QQ = Qm(3112),
      aQ = Qm(1949);

    function XQ(mm) {
      let {
        preview: xm,
        isBroken: Qm
      } = mm;
      const am = null === xm ? null : (0, nm.f)(xm, "small"),
        Xm = (0, Om.c)(null !== am && void 0 !== am ? am : nm.o);
      return null === xm ? (0, wm.jsx)("div", {
        className: Vm()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Qm
        }),
        children: (0, wm.jsx)(Lm.d, {
          name: Qm ? "triangle-exclamation" : "star"
        })
      }) : (0, wm.jsx)("div", {
        className: Vm()("FeaturedGamesPopupSlotThumbnail", Ym.j),
        style: (0, Ym.g)(Xm),
        role: "img",
        "aria-label": xm.name,
        children: (0, wm.jsx)(Ym.c, {
          image: Xm
        })
      })
    }

    function OQ(mm) {
      let {
        schematicId: xm,
        gameName: Qm
      } = mm;
      const {
        userContext: am
      } = (0, Zm.d)(), Om = (0, QQ.d)(), [nm, gm] = (0, um.useState)(null), [Ym, cm] = (0, um.useState)(null), [Km, ym] = (0, um.useState)(!1), em = (0, um.useCallback)((() => {
        cm(null), fx.b.getFeaturedGames(am).then((mm => {
          Om.current && gm(mm.slots)
        })).catch((mm => {
          console.error("Failed to get featured games", mm), Om.current && cm("Failed to load featured games")
        }))
      }), [am, Om]);
      (0, um.useEffect)((() => {
        em()
      }), [em]);
      const bm = (mm, xm) => {
        Km || (ym(!0), fx.b.setFeaturedGame(am, mm, xm).then((() => {
          Om.current && em()
        })).catch((mm => {
          console.error("Failed to set featured game", mm), Om.current && cm("Failed to update the featured slot")
        })).finally((() => {
          Om.current && ym(!1)
        })))
      };
      return (0, wm.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, wm.jsx)(tx.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !nm && !Ym && (0, wm.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, wm.jsx)(aQ.c, {})
        }), Ym && (0, wm.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Ym
        }), nm && (0, wm.jsxs)(wm.Fragment, {
          children: [(0, wm.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: nm.map((mm => {
              const Qm = mm.schematicId === xm,
                am = null === mm.schematicId,
                {
                  categoryGroup: Om
                } = Xm.$[mm.slotId];
              return (0, wm.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, wm.jsx)(XQ, {
                  preview: mm.preview,
                  isBroken: !am
                }), (0, wm.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, wm.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Xm.Eb)(Om), " \xb7 position", " ", (0, Xm.ab)(mm.slotId, Xm.mc) + 1, " of", " ", (0, Xm.kc)(Om, Xm.mc)]
                  }), am && (0, wm.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !am && null !== mm.preview && (0, wm.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: mm.preview.name
                  }), !am && null === mm.preview && (0, wm.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, wm.jsx)(Lm.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, wm.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [am && (0, wm.jsxs)(Fm.t, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      bm(mm.slotId, xm)
                    },
                    disabled: Km,
                    children: [(0, wm.jsx)(Lm.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !am && !Qm && (0, wm.jsxs)(Fm._, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      bm(mm.slotId, xm)
                    },
                    disabled: Km,
                    children: [(0, wm.jsx)(Lm.d, {
                      name: "star"
                    }), " Replace"]
                  }), !am && (0, wm.jsxs)(Fm.T, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      bm(mm.slotId, null)
                    },
                    disabled: Km,
                    children: [(0, wm.jsx)(Lm.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, mm.slotId)
            }))
          }), (0, wm.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var nQ = Qm(7902),
      gQ = Qm(7729);
    const YQ = 8,
      vQ = 12;

    function cQ(mm) {
      let {
        customLobbies: xm,
        favouriteLobbies: Qm,
        toggleLikeLobby: am,
        showReport: Xm
      } = mm;
      const [Om, nm] = (0, um.useState)(YQ);
      return (0, um.useEffect)((() => {
        if (Om >= xm.length) return;
        let mm = !0;
        return (0, hm.c)().then((() => {
          mm && nm(Om + vQ)
        })), () => {
          mm = !1
        }
      }), [Om, xm.length]), (0, wm.jsx)(wm.Fragment, {
        children: xm.slice(0, Om).map((mm => (0, wm.jsx)(gQ.f, {
          customLobby: mm,
          favouriteLobbies: Qm,
          toggleLikeLobby: am,
          showReport: Xm
        }, mm.name)))
      })
    }
    var KQ = Qm(7738),
      yQ = Qm(7758),
      eQ = Qm(7718),
      FQ = Qm(2144),
      bQ = Qm(7876),
      VQ = Qm(3226),
      DQ = Qm(1295),
      uQ = Qm(2177);
    var PQ = Qm(13725);
    var tQ = Qm(118);
    const JQ = {
      skyblock: [Qm(13949).e]
    };
    var AQ = Qm(447);
    const ZQ = {
      listedVariations: null,
      backgroundImage: nm.o,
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

    function kQ(mm, xm) {
      const Qm = Rx.e[mm.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, nm.f)(mm, "large"),
        badges: (0, ym.filterBadges)(null === Qm || void 0 === Qm ? void 0 : Qm.badges),
        category: mm.gameCategory,
        title: void 0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.title) ? xm(Qm.title) : mm.name,
        variationTitle: null,
        description: void 0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.description) ? xm(Qm.description) : mm.description,
        ownerSocialPreviewWithoutLocation: "owner" in mm ? mm.owner : null,
        ccu: mm.ccu,
        favourites: mm.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in mm ? mm.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function oQ(mm) {
      var xm, Qm, am;
      return null !== (xm = null !== (Qm = (0, tQ.i)() ? function(mm) {
        for (const [xm, Qm] of Object.entries(JQ)) {
          const am = [xm, ...Qm.map((mm => (0, im.pb)(xm, mm)))];
          if (am.includes(mm)) return am
        }
        return null
      }(mm) : null) && void 0 !== Qm ? Qm : null === (am = Rx.c[mm]) || void 0 === am ? void 0 : am.listedVariations) && void 0 !== xm ? xm : null
    }
    const SQ = (0, Hx.d)() ? (0, um.lazy)((() => Promise.all([Qm.e(321), Qm.e(316), Qm.e(319), Qm.e(323), Qm.e(300)]).then((() => Qm(44805))))) : null;

    function TQ() {
      const {
        gameNameWithVariation: mm
      } = (0, Nx.C)();
      if ((0, um.useEffect)(FQ.s, []), mm && (0, lx.r)(mm)) return (0, wm.jsx)(rQ, {
        urlId: mm
      }, mm);
      const xm = mm && (0, Mx.g)(mm) ? mm : "firstParty";
      return (0, wm.jsx)(sQ, {}, xm)
    }

    function rQ(mm) {
      let {
        urlId: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), {
        userContext: am,
        isUserContextUpdating: Xm
      } = (0, Zm.d)(), Om = (0, um.useMemo)((() => (0, Ux.m)(xm)), [xm]);
      (0, um.useMemo)((() => {
        if (null === Om) return;
        const mm = zm.userContextManager.peekCurrentUserContext();
        (null !== mm ? fx.b.getGame(mm, Om.schematicId) : zm.userContextManager.getCurrentUserContext().then((mm => fx.b.getGame(mm, Om.schematicId)))).catch((mm => {
          null === (0, fx.d)(mm) && console.error(`Failed to get the custom game ${Om.schematicId}`, mm), (0, Ux.i)(xm)
        }))
      }), [Om, xm]);
      const [nm, gm] = (0, um.useState)(null), Ym = (0, hx.e)();
      (0, um.useEffect)((() => {
        if (null !== Om || Xm) return;
        let mm = !0;
        return fx.b.getGameByUrlId(am, xm).then((am => {
          mm && (am.takenDown ? dQ(Qm, am) : gm({
            urlId: xm,
            game: am
          }))
        })).catch((am => {
          const Xm = null !== (0, fx.d)(am);
          Xm || console.error(`Failed to find the custom game with urlId ${xm}`, am), mm && (Xm ? dQ(Qm, null) : (0, wx.replaceWithHomePage)())
        })), () => {
          mm = !1
        }
      }), [xm, Om, Xm, am, Qm]);
      const Km = null !== Om && void 0 !== Om ? Om : (null === nm || void 0 === nm ? void 0 : nm.urlId) === xm ? nm.game : null;
      return null !== Km && Ym ? (0, wm.jsx)(sQ, {
        gameNameWithVariation: (0, Mx.u)(Km.schematicId),
        knownCustomGame: Km
      }, Km.schematicId) : (0, wm.jsx)(sx.g, {})
    }

    function dQ(mm, xm) {
      (0, wx.replaceWithHomePage)(), (0, PQ.e)(mm, xm)
    }

    function sQ(mm) {
      var xm, Qm, gm, bm, Gm, fm, hm, Um;
      let {
        gameNameWithVariation: Nm,
        knownCustomGame: Em = null
      } = mm;
      const {
        t: Bm
      } = (0, cm.A)();
      (0, Lx.f)();
      const pm = (0, Lx.k)(),
        {
          userContext: lm,
          isUserContextUpdating: Mm
        } = (0, Zm.d)(),
        Wm = (0, eQ.c)(),
        jm = (0, wx.useNavigatePreserveSearch)(),
        qm = (0, Nx.C)(),
        zm = (0, um.useMemo)((() => Nm ? {
          gameNameWithVariation: Nm
        } : qm), [Nm, qm]),
        Cm = (0, jx.q)(zm),
        Rm = (0, um.useMemo)((() => {
          const mm = function(mm) {
            var xm, Qm;
            const am = oQ(mm);
            if (!am || 0 === am.length || am.includes(mm)) return mm;
            const Xm = Km.f.getItem((0, tm.o)(mm));
            return Xm && am.includes(Xm) ? Xm : null !== (xm = null === (Qm = Rx.c[mm]) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : am[0]
          }(Cm.gameNameWithVariation);
          return mm === Cm.gameNameWithVariation ? Cm : {
            ...Cm,
            gameNameWithVariation: mm
          }
        }), [Cm]);
      (0, um.useEffect)((() => {
        const mm = Cm.gameNameWithVariation;
        Rm.gameNameWithVariation !== mm && mm !== (0, im.qb)(mm) && jm((0, sm.w)(Rm.gameNameWithVariation), {
          replace: !0
        })
      }), [Rm.gameNameWithVariation, Cm.gameNameWithVariation, jm]);
      const Hm = (0, VQ.m)({
        kind: "play",
        gameNameWithVariation: Rm.gameNameWithVariation,
        lobbyName: null
      });
      var mx;
      mx = Cm.gameNameWithVariation, (0, um.useEffect)((() => {
        if (!DQ.h.has(mx)) return uQ.d.setViewingGame(mx), () => {
          uQ.d.setViewingGame(null)
        }
      }), [mx]);
      const [xx, Qx] = (0, um.useState)(""), ax = um.useRef(null), [Xx, Ox] = (0, um.useState)(), nx = (0, Mx.g)(Rm.gameNameWithVariation), gx = (0, um.useMemo)((() => nx ? null : function(mm, xm, Qm) {
        var am, Xm;
        const Om = Rx.c[mm];
        return (0, AQ.F)(Om) ? null : {
          listedVariations: oQ(mm),
          backgroundImage: (0, nm.j)(mm, (0, nm.d)(Om)),
          badges: (0, ym.filterBadges)(Om.badges),
          category: Om.type,
          title: Qm(Om.title),
          variationTitle: Om.variationTitle ? Qm(Om.variationTitle) : null,
          description: Qm(Om.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== xm ? null !== (am = xm[mm]) && void 0 !== am ? am : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Om.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Om.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Xm = Om.canCreateCustomLobbies) || void 0 === Xm || Xm,
          countdownInformation: (0, tm.l)(mm)
        }
      }(Rm.gameNameWithVariation, pm, Bm)), [nx, Rm.gameNameWithVariation, pm, Bm]), [Yx, vx] = (0, um.useState)(!1), [cx, Kx] = (0, um.useState)(null), [yx, ex] = (0, um.useState)((() => Em ? kQ(Em, Bm) : ZQ)), Fx = null !== gx && void 0 !== gx ? gx : yx, [bx] = (0, um.useState)(Fx === ZQ), Vx = (0, Om.c)(Fx.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Dx,
        recentlyPlayedCustomLobbies: ux
      } = (0, um.useMemo)((() => function(mm, xm, Qm, am) {
        var Xm;
        const Om = mm => {
            const Qm = (0, Mx.p)(mm),
              am = xm.find((xm => "custom" === xm.type ? xm.schematicId === Qm : xm.gameNameWithVariation === mm));
            return am ? [...am.recentLobbies] : []
          },
          nm = (0, ym.getRecentGameNameWithVariationLobbiesKey)(mm),
          gm = null !== (Xm = Km.f.getItem(nm)) && void 0 !== Xm ? Xm : [],
          Ym = [...Om(mm), ...gm],
          cm = [];
        for (const Km of Ym)(0, mQ.w)(Km) && !cm.includes(Km) && cm.push(Km);
        let em = Ym;
        if (Qm) {
          const mm = Om("classic_worlds"),
            xm = Ym.filter((xm => !mm.includes(xm)));
          em = [...mm, ...xm]
        }
        const Fm = [],
          bm = !1 === am ? [] : em;
        for (const Km of bm)(0, mQ.w)(Km) || Fm.includes(Km) || Fm.push(Km);
        return {
          recentlyPlayedPublicLobbies: cm,
          recentlyPlayedCustomLobbies: Fm
        }
      }(Rm.gameNameWithVariation, Wm, Fx.showWorldsInsteadOfCustomLobbies, Fx.canCreateCustomLobbies)), [Rm.gameNameWithVariation, Wm, Fx.showWorldsInsteadOfCustomLobbies, Fx.canCreateCustomLobbies]), [tx, Jx] = (0, um.useState)(!0), [Ax, Zx] = (0, um.useState)([]), [kx, ox] = (0, um.useState)(null), [Sx, Tx] = (0, um.useState)("explore"), rx = (0, um.useRef)(!1), sx = (0, um.useCallback)((mm => {
        (0, Pm.unstable_batchedUpdates)((() => {
          Ox(mm), ex((xm => ({
            ...kQ(mm, Bm),
            isFavourite: xm.isFavourite
          })))
        }))
      }), [Bm]);
      (0, um.useEffect)((() => {
        null === zx.e.get("gameEntrySource") && (0, zx.o)("gameInformationPageDirect")
      }), []);
      const hx = (0, um.useRef)(null);
      (0, um.useEffect)((() => {
        const mm = mm => {
            hx.current = mm.target instanceof Element ? mm.target.closest("a, button") : null
          },
          xm = mm => {
            "Tab" === mm.key && (hx.current = null)
          };
        return document.addEventListener("pointerdown", mm, !0), document.addEventListener("keydown", xm, !0), () => {
          document.removeEventListener("pointerdown", mm, !0), document.removeEventListener("keydown", xm, !0)
        }
      }), []), (0, km.c)("Enter", (mm => {
        const xm = mm.target instanceof Element ? mm.target : null;
        if (mm.defaultPrevented || null !== xm && void 0 !== xm && xm.closest("input, textarea, select")) return;
        const Qm = null === xm || void 0 === xm ? void 0 : xm.closest("a, button");
        Qm && Qm !== hx.current || (mm.preventDefault(), tQ())
      })), (0, om.c)((() => {
        (0, wx.navigateBackOr)(wx.getGamesPath)
      }));
      const Ux = Dx.length > 0 || ux.length > 0,
        Ex = Dx[0],
        lx = Hm.asksLeader || !Fx.useRejoinLastLobbyButton || 0 === Dx.length,
        Hx = nx && null === Fx.ownerSocialPreviewWithoutLocation,
        QQ = lm.getPlayerName() === (null === Xx || void 0 === Xx || null === (xm = Xx.owner) || void 0 === xm ? void 0 : xm.name),
        aQ = lm.playerHasRank("developer") || lm.playerHasRank("admin") && QQ ? (0, ix.h)(Rm.gameNameWithVariation, !0) : null,
        XQ = null !== (Qm = null === (gm = Fx.badges.find((mm => "event" === mm.type))) || void 0 === gm ? void 0 : gm.event) && void 0 !== Qm ? Qm : null,
        YQ = lx ? Fm.l : Fm.f,
        vQ = function(mm, xm, Qm, am) {
          const Xm = void 0 === xm || Qm ? null : am("homePage:rejoinLobbyNumber", {
            number: xm
          });
          return mm.length > 0 ? {
            target: mm,
            label: am("general:join"),
            reserveLabel: Xm
          } : {
            target: xm,
            label: null !== Xm && void 0 !== Xm ? Xm : am("general:join"),
            reserveLabel: null
          }
        }(xx, Ex, !lx, Bm),
        FQ = (0, wm.jsx)(em.g, {
          tooltipInner: (0, wm.jsx)("div", {
            children: Bm("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, wm.jsx)(YQ, {
            className: "GameInformationButton",
            padDefaultFocus: lx,
            disabled: Hm.requested,
            onClick: () => {
              tQ()
            },
            children: (0, wm.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [lx && !Hm.requested && (0, wm.jsxs)(wm.Fragment, {
                children: [(0, wm.jsx)(Lm.d, {
                  name: "play"
                }), " "]
              }), (0, VQ.d)(Bm, Hm, "homePage:quickPlay")]
            })
          })
        });
      (0, um.useEffect)((() => {
        if (!nx || Mm) return;
        let mm = !0;
        const xm = (0, Mx.p)(Rm.gameNameWithVariation);
        return fx.b.getGame(lm, xm).then((xm => {
          mm && (xm.takenDown ? Kx({
            ownGame: xm
          }) : sx(xm))
        })).catch((xm => {
          const Qm = null !== (0, fx.d)(xm);
          Qm || console.error("Failed to get Custom Game information", xm), mm && (Qm ? Kx({
            ownGame: null
          }) : (0, wx.replaceWithHomePage)())
        })), fx.b.getFavouriteGames(lm).then((Qm => {
          mm && ex((mm => ({
            ...mm,
            isFavourite: Qm.includes(xm)
          })))
        })).catch((xm => {
          console.error("Failed to get favourite games", xm), mm && vx(!0)
        })), () => {
          mm = !1
        }
      }), [nx, Mm, Rm.gameNameWithVariation, sx, lm]), (0, um.useEffect)((() => {
        null !== cx && dQ(Bm, cx.ownGame)
      }), [cx, Bm]);
      const PQ = !nx && null === gx;

      function tQ(mm) {
        (0, VQ.l)(Rm.gameNameWithVariation, null !== mm && void 0 !== mm ? mm : null, "game_page", void 0 !== mm) || function(mm) {
          (0, bQ.f)();
          const xm = void 0 === mm ? (0, qx.i)() : null;
          jm(null !== xm && void 0 !== xm ? xm : (0, Jm.d)(Rm.gameNameWithVariation, mm))
        }(mm)
      }(0, um.useEffect)((() => {
        PQ && (0, wx.replaceWithHomePage)()
      }), [PQ]), (0, um.useEffect)((() => {
        if (!1 === Fx.canCreateCustomLobbies) return;
        let mm = !0;
        return null !== Fx.showWorldsInsteadOfCustomLobbies && !1 === Mm && (Jx(!0), fx.b.getFavouriteLobbies(lm).then((mm => {
          ox(mm)
        })), fx.b.getOpenCustomLobbies(lm, {
          gameNameWithVariation: Fx.showWorldsInsteadOfCustomLobbies ? "classic" : Rm.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Sx,
          onlyFavouriteLobbies: "favourite" === Sx
        }).then((xm => {
          mm && (0, Pm.unstable_batchedUpdates)((() => {
            Zx(xm), Jx(!1)
          }))
        })).catch((xm => {
          console.error("Failed to get open custom lobbies", xm), mm && Jx(!1)
        }))), () => {
          mm = !1
        }
      }), [Mm, Rm, Sx, Fx.showWorldsInsteadOfCustomLobbies, Fx.canCreateCustomLobbies, lm]);
      const JQ = (0, um.useCallback)((async mm => {
          try {
            if (!kx) return;
            kx.includes(mm) ? (fx.b.unfavouriteLobby(lm, mm), ox(kx.filter((xm => xm !== mm)))) : (fx.b.favouriteLobby(lm, mm).catch((mm => {
              console.error("Failed to favourite lobby", mm)
            })), ox([...kx, mm]))
          } catch (xm) {
            console.error("Failed to like lobby", xm)
          }
        }), [lm, kx]),
        TQ = (null === Xx || void 0 === Xx ? void 0 : Xx.schematicId) === (0, Mx.p)(Cm.gameNameWithVariation) ? Xx : null,
        rQ = TQ && (0, sm.D)(Cm.gameNameWithVariation, (mm => Bm(mm)), TQ);
      (0, Ix.h)(TQ && (0, sm.w)(Cm.gameNameWithVariation, TQ));
      const sQ = Gx.featureFlags.canUseCustomLobbies && !0 === Fx.canCreateCustomLobbies;
      (0, um.useEffect)((() => {
        sQ && (0, Bx.j)()
      }), [sQ]);
      const fQ = (0, wm.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, wm.jsx)(Im, {
          gameNameWithVariation: Rm.gameNameWithVariation
        })
      });
      return (0, wm.jsx)(wm.Fragment, {
        children: (0, wm.jsxs)("article", {
          className: Vm()("GameInformation", {
            GameInformationFadeIn: bx,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (bm = Fx.countdownInformation) || void 0 === bm ? void 0 : bm.type)
          }),
          children: [rQ && (0, wm.jsx)(Am.b, {
            meta: rQ
          }), (0, wm.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, wm.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, wm.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, wm.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, wm.jsx)("div", {
                  className: Vm()("GameInformationTopBackgroundImage", Ym.j),
                  style: (0, Ym.g)(Vx),
                  children: (0, wm.jsx)(Ym.c, {
                    image: Vx
                  })
                })]
              }), (0, wm.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, wm.jsx)(nQ.b, {}), (0, wm.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, wm.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, wm.jsxs)("div", {
                      className: Vm()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Hx
                      }),
                      children: [Fx.badges.map((mm => (0, wm.jsx)(am.e, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${mm.type}`,
                        children: (0, wm.jsx)(rm.c, {
                          badge: mm
                        })
                      }, mm.type))), nx && (0, wm.jsx)(am.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, wm.jsx)(Tm.b, {
                          text: (0, Xm.wb)({
                            type: "playerCrafted"
                          })
                        })
                      }), Fx.category && (0, wm.jsx)(am.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, wm.jsx)(Tm.b, {
                          text: [{
                            str: (0, Xm.yb)(Fx.category).toUpperCase()
                          }]
                        })
                      }), null !== Fx.ccu && (0, wm.jsxs)(am.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, wm.jsx)(Lm.d, {
                          name: "user"
                        }), (0, mQ.E)(Fx.ccu), " online"]
                      }), null !== Fx.ownerSocialPreviewWithoutLocation && (0, wm.jsxs)(am.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, wm.jsx)("span", {
                          children: "Made by"
                        }), (0, wm.jsx)(px.f, {
                          playerSocialPreview: {
                            ...Fx.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0,
                          fullEffect: !0
                        })]
                      }), Hx && (0, wm.jsxs)(am.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, wm.jsx)("span", {
                          children: "Made by"
                        }), (0, wm.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Fx.favourites && (null !== Fx.isFavourite || nx && !Yx) && (0, wm.jsx)(Fm.B, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== rx.current && (rx.current = !0, null !== Fx.isFavourite)) {
                              const mm = (0, Mx.p)(Rm.gameNameWithVariation);
                              let xm;
                              Fx.isFavourite ? (xm = -1, fx.b.unfavouriteGame(lm, mm).catch((mm => {
                                console.error("Failed to get unfavourite game", mm)
                              })).finally((() => {
                                rx.current = !1
                              }))) : (xm = 1, fx.b.favouriteGame(lm, mm).catch((mm => {
                                console.error("Failed to get favourite game", mm)
                              })).finally((() => {
                                rx.current = !1
                              }))), ex((mm => ({
                                ...mm,
                                isFavourite: !mm.isFavourite
                              }))), ex((mm => ({
                                ...mm,
                                favourites: mm.favourites + xm
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Gm = Fx.isFavourite) && void 0 !== Gm && Gm,
                        disabled: null === Fx.isFavourite,
                        className: Vm()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Fx.isFavourite
                        })
                      }, null === Fx.isFavourite ? "pending" : "known"), nx && !Hx && Gx.featureFlags.useSocialFeatures && !QQ && (0, wm.jsx)(KQ.c, {
                        targetType: "customGame",
                        targetId: (0, Mx.p)(Rm.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), aQ && (nx || (0, Cx.g)(aQ)) && (0, wm.jsxs)(Fm.l, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          jm((0, Wx.s)(aQ))
                        },
                        children: [(0, wm.jsx)(Lm.d, {
                          name: "star-christmas"
                        }), " ", Bm("studio:viewInStudio")]
                      }), nx && lm.playerHasRank("developer") && (0, wm.jsxs)(Fm.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, xQ.b)({
                            schematicId: (0, Mx.p)(Rm.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, wm.jsx)(Lm.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), nx && lm.playerHasRank("developer") && (0, wm.jsxs)(Fm.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Px.NotificationProvider.showCustomPopup({
                            body: () => (0, wm.jsx)(OQ, {
                              schematicId: (0, Mx.p)(Rm.gameNameWithVariation),
                              gameName: Fx.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, wm.jsx)(Lm.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (fm = Fx.countdownInformation) || void 0 === fm ? void 0 : fm.type) && (0, wm.jsxs)(am.e, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, wm.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, wm.jsx)(Sm.e, {
                            toTime: Fx.countdownInformation.countdownToTime
                          })]
                        }), (0, wm.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Fx.countdownInformation.previewText
                        })]
                      })]
                    }, Hx ? "pending" : "shown"), (0, wm.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, wm.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, wm.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Fx.title, " ", Fx.variationTitle && (null === (hm = Rx.c[Rm.gameNameWithVariation]) || void 0 === hm ? void 0 : hm.variationThumbnailUseBigRatio) && (0, wm.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Fx.variationTitle
                          })]
                        })
                      }), Fx.listedVariations && Fx.listedVariations.length > 1 && (0, wm.jsx)("div", {
                        className: Vm()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Um = Rx.c[Rm.gameNameWithVariation]) || void 0 === Um ? void 0 : Um.variationThumbnailUseBigRatio
                        }),
                        children: Fx.listedVariations.map((mm => {
                          var xm, Qm;
                          return (0, wm.jsxs)(GQ, {
                            variation: mm,
                            isSelected: Rm.gameNameWithVariation === mm,
                            children: [null !== pm && (0, wm.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, wm.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, wm.jsx)(Lm.d, {
                                  name: "user"
                                }), " ", (0, mQ.E)(null !== (xm = pm[mm]) && void 0 !== xm ? xm : 0)]
                              })
                            }), (0, wm.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Bm(null !== (Qm = Rx.c[mm].variationTitle) && void 0 !== Qm ? Qm : Rx.c[mm].title)
                            }), (0, wm.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, ym.filterBadges)(Rx.c[mm].badges).map((mm => (0, wm.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + mm.type,
                                children: (0, wm.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, wm.jsx)(rm.c, {
                                    badge: mm
                                  })
                                })
                              }, mm.type)))
                            })]
                          }, mm)
                        }))
                      })]
                    }), Fx.description && (0, wm.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Fx.description
                    })]
                  }), !nx && (0, wm.jsx)(dx, {
                    gameNameWithVariation: Rm.gameNameWithVariation
                  }), (0, wm.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, wm.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!lx && (0, wm.jsx)(em.g, {
                        tooltipInner: (0, wm.jsx)("div", {
                          children: Bm("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, wm.jsx)(Fm.l, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            tQ(Ex)
                          },
                          children: (0, wm.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, wm.jsx)(Lm.d, {
                              name: "play"
                            }), " ", Bm("homePage:rejoinLobbyNumber", {
                              number: Ex
                            })]
                          })
                        })
                      }), lx && FQ]
                    }), (0, wm.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!lx && FQ, (0, wm.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, wm.jsx)(Lm.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, wm.jsx)(Dm.b, {
                          className: "JoinLobbyInput",
                          placeholderText: Bm("homePage:lobbyName"),
                          maxLength: mQ.D,
                          domRef: ax,
                          onValueChange: mm => {
                            mm = (0, mQ.ab)(mm), Qx(mm)
                          },
                          onEnter: () => {
                            tQ(vQ.target)
                          }
                        }), (0, wm.jsx)(Fm.f, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            tQ(vQ.target)
                          },
                          children: (0, wm.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, wm.jsx)("span", {
                              children: vQ.label
                            }), null !== vQ.reserveLabel && (0, wm.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: vQ.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, wm.jsxs)("section", {
                      className: Vm()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Ux
                      }),
                      children: [(0, wm.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, wm.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, wm.jsx)(Lm.d, {
                            name: "clock-rotate-left"
                          }), Ux && (0, wm.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Bm("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, wm.jsx)(yQ.c, {
                        lobbyGroups: [Dx, ux],
                        onLobbyClick: mm => {
                          tQ(mm)
                        },
                        keyPrefix: Rm.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== XQ && (0, wm.jsx)(dm.e, {
                eventName: XQ,
                children: SQ && !nx && (0, wm.jsx)(um.Suspense, {
                  fallback: null,
                  children: (0, wm.jsx)(SQ, {
                    gameNameWithVariation: Rm.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Fx.description && (0, wm.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Fx.description
              }), SQ && null === XQ && !nx && (0, wm.jsx)(um.Suspense, {
                fallback: null,
                children: (0, wm.jsx)(SQ, {
                  gameNameWithVariation: Rm.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), sQ && (0, wm.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, wm.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, wm.jsxs)("div", {
                  className: Vm()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Fx.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Fx.showWorldsInsteadOfCustomLobbies && (0, wm.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, wm.jsx)(Lm.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, wm.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, wm.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Bm("game:worlds")]
                    })]
                  }), !1 === Fx.showWorldsInsteadOfCustomLobbies && (0, wm.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, wm.jsx)(Lm.d, {
                      name: "joystick"
                    }), (0, wm.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, wm.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Bm("homePage:customLobbies")]
                    })]
                  }), (0, wm.jsx)(Fm._, {
                    onClick: () => {
                      Tx("explore")
                    },
                    active: "explore" === Sx,
                    children: Bm("general:explore")
                  }), (0, wm.jsx)(Fm._, {
                    onClick: () => {
                      Tx("favourite")
                    },
                    active: "favourite" === Sx,
                    children: Bm("homePage:favouriteLobbies")
                  }), (0, wm.jsx)(Fm._, {
                    onClick: () => {
                      Tx("owned")
                    },
                    active: "owned" === Sx,
                    children: Bm("homePage:ownedLobbies")
                  })]
                }), (0, wm.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, wm.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, wm.jsx)(gQ.b, {
                      label: "Create",
                      gameNameWithVariation: Rm.gameNameWithVariation,
                      onClick: () => {
                        (0, Bx.g)(Rm.gameNameWithVariation)
                      }
                    }), !0 === tx && (0, wm.jsx)(gQ.i, {}), !1 === tx && (0, wm.jsx)(cQ, {
                      customLobbies: Ax,
                      favouriteLobbies: kx,
                      toggleLikeLobby: JQ,
                      showReport: Gx.featureFlags.useSocialFeatures && "owned" !== Sx
                    })]
                  }), fQ]
                })]
              })
            })]
          }), !sQ && fQ]
        })
      })
    }

    function GQ(mm) {
      let {
        variation: xm,
        isSelected: Qm,
        children: Xm
      } = mm;
      const cm = Rx.c[xm],
        ym = (0, nm.j)(xm, (0, nm.n)(cm)),
        em = (0, Om.c)(ym),
        Fm = (0, gm.f)([(0, nm.h)(xm, (0, nm.d)(cm))]);
      return (0, wm.jsxs)(am.e, {
        as: wx.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, sm.w)(xm),
        replace: !0,
        className: Vm()("GameInformationVariation", Ym.j, {
          SelectedGameInformationVariation: Qm
        }),
        onClick: mm => {
          if (!(0, Ex.e)(mm)) return;
          const Qm = (0, tm.o)(xm);
          Km.f.setItem(Qm, xm)
        },
        onMouseEnter: Fm.start,
        onMouseLeave: Fm.cancel,
        onFocus: Fm.start,
        onBlur: Fm.cancel,
        style: null !== em.src ? {
          "--variation-art": `url(${em.src})`
        } : void 0,
        children: [(0, wm.jsx)(Ym.c, {
          image: em
        }), Xm]
      })
    }
  },
  10850: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      g: () => cm
    });
    var am = Qm(8563);
    const Xm = "#35436e",
      Om = 3,
      nm = "#35436e",
      gm = 4.5;

    function Ym(mm) {
      return Km(mm, Xm, Om)
    }

    function cm(mm) {
      return Km(mm, nm, gm)
    }

    function Km(mm, xm, Qm) {
      const Xm = ym((0, am.e)(xm)),
        Om = mm => {
          return xm = ym(mm), am = Xm, (Math.max(xm, am) + .05) / (Math.min(xm, am) + .05) >= Qm;
          var xm, am
        },
        nm = (0, am.e)(mm);
      if (Om(nm)) return mm;
      for (let gm = 5; gm < 100; gm += 5) {
        const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
        if (Om(mm)) return (0, am.g)(mm)
      }
      return "#ffffff"
    }

    function ym(mm) {
      const [xm, Qm, am] = mm.map((mm => {
        const xm = mm / 255;
        return xm <= .03928 ? xm / 12.92 : ((xm + .055) / 1.055) ** 2.4
      }));
      return .2126 * xm + .7152 * Qm + .0722 * am
    }
  },
  10288: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => tm
    });
    var am = Qm(54),
      Xm = Qm(1934),
      Om = Qm(1994),
      nm = Qm(3112),
      gm = Qm(1394),
      Ym = Qm(1949),
      cm = Qm(1809),
      Km = Qm(1835),
      ym = Qm(1349),
      em = Qm.n(ym),
      Fm = Qm(10277),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        info: xm,
        className: Qm
      } = mm;
      const {
        statusText: am,
        rowText: Xm
      } = (0, Fm.h)();
      return (0, bm.jsxs)("div", {
        className: em()("GameApprovalInfoDetails", Qm),
        children: [(0, bm.jsxs)("div", {
          className: em()("GameApprovalInfoSummary", xm.overallPassed ? "Passed" : "Failed"),
          children: [(0, bm.jsx)(Km.d, {
            name: xm.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, bm.jsx)("span", {
            children: am(xm.status)
          })]
        }), xm.rows.length > 0 && (0, bm.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: xm.rows.map((mm => {
            const {
              label: xm,
              value: Qm
            } = Xm(mm);
            return (0, bm.jsxs)("div", {
              className: em()("GameApprovalInfoRow", mm.passed ? "Passed" : "Failed"),
              children: [(0, bm.jsx)(Km.d, {
                name: mm.passed ? "check" : "xmark"
              }), (0, bm.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, bm.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: xm
                }), null !== Qm && (0, bm.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Qm
                })]
              })]
            }, mm.kind)
          }))
        })]
      })
    }
    var Dm = Qm(1469),
      um = Qm(1805),
      Pm = Qm(1577);

    function tm(mm) {
      um.NotificationProvider.showCustomPopup({
        body: () => (0, bm.jsx)(Jm, {
          ...mm
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Jm(mm) {
      let {
        schematicId: xm,
        canOverride: Qm,
        onApprovalChanged: ym
      } = mm;
      const {
        t: em
      } = (0, Dm.A)(), {
        userContext: Fm
      } = (0, gm.d)(), um = (0, nm.d)(), [tm, Jm] = (0, am.useState)(null), [Am, Zm] = (0, am.useState)(null), [km, om] = (0, am.useState)(!1), Sm = (0, am.useCallback)((() => {
        Zm(null), Om.b.getGameApprovalInfo(Fm, xm).then((mm => {
          um.current && Jm(mm)
        })).catch((mm => {
          console.error("Failed to get game approval info", mm), um.current && Zm(em("studio:approvalLoadFailed"))
        }))
      }), [Fm, xm, um, em]);
      (0, am.useEffect)((() => {
        Sm()
      }), [Sm]);
      const Tm = mm => {
        km || (om(!0), Om.b.setGameApproval(Fm, xm, mm).then((() => {
          null === ym || void 0 === ym || ym(), um.current && Sm()
        })).catch((mm => {
          console.error("Failed to set game approval", mm)
        })).finally((() => {
          um.current && om(!1)
        })))
      };
      return (0, bm.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, bm.jsx)(Pm.c, {
          role: "heading",
          "aria-level": 1,
          children: em("studio:approvalTitle")
        }), !tm && !Am && (0, bm.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, bm.jsx)(Ym.c, {})
        }), Am && (0, bm.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Am
        }), tm && (0, bm.jsxs)(bm.Fragment, {
          children: [(0, bm.jsx)(Vm, {
            info: tm
          }), Qm && (0, bm.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== tm.manualOverride && (0, bm.jsx)(cm.g, {
              tooltipInner: (0, bm.jsx)("div", {
                children: em("studio:approvalApproveTooltip")
              }),
              children: (0, bm.jsxs)(Xm.l, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Tm(!0)
                },
                disabled: km,
                children: [(0, bm.jsx)(Km.d, {
                  name: "check"
                }), " ", em("studio:approvalApprove")]
              })
            }), !1 !== tm.manualOverride && (0, bm.jsx)(cm.g, {
              tooltipInner: (0, bm.jsx)("div", {
                children: em("studio:approvalDenyTooltip")
              }),
              children: (0, bm.jsxs)(Xm.T, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Tm(!1)
                },
                disabled: km,
                children: [(0, bm.jsx)(Km.d, {
                  name: "xmark"
                }), " ", em("studio:approvalDeny")]
              })
            }), null !== tm.manualOverride && (0, bm.jsx)(cm.g, {
              tooltipInner: (0, bm.jsx)("div", {
                children: em("studio:approvalClearOverrideTooltip")
              }),
              children: (0, bm.jsxs)(Xm.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Tm(null)
                },
                disabled: km,
                children: [(0, bm.jsx)(Km.d, {
                  name: "arrows-rotate"
                }), " ", em("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  10277: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      h: () => nm
    });
    var am = Qm(135),
      Xm = Qm(1469);
    const Om = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function nm() {
      const {
        t: mm,
        selectedLanguage: xm
      } = (0, Xm.A)();
      return {
        statusText: xm => mm(Om[xm]),
        rowText: Qm => {
          const Om = (mm, Qm) => (0, am.K)((0, Xm.n)(xm.code, mm), 0, Qm),
            nm = (xm, Qm) => null === Qm ? xm : mm("studio:approvalWithMinDays", {
              value: xm,
              days: Qm
            }),
            gm = xm => {
              let {
                state: Qm,
                sinceMs: Xm,
                minDays: gm
              } = xm;
              switch (Qm) {
                case "none":
                  return mm("studio:approvalNoBanOrMute");
                case "ended":
                  return nm(Om("studio:approvalSinceUnbannedLabel", Xm), gm);
                case "running":
                  return nm(mm("studio:approvalBannedOrMutedNow", {
                    time: (0, am.R)(-Xm)
                  }), gm);
                case "permanent":
                  return mm("studio:approvalPermanentlyBannedOrMuted")
              }
            };
          switch (Qm.kind) {
            case "ownerAccountAge": {
              const xm = Qm.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: mm("studio:approvalAccountAgeLabel"),
                value: nm(mm(xm, {
                  age: Om(xm, Qm.accountAgeMs)
                }), Qm.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: mm("studio:approvalSinceUnbannedLabel"), value: gm(Qm)
              };
            case "reportHold": {
              const {
                detail: xm
              } = Qm;
              if (null === xm) return {
                label: mm("studio:approvalUnderInvestigation"),
                value: null
              };
              const am = xm.weightedReporters.toFixed(1),
                Xm = xm.threshold.toFixed(1),
                nm = mm("studio:approvalReportHoldLabel", {
                  hours: xm.windowHours
                });
              if (null === xm.heldUntil) return {
                label: nm,
                value: mm("studio:approvalReportHoldValue", {
                  weightedReporters: am,
                  threshold: Xm
                })
              };
              const gm = "studio:approvalReportHoldValueHeld";
              return {
                label: nm,
                value: mm(gm, {
                  weightedReporters: am,
                  threshold: Xm,
                  time: Om(gm, xm.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function gm(mm) {
      return null === mm.manualOverride && mm.rows.some((mm => "reportHold" === mm.kind && !mm.passed))
    }
  },
  13725: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Dm,
      e: () => um
    });
    var am = Qm(433),
      Xm = Qm(898),
      Om = Qm(127),
      nm = Qm(1319),
      gm = Qm(715),
      Ym = Qm(2695),
      cm = Qm(3233),
      Km = Qm(1994),
      ym = Qm(1805),
      em = Qm(1397),
      Fm = Qm(13721),
      bm = Qm(2007),
      Vm = Qm(2033);

    function Dm(mm, xm) {
      const Qm = !0 === xm.debugResult.gameRefused,
        Om = Qm || xm.code === am.k.REQUEST_TO_MATCHMAKING ? (0, Fm.i)(xm.message) : null;
      if (null !== Om) return Am(mm, mm((0, Fm.n)(Om)), mm(Fm.j[Om])), !0;
      if (Qm) return async function(mm) {
        const {
          gameNameWithVariation: xm,
          lobbyName: Qm,
          shownLobbyName: am
        } = Ym.gameBridge.latest("connectedGame"), Xm = "classic" === xm && (0, gm.q)(Qm) ? am : await (0, cm.j)(mm, xm, Qm);
        return "" !== Xm ? mm("general:cantJoinGame", {
          game: Xm
        }) : mm("general:cantJoinThisGame")
      }(mm).then((Qm => {
        Am(mm, Qm, xm.message)
      })), !0;
      const {
        joinFailure: nm
      } = xm.debugResult, Km = "refused" === (null === nm || void 0 === nm ? void 0 : nm.at) ? nm.code : null;
      return Km === Xm.c.reviewLobbyEmpty.code ? (Am(mm, mm("general:cantJoinThisGame"), Xm.c.reviewLobbyEmpty.text), !0) : Km === Xm.c.schematicNotPublished.code ? (async function(mm, xm) {
        const Qm = Pm(),
          am = await Jm(Qm);
        if (null === am || am.gamePublished || !await async function(mm) {
            const xm = await em.userContextManager.getCurrentUserContext();
            return !xm.playerHasRank("developer") || xm.getPlayerName() === mm.owner.name
          }(am)) return void Am(mm, mm("general:cantJoinThisGame"), xm);
        await tm(mm, "rocket-launch", mm("studio:gameNotPublishedTitle", {
          game: am.name
        }), mm("studio:publishInStudio"), Qm)
      }(mm, xm.message), !0) : (Km === Xm.c.schematicBanned.code || Km === Xm.c.customGameTakenDown.code) && (Jm(Pm()).then((xm => {
        um(mm, xm)
      })), !0)
    }

    function um(mm, xm) {
      !0 !== (null === xm || void 0 === xm ? void 0 : xm.takenDown) ? Am(mm, mm("general:cantJoinThisGame"), Xm.c.customGameTakenDown.text) : tm(mm, "lock", mm("studio:gameTakenDownTitle", {
        game: xm.name
      }), mm("studio:viewInStudio"), xm.schematicId)
    }

    function Pm() {
      return (0, Om.p)(Ym.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function tm(mm, xm, Qm, am, Xm) {
      !0 === await ym.NotificationProvider.showPromptPopup({
        icon: xm,
        title: Qm,
        confirmText: am,
        cancelText: mm("general:cancel")
      }).getResult() && (0, bm.navigatePreserveSearch)((0, Vm.s)((0, nm.e)(Xm), "manage"))
    }
    async function Jm(mm) {
      try {
        return await Km.b.getGame(await em.userContextManager.getCurrentUserContext(), mm, !0)
      } catch (xm) {
        return (0, Km.c)(xm) || console.error(`Failed to get game ${mm}`, xm), null
      }
    }

    function Am(mm, xm, Qm) {
      ym.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: xm,
        subtitle: Qm,
        confirmText: mm("general:ok"),
        cancelText: ""
      })
    }
  },
  8563: (mm, xm, Qm) => {
    function am(mm) {
      return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Xm(mm) {
      return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
    }
    Qm.d(xm, {
      e: () => Xm,
      g: () => am
    })
  },
  13721: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => Ym,
      f: () => nm,
      h: () => Km,
      i: () => ym,
      j: () => Fm,
      n: () => em
    });
    var am = Qm(898),
      Xm = Qm(8682);

    function Om(mm) {
      return nm(mm) === am.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function nm(mm) {
      return "object" === typeof mm && null !== mm ? mm.code : void 0
    }
    const gm = new Set([am.c.failedConnectionArgs.code, am.c.failedConnectionArgs2.code, am.c.failedConnectionArgs4.code, am.c.failedConnectionArgs5.code]);

    function Ym(mm) {
      return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && gm.has(mm.code)
    }
    let cm = 0;

    function Km() {
      return cm++, 1 === cm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function ym(mm) {
      var xm;
      return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
    }

    function em(mm) {
      return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Fm = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13911: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om
    });
    let am = null,
      Xm = null;

    function Om() {
      return am ??= Promise.all([Qm.e(314), Qm.e(1)]).then((() => Qm(44898))).then((mm => (Xm = mm, mm)), (mm => {
        throw am = null, mm
      })), am
    }
  },
  13949: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      f: () => am
    });
    const am = "skyblockSkills",
      Xm = "skills_test_gym"
  },
  8682: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Vm,
      E: () => Om,
      H: () => gm,
      L: () => cm,
      e: () => nm,
      f: () => Xm,
      j: () => ym,
      m: () => em,
      q: () => Dm,
      s: () => Ym,
      t: () => am,
      x: () => Fm,
      y: () => bm
    });
    const am = ["public", "unlisted", "private"],
      Xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Om = 20,
      nm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      gm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ym = ["default", "customSchematic"],
      cm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Km = ["survival", "peaceful", "creative"],
      ym = ["default", "flat", "twoDimensions", "skyGrid"],
      em = ["dayNight", "fallDamage", "survivalGuns"],
      Fm = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function bm(mm) {
      return Km.includes(mm)
    }

    function Vm(mm) {
      return ym.includes(mm)
    }
    const Dm = ["global", "perLobby", "none"]
  },
  13920: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  13927: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  13934: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  10127: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10129: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10137: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  13939: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  13944: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);