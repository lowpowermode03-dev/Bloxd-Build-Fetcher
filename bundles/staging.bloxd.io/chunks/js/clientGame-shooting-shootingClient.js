export const id = 31;
export const ids = [31];
export const modules = {
  66073: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => qL
    });
    var AI = eI(73);
    const XI = "shootingLobby",
      aI = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var KI = eI(4155),
      SI = eI(65829),
      fI = eI(65824),
      GI = eI(65430),
      uI = eI(1309),
      yI = eI.n(uI),
      TI = eI(1771),
      HI = eI(42394),
      vI = eI(1438),
      cI = eI(65446),
      JI = eI(65453),
      BI = eI(441);
    const hI = "shootingOverlays:";

    function pI(II, LI) {
      var eI;
      return "tdm" === LI && wI(II) ? aI[II] : null !== (eI = (0, BI.jb)(II)) && void 0 !== eI ? eI : "#ffffff"
    }

    function zI(II, LI) {
      return {
        "--team": pI(II, LI)
      }
    }
    const dI = {
        Red: `${hI}teamRed`,
        Blue: `${hI}teamBlue`
      },
      CI = {
        diamonds: `${hI}mutation_diamonds`,
        explosives: `${hI}mutation_explosives`,
        gungame: `${hI}mutation_gungame`
      };

    function wI(II) {
      return Object.hasOwn(aI, II)
    }
    const mI = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function UI(II) {
      return mI[II]
    }
    var sI = eI(65455),
      WI = eI(1336);
    const FI = ["Red", "Blue"],
      lI = {
        streak: `${hI}scoreIs_streak`,
        diamonds: `${hI}scoreIs_diamonds`,
        kills: `${hI}scoreIs_kills`
      };

    function nI(II) {
      var LI;
      let {
        store: eI,
        variation: AI
      } = II;
      const {
        t: XI
      } = (0, vI.C)(), aI = (0, sI.f)(eI, "leaderboard"), KI = (0, sI.f)(eI, "hud"), [, SI = "lobby", , fI = "normal", , , GI = "", , , uI = null] = null !== (LI = KI.wire) && void 0 !== LI ? LI : [], BI = (0, HI.i)("match" === SI ? KI.endsAt : 0), pI = (0, JI.l)(), zI = "tdm" === AI, wI = "normal" === fI ? null : CI[fI], mI = "Blue" === GI ? [...FI].reverse() : FI, nI = II => "tdm" !== (null === uI || void 0 === uI ? void 0 : uI[0]) ? 0 : "Red" === II ? uI[1] : uI[2];
      return (0, WI.jsxs)(cI.f, {
        titleId: "shootingBoardTitle",
        title: XI(zI ? `${hI}teamDeathmatch` : `${hI}freeForAll`),
        className: yI()({
          ShootingBoardFfa: !zI
        }),
        meta: (0, WI.jsxs)(WI.Fragment, {
          children: [wI && (0, WI.jsx)("span", {
            children: XI(wI)
          }), "match" === SI && (0, WI.jsxs)("span", {
            children: [(0, WI.jsx)(TI.d, {
              name: "stopwatch"
            }), " ", (0, HI.c)(BI)]
          })]
        }),
        footer: (0, WI.jsxs)(WI.Fragment, {
          children: [(0, WI.jsx)("span", {
            children: XI(lI[UI(fI)])
          }), (0, WI.jsx)("span", {
            children: XI(`${hI}kdLegend`)
          })]
        }),
        children: [zI && mI.map((II => (0, WI.jsx)(DI, {
          title: XI(dI[II]),
          team: {
            id: II,
            score: nI(II),
            mine: II === GI
          },
          rows: aI.filter((LI => LI[2] === II)),
          localId: pI
        }, II))), !zI && (0, WI.jsx)(DI, {
          title: XI(`${hI}players`),
          team: null,
          rows: aI,
          localId: pI
        })]
      })
    }

    function DI(II) {
      let {
        title: LI,
        team: eI,
        rows: AI,
        localId: XI
      } = II;
      const {
        t: aI
      } = (0, vI.C)(), KI = (0, JI.q)(), SI = [{
        key: "name",
        header: (0, WI.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, WI.jsxs)("span", {
            children: [LI, (null === eI || void 0 === eI ? void 0 : eI.mine) && (0, WI.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", aI(`${hI}you`)]
            })]
          }), eI && (0, WI.jsx)("b", {
            children: eI.score
          })]
        })
      }, {
        key: "kills",
        header: (0, WI.jsx)("abbr", {
          title: aI(`${hI}kills`),
          children: aI(`${hI}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, WI.jsx)("abbr", {
          title: aI(`${hI}deaths`),
          children: aI(`${hI}deathsShort`)
        })
      }, {
        key: "score",
        header: aI(`${hI}score`)
      }];
      return (0, WI.jsx)(cI.d, {
        columns: SI,
        teamStyle: eI ? zI(eI.id, "tdm") : void 0,
        rows: AI,
        getRowKey: II => II[0],
        renderRow: (II, LI) => {
          const [AI, aI, SI, fI, GI, uI, TI] = II, HI = LI + 1;
          return (0, WI.jsx)(cI.b, {
            playerId: AI,
            name: KI(aI),
            mine: AI === XI,
            dead: !TI,
            style: eI ? void 0 : zI(SI, "ffa"),
            lead: !eI && (0, WI.jsx)("span", {
              className: yI()("ShootingBoardPlace", `Place${HI}`),
              children: HI
            }),
            values: [fI, GI, uI]
          })
        }
      })
    }
    var OI = eI(65460);

    function MI(II) {
      return `shooting:${II}`
    }
    class NI extends sI.b {
      constructor() {
        super(MI, {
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
      Ry(II, LI) {
        switch (II) {
          case "shootingHud":
            return this.receiveHud(LI), !0;
          case XI: {
            const II = LI;
            return this.set("lobby", {
              wire: II,
              startsAt: "lobby" === II[0] ? (0, OI.d)(II[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const II = LI;
            return this.set("roundEnd", {
              wire: II,
              lobbyAt: "roundEnd" === II[0] ? performance.now() + II[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", LI), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(LI)]), !0;
          case "shootingEvent":
            return this.receiveEvent(LI), !0;
          default:
            return !1
        }
      }
      receiveHud(II) {
        var LI;
        const eI = this.get("hud"),
          AI = (null === (LI = eI.wire) || void 0 === LI ? void 0 : LI[1]) === II[1];
        eI.wire && !AI && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: II,
          endsAt: (0, OI.d)(II[4], AI ? eI.endsAt : 0),
          spawnProtectionEndsAt: 0 === II[13] ? 0 : (0, OI.d)(II[13], eI.spawnProtectionEndsAt)
        })
      }
      receiveEvent(II) {
        switch (II[0]) {
          case "kill":
            this.set("kill", this.entry(II));
            break;
          case "tier":
            this.set("tier", this.entry(II));
            break;
          case "death":
            this.set("death", this.entry(II))
        }
      }
    }
    var ZI = eI(65467),
      jI = eI(65474),
      QI = eI(65500);

    function iI(II) {
      var LI;
      let {
        store: eI,
        votes: AI,
        variation: XI
      } = II;
      const {
        t: aI
      } = (0, vI.C)(), KI = (0, sI.f)(eI, "lobby");
      if ("lobby" !== KI.wire[0]) return null;
      const SI = KI.wire;
      return (0, WI.jsx)(ZI.d, {
        status: (0, WI.jsx)(VI, {
          wire: SI,
          startsAt: KI.startsAt,
          variation: XI
        }),
        cards: SI[9].length > 0 && (0, WI.jsx)(QI.b, {
          maps: SI[9],
          myVoteWeight: null !== (LI = SI[10]) && void 0 !== LI ? LI : 1,
          mapAdd: SI[11],
          votes: AI,
          imageDir: "shooting",
          mutationLabel: II => "normal" === II ? null : aI(CI[II])
        })
      })
    }
    const VI = (0, AI.memo)((function(II) {
      let {
        wire: LI,
        startsAt: eI,
        variation: AI
      } = II;
      const {
        t: XI
      } = (0, vI.C)(), [, aI, , KI, SI, fI, GI, uI, yI] = LI;
      return (0, WI.jsxs)(jI.g, {
        waiting: "waiting" === aI,
        startsAt: eI,
        children: ["tdm" === AI && (0, WI.jsxs)(WI.Fragment, {
          children: [(0, WI.jsx)(jI.e, {
            label: XI(dI.Blue),
            count: GI,
            cap: uI,
            mine: "Blue" === yI,
            style: zI("Blue", "tdm")
          }), (0, WI.jsx)(jI.h, {
            onPad: "" !== yI
          }), (0, WI.jsx)(jI.e, {
            label: XI(dI.Red),
            count: fI,
            cap: uI,
            mine: "Red" === yI,
            style: zI("Red", "tdm")
          })]
        }), "ffa" === AI && (0, WI.jsx)(jI.f, {
          count: KI,
          max: SI
        })]
      })
    }));
    var EI = eI(26),
      xI = eI(1840),
      YI = eI(42157),
      rI = eI(12858),
      RI = eI(2706),
      qI = eI(1533),
      tI = eI(65509);
    const gI = (0, AI.memo)((function(II) {
      let {
        wire: LI,
        endsAt: eI,
        leaderboard: XI
      } = II;
      const {
        t: aI
      } = (0, vI.C)(), {
        isTouchScreen: KI
      } = (0, EI.n)(["isTouchScreen"]), [SI, fI] = (0, AI.useState)(null), [GI, uI] = (0, AI.useState)(null), {
        top: yI
      } = (0, rI.G)(GI, SI, KI);
      (0, tI.c)(SI, yI);
      const [, , TI, HI, , cI, JI, BI, hI, pI, zI] = LI, dI = cI > 0 ? aI("cubeWarfareHud:firstTo", {
        target: cI
      }) : aI("cubeWarfareHud:timeLeft");
      return (0, WI.jsxs)("div", {
        ref: fI,
        className: "CubeWarfareScoreBarContainer",
        style: null === yI ? void 0 : {
          top: yI
        },
        children: [(0, WI.jsxs)("div", {
          ref: uI,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === pI[0] && (0, WI.jsx)(kI, {
            myTeam: JI,
            redScore: pI[1],
            blueScore: pI[2],
            leaderboard: XI,
            target: "diamonds" === HI ? cI : 0,
            clock: (0, WI.jsx)(bI, {
              endsAt: eI,
              label: dI
            })
          }), "ffa" === pI[0] && (0, WI.jsx)(oI, {
            myTeam: JI,
            myScore: hI,
            myRank: pI[1],
            playerCount: pI[2],
            leader: pI[3],
            second: pI[4],
            spectating: BI,
            target: cI,
            clock: (0, WI.jsx)(bI, {
              endsAt: eI,
              label: dI
            })
          })]
        }), null !== zI && (0, WI.jsxs)(PI, {
          children: [(0, WI.jsx)("span", {
            children: aI("cubeWarfareHud:gungameKills", {
              kills: zI[0],
              target: cI
            })
          }), "" !== zI[2] && (0, WI.jsxs)(WI.Fragment, {
            children: [(0, WI.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, WI.jsx)("span", {
              children: aI("cubeWarfareHud:nextWeapon")
            }), (0, WI.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, WI.jsx)(RI.b, {
                itemName: zI[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === zI && "diamonds" === HI && (0, WI.jsxs)(PI, {
          children: [(0, WI.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, WI.jsx)(RI.b, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, WI.jsx)("span", {
            children: aI("cubeWarfareHud:collectDiamonds")
          })]
        }), null === zI && "diamonds" !== HI && "tdm" === TI && !BI && (0, WI.jsxs)(PI, {
          children: [(0, WI.jsx)("span", {
            children: aI("cubeWarfareHud:yourScore")
          }), (0, WI.jsx)("b", {
            children: hI
          })]
        })]
      })
    }));

    function PI(II) {
      let {
        children: LI
      } = II;
      return (0, WI.jsx)(qI.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: LI
      })
    }

    function bI(II) {
      let {
        endsAt: LI,
        label: eI
      } = II;
      const AI = (0, HI.i)(LI);
      return (0, WI.jsxs)(qI.b, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, WI.jsx)("div", {
          className: yI()("CubeWarfareClockTime", {
            Urgent: AI < 60
          }),
          children: (0, HI.c)(AI)
        }), (0, WI.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: eI
        })]
      })
    }

    function kI(II) {
      const {
        t: LI
      } = (0, vI.C)(), eI = LI => II.leaderboard.filter((II => II[2] === LI)), AI = {
        team: "Red",
        name: LI(dI.Red),
        score: II.redScore,
        members: eI("Red")
      }, XI = {
        team: "Blue",
        name: LI(dI.Blue),
        score: II.blueScore,
        members: eI("Blue")
      }, [aI, KI] = "Blue" === II.myTeam ? [XI, AI] : [AI, XI], SI = (eI, AI) => (0, WI.jsxs)(qI.b, {
        level: 3,
        surface: "hud",
        className: yI()("CubeWarfareSide", AI, `Team-${eI.team}`, {
          Mine: eI.team === II.myTeam
        }),
        style: zI(eI.team, "tdm"),
        children: [eI.team === II.myTeam && (0, WI.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: LI("shootingOverlays:you")
        }), (0, WI.jsx)("div", {
          className: "CubeWarfareHeads",
          children: eI.members.map((II => {
            let [LI, , , , , , eI] = II;
            return (0, WI.jsx)("span", {
              className: yI()("CubeWarfareHead", {
                Dead: !eI
              }),
              children: (0, WI.jsx)(JI.b, {
                playerId: LI
              })
            }, LI)
          }))
        }), (0, WI.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, WI.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, WI.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: eI.name
            })
          }), (0, WI.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: eI.score
          })]
        }), (0, WI.jsx)(IL, {
          score: eI.score,
          target: II.target
        })]
      });
      return (0, WI.jsxs)(WI.Fragment, {
        children: [SI(aI, "Left"), II.clock, SI(KI, "Right")]
      })
    }

    function oI(II) {
      var LI;
      const {
        t: eI
      } = (0, vI.C)(), AI = (0, JI.q)(), XI = null !== (LI = II.second) && void 0 !== LI ? LI : II.spectating || II.playerCount > 1 ? II.leader : null;
      return (0, WI.jsxs)(WI.Fragment, {
        children: [!II.spectating && (0, WI.jsxs)(qI.b, {
          level: 3,
          surface: "hud",
          className: yI()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, BI.jb)(II.myTeam)
          },
          children: [(0, WI.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: eI("shootingOverlays:you")
          }), (0, WI.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, WI.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, WI.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: eI("cubeWarfareHud:rank", {
                  rank: II.myRank
                })
              })
            }), (0, WI.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: II.myScore
            })]
          }), (0, WI.jsx)(IL, {
            score: II.myScore,
            target: II.target
          })]
        }), II.clock, null !== XI && (0, WI.jsxs)(qI.b, {
          level: 3,
          surface: "hud",
          className: yI()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, WI.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, WI.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, WI.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== II.second ? eI("cubeWarfareHud:second") : eI("cubeWarfareHud:leader")
              }), (0, WI.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: AI(XI[1])
              })]
            }), (0, WI.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: XI[2]
            })]
          }), (0, WI.jsx)(IL, {
            score: XI[2],
            target: II.target
          })]
        })]
      })
    }

    function IL(II) {
      let {
        score: LI,
        target: eI
      } = II;
      return (0, WI.jsx)("div", {
        className: yI()("CubeWarfareStrip", {
          Progress: eI > 0
        }),
        children: eI > 0 && (0, WI.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,LI/eI)})`
          }
        })
      })
    }
    var LL = eI(42380);
    const eL = (0, AI.memo)((function(II) {
      let {
        wire: LI
      } = II;
      const {
        isTouchScreen: eI
      } = (0, EI.n)(["isTouchScreen"]);
      return eI ? (0, WI.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, WI.jsx)(AL, {
          wire: LI,
          touch: !0
        })
      }) : (0, WI.jsx)(LL.h, {
        placement: "bottomLeft",
        children: (0, WI.jsx)(AL, {
          wire: LI
        })
      })
    }));

    function AL(II) {
      let {
        wire: LI,
        touch: eI = !1
      } = II;
      const {
        t: AI
      } = (0, vI.C)(), XI = LI[11], aI = LI[12], KI = aI.findIndex((II => {
        let [, LI] = II;
        return XI < LI
      }));
      return (0, WI.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, WI.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, WI.jsx)(TI.d, {
            name: "crosshairs"
          }), XI]
        }), aI.map(((II, LI) => {
          let [SI, fI, GI, uI, HI] = II;
          const vI = XI >= fI,
            cI = 0 === LI ? 0 : aI[LI - 1][1],
            JI = vI ? 1 : LI === KI ? Math.max(0, (XI - cI) / (fI - cI)) : 0;
          return (0, WI.jsxs)("div", {
            className: yI()("CubeWarfarePerk", {
              Active: HI,
              Reached: vI,
              Next: LI === KI
            }),
            children: [(0, WI.jsxs)(qI.b, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!vI && (0, WI.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${JI})`
                }
              }), (0, WI.jsx)(TI.d, {
                name: uI || "lock"
              })]
            }), (0, WI.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, WI.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: GI || AI("cubeWarfareHud:tier", {
                  tier: SI
                })
              }), (0, WI.jsxs)("small", {
                children: [vI && AI(HI ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !vI && !eI && AI("cubeWarfareHud:toGo", {
                  count: fI - XI
                }), !vI && eI && (0, WI.jsxs)(WI.Fragment, {
                  children: [(0, WI.jsx)(TI.d, {
                    name: "crosshairs"
                  }), " ", fI]
                })]
              })]
            })]
          }, SI)
        }))]
      })
    }
    var XL = eI(65518);
    const aL = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function KL(II) {
      let {
        store: LI
      } = II;
      const eI = uL((0, sI.f)(LI, "kill"), 2500),
        AI = (0, JI.q)();
      return eI ? (0, WI.jsx)(fL, {
        victimName: AI(eI.wire[2]),
        headshot: eI.wire[4],
        killsThisLife: eI.wire[5],
        gold: eI.wire[6]
      }, eI.seq) : null
    }

    function SL(II) {
      let {
        store: LI
      } = II;
      const eI = uL((0, sI.f)(LI, "tier"), 3500);
      return eI ? (0, WI.jsx)(GL, {
        tier: eI.wire[1],
        perk: eI.wire[2],
        icon: eI.wire[3]
      }, eI.seq) : null
    }

    function fL(II) {
      let {
        victimName: LI,
        headshot: eI,
        killsThisLife: AI,
        gold: XI
      } = II;
      const {
        t: aI
      } = (0, vI.C)(), KI = aL[Math.min(AI, aL.length - 1)];
      return (0, WI.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [KI && (0, WI.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: aI(KI)
        }), (0, WI.jsxs)(qI.b, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, WI.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: aI("cubeWarfareHud:eliminated")
          }), (0, WI.jsx)("span", {
            className: "CubeWarfareKillName",
            children: LI
          })]
        }), (0, WI.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [XI > 0 && (0, WI.jsxs)(qI.b, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${XI}`, (0, WI.jsx)(TI.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), eI && (0, WI.jsxs)(qI.b, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, WI.jsx)(TI.d, {
              name: "crosshairs"
            }), aI("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function GL(II) {
      let {
        tier: LI,
        perk: eI,
        icon: AI
      } = II;
      const {
        t: XI
      } = (0, vI.C)();
      return (0, WI.jsxs)(qI.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, WI.jsx)(qI.b, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, WI.jsx)(TI.d, {
            name: AI || "crosshairs"
          })
        }), (0, WI.jsxs)("div", {
          children: [(0, WI.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: XI("cubeWarfareHud:tierReached", {
              tier: LI
            })
          }), (0, WI.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: eI ? XI("cubeWarfareHud:perkActive", {
              perk: eI
            }) : XI("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function uL(II, LI) {
      return (0, XL.e)(II ? II.at + LI : 0), II && performance.now() - II.at < LI ? II : null
    }
    var yL = eI(4126);

    function TL() {
      var II, LI;
      const eI = null === (II = (0, yL.j)("currencyAmounts")) || void 0 === II || null === (LI = II.gold) || void 0 === LI ? void 0 : LI.amount,
        [XI, aI] = (0, AI.useState)(0),
        KI = (0, AI.useRef)(eI);
      return (0, AI.useEffect)((() => {
        void 0 !== eI && void 0 !== KI.current && eI > KI.current && aI((II => II + 1)), KI.current = eI
      }), [eI]), void 0 === eI ? null : (0, WI.jsx)(LL.h, {
        placement: "statBars",
        children: (0, WI.jsxs)(qI.b, {
          level: 3,
          surface: "hud",
          className: yI()("CubeWarfareWallet SmallTextBold", {
            Bump: XI > 0
          }),
          children: [(0, WI.jsx)(TI.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), eI]
        }, XI)
      })
    }

    function HL(II) {
      let {
        endsAt: LI
      } = II;
      return 0 === LI ? null : (0, WI.jsx)(cL, {
        endsAt: LI
      }, LI)
    }

    function vL(II) {
      let {
        endsAt: LI
      } = II;
      return (0, XL.e)(LI), LI <= performance.now() ? null : (0, WI.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function cL(II) {
      let {
        endsAt: LI
      } = II;
      const {
        t: eI
      } = (0, vI.C)(), [XI] = (0, AI.useState)((() => Math.max(0, LI - performance.now())));
      return (0, XL.e)(LI), LI <= performance.now() ? null : (0, WI.jsxs)(qI.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, WI.jsx)(TI.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, WI.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [eI("cubeWarfareHud:spawnProtected"), (0, WI.jsx)("small", {
            children: eI("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, WI.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${XI}ms`
          }
        })]
      })
    }
    var JL = eI(65514),
      BL = eI(2494);
    const hL = II => {
      var LI;
      const eI = null === (LI = II.attributes.customAttributes) || void 0 === LI ? void 0 : LI.shotsLeft;
      return "number" === typeof eI && II.clipSize ? (0, WI.jsx)(pL, {
        item: II,
        shotsLeft: eI,
        clipSize: II.clipSize
      }) : null
    };

    function pL(II) {
      let {
        item: LI,
        shotsLeft: eI,
        clipSize: XI
      } = II;
      const {
        t: aI
      } = (0, vI.C)(), KI = function(II, LI, eI) {
        const [XI, aI] = (0, AI.useState)(null), KI = (0, AI.useRef)(II), SI = (0, AI.useRef)(0);
        return (0, xI.i)("middleScreenBarInitiate", (II => {
          let {
            duration: eI
          } = II;
          eI >= 400 && KI.current < LI && aI({
            key: ++SI.current,
            ms: eI
          })
        })), (0, xI.i)("middleScreenBarRemove", (() => {
          aI(null)
        })), (0, AI.useEffect)((() => {
          const LI = II > KI.current;
          KI.current = II, LI && aI(null)
        }), [II]), (0, AI.useEffect)((() => {
          aI(null)
        }), [eI]), (0, AI.useEffect)((() => {
          if (!XI) return;
          const II = window.setTimeout((() => {
            aI(null)
          }), XI.ms);
          return () => {
            window.clearTimeout(II)
          }
        }), [XI]), XI
      }(eI, XI, LI.instance), SI = eI <= Math.ceil(.25 * XI);
      return (0, WI.jsx)(LL.h, {
        placement: "statBars",
        children: (0, WI.jsxs)(qI.b, {
          level: 3,
          surface: "hud",
          className: yI()("CubeWarfareAmmo", {
            Low: SI,
            Reloading: null !== KI
          }),
          children: [null === KI && (0, WI.jsxs)(WI.Fragment, {
            children: [(0, WI.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: eI
            }), (0, WI.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${XI}`
            })]
          }), null !== KI && (0, WI.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [aI("cubeWarfareHud:reloading"), (0, WI.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${KI.ms}ms`
              }
            }, KI.key)]
          }), (0, WI.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, WI.jsx)(RI.b, {
              itemName: LI.name,
              amount: 0,
              gunTransform: "none"
            })
          }), SI && null === KI && (0, WI.jsx)(BL.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function zL(II) {
      let {
        store: LI
      } = II;
      const eI = (0, sI.f)(LI, "hud"),
        XI = (0, sI.f)(LI, "leaderboard"),
        aI = (0, JI.p)();
      ! function(II) {
        (0, AI.useEffect)((() => {
          const LI = (0, YI.w)({
              headshot: (LI, eI) => {
                var AI;
                const XI = performance.now(),
                  aI = II.get("killfeed").findLast((II => {
                    let {
                      at: AI,
                      wire: aI
                    } = II;
                    return aI[0] === LI && aI[1] === eI && XI - AI < 3e3
                  }));
                return null !== (AI = null === aI || void 0 === aI ? void 0 : aI.wire[3]) && void 0 !== AI && AI
              },
              streakLabel: II => `\xd7${II}`
            }),
            eI = (0, YI.s)(hL);
          return () => {
            LI(), eI()
          }
        }), [II])
      }(LI);
      const KI = eI.wire;
      if (!KI || "match" !== KI[1] || aI) return null;
      const SI = !KI[7];
      return (0, WI.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, WI.jsx)(gI, {
          wire: KI,
          endsAt: eI.endsAt,
          leaderboard: XI
        }), SI && (0, WI.jsxs)(WI.Fragment, {
          children: [(0, WI.jsx)(eL, {
            wire: KI
          }), (0, WI.jsx)(dL, {
            store: LI,
            protectionEndsAt: eI.spawnProtectionEndsAt
          }), (0, WI.jsx)(TL, {}), (0, WI.jsx)(vL, {
            endsAt: eI.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function dL(II) {
      let {
        store: LI,
        protectionEndsAt: eI
      } = II;
      const {
        isTouchScreen: AI
      } = (0, EI.n)(["isTouchScreen"]), XI = (0, xI.m)("aimingOverlay", "none"), aI = (0, WI.jsx)(HL, {
        endsAt: eI
      }), KI = (0, WI.jsx)(SL, {
        store: LI
      }), SI = (0, WI.jsx)(KL, {
        store: LI
      });
      if (!AI) return (0, WI.jsxs)(JL.e, {
        place: "OverHotbar",
        children: [aI, KI, SI]
      });
      const fI = "sniper" === XI;
      return (0, WI.jsxs)(WI.Fragment, {
        children: [(0, WI.jsxs)(JL.e, {
          place: "AboveCrosshair",
          hidden: fI,
          children: [aI, SI]
        }), (0, WI.jsx)(JL.e, {
          place: "BelowCrosshair",
          hidden: fI,
          children: KI
        })]
      })
    }
    var CL = eI(65530),
      wL = eI(435),
      mL = eI(1315),
      UL = eI(1853),
      sL = eI(65538),
      WL = eI(65523);

    function FL(II) {
      var LI;
      let {
        store: eI,
        variation: AI,
        state: XI
      } = II;
      const {
        t: aI
      } = (0, vI.C)(), KI = (0, sI.f)(eI, "death"), SI = (0, sI.f)(eI, "leaderboard"), fI = (0, JI.q)(), GI = (0, WL.h)(KI, XI.alive), [, uI, yI, HI, cI, BI, zI, dI, CI] = null !== GI && void 0 !== GI ? GI : [], wI = "player" === uI && "" !== yI, mI = null === (LI = SI.find((II => II[0] === yI))) || void 0 === LI ? void 0 : LI[2];
      return (0, WI.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": wI && mI ? pI(mI, AI) : void 0
        },
        children: [(0, WI.jsx)(sL.d, {
          killerId: wI && null !== yI && void 0 !== yI ? yI : null,
          eyebrow: wI && aI(`${hI}killedBy`),
          title: wI ? fI(null !== HI && void 0 !== HI ? HI : "") : aI(lL(uI)),
          detail: cI && (0, WI.jsxs)(WI.Fragment, {
            children: [(0, WI.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, WI.jsx)(RI.b, {
                itemName: cI,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, WI.jsx)("span", {
              children: cI
            }), BI && (0, WI.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, WI.jsx)(TI.d, {
                name: "crosshairs"
              }), " ", aI(`${hI}headshot`)]
            })]
          }),
          state: XI
        }), GI && (0, WI.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, WI.jsx)(JI.i, {
            surface: "card",
            value: String(zI),
            label: aI(`${hI}killsThisLife`)
          }), (0, WI.jsx)(JI.i, {
            surface: "card",
            icon: (0, WI.jsx)(TI.d, {
              name: "crosshairs"
            }),
            value: String(dI),
            label: aI(`${hI}streakPoints`)
          }), (0, WI.jsx)(JI.i, {
            surface: "card",
            icon: (0, WI.jsx)(TI.d, {
              name: "coins"
            }),
            value: `+${CI}`,
            label: aI(`${hI}goldEarned`),
            gold: !0
          })]
        }), (0, WI.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, WI.jsx)(UL.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              mL.h.openPage(wL.r.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, WI.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [aI(`${hI}changeLoadout`), (0, WI.jsx)(BL.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, WI.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: XI.status
          })]
        })]
      })
    }

    function lL(II) {
      switch (II) {
        case "self":
          return `${hI}diedSelf`;
        case "void":
          return `${hI}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var nL = eI(2593);
    const DL = [1, 0, 2],
      OL = [`${hI}place1`, `${hI}place2`, `${hI}place3`],
      ML = [`${hI}place1Short`, `${hI}place2Short`, `${hI}place3Short`],
      NL = {
        streak: `${hI}reasonTimeUp_streak`,
        diamonds: `${hI}reasonTimeUp_diamonds`,
        kills: `${hI}reasonTimeUp_kills`
      },
      ZL = {
        streak: null,
        diamonds: `${hI}reasonTarget_diamonds`,
        kills: `${hI}reasonTarget_kills`
      };

    function jL(II) {
      let {
        store: LI
      } = II;
      const eI = (0, sI.f)(LI, "roundEnd"),
        AI = (0, sI.f)(LI, "hud").wire,
        XI = (0, nL.m)("localPlayerAlive"),
        aI = (0, HI.i)(eI.lobbyAt),
        KI = (0, JI.p)();
      return "roundEnd" !== eI.wire[0] || !AI || !XI || aI <= 0 || KI ? null : (0, WI.jsx)(QL, {
        wire: eI.wire,
        hud: AI,
        lobbyAt: eI.lobbyAt,
        secondsLeft: aI
      }, eI.lobbyAt)
    }
    const QL = (0, AI.memo)((function(II) {
      let {
        wire: LI,
        hud: eI,
        lobbyAt: XI,
        secondsLeft: aI
      } = II;
      const {
        t: KI
      } = (0, vI.C)(), [SI] = (0, AI.useState)((() => Math.max(0, XI - performance.now()))), fI = (0, JI.q)(), [, GI, uI, HI, , cI, BI, pI, CI, wI, , mI, sI, FI, lI, nI, DI, OI] = LI, [, , MI, NI, , ZI, jI, QI] = eI, iI = "tdm" === MI, VI = II => II === jI ? KI(`${hI}teamYours`, {
        team: KI(dI[II])
      }) : KI(dI[II]);
      return (0, WI.jsxs)("div", {
        className: yI()("ShootingResults", "win" === GI ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${OI}ms`,
          "--lobbyElapsedMs": `${Math.max(0,OI-SI)}ms`
        },
        children: [(0, WI.jsx)(JI.e, {
          children: iL(KI, LI, iI, QI, fI)
        }), (0, WI.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [iI && (0, WI.jsxs)(WI.Fragment, {
            children: [(0, WI.jsx)("span", {
              className: "ShootingResultsTeam",
              children: VI("Red")
            }), (0, WI.jsx)("b", {
              style: zI("Red", "tdm"),
              children: pI
            }), (0, WI.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, WI.jsx)("b", {
              style: zI("Blue", "tdm"),
              children: CI
            }), (0, WI.jsx)("span", {
              className: "ShootingResultsTeam",
              children: VI("Blue")
            })]
          }), !iI && ("win" === GI || "" !== cI) && (0, WI.jsxs)(WI.Fragment, {
            children: [(0, WI.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === GI ? KI(`${hI}youWonWith`) : KI(`${hI}playerWonWith`, {
                name: fI(cI)
              })
            }), (0, WI.jsx)("b", {
              style: zI(HI, "ffa"),
              children: wI
            })]
          })]
        }), (0, WI.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: VL(KI, BI, iI, UI(NI), ZI)
        }), mI.length > 0 && (0, WI.jsx)("div", {
          className: "ShootingResultsPodium",
          children: DL.filter((II => II < mI.length)).map((II => (0, WI.jsx)(EL, {
            entry: mI[II],
            place: II,
            mvp: mI[II][0] === sI,
            tdm: iI
          }, II)))
        }), !QI && (0, WI.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, WI.jsx)(JI.i, {
            surface: "hud",
            value: String(FI),
            label: KI(`${hI}kills`)
          }), (0, WI.jsx)(JI.i, {
            surface: "hud",
            value: String(lI),
            label: KI(`${hI}deaths`)
          }), (0, WI.jsx)(JI.i, {
            surface: "hud",
            icon: (0, WI.jsx)(TI.d, {
              name: "crosshairs"
            }),
            value: String(nI),
            label: KI(`${hI}bestStreak`)
          }), (0, WI.jsx)(JI.i, {
            surface: "hud",
            icon: (0, WI.jsx)(TI.d, {
              name: "coins"
            }),
            value: `+${DI}`,
            label: KI(`${hI}goldEarned`),
            gold: !0
          })]
        }), (0, WI.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, WI.jsx)("span", {
            children: KI(`${hI}backToLobby`, {
              seconds: String(aI)
            })
          }), (0, WI.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, WI.jsx)("i", {})
          })]
        })]
      })
    }));

    function iL(II, LI, eI, AI, XI) {
      const [, aI, KI, SI, , fI] = LI;
      return AI && eI ? II(`${hI}teamWins`, {
        team: wI(SI) ? II(dI[SI]) : SI
      }) : AI ? "" === fI ? II(`${hI}matchOver`) : II(`${hI}playerWins`, {
        name: XI(fI)
      }) : "win" === aI ? II(`${hI}victory`) : eI || 0 === KI ? II(`${hI}defeat`) : KI <= OL.length ? II(OL[KI - 1]) : II(`${hI}placeNth`, {
        place: String(KI)
      })
    }

    function VL(II, LI, eI, AI, XI) {
      switch (LI) {
        case "timeUp":
          return II(NL[AI]);
        case "target": {
          const LI = ZL[AI];
          return LI && XI > 0 ? II(LI, {
            target: String(XI)
          }) : II(`${hI}reasonTarget`)
        }
        case "lastTeam":
          return II(eI ? `${hI}reasonLastTeam` : `${hI}reasonLastPlayer`)
      }
    }

    function EL(II) {
      let {
        entry: LI,
        place: eI,
        mvp: AI,
        tdm: XI
      } = II;
      const {
        t: aI
      } = (0, vI.C)(), KI = (0, JI.q)(), [SI, fI, GI, uI, HI] = LI, cI = (0, JI.l)();
      return (0, WI.jsxs)(qI.b, {
        level: 3,
        surface: "page",
        className: yI()("ShootingPodiumCard", `Place${eI+1}`, {
          Mvp: AI,
          Mine: SI === cI,
          Team: XI
        }),
        style: XI ? zI(GI, "tdm") : void 0,
        children: [AI && (0, WI.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, WI.jsx)(TI.d, {
            name: "crown"
          })
        }), (0, WI.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, WI.jsx)(JI.b, {
            playerId: SI
          })
        }), (0, WI.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [aI(ML[eI]), AI && ` \xb7 ${aI(`${hI}mvp`)}`]
        }), (0, WI.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: KI(fI)
        }), (0, WI.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: aI(`${hI}podiumStats`, {
            kills: String(uI),
            score: String(HI)
          })
        })]
      })
    }

    function xL(II) {
      var LI, eI;
      let {
        store: XI,
        variation: aI
      } = II;
      const SI = "lobby" !== (null !== (LI = null === (eI = (0, sI.f)(XI, "hud").wire) || void 0 === eI ? void 0 : eI[1]) && void 0 !== LI ? LI : "lobby");
      return (0, CL.d)(SI), (0, AI.useEffect)((() => (0, KI.H)((II => (0, WI.jsx)(FL, {
        store: XI,
        variation: aI,
        state: II
      })))), [XI, aI]), (0, WI.jsx)(jL, {
        store: XI
      })
    }

    function YL(II) {
      return (0, WI.jsxs)(WI.Fragment, {
        children: [(0, WI.jsx)(zL, {
          ...II
        }), (0, WI.jsx)(xL, {
          ...II
        }), (0, WI.jsx)(iI, {
          ...II
        })]
      })
    }
    const rL = "CubeWarfareUi",
      RL = "CubeWarfareFfa",
      qL = function(II, LI, eI, aI) {
        let {
          localPlayerId: uI
        } = aI;
        const yI = new NI,
          TI = "tdm" === eI ? "tdm" : "ffa";
        let HI = null,
          vI = null,
          cI = null;
        return {
          onCreate: II => {
            document.body.classList.add(rL), document.body.classList.toggle(RL, "ffa" === TI), vI = new fI.c(II, uI), cI = (0, GI.f)(II), HI = (0, KI.I)((0, AI.createElement)(AI.Fragment, null, (0, AI.createElement)(SI.e, {
              controller: vI
            }), (0, AI.createElement)(YL, {
              store: yI,
              votes: cI,
              variation: TI
            })), {
              content: (0, AI.createElement)(nI, {
                store: yI,
                variation: TI
              })
            })
          },
          onClose: () => {
            var II, LI, eI;
            document.body.classList.remove(rL, RL), null === (II = HI) || void 0 === II || II(), HI = null, null === (LI = vI) || void 0 === LI || LI.dispose(), vI = null, null === (eI = cI) || void 0 === eI || eI.dispose(), cI = null
          },
          onAfterRender: (II, LI) => {
            var eI;
            null === (eI = vI) || void 0 === eI || eI.frame(LI.cameraHeading)
          },
          onReceivedMessageFromServer: (II, LI) => {
            if (yI.Ry(II, LI), II === XI) {
              var eI;
              const II = yI.get("lobby").wire;
              null === (eI = cI) || void 0 === eI || eI.onCards("lobby" === II[0] ? II[9] : [])
            }
          }
        }
      }
  },
  65829: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(73),
      XI = eI(1336);
    const aI = (0, AI.memo)((function(II) {
      let {
        controller: LI
      } = II;
      return (0, XI.jsxs)("div", {
        className: "DamageFeedback",
        ref: LI.bindElement,
        children: [(0, XI.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, XI.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, XI.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65824: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI
    });
    var AI = eI(4132),
      XI = eI(29);
    const aI = "DamageFeedbackArcsShown",
      KI = "DamageFeedbackLowShown",
      SI = .45,
      fI = .2;
    class GI {
      constructor(II, LI) {
        let {
          arcs: eI = !0,
          edgeGlow: AI = !0,
          lowHealthShade: aI = !0,
          enabled: KI = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = II, this.localPlayerId = LI, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.ZA = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = II => {
          var LI, eI;
          this.clearHits(), this.root = II, this.lowLayer = null !== (LI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackLow")) && void 0 !== LI ? LI : null, this.arcLayer = null !== (eI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackArcs")) && void 0 !== eI ? eI : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: eI,
          edgeGlow: AI,
          lowHealthShade: aI
        }, this.enabled = KI, this.token = XI.i.subscribe("damagedByOtherPlayer", (II => {
          let {
            direction: LI,
            MA: eI
          } = II;
          this.onHurt(LI, eI)
        })), this.syncHealth(), this.showBodyClasses()
      }
      fW(II) {
        II !== this.enabled && (this.enabled = II, this.showBodyClasses(), II || this.clearHits(), this.showRoot())
      }
      frame(II) {
        this.syncHealth(), this.cameraHeading = II;
        for (const LI of this.arcs) this.drawArcAngle(LI)
      }
      dispose() {
        XI.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aI, KI)
      }
      showBodyClasses() {
        document.body.classList.toggle(aI, this.enabled && this.parts.arcs), document.body.classList.toggle(KI, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var II;
        const LI = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          eI = null !== (II = null === LI || void 0 === LI ? void 0 : LI.watchingId) && void 0 !== II ? II : null;
        eI !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = eI);
        const XI = (0, AI.g)(LI, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          aI = (0, AI.g)(LI, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          KI = (0, AI.g)(LI, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(XI, this.readHealth) && Object.is(aI, this.readShield) && Object.is(KI, this.readMaxHealth)) return;
        if (this.readHealth = XI, this.readShield = aI, this.readMaxHealth = KI, null === XI || void 0 === XI || !KI) return this.lastHealthPool = null, this.maxHealth = null, this.ZA = 1, this.dead = !1, void this.drawLow();
        const SI = XI + (null !== aI && void 0 !== aI ? aI : 0);
        if (null !== this.lastHealthPool && SI < this.lastHealthPool) {
          const II = performance.now(),
            LI = (this.lastHealthPool - SI) / KI;
          this.lastDrop = II - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + LI,
            at: this.lastDrop.at
          } : {
            frac: LI,
            at: II
          }
        }
        this.dead = XI <= 0, this.dead && this.clearHits(), this.lastHealthPool = SI, this.maxHealth = KI, this.ZA = XI > 0 ? XI / KI : 1, this.drawLow()
      }
      onHurt(II, LI) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const eI = Math.min(1, this.takeDamageFrac(LI) / .3);
        null !== II && this.parts.arcs && this.showArc(II, eI), this.parts.edgeGlow && this.flashEdge(null === II ? null : II - this.cameraHeading, .4 + .6 * eI)
      }
      takeDamageFrac(II) {
        if (void 0 !== II && this.maxHealth) return II / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: LI
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, LI
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const II = yI((SI - this.ZA) / .25),
          LI = yI((fI - this.ZA) / .15000000000000002),
          eI = this.ZA < SI;
        this.lowLayer.classList.toggle("Active", eI), this.lowLayer.classList.toggle("Critical", this.ZA < fI), this.lowLayer.style.opacity = String(eI ? .55 + .3 * II + .15 * LI : 0)
      }
      showArc(II, LI) {
        var eI, AI;
        if (!this.arcLayer) return;
        let XI = this.arcs.find((LI => uI(LI.direction, II) < .6));
        if (!XI) {
          const LI = document.createElement("div");
          LI.className = "DamageFeedbackArc", LI.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(LI), XI = {
            element: LI,
            direction: II,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(XI)
        }
        XI.direction = II, this.drawArcAngle(XI);
        const aI = XI.fade ? Number(getComputedStyle(XI.element).opacity) : 0;
        null === (eI = XI.fade) || void 0 === eI || eI.cancel(), null === (AI = XI.pop) || void 0 === AI || AI.cancel(), XI.element.style.opacity = "1";
        const KI = XI.element.animate([{
          opacity: aI
        }, {
          opacity: 1
        }], 144);
        XI.fade = KI, XI.pop = XI.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * LI
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const SI = XI;
        KI.onfinish = () => {
          if (SI.fade !== KI) return;
          const II = SI.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          II.startTime = KI.startTime, SI.fade = II, II.onfinish = () => {
            SI.fade === II && (SI.element.remove(), TI(this.arcs, SI))
          }
        }
      }
      drawArcAngle(II) {
        const LI = II.direction - this.cameraHeading;
        (null === II.drawnAngle || Math.abs(LI - II.drawnAngle) > .005) && (II.drawnAngle = LI, II.element.style.rotate = `${LI}rad`)
      }
      flashEdge(II, LI) {
        var eI, AI, XI;
        if (!this.root) return;
        let aI = this.flashes.find((LI => null === LI.angle || null === II ? LI.angle === II : uI(LI.angle, II) < .5));
        if (!aI) {
          const LI = document.createElement("div");
          LI.className = "DamageFeedbackFlash";
          const eI = LI.appendChild(document.createElement("div"));
          eI.className = "DamageFeedbackFlashGlow", this.root.insertBefore(LI, this.arcLayer), aI = {
            element: LI,
            glow: eI,
            angle: II,
            level: 0,
            animation: null
          }, this.flashes.push(aI)
        }
        const KI = null === (eI = aI.animation) || void 0 === eI || null === (AI = eI.effect) || void 0 === AI ? void 0 : AI.getComputedTiming().progress,
          SI = null === KI || void 0 === KI ? 0 : aI.level * (1 - KI);
        aI.level = Math.min(1, Math.max(LI, SI + .6 * LI)), aI.angle = II;
        const {
          x: fI,
          y: GI,
          rx: yI,
          ry: HI
        } = function(II, LI) {
          const eI = window.innerWidth,
            AI = window.innerHeight;
          if (null === II) return {
            x: eI / 2,
            y: AI / 2,
            rx: 0,
            ry: 0
          };
          const XI = Math.sin(II),
            aI = -Math.cos(II),
            KI = eI / 2 / Math.max(1e-6, Math.abs(XI)),
            SI = AI / 2 / Math.max(1e-6, Math.abs(aI)),
            fI = Math.min(KI, SI),
            GI = Math.round(eI / 2 + XI * fI),
            uI = Math.round(AI / 2 + aI * fI),
            yI = AI / 100 * (.85 + .25 * LI),
            TI = KI <= SI,
            HI = Math.round((TI ? 30 : 74) * yI),
            vI = Math.round((TI ? 58 : 26) * yI);
          return {
            x: GI,
            y: uI,
            rx: HI,
            ry: vI
          }
        }(II, aI.level), {
          style: vI
        } = aI.glow;
        aI.glow.classList.toggle("Everywhere", null === II), vI.setProperty("--glowX", `${fI}px`), vI.setProperty("--glowY", `${GI}px`), vI.setProperty("--glowRx", `${yI}px`), vI.setProperty("--glowRy", `${HI}px`), aI.element.style.transformOrigin = `${fI}px ${GI}px`, null === (XI = aI.animation) || void 0 === XI || XI.cancel();
        const cI = aI.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: aI.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * aI.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * aI.level
        });
        aI.animation = cI;
        const JI = aI;
        cI.onfinish = () => {
          JI.animation === cI && (JI.element.remove(), TI(this.flashes, JI))
        }
      }
      clearHits() {
        for (const AI of this.arcs) {
          var II, LI;
          null === (II = AI.fade) || void 0 === II || II.cancel(), AI.fade = null, null === (LI = AI.pop) || void 0 === LI || LI.cancel(), AI.element.remove()
        }
        this.arcs.length = 0;
        for (const AI of this.flashes) {
          var eI;
          null === (eI = AI.animation) || void 0 === eI || eI.cancel(), AI.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function uI(II, LI) {
      return Math.abs(Math.atan2(Math.sin(II - LI), Math.cos(II - LI)))
    }

    function yI(II) {
      return Math.max(0, Math.min(1, II))
    }

    function TI(II, LI) {
      const eI = II.indexOf(LI); - 1 !== eI && II.splice(eI, 1)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);