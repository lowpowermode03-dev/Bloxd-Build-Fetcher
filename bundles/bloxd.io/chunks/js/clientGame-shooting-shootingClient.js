export const id = 31;
export const ids = [31];
export const modules = {
  67307: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => pa
    });
    var EU = aU(76);
    const cU = "shootingLobby",
      XU = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var dU = aU(5128),
      HU = aU(67055),
      sU = aU(67047),
      hU = aU(66675),
      DU = aU(1423),
      vU = aU.n(DU),
      AU = aU(1932),
      nU = aU(43388),
      MU = aU(1609),
      KU = aU(66690),
      VU = aU(66694),
      bU = aU(153);
    const CU = "shootingOverlays:";

    function rU(UU, pU) {
      var aU;
      return "tdm" === pU && qU(UU) ? XU[UU] : null !== (aU = (0, bU.kb)(UU)) && void 0 !== aU ? aU : "#ffffff"
    }

    function TU(UU, pU) {
      return {
        "--team": rU(UU, pU)
      }
    }
    const fU = {
        Red: `${CU}teamRed`,
        Blue: `${CU}teamBlue`
      },
      WU = {
        diamonds: `${CU}mutation_diamonds`,
        explosives: `${CU}mutation_explosives`,
        gungame: `${CU}mutation_gungame`
      };

    function qU(UU) {
      return Object.hasOwn(XU, UU)
    }
    const lU = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function RU(UU) {
      return lU[UU]
    }
    var FU = aU(66698),
      PU = aU(1455);
    const IU = ["Red", "Blue"],
      ZU = {
        streak: `${CU}scoreIs_streak`,
        diamonds: `${CU}scoreIs_diamonds`,
        kills: `${CU}scoreIs_kills`
      };

    function xU(UU) {
      var pU;
      let {
        store: aU,
        variation: EU
      } = UU;
      const {
        t: cU
      } = (0, MU.J)(), XU = (0, FU.h)(aU, "leaderboard"), dU = (0, FU.h)(aU, "hud"), [, HU = "lobby", , sU = "normal", , , hU = "", , , DU = null] = null !== (pU = dU.wire) && void 0 !== pU ? pU : [], bU = (0, nU.g)("match" === HU ? dU.endsAt : 0), rU = (0, VU.m)(), TU = "tdm" === EU, qU = "normal" === sU ? null : WU[sU], lU = "Blue" === hU ? [...IU].reverse() : IU, xU = UU => "tdm" !== (null === DU || void 0 === DU ? void 0 : DU[0]) ? 0 : "Red" === UU ? DU[1] : DU[2];
      return (0, PU.jsxs)(KU.e, {
        titleId: "shootingBoardTitle",
        title: cU(TU ? `${CU}teamDeathmatch` : `${CU}freeForAll`),
        className: vU()({
          ShootingBoardFfa: !TU
        }),
        meta: (0, PU.jsxs)(PU.Fragment, {
          children: [qU && (0, PU.jsx)("span", {
            children: cU(qU)
          }), "match" === HU && (0, PU.jsxs)("span", {
            children: [(0, PU.jsx)(AU.d, {
              name: "stopwatch"
            }), " ", (0, nU.c)(bU)]
          })]
        }),
        footer: (0, PU.jsxs)(PU.Fragment, {
          children: [(0, PU.jsx)("span", {
            children: cU(ZU[RU(sU)])
          }), (0, PU.jsx)("span", {
            children: cU(`${CU}kdLegend`)
          })]
        }),
        children: [TU && lU.map((UU => (0, PU.jsx)(zU, {
          title: cU(fU[UU]),
          team: {
            id: UU,
            score: xU(UU),
            mine: UU === hU
          },
          rows: XU.filter((pU => pU[2] === UU)),
          localId: rU
        }, UU))), !TU && (0, PU.jsx)(zU, {
          title: cU(`${CU}players`),
          team: null,
          rows: XU,
          localId: rU
        })]
      })
    }

    function zU(UU) {
      let {
        title: pU,
        team: aU,
        rows: EU,
        localId: cU
      } = UU;
      const {
        t: XU
      } = (0, MU.J)(), dU = (0, VU.u)(), HU = [{
        key: "name",
        header: (0, PU.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, PU.jsxs)("span", {
            children: [pU, (null === aU || void 0 === aU ? void 0 : aU.mine) && (0, PU.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", XU(`${CU}you`)]
            })]
          }), aU && (0, PU.jsx)("b", {
            children: aU.score
          })]
        })
      }, {
        key: "kills",
        header: (0, PU.jsx)("abbr", {
          title: XU(`${CU}kills`),
          children: XU(`${CU}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, PU.jsx)("abbr", {
          title: XU(`${CU}deaths`),
          children: XU(`${CU}deathsShort`)
        })
      }, {
        key: "score",
        header: XU(`${CU}score`)
      }];
      return (0, PU.jsx)(KU.d, {
        columns: HU,
        teamStyle: aU ? TU(aU.id, "tdm") : void 0,
        rows: EU,
        getRowKey: UU => UU[0],
        renderRow: (UU, pU) => {
          const [EU, XU, HU, sU, hU, DU, AU] = UU, nU = pU + 1;
          return (0, PU.jsx)(KU.c, {
            playerId: EU,
            name: dU(XU),
            mine: EU === cU,
            dead: !AU,
            style: aU ? void 0 : TU(HU, "ffa"),
            lead: !aU && (0, PU.jsx)("span", {
              className: vU()("ShootingBoardPlace", `Place${nU}`),
              children: nU
            }),
            values: [sU, hU, DU]
          })
        }
      })
    }
    var BU = aU(66706);

    function uU(UU) {
      return `shooting:${UU}`
    }
    class YU extends FU.e {
      constructor() {
        super(uU, {
          hud: {
            wire: null,
            endsAt: 0,
            spawnProtectionEndsAt: 0
          },
          lobby: {
            wire: ["none"],
            startsAt: 0
          },
          roundEnd: {
            wire: ["none"],
            lobbyAt: 0
          },
          leaderboard: [],
          killfeed: [],
          kill: null,
          tier: null,
          death: null
        })
      }
      bA(UU, pU) {
        switch (UU) {
          case "shootingHud":
            return this.receiveHud(pU), !0;
          case cU: {
            const UU = pU;
            return this.set("lobby", {
              wire: UU,
              startsAt: "lobby" === UU[0] ? (0, BU.e)(UU[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const UU = pU;
            return this.set("roundEnd", {
              wire: UU,
              lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", pU), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(pU)]), !0;
          case "shootingEvent":
            return this.receiveEvent(pU), !0;
          default:
            return !1
        }
      }
      receiveHud(UU) {
        var pU;
        const aU = this.get("hud"),
          EU = (null === (pU = aU.wire) || void 0 === pU ? void 0 : pU[1]) === UU[1];
        aU.wire && !EU && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: UU,
          endsAt: (0, BU.e)(UU[4], EU ? aU.endsAt : 0),
          spawnProtectionEndsAt: 0 === UU[13] ? 0 : (0, BU.e)(UU[13], aU.spawnProtectionEndsAt)
        })
      }
      receiveEvent(UU) {
        switch (UU[0]) {
          case "kill":
            this.set("kill", this.entry(UU));
            break;
          case "tier":
            this.set("tier", this.entry(UU));
            break;
          case "death":
            this.set("death", this.entry(UU))
        }
      }
    }
    var NU = aU(66714),
      LU = aU(66717),
      GU = aU(66736);

    function SU(UU) {
      var pU;
      let {
        store: aU,
        votes: EU,
        variation: cU
      } = UU;
      const {
        t: XU
      } = (0, MU.J)(), dU = (0, FU.h)(aU, "lobby");
      if ("lobby" !== dU.wire[0]) return null;
      const HU = dU.wire;
      return (0, PU.jsx)(NU.b, {
        status: (0, PU.jsx)(iU, {
          wire: HU,
          startsAt: dU.startsAt,
          variation: cU
        }),
        cards: HU[9].length > 0 && (0, PU.jsx)(GU.c, {
          maps: HU[9],
          myVoteWeight: null !== (pU = HU[10]) && void 0 !== pU ? pU : 1,
          mapAdd: HU[11],
          votes: EU,
          imageDir: "shooting",
          mutationLabel: UU => "normal" === UU ? null : XU(WU[UU])
        })
      })
    }
    const iU = (0, EU.memo)((function(UU) {
      let {
        wire: pU,
        startsAt: aU,
        variation: EU
      } = UU;
      const {
        t: cU
      } = (0, MU.J)(), [, XU, , dU, HU, sU, hU, DU, vU] = pU;
      return (0, PU.jsxs)(LU.j, {
        waiting: "waiting" === XU,
        startsAt: aU,
        children: ["tdm" === EU && (0, PU.jsxs)(PU.Fragment, {
          children: [(0, PU.jsx)(LU.d, {
            label: cU(fU.Blue),
            count: hU,
            cap: DU,
            mine: "Blue" === vU,
            style: TU("Blue", "tdm")
          }), (0, PU.jsx)(LU.l, {
            onPad: "" !== vU
          }), (0, PU.jsx)(LU.d, {
            label: cU(fU.Red),
            count: sU,
            cap: DU,
            mine: "Red" === vU,
            style: TU("Red", "tdm")
          })]
        }), "ffa" === EU && (0, PU.jsx)(LU.g, {
          count: dU,
          max: HU
        })]
      })
    }));
    var jU = aU(28),
      eU = aU(2010),
      QU = aU(5093);
    const tU = "CubeWarfareLoneOfferCovered";

    function JU(UU) {
      var pU, aU;
      let {
        store: cU,
        votes: XU
      } = UU;
      const dU = null !== (pU = null === (aU = (0, QU.h)("customButtons")) || void 0 === aU ? void 0 : aU.some((UU => "findFullerMatch" === UU.id))) && void 0 !== pU && pU,
        HU = (0, eU.e)(hU.c, XU.getView()),
        {
          isTouchScreen: sU,
          loadingOverlayVisible: DU
        } = (0, jU.o)(["isTouchScreen", "loadingOverlayVisible"]),
        vU = (0, EU.useRef)(!1),
        AU = yU(),
        nU = dU && !HU.hidden,
        MU = (0, FU.h)(cU, "lobby").wire;
      return kU("CubeWarfareLoneOfferPlace", "lobby" === MU[0] && !0 === MU[12]), kU("CubeWarfareLoneOffer", dU), (0, EU.useEffect)((() => {
        vU.current = dU && XU.getView().hidden
      }), [dU, XU]), (0, EU.useEffect)((() => {
        if (!nU) return;
        const UU = document.body.classList;
        UU.add(tU);
        const pU = () => {
          const pU = oU();
          if (!0 === pU && sU && !vU.current && !AU() && null === document.querySelector(".MapVoteStrip .MapVoteCards[hidden]")) return vU.current = !0, void XU.setHidden(!0);
          UU.toggle(tU, !1 !== pU)
        };
        let aU = 0,
          EU = 0;
        const cU = () => {
            pU(), aU = performance.now() < EU ? requestAnimationFrame(cU) : 0
          },
          dU = () => {
            EU = performance.now() + 600, 0 === aU && (aU = requestAnimationFrame(cU))
          },
          HU = () => {
            UU.add(tU), dU()
          };
        dU();
        const hU = setInterval(pU, 250);
        return window.addEventListener("resize", HU), () => {
          clearInterval(hU), cancelAnimationFrame(aU), window.removeEventListener("resize", HU), UU.remove(tU)
        }
      }), [nU, DU, sU, XU, AU]), null
    }

    function yU() {
      const UU = (0, EU.useRef)(-1 / 0),
        pU = (0, EU.useRef)(-1 / 0);
      return (0, EU.useEffect)((() => {
        const aU = pU => {
            pU.target instanceof Element && pU.target.closest(".MapVoteOverlay") && (UU.current = performance.now())
          },
          EU = () => {
            pU.current = performance.now()
          };
        return window.addEventListener("pointerdown", aU, {
          capture: !0
        }), window.addEventListener("pointerup", EU, {
          capture: !0
        }), window.addEventListener("pointercancel", EU, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", aU, {
            capture: !0
          }), window.removeEventListener("pointerup", EU, {
            capture: !0
          }), window.removeEventListener("pointercancel", EU, {
            capture: !0
          })
        }
      }), []), (0, EU.useCallback)((() => {
        const aU = performance.now() - UU.current;
        return aU < 1500 || pU.current < UU.current && aU < 1e4
      }), [])
    }

    function kU(UU, pU) {
      (0, EU.useLayoutEffect)((() => {
        if (pU) return document.body.classList.add(UU), () => {
          document.body.classList.remove(UU)
        }
      }), [UU, pU])
    }

    function oU() {
      var UU;
      const pU = null === (UU = document.querySelector(".MapVoteStrip")) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      if (!pU) return !1;
      const aU = [...document.querySelectorAll(".CustomIcon, .CustomIconDescription")].map((UU => UU.getBoundingClientRect())).filter((UU => UU.height > 0));
      return 0 === aU.length ? null : aU.some((UU => pU.left - 4 < UU.right && UU.left < pU.right + 4 && pU.top - 4 < UU.bottom && UU.top < pU.bottom + 4))
    }
    var gU = aU(43300),
      mU = aU(7462),
      wU = aU(2926),
      OU = aU(1651),
      Up = aU(66745);
    const pp = (0, EU.memo)((function(UU) {
      let {
        wire: pU,
        endsAt: aU,
        leaderboard: cU
      } = UU;
      const {
        t: XU
      } = (0, MU.J)(), {
        isTouchScreen: dU
      } = (0, jU.o)(["isTouchScreen"]), [HU, sU] = (0, EU.useState)(null), [hU, DU] = (0, EU.useState)(null), {
        top: vU
      } = (0, mU.N)(hU, HU, dU);
      (0, Up.d)(HU, vU);
      const [, , AU, nU, , KU, VU, bU, CU, rU, TU] = pU, fU = KU > 0 ? XU("cubeWarfareHud:firstTo", {
        target: KU
      }) : XU("cubeWarfareHud:timeLeft");
      return (0, PU.jsxs)("div", {
        ref: sU,
        className: "CubeWarfareScoreBarContainer",
        style: null === vU ? void 0 : {
          top: vU
        },
        children: [(0, PU.jsxs)("div", {
          ref: DU,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === rU[0] && (0, PU.jsx)(cp, {
            myTeam: VU,
            redScore: rU[1],
            blueScore: rU[2],
            leaderboard: cU,
            target: "diamonds" === nU ? KU : 0,
            clock: (0, PU.jsx)(Ep, {
              endsAt: aU,
              label: fU
            })
          }), "ffa" === rU[0] && (0, PU.jsx)(Xp, {
            myTeam: VU,
            myScore: CU,
            myRank: rU[1],
            playerCount: rU[2],
            leader: rU[3],
            second: rU[4],
            spectating: bU,
            target: KU,
            clock: (0, PU.jsx)(Ep, {
              endsAt: aU,
              label: fU
            })
          })]
        }), null !== TU && (0, PU.jsxs)(ap, {
          children: [(0, PU.jsx)("span", {
            children: XU("cubeWarfareHud:gungameKills", {
              kills: TU[0],
              target: KU
            })
          }), "" !== TU[2] && (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, PU.jsx)("span", {
              children: XU("cubeWarfareHud:nextWeapon")
            }), (0, PU.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, PU.jsx)(wU.d, {
                itemName: TU[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === TU && "diamonds" === nU && (0, PU.jsxs)(ap, {
          children: [(0, PU.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, PU.jsx)(wU.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, PU.jsx)("span", {
            children: XU("cubeWarfareHud:collectDiamonds")
          })]
        }), null === TU && "diamonds" !== nU && "tdm" === AU && !bU && (0, PU.jsxs)(ap, {
          children: [(0, PU.jsx)("span", {
            children: XU("cubeWarfareHud:yourScore")
          }), (0, PU.jsx)("b", {
            children: CU
          })]
        })]
      })
    }));

    function ap(UU) {
      let {
        children: pU
      } = UU;
      return (0, PU.jsx)(OU.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: pU
      })
    }

    function Ep(UU) {
      let {
        endsAt: pU,
        label: aU
      } = UU;
      const EU = (0, nU.g)(pU);
      return (0, PU.jsxs)(OU.e, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, PU.jsx)("div", {
          className: vU()("CubeWarfareClockTime", {
            Urgent: EU < 60
          }),
          children: (0, nU.c)(EU)
        }), (0, PU.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: aU
        })]
      })
    }

    function cp(UU) {
      const {
        t: pU
      } = (0, MU.J)(), aU = pU => UU.leaderboard.filter((UU => UU[2] === pU)), EU = {
        team: "Red",
        name: pU(fU.Red),
        score: UU.redScore,
        members: aU("Red")
      }, cU = {
        team: "Blue",
        name: pU(fU.Blue),
        score: UU.blueScore,
        members: aU("Blue")
      }, [XU, dU] = "Blue" === UU.myTeam ? [cU, EU] : [EU, cU], HU = (aU, EU) => (0, PU.jsxs)(OU.e, {
        level: 3,
        surface: "hud",
        className: vU()("CubeWarfareSide", EU, `Team-${aU.team}`, {
          Mine: aU.team === UU.myTeam
        }),
        style: TU(aU.team, "tdm"),
        children: [aU.team === UU.myTeam && (0, PU.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: pU("shootingOverlays:you")
        }), (0, PU.jsx)("div", {
          className: "CubeWarfareHeads",
          children: aU.members.map((UU => {
            let [pU, , , , , , aU] = UU;
            return (0, PU.jsx)("span", {
              className: vU()("CubeWarfareHead", {
                Dead: !aU
              }),
              children: (0, PU.jsx)(VU.e, {
                playerId: pU
              })
            }, pU)
          }))
        }), (0, PU.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, PU.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, PU.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: aU.name
            })
          }), (0, PU.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: aU.score
          })]
        }), (0, PU.jsx)(dp, {
          score: aU.score,
          target: UU.target
        })]
      });
      return (0, PU.jsxs)(PU.Fragment, {
        children: [HU(XU, "Left"), UU.clock, HU(dU, "Right")]
      })
    }

    function Xp(UU) {
      var pU;
      const {
        t: aU
      } = (0, MU.J)(), EU = (0, VU.u)(), cU = null !== (pU = UU.second) && void 0 !== pU ? pU : UU.spectating || UU.playerCount > 1 ? UU.leader : null;
      return (0, PU.jsxs)(PU.Fragment, {
        children: [!UU.spectating && (0, PU.jsxs)(OU.e, {
          level: 3,
          surface: "hud",
          className: vU()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, bU.kb)(UU.myTeam)
          },
          children: [(0, PU.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: aU("shootingOverlays:you")
          }), (0, PU.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, PU.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, PU.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: aU("cubeWarfareHud:rank", {
                  rank: UU.myRank
                })
              })
            }), (0, PU.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: UU.myScore
            })]
          }), (0, PU.jsx)(dp, {
            score: UU.myScore,
            target: UU.target
          })]
        }), UU.clock, null !== cU && (0, PU.jsxs)(OU.e, {
          level: 3,
          surface: "hud",
          className: vU()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, PU.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, PU.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, PU.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== UU.second ? aU("cubeWarfareHud:second") : aU("cubeWarfareHud:leader")
              }), (0, PU.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: EU(cU[1])
              })]
            }), (0, PU.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: cU[2]
            })]
          }), (0, PU.jsx)(dp, {
            score: cU[2],
            target: UU.target
          })]
        })]
      })
    }

    function dp(UU) {
      let {
        score: pU,
        target: aU
      } = UU;
      return (0, PU.jsx)("div", {
        className: vU()("CubeWarfareStrip", {
          Progress: aU > 0
        }),
        children: aU > 0 && (0, PU.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,pU/aU)})`
          }
        })
      })
    }
    var Hp = aU(43370);
    const sp = (0, EU.memo)((function(UU) {
      let {
        wire: pU
      } = UU;
      const {
        isTouchScreen: aU
      } = (0, jU.o)(["isTouchScreen"]);
      return aU ? (0, PU.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, PU.jsx)(hp, {
          wire: pU,
          touch: !0
        })
      }) : (0, PU.jsx)(Hp.d, {
        placement: "bottomLeft",
        children: (0, PU.jsx)(hp, {
          wire: pU
        })
      })
    }));

    function hp(UU) {
      let {
        wire: pU,
        touch: aU = !1
      } = UU;
      const {
        t: EU
      } = (0, MU.J)(), cU = pU[11], XU = pU[12], dU = XU.findIndex((UU => {
        let [, pU] = UU;
        return cU < pU
      }));
      return (0, PU.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, PU.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, PU.jsx)(AU.d, {
            name: "crosshairs"
          }), cU]
        }), XU.map(((UU, pU) => {
          let [HU, sU, hU, DU, nU] = UU;
          const MU = cU >= sU,
            KU = 0 === pU ? 0 : XU[pU - 1][1],
            VU = MU ? 1 : pU === dU ? Math.max(0, (cU - KU) / (sU - KU)) : 0;
          return (0, PU.jsxs)("div", {
            className: vU()("CubeWarfarePerk", {
              Active: nU,
              Reached: MU,
              Next: pU === dU
            }),
            children: [(0, PU.jsxs)(OU.e, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!MU && (0, PU.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${VU})`
                }
              }), (0, PU.jsx)(AU.d, {
                name: DU || "lock"
              })]
            }), (0, PU.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, PU.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: hU || EU("cubeWarfareHud:tier", {
                  tier: HU
                })
              }), (0, PU.jsxs)("small", {
                children: [MU && EU(nU ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !MU && !aU && EU("cubeWarfareHud:toGo", {
                  count: sU - cU
                }), !MU && aU && (0, PU.jsxs)(PU.Fragment, {
                  children: [(0, PU.jsx)(AU.d, {
                    name: "crosshairs"
                  }), " ", sU]
                })]
              })]
            })]
          }, HU)
        }))]
      })
    }
    var Dp = aU(66753);
    const vp = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Ap(UU) {
      let {
        store: pU
      } = UU;
      const aU = Vp((0, FU.h)(pU, "kill"), 2500),
        EU = (0, VU.u)();
      return aU ? (0, PU.jsx)(Mp, {
        victimName: EU(aU.wire[2]),
        headshot: aU.wire[4],
        killsThisLife: aU.wire[5],
        gold: aU.wire[6]
      }, aU.seq) : null
    }

    function np(UU) {
      let {
        store: pU
      } = UU;
      const aU = Vp((0, FU.h)(pU, "tier"), 3500);
      return aU ? (0, PU.jsx)(Kp, {
        tier: aU.wire[1],
        perk: aU.wire[2],
        icon: aU.wire[3]
      }, aU.seq) : null
    }

    function Mp(UU) {
      let {
        victimName: pU,
        headshot: aU,
        killsThisLife: EU,
        gold: cU
      } = UU;
      const {
        t: XU
      } = (0, MU.J)(), dU = vp[Math.min(EU, vp.length - 1)];
      return (0, PU.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [dU && (0, PU.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: XU(dU)
        }), (0, PU.jsxs)(OU.e, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, PU.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: XU("cubeWarfareHud:eliminated")
          }), (0, PU.jsx)("span", {
            className: "CubeWarfareKillName",
            children: pU
          })]
        }), (0, PU.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [cU > 0 && (0, PU.jsxs)(OU.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${cU}`, (0, PU.jsx)(AU.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), aU && (0, PU.jsxs)(OU.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, PU.jsx)(AU.d, {
              name: "crosshairs"
            }), XU("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Kp(UU) {
      let {
        tier: pU,
        perk: aU,
        icon: EU
      } = UU;
      const {
        t: cU
      } = (0, MU.J)();
      return (0, PU.jsxs)(OU.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, PU.jsx)(OU.e, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, PU.jsx)(AU.d, {
            name: EU || "crosshairs"
          })
        }), (0, PU.jsxs)("div", {
          children: [(0, PU.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: cU("cubeWarfareHud:tierReached", {
              tier: pU
            })
          }), (0, PU.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: aU ? cU("cubeWarfareHud:perkActive", {
              perk: aU
            }) : cU("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Vp(UU, pU) {
      return (0, Dp.e)(UU ? UU.at + pU : 0), UU && performance.now() - UU.at < pU ? UU : null
    }

    function bp() {
      var UU, pU;
      const aU = null === (UU = (0, QU.h)("currencyAmounts")) || void 0 === UU || null === (pU = UU.gold) || void 0 === pU ? void 0 : pU.amount,
        [cU, XU] = (0, EU.useState)(0),
        dU = (0, EU.useRef)(aU);
      return (0, EU.useEffect)((() => {
        void 0 !== aU && void 0 !== dU.current && aU > dU.current && XU((UU => UU + 1)), dU.current = aU
      }), [aU]), void 0 === aU ? null : (0, PU.jsx)(Hp.d, {
        placement: "statBars",
        children: (0, PU.jsxs)(OU.e, {
          level: 3,
          surface: "hud",
          className: vU()("CubeWarfareWallet SmallTextBold", {
            Bump: cU > 0
          }),
          children: [(0, PU.jsx)(AU.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), aU]
        }, cU)
      })
    }

    function Cp(UU) {
      let {
        endsAt: pU
      } = UU;
      return 0 === pU ? null : (0, PU.jsx)(Tp, {
        endsAt: pU
      }, pU)
    }

    function rp(UU) {
      let {
        endsAt: pU
      } = UU;
      return (0, Dp.e)(pU), pU <= performance.now() ? null : (0, PU.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Tp(UU) {
      let {
        endsAt: pU
      } = UU;
      const {
        t: aU
      } = (0, MU.J)(), [cU] = (0, EU.useState)((() => Math.max(0, pU - performance.now())));
      return (0, Dp.e)(pU), pU <= performance.now() ? null : (0, PU.jsxs)(OU.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, PU.jsx)(AU.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, PU.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [aU("cubeWarfareHud:spawnProtected"), (0, PU.jsx)("small", {
            children: aU("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, PU.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${cU}ms`
          }
        })]
      })
    }
    var fp = aU(66749),
      Wp = aU(2724);
    const qp = UU => {
      var pU;
      const aU = null === (pU = UU.attributes.customAttributes) || void 0 === pU ? void 0 : pU.shotsLeft;
      return "number" === typeof aU && UU.clipSize ? (0, PU.jsx)(lp, {
        item: UU,
        shotsLeft: aU,
        clipSize: UU.clipSize
      }) : null
    };

    function lp(UU) {
      let {
        item: pU,
        shotsLeft: aU,
        clipSize: EU
      } = UU;
      const {
        t: cU
      } = (0, MU.J)(), XU = Rp(aU, EU, pU.instance), dU = aU <= Math.ceil(.25 * EU);
      return (0, PU.jsx)(Hp.d, {
        placement: "statBars",
        children: (0, PU.jsxs)(OU.e, {
          level: 3,
          surface: "hud",
          className: vU()("CubeWarfareAmmo", {
            Low: dU,
            Reloading: null !== XU
          }),
          children: [null === XU && (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: aU
            }), (0, PU.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${EU}`
            })]
          }), null !== XU && (0, PU.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [cU("cubeWarfareHud:reloading"), (0, PU.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${XU.ms}ms`
              }
            }, XU.key)]
          }), (0, PU.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, PU.jsx)(wU.d, {
              itemName: pU.name,
              amount: 0,
              gunTransform: "none"
            })
          }), dU && null === XU && (0, PU.jsx)(Wp.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Rp(UU, pU, aU) {
      const [cU, XU] = (0, EU.useState)(null), dU = (0, EU.useRef)(UU), HU = (0, EU.useRef)(0);
      return (0, eU.c)("middleScreenBarInitiate", (UU => {
        let {
          duration: aU
        } = UU;
        aU >= 400 && dU.current < pU && XU({
          key: ++HU.current,
          ms: aU
        })
      })), (0, eU.c)("middleScreenBarRemove", (() => {
        XU(null)
      })), (0, EU.useEffect)((() => {
        const pU = UU > dU.current;
        dU.current = UU, pU && XU(null)
      }), [UU]), (0, EU.useEffect)((() => {
        XU(null)
      }), [aU]), (0, EU.useEffect)((() => {
        if (!cU) return;
        const UU = window.setTimeout((() => {
          XU(null)
        }), cU.ms);
        return () => {
          window.clearTimeout(UU)
        }
      }), [cU]), cU
    }

    function Fp(UU) {
      let {
        store: pU
      } = UU;
      const aU = (0, FU.h)(pU, "hud"),
        EU = (0, FU.h)(pU, "leaderboard"),
        cU = (0, VU.q)();
      Ip(pU);
      const XU = aU.wire;
      if (!XU || "match" !== XU[1] || cU) return null;
      const dU = !XU[7];
      return (0, PU.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, PU.jsx)(pp, {
          wire: XU,
          endsAt: aU.endsAt,
          leaderboard: EU
        }), dU && (0, PU.jsxs)(PU.Fragment, {
          children: [(0, PU.jsx)(sp, {
            wire: XU
          }), (0, PU.jsx)(Pp, {
            store: pU,
            protectionEndsAt: aU.spawnProtectionEndsAt
          }), (0, PU.jsx)(bp, {}), (0, PU.jsx)(rp, {
            endsAt: aU.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Pp(UU) {
      let {
        store: pU,
        protectionEndsAt: aU
      } = UU;
      const {
        isTouchScreen: EU
      } = (0, jU.o)(["isTouchScreen"]), cU = (0, eU.e)("aimingOverlay", "none"), XU = (0, PU.jsx)(Cp, {
        endsAt: aU
      }), dU = (0, PU.jsx)(np, {
        store: pU
      }), HU = (0, PU.jsx)(Ap, {
        store: pU
      });
      if (!EU) return (0, PU.jsxs)(fp.c, {
        place: "OverHotbar",
        children: [XU, dU, HU]
      });
      const sU = "sniper" === cU;
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsxs)(fp.c, {
          place: "AboveCrosshair",
          hidden: sU,
          children: [XU, HU]
        }), (0, PU.jsx)(fp.c, {
          place: "BelowCrosshair",
          hidden: sU,
          children: dU
        })]
      })
    }

    function Ip(UU) {
      (0, EU.useEffect)((() => {
        const pU = (0, gU.s)({
            headshot: (pU, aU) => {
              var EU;
              const cU = performance.now(),
                XU = UU.get("killfeed").findLast((UU => {
                  let {
                    at: EU,
                    wire: XU
                  } = UU;
                  return XU[0] === pU && XU[1] === aU && cU - EU < 3e3
                }));
              return null !== (EU = null === XU || void 0 === XU ? void 0 : XU.wire[3]) && void 0 !== EU && EU
            },
            streakLabel: UU => `\xd7${UU}`
          }),
          aU = (0, gU.r)(qp);
        return () => {
          pU(), aU()
        }
      }), [UU])
    }
    var Zp = aU(66765),
      xp = aU(467),
      zp = aU(1428),
      Bp = aU(2018),
      Yp = aU(66774),
      Np = aU(66761);

    function Lp(UU) {
      var pU;
      let {
        store: aU,
        variation: EU,
        state: cU
      } = UU;
      const {
        t: XU
      } = (0, MU.J)(), dU = (0, FU.h)(aU, "death"), HU = (0, FU.h)(aU, "leaderboard"), sU = (0, VU.u)(), hU = (0, Np.e)(dU, cU.alive), [, DU, vU, nU, KU, bU, TU, fU, WU] = null !== hU && void 0 !== hU ? hU : [], qU = "player" === DU && "" !== vU, lU = null === (pU = HU.find((UU => UU[0] === vU))) || void 0 === pU ? void 0 : pU[2];
      return (0, PU.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": qU && lU ? rU(lU, EU) : void 0
        },
        children: [(0, PU.jsx)(Yp.d, {
          killerId: qU && null !== vU && void 0 !== vU ? vU : null,
          eyebrow: qU && XU(`${CU}killedBy`),
          title: qU ? sU(null !== nU && void 0 !== nU ? nU : "") : XU(Gp(DU)),
          detail: KU && (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, PU.jsx)(wU.d, {
                itemName: KU,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, PU.jsx)("span", {
              children: KU
            }), bU && (0, PU.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, PU.jsx)(AU.d, {
                name: "crosshairs"
              }), " ", XU(`${CU}headshot`)]
            })]
          }),
          state: cU
        }), hU && (0, PU.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, PU.jsx)(VU.j, {
            surface: "card",
            value: String(TU),
            label: XU(`${CU}killsThisLife`)
          }), (0, PU.jsx)(VU.j, {
            surface: "card",
            icon: (0, PU.jsx)(AU.d, {
              name: "crosshairs"
            }),
            value: String(fU),
            label: XU(`${CU}streakPoints`)
          }), (0, PU.jsx)(VU.j, {
            surface: "card",
            icon: (0, PU.jsx)(AU.d, {
              name: "coins"
            }),
            value: `+${WU}`,
            label: XU(`${CU}goldEarned`),
            gold: !0
          })]
        }), (0, PU.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, PU.jsx)(Bp.c, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              zp.d.openPage(xp.t.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, PU.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [XU(`${CU}changeLoadout`), (0, PU.jsx)(Wp.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, PU.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: cU.status
          })]
        })]
      })
    }

    function Gp(UU) {
      switch (UU) {
        case "self":
          return `${CU}diedSelf`;
        case "void":
          return `${CU}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Sp = aU(2820);
    const ip = [1, 0, 2],
      jp = [`${CU}place1`, `${CU}place2`, `${CU}place3`],
      ep = [`${CU}place1Short`, `${CU}place2Short`, `${CU}place3Short`],
      Qp = {
        streak: `${CU}reasonTimeUp_streak`,
        diamonds: `${CU}reasonTimeUp_diamonds`,
        kills: `${CU}reasonTimeUp_kills`
      },
      tp = {
        streak: null,
        diamonds: `${CU}reasonTarget_diamonds`,
        kills: `${CU}reasonTarget_kills`
      };

    function Jp(UU) {
      let {
        store: pU
      } = UU;
      const aU = (0, FU.h)(pU, "roundEnd"),
        EU = (0, FU.h)(pU, "hud").wire,
        cU = (0, Sp.l)("localPlayerAlive"),
        XU = (0, nU.g)(aU.lobbyAt),
        dU = (0, VU.q)();
      return "roundEnd" !== aU.wire[0] || !EU || !cU || XU <= 0 || dU ? null : (0, PU.jsx)(yp, {
        wire: aU.wire,
        hud: EU,
        lobbyAt: aU.lobbyAt,
        secondsLeft: XU
      }, aU.lobbyAt)
    }
    const yp = (0, EU.memo)((function(UU) {
      let {
        wire: pU,
        hud: aU,
        lobbyAt: cU,
        secondsLeft: XU
      } = UU;
      const {
        t: dU
      } = (0, MU.J)(), [HU] = (0, EU.useState)((() => Math.max(0, cU - performance.now()))), sU = (0, VU.u)(), [, hU, DU, nU, , KU, bU, rU, WU, qU, , lU, FU, IU, ZU, xU, zU, BU] = pU, [, , uU, YU, , NU, LU, GU] = aU, SU = "tdm" === uU, iU = UU => UU === LU ? dU(`${CU}teamYours`, {
        team: dU(fU[UU])
      }) : dU(fU[UU]);
      return (0, PU.jsxs)("div", {
        className: vU()("ShootingResults", "win" === hU ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${BU}ms`,
          "--lobbyElapsedMs": `${Math.max(0,BU-HU)}ms`
        },
        children: [(0, PU.jsx)(VU.i, {
          children: kp(dU, pU, SU, GU, sU)
        }), (0, PU.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [SU && (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: iU("Red")
            }), (0, PU.jsx)("b", {
              style: TU("Red", "tdm"),
              children: rU
            }), (0, PU.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, PU.jsx)("b", {
              style: TU("Blue", "tdm"),
              children: WU
            }), (0, PU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: iU("Blue")
            })]
          }), !SU && ("win" === hU || "" !== KU) && (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === hU ? dU(`${CU}youWonWith`) : dU(`${CU}playerWonWith`, {
                name: sU(KU)
              })
            }), (0, PU.jsx)("b", {
              style: TU(nU, "ffa"),
              children: qU
            })]
          })]
        }), (0, PU.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: op(dU, bU, SU, RU(YU), NU)
        }), lU.length > 0 && (0, PU.jsx)("div", {
          className: "ShootingResultsPodium",
          children: ip.filter((UU => UU < lU.length)).map((UU => (0, PU.jsx)(gp, {
            entry: lU[UU],
            place: UU,
            mvp: lU[UU][0] === FU,
            tdm: SU
          }, UU)))
        }), !GU && (0, PU.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, PU.jsx)(VU.j, {
            surface: "hud",
            value: String(IU),
            label: dU(`${CU}kills`)
          }), (0, PU.jsx)(VU.j, {
            surface: "hud",
            value: String(ZU),
            label: dU(`${CU}deaths`)
          }), (0, PU.jsx)(VU.j, {
            surface: "hud",
            icon: (0, PU.jsx)(AU.d, {
              name: "crosshairs"
            }),
            value: String(xU),
            label: dU(`${CU}bestStreak`)
          }), (0, PU.jsx)(VU.j, {
            surface: "hud",
            icon: (0, PU.jsx)(AU.d, {
              name: "coins"
            }),
            value: `+${zU}`,
            label: dU(`${CU}goldEarned`),
            gold: !0
          })]
        }), (0, PU.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, PU.jsx)("span", {
            children: dU(`${CU}backToLobby`, {
              seconds: String(XU)
            })
          }), (0, PU.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, PU.jsx)("i", {})
          })]
        })]
      })
    }));

    function kp(UU, pU, aU, EU, cU) {
      const [, XU, dU, HU, , sU] = pU;
      return EU && aU ? UU(`${CU}teamWins`, {
        team: qU(HU) ? UU(fU[HU]) : HU
      }) : EU ? "" === sU ? UU(`${CU}matchOver`) : UU(`${CU}playerWins`, {
        name: cU(sU)
      }) : "win" === XU ? UU(`${CU}victory`) : aU || 0 === dU ? UU(`${CU}defeat`) : dU <= jp.length ? UU(jp[dU - 1]) : UU(`${CU}placeNth`, {
        place: String(dU)
      })
    }

    function op(UU, pU, aU, EU, cU) {
      switch (pU) {
        case "timeUp":
          return UU(Qp[EU]);
        case "target": {
          const pU = tp[EU];
          return pU && cU > 0 ? UU(pU, {
            target: String(cU)
          }) : UU(`${CU}reasonTarget`)
        }
        case "lastTeam":
          return UU(aU ? `${CU}reasonLastTeam` : `${CU}reasonLastPlayer`)
      }
    }

    function gp(UU) {
      let {
        entry: pU,
        place: aU,
        mvp: EU,
        tdm: cU
      } = UU;
      const {
        t: XU
      } = (0, MU.J)(), dU = (0, VU.u)(), [HU, sU, hU, DU, nU] = pU, KU = (0, VU.m)();
      return (0, PU.jsxs)(OU.e, {
        level: 3,
        surface: "page",
        className: vU()("ShootingPodiumCard", `Place${aU+1}`, {
          Mvp: EU,
          Mine: HU === KU,
          Team: cU
        }),
        style: cU ? TU(hU, "tdm") : void 0,
        children: [EU && (0, PU.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, PU.jsx)(AU.d, {
            name: "crown"
          })
        }), (0, PU.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, PU.jsx)(VU.e, {
            playerId: HU
          })
        }), (0, PU.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [XU(ep[aU]), EU && ` \xb7 ${XU(`${CU}mvp`)}`]
        }), (0, PU.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: dU(sU)
        }), (0, PU.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: XU(`${CU}podiumStats`, {
            kills: String(DU),
            score: String(nU)
          })
        })]
      })
    }

    function mp(UU) {
      var pU, aU;
      let {
        store: cU,
        variation: XU
      } = UU;
      const HU = "lobby" !== (null !== (pU = null === (aU = (0, FU.h)(cU, "hud").wire) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : "lobby");
      return (0, Zp.c)(HU), (0, EU.useEffect)((() => (0, dU.O)((UU => (0, PU.jsx)(Lp, {
        store: cU,
        variation: XU,
        state: UU
      })))), [cU, XU]), (0, PU.jsx)(Jp, {
        store: cU
      })
    }

    function wp(UU) {
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsx)(Fp, {
          ...UU
        }), (0, PU.jsx)(mp, {
          ...UU
        }), (0, PU.jsx)(SU, {
          ...UU
        }), (0, PU.jsx)(JU, {
          ...UU
        })]
      })
    }
    const Op = "CubeWarfareUi",
      Ua = "CubeWarfareFfa",
      pa = function(UU, pU, aU, XU) {
        let {
          localPlayerId: DU
        } = XU;
        const vU = new YU,
          AU = "tdm" === aU ? "tdm" : "ffa";
        let nU = null,
          MU = null,
          KU = null;
        return {
          onCreate: UU => {
            document.body.classList.add(Op), document.body.classList.toggle(Ua, "ffa" === AU), MU = new sU.d(UU, DU), KU = (0, hU.e)(UU), nU = (0, dU.R)((0, EU.createElement)(EU.Fragment, null, (0, EU.createElement)(HU.e, {
              controller: MU
            }), (0, EU.createElement)(wp, {
              store: vU,
              votes: KU,
              variation: AU
            })), {
              content: (0, EU.createElement)(xU, {
                store: vU,
                variation: AU
              })
            })
          },
          onClose: () => {
            var UU, pU, aU;
            document.body.classList.remove(Op, Ua), null === (UU = nU) || void 0 === UU || UU(), nU = null, null === (pU = MU) || void 0 === pU || pU.dispose(), MU = null, null === (aU = KU) || void 0 === aU || aU.dispose(), KU = null
          },
          onAfterRender: (UU, pU) => {
            var aU;
            null === (aU = MU) || void 0 === aU || aU.frame(pU.cameraHeading)
          },
          onReceivedMessageFromServer: (UU, pU) => {
            if (vU.bA(UU, pU), UU === cU) {
              var aU;
              const UU = vU.get("lobby").wire;
              null === (aU = KU) || void 0 === aU || aU.onCards("lobby" === UU[0] ? UU[9] : [])
            }
          }
        }
      }
  },
  67055: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU
    });
    var EU = aU(76),
      cU = aU(1455);
    const XU = (0, EU.memo)((function(UU) {
      let {
        controller: pU
      } = UU;
      return (0, cU.jsxs)("div", {
        className: "DamageFeedback",
        ref: pU.bindElement,
        children: [(0, cU.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, cU.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, cU.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  67047: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU
    });
    var EU = aU(5105),
      cU = aU(31);
    const XU = "DamageFeedbackArcsShown",
      dU = "DamageFeedbackLowShown",
      HU = .45,
      sU = .2;
    class hU {
      constructor(UU, pU) {
        let {
          arcs: aU = !0,
          edgeGlow: EU = !0,
          lowHealthShade: XU = !0,
          enabled: dU = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = UU, this.localPlayerId = pU, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.CU = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = UU => {
          var pU, aU;
          this.clearHits(), this.root = UU, this.lowLayer = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== pU ? pU : null, this.arcLayer = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackArcs")) && void 0 !== aU ? aU : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: aU,
          edgeGlow: EU,
          lowHealthShade: XU
        }, this.enabled = dU, this.token = cU.n.subscribe("damagedByOtherPlayer", (UU => {
          let {
            direction: pU,
            VU: aU
          } = UU;
          this.onHurt(pU, aU)
        })), this.syncHealth(), this.showBodyClasses()
      }
      mq(UU) {
        UU !== this.enabled && (this.enabled = UU, this.showBodyClasses(), UU || this.clearHits(), this.showRoot())
      }
      frame(UU) {
        this.syncHealth(), this.cameraHeading = UU;
        for (const pU of this.arcs) this.drawArcAngle(pU)
      }
      dispose() {
        cU.n.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(XU, dU)
      }
      showBodyClasses() {
        document.body.classList.toggle(XU, this.enabled && this.parts.arcs), document.body.classList.toggle(dU, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var UU;
        const pU = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          aU = null !== (UU = null === pU || void 0 === pU ? void 0 : pU.watchingId) && void 0 !== UU ? UU : null;
        aU !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = aU);
        const cU = (0, EU.e)(pU, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          XU = (0, EU.e)(pU, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          dU = (0, EU.e)(pU, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(cU, this.readHealth) && Object.is(XU, this.readShield) && Object.is(dU, this.readMaxHealth)) return;
        if (this.readHealth = cU, this.readShield = XU, this.readMaxHealth = dU, null === cU || void 0 === cU || !dU) return this.lastHealthPool = null, this.maxHealth = null, this.CU = 1, this.dead = !1, void this.drawLow();
        const HU = cU + (null !== XU && void 0 !== XU ? XU : 0);
        if (null !== this.lastHealthPool && HU < this.lastHealthPool) {
          const UU = performance.now(),
            pU = (this.lastHealthPool - HU) / dU;
          this.lastDrop = UU - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + pU,
            at: this.lastDrop.at
          } : {
            frac: pU,
            at: UU
          }
        }
        this.dead = cU <= 0, this.dead && this.clearHits(), this.lastHealthPool = HU, this.maxHealth = dU, this.CU = cU > 0 ? cU / dU : 1, this.drawLow()
      }
      onHurt(UU, pU) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const aU = Math.min(1, this.takeDamageFrac(pU) / .3);
        null !== UU && this.parts.arcs && this.showArc(UU, aU), this.parts.edgeGlow && this.flashEdge(null === UU ? null : UU - this.cameraHeading, .4 + .6 * aU)
      }
      takeDamageFrac(UU) {
        if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: pU
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, pU
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const UU = AU((HU - this.CU) / .25),
          pU = AU((sU - this.CU) / .15000000000000002),
          aU = this.CU < HU;
        this.lowLayer.classList.toggle("Active", aU), this.lowLayer.classList.toggle("Critical", this.CU < sU), this.lowLayer.style.opacity = String(aU ? .55 + .3 * UU + .15 * pU : 0)
      }
      showArc(UU, pU) {
        var aU, EU;
        if (!this.arcLayer) return;
        let cU = this.arcs.find((pU => vU(pU.direction, UU) < .6));
        if (!cU) {
          const pU = document.createElement("div");
          pU.className = "DamageFeedbackArc", pU.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(pU), cU = {
            element: pU,
            direction: UU,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(cU)
        }
        cU.direction = UU, this.drawArcAngle(cU);
        const XU = cU.fade ? Number(getComputedStyle(cU.element).opacity) : 0;
        null === (aU = cU.fade) || void 0 === aU || aU.cancel(), null === (EU = cU.pop) || void 0 === EU || EU.cancel(), cU.element.style.opacity = "1";
        const dU = cU.element.animate([{
          opacity: XU
        }, {
          opacity: 1
        }], 144);
        cU.fade = dU, cU.pop = cU.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * pU
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const HU = cU;
        dU.onfinish = () => {
          if (HU.fade !== dU) return;
          const UU = HU.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          UU.startTime = dU.startTime, HU.fade = UU, UU.onfinish = () => {
            HU.fade === UU && (HU.element.remove(), nU(this.arcs, HU))
          }
        }
      }
      drawArcAngle(UU) {
        const pU = UU.direction - this.cameraHeading;
        (null === UU.drawnAngle || Math.abs(pU - UU.drawnAngle) > .005) && (UU.drawnAngle = pU, UU.element.style.rotate = `${pU}rad`)
      }
      flashEdge(UU, pU) {
        var aU, EU, cU;
        if (!this.root) return;
        let XU = this.flashes.find((pU => null === pU.angle || null === UU ? pU.angle === UU : vU(pU.angle, UU) < .5));
        if (!XU) {
          const pU = document.createElement("div");
          pU.className = "DamageFeedbackFlash";
          const aU = pU.appendChild(document.createElement("div"));
          aU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(pU, this.arcLayer), XU = {
            element: pU,
            glow: aU,
            angle: UU,
            level: 0,
            animation: null
          }, this.flashes.push(XU)
        }
        const dU = null === (aU = XU.animation) || void 0 === aU || null === (EU = aU.effect) || void 0 === EU ? void 0 : EU.getComputedTiming().progress,
          HU = null === dU || void 0 === dU ? 0 : XU.level * (1 - dU);
        XU.level = Math.min(1, Math.max(pU, HU + .6 * pU)), XU.angle = UU;
        const {
          x: sU,
          y: hU,
          rx: AU,
          ry: MU
        } = DU(UU, XU.level), {
          style: KU
        } = XU.glow;
        XU.glow.classList.toggle("Everywhere", null === UU), KU.setProperty("--glowX", `${sU}px`), KU.setProperty("--glowY", `${hU}px`), KU.setProperty("--glowRx", `${AU}px`), KU.setProperty("--glowRy", `${MU}px`), XU.element.style.transformOrigin = `${sU}px ${hU}px`, null === (cU = XU.animation) || void 0 === cU || cU.cancel();
        const VU = XU.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: XU.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * XU.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * XU.level
        });
        XU.animation = VU;
        const bU = XU;
        VU.onfinish = () => {
          bU.animation === VU && (bU.element.remove(), nU(this.flashes, bU))
        }
      }
      clearHits() {
        for (const EU of this.arcs) {
          var UU, pU;
          null === (UU = EU.fade) || void 0 === UU || UU.cancel(), EU.fade = null, null === (pU = EU.pop) || void 0 === pU || pU.cancel(), EU.element.remove()
        }
        this.arcs.length = 0;
        for (const EU of this.flashes) {
          var aU;
          null === (aU = EU.animation) || void 0 === aU || aU.cancel(), EU.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function DU(UU, pU) {
      const aU = window.innerWidth,
        EU = window.innerHeight;
      if (null === UU) return {
        x: aU / 2,
        y: EU / 2,
        rx: 0,
        ry: 0
      };
      const cU = Math.sin(UU),
        XU = -Math.cos(UU),
        dU = aU / 2 / Math.max(1e-6, Math.abs(cU)),
        HU = EU / 2 / Math.max(1e-6, Math.abs(XU)),
        sU = Math.min(dU, HU),
        hU = EU / 100 * (.85 + .25 * pU),
        DU = dU <= HU;
      return {
        x: Math.round(aU / 2 + cU * sU),
        y: Math.round(EU / 2 + XU * sU),
        rx: Math.round((DU ? 30 : 74) * hU),
        ry: Math.round((DU ? 58 : 26) * hU)
      }
    }

    function vU(UU, pU) {
      return Math.abs(Math.atan2(Math.sin(UU - pU), Math.cos(UU - pU)))
    }

    function AU(UU) {
      return Math.max(0, Math.min(1, UU))
    }

    function nU(UU, pU) {
      const aU = UU.indexOf(pU); - 1 !== aU && UU.splice(aU, 1)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);