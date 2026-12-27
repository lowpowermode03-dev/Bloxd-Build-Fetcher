export const id = 31;
export const ids = [31];
export const modules = {
  66705: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => lf
    });
    var aZ = QZ(74);
    const sZ = "shootingLobby",
      GZ = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var pZ = QZ(4607),
      yZ = QZ(66442),
      rZ = QZ(66438),
      NZ = QZ(66052),
      gZ = QZ(1360),
      IZ = QZ.n(gZ),
      CZ = QZ(1829),
      KZ = QZ(42908),
      vZ = QZ(1509),
      uZ = QZ(66063),
      qZ = QZ(66072),
      zZ = QZ(167);
    const hZ = "shootingOverlays:";

    function oZ(ZZ, fZ) {
      var QZ;
      return "tdm" === fZ && bZ(ZZ) ? GZ[ZZ] : null !== (QZ = (0, zZ.mb)(ZZ)) && void 0 !== QZ ? QZ : "#ffffff"
    }

    function nZ(ZZ, fZ) {
      return {
        "--team": oZ(ZZ, fZ)
      }
    }
    const JZ = {
        Red: `${hZ}teamRed`,
        Blue: `${hZ}teamBlue`
      },
      cZ = {
        diamonds: `${hZ}mutation_diamonds`,
        explosives: `${hZ}mutation_explosives`,
        gungame: `${hZ}mutation_gungame`
      };

    function bZ(ZZ) {
      return Object.hasOwn(GZ, ZZ)
    }
    const AZ = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function WZ(ZZ) {
      return AZ[ZZ]
    }
    var SZ = QZ(66080),
      LZ = QZ(1395);
    const eZ = ["Red", "Blue"],
      MZ = {
        streak: `${hZ}scoreIs_streak`,
        diamonds: `${hZ}scoreIs_diamonds`,
        kills: `${hZ}scoreIs_kills`
      };

    function XZ(ZZ) {
      var fZ;
      let {
        store: QZ,
        variation: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, vZ.J)(), GZ = (0, SZ.d)(QZ, "leaderboard"), pZ = (0, SZ.d)(QZ, "hud"), [, yZ = "lobby", , rZ = "normal", , , NZ = "", , , gZ = null] = null !== (fZ = pZ.wire) && void 0 !== fZ ? fZ : [], zZ = (0, KZ.h)("match" === yZ ? pZ.endsAt : 0), oZ = (0, qZ.l)(), nZ = "tdm" === aZ, bZ = "normal" === rZ ? null : cZ[rZ], AZ = "Blue" === NZ ? [...eZ].reverse() : eZ, XZ = ZZ => "tdm" !== (null === gZ || void 0 === gZ ? void 0 : gZ[0]) ? 0 : "Red" === ZZ ? gZ[1] : gZ[2];
      return (0, LZ.jsxs)(uZ.f, {
        titleId: "shootingBoardTitle",
        title: sZ(nZ ? `${hZ}teamDeathmatch` : `${hZ}freeForAll`),
        className: IZ()({
          ShootingBoardFfa: !nZ
        }),
        meta: (0, LZ.jsxs)(LZ.Fragment, {
          children: [bZ && (0, LZ.jsx)("span", {
            children: sZ(bZ)
          }), "match" === yZ && (0, LZ.jsxs)("span", {
            children: [(0, LZ.jsx)(CZ.d, {
              name: "stopwatch"
            }), " ", (0, KZ.d)(zZ)]
          })]
        }),
        footer: (0, LZ.jsxs)(LZ.Fragment, {
          children: [(0, LZ.jsx)("span", {
            children: sZ(MZ[WZ(rZ)])
          }), (0, LZ.jsx)("span", {
            children: sZ(`${hZ}kdLegend`)
          })]
        }),
        children: [nZ && AZ.map((ZZ => (0, LZ.jsx)(dZ, {
          title: sZ(JZ[ZZ]),
          team: {
            id: ZZ,
            score: XZ(ZZ),
            mine: ZZ === NZ
          },
          rows: GZ.filter((fZ => fZ[2] === ZZ)),
          localId: oZ
        }, ZZ))), !nZ && (0, LZ.jsx)(dZ, {
          title: sZ(`${hZ}players`),
          team: null,
          rows: GZ,
          localId: oZ
        })]
      })
    }

    function dZ(ZZ) {
      let {
        title: fZ,
        team: QZ,
        rows: aZ,
        localId: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, vZ.J)(), pZ = (0, qZ.q)(), yZ = [{
        key: "name",
        header: (0, LZ.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, LZ.jsxs)("span", {
            children: [fZ, (null === QZ || void 0 === QZ ? void 0 : QZ.mine) && (0, LZ.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", GZ(`${hZ}you`)]
            })]
          }), QZ && (0, LZ.jsx)("b", {
            children: QZ.score
          })]
        })
      }, {
        key: "kills",
        header: (0, LZ.jsx)("abbr", {
          title: GZ(`${hZ}kills`),
          children: GZ(`${hZ}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, LZ.jsx)("abbr", {
          title: GZ(`${hZ}deaths`),
          children: GZ(`${hZ}deathsShort`)
        })
      }, {
        key: "score",
        header: GZ(`${hZ}score`)
      }];
      return (0, LZ.jsx)(uZ.e, {
        columns: yZ,
        teamStyle: QZ ? nZ(QZ.id, "tdm") : void 0,
        rows: aZ,
        getRowKey: ZZ => ZZ[0],
        renderRow: (ZZ, fZ) => {
          const [aZ, GZ, yZ, rZ, NZ, gZ, CZ] = ZZ, KZ = fZ + 1;
          return (0, LZ.jsx)(uZ.b, {
            playerId: aZ,
            name: pZ(GZ),
            mine: aZ === sZ,
            dead: !CZ,
            style: QZ ? void 0 : nZ(yZ, "ffa"),
            lead: !QZ && (0, LZ.jsx)("span", {
              className: IZ()("ShootingBoardPlace", `Place${KZ}`),
              children: KZ
            }),
            values: [rZ, NZ, gZ]
          })
        }
      })
    }
    var EZ = QZ(66083);

    function tZ(ZZ) {
      return `shooting:${ZZ}`
    }
    class iZ extends SZ.b {
      constructor() {
        super(tZ, {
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
      zC(ZZ, fZ) {
        switch (ZZ) {
          case "shootingHud":
            return this.receiveHud(fZ), !0;
          case sZ: {
            const ZZ = fZ;
            return this.set("lobby", {
              wire: ZZ,
              startsAt: "lobby" === ZZ[0] ? (0, EZ.b)(ZZ[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ZZ = fZ;
            return this.set("roundEnd", {
              wire: ZZ,
              lobbyAt: "roundEnd" === ZZ[0] ? performance.now() + ZZ[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", fZ), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(fZ)]), !0;
          case "shootingEvent":
            return this.receiveEvent(fZ), !0;
          default:
            return !1
        }
      }
      receiveHud(ZZ) {
        var fZ;
        const QZ = this.get("hud"),
          aZ = (null === (fZ = QZ.wire) || void 0 === fZ ? void 0 : fZ[1]) === ZZ[1];
        QZ.wire && !aZ && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ZZ,
          endsAt: (0, EZ.b)(ZZ[4], aZ ? QZ.endsAt : 0),
          spawnProtectionEndsAt: 0 === ZZ[13] ? 0 : (0, EZ.b)(ZZ[13], QZ.spawnProtectionEndsAt)
        })
      }
      receiveEvent(ZZ) {
        switch (ZZ[0]) {
          case "kill":
            this.set("kill", this.entry(ZZ));
            break;
          case "tier":
            this.set("tier", this.entry(ZZ));
            break;
          case "death":
            this.set("death", this.entry(ZZ))
        }
      }
    }
    var HZ = QZ(66087),
      PZ = QZ(66091),
      UZ = QZ(66120);

    function kZ(ZZ) {
      var fZ;
      let {
        store: QZ,
        votes: aZ,
        variation: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, vZ.J)(), pZ = (0, SZ.d)(QZ, "lobby");
      if ("lobby" !== pZ.wire[0]) return null;
      const yZ = pZ.wire;
      return (0, LZ.jsx)(HZ.d, {
        status: (0, LZ.jsx)(VZ, {
          wire: yZ,
          startsAt: pZ.startsAt,
          variation: sZ
        }),
        cards: yZ[9].length > 0 && (0, LZ.jsx)(UZ.c, {
          maps: yZ[9],
          myVoteWeight: null !== (fZ = yZ[10]) && void 0 !== fZ ? fZ : 1,
          mapAdd: yZ[11],
          votes: aZ,
          imageDir: "shooting",
          mutationLabel: ZZ => "normal" === ZZ ? null : GZ(cZ[ZZ])
        })
      })
    }
    const VZ = (0, aZ.memo)((function(ZZ) {
      let {
        wire: fZ,
        startsAt: QZ,
        variation: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, vZ.J)(), [, GZ, , pZ, yZ, rZ, NZ, gZ, IZ] = fZ;
      return (0, LZ.jsxs)(PZ.i, {
        waiting: "waiting" === GZ,
        startsAt: QZ,
        children: ["tdm" === aZ && (0, LZ.jsxs)(LZ.Fragment, {
          children: [(0, LZ.jsx)(PZ.e, {
            label: sZ(JZ.Blue),
            count: NZ,
            cap: gZ,
            mine: "Blue" === IZ,
            style: nZ("Blue", "tdm")
          }), (0, LZ.jsx)(PZ.m, {
            onPad: "" !== IZ
          }), (0, LZ.jsx)(PZ.e, {
            label: sZ(JZ.Red),
            count: rZ,
            cap: gZ,
            mine: "Red" === IZ,
            style: nZ("Red", "tdm")
          })]
        }), "ffa" === aZ && (0, LZ.jsx)(PZ.h, {
          count: pZ,
          max: yZ
        })]
      })
    }));
    var DZ = QZ(20),
      YZ = QZ(1900),
      OZ = QZ(42808),
      FZ = QZ(7076),
      TZ = QZ(2820),
      RZ = QZ(1581),
      mZ = QZ(66124);
    const lZ = (0, aZ.memo)((function(ZZ) {
      let {
        wire: fZ,
        endsAt: QZ,
        leaderboard: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, vZ.J)(), {
        isTouchScreen: pZ
      } = (0, DZ.p)(["isTouchScreen"]), [yZ, rZ] = (0, aZ.useState)(null), [NZ, gZ] = (0, aZ.useState)(null), {
        top: IZ
      } = (0, FZ.$)(NZ, yZ, pZ);
      (0, mZ.b)(yZ, IZ);
      const [, , CZ, KZ, , uZ, qZ, zZ, hZ, oZ, nZ] = fZ, JZ = uZ > 0 ? GZ("cubeWarfareHud:firstTo", {
        target: uZ
      }) : GZ("cubeWarfareHud:timeLeft");
      return (0, LZ.jsxs)("div", {
        ref: rZ,
        className: "CubeWarfareScoreBarContainer",
        style: null === IZ ? void 0 : {
          top: IZ
        },
        children: [(0, LZ.jsxs)("div", {
          ref: gZ,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === oZ[0] && (0, LZ.jsx)(jZ, {
            myTeam: qZ,
            redScore: oZ[1],
            blueScore: oZ[2],
            leaderboard: sZ,
            target: "diamonds" === KZ ? uZ : 0,
            clock: (0, LZ.jsx)(wZ, {
              endsAt: QZ,
              label: JZ
            })
          }), "ffa" === oZ[0] && (0, LZ.jsx)(BZ, {
            myTeam: qZ,
            myScore: hZ,
            myRank: oZ[1],
            playerCount: oZ[2],
            leader: oZ[3],
            second: oZ[4],
            spectating: zZ,
            target: uZ,
            clock: (0, LZ.jsx)(wZ, {
              endsAt: QZ,
              label: JZ
            })
          })]
        }), null !== nZ && (0, LZ.jsxs)(xZ, {
          children: [(0, LZ.jsx)("span", {
            children: GZ("cubeWarfareHud:gungameKills", {
              kills: nZ[0],
              target: uZ
            })
          }), "" !== nZ[2] && (0, LZ.jsxs)(LZ.Fragment, {
            children: [(0, LZ.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, LZ.jsx)("span", {
              children: GZ("cubeWarfareHud:nextWeapon")
            }), (0, LZ.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, LZ.jsx)(TZ.d, {
                itemName: nZ[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === nZ && "diamonds" === KZ && (0, LZ.jsxs)(xZ, {
          children: [(0, LZ.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, LZ.jsx)(TZ.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, LZ.jsx)("span", {
            children: GZ("cubeWarfareHud:collectDiamonds")
          })]
        }), null === nZ && "diamonds" !== KZ && "tdm" === CZ && !zZ && (0, LZ.jsxs)(xZ, {
          children: [(0, LZ.jsx)("span", {
            children: GZ("cubeWarfareHud:yourScore")
          }), (0, LZ.jsx)("b", {
            children: hZ
          })]
        })]
      })
    }));

    function xZ(ZZ) {
      let {
        children: fZ
      } = ZZ;
      return (0, LZ.jsx)(RZ.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: fZ
      })
    }

    function wZ(ZZ) {
      let {
        endsAt: fZ,
        label: QZ
      } = ZZ;
      const aZ = (0, KZ.h)(fZ);
      return (0, LZ.jsxs)(RZ.d, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, LZ.jsx)("div", {
          className: IZ()("CubeWarfareClockTime", {
            Urgent: aZ < 60
          }),
          children: (0, KZ.d)(aZ)
        }), (0, LZ.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: QZ
        })]
      })
    }

    function jZ(ZZ) {
      const {
        t: fZ
      } = (0, vZ.J)(), QZ = fZ => ZZ.leaderboard.filter((ZZ => ZZ[2] === fZ)), aZ = {
        team: "Red",
        name: fZ(JZ.Red),
        score: ZZ.redScore,
        members: QZ("Red")
      }, sZ = {
        team: "Blue",
        name: fZ(JZ.Blue),
        score: ZZ.blueScore,
        members: QZ("Blue")
      }, [GZ, pZ] = "Blue" === ZZ.myTeam ? [sZ, aZ] : [aZ, sZ], yZ = (QZ, aZ) => (0, LZ.jsxs)(RZ.d, {
        level: 3,
        surface: "hud",
        className: IZ()("CubeWarfareSide", aZ, `Team-${QZ.team}`, {
          Mine: QZ.team === ZZ.myTeam
        }),
        style: nZ(QZ.team, "tdm"),
        children: [QZ.team === ZZ.myTeam && (0, LZ.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: fZ("shootingOverlays:you")
        }), (0, LZ.jsx)("div", {
          className: "CubeWarfareHeads",
          children: QZ.members.map((ZZ => {
            let [fZ, , , , , , QZ] = ZZ;
            return (0, LZ.jsx)("span", {
              className: IZ()("CubeWarfareHead", {
                Dead: !QZ
              }),
              children: (0, LZ.jsx)(qZ.c, {
                playerId: fZ
              })
            }, fZ)
          }))
        }), (0, LZ.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, LZ.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, LZ.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: QZ.name
            })
          }), (0, LZ.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: QZ.score
          })]
        }), (0, LZ.jsx)(Zf, {
          score: QZ.score,
          target: ZZ.target
        })]
      });
      return (0, LZ.jsxs)(LZ.Fragment, {
        children: [yZ(GZ, "Left"), ZZ.clock, yZ(pZ, "Right")]
      })
    }

    function BZ(ZZ) {
      var fZ;
      const {
        t: QZ
      } = (0, vZ.J)(), aZ = (0, qZ.q)(), sZ = null !== (fZ = ZZ.second) && void 0 !== fZ ? fZ : ZZ.spectating || ZZ.playerCount > 1 ? ZZ.leader : null;
      return (0, LZ.jsxs)(LZ.Fragment, {
        children: [!ZZ.spectating && (0, LZ.jsxs)(RZ.d, {
          level: 3,
          surface: "hud",
          className: IZ()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, zZ.mb)(ZZ.myTeam)
          },
          children: [(0, LZ.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: QZ("shootingOverlays:you")
          }), (0, LZ.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, LZ.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, LZ.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: QZ("cubeWarfareHud:rank", {
                  rank: ZZ.myRank
                })
              })
            }), (0, LZ.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ZZ.myScore
            })]
          }), (0, LZ.jsx)(Zf, {
            score: ZZ.myScore,
            target: ZZ.target
          })]
        }), ZZ.clock, null !== sZ && (0, LZ.jsxs)(RZ.d, {
          level: 3,
          surface: "hud",
          className: IZ()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, LZ.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, LZ.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, LZ.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ZZ.second ? QZ("cubeWarfareHud:second") : QZ("cubeWarfareHud:leader")
              }), (0, LZ.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: aZ(sZ[1])
              })]
            }), (0, LZ.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: sZ[2]
            })]
          }), (0, LZ.jsx)(Zf, {
            score: sZ[2],
            target: ZZ.target
          })]
        })]
      })
    }

    function Zf(ZZ) {
      let {
        score: fZ,
        target: QZ
      } = ZZ;
      return (0, LZ.jsx)("div", {
        className: IZ()("CubeWarfareStrip", {
          Progress: QZ > 0
        }),
        children: QZ > 0 && (0, LZ.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,fZ/QZ)})`
          }
        })
      })
    }
    var ff = QZ(42900);
    const Qf = (0, aZ.memo)((function(ZZ) {
      let {
        wire: fZ
      } = ZZ;
      const {
        isTouchScreen: QZ
      } = (0, DZ.p)(["isTouchScreen"]);
      return QZ ? (0, LZ.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, LZ.jsx)(af, {
          wire: fZ,
          touch: !0
        })
      }) : (0, LZ.jsx)(ff.e, {
        placement: "bottomLeft",
        children: (0, LZ.jsx)(af, {
          wire: fZ
        })
      })
    }));

    function af(ZZ) {
      let {
        wire: fZ,
        touch: QZ = !1
      } = ZZ;
      const {
        t: aZ
      } = (0, vZ.J)(), sZ = fZ[11], GZ = fZ[12], pZ = GZ.findIndex((ZZ => {
        let [, fZ] = ZZ;
        return sZ < fZ
      }));
      return (0, LZ.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, LZ.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, LZ.jsx)(CZ.d, {
            name: "crosshairs"
          }), sZ]
        }), GZ.map(((ZZ, fZ) => {
          let [yZ, rZ, NZ, gZ, KZ] = ZZ;
          const vZ = sZ >= rZ,
            uZ = 0 === fZ ? 0 : GZ[fZ - 1][1],
            qZ = vZ ? 1 : fZ === pZ ? Math.max(0, (sZ - uZ) / (rZ - uZ)) : 0;
          return (0, LZ.jsxs)("div", {
            className: IZ()("CubeWarfarePerk", {
              Active: KZ,
              Reached: vZ,
              Next: fZ === pZ
            }),
            children: [(0, LZ.jsxs)(RZ.d, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!vZ && (0, LZ.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${qZ})`
                }
              }), (0, LZ.jsx)(CZ.d, {
                name: gZ || "lock"
              })]
            }), (0, LZ.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, LZ.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: NZ || aZ("cubeWarfareHud:tier", {
                  tier: yZ
                })
              }), (0, LZ.jsxs)("small", {
                children: [vZ && aZ(KZ ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !vZ && !QZ && aZ("cubeWarfareHud:toGo", {
                  count: rZ - sZ
                }), !vZ && QZ && (0, LZ.jsxs)(LZ.Fragment, {
                  children: [(0, LZ.jsx)(CZ.d, {
                    name: "crosshairs"
                  }), " ", rZ]
                })]
              })]
            })]
          }, yZ)
        }))]
      })
    }
    var sf = QZ(66141);
    const Gf = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function pf(ZZ) {
      let {
        store: fZ
      } = ZZ;
      const QZ = gf((0, SZ.d)(fZ, "kill"), 2500),
        aZ = (0, qZ.q)();
      return QZ ? (0, LZ.jsx)(rf, {
        victimName: aZ(QZ.wire[2]),
        headshot: QZ.wire[4],
        killsThisLife: QZ.wire[5],
        gold: QZ.wire[6]
      }, QZ.seq) : null
    }

    function yf(ZZ) {
      let {
        store: fZ
      } = ZZ;
      const QZ = gf((0, SZ.d)(fZ, "tier"), 3500);
      return QZ ? (0, LZ.jsx)(Nf, {
        tier: QZ.wire[1],
        perk: QZ.wire[2],
        icon: QZ.wire[3]
      }, QZ.seq) : null
    }

    function rf(ZZ) {
      let {
        victimName: fZ,
        headshot: QZ,
        killsThisLife: aZ,
        gold: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, vZ.J)(), pZ = Gf[Math.min(aZ, Gf.length - 1)];
      return (0, LZ.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [pZ && (0, LZ.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: GZ(pZ)
        }), (0, LZ.jsxs)(RZ.d, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, LZ.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: GZ("cubeWarfareHud:eliminated")
          }), (0, LZ.jsx)("span", {
            className: "CubeWarfareKillName",
            children: fZ
          })]
        }), (0, LZ.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [sZ > 0 && (0, LZ.jsxs)(RZ.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${sZ}`, (0, LZ.jsx)(CZ.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), QZ && (0, LZ.jsxs)(RZ.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, LZ.jsx)(CZ.d, {
              name: "crosshairs"
            }), GZ("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Nf(ZZ) {
      let {
        tier: fZ,
        perk: QZ,
        icon: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, vZ.J)();
      return (0, LZ.jsxs)(RZ.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, LZ.jsx)(RZ.d, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, LZ.jsx)(CZ.d, {
            name: aZ || "crosshairs"
          })
        }), (0, LZ.jsxs)("div", {
          children: [(0, LZ.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: sZ("cubeWarfareHud:tierReached", {
              tier: fZ
            })
          }), (0, LZ.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: QZ ? sZ("cubeWarfareHud:perkActive", {
              perk: QZ
            }) : sZ("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function gf(ZZ, fZ) {
      return (0, sf.d)(ZZ ? ZZ.at + fZ : 0), ZZ && performance.now() - ZZ.at < fZ ? ZZ : null
    }
    var If = QZ(4573);

    function Cf() {
      var ZZ, fZ;
      const QZ = null === (ZZ = (0, If.i)("currencyAmounts")) || void 0 === ZZ || null === (fZ = ZZ.gold) || void 0 === fZ ? void 0 : fZ.amount,
        [sZ, GZ] = (0, aZ.useState)(0),
        pZ = (0, aZ.useRef)(QZ);
      return (0, aZ.useEffect)((() => {
        void 0 !== QZ && void 0 !== pZ.current && QZ > pZ.current && GZ((ZZ => ZZ + 1)), pZ.current = QZ
      }), [QZ]), void 0 === QZ ? null : (0, LZ.jsx)(ff.e, {
        placement: "statBars",
        children: (0, LZ.jsxs)(RZ.d, {
          level: 3,
          surface: "hud",
          className: IZ()("CubeWarfareWallet SmallTextBold", {
            Bump: sZ > 0
          }),
          children: [(0, LZ.jsx)(CZ.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), QZ]
        }, sZ)
      })
    }

    function Kf(ZZ) {
      let {
        endsAt: fZ
      } = ZZ;
      return 0 === fZ ? null : (0, LZ.jsx)(uf, {
        endsAt: fZ
      }, fZ)
    }

    function vf(ZZ) {
      let {
        endsAt: fZ
      } = ZZ;
      return (0, sf.d)(fZ), fZ <= performance.now() ? null : (0, LZ.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function uf(ZZ) {
      let {
        endsAt: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, vZ.J)(), [sZ] = (0, aZ.useState)((() => Math.max(0, fZ - performance.now())));
      return (0, sf.d)(fZ), fZ <= performance.now() ? null : (0, LZ.jsxs)(RZ.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, LZ.jsx)(CZ.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, LZ.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [QZ("cubeWarfareHud:spawnProtected"), (0, LZ.jsx)("small", {
            children: QZ("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, LZ.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${sZ}ms`
          }
        })]
      })
    }
    var qf = QZ(66132),
      zf = QZ(2602);
    const hf = ZZ => {
      var fZ;
      const QZ = null === (fZ = ZZ.attributes.customAttributes) || void 0 === fZ ? void 0 : fZ.shotsLeft;
      return "number" === typeof QZ && ZZ.clipSize ? (0, LZ.jsx)(of, {
        item: ZZ,
        shotsLeft: QZ,
        clipSize: ZZ.clipSize
      }) : null
    };

    function of(ZZ) {
      let {
        item: fZ,
        shotsLeft: QZ,
        clipSize: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, vZ.J)(), pZ = function(ZZ, fZ, QZ) {
        const [sZ, GZ] = (0, aZ.useState)(null), pZ = (0, aZ.useRef)(ZZ), yZ = (0, aZ.useRef)(0);
        return (0, YZ.i)("middleScreenBarInitiate", (ZZ => {
          let {
            duration: QZ
          } = ZZ;
          QZ >= 400 && pZ.current < fZ && GZ({
            key: ++yZ.current,
            ms: QZ
          })
        })), (0, YZ.i)("middleScreenBarRemove", (() => {
          GZ(null)
        })), (0, aZ.useEffect)((() => {
          const fZ = ZZ > pZ.current;
          pZ.current = ZZ, fZ && GZ(null)
        }), [ZZ]), (0, aZ.useEffect)((() => {
          GZ(null)
        }), [QZ]), (0, aZ.useEffect)((() => {
          if (!sZ) return;
          const ZZ = window.setTimeout((() => {
            GZ(null)
          }), sZ.ms);
          return () => {
            window.clearTimeout(ZZ)
          }
        }), [sZ]), sZ
      }(QZ, sZ, fZ.instance), yZ = QZ <= Math.ceil(.25 * sZ);
      return (0, LZ.jsx)(ff.e, {
        placement: "statBars",
        children: (0, LZ.jsxs)(RZ.d, {
          level: 3,
          surface: "hud",
          className: IZ()("CubeWarfareAmmo", {
            Low: yZ,
            Reloading: null !== pZ
          }),
          children: [null === pZ && (0, LZ.jsxs)(LZ.Fragment, {
            children: [(0, LZ.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: QZ
            }), (0, LZ.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${sZ}`
            })]
          }), null !== pZ && (0, LZ.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [GZ("cubeWarfareHud:reloading"), (0, LZ.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${pZ.ms}ms`
              }
            }, pZ.key)]
          }), (0, LZ.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, LZ.jsx)(TZ.d, {
              itemName: fZ.name,
              amount: 0,
              gunTransform: "none"
            })
          }), yZ && null === pZ && (0, LZ.jsx)(zf.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function nf(ZZ) {
      let {
        store: fZ
      } = ZZ;
      const QZ = (0, SZ.d)(fZ, "hud"),
        sZ = (0, SZ.d)(fZ, "leaderboard"),
        GZ = (0, qZ.p)();
      ! function(ZZ) {
        (0, aZ.useEffect)((() => {
          const fZ = (0, OZ.o)({
              headshot: (fZ, QZ) => {
                var aZ;
                const sZ = performance.now(),
                  GZ = ZZ.get("killfeed").findLast((ZZ => {
                    let {
                      at: aZ,
                      wire: GZ
                    } = ZZ;
                    return GZ[0] === fZ && GZ[1] === QZ && sZ - aZ < 3e3
                  }));
                return null !== (aZ = null === GZ || void 0 === GZ ? void 0 : GZ.wire[3]) && void 0 !== aZ && aZ
              },
              streakLabel: ZZ => `\xd7${ZZ}`
            }),
            QZ = (0, OZ.n)(hf);
          return () => {
            fZ(), QZ()
          }
        }), [ZZ])
      }(fZ);
      const pZ = QZ.wire;
      if (!pZ || "match" !== pZ[1] || GZ) return null;
      const yZ = !pZ[7];
      return (0, LZ.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, LZ.jsx)(lZ, {
          wire: pZ,
          endsAt: QZ.endsAt,
          leaderboard: sZ
        }), yZ && (0, LZ.jsxs)(LZ.Fragment, {
          children: [(0, LZ.jsx)(Qf, {
            wire: pZ
          }), (0, LZ.jsx)(Jf, {
            store: fZ,
            protectionEndsAt: QZ.spawnProtectionEndsAt
          }), (0, LZ.jsx)(Cf, {}), (0, LZ.jsx)(vf, {
            endsAt: QZ.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Jf(ZZ) {
      let {
        store: fZ,
        protectionEndsAt: QZ
      } = ZZ;
      const {
        isTouchScreen: aZ
      } = (0, DZ.p)(["isTouchScreen"]), sZ = (0, YZ.k)("aimingOverlay", "none"), GZ = (0, LZ.jsx)(Kf, {
        endsAt: QZ
      }), pZ = (0, LZ.jsx)(yf, {
        store: fZ
      }), yZ = (0, LZ.jsx)(pf, {
        store: fZ
      });
      if (!aZ) return (0, LZ.jsxs)(qf.d, {
        place: "OverHotbar",
        children: [GZ, pZ, yZ]
      });
      const rZ = "sniper" === sZ;
      return (0, LZ.jsxs)(LZ.Fragment, {
        children: [(0, LZ.jsxs)(qf.d, {
          place: "AboveCrosshair",
          hidden: rZ,
          children: [GZ, yZ]
        }), (0, LZ.jsx)(qf.d, {
          place: "BelowCrosshair",
          hidden: rZ,
          children: pZ
        })]
      })
    }
    var bf = QZ(66151),
      Af = QZ(481),
      Wf = QZ(1364),
      Sf = QZ(1909),
      Lf = QZ(66156),
      ef = QZ(66143);

    function Mf(ZZ) {
      var fZ;
      let {
        store: QZ,
        variation: aZ,
        state: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, vZ.J)(), pZ = (0, SZ.d)(QZ, "death"), yZ = (0, SZ.d)(QZ, "leaderboard"), rZ = (0, qZ.q)(), NZ = (0, ef.e)(pZ, sZ.alive), [, gZ, IZ, KZ, uZ, zZ, nZ, JZ, cZ] = null !== NZ && void 0 !== NZ ? NZ : [], bZ = "player" === gZ && "" !== IZ, AZ = null === (fZ = yZ.find((ZZ => ZZ[0] === IZ))) || void 0 === fZ ? void 0 : fZ[2];
      return (0, LZ.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": bZ && AZ ? oZ(AZ, aZ) : void 0
        },
        children: [(0, LZ.jsx)(Lf.e, {
          killerId: bZ && null !== IZ && void 0 !== IZ ? IZ : null,
          eyebrow: bZ && GZ(`${hZ}killedBy`),
          title: bZ ? rZ(null !== KZ && void 0 !== KZ ? KZ : "") : GZ(Xf(gZ)),
          detail: uZ && (0, LZ.jsxs)(LZ.Fragment, {
            children: [(0, LZ.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, LZ.jsx)(TZ.d, {
                itemName: uZ,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, LZ.jsx)("span", {
              children: uZ
            }), zZ && (0, LZ.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, LZ.jsx)(CZ.d, {
                name: "crosshairs"
              }), " ", GZ(`${hZ}headshot`)]
            })]
          }),
          state: sZ
        }), NZ && (0, LZ.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, LZ.jsx)(qZ.i, {
            surface: "card",
            value: String(nZ),
            label: GZ(`${hZ}killsThisLife`)
          }), (0, LZ.jsx)(qZ.i, {
            surface: "card",
            icon: (0, LZ.jsx)(CZ.d, {
              name: "crosshairs"
            }),
            value: String(JZ),
            label: GZ(`${hZ}streakPoints`)
          }), (0, LZ.jsx)(qZ.i, {
            surface: "card",
            icon: (0, LZ.jsx)(CZ.d, {
              name: "coins"
            }),
            value: `+${cZ}`,
            label: GZ(`${hZ}goldEarned`),
            gold: !0
          })]
        }), (0, LZ.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, LZ.jsx)(Sf.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Wf.f.openPage(Af.s.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, LZ.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [GZ(`${hZ}changeLoadout`), (0, LZ.jsx)(zf.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, LZ.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: sZ.status
          })]
        })]
      })
    }

    function Xf(ZZ) {
      switch (ZZ) {
        case "self":
          return `${hZ}diedSelf`;
        case "void":
          return `${hZ}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var df = QZ(2696);
    const Ef = [1, 0, 2],
      tf = [`${hZ}place1`, `${hZ}place2`, `${hZ}place3`],
      Hf = [`${hZ}place1Short`, `${hZ}place2Short`, `${hZ}place3Short`],
      Pf = {
        streak: `${hZ}reasonTimeUp_streak`,
        diamonds: `${hZ}reasonTimeUp_diamonds`,
        kills: `${hZ}reasonTimeUp_kills`
      },
      Uf = {
        streak: null,
        diamonds: `${hZ}reasonTarget_diamonds`,
        kills: `${hZ}reasonTarget_kills`
      };

    function kf(ZZ) {
      let {
        store: fZ
      } = ZZ;
      const QZ = (0, SZ.d)(fZ, "roundEnd"),
        aZ = (0, SZ.d)(fZ, "hud").wire,
        sZ = (0, df.i)("localPlayerAlive"),
        GZ = (0, KZ.h)(QZ.lobbyAt),
        pZ = (0, qZ.p)();
      return "roundEnd" !== QZ.wire[0] || !aZ || !sZ || GZ <= 0 || pZ ? null : (0, LZ.jsx)(Vf, {
        wire: QZ.wire,
        hud: aZ,
        lobbyAt: QZ.lobbyAt,
        secondsLeft: GZ
      }, QZ.lobbyAt)
    }
    const Vf = (0, aZ.memo)((function(ZZ) {
      let {
        wire: fZ,
        hud: QZ,
        lobbyAt: sZ,
        secondsLeft: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, vZ.J)(), [yZ] = (0, aZ.useState)((() => Math.max(0, sZ - performance.now()))), rZ = (0, qZ.q)(), [, NZ, gZ, KZ, , uZ, zZ, oZ, cZ, bZ, , AZ, SZ, eZ, MZ, XZ, dZ, EZ] = fZ, [, , tZ, iZ, , HZ, PZ, UZ] = QZ, kZ = "tdm" === tZ, VZ = ZZ => ZZ === PZ ? pZ(`${hZ}teamYours`, {
        team: pZ(JZ[ZZ])
      }) : pZ(JZ[ZZ]);
      return (0, LZ.jsxs)("div", {
        className: IZ()("ShootingResults", "win" === NZ ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${EZ}ms`,
          "--lobbyElapsedMs": `${Math.max(0,EZ-yZ)}ms`
        },
        children: [(0, LZ.jsx)(qZ.f, {
          children: Df(pZ, fZ, kZ, UZ, rZ)
        }), (0, LZ.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [kZ && (0, LZ.jsxs)(LZ.Fragment, {
            children: [(0, LZ.jsx)("span", {
              className: "ShootingResultsTeam",
              children: VZ("Red")
            }), (0, LZ.jsx)("b", {
              style: nZ("Red", "tdm"),
              children: oZ
            }), (0, LZ.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, LZ.jsx)("b", {
              style: nZ("Blue", "tdm"),
              children: cZ
            }), (0, LZ.jsx)("span", {
              className: "ShootingResultsTeam",
              children: VZ("Blue")
            })]
          }), !kZ && ("win" === NZ || "" !== uZ) && (0, LZ.jsxs)(LZ.Fragment, {
            children: [(0, LZ.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === NZ ? pZ(`${hZ}youWonWith`) : pZ(`${hZ}playerWonWith`, {
                name: rZ(uZ)
              })
            }), (0, LZ.jsx)("b", {
              style: nZ(KZ, "ffa"),
              children: bZ
            })]
          })]
        }), (0, LZ.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Yf(pZ, zZ, kZ, WZ(iZ), HZ)
        }), AZ.length > 0 && (0, LZ.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Ef.filter((ZZ => ZZ < AZ.length)).map((ZZ => (0, LZ.jsx)(Of, {
            entry: AZ[ZZ],
            place: ZZ,
            mvp: AZ[ZZ][0] === SZ,
            tdm: kZ
          }, ZZ)))
        }), !UZ && (0, LZ.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, LZ.jsx)(qZ.i, {
            surface: "hud",
            value: String(eZ),
            label: pZ(`${hZ}kills`)
          }), (0, LZ.jsx)(qZ.i, {
            surface: "hud",
            value: String(MZ),
            label: pZ(`${hZ}deaths`)
          }), (0, LZ.jsx)(qZ.i, {
            surface: "hud",
            icon: (0, LZ.jsx)(CZ.d, {
              name: "crosshairs"
            }),
            value: String(XZ),
            label: pZ(`${hZ}bestStreak`)
          }), (0, LZ.jsx)(qZ.i, {
            surface: "hud",
            icon: (0, LZ.jsx)(CZ.d, {
              name: "coins"
            }),
            value: `+${dZ}`,
            label: pZ(`${hZ}goldEarned`),
            gold: !0
          })]
        }), (0, LZ.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, LZ.jsx)("span", {
            children: pZ(`${hZ}backToLobby`, {
              seconds: String(GZ)
            })
          }), (0, LZ.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, LZ.jsx)("i", {})
          })]
        })]
      })
    }));

    function Df(ZZ, fZ, QZ, aZ, sZ) {
      const [, GZ, pZ, yZ, , rZ] = fZ;
      return aZ && QZ ? ZZ(`${hZ}teamWins`, {
        team: bZ(yZ) ? ZZ(JZ[yZ]) : yZ
      }) : aZ ? "" === rZ ? ZZ(`${hZ}matchOver`) : ZZ(`${hZ}playerWins`, {
        name: sZ(rZ)
      }) : "win" === GZ ? ZZ(`${hZ}victory`) : QZ || 0 === pZ ? ZZ(`${hZ}defeat`) : pZ <= tf.length ? ZZ(tf[pZ - 1]) : ZZ(`${hZ}placeNth`, {
        place: String(pZ)
      })
    }

    function Yf(ZZ, fZ, QZ, aZ, sZ) {
      switch (fZ) {
        case "timeUp":
          return ZZ(Pf[aZ]);
        case "target": {
          const fZ = Uf[aZ];
          return fZ && sZ > 0 ? ZZ(fZ, {
            target: String(sZ)
          }) : ZZ(`${hZ}reasonTarget`)
        }
        case "lastTeam":
          return ZZ(QZ ? `${hZ}reasonLastTeam` : `${hZ}reasonLastPlayer`)
      }
    }

    function Of(ZZ) {
      let {
        entry: fZ,
        place: QZ,
        mvp: aZ,
        tdm: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, vZ.J)(), pZ = (0, qZ.q)(), [yZ, rZ, NZ, gZ, KZ] = fZ, uZ = (0, qZ.l)();
      return (0, LZ.jsxs)(RZ.d, {
        level: 3,
        surface: "page",
        className: IZ()("ShootingPodiumCard", `Place${QZ+1}`, {
          Mvp: aZ,
          Mine: yZ === uZ,
          Team: sZ
        }),
        style: sZ ? nZ(NZ, "tdm") : void 0,
        children: [aZ && (0, LZ.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, LZ.jsx)(CZ.d, {
            name: "crown"
          })
        }), (0, LZ.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, LZ.jsx)(qZ.c, {
            playerId: yZ
          })
        }), (0, LZ.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [GZ(Hf[QZ]), aZ && ` \xb7 ${GZ(`${hZ}mvp`)}`]
        }), (0, LZ.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: pZ(rZ)
        }), (0, LZ.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: GZ(`${hZ}podiumStats`, {
            kills: String(gZ),
            score: String(KZ)
          })
        })]
      })
    }

    function Ff(ZZ) {
      var fZ, QZ;
      let {
        store: sZ,
        variation: GZ
      } = ZZ;
      const yZ = "lobby" !== (null !== (fZ = null === (QZ = (0, SZ.d)(sZ, "hud").wire) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : "lobby");
      return (0, bf.c)(yZ), (0, aZ.useEffect)((() => (0, pZ.H)((ZZ => (0, LZ.jsx)(Mf, {
        store: sZ,
        variation: GZ,
        state: ZZ
      })))), [sZ, GZ]), (0, LZ.jsx)(kf, {
        store: sZ
      })
    }

    function Tf(ZZ) {
      return (0, LZ.jsxs)(LZ.Fragment, {
        children: [(0, LZ.jsx)(nf, {
          ...ZZ
        }), (0, LZ.jsx)(Ff, {
          ...ZZ
        }), (0, LZ.jsx)(kZ, {
          ...ZZ
        })]
      })
    }
    const Rf = "CubeWarfareUi",
      mf = "CubeWarfareFfa",
      lf = function(ZZ, fZ, QZ, GZ) {
        let {
          localPlayerId: gZ
        } = GZ;
        const IZ = new iZ,
          CZ = "tdm" === QZ ? "tdm" : "ffa";
        let KZ = null,
          vZ = null,
          uZ = null;
        return {
          onCreate: ZZ => {
            document.body.classList.add(Rf), document.body.classList.toggle(mf, "ffa" === CZ), vZ = new rZ.d(ZZ, gZ), uZ = (0, NZ.d)(ZZ), KZ = (0, pZ.J)((0, aZ.createElement)(aZ.Fragment, null, (0, aZ.createElement)(yZ.d, {
              controller: vZ
            }), (0, aZ.createElement)(Tf, {
              store: IZ,
              votes: uZ,
              variation: CZ
            })), {
              content: (0, aZ.createElement)(XZ, {
                store: IZ,
                variation: CZ
              })
            })
          },
          onClose: () => {
            var ZZ, fZ, QZ;
            document.body.classList.remove(Rf, mf), null === (ZZ = KZ) || void 0 === ZZ || ZZ(), KZ = null, null === (fZ = vZ) || void 0 === fZ || fZ.dispose(), vZ = null, null === (QZ = uZ) || void 0 === QZ || QZ.dispose(), uZ = null
          },
          onAfterRender: (ZZ, fZ) => {
            var QZ;
            null === (QZ = vZ) || void 0 === QZ || QZ.frame(fZ.cameraHeading)
          },
          onReceivedMessageFromServer: (ZZ, fZ) => {
            if (IZ.zC(ZZ, fZ), ZZ === sZ) {
              var QZ;
              const ZZ = IZ.get("lobby").wire;
              null === (QZ = uZ) || void 0 === QZ || QZ.onCards("lobby" === ZZ[0] ? ZZ[9] : [])
            }
          }
        }
      }
  },
  66442: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ
    });
    var aZ = QZ(74),
      sZ = QZ(1395);
    const GZ = (0, aZ.memo)((function(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      return (0, sZ.jsxs)("div", {
        className: "DamageFeedback",
        ref: fZ.bindElement,
        children: [(0, sZ.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, sZ.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, sZ.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66438: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => NZ
    });
    var aZ = QZ(4588),
      sZ = QZ(23);
    const GZ = "DamageFeedbackArcsShown",
      pZ = "DamageFeedbackLowShown",
      yZ = .45,
      rZ = .2;
    class NZ {
      constructor(ZZ, fZ) {
        let {
          arcs: QZ = !0,
          edgeGlow: aZ = !0,
          lowHealthShade: GZ = !0,
          enabled: pZ = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ZZ, this.localPlayerId = fZ, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.lG = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ZZ => {
          var fZ, QZ;
          this.clearHits(), this.root = ZZ, this.lowLayer = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".DamageFeedbackLow")) && void 0 !== fZ ? fZ : null, this.arcLayer = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".DamageFeedbackArcs")) && void 0 !== QZ ? QZ : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: QZ,
          edgeGlow: aZ,
          lowHealthShade: GZ
        }, this.enabled = pZ, this.token = sZ.l.subscribe("damagedByOtherPlayer", (ZZ => {
          let {
            direction: fZ,
            TG: QZ
          } = ZZ;
          this.onHurt(fZ, QZ)
        })), this.syncHealth(), this.showBodyClasses()
      }
      yE(ZZ) {
        ZZ !== this.enabled && (this.enabled = ZZ, this.showBodyClasses(), ZZ || this.clearHits(), this.showRoot())
      }
      frame(ZZ) {
        this.syncHealth(), this.cameraHeading = ZZ;
        for (const fZ of this.arcs) this.drawArcAngle(fZ)
      }
      dispose() {
        sZ.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(GZ, pZ)
      }
      showBodyClasses() {
        document.body.classList.toggle(GZ, this.enabled && this.parts.arcs), document.body.classList.toggle(pZ, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ZZ;
        const fZ = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.watchingId) && void 0 !== ZZ ? ZZ : null;
        QZ !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = QZ);
        const sZ = (0, aZ.d)(fZ, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          GZ = (0, aZ.d)(fZ, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          pZ = (0, aZ.d)(fZ, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(sZ, this.readHealth) && Object.is(GZ, this.readShield) && Object.is(pZ, this.readMaxHealth)) return;
        if (this.readHealth = sZ, this.readShield = GZ, this.readMaxHealth = pZ, null === sZ || void 0 === sZ || !pZ) return this.lastHealthPool = null, this.maxHealth = null, this.lG = 1, this.dead = !1, void this.drawLow();
        const yZ = sZ + (null !== GZ && void 0 !== GZ ? GZ : 0);
        if (null !== this.lastHealthPool && yZ < this.lastHealthPool) {
          const ZZ = performance.now(),
            fZ = (this.lastHealthPool - yZ) / pZ;
          this.lastDrop = ZZ - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + fZ,
            at: this.lastDrop.at
          } : {
            frac: fZ,
            at: ZZ
          }
        }
        this.dead = sZ <= 0, this.dead && this.clearHits(), this.lastHealthPool = yZ, this.maxHealth = pZ, this.lG = sZ > 0 ? sZ / pZ : 1, this.drawLow()
      }
      onHurt(ZZ, fZ) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const QZ = Math.min(1, this.takeDamageFrac(fZ) / .3);
        null !== ZZ && this.parts.arcs && this.showArc(ZZ, QZ), this.parts.edgeGlow && this.flashEdge(null === ZZ ? null : ZZ - this.cameraHeading, .4 + .6 * QZ)
      }
      takeDamageFrac(ZZ) {
        if (void 0 !== ZZ && this.maxHealth) return ZZ / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: fZ
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, fZ
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ZZ = IZ((yZ - this.lG) / .25),
          fZ = IZ((rZ - this.lG) / .15000000000000002),
          QZ = this.lG < yZ;
        this.lowLayer.classList.toggle("Active", QZ), this.lowLayer.classList.toggle("Critical", this.lG < rZ), this.lowLayer.style.opacity = String(QZ ? .55 + .3 * ZZ + .15 * fZ : 0)
      }
      showArc(ZZ, fZ) {
        var QZ, aZ;
        if (!this.arcLayer) return;
        let sZ = this.arcs.find((fZ => gZ(fZ.direction, ZZ) < .6));
        if (!sZ) {
          const fZ = document.createElement("div");
          fZ.className = "DamageFeedbackArc", fZ.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(fZ), sZ = {
            element: fZ,
            direction: ZZ,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(sZ)
        }
        sZ.direction = ZZ, this.drawArcAngle(sZ);
        const GZ = sZ.fade ? Number(getComputedStyle(sZ.element).opacity) : 0;
        null === (QZ = sZ.fade) || void 0 === QZ || QZ.cancel(), null === (aZ = sZ.pop) || void 0 === aZ || aZ.cancel(), sZ.element.style.opacity = "1";
        const pZ = sZ.element.animate([{
          opacity: GZ
        }, {
          opacity: 1
        }], 144);
        sZ.fade = pZ, sZ.pop = sZ.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * fZ
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const yZ = sZ;
        pZ.onfinish = () => {
          if (yZ.fade !== pZ) return;
          const ZZ = yZ.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ZZ.startTime = pZ.startTime, yZ.fade = ZZ, ZZ.onfinish = () => {
            yZ.fade === ZZ && (yZ.element.remove(), CZ(this.arcs, yZ))
          }
        }
      }
      drawArcAngle(ZZ) {
        const fZ = ZZ.direction - this.cameraHeading;
        (null === ZZ.drawnAngle || Math.abs(fZ - ZZ.drawnAngle) > .005) && (ZZ.drawnAngle = fZ, ZZ.element.style.rotate = `${fZ}rad`)
      }
      flashEdge(ZZ, fZ) {
        var QZ, aZ, sZ;
        if (!this.root) return;
        let GZ = this.flashes.find((fZ => null === fZ.angle || null === ZZ ? fZ.angle === ZZ : gZ(fZ.angle, ZZ) < .5));
        if (!GZ) {
          const fZ = document.createElement("div");
          fZ.className = "DamageFeedbackFlash";
          const QZ = fZ.appendChild(document.createElement("div"));
          QZ.className = "DamageFeedbackFlashGlow", this.root.insertBefore(fZ, this.arcLayer), GZ = {
            element: fZ,
            glow: QZ,
            angle: ZZ,
            level: 0,
            animation: null
          }, this.flashes.push(GZ)
        }
        const pZ = null === (QZ = GZ.animation) || void 0 === QZ || null === (aZ = QZ.effect) || void 0 === aZ ? void 0 : aZ.getComputedTiming().progress,
          yZ = null === pZ || void 0 === pZ ? 0 : GZ.level * (1 - pZ);
        GZ.level = Math.min(1, Math.max(fZ, yZ + .6 * fZ)), GZ.angle = ZZ;
        const {
          x: rZ,
          y: NZ,
          rx: IZ,
          ry: KZ
        } = function(ZZ, fZ) {
          const QZ = window.innerWidth,
            aZ = window.innerHeight;
          if (null === ZZ) return {
            x: QZ / 2,
            y: aZ / 2,
            rx: 0,
            ry: 0
          };
          const sZ = Math.sin(ZZ),
            GZ = -Math.cos(ZZ),
            pZ = QZ / 2 / Math.max(1e-6, Math.abs(sZ)),
            yZ = aZ / 2 / Math.max(1e-6, Math.abs(GZ)),
            rZ = Math.min(pZ, yZ),
            NZ = Math.round(QZ / 2 + sZ * rZ),
            gZ = Math.round(aZ / 2 + GZ * rZ),
            IZ = aZ / 100 * (.85 + .25 * fZ),
            CZ = pZ <= yZ,
            KZ = Math.round((CZ ? 30 : 74) * IZ),
            vZ = Math.round((CZ ? 58 : 26) * IZ);
          return {
            x: NZ,
            y: gZ,
            rx: KZ,
            ry: vZ
          }
        }(ZZ, GZ.level), {
          style: vZ
        } = GZ.glow;
        GZ.glow.classList.toggle("Everywhere", null === ZZ), vZ.setProperty("--glowX", `${rZ}px`), vZ.setProperty("--glowY", `${NZ}px`), vZ.setProperty("--glowRx", `${IZ}px`), vZ.setProperty("--glowRy", `${KZ}px`), GZ.element.style.transformOrigin = `${rZ}px ${NZ}px`, null === (sZ = GZ.animation) || void 0 === sZ || sZ.cancel();
        const uZ = GZ.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: GZ.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * GZ.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * GZ.level
        });
        GZ.animation = uZ;
        const qZ = GZ;
        uZ.onfinish = () => {
          qZ.animation === uZ && (qZ.element.remove(), CZ(this.flashes, qZ))
        }
      }
      clearHits() {
        for (const aZ of this.arcs) {
          var ZZ, fZ;
          null === (ZZ = aZ.fade) || void 0 === ZZ || ZZ.cancel(), aZ.fade = null, null === (fZ = aZ.pop) || void 0 === fZ || fZ.cancel(), aZ.element.remove()
        }
        this.arcs.length = 0;
        for (const aZ of this.flashes) {
          var QZ;
          null === (QZ = aZ.animation) || void 0 === QZ || QZ.cancel(), aZ.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function gZ(ZZ, fZ) {
      return Math.abs(Math.atan2(Math.sin(ZZ - fZ), Math.cos(ZZ - fZ)))
    }

    function IZ(ZZ) {
      return Math.max(0, Math.min(1, ZZ))
    }

    function CZ(ZZ, fZ) {
      const QZ = ZZ.indexOf(fZ); - 1 !== QZ && ZZ.splice(QZ, 1)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);