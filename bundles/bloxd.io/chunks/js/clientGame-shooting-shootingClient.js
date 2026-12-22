export const id = 31;
export const ids = [31];
export const modules = {
  65936: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => OL
    });
    var EF = yF(70);
    const VF = "shootingLobby",
      UF = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var ZF = yF(4263),
      pF = yF(65683),
      uF = yF(65679),
      HF = yF(65336),
      NF = yF(1302),
      rF = yF.n(NF),
      AF = yF(1824),
      CF = yF(42466),
      JF = yF(1469),
      GF = yF(65350),
      eF = yF(65356),
      bF = yF(439);
    const vF = "shootingOverlays:";

    function QF(FF, LF) {
      var yF;
      return "tdm" === LF && RF(FF) ? UF[FF] : null !== (yF = (0, bF.gb)(FF)) && void 0 !== yF ? yF : "#ffffff"
    }

    function MF(FF, LF) {
      return {
        "--team": QF(FF, LF)
      }
    }
    const wF = {
        Red: `${vF}teamRed`,
        Blue: `${vF}teamBlue`
      },
      aF = {
        diamonds: `${vF}mutation_diamonds`,
        explosives: `${vF}mutation_explosives`,
        gungame: `${vF}mutation_gungame`
      };

    function RF(FF) {
      return Object.hasOwn(UF, FF)
    }
    const qF = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function gF(FF) {
      return qF[FF]
    }
    var fF = yF(65364),
      tF = yF(1343);
    const XF = ["Red", "Blue"],
      kF = {
        streak: `${vF}scoreIs_streak`,
        diamonds: `${vF}scoreIs_diamonds`,
        kills: `${vF}scoreIs_kills`
      };

    function PF(FF) {
      var LF;
      let {
        store: yF,
        variation: EF
      } = FF;
      const {
        t: VF
      } = (0, JF.H)(), UF = (0, fF.g)(yF, "leaderboard"), ZF = (0, fF.g)(yF, "hud"), [, pF = "lobby", , uF = "normal", , , HF = "", , , NF = null] = null !== (LF = ZF.wire) && void 0 !== LF ? LF : [], bF = (0, CF.e)("match" === pF ? ZF.endsAt : 0), QF = (0, eF.l)(), MF = "tdm" === EF, RF = "normal" === uF ? null : aF[uF], qF = "Blue" === HF ? [...XF].reverse() : XF, PF = FF => "tdm" !== (null === NF || void 0 === NF ? void 0 : NF[0]) ? 0 : "Red" === FF ? NF[1] : NF[2];
      return (0, tF.jsxs)(GF.e, {
        titleId: "shootingBoardTitle",
        title: VF(MF ? `${vF}teamDeathmatch` : `${vF}freeForAll`),
        className: rF()({
          ShootingBoardFfa: !MF
        }),
        meta: (0, tF.jsxs)(tF.Fragment, {
          children: [RF && (0, tF.jsx)("span", {
            children: VF(RF)
          }), "match" === pF && (0, tF.jsxs)("span", {
            children: [(0, tF.jsx)(AF.b, {
              name: "stopwatch"
            }), " ", (0, CF.b)(bF)]
          })]
        }),
        footer: (0, tF.jsxs)(tF.Fragment, {
          children: [(0, tF.jsx)("span", {
            children: VF(kF[gF(uF)])
          }), (0, tF.jsx)("span", {
            children: VF(`${vF}kdLegend`)
          })]
        }),
        children: [MF && qF.map((FF => (0, tF.jsx)(nF, {
          title: VF(wF[FF]),
          team: {
            id: FF,
            score: PF(FF),
            mine: FF === HF
          },
          rows: UF.filter((LF => LF[2] === FF)),
          localId: QF
        }, FF))), !MF && (0, tF.jsx)(nF, {
          title: VF(`${vF}players`),
          team: null,
          rows: UF,
          localId: QF
        })]
      })
    }

    function nF(FF) {
      let {
        title: LF,
        team: yF,
        rows: EF,
        localId: VF
      } = FF;
      const {
        t: UF
      } = (0, JF.H)(), ZF = (0, eF.q)(), pF = [{
        key: "name",
        header: (0, tF.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, tF.jsxs)("span", {
            children: [LF, (null === yF || void 0 === yF ? void 0 : yF.mine) && (0, tF.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", UF(`${vF}you`)]
            })]
          }), yF && (0, tF.jsx)("b", {
            children: yF.score
          })]
        })
      }, {
        key: "kills",
        header: (0, tF.jsx)("abbr", {
          title: UF(`${vF}kills`),
          children: UF(`${vF}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, tF.jsx)("abbr", {
          title: UF(`${vF}deaths`),
          children: UF(`${vF}deathsShort`)
        })
      }, {
        key: "score",
        header: UF(`${vF}score`)
      }];
      return (0, tF.jsx)(GF.d, {
        columns: pF,
        teamStyle: yF ? MF(yF.id, "tdm") : void 0,
        rows: EF,
        getRowKey: FF => FF[0],
        renderRow: (FF, LF) => {
          const [EF, UF, pF, uF, HF, NF, AF] = FF, CF = LF + 1;
          return (0, tF.jsx)(GF.c, {
            playerId: EF,
            name: ZF(UF),
            mine: EF === VF,
            dead: !AF,
            style: yF ? void 0 : MF(pF, "ffa"),
            lead: !yF && (0, tF.jsx)("span", {
              className: rF()("ShootingBoardPlace", `Place${CF}`),
              children: CF
            }),
            values: [uF, HF, NF]
          })
        }
      })
    }
    var IF = yF(65373);

    function DF(FF) {
      return `shooting:${FF}`
    }
    class WF extends fF.c {
      constructor() {
        super(DF, {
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
      Ir(FF, LF) {
        switch (FF) {
          case "shootingHud":
            return this.receiveHud(LF), !0;
          case VF: {
            const FF = LF;
            return this.set("lobby", {
              wire: FF,
              startsAt: "lobby" === FF[0] ? (0, IF.d)(FF[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const FF = LF;
            return this.set("roundEnd", {
              wire: FF,
              lobbyAt: "roundEnd" === FF[0] ? performance.now() + FF[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", LF), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(LF)]), !0;
          case "shootingEvent":
            return this.receiveEvent(LF), !0;
          default:
            return !1
        }
      }
      receiveHud(FF) {
        var LF;
        const yF = this.get("hud"),
          EF = (null === (LF = yF.wire) || void 0 === LF ? void 0 : LF[1]) === FF[1];
        yF.wire && !EF && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: FF,
          endsAt: (0, IF.d)(FF[4], EF ? yF.endsAt : 0),
          spawnProtectionEndsAt: 0 === FF[13] ? 0 : (0, IF.d)(FF[13], yF.spawnProtectionEndsAt)
        })
      }
      receiveEvent(FF) {
        switch (FF[0]) {
          case "kill":
            this.set("kill", this.entry(FF));
            break;
          case "tier":
            this.set("tier", this.entry(FF));
            break;
          case "death":
            this.set("death", this.entry(FF))
        }
      }
    }
    var KF = yF(65381),
      cF = yF(65383),
      mF = yF(65402);

    function hF(FF) {
      var LF;
      let {
        store: yF,
        votes: EF,
        variation: VF
      } = FF;
      const {
        t: UF
      } = (0, JF.H)(), ZF = (0, fF.g)(yF, "lobby");
      if ("lobby" !== ZF.wire[0]) return null;
      const pF = ZF.wire;
      return (0, tF.jsx)(KF.c, {
        status: (0, tF.jsx)(zF, {
          wire: pF,
          startsAt: ZF.startsAt,
          variation: VF
        }),
        cards: pF[9].length > 0 && (0, tF.jsx)(mF.e, {
          maps: pF[9],
          myVoteWeight: null !== (LF = pF[10]) && void 0 !== LF ? LF : 1,
          mapAdd: pF[11],
          votes: EF,
          imageDir: "shooting",
          mutationLabel: FF => "normal" === FF ? null : UF(aF[FF])
        })
      })
    }
    const zF = (0, EF.memo)((function(FF) {
      let {
        wire: LF,
        startsAt: yF,
        variation: EF
      } = FF;
      const {
        t: VF
      } = (0, JF.H)(), [, UF, , ZF, pF, uF, HF, NF, rF] = LF;
      return (0, tF.jsxs)(cF.h, {
        waiting: "waiting" === UF,
        startsAt: yF,
        children: ["tdm" === EF && (0, tF.jsxs)(tF.Fragment, {
          children: [(0, tF.jsx)(cF.b, {
            label: VF(wF.Blue),
            count: HF,
            cap: NF,
            mine: "Blue" === rF,
            style: MF("Blue", "tdm")
          }), (0, tF.jsx)(cF.i, {
            onPad: "" !== rF
          }), (0, tF.jsx)(cF.b, {
            label: VF(wF.Red),
            count: uF,
            cap: NF,
            mine: "Red" === rF,
            style: MF("Red", "tdm")
          })]
        }), "ffa" === EF && (0, tF.jsx)(cF.f, {
          count: ZF,
          max: pF
        })]
      })
    }));
    var BF = yF(15),
      oF = yF(1920),
      sF = yF(42267),
      SF = yF(13025),
      lF = yF(2783),
      OF = yF(1546),
      jF = yF(65404);
    const YF = (0, EF.memo)((function(FF) {
      let {
        wire: LF,
        endsAt: yF,
        leaderboard: VF
      } = FF;
      const {
        t: UF
      } = (0, JF.H)(), {
        isTouchScreen: ZF
      } = (0, BF.k)(["isTouchScreen"]), [pF, uF] = (0, EF.useState)(null), [HF, NF] = (0, EF.useState)(null), {
        top: rF
      } = (0, SF.O)(HF, pF, ZF);
      (0, jF.d)(pF, rF);
      const [, , AF, CF, , GF, eF, bF, vF, QF, MF] = LF, wF = GF > 0 ? UF("cubeWarfareHud:firstTo", {
        target: GF
      }) : UF("cubeWarfareHud:timeLeft");
      return (0, tF.jsxs)("div", {
        ref: uF,
        className: "CubeWarfareScoreBarContainer",
        style: null === rF ? void 0 : {
          top: rF
        },
        children: [(0, tF.jsxs)("div", {
          ref: NF,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === QF[0] && (0, tF.jsx)(iF, {
            myTeam: eF,
            redScore: QF[1],
            blueScore: QF[2],
            leaderboard: VF,
            target: "diamonds" === CF ? GF : 0,
            clock: (0, tF.jsx)(TF, {
              endsAt: yF,
              label: wF
            })
          }), "ffa" === QF[0] && (0, tF.jsx)(dF, {
            myTeam: eF,
            myScore: vF,
            myRank: QF[1],
            playerCount: QF[2],
            leader: QF[3],
            second: QF[4],
            spectating: bF,
            target: GF,
            clock: (0, tF.jsx)(TF, {
              endsAt: yF,
              label: wF
            })
          })]
        }), null !== MF && (0, tF.jsxs)(xF, {
          children: [(0, tF.jsx)("span", {
            children: UF("cubeWarfareHud:gungameKills", {
              kills: MF[0],
              target: GF
            })
          }), "" !== MF[2] && (0, tF.jsxs)(tF.Fragment, {
            children: [(0, tF.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, tF.jsx)("span", {
              children: UF("cubeWarfareHud:nextWeapon")
            }), (0, tF.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, tF.jsx)(lF.d, {
                itemName: MF[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === MF && "diamonds" === CF && (0, tF.jsxs)(xF, {
          children: [(0, tF.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, tF.jsx)(lF.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, tF.jsx)("span", {
            children: UF("cubeWarfareHud:collectDiamonds")
          })]
        }), null === MF && "diamonds" !== CF && "tdm" === AF && !bF && (0, tF.jsxs)(xF, {
          children: [(0, tF.jsx)("span", {
            children: UF("cubeWarfareHud:yourScore")
          }), (0, tF.jsx)("b", {
            children: vF
          })]
        })]
      })
    }));

    function xF(FF) {
      let {
        children: LF
      } = FF;
      return (0, tF.jsx)(OF.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: LF
      })
    }

    function TF(FF) {
      let {
        endsAt: LF,
        label: yF
      } = FF;
      const EF = (0, CF.e)(LF);
      return (0, tF.jsxs)(OF.d, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, tF.jsx)("div", {
          className: rF()("CubeWarfareClockTime", {
            Urgent: EF < 60
          }),
          children: (0, CF.b)(EF)
        }), (0, tF.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: yF
        })]
      })
    }

    function iF(FF) {
      const {
        t: LF
      } = (0, JF.H)(), yF = LF => FF.leaderboard.filter((FF => FF[2] === LF)), EF = {
        team: "Red",
        name: LF(wF.Red),
        score: FF.redScore,
        members: yF("Red")
      }, VF = {
        team: "Blue",
        name: LF(wF.Blue),
        score: FF.blueScore,
        members: yF("Blue")
      }, [UF, ZF] = "Blue" === FF.myTeam ? [VF, EF] : [EF, VF], pF = (yF, EF) => (0, tF.jsxs)(OF.d, {
        level: 3,
        surface: "hud",
        className: rF()("CubeWarfareSide", EF, `Team-${yF.team}`, {
          Mine: yF.team === FF.myTeam
        }),
        style: MF(yF.team, "tdm"),
        children: [yF.team === FF.myTeam && (0, tF.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: LF("shootingOverlays:you")
        }), (0, tF.jsx)("div", {
          className: "CubeWarfareHeads",
          children: yF.members.map((FF => {
            let [LF, , , , , , yF] = FF;
            return (0, tF.jsx)("span", {
              className: rF()("CubeWarfareHead", {
                Dead: !yF
              }),
              children: (0, tF.jsx)(eF.c, {
                playerId: LF
              })
            }, LF)
          }))
        }), (0, tF.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, tF.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, tF.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: yF.name
            })
          }), (0, tF.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: yF.score
          })]
        }), (0, tF.jsx)(FL, {
          score: yF.score,
          target: FF.target
        })]
      });
      return (0, tF.jsxs)(tF.Fragment, {
        children: [pF(UF, "Left"), FF.clock, pF(ZF, "Right")]
      })
    }

    function dF(FF) {
      var LF;
      const {
        t: yF
      } = (0, JF.H)(), EF = (0, eF.q)(), VF = null !== (LF = FF.second) && void 0 !== LF ? LF : FF.spectating || FF.playerCount > 1 ? FF.leader : null;
      return (0, tF.jsxs)(tF.Fragment, {
        children: [!FF.spectating && (0, tF.jsxs)(OF.d, {
          level: 3,
          surface: "hud",
          className: rF()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, bF.gb)(FF.myTeam)
          },
          children: [(0, tF.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: yF("shootingOverlays:you")
          }), (0, tF.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, tF.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, tF.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: yF("cubeWarfareHud:rank", {
                  rank: FF.myRank
                })
              })
            }), (0, tF.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: FF.myScore
            })]
          }), (0, tF.jsx)(FL, {
            score: FF.myScore,
            target: FF.target
          })]
        }), FF.clock, null !== VF && (0, tF.jsxs)(OF.d, {
          level: 3,
          surface: "hud",
          className: rF()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, tF.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, tF.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, tF.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== FF.second ? yF("cubeWarfareHud:second") : yF("cubeWarfareHud:leader")
              }), (0, tF.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: EF(VF[1])
              })]
            }), (0, tF.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: VF[2]
            })]
          }), (0, tF.jsx)(FL, {
            score: VF[2],
            target: FF.target
          })]
        })]
      })
    }

    function FL(FF) {
      let {
        score: LF,
        target: yF
      } = FF;
      return (0, tF.jsx)("div", {
        className: rF()("CubeWarfareStrip", {
          Progress: yF > 0
        }),
        children: yF > 0 && (0, tF.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,LF/yF)})`
          }
        })
      })
    }
    var LL = yF(42453);
    const yL = (0, EF.memo)((function(FF) {
      let {
        wire: LF
      } = FF;
      const {
        isTouchScreen: yF
      } = (0, BF.k)(["isTouchScreen"]);
      return yF ? (0, tF.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, tF.jsx)(EL, {
          wire: LF,
          touch: !0
        })
      }) : (0, tF.jsx)(LL.f, {
        placement: "bottomLeft",
        children: (0, tF.jsx)(EL, {
          wire: LF
        })
      })
    }));

    function EL(FF) {
      let {
        wire: LF,
        touch: yF = !1
      } = FF;
      const {
        t: EF
      } = (0, JF.H)(), VF = LF[11], UF = LF[12], ZF = UF.findIndex((FF => {
        let [, LF] = FF;
        return VF < LF
      }));
      return (0, tF.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, tF.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, tF.jsx)(AF.b, {
            name: "crosshairs"
          }), VF]
        }), UF.map(((FF, LF) => {
          let [pF, uF, HF, NF, CF] = FF;
          const JF = VF >= uF,
            GF = 0 === LF ? 0 : UF[LF - 1][1],
            eF = JF ? 1 : LF === ZF ? Math.max(0, (VF - GF) / (uF - GF)) : 0;
          return (0, tF.jsxs)("div", {
            className: rF()("CubeWarfarePerk", {
              Active: CF,
              Reached: JF,
              Next: LF === ZF
            }),
            children: [(0, tF.jsxs)(OF.d, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!JF && (0, tF.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${eF})`
                }
              }), (0, tF.jsx)(AF.b, {
                name: NF || "lock"
              })]
            }), (0, tF.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, tF.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: HF || EF("cubeWarfareHud:tier", {
                  tier: pF
                })
              }), (0, tF.jsxs)("small", {
                children: [JF && EF(CF ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !JF && !yF && EF("cubeWarfareHud:toGo", {
                  count: uF - VF
                }), !JF && yF && (0, tF.jsxs)(tF.Fragment, {
                  children: [(0, tF.jsx)(AF.b, {
                    name: "crosshairs"
                  }), " ", uF]
                })]
              })]
            })]
          }, pF)
        }))]
      })
    }
    var VL = yF(65417);
    const UL = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function ZL(FF) {
      let {
        store: LF
      } = FF;
      const yF = NL((0, fF.g)(LF, "kill"), 2500),
        EF = (0, eF.q)();
      return yF ? (0, tF.jsx)(uL, {
        victimName: EF(yF.wire[2]),
        headshot: yF.wire[4],
        killsThisLife: yF.wire[5],
        gold: yF.wire[6]
      }, yF.seq) : null
    }

    function pL(FF) {
      let {
        store: LF
      } = FF;
      const yF = NL((0, fF.g)(LF, "tier"), 3500);
      return yF ? (0, tF.jsx)(HL, {
        tier: yF.wire[1],
        perk: yF.wire[2],
        icon: yF.wire[3]
      }, yF.seq) : null
    }

    function uL(FF) {
      let {
        victimName: LF,
        headshot: yF,
        killsThisLife: EF,
        gold: VF
      } = FF;
      const {
        t: UF
      } = (0, JF.H)(), ZF = UL[Math.min(EF, UL.length - 1)];
      return (0, tF.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [ZF && (0, tF.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: UF(ZF)
        }), (0, tF.jsxs)(OF.d, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, tF.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: UF("cubeWarfareHud:eliminated")
          }), (0, tF.jsx)("span", {
            className: "CubeWarfareKillName",
            children: LF
          })]
        }), (0, tF.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [VF > 0 && (0, tF.jsxs)(OF.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${VF}`, (0, tF.jsx)(AF.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), yF && (0, tF.jsxs)(OF.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, tF.jsx)(AF.b, {
              name: "crosshairs"
            }), UF("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function HL(FF) {
      let {
        tier: LF,
        perk: yF,
        icon: EF
      } = FF;
      const {
        t: VF
      } = (0, JF.H)();
      return (0, tF.jsxs)(OF.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, tF.jsx)(OF.d, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, tF.jsx)(AF.b, {
            name: EF || "crosshairs"
          })
        }), (0, tF.jsxs)("div", {
          children: [(0, tF.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: VF("cubeWarfareHud:tierReached", {
              tier: LF
            })
          }), (0, tF.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: yF ? VF("cubeWarfareHud:perkActive", {
              perk: yF
            }) : VF("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function NL(FF, LF) {
      return (0, VL.b)(FF ? FF.at + LF : 0), FF && performance.now() - FF.at < LF ? FF : null
    }
    var rL = yF(4224);

    function AL() {
      var FF, LF;
      const yF = null === (FF = (0, rL.j)("currencyAmounts")) || void 0 === FF || null === (LF = FF.gold) || void 0 === LF ? void 0 : LF.amount,
        [VF, UF] = (0, EF.useState)(0),
        ZF = (0, EF.useRef)(yF);
      return (0, EF.useEffect)((() => {
        void 0 !== yF && void 0 !== ZF.current && yF > ZF.current && UF((FF => FF + 1)), ZF.current = yF
      }), [yF]), void 0 === yF ? null : (0, tF.jsx)(LL.f, {
        placement: "statBars",
        children: (0, tF.jsxs)(OF.d, {
          level: 3,
          surface: "hud",
          className: rF()("CubeWarfareWallet SmallTextBold", {
            Bump: VF > 0
          }),
          children: [(0, tF.jsx)(AF.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), yF]
        }, VF)
      })
    }

    function CL(FF) {
      let {
        endsAt: LF
      } = FF;
      return 0 === LF ? null : (0, tF.jsx)(GL, {
        endsAt: LF
      }, LF)
    }

    function JL(FF) {
      let {
        endsAt: LF
      } = FF;
      return (0, VL.b)(LF), LF <= performance.now() ? null : (0, tF.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function GL(FF) {
      let {
        endsAt: LF
      } = FF;
      const {
        t: yF
      } = (0, JF.H)(), [VF] = (0, EF.useState)((() => Math.max(0, LF - performance.now())));
      return (0, VL.b)(LF), LF <= performance.now() ? null : (0, tF.jsxs)(OF.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, tF.jsx)(AF.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, tF.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [yF("cubeWarfareHud:spawnProtected"), (0, tF.jsx)("small", {
            children: yF("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, tF.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${VF}ms`
          }
        })]
      })
    }
    var eL = yF(65412),
      bL = yF(2605);
    const vL = FF => {
      var LF;
      const yF = null === (LF = FF.attributes.customAttributes) || void 0 === LF ? void 0 : LF.shotsLeft;
      return "number" === typeof yF && FF.clipSize ? (0, tF.jsx)(QL, {
        item: FF,
        shotsLeft: yF,
        clipSize: FF.clipSize
      }) : null
    };

    function QL(FF) {
      let {
        item: LF,
        shotsLeft: yF,
        clipSize: VF
      } = FF;
      const {
        t: UF
      } = (0, JF.H)(), ZF = function(FF, LF, yF) {
        const [VF, UF] = (0, EF.useState)(null), ZF = (0, EF.useRef)(FF), pF = (0, EF.useRef)(0);
        return (0, oF.f)("middleScreenBarInitiate", (FF => {
          let {
            duration: yF
          } = FF;
          yF >= 400 && ZF.current < LF && UF({
            key: ++pF.current,
            ms: yF
          })
        })), (0, oF.f)("middleScreenBarRemove", (() => {
          UF(null)
        })), (0, EF.useEffect)((() => {
          const LF = FF > ZF.current;
          ZF.current = FF, LF && UF(null)
        }), [FF]), (0, EF.useEffect)((() => {
          UF(null)
        }), [yF]), (0, EF.useEffect)((() => {
          if (!VF) return;
          const FF = window.setTimeout((() => {
            UF(null)
          }), VF.ms);
          return () => {
            window.clearTimeout(FF)
          }
        }), [VF]), VF
      }(yF, VF, LF.instance), pF = yF <= Math.ceil(.25 * VF);
      return (0, tF.jsx)(LL.f, {
        placement: "statBars",
        children: (0, tF.jsxs)(OF.d, {
          level: 3,
          surface: "hud",
          className: rF()("CubeWarfareAmmo", {
            Low: pF,
            Reloading: null !== ZF
          }),
          children: [null === ZF && (0, tF.jsxs)(tF.Fragment, {
            children: [(0, tF.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: yF
            }), (0, tF.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${VF}`
            })]
          }), null !== ZF && (0, tF.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [UF("cubeWarfareHud:reloading"), (0, tF.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${ZF.ms}ms`
              }
            }, ZF.key)]
          }), (0, tF.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, tF.jsx)(lF.d, {
              itemName: LF.name,
              amount: 0,
              gunTransform: "none"
            })
          }), pF && null === ZF && (0, tF.jsx)(bL.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function ML(FF) {
      let {
        store: LF
      } = FF;
      const yF = (0, fF.g)(LF, "hud"),
        VF = (0, fF.g)(LF, "leaderboard"),
        UF = (0, eF.p)();
      ! function(FF) {
        (0, EF.useEffect)((() => {
          const LF = (0, sF.r)({
              headshot: (LF, yF) => {
                var EF;
                const VF = performance.now(),
                  UF = FF.get("killfeed").findLast((FF => {
                    let {
                      at: EF,
                      wire: UF
                    } = FF;
                    return UF[0] === LF && UF[1] === yF && VF - EF < 3e3
                  }));
                return null !== (EF = null === UF || void 0 === UF ? void 0 : UF.wire[3]) && void 0 !== EF && EF
              },
              streakLabel: FF => `\xd7${FF}`
            }),
            yF = (0, sF.n)(vL);
          return () => {
            LF(), yF()
          }
        }), [FF])
      }(LF);
      const ZF = yF.wire;
      if (!ZF || "match" !== ZF[1] || UF) return null;
      const pF = !ZF[7];
      return (0, tF.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, tF.jsx)(YF, {
          wire: ZF,
          endsAt: yF.endsAt,
          leaderboard: VF
        }), pF && (0, tF.jsxs)(tF.Fragment, {
          children: [(0, tF.jsx)(yL, {
            wire: ZF
          }), (0, tF.jsx)(wL, {
            store: LF,
            protectionEndsAt: yF.spawnProtectionEndsAt
          }), (0, tF.jsx)(AL, {}), (0, tF.jsx)(JL, {
            endsAt: yF.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function wL(FF) {
      let {
        store: LF,
        protectionEndsAt: yF
      } = FF;
      const {
        isTouchScreen: EF
      } = (0, BF.k)(["isTouchScreen"]), VF = (0, oF.g)("aimingOverlay", "none"), UF = (0, tF.jsx)(CL, {
        endsAt: yF
      }), ZF = (0, tF.jsx)(pL, {
        store: LF
      }), pF = (0, tF.jsx)(ZL, {
        store: LF
      });
      if (!EF) return (0, tF.jsxs)(eL.e, {
        place: "OverHotbar",
        children: [UF, ZF, pF]
      });
      const uF = "sniper" === VF;
      return (0, tF.jsxs)(tF.Fragment, {
        children: [(0, tF.jsxs)(eL.e, {
          place: "AboveCrosshair",
          hidden: uF,
          children: [UF, pF]
        }), (0, tF.jsx)(eL.e, {
          place: "BelowCrosshair",
          hidden: uF,
          children: ZF
        })]
      })
    }
    var aL = yF(65426),
      RL = yF(430),
      qL = yF(1309),
      gL = yF(1936),
      fL = yF(65428),
      tL = yF(65423);

    function XL(FF) {
      var LF;
      let {
        store: yF,
        variation: EF,
        state: VF
      } = FF;
      const {
        t: UF
      } = (0, JF.H)(), ZF = (0, fF.g)(yF, "death"), pF = (0, fF.g)(yF, "leaderboard"), uF = (0, eF.q)(), HF = (0, tL.f)(ZF, VF.alive), [, NF, rF, CF, GF, bF, MF, wF, aF] = null !== HF && void 0 !== HF ? HF : [], RF = "player" === NF && "" !== rF, qF = null === (LF = pF.find((FF => FF[0] === rF))) || void 0 === LF ? void 0 : LF[2];
      return (0, tF.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": RF && qF ? QF(qF, EF) : void 0
        },
        children: [(0, tF.jsx)(fL.b, {
          killerId: RF && null !== rF && void 0 !== rF ? rF : null,
          eyebrow: RF && UF(`${vF}killedBy`),
          title: RF ? uF(null !== CF && void 0 !== CF ? CF : "") : UF(kL(NF)),
          detail: GF && (0, tF.jsxs)(tF.Fragment, {
            children: [(0, tF.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, tF.jsx)(lF.d, {
                itemName: GF,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, tF.jsx)("span", {
              children: GF
            }), bF && (0, tF.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, tF.jsx)(AF.b, {
                name: "crosshairs"
              }), " ", UF(`${vF}headshot`)]
            })]
          }),
          state: VF
        }), HF && (0, tF.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, tF.jsx)(eF.i, {
            surface: "card",
            value: String(MF),
            label: UF(`${vF}killsThisLife`)
          }), (0, tF.jsx)(eF.i, {
            surface: "card",
            icon: (0, tF.jsx)(AF.b, {
              name: "crosshairs"
            }),
            value: String(wF),
            label: UF(`${vF}streakPoints`)
          }), (0, tF.jsx)(eF.i, {
            surface: "card",
            icon: (0, tF.jsx)(AF.b, {
              name: "coins"
            }),
            value: `+${aF}`,
            label: UF(`${vF}goldEarned`),
            gold: !0
          })]
        }), (0, tF.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, tF.jsx)(gL.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              qL.e.openPage(RL.m.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, tF.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [UF(`${vF}changeLoadout`), (0, tF.jsx)(bL.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, tF.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: VF.status
          })]
        })]
      })
    }

    function kL(FF) {
      switch (FF) {
        case "self":
          return `${vF}diedSelf`;
        case "void":
          return `${vF}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var PL = yF(2687);
    const nL = [1, 0, 2],
      IL = [`${vF}place1`, `${vF}place2`, `${vF}place3`],
      DL = [`${vF}place1Short`, `${vF}place2Short`, `${vF}place3Short`],
      WL = {
        streak: `${vF}reasonTimeUp_streak`,
        diamonds: `${vF}reasonTimeUp_diamonds`,
        kills: `${vF}reasonTimeUp_kills`
      },
      KL = {
        streak: null,
        diamonds: `${vF}reasonTarget_diamonds`,
        kills: `${vF}reasonTarget_kills`
      };

    function cL(FF) {
      let {
        store: LF
      } = FF;
      const yF = (0, fF.g)(LF, "roundEnd"),
        EF = (0, fF.g)(LF, "hud").wire,
        VF = (0, PL.i)("localPlayerAlive"),
        UF = (0, CF.e)(yF.lobbyAt),
        ZF = (0, eF.p)();
      return "roundEnd" !== yF.wire[0] || !EF || !VF || UF <= 0 || ZF ? null : (0, tF.jsx)(mL, {
        wire: yF.wire,
        hud: EF,
        lobbyAt: yF.lobbyAt,
        secondsLeft: UF
      }, yF.lobbyAt)
    }
    const mL = (0, EF.memo)((function(FF) {
      let {
        wire: LF,
        hud: yF,
        lobbyAt: VF,
        secondsLeft: UF
      } = FF;
      const {
        t: ZF
      } = (0, JF.H)(), [pF] = (0, EF.useState)((() => Math.max(0, VF - performance.now()))), uF = (0, eF.q)(), [, HF, NF, CF, , GF, bF, QF, aF, RF, , qF, fF, XF, kF, PF, nF, IF] = LF, [, , DF, WF, , KF, cF, mF] = yF, hF = "tdm" === DF, zF = FF => FF === cF ? ZF(`${vF}teamYours`, {
        team: ZF(wF[FF])
      }) : ZF(wF[FF]);
      return (0, tF.jsxs)("div", {
        className: rF()("ShootingResults", "win" === HF ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${IF}ms`,
          "--lobbyElapsedMs": `${Math.max(0,IF-pF)}ms`
        },
        children: [(0, tF.jsx)(eF.g, {
          children: hL(ZF, LF, hF, mF, uF)
        }), (0, tF.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [hF && (0, tF.jsxs)(tF.Fragment, {
            children: [(0, tF.jsx)("span", {
              className: "ShootingResultsTeam",
              children: zF("Red")
            }), (0, tF.jsx)("b", {
              style: MF("Red", "tdm"),
              children: QF
            }), (0, tF.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, tF.jsx)("b", {
              style: MF("Blue", "tdm"),
              children: aF
            }), (0, tF.jsx)("span", {
              className: "ShootingResultsTeam",
              children: zF("Blue")
            })]
          }), !hF && ("win" === HF || "" !== GF) && (0, tF.jsxs)(tF.Fragment, {
            children: [(0, tF.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === HF ? ZF(`${vF}youWonWith`) : ZF(`${vF}playerWonWith`, {
                name: uF(GF)
              })
            }), (0, tF.jsx)("b", {
              style: MF(CF, "ffa"),
              children: RF
            })]
          })]
        }), (0, tF.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: zL(ZF, bF, hF, gF(WF), KF)
        }), qF.length > 0 && (0, tF.jsx)("div", {
          className: "ShootingResultsPodium",
          children: nL.filter((FF => FF < qF.length)).map((FF => (0, tF.jsx)(BL, {
            entry: qF[FF],
            place: FF,
            mvp: qF[FF][0] === fF,
            tdm: hF
          }, FF)))
        }), !mF && (0, tF.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, tF.jsx)(eF.i, {
            surface: "hud",
            value: String(XF),
            label: ZF(`${vF}kills`)
          }), (0, tF.jsx)(eF.i, {
            surface: "hud",
            value: String(kF),
            label: ZF(`${vF}deaths`)
          }), (0, tF.jsx)(eF.i, {
            surface: "hud",
            icon: (0, tF.jsx)(AF.b, {
              name: "crosshairs"
            }),
            value: String(PF),
            label: ZF(`${vF}bestStreak`)
          }), (0, tF.jsx)(eF.i, {
            surface: "hud",
            icon: (0, tF.jsx)(AF.b, {
              name: "coins"
            }),
            value: `+${nF}`,
            label: ZF(`${vF}goldEarned`),
            gold: !0
          })]
        }), (0, tF.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, tF.jsx)("span", {
            children: ZF(`${vF}backToLobby`, {
              seconds: String(UF)
            })
          }), (0, tF.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, tF.jsx)("i", {})
          })]
        })]
      })
    }));

    function hL(FF, LF, yF, EF, VF) {
      const [, UF, ZF, pF, , uF] = LF;
      return EF && yF ? FF(`${vF}teamWins`, {
        team: RF(pF) ? FF(wF[pF]) : pF
      }) : EF ? "" === uF ? FF(`${vF}matchOver`) : FF(`${vF}playerWins`, {
        name: VF(uF)
      }) : "win" === UF ? FF(`${vF}victory`) : yF || 0 === ZF ? FF(`${vF}defeat`) : ZF <= IL.length ? FF(IL[ZF - 1]) : FF(`${vF}placeNth`, {
        place: String(ZF)
      })
    }

    function zL(FF, LF, yF, EF, VF) {
      switch (LF) {
        case "timeUp":
          return FF(WL[EF]);
        case "target": {
          const LF = KL[EF];
          return LF && VF > 0 ? FF(LF, {
            target: String(VF)
          }) : FF(`${vF}reasonTarget`)
        }
        case "lastTeam":
          return FF(yF ? `${vF}reasonLastTeam` : `${vF}reasonLastPlayer`)
      }
    }

    function BL(FF) {
      let {
        entry: LF,
        place: yF,
        mvp: EF,
        tdm: VF
      } = FF;
      const {
        t: UF
      } = (0, JF.H)(), ZF = (0, eF.q)(), [pF, uF, HF, NF, CF] = LF, GF = (0, eF.l)();
      return (0, tF.jsxs)(OF.d, {
        level: 3,
        surface: "page",
        className: rF()("ShootingPodiumCard", `Place${yF+1}`, {
          Mvp: EF,
          Mine: pF === GF,
          Team: VF
        }),
        style: VF ? MF(HF, "tdm") : void 0,
        children: [EF && (0, tF.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, tF.jsx)(AF.b, {
            name: "crown"
          })
        }), (0, tF.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, tF.jsx)(eF.c, {
            playerId: pF
          })
        }), (0, tF.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [UF(DL[yF]), EF && ` \xb7 ${UF(`${vF}mvp`)}`]
        }), (0, tF.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: ZF(uF)
        }), (0, tF.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: UF(`${vF}podiumStats`, {
            kills: String(NF),
            score: String(CF)
          })
        })]
      })
    }

    function oL(FF) {
      var LF, yF;
      let {
        store: VF,
        variation: UF
      } = FF;
      const pF = "lobby" !== (null !== (LF = null === (yF = (0, fF.g)(VF, "hud").wire) || void 0 === yF ? void 0 : yF[1]) && void 0 !== LF ? LF : "lobby");
      return (0, aL.e)(pF), (0, EF.useEffect)((() => (0, ZF.L)((FF => (0, tF.jsx)(XL, {
        store: VF,
        variation: UF,
        state: FF
      })))), [VF, UF]), (0, tF.jsx)(cL, {
        store: VF
      })
    }

    function sL(FF) {
      return (0, tF.jsxs)(tF.Fragment, {
        children: [(0, tF.jsx)(ML, {
          ...FF
        }), (0, tF.jsx)(oL, {
          ...FF
        }), (0, tF.jsx)(hF, {
          ...FF
        })]
      })
    }
    const SL = "CubeWarfareUi",
      lL = "CubeWarfareFfa",
      OL = function(FF, LF, yF, UF) {
        let {
          localPlayerId: NF
        } = UF;
        const rF = new WF,
          AF = "tdm" === yF ? "tdm" : "ffa";
        let CF = null,
          JF = null,
          GF = null;
        return {
          onCreate: FF => {
            document.body.classList.add(SL), document.body.classList.toggle(lL, "ffa" === AF), JF = new uF.d(FF, NF), GF = (0, HF.f)(FF), CF = (0, ZF.N)((0, EF.createElement)(EF.Fragment, null, (0, EF.createElement)(pF.b, {
              controller: JF
            }), (0, EF.createElement)(sL, {
              store: rF,
              votes: GF,
              variation: AF
            })), {
              content: (0, EF.createElement)(PF, {
                store: rF,
                variation: AF
              })
            })
          },
          onClose: () => {
            var FF, LF, yF;
            document.body.classList.remove(SL, lL), null === (FF = CF) || void 0 === FF || FF(), CF = null, null === (LF = JF) || void 0 === LF || LF.dispose(), JF = null, null === (yF = GF) || void 0 === yF || yF.dispose(), GF = null
          },
          onAfterRender: (FF, LF) => {
            var yF;
            null === (yF = JF) || void 0 === yF || yF.frame(LF.cameraHeading)
          },
          onReceivedMessageFromServer: (FF, LF) => {
            if (rF.Ir(FF, LF), FF === VF) {
              var yF;
              const FF = rF.get("lobby").wire;
              null === (yF = GF) || void 0 === yF || yF.onCards("lobby" === FF[0] ? FF[9] : [])
            }
          }
        }
      }
  },
  65683: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(70),
      VF = yF(1343);
    const UF = (0, EF.memo)((function(FF) {
      let {
        controller: LF
      } = FF;
      return (0, VF.jsxs)("div", {
        className: "DamageFeedback",
        ref: LF.bindElement,
        children: [(0, VF.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, VF.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, VF.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65679: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => HF
    });
    var EF = yF(4238),
      VF = yF(22);
    const UF = "DamageFeedbackArcsShown",
      ZF = "DamageFeedbackLowShown",
      pF = .45,
      uF = .2;
    class HF {
      constructor(FF, LF) {
        let {
          arcs: yF = !0,
          edgeGlow: EF = !0,
          lowHealthShade: UF = !0,
          enabled: ZF = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = FF, this.localPlayerId = LF, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.KE = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = FF => {
          var LF, yF;
          this.clearHits(), this.root = FF, this.lowLayer = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackLow")) && void 0 !== LF ? LF : null, this.arcLayer = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackArcs")) && void 0 !== yF ? yF : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: yF,
          edgeGlow: EF,
          lowHealthShade: UF
        }, this.enabled = ZF, this.token = VF.j.subscribe("damagedByOtherPlayer", (FF => {
          let {
            direction: LF,
            DE: yF
          } = FF;
          this.onHurt(LF, yF)
        })), this.syncHealth(), this.showBodyClasses()
      }
      Xk(FF) {
        FF !== this.enabled && (this.enabled = FF, this.showBodyClasses(), FF || this.clearHits(), this.showRoot())
      }
      frame(FF) {
        this.syncHealth(), this.cameraHeading = FF;
        for (const LF of this.arcs) this.drawArcAngle(LF)
      }
      dispose() {
        VF.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(UF, ZF)
      }
      showBodyClasses() {
        document.body.classList.toggle(UF, this.enabled && this.parts.arcs), document.body.classList.toggle(ZF, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var FF;
        const LF = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          yF = null !== (FF = null === LF || void 0 === LF ? void 0 : LF.watchingId) && void 0 !== FF ? FF : null;
        yF !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = yF);
        const VF = (0, EF.d)(LF, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          UF = (0, EF.d)(LF, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          ZF = (0, EF.d)(LF, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(VF, this.readHealth) && Object.is(UF, this.readShield) && Object.is(ZF, this.readMaxHealth)) return;
        if (this.readHealth = VF, this.readShield = UF, this.readMaxHealth = ZF, null === VF || void 0 === VF || !ZF) return this.lastHealthPool = null, this.maxHealth = null, this.KE = 1, this.dead = !1, void this.drawLow();
        const pF = VF + (null !== UF && void 0 !== UF ? UF : 0);
        if (null !== this.lastHealthPool && pF < this.lastHealthPool) {
          const FF = performance.now(),
            LF = (this.lastHealthPool - pF) / ZF;
          this.lastDrop = FF - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + LF,
            at: this.lastDrop.at
          } : {
            frac: LF,
            at: FF
          }
        }
        this.dead = VF <= 0, this.dead && this.clearHits(), this.lastHealthPool = pF, this.maxHealth = ZF, this.KE = VF > 0 ? VF / ZF : 1, this.drawLow()
      }
      onHurt(FF, LF) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const yF = Math.min(1, this.takeDamageFrac(LF) / .3);
        null !== FF && this.parts.arcs && this.showArc(FF, yF), this.parts.edgeGlow && this.flashEdge(null === FF ? null : FF - this.cameraHeading, .4 + .6 * yF)
      }
      takeDamageFrac(FF) {
        if (void 0 !== FF && this.maxHealth) return FF / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: LF
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, LF
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const FF = rF((pF - this.KE) / .25),
          LF = rF((uF - this.KE) / .15000000000000002),
          yF = this.KE < pF;
        this.lowLayer.classList.toggle("Active", yF), this.lowLayer.classList.toggle("Critical", this.KE < uF), this.lowLayer.style.opacity = String(yF ? .55 + .3 * FF + .15 * LF : 0)
      }
      showArc(FF, LF) {
        var yF, EF;
        if (!this.arcLayer) return;
        let VF = this.arcs.find((LF => NF(LF.direction, FF) < .6));
        if (!VF) {
          const LF = document.createElement("div");
          LF.className = "DamageFeedbackArc", LF.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(LF), VF = {
            element: LF,
            direction: FF,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(VF)
        }
        VF.direction = FF, this.drawArcAngle(VF);
        const UF = VF.fade ? Number(getComputedStyle(VF.element).opacity) : 0;
        null === (yF = VF.fade) || void 0 === yF || yF.cancel(), null === (EF = VF.pop) || void 0 === EF || EF.cancel(), VF.element.style.opacity = "1";
        const ZF = VF.element.animate([{
          opacity: UF
        }, {
          opacity: 1
        }], 144);
        VF.fade = ZF, VF.pop = VF.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * LF
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const pF = VF;
        ZF.onfinish = () => {
          if (pF.fade !== ZF) return;
          const FF = pF.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          FF.startTime = ZF.startTime, pF.fade = FF, FF.onfinish = () => {
            pF.fade === FF && (pF.element.remove(), AF(this.arcs, pF))
          }
        }
      }
      drawArcAngle(FF) {
        const LF = FF.direction - this.cameraHeading;
        (null === FF.drawnAngle || Math.abs(LF - FF.drawnAngle) > .005) && (FF.drawnAngle = LF, FF.element.style.rotate = `${LF}rad`)
      }
      flashEdge(FF, LF) {
        var yF, EF, VF;
        if (!this.root) return;
        let UF = this.flashes.find((LF => null === LF.angle || null === FF ? LF.angle === FF : NF(LF.angle, FF) < .5));
        if (!UF) {
          const LF = document.createElement("div");
          LF.className = "DamageFeedbackFlash";
          const yF = LF.appendChild(document.createElement("div"));
          yF.className = "DamageFeedbackFlashGlow", this.root.insertBefore(LF, this.arcLayer), UF = {
            element: LF,
            glow: yF,
            angle: FF,
            level: 0,
            animation: null
          }, this.flashes.push(UF)
        }
        const ZF = null === (yF = UF.animation) || void 0 === yF || null === (EF = yF.effect) || void 0 === EF ? void 0 : EF.getComputedTiming().progress,
          pF = null === ZF || void 0 === ZF ? 0 : UF.level * (1 - ZF);
        UF.level = Math.min(1, Math.max(LF, pF + .6 * LF)), UF.angle = FF;
        const {
          x: uF,
          y: HF,
          rx: rF,
          ry: CF
        } = function(FF, LF) {
          const yF = window.innerWidth,
            EF = window.innerHeight;
          if (null === FF) return {
            x: yF / 2,
            y: EF / 2,
            rx: 0,
            ry: 0
          };
          const VF = Math.sin(FF),
            UF = -Math.cos(FF),
            ZF = yF / 2 / Math.max(1e-6, Math.abs(VF)),
            pF = EF / 2 / Math.max(1e-6, Math.abs(UF)),
            uF = Math.min(ZF, pF),
            HF = Math.round(yF / 2 + VF * uF),
            NF = Math.round(EF / 2 + UF * uF),
            rF = EF / 100 * (.85 + .25 * LF),
            AF = ZF <= pF,
            CF = Math.round((AF ? 30 : 74) * rF),
            JF = Math.round((AF ? 58 : 26) * rF);
          return {
            x: HF,
            y: NF,
            rx: CF,
            ry: JF
          }
        }(FF, UF.level), {
          style: JF
        } = UF.glow;
        UF.glow.classList.toggle("Everywhere", null === FF), JF.setProperty("--glowX", `${uF}px`), JF.setProperty("--glowY", `${HF}px`), JF.setProperty("--glowRx", `${rF}px`), JF.setProperty("--glowRy", `${CF}px`), UF.element.style.transformOrigin = `${uF}px ${HF}px`, null === (VF = UF.animation) || void 0 === VF || VF.cancel();
        const GF = UF.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: UF.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * UF.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * UF.level
        });
        UF.animation = GF;
        const eF = UF;
        GF.onfinish = () => {
          eF.animation === GF && (eF.element.remove(), AF(this.flashes, eF))
        }
      }
      clearHits() {
        for (const EF of this.arcs) {
          var FF, LF;
          null === (FF = EF.fade) || void 0 === FF || FF.cancel(), EF.fade = null, null === (LF = EF.pop) || void 0 === LF || LF.cancel(), EF.element.remove()
        }
        this.arcs.length = 0;
        for (const EF of this.flashes) {
          var yF;
          null === (yF = EF.animation) || void 0 === yF || yF.cancel(), EF.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function NF(FF, LF) {
      return Math.abs(Math.atan2(Math.sin(FF - LF), Math.cos(FF - LF)))
    }

    function rF(FF) {
      return Math.max(0, Math.min(1, FF))
    }

    function AF(FF, LF) {
      const yF = FF.indexOf(LF); - 1 !== yF && FF.splice(yF, 1)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);