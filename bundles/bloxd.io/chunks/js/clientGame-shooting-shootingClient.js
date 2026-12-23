export const id = 31;
export const ids = [31];
export const modules = {
  65858: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => xG
    });
    var kV = FV(76);
    const iV = "shootingLobby",
      lV = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var fV = FV(4327),
      KV = FV(65618),
      yV = FV(65613),
      IV = FV(65261),
      dV = FV(1414),
      XV = FV.n(dV),
      MV = FV(1897),
      LV = FV(42374),
      jV = FV(1565),
      RV = FV(65269),
      eV = FV(65271),
      gV = FV(169);
    const YV = "shootingOverlays:";

    function wV(VV, GV) {
      var FV;
      return "tdm" === GV && qV(VV) ? lV[VV] : null !== (FV = (0, gV.hb)(VV)) && void 0 !== FV ? FV : "#ffffff"
    }

    function oV(VV, GV) {
      return {
        "--team": wV(VV, GV)
      }
    }
    const OV = {
        Red: `${YV}teamRed`,
        Blue: `${YV}teamBlue`
      },
      tV = {
        diamonds: `${YV}mutation_diamonds`,
        explosives: `${YV}mutation_explosives`,
        gungame: `${YV}mutation_gungame`
      };

    function qV(VV) {
      return Object.hasOwn(lV, VV)
    }
    const AV = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function TV(VV) {
      return AV[VV]
    }
    var cV = FV(65276),
      pV = FV(1444);
    const aV = ["Red", "Blue"],
      BV = {
        streak: `${YV}scoreIs_streak`,
        diamonds: `${YV}scoreIs_diamonds`,
        kills: `${YV}scoreIs_kills`
      };

    function mV(VV) {
      var GV;
      let {
        store: FV,
        variation: kV
      } = VV;
      const {
        t: iV
      } = (0, jV.D)(), lV = (0, cV.h)(FV, "leaderboard"), fV = (0, cV.h)(FV, "hud"), [, KV = "lobby", , yV = "normal", , , IV = "", , , dV = null] = null !== (GV = fV.wire) && void 0 !== GV ? GV : [], gV = (0, LV.j)("match" === KV ? fV.endsAt : 0), wV = (0, eV.l)(), oV = "tdm" === kV, qV = "normal" === yV ? null : tV[yV], AV = "Blue" === IV ? [...aV].reverse() : aV, mV = VV => "tdm" !== (null === dV || void 0 === dV ? void 0 : dV[0]) ? 0 : "Red" === VV ? dV[1] : dV[2];
      return (0, pV.jsxs)(RV.i, {
        titleId: "shootingBoardTitle",
        title: iV(oV ? `${YV}teamDeathmatch` : `${YV}freeForAll`),
        className: XV()({
          ShootingBoardFfa: !oV
        }),
        meta: (0, pV.jsxs)(pV.Fragment, {
          children: [qV && (0, pV.jsx)("span", {
            children: iV(qV)
          }), "match" === KV && (0, pV.jsxs)("span", {
            children: [(0, pV.jsx)(MV.e, {
              name: "stopwatch"
            }), " ", (0, LV.d)(gV)]
          })]
        }),
        footer: (0, pV.jsxs)(pV.Fragment, {
          children: [(0, pV.jsx)("span", {
            children: iV(BV[TV(yV)])
          }), (0, pV.jsx)("span", {
            children: iV(`${YV}kdLegend`)
          })]
        }),
        children: [oV && AV.map((VV => (0, pV.jsx)(DV, {
          title: iV(OV[VV]),
          team: {
            id: VV,
            score: mV(VV),
            mine: VV === IV
          },
          rows: lV.filter((GV => GV[2] === VV)),
          localId: wV
        }, VV))), !oV && (0, pV.jsx)(DV, {
          title: iV(`${YV}players`),
          team: null,
          rows: lV,
          localId: wV
        })]
      })
    }

    function DV(VV) {
      let {
        title: GV,
        team: FV,
        rows: kV,
        localId: iV
      } = VV;
      const {
        t: lV
      } = (0, jV.D)(), fV = (0, eV.s)(), KV = [{
        key: "name",
        header: (0, pV.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, pV.jsxs)("span", {
            children: [GV, (null === FV || void 0 === FV ? void 0 : FV.mine) && (0, pV.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", lV(`${YV}you`)]
            })]
          }), FV && (0, pV.jsx)("b", {
            children: FV.score
          })]
        })
      }, {
        key: "kills",
        header: (0, pV.jsx)("abbr", {
          title: lV(`${YV}kills`),
          children: lV(`${YV}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, pV.jsx)("abbr", {
          title: lV(`${YV}deaths`),
          children: lV(`${YV}deathsShort`)
        })
      }, {
        key: "score",
        header: lV(`${YV}score`)
      }];
      return (0, pV.jsx)(RV.e, {
        columns: KV,
        teamStyle: FV ? oV(FV.id, "tdm") : void 0,
        rows: kV,
        getRowKey: VV => VV[0],
        renderRow: (VV, GV) => {
          const [kV, lV, KV, yV, IV, dV, MV] = VV, LV = GV + 1;
          return (0, pV.jsx)(RV.b, {
            playerId: kV,
            name: fV(lV),
            mine: kV === iV,
            dead: !MV,
            style: FV ? void 0 : oV(KV, "ffa"),
            lead: !FV && (0, pV.jsx)("span", {
              className: XV()("ShootingBoardPlace", `Place${LV}`),
              children: LV
            }),
            values: [yV, IV, dV]
          })
        }
      })
    }
    var CV = FV(65278);

    function UV(VV) {
      return `shooting:${VV}`
    }
    class JV extends cV.e {
      constructor() {
        super(UV, {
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
      WX(VV, GV) {
        switch (VV) {
          case "shootingHud":
            return this.receiveHud(GV), !0;
          case iV: {
            const VV = GV;
            return this.set("lobby", {
              wire: VV,
              startsAt: "lobby" === VV[0] ? (0, CV.e)(VV[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const VV = GV;
            return this.set("roundEnd", {
              wire: VV,
              lobbyAt: "roundEnd" === VV[0] ? performance.now() + VV[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", GV), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(GV)]), !0;
          case "shootingEvent":
            return this.receiveEvent(GV), !0;
          default:
            return !1
        }
      }
      receiveHud(VV) {
        var GV;
        const FV = this.get("hud"),
          kV = (null === (GV = FV.wire) || void 0 === GV ? void 0 : GV[1]) === VV[1];
        FV.wire && !kV && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: VV,
          endsAt: (0, CV.e)(VV[4], kV ? FV.endsAt : 0),
          spawnProtectionEndsAt: 0 === VV[13] ? 0 : (0, CV.e)(VV[13], FV.spawnProtectionEndsAt)
        })
      }
      receiveEvent(VV) {
        switch (VV[0]) {
          case "kill":
            this.set("kill", this.entry(VV));
            break;
          case "tier":
            this.set("tier", this.entry(VV));
            break;
          case "death":
            this.set("death", this.entry(VV))
        }
      }
    }
    var EV = FV(65282),
      uV = FV(65290),
      rV = FV(65313);

    function ZV(VV) {
      var GV;
      let {
        store: FV,
        votes: kV,
        variation: iV
      } = VV;
      const {
        t: lV
      } = (0, jV.D)(), fV = (0, cV.h)(FV, "lobby");
      if ("lobby" !== fV.wire[0]) return null;
      const KV = fV.wire;
      return (0, pV.jsx)(EV.c, {
        status: (0, pV.jsx)(WV, {
          wire: KV,
          startsAt: fV.startsAt,
          variation: iV
        }),
        cards: KV[9].length > 0 && (0, pV.jsx)(rV.d, {
          maps: KV[9],
          myVoteWeight: null !== (GV = KV[10]) && void 0 !== GV ? GV : 1,
          mapAdd: KV[11],
          votes: kV,
          imageDir: "shooting",
          mutationLabel: VV => "normal" === VV ? null : lV(tV[VV])
        })
      })
    }
    const WV = (0, kV.memo)((function(VV) {
      let {
        wire: GV,
        startsAt: FV,
        variation: kV
      } = VV;
      const {
        t: iV
      } = (0, jV.D)(), [, lV, , fV, KV, yV, IV, dV, XV] = GV;
      return (0, pV.jsxs)(uV.j, {
        waiting: "waiting" === lV,
        startsAt: FV,
        children: ["tdm" === kV && (0, pV.jsxs)(pV.Fragment, {
          children: [(0, pV.jsx)(uV.e, {
            label: iV(OV.Blue),
            count: IV,
            cap: dV,
            mine: "Blue" === XV,
            style: oV("Blue", "tdm")
          }), (0, pV.jsx)(uV.m, {
            onPad: "" !== XV
          }), (0, pV.jsx)(uV.e, {
            label: iV(OV.Red),
            count: yV,
            cap: dV,
            mine: "Red" === XV,
            style: oV("Red", "tdm")
          })]
        }), "ffa" === kV && (0, pV.jsx)(uV.g, {
          count: fV,
          max: KV
        })]
      })
    }));
    var vV = FV(21),
      SV = FV(1966),
      PV = FV(42173),
      HV = FV(6669),
      nV = FV(2812),
      xV = FV(1649),
      sV = FV(65315);
    const NV = (0, kV.memo)((function(VV) {
      let {
        wire: GV,
        endsAt: FV,
        leaderboard: iV
      } = VV;
      const {
        t: lV
      } = (0, jV.D)(), {
        isTouchScreen: fV
      } = (0, vV.l)(["isTouchScreen"]), [KV, yV] = (0, kV.useState)(null), [IV, dV] = (0, kV.useState)(null), {
        top: XV
      } = (0, HV.J)(IV, KV, fV);
      (0, sV.d)(KV, XV);
      const [, , MV, LV, , RV, eV, gV, YV, wV, oV] = GV, OV = RV > 0 ? lV("cubeWarfareHud:firstTo", {
        target: RV
      }) : lV("cubeWarfareHud:timeLeft");
      return (0, pV.jsxs)("div", {
        ref: yV,
        className: "CubeWarfareScoreBarContainer",
        style: null === XV ? void 0 : {
          top: XV
        },
        children: [(0, pV.jsxs)("div", {
          ref: dV,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === wV[0] && (0, pV.jsx)(hV, {
            myTeam: eV,
            redScore: wV[1],
            blueScore: wV[2],
            leaderboard: iV,
            target: "diamonds" === LV ? RV : 0,
            clock: (0, pV.jsx)(bV, {
              endsAt: FV,
              label: OV
            })
          }), "ffa" === wV[0] && (0, pV.jsx)(QV, {
            myTeam: eV,
            myScore: YV,
            myRank: wV[1],
            playerCount: wV[2],
            leader: wV[3],
            second: wV[4],
            spectating: gV,
            target: RV,
            clock: (0, pV.jsx)(bV, {
              endsAt: FV,
              label: OV
            })
          })]
        }), null !== oV && (0, pV.jsxs)(zV, {
          children: [(0, pV.jsx)("span", {
            children: lV("cubeWarfareHud:gungameKills", {
              kills: oV[0],
              target: RV
            })
          }), "" !== oV[2] && (0, pV.jsxs)(pV.Fragment, {
            children: [(0, pV.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, pV.jsx)("span", {
              children: lV("cubeWarfareHud:nextWeapon")
            }), (0, pV.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, pV.jsx)(nV.e, {
                itemName: oV[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === oV && "diamonds" === LV && (0, pV.jsxs)(zV, {
          children: [(0, pV.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, pV.jsx)(nV.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, pV.jsx)("span", {
            children: lV("cubeWarfareHud:collectDiamonds")
          })]
        }), null === oV && "diamonds" !== LV && "tdm" === MV && !gV && (0, pV.jsxs)(zV, {
          children: [(0, pV.jsx)("span", {
            children: lV("cubeWarfareHud:yourScore")
          }), (0, pV.jsx)("b", {
            children: YV
          })]
        })]
      })
    }));

    function zV(VV) {
      let {
        children: GV
      } = VV;
      return (0, pV.jsx)(xV.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: GV
      })
    }

    function bV(VV) {
      let {
        endsAt: GV,
        label: FV
      } = VV;
      const kV = (0, LV.j)(GV);
      return (0, pV.jsxs)(xV.e, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, pV.jsx)("div", {
          className: XV()("CubeWarfareClockTime", {
            Urgent: kV < 60
          }),
          children: (0, LV.d)(kV)
        }), (0, pV.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: FV
        })]
      })
    }

    function hV(VV) {
      const {
        t: GV
      } = (0, jV.D)(), FV = GV => VV.leaderboard.filter((VV => VV[2] === GV)), kV = {
        team: "Red",
        name: GV(OV.Red),
        score: VV.redScore,
        members: FV("Red")
      }, iV = {
        team: "Blue",
        name: GV(OV.Blue),
        score: VV.blueScore,
        members: FV("Blue")
      }, [lV, fV] = "Blue" === VV.myTeam ? [iV, kV] : [kV, iV], KV = (FV, kV) => (0, pV.jsxs)(xV.e, {
        level: 3,
        surface: "hud",
        className: XV()("CubeWarfareSide", kV, `Team-${FV.team}`, {
          Mine: FV.team === VV.myTeam
        }),
        style: oV(FV.team, "tdm"),
        children: [FV.team === VV.myTeam && (0, pV.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: GV("shootingOverlays:you")
        }), (0, pV.jsx)("div", {
          className: "CubeWarfareHeads",
          children: FV.members.map((VV => {
            let [GV, , , , , , FV] = VV;
            return (0, pV.jsx)("span", {
              className: XV()("CubeWarfareHead", {
                Dead: !FV
              }),
              children: (0, pV.jsx)(eV.b, {
                playerId: GV
              })
            }, GV)
          }))
        }), (0, pV.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, pV.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, pV.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: FV.name
            })
          }), (0, pV.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: FV.score
          })]
        }), (0, pV.jsx)(VG, {
          score: FV.score,
          target: VV.target
        })]
      });
      return (0, pV.jsxs)(pV.Fragment, {
        children: [KV(lV, "Left"), VV.clock, KV(fV, "Right")]
      })
    }

    function QV(VV) {
      var GV;
      const {
        t: FV
      } = (0, jV.D)(), kV = (0, eV.s)(), iV = null !== (GV = VV.second) && void 0 !== GV ? GV : VV.spectating || VV.playerCount > 1 ? VV.leader : null;
      return (0, pV.jsxs)(pV.Fragment, {
        children: [!VV.spectating && (0, pV.jsxs)(xV.e, {
          level: 3,
          surface: "hud",
          className: XV()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, gV.hb)(VV.myTeam)
          },
          children: [(0, pV.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: FV("shootingOverlays:you")
          }), (0, pV.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, pV.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, pV.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: FV("cubeWarfareHud:rank", {
                  rank: VV.myRank
                })
              })
            }), (0, pV.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: VV.myScore
            })]
          }), (0, pV.jsx)(VG, {
            score: VV.myScore,
            target: VV.target
          })]
        }), VV.clock, null !== iV && (0, pV.jsxs)(xV.e, {
          level: 3,
          surface: "hud",
          className: XV()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, pV.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, pV.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, pV.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== VV.second ? FV("cubeWarfareHud:second") : FV("cubeWarfareHud:leader")
              }), (0, pV.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: kV(iV[1])
              })]
            }), (0, pV.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: iV[2]
            })]
          }), (0, pV.jsx)(VG, {
            score: iV[2],
            target: VV.target
          })]
        })]
      })
    }

    function VG(VV) {
      let {
        score: GV,
        target: FV
      } = VV;
      return (0, pV.jsx)("div", {
        className: XV()("CubeWarfareStrip", {
          Progress: FV > 0
        }),
        children: FV > 0 && (0, pV.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,GV/FV)})`
          }
        })
      })
    }
    var GG = FV(42367);
    const FG = (0, kV.memo)((function(VV) {
      let {
        wire: GV
      } = VV;
      const {
        isTouchScreen: FV
      } = (0, vV.l)(["isTouchScreen"]);
      return FV ? (0, pV.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, pV.jsx)(kG, {
          wire: GV,
          touch: !0
        })
      }) : (0, pV.jsx)(GG.f, {
        placement: "bottomLeft",
        children: (0, pV.jsx)(kG, {
          wire: GV
        })
      })
    }));

    function kG(VV) {
      let {
        wire: GV,
        touch: FV = !1
      } = VV;
      const {
        t: kV
      } = (0, jV.D)(), iV = GV[11], lV = GV[12], fV = lV.findIndex((VV => {
        let [, GV] = VV;
        return iV < GV
      }));
      return (0, pV.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, pV.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, pV.jsx)(MV.e, {
            name: "crosshairs"
          }), iV]
        }), lV.map(((VV, GV) => {
          let [KV, yV, IV, dV, LV] = VV;
          const jV = iV >= yV,
            RV = 0 === GV ? 0 : lV[GV - 1][1],
            eV = jV ? 1 : GV === fV ? Math.max(0, (iV - RV) / (yV - RV)) : 0;
          return (0, pV.jsxs)("div", {
            className: XV()("CubeWarfarePerk", {
              Active: LV,
              Reached: jV,
              Next: GV === fV
            }),
            children: [(0, pV.jsxs)(xV.e, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!jV && (0, pV.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${eV})`
                }
              }), (0, pV.jsx)(MV.e, {
                name: dV || "lock"
              })]
            }), (0, pV.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, pV.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: IV || kV("cubeWarfareHud:tier", {
                  tier: KV
                })
              }), (0, pV.jsxs)("small", {
                children: [jV && kV(LV ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !jV && !FV && kV("cubeWarfareHud:toGo", {
                  count: yV - iV
                }), !jV && FV && (0, pV.jsxs)(pV.Fragment, {
                  children: [(0, pV.jsx)(MV.e, {
                    name: "crosshairs"
                  }), " ", yV]
                })]
              })]
            })]
          }, KV)
        }))]
      })
    }
    var iG = FV(65321);
    const lG = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function fG(VV) {
      let {
        store: GV
      } = VV;
      const FV = dG((0, cV.h)(GV, "kill"), 2500),
        kV = (0, eV.s)();
      return FV ? (0, pV.jsx)(yG, {
        victimName: kV(FV.wire[2]),
        headshot: FV.wire[4],
        killsThisLife: FV.wire[5],
        gold: FV.wire[6]
      }, FV.seq) : null
    }

    function KG(VV) {
      let {
        store: GV
      } = VV;
      const FV = dG((0, cV.h)(GV, "tier"), 3500);
      return FV ? (0, pV.jsx)(IG, {
        tier: FV.wire[1],
        perk: FV.wire[2],
        icon: FV.wire[3]
      }, FV.seq) : null
    }

    function yG(VV) {
      let {
        victimName: GV,
        headshot: FV,
        killsThisLife: kV,
        gold: iV
      } = VV;
      const {
        t: lV
      } = (0, jV.D)(), fV = lG[Math.min(kV, lG.length - 1)];
      return (0, pV.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [fV && (0, pV.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: lV(fV)
        }), (0, pV.jsxs)(xV.e, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, pV.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: lV("cubeWarfareHud:eliminated")
          }), (0, pV.jsx)("span", {
            className: "CubeWarfareKillName",
            children: GV
          })]
        }), (0, pV.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [iV > 0 && (0, pV.jsxs)(xV.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${iV}`, (0, pV.jsx)(MV.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), FV && (0, pV.jsxs)(xV.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, pV.jsx)(MV.e, {
              name: "crosshairs"
            }), lV("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function IG(VV) {
      let {
        tier: GV,
        perk: FV,
        icon: kV
      } = VV;
      const {
        t: iV
      } = (0, jV.D)();
      return (0, pV.jsxs)(xV.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, pV.jsx)(xV.e, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, pV.jsx)(MV.e, {
            name: kV || "crosshairs"
          })
        }), (0, pV.jsxs)("div", {
          children: [(0, pV.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: iV("cubeWarfareHud:tierReached", {
              tier: GV
            })
          }), (0, pV.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: FV ? iV("cubeWarfareHud:perkActive", {
              perk: FV
            }) : iV("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function dG(VV, GV) {
      return (0, iG.c)(VV ? VV.at + GV : 0), VV && performance.now() - VV.at < GV ? VV : null
    }
    var XG = FV(4304);

    function MG() {
      var VV, GV;
      const FV = null === (VV = (0, XG.l)("currencyAmounts")) || void 0 === VV || null === (GV = VV.gold) || void 0 === GV ? void 0 : GV.amount,
        [iV, lV] = (0, kV.useState)(0),
        fV = (0, kV.useRef)(FV);
      return (0, kV.useEffect)((() => {
        void 0 !== FV && void 0 !== fV.current && FV > fV.current && lV((VV => VV + 1)), fV.current = FV
      }), [FV]), void 0 === FV ? null : (0, pV.jsx)(GG.f, {
        placement: "statBars",
        children: (0, pV.jsxs)(xV.e, {
          level: 3,
          surface: "hud",
          className: XV()("CubeWarfareWallet SmallTextBold", {
            Bump: iV > 0
          }),
          children: [(0, pV.jsx)(MV.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), FV]
        }, iV)
      })
    }

    function LG(VV) {
      let {
        endsAt: GV
      } = VV;
      return 0 === GV ? null : (0, pV.jsx)(RG, {
        endsAt: GV
      }, GV)
    }

    function jG(VV) {
      let {
        endsAt: GV
      } = VV;
      return (0, iG.c)(GV), GV <= performance.now() ? null : (0, pV.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function RG(VV) {
      let {
        endsAt: GV
      } = VV;
      const {
        t: FV
      } = (0, jV.D)(), [iV] = (0, kV.useState)((() => Math.max(0, GV - performance.now())));
      return (0, iG.c)(GV), GV <= performance.now() ? null : (0, pV.jsxs)(xV.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, pV.jsx)(MV.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, pV.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [FV("cubeWarfareHud:spawnProtected"), (0, pV.jsx)("small", {
            children: FV("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, pV.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${iV}ms`
          }
        })]
      })
    }
    var eG = FV(65318),
      gG = FV(2612);
    const YG = VV => {
      var GV;
      const FV = null === (GV = VV.attributes.customAttributes) || void 0 === GV ? void 0 : GV.shotsLeft;
      return "number" === typeof FV && VV.clipSize ? (0, pV.jsx)(wG, {
        item: VV,
        shotsLeft: FV,
        clipSize: VV.clipSize
      }) : null
    };

    function wG(VV) {
      let {
        item: GV,
        shotsLeft: FV,
        clipSize: iV
      } = VV;
      const {
        t: lV
      } = (0, jV.D)(), fV = function(VV, GV, FV) {
        const [iV, lV] = (0, kV.useState)(null), fV = (0, kV.useRef)(VV), KV = (0, kV.useRef)(0);
        return (0, SV.d)("middleScreenBarInitiate", (VV => {
          let {
            duration: FV
          } = VV;
          FV >= 400 && fV.current < GV && lV({
            key: ++KV.current,
            ms: FV
          })
        })), (0, SV.d)("middleScreenBarRemove", (() => {
          lV(null)
        })), (0, kV.useEffect)((() => {
          const GV = VV > fV.current;
          fV.current = VV, GV && lV(null)
        }), [VV]), (0, kV.useEffect)((() => {
          lV(null)
        }), [FV]), (0, kV.useEffect)((() => {
          if (!iV) return;
          const VV = window.setTimeout((() => {
            lV(null)
          }), iV.ms);
          return () => {
            window.clearTimeout(VV)
          }
        }), [iV]), iV
      }(FV, iV, GV.instance), KV = FV <= Math.ceil(.25 * iV);
      return (0, pV.jsx)(GG.f, {
        placement: "statBars",
        children: (0, pV.jsxs)(xV.e, {
          level: 3,
          surface: "hud",
          className: XV()("CubeWarfareAmmo", {
            Low: KV,
            Reloading: null !== fV
          }),
          children: [null === fV && (0, pV.jsxs)(pV.Fragment, {
            children: [(0, pV.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: FV
            }), (0, pV.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${iV}`
            })]
          }), null !== fV && (0, pV.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [lV("cubeWarfareHud:reloading"), (0, pV.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${fV.ms}ms`
              }
            }, fV.key)]
          }), (0, pV.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, pV.jsx)(nV.e, {
              itemName: GV.name,
              amount: 0,
              gunTransform: "none"
            })
          }), KV && null === fV && (0, pV.jsx)(gG.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function oG(VV) {
      let {
        store: GV
      } = VV;
      const FV = (0, cV.h)(GV, "hud"),
        iV = (0, cV.h)(GV, "leaderboard"),
        lV = (0, eV.o)();
      ! function(VV) {
        (0, kV.useEffect)((() => {
          const GV = (0, PV.t)({
              headshot: (GV, FV) => {
                var kV;
                const iV = performance.now(),
                  lV = VV.get("killfeed").findLast((VV => {
                    let {
                      at: kV,
                      wire: lV
                    } = VV;
                    return lV[0] === GV && lV[1] === FV && iV - kV < 3e3
                  }));
                return null !== (kV = null === lV || void 0 === lV ? void 0 : lV.wire[3]) && void 0 !== kV && kV
              },
              streakLabel: VV => `\xd7${VV}`
            }),
            FV = (0, PV.q)(YG);
          return () => {
            GV(), FV()
          }
        }), [VV])
      }(GV);
      const fV = FV.wire;
      if (!fV || "match" !== fV[1] || lV) return null;
      const KV = !fV[7];
      return (0, pV.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, pV.jsx)(NV, {
          wire: fV,
          endsAt: FV.endsAt,
          leaderboard: iV
        }), KV && (0, pV.jsxs)(pV.Fragment, {
          children: [(0, pV.jsx)(FG, {
            wire: fV
          }), (0, pV.jsx)(OG, {
            store: GV,
            protectionEndsAt: FV.spawnProtectionEndsAt
          }), (0, pV.jsx)(MG, {}), (0, pV.jsx)(jG, {
            endsAt: FV.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function OG(VV) {
      let {
        store: GV,
        protectionEndsAt: FV
      } = VV;
      const {
        isTouchScreen: kV
      } = (0, vV.l)(["isTouchScreen"]), iV = (0, SV.f)("aimingOverlay", "none"), lV = (0, pV.jsx)(LG, {
        endsAt: FV
      }), fV = (0, pV.jsx)(KG, {
        store: GV
      }), KV = (0, pV.jsx)(fG, {
        store: GV
      });
      if (!kV) return (0, pV.jsxs)(eG.c, {
        place: "OverHotbar",
        children: [lV, fV, KV]
      });
      const yV = "sniper" === iV;
      return (0, pV.jsxs)(pV.Fragment, {
        children: [(0, pV.jsxs)(eG.c, {
          place: "AboveCrosshair",
          hidden: yV,
          children: [lV, KV]
        }), (0, pV.jsx)(eG.c, {
          place: "BelowCrosshair",
          hidden: yV,
          children: fV
        })]
      })
    }
    var tG = FV(65331),
      qG = FV(481),
      AG = FV(1422),
      TG = FV(1979),
      cG = FV(65339),
      pG = FV(65323);

    function aG(VV) {
      var GV;
      let {
        store: FV,
        variation: kV,
        state: iV
      } = VV;
      const {
        t: lV
      } = (0, jV.D)(), fV = (0, cV.h)(FV, "death"), KV = (0, cV.h)(FV, "leaderboard"), yV = (0, eV.s)(), IV = (0, pG.i)(fV, iV.alive), [, dV, XV, LV, RV, gV, oV, OV, tV] = null !== IV && void 0 !== IV ? IV : [], qV = "player" === dV && "" !== XV, AV = null === (GV = KV.find((VV => VV[0] === XV))) || void 0 === GV ? void 0 : GV[2];
      return (0, pV.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": qV && AV ? wV(AV, kV) : void 0
        },
        children: [(0, pV.jsx)(cG.b, {
          killerId: qV && null !== XV && void 0 !== XV ? XV : null,
          eyebrow: qV && lV(`${YV}killedBy`),
          title: qV ? yV(null !== LV && void 0 !== LV ? LV : "") : lV(BG(dV)),
          detail: RV && (0, pV.jsxs)(pV.Fragment, {
            children: [(0, pV.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, pV.jsx)(nV.e, {
                itemName: RV,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, pV.jsx)("span", {
              children: RV
            }), gV && (0, pV.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, pV.jsx)(MV.e, {
                name: "crosshairs"
              }), " ", lV(`${YV}headshot`)]
            })]
          }),
          state: iV
        }), IV && (0, pV.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, pV.jsx)(eV.i, {
            surface: "card",
            value: String(oV),
            label: lV(`${YV}killsThisLife`)
          }), (0, pV.jsx)(eV.i, {
            surface: "card",
            icon: (0, pV.jsx)(MV.e, {
              name: "crosshairs"
            }),
            value: String(OV),
            label: lV(`${YV}streakPoints`)
          }), (0, pV.jsx)(eV.i, {
            surface: "card",
            icon: (0, pV.jsx)(MV.e, {
              name: "coins"
            }),
            value: `+${tV}`,
            label: lV(`${YV}goldEarned`),
            gold: !0
          })]
        }), (0, pV.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, pV.jsx)(TG.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              AG.f.openPage(qG.j.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, pV.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [lV(`${YV}changeLoadout`), (0, pV.jsx)(gG.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, pV.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: iV.status
          })]
        })]
      })
    }

    function BG(VV) {
      switch (VV) {
        case "self":
          return `${YV}diedSelf`;
        case "void":
          return `${YV}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var mG = FV(2696);
    const DG = [1, 0, 2],
      CG = [`${YV}place1`, `${YV}place2`, `${YV}place3`],
      UG = [`${YV}place1Short`, `${YV}place2Short`, `${YV}place3Short`],
      JG = {
        streak: `${YV}reasonTimeUp_streak`,
        diamonds: `${YV}reasonTimeUp_diamonds`,
        kills: `${YV}reasonTimeUp_kills`
      },
      EG = {
        streak: null,
        diamonds: `${YV}reasonTarget_diamonds`,
        kills: `${YV}reasonTarget_kills`
      };

    function uG(VV) {
      let {
        store: GV
      } = VV;
      const FV = (0, cV.h)(GV, "roundEnd"),
        kV = (0, cV.h)(GV, "hud").wire,
        iV = (0, mG.i)("localPlayerAlive"),
        lV = (0, LV.j)(FV.lobbyAt),
        fV = (0, eV.o)();
      return "roundEnd" !== FV.wire[0] || !kV || !iV || lV <= 0 || fV ? null : (0, pV.jsx)(rG, {
        wire: FV.wire,
        hud: kV,
        lobbyAt: FV.lobbyAt,
        secondsLeft: lV
      }, FV.lobbyAt)
    }
    const rG = (0, kV.memo)((function(VV) {
      let {
        wire: GV,
        hud: FV,
        lobbyAt: iV,
        secondsLeft: lV
      } = VV;
      const {
        t: fV
      } = (0, jV.D)(), [KV] = (0, kV.useState)((() => Math.max(0, iV - performance.now()))), yV = (0, eV.s)(), [, IV, dV, LV, , RV, gV, wV, tV, qV, , AV, cV, aV, BV, mV, DV, CV] = GV, [, , UV, JV, , EV, uV, rV] = FV, ZV = "tdm" === UV, WV = VV => VV === uV ? fV(`${YV}teamYours`, {
        team: fV(OV[VV])
      }) : fV(OV[VV]);
      return (0, pV.jsxs)("div", {
        className: XV()("ShootingResults", "win" === IV ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${CV}ms`,
          "--lobbyElapsedMs": `${Math.max(0,CV-KV)}ms`
        },
        children: [(0, pV.jsx)(eV.f, {
          children: ZG(fV, GV, ZV, rV, yV)
        }), (0, pV.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [ZV && (0, pV.jsxs)(pV.Fragment, {
            children: [(0, pV.jsx)("span", {
              className: "ShootingResultsTeam",
              children: WV("Red")
            }), (0, pV.jsx)("b", {
              style: oV("Red", "tdm"),
              children: wV
            }), (0, pV.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, pV.jsx)("b", {
              style: oV("Blue", "tdm"),
              children: tV
            }), (0, pV.jsx)("span", {
              className: "ShootingResultsTeam",
              children: WV("Blue")
            })]
          }), !ZV && ("win" === IV || "" !== RV) && (0, pV.jsxs)(pV.Fragment, {
            children: [(0, pV.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === IV ? fV(`${YV}youWonWith`) : fV(`${YV}playerWonWith`, {
                name: yV(RV)
              })
            }), (0, pV.jsx)("b", {
              style: oV(LV, "ffa"),
              children: qV
            })]
          })]
        }), (0, pV.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: WG(fV, gV, ZV, TV(JV), EV)
        }), AV.length > 0 && (0, pV.jsx)("div", {
          className: "ShootingResultsPodium",
          children: DG.filter((VV => VV < AV.length)).map((VV => (0, pV.jsx)(vG, {
            entry: AV[VV],
            place: VV,
            mvp: AV[VV][0] === cV,
            tdm: ZV
          }, VV)))
        }), !rV && (0, pV.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, pV.jsx)(eV.i, {
            surface: "hud",
            value: String(aV),
            label: fV(`${YV}kills`)
          }), (0, pV.jsx)(eV.i, {
            surface: "hud",
            value: String(BV),
            label: fV(`${YV}deaths`)
          }), (0, pV.jsx)(eV.i, {
            surface: "hud",
            icon: (0, pV.jsx)(MV.e, {
              name: "crosshairs"
            }),
            value: String(mV),
            label: fV(`${YV}bestStreak`)
          }), (0, pV.jsx)(eV.i, {
            surface: "hud",
            icon: (0, pV.jsx)(MV.e, {
              name: "coins"
            }),
            value: `+${DV}`,
            label: fV(`${YV}goldEarned`),
            gold: !0
          })]
        }), (0, pV.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, pV.jsx)("span", {
            children: fV(`${YV}backToLobby`, {
              seconds: String(lV)
            })
          }), (0, pV.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, pV.jsx)("i", {})
          })]
        })]
      })
    }));

    function ZG(VV, GV, FV, kV, iV) {
      const [, lV, fV, KV, , yV] = GV;
      return kV && FV ? VV(`${YV}teamWins`, {
        team: qV(KV) ? VV(OV[KV]) : KV
      }) : kV ? "" === yV ? VV(`${YV}matchOver`) : VV(`${YV}playerWins`, {
        name: iV(yV)
      }) : "win" === lV ? VV(`${YV}victory`) : FV || 0 === fV ? VV(`${YV}defeat`) : fV <= CG.length ? VV(CG[fV - 1]) : VV(`${YV}placeNth`, {
        place: String(fV)
      })
    }

    function WG(VV, GV, FV, kV, iV) {
      switch (GV) {
        case "timeUp":
          return VV(JG[kV]);
        case "target": {
          const GV = EG[kV];
          return GV && iV > 0 ? VV(GV, {
            target: String(iV)
          }) : VV(`${YV}reasonTarget`)
        }
        case "lastTeam":
          return VV(FV ? `${YV}reasonLastTeam` : `${YV}reasonLastPlayer`)
      }
    }

    function vG(VV) {
      let {
        entry: GV,
        place: FV,
        mvp: kV,
        tdm: iV
      } = VV;
      const {
        t: lV
      } = (0, jV.D)(), fV = (0, eV.s)(), [KV, yV, IV, dV, LV] = GV, RV = (0, eV.l)();
      return (0, pV.jsxs)(xV.e, {
        level: 3,
        surface: "page",
        className: XV()("ShootingPodiumCard", `Place${FV+1}`, {
          Mvp: kV,
          Mine: KV === RV,
          Team: iV
        }),
        style: iV ? oV(IV, "tdm") : void 0,
        children: [kV && (0, pV.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, pV.jsx)(MV.e, {
            name: "crown"
          })
        }), (0, pV.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, pV.jsx)(eV.b, {
            playerId: KV
          })
        }), (0, pV.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [lV(UG[FV]), kV && ` \xb7 ${lV(`${YV}mvp`)}`]
        }), (0, pV.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: fV(yV)
        }), (0, pV.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: lV(`${YV}podiumStats`, {
            kills: String(dV),
            score: String(LV)
          })
        })]
      })
    }

    function SG(VV) {
      var GV, FV;
      let {
        store: iV,
        variation: lV
      } = VV;
      const KV = "lobby" !== (null !== (GV = null === (FV = (0, cV.h)(iV, "hud").wire) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : "lobby");
      return (0, tG.e)(KV), (0, kV.useEffect)((() => (0, fV.P)((VV => (0, pV.jsx)(aG, {
        store: iV,
        variation: lV,
        state: VV
      })))), [iV, lV]), (0, pV.jsx)(uG, {
        store: iV
      })
    }

    function PG(VV) {
      return (0, pV.jsxs)(pV.Fragment, {
        children: [(0, pV.jsx)(oG, {
          ...VV
        }), (0, pV.jsx)(SG, {
          ...VV
        }), (0, pV.jsx)(ZV, {
          ...VV
        })]
      })
    }
    const HG = "CubeWarfareUi",
      nG = "CubeWarfareFfa",
      xG = function(VV, GV, FV, lV) {
        let {
          localPlayerId: dV
        } = lV;
        const XV = new JV,
          MV = "tdm" === FV ? "tdm" : "ffa";
        let LV = null,
          jV = null,
          RV = null;
        return {
          onCreate: VV => {
            document.body.classList.add(HG), document.body.classList.toggle(nG, "ffa" === MV), jV = new yV.b(VV, dV), RV = (0, IV.i)(VV), LV = (0, fV.Q)((0, kV.createElement)(kV.Fragment, null, (0, kV.createElement)(KV.c, {
              controller: jV
            }), (0, kV.createElement)(PG, {
              store: XV,
              votes: RV,
              variation: MV
            })), {
              content: (0, kV.createElement)(mV, {
                store: XV,
                variation: MV
              })
            })
          },
          onClose: () => {
            var VV, GV, FV;
            document.body.classList.remove(HG, nG), null === (VV = LV) || void 0 === VV || VV(), LV = null, null === (GV = jV) || void 0 === GV || GV.dispose(), jV = null, null === (FV = RV) || void 0 === FV || FV.dispose(), RV = null
          },
          onAfterRender: (VV, GV) => {
            var FV;
            null === (FV = jV) || void 0 === FV || FV.frame(GV.cameraHeading)
          },
          onReceivedMessageFromServer: (VV, GV) => {
            if (XV.WX(VV, GV), VV === iV) {
              var FV;
              const VV = XV.get("lobby").wire;
              null === (FV = RV) || void 0 === FV || FV.onCards("lobby" === VV[0] ? VV[9] : [])
            }
          }
        }
      }
  },
  65618: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV
    });
    var kV = FV(76),
      iV = FV(1444);
    const lV = (0, kV.memo)((function(VV) {
      let {
        controller: GV
      } = VV;
      return (0, iV.jsxs)("div", {
        className: "DamageFeedback",
        ref: GV.bindElement,
        children: [(0, iV.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, iV.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, iV.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65613: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV
    });
    var kV = FV(4309),
      iV = FV(27);
    const lV = "DamageFeedbackArcsShown",
      fV = "DamageFeedbackLowShown",
      KV = .45,
      yV = .2;
    class IV {
      constructor(VV, GV) {
        let {
          arcs: FV = !0,
          edgeGlow: kV = !0,
          lowHealthShade: lV = !0,
          enabled: fV = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = VV, this.localPlayerId = GV, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.ak = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = VV => {
          var GV, FV;
          this.clearHits(), this.root = VV, this.lowLayer = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".DamageFeedbackLow")) && void 0 !== GV ? GV : null, this.arcLayer = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".DamageFeedbackArcs")) && void 0 !== FV ? FV : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: FV,
          edgeGlow: kV,
          lowHealthShade: lV
        }, this.enabled = fV, this.token = iV.i.subscribe("damagedByOtherPlayer", (VV => {
          let {
            direction: GV,
            ck: FV
          } = VV;
          this.onHurt(GV, FV)
        })), this.syncHealth(), this.showBodyClasses()
      }
      Um(VV) {
        VV !== this.enabled && (this.enabled = VV, this.showBodyClasses(), VV || this.clearHits(), this.showRoot())
      }
      frame(VV) {
        this.syncHealth(), this.cameraHeading = VV;
        for (const GV of this.arcs) this.drawArcAngle(GV)
      }
      dispose() {
        iV.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(lV, fV)
      }
      showBodyClasses() {
        document.body.classList.toggle(lV, this.enabled && this.parts.arcs), document.body.classList.toggle(fV, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var VV;
        const GV = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          FV = null !== (VV = null === GV || void 0 === GV ? void 0 : GV.watchingId) && void 0 !== VV ? VV : null;
        FV !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = FV);
        const iV = (0, kV.e)(GV, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          lV = (0, kV.e)(GV, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          fV = (0, kV.e)(GV, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(iV, this.readHealth) && Object.is(lV, this.readShield) && Object.is(fV, this.readMaxHealth)) return;
        if (this.readHealth = iV, this.readShield = lV, this.readMaxHealth = fV, null === iV || void 0 === iV || !fV) return this.lastHealthPool = null, this.maxHealth = null, this.ak = 1, this.dead = !1, void this.drawLow();
        const KV = iV + (null !== lV && void 0 !== lV ? lV : 0);
        if (null !== this.lastHealthPool && KV < this.lastHealthPool) {
          const VV = performance.now(),
            GV = (this.lastHealthPool - KV) / fV;
          this.lastDrop = VV - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + GV,
            at: this.lastDrop.at
          } : {
            frac: GV,
            at: VV
          }
        }
        this.dead = iV <= 0, this.dead && this.clearHits(), this.lastHealthPool = KV, this.maxHealth = fV, this.ak = iV > 0 ? iV / fV : 1, this.drawLow()
      }
      onHurt(VV, GV) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const FV = Math.min(1, this.takeDamageFrac(GV) / .3);
        null !== VV && this.parts.arcs && this.showArc(VV, FV), this.parts.edgeGlow && this.flashEdge(null === VV ? null : VV - this.cameraHeading, .4 + .6 * FV)
      }
      takeDamageFrac(VV) {
        if (void 0 !== VV && this.maxHealth) return VV / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: GV
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, GV
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const VV = XV((KV - this.ak) / .25),
          GV = XV((yV - this.ak) / .15000000000000002),
          FV = this.ak < KV;
        this.lowLayer.classList.toggle("Active", FV), this.lowLayer.classList.toggle("Critical", this.ak < yV), this.lowLayer.style.opacity = String(FV ? .55 + .3 * VV + .15 * GV : 0)
      }
      showArc(VV, GV) {
        var FV, kV;
        if (!this.arcLayer) return;
        let iV = this.arcs.find((GV => dV(GV.direction, VV) < .6));
        if (!iV) {
          const GV = document.createElement("div");
          GV.className = "DamageFeedbackArc", GV.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(GV), iV = {
            element: GV,
            direction: VV,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(iV)
        }
        iV.direction = VV, this.drawArcAngle(iV);
        const lV = iV.fade ? Number(getComputedStyle(iV.element).opacity) : 0;
        null === (FV = iV.fade) || void 0 === FV || FV.cancel(), null === (kV = iV.pop) || void 0 === kV || kV.cancel(), iV.element.style.opacity = "1";
        const fV = iV.element.animate([{
          opacity: lV
        }, {
          opacity: 1
        }], 144);
        iV.fade = fV, iV.pop = iV.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * GV
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const KV = iV;
        fV.onfinish = () => {
          if (KV.fade !== fV) return;
          const VV = KV.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          VV.startTime = fV.startTime, KV.fade = VV, VV.onfinish = () => {
            KV.fade === VV && (KV.element.remove(), MV(this.arcs, KV))
          }
        }
      }
      drawArcAngle(VV) {
        const GV = VV.direction - this.cameraHeading;
        (null === VV.drawnAngle || Math.abs(GV - VV.drawnAngle) > .005) && (VV.drawnAngle = GV, VV.element.style.rotate = `${GV}rad`)
      }
      flashEdge(VV, GV) {
        var FV, kV, iV;
        if (!this.root) return;
        let lV = this.flashes.find((GV => null === GV.angle || null === VV ? GV.angle === VV : dV(GV.angle, VV) < .5));
        if (!lV) {
          const GV = document.createElement("div");
          GV.className = "DamageFeedbackFlash";
          const FV = GV.appendChild(document.createElement("div"));
          FV.className = "DamageFeedbackFlashGlow", this.root.insertBefore(GV, this.arcLayer), lV = {
            element: GV,
            glow: FV,
            angle: VV,
            level: 0,
            animation: null
          }, this.flashes.push(lV)
        }
        const fV = null === (FV = lV.animation) || void 0 === FV || null === (kV = FV.effect) || void 0 === kV ? void 0 : kV.getComputedTiming().progress,
          KV = null === fV || void 0 === fV ? 0 : lV.level * (1 - fV);
        lV.level = Math.min(1, Math.max(GV, KV + .6 * GV)), lV.angle = VV;
        const {
          x: yV,
          y: IV,
          rx: XV,
          ry: LV
        } = function(VV, GV) {
          const FV = window.innerWidth,
            kV = window.innerHeight;
          if (null === VV) return {
            x: FV / 2,
            y: kV / 2,
            rx: 0,
            ry: 0
          };
          const iV = Math.sin(VV),
            lV = -Math.cos(VV),
            fV = FV / 2 / Math.max(1e-6, Math.abs(iV)),
            KV = kV / 2 / Math.max(1e-6, Math.abs(lV)),
            yV = Math.min(fV, KV),
            IV = Math.round(FV / 2 + iV * yV),
            dV = Math.round(kV / 2 + lV * yV),
            XV = kV / 100 * (.85 + .25 * GV),
            MV = fV <= KV,
            LV = Math.round((MV ? 30 : 74) * XV),
            jV = Math.round((MV ? 58 : 26) * XV);
          return {
            x: IV,
            y: dV,
            rx: LV,
            ry: jV
          }
        }(VV, lV.level), {
          style: jV
        } = lV.glow;
        lV.glow.classList.toggle("Everywhere", null === VV), jV.setProperty("--glowX", `${yV}px`), jV.setProperty("--glowY", `${IV}px`), jV.setProperty("--glowRx", `${XV}px`), jV.setProperty("--glowRy", `${LV}px`), lV.element.style.transformOrigin = `${yV}px ${IV}px`, null === (iV = lV.animation) || void 0 === iV || iV.cancel();
        const RV = lV.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: lV.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * lV.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * lV.level
        });
        lV.animation = RV;
        const eV = lV;
        RV.onfinish = () => {
          eV.animation === RV && (eV.element.remove(), MV(this.flashes, eV))
        }
      }
      clearHits() {
        for (const kV of this.arcs) {
          var VV, GV;
          null === (VV = kV.fade) || void 0 === VV || VV.cancel(), kV.fade = null, null === (GV = kV.pop) || void 0 === GV || GV.cancel(), kV.element.remove()
        }
        this.arcs.length = 0;
        for (const kV of this.flashes) {
          var FV;
          null === (FV = kV.animation) || void 0 === FV || FV.cancel(), kV.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function dV(VV, GV) {
      return Math.abs(Math.atan2(Math.sin(VV - GV), Math.cos(VV - GV)))
    }

    function XV(VV) {
      return Math.max(0, Math.min(1, VV))
    }

    function MV(VV, GV) {
      const FV = VV.indexOf(GV); - 1 !== FV && VV.splice(FV, 1)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);