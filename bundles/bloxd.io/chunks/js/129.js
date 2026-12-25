export const id = 129;
export const ids = [129];
export const modules = {
  13514: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Xt
    });
    var kt = Bt(1540),
      St = Bt(1307),
      Nt = Bt(1313),
      gt = Bt.n(Nt),
      Lt = Bt(69),
      Yt = Bt(1960),
      Dt = Bt(5139),
      dt = Bt(1452),
      xt = Bt(3932),
      nt = Bt(1912),
      Ut = Bt(5068),
      Mt = Bt(4815),
      it = Bt(5200),
      Wt = Bt(1366),
      ft = Bt(1338);
    const Kt = 15e3,
      Zt = 2500;

    function Xt(tt) {
      var rt;
      let {
        eventName: Bt,
        inPlace: Nt = !1,
        children: Xt
      } = tt;
      const {
        t: wt
      } = (0, dt.B)(), ht = St.e[Bt], [Ot, jt] = (0, Lt.useState)((() => Date.now() >= ht.endsAt.getTime())), [Pt, ct] = (0, Lt.useState)("overall"), bt = function(tt, rt) {
        const {
          userContext: Bt,
          isUserContextUpdating: kt
        } = (0, Wt.e)(), St = `${tt}:${rt}`, [Nt, gt] = (0, Lt.useState)({
          requestKey: St,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Lt.useEffect)((() => {
          if (kt) return;
          let Nt, Lt = !1;
          const Dt = async () => {
            if ("visible" === document.visibilityState) try {
              const kt = await Yt.e.getGameEventLeaderboard(Bt, {
                event: tt,
                scope: rt
              });
              Lt || gt({
                requestKey: St,
                leaderboard: {
                  status: "loaded",
                  leaderboard: kt
                }
              })
            } catch {
              Lt || gt((tt => tt.requestKey === St && "loaded" === tt.leaderboard.status ? tt : {
                requestKey: St,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Lt || (Nt = setTimeout(Dt, Kt))
          };
          return Dt(), () => {
            Lt = !0, clearTimeout(Nt)
          }
        }), [tt, rt, St, Bt, kt]), Nt.requestKey === St ? Nt.leaderboard : {
          status: "loading"
        }
      }(Bt, Pt), mt = function(tt) {
        const rt = (0, Lt.useRef)(null),
          Bt = (0, Lt.useRef)(0),
          kt = (0, Lt.useRef)(),
          [St, Nt] = (0, Lt.useState)({});
        return (0, Lt.useEffect)((() => {
          const St = null === tt || void 0 === tt ? void 0 : tt.entries;
          if (!St) return;
          const gt = new Map(St.map((tt => [tt.player.name, tt.value]))),
            Lt = rt.current;
          if (rt.current = gt, null === Lt) return;
          const Yt = {};
          for (const [tt, rt] of gt) {
            const kt = Lt.get(tt);
            void 0 !== kt && rt > kt && (Yt[tt] = {
              amount: rt - kt,
              key: Bt.current++
            })
          }
          0 !== Object.keys(Yt).length && (Nt(Yt), clearTimeout(kt.current), kt.current = setTimeout((() => {
            Nt({})
          }), Zt))
        }), [tt]), (0, Lt.useEffect)((() => () => {
          clearTimeout(kt.current)
        }), []), St
      }("loaded" === bt.status ? bt.leaderboard : null), yt = function(tt) {
        const [rt, Bt] = (0, Lt.useState)(null), kt = "loaded" === tt.status ? tt.leaderboard.goalProgress : void 0;
        return (0, Lt.useEffect)((() => {
          kt && Bt(kt)
        }), [kt]), rt
      }(bt), Ft = xt.c[`profileEffect_${ht.prizePack}`], pt = Ft ? null : (0, Dt.b)(ht.prizePack);
      if (Ot) return null;
      const st = "loaded" === bt.status ? bt.leaderboard : null,
        Ct = null !== (rt = null === st || void 0 === st ? void 0 : st.entries) && void 0 !== rt ? rt : null,
        Vt = null !== st && void 0 !== st && st.own && null !== Ct && !Ct.some((tt => tt.isOwn)) ? st.own : null;
      return (0, ft.jsx)("section", {
        className: gt()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: Nt
        }),
        children: (0, ft.jsxs)(kt.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, ft.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, ft.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, ft.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, ft.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), wt("gameEvents:live")]
              }), (0, ft.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [wt("gameEvents:endsIn"), (0, ft.jsx)(Mt.b, {
                  toTime: ht.endsAt,
                  onReachEndOfCountdown: () => {
                    jt(!0)
                  }
                })]
              })]
            }), (0, ft.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: wt(ht.titleKey)
            }), ht.descriptionKey && (0, ft.jsx)("p", {
              className: "GameEventPanelDescription",
              children: wt(ht.descriptionKey)
            }), (0, ft.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, ft.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Ft || pt) && (0, ft.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Ft && (0, ft.jsx)(Ft, {}), pt && (0, ft.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: pt,
                    alt: ""
                  })]
                }), (0, ft.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, ft.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: wt("gameEvents:prize")
                  }), (0, ft.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: wt(ht.prizeNameKey)
                  })]
                })]
              }), (0, ft.jsx)(Qt, {
                event: ht,
                progress: yt
              })]
            })]
          }), (0, ft.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, ft.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, ft.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: wt(ht.leaderboard.titleKey)
              }), (0, ft.jsx)(it.c, {
                ariaLabel: wt("gameEvents:leaderboardScope"),
                options: St.d.map((tt => ({
                  value: tt,
                  label: wt(`gameEvents:${tt}Scope`)
                }))),
                value: Pt,
                onChange: ct
              })]
            }), "loading" === bt.status && (0, ft.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, ft.jsx)(nt.c, {})
            }), ("unavailable" === bt.status || "loaded" === bt.status && null === Ct) && (0, ft.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: wt("gameEvents:leaderboardUnavailable")
            }), null !== Ct && 0 === Ct.length && (0, ft.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: wt("friends" === Pt ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Ct && Ct.length > 0 && (0, ft.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Ct.map((tt => {
                const rt = mt[tt.player.name];
                return (0, ft.jsxs)("li", {
                  className: gt()("GameEventPanelRow", {
                    GameEventPanelRowOwn: tt.isOwn,
                    GameEventPanelRowTop: tt.rank <= 3
                  }),
                  children: [(0, ft.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", tt.rank]
                  }), (0, ft.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, ft.jsx)(Ut.i, {
                      playerSocialPreview: {
                        ...tt.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== rt && (0, ft.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", rt.amount.toLocaleString()]
                  }, rt.key), (0, ft.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: tt.value.toLocaleString()
                  })]
                }, tt.player.name)
              }))
            }), Vt && (0, ft.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, ft.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Vt.rank.toLocaleString()]
              }), (0, ft.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: wt("gameEvents:yourPlace")
              }), (0, ft.jsx)("span", {
                className: "GameEventPanelScore",
                children: Vt.value.toLocaleString()
              })]
            })]
          }), Xt]
        })
      })
    }

    function Qt(tt) {
      let {
        event: rt,
        progress: Bt
      } = tt;
      const {
        t: kt
      } = (0, dt.B)(), St = null !== Bt && rt.prizeGoals.some(((tt, rt) => Bt[rt] >= tt.target));
      let Nt = 1 === rt.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return St && (Nt = "gameEvents:prizeEarned"), (0, ft.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, ft.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: kt(Nt)
        }), (0, ft.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: rt.prizeGoals.map(((tt, rt) => {
            const St = null === Bt ? null : Math.min(Bt[rt], tt.target);
            return (0, ft.jsxs)(Lt.Fragment, {
              children: [rt > 0 && (0, ft.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: kt("gameEvents:goalsOr")
              }), (0, ft.jsxs)("div", {
                className: gt()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: St === tt.target
                }),
                children: [(0, ft.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: kt(tt.labelKey)
                }), (0, ft.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, ft.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== St && void 0 !== St ? St : 0) / tt.target * 100 + "%"
                    }
                  }), null !== St && (0, ft.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [St.toLocaleString(), " / ", tt.target.toLocaleString()]
                  })]
                })]
              })]
            }, tt.board)
          }))
        })]
      })
    }
  },
  13511: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => cB
    });
    var kt = Bt(1540),
      St = Bt(471),
      Nt = Bt(5407),
      gt = Bt(5314),
      Lt = Bt(5416),
      Yt = Bt(6635),
      Dt = Bt(1452),
      dt = Bt(31),
      xt = Bt(2320),
      nt = Bt(1787),
      Ut = Bt(1902),
      Mt = Bt(1313),
      it = Bt.n(Mt),
      Wt = Bt(2241),
      ft = Bt(69),
      Kt = Bt(91),
      Zt = Bt(3078),
      Xt = Bt(131),
      Qt = Bt(2088),
      wt = Bt(1366),
      ht = Bt(6274),
      Ot = Bt(7174),
      jt = Bt(4815),
      Pt = Bt(2532),
      ct = Bt(6617),
      bt = Bt(13514),
      mt = Bt(2005),
      yt = Bt(2058),
      Ft = Bt(1296),
      pt = Bt(1120),
      st = Bt(1205),
      Ct = Bt(6609),
      Vt = Bt(1338);

    function Tt(tt) {
      let {
        gameNameWithVariation: rt
      } = tt;
      const Bt = (0, mt.E)(rt),
        [kt, St] = (0, ft.useState)(null);
      if ((0, ft.useEffect)((() => {
          if (!Bt) return;
          let tt = !0;
          return Promise.all([(0, yt.i)(Bt), (0, pt.g)()]).then((rt => {
            let [Bt] = rt;
            tt && St(Bt)
          })).catch((tt => {
            console.error(`Failed to load the page copy for ${Bt.name}`, tt)
          })), () => {
            tt = !1
          }
        }), [Bt]), !Bt || !kt || kt.name !== Bt.name) return null;
      const Nt = (0, yt.e)(kt),
        gt = new Set((0, Ft.b)((0, st.o)()).map((tt => (0, mt.s)(tt)))),
        Lt = kt.similarGames.filter((tt => gt.has((0, mt.s)(tt))));
      return (0, Vt.jsx)("div", {
        className: "GamePageContent",
        children: (0, Vt.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Vt.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Vt.jsx)("h2", {
              children: Nt.whatIs
            }), kt.whatIs.map((tt => (0, Vt.jsx)("p", {
              children: tt
            }, tt)))]
          }), (0, Vt.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Vt.jsx)("h2", {
              children: Nt.howToPlay
            }), kt.howToPlay.map((tt => (0, Vt.jsx)("p", {
              children: tt
            }, tt)))]
          }), (0, Vt.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Vt.jsx)("h2", {
              children: Nt.features
            }), (0, Vt.jsx)("ul", {
              children: kt.features.map((tt => (0, Vt.jsx)("li", {
                children: tt
              }, tt)))
            })]
          }), (0, Vt.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Vt.jsx)("h2", {
              children: Nt.tips
            }), (0, Vt.jsx)("ul", {
              children: kt.tips.map((tt => (0, Vt.jsx)("li", {
                children: tt
              }, tt)))
            })]
          }), (0, Vt.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Vt.jsx)("h2", {
              children: Nt.faq
            }), kt.faq.map((tt => {
              let {
                question: rt,
                answer: Bt
              } = tt;
              return (0, Vt.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Vt.jsx)("h3", {
                  children: rt
                }), (0, Vt.jsx)("p", {
                  children: Bt
                })]
              }, rt)
            }))]
          }), Lt.length > 0 && (0, Vt.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Vt.jsx)("h2", {
              children: Nt.similarGames
            }), (0, Vt.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Lt.map((tt => (0, Vt.jsx)("li", {
                children: (0, Vt.jsx)(Ct.i, {
                  source: {
                    type: "game",
                    gameNameWithVariation: tt
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, tt)))
            })]
          })]
        })
      })
    }
    const ut = 3,
      Jt = [{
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
      At = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function qt() {
      const tt = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jt].sort(((tt, rt) => tt.mmr - rt.mmr)),
        rt = [];
      for (let Nt = 0; Nt < tt.length; Nt++) {
        var Bt, kt, St;
        const gt = null !== (Bt = tt[Nt].divisions) && void 0 !== Bt ? Bt : 1,
          Lt = tt[Nt].mmr,
          Yt = null !== (kt = null === (St = tt[Nt + 1]) || void 0 === St ? void 0 : St.mmr) && void 0 !== kt ? kt : 1 / 0;
        for (let Bt = 0; Bt < gt; Bt++) rt.push({
          name: 1 === gt ? tt[Nt].name : `${tt[Nt].name} ${At[Bt]}`,
          shorthand: 1 === gt ? "" : At[Bt],
          color: tt[Nt].color,
          icon: tt[Nt].icon,
          min: 1 === gt ? Lt : Math.round(Lt + (Yt - Lt) * Bt / gt),
          max: 1 === gt ? Yt : Math.round(Lt + (Yt - Lt) * (Bt + 1) / gt)
        })
      }
      return rt
    }

    function zt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qt();
      const rt = [];
      for (const Bt of tt) {
        const tt = "" === Bt.shorthand ? Bt.name : Bt.name.slice(0, -(Bt.shorthand.length + 1)),
          kt = rt[rt.length - 1];
        (null === kt || void 0 === kt ? void 0 : kt.name) === tt ? kt.tiers.push(Bt) : rt.push({
          name: tt,
          tiers: [Bt]
        })
      }
      return rt.map((tt => {
        let {
          name: rt,
          tiers: Bt
        } = tt;
        const {
          color: kt,
          icon: St,
          min: Nt
        } = Bt[0];
        return {
          name: rt,
          color: kt,
          icon: St,
          min: Nt,
          max: Bt[Bt.length - 1].max,
          divisions: Bt.length > 1 ? Bt : []
        }
      }))
    }
    var lt = Bt(155);
    qt();
    const ot = "bedwars",
      et = ["4v4", "1v1"];
    var Ht = Bt(1465),
      vt = Bt(1375);
    var It = Bt(2235),
      Gt = Bt(1815),
      Rt = Bt(10414),
      Et = Bt(13519),
      tr = Bt(7518),
      rr = Bt(7536),
      Br = Bt(7543),
      kr = Bt(13521),
      Sr = Bt(13526),
      Nr = Bt(13531),
      gr = Bt(9726),
      Lr = Bt(9731),
      Yr = Bt(9737),
      Dr = Bt(13538);
    const dr = {
        "Wood Sword": Bt(13540),
        "Iron Bar": Yr,
        "Gold Bar": Lr,
        Diamond: gr,
        Moonstone: Dr,
        "Magma Golem Head": Nr,
        "Draugr Knight Head": Sr
      },
      xr = {
        Dirt: {
          top: tr,
          left: tr,
          right: tr,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: Br,
          left: rr,
          right: rr,
          itemType: "CubeBlock"
        },
        Stone: {
          top: kr,
          left: kr,
          right: kr,
          itemType: "CubeBlock"
        }
      },
      nr = 96,
      Ur = 5,
      Mr = new Map;
    const ir = Jt[Jt.length - 1].name;

    function Wr(tt) {
      let {
        icon: rt
      } = tt;
      return Object.hasOwn(xr, rt) ? (0, Vt.jsx)(fr, {
        icon: rt
      }, rt) : (0, Vt.jsx)(Kr, {
        url: dr[rt]
      })
    }

    function fr(tt) {
      let {
        icon: rt
      } = tt;
      const [Bt, kt] = (0, ft.useState)(null), [St, Nt] = (0, ft.useState)(!1);
      return (0, ft.useEffect)((() => {
        let tt = !0;
        return function(tt) {
          let rt = Mr.get(tt);
          return void 0 === rt && (rt = (0, Et.d)().then((rt => {
            let {
              drawBlockIcon: Bt
            } = rt;
            return Bt(tt, nr, Ur, (() => xr[tt]))
          })).then((tt => tt.toDataURL())), Mr.set(tt, rt), rt.catch((() => {
            Mr.delete(tt)
          }))), rt
        }(rt).then((rt => {
          tt && kt(rt)
        }), (Bt => {
          console.error(`Failed to draw the ranked tier icon ${rt}`, Bt), tt && Nt(!0)
        })), () => {
          tt = !1
        }
      }), [rt]), (0, Vt.jsx)(Kr, {
        url: null !== Bt && void 0 !== Bt ? Bt : St ? xr[rt].left : void 0,
        smooth: null !== Bt
      })
    }

    function Kr(tt) {
      let {
        url: rt,
        smooth: Bt = !1
      } = tt;
      return (0, Vt.jsx)("span", {
        className: it()("RankedTierIcon", {
          RankedTierIconSmooth: Bt
        }),
        style: void 0 === rt ? void 0 : {
          backgroundImage: `url("${rt}")`
        },
        "aria-hidden": "true"
      })
    }

    function Zr(tt) {
      let {
        name: rt,
        color: Bt
      } = tt;
      const kt = rt === ir;
      return (0, Vt.jsx)("span", {
        className: it()("RankedTierName", {
          RankedTierNameTop: kt
        }),
        style: kt ? void 0 : {
          color: (0, Rt.h)(Bt)
        },
        children: rt
      })
    }
    var Xr = Bt(1781),
      Qr = Bt(1577);

    function wr(tt) {
      let {
        min: rt,
        max: Bt
      } = tt;
      return Bt === 1 / 0 ? `${rt}+` : `${rt}\u2013${Bt-1}`
    }

    function hr() {
      const {
        t: tt
      } = (0, Dt.B)();
      return (0, Vt.jsxs)(Vt.Fragment, {
        children: [(0, Vt.jsx)(Qr.e, {
          children: tt("homePage:rankGuide")
        }), (0, Vt.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, Vt.jsxs)("table", {
            className: "RankGuide",
            children: [(0, Vt.jsx)("thead", {
              children: (0, Vt.jsxs)("tr", {
                children: [(0, Vt.jsx)("th", {
                  scope: "col",
                  children: tt("homePage:rankGuideRank")
                }), (0, Vt.jsx)("th", {
                  scope: "col",
                  children: tt("homePage:rankGuideMmr")
                })]
              })
            }), (0, Vt.jsx)("tbody", {
              children: zt().reverse().map((tt => (0, Vt.jsxs)("tr", {
                children: [(0, Vt.jsx)("th", {
                  scope: "row",
                  children: (0, Vt.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, Vt.jsx)(Wr, {
                      icon: tt.icon
                    }), (0, Vt.jsx)(Zr, {
                      name: tt.name,
                      color: tt.color
                    })]
                  })
                }), (0, Vt.jsxs)("td", {
                  children: [(0, Vt.jsx)("div", {
                    className: "RankGuideRange",
                    children: wr(tt)
                  }), tt.divisions.length > 0 && (0, Vt.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: tt.divisions.map((tt => {
                      let {
                        shorthand: rt,
                        min: Bt
                      } = tt;
                      return (0, Vt.jsxs)("span", {
                        children: [rt, " ", Bt]
                      }, rt)
                    }))
                  })]
                })]
              }, tt.name)))
            })]
          })
        })]
      })
    }
    let Or = !1;

    function jr() {
      if (Or) return;
      Or = !0;
      Xr.NotificationProvider.showCustomPopup({
        body: (0, Vt.jsx)(hr, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        Or = !1
      }))
    }
    const Pr = qt();

    function cr(tt) {
      return `rankedStandingLines:${tt}`
    }

    function br(tt, rt) {
      try {
        localStorage.setItem(cr(tt), String(rt))
      } catch {}
    }

    function mr(tt) {
      var rt;
      let {
        standing: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), St = Pr.find((tt => {
        let {
          name: rt
        } = tt;
        return rt === Bt.tierName
      }));
      return (0, Vt.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, Vt.jsx)(Gt.b, {
          name: "pc" === Bt.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, Vt.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === Bt.inputClass ? kt("homePage:rankedOnPc") : kt("homePage:rankedOnPhone")
        }), St && (0, Vt.jsx)(Wr, {
          icon: St.icon
        }), null !== Bt.tierName && null !== Bt.tierColor ? (0, Vt.jsx)(Zr, {
          name: Bt.tierName,
          color: Bt.tierColor
        }) : (0, Vt.jsx)("span", {
          children: kt("homePage:rankedUnranked")
        }), (0, Vt.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (rt = Bt.mmr) && void 0 !== rt ? rt : `${Math.min(Bt.gamesPlayed,ut)}/${ut}`
        })]
      })
    }

    function yr(tt) {
      let {
        gameNameWithVariation: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), {
        userContext: kt,
        isUserContextUpdating: St
      } = (0, wt.e)(), Nt = (0, lt.ub)(rt), gt = (0, lt.Ab)(rt) === ot && function(tt) {
        return et.includes(tt)
      }(Nt), [Lt, Yt] = (0, ft.useState)(null), dt = `${kt.getPlayerName()}|${rt}`;
      (0, ft.useEffect)((() => {
        let tt = !0;
        return gt && !St && async function(tt, rt) {
          try {
            const Bt = await (0, vt.postJsonWithMetricsCookiesAndJsonResponse)(`${Ht.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: rt
            }, {
              retries: 1
            }, tt.getMetricsCookies());
            return Array.isArray(null === Bt || void 0 === Bt ? void 0 : Bt.standings) ? Bt.standings : null
          } catch (Bt) {
            return console.error("Failed to fetch ranked standing:", Bt), null
          }
        }(kt, Nt).then((Bt => {
          tt && (Yt({
            key: dt,
            standings: Bt
          }), 0 === (null === Bt || void 0 === Bt ? void 0 : Bt.length) && br(rt, 0))
        })), () => {
          tt = !1
        }
      }), [gt, St, kt, Nt, dt, rt]);
      const xt = (null === Lt || void 0 === Lt ? void 0 : Lt.key) === dt ? Lt.standings : null,
        nt = (0, ft.useRef)(null);
      if ((0, ft.useLayoutEffect)((() => {
          nt.current && br(rt, function(tt) {
            const [rt, Bt] = tt.querySelectorAll(".RankedStanding");
            return void 0 !== Bt && Bt.offsetTop > rt.offsetTop ? 2 : 1
          }(nt.current))
        }), [xt, rt]), !gt) return null;
      if (null === xt) {
        const tt = function(tt) {
          try {
            const rt = Number(localStorage.getItem(cr(tt)));
            return Number.isInteger(rt) && rt >= 0 && rt <= 2 ? rt : 0
          } catch {
            return 0
          }
        }(rt);
        return 0 === tt ? null : (0, Vt.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": tt
          }
        })
      }
      return 0 === xt.length ? null : (0, Vt.jsxs)("button", {
        ref: nt,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: (0, It.f)(jr),
        children: [(0, Vt.jsx)("span", {
          className: "RankedStandingsLabel",
          children: Bt("homePage:rankGuide")
        }), xt.map((tt => (0, Vt.jsx)(mr, {
          standing: tt
        }, tt.inputClass)))]
      })
    }
    var Fr = Bt(1912),
      pr = Bt(112),
      ar = Bt(1960),
      sr = Bt(7350),
      Cr = Bt(2192),
      Vr = Bt(1989),
      Tr = Bt(1977),
      ur = Bt(2082),
      Jr = Bt(1324),
      Ar = Bt(3059),
      qr = Bt(5068),
      zr = Bt(790),
      lr = Bt(153),
      or = Bt(1289),
      er = Bt(2002),
      Hr = Bt(1168),
      vr = Bt(1162),
      Ir = Bt(13),
      Gr = Bt(4637),
      Rr = Bt(1286),
      Er = Bt(136),
      tB = Bt(4617),
      rB = Bt(778),
      BB = Bt(9882),
      kB = Bt(2976);

    function SB(tt) {
      let {
        preview: rt,
        isBroken: Bt
      } = tt;
      const kt = null === rt ? null : (0, gt.g)(rt, "small"),
        St = (0, Nt.c)(null !== kt && void 0 !== kt ? kt : gt.q);
      return null === rt ? (0, Vt.jsx)("div", {
        className: it()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Bt
        }),
        children: (0, Vt.jsx)(Gt.b, {
          name: Bt ? "triangle-exclamation" : "star"
        })
      }) : (0, Vt.jsx)("div", {
        className: it()("FeaturedGamesPopupSlotThumbnail", Yt.h),
        style: (0, Yt.g)(St),
        role: "img",
        "aria-label": rt.name,
        children: (0, Vt.jsx)(Yt.c, {
          image: St
        })
      })
    }

    function NB(tt) {
      let {
        schematicId: rt,
        gameName: Bt
      } = tt;
      const {
        userContext: kt
      } = (0, wt.e)(), Nt = (0, kB.d)(), [gt, Lt] = (0, ft.useState)(null), [Yt, Dt] = (0, ft.useState)(null), [dt, xt] = (0, ft.useState)(!1), nt = (0, ft.useCallback)((() => {
        Dt(null), ar.e.getFeaturedGames(kt).then((tt => {
          Nt.current && Lt(tt.slots)
        })).catch((tt => {
          console.error("Failed to get featured games", tt), Nt.current && Dt("Failed to load featured games")
        }))
      }), [kt, Nt]);
      (0, ft.useEffect)((() => {
        nt()
      }), [nt]);
      const Mt = (tt, rt) => {
        dt || (xt(!0), ar.e.setFeaturedGame(kt, tt, rt).then((() => {
          Nt.current && nt()
        })).catch((tt => {
          console.error("Failed to set featured game", tt), Nt.current && Dt("Failed to update the featured slot")
        })).finally((() => {
          Nt.current && xt(!1)
        })))
      };
      return (0, Vt.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Vt.jsx)(Qr.e, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !gt && !Yt && (0, Vt.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Vt.jsx)(Fr.c, {})
        }), Yt && (0, Vt.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Yt
        }), gt && (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: gt.map((tt => {
              const Bt = tt.schematicId === rt,
                kt = null === tt.schematicId,
                {
                  categoryGroup: Nt
                } = St.S[tt.slotId];
              return (0, Vt.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Vt.jsx)(SB, {
                  preview: tt.preview,
                  isBroken: !kt
                }), (0, Vt.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Vt.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, St.Db)(Nt), " \xb7 position", " ", (0, St.W)(tt.slotId, St.qc) + 1, " of", " ", (0, St.nc)(Nt, St.qc)]
                  }), kt && (0, Vt.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !kt && null !== tt.preview && (0, Vt.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: tt.preview.name
                  }), !kt && null === tt.preview && (0, Vt.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Vt.jsx)(Gt.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Vt.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [kt && (0, Vt.jsxs)(Ut.n, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Mt(tt.slotId, rt)
                    },
                    disabled: dt,
                    children: [(0, Vt.jsx)(Gt.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !kt && !Bt && (0, Vt.jsxs)(Ut.X, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Mt(tt.slotId, rt)
                    },
                    disabled: dt,
                    children: [(0, Vt.jsx)(Gt.b, {
                      name: "star"
                    }), " Replace"]
                  }), !kt && (0, Vt.jsxs)(Ut.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Mt(tt.slotId, null)
                    },
                    disabled: dt,
                    children: [(0, Vt.jsx)(Gt.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, tt.slotId)
            }))
          }), (0, Vt.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var gB = Bt(7479),
      LB = Bt(7208);
    const YB = 8,
      DB = 12;

    function dB(tt) {
      let {
        customLobbies: rt,
        favouriteLobbies: Bt,
        toggleLikeLobby: kt,
        showReport: St
      } = tt;
      const [Nt, gt] = (0, ft.useState)(YB);
      return (0, ft.useEffect)((() => {
        if (Nt >= rt.length) return;
        let tt = !0;
        return (0, pt.g)().then((() => {
          tt && gt(Nt + DB)
        })), () => {
          tt = !1
        }
      }), [Nt, rt.length]), (0, Vt.jsx)(Vt.Fragment, {
        children: rt.slice(0, Nt).map((tt => (0, Vt.jsx)(LB.f, {
          customLobby: tt,
          favouriteLobbies: Bt,
          toggleLikeLobby: kt,
          showReport: St
        }, tt.name)))
      })
    }
    var xB = Bt(7214),
      nB = Bt(7237),
      UB = Bt(7194),
      MB = Bt(2109),
      iB = Bt(7400),
      WB = Bt(3075),
      fB = Bt(1272),
      KB = Bt(2139);
    var ZB = Bt(13358);
    var XB = Bt(141);
    const QB = {
      skyblock: [Bt(13545).b]
    };
    var wB = Bt(467);
    const hB = {
      listedVariations: null,
      backgroundImage: gt.q,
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

    function OB(tt, rt) {
      const Bt = Er.i[tt.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, gt.g)(tt, "large"),
        badges: (0, xt.filterBadges)(null === Bt || void 0 === Bt ? void 0 : Bt.badges),
        category: tt.gameCategory,
        title: void 0 !== (null === Bt || void 0 === Bt ? void 0 : Bt.title) ? rt(Bt.title) : tt.name,
        variationTitle: null,
        description: void 0 !== (null === Bt || void 0 === Bt ? void 0 : Bt.description) ? rt(Bt.description) : tt.description,
        ownerSocialPreviewWithoutLocation: "owner" in tt ? tt.owner : null,
        ccu: tt.ccu,
        favourites: tt.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in tt ? tt.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function jB(tt) {
      var rt, Bt, kt;
      return null !== (rt = null !== (Bt = (0, XB.i)() ? function(tt) {
        for (const [rt, Bt] of Object.entries(QB)) {
          const kt = [rt, ...Bt.map((tt => (0, lt.yb)(rt, tt)))];
          if (kt.includes(tt)) return kt
        }
        return null
      }(tt) : null) && void 0 !== Bt ? Bt : null === (kt = Er.d[tt]) || void 0 === kt ? void 0 : kt.listedVariations) && void 0 !== rt ? rt : null
    }
    const PB = (0, tB.b)() ? (0, ft.lazy)((() => Promise.all([Bt.e(315), Bt.e(309), Bt.e(313), Bt.e(317), Bt.e(295)]).then((() => Bt(44401))))) : null;

    function cB() {
      const {
        gameNameWithVariation: tt
      } = (0, Vr.x)();
      if ((0, ft.useEffect)(MB.t, []), tt && (0, zr.p)(tt)) return (0, Vt.jsx)(bB, {
        urlId: tt
      }, tt);
      const rt = tt && (0, lr.j)(tt) ? tt : "firstParty";
      return (0, Vt.jsx)(yB, {}, rt)
    }

    function bB(tt) {
      let {
        urlId: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), {
        userContext: kt,
        isUserContextUpdating: St
      } = (0, wt.e)(), Nt = (0, ft.useMemo)((() => (0, Cr.h)(rt)), [rt]);
      (0, ft.useMemo)((() => {
        if (null === Nt) return;
        const tt = vt.userContextManager.peekCurrentUserContext();
        (null !== tt ? ar.e.getGame(tt, Nt.schematicId) : vt.userContextManager.getCurrentUserContext().then((tt => ar.e.getGame(tt, Nt.schematicId)))).catch((tt => {
          null === (0, ar.k)(tt) && console.error(`Failed to get the custom game ${Nt.schematicId}`, tt), (0, Cr.f)(rt)
        }))
      }), [Nt, rt]);
      const [gt, Lt] = (0, ft.useState)(null), Yt = (0, sr.b)();
      (0, ft.useEffect)((() => {
        if (null !== Nt || St) return;
        let tt = !0;
        return ar.e.getGameByUrlId(kt, rt).then((kt => {
          tt && (kt.takenDown ? mB(Bt, kt) : Lt({
            urlId: rt,
            game: kt
          }))
        })).catch((kt => {
          const St = null !== (0, ar.k)(kt);
          St || console.error(`Failed to find the custom game with urlId ${rt}`, kt), tt && (St ? mB(Bt, null) : (0, Tr.navigateToHomePage)())
        })), () => {
          tt = !1
        }
      }), [rt, Nt, St, kt, Bt]);
      const dt = null !== Nt && void 0 !== Nt ? Nt : (null === gt || void 0 === gt ? void 0 : gt.urlId) === rt ? gt.game : null;
      return null === dt ? (0, Vt.jsx)(Fr.c, {}) : Yt ? (0, Vt.jsx)(yB, {
        gameNameWithVariation: (0, lr.z)(dt.schematicId),
        knownCustomGame: dt
      }, dt.schematicId) : null
    }

    function mB(tt, rt) {
      (0, Tr.navigateToHomePage)(), (0, ZB.e)(tt, rt)
    }

    function yB(tt) {
      var rt, Bt, Lt, Mt, yt, Ft, pt, st;
      let {
        gameNameWithVariation: Ct,
        knownCustomGame: ut = null
      } = tt;
      const {
        t: Jt
      } = (0, Dt.B)();
      (0, Gr.h)();
      const At = (0, Gr.l)(),
        {
          userContext: qt,
          isUserContextUpdating: zt
        } = (0, wt.e)(),
        ot = (0, UB.f)(),
        et = (0, Tr.useNavigatePreserveSearch)(),
        Ht = (0, Vr.x)(),
        vt = (0, ft.useMemo)((() => Ct ? {
          gameNameWithVariation: Ct
        } : Ht), [Ct, Ht]),
        It = (0, Hr.n)(vt),
        Rt = (0, ft.useMemo)((() => {
          const tt = function(tt) {
            var rt, Bt;
            const kt = jB(tt);
            if (!kt || 0 === kt.length || kt.includes(tt)) return tt;
            const St = dt.i.getItem((0, Zt.p)(tt));
            return St && kt.includes(St) ? St : null !== (rt = null === (Bt = Er.d[tt]) || void 0 === Bt ? void 0 : Bt.defaultListedVariation) && void 0 !== rt ? rt : kt[0]
          }(It.gameNameWithVariation);
          return tt === It.gameNameWithVariation ? It : {
            ...It,
            gameNameWithVariation: tt
          }
        }), [It]);
      (0, ft.useEffect)((() => {
        const tt = It.gameNameWithVariation;
        Rt.gameNameWithVariation !== tt && tt !== (0, lt.Ab)(tt) && et((0, mt.w)(Rt.gameNameWithVariation), {
          replace: !0
        })
      }), [Rt.gameNameWithVariation, It.gameNameWithVariation, et]);
      const Et = (0, WB.s)({
        kind: "play",
        gameNameWithVariation: Rt.gameNameWithVariation,
        lobbyName: null
      });
      var tr;
      tr = It.gameNameWithVariation, (0, ft.useEffect)((() => {
        if (!fB.f.has(tr)) return KB.d.setViewingGame(tr), () => {
          KB.d.setViewingGame(null)
        }
      }), [tr]);
      const [rr, Br] = (0, ft.useState)(""), kr = ft.useRef(null), [Sr, Nr] = (0, ft.useState)(), gr = (0, lr.j)(Rt.gameNameWithVariation), Lr = (0, ft.useMemo)((() => gr ? null : function(tt, rt, Bt) {
        var kt, St;
        const Nt = Er.d[tt];
        return (0, wB.D)(Nt) ? null : {
          listedVariations: jB(tt),
          backgroundImage: (0, gt.k)(tt, (0, gt.c)(Nt)),
          badges: (0, xt.filterBadges)(Nt.badges),
          category: Nt.type,
          title: Bt(Nt.title),
          variationTitle: Nt.variationTitle ? Bt(Nt.variationTitle) : null,
          description: Bt(Nt.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== rt ? null !== (kt = rt[tt]) && void 0 !== kt ? kt : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Nt.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Nt.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (St = Nt.canCreateCustomLobbies) || void 0 === St || St,
          countdownInformation: (0, Zt.m)(tt)
        }
      }(Rt.gameNameWithVariation, At, Jt)), [gr, Rt.gameNameWithVariation, At, Jt]), [Yr, Dr] = (0, ft.useState)(!1), [dr, xr] = (0, ft.useState)(null), [nr, Ur] = (0, ft.useState)((() => ut ? OB(ut, Jt) : hB)), Mr = null !== Lr && void 0 !== Lr ? Lr : nr, [ir] = (0, ft.useState)(Mr === hB), Wr = (0, Nt.c)(Mr.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: fr,
        recentlyPlayedCustomLobbies: Kr
      } = (0, ft.useMemo)((() => function(tt, rt, Bt, kt) {
        var St;
        const Nt = tt => {
            const Bt = (0, lr.u)(tt),
              kt = rt.find((rt => "custom" === rt.type ? rt.schematicId === Bt : rt.gameNameWithVariation === tt));
            return kt ? [...kt.recentLobbies] : []
          },
          gt = (0, xt.getRecentGameNameWithVariationLobbiesKey)(tt),
          Lt = null !== (St = dt.i.getItem(gt)) && void 0 !== St ? St : [],
          Yt = [...Nt(tt), ...Lt],
          Dt = [];
        for (const dt of Yt)(0, rB.A)(dt) && !Dt.includes(dt) && Dt.push(dt);
        let nt = Yt;
        if (Bt) {
          const tt = Nt("classic_worlds"),
            rt = Yt.filter((rt => !tt.includes(rt)));
          nt = [...tt, ...rt]
        }
        const Ut = [],
          Mt = !1 === kt ? [] : nt;
        for (const dt of Mt)(0, rB.A)(dt) || Ut.includes(dt) || Ut.push(dt);
        return {
          recentlyPlayedPublicLobbies: Dt,
          recentlyPlayedCustomLobbies: Ut
        }
      }(Rt.gameNameWithVariation, ot, Mr.showWorldsInsteadOfCustomLobbies, Mr.canCreateCustomLobbies)), [Rt.gameNameWithVariation, ot, Mr.showWorldsInsteadOfCustomLobbies, Mr.canCreateCustomLobbies]), [Zr, Qr] = (0, ft.useState)(!0), [wr, hr] = (0, ft.useState)([]), [Or, jr] = (0, ft.useState)(null), [Pr, cr] = (0, ft.useState)("explore"), br = (0, ft.useRef)(!1), mr = (0, ft.useCallback)((tt => {
        (0, Kt.unstable_batchedUpdates)((() => {
          Nr(tt), Ur((rt => ({
            ...OB(tt, Jt),
            isFavourite: rt.isFavourite
          })))
        }))
      }), [Jt]);
      (0, ft.useEffect)((() => {
        null === Ir.e.get("gameEntrySource") && (0, Ir.i)("gameInformationPageDirect")
      }), []);
      const Fr = (0, ft.useRef)(null);
      (0, ft.useEffect)((() => {
        const tt = tt => {
            Fr.current = tt.target instanceof Element ? tt.target.closest("a, button") : null
          },
          rt = tt => {
            "Tab" === tt.key && (Fr.current = null)
          };
        return document.addEventListener("pointerdown", tt, !0), document.addEventListener("keydown", rt, !0), () => {
          document.removeEventListener("pointerdown", tt, !0), document.removeEventListener("keydown", rt, !0)
        }
      }), []), (0, ht.b)("Enter", (tt => {
        const rt = tt.target instanceof Element ? tt.target : null;
        if (tt.defaultPrevented || null !== rt && void 0 !== rt && rt.closest("input, textarea, select")) return;
        const Bt = null === rt || void 0 === rt ? void 0 : rt.closest("a, button");
        Bt && Bt !== Fr.current || (tt.preventDefault(), XB())
      })), (0, Ot.e)(Tr.navigateToHomePage);
      const sr = fr.length > 0 || Kr.length > 0,
        Cr = fr[0],
        Jr = Et.asksLeader || !Mr.useRejoinLastLobbyButton || 0 === fr.length,
        zr = gr && null === Mr.ownerSocialPreviewWithoutLocation,
        tB = qt.getPlayerName() === (null === Sr || void 0 === Sr || null === (rt = Sr.owner) || void 0 === rt ? void 0 : rt.name),
        kB = qt.playerHasRank("developer") || qt.playerHasRank("admin") && tB ? (0, or.g)(Rt.gameNameWithVariation, !0) : null,
        SB = null !== (Bt = null === (Lt = Mr.badges.find((tt => "event" === tt.type))) || void 0 === Lt ? void 0 : Lt.event) && void 0 !== Bt ? Bt : null,
        YB = Jr ? Ut.l : Ut.g,
        DB = function(tt, rt, Bt, kt) {
          const St = void 0 === rt || Bt ? null : kt("homePage:rejoinLobbyNumber", {
            number: rt
          });
          return tt.length > 0 ? {
            target: tt,
            label: kt("general:join"),
            reserveLabel: St
          } : {
            target: rt,
            label: null !== St && void 0 !== St ? St : kt("general:join"),
            reserveLabel: null
          }
        }(rr, Cr, !Jr, Jt),
        MB = (0, Vt.jsx)(nt.h, {
          tooltipInner: (0, Vt.jsx)("div", {
            children: Jt("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Vt.jsx)(YB, {
            className: "GameInformationButton",
            padDefaultFocus: Jr,
            disabled: Et.requested,
            onClick: () => {
              XB()
            },
            children: (0, Vt.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Jr && !Et.requested && (0, Vt.jsxs)(Vt.Fragment, {
                children: [(0, Vt.jsx)(Gt.b, {
                  name: "play"
                }), " "]
              }), (0, WB.d)(Jt, Et, "homePage:quickPlay")]
            })
          })
        });
      (0, ft.useEffect)((() => {
        if (!gr || zt) return;
        let tt = !0;
        const rt = (0, lr.u)(Rt.gameNameWithVariation);
        return ar.e.getGame(qt, rt).then((rt => {
          tt && (rt.takenDown ? xr({
            ownGame: rt
          }) : mr(rt))
        })).catch((rt => {
          const Bt = null !== (0, ar.k)(rt);
          Bt || console.error("Failed to get Custom Game information", rt), tt && (Bt ? xr({
            ownGame: null
          }) : (0, Tr.navigateToHomePage)())
        })), ar.e.getFavouriteGames(qt).then((Bt => {
          tt && Ur((tt => ({
            ...tt,
            isFavourite: Bt.includes(rt)
          })))
        })).catch((rt => {
          console.error("Failed to get favourite games", rt), tt && Dr(!0)
        })), () => {
          tt = !1
        }
      }), [gr, zt, Rt.gameNameWithVariation, mr, qt]), (0, ft.useEffect)((() => {
        null !== dr && mB(Jt, dr.ownGame)
      }), [dr, Jt]);
      const ZB = !gr && null === Lr;

      function XB(tt) {
        (0, WB.o)(Rt.gameNameWithVariation, null !== tt && void 0 !== tt ? tt : null, "game_page", void 0 !== tt) || function(tt) {
          (0, iB.d)();
          const rt = void 0 === tt ? (0, vr.h)() : null;
          et(null !== rt && void 0 !== rt ? rt : (0, Xt.c)(Rt.gameNameWithVariation, tt))
        }(tt)
      }(0, ft.useEffect)((() => {
        ZB && (0, Tr.navigateToHomePage)()
      }), [ZB]), (0, ft.useEffect)((() => {
        if (!1 === Mr.canCreateCustomLobbies) return;
        let tt = !0;
        return null !== Mr.showWorldsInsteadOfCustomLobbies && !1 === zt && (Qr(!0), ar.e.getFavouriteLobbies(qt).then((tt => {
          jr(tt)
        })), ar.e.getOpenCustomLobbies(qt, {
          gameNameWithVariation: Mr.showWorldsInsteadOfCustomLobbies ? "classic" : Rt.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Pr,
          onlyFavouriteLobbies: "favourite" === Pr
        }).then((rt => {
          tt && (0, Kt.unstable_batchedUpdates)((() => {
            hr(rt), Qr(!1)
          }))
        })).catch((rt => {
          console.error("Failed to get open custom lobbies", rt), tt && Qr(!1)
        }))), () => {
          tt = !1
        }
      }), [zt, Rt, Pr, Mr.showWorldsInsteadOfCustomLobbies, Mr.canCreateCustomLobbies, qt]);
      const QB = (0, ft.useCallback)((async tt => {
          try {
            if (!Or) return;
            Or.includes(tt) ? (ar.e.unfavouriteLobby(qt, tt), jr(Or.filter((rt => rt !== tt)))) : (ar.e.favouriteLobby(qt, tt).catch((tt => {
              console.error("Failed to favourite lobby", tt)
            })), jr([...Or, tt]))
          } catch (rt) {
            console.error("Failed to like lobby", rt)
          }
        }), [qt, Or]),
        cB = (null === Sr || void 0 === Sr ? void 0 : Sr.schematicId) === (0, lr.u)(It.gameNameWithVariation) ? Sr : null,
        bB = cB && (0, mt.H)(It.gameNameWithVariation, (tt => Jt(tt)), cB);
      (0, ur.i)(cB && (0, mt.w)(It.gameNameWithVariation, cB));
      const yB = pr.featureFlags.canUseCustomLobbies && !0 === Mr.canCreateCustomLobbies;
      (0, ft.useEffect)((() => {
        yB && (0, Ar.j)()
      }), [yB]);
      const pB = (0, Vt.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, Vt.jsx)(Tt, {
          gameNameWithVariation: Rt.gameNameWithVariation
        })
      });
      return (0, Vt.jsx)(Vt.Fragment, {
        children: (0, Vt.jsxs)("article", {
          className: it()("GameInformation", {
            GameInformationFadeIn: ir,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Mt = Mr.countdownInformation) || void 0 === Mt ? void 0 : Mt.type)
          }),
          children: [bB && (0, Vt.jsx)(Qt.d, {
            meta: bB
          }), (0, Vt.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Vt.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Vt.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Vt.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Vt.jsx)("div", {
                  className: it()("GameInformationTopBackgroundImage", Yt.h),
                  style: (0, Yt.g)(Wr),
                  children: (0, Vt.jsx)(Yt.c, {
                    image: Wr
                  })
                })]
              }), (0, Vt.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Vt.jsx)(gB.d, {
                  gamePage: !0
                }), (0, Vt.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Vt.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Vt.jsxs)("div", {
                      className: it()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: zr
                      }),
                      children: [Mr.badges.map((tt => (0, Vt.jsx)(kt.d, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${tt.type}`,
                        children: (0, Vt.jsx)(ct.d, {
                          badge: tt
                        })
                      }, tt.type))), gr && (0, Vt.jsx)(kt.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Vt.jsx)(Pt.c, {
                          text: (0, St.ub)({
                            type: "playerCrafted"
                          })
                        })
                      }), Mr.category && (0, Vt.jsx)(kt.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Vt.jsx)(Pt.c, {
                          text: [{
                            str: (0, St.vb)(Mr.category).toUpperCase()
                          }]
                        })
                      }), null !== Mr.ccu && (0, Vt.jsxs)(kt.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Vt.jsx)(Gt.b, {
                          name: "user"
                        }), (0, rB.J)(Mr.ccu), " online"]
                      }), null !== Mr.ownerSocialPreviewWithoutLocation && (0, Vt.jsxs)(kt.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Vt.jsx)("span", {
                          children: "Made by"
                        }), (0, Vt.jsx)(qr.i, {
                          playerSocialPreview: {
                            ...Mr.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), zr && (0, Vt.jsxs)(kt.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Vt.jsx)("span", {
                          children: "Made by"
                        }), (0, Vt.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Mr.favourites && (null !== Mr.isFavourite || gr && !Yr) && (0, Vt.jsx)(Ut.x, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== br.current && (br.current = !0, null !== Mr.isFavourite)) {
                              const tt = (0, lr.u)(Rt.gameNameWithVariation);
                              let rt;
                              Mr.isFavourite ? (rt = -1, ar.e.unfavouriteGame(qt, tt).catch((tt => {
                                console.error("Failed to get unfavourite game", tt)
                              })).finally((() => {
                                br.current = !1
                              }))) : (rt = 1, ar.e.favouriteGame(qt, tt).catch((tt => {
                                console.error("Failed to get favourite game", tt)
                              })).finally((() => {
                                br.current = !1
                              }))), Ur((tt => ({
                                ...tt,
                                isFavourite: !tt.isFavourite
                              }))), Ur((tt => ({
                                ...tt,
                                favourites: tt.favourites + rt
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (yt = Mr.isFavourite) && void 0 !== yt && yt,
                        disabled: null === Mr.isFavourite,
                        className: it()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Mr.isFavourite
                        })
                      }, null === Mr.isFavourite ? "pending" : "known"), gr && !zr && pr.featureFlags.useSocialFeatures && !tB && (0, Vt.jsx)(xB.c, {
                        targetType: "customGame",
                        targetId: (0, lr.u)(Rt.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), kB && (gr || (0, Rr.h)(kB)) && (0, Vt.jsxs)(Ut.l, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          et((0, er.p)(kB))
                        },
                        children: [(0, Vt.jsx)(Gt.b, {
                          name: "star-christmas"
                        }), " ", Jt("studio:viewInStudio")]
                      }), gr && qt.playerHasRank("developer") && (0, Vt.jsxs)(Ut.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, BB.d)({
                            schematicId: (0, lr.u)(Rt.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Vt.jsx)(Gt.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), gr && qt.playerHasRank("developer") && (0, Vt.jsxs)(Ut.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Xr.NotificationProvider.showCustomPopup({
                            body: () => (0, Vt.jsx)(NB, {
                              schematicId: (0, lr.u)(Rt.gameNameWithVariation),
                              gameName: Mr.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Vt.jsx)(Gt.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Ft = Mr.countdownInformation) || void 0 === Ft ? void 0 : Ft.type) && (0, Vt.jsxs)(kt.d, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Vt.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Vt.jsx)(jt.b, {
                            toTime: Mr.countdownInformation.countdownToTime
                          })]
                        }), (0, Vt.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Mr.countdownInformation.previewText
                        })]
                      })]
                    }, zr ? "pending" : "shown"), (0, Vt.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Vt.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Vt.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Mr.title, " ", Mr.variationTitle && (null === (pt = Er.d[Rt.gameNameWithVariation]) || void 0 === pt ? void 0 : pt.variationThumbnailUseBigRatio) && (0, Vt.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Mr.variationTitle
                          })]
                        })
                      }), Mr.listedVariations && Mr.listedVariations.length > 1 && (0, Vt.jsx)("div", {
                        className: it()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (st = Er.d[Rt.gameNameWithVariation]) || void 0 === st ? void 0 : st.variationThumbnailUseBigRatio
                        }),
                        children: Mr.listedVariations.map((tt => {
                          var rt, Bt;
                          return (0, Vt.jsxs)(FB, {
                            variation: tt,
                            isSelected: Rt.gameNameWithVariation === tt,
                            children: [null !== At && (0, Vt.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Vt.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Vt.jsx)(Gt.b, {
                                  name: "user"
                                }), " ", (0, rB.J)(null !== (rt = At[tt]) && void 0 !== rt ? rt : 0)]
                              })
                            }), (0, Vt.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Jt(null !== (Bt = Er.d[tt].variationTitle) && void 0 !== Bt ? Bt : Er.d[tt].title)
                            }), (0, Vt.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, xt.filterBadges)(Er.d[tt].badges).map((tt => (0, Vt.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + tt.type,
                                children: (0, Vt.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Vt.jsx)(ct.d, {
                                    badge: tt
                                  })
                                })
                              }, tt.type)))
                            })]
                          }, tt)
                        }))
                      })]
                    }), Mr.description && (0, Vt.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Mr.description
                    })]
                  }), !gr && (0, Vt.jsx)(yr, {
                    gameNameWithVariation: Rt.gameNameWithVariation
                  }), (0, Vt.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Vt.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Jr && (0, Vt.jsx)(nt.h, {
                        tooltipInner: (0, Vt.jsx)("div", {
                          children: Jt("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Vt.jsx)(Ut.l, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            XB(Cr)
                          },
                          children: (0, Vt.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Vt.jsx)(Gt.b, {
                              name: "play"
                            }), " ", Jt("homePage:rejoinLobbyNumber", {
                              number: Cr
                            })]
                          })
                        })
                      }), Jr && MB]
                    }), (0, Vt.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Jr && MB, (0, Vt.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Vt.jsx)(Gt.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Vt.jsx)(Wt.e, {
                          className: "JoinLobbyInput",
                          placeholderText: Jt("homePage:lobbyName"),
                          maxLength: rB.H,
                          domRef: kr,
                          onValueChange: tt => {
                            tt = (0, rB.nb)(tt), Br(tt)
                          },
                          onEnter: () => {
                            XB(DB.target)
                          }
                        }), (0, Vt.jsx)(Ut.g, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            XB(DB.target)
                          },
                          children: (0, Vt.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Vt.jsx)("span", {
                              children: DB.label
                            }), null !== DB.reserveLabel && (0, Vt.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: DB.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Vt.jsxs)("section", {
                      className: it()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !sr
                      }),
                      children: [(0, Vt.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Vt.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Vt.jsx)(Gt.b, {
                            name: "clock-rotate-left"
                          }), sr && (0, Vt.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Jt("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Vt.jsx)(nB.b, {
                        lobbyGroups: [fr, Kr],
                        onLobbyClick: tt => {
                          XB(tt)
                        },
                        keyPrefix: Rt.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== SB && (0, Vt.jsx)(bt.c, {
                eventName: SB,
                children: PB && !gr && (0, Vt.jsx)(ft.Suspense, {
                  fallback: null,
                  children: (0, Vt.jsx)(PB, {
                    gameNameWithVariation: Rt.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Mr.description && (0, Vt.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Mr.description
              }), PB && null === SB && !gr && (0, Vt.jsx)(ft.Suspense, {
                fallback: null,
                children: (0, Vt.jsx)(PB, {
                  gameNameWithVariation: Rt.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), yB && (0, Vt.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Vt.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Vt.jsxs)("div", {
                  className: it()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Mr.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Mr.showWorldsInsteadOfCustomLobbies && (0, Vt.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Vt.jsx)(Gt.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Vt.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Vt.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Jt("game:worlds")]
                    })]
                  }), !1 === Mr.showWorldsInsteadOfCustomLobbies && (0, Vt.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Vt.jsx)(Gt.b, {
                      name: "joystick"
                    }), (0, Vt.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Vt.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Jt("homePage:customLobbies")]
                    })]
                  }), (0, Vt.jsx)(Ut.X, {
                    onClick: () => {
                      cr("explore")
                    },
                    active: "explore" === Pr,
                    children: Jt("general:explore")
                  }), (0, Vt.jsx)(Ut.X, {
                    onClick: () => {
                      cr("favourite")
                    },
                    active: "favourite" === Pr,
                    children: Jt("homePage:favouriteLobbies")
                  }), (0, Vt.jsx)(Ut.X, {
                    onClick: () => {
                      cr("owned")
                    },
                    active: "owned" === Pr,
                    children: Jt("homePage:ownedLobbies")
                  })]
                }), (0, Vt.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Vt.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Vt.jsx)(LB.e, {
                      label: "Create",
                      gameNameWithVariation: Rt.gameNameWithVariation,
                      onClick: () => {
                        (0, Ar.f)(Rt.gameNameWithVariation)
                      }
                    }), !0 === Zr && (0, Vt.jsx)(LB.h, {}), !1 === Zr && (0, Vt.jsx)(dB, {
                      customLobbies: wr,
                      favouriteLobbies: Or,
                      toggleLikeLobby: QB,
                      showReport: pr.featureFlags.useSocialFeatures && "owned" !== Pr
                    })]
                  }), pB]
                })]
              })
            })]
          }), !yB && pB]
        })
      })
    }

    function FB(tt) {
      let {
        variation: rt,
        isSelected: Bt,
        children: St
      } = tt;
      const Dt = Er.d[rt],
        xt = (0, gt.k)(rt, (0, gt.o)(Dt)),
        nt = (0, Nt.c)(xt),
        Ut = (0, Lt.f)([(0, gt.h)(rt, (0, gt.c)(Dt))]);
      return (0, Vt.jsxs)(kt.d, {
        as: Tr.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, mt.w)(rt),
        replace: !0,
        className: it()("GameInformationVariation", Yt.h, {
          SelectedGameInformationVariation: Bt
        }),
        onClick: tt => {
          if (!(0, Jr.c)(tt)) return;
          const Bt = (0, Zt.p)(rt);
          dt.i.setItem(Bt, rt)
        },
        onMouseEnter: Ut.start,
        onMouseLeave: Ut.cancel,
        onFocus: Ut.start,
        onBlur: Ut.cancel,
        style: null !== nt.src ? {
          "--variation-art": `url(${nt.src})`
        } : void 0,
        children: [(0, Vt.jsx)(Yt.c, {
          image: nt
        }), St]
      })
    }
  },
  10414: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      h: () => Dt
    });
    var kt = Bt(8120);
    const St = "#35436e",
      Nt = 3,
      gt = "#35436e",
      Lt = 4.5;

    function Yt(tt) {
      return dt(tt, St, Nt)
    }

    function Dt(tt) {
      return dt(tt, gt, Lt)
    }

    function dt(tt, rt, Bt) {
      const St = xt((0, kt.c)(rt)),
        Nt = tt => {
          return rt = xt(tt), kt = St, (Math.max(rt, kt) + .05) / (Math.min(rt, kt) + .05) >= Bt;
          var rt, kt
        },
        gt = (0, kt.c)(tt);
      if (Nt(gt)) return tt;
      for (let Lt = 5; Lt < 100; Lt += 5) {
        const tt = (0, kt.c)((0, kt.g)(gt.map((tt => tt + (255 - tt) * Lt / 100))));
        if (Nt(tt)) return (0, kt.g)(tt)
      }
      return "#ffffff"
    }

    function xt(tt) {
      const [rt, Bt, kt] = tt.map((tt => {
        const rt = tt / 255;
        return rt <= .03928 ? rt / 12.92 : ((rt + .055) / 1.055) ** 2.4
      }));
      return .2126 * rt + .7152 * Bt + .0722 * kt
    }
  },
  9882: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Zt
    });
    var kt = Bt(69),
      St = Bt(1902),
      Nt = Bt(1960),
      gt = Bt(2976),
      Lt = Bt(1366),
      Yt = Bt(1912),
      Dt = Bt(1787),
      dt = Bt(1815),
      xt = Bt(1313),
      nt = Bt.n(xt),
      Ut = Bt(9877),
      Mt = Bt(1338);

    function it(tt) {
      let {
        info: rt,
        className: Bt
      } = tt;
      const {
        statusText: kt,
        rowText: St
      } = (0, Ut.d)();
      return (0, Mt.jsxs)("div", {
        className: nt()("GameApprovalInfoDetails", Bt),
        children: [(0, Mt.jsxs)("div", {
          className: nt()("GameApprovalInfoSummary", rt.overallPassed ? "Passed" : "Failed"),
          children: [(0, Mt.jsx)(dt.b, {
            name: rt.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Mt.jsx)("span", {
            children: kt(rt.status)
          })]
        }), rt.rows.length > 0 && (0, Mt.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: rt.rows.map((tt => {
            const {
              label: rt,
              value: Bt
            } = St(tt);
            return (0, Mt.jsxs)("div", {
              className: nt()("GameApprovalInfoRow", tt.passed ? "Passed" : "Failed"),
              children: [(0, Mt.jsx)(dt.b, {
                name: tt.passed ? "check" : "xmark"
              }), (0, Mt.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Mt.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: rt
                }), null !== Bt && (0, Mt.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Bt
                })]
              })]
            }, tt.kind)
          }))
        })]
      })
    }
    var Wt = Bt(1452),
      ft = Bt(1781),
      Kt = Bt(1577);

    function Zt(tt) {
      ft.NotificationProvider.showCustomPopup({
        body: () => (0, Mt.jsx)(Xt, {
          ...tt
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Xt(tt) {
      let {
        schematicId: rt,
        canOverride: Bt,
        onApprovalChanged: xt
      } = tt;
      const {
        t: nt
      } = (0, Wt.B)(), {
        userContext: Ut
      } = (0, Lt.e)(), ft = (0, gt.d)(), [Zt, Xt] = (0, kt.useState)(null), [Qt, wt] = (0, kt.useState)(null), [ht, Ot] = (0, kt.useState)(!1), jt = (0, kt.useCallback)((() => {
        wt(null), Nt.e.getGameApprovalInfo(Ut, rt).then((tt => {
          ft.current && Xt(tt)
        })).catch((tt => {
          console.error("Failed to get game approval info", tt), ft.current && wt(nt("studio:approvalLoadFailed"))
        }))
      }), [Ut, rt, ft, nt]);
      (0, kt.useEffect)((() => {
        jt()
      }), [jt]);
      const Pt = tt => {
        ht || (Ot(!0), Nt.e.setGameApproval(Ut, rt, tt).then((() => {
          null === xt || void 0 === xt || xt(), ft.current && jt()
        })).catch((tt => {
          console.error("Failed to set game approval", tt)
        })).finally((() => {
          ft.current && Ot(!1)
        })))
      };
      return (0, Mt.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Mt.jsx)(Kt.e, {
          role: "heading",
          "aria-level": 1,
          children: nt("studio:approvalTitle")
        }), !Zt && !Qt && (0, Mt.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Mt.jsx)(Yt.c, {})
        }), Qt && (0, Mt.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Qt
        }), Zt && (0, Mt.jsxs)(Mt.Fragment, {
          children: [(0, Mt.jsx)(it, {
            info: Zt
          }), Bt && (0, Mt.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== Zt.manualOverride && (0, Mt.jsx)(Dt.h, {
              tooltipInner: (0, Mt.jsx)("div", {
                children: nt("studio:approvalApproveTooltip")
              }),
              children: (0, Mt.jsxs)(St.l, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Pt(!0)
                },
                disabled: ht,
                children: [(0, Mt.jsx)(dt.b, {
                  name: "check"
                }), " ", nt("studio:approvalApprove")]
              })
            }), !1 !== Zt.manualOverride && (0, Mt.jsx)(Dt.h, {
              tooltipInner: (0, Mt.jsx)("div", {
                children: nt("studio:approvalDenyTooltip")
              }),
              children: (0, Mt.jsxs)(St.R, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Pt(!1)
                },
                disabled: ht,
                children: [(0, Mt.jsx)(dt.b, {
                  name: "xmark"
                }), " ", nt("studio:approvalDeny")]
              })
            }), null !== Zt.manualOverride && (0, Mt.jsx)(Dt.h, {
              tooltipInner: (0, Mt.jsx)("div", {
                children: nt("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Mt.jsxs)(St.g, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Pt(null)
                },
                disabled: ht,
                children: [(0, Mt.jsx)(dt.b, {
                  name: "arrows-rotate"
                }), " ", nt("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9877: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      d: () => gt
    });
    var kt = Bt(155),
      St = Bt(1452);
    const Nt = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function gt() {
      const {
        t: tt,
        selectedLanguage: rt
      } = (0, St.B)();
      return {
        statusText: rt => tt(Nt[rt]),
        rowText: Bt => {
          const Nt = (tt, Bt) => (0, kt.O)((0, St.m)(rt.code, tt), 0, Bt),
            gt = (rt, Bt) => null === Bt ? rt : tt("studio:approvalWithMinDays", {
              value: rt,
              days: Bt
            });
          switch (Bt.kind) {
            case "ownerAccountAge": {
              const rt = Bt.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: tt("studio:approvalAccountAgeLabel"),
                value: gt(tt(rt, {
                  age: Nt(rt, Bt.accountAgeMs)
                }), Bt.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: tt("studio:approvalSinceUnbannedLabel"), value: gt(Nt("studio:approvalSinceUnbannedLabel", Bt.sinceMs), Bt.minDays)
              };
            case "reportHold": {
              const {
                detail: rt
              } = Bt;
              if (null === rt) return {
                label: tt("studio:approvalUnderInvestigation"),
                value: null
              };
              const kt = rt.weightedReporters.toFixed(1),
                St = rt.threshold.toFixed(1),
                gt = tt("studio:approvalReportHoldLabel", {
                  hours: rt.windowHours
                });
              if (null === rt.heldUntil) return {
                label: gt,
                value: tt("studio:approvalReportHoldValue", {
                  weightedReporters: kt,
                  threshold: St
                })
              };
              const Lt = "studio:approvalReportHoldValueHeld";
              return {
                label: gt,
                value: tt(Lt, {
                  weightedReporters: kt,
                  threshold: St,
                  time: Nt(Lt, rt.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Lt(tt) {
      return null === tt.manualOverride && tt.rows.some((tt => "reportHold" === tt.kind && !tt.passed))
    }
  },
  13358: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Wt,
      e: () => ft
    });
    var kt = Bt(459),
      St = Bt(931),
      Nt = Bt(153),
      gt = Bt(1289),
      Lt = Bt(778),
      Yt = Bt(2571),
      Dt = Bt(3078),
      dt = Bt(1960),
      xt = Bt(1781),
      nt = Bt(1375),
      Ut = Bt(13353),
      Mt = Bt(1977),
      it = Bt(2002);

    function Wt(tt, rt) {
      const Bt = !0 === rt.debugResult.gameRefused,
        Nt = Bt || rt.code === kt.n.REQUEST_TO_MATCHMAKING ? (0, Ut.o)(rt.message) : null;
      if (null !== Nt) return Qt(tt, tt((0, Ut.t)(Nt)), tt(Ut.q[Nt])), !0;
      if (Bt) return async function(tt) {
        const {
          gameNameWithVariation: rt,
          lobbyName: Bt,
          shownLobbyName: kt
        } = Yt.gameBridge.latest("connectedGame"), St = "classic" === rt && (0, Lt.x)(Bt) ? kt : await (0, Dt.k)(tt, rt, Bt);
        return "" !== St ? tt("general:cantJoinGame", {
          game: St
        }) : tt("general:cantJoinThisGame")
      }(tt).then((Bt => {
        Qt(tt, Bt, rt.message)
      })), !0;
      const {
        joinFailure: gt
      } = rt.debugResult, dt = "refused" === (null === gt || void 0 === gt ? void 0 : gt.at) ? gt.code : null;
      return dt === St.e.reviewLobbyEmpty.code ? (Qt(tt, tt("general:cantJoinThisGame"), St.e.reviewLobbyEmpty.text), !0) : dt === St.e.schematicNotPublished.code ? (async function(tt, rt) {
        const Bt = Kt(),
          kt = await Xt(Bt);
        if (null === kt || kt.gamePublished || !await async function(tt) {
            const rt = await nt.userContextManager.getCurrentUserContext();
            return !rt.playerHasRank("developer") || rt.getPlayerName() === tt.owner.name
          }(kt)) return void Qt(tt, tt("general:cantJoinThisGame"), rt);
        await Zt(tt, "rocket-launch", tt("studio:gameNotPublishedTitle", {
          game: kt.name
        }), tt("studio:publishInStudio"), Bt)
      }(tt, rt.message), !0) : (dt === St.e.schematicBanned.code || dt === St.e.customGameTakenDown.code) && (Xt(Kt()).then((rt => {
        ft(tt, rt)
      })), !0)
    }

    function ft(tt, rt) {
      !0 !== (null === rt || void 0 === rt ? void 0 : rt.takenDown) ? Qt(tt, tt("general:cantJoinThisGame"), St.e.customGameTakenDown.text) : Zt(tt, "lock", tt("studio:gameTakenDownTitle", {
        game: rt.name
      }), tt("studio:viewInStudio"), rt.schematicId)
    }

    function Kt() {
      return (0, Nt.u)(Yt.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Zt(tt, rt, Bt, kt, St) {
      !0 === await xt.NotificationProvider.showPromptPopup({
        icon: rt,
        title: Bt,
        confirmText: kt,
        cancelText: tt("general:cancel")
      }).getResult() && (0, Mt.navigatePreserveSearch)((0, it.p)((0, gt.e)(St), "manage"))
    }
    async function Xt(tt) {
      try {
        return await dt.e.getGame(await nt.userContextManager.getCurrentUserContext(), tt, !0)
      } catch (rt) {
        return (0, dt.i)(rt) || console.error(`Failed to get game ${tt}`, rt), null
      }
    }

    function Qt(tt, rt, Bt) {
      xt.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: rt,
        subtitle: Bt,
        confirmText: tt("general:ok"),
        cancelText: ""
      })
    }
  },
  8120: (tt, rt, Bt) => {
    function kt(tt) {
      return `#${[0,1,2].map((rt=>Math.round(Math.min(255,Math.max(0,tt[rt]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function St(tt) {
      return [parseInt(tt.slice(1, 3), 16), parseInt(tt.slice(3, 5), 16), parseInt(tt.slice(5, 7), 16)]
    }
    Bt.d(rt, {
      c: () => St,
      g: () => kt
    })
  },
  13353: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      f: () => Yt,
      h: () => gt,
      l: () => dt,
      o: () => xt,
      q: () => Ut,
      t: () => nt
    });
    var kt = Bt(931),
      St = Bt(7251);

    function Nt(tt) {
      return gt(tt) === kt.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function gt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }
    const Lt = new Set([kt.e.failedConnectionArgs.code, kt.e.failedConnectionArgs2.code, kt.e.failedConnectionArgs4.code, kt.e.failedConnectionArgs5.code]);

    function Yt(tt) {
      return "refused" === (null === tt || void 0 === tt ? void 0 : tt.at) && Lt.has(tt.code)
    }
    let Dt = 0;

    function dt() {
      return Dt++, 1 === Dt ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xt(tt) {
      var rt;
      return null !== (rt = Object.keys(St.e).find((rt => St.e[rt] === tt))) && void 0 !== rt ? rt : null
    }

    function nt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ut = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13519: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    let kt = null,
      St = null;

    function Nt() {
      return kt ??= Promise.all([Bt.e(307), Bt.e(1)]).then((() => Bt(44480))).then((tt => (St = tt, tt)), (tt => {
        throw kt = null, tt
      })), kt
    }
  },
  13545: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      e: () => kt
    });
    const kt = "skyblockSkills",
      St = "skills_test_gym"
  },
  13521: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  13526: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  13531: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  9726: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9731: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9737: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  13538: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  13540: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);