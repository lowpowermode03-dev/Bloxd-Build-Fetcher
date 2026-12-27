export const id = 129;
export const ids = [129, 149];
export const modules = {
  13779: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => nZ
    });
    var aZ = QZ(1581),
      sZ = QZ(1357),
      GZ = QZ(1360),
      pZ = QZ.n(GZ),
      yZ = QZ(74),
      rZ = QZ(1957),
      NZ = QZ(5396),
      gZ = QZ(1509),
      IZ = QZ(4072),
      CZ = QZ(1923),
      KZ = QZ(5331),
      vZ = QZ(4977),
      uZ = QZ(5467),
      qZ = QZ(1422),
      zZ = QZ(1395);
    const hZ = 15e3,
      oZ = 2500;

    function nZ(ZZ) {
      var fZ;
      let {
        eventName: QZ,
        inPlace: GZ = !1,
        children: nZ
      } = ZZ;
      const {
        t: cZ
      } = (0, gZ.J)(), bZ = sZ.e[QZ], [AZ, WZ] = (0, yZ.useState)((() => Date.now() >= bZ.endsAt.getTime())), [SZ, LZ] = (0, yZ.useState)("overall"), eZ = function(ZZ, fZ) {
        const {
          userContext: QZ,
          isUserContextUpdating: aZ
        } = (0, qZ.d)(), sZ = `${ZZ}:${fZ}`, [GZ, pZ] = (0, yZ.useState)({
          requestKey: sZ,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, yZ.useEffect)((() => {
          if (aZ) return;
          let GZ, yZ = !1;
          const NZ = async () => {
            if ("visible" === document.visibilityState) try {
              const aZ = await rZ.c.getGameEventLeaderboard(QZ, {
                event: ZZ,
                scope: fZ
              });
              yZ || pZ({
                requestKey: sZ,
                leaderboard: {
                  status: "loaded",
                  leaderboard: aZ
                }
              })
            } catch {
              yZ || pZ((ZZ => ZZ.requestKey === sZ && "loaded" === ZZ.leaderboard.status ? ZZ : {
                requestKey: sZ,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            yZ || (GZ = setTimeout(NZ, hZ))
          };
          return NZ(), () => {
            yZ = !0, clearTimeout(GZ)
          }
        }), [ZZ, fZ, sZ, QZ, aZ]), GZ.requestKey === sZ ? GZ.leaderboard : {
          status: "loading"
        }
      }(QZ, SZ), MZ = function(ZZ) {
        const fZ = (0, yZ.useRef)(null),
          QZ = (0, yZ.useRef)(0),
          aZ = (0, yZ.useRef)(),
          [sZ, GZ] = (0, yZ.useState)({});
        return (0, yZ.useEffect)((() => {
          const sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.entries;
          if (!sZ) return;
          const pZ = new Map(sZ.map((ZZ => [ZZ.player.name, ZZ.value]))),
            yZ = fZ.current;
          if (fZ.current = pZ, null === yZ) return;
          const rZ = {};
          for (const [ZZ, fZ] of pZ) {
            const aZ = yZ.get(ZZ);
            void 0 !== aZ && fZ > aZ && (rZ[ZZ] = {
              amount: fZ - aZ,
              key: QZ.current++
            })
          }
          0 !== Object.keys(rZ).length && (GZ(rZ), clearTimeout(aZ.current), aZ.current = setTimeout((() => {
            GZ({})
          }), oZ))
        }), [ZZ]), (0, yZ.useEffect)((() => () => {
          clearTimeout(aZ.current)
        }), []), sZ
      }("loaded" === eZ.status ? eZ.leaderboard : null), XZ = function(ZZ) {
        const [fZ, QZ] = (0, yZ.useState)(null), aZ = "loaded" === ZZ.status ? ZZ.leaderboard.goalProgress : void 0;
        return (0, yZ.useEffect)((() => {
          aZ && QZ(aZ)
        }), [aZ]), fZ
      }(eZ), dZ = IZ.g[`profileEffect_${bZ.prizePack}`], EZ = dZ ? null : (0, NZ.b)(bZ.prizePack);
      if (AZ) return null;
      const tZ = "loaded" === eZ.status ? eZ.leaderboard : null,
        iZ = null !== (fZ = null === tZ || void 0 === tZ ? void 0 : tZ.entries) && void 0 !== fZ ? fZ : null,
        HZ = null !== tZ && void 0 !== tZ && tZ.own && null !== iZ && !iZ.some((ZZ => ZZ.isOwn)) ? tZ.own : null;
      return (0, zZ.jsx)("section", {
        className: pZ()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: GZ
        }),
        children: (0, zZ.jsxs)(aZ.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, zZ.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, zZ.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, zZ.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, zZ.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), cZ("gameEvents:live")]
              }), (0, zZ.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [cZ("gameEvents:endsIn"), (0, zZ.jsx)(vZ.b, {
                  toTime: bZ.endsAt,
                  onReachEndOfCountdown: () => {
                    WZ(!0)
                  }
                })]
              })]
            }), (0, zZ.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: cZ(bZ.titleKey)
            }), bZ.descriptionKey && (0, zZ.jsx)("p", {
              className: "GameEventPanelDescription",
              children: cZ(bZ.descriptionKey)
            }), (0, zZ.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, zZ.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(dZ || EZ) && (0, zZ.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [dZ && (0, zZ.jsx)(dZ, {}), EZ && (0, zZ.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: EZ,
                    alt: ""
                  })]
                }), (0, zZ.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, zZ.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: cZ("gameEvents:prize")
                  }), (0, zZ.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: cZ(bZ.prizeNameKey)
                  })]
                })]
              }), (0, zZ.jsx)(JZ, {
                event: bZ,
                progress: XZ
              })]
            })]
          }), (0, zZ.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, zZ.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, zZ.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: cZ(bZ.leaderboard.titleKey)
              }), (0, zZ.jsx)(uZ.d, {
                ariaLabel: cZ("gameEvents:leaderboardScope"),
                options: sZ.b.map((ZZ => ({
                  value: ZZ,
                  label: cZ(`gameEvents:${ZZ}Scope`)
                }))),
                value: SZ,
                onChange: LZ
              })]
            }), "loading" === eZ.status && (0, zZ.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, zZ.jsx)(CZ.d, {})
            }), ("unavailable" === eZ.status || "loaded" === eZ.status && null === iZ) && (0, zZ.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: cZ("gameEvents:leaderboardUnavailable")
            }), null !== iZ && 0 === iZ.length && (0, zZ.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: cZ("friends" === SZ ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== iZ && iZ.length > 0 && (0, zZ.jsx)("ol", {
              className: "GameEventPanelRows",
              children: iZ.map((ZZ => {
                const fZ = MZ[ZZ.player.name];
                return (0, zZ.jsxs)("li", {
                  className: pZ()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ZZ.isOwn,
                    GameEventPanelRowTop: ZZ.rank <= 3
                  }),
                  children: [(0, zZ.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ZZ.rank]
                  }), (0, zZ.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, zZ.jsx)(KZ.h, {
                      playerSocialPreview: {
                        ...ZZ.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== fZ && (0, zZ.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", fZ.amount.toLocaleString()]
                  }, fZ.key), (0, zZ.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ZZ.value.toLocaleString()
                  })]
                }, ZZ.player.name)
              }))
            }), HZ && (0, zZ.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, zZ.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", HZ.rank.toLocaleString()]
              }), (0, zZ.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: cZ("gameEvents:yourPlace")
              }), (0, zZ.jsx)("span", {
                className: "GameEventPanelScore",
                children: HZ.value.toLocaleString()
              })]
            })]
          }), nZ]
        })
      })
    }

    function JZ(ZZ) {
      let {
        event: fZ,
        progress: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, gZ.J)(), sZ = null !== QZ && fZ.prizeGoals.some(((ZZ, fZ) => QZ[fZ] >= ZZ.target));
      let GZ = 1 === fZ.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return sZ && (GZ = "gameEvents:prizeEarned"), (0, zZ.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, zZ.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: aZ(GZ)
        }), (0, zZ.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: fZ.prizeGoals.map(((ZZ, fZ) => {
            const sZ = null === QZ ? null : Math.min(QZ[fZ], ZZ.target);
            return (0, zZ.jsxs)(yZ.Fragment, {
              children: [fZ > 0 && (0, zZ.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: aZ("gameEvents:goalsOr")
              }), (0, zZ.jsxs)("div", {
                className: pZ()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: sZ === ZZ.target
                }),
                children: [(0, zZ.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: aZ(ZZ.labelKey)
                }), (0, zZ.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, zZ.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== sZ && void 0 !== sZ ? sZ : 0) / ZZ.target * 100 + "%"
                    }
                  }), null !== sZ && (0, zZ.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [sZ.toLocaleString(), " / ", ZZ.target.toLocaleString()]
                  })]
                })]
              })]
            }, ZZ.board)
          }))
        })]
      })
    }
  },
  13772: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => MQ
    });
    var aZ = QZ(1581),
      sZ = QZ(481),
      GZ = QZ(5619),
      pZ = QZ(5596),
      yZ = QZ(5641),
      rZ = QZ(6945),
      NZ = QZ(1509),
      gZ = QZ(34),
      IZ = QZ(2333),
      CZ = QZ(1794),
      KZ = QZ(1909),
      vZ = QZ(1360),
      uZ = QZ.n(vZ),
      qZ = QZ(2253),
      zZ = QZ(74),
      hZ = QZ(92),
      oZ = QZ(3146),
      nZ = QZ(137),
      JZ = QZ(2087),
      cZ = QZ(1422),
      bZ = QZ(6532),
      AZ = QZ(7483),
      WZ = QZ(4977),
      SZ = QZ(2593),
      LZ = QZ(6922),
      eZ = QZ(13779),
      MZ = QZ(2003),
      XZ = QZ(2062),
      dZ = QZ(1343),
      EZ = QZ(1173),
      tZ = QZ(1253),
      iZ = QZ(6908),
      HZ = QZ(1395);

    function PZ(ZZ) {
      let {
        gameNameWithVariation: fZ
      } = ZZ;
      const QZ = (0, MZ.z)(fZ),
        [aZ, sZ] = (0, zZ.useState)(null);
      if ((0, zZ.useEffect)((() => {
          if (!QZ) return;
          let ZZ = !0;
          return Promise.all([(0, XZ.e)(QZ), (0, EZ.c)()]).then((fZ => {
            let [QZ] = fZ;
            ZZ && sZ(QZ)
          })).catch((ZZ => {
            console.error(`Failed to load the page copy for ${QZ.name}`, ZZ)
          })), () => {
            ZZ = !1
          }
        }), [QZ]), !QZ || !aZ || aZ.name !== QZ.name) return null;
      const GZ = (0, XZ.c)(aZ),
        pZ = new Set((0, dZ.b)((0, tZ.j)()).map((ZZ => (0, MZ.u)(ZZ)))),
        yZ = aZ.similarGames.filter((ZZ => pZ.has((0, MZ.u)(ZZ))));
      return (0, HZ.jsx)("div", {
        className: "GamePageContent",
        children: (0, HZ.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, HZ.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, HZ.jsx)("h2", {
              children: GZ.whatIs
            }), aZ.whatIs.map((ZZ => (0, HZ.jsx)("p", {
              children: ZZ
            }, ZZ)))]
          }), (0, HZ.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, HZ.jsx)("h2", {
              children: GZ.howToPlay
            }), aZ.howToPlay.map((ZZ => (0, HZ.jsx)("p", {
              children: ZZ
            }, ZZ)))]
          }), (0, HZ.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, HZ.jsx)("h2", {
              children: GZ.features
            }), (0, HZ.jsx)("ul", {
              children: aZ.features.map((ZZ => (0, HZ.jsx)("li", {
                children: ZZ
              }, ZZ)))
            })]
          }), (0, HZ.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, HZ.jsx)("h2", {
              children: GZ.tips
            }), (0, HZ.jsx)("ul", {
              children: aZ.tips.map((ZZ => (0, HZ.jsx)("li", {
                children: ZZ
              }, ZZ)))
            })]
          }), (0, HZ.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, HZ.jsx)("h2", {
              children: GZ.faq
            }), aZ.faq.map((ZZ => {
              let {
                question: fZ,
                answer: QZ
              } = ZZ;
              return (0, HZ.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, HZ.jsx)("h3", {
                  children: fZ
                }), (0, HZ.jsx)("p", {
                  children: QZ
                })]
              }, fZ)
            }))]
          }), yZ.length > 0 && (0, HZ.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, HZ.jsx)("h2", {
              children: GZ.similarGames
            }), (0, HZ.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: yZ.map((ZZ => (0, HZ.jsx)("li", {
                children: (0, HZ.jsx)(iZ.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: ZZ
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, ZZ)))
            })]
          })]
        })
      })
    }
    const UZ = 3,
      kZ = [{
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
      VZ = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function DZ() {
      const ZZ = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kZ].sort(((ZZ, fZ) => ZZ.mmr - fZ.mmr)),
        fZ = [];
      for (let GZ = 0; GZ < ZZ.length; GZ++) {
        var QZ, aZ, sZ;
        const pZ = null !== (QZ = ZZ[GZ].divisions) && void 0 !== QZ ? QZ : 1,
          yZ = ZZ[GZ].mmr,
          rZ = null !== (aZ = null === (sZ = ZZ[GZ + 1]) || void 0 === sZ ? void 0 : sZ.mmr) && void 0 !== aZ ? aZ : 1 / 0;
        for (let QZ = 0; QZ < pZ; QZ++) fZ.push({
          name: 1 === pZ ? ZZ[GZ].name : `${ZZ[GZ].name} ${VZ[QZ]}`,
          shorthand: 1 === pZ ? "" : VZ[QZ],
          color: ZZ[GZ].color,
          icon: ZZ[GZ].icon,
          min: 1 === pZ ? yZ : Math.round(yZ + (rZ - yZ) * QZ / pZ),
          max: 1 === pZ ? rZ : Math.round(yZ + (rZ - yZ) * (QZ + 1) / pZ)
        })
      }
      return fZ
    }

    function YZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DZ();
      const fZ = [];
      for (const QZ of ZZ) {
        const ZZ = "" === QZ.shorthand ? QZ.name : QZ.name.slice(0, -(QZ.shorthand.length + 1)),
          aZ = fZ[fZ.length - 1];
        (null === aZ || void 0 === aZ ? void 0 : aZ.name) === ZZ ? aZ.tiers.push(QZ) : fZ.push({
          name: ZZ,
          tiers: [QZ]
        })
      }
      return fZ.map((ZZ => {
        let {
          name: fZ,
          tiers: QZ
        } = ZZ;
        const {
          color: aZ,
          icon: sZ,
          min: GZ
        } = QZ[0];
        return {
          name: fZ,
          color: aZ,
          icon: sZ,
          min: GZ,
          max: QZ[QZ.length - 1].max,
          divisions: QZ.length > 1 ? QZ : []
        }
      }))
    }
    var OZ = QZ(167);
    DZ();
    const FZ = "bedwars",
      TZ = ["4v4", "1v1"];
    var RZ = QZ(1514),
      mZ = QZ(1428);
    var lZ = QZ(2250),
      xZ = QZ(1829),
      wZ = QZ(10638),
      jZ = QZ(13785),
      BZ = QZ(7813),
      Zf = QZ(7833),
      ff = QZ(7841),
      Qf = QZ(13791),
      af = QZ(13799),
      sf = QZ(13804),
      Gf = QZ(9991),
      pf = QZ(1e4),
      yf = QZ(10006),
      rf = QZ(13809);
    const Nf = {
        "Wood Sword": QZ(13812),
        "Iron Bar": yf,
        "Gold Bar": pf,
        Diamond: Gf,
        Moonstone: rf,
        "Magma Golem Head": sf,
        "Draugr Knight Head": af
      },
      gf = {
        Dirt: {
          top: BZ,
          left: BZ,
          right: BZ,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: ff,
          left: Zf,
          right: Zf,
          itemType: "CubeBlock"
        },
        Stone: {
          top: Qf,
          left: Qf,
          right: Qf,
          itemType: "CubeBlock"
        }
      },
      If = 96,
      Cf = 5,
      Kf = new Map;
    const vf = kZ[kZ.length - 1].name;

    function uf(ZZ) {
      let {
        icon: fZ
      } = ZZ;
      return Object.hasOwn(gf, fZ) ? (0, HZ.jsx)(qf, {
        icon: fZ
      }, fZ) : (0, HZ.jsx)(zf, {
        url: Nf[fZ]
      })
    }

    function qf(ZZ) {
      let {
        icon: fZ
      } = ZZ;
      const [QZ, aZ] = (0, zZ.useState)(null), [sZ, GZ] = (0, zZ.useState)(!1);
      return (0, zZ.useEffect)((() => {
        let ZZ = !0;
        return function(ZZ) {
          let fZ = Kf.get(ZZ);
          return void 0 === fZ && (fZ = (0, jZ.e)().then((fZ => {
            let {
              drawBlockIcon: QZ
            } = fZ;
            return QZ(ZZ, If, Cf, (() => gf[ZZ]))
          })).then((ZZ => ZZ.toDataURL())), Kf.set(ZZ, fZ), fZ.catch((() => {
            Kf.delete(ZZ)
          }))), fZ
        }(fZ).then((fZ => {
          ZZ && aZ(fZ)
        }), (QZ => {
          console.error(`Failed to draw the ranked tier icon ${fZ}`, QZ), ZZ && GZ(!0)
        })), () => {
          ZZ = !1
        }
      }), [fZ]), (0, HZ.jsx)(zf, {
        url: null !== QZ && void 0 !== QZ ? QZ : sZ ? gf[fZ].left : void 0,
        smooth: null !== QZ
      })
    }

    function zf(ZZ) {
      let {
        url: fZ,
        smooth: QZ = !1
      } = ZZ;
      return (0, HZ.jsx)("span", {
        className: uZ()("RankedTierIcon", {
          RankedTierIconSmooth: QZ
        }),
        style: void 0 === fZ ? void 0 : {
          backgroundImage: `url("${fZ}")`
        },
        "aria-hidden": "true"
      })
    }

    function hf(ZZ) {
      let {
        name: fZ,
        color: QZ
      } = ZZ;
      const aZ = fZ === vf;
      return (0, HZ.jsx)("span", {
        className: uZ()("RankedTierName", {
          RankedTierNameTop: aZ
        }),
        style: aZ ? void 0 : {
          color: (0, wZ.e)(QZ)
        },
        children: fZ
      })
    }
    var of = QZ(1782), nf = QZ(1599);

    function Jf(ZZ) {
      let {
        min: fZ,
        max: QZ
      } = ZZ;
      return QZ === 1 / 0 ? `${fZ}+` : `${fZ}\u2013${QZ-1}`
    }

    function bf() {
      const {
        t: ZZ
      } = (0, NZ.J)();
      return (0, HZ.jsxs)(HZ.Fragment, {
        children: [(0, HZ.jsx)(nf.d, {
          children: ZZ("homePage:rankGuide")
        }), (0, HZ.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, HZ.jsxs)("table", {
            className: "RankGuide",
            children: [(0, HZ.jsx)("thead", {
              children: (0, HZ.jsxs)("tr", {
                children: [(0, HZ.jsx)("th", {
                  scope: "col",
                  children: ZZ("homePage:rankGuideRank")
                }), (0, HZ.jsx)("th", {
                  scope: "col",
                  children: ZZ("homePage:rankGuideMmr")
                })]
              })
            }), (0, HZ.jsx)("tbody", {
              children: YZ().reverse().map((ZZ => (0, HZ.jsxs)("tr", {
                children: [(0, HZ.jsx)("th", {
                  scope: "row",
                  children: (0, HZ.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, HZ.jsx)(uf, {
                      icon: ZZ.icon
                    }), (0, HZ.jsx)(hf, {
                      name: ZZ.name,
                      color: ZZ.color
                    })]
                  })
                }), (0, HZ.jsxs)("td", {
                  children: [(0, HZ.jsx)("div", {
                    className: "RankGuideRange",
                    children: Jf(ZZ)
                  }), ZZ.divisions.length > 0 && (0, HZ.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: ZZ.divisions.map((ZZ => {
                      let {
                        shorthand: fZ,
                        min: QZ
                      } = ZZ;
                      return (0, HZ.jsxs)("span", {
                        children: [fZ, " ", QZ]
                      }, fZ)
                    }))
                  })]
                })]
              }, ZZ.name)))
            })]
          })
        })]
      })
    }
    let Af = !1;

    function Wf() {
      if (Af) return;
      Af = !0;
      of.NotificationProvider.showCustomPopup({
        body: (0, HZ.jsx)(bf, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        Af = !1
      }))
    }
    const Sf = DZ();

    function Lf(ZZ) {
      return `rankedStandingLines:${ZZ}`
    }

    function ef(ZZ, fZ) {
      try {
        localStorage.setItem(Lf(ZZ), String(fZ))
      } catch {}
    }

    function Mf(ZZ) {
      var fZ;
      let {
        standing: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)(), sZ = Sf.find((ZZ => {
        let {
          name: fZ
        } = ZZ;
        return fZ === QZ.tierName
      }));
      return (0, HZ.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, HZ.jsx)(xZ.d, {
          name: "pc" === QZ.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, HZ.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === QZ.inputClass ? aZ("homePage:rankedOnPc") : aZ("homePage:rankedOnPhone")
        }), sZ && (0, HZ.jsx)(uf, {
          icon: sZ.icon
        }), null !== QZ.tierName && null !== QZ.tierColor ? (0, HZ.jsx)(hf, {
          name: QZ.tierName,
          color: QZ.tierColor
        }) : (0, HZ.jsx)("span", {
          children: aZ("homePage:rankedUnranked")
        }), (0, HZ.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (fZ = QZ.mmr) && void 0 !== fZ ? fZ : `${Math.min(QZ.gamesPlayed,UZ)}/${UZ}`
        })]
      })
    }

    function Xf(ZZ) {
      let {
        gameNameWithVariation: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), {
        userContext: aZ,
        isUserContextUpdating: sZ
      } = (0, cZ.d)(), GZ = (0, OZ.Fb)(fZ), pZ = (0, OZ.Lb)(fZ) === FZ && function(ZZ) {
        return TZ.includes(ZZ)
      }(GZ), [yZ, rZ] = (0, zZ.useState)(null), gZ = `${aZ.getPlayerName()}|${fZ}`;
      (0, zZ.useEffect)((() => {
        let ZZ = !0;
        return pZ && !sZ && async function(ZZ, fZ) {
          try {
            const QZ = await (0, mZ.postJsonWithMetricsCookiesAndJsonResponse)(`${RZ.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: fZ
            }, {
              retries: 1
            }, ZZ.getMetricsCookies());
            return Array.isArray(null === QZ || void 0 === QZ ? void 0 : QZ.standings) ? QZ.standings : null
          } catch (QZ) {
            return console.error("Failed to fetch ranked standing:", QZ), null
          }
        }(aZ, GZ).then((QZ => {
          ZZ && null !== QZ && (rZ({
            key: gZ,
            standings: QZ
          }), 0 === QZ.length && ef(fZ, 0))
        })), () => {
          ZZ = !1
        }
      }), [pZ, sZ, aZ, GZ, gZ, fZ]);
      const IZ = (null === yZ || void 0 === yZ ? void 0 : yZ.key) === gZ ? yZ.standings : null,
        CZ = (0, zZ.useRef)(null);
      if ((0, zZ.useLayoutEffect)((() => {
          CZ.current && ef(fZ, function(ZZ) {
            const [fZ, QZ] = ZZ.querySelectorAll(".RankedStanding");
            return void 0 !== QZ && QZ.offsetTop > fZ.offsetTop ? 2 : 1
          }(CZ.current))
        }), [IZ, fZ]), !pZ) return null;
      if (null === IZ) {
        const ZZ = function(ZZ) {
          try {
            const fZ = Number(localStorage.getItem(Lf(ZZ)));
            return Number.isInteger(fZ) && fZ >= 0 && fZ <= 2 ? fZ : 0
          } catch {
            return 0
          }
        }(fZ);
        return 0 === ZZ ? null : (0, HZ.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": ZZ
          }
        })
      }
      return 0 === IZ.length ? null : (0, HZ.jsxs)("button", {
        ref: CZ,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: (0, lZ.e)(Wf),
        children: [(0, HZ.jsx)("span", {
          className: "RankedStandingsLabel",
          children: QZ("homePage:rankGuide")
        }), IZ.map((ZZ => (0, HZ.jsx)(Mf, {
          standing: ZZ
        }, ZZ.inputClass)))]
      })
    }
    var df = QZ(7695),
      Ef = QZ(116),
      tf = QZ(1957),
      Hf = QZ(7620),
      Pf = QZ(2183),
      Uf = QZ(1979),
      kf = QZ(1970),
      Vf = QZ(2083),
      Df = QZ(1372),
      Yf = QZ(3119),
      Of = QZ(5331),
      Ff = QZ(757),
      Tf = QZ(164),
      Rf = QZ(1331),
      mf = QZ(1994),
      lf = QZ(1216),
      xf = QZ(1212),
      wf = QZ(20),
      jf = QZ(4793),
      Bf = QZ(1323),
      ZQ = QZ(143),
      fQ = QZ(4783),
      QQ = QZ(746),
      aQ = QZ(10149),
      sQ = QZ(3040),
      GQ = QZ(1923);

    function pQ(ZZ) {
      let {
        preview: fZ,
        isBroken: QZ
      } = ZZ;
      const aZ = null === fZ ? null : (0, pZ.d)(fZ, "small"),
        sZ = (0, GZ.g)(null !== aZ && void 0 !== aZ ? aZ : pZ.p);
      return null === fZ ? (0, HZ.jsx)("div", {
        className: uZ()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: QZ
        }),
        children: (0, HZ.jsx)(xZ.d, {
          name: QZ ? "triangle-exclamation" : "star"
        })
      }) : (0, HZ.jsx)("div", {
        className: uZ()("FeaturedGamesPopupSlotThumbnail", rZ.i),
        style: (0, rZ.e)(sZ),
        role: "img",
        "aria-label": fZ.name,
        children: (0, HZ.jsx)(rZ.c, {
          image: sZ
        })
      })
    }

    function yQ(ZZ) {
      let {
        schematicId: fZ,
        gameName: QZ
      } = ZZ;
      const {
        userContext: aZ
      } = (0, cZ.d)(), GZ = (0, sQ.b)(), [pZ, yZ] = (0, zZ.useState)(null), [rZ, NZ] = (0, zZ.useState)(null), [gZ, IZ] = (0, zZ.useState)(!1), CZ = (0, zZ.useCallback)((() => {
        NZ(null), tf.c.getFeaturedGames(aZ).then((ZZ => {
          GZ.current && yZ(ZZ.slots)
        })).catch((ZZ => {
          console.error("Failed to get featured games", ZZ), GZ.current && NZ("Failed to load featured games")
        }))
      }), [aZ, GZ]);
      (0, zZ.useEffect)((() => {
        CZ()
      }), [CZ]);
      const vZ = (ZZ, fZ) => {
        gZ || (IZ(!0), tf.c.setFeaturedGame(aZ, ZZ, fZ).then((() => {
          GZ.current && CZ()
        })).catch((ZZ => {
          console.error("Failed to set featured game", ZZ), GZ.current && NZ("Failed to update the featured slot")
        })).finally((() => {
          GZ.current && IZ(!1)
        })))
      };
      return (0, HZ.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, HZ.jsx)(nf.d, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !pZ && !rZ && (0, HZ.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, HZ.jsx)(GQ.d, {})
        }), rZ && (0, HZ.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: rZ
        }), pZ && (0, HZ.jsxs)(HZ.Fragment, {
          children: [(0, HZ.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: pZ.map((ZZ => {
              const QZ = ZZ.schematicId === fZ,
                aZ = null === ZZ.schematicId,
                {
                  categoryGroup: GZ
                } = sZ.Z[ZZ.slotId];
              return (0, HZ.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, HZ.jsx)(pQ, {
                  preview: ZZ.preview,
                  isBroken: !aZ
                }), (0, HZ.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, HZ.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, sZ.zb)(GZ), " \xb7 position", " ", (0, sZ.$)(ZZ.slotId, sZ.jc) + 1, " of", " ", (0, sZ.gc)(GZ, sZ.jc)]
                  }), aZ && (0, HZ.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !aZ && null !== ZZ.preview && (0, HZ.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ZZ.preview.name
                  }), !aZ && null === ZZ.preview && (0, HZ.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, HZ.jsx)(xZ.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, HZ.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [aZ && (0, HZ.jsxs)(KZ.o, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      vZ(ZZ.slotId, fZ)
                    },
                    disabled: gZ,
                    children: [(0, HZ.jsx)(xZ.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !aZ && !QZ && (0, HZ.jsxs)(KZ.U, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      vZ(ZZ.slotId, fZ)
                    },
                    disabled: gZ,
                    children: [(0, HZ.jsx)(xZ.d, {
                      name: "star"
                    }), " Replace"]
                  }), !aZ && (0, HZ.jsxs)(KZ.M, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      vZ(ZZ.slotId, null)
                    },
                    disabled: gZ,
                    children: [(0, HZ.jsx)(xZ.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ZZ.slotId)
            }))
          }), (0, HZ.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var rQ = QZ(7691),
      NQ = QZ(7517);
    const gQ = 8,
      IQ = 12;

    function CQ(ZZ) {
      let {
        customLobbies: fZ,
        favouriteLobbies: QZ,
        toggleLikeLobby: aZ,
        showReport: sZ
      } = ZZ;
      const [GZ, pZ] = (0, zZ.useState)(gQ);
      return (0, zZ.useEffect)((() => {
        if (GZ >= fZ.length) return;
        let ZZ = !0;
        return (0, EZ.c)().then((() => {
          ZZ && pZ(GZ + IQ)
        })), () => {
          ZZ = !1
        }
      }), [GZ, fZ.length]), (0, HZ.jsx)(HZ.Fragment, {
        children: fZ.slice(0, GZ).map((ZZ => (0, HZ.jsx)(NQ.c, {
          customLobby: ZZ,
          favouriteLobbies: QZ,
          toggleLikeLobby: aZ,
          showReport: sZ
        }, ZZ.name)))
      })
    }
    var KQ = QZ(7525),
      vQ = QZ(7535),
      uQ = QZ(7506),
      qQ = QZ(2103),
      zQ = QZ(7665),
      hQ = QZ(3137),
      oQ = QZ(1306),
      nQ = QZ(2143);
    var JQ = QZ(13577);
    var cQ = QZ(151);
    const bQ = {
      skyblock: [QZ(13819).d]
    };
    var AQ = QZ(472);
    const WQ = {
      listedVariations: null,
      backgroundImage: pZ.p,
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

    function SQ(ZZ, fZ) {
      const QZ = ZQ.i[ZZ.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, pZ.d)(ZZ, "large"),
        badges: (0, IZ.filterBadges)(null === QZ || void 0 === QZ ? void 0 : QZ.badges),
        category: ZZ.gameCategory,
        title: void 0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.title) ? fZ(QZ.title) : ZZ.name,
        variationTitle: null,
        description: void 0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.description) ? fZ(QZ.description) : ZZ.description,
        ownerSocialPreviewWithoutLocation: "owner" in ZZ ? ZZ.owner : null,
        ccu: ZZ.ccu,
        favourites: ZZ.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in ZZ ? ZZ.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function LQ(ZZ) {
      var fZ, QZ, aZ;
      return null !== (fZ = null !== (QZ = (0, cQ.m)() ? function(ZZ) {
        for (const [fZ, QZ] of Object.entries(bQ)) {
          const aZ = [fZ, ...QZ.map((ZZ => (0, OZ.Jb)(fZ, ZZ)))];
          if (aZ.includes(ZZ)) return aZ
        }
        return null
      }(ZZ) : null) && void 0 !== QZ ? QZ : null === (aZ = ZQ.e[ZZ]) || void 0 === aZ ? void 0 : aZ.listedVariations) && void 0 !== fZ ? fZ : null
    }
    const eQ = (0, fQ.b)() ? (0, zZ.lazy)((() => Promise.all([QZ.e(316), QZ.e(310), QZ.e(314), QZ.e(318), QZ.e(296)]).then((() => QZ(44922))))) : null;

    function MQ() {
      const {
        gameNameWithVariation: ZZ
      } = (0, Uf.H)();
      if ((0, zZ.useEffect)(qQ.r, []), ZZ && (0, Ff.s)(ZZ)) return (0, HZ.jsx)(XQ, {
        urlId: ZZ
      }, ZZ);
      const fZ = ZZ && (0, Tf.l)(ZZ) ? ZZ : "firstParty";
      return (0, HZ.jsx)(EQ, {}, fZ)
    }

    function XQ(ZZ) {
      let {
        urlId: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), {
        userContext: aZ,
        isUserContextUpdating: sZ
      } = (0, cZ.d)(), GZ = (0, zZ.useMemo)((() => (0, Pf.k)(fZ)), [fZ]);
      (0, zZ.useMemo)((() => {
        if (null === GZ) return;
        const ZZ = mZ.userContextManager.peekCurrentUserContext();
        (null !== ZZ ? tf.c.getGame(ZZ, GZ.schematicId) : mZ.userContextManager.getCurrentUserContext().then((ZZ => tf.c.getGame(ZZ, GZ.schematicId)))).catch((ZZ => {
          null === (0, tf.f)(ZZ) && console.error(`Failed to get the custom game ${GZ.schematicId}`, ZZ), (0, Pf.g)(fZ)
        }))
      }), [GZ, fZ]);
      const [pZ, yZ] = (0, zZ.useState)(null), rZ = (0, Hf.c)();
      (0, zZ.useEffect)((() => {
        if (null !== GZ || sZ) return;
        let ZZ = !0;
        return tf.c.getGameByUrlId(aZ, fZ).then((aZ => {
          ZZ && (aZ.takenDown ? dQ(QZ, aZ) : yZ({
            urlId: fZ,
            game: aZ
          }))
        })).catch((aZ => {
          const sZ = null !== (0, tf.f)(aZ);
          sZ || console.error(`Failed to find the custom game with urlId ${fZ}`, aZ), ZZ && (sZ ? dQ(QZ, null) : (0, kf.navigateToHomePage)())
        })), () => {
          ZZ = !1
        }
      }), [fZ, GZ, sZ, aZ, QZ]);
      const gZ = null !== GZ && void 0 !== GZ ? GZ : (null === pZ || void 0 === pZ ? void 0 : pZ.urlId) === fZ ? pZ.game : null;
      return null !== gZ && rZ ? (0, HZ.jsx)(EQ, {
        gameNameWithVariation: (0, Tf.A)(gZ.schematicId),
        knownCustomGame: gZ
      }, gZ.schematicId) : (0, HZ.jsx)(df.d, {})
    }

    function dQ(ZZ, fZ) {
      (0, kf.navigateToHomePage)(), (0, JQ.c)(ZZ, fZ)
    }

    function EQ(ZZ) {
      var fZ, QZ, yZ, vZ, XZ, dZ, EZ, tZ;
      let {
        gameNameWithVariation: iZ,
        knownCustomGame: UZ = null
      } = ZZ;
      const {
        t: kZ
      } = (0, NZ.J)();
      (0, jf.i)();
      const VZ = (0, jf.n)(),
        {
          userContext: DZ,
          isUserContextUpdating: YZ
        } = (0, cZ.d)(),
        FZ = (0, uQ.f)(),
        TZ = (0, kf.useNavigatePreserveSearch)(),
        RZ = (0, Uf.H)(),
        mZ = (0, zZ.useMemo)((() => iZ ? {
          gameNameWithVariation: iZ
        } : RZ), [iZ, RZ]),
        lZ = (0, lf.n)(mZ),
        wZ = (0, zZ.useMemo)((() => {
          const ZZ = function(ZZ) {
            var fZ, QZ;
            const aZ = LQ(ZZ);
            if (!aZ || 0 === aZ.length || aZ.includes(ZZ)) return ZZ;
            const sZ = gZ.j.getItem((0, oZ.j)(ZZ));
            return sZ && aZ.includes(sZ) ? sZ : null !== (fZ = null === (QZ = ZQ.e[ZZ]) || void 0 === QZ ? void 0 : QZ.defaultListedVariation) && void 0 !== fZ ? fZ : aZ[0]
          }(lZ.gameNameWithVariation);
          return ZZ === lZ.gameNameWithVariation ? lZ : {
            ...lZ,
            gameNameWithVariation: ZZ
          }
        }), [lZ]);
      (0, zZ.useEffect)((() => {
        const ZZ = lZ.gameNameWithVariation;
        wZ.gameNameWithVariation !== ZZ && ZZ !== (0, OZ.Lb)(ZZ) && TZ((0, MZ.x)(wZ.gameNameWithVariation), {
          replace: !0
        })
      }), [wZ.gameNameWithVariation, lZ.gameNameWithVariation, TZ]);
      const jZ = (0, hQ.m)({
        kind: "play",
        gameNameWithVariation: wZ.gameNameWithVariation,
        lobbyName: null
      });
      var BZ;
      BZ = lZ.gameNameWithVariation, (0, zZ.useEffect)((() => {
        if (!oQ.i.has(BZ)) return nQ.e.setViewingGame(BZ), () => {
          nQ.e.setViewingGame(null)
        }
      }), [BZ]);
      const [Zf, ff] = (0, zZ.useState)(""), Qf = zZ.useRef(null), [af, sf] = (0, zZ.useState)(), Gf = (0, Tf.l)(wZ.gameNameWithVariation), pf = (0, zZ.useMemo)((() => Gf ? null : function(ZZ, fZ, QZ) {
        var aZ, sZ;
        const GZ = ZQ.e[ZZ];
        return (0, AQ.I)(GZ) ? null : {
          listedVariations: LQ(ZZ),
          backgroundImage: (0, pZ.j)(ZZ, (0, pZ.c)(GZ)),
          badges: (0, IZ.filterBadges)(GZ.badges),
          category: GZ.type,
          title: QZ(GZ.title),
          variationTitle: GZ.variationTitle ? QZ(GZ.variationTitle) : null,
          description: QZ(GZ.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== fZ ? null !== (aZ = fZ[ZZ]) && void 0 !== aZ ? aZ : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: GZ.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: GZ.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (sZ = GZ.canCreateCustomLobbies) || void 0 === sZ || sZ,
          countdownInformation: (0, oZ.i)(ZZ)
        }
      }(wZ.gameNameWithVariation, VZ, kZ)), [Gf, wZ.gameNameWithVariation, VZ, kZ]), [yf, rf] = (0, zZ.useState)(!1), [Nf, gf] = (0, zZ.useState)(null), [If, Cf] = (0, zZ.useState)((() => UZ ? SQ(UZ, kZ) : WQ)), Kf = null !== pf && void 0 !== pf ? pf : If, [vf] = (0, zZ.useState)(Kf === WQ), uf = (0, GZ.g)(Kf.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: qf,
        recentlyPlayedCustomLobbies: zf
      } = (0, zZ.useMemo)((() => function(ZZ, fZ, QZ, aZ) {
        var sZ;
        const GZ = ZZ => {
            const QZ = (0, Tf.v)(ZZ),
              aZ = fZ.find((fZ => "custom" === fZ.type ? fZ.schematicId === QZ : fZ.gameNameWithVariation === ZZ));
            return aZ ? [...aZ.recentLobbies] : []
          },
          pZ = (0, IZ.getRecentGameNameWithVariationLobbiesKey)(ZZ),
          yZ = null !== (sZ = gZ.j.getItem(pZ)) && void 0 !== sZ ? sZ : [],
          rZ = [...GZ(ZZ), ...yZ],
          NZ = [];
        for (const gZ of rZ)(0, QQ.F)(gZ) && !NZ.includes(gZ) && NZ.push(gZ);
        let CZ = rZ;
        if (QZ) {
          const ZZ = GZ("classic_worlds"),
            fZ = rZ.filter((fZ => !ZZ.includes(fZ)));
          CZ = [...ZZ, ...fZ]
        }
        const KZ = [],
          vZ = !1 === aZ ? [] : CZ;
        for (const gZ of vZ)(0, QQ.F)(gZ) || KZ.includes(gZ) || KZ.push(gZ);
        return {
          recentlyPlayedPublicLobbies: NZ,
          recentlyPlayedCustomLobbies: KZ
        }
      }(wZ.gameNameWithVariation, FZ, Kf.showWorldsInsteadOfCustomLobbies, Kf.canCreateCustomLobbies)), [wZ.gameNameWithVariation, FZ, Kf.showWorldsInsteadOfCustomLobbies, Kf.canCreateCustomLobbies]), [hf, nf] = (0, zZ.useState)(!0), [Jf, bf] = (0, zZ.useState)([]), [Af, Wf] = (0, zZ.useState)(null), [Sf, Lf] = (0, zZ.useState)("explore"), ef = (0, zZ.useRef)(!1), Mf = (0, zZ.useCallback)((ZZ => {
        (0, hZ.unstable_batchedUpdates)((() => {
          sf(ZZ), Cf((fZ => ({
            ...SQ(ZZ, kZ),
            isFavourite: fZ.isFavourite
          })))
        }))
      }), [kZ]);
      (0, zZ.useEffect)((() => {
        null === wf.e.get("gameEntrySource") && (0, wf.m)("gameInformationPageDirect")
      }), []);
      const df = (0, zZ.useRef)(null);
      (0, zZ.useEffect)((() => {
        const ZZ = ZZ => {
            df.current = ZZ.target instanceof Element ? ZZ.target.closest("a, button") : null
          },
          fZ = ZZ => {
            "Tab" === ZZ.key && (df.current = null)
          };
        return document.addEventListener("pointerdown", ZZ, !0), document.addEventListener("keydown", fZ, !0), () => {
          document.removeEventListener("pointerdown", ZZ, !0), document.removeEventListener("keydown", fZ, !0)
        }
      }), []), (0, bZ.e)("Enter", (ZZ => {
        const fZ = ZZ.target instanceof Element ? ZZ.target : null;
        if (ZZ.defaultPrevented || null !== fZ && void 0 !== fZ && fZ.closest("input, textarea, select")) return;
        const QZ = null === fZ || void 0 === fZ ? void 0 : fZ.closest("a, button");
        QZ && QZ !== df.current || (ZZ.preventDefault(), JQ())
      })), (0, AZ.c)(kf.navigateToHomePage);
      const Hf = qf.length > 0 || zf.length > 0,
        Pf = qf[0],
        Df = jZ.asksLeader || !Kf.useRejoinLastLobbyButton || 0 === qf.length,
        Ff = Gf && null === Kf.ownerSocialPreviewWithoutLocation,
        fQ = DZ.getPlayerName() === (null === af || void 0 === af || null === (fZ = af.owner) || void 0 === fZ ? void 0 : fZ.name),
        sQ = DZ.playerHasRank("developer") || DZ.playerHasRank("admin") && fQ ? (0, Rf.g)(wZ.gameNameWithVariation, !0) : null,
        GQ = null !== (QZ = null === (yZ = Kf.badges.find((ZZ => "event" === ZZ.type))) || void 0 === yZ ? void 0 : yZ.event) && void 0 !== QZ ? QZ : null,
        pQ = Df ? KZ.k : KZ.d,
        gQ = function(ZZ, fZ, QZ, aZ) {
          const sZ = void 0 === fZ || QZ ? null : aZ("homePage:rejoinLobbyNumber", {
            number: fZ
          });
          return ZZ.length > 0 ? {
            target: ZZ,
            label: aZ("general:join"),
            reserveLabel: sZ
          } : {
            target: fZ,
            label: null !== sZ && void 0 !== sZ ? sZ : aZ("general:join"),
            reserveLabel: null
          }
        }(Zf, Pf, !Df, kZ),
        IQ = (0, HZ.jsx)(CZ.h, {
          tooltipInner: (0, HZ.jsx)("div", {
            children: kZ("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, HZ.jsx)(pQ, {
            className: "GameInformationButton",
            padDefaultFocus: Df,
            disabled: jZ.requested,
            onClick: () => {
              JQ()
            },
            children: (0, HZ.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Df && !jZ.requested && (0, HZ.jsxs)(HZ.Fragment, {
                children: [(0, HZ.jsx)(xZ.d, {
                  name: "play"
                }), " "]
              }), (0, hQ.e)(kZ, jZ, "homePage:quickPlay")]
            })
          })
        });
      (0, zZ.useEffect)((() => {
        if (!Gf || YZ) return;
        let ZZ = !0;
        const fZ = (0, Tf.v)(wZ.gameNameWithVariation);
        return tf.c.getGame(DZ, fZ).then((fZ => {
          ZZ && (fZ.takenDown ? gf({
            ownGame: fZ
          }) : Mf(fZ))
        })).catch((fZ => {
          const QZ = null !== (0, tf.f)(fZ);
          QZ || console.error("Failed to get Custom Game information", fZ), ZZ && (QZ ? gf({
            ownGame: null
          }) : (0, kf.navigateToHomePage)())
        })), tf.c.getFavouriteGames(DZ).then((QZ => {
          ZZ && Cf((ZZ => ({
            ...ZZ,
            isFavourite: QZ.includes(fZ)
          })))
        })).catch((fZ => {
          console.error("Failed to get favourite games", fZ), ZZ && rf(!0)
        })), () => {
          ZZ = !1
        }
      }), [Gf, YZ, wZ.gameNameWithVariation, Mf, DZ]), (0, zZ.useEffect)((() => {
        null !== Nf && dQ(kZ, Nf.ownGame)
      }), [Nf, kZ]);
      const qQ = !Gf && null === pf;

      function JQ(ZZ) {
        (0, hQ.j)(wZ.gameNameWithVariation, null !== ZZ && void 0 !== ZZ ? ZZ : null, "game_page", void 0 !== ZZ) || function(ZZ) {
          (0, zQ.f)();
          const fZ = void 0 === ZZ ? (0, xf.g)() : null;
          TZ(null !== fZ && void 0 !== fZ ? fZ : (0, nZ.d)(wZ.gameNameWithVariation, ZZ))
        }(ZZ)
      }(0, zZ.useEffect)((() => {
        qQ && (0, kf.navigateToHomePage)()
      }), [qQ]), (0, zZ.useEffect)((() => {
        if (!1 === Kf.canCreateCustomLobbies) return;
        let ZZ = !0;
        return null !== Kf.showWorldsInsteadOfCustomLobbies && !1 === YZ && (nf(!0), tf.c.getFavouriteLobbies(DZ).then((ZZ => {
          Wf(ZZ)
        })), tf.c.getOpenCustomLobbies(DZ, {
          gameNameWithVariation: Kf.showWorldsInsteadOfCustomLobbies ? "classic" : wZ.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Sf,
          onlyFavouriteLobbies: "favourite" === Sf
        }).then((fZ => {
          ZZ && (0, hZ.unstable_batchedUpdates)((() => {
            bf(fZ), nf(!1)
          }))
        })).catch((fZ => {
          console.error("Failed to get open custom lobbies", fZ), ZZ && nf(!1)
        }))), () => {
          ZZ = !1
        }
      }), [YZ, wZ, Sf, Kf.showWorldsInsteadOfCustomLobbies, Kf.canCreateCustomLobbies, DZ]);
      const cQ = (0, zZ.useCallback)((async ZZ => {
          try {
            if (!Af) return;
            Af.includes(ZZ) ? (tf.c.unfavouriteLobby(DZ, ZZ), Wf(Af.filter((fZ => fZ !== ZZ)))) : (tf.c.favouriteLobby(DZ, ZZ).catch((ZZ => {
              console.error("Failed to favourite lobby", ZZ)
            })), Wf([...Af, ZZ]))
          } catch (fZ) {
            console.error("Failed to like lobby", fZ)
          }
        }), [DZ, Af]),
        bQ = (null === af || void 0 === af ? void 0 : af.schematicId) === (0, Tf.v)(lZ.gameNameWithVariation) ? af : null,
        MQ = bQ && (0, MZ.A)(lZ.gameNameWithVariation, (ZZ => kZ(ZZ)), bQ);
      (0, Vf.i)(bQ && (0, MZ.x)(lZ.gameNameWithVariation, bQ));
      const XQ = Ef.featureFlags.canUseCustomLobbies && !0 === Kf.canCreateCustomLobbies;
      (0, zZ.useEffect)((() => {
        XQ && (0, Yf.f)()
      }), [XQ]);
      const EQ = (0, HZ.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, HZ.jsx)(PZ, {
          gameNameWithVariation: wZ.gameNameWithVariation
        })
      });
      return (0, HZ.jsx)(HZ.Fragment, {
        children: (0, HZ.jsxs)("article", {
          className: uZ()("GameInformation", {
            GameInformationFadeIn: vf,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (vZ = Kf.countdownInformation) || void 0 === vZ ? void 0 : vZ.type)
          }),
          children: [MQ && (0, HZ.jsx)(JZ.e, {
            meta: MQ
          }), (0, HZ.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, HZ.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, HZ.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, HZ.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, HZ.jsx)("div", {
                  className: uZ()("GameInformationTopBackgroundImage", rZ.i),
                  style: (0, rZ.e)(uf),
                  children: (0, HZ.jsx)(rZ.c, {
                    image: uf
                  })
                })]
              }), (0, HZ.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, HZ.jsx)(rQ.b, {
                  gamePage: !0
                }), (0, HZ.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, HZ.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, HZ.jsxs)("div", {
                      className: uZ()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Ff
                      }),
                      children: [Kf.badges.map((ZZ => (0, HZ.jsx)(aZ.d, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ZZ.type}`,
                        children: (0, HZ.jsx)(LZ.e, {
                          badge: ZZ
                        })
                      }, ZZ.type))), Gf && (0, HZ.jsx)(aZ.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, HZ.jsx)(SZ.c, {
                          text: (0, sZ.tb)({
                            type: "playerCrafted"
                          })
                        })
                      }), Kf.category && (0, HZ.jsx)(aZ.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, HZ.jsx)(SZ.c, {
                          text: [{
                            str: (0, sZ.vb)(Kf.category).toUpperCase()
                          }]
                        })
                      }), null !== Kf.ccu && (0, HZ.jsxs)(aZ.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, HZ.jsx)(xZ.d, {
                          name: "user"
                        }), (0, QQ.M)(Kf.ccu), " online"]
                      }), null !== Kf.ownerSocialPreviewWithoutLocation && (0, HZ.jsxs)(aZ.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, HZ.jsx)("span", {
                          children: "Made by"
                        }), (0, HZ.jsx)(Of.h, {
                          playerSocialPreview: {
                            ...Kf.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Ff && (0, HZ.jsxs)(aZ.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, HZ.jsx)("span", {
                          children: "Made by"
                        }), (0, HZ.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Kf.favourites && (null !== Kf.isFavourite || Gf && !yf) && (0, HZ.jsx)(KZ.u, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== ef.current && (ef.current = !0, null !== Kf.isFavourite)) {
                              const ZZ = (0, Tf.v)(wZ.gameNameWithVariation);
                              let fZ;
                              Kf.isFavourite ? (fZ = -1, tf.c.unfavouriteGame(DZ, ZZ).catch((ZZ => {
                                console.error("Failed to get unfavourite game", ZZ)
                              })).finally((() => {
                                ef.current = !1
                              }))) : (fZ = 1, tf.c.favouriteGame(DZ, ZZ).catch((ZZ => {
                                console.error("Failed to get favourite game", ZZ)
                              })).finally((() => {
                                ef.current = !1
                              }))), Cf((ZZ => ({
                                ...ZZ,
                                isFavourite: !ZZ.isFavourite
                              }))), Cf((ZZ => ({
                                ...ZZ,
                                favourites: ZZ.favourites + fZ
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (XZ = Kf.isFavourite) && void 0 !== XZ && XZ,
                        disabled: null === Kf.isFavourite,
                        className: uZ()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Kf.isFavourite
                        })
                      }, null === Kf.isFavourite ? "pending" : "known"), Gf && !Ff && Ef.featureFlags.useSocialFeatures && !fQ && (0, HZ.jsx)(KQ.d, {
                        targetType: "customGame",
                        targetId: (0, Tf.v)(wZ.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), sQ && (Gf || (0, Bf.g)(sQ)) && (0, HZ.jsxs)(KZ.k, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          TZ((0, mf.v)(sQ))
                        },
                        children: [(0, HZ.jsx)(xZ.d, {
                          name: "star-christmas"
                        }), " ", kZ("studio:viewInStudio")]
                      }), Gf && DZ.playerHasRank("developer") && (0, HZ.jsxs)(KZ.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, aQ.d)({
                            schematicId: (0, Tf.v)(wZ.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, HZ.jsx)(xZ.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Gf && DZ.playerHasRank("developer") && (0, HZ.jsxs)(KZ.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          of.NotificationProvider.showCustomPopup({
                            body: () => (0, HZ.jsx)(yQ, {
                              schematicId: (0, Tf.v)(wZ.gameNameWithVariation),
                              gameName: Kf.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, HZ.jsx)(xZ.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (dZ = Kf.countdownInformation) || void 0 === dZ ? void 0 : dZ.type) && (0, HZ.jsxs)(aZ.d, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, HZ.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, HZ.jsx)(WZ.b, {
                            toTime: Kf.countdownInformation.countdownToTime
                          })]
                        }), (0, HZ.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Kf.countdownInformation.previewText
                        })]
                      })]
                    }, Ff ? "pending" : "shown"), (0, HZ.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, HZ.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, HZ.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Kf.title, " ", Kf.variationTitle && (null === (EZ = ZQ.e[wZ.gameNameWithVariation]) || void 0 === EZ ? void 0 : EZ.variationThumbnailUseBigRatio) && (0, HZ.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Kf.variationTitle
                          })]
                        })
                      }), Kf.listedVariations && Kf.listedVariations.length > 1 && (0, HZ.jsx)("div", {
                        className: uZ()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (tZ = ZQ.e[wZ.gameNameWithVariation]) || void 0 === tZ ? void 0 : tZ.variationThumbnailUseBigRatio
                        }),
                        children: Kf.listedVariations.map((ZZ => {
                          var fZ, QZ;
                          return (0, HZ.jsxs)(tQ, {
                            variation: ZZ,
                            isSelected: wZ.gameNameWithVariation === ZZ,
                            children: [null !== VZ && (0, HZ.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, HZ.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, HZ.jsx)(xZ.d, {
                                  name: "user"
                                }), " ", (0, QQ.M)(null !== (fZ = VZ[ZZ]) && void 0 !== fZ ? fZ : 0)]
                              })
                            }), (0, HZ.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: kZ(null !== (QZ = ZQ.e[ZZ].variationTitle) && void 0 !== QZ ? QZ : ZQ.e[ZZ].title)
                            }), (0, HZ.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, IZ.filterBadges)(ZQ.e[ZZ].badges).map((ZZ => (0, HZ.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ZZ.type,
                                children: (0, HZ.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, HZ.jsx)(LZ.e, {
                                    badge: ZZ
                                  })
                                })
                              }, ZZ.type)))
                            })]
                          }, ZZ)
                        }))
                      })]
                    }), Kf.description && (0, HZ.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Kf.description
                    })]
                  }), !Gf && (0, HZ.jsx)(Xf, {
                    gameNameWithVariation: wZ.gameNameWithVariation
                  }), (0, HZ.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, HZ.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Df && (0, HZ.jsx)(CZ.h, {
                        tooltipInner: (0, HZ.jsx)("div", {
                          children: kZ("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, HZ.jsx)(KZ.k, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            JQ(Pf)
                          },
                          children: (0, HZ.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, HZ.jsx)(xZ.d, {
                              name: "play"
                            }), " ", kZ("homePage:rejoinLobbyNumber", {
                              number: Pf
                            })]
                          })
                        })
                      }), Df && IQ]
                    }), (0, HZ.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Df && IQ, (0, HZ.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, HZ.jsx)(xZ.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, HZ.jsx)(qZ.e, {
                          className: "JoinLobbyInput",
                          placeholderText: kZ("homePage:lobbyName"),
                          maxLength: QQ.K,
                          domRef: Qf,
                          onValueChange: ZZ => {
                            ZZ = (0, QQ.ib)(ZZ), ff(ZZ)
                          },
                          onEnter: () => {
                            JQ(gQ.target)
                          }
                        }), (0, HZ.jsx)(KZ.d, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            JQ(gQ.target)
                          },
                          children: (0, HZ.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, HZ.jsx)("span", {
                              children: gQ.label
                            }), null !== gQ.reserveLabel && (0, HZ.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: gQ.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, HZ.jsxs)("section", {
                      className: uZ()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Hf
                      }),
                      children: [(0, HZ.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, HZ.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, HZ.jsx)(xZ.d, {
                            name: "clock-rotate-left"
                          }), Hf && (0, HZ.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: kZ("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, HZ.jsx)(vQ.c, {
                        lobbyGroups: [qf, zf],
                        onLobbyClick: ZZ => {
                          JQ(ZZ)
                        },
                        keyPrefix: wZ.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== GQ && (0, HZ.jsx)(eZ.b, {
                eventName: GQ,
                children: eQ && !Gf && (0, HZ.jsx)(zZ.Suspense, {
                  fallback: null,
                  children: (0, HZ.jsx)(eQ, {
                    gameNameWithVariation: wZ.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Kf.description && (0, HZ.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Kf.description
              }), eQ && null === GQ && !Gf && (0, HZ.jsx)(zZ.Suspense, {
                fallback: null,
                children: (0, HZ.jsx)(eQ, {
                  gameNameWithVariation: wZ.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), XQ && (0, HZ.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, HZ.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, HZ.jsxs)("div", {
                  className: uZ()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Kf.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Kf.showWorldsInsteadOfCustomLobbies && (0, HZ.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, HZ.jsx)(xZ.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, HZ.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, HZ.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), kZ("game:worlds")]
                    })]
                  }), !1 === Kf.showWorldsInsteadOfCustomLobbies && (0, HZ.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, HZ.jsx)(xZ.d, {
                      name: "joystick"
                    }), (0, HZ.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, HZ.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), kZ("homePage:customLobbies")]
                    })]
                  }), (0, HZ.jsx)(KZ.U, {
                    onClick: () => {
                      Lf("explore")
                    },
                    active: "explore" === Sf,
                    children: kZ("general:explore")
                  }), (0, HZ.jsx)(KZ.U, {
                    onClick: () => {
                      Lf("favourite")
                    },
                    active: "favourite" === Sf,
                    children: kZ("homePage:favouriteLobbies")
                  }), (0, HZ.jsx)(KZ.U, {
                    onClick: () => {
                      Lf("owned")
                    },
                    active: "owned" === Sf,
                    children: kZ("homePage:ownedLobbies")
                  })]
                }), (0, HZ.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, HZ.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, HZ.jsx)(NQ.b, {
                      label: "Create",
                      gameNameWithVariation: wZ.gameNameWithVariation,
                      onClick: () => {
                        (0, Yf.e)(wZ.gameNameWithVariation)
                      }
                    }), !0 === hf && (0, HZ.jsx)(NQ.g, {}), !1 === hf && (0, HZ.jsx)(CQ, {
                      customLobbies: Jf,
                      favouriteLobbies: Af,
                      toggleLikeLobby: cQ,
                      showReport: Ef.featureFlags.useSocialFeatures && "owned" !== Sf
                    })]
                  }), EQ]
                })]
              })
            })]
          }), !XQ && EQ]
        })
      })
    }

    function tQ(ZZ) {
      let {
        variation: fZ,
        isSelected: QZ,
        children: sZ
      } = ZZ;
      const NZ = ZQ.e[fZ],
        IZ = (0, pZ.j)(fZ, (0, pZ.l)(NZ)),
        CZ = (0, GZ.g)(IZ),
        KZ = (0, yZ.d)([(0, pZ.h)(fZ, (0, pZ.c)(NZ))]);
      return (0, HZ.jsxs)(aZ.d, {
        as: kf.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, MZ.x)(fZ),
        replace: !0,
        className: uZ()("GameInformationVariation", rZ.i, {
          SelectedGameInformationVariation: QZ
        }),
        onClick: ZZ => {
          if (!(0, Df.d)(ZZ)) return;
          const QZ = (0, oZ.j)(fZ);
          gZ.j.setItem(QZ, fZ)
        },
        onMouseEnter: KZ.start,
        onMouseLeave: KZ.cancel,
        onFocus: KZ.start,
        onBlur: KZ.cancel,
        style: null !== CZ.src ? {
          "--variation-art": `url(${CZ.src})`
        } : void 0,
        children: [(0, HZ.jsx)(rZ.c, {
          image: CZ
        }), sZ]
      })
    }
  },
  10638: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      e: () => NZ
    });
    var aZ = QZ(8405);
    const sZ = "#35436e",
      GZ = 3,
      pZ = "#35436e",
      yZ = 4.5;

    function rZ(ZZ) {
      return gZ(ZZ, sZ, GZ)
    }

    function NZ(ZZ) {
      return gZ(ZZ, pZ, yZ)
    }

    function gZ(ZZ, fZ, QZ) {
      const sZ = IZ((0, aZ.b)(fZ)),
        GZ = ZZ => {
          return fZ = IZ(ZZ), aZ = sZ, (Math.max(fZ, aZ) + .05) / (Math.min(fZ, aZ) + .05) >= QZ;
          var fZ, aZ
        },
        pZ = (0, aZ.b)(ZZ);
      if (GZ(pZ)) return ZZ;
      for (let yZ = 5; yZ < 100; yZ += 5) {
        const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
        if (GZ(ZZ)) return (0, aZ.d)(ZZ)
      }
      return "#ffffff"
    }

    function IZ(ZZ) {
      const [fZ, QZ, aZ] = ZZ.map((ZZ => {
        const fZ = ZZ / 255;
        return fZ <= .03928 ? fZ / 12.92 : ((fZ + .055) / 1.055) ** 2.4
      }));
      return .2126 * fZ + .7152 * QZ + .0722 * aZ
    }
  },
  10149: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => oZ
    });
    var aZ = QZ(74),
      sZ = QZ(1909),
      GZ = QZ(1957),
      pZ = QZ(3040),
      yZ = QZ(1422),
      rZ = QZ(1923),
      NZ = QZ(1794),
      gZ = QZ(1829),
      IZ = QZ(1360),
      CZ = QZ.n(IZ),
      KZ = QZ(10141),
      vZ = QZ(1395);

    function uZ(ZZ) {
      let {
        info: fZ,
        className: QZ
      } = ZZ;
      const {
        statusText: aZ,
        rowText: sZ
      } = (0, KZ.g)();
      return (0, vZ.jsxs)("div", {
        className: CZ()("GameApprovalInfoDetails", QZ),
        children: [(0, vZ.jsxs)("div", {
          className: CZ()("GameApprovalInfoSummary", fZ.overallPassed ? "Passed" : "Failed"),
          children: [(0, vZ.jsx)(gZ.d, {
            name: fZ.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, vZ.jsx)("span", {
            children: aZ(fZ.status)
          })]
        }), fZ.rows.length > 0 && (0, vZ.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: fZ.rows.map((ZZ => {
            const {
              label: fZ,
              value: QZ
            } = sZ(ZZ);
            return (0, vZ.jsxs)("div", {
              className: CZ()("GameApprovalInfoRow", ZZ.passed ? "Passed" : "Failed"),
              children: [(0, vZ.jsx)(gZ.d, {
                name: ZZ.passed ? "check" : "xmark"
              }), (0, vZ.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, vZ.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: fZ
                }), null !== QZ && (0, vZ.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: QZ
                })]
              })]
            }, ZZ.kind)
          }))
        })]
      })
    }
    var qZ = QZ(1509),
      zZ = QZ(1782),
      hZ = QZ(1599);

    function oZ(ZZ) {
      zZ.NotificationProvider.showCustomPopup({
        body: () => (0, vZ.jsx)(nZ, {
          ...ZZ
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function nZ(ZZ) {
      let {
        schematicId: fZ,
        canOverride: QZ,
        onApprovalChanged: IZ
      } = ZZ;
      const {
        t: CZ
      } = (0, qZ.J)(), {
        userContext: KZ
      } = (0, yZ.d)(), zZ = (0, pZ.b)(), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(null), [bZ, AZ] = (0, aZ.useState)(!1), WZ = (0, aZ.useCallback)((() => {
        cZ(null), GZ.c.getGameApprovalInfo(KZ, fZ).then((ZZ => {
          zZ.current && nZ(ZZ)
        })).catch((ZZ => {
          console.error("Failed to get game approval info", ZZ), zZ.current && cZ(CZ("studio:approvalLoadFailed"))
        }))
      }), [KZ, fZ, zZ, CZ]);
      (0, aZ.useEffect)((() => {
        WZ()
      }), [WZ]);
      const SZ = ZZ => {
        bZ || (AZ(!0), GZ.c.setGameApproval(KZ, fZ, ZZ).then((() => {
          null === IZ || void 0 === IZ || IZ(), zZ.current && WZ()
        })).catch((ZZ => {
          console.error("Failed to set game approval", ZZ)
        })).finally((() => {
          zZ.current && AZ(!1)
        })))
      };
      return (0, vZ.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, vZ.jsx)(hZ.d, {
          role: "heading",
          "aria-level": 1,
          children: CZ("studio:approvalTitle")
        }), !oZ && !JZ && (0, vZ.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, vZ.jsx)(rZ.d, {})
        }), JZ && (0, vZ.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: JZ
        }), oZ && (0, vZ.jsxs)(vZ.Fragment, {
          children: [(0, vZ.jsx)(uZ, {
            info: oZ
          }), QZ && (0, vZ.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== oZ.manualOverride && (0, vZ.jsx)(NZ.h, {
              tooltipInner: (0, vZ.jsx)("div", {
                children: CZ("studio:approvalApproveTooltip")
              }),
              children: (0, vZ.jsxs)(sZ.k, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  SZ(!0)
                },
                disabled: bZ,
                children: [(0, vZ.jsx)(gZ.d, {
                  name: "check"
                }), " ", CZ("studio:approvalApprove")]
              })
            }), !1 !== oZ.manualOverride && (0, vZ.jsx)(NZ.h, {
              tooltipInner: (0, vZ.jsx)("div", {
                children: CZ("studio:approvalDenyTooltip")
              }),
              children: (0, vZ.jsxs)(sZ.M, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  SZ(!1)
                },
                disabled: bZ,
                children: [(0, vZ.jsx)(gZ.d, {
                  name: "xmark"
                }), " ", CZ("studio:approvalDeny")]
              })
            }), null !== oZ.manualOverride && (0, vZ.jsx)(NZ.h, {
              tooltipInner: (0, vZ.jsx)("div", {
                children: CZ("studio:approvalClearOverrideTooltip")
              }),
              children: (0, vZ.jsxs)(sZ.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  SZ(null)
                },
                disabled: bZ,
                children: [(0, vZ.jsx)(gZ.d, {
                  name: "arrows-rotate"
                }), " ", CZ("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  10141: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      g: () => pZ
    });
    var aZ = QZ(167),
      sZ = QZ(1509);
    const GZ = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function pZ() {
      const {
        t: ZZ,
        selectedLanguage: fZ
      } = (0, sZ.J)();
      return {
        statusText: fZ => ZZ(GZ[fZ]),
        rowText: QZ => {
          const GZ = (ZZ, QZ) => (0, aZ.W)((0, sZ.r)(fZ.code, ZZ), 0, QZ),
            pZ = (fZ, QZ) => null === QZ ? fZ : ZZ("studio:approvalWithMinDays", {
              value: fZ,
              days: QZ
            });
          switch (QZ.kind) {
            case "ownerAccountAge": {
              const fZ = QZ.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ZZ("studio:approvalAccountAgeLabel"),
                value: pZ(ZZ(fZ, {
                  age: GZ(fZ, QZ.accountAgeMs)
                }), QZ.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ZZ("studio:approvalSinceUnbannedLabel"), value: pZ(QZ.sinceMs < 0 ? ZZ("studio:approvalStillBannedOrMuted") : GZ("studio:approvalSinceUnbannedLabel", QZ.sinceMs), QZ.minDays)
              };
            case "reportHold": {
              const {
                detail: fZ
              } = QZ;
              if (null === fZ) return {
                label: ZZ("studio:approvalUnderInvestigation"),
                value: null
              };
              const aZ = fZ.weightedReporters.toFixed(1),
                sZ = fZ.threshold.toFixed(1),
                pZ = ZZ("studio:approvalReportHoldLabel", {
                  hours: fZ.windowHours
                });
              if (null === fZ.heldUntil) return {
                label: pZ,
                value: ZZ("studio:approvalReportHoldValue", {
                  weightedReporters: aZ,
                  threshold: sZ
                })
              };
              const yZ = "studio:approvalReportHoldValueHeld";
              return {
                label: pZ,
                value: ZZ(yZ, {
                  weightedReporters: aZ,
                  threshold: sZ,
                  time: GZ(yZ, fZ.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function yZ(ZZ) {
      return null === ZZ.manualOverride && ZZ.rows.some((ZZ => "reportHold" === ZZ.kind && !ZZ.passed))
    }
  },
  13577: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => qZ,
      c: () => zZ
    });
    var aZ = QZ(459),
      sZ = QZ(913),
      GZ = QZ(164),
      pZ = QZ(1331),
      yZ = QZ(746),
      rZ = QZ(2637),
      NZ = QZ(3146),
      gZ = QZ(1957),
      IZ = QZ(1782),
      CZ = QZ(1428),
      KZ = QZ(13572),
      vZ = QZ(1970),
      uZ = QZ(1994);

    function qZ(ZZ, fZ) {
      const QZ = !0 === fZ.debugResult.gameRefused,
        GZ = QZ || fZ.code === aZ.n.REQUEST_TO_MATCHMAKING ? (0, KZ.m)(fZ.message) : null;
      if (null !== GZ) return JZ(ZZ, ZZ((0, KZ.s)(GZ)), ZZ(KZ.p[GZ])), !0;
      if (QZ) return async function(ZZ) {
        const {
          gameNameWithVariation: fZ,
          lobbyName: QZ,
          shownLobbyName: aZ
        } = rZ.gameBridge.latest("connectedGame"), sZ = "classic" === fZ && (0, yZ.A)(QZ) ? aZ : await (0, NZ.g)(ZZ, fZ, QZ);
        return "" !== sZ ? ZZ("general:cantJoinGame", {
          game: sZ
        }) : ZZ("general:cantJoinThisGame")
      }(ZZ).then((QZ => {
        JZ(ZZ, QZ, fZ.message)
      })), !0;
      const {
        joinFailure: pZ
      } = fZ.debugResult, gZ = "refused" === (null === pZ || void 0 === pZ ? void 0 : pZ.at) ? pZ.code : null;
      return gZ === sZ.d.reviewLobbyEmpty.code ? (JZ(ZZ, ZZ("general:cantJoinThisGame"), sZ.d.reviewLobbyEmpty.text), !0) : gZ === sZ.d.schematicNotPublished.code ? (async function(ZZ, fZ) {
        const QZ = hZ(),
          aZ = await nZ(QZ);
        if (null === aZ || aZ.gamePublished || !await async function(ZZ) {
            const fZ = await CZ.userContextManager.getCurrentUserContext();
            return !fZ.playerHasRank("developer") || fZ.getPlayerName() === ZZ.owner.name
          }(aZ)) return void JZ(ZZ, ZZ("general:cantJoinThisGame"), fZ);
        await oZ(ZZ, "rocket-launch", ZZ("studio:gameNotPublishedTitle", {
          game: aZ.name
        }), ZZ("studio:publishInStudio"), QZ)
      }(ZZ, fZ.message), !0) : (gZ === sZ.d.schematicBanned.code || gZ === sZ.d.customGameTakenDown.code) && (nZ(hZ()).then((fZ => {
        zZ(ZZ, fZ)
      })), !0)
    }

    function zZ(ZZ, fZ) {
      !0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.takenDown) ? JZ(ZZ, ZZ("general:cantJoinThisGame"), sZ.d.customGameTakenDown.text) : oZ(ZZ, "lock", ZZ("studio:gameTakenDownTitle", {
        game: fZ.name
      }), ZZ("studio:viewInStudio"), fZ.schematicId)
    }

    function hZ() {
      return (0, GZ.v)(rZ.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function oZ(ZZ, fZ, QZ, aZ, sZ) {
      !0 === await IZ.NotificationProvider.showPromptPopup({
        icon: fZ,
        title: QZ,
        confirmText: aZ,
        cancelText: ZZ("general:cancel")
      }).getResult() && (0, vZ.navigatePreserveSearch)((0, uZ.v)((0, pZ.c)(sZ), "manage"))
    }
    async function nZ(ZZ) {
      try {
        return await gZ.c.getGame(await CZ.userContextManager.getCurrentUserContext(), ZZ, !0)
      } catch (fZ) {
        return (0, gZ.e)(fZ) || console.error(`Failed to get game ${ZZ}`, fZ), null
      }
    }

    function JZ(ZZ, fZ, QZ) {
      IZ.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: fZ,
        subtitle: QZ,
        confirmText: ZZ("general:ok"),
        cancelText: ""
      })
    }
  },
  8405: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function sZ(ZZ) {
      return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
    }
    QZ.d(fZ, {
      b: () => sZ,
      d: () => aZ
    })
  },
  13572: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => rZ,
      g: () => pZ,
      i: () => gZ,
      m: () => IZ,
      p: () => KZ,
      s: () => CZ
    });
    var aZ = QZ(913),
      sZ = QZ(8518);

    function GZ(ZZ) {
      return pZ(ZZ) === aZ.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function pZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ ? ZZ.code : void 0
    }
    const yZ = new Set([aZ.d.failedConnectionArgs.code, aZ.d.failedConnectionArgs2.code, aZ.d.failedConnectionArgs4.code, aZ.d.failedConnectionArgs5.code]);

    function rZ(ZZ) {
      return "refused" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.at) && yZ.has(ZZ.code)
    }
    let NZ = 0;

    function gZ() {
      return NZ++, 1 === NZ ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function IZ(ZZ) {
      var fZ;
      return null !== (fZ = Object.keys(sZ.d).find((fZ => sZ.d[fZ] === ZZ))) && void 0 !== fZ ? fZ : null
    }

    function CZ(ZZ) {
      return "notWhitelisted" === ZZ ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const KZ = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13785: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    let aZ = null,
      sZ = null;

    function GZ() {
      return aZ ??= Promise.all([QZ.e(308), QZ.e(1)]).then((() => QZ(45027))).then((ZZ => (sZ = ZZ, ZZ)), (ZZ => {
        throw aZ = null, ZZ
      })), aZ
    }
  },
  13819: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      e: () => aZ
    });
    const aZ = "skyblockSkills",
      sZ = "skills_test_gym"
  },
  8518: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => NZ,
      d: () => pZ,
      e: () => sZ,
      g: () => IZ,
      i: () => CZ,
      j: () => qZ,
      m: () => rZ,
      n: () => aZ,
      p: () => KZ,
      q: () => vZ,
      s: () => uZ,
      w: () => GZ,
      x: () => yZ
    });
    const aZ = ["public", "unlisted", "private"],
      sZ = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      GZ = 20,
      pZ = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rZ = ["default", "customSchematic"],
      NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      gZ = ["survival", "peaceful", "creative"],
      IZ = ["default", "flat", "twoDimensions", "skyGrid"],
      CZ = ["dayNight", "fallDamage", "survivalGuns"],
      KZ = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function vZ(ZZ) {
      return gZ.includes(ZZ)
    }

    function uZ(ZZ) {
      return IZ.includes(ZZ)
    }
    const qZ = ["global", "perLobby", "none"]
  },
  13791: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  13799: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  13804: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  9991: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  1e4: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10006: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  13809: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  13812: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);