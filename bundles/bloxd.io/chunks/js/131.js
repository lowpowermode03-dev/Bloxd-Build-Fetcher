export const id = 131;
export const ids = [131, 151];
export const modules = {
  14252: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => SC
    });
    var IC = zC(1644),
      wC = zC(1416),
      cC = zC(1420),
      gC = zC.n(cC),
      yC = zC(81),
      kC = zC(2052),
      GC = zC(5884),
      vC = zC(1598),
      pC = zC(3499),
      nC = zC(2009),
      MC = zC(3487),
      NC = zC(5531),
      iC = zC(5950),
      tC = zC(1473),
      JC = zC(1449);
    const fC = 15e3,
      UC = 2500;

    function SC(CC) {
      var FC;
      let {
        eventName: zC,
        inPlace: cC = !1,
        children: kC
      } = CC;
      const {
        t: tC
      } = (0, vC.D)(), fC = wC.d[zC], [UC, SC] = (0, yC.useState)((() => Date.now() >= fC.endsAt.getTime())), [HC, RC] = (0, yC.useState)("overall"), OC = VC(zC, HC), bC = aC("loaded" === OC.status ? OC.leaderboard : null), xC = WC(OC), ZC = pC.f[`profileEffect_${fC.prizePack}`], EC = ZC ? null : (0, GC.e)(fC.prizePack);
      if (UC) return null;
      const QC = "loaded" === OC.status ? OC.leaderboard : null,
        DC = null !== (FC = null === QC || void 0 === QC ? void 0 : QC.entries) && void 0 !== FC ? FC : null,
        uC = null !== QC && void 0 !== QC && QC.own && null !== DC && !DC.some((CC => CC.isOwn)) ? QC.own : null;
      return (0, JC.jsx)("section", {
        className: gC()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: cC
        }),
        children: (0, JC.jsxs)(IC.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, JC.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, JC.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, JC.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, JC.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), tC("gameEvents:live")]
              }), (0, JC.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [tC("gameEvents:endsIn"), (0, JC.jsx)(NC.d, {
                  toTime: fC.endsAt,
                  onReachEndOfCountdown: () => {
                    SC(!0)
                  }
                })]
              })]
            }), (0, JC.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: tC(fC.titleKey)
            }), fC.descriptionKey && (0, JC.jsx)("p", {
              className: "GameEventPanelDescription",
              children: tC(fC.descriptionKey)
            }), (0, JC.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, JC.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(ZC || EC) && (0, JC.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [ZC && (0, JC.jsx)(ZC, {}), EC && (0, JC.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: EC,
                    alt: ""
                  })]
                }), (0, JC.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, JC.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: tC("gameEvents:prize")
                  }), (0, JC.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: tC(fC.prizeNameKey)
                  })]
                })]
              }), (0, JC.jsx)(PC, {
                event: fC,
                progress: xC
              })]
            })]
          }), (0, JC.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, JC.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, JC.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: tC(fC.leaderboard.titleKey)
              }), (0, JC.jsx)(iC.d, {
                ariaLabel: tC("gameEvents:leaderboardScope"),
                options: wC.c.map((CC => ({
                  value: CC,
                  label: tC(`gameEvents:${CC}Scope`)
                }))),
                value: HC,
                onChange: RC
              })]
            }), "loading" === OC.status && (0, JC.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, JC.jsx)(nC.b, {})
            }), ("unavailable" === OC.status || "loaded" === OC.status && null === DC) && (0, JC.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: tC("gameEvents:leaderboardUnavailable")
            }), null !== DC && 0 === DC.length && (0, JC.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: tC("friends" === HC ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== DC && DC.length > 0 && (0, JC.jsx)("ol", {
              className: "GameEventPanelRows",
              children: DC.map((CC => {
                const FC = bC[CC.player.name];
                return (0, JC.jsxs)("li", {
                  className: gC()("GameEventPanelRow", {
                    GameEventPanelRowOwn: CC.isOwn,
                    GameEventPanelRowTop: CC.rank <= 3
                  }),
                  children: [(0, JC.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", CC.rank]
                  }), (0, JC.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, JC.jsx)(MC.g, {
                      playerSocialPreview: {
                        ...CC.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== FC && (0, JC.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", FC.amount.toLocaleString()]
                  }, FC.key), (0, JC.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: CC.value.toLocaleString()
                  })]
                }, CC.player.name)
              }))
            }), uC && (0, JC.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, JC.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", uC.rank.toLocaleString()]
              }), (0, JC.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: tC("gameEvents:yourPlace")
              }), (0, JC.jsx)("span", {
                className: "GameEventPanelScore",
                children: uC.value.toLocaleString()
              })]
            })]
          }), kC]
        })
      })
    }

    function PC(CC) {
      let {
        event: FC,
        progress: zC
      } = CC;
      const {
        t: IC
      } = (0, vC.D)(), wC = null !== zC && FC.prizeGoals.some(((CC, FC) => zC[FC] >= CC.target));
      let cC = 1 === FC.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return wC && (cC = "gameEvents:prizeEarned"), (0, JC.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, JC.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: IC(cC)
        }), (0, JC.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: FC.prizeGoals.map(((CC, FC) => {
            const wC = null === zC ? null : Math.min(zC[FC], CC.target);
            return (0, JC.jsxs)(yC.Fragment, {
              children: [FC > 0 && (0, JC.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: IC("gameEvents:goalsOr")
              }), (0, JC.jsxs)("div", {
                className: gC()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: wC === CC.target
                }),
                children: [(0, JC.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: IC(CC.labelKey)
                }), (0, JC.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, JC.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== wC && void 0 !== wC ? wC : 0) / CC.target * 100 + "%"
                    }
                  }), null !== wC && (0, JC.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [wC.toLocaleString(), " / ", CC.target.toLocaleString()]
                  })]
                })]
              })]
            }, CC.board)
          }))
        })]
      })
    }

    function WC(CC) {
      const [FC, zC] = (0, yC.useState)(null), IC = "loaded" === CC.status ? CC.leaderboard.goalProgress : void 0;
      return (0, yC.useEffect)((() => {
        IC && zC(IC)
      }), [IC]), FC
    }

    function VC(CC, FC) {
      const {
        userContext: zC,
        isUserContextUpdating: IC
      } = (0, tC.d)(), wC = `${CC}:${FC}`, [cC, gC] = (0, yC.useState)({
        requestKey: wC,
        leaderboard: {
          status: "loading"
        }
      });
      return (0, yC.useEffect)((() => {
        if (IC) return;
        let cC, yC = !1;
        const GC = async () => {
          if ("visible" === document.visibilityState) try {
            const IC = await kC.d.getGameEventLeaderboard(zC, {
              event: CC,
              scope: FC
            });
            yC || gC({
              requestKey: wC,
              leaderboard: {
                status: "loaded",
                leaderboard: IC
              }
            })
          } catch {
            yC || gC((CC => CC.requestKey === wC && "loaded" === CC.leaderboard.status ? CC : {
              requestKey: wC,
              leaderboard: {
                status: "unavailable"
              }
            }))
          }
          yC || (cC = setTimeout(GC, fC))
        };
        return GC(), () => {
          yC = !0, clearTimeout(cC)
        }
      }), [CC, FC, wC, zC, IC]), cC.requestKey === wC ? cC.leaderboard : {
        status: "loading"
      }
    }

    function aC(CC) {
      const FC = (0, yC.useRef)(null),
        zC = (0, yC.useRef)(0),
        IC = (0, yC.useRef)(),
        [wC, cC] = (0, yC.useState)({});
      return (0, yC.useEffect)((() => {
        const wC = null === CC || void 0 === CC ? void 0 : CC.entries;
        if (!wC) return;
        const gC = new Map(wC.map((CC => [CC.player.name, CC.value]))),
          yC = FC.current;
        if (FC.current = gC, null === yC) return;
        const kC = {};
        for (const [CC, FC] of gC) {
          const IC = yC.get(CC);
          void 0 !== IC && FC > IC && (kC[CC] = {
            amount: FC - IC,
            key: zC.current++
          })
        }
        0 !== Object.keys(kC).length && (cC(kC), clearTimeout(IC.current), IC.current = setTimeout((() => {
          cC({})
        }), UC))
      }), [CC]), (0, yC.useEffect)((() => () => {
        clearTimeout(IC.current)
      }), []), wC
    }
  },
  14244: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => dz
    });
    var IC = zC(1644),
      wC = zC(481),
      cC = zC(6104),
      gC = zC(6071),
      yC = zC(6122),
      kC = zC(7335),
      GC = zC(1598),
      vC = zC(53),
      pC = zC(2470),
      nC = zC(1889),
      MC = zC(1992),
      NC = zC(1420),
      iC = zC.n(NC),
      tC = zC(2346),
      JC = zC(81),
      fC = zC(98),
      UC = zC(3322),
      SC = zC(134),
      PC = zC(2200),
      WC = zC(1473),
      VC = zC(6924),
      aC = zC(7872),
      HC = zC(5531),
      RC = zC(2715),
      OC = zC(7320),
      bC = zC(14252),
      xC = zC(2107),
      ZC = zC(2163),
      EC = zC(1408),
      QC = zC(1252),
      DC = zC(1327),
      uC = zC(7304),
      qC = zC(1449);

    function dC(CC) {
      let {
        gameNameWithVariation: FC
      } = CC;
      const zC = (0, xC.C)(FC),
        [IC, wC] = (0, JC.useState)(null);
      if ((0, JC.useEffect)((() => {
          if (!zC) return;
          let CC = !0;
          return Promise.all([(0, ZC.d)(zC), (0, QC.d)()]).then((FC => {
            let [zC] = FC;
            CC && wC(zC)
          })).catch((CC => {
            console.error(`Failed to load the page copy for ${zC.name}`, CC)
          })), () => {
            CC = !1
          }
        }), [zC]), !zC || !IC || IC.name !== zC.name) return null;
      const cC = (0, ZC.c)(IC),
        gC = new Set((0, EC.b)((0, DC.l)()).map((CC => (0, xC.t)(CC)))),
        yC = IC.similarGames.filter((CC => gC.has((0, xC.t)(CC))));
      return (0, qC.jsx)("div", {
        className: "GamePageContent",
        children: (0, qC.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, qC.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, qC.jsx)("h2", {
              children: cC.whatIs
            }), IC.whatIs.map((CC => (0, qC.jsx)("p", {
              children: CC
            }, CC)))]
          }), (0, qC.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, qC.jsx)("h2", {
              children: cC.howToPlay
            }), IC.howToPlay.map((CC => (0, qC.jsx)("p", {
              children: CC
            }, CC)))]
          }), (0, qC.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, qC.jsx)("h2", {
              children: cC.features
            }), (0, qC.jsx)("ul", {
              children: IC.features.map((CC => (0, qC.jsx)("li", {
                children: CC
              }, CC)))
            })]
          }), (0, qC.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, qC.jsx)("h2", {
              children: cC.tips
            }), (0, qC.jsx)("ul", {
              children: IC.tips.map((CC => (0, qC.jsx)("li", {
                children: CC
              }, CC)))
            })]
          }), (0, qC.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, qC.jsx)("h2", {
              children: cC.faq
            }), IC.faq.map((CC => {
              let {
                question: FC,
                answer: zC
              } = CC;
              return (0, qC.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, qC.jsx)("h3", {
                  children: FC
                }), (0, qC.jsx)("p", {
                  children: zC
                })]
              }, FC)
            }))]
          }), yC.length > 0 && (0, qC.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, qC.jsx)("h2", {
              children: cC.similarGames
            }), (0, qC.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: yC.map((CC => (0, qC.jsx)("li", {
                children: (0, qC.jsx)(uC.g, {
                  source: {
                    type: "game",
                    gameNameWithVariation: CC
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, CC)))
            })]
          })]
        })
      })
    }
    const hC = 3,
      TC = [{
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
      BC = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function XC() {
      const CC = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TC].sort(((CC, FC) => CC.mmr - FC.mmr)),
        FC = [];
      for (let cC = 0; cC < CC.length; cC++) {
        var zC, IC, wC;
        const gC = null !== (zC = CC[cC].divisions) && void 0 !== zC ? zC : 1,
          yC = CC[cC].mmr,
          kC = null !== (IC = null === (wC = CC[cC + 1]) || void 0 === wC ? void 0 : wC.mmr) && void 0 !== IC ? IC : 1 / 0;
        for (let zC = 0; zC < gC; zC++) FC.push({
          name: 1 === gC ? CC[cC].name : `${CC[cC].name} ${BC[zC]}`,
          shorthand: 1 === gC ? "" : BC[zC],
          color: CC[cC].color,
          icon: CC[cC].icon,
          min: 1 === gC ? yC : Math.round(yC + (kC - yC) * zC / gC),
          max: 1 === gC ? kC : Math.round(yC + (kC - yC) * (zC + 1) / gC)
        })
      }
      return FC
    }

    function mC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XC();
      const FC = [];
      for (const zC of CC) {
        const CC = "" === zC.shorthand ? zC.name : zC.name.slice(0, -(zC.shorthand.length + 1)),
          IC = FC[FC.length - 1];
        (null === IC || void 0 === IC ? void 0 : IC.name) === CC ? IC.tiers.push(zC) : FC.push({
          name: CC,
          tiers: [zC]
        })
      }
      return FC.map((CC => {
        let {
          name: FC,
          tiers: zC
        } = CC;
        const {
          color: IC,
          icon: wC,
          min: cC
        } = zC[0];
        return {
          name: FC,
          color: IC,
          icon: wC,
          min: cC,
          max: zC[zC.length - 1].max,
          divisions: zC.length > 1 ? zC : []
        }
      }))
    }
    var LC = zC(169);
    XC();
    const lC = "bedwars",
      eC = ["4v4", "1v1"];

    function sC(CC) {
      return eC.includes(CC)
    }
    var jC = zC(1558),
      KC = zC(1479);
    async function YC(CC, FC) {
      try {
        const zC = await (0, KC.postJsonWithMetricsCookiesAndJsonResponse)(`${jC.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
          variation: FC
        }, {
          retries: 1
        }, CC.getMetricsCookies());
        return Array.isArray(null === zC || void 0 === zC ? void 0 : zC.standings) ? zC.standings : null
      } catch (zC) {
        return console.error("Failed to fetch ranked standing:", zC), null
      }
    }
    var rC = zC(1918),
      AC = zC(11110),
      oC = zC(14256),
      CF = zC(8188),
      FF = zC(8203),
      zF = zC(8208),
      IF = zC(14265),
      wF = zC(14273),
      cF = zC(14282),
      gF = zC(10354),
      yF = zC(10356),
      kF = zC(10365),
      GF = zC(14291);
    const vF = {
        "Wood Sword": zC(14298),
        "Iron Bar": kF,
        "Gold Bar": yF,
        Diamond: gF,
        Moonstone: GF,
        "Magma Golem Head": cF,
        "Draugr Knight Head": wF
      },
      pF = {
        Dirt: {
          top: CF,
          left: CF,
          right: CF,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: zF,
          left: FF,
          right: FF,
          itemType: "CubeBlock"
        },
        Stone: {
          top: IF,
          left: IF,
          right: IF,
          itemType: "CubeBlock"
        }
      },
      nF = 96,
      MF = 5,
      NF = new Map;

    function iF(CC) {
      let FC = NF.get(CC);
      return void 0 === FC && (FC = (0, oC.e)().then((FC => {
        let {
          drawBlockIcon: zC
        } = FC;
        return zC(CC, nF, MF, (() => pF[CC]))
      })).then((CC => CC.toDataURL())), NF.set(CC, FC), FC.catch((() => {
        NF.delete(CC)
      }))), FC
    }
    const tF = TC[TC.length - 1].name;

    function JF(CC) {
      let {
        icon: FC
      } = CC;
      return Object.hasOwn(pF, FC) ? (0, qC.jsx)(fF, {
        icon: FC
      }, FC) : (0, qC.jsx)(UF, {
        url: vF[FC]
      })
    }

    function fF(CC) {
      let {
        icon: FC
      } = CC;
      const [zC, IC] = (0, JC.useState)(null), [wC, cC] = (0, JC.useState)(!1);
      return (0, JC.useEffect)((() => {
        let CC = !0;
        return iF(FC).then((FC => {
          CC && IC(FC)
        }), (zC => {
          console.error(`Failed to draw the ranked tier icon ${FC}`, zC), CC && cC(!0)
        })), () => {
          CC = !1
        }
      }), [FC]), (0, qC.jsx)(UF, {
        url: null !== zC && void 0 !== zC ? zC : wC ? pF[FC].left : void 0,
        smooth: null !== zC
      })
    }

    function UF(CC) {
      let {
        url: FC,
        smooth: zC = !1
      } = CC;
      return (0, qC.jsx)("span", {
        className: iC()("RankedTierIcon", {
          RankedTierIconSmooth: zC
        }),
        style: void 0 === FC ? void 0 : {
          backgroundImage: `url("${FC}")`
        },
        "aria-hidden": "true"
      })
    }

    function SF(CC) {
      let {
        name: FC,
        color: zC
      } = CC;
      const IC = FC === tF;
      return (0, qC.jsx)("span", {
        className: iC()("RankedTierName", {
          RankedTierNameTop: IC
        }),
        style: IC ? void 0 : {
          color: (0, AC.f)(zC)
        },
        children: FC
      })
    }
    var PF = zC(1874),
      WF = zC(1692);

    function VF(CC) {
      let {
        min: FC,
        max: zC
      } = CC;
      return zC === 1 / 0 ? `${FC}+` : `${FC}\u2013${zC-1}`
    }

    function aF() {
      const {
        t: CC
      } = (0, GC.D)();
      return (0, qC.jsxs)(qC.Fragment, {
        children: [(0, qC.jsx)(WF.c, {
          children: CC("homePage:rankGuide")
        }), (0, qC.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, qC.jsxs)("table", {
            className: "RankGuide",
            children: [(0, qC.jsx)("thead", {
              children: (0, qC.jsxs)("tr", {
                children: [(0, qC.jsx)("th", {
                  scope: "col",
                  children: CC("homePage:rankGuideRank")
                }), (0, qC.jsx)("th", {
                  scope: "col",
                  children: CC("homePage:rankGuideMmr")
                })]
              })
            }), (0, qC.jsx)("tbody", {
              children: mC().reverse().map((CC => (0, qC.jsxs)("tr", {
                children: [(0, qC.jsx)("th", {
                  scope: "row",
                  children: (0, qC.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, qC.jsx)(JF, {
                      icon: CC.icon
                    }), (0, qC.jsx)(SF, {
                      name: CC.name,
                      color: CC.color
                    })]
                  })
                }), (0, qC.jsxs)("td", {
                  children: [(0, qC.jsx)("div", {
                    className: "RankGuideRange",
                    children: VF(CC)
                  }), CC.divisions.length > 0 && (0, qC.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: CC.divisions.map((CC => {
                      let {
                        shorthand: FC,
                        min: zC
                      } = CC;
                      return (0, qC.jsxs)("span", {
                        children: [FC, " ", zC]
                      }, FC)
                    }))
                  })]
                })]
              }, CC.name)))
            })]
          })
        })]
      })
    }
    let HF = !1;

    function RF() {
      if (HF) return;
      HF = !0;
      PF.NotificationProvider.showCustomPopup({
        body: (0, qC.jsx)(aF, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        HF = !1
      }))
    }
    const OF = XC();

    function bF(CC) {
      return `rankedStandingLines:${CC}`
    }

    function xF(CC) {
      try {
        const FC = Number(localStorage.getItem(bF(CC)));
        return Number.isInteger(FC) && FC >= 0 && FC <= 2 ? FC : 0
      } catch {
        return 0
      }
    }

    function ZF(CC, FC) {
      try {
        localStorage.setItem(bF(CC), String(FC))
      } catch {}
    }

    function EF(CC) {
      const [FC, zC] = CC.querySelectorAll(".RankedStanding");
      return void 0 !== zC && zC.offsetTop > FC.offsetTop ? 2 : 1
    }

    function QF(CC) {
      var FC;
      let {
        standing: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), wC = OF.find((CC => {
        let {
          name: FC
        } = CC;
        return FC === zC.tierName
      }));
      return (0, qC.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, qC.jsx)(rC.d, {
          name: "pc" === zC.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, qC.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === zC.inputClass ? IC("homePage:rankedOnPc") : IC("homePage:rankedOnPhone")
        }), wC && (0, qC.jsx)(JF, {
          icon: wC.icon
        }), null !== zC.tierName && null !== zC.tierColor ? (0, qC.jsx)(SF, {
          name: zC.tierName,
          color: zC.tierColor
        }) : (0, qC.jsx)("span", {
          children: IC("homePage:rankedUnranked")
        }), (0, qC.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (FC = zC.mmr) && void 0 !== FC ? FC : `${Math.min(zC.gamesPlayed,hC)}/${hC}`
        })]
      })
    }

    function DF(CC) {
      let {
        gameNameWithVariation: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), {
        userContext: IC,
        isUserContextUpdating: wC
      } = (0, WC.d)(), cC = (0, LC.xb)(FC), gC = (0, LC.Ab)(FC) === lC && sC(cC), [yC, kC] = (0, JC.useState)(null), vC = `${IC.getPlayerName()}|${FC}`;
      (0, JC.useEffect)((() => {
        let CC = !0;
        return gC && !wC && YC(IC, cC).then((zC => {
          CC && null !== zC && (kC({
            key: vC,
            standings: zC
          }), 0 === zC.length && ZF(FC, 0))
        })), () => {
          CC = !1
        }
      }), [gC, wC, IC, cC, vC, FC]);
      const pC = (null === yC || void 0 === yC ? void 0 : yC.key) === vC ? yC.standings : null,
        nC = (0, JC.useRef)(null);
      if ((0, JC.useLayoutEffect)((() => {
          nC.current && ZF(FC, EF(nC.current))
        }), [pC, FC]), !gC) return null;
      if (null === pC) {
        const CC = xF(FC);
        return 0 === CC ? null : (0, qC.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": CC
          }
        })
      }
      return 0 === pC.length ? null : (0, qC.jsxs)("button", {
        ref: nC,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: RF,
        children: [(0, qC.jsx)("span", {
          className: "RankedStandingsLabel",
          children: zC("homePage:rankGuide")
        }), pC.map((CC => (0, qC.jsx)(QF, {
          standing: CC
        }, CC.inputClass)))]
      })
    }
    var uF = zC(8065),
      qF = zC(119),
      dF = zC(2052),
      hF = zC(8003),
      TF = zC(2282),
      BF = zC(2081),
      XF = zC(2068),
      mF = zC(2191),
      LF = zC(1431),
      lF = zC(3293),
      eF = zC(3487),
      sF = zC(822),
      jF = zC(162),
      KF = zC(1398),
      YF = zC(2099),
      rF = zC(1298),
      AF = zC(1296),
      oF = zC(29),
      Cz = zC(5334),
      Fz = zC(1395),
      zz = zC(142),
      Iz = zC(5311),
      wz = zC(810),
      cz = zC(10533),
      gz = zC(3209),
      yz = zC(2009);

    function kz(CC) {
      let {
        preview: FC,
        isBroken: zC
      } = CC;
      const IC = null === FC ? null : (0, gC.h)(FC, "small"),
        wC = (0, cC.e)(null !== IC && void 0 !== IC ? IC : gC.q);
      return null === FC ? (0, qC.jsx)("div", {
        className: iC()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: zC
        }),
        children: (0, qC.jsx)(rC.d, {
          name: zC ? "triangle-exclamation" : "star"
        })
      }) : (0, qC.jsx)("div", {
        className: iC()("FeaturedGamesPopupSlotThumbnail", kC.j),
        style: (0, kC.h)(wC),
        role: "img",
        "aria-label": FC.name,
        children: (0, qC.jsx)(kC.d, {
          image: wC
        })
      })
    }

    function Gz(CC) {
      let {
        schematicId: FC,
        gameName: zC
      } = CC;
      const {
        userContext: IC
      } = (0, WC.d)(), cC = (0, gz.c)(), [gC, yC] = (0, JC.useState)(null), [kC, GC] = (0, JC.useState)(null), [vC, pC] = (0, JC.useState)(!1), nC = (0, JC.useCallback)((() => {
        GC(null), dF.d.getFeaturedGames(IC).then((CC => {
          cC.current && yC(CC.slots)
        })).catch((CC => {
          console.error("Failed to get featured games", CC), cC.current && GC("Failed to load featured games")
        }))
      }), [IC, cC]);
      (0, JC.useEffect)((() => {
        nC()
      }), [nC]);
      const NC = (CC, FC) => {
        vC || (pC(!0), dF.d.setFeaturedGame(IC, CC, FC).then((() => {
          cC.current && nC()
        })).catch((CC => {
          console.error("Failed to set featured game", CC), cC.current && GC("Failed to update the featured slot")
        })).finally((() => {
          cC.current && pC(!1)
        })))
      };
      return (0, qC.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, qC.jsx)(WF.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !gC && !kC && (0, qC.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, qC.jsx)(yz.b, {})
        }), kC && (0, qC.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: kC
        }), gC && (0, qC.jsxs)(qC.Fragment, {
          children: [(0, qC.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: gC.map((CC => {
              const zC = CC.schematicId === FC,
                IC = null === CC.schematicId,
                {
                  categoryGroup: cC
                } = wC.U[CC.slotId];
              return (0, qC.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, qC.jsx)(kz, {
                  preview: CC.preview,
                  isBroken: !IC
                }), (0, qC.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, qC.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, wC.ub)(cC), " \xb7 position", " ", (0, wC.Y)(CC.slotId, wC.dc) + 1, " of", " ", (0, wC.$b)(cC, wC.dc)]
                  }), IC && (0, qC.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !IC && null !== CC.preview && (0, qC.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: CC.preview.name
                  }), !IC && null === CC.preview && (0, qC.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, qC.jsx)(rC.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, qC.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [IC && (0, qC.jsxs)(MC.w, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      NC(CC.slotId, FC)
                    },
                    disabled: vC,
                    children: [(0, qC.jsx)(rC.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !IC && !zC && (0, qC.jsxs)(MC.bb, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      NC(CC.slotId, FC)
                    },
                    disabled: vC,
                    children: [(0, qC.jsx)(rC.d, {
                      name: "star"
                    }), " Replace"]
                  }), !IC && (0, qC.jsxs)(MC.V, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      NC(CC.slotId, null)
                    },
                    disabled: vC,
                    children: [(0, qC.jsx)(rC.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, CC.slotId)
            }))
          }), (0, qC.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var vz = zC(8060),
      pz = zC(7893);
    const nz = 8,
      Mz = 12;

    function Nz(CC) {
      let {
        customLobbies: FC,
        favouriteLobbies: zC,
        toggleLikeLobby: IC,
        showReport: wC
      } = CC;
      const [cC, gC] = (0, JC.useState)(nz);
      return (0, JC.useEffect)((() => {
        if (cC >= FC.length) return;
        let CC = !0;
        return (0, QC.d)().then((() => {
          CC && gC(cC + Mz)
        })), () => {
          CC = !1
        }
      }), [cC, FC.length]), (0, qC.jsx)(qC.Fragment, {
        children: FC.slice(0, cC).map((CC => (0, qC.jsx)(pz.h, {
          customLobby: CC,
          favouriteLobbies: zC,
          toggleLikeLobby: IC,
          showReport: wC
        }, CC.name)))
      })
    }
    var iz = zC(7902),
      tz = zC(7925),
      Jz = zC(7880),
      fz = zC(2213),
      Uz = zC(8027),
      Sz = zC(3317),
      Pz = zC(1384),
      Wz = zC(2239);
    var Vz = zC(14045);

    function az(CC, FC, zC, IC) {
      const wC = void 0 === FC || zC ? null : IC("homePage:rejoinLobbyNumber", {
        number: FC
      });
      return CC.length > 0 ? {
        target: CC,
        label: IC("general:join"),
        reserveLabel: wC
      } : {
        target: FC,
        label: null !== wC && void 0 !== wC ? wC : IC("general:join"),
        reserveLabel: null
      }
    }
    var Hz = zC(150);
    const Rz = {
      skyblock: [zC(14303).c]
    };

    function Oz(CC) {
      for (const [FC, zC] of Object.entries(Rz)) {
        const IC = [FC, ...zC.map((CC => (0, LC.zb)(FC, CC)))];
        if (IC.includes(CC)) return IC
      }
      return null
    }
    var bz = zC(467);
    const xz = {
      listedVariations: null,
      backgroundImage: gC.q,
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

    function Zz(CC, FC, zC) {
      var IC, wC;
      const cC = zz.e[CC];
      return (0, bz.C)(cC) ? null : {
        listedVariations: Dz(CC),
        backgroundImage: (0, gC.o)(CC, (0, gC.e)(cC)),
        badges: (0, pC.filterBadges)(cC.badges),
        category: cC.type,
        title: zC(cC.title),
        variationTitle: cC.variationTitle ? zC(cC.variationTitle) : null,
        description: zC(cC.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== FC ? null !== (IC = FC[CC]) && void 0 !== IC ? IC : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: cC.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: cC.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (wC = cC.canCreateCustomLobbies) || void 0 === wC || wC,
        countdownInformation: (0, UC.i)(CC)
      }
    }

    function Ez(CC, FC) {
      const zC = zz.k[CC.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, gC.h)(CC, "large"),
        badges: (0, pC.filterBadges)(null === zC || void 0 === zC ? void 0 : zC.badges),
        category: CC.gameCategory,
        title: void 0 !== (null === zC || void 0 === zC ? void 0 : zC.title) ? FC(zC.title) : CC.name,
        variationTitle: null,
        description: void 0 !== (null === zC || void 0 === zC ? void 0 : zC.description) ? FC(zC.description) : CC.description,
        ownerSocialPreviewWithoutLocation: "owner" in CC ? CC.owner : null,
        ccu: CC.ccu,
        favourites: CC.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in CC ? CC.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Qz(CC, FC, zC, IC) {
      var wC;
      const cC = CC => {
          const zC = (0, jF.u)(CC),
            IC = FC.find((FC => "custom" === FC.type ? FC.schematicId === zC : FC.gameNameWithVariation === CC));
          return IC ? [...IC.recentLobbies] : []
        },
        gC = (0, pC.getRecentGameNameWithVariationLobbiesKey)(CC),
        yC = null !== (wC = vC.k.getItem(gC)) && void 0 !== wC ? wC : [],
        kC = [...cC(CC), ...yC],
        GC = [];
      for (const vC of kC)(0, wz.A)(vC) && !GC.includes(vC) && GC.push(vC);
      let nC = kC;
      if (zC) {
        const CC = cC("classic_worlds"),
          FC = kC.filter((FC => !CC.includes(FC)));
        nC = [...CC, ...FC]
      }
      const MC = [],
        NC = !1 === IC ? [] : nC;
      for (const vC of NC)(0, wz.A)(vC) || MC.includes(vC) || MC.push(vC);
      return {
        recentlyPlayedPublicLobbies: GC,
        recentlyPlayedCustomLobbies: MC
      }
    }

    function Dz(CC) {
      var FC, zC, IC;
      return null !== (FC = null !== (zC = (0, Hz.h)() ? Oz(CC) : null) && void 0 !== zC ? zC : null === (IC = zz.e[CC]) || void 0 === IC ? void 0 : IC.listedVariations) && void 0 !== FC ? FC : null
    }

    function uz(CC) {
      var FC, zC;
      const IC = Dz(CC);
      if (!IC || 0 === IC.length || IC.includes(CC)) return CC;
      const wC = vC.k.getItem((0, UC.m)(CC));
      return wC && IC.includes(wC) ? wC : null !== (FC = null === (zC = zz.e[CC]) || void 0 === zC ? void 0 : zC.defaultListedVariation) && void 0 !== FC ? FC : IC[0]
    }
    const qz = (0, Iz.e)() ? (0, JC.lazy)((() => Promise.all([zC.e(322), zC.e(317), zC.e(320), zC.e(324), zC.e(301)]).then((() => zC(45156))))) : null;

    function dz() {
      const {
        gameNameWithVariation: CC
      } = (0, BF.C)();
      if ((0, JC.useEffect)(fz.v, []), CC && (0, sF.n)(CC)) return (0, qC.jsx)(hz, {
        urlId: CC
      }, CC);
      const FC = CC && (0, jF.k)(CC) ? CC : "firstParty";
      return (0, qC.jsx)(Bz, {}, FC)
    }

    function hz(CC) {
      let {
        urlId: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), {
        userContext: IC,
        isUserContextUpdating: wC
      } = (0, WC.d)(), cC = (0, JC.useMemo)((() => (0, TF.i)(FC)), [FC]);
      (0, JC.useMemo)((() => {
        if (null === cC) return;
        const CC = KC.userContextManager.peekCurrentUserContext();
        (null !== CC ? dF.d.getGame(CC, cC.schematicId) : KC.userContextManager.getCurrentUserContext().then((CC => dF.d.getGame(CC, cC.schematicId)))).catch((CC => {
          null === (0, dF.i)(CC) && console.error(`Failed to get the custom game ${cC.schematicId}`, CC), (0, TF.f)(FC)
        }))
      }), [cC, FC]);
      const [gC, yC] = (0, JC.useState)(null), kC = (0, hF.c)();
      (0, JC.useEffect)((() => {
        if (null !== cC || wC) return;
        let CC = !0;
        return dF.d.getGameByUrlId(IC, FC).then((IC => {
          CC && (IC.takenDown ? Tz(zC, IC) : yC({
            urlId: FC,
            game: IC
          }))
        })).catch((IC => {
          const wC = null !== (0, dF.i)(IC);
          wC || console.error(`Failed to find the custom game with urlId ${FC}`, IC), CC && (wC ? Tz(zC, null) : (0, XF.replaceWithHomePage)())
        })), () => {
          CC = !1
        }
      }), [FC, cC, wC, IC, zC]);
      const vC = null !== cC && void 0 !== cC ? cC : (null === gC || void 0 === gC ? void 0 : gC.urlId) === FC ? gC.game : null;
      return null !== vC && kC ? (0, qC.jsx)(Bz, {
        gameNameWithVariation: (0, jF.A)(vC.schematicId),
        knownCustomGame: vC
      }, vC.schematicId) : (0, qC.jsx)(uF.h, {})
    }

    function Tz(CC, FC) {
      (0, XF.replaceWithHomePage)(), (0, Vz.f)(CC, FC)
    }

    function Bz(CC) {
      var FC, zC, gC, yC, vC, NC, UC, ZC;
      let {
        gameNameWithVariation: EC,
        knownCustomGame: QC = null
      } = CC;
      const {
        t: DC
      } = (0, GC.D)();
      (0, Cz.f)();
      const uC = (0, Cz.k)(),
        {
          userContext: hC,
          isUserContextUpdating: TC
        } = (0, WC.d)(),
        BC = (0, Jz.i)(),
        XC = (0, XF.useNavigatePreserveSearch)(),
        mC = (0, BF.C)(),
        lC = (0, JC.useMemo)((() => EC ? {
          gameNameWithVariation: EC
        } : mC), [EC, mC]),
        eC = (0, rF.n)(lC),
        sC = (0, JC.useMemo)((() => {
          const CC = uz(eC.gameNameWithVariation);
          return CC === eC.gameNameWithVariation ? eC : {
            ...eC,
            gameNameWithVariation: CC
          }
        }), [eC]);
      (0, JC.useEffect)((() => {
        const CC = eC.gameNameWithVariation;
        sC.gameNameWithVariation !== CC && CC !== (0, LC.Ab)(CC) && XC((0, xC.w)(sC.gameNameWithVariation), {
          replace: !0
        })
      }), [sC.gameNameWithVariation, eC.gameNameWithVariation, XC]);
      const jC = (0, Sz.q)({
        kind: "play",
        gameNameWithVariation: sC.gameNameWithVariation,
        lobbyName: null
      });
      var KC;
      KC = eC.gameNameWithVariation, (0, JC.useEffect)((() => {
        if (!Pz.c.has(KC)) return Wz.b.setViewingGame(KC), () => {
          Wz.b.setViewingGame(null)
        }
      }), [KC]);
      const [YC, AC] = (0, JC.useState)(""), oC = JC.useRef(null), [CF, FF] = (0, JC.useState)(), zF = (0, jF.k)(sC.gameNameWithVariation), IF = (0, JC.useMemo)((() => zF ? null : Zz(sC.gameNameWithVariation, uC, DC)), [zF, sC.gameNameWithVariation, uC, DC]), [wF, cF] = (0, JC.useState)(!1), [gF, yF] = (0, JC.useState)(null), [kF, GF] = (0, JC.useState)((() => QC ? Ez(QC, DC) : xz)), vF = null !== IF && void 0 !== IF ? IF : kF, [pF] = (0, JC.useState)(vF === xz), nF = (0, cC.e)(vF.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: MF,
        recentlyPlayedCustomLobbies: NF
      } = (0, JC.useMemo)((() => Qz(sC.gameNameWithVariation, BC, vF.showWorldsInsteadOfCustomLobbies, vF.canCreateCustomLobbies)), [sC.gameNameWithVariation, BC, vF.showWorldsInsteadOfCustomLobbies, vF.canCreateCustomLobbies]), [iF, tF] = (0, JC.useState)(!0), [JF, fF] = (0, JC.useState)([]), [UF, SF] = (0, JC.useState)(null), [WF, VF] = (0, JC.useState)("explore"), aF = (0, JC.useRef)(!1), HF = (0, JC.useCallback)((CC => {
        (0, fC.unstable_batchedUpdates)((() => {
          FF(CC), GF((FC => ({
            ...Ez(CC, DC),
            isFavourite: FC.isFavourite
          })))
        }))
      }), [DC]);
      (0, JC.useEffect)((() => {
        null === oF.b.get("gameEntrySource") && (0, oF.m)("gameInformationPageDirect")
      }), []);
      const RF = (0, JC.useRef)(null);
      (0, JC.useEffect)((() => {
        const CC = CC => {
            RF.current = CC.target instanceof Element ? CC.target.closest("a, button") : null
          },
          FC = CC => {
            "Tab" === CC.key && (RF.current = null)
          };
        return document.addEventListener("pointerdown", CC, !0), document.addEventListener("keydown", FC, !0), () => {
          document.removeEventListener("pointerdown", CC, !0), document.removeEventListener("keydown", FC, !0)
        }
      }), []), (0, VC.c)("Enter", (CC => {
        const FC = CC.target instanceof Element ? CC.target : null;
        if (CC.defaultPrevented || null !== FC && void 0 !== FC && FC.closest("input, textarea, select")) return;
        const zC = null === FC || void 0 === FC ? void 0 : FC.closest("a, button");
        zC && zC !== RF.current || (CC.preventDefault(), Iz())
      })), (0, aC.d)((() => {
        (0, XF.navigateBackOr)(XF.getGamesPath)
      }));
      const OF = MF.length > 0 || NF.length > 0,
        bF = MF[0],
        xF = jC.asksLeader || !vF.useRejoinLastLobbyButton || 0 === MF.length,
        ZF = zF && null === vF.ownerSocialPreviewWithoutLocation,
        EF = hC.getPlayerName() === (null === CF || void 0 === CF || null === (FC = CF.owner) || void 0 === FC ? void 0 : FC.name),
        QF = hC.playerHasRank("developer") || hC.playerHasRank("admin") && EF ? (0, KF.c)(sC.gameNameWithVariation, !0) : null,
        uF = null !== (zC = null === (gC = vF.badges.find((CC => "event" === CC.type))) || void 0 === gC ? void 0 : gC.event) && void 0 !== zC ? zC : null,
        hF = xF ? MC.q : MC.h,
        TF = az(YC, bF, !xF, DC),
        LF = (0, qC.jsx)(nC.g, {
          tooltipInner: (0, qC.jsx)("div", {
            children: DC("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, qC.jsx)(hF, {
            className: "GameInformationButton",
            padDefaultFocus: xF,
            disabled: jC.requested,
            onClick: () => {
              Iz()
            },
            children: (0, qC.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [xF && !jC.requested && (0, qC.jsxs)(qC.Fragment, {
                children: [(0, qC.jsx)(rC.d, {
                  name: "play"
                }), " "]
              }), (0, Sz.c)(DC, jC, "homePage:quickPlay")]
            })
          })
        });
      (0, JC.useEffect)((() => {
        if (!zF || TC) return;
        let CC = !0;
        const FC = (0, jF.u)(sC.gameNameWithVariation);
        return dF.d.getGame(hC, FC).then((FC => {
          CC && (FC.takenDown ? yF({
            ownGame: FC
          }) : HF(FC))
        })).catch((FC => {
          const zC = null !== (0, dF.i)(FC);
          zC || console.error("Failed to get Custom Game information", FC), CC && (zC ? yF({
            ownGame: null
          }) : (0, XF.replaceWithHomePage)())
        })), dF.d.getFavouriteGames(hC).then((zC => {
          CC && GF((CC => ({
            ...CC,
            isFavourite: zC.includes(FC)
          })))
        })).catch((FC => {
          console.error("Failed to get favourite games", FC), CC && cF(!0)
        })), () => {
          CC = !1
        }
      }), [zF, TC, sC.gameNameWithVariation, HF, hC]), (0, JC.useEffect)((() => {
        null !== gF && Tz(DC, gF.ownGame)
      }), [gF, DC]);
      const sF = !zF && null === IF;

      function Iz(CC) {
        (0, Sz.n)(sC.gameNameWithVariation, null !== CC && void 0 !== CC ? CC : null, "game_page", void 0 !== CC) || gz(CC)
      }

      function gz(CC) {
        (0, Uz.g)();
        const FC = void 0 === CC ? (0, AF.g)() : null;
        XC(null !== FC && void 0 !== FC ? FC : (0, SC.c)(sC.gameNameWithVariation, CC))
      }

      function yz() {
        if (!0 !== aF.current && (aF.current = !0, null !== vF.isFavourite)) {
          const CC = (0, jF.u)(sC.gameNameWithVariation);
          let FC;
          vF.isFavourite ? (FC = -1, dF.d.unfavouriteGame(hC, CC).catch((CC => {
            console.error("Failed to get unfavourite game", CC)
          })).finally((() => {
            aF.current = !1
          }))) : (FC = 1, dF.d.favouriteGame(hC, CC).catch((CC => {
            console.error("Failed to get favourite game", CC)
          })).finally((() => {
            aF.current = !1
          }))), GF((CC => ({
            ...CC,
            isFavourite: !CC.isFavourite
          }))), GF((CC => ({
            ...CC,
            favourites: CC.favourites + FC
          })))
        }
      }(0, JC.useEffect)((() => {
        sF && (0, XF.replaceWithHomePage)()
      }), [sF]), (0, JC.useEffect)((() => {
        if (!1 === vF.canCreateCustomLobbies) return;
        let CC = !0;
        return null !== vF.showWorldsInsteadOfCustomLobbies && !1 === TC && (tF(!0), dF.d.getFavouriteLobbies(hC).then((CC => {
          SF(CC)
        })), dF.d.getOpenCustomLobbies(hC, {
          gameNameWithVariation: vF.showWorldsInsteadOfCustomLobbies ? "classic" : sC.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === WF,
          onlyFavouriteLobbies: "favourite" === WF
        }).then((FC => {
          CC && (0, fC.unstable_batchedUpdates)((() => {
            fF(FC), tF(!1)
          }))
        })).catch((FC => {
          console.error("Failed to get open custom lobbies", FC), CC && tF(!1)
        }))), () => {
          CC = !1
        }
      }), [TC, sC, WF, vF.showWorldsInsteadOfCustomLobbies, vF.canCreateCustomLobbies, hC]);
      const kz = (0, JC.useCallback)((async CC => {
          try {
            if (!UF) return;
            UF.includes(CC) ? (dF.d.unfavouriteLobby(hC, CC), SF(UF.filter((FC => FC !== CC)))) : (dF.d.favouriteLobby(hC, CC).catch((CC => {
              console.error("Failed to favourite lobby", CC)
            })), SF([...UF, CC]))
          } catch (FC) {
            console.error("Failed to like lobby", FC)
          }
        }), [hC, UF]),
        nz = (null === CF || void 0 === CF ? void 0 : CF.schematicId) === (0, jF.u)(eC.gameNameWithVariation) ? CF : null,
        Mz = nz && (0, xC.G)(eC.gameNameWithVariation, (CC => DC(CC)), nz);
      (0, mF.j)(nz && (0, xC.w)(eC.gameNameWithVariation, nz));
      const fz = qF.featureFlags.canUseCustomLobbies && !0 === vF.canCreateCustomLobbies;
      (0, JC.useEffect)((() => {
        fz && (0, lF.j)()
      }), [fz]);
      const Vz = (0, qC.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, qC.jsx)(dC, {
          gameNameWithVariation: sC.gameNameWithVariation
        })
      });
      return (0, qC.jsx)(qC.Fragment, {
        children: (0, qC.jsxs)("article", {
          className: iC()("GameInformation", {
            GameInformationFadeIn: pF,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (yC = vF.countdownInformation) || void 0 === yC ? void 0 : yC.type)
          }),
          children: [Mz && (0, qC.jsx)(PC.d, {
            meta: Mz
          }), (0, qC.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, qC.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, qC.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, qC.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, qC.jsx)("div", {
                  className: iC()("GameInformationTopBackgroundImage", kC.j),
                  style: (0, kC.h)(nF),
                  children: (0, qC.jsx)(kC.d, {
                    image: nF
                  })
                })]
              }), (0, qC.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, qC.jsx)(vz.e, {}), (0, qC.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, qC.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, qC.jsxs)("div", {
                      className: iC()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: ZF
                      }),
                      children: [vF.badges.map((CC => (0, qC.jsx)(IC.d, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${CC.type}`,
                        children: (0, qC.jsx)(OC.d, {
                          badge: CC
                        })
                      }, CC.type))), zF && (0, qC.jsx)(IC.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, qC.jsx)(RC.d, {
                          text: (0, wC.pb)({
                            type: "playerCrafted"
                          })
                        })
                      }), vF.category && (0, qC.jsx)(IC.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, qC.jsx)(RC.d, {
                          text: [{
                            str: (0, wC.qb)(vF.category).toUpperCase()
                          }]
                        })
                      }), null !== vF.ccu && (0, qC.jsxs)(IC.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, qC.jsx)(rC.d, {
                          name: "user"
                        }), (0, wz.J)(vF.ccu), " online"]
                      }), null !== vF.ownerSocialPreviewWithoutLocation && (0, qC.jsxs)(IC.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, qC.jsx)("span", {
                          children: "Made by"
                        }), (0, qC.jsx)(eF.g, {
                          playerSocialPreview: {
                            ...vF.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0,
                          fullEffect: !0
                        })]
                      }), ZF && (0, qC.jsxs)(IC.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, qC.jsx)("span", {
                          children: "Made by"
                        }), (0, qC.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== vF.favourites && (null !== vF.isFavourite || zF && !wF) && (0, qC.jsx)(MC.G, {
                        onClick: () => {
                          yz()
                        },
                        isLiked: null !== (vC = vF.isFavourite) && void 0 !== vC && vC,
                        disabled: null === vF.isFavourite,
                        className: iC()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === vF.isFavourite
                        })
                      }, null === vF.isFavourite ? "pending" : "known"), zF && !ZF && qF.featureFlags.useSocialFeatures && !EF && (0, qC.jsx)(iz.b, {
                        targetType: "customGame",
                        targetId: (0, jF.u)(sC.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), QF && (zF || (0, Fz.h)(QF)) && (0, qC.jsxs)(MC.q, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          XC((0, YF.p)(QF))
                        },
                        children: [(0, qC.jsx)(rC.d, {
                          name: "star-christmas"
                        }), " ", DC("studio:viewInStudio")]
                      }), zF && hC.playerHasRank("developer") && (0, qC.jsxs)(MC.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, cz.e)({
                            schematicId: (0, jF.u)(sC.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, qC.jsx)(rC.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), zF && hC.playerHasRank("developer") && (0, qC.jsxs)(MC.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          PF.NotificationProvider.showCustomPopup({
                            body: () => (0, qC.jsx)(Gz, {
                              schematicId: (0, jF.u)(sC.gameNameWithVariation),
                              gameName: vF.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, qC.jsx)(rC.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (NC = vF.countdownInformation) || void 0 === NC ? void 0 : NC.type) && (0, qC.jsxs)(IC.d, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, qC.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, qC.jsx)(HC.d, {
                            toTime: vF.countdownInformation.countdownToTime
                          })]
                        }), (0, qC.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: vF.countdownInformation.previewText
                        })]
                      })]
                    }, ZF ? "pending" : "shown"), (0, qC.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, qC.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, qC.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [vF.title, " ", vF.variationTitle && (null === (UC = zz.e[sC.gameNameWithVariation]) || void 0 === UC ? void 0 : UC.variationThumbnailUseBigRatio) && (0, qC.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: vF.variationTitle
                          })]
                        })
                      }), vF.listedVariations && vF.listedVariations.length > 1 && (0, qC.jsx)("div", {
                        className: iC()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (ZC = zz.e[sC.gameNameWithVariation]) || void 0 === ZC ? void 0 : ZC.variationThumbnailUseBigRatio
                        }),
                        children: vF.listedVariations.map((CC => {
                          var FC, zC;
                          return (0, qC.jsxs)(Xz, {
                            variation: CC,
                            isSelected: sC.gameNameWithVariation === CC,
                            children: [null !== uC && (0, qC.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, qC.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, qC.jsx)(rC.d, {
                                  name: "user"
                                }), " ", (0, wz.J)(null !== (FC = uC[CC]) && void 0 !== FC ? FC : 0)]
                              })
                            }), (0, qC.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: DC(null !== (zC = zz.e[CC].variationTitle) && void 0 !== zC ? zC : zz.e[CC].title)
                            }), (0, qC.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, pC.filterBadges)(zz.e[CC].badges).map((CC => (0, qC.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + CC.type,
                                children: (0, qC.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, qC.jsx)(OC.d, {
                                    badge: CC
                                  })
                                })
                              }, CC.type)))
                            })]
                          }, CC)
                        }))
                      })]
                    }), vF.description && (0, qC.jsx)("p", {
                      className: "GameInformationDescription",
                      children: vF.description
                    })]
                  }), !zF && (0, qC.jsx)(DF, {
                    gameNameWithVariation: sC.gameNameWithVariation
                  }), (0, qC.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, qC.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!xF && (0, qC.jsx)(nC.g, {
                        tooltipInner: (0, qC.jsx)("div", {
                          children: DC("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, qC.jsx)(MC.q, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            Iz(bF)
                          },
                          children: (0, qC.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, qC.jsx)(rC.d, {
                              name: "play"
                            }), " ", DC("homePage:rejoinLobbyNumber", {
                              number: bF
                            })]
                          })
                        })
                      }), xF && LF]
                    }), (0, qC.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!xF && LF, (0, qC.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, qC.jsx)(rC.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, qC.jsx)(tC.e, {
                          className: "JoinLobbyInput",
                          placeholderText: DC("homePage:lobbyName"),
                          maxLength: wz.H,
                          domRef: oC,
                          onValueChange: CC => {
                            CC = (0, wz.hb)(CC), AC(CC)
                          },
                          onEnter: () => {
                            Iz(TF.target)
                          }
                        }), (0, qC.jsx)(MC.h, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            Iz(TF.target)
                          },
                          children: (0, qC.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, qC.jsx)("span", {
                              children: TF.label
                            }), null !== TF.reserveLabel && (0, qC.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: TF.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, qC.jsxs)("section", {
                      className: iC()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !OF
                      }),
                      children: [(0, qC.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, qC.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, qC.jsx)(rC.d, {
                            name: "clock-rotate-left"
                          }), OF && (0, qC.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: DC("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, qC.jsx)(tz.c, {
                        lobbyGroups: [MF, NF],
                        onLobbyClick: CC => {
                          Iz(CC)
                        },
                        keyPrefix: sC.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== uF && (0, qC.jsx)(bC.c, {
                eventName: uF,
                children: qz && !zF && (0, qC.jsx)(JC.Suspense, {
                  fallback: null,
                  children: (0, qC.jsx)(qz, {
                    gameNameWithVariation: sC.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), vF.description && (0, qC.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: vF.description
              }), qz && null === uF && !zF && (0, qC.jsx)(JC.Suspense, {
                fallback: null,
                children: (0, qC.jsx)(qz, {
                  gameNameWithVariation: sC.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), fz && (0, qC.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, qC.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, qC.jsxs)("div", {
                  className: iC()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === vF.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === vF.showWorldsInsteadOfCustomLobbies && (0, qC.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, qC.jsx)(rC.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, qC.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, qC.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), DC("game:worlds")]
                    })]
                  }), !1 === vF.showWorldsInsteadOfCustomLobbies && (0, qC.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, qC.jsx)(rC.d, {
                      name: "joystick"
                    }), (0, qC.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, qC.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), DC("homePage:customLobbies")]
                    })]
                  }), (0, qC.jsx)(MC.bb, {
                    onClick: () => {
                      VF("explore")
                    },
                    active: "explore" === WF,
                    children: DC("general:explore")
                  }), (0, qC.jsx)(MC.bb, {
                    onClick: () => {
                      VF("favourite")
                    },
                    active: "favourite" === WF,
                    children: DC("homePage:favouriteLobbies")
                  }), (0, qC.jsx)(MC.bb, {
                    onClick: () => {
                      VF("owned")
                    },
                    active: "owned" === WF,
                    children: DC("homePage:ownedLobbies")
                  })]
                }), (0, qC.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, qC.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, qC.jsx)(pz.e, {
                      label: "Create",
                      gameNameWithVariation: sC.gameNameWithVariation,
                      onClick: () => {
                        (0, lF.f)(sC.gameNameWithVariation)
                      }
                    }), !0 === iF && (0, qC.jsx)(pz.j, {}), !1 === iF && (0, qC.jsx)(Nz, {
                      customLobbies: JF,
                      favouriteLobbies: UF,
                      toggleLikeLobby: kz,
                      showReport: qF.featureFlags.useSocialFeatures && "owned" !== WF
                    })]
                  }), Vz]
                })]
              })
            })]
          }), !fz && Vz]
        })
      })
    }

    function Xz(CC) {
      let {
        variation: FC,
        isSelected: zC,
        children: wC
      } = CC;
      const GC = zz.e[FC],
        pC = (0, gC.o)(FC, (0, gC.p)(GC)),
        nC = (0, cC.e)(pC),
        MC = (0, yC.e)([(0, gC.k)(FC, (0, gC.e)(GC))]);
      return (0, qC.jsxs)(IC.d, {
        as: XF.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, xC.w)(FC),
        replace: !0,
        className: iC()("GameInformationVariation", kC.j, {
          SelectedGameInformationVariation: zC
        }),
        onClick: CC => {
          if (!(0, LF.d)(CC)) return;
          const zC = (0, UC.m)(FC);
          vC.k.setItem(zC, FC)
        },
        onMouseEnter: MC.start,
        onMouseLeave: MC.cancel,
        onFocus: MC.start,
        onBlur: MC.cancel,
        style: null !== nC.src ? {
          "--variation-art": `url(${nC.src})`
        } : void 0,
        children: [(0, qC.jsx)(kC.d, {
          image: nC
        }), wC]
      })
    }
  },
  11110: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => GC
    });
    var IC = zC(8744);
    const wC = "#35436e",
      cC = 3,
      gC = "#35436e",
      yC = 4.5;

    function kC(CC) {
      return vC(CC, wC, cC)
    }

    function GC(CC) {
      return vC(CC, gC, yC)
    }

    function vC(CC, FC, zC) {
      const wC = pC((0, IC.c)(FC)),
        cC = CC => {
          return FC = pC(CC), IC = wC, (Math.max(FC, IC) + .05) / (Math.min(FC, IC) + .05) >= zC;
          var FC, IC
        },
        gC = (0, IC.c)(CC);
      if (cC(gC)) return CC;
      for (let yC = 5; yC < 100; yC += 5) {
        const CC = (0, IC.c)((0, IC.d)(gC.map((CC => CC + (255 - CC) * yC / 100))));
        if (cC(CC)) return (0, IC.d)(CC)
      }
      return "#ffffff"
    }

    function pC(CC) {
      const [FC, zC, IC] = CC.map((CC => {
        const FC = CC / 255;
        return FC <= .03928 ? FC / 12.92 : ((FC + .055) / 1.055) ** 2.4
      }));
      return .2126 * FC + .7152 * zC + .0722 * IC
    }
  },
  10533: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => UC
    });
    var IC = zC(81),
      wC = zC(1992),
      cC = zC(2052),
      gC = zC(3209),
      yC = zC(1473),
      kC = zC(2009),
      GC = zC(1889),
      vC = zC(1918),
      pC = zC(1420),
      nC = zC.n(pC),
      MC = zC(10522),
      NC = zC(1449);

    function iC(CC) {
      let {
        info: FC,
        className: zC
      } = CC;
      const {
        statusText: IC,
        rowText: wC
      } = (0, MC.f)();
      return (0, NC.jsxs)("div", {
        className: nC()("GameApprovalInfoDetails", zC),
        children: [(0, NC.jsxs)("div", {
          className: nC()("GameApprovalInfoSummary", FC.overallPassed ? "Passed" : "Failed"),
          children: [(0, NC.jsx)(vC.d, {
            name: FC.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, NC.jsx)("span", {
            children: IC(FC.status)
          })]
        }), FC.rows.length > 0 && (0, NC.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: FC.rows.map((CC => {
            const {
              label: FC,
              value: zC
            } = wC(CC);
            return (0, NC.jsxs)("div", {
              className: nC()("GameApprovalInfoRow", CC.passed ? "Passed" : "Failed"),
              children: [(0, NC.jsx)(vC.d, {
                name: CC.passed ? "check" : "xmark"
              }), (0, NC.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, NC.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: FC
                }), null !== zC && (0, NC.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: zC
                })]
              })]
            }, CC.kind)
          }))
        })]
      })
    }
    var tC = zC(1598),
      JC = zC(1874),
      fC = zC(1692);

    function UC(CC) {
      JC.NotificationProvider.showCustomPopup({
        body: () => (0, NC.jsx)(SC, {
          ...CC
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function SC(CC) {
      let {
        schematicId: FC,
        canOverride: zC,
        onApprovalChanged: pC
      } = CC;
      const {
        t: nC
      } = (0, tC.D)(), {
        userContext: MC
      } = (0, yC.d)(), JC = (0, gC.c)(), [UC, SC] = (0, IC.useState)(null), [PC, WC] = (0, IC.useState)(null), [VC, aC] = (0, IC.useState)(!1), HC = (0, IC.useCallback)((() => {
        WC(null), cC.d.getGameApprovalInfo(MC, FC).then((CC => {
          JC.current && SC(CC)
        })).catch((CC => {
          console.error("Failed to get game approval info", CC), JC.current && WC(nC("studio:approvalLoadFailed"))
        }))
      }), [MC, FC, JC, nC]);
      (0, IC.useEffect)((() => {
        HC()
      }), [HC]);
      const RC = CC => {
        VC || (aC(!0), cC.d.setGameApproval(MC, FC, CC).then((() => {
          null === pC || void 0 === pC || pC(), JC.current && HC()
        })).catch((CC => {
          console.error("Failed to set game approval", CC)
        })).finally((() => {
          JC.current && aC(!1)
        })))
      };
      return (0, NC.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, NC.jsx)(fC.c, {
          role: "heading",
          "aria-level": 1,
          children: nC("studio:approvalTitle")
        }), !UC && !PC && (0, NC.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, NC.jsx)(kC.b, {})
        }), PC && (0, NC.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: PC
        }), UC && (0, NC.jsxs)(NC.Fragment, {
          children: [(0, NC.jsx)(iC, {
            info: UC
          }), zC && (0, NC.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== UC.manualOverride && (0, NC.jsx)(GC.g, {
              tooltipInner: (0, NC.jsx)("div", {
                children: nC("studio:approvalApproveTooltip")
              }),
              children: (0, NC.jsxs)(wC.q, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  RC(!0)
                },
                disabled: VC,
                children: [(0, NC.jsx)(vC.d, {
                  name: "check"
                }), " ", nC("studio:approvalApprove")]
              })
            }), !1 !== UC.manualOverride && (0, NC.jsx)(GC.g, {
              tooltipInner: (0, NC.jsx)("div", {
                children: nC("studio:approvalDenyTooltip")
              }),
              children: (0, NC.jsxs)(wC.V, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  RC(!1)
                },
                disabled: VC,
                children: [(0, NC.jsx)(vC.d, {
                  name: "xmark"
                }), " ", nC("studio:approvalDeny")]
              })
            }), null !== UC.manualOverride && (0, NC.jsx)(GC.g, {
              tooltipInner: (0, NC.jsx)("div", {
                children: nC("studio:approvalClearOverrideTooltip")
              }),
              children: (0, NC.jsxs)(wC.h, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  RC(null)
                },
                disabled: VC,
                children: [(0, NC.jsx)(vC.d, {
                  name: "arrows-rotate"
                }), " ", nC("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  10522: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => yC,
      f: () => gC
    });
    var IC = zC(169),
      wC = zC(1598);
    const cC = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function gC() {
      const {
        t: CC,
        selectedLanguage: FC
      } = (0, wC.D)();
      return {
        statusText: FC => CC(cC[FC]),
        rowText: zC => {
          const cC = (CC, zC) => (0, IC.Y)((0, wC.q)(FC.code, CC), 0, zC),
            gC = (FC, zC) => null === zC ? FC : CC("studio:approvalWithMinDays", {
              value: FC,
              days: zC
            }),
            yC = FC => {
              let {
                state: zC,
                sinceMs: wC,
                minDays: yC
              } = FC;
              switch (zC) {
                case "none":
                  return CC("studio:approvalNoBanOrMute");
                case "ended":
                  return gC(cC("studio:approvalSinceUnbannedLabel", wC), yC);
                case "running":
                  return gC(CC("studio:approvalBannedOrMutedNow", {
                    time: (0, IC.bb)(-wC)
                  }), yC);
                case "permanent":
                  return CC("studio:approvalPermanentlyBannedOrMuted")
              }
            };
          switch (zC.kind) {
            case "ownerAccountAge": {
              const FC = zC.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: CC("studio:approvalAccountAgeLabel"),
                value: gC(CC(FC, {
                  age: cC(FC, zC.accountAgeMs)
                }), zC.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: CC("studio:approvalSinceUnbannedLabel"), value: yC(zC)
              };
            case "reportHold": {
              const {
                detail: FC
              } = zC;
              if (null === FC) return {
                label: CC("studio:approvalUnderInvestigation"),
                value: null
              };
              const IC = FC.weightedReporters.toFixed(1),
                wC = FC.threshold.toFixed(1),
                gC = CC("studio:approvalReportHoldLabel", {
                  hours: FC.windowHours
                });
              if (null === FC.heldUntil) return {
                label: gC,
                value: CC("studio:approvalReportHoldValue", {
                  weightedReporters: IC,
                  threshold: wC
                })
              };
              const yC = "studio:approvalReportHoldValueHeld";
              return {
                label: gC,
                value: CC(yC, {
                  weightedReporters: IC,
                  threshold: wC,
                  time: cC(yC, FC.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function yC(CC) {
      return null === CC.manualOverride && CC.rows.some((CC => "reportHold" === CC.kind && !CC.passed))
    }
  },
  14045: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => tC,
      f: () => JC
    });
    var IC = zC(453),
      wC = zC(990),
      cC = zC(162),
      gC = zC(1398),
      yC = zC(810),
      kC = zC(2744),
      GC = zC(3322),
      vC = zC(2052),
      pC = zC(1874),
      nC = zC(1479),
      MC = zC(14036),
      NC = zC(2068),
      iC = zC(2099);

    function tC(CC, FC) {
      const zC = !0 === FC.debugResult.gameRefused,
        cC = zC || FC.code === IC.l.REQUEST_TO_MATCHMAKING ? (0, MC.l)(FC.message) : null;
      if (null !== cC) return aC(CC, CC((0, MC.q)(cC)), CC(MC.n[cC])), !0;
      if (zC) return VC(CC).then((zC => {
        aC(CC, zC, FC.message)
      })), !0;
      const {
        joinFailure: gC
      } = FC.debugResult, yC = "refused" === (null === gC || void 0 === gC ? void 0 : gC.at) ? gC.code : null;
      return yC === wC.d.reviewLobbyEmpty.code ? (aC(CC, CC("general:cantJoinThisGame"), wC.d.reviewLobbyEmpty.text), !0) : yC === wC.d.schematicNotPublished.code ? (fC(CC, FC.message), !0) : (yC === wC.d.schematicBanned.code || yC === wC.d.customGameTakenDown.code) && (WC(SC()).then((FC => {
        JC(CC, FC)
      })), !0)
    }

    function JC(CC, FC) {
      !0 !== (null === FC || void 0 === FC ? void 0 : FC.takenDown) ? aC(CC, CC("general:cantJoinThisGame"), wC.d.customGameTakenDown.text) : PC(CC, "lock", CC("studio:gameTakenDownTitle", {
        game: FC.name
      }), CC("studio:viewInStudio"), FC.schematicId)
    }
    async function fC(CC, FC) {
      const zC = SC(),
        IC = await WC(zC);
      null !== IC && !IC.gamePublished && await UC(IC) ? await PC(CC, "rocket-launch", CC("studio:gameNotPublishedTitle", {
        game: IC.name
      }), CC("studio:publishInStudio"), zC) : aC(CC, CC("general:cantJoinThisGame"), FC)
    }
    async function UC(CC) {
      const FC = await nC.userContextManager.getCurrentUserContext();
      return !FC.playerHasRank("developer") || FC.getPlayerName() === CC.owner.name
    }

    function SC() {
      return (0, cC.u)(kC.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function PC(CC, FC, zC, IC, wC) {
      !0 === await pC.NotificationProvider.showPromptPopup({
        icon: FC,
        title: zC,
        confirmText: IC,
        cancelText: CC("general:cancel")
      }).getResult() && (0, NC.navigatePreserveSearch)((0, iC.p)((0, gC.b)(wC), "manage"))
    }
    async function WC(CC) {
      try {
        return await vC.d.getGame(await nC.userContextManager.getCurrentUserContext(), CC, !0)
      } catch (FC) {
        return (0, vC.e)(FC) || console.error(`Failed to get game ${CC}`, FC), null
      }
    }
    async function VC(CC) {
      const {
        gameNameWithVariation: FC,
        lobbyName: zC,
        shownLobbyName: IC
      } = kC.gameBridge.latest("connectedGame"), wC = "classic" === FC && (0, yC.w)(zC) ? IC : await (0, GC.e)(CC, FC, zC);
      return "" !== wC ? CC("general:cantJoinGame", {
        game: wC
      }) : CC("general:cantJoinThisGame")
    }

    function aC(CC, FC, zC) {
      pC.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: FC,
        subtitle: zC,
        confirmText: CC("general:ok"),
        cancelText: ""
      })
    }
  },
  8744: (CC, FC, zC) => {
    function IC(CC) {
      return `#${[0,1,2].map((FC=>Math.round(Math.min(255,Math.max(0,CC[FC]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function wC(CC) {
      return [parseInt(CC.slice(1, 3), 16), parseInt(CC.slice(3, 5), 16), parseInt(CC.slice(5, 7), 16)]
    }
    zC.d(FC, {
      c: () => wC,
      d: () => IC
    })
  },
  14036: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      e: () => kC,
      f: () => gC,
      i: () => vC,
      l: () => pC,
      n: () => MC,
      q: () => nC
    });
    var IC = zC(990),
      wC = zC(8861);

    function cC(CC) {
      return gC(CC) === IC.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function gC(CC) {
      return "object" === typeof CC && null !== CC ? CC.code : void 0
    }
    const yC = new Set([IC.d.failedConnectionArgs.code, IC.d.failedConnectionArgs2.code, IC.d.failedConnectionArgs4.code, IC.d.failedConnectionArgs5.code]);

    function kC(CC) {
      return "refused" === (null === CC || void 0 === CC ? void 0 : CC.at) && yC.has(CC.code)
    }
    let GC = 0;

    function vC() {
      return GC++, 1 === GC ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function pC(CC) {
      var FC;
      return null !== (FC = Object.keys(wC.b).find((FC => wC.b[FC] === CC))) && void 0 !== FC ? FC : null
    }

    function nC(CC) {
      return "notWhitelisted" === CC ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const MC = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  14256: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    let IC = null,
      wC = null;

    function cC() {
      return IC ??= Promise.all([zC.e(315), zC.e(1)]).then((() => zC(45243))).then((CC => (wC = CC, CC)), (CC => {
        throw IC = null, CC
      })), IC
    }
  },
  14303: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      d: () => IC
    });
    const IC = "skyblockSkills",
      wC = "skills_test_gym"
  },
  8861: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => wC,
      d: () => pC,
      h: () => nC,
      i: () => tC,
      j: () => kC,
      k: () => IC,
      m: () => MC,
      n: () => NC,
      o: () => iC,
      s: () => cC,
      t: () => yC,
      v: () => GC
    });
    const IC = ["public", "unlisted", "private"],
      wC = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      cC = 20,
      gC = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yC = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      kC = ["default", "customSchematic"],
      GC = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      vC = ["survival", "peaceful", "creative"],
      pC = ["default", "flat", "twoDimensions", "skyGrid"],
      nC = ["dayNight", "fallDamage", "survivalGuns"],
      MC = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function NC(CC) {
      return vC.includes(CC)
    }

    function iC(CC) {
      return pC.includes(CC)
    }
    const tC = ["global", "perLobby", "none"]
  },
  14265: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  14273: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  14282: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  10354: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10356: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10365: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  14291: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  14298: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);