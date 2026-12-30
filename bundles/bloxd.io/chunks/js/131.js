export const id = 131;
export const ids = [131, 151];
export const modules = {
  14056: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => WD
    });
    var cD = aD(1583),
      mD = aD(1394),
      kD = aD(1399),
      TD = aD.n(kD),
      vD = aD(70),
      nD = aD(2062),
      sD = aD(5801),
      ID = aD(1522),
      uD = aD(3407),
      yD = aD(2025),
      SD = aD(3401),
      CD = aD(5418),
      FD = aD(5867),
      jD = aD(1454),
      VD = aD(1435);
    const eD = 15e3,
      bD = 2500;

    function WD(DD) {
      var ED;
      let {
        eventName: aD,
        inPlace: kD = !1,
        children: WD
      } = DD;
      const {
        t: MD
      } = (0, ID.H)(), AD = mD.g[aD], [PD, ND] = (0, vD.useState)((() => Date.now() >= AD.endsAt.getTime())), [GD, tD] = (0, vD.useState)("overall"), KD = function(DD, ED) {
        const {
          userContext: aD,
          isUserContextUpdating: cD
        } = (0, jD.d)(), mD = `${DD}:${ED}`, [kD, TD] = (0, vD.useState)({
          requestKey: mD,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, vD.useEffect)((() => {
          if (cD) return;
          let kD, vD = !1;
          const sD = async () => {
            if ("visible" === document.visibilityState) try {
              const cD = await nD.b.getGameEventLeaderboard(aD, {
                event: DD,
                scope: ED
              });
              vD || TD({
                requestKey: mD,
                leaderboard: {
                  status: "loaded",
                  leaderboard: cD
                }
              })
            } catch {
              vD || TD((DD => DD.requestKey === mD && "loaded" === DD.leaderboard.status ? DD : {
                requestKey: mD,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            vD || (kD = setTimeout(sD, eD))
          };
          return sD(), () => {
            vD = !0, clearTimeout(kD)
          }
        }), [DD, ED, mD, aD, cD]), kD.requestKey === mD ? kD.leaderboard : {
          status: "loading"
        }
      }(aD, GD), HD = function(DD) {
        const ED = (0, vD.useRef)(null),
          aD = (0, vD.useRef)(0),
          cD = (0, vD.useRef)(),
          [mD, kD] = (0, vD.useState)({});
        return (0, vD.useEffect)((() => {
          const mD = null === DD || void 0 === DD ? void 0 : DD.entries;
          if (!mD) return;
          const TD = new Map(mD.map((DD => [DD.player.name, DD.value]))),
            vD = ED.current;
          if (ED.current = TD, null === vD) return;
          const nD = {};
          for (const [DD, ED] of TD) {
            const cD = vD.get(DD);
            void 0 !== cD && ED > cD && (nD[DD] = {
              amount: ED - cD,
              key: aD.current++
            })
          }
          0 !== Object.keys(nD).length && (kD(nD), clearTimeout(cD.current), cD.current = setTimeout((() => {
            kD({})
          }), bD))
        }), [DD]), (0, vD.useEffect)((() => () => {
          clearTimeout(cD.current)
        }), []), mD
      }("loaded" === KD.status ? KD.leaderboard : null), QD = function(DD) {
        const [ED, aD] = (0, vD.useState)(null), cD = "loaded" === DD.status ? DD.leaderboard.goalProgress : void 0;
        return (0, vD.useEffect)((() => {
          cD && aD(cD)
        }), [cD]), ED
      }(KD), rD = uD.h[`profileEffect_${AD.prizePack}`], qD = rD ? null : (0, sD.e)(AD.prizePack);
      if (PD) return null;
      const BD = "loaded" === KD.status ? KD.leaderboard : null,
        JD = null !== (ED = null === BD || void 0 === BD ? void 0 : BD.entries) && void 0 !== ED ? ED : null,
        RD = null !== BD && void 0 !== BD && BD.own && null !== JD && !JD.some((DD => DD.isOwn)) ? BD.own : null;
      return (0, VD.jsx)("section", {
        className: TD()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: kD
        }),
        children: (0, VD.jsxs)(cD.c, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, VD.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, VD.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, VD.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, VD.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), MD("gameEvents:live")]
              }), (0, VD.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [MD("gameEvents:endsIn"), (0, VD.jsx)(CD.c, {
                  toTime: AD.endsAt,
                  onReachEndOfCountdown: () => {
                    ND(!0)
                  }
                })]
              })]
            }), (0, VD.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: MD(AD.titleKey)
            }), AD.descriptionKey && (0, VD.jsx)("p", {
              className: "GameEventPanelDescription",
              children: MD(AD.descriptionKey)
            }), (0, VD.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, VD.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(rD || qD) && (0, VD.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [rD && (0, VD.jsx)(rD, {}), qD && (0, VD.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: qD,
                    alt: ""
                  })]
                }), (0, VD.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, VD.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: MD("gameEvents:prize")
                  }), (0, VD.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: MD(AD.prizeNameKey)
                  })]
                })]
              }), (0, VD.jsx)(wD, {
                event: AD,
                progress: QD
              })]
            })]
          }), (0, VD.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, VD.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, VD.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: MD(AD.leaderboard.titleKey)
              }), (0, VD.jsx)(FD.c, {
                ariaLabel: MD("gameEvents:leaderboardScope"),
                options: mD.e.map((DD => ({
                  value: DD,
                  label: MD(`gameEvents:${DD}Scope`)
                }))),
                value: GD,
                onChange: tD
              })]
            }), "loading" === KD.status && (0, VD.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, VD.jsx)(yD.c, {})
            }), ("unavailable" === KD.status || "loaded" === KD.status && null === JD) && (0, VD.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: MD("gameEvents:leaderboardUnavailable")
            }), null !== JD && 0 === JD.length && (0, VD.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: MD("friends" === GD ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== JD && JD.length > 0 && (0, VD.jsx)("ol", {
              className: "GameEventPanelRows",
              children: JD.map((DD => {
                const ED = HD[DD.player.name];
                return (0, VD.jsxs)("li", {
                  className: TD()("GameEventPanelRow", {
                    GameEventPanelRowOwn: DD.isOwn,
                    GameEventPanelRowTop: DD.rank <= 3
                  }),
                  children: [(0, VD.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", DD.rank]
                  }), (0, VD.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, VD.jsx)(SD.c, {
                      playerSocialPreview: {
                        ...DD.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== ED && (0, VD.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", ED.amount.toLocaleString()]
                  }, ED.key), (0, VD.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: DD.value.toLocaleString()
                  })]
                }, DD.player.name)
              }))
            }), RD && (0, VD.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, VD.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", RD.rank.toLocaleString()]
              }), (0, VD.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: MD("gameEvents:yourPlace")
              }), (0, VD.jsx)("span", {
                className: "GameEventPanelScore",
                children: RD.value.toLocaleString()
              })]
            })]
          }), WD]
        })
      })
    }

    function wD(DD) {
      let {
        event: ED,
        progress: aD
      } = DD;
      const {
        t: cD
      } = (0, ID.H)(), mD = null !== aD && ED.prizeGoals.some(((DD, ED) => aD[ED] >= DD.target));
      let kD = 1 === ED.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return mD && (kD = "gameEvents:prizeEarned"), (0, VD.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, VD.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: cD(kD)
        }), (0, VD.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: ED.prizeGoals.map(((DD, ED) => {
            const mD = null === aD ? null : Math.min(aD[ED], DD.target);
            return (0, VD.jsxs)(vD.Fragment, {
              children: [ED > 0 && (0, VD.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: cD("gameEvents:goalsOr")
              }), (0, VD.jsxs)("div", {
                className: TD()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: mD === DD.target
                }),
                children: [(0, VD.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: cD(DD.labelKey)
                }), (0, VD.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, VD.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== mD && void 0 !== mD ? mD : 0) / DD.target * 100 + "%"
                    }
                  }), null !== mD && (0, VD.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [mD.toLocaleString(), " / ", DD.target.toLocaleString()]
                  })]
                })]
              })]
            }, DD.board)
          }))
        })]
      })
    }
  },
  14054: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => Ga
    });
    var cD = aD(1583),
      mD = aD(442),
      kD = aD(6015),
      TD = aD(5988),
      vD = aD(6037),
      nD = aD(7240),
      sD = aD(1522),
      ID = aD(44),
      uD = aD(2478),
      yD = aD(1883),
      SD = aD(2012),
      CD = aD(1399),
      FD = aD.n(CD),
      jD = aD(2361),
      VD = aD(70),
      eD = aD(85),
      bD = aD(3274),
      WD = aD(120),
      wD = aD(2203),
      MD = aD(1454),
      AD = aD(6790),
      PD = aD(7739),
      ND = aD(5418),
      GD = aD(2729),
      tD = aD(7216),
      KD = aD(14056),
      HD = aD(2116),
      QD = aD(2176),
      rD = aD(1380),
      qD = aD(1178),
      BD = aD(1283),
      JD = aD(7207),
      RD = aD(1435);

    function XD(DD) {
      let {
        gameNameWithVariation: ED
      } = DD;
      const aD = (0, HD.F)(ED),
        [cD, mD] = (0, VD.useState)(null);
      if ((0, VD.useEffect)((() => {
          if (!aD) return;
          let DD = !0;
          return Promise.all([(0, QD.m)(aD), (0, qD.d)()]).then((ED => {
            let [aD] = ED;
            DD && mD(aD)
          })).catch((DD => {
            console.error(`Failed to load the page copy for ${aD.name}`, DD)
          })), () => {
            DD = !1
          }
        }), [aD]), !aD || !cD || cD.name !== aD.name) return null;
      const kD = (0, QD.i)(cD),
        TD = new Set((0, rD.c)((0, BD.i)()).map((DD => (0, HD.w)(DD)))),
        vD = cD.similarGames.filter((DD => TD.has((0, HD.w)(DD))));
      return (0, RD.jsx)("div", {
        className: "GamePageContent",
        children: (0, RD.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, RD.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, RD.jsx)("h2", {
              children: kD.whatIs
            }), cD.whatIs.map((DD => (0, RD.jsx)("p", {
              children: DD
            }, DD)))]
          }), (0, RD.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, RD.jsx)("h2", {
              children: kD.howToPlay
            }), cD.howToPlay.map((DD => (0, RD.jsx)("p", {
              children: DD
            }, DD)))]
          }), (0, RD.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, RD.jsx)("h2", {
              children: kD.features
            }), (0, RD.jsx)("ul", {
              children: cD.features.map((DD => (0, RD.jsx)("li", {
                children: DD
              }, DD)))
            })]
          }), (0, RD.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, RD.jsx)("h2", {
              children: kD.tips
            }), (0, RD.jsx)("ul", {
              children: cD.tips.map((DD => (0, RD.jsx)("li", {
                children: DD
              }, DD)))
            })]
          }), (0, RD.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, RD.jsx)("h2", {
              children: kD.faq
            }), cD.faq.map((DD => {
              let {
                question: ED,
                answer: aD
              } = DD;
              return (0, RD.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, RD.jsx)("h3", {
                  children: ED
                }), (0, RD.jsx)("p", {
                  children: aD
                })]
              }, ED)
            }))]
          }), vD.length > 0 && (0, RD.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, RD.jsx)("h2", {
              children: kD.similarGames
            }), (0, RD.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: vD.map((DD => (0, RD.jsx)("li", {
                children: (0, RD.jsx)(JD.e, {
                  source: {
                    type: "game",
                    gameNameWithVariation: DD
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, DD)))
            })]
          })]
        })
      })
    }
    const oD = 3,
      LD = [{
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
      xD = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function iD() {
      const DD = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LD].sort(((DD, ED) => DD.mmr - ED.mmr)),
        ED = [];
      for (let kD = 0; kD < DD.length; kD++) {
        var aD, cD, mD;
        const TD = null !== (aD = DD[kD].divisions) && void 0 !== aD ? aD : 1,
          vD = DD[kD].mmr,
          nD = null !== (cD = null === (mD = DD[kD + 1]) || void 0 === mD ? void 0 : mD.mmr) && void 0 !== cD ? cD : 1 / 0;
        for (let aD = 0; aD < TD; aD++) ED.push({
          name: 1 === TD ? DD[kD].name : `${DD[kD].name} ${xD[aD]}`,
          shorthand: 1 === TD ? "" : xD[aD],
          color: DD[kD].color,
          icon: DD[kD].icon,
          min: 1 === TD ? vD : Math.round(vD + (nD - vD) * aD / TD),
          max: 1 === TD ? nD : Math.round(vD + (nD - vD) * (aD + 1) / TD)
        })
      }
      return ED
    }

    function zD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iD();
      const ED = [];
      for (const aD of DD) {
        const DD = "" === aD.shorthand ? aD.name : aD.name.slice(0, -(aD.shorthand.length + 1)),
          cD = ED[ED.length - 1];
        (null === cD || void 0 === cD ? void 0 : cD.name) === DD ? cD.tiers.push(aD) : ED.push({
          name: DD,
          tiers: [aD]
        })
      }
      return ED.map((DD => {
        let {
          name: ED,
          tiers: aD
        } = DD;
        const {
          color: cD,
          icon: mD,
          min: kD
        } = aD[0];
        return {
          name: ED,
          color: cD,
          icon: mD,
          min: kD,
          max: aD[aD.length - 1].max,
          divisions: aD.length > 1 ? aD : []
        }
      }))
    }
    var fD = aD(148);
    iD();
    const lD = "bedwars",
      hD = ["4v4", "1v1"];
    var YD = aD(1530),
      UD = aD(1456);
    var pD = aD(1911),
      gD = aD(10894),
      ZD = aD(14060),
      OD = aD(8025),
      dD = aD(8046),
      DE = aD(8052),
      EE = aD(14063),
      aE = aD(14072),
      cE = aD(14074),
      mE = aD(10236),
      kE = aD(10243),
      TE = aD(10250),
      vE = aD(14076);
    const nE = {
        "Wood Sword": aD(14084),
        "Iron Bar": TE,
        "Gold Bar": kE,
        Diamond: mE,
        Moonstone: vE,
        "Magma Golem Head": cE,
        "Draugr Knight Head": aE
      },
      sE = {
        Dirt: {
          top: OD,
          left: OD,
          right: OD,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: DE,
          left: dD,
          right: dD,
          itemType: "CubeBlock"
        },
        Stone: {
          top: EE,
          left: EE,
          right: EE,
          itemType: "CubeBlock"
        }
      },
      IE = 96,
      uE = 5,
      yE = new Map;
    const SE = LD[LD.length - 1].name;

    function CE(DD) {
      let {
        icon: ED
      } = DD;
      return Object.hasOwn(sE, ED) ? (0, RD.jsx)(FE, {
        icon: ED
      }, ED) : (0, RD.jsx)(jE, {
        url: nE[ED]
      })
    }

    function FE(DD) {
      let {
        icon: ED
      } = DD;
      const [aD, cD] = (0, VD.useState)(null), [mD, kD] = (0, VD.useState)(!1);
      return (0, VD.useEffect)((() => {
        let DD = !0;
        return function(DD) {
          let ED = yE.get(DD);
          return void 0 === ED && (ED = (0, ZD.e)().then((ED => {
            let {
              drawBlockIcon: aD
            } = ED;
            return aD(DD, IE, uE, (() => sE[DD]))
          })).then((DD => DD.toDataURL())), yE.set(DD, ED), ED.catch((() => {
            yE.delete(DD)
          }))), ED
        }(ED).then((ED => {
          DD && cD(ED)
        }), (aD => {
          console.error(`Failed to draw the ranked tier icon ${ED}`, aD), DD && kD(!0)
        })), () => {
          DD = !1
        }
      }), [ED]), (0, RD.jsx)(jE, {
        url: null !== aD && void 0 !== aD ? aD : mD ? sE[ED].left : void 0,
        smooth: null !== aD
      })
    }

    function jE(DD) {
      let {
        url: ED,
        smooth: aD = !1
      } = DD;
      return (0, RD.jsx)("span", {
        className: FD()("RankedTierIcon", {
          RankedTierIconSmooth: aD
        }),
        style: void 0 === ED ? void 0 : {
          backgroundImage: `url("${ED}")`
        },
        "aria-hidden": "true"
      })
    }

    function VE(DD) {
      let {
        name: ED,
        color: aD
      } = DD;
      const cD = ED === SE;
      return (0, RD.jsx)("span", {
        className: FD()("RankedTierName", {
          RankedTierNameTop: cD
        }),
        style: cD ? void 0 : {
          color: (0, gD.i)(aD)
        },
        children: ED
      })
    }
    var eE = aD(1870),
      bE = aD(1642);

    function WE(DD) {
      let {
        min: ED,
        max: aD
      } = DD;
      return aD === 1 / 0 ? `${ED}+` : `${ED}\u2013${aD-1}`
    }

    function wE() {
      const {
        t: DD
      } = (0, sD.H)();
      return (0, RD.jsxs)(RD.Fragment, {
        children: [(0, RD.jsx)(bE.e, {
          children: DD("homePage:rankGuide")
        }), (0, RD.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, RD.jsxs)("table", {
            className: "RankGuide",
            children: [(0, RD.jsx)("thead", {
              children: (0, RD.jsxs)("tr", {
                children: [(0, RD.jsx)("th", {
                  scope: "col",
                  children: DD("homePage:rankGuideRank")
                }), (0, RD.jsx)("th", {
                  scope: "col",
                  children: DD("homePage:rankGuideMmr")
                })]
              })
            }), (0, RD.jsx)("tbody", {
              children: zD().reverse().map((DD => (0, RD.jsxs)("tr", {
                children: [(0, RD.jsx)("th", {
                  scope: "row",
                  children: (0, RD.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, RD.jsx)(CE, {
                      icon: DD.icon
                    }), (0, RD.jsx)(VE, {
                      name: DD.name,
                      color: DD.color
                    })]
                  })
                }), (0, RD.jsxs)("td", {
                  children: [(0, RD.jsx)("div", {
                    className: "RankGuideRange",
                    children: WE(DD)
                  }), DD.divisions.length > 0 && (0, RD.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: DD.divisions.map((DD => {
                      let {
                        shorthand: ED,
                        min: aD
                      } = DD;
                      return (0, RD.jsxs)("span", {
                        children: [ED, " ", aD]
                      }, ED)
                    }))
                  })]
                })]
              }, DD.name)))
            })]
          })
        })]
      })
    }
    let ME = !1;

    function AE() {
      if (ME) return;
      ME = !0;
      eE.NotificationProvider.showCustomPopup({
        body: (0, RD.jsx)(wE, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        ME = !1
      }))
    }
    const PE = iD();

    function NE(DD) {
      return `rankedStandingLines:${DD}`
    }

    function GE(DD, ED) {
      try {
        localStorage.setItem(NE(DD), String(ED))
      } catch {}
    }

    function tE(DD) {
      var ED;
      let {
        standing: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), mD = PE.find((DD => {
        let {
          name: ED
        } = DD;
        return ED === aD.tierName
      }));
      return (0, RD.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, RD.jsx)(pD.e, {
          name: "pc" === aD.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, RD.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === aD.inputClass ? cD("homePage:rankedOnPc") : cD("homePage:rankedOnPhone")
        }), mD && (0, RD.jsx)(CE, {
          icon: mD.icon
        }), null !== aD.tierName && null !== aD.tierColor ? (0, RD.jsx)(VE, {
          name: aD.tierName,
          color: aD.tierColor
        }) : (0, RD.jsx)("span", {
          children: cD("homePage:rankedUnranked")
        }), (0, RD.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (ED = aD.mmr) && void 0 !== ED ? ED : `${Math.min(aD.gamesPlayed,oD)}/${oD}`
        })]
      })
    }

    function KE(DD) {
      let {
        gameNameWithVariation: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), {
        userContext: cD,
        isUserContextUpdating: mD
      } = (0, MD.d)(), kD = (0, fD.Ab)(ED), TD = (0, fD.Gb)(ED) === lD && function(DD) {
        return hD.includes(DD)
      }(kD), [vD, nD] = (0, VD.useState)(null), ID = `${cD.getPlayerName()}|${ED}`;
      (0, VD.useEffect)((() => {
        let DD = !0;
        return TD && !mD && async function(DD, ED) {
          try {
            const aD = await (0, UD.postJsonWithMetricsCookiesAndJsonResponse)(`${YD.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: ED
            }, {
              retries: 1
            }, DD.getMetricsCookies());
            return Array.isArray(null === aD || void 0 === aD ? void 0 : aD.standings) ? aD.standings : null
          } catch (aD) {
            return console.error("Failed to fetch ranked standing:", aD), null
          }
        }(cD, kD).then((aD => {
          DD && null !== aD && (nD({
            key: ID,
            standings: aD
          }), 0 === aD.length && GE(ED, 0))
        })), () => {
          DD = !1
        }
      }), [TD, mD, cD, kD, ID, ED]);
      const uD = (null === vD || void 0 === vD ? void 0 : vD.key) === ID ? vD.standings : null,
        yD = (0, VD.useRef)(null);
      if ((0, VD.useLayoutEffect)((() => {
          yD.current && GE(ED, function(DD) {
            const [ED, aD] = DD.querySelectorAll(".RankedStanding");
            return void 0 !== aD && aD.offsetTop > ED.offsetTop ? 2 : 1
          }(yD.current))
        }), [uD, ED]), !TD) return null;
      if (null === uD) {
        const DD = function(DD) {
          try {
            const ED = Number(localStorage.getItem(NE(DD)));
            return Number.isInteger(ED) && ED >= 0 && ED <= 2 ? ED : 0
          } catch {
            return 0
          }
        }(ED);
        return 0 === DD ? null : (0, RD.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": DD
          }
        })
      }
      return 0 === uD.length ? null : (0, RD.jsxs)("button", {
        ref: yD,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: AE,
        children: [(0, RD.jsx)("span", {
          className: "RankedStandingsLabel",
          children: aD("homePage:rankGuide")
        }), uD.map((DD => (0, RD.jsx)(tE, {
          standing: DD
        }, DD.inputClass)))]
      })
    }
    var HE = aD(7929),
      QE = aD(104),
      rE = aD(2062),
      qE = aD(7871),
      BE = aD(2302),
      JE = aD(2092),
      RE = aD(2079),
      XE = aD(2201),
      oE = aD(1411),
      LE = aD(3242),
      xE = aD(3401),
      iE = aD(724),
      zE = aD(144),
      fE = aD(1366),
      lE = aD(2108),
      hE = aD(1233),
      YE = aD(1229),
      UE = aD(25),
      pE = aD(5210),
      gE = aD(1357),
      ZE = aD(128),
      OE = aD(5191),
      dE = aD(715),
      Da = aD(10381),
      Ea = aD(3166),
      aa = aD(2025);

    function ca(DD) {
      let {
        preview: ED,
        isBroken: aD
      } = DD;
      const cD = null === ED ? null : (0, TD.f)(ED, "small"),
        mD = (0, kD.h)(null !== cD && void 0 !== cD ? cD : TD.r);
      return null === ED ? (0, RD.jsx)("div", {
        className: FD()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: aD
        }),
        children: (0, RD.jsx)(pD.e, {
          name: aD ? "triangle-exclamation" : "star"
        })
      }) : (0, RD.jsx)("div", {
        className: FD()("FeaturedGamesPopupSlotThumbnail", nD.m),
        style: (0, nD.i)(mD),
        role: "img",
        "aria-label": ED.name,
        children: (0, RD.jsx)(nD.e, {
          image: mD
        })
      })
    }

    function ma(DD) {
      let {
        schematicId: ED,
        gameName: aD
      } = DD;
      const {
        userContext: cD
      } = (0, MD.d)(), kD = (0, Ea.e)(), [TD, vD] = (0, VD.useState)(null), [nD, sD] = (0, VD.useState)(null), [ID, uD] = (0, VD.useState)(!1), yD = (0, VD.useCallback)((() => {
        sD(null), rE.b.getFeaturedGames(cD).then((DD => {
          kD.current && vD(DD.slots)
        })).catch((DD => {
          console.error("Failed to get featured games", DD), kD.current && sD("Failed to load featured games")
        }))
      }), [cD, kD]);
      (0, VD.useEffect)((() => {
        yD()
      }), [yD]);
      const CD = (DD, ED) => {
        ID || (uD(!0), rE.b.setFeaturedGame(cD, DD, ED).then((() => {
          kD.current && yD()
        })).catch((DD => {
          console.error("Failed to set featured game", DD), kD.current && sD("Failed to update the featured slot")
        })).finally((() => {
          kD.current && uD(!1)
        })))
      };
      return (0, RD.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, RD.jsx)(bE.e, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !TD && !nD && (0, RD.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, RD.jsx)(aa.c, {})
        }), nD && (0, RD.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: nD
        }), TD && (0, RD.jsxs)(RD.Fragment, {
          children: [(0, RD.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: TD.map((DD => {
              const aD = DD.schematicId === ED,
                cD = null === DD.schematicId,
                {
                  categoryGroup: kD
                } = mD.V[DD.slotId];
              return (0, RD.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, RD.jsx)(ca, {
                  preview: DD.preview,
                  isBroken: !cD
                }), (0, RD.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, RD.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, mD.ub)(kD), " \xb7 position", " ", (0, mD.X)(DD.slotId, mD.cc) + 1, " of", " ", (0, mD.bc)(kD, mD.cc)]
                  }), cD && (0, RD.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !cD && null !== DD.preview && (0, RD.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: DD.preview.name
                  }), !cD && null === DD.preview && (0, RD.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, RD.jsx)(pD.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, RD.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [cD && (0, RD.jsxs)(SD.s, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      CD(DD.slotId, ED)
                    },
                    disabled: ID,
                    children: [(0, RD.jsx)(pD.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !cD && !aD && (0, RD.jsxs)(SD.Y, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      CD(DD.slotId, ED)
                    },
                    disabled: ID,
                    children: [(0, RD.jsx)(pD.e, {
                      name: "star"
                    }), " Replace"]
                  }), !cD && (0, RD.jsxs)(SD.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      CD(DD.slotId, null)
                    },
                    disabled: ID,
                    children: [(0, RD.jsx)(pD.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, DD.slotId)
            }))
          }), (0, RD.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var ka = aD(7925),
      Ta = aD(7771);
    const va = 8,
      na = 12;

    function sa(DD) {
      let {
        customLobbies: ED,
        favouriteLobbies: aD,
        toggleLikeLobby: cD,
        showReport: mD
      } = DD;
      const [kD, TD] = (0, VD.useState)(va);
      return (0, VD.useEffect)((() => {
        if (kD >= ED.length) return;
        let DD = !0;
        return (0, qD.d)().then((() => {
          DD && TD(kD + na)
        })), () => {
          DD = !1
        }
      }), [kD, ED.length]), (0, RD.jsx)(RD.Fragment, {
        children: ED.slice(0, kD).map((DD => (0, RD.jsx)(Ta.h, {
          customLobby: DD,
          favouriteLobbies: aD,
          toggleLikeLobby: cD,
          showReport: mD
        }, DD.name)))
      })
    }
    var Ia = aD(7778),
      ua = aD(7787),
      ya = aD(7757),
      Sa = aD(2221),
      Ca = aD(7911),
      Fa = aD(3267),
      ja = aD(1346),
      Va = aD(2246);
    var ea = aD(13861);
    var ba = aD(130);
    const Wa = {
      skyblock: [aD(14089).c]
    };
    var wa = aD(433);
    const Ma = {
      listedVariations: null,
      backgroundImage: TD.r,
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

    function Aa(DD, ED) {
      const aD = ZE.f[DD.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, TD.f)(DD, "large"),
        badges: (0, uD.filterBadges)(null === aD || void 0 === aD ? void 0 : aD.badges),
        category: DD.gameCategory,
        title: void 0 !== (null === aD || void 0 === aD ? void 0 : aD.title) ? ED(aD.title) : DD.name,
        variationTitle: null,
        description: void 0 !== (null === aD || void 0 === aD ? void 0 : aD.description) ? ED(aD.description) : DD.description,
        ownerSocialPreviewWithoutLocation: "owner" in DD ? DD.owner : null,
        ccu: DD.ccu,
        favourites: DD.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in DD ? DD.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Pa(DD) {
      var ED, aD, cD;
      return null !== (ED = null !== (aD = (0, ba.h)() ? function(DD) {
        for (const [ED, aD] of Object.entries(Wa)) {
          const cD = [ED, ...aD.map((DD => (0, fD.Cb)(ED, DD)))];
          if (cD.includes(DD)) return cD
        }
        return null
      }(DD) : null) && void 0 !== aD ? aD : null === (cD = ZE.c[DD]) || void 0 === cD ? void 0 : cD.listedVariations) && void 0 !== ED ? ED : null
    }
    const Na = (0, OE.d)() ? (0, VD.lazy)((() => Promise.all([aD.e(321), aD.e(316), aD.e(319), aD.e(323), aD.e(300)]).then((() => aD(45236))))) : null;

    function Ga() {
      const {
        gameNameWithVariation: DD
      } = (0, JE.z)();
      if ((0, VD.useEffect)(Sa.r, []), DD && (0, iE.p)(DD)) return (0, RD.jsx)(ta, {
        urlId: DD
      }, DD);
      const ED = DD && (0, zE.k)(DD) ? DD : "firstParty";
      return (0, RD.jsx)(Ha, {}, ED)
    }

    function ta(DD) {
      let {
        urlId: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), {
        userContext: cD,
        isUserContextUpdating: mD
      } = (0, MD.d)(), kD = (0, VD.useMemo)((() => (0, BE.e)(ED)), [ED]);
      (0, VD.useMemo)((() => {
        if (null === kD) return;
        const DD = UD.userContextManager.peekCurrentUserContext();
        (null !== DD ? rE.b.getGame(DD, kD.schematicId) : UD.userContextManager.getCurrentUserContext().then((DD => rE.b.getGame(DD, kD.schematicId)))).catch((DD => {
          null === (0, rE.e)(DD) && console.error(`Failed to get the custom game ${kD.schematicId}`, DD), (0, BE.d)(ED)
        }))
      }), [kD, ED]);
      const [TD, vD] = (0, VD.useState)(null), nD = (0, qE.d)();
      (0, VD.useEffect)((() => {
        if (null !== kD || mD) return;
        let DD = !0;
        return rE.b.getGameByUrlId(cD, ED).then((cD => {
          DD && (cD.takenDown ? Ka(aD, cD) : vD({
            urlId: ED,
            game: cD
          }))
        })).catch((cD => {
          const mD = null !== (0, rE.e)(cD);
          mD || console.error(`Failed to find the custom game with urlId ${ED}`, cD), DD && (mD ? Ka(aD, null) : (0, RE.replaceWithHomePage)())
        })), () => {
          DD = !1
        }
      }), [ED, kD, mD, cD, aD]);
      const ID = null !== kD && void 0 !== kD ? kD : (null === TD || void 0 === TD ? void 0 : TD.urlId) === ED ? TD.game : null;
      return null !== ID && nD ? (0, RD.jsx)(Ha, {
        gameNameWithVariation: (0, zE.t)(ID.schematicId),
        knownCustomGame: ID
      }, ID.schematicId) : (0, RD.jsx)(HE.g, {})
    }

    function Ka(DD, ED) {
      (0, RE.replaceWithHomePage)(), (0, ea.g)(DD, ED)
    }

    function Ha(DD) {
      var ED, aD, vD, CD, QD, rD, qD, BD;
      let {
        gameNameWithVariation: JD,
        knownCustomGame: oD = null
      } = DD;
      const {
        t: LD
      } = (0, sD.H)();
      (0, pE.i)();
      const xD = (0, pE.o)(),
        {
          userContext: iD,
          isUserContextUpdating: zD
        } = (0, MD.d)(),
        lD = (0, ya.h)(),
        hD = (0, RE.useNavigatePreserveSearch)(),
        YD = (0, JE.z)(),
        UD = (0, VD.useMemo)((() => JD ? {
          gameNameWithVariation: JD
        } : YD), [JD, YD]),
        gD = (0, hE.r)(UD),
        ZD = (0, VD.useMemo)((() => {
          const DD = function(DD) {
            var ED, aD;
            const cD = Pa(DD);
            if (!cD || 0 === cD.length || cD.includes(DD)) return DD;
            const mD = ID.h.getItem((0, bD.n)(DD));
            return mD && cD.includes(mD) ? mD : null !== (ED = null === (aD = ZE.c[DD]) || void 0 === aD ? void 0 : aD.defaultListedVariation) && void 0 !== ED ? ED : cD[0]
          }(gD.gameNameWithVariation);
          return DD === gD.gameNameWithVariation ? gD : {
            ...gD,
            gameNameWithVariation: DD
          }
        }), [gD]);
      (0, VD.useEffect)((() => {
        const DD = gD.gameNameWithVariation;
        ZD.gameNameWithVariation !== DD && DD !== (0, fD.Gb)(DD) && hD((0, HD.y)(ZD.gameNameWithVariation), {
          replace: !0
        })
      }), [ZD.gameNameWithVariation, gD.gameNameWithVariation, hD]);
      const OD = (0, Fa.o)({
        kind: "play",
        gameNameWithVariation: ZD.gameNameWithVariation,
        lobbyName: null
      });
      var dD;
      dD = gD.gameNameWithVariation, (0, VD.useEffect)((() => {
        if (!ja.f.has(dD)) return Va.b.setViewingGame(dD), () => {
          Va.b.setViewingGame(null)
        }
      }), [dD]);
      const [DE, EE] = (0, VD.useState)(""), aE = VD.useRef(null), [cE, mE] = (0, VD.useState)(), kE = (0, zE.k)(ZD.gameNameWithVariation), TE = (0, VD.useMemo)((() => kE ? null : function(DD, ED, aD) {
        var cD, mD;
        const kD = ZE.c[DD];
        return (0, wa.L)(kD) ? null : {
          listedVariations: Pa(DD),
          backgroundImage: (0, TD.l)(DD, (0, TD.b)(kD)),
          badges: (0, uD.filterBadges)(kD.badges),
          category: kD.type,
          title: aD(kD.title),
          variationTitle: kD.variationTitle ? aD(kD.variationTitle) : null,
          description: aD(kD.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== ED ? null !== (cD = ED[DD]) && void 0 !== cD ? cD : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: kD.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: kD.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (mD = kD.canCreateCustomLobbies) || void 0 === mD || mD,
          countdownInformation: (0, bD.j)(DD)
        }
      }(ZD.gameNameWithVariation, xD, LD)), [kE, ZD.gameNameWithVariation, xD, LD]), [vE, nE] = (0, VD.useState)(!1), [sE, IE] = (0, VD.useState)(null), [uE, yE] = (0, VD.useState)((() => oD ? Aa(oD, LD) : Ma)), SE = null !== TE && void 0 !== TE ? TE : uE, [CE] = (0, VD.useState)(SE === Ma), FE = (0, kD.h)(SE.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: jE,
        recentlyPlayedCustomLobbies: VE
      } = (0, VD.useMemo)((() => function(DD, ED, aD, cD) {
        var mD;
        const kD = DD => {
            const aD = (0, zE.r)(DD),
              cD = ED.find((ED => "custom" === ED.type ? ED.schematicId === aD : ED.gameNameWithVariation === DD));
            return cD ? [...cD.recentLobbies] : []
          },
          TD = (0, uD.getRecentGameNameWithVariationLobbiesKey)(DD),
          vD = null !== (mD = ID.h.getItem(TD)) && void 0 !== mD ? mD : [],
          nD = [...kD(DD), ...vD],
          sD = [];
        for (const ID of nD)(0, dE.y)(ID) && !sD.includes(ID) && sD.push(ID);
        let yD = nD;
        if (aD) {
          const DD = kD("classic_worlds"),
            ED = nD.filter((ED => !DD.includes(ED)));
          yD = [...DD, ...ED]
        }
        const SD = [],
          CD = !1 === cD ? [] : yD;
        for (const ID of CD)(0, dE.y)(ID) || SD.includes(ID) || SD.push(ID);
        return {
          recentlyPlayedPublicLobbies: sD,
          recentlyPlayedCustomLobbies: SD
        }
      }(ZD.gameNameWithVariation, lD, SE.showWorldsInsteadOfCustomLobbies, SE.canCreateCustomLobbies)), [ZD.gameNameWithVariation, lD, SE.showWorldsInsteadOfCustomLobbies, SE.canCreateCustomLobbies]), [bE, WE] = (0, VD.useState)(!0), [wE, ME] = (0, VD.useState)([]), [AE, PE] = (0, VD.useState)(null), [NE, GE] = (0, VD.useState)("explore"), tE = (0, VD.useRef)(!1), HE = (0, VD.useCallback)((DD => {
        (0, eD.unstable_batchedUpdates)((() => {
          mE(DD), yE((ED => ({
            ...Aa(DD, LD),
            isFavourite: ED.isFavourite
          })))
        }))
      }), [LD]);
      (0, VD.useEffect)((() => {
        null === UE.d.get("gameEntrySource") && (0, UE.j)("gameInformationPageDirect")
      }), []);
      const qE = (0, VD.useRef)(null);
      (0, VD.useEffect)((() => {
        const DD = DD => {
            qE.current = DD.target instanceof Element ? DD.target.closest("a, button") : null
          },
          ED = DD => {
            "Tab" === DD.key && (qE.current = null)
          };
        return document.addEventListener("pointerdown", DD, !0), document.addEventListener("keydown", ED, !0), () => {
          document.removeEventListener("pointerdown", DD, !0), document.removeEventListener("keydown", ED, !0)
        }
      }), []), (0, AD.c)("Enter", (DD => {
        const ED = DD.target instanceof Element ? DD.target : null;
        if (DD.defaultPrevented || null !== ED && void 0 !== ED && ED.closest("input, textarea, select")) return;
        const aD = null === ED || void 0 === ED ? void 0 : ED.closest("a, button");
        aD && aD !== qE.current || (DD.preventDefault(), ba())
      })), (0, PD.b)((() => {
        (0, RE.navigateBackOr)(RE.getGamesPath)
      }));
      const BE = jE.length > 0 || VE.length > 0,
        oE = jE[0],
        iE = OD.asksLeader || !SE.useRejoinLastLobbyButton || 0 === jE.length,
        OE = kE && null === SE.ownerSocialPreviewWithoutLocation,
        Ea = iD.getPlayerName() === (null === cE || void 0 === cE || null === (ED = cE.owner) || void 0 === ED ? void 0 : ED.name),
        aa = iD.playerHasRank("developer") || iD.playerHasRank("admin") && Ea ? (0, fE.f)(ZD.gameNameWithVariation, !0) : null,
        ca = null !== (aD = null === (vD = SE.badges.find((DD => "event" === DD.type))) || void 0 === vD ? void 0 : vD.event) && void 0 !== aD ? aD : null,
        va = iE ? SD.m : SD.h,
        na = function(DD, ED, aD, cD) {
          const mD = void 0 === ED || aD ? null : cD("homePage:rejoinLobbyNumber", {
            number: ED
          });
          return DD.length > 0 ? {
            target: DD,
            label: cD("general:join"),
            reserveLabel: mD
          } : {
            target: ED,
            label: null !== mD && void 0 !== mD ? mD : cD("general:join"),
            reserveLabel: null
          }
        }(DE, oE, !iE, LD),
        Sa = (0, RD.jsx)(yD.d, {
          tooltipInner: (0, RD.jsx)("div", {
            children: LD("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, RD.jsx)(va, {
            className: "GameInformationButton",
            padDefaultFocus: iE,
            disabled: OD.requested,
            onClick: () => {
              ba()
            },
            children: (0, RD.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [iE && !OD.requested && (0, RD.jsxs)(RD.Fragment, {
                children: [(0, RD.jsx)(pD.e, {
                  name: "play"
                }), " "]
              }), (0, Fa.e)(LD, OD, "homePage:quickPlay")]
            })
          })
        });
      (0, VD.useEffect)((() => {
        if (!kE || zD) return;
        let DD = !0;
        const ED = (0, zE.r)(ZD.gameNameWithVariation);
        return rE.b.getGame(iD, ED).then((ED => {
          DD && (ED.takenDown ? IE({
            ownGame: ED
          }) : HE(ED))
        })).catch((ED => {
          const aD = null !== (0, rE.e)(ED);
          aD || console.error("Failed to get Custom Game information", ED), DD && (aD ? IE({
            ownGame: null
          }) : (0, RE.replaceWithHomePage)())
        })), rE.b.getFavouriteGames(iD).then((aD => {
          DD && yE((DD => ({
            ...DD,
            isFavourite: aD.includes(ED)
          })))
        })).catch((ED => {
          console.error("Failed to get favourite games", ED), DD && nE(!0)
        })), () => {
          DD = !1
        }
      }), [kE, zD, ZD.gameNameWithVariation, HE, iD]), (0, VD.useEffect)((() => {
        null !== sE && Ka(LD, sE.ownGame)
      }), [sE, LD]);
      const ea = !kE && null === TE;

      function ba(DD) {
        (0, Fa.n)(ZD.gameNameWithVariation, null !== DD && void 0 !== DD ? DD : null, "game_page", void 0 !== DD) || function(DD) {
          (0, Ca.g)();
          const ED = void 0 === DD ? (0, YE.g)() : null;
          hD(null !== ED && void 0 !== ED ? ED : (0, WD.e)(ZD.gameNameWithVariation, DD))
        }(DD)
      }(0, VD.useEffect)((() => {
        ea && (0, RE.replaceWithHomePage)()
      }), [ea]), (0, VD.useEffect)((() => {
        if (!1 === SE.canCreateCustomLobbies) return;
        let DD = !0;
        return null !== SE.showWorldsInsteadOfCustomLobbies && !1 === zD && (WE(!0), rE.b.getFavouriteLobbies(iD).then((DD => {
          PE(DD)
        })), rE.b.getOpenCustomLobbies(iD, {
          gameNameWithVariation: SE.showWorldsInsteadOfCustomLobbies ? "classic" : ZD.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === NE,
          onlyFavouriteLobbies: "favourite" === NE
        }).then((ED => {
          DD && (0, eD.unstable_batchedUpdates)((() => {
            ME(ED), WE(!1)
          }))
        })).catch((ED => {
          console.error("Failed to get open custom lobbies", ED), DD && WE(!1)
        }))), () => {
          DD = !1
        }
      }), [zD, ZD, NE, SE.showWorldsInsteadOfCustomLobbies, SE.canCreateCustomLobbies, iD]);
      const Wa = (0, VD.useCallback)((async DD => {
          try {
            if (!AE) return;
            AE.includes(DD) ? (rE.b.unfavouriteLobby(iD, DD), PE(AE.filter((ED => ED !== DD)))) : (rE.b.favouriteLobby(iD, DD).catch((DD => {
              console.error("Failed to favourite lobby", DD)
            })), PE([...AE, DD]))
          } catch (ED) {
            console.error("Failed to like lobby", ED)
          }
        }), [iD, AE]),
        Ga = (null === cE || void 0 === cE ? void 0 : cE.schematicId) === (0, zE.r)(gD.gameNameWithVariation) ? cE : null,
        ta = Ga && (0, HD.I)(gD.gameNameWithVariation, (DD => LD(DD)), Ga);
      (0, XE.h)(Ga && (0, HD.y)(gD.gameNameWithVariation, Ga));
      const Ha = QE.featureFlags.canUseCustomLobbies && !0 === SE.canCreateCustomLobbies;
      (0, VD.useEffect)((() => {
        Ha && (0, LE.k)()
      }), [Ha]);
      const ra = (0, RD.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, RD.jsx)(XD, {
          gameNameWithVariation: ZD.gameNameWithVariation
        })
      });
      return (0, RD.jsx)(RD.Fragment, {
        children: (0, RD.jsxs)("article", {
          className: FD()("GameInformation", {
            GameInformationFadeIn: CE,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (CD = SE.countdownInformation) || void 0 === CD ? void 0 : CD.type)
          }),
          children: [ta && (0, RD.jsx)(wD.b, {
            meta: ta
          }), (0, RD.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, RD.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, RD.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, RD.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, RD.jsx)("div", {
                  className: FD()("GameInformationTopBackgroundImage", nD.m),
                  style: (0, nD.i)(FE),
                  children: (0, RD.jsx)(nD.e, {
                    image: FE
                  })
                })]
              }), (0, RD.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, RD.jsx)(ka.c, {}), (0, RD.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, RD.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, RD.jsxs)("div", {
                      className: FD()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: OE
                      }),
                      children: [SE.badges.map((DD => (0, RD.jsx)(cD.c, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${DD.type}`,
                        children: (0, RD.jsx)(tD.c, {
                          badge: DD
                        })
                      }, DD.type))), kE && (0, RD.jsx)(cD.c, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, RD.jsx)(GD.c, {
                          text: (0, mD.rb)({
                            type: "playerCrafted"
                          })
                        })
                      }), SE.category && (0, RD.jsx)(cD.c, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, RD.jsx)(GD.c, {
                          text: [{
                            str: (0, mD.sb)(SE.category).toUpperCase()
                          }]
                        })
                      }), null !== SE.ccu && (0, RD.jsxs)(cD.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, RD.jsx)(pD.e, {
                          name: "user"
                        }), (0, dE.I)(SE.ccu), " online"]
                      }), null !== SE.ownerSocialPreviewWithoutLocation && (0, RD.jsxs)(cD.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, RD.jsx)("span", {
                          children: "Made by"
                        }), (0, RD.jsx)(xE.c, {
                          playerSocialPreview: {
                            ...SE.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0,
                          fullEffect: !0
                        })]
                      }), OE && (0, RD.jsxs)(cD.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, RD.jsx)("span", {
                          children: "Made by"
                        }), (0, RD.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== SE.favourites && (null !== SE.isFavourite || kE && !vE) && (0, RD.jsx)(SD.A, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== tE.current && (tE.current = !0, null !== SE.isFavourite)) {
                              const DD = (0, zE.r)(ZD.gameNameWithVariation);
                              let ED;
                              SE.isFavourite ? (ED = -1, rE.b.unfavouriteGame(iD, DD).catch((DD => {
                                console.error("Failed to get unfavourite game", DD)
                              })).finally((() => {
                                tE.current = !1
                              }))) : (ED = 1, rE.b.favouriteGame(iD, DD).catch((DD => {
                                console.error("Failed to get favourite game", DD)
                              })).finally((() => {
                                tE.current = !1
                              }))), yE((DD => ({
                                ...DD,
                                isFavourite: !DD.isFavourite
                              }))), yE((DD => ({
                                ...DD,
                                favourites: DD.favourites + ED
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (QD = SE.isFavourite) && void 0 !== QD && QD,
                        disabled: null === SE.isFavourite,
                        className: FD()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === SE.isFavourite
                        })
                      }, null === SE.isFavourite ? "pending" : "known"), kE && !OE && QE.featureFlags.useSocialFeatures && !Ea && (0, RD.jsx)(Ia.c, {
                        targetType: "customGame",
                        targetId: (0, zE.r)(ZD.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), aa && (kE || (0, gE.f)(aa)) && (0, RD.jsxs)(SD.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          hD((0, lE.r)(aa))
                        },
                        children: [(0, RD.jsx)(pD.e, {
                          name: "star-christmas"
                        }), " ", LD("studio:viewInStudio")]
                      }), kE && iD.playerHasRank("developer") && (0, RD.jsxs)(SD.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, Da.e)({
                            schematicId: (0, zE.r)(ZD.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, RD.jsx)(pD.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), kE && iD.playerHasRank("developer") && (0, RD.jsxs)(SD.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          eE.NotificationProvider.showCustomPopup({
                            body: () => (0, RD.jsx)(ma, {
                              schematicId: (0, zE.r)(ZD.gameNameWithVariation),
                              gameName: SE.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, RD.jsx)(pD.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (rD = SE.countdownInformation) || void 0 === rD ? void 0 : rD.type) && (0, RD.jsxs)(cD.c, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, RD.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, RD.jsx)(ND.c, {
                            toTime: SE.countdownInformation.countdownToTime
                          })]
                        }), (0, RD.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: SE.countdownInformation.previewText
                        })]
                      })]
                    }, OE ? "pending" : "shown"), (0, RD.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, RD.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, RD.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [SE.title, " ", SE.variationTitle && (null === (qD = ZE.c[ZD.gameNameWithVariation]) || void 0 === qD ? void 0 : qD.variationThumbnailUseBigRatio) && (0, RD.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: SE.variationTitle
                          })]
                        })
                      }), SE.listedVariations && SE.listedVariations.length > 1 && (0, RD.jsx)("div", {
                        className: FD()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (BD = ZE.c[ZD.gameNameWithVariation]) || void 0 === BD ? void 0 : BD.variationThumbnailUseBigRatio
                        }),
                        children: SE.listedVariations.map((DD => {
                          var ED, aD;
                          return (0, RD.jsxs)(Qa, {
                            variation: DD,
                            isSelected: ZD.gameNameWithVariation === DD,
                            children: [null !== xD && (0, RD.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, RD.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, RD.jsx)(pD.e, {
                                  name: "user"
                                }), " ", (0, dE.I)(null !== (ED = xD[DD]) && void 0 !== ED ? ED : 0)]
                              })
                            }), (0, RD.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: LD(null !== (aD = ZE.c[DD].variationTitle) && void 0 !== aD ? aD : ZE.c[DD].title)
                            }), (0, RD.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, uD.filterBadges)(ZE.c[DD].badges).map((DD => (0, RD.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + DD.type,
                                children: (0, RD.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, RD.jsx)(tD.c, {
                                    badge: DD
                                  })
                                })
                              }, DD.type)))
                            })]
                          }, DD)
                        }))
                      })]
                    }), SE.description && (0, RD.jsx)("p", {
                      className: "GameInformationDescription",
                      children: SE.description
                    })]
                  }), !kE && (0, RD.jsx)(KE, {
                    gameNameWithVariation: ZD.gameNameWithVariation
                  }), (0, RD.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, RD.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!iE && (0, RD.jsx)(yD.d, {
                        tooltipInner: (0, RD.jsx)("div", {
                          children: LD("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, RD.jsx)(SD.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            ba(oE)
                          },
                          children: (0, RD.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, RD.jsx)(pD.e, {
                              name: "play"
                            }), " ", LD("homePage:rejoinLobbyNumber", {
                              number: oE
                            })]
                          })
                        })
                      }), iE && Sa]
                    }), (0, RD.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!iE && Sa, (0, RD.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, RD.jsx)(pD.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, RD.jsx)(jD.c, {
                          className: "JoinLobbyInput",
                          placeholderText: LD("homePage:lobbyName"),
                          maxLength: dE.E,
                          domRef: aE,
                          onValueChange: DD => {
                            DD = (0, dE.fb)(DD), EE(DD)
                          },
                          onEnter: () => {
                            ba(na.target)
                          }
                        }), (0, RD.jsx)(SD.h, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            ba(na.target)
                          },
                          children: (0, RD.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, RD.jsx)("span", {
                              children: na.label
                            }), null !== na.reserveLabel && (0, RD.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: na.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, RD.jsxs)("section", {
                      className: FD()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !BE
                      }),
                      children: [(0, RD.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, RD.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, RD.jsx)(pD.e, {
                            name: "clock-rotate-left"
                          }), BE && (0, RD.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: LD("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, RD.jsx)(ua.b, {
                        lobbyGroups: [jE, VE],
                        onLobbyClick: DD => {
                          ba(DD)
                        },
                        keyPrefix: ZD.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== ca && (0, RD.jsx)(KD.c, {
                eventName: ca,
                children: Na && !kE && (0, RD.jsx)(VD.Suspense, {
                  fallback: null,
                  children: (0, RD.jsx)(Na, {
                    gameNameWithVariation: ZD.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), SE.description && (0, RD.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: SE.description
              }), Na && null === ca && !kE && (0, RD.jsx)(VD.Suspense, {
                fallback: null,
                children: (0, RD.jsx)(Na, {
                  gameNameWithVariation: ZD.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), Ha && (0, RD.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, RD.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, RD.jsxs)("div", {
                  className: FD()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === SE.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === SE.showWorldsInsteadOfCustomLobbies && (0, RD.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, RD.jsx)(pD.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, RD.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, RD.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), LD("game:worlds")]
                    })]
                  }), !1 === SE.showWorldsInsteadOfCustomLobbies && (0, RD.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, RD.jsx)(pD.e, {
                      name: "joystick"
                    }), (0, RD.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, RD.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), LD("homePage:customLobbies")]
                    })]
                  }), (0, RD.jsx)(SD.Y, {
                    onClick: () => {
                      GE("explore")
                    },
                    active: "explore" === NE,
                    children: LD("general:explore")
                  }), (0, RD.jsx)(SD.Y, {
                    onClick: () => {
                      GE("favourite")
                    },
                    active: "favourite" === NE,
                    children: LD("homePage:favouriteLobbies")
                  }), (0, RD.jsx)(SD.Y, {
                    onClick: () => {
                      GE("owned")
                    },
                    active: "owned" === NE,
                    children: LD("homePage:ownedLobbies")
                  })]
                }), (0, RD.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, RD.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, RD.jsx)(Ta.e, {
                      label: "Create",
                      gameNameWithVariation: ZD.gameNameWithVariation,
                      onClick: () => {
                        (0, LE.h)(ZD.gameNameWithVariation)
                      }
                    }), !0 === bE && (0, RD.jsx)(Ta.j, {}), !1 === bE && (0, RD.jsx)(sa, {
                      customLobbies: wE,
                      favouriteLobbies: AE,
                      toggleLikeLobby: Wa,
                      showReport: QE.featureFlags.useSocialFeatures && "owned" !== NE
                    })]
                  }), ra]
                })]
              })
            })]
          }), !Ha && ra]
        })
      })
    }

    function Qa(DD) {
      let {
        variation: ED,
        isSelected: aD,
        children: mD
      } = DD;
      const sD = ZE.c[ED],
        uD = (0, TD.l)(ED, (0, TD.n)(sD)),
        yD = (0, kD.h)(uD),
        SD = (0, vD.e)([(0, TD.j)(ED, (0, TD.b)(sD))]);
      return (0, RD.jsxs)(cD.c, {
        as: RE.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, HD.y)(ED),
        replace: !0,
        className: FD()("GameInformationVariation", nD.m, {
          SelectedGameInformationVariation: aD
        }),
        onClick: DD => {
          if (!(0, oE.d)(DD)) return;
          const aD = (0, bD.n)(ED);
          ID.h.setItem(aD, ED)
        },
        onMouseEnter: SD.start,
        onMouseLeave: SD.cancel,
        onFocus: SD.start,
        onBlur: SD.cancel,
        style: null !== yD.src ? {
          "--variation-art": `url(${yD.src})`
        } : void 0,
        children: [(0, RD.jsx)(nD.e, {
          image: yD
        }), mD]
      })
    }
  },
  10894: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      i: () => sD
    });
    var cD = aD(8614);
    const mD = "#35436e",
      kD = 3,
      TD = "#35436e",
      vD = 4.5;

    function nD(DD) {
      return ID(DD, mD, kD)
    }

    function sD(DD) {
      return ID(DD, TD, vD)
    }

    function ID(DD, ED, aD) {
      const mD = uD((0, cD.d)(ED)),
        kD = DD => {
          return ED = uD(DD), cD = mD, (Math.max(ED, cD) + .05) / (Math.min(ED, cD) + .05) >= aD;
          var ED, cD
        },
        TD = (0, cD.d)(DD);
      if (kD(TD)) return DD;
      for (let vD = 5; vD < 100; vD += 5) {
        const DD = (0, cD.d)((0, cD.e)(TD.map((DD => DD + (255 - DD) * vD / 100))));
        if (kD(DD)) return (0, cD.e)(DD)
      }
      return "#ffffff"
    }

    function uD(DD) {
      const [ED, aD, cD] = DD.map((DD => {
        const ED = DD / 255;
        return ED <= .03928 ? ED / 12.92 : ((ED + .055) / 1.055) ** 2.4
      }));
      return .2126 * ED + .7152 * aD + .0722 * cD
    }
  },
  10381: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => bD
    });
    var cD = aD(70),
      mD = aD(2012),
      kD = aD(2062),
      TD = aD(3166),
      vD = aD(1454),
      nD = aD(2025),
      sD = aD(1883),
      ID = aD(1911),
      uD = aD(1399),
      yD = aD.n(uD),
      SD = aD(10365),
      CD = aD(1435);

    function FD(DD) {
      let {
        info: ED,
        className: aD
      } = DD;
      const {
        statusText: cD,
        rowText: mD
      } = (0, SD.i)();
      return (0, CD.jsxs)("div", {
        className: yD()("GameApprovalInfoDetails", aD),
        children: [(0, CD.jsxs)("div", {
          className: yD()("GameApprovalInfoSummary", ED.overallPassed ? "Passed" : "Failed"),
          children: [(0, CD.jsx)(ID.e, {
            name: ED.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, CD.jsx)("span", {
            children: cD(ED.status)
          })]
        }), ED.rows.length > 0 && (0, CD.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: ED.rows.map((DD => {
            const {
              label: ED,
              value: aD
            } = mD(DD);
            return (0, CD.jsxs)("div", {
              className: yD()("GameApprovalInfoRow", DD.passed ? "Passed" : "Failed"),
              children: [(0, CD.jsx)(ID.e, {
                name: DD.passed ? "check" : "xmark"
              }), (0, CD.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, CD.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: ED
                }), null !== aD && (0, CD.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: aD
                })]
              })]
            }, DD.kind)
          }))
        })]
      })
    }
    var jD = aD(1522),
      VD = aD(1870),
      eD = aD(1642);

    function bD(DD) {
      VD.NotificationProvider.showCustomPopup({
        body: () => (0, CD.jsx)(WD, {
          ...DD
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function WD(DD) {
      let {
        schematicId: ED,
        canOverride: aD,
        onApprovalChanged: uD
      } = DD;
      const {
        t: yD
      } = (0, jD.H)(), {
        userContext: SD
      } = (0, vD.d)(), VD = (0, TD.e)(), [bD, WD] = (0, cD.useState)(null), [wD, MD] = (0, cD.useState)(null), [AD, PD] = (0, cD.useState)(!1), ND = (0, cD.useCallback)((() => {
        MD(null), kD.b.getGameApprovalInfo(SD, ED).then((DD => {
          VD.current && WD(DD)
        })).catch((DD => {
          console.error("Failed to get game approval info", DD), VD.current && MD(yD("studio:approvalLoadFailed"))
        }))
      }), [SD, ED, VD, yD]);
      (0, cD.useEffect)((() => {
        ND()
      }), [ND]);
      const GD = DD => {
        AD || (PD(!0), kD.b.setGameApproval(SD, ED, DD).then((() => {
          null === uD || void 0 === uD || uD(), VD.current && ND()
        })).catch((DD => {
          console.error("Failed to set game approval", DD)
        })).finally((() => {
          VD.current && PD(!1)
        })))
      };
      return (0, CD.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, CD.jsx)(eD.e, {
          role: "heading",
          "aria-level": 1,
          children: yD("studio:approvalTitle")
        }), !bD && !wD && (0, CD.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, CD.jsx)(nD.c, {})
        }), wD && (0, CD.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: wD
        }), bD && (0, CD.jsxs)(CD.Fragment, {
          children: [(0, CD.jsx)(FD, {
            info: bD
          }), aD && (0, CD.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== bD.manualOverride && (0, CD.jsx)(sD.d, {
              tooltipInner: (0, CD.jsx)("div", {
                children: yD("studio:approvalApproveTooltip")
              }),
              children: (0, CD.jsxs)(mD.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  GD(!0)
                },
                disabled: AD,
                children: [(0, CD.jsx)(ID.e, {
                  name: "check"
                }), " ", yD("studio:approvalApprove")]
              })
            }), !1 !== bD.manualOverride && (0, CD.jsx)(sD.d, {
              tooltipInner: (0, CD.jsx)("div", {
                children: yD("studio:approvalDenyTooltip")
              }),
              children: (0, CD.jsxs)(mD.R, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  GD(!1)
                },
                disabled: AD,
                children: [(0, CD.jsx)(ID.e, {
                  name: "xmark"
                }), " ", yD("studio:approvalDeny")]
              })
            }), null !== bD.manualOverride && (0, CD.jsx)(sD.d, {
              tooltipInner: (0, CD.jsx)("div", {
                children: yD("studio:approvalClearOverrideTooltip")
              }),
              children: (0, CD.jsxs)(mD.h, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  GD(null)
                },
                disabled: AD,
                children: [(0, CD.jsx)(ID.e, {
                  name: "arrows-rotate"
                }), " ", yD("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  10365: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => TD
    });
    var cD = aD(148),
      mD = aD(1522);
    const kD = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function TD() {
      const {
        t: DD,
        selectedLanguage: ED
      } = (0, mD.H)();
      return {
        statusText: ED => DD(kD[ED]),
        rowText: aD => {
          const kD = (DD, aD) => (0, cD.U)((0, mD.p)(ED.code, DD), 0, aD),
            TD = (ED, aD) => null === aD ? ED : DD("studio:approvalWithMinDays", {
              value: ED,
              days: aD
            }),
            vD = ED => {
              let {
                state: aD,
                sinceMs: mD,
                minDays: vD
              } = ED;
              switch (aD) {
                case "none":
                  return DD("studio:approvalNoBanOrMute");
                case "ended":
                  return TD(kD("studio:approvalSinceUnbannedLabel", mD), vD);
                case "running":
                  return TD(DD("studio:approvalBannedOrMutedNow", {
                    time: (0, cD.Y)(-mD)
                  }), vD);
                case "permanent":
                  return DD("studio:approvalPermanentlyBannedOrMuted")
              }
            };
          switch (aD.kind) {
            case "ownerAccountAge": {
              const ED = aD.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: DD("studio:approvalAccountAgeLabel"),
                value: TD(DD(ED, {
                  age: kD(ED, aD.accountAgeMs)
                }), aD.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: DD("studio:approvalSinceUnbannedLabel"), value: vD(aD)
              };
            case "reportHold": {
              const {
                detail: ED
              } = aD;
              if (null === ED) return {
                label: DD("studio:approvalUnderInvestigation"),
                value: null
              };
              const cD = ED.weightedReporters.toFixed(1),
                mD = ED.threshold.toFixed(1),
                TD = DD("studio:approvalReportHoldLabel", {
                  hours: ED.windowHours
                });
              if (null === ED.heldUntil) return {
                label: TD,
                value: DD("studio:approvalReportHoldValue", {
                  weightedReporters: cD,
                  threshold: mD
                })
              };
              const vD = "studio:approvalReportHoldValueHeld";
              return {
                label: TD,
                value: DD(vD, {
                  weightedReporters: cD,
                  threshold: mD,
                  time: kD(vD, ED.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function vD(DD) {
      return null === DD.manualOverride && DD.rows.some((DD => "reportHold" === DD.kind && !DD.passed))
    }
  },
  13861: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => jD,
      g: () => VD
    });
    var cD = aD(412),
      mD = aD(879),
      kD = aD(144),
      TD = aD(1366),
      vD = aD(715),
      nD = aD(2772),
      sD = aD(3274),
      ID = aD(2062),
      uD = aD(1870),
      yD = aD(1456),
      SD = aD(13855),
      CD = aD(2079),
      FD = aD(2108);

    function jD(DD, ED) {
      const aD = !0 === ED.debugResult.gameRefused,
        kD = aD || ED.code === cD.p.REQUEST_TO_MATCHMAKING ? (0, SD.l)(ED.message) : null;
      if (null !== kD) return wD(DD, DD((0, SD.o)(kD)), DD(SD.m[kD])), !0;
      if (aD) return async function(DD) {
        const {
          gameNameWithVariation: ED,
          lobbyName: aD,
          shownLobbyName: cD
        } = nD.gameBridge.latest("connectedGame"), mD = "classic" === ED && (0, vD.u)(aD) ? cD : await (0, sD.g)(DD, ED, aD);
        return "" !== mD ? DD("general:cantJoinGame", {
          game: mD
        }) : DD("general:cantJoinThisGame")
      }(DD).then((aD => {
        wD(DD, aD, ED.message)
      })), !0;
      const {
        joinFailure: TD
      } = ED.debugResult, ID = "refused" === (null === TD || void 0 === TD ? void 0 : TD.at) ? TD.code : null;
      return ID === mD.b.reviewLobbyEmpty.code ? (wD(DD, DD("general:cantJoinThisGame"), mD.b.reviewLobbyEmpty.text), !0) : ID === mD.b.schematicNotPublished.code ? (async function(DD, ED) {
        const aD = eD(),
          cD = await WD(aD);
        if (null === cD || cD.gamePublished || !await async function(DD) {
            const ED = await yD.userContextManager.getCurrentUserContext();
            return !ED.playerHasRank("developer") || ED.getPlayerName() === DD.owner.name
          }(cD)) return void wD(DD, DD("general:cantJoinThisGame"), ED);
        await bD(DD, "rocket-launch", DD("studio:gameNotPublishedTitle", {
          game: cD.name
        }), DD("studio:publishInStudio"), aD)
      }(DD, ED.message), !0) : (ID === mD.b.schematicBanned.code || ID === mD.b.customGameTakenDown.code) && (WD(eD()).then((ED => {
        VD(DD, ED)
      })), !0)
    }

    function VD(DD, ED) {
      !0 !== (null === ED || void 0 === ED ? void 0 : ED.takenDown) ? wD(DD, DD("general:cantJoinThisGame"), mD.b.customGameTakenDown.text) : bD(DD, "lock", DD("studio:gameTakenDownTitle", {
        game: ED.name
      }), DD("studio:viewInStudio"), ED.schematicId)
    }

    function eD() {
      return (0, kD.r)(nD.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function bD(DD, ED, aD, cD, mD) {
      !0 === await uD.NotificationProvider.showPromptPopup({
        icon: ED,
        title: aD,
        confirmText: cD,
        cancelText: DD("general:cancel")
      }).getResult() && (0, CD.navigatePreserveSearch)((0, FD.r)((0, TD.d)(mD), "manage"))
    }
    async function WD(DD) {
      try {
        return await ID.b.getGame(await yD.userContextManager.getCurrentUserContext(), DD, !0)
      } catch (ED) {
        return (0, ID.c)(ED) || console.error(`Failed to get game ${DD}`, ED), null
      }
    }

    function wD(DD, ED, aD) {
      uD.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ED,
        subtitle: aD,
        confirmText: DD("general:ok"),
        cancelText: ""
      })
    }
  },
  8614: (DD, ED, aD) => {
    function cD(DD) {
      return `#${[0,1,2].map((ED=>Math.round(Math.min(255,Math.max(0,DD[ED]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function mD(DD) {
      return [parseInt(DD.slice(1, 3), 16), parseInt(DD.slice(3, 5), 16), parseInt(DD.slice(5, 7), 16)]
    }
    aD.d(ED, {
      d: () => mD,
      e: () => cD
    })
  },
  13855: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => nD,
      i: () => TD,
      j: () => ID,
      l: () => uD,
      m: () => SD,
      o: () => yD
    });
    var cD = aD(879),
      mD = aD(8726);

    function kD(DD) {
      return TD(DD) === cD.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function TD(DD) {
      return "object" === typeof DD && null !== DD ? DD.code : void 0
    }
    const vD = new Set([cD.b.failedConnectionArgs.code, cD.b.failedConnectionArgs2.code, cD.b.failedConnectionArgs4.code, cD.b.failedConnectionArgs5.code]);

    function nD(DD) {
      return "refused" === (null === DD || void 0 === DD ? void 0 : DD.at) && vD.has(DD.code)
    }
    let sD = 0;

    function ID() {
      return sD++, 1 === sD ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function uD(DD) {
      var ED;
      return null !== (ED = Object.keys(mD.c).find((ED => mD.c[ED] === DD))) && void 0 !== ED ? ED : null
    }

    function yD(DD) {
      return "notWhitelisted" === DD ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const SD = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  14060: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    let cD = null,
      mD = null;

    function kD() {
      return cD ??= Promise.all([aD.e(314), aD.e(1)]).then((() => aD(45319))).then((DD => (mD = DD, DD)), (DD => {
        throw cD = null, DD
      })), cD
    }
  },
  14089: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      f: () => cD
    });
    const cD = "skyblockSkills",
      mD = "skills_test_gym"
  },
  8726: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => FD,
      D: () => kD,
      E: () => vD,
      H: () => sD,
      c: () => TD,
      g: () => mD,
      j: () => uD,
      m: () => yD,
      p: () => jD,
      q: () => nD,
      s: () => cD,
      v: () => SD,
      z: () => CD
    });
    const cD = ["public", "unlisted", "private"],
      mD = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kD = 20,
      TD = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vD = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      nD = ["default", "customSchematic"],
      sD = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      ID = ["survival", "peaceful", "creative"],
      uD = ["default", "flat", "twoDimensions", "skyGrid"],
      yD = ["dayNight", "fallDamage", "survivalGuns"],
      SD = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function CD(DD) {
      return ID.includes(DD)
    }

    function FD(DD) {
      return uD.includes(DD)
    }
    const jD = ["global", "perLobby", "none"]
  },
  14063: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  14072: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  14074: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  10236: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10243: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10250: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  14076: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  14084: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);