export const id = 130;
export const ids = [130, 150];
export const modules = {
  14025: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => pm
    });
    var dm = Um(1544),
      xm = Um(1314),
      Am = Um(1319),
      Dm = Um.n(Am),
      Bm = Um(50),
      Pm = Um(1988),
      Lm = Um(5682),
      Fm = Um(1471),
      hm = Um(3431),
      bm = Um(1957),
      am = Um(3420),
      km = Um(5346),
      Rm = Um(5755),
      lm = Um(1376),
      Im = Um(1361);
    const Nm = 15e3,
      sm = 2500;

    function pm(mm) {
      var Hm;
      let {
        eventName: Um,
        inPlace: Am = !1,
        children: pm
      } = mm;
      const {
        t: Km
      } = (0, Fm.I)(), Qm = xm.f[Um], [qm, cm] = (0, Bm.useState)((() => Date.now() >= Qm.endsAt.getTime())), [Xm, tm] = (0, Bm.useState)("overall"), jm = function(mm, Hm) {
        const {
          userContext: Um,
          isUserContextUpdating: dm
        } = (0, lm.e)(), xm = `${mm}:${Hm}`, [Am, Dm] = (0, Bm.useState)({
          requestKey: xm,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Bm.useEffect)((() => {
          if (dm) return;
          let Am, Bm = !1;
          const Lm = async () => {
            if ("visible" === document.visibilityState) try {
              const dm = await Pm.d.getGameEventLeaderboard(Um, {
                event: mm,
                scope: Hm
              });
              Bm || Dm({
                requestKey: xm,
                leaderboard: {
                  status: "loaded",
                  leaderboard: dm
                }
              })
            } catch {
              Bm || Dm((mm => mm.requestKey === xm && "loaded" === mm.leaderboard.status ? mm : {
                requestKey: xm,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Bm || (Am = setTimeout(Lm, Nm))
          };
          return Lm(), () => {
            Bm = !0, clearTimeout(Am)
          }
        }), [mm, Hm, xm, Um, dm]), Am.requestKey === xm ? Am.leaderboard : {
          status: "loading"
        }
      }(Um, Xm), Zm = function(mm) {
        const Hm = (0, Bm.useRef)(null),
          Um = (0, Bm.useRef)(0),
          dm = (0, Bm.useRef)(),
          [xm, Am] = (0, Bm.useState)({});
        return (0, Bm.useEffect)((() => {
          const xm = null === mm || void 0 === mm ? void 0 : mm.entries;
          if (!xm) return;
          const Dm = new Map(xm.map((mm => [mm.player.name, mm.value]))),
            Bm = Hm.current;
          if (Hm.current = Dm, null === Bm) return;
          const Pm = {};
          for (const [mm, Hm] of Dm) {
            const dm = Bm.get(mm);
            void 0 !== dm && Hm > dm && (Pm[mm] = {
              amount: Hm - dm,
              key: Um.current++
            })
          }
          0 !== Object.keys(Pm).length && (Am(Pm), clearTimeout(dm.current), dm.current = setTimeout((() => {
            Am({})
          }), sm))
        }), [mm]), (0, Bm.useEffect)((() => () => {
          clearTimeout(dm.current)
        }), []), xm
      }("loaded" === jm.status ? jm.leaderboard : null), Cm = function(mm) {
        const [Hm, Um] = (0, Bm.useState)(null), dm = "loaded" === mm.status ? mm.leaderboard.goalProgress : void 0;
        return (0, Bm.useEffect)((() => {
          dm && Um(dm)
        }), [dm]), Hm
      }(jm), nm = hm.f[`profileEffect_${Qm.prizePack}`], om = nm ? null : (0, Lm.c)(Qm.prizePack);
      if (qm) return null;
      const zm = "loaded" === jm.status ? jm.leaderboard : null,
        Jm = null !== (Hm = null === zm || void 0 === zm ? void 0 : zm.entries) && void 0 !== Hm ? Hm : null,
        um = null !== zm && void 0 !== zm && zm.own && null !== Jm && !Jm.some((mm => mm.isOwn)) ? zm.own : null;
      return (0, Im.jsx)("section", {
        className: Dm()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: Am
        }),
        children: (0, Im.jsxs)(dm.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, Im.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Im.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Im.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Im.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Km("gameEvents:live")]
              }), (0, Im.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Km("gameEvents:endsIn"), (0, Im.jsx)(km.e, {
                  toTime: Qm.endsAt,
                  onReachEndOfCountdown: () => {
                    cm(!0)
                  }
                })]
              })]
            }), (0, Im.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Km(Qm.titleKey)
            }), Qm.descriptionKey && (0, Im.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Km(Qm.descriptionKey)
            }), (0, Im.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Im.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(nm || om) && (0, Im.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [nm && (0, Im.jsx)(nm, {}), om && (0, Im.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: om,
                    alt: ""
                  })]
                }), (0, Im.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Im.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Km("gameEvents:prize")
                  }), (0, Im.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Km(Qm.prizeNameKey)
                  })]
                })]
              }), (0, Im.jsx)(Mm, {
                event: Qm,
                progress: Cm
              })]
            })]
          }), (0, Im.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Im.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Im.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Km(Qm.leaderboard.titleKey)
              }), (0, Im.jsx)(Rm.e, {
                ariaLabel: Km("gameEvents:leaderboardScope"),
                options: xm.e.map((mm => ({
                  value: mm,
                  label: Km(`gameEvents:${mm}Scope`)
                }))),
                value: Xm,
                onChange: tm
              })]
            }), "loading" === jm.status && (0, Im.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Im.jsx)(bm.e, {})
            }), ("unavailable" === jm.status || "loaded" === jm.status && null === Jm) && (0, Im.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Km("gameEvents:leaderboardUnavailable")
            }), null !== Jm && 0 === Jm.length && (0, Im.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Km("friends" === Xm ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Jm && Jm.length > 0 && (0, Im.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Jm.map((mm => {
                const Hm = Zm[mm.player.name];
                return (0, Im.jsxs)("li", {
                  className: Dm()("GameEventPanelRow", {
                    GameEventPanelRowOwn: mm.isOwn,
                    GameEventPanelRowTop: mm.rank <= 3
                  }),
                  children: [(0, Im.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", mm.rank]
                  }), (0, Im.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Im.jsx)(am.e, {
                      playerSocialPreview: {
                        ...mm.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Hm && (0, Im.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Hm.amount.toLocaleString()]
                  }, Hm.key), (0, Im.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: mm.value.toLocaleString()
                  })]
                }, mm.player.name)
              }))
            }), um && (0, Im.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Im.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", um.rank.toLocaleString()]
              }), (0, Im.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Km("gameEvents:yourPlace")
              }), (0, Im.jsx)("span", {
                className: "GameEventPanelScore",
                children: um.value.toLocaleString()
              })]
            })]
          }), pm]
        })
      })
    }

    function Mm(mm) {
      let {
        event: Hm,
        progress: Um
      } = mm;
      const {
        t: dm
      } = (0, Fm.I)(), xm = null !== Um && Hm.prizeGoals.some(((mm, Hm) => Um[Hm] >= mm.target));
      let Am = 1 === Hm.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return xm && (Am = "gameEvents:prizeEarned"), (0, Im.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Im.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: dm(Am)
        }), (0, Im.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Hm.prizeGoals.map(((mm, Hm) => {
            const xm = null === Um ? null : Math.min(Um[Hm], mm.target);
            return (0, Im.jsxs)(Bm.Fragment, {
              children: [Hm > 0 && (0, Im.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: dm("gameEvents:goalsOr")
              }), (0, Im.jsxs)("div", {
                className: Dm()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: xm === mm.target
                }),
                children: [(0, Im.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: dm(mm.labelKey)
                }), (0, Im.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Im.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== xm && void 0 !== xm ? xm : 0) / mm.target * 100 + "%"
                    }
                  }), null !== xm && (0, Im.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [xm.toLocaleString(), " / ", mm.target.toLocaleString()]
                  })]
                })]
              })]
            }, mm.board)
          }))
        })]
      })
    }
  },
  14020: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => XU
    });
    var dm = Um(1544),
      xm = Um(483),
      Am = Um(5891),
      Dm = Um(5862),
      Bm = Um(5907),
      Pm = Um(7144),
      Lm = Um(1471),
      Fm = Um(25),
      hm = Um(2438),
      bm = Um(1822),
      am = Um(1946),
      km = Um(1319),
      Rm = Um.n(km),
      lm = Um(2317),
      Im = Um(50),
      Nm = Um(65),
      sm = Um(3255),
      pm = Um(115),
      Mm = Um(2142),
      Km = Um(1376),
      Qm = Um(6720),
      qm = Um(7679),
      cm = Um(5346),
      Xm = Um(2660),
      tm = Um(7121),
      jm = Um(14025),
      Zm = Um(2036),
      Cm = Um(2112),
      nm = Um(1306),
      om = Um(1147),
      zm = Um(1212),
      Jm = Um(7108),
      um = Um(1361);

    function Tm(mm) {
      let {
        gameNameWithVariation: Hm
      } = mm;
      const Um = (0, Zm.E)(Hm),
        [dm, xm] = (0, Im.useState)(null);
      if ((0, Im.useEffect)((() => {
          if (!Um) return;
          let mm = !0;
          return Promise.all([(0, Cm.h)(Um), (0, om.g)()]).then((Hm => {
            let [Um] = Hm;
            mm && xm(Um)
          })).catch((mm => {
            console.error(`Failed to load the page copy for ${Um.name}`, mm)
          })), () => {
            mm = !1
          }
        }), [Um]), !Um || !dm || dm.name !== Um.name) return null;
      const Am = (0, Cm.d)(dm),
        Dm = new Set((0, nm.b)((0, zm.k)()).map((mm => (0, Zm.x)(mm)))),
        Bm = dm.similarGames.filter((mm => Dm.has((0, Zm.x)(mm))));
      return (0, um.jsx)("div", {
        className: "GamePageContent",
        children: (0, um.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, um.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, um.jsx)("h2", {
              children: Am.whatIs
            }), dm.whatIs.map((mm => (0, um.jsx)("p", {
              children: mm
            }, mm)))]
          }), (0, um.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, um.jsx)("h2", {
              children: Am.howToPlay
            }), dm.howToPlay.map((mm => (0, um.jsx)("p", {
              children: mm
            }, mm)))]
          }), (0, um.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, um.jsx)("h2", {
              children: Am.features
            }), (0, um.jsx)("ul", {
              children: dm.features.map((mm => (0, um.jsx)("li", {
                children: mm
              }, mm)))
            })]
          }), (0, um.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, um.jsx)("h2", {
              children: Am.tips
            }), (0, um.jsx)("ul", {
              children: dm.tips.map((mm => (0, um.jsx)("li", {
                children: mm
              }, mm)))
            })]
          }), (0, um.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, um.jsx)("h2", {
              children: Am.faq
            }), dm.faq.map((mm => {
              let {
                question: Hm,
                answer: Um
              } = mm;
              return (0, um.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, um.jsx)("h3", {
                  children: Hm
                }), (0, um.jsx)("p", {
                  children: Um
                })]
              }, Hm)
            }))]
          }), Bm.length > 0 && (0, um.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, um.jsx)("h2", {
              children: Am.similarGames
            }), (0, um.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Bm.map((mm => (0, um.jsx)("li", {
                children: (0, um.jsx)(Jm.e, {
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
    const em = 3,
      Sm = [{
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
      rm = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function gm() {
      const mm = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sm].sort(((mm, Hm) => mm.mmr - Hm.mmr)),
        Hm = [];
      for (let Am = 0; Am < mm.length; Am++) {
        var Um, dm, xm;
        const Dm = null !== (Um = mm[Am].divisions) && void 0 !== Um ? Um : 1,
          Bm = mm[Am].mmr,
          Pm = null !== (dm = null === (xm = mm[Am + 1]) || void 0 === xm ? void 0 : xm.mmr) && void 0 !== dm ? dm : 1 / 0;
        for (let Um = 0; Um < Dm; Um++) Hm.push({
          name: 1 === Dm ? mm[Am].name : `${mm[Am].name} ${rm[Um]}`,
          shorthand: 1 === Dm ? "" : rm[Um],
          color: mm[Am].color,
          icon: mm[Am].icon,
          min: 1 === Dm ? Bm : Math.round(Bm + (Pm - Bm) * Um / Dm),
          max: 1 === Dm ? Pm : Math.round(Bm + (Pm - Bm) * (Um + 1) / Dm)
        })
      }
      return Hm
    }

    function ym() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gm();
      const Hm = [];
      for (const Um of mm) {
        const mm = "" === Um.shorthand ? Um.name : Um.name.slice(0, -(Um.shorthand.length + 1)),
          dm = Hm[Hm.length - 1];
        (null === dm || void 0 === dm ? void 0 : dm.name) === mm ? dm.tiers.push(Um) : Hm.push({
          name: mm,
          tiers: [Um]
        })
      }
      return Hm.map((mm => {
        let {
          name: Hm,
          tiers: Um
        } = mm;
        const {
          color: dm,
          icon: xm,
          min: Am
        } = Um[0];
        return {
          name: Hm,
          color: dm,
          icon: xm,
          min: Am,
          max: Um[Um.length - 1].max,
          divisions: Um.length > 1 ? Um : []
        }
      }))
    }
    var Em = Um(151);
    gm();
    const Vm = "bedwars",
      Wm = ["4v4", "1v1"];
    var Om = Um(1478),
      fm = Um(1385);
    var Gm = Um(1844),
      wm = Um(10866),
      Ym = Um(14027),
      im = Um(7999),
      mH = Um(8013),
      HH = Um(8015),
      UH = Um(14036),
      dH = Um(14040),
      xH = Um(14042),
      AH = Um(10200),
      DH = Um(10202),
      BH = Um(10209),
      PH = Um(14046);
    const LH = {
        "Wood Sword": Um(14048),
        "Iron Bar": BH,
        "Gold Bar": DH,
        Diamond: AH,
        Moonstone: PH,
        "Magma Golem Head": xH,
        "Draugr Knight Head": dH
      },
      FH = {
        Dirt: {
          top: im,
          left: im,
          right: im,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: HH,
          left: mH,
          right: mH,
          itemType: "CubeBlock"
        },
        Stone: {
          top: UH,
          left: UH,
          right: UH,
          itemType: "CubeBlock"
        }
      },
      hH = 96,
      bH = 5,
      aH = new Map;
    const kH = Sm[Sm.length - 1].name;

    function RH(mm) {
      let {
        icon: Hm
      } = mm;
      return Object.hasOwn(FH, Hm) ? (0, um.jsx)(lH, {
        icon: Hm
      }, Hm) : (0, um.jsx)(IH, {
        url: LH[Hm]
      })
    }

    function lH(mm) {
      let {
        icon: Hm
      } = mm;
      const [Um, dm] = (0, Im.useState)(null), [xm, Am] = (0, Im.useState)(!1);
      return (0, Im.useEffect)((() => {
        let mm = !0;
        return function(mm) {
          let Hm = aH.get(mm);
          return void 0 === Hm && (Hm = (0, Ym.c)().then((Hm => {
            let {
              drawBlockIcon: Um
            } = Hm;
            return Um(mm, hH, bH, (() => FH[mm]))
          })).then((mm => mm.toDataURL())), aH.set(mm, Hm), Hm.catch((() => {
            aH.delete(mm)
          }))), Hm
        }(Hm).then((Hm => {
          mm && dm(Hm)
        }), (Um => {
          console.error(`Failed to draw the ranked tier icon ${Hm}`, Um), mm && Am(!0)
        })), () => {
          mm = !1
        }
      }), [Hm]), (0, um.jsx)(IH, {
        url: null !== Um && void 0 !== Um ? Um : xm ? FH[Hm].left : void 0,
        smooth: null !== Um
      })
    }

    function IH(mm) {
      let {
        url: Hm,
        smooth: Um = !1
      } = mm;
      return (0, um.jsx)("span", {
        className: Rm()("RankedTierIcon", {
          RankedTierIconSmooth: Um
        }),
        style: void 0 === Hm ? void 0 : {
          backgroundImage: `url("${Hm}")`
        },
        "aria-hidden": "true"
      })
    }

    function NH(mm) {
      let {
        name: Hm,
        color: Um
      } = mm;
      const dm = Hm === kH;
      return (0, um.jsx)("span", {
        className: Rm()("RankedTierName", {
          RankedTierNameTop: dm
        }),
        style: dm ? void 0 : {
          color: (0, wm.e)(Um)
        },
        children: Hm
      })
    }
    var sH = Um(1814),
      pH = Um(1585);

    function MH(mm) {
      let {
        min: Hm,
        max: Um
      } = mm;
      return Um === 1 / 0 ? `${Hm}+` : `${Hm}\u2013${Um-1}`
    }

    function KH() {
      const {
        t: mm
      } = (0, Lm.I)();
      return (0, um.jsxs)(um.Fragment, {
        children: [(0, um.jsx)(pH.b, {
          children: mm("homePage:rankGuide")
        }), (0, um.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, um.jsxs)("table", {
            className: "RankGuide",
            children: [(0, um.jsx)("thead", {
              children: (0, um.jsxs)("tr", {
                children: [(0, um.jsx)("th", {
                  scope: "col",
                  children: mm("homePage:rankGuideRank")
                }), (0, um.jsx)("th", {
                  scope: "col",
                  children: mm("homePage:rankGuideMmr")
                })]
              })
            }), (0, um.jsx)("tbody", {
              children: ym().reverse().map((mm => (0, um.jsxs)("tr", {
                children: [(0, um.jsx)("th", {
                  scope: "row",
                  children: (0, um.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, um.jsx)(RH, {
                      icon: mm.icon
                    }), (0, um.jsx)(NH, {
                      name: mm.name,
                      color: mm.color
                    })]
                  })
                }), (0, um.jsxs)("td", {
                  children: [(0, um.jsx)("div", {
                    className: "RankGuideRange",
                    children: MH(mm)
                  }), mm.divisions.length > 0 && (0, um.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: mm.divisions.map((mm => {
                      let {
                        shorthand: Hm,
                        min: Um
                      } = mm;
                      return (0, um.jsxs)("span", {
                        children: [Hm, " ", Um]
                      }, Hm)
                    }))
                  })]
                })]
              }, mm.name)))
            })]
          })
        })]
      })
    }
    let QH = !1;

    function qH() {
      if (QH) return;
      QH = !0;
      sH.NotificationProvider.showCustomPopup({
        body: (0, um.jsx)(KH, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        QH = !1
      }))
    }
    const cH = gm();

    function vH(mm) {
      return `rankedStandingLines:${mm}`
    }

    function XH(mm, Hm) {
      try {
        localStorage.setItem(vH(mm), String(Hm))
      } catch {}
    }

    function tH(mm) {
      var Hm;
      let {
        standing: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), xm = cH.find((mm => {
        let {
          name: Hm
        } = mm;
        return Hm === Um.tierName
      }));
      return (0, um.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, um.jsx)(Gm.d, {
          name: "pc" === Um.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, um.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === Um.inputClass ? dm("homePage:rankedOnPc") : dm("homePage:rankedOnPhone")
        }), xm && (0, um.jsx)(RH, {
          icon: xm.icon
        }), null !== Um.tierName && null !== Um.tierColor ? (0, um.jsx)(NH, {
          name: Um.tierName,
          color: Um.tierColor
        }) : (0, um.jsx)("span", {
          children: dm("homePage:rankedUnranked")
        }), (0, um.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (Hm = Um.mmr) && void 0 !== Hm ? Hm : `${Math.min(Um.gamesPlayed,em)}/${em}`
        })]
      })
    }

    function jH(mm) {
      let {
        gameNameWithVariation: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), {
        userContext: dm,
        isUserContextUpdating: xm
      } = (0, Km.e)(), Am = (0, Em.xb)(Hm), Dm = (0, Em.Db)(Hm) === Vm && function(mm) {
        return Wm.includes(mm)
      }(Am), [Bm, Pm] = (0, Im.useState)(null), Fm = `${dm.getPlayerName()}|${Hm}`;
      (0, Im.useEffect)((() => {
        let mm = !0;
        return Dm && !xm && async function(mm, Hm) {
          try {
            const Um = await (0, fm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: Hm
            }, {
              retries: 1
            }, mm.getMetricsCookies());
            return Array.isArray(null === Um || void 0 === Um ? void 0 : Um.standings) ? Um.standings : null
          } catch (Um) {
            return console.error("Failed to fetch ranked standing:", Um), null
          }
        }(dm, Am).then((Um => {
          mm && null !== Um && (Pm({
            key: Fm,
            standings: Um
          }), 0 === Um.length && XH(Hm, 0))
        })), () => {
          mm = !1
        }
      }), [Dm, xm, dm, Am, Fm, Hm]);
      const hm = (null === Bm || void 0 === Bm ? void 0 : Bm.key) === Fm ? Bm.standings : null,
        bm = (0, Im.useRef)(null);
      if ((0, Im.useLayoutEffect)((() => {
          bm.current && XH(Hm, function(mm) {
            const [Hm, Um] = mm.querySelectorAll(".RankedStanding");
            return void 0 !== Um && Um.offsetTop > Hm.offsetTop ? 2 : 1
          }(bm.current))
        }), [hm, Hm]), !Dm) return null;
      if (null === hm) {
        const mm = function(mm) {
          try {
            const Hm = Number(localStorage.getItem(vH(mm)));
            return Number.isInteger(Hm) && Hm >= 0 && Hm <= 2 ? Hm : 0
          } catch {
            return 0
          }
        }(Hm);
        return 0 === mm ? null : (0, um.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": mm
          }
        })
      }
      return 0 === hm.length ? null : (0, um.jsxs)("button", {
        ref: bm,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: qH,
        children: [(0, um.jsx)("span", {
          className: "RankedStandingsLabel",
          children: Um("homePage:rankGuide")
        }), hm.map((mm => (0, um.jsx)(tH, {
          standing: mm
        }, mm.inputClass)))]
      })
    }
    var ZH = Um(7897),
      CH = Um(92),
      nH = Um(1988),
      oH = Um(7834),
      zH = Um(2242),
      JH = Um(2008),
      uH = Um(1997),
      TH = Um(2136),
      eH = Um(1327),
      SH = Um(3230),
      rH = Um(3420),
      gH = Um(785),
      yH = Um(144),
      EH = Um(1299),
      VH = Um(2028),
      WH = Um(1181),
      OH = Um(1179),
      fH = Um(14),
      GH = Um(5161),
      wH = Um(1291),
      YH = Um(121),
      iH = Um(5138),
      mU = Um(780),
      HU = Um(10332),
      UU = Um(3135),
      dU = Um(1957);

    function xU(mm) {
      let {
        preview: Hm,
        isBroken: Um
      } = mm;
      const dm = null === Hm ? null : (0, Dm.g)(Hm, "small"),
        xm = (0, Am.e)(null !== dm && void 0 !== dm ? dm : Dm.n);
      return null === Hm ? (0, um.jsx)("div", {
        className: Rm()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Um
        }),
        children: (0, um.jsx)(Gm.d, {
          name: Um ? "triangle-exclamation" : "star"
        })
      }) : (0, um.jsx)("div", {
        className: Rm()("FeaturedGamesPopupSlotThumbnail", Pm.k),
        style: (0, Pm.g)(xm),
        role: "img",
        "aria-label": Hm.name,
        children: (0, um.jsx)(Pm.e, {
          image: xm
        })
      })
    }

    function AU(mm) {
      let {
        schematicId: Hm,
        gameName: Um
      } = mm;
      const {
        userContext: dm
      } = (0, Km.e)(), Am = (0, UU.b)(), [Dm, Bm] = (0, Im.useState)(null), [Pm, Lm] = (0, Im.useState)(null), [Fm, hm] = (0, Im.useState)(!1), bm = (0, Im.useCallback)((() => {
        Lm(null), nH.d.getFeaturedGames(dm).then((mm => {
          Am.current && Bm(mm.slots)
        })).catch((mm => {
          console.error("Failed to get featured games", mm), Am.current && Lm("Failed to load featured games")
        }))
      }), [dm, Am]);
      (0, Im.useEffect)((() => {
        bm()
      }), [bm]);
      const km = (mm, Hm) => {
        Fm || (hm(!0), nH.d.setFeaturedGame(dm, mm, Hm).then((() => {
          Am.current && bm()
        })).catch((mm => {
          console.error("Failed to set featured game", mm), Am.current && Lm("Failed to update the featured slot")
        })).finally((() => {
          Am.current && hm(!1)
        })))
      };
      return (0, um.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, um.jsx)(pH.b, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !Dm && !Pm && (0, um.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, um.jsx)(dU.e, {})
        }), Pm && (0, um.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Pm
        }), Dm && (0, um.jsxs)(um.Fragment, {
          children: [(0, um.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Dm.map((mm => {
              const Um = mm.schematicId === Hm,
                dm = null === mm.schematicId,
                {
                  categoryGroup: Am
                } = xm.$[mm.slotId];
              return (0, um.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, um.jsx)(xU, {
                  preview: mm.preview,
                  isBroken: !dm
                }), (0, um.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, um.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, xm.Db)(Am), " \xb7 position", " ", (0, xm.bb)(mm.slotId, xm.lc) + 1, " of", " ", (0, xm.kc)(Am, xm.lc)]
                  }), dm && (0, um.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !dm && null !== mm.preview && (0, um.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: mm.preview.name
                  }), !dm && null === mm.preview && (0, um.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, um.jsx)(Gm.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, um.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [dm && (0, um.jsxs)(am.k, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      km(mm.slotId, Hm)
                    },
                    disabled: Fm,
                    children: [(0, um.jsx)(Gm.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !dm && !Um && (0, um.jsxs)(am.X, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      km(mm.slotId, Hm)
                    },
                    disabled: Fm,
                    children: [(0, um.jsx)(Gm.d, {
                      name: "star"
                    }), " Replace"]
                  }), !dm && (0, um.jsxs)(am.N, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      km(mm.slotId, null)
                    },
                    disabled: Fm,
                    children: [(0, um.jsx)(Gm.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, mm.slotId)
            }))
          }), (0, um.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var DU = Um(7891),
      BU = Um(7709);
    const PU = 8,
      LU = 12;

    function FU(mm) {
      let {
        customLobbies: Hm,
        favouriteLobbies: Um,
        toggleLikeLobby: dm,
        showReport: xm
      } = mm;
      const [Am, Dm] = (0, Im.useState)(PU);
      return (0, Im.useEffect)((() => {
        if (Am >= Hm.length) return;
        let mm = !0;
        return (0, om.g)().then((() => {
          mm && Dm(Am + LU)
        })), () => {
          mm = !1
        }
      }), [Am, Hm.length]), (0, um.jsx)(um.Fragment, {
        children: Hm.slice(0, Am).map((mm => (0, um.jsx)(BU.f, {
          customLobby: mm,
          favouriteLobbies: Um,
          toggleLikeLobby: dm,
          showReport: xm
        }, mm.name)))
      })
    }
    var hU = Um(7717),
      bU = Um(7743),
      aU = Um(7694),
      kU = Um(2171),
      RU = Um(7872),
      lU = Um(3247),
      IU = Um(1279),
      NU = Um(2191);
    var sU = Um(13836);
    var pU = Um(124);
    const MU = {
      skyblock: [Um(14050).e]
    };
    var KU = Um(469);
    const QU = {
      listedVariations: null,
      backgroundImage: Dm.n,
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

    function qU(mm, Hm) {
      const Um = YH.g[mm.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Dm.g)(mm, "large"),
        badges: (0, hm.filterBadges)(null === Um || void 0 === Um ? void 0 : Um.badges),
        category: mm.gameCategory,
        title: void 0 !== (null === Um || void 0 === Um ? void 0 : Um.title) ? Hm(Um.title) : mm.name,
        variationTitle: null,
        description: void 0 !== (null === Um || void 0 === Um ? void 0 : Um.description) ? Hm(Um.description) : mm.description,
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

    function cU(mm) {
      var Hm, Um, dm;
      return null !== (Hm = null !== (Um = (0, pU.l)() ? function(mm) {
        for (const [Hm, Um] of Object.entries(MU)) {
          const dm = [Hm, ...Um.map((mm => (0, Em.zb)(Hm, mm)))];
          if (dm.includes(mm)) return dm
        }
        return null
      }(mm) : null) && void 0 !== Um ? Um : null === (dm = YH.b[mm]) || void 0 === dm ? void 0 : dm.listedVariations) && void 0 !== Hm ? Hm : null
    }
    const vU = (0, iH.d)() ? (0, Im.lazy)((() => Promise.all([Um.e(319), Um.e(314), Um.e(317), Um.e(321), Um.e(298)]).then((() => Um(45196))))) : null;

    function XU() {
      const {
        gameNameWithVariation: mm
      } = (0, JH.A)();
      if ((0, Im.useEffect)(kU.u, []), mm && (0, gH.r)(mm)) return (0, um.jsx)(tU, {
        urlId: mm
      }, mm);
      const Hm = mm && (0, yH.i)(mm) ? mm : "firstParty";
      return (0, um.jsx)(ZU, {}, Hm)
    }

    function tU(mm) {
      let {
        urlId: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), {
        userContext: dm,
        isUserContextUpdating: xm
      } = (0, Km.e)(), Am = (0, Im.useMemo)((() => (0, zH.k)(Hm)), [Hm]);
      (0, Im.useMemo)((() => {
        if (null === Am) return;
        const mm = fm.userContextManager.peekCurrentUserContext();
        (null !== mm ? nH.d.getGame(mm, Am.schematicId) : fm.userContextManager.getCurrentUserContext().then((mm => nH.d.getGame(mm, Am.schematicId)))).catch((mm => {
          null === (0, nH.h)(mm) && console.error(`Failed to get the custom game ${Am.schematicId}`, mm), (0, zH.h)(Hm)
        }))
      }), [Am, Hm]);
      const [Dm, Bm] = (0, Im.useState)(null), Pm = (0, oH.e)();
      (0, Im.useEffect)((() => {
        if (null !== Am || xm) return;
        let mm = !0;
        return nH.d.getGameByUrlId(dm, Hm).then((dm => {
          mm && (dm.takenDown ? jU(Um, dm) : Bm({
            urlId: Hm,
            game: dm
          }))
        })).catch((dm => {
          const xm = null !== (0, nH.h)(dm);
          xm || console.error(`Failed to find the custom game with urlId ${Hm}`, dm), mm && (xm ? jU(Um, null) : (0, uH.navigateToHomePage)())
        })), () => {
          mm = !1
        }
      }), [Hm, Am, xm, dm, Um]);
      const Fm = null !== Am && void 0 !== Am ? Am : (null === Dm || void 0 === Dm ? void 0 : Dm.urlId) === Hm ? Dm.game : null;
      return null !== Fm && Pm ? (0, um.jsx)(ZU, {
        gameNameWithVariation: (0, yH.x)(Fm.schematicId),
        knownCustomGame: Fm
      }, Fm.schematicId) : (0, um.jsx)(ZH.e, {})
    }

    function jU(mm, Hm) {
      (0, uH.navigateToHomePage)(), (0, sU.i)(mm, Hm)
    }

    function ZU(mm) {
      var Hm, Um, Bm, km, Cm, nm, om, zm;
      let {
        gameNameWithVariation: Jm,
        knownCustomGame: em = null
      } = mm;
      const {
        t: Sm
      } = (0, Lm.I)();
      (0, GH.g)();
      const rm = (0, GH.j)(),
        {
          userContext: gm,
          isUserContextUpdating: ym
        } = (0, Km.e)(),
        Vm = (0, aU.d)(),
        Wm = (0, uH.useNavigatePreserveSearch)(),
        Om = (0, JH.A)(),
        fm = (0, Im.useMemo)((() => Jm ? {
          gameNameWithVariation: Jm
        } : Om), [Jm, Om]),
        wm = (0, WH.o)(fm),
        Ym = (0, Im.useMemo)((() => {
          const mm = function(mm) {
            var Hm, Um;
            const dm = cU(mm);
            if (!dm || 0 === dm.length || dm.includes(mm)) return mm;
            const xm = Fm.f.getItem((0, sm.j)(mm));
            return xm && dm.includes(xm) ? xm : null !== (Hm = null === (Um = YH.b[mm]) || void 0 === Um ? void 0 : Um.defaultListedVariation) && void 0 !== Hm ? Hm : dm[0]
          }(wm.gameNameWithVariation);
          return mm === wm.gameNameWithVariation ? wm : {
            ...wm,
            gameNameWithVariation: mm
          }
        }), [wm]);
      (0, Im.useEffect)((() => {
        const mm = wm.gameNameWithVariation;
        Ym.gameNameWithVariation !== mm && mm !== (0, Em.Db)(mm) && Wm((0, Zm.z)(Ym.gameNameWithVariation), {
          replace: !0
        })
      }), [Ym.gameNameWithVariation, wm.gameNameWithVariation, Wm]);
      const im = (0, lU.s)({
        kind: "play",
        gameNameWithVariation: Ym.gameNameWithVariation,
        lobbyName: null
      });
      var mH;
      mH = wm.gameNameWithVariation, (0, Im.useEffect)((() => {
        if (!IU.i.has(mH)) return NU.d.setViewingGame(mH), () => {
          NU.d.setViewingGame(null)
        }
      }), [mH]);
      const [HH, UH] = (0, Im.useState)(""), dH = Im.useRef(null), [xH, AH] = (0, Im.useState)(), DH = (0, yH.i)(Ym.gameNameWithVariation), BH = (0, Im.useMemo)((() => DH ? null : function(mm, Hm, Um) {
        var dm, xm;
        const Am = YH.b[mm];
        return (0, KU.L)(Am) ? null : {
          listedVariations: cU(mm),
          backgroundImage: (0, Dm.k)(mm, (0, Dm.c)(Am)),
          badges: (0, hm.filterBadges)(Am.badges),
          category: Am.type,
          title: Um(Am.title),
          variationTitle: Am.variationTitle ? Um(Am.variationTitle) : null,
          description: Um(Am.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Hm ? null !== (dm = Hm[mm]) && void 0 !== dm ? dm : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Am.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Am.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (xm = Am.canCreateCustomLobbies) || void 0 === xm || xm,
          countdownInformation: (0, sm.g)(mm)
        }
      }(Ym.gameNameWithVariation, rm, Sm)), [DH, Ym.gameNameWithVariation, rm, Sm]), [PH, LH] = (0, Im.useState)(!1), [FH, hH] = (0, Im.useState)(null), [bH, aH] = (0, Im.useState)((() => em ? qU(em, Sm) : QU)), kH = null !== BH && void 0 !== BH ? BH : bH, [RH] = (0, Im.useState)(kH === QU), lH = (0, Am.e)(kH.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: IH,
        recentlyPlayedCustomLobbies: NH
      } = (0, Im.useMemo)((() => function(mm, Hm, Um, dm) {
        var xm;
        const Am = mm => {
            const Um = (0, yH.r)(mm),
              dm = Hm.find((Hm => "custom" === Hm.type ? Hm.schematicId === Um : Hm.gameNameWithVariation === mm));
            return dm ? [...dm.recentLobbies] : []
          },
          Dm = (0, hm.getRecentGameNameWithVariationLobbiesKey)(mm),
          Bm = null !== (xm = Fm.f.getItem(Dm)) && void 0 !== xm ? xm : [],
          Pm = [...Am(mm), ...Bm],
          Lm = [];
        for (const Fm of Pm)(0, mU.C)(Fm) && !Lm.includes(Fm) && Lm.push(Fm);
        let bm = Pm;
        if (Um) {
          const mm = Am("classic_worlds"),
            Hm = Pm.filter((Hm => !mm.includes(Hm)));
          bm = [...mm, ...Hm]
        }
        const am = [],
          km = !1 === dm ? [] : bm;
        for (const Fm of km)(0, mU.C)(Fm) || am.includes(Fm) || am.push(Fm);
        return {
          recentlyPlayedPublicLobbies: Lm,
          recentlyPlayedCustomLobbies: am
        }
      }(Ym.gameNameWithVariation, Vm, kH.showWorldsInsteadOfCustomLobbies, kH.canCreateCustomLobbies)), [Ym.gameNameWithVariation, Vm, kH.showWorldsInsteadOfCustomLobbies, kH.canCreateCustomLobbies]), [pH, MH] = (0, Im.useState)(!0), [KH, QH] = (0, Im.useState)([]), [qH, cH] = (0, Im.useState)(null), [vH, XH] = (0, Im.useState)("explore"), tH = (0, Im.useRef)(!1), ZH = (0, Im.useCallback)((mm => {
        (0, Nm.unstable_batchedUpdates)((() => {
          AH(mm), aH((Hm => ({
            ...qU(mm, Sm),
            isFavourite: Hm.isFavourite
          })))
        }))
      }), [Sm]);
      (0, Im.useEffect)((() => {
        null === fH.d.get("gameEntrySource") && (0, fH.j)("gameInformationPageDirect")
      }), []);
      const oH = (0, Im.useRef)(null);
      (0, Im.useEffect)((() => {
        const mm = mm => {
            oH.current = mm.target instanceof Element ? mm.target.closest("a, button") : null
          },
          Hm = mm => {
            "Tab" === mm.key && (oH.current = null)
          };
        return document.addEventListener("pointerdown", mm, !0), document.addEventListener("keydown", Hm, !0), () => {
          document.removeEventListener("pointerdown", mm, !0), document.removeEventListener("keydown", Hm, !0)
        }
      }), []), (0, Qm.c)("Enter", (mm => {
        const Hm = mm.target instanceof Element ? mm.target : null;
        if (mm.defaultPrevented || null !== Hm && void 0 !== Hm && Hm.closest("input, textarea, select")) return;
        const Um = null === Hm || void 0 === Hm ? void 0 : Hm.closest("a, button");
        Um && Um !== oH.current || (mm.preventDefault(), pU())
      })), (0, qm.c)(uH.navigateToHomePage);
      const zH = IH.length > 0 || NH.length > 0,
        eH = IH[0],
        gH = im.asksLeader || !kH.useRejoinLastLobbyButton || 0 === IH.length,
        iH = DH && null === kH.ownerSocialPreviewWithoutLocation,
        UU = gm.getPlayerName() === (null === xH || void 0 === xH || null === (Hm = xH.owner) || void 0 === Hm ? void 0 : Hm.name),
        dU = gm.playerHasRank("developer") || gm.playerHasRank("admin") && UU ? (0, EH.i)(Ym.gameNameWithVariation, !0) : null,
        xU = null !== (Um = null === (Bm = kH.badges.find((mm => "event" === mm.type))) || void 0 === Bm ? void 0 : Bm.event) && void 0 !== Um ? Um : null,
        PU = gH ? am.h : am.d,
        LU = function(mm, Hm, Um, dm) {
          const xm = void 0 === Hm || Um ? null : dm("homePage:rejoinLobbyNumber", {
            number: Hm
          });
          return mm.length > 0 ? {
            target: mm,
            label: dm("general:join"),
            reserveLabel: xm
          } : {
            target: Hm,
            label: null !== xm && void 0 !== xm ? xm : dm("general:join"),
            reserveLabel: null
          }
        }(HH, eH, !gH, Sm),
        kU = (0, um.jsx)(bm.d, {
          tooltipInner: (0, um.jsx)("div", {
            children: Sm("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, um.jsx)(PU, {
            className: "GameInformationButton",
            padDefaultFocus: gH,
            disabled: im.requested,
            onClick: () => {
              pU()
            },
            children: (0, um.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [gH && !im.requested && (0, um.jsxs)(um.Fragment, {
                children: [(0, um.jsx)(Gm.d, {
                  name: "play"
                }), " "]
              }), (0, lU.e)(Sm, im, "homePage:quickPlay")]
            })
          })
        });
      (0, Im.useEffect)((() => {
        if (!DH || ym) return;
        let mm = !0;
        const Hm = (0, yH.r)(Ym.gameNameWithVariation);
        return nH.d.getGame(gm, Hm).then((Hm => {
          mm && (Hm.takenDown ? hH({
            ownGame: Hm
          }) : ZH(Hm))
        })).catch((Hm => {
          const Um = null !== (0, nH.h)(Hm);
          Um || console.error("Failed to get Custom Game information", Hm), mm && (Um ? hH({
            ownGame: null
          }) : (0, uH.navigateToHomePage)())
        })), nH.d.getFavouriteGames(gm).then((Um => {
          mm && aH((mm => ({
            ...mm,
            isFavourite: Um.includes(Hm)
          })))
        })).catch((Hm => {
          console.error("Failed to get favourite games", Hm), mm && LH(!0)
        })), () => {
          mm = !1
        }
      }), [DH, ym, Ym.gameNameWithVariation, ZH, gm]), (0, Im.useEffect)((() => {
        null !== FH && jU(Sm, FH.ownGame)
      }), [FH, Sm]);
      const sU = !DH && null === BH;

      function pU(mm) {
        (0, lU.p)(Ym.gameNameWithVariation, null !== mm && void 0 !== mm ? mm : null, "game_page", void 0 !== mm) || function(mm) {
          (0, RU.e)();
          const Hm = void 0 === mm ? (0, OH.e)() : null;
          Wm(null !== Hm && void 0 !== Hm ? Hm : (0, pm.c)(Ym.gameNameWithVariation, mm))
        }(mm)
      }(0, Im.useEffect)((() => {
        sU && (0, uH.navigateToHomePage)()
      }), [sU]), (0, Im.useEffect)((() => {
        if (!1 === kH.canCreateCustomLobbies) return;
        let mm = !0;
        return null !== kH.showWorldsInsteadOfCustomLobbies && !1 === ym && (MH(!0), nH.d.getFavouriteLobbies(gm).then((mm => {
          cH(mm)
        })), nH.d.getOpenCustomLobbies(gm, {
          gameNameWithVariation: kH.showWorldsInsteadOfCustomLobbies ? "classic" : Ym.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === vH,
          onlyFavouriteLobbies: "favourite" === vH
        }).then((Hm => {
          mm && (0, Nm.unstable_batchedUpdates)((() => {
            QH(Hm), MH(!1)
          }))
        })).catch((Hm => {
          console.error("Failed to get open custom lobbies", Hm), mm && MH(!1)
        }))), () => {
          mm = !1
        }
      }), [ym, Ym, vH, kH.showWorldsInsteadOfCustomLobbies, kH.canCreateCustomLobbies, gm]);
      const MU = (0, Im.useCallback)((async mm => {
          try {
            if (!qH) return;
            qH.includes(mm) ? (nH.d.unfavouriteLobby(gm, mm), cH(qH.filter((Hm => Hm !== mm)))) : (nH.d.favouriteLobby(gm, mm).catch((mm => {
              console.error("Failed to favourite lobby", mm)
            })), cH([...qH, mm]))
          } catch (Hm) {
            console.error("Failed to like lobby", Hm)
          }
        }), [gm, qH]),
        XU = (null === xH || void 0 === xH ? void 0 : xH.schematicId) === (0, yH.r)(wm.gameNameWithVariation) ? xH : null,
        tU = XU && (0, Zm.G)(wm.gameNameWithVariation, (mm => Sm(mm)), XU);
      (0, TH.k)(XU && (0, Zm.z)(wm.gameNameWithVariation, XU));
      const ZU = CH.featureFlags.canUseCustomLobbies && !0 === kH.canCreateCustomLobbies;
      (0, Im.useEffect)((() => {
        ZU && (0, SH.j)()
      }), [ZU]);
      const nU = (0, um.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, um.jsx)(Tm, {
          gameNameWithVariation: Ym.gameNameWithVariation
        })
      });
      return (0, um.jsx)(um.Fragment, {
        children: (0, um.jsxs)("article", {
          className: Rm()("GameInformation", {
            GameInformationFadeIn: RH,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (km = kH.countdownInformation) || void 0 === km ? void 0 : km.type)
          }),
          children: [tU && (0, um.jsx)(Mm.e, {
            meta: tU
          }), (0, um.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, um.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, um.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, um.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, um.jsx)("div", {
                  className: Rm()("GameInformationTopBackgroundImage", Pm.k),
                  style: (0, Pm.g)(lH),
                  children: (0, um.jsx)(Pm.e, {
                    image: lH
                  })
                })]
              }), (0, um.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, um.jsx)(DU.b, {
                  gamePage: !0
                }), (0, um.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, um.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, um.jsxs)("div", {
                      className: Rm()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: iH
                      }),
                      children: [kH.badges.map((mm => (0, um.jsx)(dm.d, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${mm.type}`,
                        children: (0, um.jsx)(tm.c, {
                          badge: mm
                        })
                      }, mm.type))), DH && (0, um.jsx)(dm.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, um.jsx)(Xm.d, {
                          text: (0, xm.xb)({
                            type: "playerCrafted"
                          })
                        })
                      }), kH.category && (0, um.jsx)(dm.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, um.jsx)(Xm.d, {
                          text: [{
                            str: (0, xm.yb)(kH.category).toUpperCase()
                          }]
                        })
                      }), null !== kH.ccu && (0, um.jsxs)(dm.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, um.jsx)(Gm.d, {
                          name: "user"
                        }), (0, mU.K)(kH.ccu), " online"]
                      }), null !== kH.ownerSocialPreviewWithoutLocation && (0, um.jsxs)(dm.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, um.jsx)("span", {
                          children: "Made by"
                        }), (0, um.jsx)(rH.e, {
                          playerSocialPreview: {
                            ...kH.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), iH && (0, um.jsxs)(dm.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, um.jsx)("span", {
                          children: "Made by"
                        }), (0, um.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== kH.favourites && (null !== kH.isFavourite || DH && !PH) && (0, um.jsx)(am.v, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== tH.current && (tH.current = !0, null !== kH.isFavourite)) {
                              const mm = (0, yH.r)(Ym.gameNameWithVariation);
                              let Hm;
                              kH.isFavourite ? (Hm = -1, nH.d.unfavouriteGame(gm, mm).catch((mm => {
                                console.error("Failed to get unfavourite game", mm)
                              })).finally((() => {
                                tH.current = !1
                              }))) : (Hm = 1, nH.d.favouriteGame(gm, mm).catch((mm => {
                                console.error("Failed to get favourite game", mm)
                              })).finally((() => {
                                tH.current = !1
                              }))), aH((mm => ({
                                ...mm,
                                isFavourite: !mm.isFavourite
                              }))), aH((mm => ({
                                ...mm,
                                favourites: mm.favourites + Hm
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Cm = kH.isFavourite) && void 0 !== Cm && Cm,
                        disabled: null === kH.isFavourite,
                        className: Rm()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === kH.isFavourite
                        })
                      }, null === kH.isFavourite ? "pending" : "known"), DH && !iH && CH.featureFlags.useSocialFeatures && !UU && (0, um.jsx)(hU.b, {
                        targetType: "customGame",
                        targetId: (0, yH.r)(Ym.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), dU && (DH || (0, wH.e)(dU)) && (0, um.jsxs)(am.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Wm((0, VH.x)(dU))
                        },
                        children: [(0, um.jsx)(Gm.d, {
                          name: "star-christmas"
                        }), " ", Sm("studio:viewInStudio")]
                      }), DH && gm.playerHasRank("developer") && (0, um.jsxs)(am.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, HU.d)({
                            schematicId: (0, yH.r)(Ym.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, um.jsx)(Gm.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), DH && gm.playerHasRank("developer") && (0, um.jsxs)(am.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          sH.NotificationProvider.showCustomPopup({
                            body: () => (0, um.jsx)(AU, {
                              schematicId: (0, yH.r)(Ym.gameNameWithVariation),
                              gameName: kH.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, um.jsx)(Gm.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (nm = kH.countdownInformation) || void 0 === nm ? void 0 : nm.type) && (0, um.jsxs)(dm.d, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, um.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, um.jsx)(cm.e, {
                            toTime: kH.countdownInformation.countdownToTime
                          })]
                        }), (0, um.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: kH.countdownInformation.previewText
                        })]
                      })]
                    }, iH ? "pending" : "shown"), (0, um.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, um.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, um.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [kH.title, " ", kH.variationTitle && (null === (om = YH.b[Ym.gameNameWithVariation]) || void 0 === om ? void 0 : om.variationThumbnailUseBigRatio) && (0, um.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: kH.variationTitle
                          })]
                        })
                      }), kH.listedVariations && kH.listedVariations.length > 1 && (0, um.jsx)("div", {
                        className: Rm()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (zm = YH.b[Ym.gameNameWithVariation]) || void 0 === zm ? void 0 : zm.variationThumbnailUseBigRatio
                        }),
                        children: kH.listedVariations.map((mm => {
                          var Hm, Um;
                          return (0, um.jsxs)(CU, {
                            variation: mm,
                            isSelected: Ym.gameNameWithVariation === mm,
                            children: [null !== rm && (0, um.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, um.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, um.jsx)(Gm.d, {
                                  name: "user"
                                }), " ", (0, mU.K)(null !== (Hm = rm[mm]) && void 0 !== Hm ? Hm : 0)]
                              })
                            }), (0, um.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Sm(null !== (Um = YH.b[mm].variationTitle) && void 0 !== Um ? Um : YH.b[mm].title)
                            }), (0, um.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, hm.filterBadges)(YH.b[mm].badges).map((mm => (0, um.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + mm.type,
                                children: (0, um.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, um.jsx)(tm.c, {
                                    badge: mm
                                  })
                                })
                              }, mm.type)))
                            })]
                          }, mm)
                        }))
                      })]
                    }), kH.description && (0, um.jsx)("p", {
                      className: "GameInformationDescription",
                      children: kH.description
                    })]
                  }), !DH && (0, um.jsx)(jH, {
                    gameNameWithVariation: Ym.gameNameWithVariation
                  }), (0, um.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, um.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!gH && (0, um.jsx)(bm.d, {
                        tooltipInner: (0, um.jsx)("div", {
                          children: Sm("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, um.jsx)(am.h, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            pU(eH)
                          },
                          children: (0, um.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, um.jsx)(Gm.d, {
                              name: "play"
                            }), " ", Sm("homePage:rejoinLobbyNumber", {
                              number: eH
                            })]
                          })
                        })
                      }), gH && kU]
                    }), (0, um.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!gH && kU, (0, um.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, um.jsx)(Gm.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, um.jsx)(lm.b, {
                          className: "JoinLobbyInput",
                          placeholderText: Sm("homePage:lobbyName"),
                          maxLength: mU.H,
                          domRef: dH,
                          onValueChange: mm => {
                            mm = (0, mU.gb)(mm), UH(mm)
                          },
                          onEnter: () => {
                            pU(LU.target)
                          }
                        }), (0, um.jsx)(am.d, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            pU(LU.target)
                          },
                          children: (0, um.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, um.jsx)("span", {
                              children: LU.label
                            }), null !== LU.reserveLabel && (0, um.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: LU.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, um.jsxs)("section", {
                      className: Rm()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !zH
                      }),
                      children: [(0, um.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, um.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, um.jsx)(Gm.d, {
                            name: "clock-rotate-left"
                          }), zH && (0, um.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Sm("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, um.jsx)(bU.c, {
                        lobbyGroups: [IH, NH],
                        onLobbyClick: mm => {
                          pU(mm)
                        },
                        keyPrefix: Ym.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== xU && (0, um.jsx)(jm.d, {
                eventName: xU,
                children: vU && !DH && (0, um.jsx)(Im.Suspense, {
                  fallback: null,
                  children: (0, um.jsx)(vU, {
                    gameNameWithVariation: Ym.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), kH.description && (0, um.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: kH.description
              }), vU && null === xU && !DH && (0, um.jsx)(Im.Suspense, {
                fallback: null,
                children: (0, um.jsx)(vU, {
                  gameNameWithVariation: Ym.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), ZU && (0, um.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, um.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, um.jsxs)("div", {
                  className: Rm()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === kH.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === kH.showWorldsInsteadOfCustomLobbies && (0, um.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, um.jsx)(Gm.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, um.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, um.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Sm("game:worlds")]
                    })]
                  }), !1 === kH.showWorldsInsteadOfCustomLobbies && (0, um.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, um.jsx)(Gm.d, {
                      name: "joystick"
                    }), (0, um.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, um.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Sm("homePage:customLobbies")]
                    })]
                  }), (0, um.jsx)(am.X, {
                    onClick: () => {
                      XH("explore")
                    },
                    active: "explore" === vH,
                    children: Sm("general:explore")
                  }), (0, um.jsx)(am.X, {
                    onClick: () => {
                      XH("favourite")
                    },
                    active: "favourite" === vH,
                    children: Sm("homePage:favouriteLobbies")
                  }), (0, um.jsx)(am.X, {
                    onClick: () => {
                      XH("owned")
                    },
                    active: "owned" === vH,
                    children: Sm("homePage:ownedLobbies")
                  })]
                }), (0, um.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, um.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, um.jsx)(BU.b, {
                      label: "Create",
                      gameNameWithVariation: Ym.gameNameWithVariation,
                      onClick: () => {
                        (0, SH.i)(Ym.gameNameWithVariation)
                      }
                    }), !0 === pH && (0, um.jsx)(BU.h, {}), !1 === pH && (0, um.jsx)(FU, {
                      customLobbies: KH,
                      favouriteLobbies: qH,
                      toggleLikeLobby: MU,
                      showReport: CH.featureFlags.useSocialFeatures && "owned" !== vH
                    })]
                  }), nU]
                })]
              })
            })]
          }), !ZU && nU]
        })
      })
    }

    function CU(mm) {
      let {
        variation: Hm,
        isSelected: Um,
        children: xm
      } = mm;
      const Lm = YH.b[Hm],
        hm = (0, Dm.k)(Hm, (0, Dm.m)(Lm)),
        bm = (0, Am.e)(hm),
        am = (0, Bm.e)([(0, Dm.i)(Hm, (0, Dm.c)(Lm))]);
      return (0, um.jsxs)(dm.d, {
        as: uH.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, Zm.z)(Hm),
        replace: !0,
        className: Rm()("GameInformationVariation", Pm.k, {
          SelectedGameInformationVariation: Um
        }),
        onClick: mm => {
          if (!(0, eH.b)(mm)) return;
          const Um = (0, sm.j)(Hm);
          Fm.f.setItem(Um, Hm)
        },
        onMouseEnter: am.start,
        onMouseLeave: am.cancel,
        onFocus: am.start,
        onBlur: am.cancel,
        style: null !== bm.src ? {
          "--variation-art": `url(${bm.src})`
        } : void 0,
        children: [(0, um.jsx)(Pm.e, {
          image: bm
        }), xm]
      })
    }
  },
  10866: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      e: () => Lm
    });
    var dm = Um(8607);
    const xm = "#35436e",
      Am = 3,
      Dm = "#35436e",
      Bm = 4.5;

    function Pm(mm) {
      return Fm(mm, xm, Am)
    }

    function Lm(mm) {
      return Fm(mm, Dm, Bm)
    }

    function Fm(mm, Hm, Um) {
      const xm = hm((0, dm.d)(Hm)),
        Am = mm => {
          return Hm = hm(mm), dm = xm, (Math.max(Hm, dm) + .05) / (Math.min(Hm, dm) + .05) >= Um;
          var Hm, dm
        },
        Dm = (0, dm.d)(mm);
      if (Am(Dm)) return mm;
      for (let Bm = 5; Bm < 100; Bm += 5) {
        const mm = (0, dm.d)((0, dm.h)(Dm.map((mm => mm + (255 - mm) * Bm / 100))));
        if (Am(mm)) return (0, dm.h)(mm)
      }
      return "#ffffff"
    }

    function hm(mm) {
      const [Hm, Um, dm] = mm.map((mm => {
        const Hm = mm / 255;
        return Hm <= .03928 ? Hm / 12.92 : ((Hm + .055) / 1.055) ** 2.4
      }));
      return .2126 * Hm + .7152 * Um + .0722 * dm
    }
  },
  10332: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => sm
    });
    var dm = Um(50),
      xm = Um(1946),
      Am = Um(1988),
      Dm = Um(3135),
      Bm = Um(1376),
      Pm = Um(1957),
      Lm = Um(1822),
      Fm = Um(1844),
      hm = Um(1319),
      bm = Um.n(hm),
      am = Um(10319),
      km = Um(1361);

    function Rm(mm) {
      let {
        info: Hm,
        className: Um
      } = mm;
      const {
        statusText: dm,
        rowText: xm
      } = (0, am.i)();
      return (0, km.jsxs)("div", {
        className: bm()("GameApprovalInfoDetails", Um),
        children: [(0, km.jsxs)("div", {
          className: bm()("GameApprovalInfoSummary", Hm.overallPassed ? "Passed" : "Failed"),
          children: [(0, km.jsx)(Fm.d, {
            name: Hm.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, km.jsx)("span", {
            children: dm(Hm.status)
          })]
        }), Hm.rows.length > 0 && (0, km.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Hm.rows.map((mm => {
            const {
              label: Hm,
              value: Um
            } = xm(mm);
            return (0, km.jsxs)("div", {
              className: bm()("GameApprovalInfoRow", mm.passed ? "Passed" : "Failed"),
              children: [(0, km.jsx)(Fm.d, {
                name: mm.passed ? "check" : "xmark"
              }), (0, km.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, km.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Hm
                }), null !== Um && (0, km.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Um
                })]
              })]
            }, mm.kind)
          }))
        })]
      })
    }
    var lm = Um(1471),
      Im = Um(1814),
      Nm = Um(1585);

    function sm(mm) {
      Im.NotificationProvider.showCustomPopup({
        body: () => (0, km.jsx)(pm, {
          ...mm
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function pm(mm) {
      let {
        schematicId: Hm,
        canOverride: Um,
        onApprovalChanged: hm
      } = mm;
      const {
        t: bm
      } = (0, lm.I)(), {
        userContext: am
      } = (0, Bm.e)(), Im = (0, Dm.b)(), [sm, pm] = (0, dm.useState)(null), [Mm, Km] = (0, dm.useState)(null), [Qm, qm] = (0, dm.useState)(!1), cm = (0, dm.useCallback)((() => {
        Km(null), Am.d.getGameApprovalInfo(am, Hm).then((mm => {
          Im.current && pm(mm)
        })).catch((mm => {
          console.error("Failed to get game approval info", mm), Im.current && Km(bm("studio:approvalLoadFailed"))
        }))
      }), [am, Hm, Im, bm]);
      (0, dm.useEffect)((() => {
        cm()
      }), [cm]);
      const Xm = mm => {
        Qm || (qm(!0), Am.d.setGameApproval(am, Hm, mm).then((() => {
          null === hm || void 0 === hm || hm(), Im.current && cm()
        })).catch((mm => {
          console.error("Failed to set game approval", mm)
        })).finally((() => {
          Im.current && qm(!1)
        })))
      };
      return (0, km.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, km.jsx)(Nm.b, {
          role: "heading",
          "aria-level": 1,
          children: bm("studio:approvalTitle")
        }), !sm && !Mm && (0, km.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, km.jsx)(Pm.e, {})
        }), Mm && (0, km.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Mm
        }), sm && (0, km.jsxs)(km.Fragment, {
          children: [(0, km.jsx)(Rm, {
            info: sm
          }), Um && (0, km.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== sm.manualOverride && (0, km.jsx)(Lm.d, {
              tooltipInner: (0, km.jsx)("div", {
                children: bm("studio:approvalApproveTooltip")
              }),
              children: (0, km.jsxs)(xm.h, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Xm(!0)
                },
                disabled: Qm,
                children: [(0, km.jsx)(Fm.d, {
                  name: "check"
                }), " ", bm("studio:approvalApprove")]
              })
            }), !1 !== sm.manualOverride && (0, km.jsx)(Lm.d, {
              tooltipInner: (0, km.jsx)("div", {
                children: bm("studio:approvalDenyTooltip")
              }),
              children: (0, km.jsxs)(xm.N, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Xm(!1)
                },
                disabled: Qm,
                children: [(0, km.jsx)(Fm.d, {
                  name: "xmark"
                }), " ", bm("studio:approvalDeny")]
              })
            }), null !== sm.manualOverride && (0, km.jsx)(Lm.d, {
              tooltipInner: (0, km.jsx)("div", {
                children: bm("studio:approvalClearOverrideTooltip")
              }),
              children: (0, km.jsxs)(xm.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Xm(null)
                },
                disabled: Qm,
                children: [(0, km.jsx)(Fm.d, {
                  name: "arrows-rotate"
                }), " ", bm("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  10319: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Dm
    });
    var dm = Um(151),
      xm = Um(1471);
    const Am = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Dm() {
      const {
        t: mm,
        selectedLanguage: Hm
      } = (0, xm.I)();
      return {
        statusText: Hm => mm(Am[Hm]),
        rowText: Um => {
          const Am = (mm, Um) => (0, dm.O)((0, xm.s)(Hm.code, mm), 0, Um),
            Dm = (Hm, Um) => null === Um ? Hm : mm("studio:approvalWithMinDays", {
              value: Hm,
              days: Um
            }),
            Bm = Hm => {
              let {
                state: Um,
                sinceMs: xm,
                minDays: Bm
              } = Hm;
              switch (Um) {
                case "none":
                  return mm("studio:approvalNoBanOrMute");
                case "ended":
                  return Dm(Am("studio:approvalSinceUnbannedLabel", xm), Bm);
                case "running":
                  return Dm(mm("studio:approvalBannedOrMutedNow", {
                    time: (0, dm.T)(-xm)
                  }), Bm);
                case "permanent":
                  return mm("studio:approvalPermanentlyBannedOrMuted")
              }
            };
          switch (Um.kind) {
            case "ownerAccountAge": {
              const Hm = Um.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: mm("studio:approvalAccountAgeLabel"),
                value: Dm(mm(Hm, {
                  age: Am(Hm, Um.accountAgeMs)
                }), Um.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: mm("studio:approvalSinceUnbannedLabel"), value: Bm(Um)
              };
            case "reportHold": {
              const {
                detail: Hm
              } = Um;
              if (null === Hm) return {
                label: mm("studio:approvalUnderInvestigation"),
                value: null
              };
              const dm = Hm.weightedReporters.toFixed(1),
                xm = Hm.threshold.toFixed(1),
                Dm = mm("studio:approvalReportHoldLabel", {
                  hours: Hm.windowHours
                });
              if (null === Hm.heldUntil) return {
                label: Dm,
                value: mm("studio:approvalReportHoldValue", {
                  weightedReporters: dm,
                  threshold: xm
                })
              };
              const Bm = "studio:approvalReportHoldValueHeld";
              return {
                label: Dm,
                value: mm(Bm, {
                  weightedReporters: dm,
                  threshold: xm,
                  time: Am(Bm, Hm.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Bm(mm) {
      return null === mm.manualOverride && mm.rows.some((mm => "reportHold" === mm.kind && !mm.passed))
    }
  },
  13836: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lm,
      i: () => Im
    });
    var dm = Um(454),
      xm = Um(911),
      Am = Um(144),
      Dm = Um(1299),
      Bm = Um(780),
      Pm = Um(2704),
      Lm = Um(3255),
      Fm = Um(1988),
      hm = Um(1814),
      bm = Um(1385),
      am = Um(13827),
      km = Um(1997),
      Rm = Um(2028);

    function lm(mm, Hm) {
      const Um = !0 === Hm.debugResult.gameRefused,
        Am = Um || Hm.code === dm.n.REQUEST_TO_MATCHMAKING ? (0, am.l)(Hm.message) : null;
      if (null !== Am) return Mm(mm, mm((0, am.q)(Am)), mm(am.m[Am])), !0;
      if (Um) return async function(mm) {
        const {
          gameNameWithVariation: Hm,
          lobbyName: Um,
          shownLobbyName: dm
        } = Pm.gameBridge.latest("connectedGame"), xm = "classic" === Hm && (0, Bm.x)(Um) ? dm : await (0, Lm.e)(mm, Hm, Um);
        return "" !== xm ? mm("general:cantJoinGame", {
          game: xm
        }) : mm("general:cantJoinThisGame")
      }(mm).then((Um => {
        Mm(mm, Um, Hm.message)
      })), !0;
      const {
        joinFailure: Dm
      } = Hm.debugResult, Fm = "refused" === (null === Dm || void 0 === Dm ? void 0 : Dm.at) ? Dm.code : null;
      return Fm === xm.d.reviewLobbyEmpty.code ? (Mm(mm, mm("general:cantJoinThisGame"), xm.d.reviewLobbyEmpty.text), !0) : Fm === xm.d.schematicNotPublished.code ? (async function(mm, Hm) {
        const Um = Nm(),
          dm = await pm(Um);
        if (null === dm || dm.gamePublished || !await async function(mm) {
            const Hm = await bm.userContextManager.getCurrentUserContext();
            return !Hm.playerHasRank("developer") || Hm.getPlayerName() === mm.owner.name
          }(dm)) return void Mm(mm, mm("general:cantJoinThisGame"), Hm);
        await sm(mm, "rocket-launch", mm("studio:gameNotPublishedTitle", {
          game: dm.name
        }), mm("studio:publishInStudio"), Um)
      }(mm, Hm.message), !0) : (Fm === xm.d.schematicBanned.code || Fm === xm.d.customGameTakenDown.code) && (pm(Nm()).then((Hm => {
        Im(mm, Hm)
      })), !0)
    }

    function Im(mm, Hm) {
      !0 !== (null === Hm || void 0 === Hm ? void 0 : Hm.takenDown) ? Mm(mm, mm("general:cantJoinThisGame"), xm.d.customGameTakenDown.text) : sm(mm, "lock", mm("studio:gameTakenDownTitle", {
        game: Hm.name
      }), mm("studio:viewInStudio"), Hm.schematicId)
    }

    function Nm() {
      return (0, Am.r)(Pm.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function sm(mm, Hm, Um, dm, xm) {
      !0 === await hm.NotificationProvider.showPromptPopup({
        icon: Hm,
        title: Um,
        confirmText: dm,
        cancelText: mm("general:cancel")
      }).getResult() && (0, km.navigatePreserveSearch)((0, Rm.x)((0, Dm.e)(xm), "manage"))
    }
    async function pm(mm) {
      try {
        return await Fm.d.getGame(await bm.userContextManager.getCurrentUserContext(), mm, !0)
      } catch (Hm) {
        return (0, Fm.g)(Hm) || console.error(`Failed to get game ${mm}`, Hm), null
      }
    }

    function Mm(mm, Hm, Um) {
      hm.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Hm,
        subtitle: Um,
        confirmText: mm("general:ok"),
        cancelText: ""
      })
    }
  },
  8607: (mm, Hm, Um) => {
    function dm(mm) {
      return `#${[0,1,2].map((Hm=>Math.round(Math.min(255,Math.max(0,mm[Hm]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function xm(mm) {
      return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
    }
    Um.d(Hm, {
      d: () => xm,
      h: () => dm
    })
  },
  13827: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      d: () => Pm,
      h: () => Dm,
      j: () => Fm,
      l: () => hm,
      m: () => am,
      q: () => bm
    });
    var dm = Um(911),
      xm = Um(8729);

    function Am(mm) {
      return Dm(mm) === dm.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Dm(mm) {
      return "object" === typeof mm && null !== mm ? mm.code : void 0
    }
    const Bm = new Set([dm.d.failedConnectionArgs.code, dm.d.failedConnectionArgs2.code, dm.d.failedConnectionArgs4.code, dm.d.failedConnectionArgs5.code]);

    function Pm(mm) {
      return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && Bm.has(mm.code)
    }
    let Lm = 0;

    function Fm() {
      return Lm++, 1 === Lm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function hm(mm) {
      var Hm;
      return null !== (Hm = Object.keys(xm.d).find((Hm => xm.d[Hm] === mm))) && void 0 !== Hm ? Hm : null
    }

    function bm(mm) {
      return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const am = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  14027: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am
    });
    let dm = null,
      xm = null;

    function Am() {
      return dm ??= Promise.all([Um.e(312), Um.e(1)]).then((() => Um(45298))).then((mm => (xm = mm, mm)), (mm => {
        throw dm = null, mm
      })), dm
    }
  },
  14050: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      f: () => dm
    });
    const dm = "skyblockSkills",
      xm = "skills_test_gym"
  },
  8729: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Rm,
      C: () => Am,
      D: () => Bm,
      G: () => Lm,
      d: () => Dm,
      e: () => xm,
      i: () => hm,
      k: () => bm,
      m: () => lm,
      q: () => Pm,
      s: () => dm,
      v: () => am,
      x: () => km
    });
    const dm = ["public", "unlisted", "private"],
      xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Am = 20,
      Dm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Pm = ["default", "customSchematic"],
      Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Fm = ["survival", "peaceful", "creative"],
      hm = ["default", "flat", "twoDimensions", "skyGrid"],
      bm = ["dayNight", "fallDamage", "survivalGuns"],
      am = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function km(mm) {
      return Fm.includes(mm)
    }

    function Rm(mm) {
      return hm.includes(mm)
    }
    const lm = ["global", "perLobby", "none"]
  },
  14036: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  14040: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  14042: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  10200: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10202: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10209: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  14046: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  14048: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);