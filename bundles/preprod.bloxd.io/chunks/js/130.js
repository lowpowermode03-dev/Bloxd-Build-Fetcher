export const id = 130;
export const ids = [130, 150];
export const modules = {
  13924: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => wh
    });
    var xh = Bh(1546),
      Vh = Bh(1320),
      kh = Bh(1326),
      Oh = Bh.n(kh),
      vh = Bh(52),
      Zh = Bh(1965),
      Rh = Bh(5596),
      nh = Bh(1467),
      oh = Bh(3319),
      Wh = Bh(1937),
      Th = Bh(3306),
      Hh = Bh(5287),
      th = Bh(5662),
      fh = Bh(1388),
      Xh = Bh(1364);
    const Kh = 15e3,
      mh = 2500;

    function wh(hh) {
      var bh;
      let {
        eventName: Bh,
        inPlace: kh = !1,
        children: wh
      } = hh;
      const {
        t: Ch
      } = (0, nh.D)(), ih = Vh.g[Bh], [Yh, Qh] = (0, vh.useState)((() => Date.now() >= ih.endsAt.getTime())), [Lh, ph] = (0, vh.useState)("overall"), dh = function(hh, bh) {
        const {
          userContext: Bh,
          isUserContextUpdating: xh
        } = (0, fh.e)(), Vh = `${hh}:${bh}`, [kh, Oh] = (0, vh.useState)({
          requestKey: Vh,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, vh.useEffect)((() => {
          if (xh) return;
          let kh, vh = !1;
          const Rh = async () => {
            if ("visible" === document.visibilityState) try {
              const xh = await Zh.c.getGameEventLeaderboard(Bh, {
                event: hh,
                scope: bh
              });
              vh || Oh({
                requestKey: Vh,
                leaderboard: {
                  status: "loaded",
                  leaderboard: xh
                }
              })
            } catch {
              vh || Oh((hh => hh.requestKey === Vh && "loaded" === hh.leaderboard.status ? hh : {
                requestKey: Vh,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            vh || (kh = setTimeout(Rh, Kh))
          };
          return Rh(), () => {
            vh = !0, clearTimeout(kh)
          }
        }), [hh, bh, Vh, Bh, xh]), kh.requestKey === Vh ? kh.leaderboard : {
          status: "loading"
        }
      }(Bh, Lh), Ih = function(hh) {
        const bh = (0, vh.useRef)(null),
          Bh = (0, vh.useRef)(0),
          xh = (0, vh.useRef)(),
          [Vh, kh] = (0, vh.useState)({});
        return (0, vh.useEffect)((() => {
          const Vh = null === hh || void 0 === hh ? void 0 : hh.entries;
          if (!Vh) return;
          const Oh = new Map(Vh.map((hh => [hh.player.name, hh.value]))),
            vh = bh.current;
          if (bh.current = Oh, null === vh) return;
          const Zh = {};
          for (const [hh, bh] of Oh) {
            const xh = vh.get(hh);
            void 0 !== xh && bh > xh && (Zh[hh] = {
              amount: bh - xh,
              key: Bh.current++
            })
          }
          0 !== Object.keys(Zh).length && (kh(Zh), clearTimeout(xh.current), xh.current = setTimeout((() => {
            kh({})
          }), mh))
        }), [hh]), (0, vh.useEffect)((() => () => {
          clearTimeout(xh.current)
        }), []), Vh
      }("loaded" === dh.status ? dh.leaderboard : null), Jh = function(hh) {
        const [bh, Bh] = (0, vh.useState)(null), xh = "loaded" === hh.status ? hh.leaderboard.goalProgress : void 0;
        return (0, vh.useEffect)((() => {
          xh && Bh(xh)
        }), [xh]), bh
      }(dh), Sh = oh.d[`profileEffect_${ih.prizePack}`], ah = Sh ? null : (0, Rh.c)(ih.prizePack);
      if (Yh) return null;
      const Nh = "loaded" === dh.status ? dh.leaderboard : null,
        gh = null !== (bh = null === Nh || void 0 === Nh ? void 0 : Nh.entries) && void 0 !== bh ? bh : null,
        Fh = null !== Nh && void 0 !== Nh && Nh.own && null !== gh && !gh.some((hh => hh.isOwn)) ? Nh.own : null;
      return (0, Xh.jsx)("section", {
        className: Oh()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: kh
        }),
        children: (0, Xh.jsxs)(xh.c, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, Xh.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Xh.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Xh.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Xh.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Ch("gameEvents:live")]
              }), (0, Xh.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Ch("gameEvents:endsIn"), (0, Xh.jsx)(Hh.b, {
                  toTime: ih.endsAt,
                  onReachEndOfCountdown: () => {
                    Qh(!0)
                  }
                })]
              })]
            }), (0, Xh.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Ch(ih.titleKey)
            }), ih.descriptionKey && (0, Xh.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Ch(ih.descriptionKey)
            }), (0, Xh.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Xh.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Sh || ah) && (0, Xh.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Sh && (0, Xh.jsx)(Sh, {}), ah && (0, Xh.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: ah,
                    alt: ""
                  })]
                }), (0, Xh.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Xh.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Ch("gameEvents:prize")
                  }), (0, Xh.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Ch(ih.prizeNameKey)
                  })]
                })]
              }), (0, Xh.jsx)(lh, {
                event: ih,
                progress: Jh
              })]
            })]
          }), (0, Xh.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Xh.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Xh.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Ch(ih.leaderboard.titleKey)
              }), (0, Xh.jsx)(th.d, {
                ariaLabel: Ch("gameEvents:leaderboardScope"),
                options: Vh.c.map((hh => ({
                  value: hh,
                  label: Ch(`gameEvents:${hh}Scope`)
                }))),
                value: Lh,
                onChange: ph
              })]
            }), "loading" === dh.status && (0, Xh.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Xh.jsx)(Wh.c, {})
            }), ("unavailable" === dh.status || "loaded" === dh.status && null === gh) && (0, Xh.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Ch("gameEvents:leaderboardUnavailable")
            }), null !== gh && 0 === gh.length && (0, Xh.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Ch("friends" === Lh ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== gh && gh.length > 0 && (0, Xh.jsx)("ol", {
              className: "GameEventPanelRows",
              children: gh.map((hh => {
                const bh = Ih[hh.player.name];
                return (0, Xh.jsxs)("li", {
                  className: Oh()("GameEventPanelRow", {
                    GameEventPanelRowOwn: hh.isOwn,
                    GameEventPanelRowTop: hh.rank <= 3
                  }),
                  children: [(0, Xh.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", hh.rank]
                  }), (0, Xh.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Xh.jsx)(Th.f, {
                      playerSocialPreview: {
                        ...hh.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== bh && (0, Xh.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", bh.amount.toLocaleString()]
                  }, bh.key), (0, Xh.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: hh.value.toLocaleString()
                  })]
                }, hh.player.name)
              }))
            }), Fh && (0, Xh.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Xh.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Fh.rank.toLocaleString()]
              }), (0, Xh.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Ch("gameEvents:yourPlace")
              }), (0, Xh.jsx)("span", {
                className: "GameEventPanelScore",
                children: Fh.value.toLocaleString()
              })]
            })]
          }), wh]
        })
      })
    }

    function lh(hh) {
      let {
        event: bh,
        progress: Bh
      } = hh;
      const {
        t: xh
      } = (0, nh.D)(), Vh = null !== Bh && bh.prizeGoals.some(((hh, bh) => Bh[bh] >= hh.target));
      let kh = 1 === bh.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Vh && (kh = "gameEvents:prizeEarned"), (0, Xh.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Xh.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: xh(kh)
        }), (0, Xh.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: bh.prizeGoals.map(((hh, bh) => {
            const Vh = null === Bh ? null : Math.min(Bh[bh], hh.target);
            return (0, Xh.jsxs)(vh.Fragment, {
              children: [bh > 0 && (0, Xh.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: xh("gameEvents:goalsOr")
              }), (0, Xh.jsxs)("div", {
                className: Oh()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Vh === hh.target
                }),
                children: [(0, Xh.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: xh(hh.labelKey)
                }), (0, Xh.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Xh.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Vh && void 0 !== Vh ? Vh : 0) / hh.target * 100 + "%"
                    }
                  }), null !== Vh && (0, Xh.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Vh.toLocaleString(), " / ", hh.target.toLocaleString()]
                  })]
                })]
              })]
            }, hh.board)
          }))
        })]
      })
    }
  },
  13919: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => LB
    });
    var xh = Bh(1546),
      Vh = Bh(429),
      kh = Bh(5793),
      Oh = Bh(5768),
      vh = Bh(5807),
      Zh = Bh(7014),
      Rh = Bh(1467),
      nh = Bh(34),
      oh = Bh(2374),
      Wh = Bh(1815),
      Th = Bh(1924),
      Hh = Bh(1326),
      th = Bh.n(Hh),
      fh = Bh(2240),
      Xh = Bh(52),
      Kh = Bh(66),
      mh = Bh(3138),
      wh = Bh(101),
      lh = Bh(2086),
      Ch = Bh(1388),
      ih = Bh(6630),
      Yh = Bh(7526),
      Qh = Bh(5287),
      Lh = Bh(2601),
      ph = Bh(6993),
      dh = Bh(13924),
      Ih = Bh(2009),
      Jh = Bh(2067),
      Sh = Bh(1313),
      ah = Bh(1123),
      Nh = Bh(1210),
      gh = Bh(6975),
      Fh = Bh(1364);

    function sh(hh) {
      let {
        gameNameWithVariation: bh
      } = hh;
      const Bh = (0, Ih.F)(bh),
        [xh, Vh] = (0, Xh.useState)(null);
      if ((0, Xh.useEffect)((() => {
          if (!Bh) return;
          let hh = !0;
          return Promise.all([(0, Jh.h)(Bh), (0, ah.g)()]).then((bh => {
            let [Bh] = bh;
            hh && Vh(Bh)
          })).catch((hh => {
            console.error(`Failed to load the page copy for ${Bh.name}`, hh)
          })), () => {
            hh = !1
          }
        }), [Bh]), !Bh || !xh || xh.name !== Bh.name) return null;
      const kh = (0, Jh.g)(xh),
        Oh = new Set((0, Sh.e)((0, Nh.m)()).map((hh => (0, Ih.u)(hh)))),
        vh = xh.similarGames.filter((hh => Oh.has((0, Ih.u)(hh))));
      return (0, Fh.jsx)("div", {
        className: "GamePageContent",
        children: (0, Fh.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Fh.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Fh.jsx)("h2", {
              children: kh.whatIs
            }), xh.whatIs.map((hh => (0, Fh.jsx)("p", {
              children: hh
            }, hh)))]
          }), (0, Fh.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Fh.jsx)("h2", {
              children: kh.howToPlay
            }), xh.howToPlay.map((hh => (0, Fh.jsx)("p", {
              children: hh
            }, hh)))]
          }), (0, Fh.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Fh.jsx)("h2", {
              children: kh.features
            }), (0, Fh.jsx)("ul", {
              children: xh.features.map((hh => (0, Fh.jsx)("li", {
                children: hh
              }, hh)))
            })]
          }), (0, Fh.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Fh.jsx)("h2", {
              children: kh.tips
            }), (0, Fh.jsx)("ul", {
              children: xh.tips.map((hh => (0, Fh.jsx)("li", {
                children: hh
              }, hh)))
            })]
          }), (0, Fh.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Fh.jsx)("h2", {
              children: kh.faq
            }), xh.faq.map((hh => {
              let {
                question: bh,
                answer: Bh
              } = hh;
              return (0, Fh.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Fh.jsx)("h3", {
                  children: bh
                }), (0, Fh.jsx)("p", {
                  children: Bh
                })]
              }, bh)
            }))]
          }), vh.length > 0 && (0, Fh.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Fh.jsx)("h2", {
              children: kh.similarGames
            }), (0, Fh.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: vh.map((hh => (0, Fh.jsx)("li", {
                children: (0, Fh.jsx)(gh.g, {
                  source: {
                    type: "game",
                    gameNameWithVariation: hh
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, hh)))
            })]
          })]
        })
      })
    }
    const qh = 3,
      zh = [{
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
      ch = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function Dh() {
      const hh = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zh].sort(((hh, bh) => hh.mmr - bh.mmr)),
        bh = [];
      for (let kh = 0; kh < hh.length; kh++) {
        var Bh, xh, Vh;
        const Oh = null !== (Bh = hh[kh].divisions) && void 0 !== Bh ? Bh : 1,
          vh = hh[kh].mmr,
          Zh = null !== (xh = null === (Vh = hh[kh + 1]) || void 0 === Vh ? void 0 : Vh.mmr) && void 0 !== xh ? xh : 1 / 0;
        for (let Bh = 0; Bh < Oh; Bh++) bh.push({
          name: 1 === Oh ? hh[kh].name : `${hh[kh].name} ${ch[Bh]}`,
          shorthand: 1 === Oh ? "" : ch[Bh],
          color: hh[kh].color,
          icon: hh[kh].icon,
          min: 1 === Oh ? vh : Math.round(vh + (Zh - vh) * Bh / Oh),
          max: 1 === Oh ? Zh : Math.round(vh + (Zh - vh) * (Bh + 1) / Oh)
        })
      }
      return bh
    }

    function jh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dh();
      const bh = [];
      for (const Bh of hh) {
        const hh = "" === Bh.shorthand ? Bh.name : Bh.name.slice(0, -(Bh.shorthand.length + 1)),
          xh = bh[bh.length - 1];
        (null === xh || void 0 === xh ? void 0 : xh.name) === hh ? xh.tiers.push(Bh) : bh.push({
          name: hh,
          tiers: [Bh]
        })
      }
      return bh.map((hh => {
        let {
          name: bh,
          tiers: Bh
        } = hh;
        const {
          color: xh,
          icon: Vh,
          min: kh
        } = Bh[0];
        return {
          name: bh,
          color: xh,
          icon: Vh,
          min: kh,
          max: Bh[Bh.length - 1].max,
          divisions: Bh.length > 1 ? Bh : []
        }
      }))
    }
    var eh = Bh(133);
    Dh();
    const Gh = "bedwars",
      yh = ["4v4", "1v1"];
    var Ph = Bh(1473),
      rh = Bh(1391);
    var Uh = Bh(1835),
      Ah = Bh(10673),
      Mh = Bh(13929),
      Eh = Bh(7841),
      uh = Bh(7862),
      hb = Bh(7865),
      bb = Bh(13937),
      Bb = Bh(13945),
      xb = Bh(13954),
      Vb = Bh(10038),
      kb = Bh(10042),
      Ob = Bh(10045),
      vb = Bh(13957);
    const Zb = {
        "Wood Sword": Bh(13965),
        "Iron Bar": Ob,
        "Gold Bar": kb,
        Diamond: Vb,
        Moonstone: vb,
        "Magma Golem Head": xb,
        "Draugr Knight Head": Bb
      },
      Rb = {
        Dirt: {
          top: Eh,
          left: Eh,
          right: Eh,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: hb,
          left: uh,
          right: uh,
          itemType: "CubeBlock"
        },
        Stone: {
          top: bb,
          left: bb,
          right: bb,
          itemType: "CubeBlock"
        }
      },
      nb = 96,
      ob = 5,
      Wb = new Map;
    const Tb = zh[zh.length - 1].name;

    function Hb(hh) {
      let {
        icon: bh
      } = hh;
      return Object.hasOwn(Rb, bh) ? (0, Fh.jsx)(tb, {
        icon: bh
      }, bh) : (0, Fh.jsx)(fb, {
        url: Zb[bh]
      })
    }

    function tb(hh) {
      let {
        icon: bh
      } = hh;
      const [Bh, xh] = (0, Xh.useState)(null), [Vh, kh] = (0, Xh.useState)(!1);
      return (0, Xh.useEffect)((() => {
        let hh = !0;
        return function(hh) {
          let bh = Wb.get(hh);
          return void 0 === bh && (bh = (0, Mh.d)().then((bh => {
            let {
              drawBlockIcon: Bh
            } = bh;
            return Bh(hh, nb, ob, (() => Rb[hh]))
          })).then((hh => hh.toDataURL())), Wb.set(hh, bh), bh.catch((() => {
            Wb.delete(hh)
          }))), bh
        }(bh).then((bh => {
          hh && xh(bh)
        }), (Bh => {
          console.error(`Failed to draw the ranked tier icon ${bh}`, Bh), hh && kh(!0)
        })), () => {
          hh = !1
        }
      }), [bh]), (0, Fh.jsx)(fb, {
        url: null !== Bh && void 0 !== Bh ? Bh : Vh ? Rb[bh].left : void 0,
        smooth: null !== Bh
      })
    }

    function fb(hh) {
      let {
        url: bh,
        smooth: Bh = !1
      } = hh;
      return (0, Fh.jsx)("span", {
        className: th()("RankedTierIcon", {
          RankedTierIconSmooth: Bh
        }),
        style: void 0 === bh ? void 0 : {
          backgroundImage: `url("${bh}")`
        },
        "aria-hidden": "true"
      })
    }

    function Xb(hh) {
      let {
        name: bh,
        color: Bh
      } = hh;
      const xh = bh === Tb;
      return (0, Fh.jsx)("span", {
        className: th()("RankedTierName", {
          RankedTierNameTop: xh
        }),
        style: xh ? void 0 : {
          color: (0, Ah.f)(Bh)
        },
        children: bh
      })
    }
    var Kb = Bh(1804),
      mb = Bh(1569);

    function wb(hh) {
      let {
        min: bh,
        max: Bh
      } = hh;
      return Bh === 1 / 0 ? `${bh}+` : `${bh}\u2013${Bh-1}`
    }

    function lb() {
      const {
        t: hh
      } = (0, Rh.D)();
      return (0, Fh.jsxs)(Fh.Fragment, {
        children: [(0, Fh.jsx)(mb.e, {
          children: hh("homePage:rankGuide")
        }), (0, Fh.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, Fh.jsxs)("table", {
            className: "RankGuide",
            children: [(0, Fh.jsx)("thead", {
              children: (0, Fh.jsxs)("tr", {
                children: [(0, Fh.jsx)("th", {
                  scope: "col",
                  children: hh("homePage:rankGuideRank")
                }), (0, Fh.jsx)("th", {
                  scope: "col",
                  children: hh("homePage:rankGuideMmr")
                })]
              })
            }), (0, Fh.jsx)("tbody", {
              children: jh().reverse().map((hh => (0, Fh.jsxs)("tr", {
                children: [(0, Fh.jsx)("th", {
                  scope: "row",
                  children: (0, Fh.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, Fh.jsx)(Hb, {
                      icon: hh.icon
                    }), (0, Fh.jsx)(Xb, {
                      name: hh.name,
                      color: hh.color
                    })]
                  })
                }), (0, Fh.jsxs)("td", {
                  children: [(0, Fh.jsx)("div", {
                    className: "RankGuideRange",
                    children: wb(hh)
                  }), hh.divisions.length > 0 && (0, Fh.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: hh.divisions.map((hh => {
                      let {
                        shorthand: bh,
                        min: Bh
                      } = hh;
                      return (0, Fh.jsxs)("span", {
                        children: [bh, " ", Bh]
                      }, bh)
                    }))
                  })]
                })]
              }, hh.name)))
            })]
          })
        })]
      })
    }
    let Cb = !1;

    function ib() {
      if (Cb) return;
      Cb = !0;
      Kb.NotificationProvider.showCustomPopup({
        body: (0, Fh.jsx)(lb, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        Cb = !1
      }))
    }
    const Yb = Dh();

    function Qb(hh) {
      return `rankedStandingLines:${hh}`
    }

    function Lb(hh, bh) {
      try {
        localStorage.setItem(Qb(hh), String(bh))
      } catch {}
    }

    function pb(hh) {
      var bh;
      let {
        standing: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), Vh = Yb.find((hh => {
        let {
          name: bh
        } = hh;
        return bh === Bh.tierName
      }));
      return (0, Fh.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, Fh.jsx)(Uh.b, {
          name: "pc" === Bh.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, Fh.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === Bh.inputClass ? xh("homePage:rankedOnPc") : xh("homePage:rankedOnPhone")
        }), Vh && (0, Fh.jsx)(Hb, {
          icon: Vh.icon
        }), null !== Bh.tierName && null !== Bh.tierColor ? (0, Fh.jsx)(Xb, {
          name: Bh.tierName,
          color: Bh.tierColor
        }) : (0, Fh.jsx)("span", {
          children: xh("homePage:rankedUnranked")
        }), (0, Fh.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (bh = Bh.mmr) && void 0 !== bh ? bh : `${Math.min(Bh.gamesPlayed,qh)}/${qh}`
        })]
      })
    }

    function db(hh) {
      let {
        gameNameWithVariation: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), {
        userContext: xh,
        isUserContextUpdating: Vh
      } = (0, Ch.e)(), kh = (0, eh.ob)(bh), Oh = (0, eh.wb)(bh) === Gh && function(hh) {
        return yh.includes(hh)
      }(kh), [vh, Zh] = (0, Xh.useState)(null), nh = `${xh.getPlayerName()}|${bh}`;
      (0, Xh.useEffect)((() => {
        let hh = !0;
        return Oh && !Vh && async function(hh, bh) {
          try {
            const Bh = await (0, rh.postJsonWithMetricsCookiesAndJsonResponse)(`${Ph.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: bh
            }, {
              retries: 1
            }, hh.getMetricsCookies());
            return Array.isArray(null === Bh || void 0 === Bh ? void 0 : Bh.standings) ? Bh.standings : null
          } catch (Bh) {
            return console.error("Failed to fetch ranked standing:", Bh), null
          }
        }(xh, kh).then((Bh => {
          hh && null !== Bh && (Zh({
            key: nh,
            standings: Bh
          }), 0 === Bh.length && Lb(bh, 0))
        })), () => {
          hh = !1
        }
      }), [Oh, Vh, xh, kh, nh, bh]);
      const oh = (null === vh || void 0 === vh ? void 0 : vh.key) === nh ? vh.standings : null,
        Wh = (0, Xh.useRef)(null);
      if ((0, Xh.useLayoutEffect)((() => {
          Wh.current && Lb(bh, function(hh) {
            const [bh, Bh] = hh.querySelectorAll(".RankedStanding");
            return void 0 !== Bh && Bh.offsetTop > bh.offsetTop ? 2 : 1
          }(Wh.current))
        }), [oh, bh]), !Oh) return null;
      if (null === oh) {
        const hh = function(hh) {
          try {
            const bh = Number(localStorage.getItem(Qb(hh)));
            return Number.isInteger(bh) && bh >= 0 && bh <= 2 ? bh : 0
          } catch {
            return 0
          }
        }(bh);
        return 0 === hh ? null : (0, Fh.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": hh
          }
        })
      }
      return 0 === oh.length ? null : (0, Fh.jsxs)("button", {
        ref: Wh,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: ib,
        children: [(0, Fh.jsx)("span", {
          className: "RankedStandingsLabel",
          children: Bh("homePage:rankGuide")
        }), oh.map((hh => (0, Fh.jsx)(pb, {
          standing: hh
        }, hh.inputClass)))]
      })
    }
    var Ib = Bh(7724),
      Jb = Bh(87),
      Sb = Bh(1965),
      ab = Bh(7666),
      Nb = Bh(2190),
      gb = Bh(1986),
      Fb = Bh(1974),
      sb = Bh(2080),
      qb = Bh(1339),
      zb = Bh(3121),
      cb = Bh(3306),
      Db = Bh(745),
      jb = Bh(128),
      eb = Bh(1305),
      Gb = Bh(2007),
      yb = Bh(1173),
      Pb = Bh(1170),
      rb = Bh(19),
      Ub = Bh(5084),
      Ab = Bh(1296),
      Mb = Bh(104),
      Eb = Bh(5060),
      ub = Bh(734),
      hB = Bh(10168),
      bB = Bh(3026),
      BB = Bh(1937);

    function xB(hh) {
      let {
        preview: bh,
        isBroken: Bh
      } = hh;
      const xh = null === bh ? null : (0, Oh.e)(bh, "small"),
        Vh = (0, kh.f)(null !== xh && void 0 !== xh ? xh : Oh.m);
      return null === bh ? (0, Fh.jsx)("div", {
        className: th()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Bh
        }),
        children: (0, Fh.jsx)(Uh.b, {
          name: Bh ? "triangle-exclamation" : "star"
        })
      }) : (0, Fh.jsx)("div", {
        className: th()("FeaturedGamesPopupSlotThumbnail", Zh.e),
        style: (0, Zh.d)(Vh),
        role: "img",
        "aria-label": bh.name,
        children: (0, Fh.jsx)(Zh.b, {
          image: Vh
        })
      })
    }

    function VB(hh) {
      let {
        schematicId: bh,
        gameName: Bh
      } = hh;
      const {
        userContext: xh
      } = (0, Ch.e)(), kh = (0, bB.b)(), [Oh, vh] = (0, Xh.useState)(null), [Zh, Rh] = (0, Xh.useState)(null), [nh, oh] = (0, Xh.useState)(!1), Wh = (0, Xh.useCallback)((() => {
        Rh(null), Sb.c.getFeaturedGames(xh).then((hh => {
          kh.current && vh(hh.slots)
        })).catch((hh => {
          console.error("Failed to get featured games", hh), kh.current && Rh("Failed to load featured games")
        }))
      }), [xh, kh]);
      (0, Xh.useEffect)((() => {
        Wh()
      }), [Wh]);
      const Hh = (hh, bh) => {
        nh || (oh(!0), Sb.c.setFeaturedGame(xh, hh, bh).then((() => {
          kh.current && Wh()
        })).catch((hh => {
          console.error("Failed to set featured game", hh), kh.current && Rh("Failed to update the featured slot")
        })).finally((() => {
          kh.current && oh(!1)
        })))
      };
      return (0, Fh.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Fh.jsx)(mb.e, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !Oh && !Zh && (0, Fh.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Fh.jsx)(BB.c, {})
        }), Zh && (0, Fh.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Zh
        }), Oh && (0, Fh.jsxs)(Fh.Fragment, {
          children: [(0, Fh.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Oh.map((hh => {
              const Bh = hh.schematicId === bh,
                xh = null === hh.schematicId,
                {
                  categoryGroup: kh
                } = Vh.bb[hh.slotId];
              return (0, Fh.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Fh.jsx)(xB, {
                  preview: hh.preview,
                  isBroken: !xh
                }), (0, Fh.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Fh.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Vh.Lb)(kh), " \xb7 position", " ", (0, Vh.eb)(hh.slotId, Vh.vc) + 1, " of", " ", (0, Vh.sc)(kh, Vh.vc)]
                  }), xh && (0, Fh.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !xh && null !== hh.preview && (0, Fh.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: hh.preview.name
                  }), !xh && null === hh.preview && (0, Fh.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Fh.jsx)(Uh.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Fh.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [xh && (0, Fh.jsxs)(Th.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Hh(hh.slotId, bh)
                    },
                    disabled: nh,
                    children: [(0, Fh.jsx)(Uh.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !xh && !Bh && (0, Fh.jsxs)(Th._, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Hh(hh.slotId, bh)
                    },
                    disabled: nh,
                    children: [(0, Fh.jsx)(Uh.b, {
                      name: "star"
                    }), " Replace"]
                  }), !xh && (0, Fh.jsxs)(Th.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Hh(hh.slotId, null)
                    },
                    disabled: nh,
                    children: [(0, Fh.jsx)(Uh.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, hh.slotId)
            }))
          }), (0, Fh.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var kB = Bh(7716),
      OB = Bh(7560);
    const vB = 8,
      ZB = 12;

    function RB(hh) {
      let {
        customLobbies: bh,
        favouriteLobbies: Bh,
        toggleLikeLobby: xh,
        showReport: Vh
      } = hh;
      const [kh, Oh] = (0, Xh.useState)(vB);
      return (0, Xh.useEffect)((() => {
        if (kh >= bh.length) return;
        let hh = !0;
        return (0, ah.g)().then((() => {
          hh && Oh(kh + ZB)
        })), () => {
          hh = !1
        }
      }), [kh, bh.length]), (0, Fh.jsx)(Fh.Fragment, {
        children: bh.slice(0, kh).map((hh => (0, Fh.jsx)(OB.e, {
          customLobby: hh,
          favouriteLobbies: Bh,
          toggleLikeLobby: xh,
          showReport: Vh
        }, hh.name)))
      })
    }
    var nB = Bh(7566),
      oB = Bh(7584),
      WB = Bh(7546),
      TB = Bh(2105),
      HB = Bh(7696),
      tB = Bh(3136),
      fB = Bh(1275),
      XB = Bh(2139);
    var KB = Bh(13702);
    var mB = Bh(109);
    const wB = {
      skyblock: [Bh(13974).c]
    };
    var lB = Bh(419);
    const CB = {
      listedVariations: null,
      backgroundImage: Oh.m,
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

    function iB(hh, bh) {
      const Bh = Mb.j[hh.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Oh.e)(hh, "large"),
        badges: (0, oh.filterBadges)(null === Bh || void 0 === Bh ? void 0 : Bh.badges),
        category: hh.gameCategory,
        title: void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.title) ? bh(Bh.title) : hh.name,
        variationTitle: null,
        description: void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.description) ? bh(Bh.description) : hh.description,
        ownerSocialPreviewWithoutLocation: "owner" in hh ? hh.owner : null,
        ccu: hh.ccu,
        favourites: hh.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in hh ? hh.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function YB(hh) {
      var bh, Bh, xh;
      return null !== (bh = null !== (Bh = (0, mB.l)() ? function(hh) {
        for (const [bh, Bh] of Object.entries(wB)) {
          const xh = [bh, ...Bh.map((hh => (0, eh.sb)(bh, hh)))];
          if (xh.includes(hh)) return xh
        }
        return null
      }(hh) : null) && void 0 !== Bh ? Bh : null === (xh = Mb.e[hh]) || void 0 === xh ? void 0 : xh.listedVariations) && void 0 !== bh ? bh : null
    }
    const QB = (0, Eb.c)() ? (0, Xh.lazy)((() => Promise.all([Bh.e(319), Bh.e(314), Bh.e(317), Bh.e(321), Bh.e(298)]).then((() => Bh(44867))))) : null;

    function LB() {
      const {
        gameNameWithVariation: hh
      } = (0, gb.t)();
      if ((0, Xh.useEffect)(TB.u, []), hh && (0, Db.p)(hh)) return (0, Fh.jsx)(pB, {
        urlId: hh
      }, hh);
      const bh = hh && (0, jb.i)(hh) ? hh : "firstParty";
      return (0, Fh.jsx)(IB, {}, bh)
    }

    function pB(hh) {
      let {
        urlId: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), {
        userContext: xh,
        isUserContextUpdating: Vh
      } = (0, Ch.e)(), kh = (0, Xh.useMemo)((() => (0, Nb.i)(bh)), [bh]);
      (0, Xh.useMemo)((() => {
        if (null === kh) return;
        const hh = rh.userContextManager.peekCurrentUserContext();
        (null !== hh ? Sb.c.getGame(hh, kh.schematicId) : rh.userContextManager.getCurrentUserContext().then((hh => Sb.c.getGame(hh, kh.schematicId)))).catch((hh => {
          null === (0, Sb.j)(hh) && console.error(`Failed to get the custom game ${kh.schematicId}`, hh), (0, Nb.f)(bh)
        }))
      }), [kh, bh]);
      const [Oh, vh] = (0, Xh.useState)(null), Zh = (0, ab.b)();
      (0, Xh.useEffect)((() => {
        if (null !== kh || Vh) return;
        let hh = !0;
        return Sb.c.getGameByUrlId(xh, bh).then((xh => {
          hh && (xh.takenDown ? dB(Bh, xh) : vh({
            urlId: bh,
            game: xh
          }))
        })).catch((xh => {
          const Vh = null !== (0, Sb.j)(xh);
          Vh || console.error(`Failed to find the custom game with urlId ${bh}`, xh), hh && (Vh ? dB(Bh, null) : (0, Fb.navigateToHomePage)())
        })), () => {
          hh = !1
        }
      }), [bh, kh, Vh, xh, Bh]);
      const nh = null !== kh && void 0 !== kh ? kh : (null === Oh || void 0 === Oh ? void 0 : Oh.urlId) === bh ? Oh.game : null;
      return null !== nh && Zh ? (0, Fh.jsx)(IB, {
        gameNameWithVariation: (0, jb.x)(nh.schematicId),
        knownCustomGame: nh
      }, nh.schematicId) : (0, Fh.jsx)(Ib.f, {})
    }

    function dB(hh, bh) {
      (0, Fb.navigateToHomePage)(), (0, KB.g)(hh, bh)
    }

    function IB(hh) {
      var bh, Bh, vh, Hh, Jh, Sh, ah, Nh;
      let {
        gameNameWithVariation: gh,
        knownCustomGame: qh = null
      } = hh;
      const {
        t: zh
      } = (0, Rh.D)();
      (0, Ub.k)();
      const ch = (0, Ub.o)(),
        {
          userContext: Dh,
          isUserContextUpdating: jh
        } = (0, Ch.e)(),
        Gh = (0, WB.h)(),
        yh = (0, Fb.useNavigatePreserveSearch)(),
        Ph = (0, gb.t)(),
        rh = (0, Xh.useMemo)((() => gh ? {
          gameNameWithVariation: gh
        } : Ph), [gh, Ph]),
        Ah = (0, yb.r)(rh),
        Mh = (0, Xh.useMemo)((() => {
          const hh = function(hh) {
            var bh, Bh;
            const xh = YB(hh);
            if (!xh || 0 === xh.length || xh.includes(hh)) return hh;
            const Vh = nh.e.getItem((0, mh.r)(hh));
            return Vh && xh.includes(Vh) ? Vh : null !== (bh = null === (Bh = Mb.e[hh]) || void 0 === Bh ? void 0 : Bh.defaultListedVariation) && void 0 !== bh ? bh : xh[0]
          }(Ah.gameNameWithVariation);
          return hh === Ah.gameNameWithVariation ? Ah : {
            ...Ah,
            gameNameWithVariation: hh
          }
        }), [Ah]);
      (0, Xh.useEffect)((() => {
        const hh = Ah.gameNameWithVariation;
        Mh.gameNameWithVariation !== hh && hh !== (0, eh.wb)(hh) && yh((0, Ih.y)(Mh.gameNameWithVariation), {
          replace: !0
        })
      }), [Mh.gameNameWithVariation, Ah.gameNameWithVariation, yh]);
      const Eh = (0, tB.i)({
        kind: "play",
        gameNameWithVariation: Mh.gameNameWithVariation,
        lobbyName: null
      });
      var uh;
      uh = Ah.gameNameWithVariation, (0, Xh.useEffect)((() => {
        if (!fB.c.has(uh)) return XB.d.setViewingGame(uh), () => {
          XB.d.setViewingGame(null)
        }
      }), [uh]);
      const [hb, bb] = (0, Xh.useState)(""), Bb = Xh.useRef(null), [xb, Vb] = (0, Xh.useState)(), kb = (0, jb.i)(Mh.gameNameWithVariation), Ob = (0, Xh.useMemo)((() => kb ? null : function(hh, bh, Bh) {
        var xh, Vh;
        const kh = Mb.e[hh];
        return (0, lB.K)(kh) ? null : {
          listedVariations: YB(hh),
          backgroundImage: (0, Oh.i)(hh, (0, Oh.b)(kh)),
          badges: (0, oh.filterBadges)(kh.badges),
          category: kh.type,
          title: Bh(kh.title),
          variationTitle: kh.variationTitle ? Bh(kh.variationTitle) : null,
          description: Bh(kh.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== bh ? null !== (xh = bh[hh]) && void 0 !== xh ? xh : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: kh.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: kh.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Vh = kh.canCreateCustomLobbies) || void 0 === Vh || Vh,
          countdownInformation: (0, mh.p)(hh)
        }
      }(Mh.gameNameWithVariation, ch, zh)), [kb, Mh.gameNameWithVariation, ch, zh]), [vb, Zb] = (0, Xh.useState)(!1), [Rb, nb] = (0, Xh.useState)(null), [ob, Wb] = (0, Xh.useState)((() => qh ? iB(qh, zh) : CB)), Tb = null !== Ob && void 0 !== Ob ? Ob : ob, [Hb] = (0, Xh.useState)(Tb === CB), tb = (0, kh.f)(Tb.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: fb,
        recentlyPlayedCustomLobbies: Xb
      } = (0, Xh.useMemo)((() => function(hh, bh, Bh, xh) {
        var Vh;
        const kh = hh => {
            const Bh = (0, jb.s)(hh),
              xh = bh.find((bh => "custom" === bh.type ? bh.schematicId === Bh : bh.gameNameWithVariation === hh));
            return xh ? [...xh.recentLobbies] : []
          },
          Oh = (0, oh.getRecentGameNameWithVariationLobbiesKey)(hh),
          vh = null !== (Vh = nh.e.getItem(Oh)) && void 0 !== Vh ? Vh : [],
          Zh = [...kh(hh), ...vh],
          Rh = [];
        for (const nh of Zh)(0, ub.t)(nh) && !Rh.includes(nh) && Rh.push(nh);
        let Wh = Zh;
        if (Bh) {
          const hh = kh("classic_worlds"),
            bh = Zh.filter((bh => !hh.includes(bh)));
          Wh = [...hh, ...bh]
        }
        const Th = [],
          Hh = !1 === xh ? [] : Wh;
        for (const nh of Hh)(0, ub.t)(nh) || Th.includes(nh) || Th.push(nh);
        return {
          recentlyPlayedPublicLobbies: Rh,
          recentlyPlayedCustomLobbies: Th
        }
      }(Mh.gameNameWithVariation, Gh, Tb.showWorldsInsteadOfCustomLobbies, Tb.canCreateCustomLobbies)), [Mh.gameNameWithVariation, Gh, Tb.showWorldsInsteadOfCustomLobbies, Tb.canCreateCustomLobbies]), [mb, wb] = (0, Xh.useState)(!0), [lb, Cb] = (0, Xh.useState)([]), [ib, Yb] = (0, Xh.useState)(null), [Qb, Lb] = (0, Xh.useState)("explore"), pb = (0, Xh.useRef)(!1), Ib = (0, Xh.useCallback)((hh => {
        (0, Kh.unstable_batchedUpdates)((() => {
          Vb(hh), Wb((bh => ({
            ...iB(hh, zh),
            isFavourite: bh.isFavourite
          })))
        }))
      }), [zh]);
      (0, Xh.useEffect)((() => {
        null === rb.d.get("gameEntrySource") && (0, rb.l)("gameInformationPageDirect")
      }), []);
      const ab = (0, Xh.useRef)(null);
      (0, Xh.useEffect)((() => {
        const hh = hh => {
            ab.current = hh.target instanceof Element ? hh.target.closest("a, button") : null
          },
          bh = hh => {
            "Tab" === hh.key && (ab.current = null)
          };
        return document.addEventListener("pointerdown", hh, !0), document.addEventListener("keydown", bh, !0), () => {
          document.removeEventListener("pointerdown", hh, !0), document.removeEventListener("keydown", bh, !0)
        }
      }), []), (0, ih.e)("Enter", (hh => {
        const bh = hh.target instanceof Element ? hh.target : null;
        if (hh.defaultPrevented || null !== bh && void 0 !== bh && bh.closest("input, textarea, select")) return;
        const Bh = null === bh || void 0 === bh ? void 0 : bh.closest("a, button");
        Bh && Bh !== ab.current || (hh.preventDefault(), mB())
      })), (0, Yh.c)(Fb.navigateToHomePage);
      const Nb = fb.length > 0 || Xb.length > 0,
        qb = fb[0],
        Db = Eh.asksLeader || !Tb.useRejoinLastLobbyButton || 0 === fb.length,
        Eb = kb && null === Tb.ownerSocialPreviewWithoutLocation,
        bB = Dh.getPlayerName() === (null === xb || void 0 === xb || null === (bh = xb.owner) || void 0 === bh ? void 0 : bh.name),
        BB = Dh.playerHasRank("developer") || Dh.playerHasRank("admin") && bB ? (0, eb.i)(Mh.gameNameWithVariation, !0) : null,
        xB = null !== (Bh = null === (vh = Tb.badges.find((hh => "event" === hh.type))) || void 0 === vh ? void 0 : vh.event) && void 0 !== Bh ? Bh : null,
        vB = Db ? Th.l : Th.c,
        ZB = function(hh, bh, Bh, xh) {
          const Vh = void 0 === bh || Bh ? null : xh("homePage:rejoinLobbyNumber", {
            number: bh
          });
          return hh.length > 0 ? {
            target: hh,
            label: xh("general:join"),
            reserveLabel: Vh
          } : {
            target: bh,
            label: null !== Vh && void 0 !== Vh ? Vh : xh("general:join"),
            reserveLabel: null
          }
        }(hb, qb, !Db, zh),
        TB = (0, Fh.jsx)(Wh.f, {
          tooltipInner: (0, Fh.jsx)("div", {
            children: zh("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Fh.jsx)(vB, {
            className: "GameInformationButton",
            padDefaultFocus: Db,
            disabled: Eh.requested,
            onClick: () => {
              mB()
            },
            children: (0, Fh.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Db && !Eh.requested && (0, Fh.jsxs)(Fh.Fragment, {
                children: [(0, Fh.jsx)(Uh.b, {
                  name: "play"
                }), " "]
              }), (0, tB.b)(zh, Eh, "homePage:quickPlay")]
            })
          })
        });
      (0, Xh.useEffect)((() => {
        if (!kb || jh) return;
        let hh = !0;
        const bh = (0, jb.s)(Mh.gameNameWithVariation);
        return Sb.c.getGame(Dh, bh).then((bh => {
          hh && (bh.takenDown ? nb({
            ownGame: bh
          }) : Ib(bh))
        })).catch((bh => {
          const Bh = null !== (0, Sb.j)(bh);
          Bh || console.error("Failed to get Custom Game information", bh), hh && (Bh ? nb({
            ownGame: null
          }) : (0, Fb.navigateToHomePage)())
        })), Sb.c.getFavouriteGames(Dh).then((Bh => {
          hh && Wb((hh => ({
            ...hh,
            isFavourite: Bh.includes(bh)
          })))
        })).catch((bh => {
          console.error("Failed to get favourite games", bh), hh && Zb(!0)
        })), () => {
          hh = !1
        }
      }), [kb, jh, Mh.gameNameWithVariation, Ib, Dh]), (0, Xh.useEffect)((() => {
        null !== Rb && dB(zh, Rb.ownGame)
      }), [Rb, zh]);
      const KB = !kb && null === Ob;

      function mB(hh) {
        (0, tB.g)(Mh.gameNameWithVariation, null !== hh && void 0 !== hh ? hh : null, "game_page", void 0 !== hh) || function(hh) {
          (0, HB.h)();
          const bh = void 0 === hh ? (0, Pb.e)() : null;
          yh(null !== bh && void 0 !== bh ? bh : (0, wh.d)(Mh.gameNameWithVariation, hh))
        }(hh)
      }(0, Xh.useEffect)((() => {
        KB && (0, Fb.navigateToHomePage)()
      }), [KB]), (0, Xh.useEffect)((() => {
        if (!1 === Tb.canCreateCustomLobbies) return;
        let hh = !0;
        return null !== Tb.showWorldsInsteadOfCustomLobbies && !1 === jh && (wb(!0), Sb.c.getFavouriteLobbies(Dh).then((hh => {
          Yb(hh)
        })), Sb.c.getOpenCustomLobbies(Dh, {
          gameNameWithVariation: Tb.showWorldsInsteadOfCustomLobbies ? "classic" : Mh.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Qb,
          onlyFavouriteLobbies: "favourite" === Qb
        }).then((bh => {
          hh && (0, Kh.unstable_batchedUpdates)((() => {
            Cb(bh), wb(!1)
          }))
        })).catch((bh => {
          console.error("Failed to get open custom lobbies", bh), hh && wb(!1)
        }))), () => {
          hh = !1
        }
      }), [jh, Mh, Qb, Tb.showWorldsInsteadOfCustomLobbies, Tb.canCreateCustomLobbies, Dh]);
      const wB = (0, Xh.useCallback)((async hh => {
          try {
            if (!ib) return;
            ib.includes(hh) ? (Sb.c.unfavouriteLobby(Dh, hh), Yb(ib.filter((bh => bh !== hh)))) : (Sb.c.favouriteLobby(Dh, hh).catch((hh => {
              console.error("Failed to favourite lobby", hh)
            })), Yb([...ib, hh]))
          } catch (bh) {
            console.error("Failed to like lobby", bh)
          }
        }), [Dh, ib]),
        LB = (null === xb || void 0 === xb ? void 0 : xb.schematicId) === (0, jb.s)(Ah.gameNameWithVariation) ? xb : null,
        pB = LB && (0, Ih.H)(Ah.gameNameWithVariation, (hh => zh(hh)), LB);
      (0, sb.e)(LB && (0, Ih.y)(Ah.gameNameWithVariation, LB));
      const IB = Jb.featureFlags.canUseCustomLobbies && !0 === Tb.canCreateCustomLobbies;
      (0, Xh.useEffect)((() => {
        IB && (0, zb.i)()
      }), [IB]);
      const SB = (0, Fh.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, Fh.jsx)(sh, {
          gameNameWithVariation: Mh.gameNameWithVariation
        })
      });
      return (0, Fh.jsx)(Fh.Fragment, {
        children: (0, Fh.jsxs)("article", {
          className: th()("GameInformation", {
            GameInformationFadeIn: Hb,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Hh = Tb.countdownInformation) || void 0 === Hh ? void 0 : Hh.type)
          }),
          children: [pB && (0, Fh.jsx)(lh.b, {
            meta: pB
          }), (0, Fh.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Fh.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Fh.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Fh.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Fh.jsx)("div", {
                  className: th()("GameInformationTopBackgroundImage", Zh.e),
                  style: (0, Zh.d)(tb),
                  children: (0, Fh.jsx)(Zh.b, {
                    image: tb
                  })
                })]
              }), (0, Fh.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Fh.jsx)(kB.b, {
                  gamePage: !0
                }), (0, Fh.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Fh.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Fh.jsxs)("div", {
                      className: th()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Eb
                      }),
                      children: [Tb.badges.map((hh => (0, Fh.jsx)(xh.c, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${hh.type}`,
                        children: (0, Fh.jsx)(ph.b, {
                          badge: hh
                        })
                      }, hh.type))), kb && (0, Fh.jsx)(xh.c, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Fh.jsx)(Lh.c, {
                          text: (0, Vh.Ab)({
                            type: "playerCrafted"
                          })
                        })
                      }), Tb.category && (0, Fh.jsx)(xh.c, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Fh.jsx)(Lh.c, {
                          text: [{
                            str: (0, Vh.Eb)(Tb.category).toUpperCase()
                          }]
                        })
                      }), null !== Tb.ccu && (0, Fh.jsxs)(xh.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Fh.jsx)(Uh.b, {
                          name: "user"
                        }), (0, ub.B)(Tb.ccu), " online"]
                      }), null !== Tb.ownerSocialPreviewWithoutLocation && (0, Fh.jsxs)(xh.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Fh.jsx)("span", {
                          children: "Made by"
                        }), (0, Fh.jsx)(cb.f, {
                          playerSocialPreview: {
                            ...Tb.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Eb && (0, Fh.jsxs)(xh.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Fh.jsx)("span", {
                          children: "Made by"
                        }), (0, Fh.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Tb.favourites && (null !== Tb.isFavourite || kb && !vb) && (0, Fh.jsx)(Th.y, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== pb.current && (pb.current = !0, null !== Tb.isFavourite)) {
                              const hh = (0, jb.s)(Mh.gameNameWithVariation);
                              let bh;
                              Tb.isFavourite ? (bh = -1, Sb.c.unfavouriteGame(Dh, hh).catch((hh => {
                                console.error("Failed to get unfavourite game", hh)
                              })).finally((() => {
                                pb.current = !1
                              }))) : (bh = 1, Sb.c.favouriteGame(Dh, hh).catch((hh => {
                                console.error("Failed to get favourite game", hh)
                              })).finally((() => {
                                pb.current = !1
                              }))), Wb((hh => ({
                                ...hh,
                                isFavourite: !hh.isFavourite
                              }))), Wb((hh => ({
                                ...hh,
                                favourites: hh.favourites + bh
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Jh = Tb.isFavourite) && void 0 !== Jh && Jh,
                        disabled: null === Tb.isFavourite,
                        className: th()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Tb.isFavourite
                        })
                      }, null === Tb.isFavourite ? "pending" : "known"), kb && !Eb && Jb.featureFlags.useSocialFeatures && !bB && (0, Fh.jsx)(nB.b, {
                        targetType: "customGame",
                        targetId: (0, jb.s)(Mh.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), BB && (kb || (0, Ab.i)(BB)) && (0, Fh.jsxs)(Th.l, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          yh((0, Gb.l)(BB))
                        },
                        children: [(0, Fh.jsx)(Uh.b, {
                          name: "star-christmas"
                        }), " ", zh("studio:viewInStudio")]
                      }), kb && Dh.playerHasRank("developer") && (0, Fh.jsxs)(Th.c, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, hB.c)({
                            schematicId: (0, jb.s)(Mh.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Fh.jsx)(Uh.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), kb && Dh.playerHasRank("developer") && (0, Fh.jsxs)(Th.c, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Kb.NotificationProvider.showCustomPopup({
                            body: () => (0, Fh.jsx)(VB, {
                              schematicId: (0, jb.s)(Mh.gameNameWithVariation),
                              gameName: Tb.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Fh.jsx)(Uh.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Sh = Tb.countdownInformation) || void 0 === Sh ? void 0 : Sh.type) && (0, Fh.jsxs)(xh.c, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Fh.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Fh.jsx)(Qh.b, {
                            toTime: Tb.countdownInformation.countdownToTime
                          })]
                        }), (0, Fh.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Tb.countdownInformation.previewText
                        })]
                      })]
                    }, Eb ? "pending" : "shown"), (0, Fh.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Fh.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Fh.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Tb.title, " ", Tb.variationTitle && (null === (ah = Mb.e[Mh.gameNameWithVariation]) || void 0 === ah ? void 0 : ah.variationThumbnailUseBigRatio) && (0, Fh.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Tb.variationTitle
                          })]
                        })
                      }), Tb.listedVariations && Tb.listedVariations.length > 1 && (0, Fh.jsx)("div", {
                        className: th()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Nh = Mb.e[Mh.gameNameWithVariation]) || void 0 === Nh ? void 0 : Nh.variationThumbnailUseBigRatio
                        }),
                        children: Tb.listedVariations.map((hh => {
                          var bh, Bh;
                          return (0, Fh.jsxs)(JB, {
                            variation: hh,
                            isSelected: Mh.gameNameWithVariation === hh,
                            children: [null !== ch && (0, Fh.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Fh.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Fh.jsx)(Uh.b, {
                                  name: "user"
                                }), " ", (0, ub.B)(null !== (bh = ch[hh]) && void 0 !== bh ? bh : 0)]
                              })
                            }), (0, Fh.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: zh(null !== (Bh = Mb.e[hh].variationTitle) && void 0 !== Bh ? Bh : Mb.e[hh].title)
                            }), (0, Fh.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, oh.filterBadges)(Mb.e[hh].badges).map((hh => (0, Fh.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + hh.type,
                                children: (0, Fh.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Fh.jsx)(ph.b, {
                                    badge: hh
                                  })
                                })
                              }, hh.type)))
                            })]
                          }, hh)
                        }))
                      })]
                    }), Tb.description && (0, Fh.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Tb.description
                    })]
                  }), !kb && (0, Fh.jsx)(db, {
                    gameNameWithVariation: Mh.gameNameWithVariation
                  }), (0, Fh.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Fh.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Db && (0, Fh.jsx)(Wh.f, {
                        tooltipInner: (0, Fh.jsx)("div", {
                          children: zh("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Fh.jsx)(Th.l, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            mB(qb)
                          },
                          children: (0, Fh.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Fh.jsx)(Uh.b, {
                              name: "play"
                            }), " ", zh("homePage:rejoinLobbyNumber", {
                              number: qb
                            })]
                          })
                        })
                      }), Db && TB]
                    }), (0, Fh.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Db && TB, (0, Fh.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Fh.jsx)(Uh.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Fh.jsx)(fh.b, {
                          className: "JoinLobbyInput",
                          placeholderText: zh("homePage:lobbyName"),
                          maxLength: ub.z,
                          domRef: Bb,
                          onValueChange: hh => {
                            hh = (0, ub._)(hh), bb(hh)
                          },
                          onEnter: () => {
                            mB(ZB.target)
                          }
                        }), (0, Fh.jsx)(Th.c, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            mB(ZB.target)
                          },
                          children: (0, Fh.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Fh.jsx)("span", {
                              children: ZB.label
                            }), null !== ZB.reserveLabel && (0, Fh.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: ZB.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Fh.jsxs)("section", {
                      className: th()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Nb
                      }),
                      children: [(0, Fh.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Fh.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Fh.jsx)(Uh.b, {
                            name: "clock-rotate-left"
                          }), Nb && (0, Fh.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: zh("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Fh.jsx)(oB.b, {
                        lobbyGroups: [fb, Xb],
                        onLobbyClick: hh => {
                          mB(hh)
                        },
                        keyPrefix: Mh.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== xB && (0, Fh.jsx)(dh.d, {
                eventName: xB,
                children: QB && !kb && (0, Fh.jsx)(Xh.Suspense, {
                  fallback: null,
                  children: (0, Fh.jsx)(QB, {
                    gameNameWithVariation: Mh.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Tb.description && (0, Fh.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Tb.description
              }), QB && null === xB && !kb && (0, Fh.jsx)(Xh.Suspense, {
                fallback: null,
                children: (0, Fh.jsx)(QB, {
                  gameNameWithVariation: Mh.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), IB && (0, Fh.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Fh.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Fh.jsxs)("div", {
                  className: th()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Tb.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Tb.showWorldsInsteadOfCustomLobbies && (0, Fh.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Fh.jsx)(Uh.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Fh.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Fh.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), zh("game:worlds")]
                    })]
                  }), !1 === Tb.showWorldsInsteadOfCustomLobbies && (0, Fh.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Fh.jsx)(Uh.b, {
                      name: "joystick"
                    }), (0, Fh.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Fh.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), zh("homePage:customLobbies")]
                    })]
                  }), (0, Fh.jsx)(Th._, {
                    onClick: () => {
                      Lb("explore")
                    },
                    active: "explore" === Qb,
                    children: zh("general:explore")
                  }), (0, Fh.jsx)(Th._, {
                    onClick: () => {
                      Lb("favourite")
                    },
                    active: "favourite" === Qb,
                    children: zh("homePage:favouriteLobbies")
                  }), (0, Fh.jsx)(Th._, {
                    onClick: () => {
                      Lb("owned")
                    },
                    active: "owned" === Qb,
                    children: zh("homePage:ownedLobbies")
                  })]
                }), (0, Fh.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Fh.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Fh.jsx)(OB.b, {
                      label: "Create",
                      gameNameWithVariation: Mh.gameNameWithVariation,
                      onClick: () => {
                        (0, zb.f)(Mh.gameNameWithVariation)
                      }
                    }), !0 === mb && (0, Fh.jsx)(OB.h, {}), !1 === mb && (0, Fh.jsx)(RB, {
                      customLobbies: lb,
                      favouriteLobbies: ib,
                      toggleLikeLobby: wB,
                      showReport: Jb.featureFlags.useSocialFeatures && "owned" !== Qb
                    })]
                  }), SB]
                })]
              })
            })]
          }), !IB && SB]
        })
      })
    }

    function JB(hh) {
      let {
        variation: bh,
        isSelected: Bh,
        children: Vh
      } = hh;
      const Rh = Mb.e[bh],
        oh = (0, Oh.i)(bh, (0, Oh.k)(Rh)),
        Wh = (0, kh.f)(oh),
        Th = (0, vh.d)([(0, Oh.f)(bh, (0, Oh.b)(Rh))]);
      return (0, Fh.jsxs)(xh.c, {
        as: Fb.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, Ih.y)(bh),
        replace: !0,
        className: th()("GameInformationVariation", Zh.e, {
          SelectedGameInformationVariation: Bh
        }),
        onClick: hh => {
          if (!(0, qb.e)(hh)) return;
          const Bh = (0, mh.r)(bh);
          nh.e.setItem(Bh, bh)
        },
        onMouseEnter: Th.start,
        onMouseLeave: Th.cancel,
        onFocus: Th.start,
        onBlur: Th.cancel,
        style: null !== Wh.src ? {
          "--variation-art": `url(${Wh.src})`
        } : void 0,
        children: [(0, Fh.jsx)(Zh.b, {
          image: Wh
        }), Vh]
      })
    }
  },
  10673: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      f: () => Rh
    });
    var xh = Bh(8428);
    const Vh = "#35436e",
      kh = 3,
      Oh = "#35436e",
      vh = 4.5;

    function Zh(hh) {
      return nh(hh, Vh, kh)
    }

    function Rh(hh) {
      return nh(hh, Oh, vh)
    }

    function nh(hh, bh, Bh) {
      const Vh = oh((0, xh.e)(bh)),
        kh = hh => {
          return bh = oh(hh), xh = Vh, (Math.max(bh, xh) + .05) / (Math.min(bh, xh) + .05) >= Bh;
          var bh, xh
        },
        Oh = (0, xh.e)(hh);
      if (kh(Oh)) return hh;
      for (let vh = 5; vh < 100; vh += 5) {
        const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
        if (kh(hh)) return (0, xh.f)(hh)
      }
      return "#ffffff"
    }

    function oh(hh) {
      const [bh, Bh, xh] = hh.map((hh => {
        const bh = hh / 255;
        return bh <= .03928 ? bh / 12.92 : ((bh + .055) / 1.055) ** 2.4
      }));
      return .2126 * bh + .7152 * Bh + .0722 * xh
    }
  },
  10168: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => mh
    });
    var xh = Bh(52),
      Vh = Bh(1924),
      kh = Bh(1965),
      Oh = Bh(3026),
      vh = Bh(1388),
      Zh = Bh(1937),
      Rh = Bh(1815),
      nh = Bh(1835),
      oh = Bh(1326),
      Wh = Bh.n(oh),
      Th = Bh(10163),
      Hh = Bh(1364);

    function th(hh) {
      let {
        info: bh,
        className: Bh
      } = hh;
      const {
        statusText: xh,
        rowText: Vh
      } = (0, Th.f)();
      return (0, Hh.jsxs)("div", {
        className: Wh()("GameApprovalInfoDetails", Bh),
        children: [(0, Hh.jsxs)("div", {
          className: Wh()("GameApprovalInfoSummary", bh.overallPassed ? "Passed" : "Failed"),
          children: [(0, Hh.jsx)(nh.b, {
            name: bh.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Hh.jsx)("span", {
            children: xh(bh.status)
          })]
        }), bh.rows.length > 0 && (0, Hh.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: bh.rows.map((hh => {
            const {
              label: bh,
              value: Bh
            } = Vh(hh);
            return (0, Hh.jsxs)("div", {
              className: Wh()("GameApprovalInfoRow", hh.passed ? "Passed" : "Failed"),
              children: [(0, Hh.jsx)(nh.b, {
                name: hh.passed ? "check" : "xmark"
              }), (0, Hh.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Hh.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: bh
                }), null !== Bh && (0, Hh.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Bh
                })]
              })]
            }, hh.kind)
          }))
        })]
      })
    }
    var fh = Bh(1467),
      Xh = Bh(1804),
      Kh = Bh(1569);

    function mh(hh) {
      Xh.NotificationProvider.showCustomPopup({
        body: () => (0, Hh.jsx)(wh, {
          ...hh
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function wh(hh) {
      let {
        schematicId: bh,
        canOverride: Bh,
        onApprovalChanged: oh
      } = hh;
      const {
        t: Wh
      } = (0, fh.D)(), {
        userContext: Th
      } = (0, vh.e)(), Xh = (0, Oh.b)(), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(null), [ih, Yh] = (0, xh.useState)(!1), Qh = (0, xh.useCallback)((() => {
        Ch(null), kh.c.getGameApprovalInfo(Th, bh).then((hh => {
          Xh.current && wh(hh)
        })).catch((hh => {
          console.error("Failed to get game approval info", hh), Xh.current && Ch(Wh("studio:approvalLoadFailed"))
        }))
      }), [Th, bh, Xh, Wh]);
      (0, xh.useEffect)((() => {
        Qh()
      }), [Qh]);
      const Lh = hh => {
        ih || (Yh(!0), kh.c.setGameApproval(Th, bh, hh).then((() => {
          null === oh || void 0 === oh || oh(), Xh.current && Qh()
        })).catch((hh => {
          console.error("Failed to set game approval", hh)
        })).finally((() => {
          Xh.current && Yh(!1)
        })))
      };
      return (0, Hh.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Hh.jsx)(Kh.e, {
          role: "heading",
          "aria-level": 1,
          children: Wh("studio:approvalTitle")
        }), !mh && !lh && (0, Hh.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Hh.jsx)(Zh.c, {})
        }), lh && (0, Hh.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: lh
        }), mh && (0, Hh.jsxs)(Hh.Fragment, {
          children: [(0, Hh.jsx)(th, {
            info: mh
          }), Bh && (0, Hh.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== mh.manualOverride && (0, Hh.jsx)(Rh.f, {
              tooltipInner: (0, Hh.jsx)("div", {
                children: Wh("studio:approvalApproveTooltip")
              }),
              children: (0, Hh.jsxs)(Vh.l, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Lh(!0)
                },
                disabled: ih,
                children: [(0, Hh.jsx)(nh.b, {
                  name: "check"
                }), " ", Wh("studio:approvalApprove")]
              })
            }), !1 !== mh.manualOverride && (0, Hh.jsx)(Rh.f, {
              tooltipInner: (0, Hh.jsx)("div", {
                children: Wh("studio:approvalDenyTooltip")
              }),
              children: (0, Hh.jsxs)(Vh.R, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Lh(!1)
                },
                disabled: ih,
                children: [(0, Hh.jsx)(nh.b, {
                  name: "xmark"
                }), " ", Wh("studio:approvalDeny")]
              })
            }), null !== mh.manualOverride && (0, Hh.jsx)(Rh.f, {
              tooltipInner: (0, Hh.jsx)("div", {
                children: Wh("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Hh.jsxs)(Vh.c, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Lh(null)
                },
                disabled: ih,
                children: [(0, Hh.jsx)(nh.b, {
                  name: "arrows-rotate"
                }), " ", Wh("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  10163: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      f: () => Oh
    });
    var xh = Bh(133),
      Vh = Bh(1467);
    const kh = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Oh() {
      const {
        t: hh,
        selectedLanguage: bh
      } = (0, Vh.D)();
      return {
        statusText: bh => hh(kh[bh]),
        rowText: Bh => {
          const kh = (hh, Bh) => (0, xh.R)((0, Vh.p)(bh.code, hh), 0, Bh),
            Oh = (bh, Bh) => null === Bh ? bh : hh("studio:approvalWithMinDays", {
              value: bh,
              days: Bh
            }),
            vh = bh => {
              let {
                state: Bh,
                sinceMs: Vh,
                minDays: vh
              } = bh;
              switch (Bh) {
                case "none":
                  return hh("studio:approvalNoBanOrMute");
                case "ended":
                  return Oh(kh("studio:approvalSinceUnbannedLabel", Vh), vh);
                case "running":
                  return Oh(hh("studio:approvalBannedOrMutedNow", {
                    time: (0, xh.X)(-Vh)
                  }), vh);
                case "permanent":
                  return hh("studio:approvalPermanentlyBannedOrMuted")
              }
            };
          switch (Bh.kind) {
            case "ownerAccountAge": {
              const bh = Bh.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: hh("studio:approvalAccountAgeLabel"),
                value: Oh(hh(bh, {
                  age: kh(bh, Bh.accountAgeMs)
                }), Bh.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: hh("studio:approvalSinceUnbannedLabel"), value: vh(Bh)
              };
            case "reportHold": {
              const {
                detail: bh
              } = Bh;
              if (null === bh) return {
                label: hh("studio:approvalUnderInvestigation"),
                value: null
              };
              const xh = bh.weightedReporters.toFixed(1),
                Vh = bh.threshold.toFixed(1),
                Oh = hh("studio:approvalReportHoldLabel", {
                  hours: bh.windowHours
                });
              if (null === bh.heldUntil) return {
                label: Oh,
                value: hh("studio:approvalReportHoldValue", {
                  weightedReporters: xh,
                  threshold: Vh
                })
              };
              const vh = "studio:approvalReportHoldValueHeld";
              return {
                label: Oh,
                value: hh(vh, {
                  weightedReporters: xh,
                  threshold: Vh,
                  time: kh(vh, bh.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function vh(hh) {
      return null === hh.manualOverride && hh.rows.some((hh => "reportHold" === hh.kind && !hh.passed))
    }
  },
  13702: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      g: () => Xh
    });
    var xh = Bh(395),
      Vh = Bh(889),
      kh = Bh(128),
      Oh = Bh(1305),
      vh = Bh(734),
      Zh = Bh(2639),
      Rh = Bh(3138),
      nh = Bh(1965),
      oh = Bh(1804),
      Wh = Bh(1391),
      Th = Bh(13696),
      Hh = Bh(1974),
      th = Bh(2007);

    function fh(hh, bh) {
      const Bh = !0 === bh.debugResult.gameRefused,
        kh = Bh || bh.code === xh.j.REQUEST_TO_MATCHMAKING ? (0, Th.m)(bh.message) : null;
      if (null !== kh) return lh(hh, hh((0, Th.p)(kh)), hh(Th.o[kh])), !0;
      if (Bh) return async function(hh) {
        const {
          gameNameWithVariation: bh,
          lobbyName: Bh,
          shownLobbyName: xh
        } = Zh.gameBridge.latest("connectedGame"), Vh = "classic" === bh && (0, vh.o)(Bh) ? xh : await (0, Rh.l)(hh, bh, Bh);
        return "" !== Vh ? hh("general:cantJoinGame", {
          game: Vh
        }) : hh("general:cantJoinThisGame")
      }(hh).then((Bh => {
        lh(hh, Bh, bh.message)
      })), !0;
      const {
        joinFailure: Oh
      } = bh.debugResult, nh = "refused" === (null === Oh || void 0 === Oh ? void 0 : Oh.at) ? Oh.code : null;
      return nh === Vh.e.reviewLobbyEmpty.code ? (lh(hh, hh("general:cantJoinThisGame"), Vh.e.reviewLobbyEmpty.text), !0) : nh === Vh.e.schematicNotPublished.code ? (async function(hh, bh) {
        const Bh = Kh(),
          xh = await wh(Bh);
        if (null === xh || xh.gamePublished || !await async function(hh) {
            const bh = await Wh.userContextManager.getCurrentUserContext();
            return !bh.playerHasRank("developer") || bh.getPlayerName() === hh.owner.name
          }(xh)) return void lh(hh, hh("general:cantJoinThisGame"), bh);
        await mh(hh, "rocket-launch", hh("studio:gameNotPublishedTitle", {
          game: xh.name
        }), hh("studio:publishInStudio"), Bh)
      }(hh, bh.message), !0) : (nh === Vh.e.schematicBanned.code || nh === Vh.e.customGameTakenDown.code) && (wh(Kh()).then((bh => {
        Xh(hh, bh)
      })), !0)
    }

    function Xh(hh, bh) {
      !0 !== (null === bh || void 0 === bh ? void 0 : bh.takenDown) ? lh(hh, hh("general:cantJoinThisGame"), Vh.e.customGameTakenDown.text) : mh(hh, "lock", hh("studio:gameTakenDownTitle", {
        game: bh.name
      }), hh("studio:viewInStudio"), bh.schematicId)
    }

    function Kh() {
      return (0, kh.s)(Zh.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function mh(hh, bh, Bh, xh, Vh) {
      !0 === await oh.NotificationProvider.showPromptPopup({
        icon: bh,
        title: Bh,
        confirmText: xh,
        cancelText: hh("general:cancel")
      }).getResult() && (0, Hh.navigatePreserveSearch)((0, th.l)((0, Oh.e)(Vh), "manage"))
    }
    async function wh(hh) {
      try {
        return await nh.c.getGame(await Wh.userContextManager.getCurrentUserContext(), hh, !0)
      } catch (bh) {
        return (0, nh.f)(bh) || console.error(`Failed to get game ${hh}`, bh), null
      }
    }

    function lh(hh, bh, Bh) {
      oh.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: bh,
        subtitle: Bh,
        confirmText: hh("general:ok"),
        cancelText: ""
      })
    }
  },
  8428: (hh, bh, Bh) => {
    function xh(hh) {
      return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Vh(hh) {
      return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
    }
    Bh.d(bh, {
      e: () => Vh,
      f: () => xh
    })
  },
  13696: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      e: () => Zh,
      i: () => Oh,
      j: () => nh,
      m: () => oh,
      o: () => Th,
      p: () => Wh
    });
    var xh = Bh(889),
      Vh = Bh(8533);

    function kh(hh) {
      return Oh(hh) === xh.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Oh(hh) {
      return "object" === typeof hh && null !== hh ? hh.code : void 0
    }
    const vh = new Set([xh.e.failedConnectionArgs.code, xh.e.failedConnectionArgs2.code, xh.e.failedConnectionArgs4.code, xh.e.failedConnectionArgs5.code]);

    function Zh(hh) {
      return "refused" === (null === hh || void 0 === hh ? void 0 : hh.at) && vh.has(hh.code)
    }
    let Rh = 0;

    function nh() {
      return Rh++, 1 === Rh ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function oh(hh) {
      var bh;
      return null !== (bh = Object.keys(Vh.b).find((bh => Vh.b[bh] === hh))) && void 0 !== bh ? bh : null
    }

    function Wh(hh) {
      return "notWhitelisted" === hh ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Th = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13929: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh
    });
    let xh = null,
      Vh = null;

    function kh() {
      return xh ??= Promise.all([Bh.e(312), Bh.e(1)]).then((() => Bh(44935))).then((hh => (Vh = hh, hh)), (hh => {
        throw xh = null, hh
      })), xh
    }
  },
  13974: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      g: () => xh
    });
    const xh = "skyblockSkills",
      Vh = "skills_test_gym"
  },
  8533: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Hh,
      C: () => th,
      D: () => kh,
      E: () => vh,
      H: () => Rh,
      b: () => Oh,
      f: () => Vh,
      j: () => oh,
      l: () => Wh,
      p: () => fh,
      q: () => Zh,
      u: () => xh,
      y: () => Th
    });
    const xh = ["public", "unlisted", "private"],
      Vh = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kh = 20,
      Oh = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vh = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Zh = ["default", "customSchematic"],
      Rh = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      nh = ["survival", "peaceful", "creative"],
      oh = ["default", "flat", "twoDimensions", "skyGrid"],
      Wh = ["dayNight", "fallDamage", "survivalGuns"],
      Th = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Hh(hh) {
      return nh.includes(hh)
    }

    function th(hh) {
      return oh.includes(hh)
    }
    const fh = ["global", "perLobby", "none"]
  },
  13937: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  13945: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  13954: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  10038: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10042: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10045: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  13957: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  13965: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);