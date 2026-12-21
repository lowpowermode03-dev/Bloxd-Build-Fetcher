export const id = 31;
export const ids = [31];
export const modules = {
  7961: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1897),
      lE = XE(2001),
      UE = XE(5207),
      DE = XE(848),
      qE = XE(5154),
      CE = XE(6553),
      IE = XE(1412);

    function cE(EE) {
      let {
        game: mE
      } = EE;
      const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uE = (0, qE.e)(mE, XE),
        cE = (0, UE.g)(uE),
        LE = void 0 !== cE.blurhash;
      return (0, IE.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
          loaderType: "Secondary"
        }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
          className: OE()("SchematicImage", CE.k, {
            SchematicImageFadeIn: cE.fadeIn && !LE
          }),
          style: (0, CE.g)(cE),
          children: (0, IE.jsx)(CE.d, {
            image: cE
          })
        }), cE.failed && (0, IE.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IE.jsx)(pE.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  65077: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => km
    });
    var uE = XE(86);
    const OE = "shootingLobby",
      pE = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var lE = XE(4274),
      UE = XE(64849),
      DE = XE(64840),
      qE = XE(64473),
      CE = XE(1392),
      IE = XE.n(CE),
      cE = XE(1897),
      LE = XE(41962),
      ME = XE(1530),
      eE = XE(64479),
      AE = XE(64488),
      PE = XE(460);
    const oE = "shootingOverlays:";

    function JE(EE, mE) {
      var XE;
      return "tdm" === mE && HE(EE) ? pE[EE] : null !== (XE = (0, PE.$)(EE)) && void 0 !== XE ? XE : "#ffffff"
    }

    function TE(EE, mE) {
      return {
        "--team": JE(EE, mE)
      }
    }
    const yE = {
        Red: `${oE}teamRed`,
        Blue: `${oE}teamBlue`
      },
      bE = {
        diamonds: `${oE}mutation_diamonds`,
        explosives: `${oE}mutation_explosives`,
        gungame: `${oE}mutation_gungame`
      };

    function HE(EE) {
      return Object.hasOwn(pE, EE)
    }
    const hE = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function jE(EE) {
      return hE[EE]
    }
    var zE = XE(64497),
      QE = XE(1412);
    const SE = ["Red", "Blue"],
      iE = {
        streak: `${oE}scoreIs_streak`,
        diamonds: `${oE}scoreIs_diamonds`,
        kills: `${oE}scoreIs_kills`
      };

    function sE(EE) {
      var mE;
      let {
        store: XE,
        variation: uE
      } = EE;
      const {
        t: OE
      } = (0, ME.F)(), pE = (0, zE.f)(XE, "leaderboard"), lE = (0, zE.f)(XE, "hud"), [, UE = "lobby", , DE = "normal", , , qE = "", , , CE = null] = null !== (mE = lE.wire) && void 0 !== mE ? mE : [], PE = (0, LE.f)("match" === UE ? lE.endsAt : 0), JE = (0, AE.i)(), TE = "tdm" === uE, HE = "normal" === DE ? null : bE[DE], hE = "Blue" === qE ? [...SE].reverse() : SE, sE = EE => "tdm" !== (null === CE || void 0 === CE ? void 0 : CE[0]) ? 0 : "Red" === EE ? CE[1] : CE[2];
      return (0, QE.jsxs)(eE.g, {
        titleId: "shootingBoardTitle",
        title: OE(TE ? `${oE}teamDeathmatch` : `${oE}freeForAll`),
        className: IE()({
          ShootingBoardFfa: !TE
        }),
        meta: (0, QE.jsxs)(QE.Fragment, {
          children: [HE && (0, QE.jsx)("span", {
            children: OE(HE)
          }), "match" === UE && (0, QE.jsxs)("span", {
            children: [(0, QE.jsx)(cE.d, {
              name: "stopwatch"
            }), " ", (0, LE.c)(PE)]
          })]
        }),
        footer: (0, QE.jsxs)(QE.Fragment, {
          children: [(0, QE.jsx)("span", {
            children: OE(iE[jE(DE)])
          }), (0, QE.jsx)("span", {
            children: OE(`${oE}kdLegend`)
          })]
        }),
        children: [TE && hE.map((EE => (0, QE.jsx)(RE, {
          title: OE(yE[EE]),
          team: {
            id: EE,
            score: sE(EE),
            mine: EE === qE
          },
          rows: pE.filter((mE => mE[2] === EE)),
          localId: JE
        }, EE))), !TE && (0, QE.jsx)(RE, {
          title: OE(`${oE}players`),
          team: null,
          rows: pE,
          localId: JE
        })]
      })
    }

    function RE(EE) {
      let {
        title: mE,
        team: XE,
        rows: uE,
        localId: OE
      } = EE;
      const {
        t: pE
      } = (0, ME.F)(), lE = (0, AE.l)(), UE = [{
        key: "name",
        header: (0, QE.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, QE.jsxs)("span", {
            children: [mE, (null === XE || void 0 === XE ? void 0 : XE.mine) && (0, QE.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", pE(`${oE}you`)]
            })]
          }), XE && (0, QE.jsx)("b", {
            children: XE.score
          })]
        })
      }, {
        key: "kills",
        header: (0, QE.jsx)("abbr", {
          title: pE(`${oE}kills`),
          children: pE(`${oE}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, QE.jsx)("abbr", {
          title: pE(`${oE}deaths`),
          children: pE(`${oE}deathsShort`)
        })
      }, {
        key: "score",
        header: pE(`${oE}score`)
      }];
      return (0, QE.jsx)(eE.e, {
        columns: UE,
        teamStyle: XE ? TE(XE.id, "tdm") : void 0,
        rows: uE,
        getRowKey: EE => EE[0],
        renderRow: (EE, mE) => {
          const [uE, pE, UE, DE, qE, CE, cE] = EE, LE = mE + 1;
          return (0, QE.jsx)(eE.c, {
            playerId: uE,
            name: lE(pE),
            mine: uE === OE,
            dead: !cE,
            style: XE ? void 0 : TE(UE, "ffa"),
            lead: !XE && (0, QE.jsx)("span", {
              className: IE()("ShootingBoardPlace", `Place${LE}`),
              children: LE
            }),
            values: [DE, qE, CE]
          })
        }
      })
    }
    var BE = XE(64500);

    function fE(EE) {
      return `shooting:${EE}`
    }
    class KE extends zE.d {
      constructor() {
        super(fE, {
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
      RI(EE, mE) {
        switch (EE) {
          case "shootingHud":
            return this.receiveHud(mE), !0;
          case OE: {
            const EE = mE;
            return this.set("lobby", {
              wire: EE,
              startsAt: "lobby" === EE[0] ? (0, BE.b)(EE[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const EE = mE;
            return this.set("roundEnd", {
              wire: EE,
              lobbyAt: "roundEnd" === EE[0] ? performance.now() + EE[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", mE), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(mE)]), !0;
          case "shootingEvent":
            return this.receiveEvent(mE), !0;
          default:
            return !1
        }
      }
      receiveHud(EE) {
        var mE;
        const XE = this.get("hud"),
          uE = (null === (mE = XE.wire) || void 0 === mE ? void 0 : mE[1]) === EE[1];
        XE.wire && !uE && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: EE,
          endsAt: (0, BE.b)(EE[4], uE ? XE.endsAt : 0),
          spawnProtectionEndsAt: 0 === EE[13] ? 0 : (0, BE.b)(EE[13], XE.spawnProtectionEndsAt)
        })
      }
      receiveEvent(EE) {
        switch (EE[0]) {
          case "kill":
            this.set("kill", this.entry(EE));
            break;
          case "tier":
            this.set("tier", this.entry(EE));
            break;
          case "death":
            this.set("death", this.entry(EE))
        }
      }
    }
    var gE = XE(64507),
      WE = XE(64512),
      xE = XE(64527);

    function NE(EE) {
      var mE;
      let {
        store: XE,
        votes: uE,
        variation: OE
      } = EE;
      const {
        t: pE
      } = (0, ME.F)(), lE = (0, zE.f)(XE, "lobby");
      if ("lobby" !== lE.wire[0]) return null;
      const UE = lE.wire;
      return (0, QE.jsx)(gE.e, {
        status: (0, QE.jsx)(FE, {
          wire: UE,
          startsAt: lE.startsAt,
          variation: OE
        }),
        cards: UE[9].length > 0 && (0, QE.jsx)(xE.b, {
          maps: UE[9],
          myVoteWeight: null !== (mE = UE[10]) && void 0 !== mE ? mE : 1,
          mapAdd: UE[11],
          votes: uE,
          imageDir: "shooting",
          mutationLabel: EE => "normal" === EE ? null : pE(bE[EE])
        })
      })
    }
    const FE = (0, uE.memo)((function(EE) {
      let {
        wire: mE,
        startsAt: XE,
        variation: uE
      } = EE;
      const {
        t: OE
      } = (0, ME.F)(), [, pE, , lE, UE, DE, qE, CE, IE] = mE;
      return (0, QE.jsxs)(WE.e, {
        waiting: "waiting" === pE,
        startsAt: XE,
        children: ["tdm" === uE && (0, QE.jsxs)(QE.Fragment, {
          children: [(0, QE.jsx)(WE.b, {
            label: OE(yE.Blue),
            count: qE,
            cap: CE,
            mine: "Blue" === IE,
            style: TE("Blue", "tdm")
          }), (0, QE.jsx)(WE.i, {
            onPad: "" !== IE
          }), (0, QE.jsx)(WE.b, {
            label: OE(yE.Red),
            count: DE,
            cap: CE,
            mine: "Red" === IE,
            style: TE("Red", "tdm")
          })]
        }), "ffa" === uE && (0, QE.jsx)(WE.d, {
          count: lE,
          max: UE
        })]
      })
    }));
    var wE = XE(25),
      GE = XE(1979),
      vE = XE(41747),
      nE = XE(12805),
      VE = XE(2778),
      YE = XE(1607),
      kE = XE(64530);
    const rE = (0, uE.memo)((function(EE) {
      let {
        wire: mE,
        endsAt: XE,
        leaderboard: OE
      } = EE;
      const {
        t: pE
      } = (0, ME.F)(), {
        isTouchScreen: lE
      } = (0, wE.m)(["isTouchScreen"]), [UE, DE] = (0, uE.useState)(null), [qE, CE] = (0, uE.useState)(null), {
        top: IE
      } = (0, nE.M)(qE, UE, lE);
      (0, kE.e)(UE, IE);
      const [, , cE, LE, , eE, AE, PE, oE, JE, TE] = mE, yE = eE > 0 ? pE("cubeWarfareHud:firstTo", {
        target: eE
      }) : pE("cubeWarfareHud:timeLeft");
      return (0, QE.jsxs)("div", {
        ref: DE,
        className: "CubeWarfareScoreBarContainer",
        style: null === IE ? void 0 : {
          top: IE
        },
        children: [(0, QE.jsxs)("div", {
          ref: CE,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === JE[0] && (0, QE.jsx)(aE, {
            myTeam: AE,
            redScore: JE[1],
            blueScore: JE[2],
            leaderboard: OE,
            target: "diamonds" === LE ? eE : 0,
            clock: (0, QE.jsx)(dE, {
              endsAt: XE,
              label: yE
            })
          }), "ffa" === JE[0] && (0, QE.jsx)(tE, {
            myTeam: AE,
            myScore: oE,
            myRank: JE[1],
            playerCount: JE[2],
            leader: JE[3],
            second: JE[4],
            spectating: PE,
            target: eE,
            clock: (0, QE.jsx)(dE, {
              endsAt: XE,
              label: yE
            })
          })]
        }), null !== TE && (0, QE.jsxs)(ZE, {
          children: [(0, QE.jsx)("span", {
            children: pE("cubeWarfareHud:gungameKills", {
              kills: TE[0],
              target: eE
            })
          }), "" !== TE[2] && (0, QE.jsxs)(QE.Fragment, {
            children: [(0, QE.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, QE.jsx)("span", {
              children: pE("cubeWarfareHud:nextWeapon")
            }), (0, QE.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, QE.jsx)(VE.e, {
                itemName: TE[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === TE && "diamonds" === LE && (0, QE.jsxs)(ZE, {
          children: [(0, QE.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, QE.jsx)(VE.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, QE.jsx)("span", {
            children: pE("cubeWarfareHud:collectDiamonds")
          })]
        }), null === TE && "diamonds" !== LE && "tdm" === cE && !PE && (0, QE.jsxs)(ZE, {
          children: [(0, QE.jsx)("span", {
            children: pE("cubeWarfareHud:yourScore")
          }), (0, QE.jsx)("b", {
            children: oE
          })]
        })]
      })
    }));

    function ZE(EE) {
      let {
        children: mE
      } = EE;
      return (0, QE.jsx)(YE.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: mE
      })
    }

    function dE(EE) {
      let {
        endsAt: mE,
        label: XE
      } = EE;
      const uE = (0, LE.f)(mE);
      return (0, QE.jsxs)(YE.e, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, QE.jsx)("div", {
          className: IE()("CubeWarfareClockTime", {
            Urgent: uE < 60
          }),
          children: (0, LE.c)(uE)
        }), (0, QE.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: XE
        })]
      })
    }

    function aE(EE) {
      const {
        t: mE
      } = (0, ME.F)(), XE = mE => EE.leaderboard.filter((EE => EE[2] === mE)), uE = {
        team: "Red",
        name: mE(yE.Red),
        score: EE.redScore,
        members: XE("Red")
      }, OE = {
        team: "Blue",
        name: mE(yE.Blue),
        score: EE.blueScore,
        members: XE("Blue")
      }, [pE, lE] = "Blue" === EE.myTeam ? [OE, uE] : [uE, OE], UE = (XE, uE) => (0, QE.jsxs)(YE.e, {
        level: 3,
        surface: "hud",
        className: IE()("CubeWarfareSide", uE, `Team-${XE.team}`, {
          Mine: XE.team === EE.myTeam
        }),
        style: TE(XE.team, "tdm"),
        children: [XE.team === EE.myTeam && (0, QE.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: mE("shootingOverlays:you")
        }), (0, QE.jsx)("div", {
          className: "CubeWarfareHeads",
          children: XE.members.map((EE => {
            let [mE, , , , , , XE] = EE;
            return (0, QE.jsx)("span", {
              className: IE()("CubeWarfareHead", {
                Dead: !XE
              }),
              children: (0, QE.jsx)(AE.e, {
                playerId: mE
              })
            }, mE)
          }))
        }), (0, QE.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, QE.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, QE.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: XE.name
            })
          }), (0, QE.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: XE.score
          })]
        }), (0, QE.jsx)(Em, {
          score: XE.score,
          target: EE.target
        })]
      });
      return (0, QE.jsxs)(QE.Fragment, {
        children: [UE(pE, "Left"), EE.clock, UE(lE, "Right")]
      })
    }

    function tE(EE) {
      var mE;
      const {
        t: XE
      } = (0, ME.F)(), uE = (0, AE.l)(), OE = null !== (mE = EE.second) && void 0 !== mE ? mE : EE.spectating || EE.playerCount > 1 ? EE.leader : null;
      return (0, QE.jsxs)(QE.Fragment, {
        children: [!EE.spectating && (0, QE.jsxs)(YE.e, {
          level: 3,
          surface: "hud",
          className: IE()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, PE.$)(EE.myTeam)
          },
          children: [(0, QE.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: XE("shootingOverlays:you")
          }), (0, QE.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, QE.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, QE.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: XE("cubeWarfareHud:rank", {
                  rank: EE.myRank
                })
              })
            }), (0, QE.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: EE.myScore
            })]
          }), (0, QE.jsx)(Em, {
            score: EE.myScore,
            target: EE.target
          })]
        }), EE.clock, null !== OE && (0, QE.jsxs)(YE.e, {
          level: 3,
          surface: "hud",
          className: IE()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, QE.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, QE.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, QE.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== EE.second ? XE("cubeWarfareHud:second") : XE("cubeWarfareHud:leader")
              }), (0, QE.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: uE(OE[1])
              })]
            }), (0, QE.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: OE[2]
            })]
          }), (0, QE.jsx)(Em, {
            score: OE[2],
            target: EE.target
          })]
        })]
      })
    }

    function Em(EE) {
      let {
        score: mE,
        target: XE
      } = EE;
      return (0, QE.jsx)("div", {
        className: IE()("CubeWarfareStrip", {
          Progress: XE > 0
        }),
        children: XE > 0 && (0, QE.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,mE/XE)})`
          }
        })
      })
    }
    var mm = XE(41932);
    const Xm = (0, uE.memo)((function(EE) {
      let {
        wire: mE
      } = EE;
      const {
        isTouchScreen: XE
      } = (0, wE.m)(["isTouchScreen"]);
      return XE ? (0, QE.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, QE.jsx)(um, {
          wire: mE,
          touch: !0
        })
      }) : (0, QE.jsx)(mm.g, {
        placement: "bottomLeft",
        children: (0, QE.jsx)(um, {
          wire: mE
        })
      })
    }));

    function um(EE) {
      let {
        wire: mE,
        touch: XE = !1
      } = EE;
      const {
        t: uE
      } = (0, ME.F)(), OE = mE[11], pE = mE[12], lE = pE.findIndex((EE => {
        let [, mE] = EE;
        return OE < mE
      }));
      return (0, QE.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, QE.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, QE.jsx)(cE.d, {
            name: "crosshairs"
          }), OE]
        }), pE.map(((EE, mE) => {
          let [UE, DE, qE, CE, LE] = EE;
          const ME = OE >= DE,
            eE = 0 === mE ? 0 : pE[mE - 1][1],
            AE = ME ? 1 : mE === lE ? Math.max(0, (OE - eE) / (DE - eE)) : 0;
          return (0, QE.jsxs)("div", {
            className: IE()("CubeWarfarePerk", {
              Active: LE,
              Reached: ME,
              Next: mE === lE
            }),
            children: [(0, QE.jsxs)(YE.e, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!ME && (0, QE.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${AE})`
                }
              }), (0, QE.jsx)(cE.d, {
                name: CE || "lock"
              })]
            }), (0, QE.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, QE.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: qE || uE("cubeWarfareHud:tier", {
                  tier: UE
                })
              }), (0, QE.jsxs)("small", {
                children: [ME && uE(LE ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !ME && !XE && uE("cubeWarfareHud:toGo", {
                  count: DE - OE
                }), !ME && XE && (0, QE.jsxs)(QE.Fragment, {
                  children: [(0, QE.jsx)(cE.d, {
                    name: "crosshairs"
                  }), " ", DE]
                })]
              })]
            })]
          }, UE)
        }))]
      })
    }
    var Om = XE(64545);
    const pm = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function lm(EE) {
      let {
        store: mE
      } = EE;
      const XE = Cm((0, zE.f)(mE, "kill"), 2500),
        uE = (0, AE.l)();
      return XE ? (0, QE.jsx)(Dm, {
        victimName: uE(XE.wire[2]),
        headshot: XE.wire[4],
        killsThisLife: XE.wire[5],
        gold: XE.wire[6]
      }, XE.seq) : null
    }

    function Um(EE) {
      let {
        store: mE
      } = EE;
      const XE = Cm((0, zE.f)(mE, "tier"), 3500);
      return XE ? (0, QE.jsx)(qm, {
        tier: XE.wire[1],
        perk: XE.wire[2],
        icon: XE.wire[3]
      }, XE.seq) : null
    }

    function Dm(EE) {
      let {
        victimName: mE,
        headshot: XE,
        killsThisLife: uE,
        gold: OE
      } = EE;
      const {
        t: pE
      } = (0, ME.F)(), lE = pm[Math.min(uE, pm.length - 1)];
      return (0, QE.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [lE && (0, QE.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: pE(lE)
        }), (0, QE.jsxs)(YE.e, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, QE.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: pE("cubeWarfareHud:eliminated")
          }), (0, QE.jsx)("span", {
            className: "CubeWarfareKillName",
            children: mE
          })]
        }), (0, QE.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [OE > 0 && (0, QE.jsxs)(YE.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${OE}`, (0, QE.jsx)(cE.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), XE && (0, QE.jsxs)(YE.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, QE.jsx)(cE.d, {
              name: "crosshairs"
            }), pE("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function qm(EE) {
      let {
        tier: mE,
        perk: XE,
        icon: uE
      } = EE;
      const {
        t: OE
      } = (0, ME.F)();
      return (0, QE.jsxs)(YE.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, QE.jsx)(YE.e, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, QE.jsx)(cE.d, {
            name: uE || "crosshairs"
          })
        }), (0, QE.jsxs)("div", {
          children: [(0, QE.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: OE("cubeWarfareHud:tierReached", {
              tier: mE
            })
          }), (0, QE.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: XE ? OE("cubeWarfareHud:perkActive", {
              perk: XE
            }) : OE("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Cm(EE, mE) {
      return (0, Om.e)(EE ? EE.at + mE : 0), EE && performance.now() - EE.at < mE ? EE : null
    }
    var Im = XE(4247);

    function cm() {
      var EE, mE;
      const XE = null === (EE = (0, Im.l)("currencyAmounts")) || void 0 === EE || null === (mE = EE.gold) || void 0 === mE ? void 0 : mE.amount,
        [OE, pE] = (0, uE.useState)(0),
        lE = (0, uE.useRef)(XE);
      return (0, uE.useEffect)((() => {
        void 0 !== XE && void 0 !== lE.current && XE > lE.current && pE((EE => EE + 1)), lE.current = XE
      }), [XE]), void 0 === XE ? null : (0, QE.jsx)(mm.g, {
        placement: "statBars",
        children: (0, QE.jsxs)(YE.e, {
          level: 3,
          surface: "hud",
          className: IE()("CubeWarfareWallet SmallTextBold", {
            Bump: OE > 0
          }),
          children: [(0, QE.jsx)(cE.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), XE]
        }, OE)
      })
    }

    function Lm(EE) {
      let {
        endsAt: mE
      } = EE;
      return 0 === mE ? null : (0, QE.jsx)(em, {
        endsAt: mE
      }, mE)
    }

    function Mm(EE) {
      let {
        endsAt: mE
      } = EE;
      return (0, Om.e)(mE), mE <= performance.now() ? null : (0, QE.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function em(EE) {
      let {
        endsAt: mE
      } = EE;
      const {
        t: XE
      } = (0, ME.F)(), [OE] = (0, uE.useState)((() => Math.max(0, mE - performance.now())));
      return (0, Om.e)(mE), mE <= performance.now() ? null : (0, QE.jsxs)(YE.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, QE.jsx)(cE.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, QE.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [XE("cubeWarfareHud:spawnProtected"), (0, QE.jsx)("small", {
            children: XE("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, QE.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${OE}ms`
          }
        })]
      })
    }
    var Am = XE(64539),
      Pm = XE(2603);
    const om = EE => {
      var mE;
      const XE = null === (mE = EE.attributes.customAttributes) || void 0 === mE ? void 0 : mE.shotsLeft;
      return "number" === typeof XE && EE.clipSize ? (0, QE.jsx)(Jm, {
        item: EE,
        shotsLeft: XE,
        clipSize: EE.clipSize
      }) : null
    };

    function Jm(EE) {
      let {
        item: mE,
        shotsLeft: XE,
        clipSize: OE
      } = EE;
      const {
        t: pE
      } = (0, ME.F)(), lE = function(EE, mE, XE) {
        const [OE, pE] = (0, uE.useState)(null), lE = (0, uE.useRef)(EE), UE = (0, uE.useRef)(0);
        return (0, GE.c)("middleScreenBarInitiate", (EE => {
          let {
            duration: XE
          } = EE;
          XE >= 400 && lE.current < mE && pE({
            key: ++UE.current,
            ms: XE
          })
        })), (0, GE.c)("middleScreenBarRemove", (() => {
          pE(null)
        })), (0, uE.useEffect)((() => {
          const mE = EE > lE.current;
          lE.current = EE, mE && pE(null)
        }), [EE]), (0, uE.useEffect)((() => {
          pE(null)
        }), [XE]), (0, uE.useEffect)((() => {
          if (!OE) return;
          const EE = window.setTimeout((() => {
            pE(null)
          }), OE.ms);
          return () => {
            window.clearTimeout(EE)
          }
        }), [OE]), OE
      }(XE, OE, mE.instance), UE = XE <= Math.ceil(.25 * OE);
      return (0, QE.jsx)(mm.g, {
        placement: "statBars",
        children: (0, QE.jsxs)(YE.e, {
          level: 3,
          surface: "hud",
          className: IE()("CubeWarfareAmmo", {
            Low: UE,
            Reloading: null !== lE
          }),
          children: [null === lE && (0, QE.jsxs)(QE.Fragment, {
            children: [(0, QE.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: XE
            }), (0, QE.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${OE}`
            })]
          }), null !== lE && (0, QE.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [pE("cubeWarfareHud:reloading"), (0, QE.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${lE.ms}ms`
              }
            }, lE.key)]
          }), (0, QE.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, QE.jsx)(VE.e, {
              itemName: mE.name,
              amount: 0,
              gunTransform: "none"
            })
          }), UE && null === lE && (0, QE.jsx)(Pm.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Tm(EE) {
      let {
        store: mE
      } = EE;
      const XE = (0, zE.f)(mE, "hud"),
        OE = (0, zE.f)(mE, "leaderboard"),
        pE = (0, AE.k)();
      ! function(EE) {
        (0, uE.useEffect)((() => {
          const mE = (0, vE.v)({
              headshot: (mE, XE) => {
                var uE;
                const OE = performance.now(),
                  pE = EE.get("killfeed").findLast((EE => {
                    let {
                      at: uE,
                      wire: pE
                    } = EE;
                    return pE[0] === mE && pE[1] === XE && OE - uE < 3e3
                  }));
                return null !== (uE = null === pE || void 0 === pE ? void 0 : pE.wire[3]) && void 0 !== uE && uE
              },
              streakLabel: EE => `\xd7${EE}`
            }),
            XE = (0, vE.r)(om);
          return () => {
            mE(), XE()
          }
        }), [EE])
      }(mE);
      const lE = XE.wire;
      if (!lE || "match" !== lE[1] || pE) return null;
      const UE = !lE[7];
      return (0, QE.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, QE.jsx)(rE, {
          wire: lE,
          endsAt: XE.endsAt,
          leaderboard: OE
        }), UE && (0, QE.jsxs)(QE.Fragment, {
          children: [(0, QE.jsx)(Xm, {
            wire: lE
          }), (0, QE.jsx)(ym, {
            store: mE,
            protectionEndsAt: XE.spawnProtectionEndsAt
          }), (0, QE.jsx)(cm, {}), (0, QE.jsx)(Mm, {
            endsAt: XE.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function ym(EE) {
      let {
        store: mE,
        protectionEndsAt: XE
      } = EE;
      const {
        isTouchScreen: uE
      } = (0, wE.m)(["isTouchScreen"]), OE = (0, GE.f)("aimingOverlay", "none"), pE = (0, QE.jsx)(Lm, {
        endsAt: XE
      }), lE = (0, QE.jsx)(Um, {
        store: mE
      }), UE = (0, QE.jsx)(lm, {
        store: mE
      });
      if (!uE) return (0, QE.jsxs)(Am.b, {
        place: "OverHotbar",
        children: [pE, lE, UE]
      });
      const DE = "sniper" === OE;
      return (0, QE.jsxs)(QE.Fragment, {
        children: [(0, QE.jsxs)(Am.b, {
          place: "AboveCrosshair",
          hidden: DE,
          children: [pE, UE]
        }), (0, QE.jsx)(Am.b, {
          place: "BelowCrosshair",
          hidden: DE,
          children: lE
        })]
      })
    }
    var bm = XE(64552),
      Hm = XE(452),
      hm = XE(1394),
      jm = XE(1991),
      zm = XE(64561),
      Qm = XE(64547);

    function Sm(EE) {
      var mE;
      let {
        store: XE,
        variation: uE,
        state: OE
      } = EE;
      const {
        t: pE
      } = (0, ME.F)(), lE = (0, zE.f)(XE, "death"), UE = (0, zE.f)(XE, "leaderboard"), DE = (0, AE.l)(), qE = (0, Qm.f)(lE, OE.alive), [, CE, IE, LE, eE, PE, TE, yE, bE] = null !== qE && void 0 !== qE ? qE : [], HE = "player" === CE && "" !== IE, hE = null === (mE = UE.find((EE => EE[0] === IE))) || void 0 === mE ? void 0 : mE[2];
      return (0, QE.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": HE && hE ? JE(hE, uE) : void 0
        },
        children: [(0, QE.jsx)(zm.b, {
          killerId: HE && null !== IE && void 0 !== IE ? IE : null,
          eyebrow: HE && pE(`${oE}killedBy`),
          title: HE ? DE(null !== LE && void 0 !== LE ? LE : "") : pE(im(CE)),
          detail: eE && (0, QE.jsxs)(QE.Fragment, {
            children: [(0, QE.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, QE.jsx)(VE.e, {
                itemName: eE,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, QE.jsx)("span", {
              children: eE
            }), PE && (0, QE.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, QE.jsx)(cE.d, {
                name: "crosshairs"
              }), " ", pE(`${oE}headshot`)]
            })]
          }),
          state: OE
        }), qE && (0, QE.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, QE.jsx)(AE.h, {
            surface: "card",
            value: String(TE),
            label: pE(`${oE}killsThisLife`)
          }), (0, QE.jsx)(AE.h, {
            surface: "card",
            icon: (0, QE.jsx)(cE.d, {
              name: "crosshairs"
            }),
            value: String(yE),
            label: pE(`${oE}streakPoints`)
          }), (0, QE.jsx)(AE.h, {
            surface: "card",
            icon: (0, QE.jsx)(cE.d, {
              name: "coins"
            }),
            value: `+${bE}`,
            label: pE(`${oE}goldEarned`),
            gold: !0
          })]
        }), (0, QE.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, QE.jsx)(jm.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              hm.f.openPage(Hm.o.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, QE.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [pE(`${oE}changeLoadout`), (0, QE.jsx)(Pm.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, QE.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: OE.status
          })]
        })]
      })
    }

    function im(EE) {
      switch (EE) {
        case "self":
          return `${oE}diedSelf`;
        case "void":
          return `${oE}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var sm = XE(2682);
    const Rm = [1, 0, 2],
      Bm = [`${oE}place1`, `${oE}place2`, `${oE}place3`],
      fm = [`${oE}place1Short`, `${oE}place2Short`, `${oE}place3Short`],
      Km = {
        streak: `${oE}reasonTimeUp_streak`,
        diamonds: `${oE}reasonTimeUp_diamonds`,
        kills: `${oE}reasonTimeUp_kills`
      },
      gm = {
        streak: null,
        diamonds: `${oE}reasonTarget_diamonds`,
        kills: `${oE}reasonTarget_kills`
      };

    function Wm(EE) {
      let {
        store: mE
      } = EE;
      const XE = (0, zE.f)(mE, "roundEnd"),
        uE = (0, zE.f)(mE, "hud").wire,
        OE = (0, sm.k)("localPlayerAlive"),
        pE = (0, LE.f)(XE.lobbyAt),
        lE = (0, AE.k)();
      return "roundEnd" !== XE.wire[0] || !uE || !OE || pE <= 0 || lE ? null : (0, QE.jsx)(xm, {
        wire: XE.wire,
        hud: uE,
        lobbyAt: XE.lobbyAt,
        secondsLeft: pE
      }, XE.lobbyAt)
    }
    const xm = (0, uE.memo)((function(EE) {
      let {
        wire: mE,
        hud: XE,
        lobbyAt: OE,
        secondsLeft: pE
      } = EE;
      const {
        t: lE
      } = (0, ME.F)(), [UE] = (0, uE.useState)((() => Math.max(0, OE - performance.now()))), DE = (0, AE.l)(), [, qE, CE, LE, , eE, PE, JE, bE, HE, , hE, zE, SE, iE, sE, RE, BE] = mE, [, , fE, KE, , gE, WE, xE] = XE, NE = "tdm" === fE, FE = EE => EE === WE ? lE(`${oE}teamYours`, {
        team: lE(yE[EE])
      }) : lE(yE[EE]);
      return (0, QE.jsxs)("div", {
        className: IE()("ShootingResults", "win" === qE ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${BE}ms`,
          "--lobbyElapsedMs": `${Math.max(0,BE-UE)}ms`
        },
        children: [(0, QE.jsx)(AE.f, {
          children: Nm(lE, mE, NE, xE, DE)
        }), (0, QE.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [NE && (0, QE.jsxs)(QE.Fragment, {
            children: [(0, QE.jsx)("span", {
              className: "ShootingResultsTeam",
              children: FE("Red")
            }), (0, QE.jsx)("b", {
              style: TE("Red", "tdm"),
              children: JE
            }), (0, QE.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, QE.jsx)("b", {
              style: TE("Blue", "tdm"),
              children: bE
            }), (0, QE.jsx)("span", {
              className: "ShootingResultsTeam",
              children: FE("Blue")
            })]
          }), !NE && ("win" === qE || "" !== eE) && (0, QE.jsxs)(QE.Fragment, {
            children: [(0, QE.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === qE ? lE(`${oE}youWonWith`) : lE(`${oE}playerWonWith`, {
                name: DE(eE)
              })
            }), (0, QE.jsx)("b", {
              style: TE(LE, "ffa"),
              children: HE
            })]
          })]
        }), (0, QE.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Fm(lE, PE, NE, jE(KE), gE)
        }), hE.length > 0 && (0, QE.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Rm.filter((EE => EE < hE.length)).map((EE => (0, QE.jsx)(wm, {
            entry: hE[EE],
            place: EE,
            mvp: hE[EE][0] === zE,
            tdm: NE
          }, EE)))
        }), !xE && (0, QE.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, QE.jsx)(AE.h, {
            surface: "hud",
            value: String(SE),
            label: lE(`${oE}kills`)
          }), (0, QE.jsx)(AE.h, {
            surface: "hud",
            value: String(iE),
            label: lE(`${oE}deaths`)
          }), (0, QE.jsx)(AE.h, {
            surface: "hud",
            icon: (0, QE.jsx)(cE.d, {
              name: "crosshairs"
            }),
            value: String(sE),
            label: lE(`${oE}bestStreak`)
          }), (0, QE.jsx)(AE.h, {
            surface: "hud",
            icon: (0, QE.jsx)(cE.d, {
              name: "coins"
            }),
            value: `+${RE}`,
            label: lE(`${oE}goldEarned`),
            gold: !0
          })]
        }), (0, QE.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, QE.jsx)("span", {
            children: lE(`${oE}backToLobby`, {
              seconds: String(pE)
            })
          }), (0, QE.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, QE.jsx)("i", {})
          })]
        })]
      })
    }));

    function Nm(EE, mE, XE, uE, OE) {
      const [, pE, lE, UE, , DE] = mE;
      return uE && XE ? EE(`${oE}teamWins`, {
        team: HE(UE) ? EE(yE[UE]) : UE
      }) : uE ? "" === DE ? EE(`${oE}matchOver`) : EE(`${oE}playerWins`, {
        name: OE(DE)
      }) : "win" === pE ? EE(`${oE}victory`) : XE || 0 === lE ? EE(`${oE}defeat`) : lE <= Bm.length ? EE(Bm[lE - 1]) : EE(`${oE}placeNth`, {
        place: String(lE)
      })
    }

    function Fm(EE, mE, XE, uE, OE) {
      switch (mE) {
        case "timeUp":
          return EE(Km[uE]);
        case "target": {
          const mE = gm[uE];
          return mE && OE > 0 ? EE(mE, {
            target: String(OE)
          }) : EE(`${oE}reasonTarget`)
        }
        case "lastTeam":
          return EE(XE ? `${oE}reasonLastTeam` : `${oE}reasonLastPlayer`)
      }
    }

    function wm(EE) {
      let {
        entry: mE,
        place: XE,
        mvp: uE,
        tdm: OE
      } = EE;
      const {
        t: pE
      } = (0, ME.F)(), lE = (0, AE.l)(), [UE, DE, qE, CE, LE] = mE, eE = (0, AE.i)();
      return (0, QE.jsxs)(YE.e, {
        level: 3,
        surface: "page",
        className: IE()("ShootingPodiumCard", `Place${XE+1}`, {
          Mvp: uE,
          Mine: UE === eE,
          Team: OE
        }),
        style: OE ? TE(qE, "tdm") : void 0,
        children: [uE && (0, QE.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, QE.jsx)(cE.d, {
            name: "crown"
          })
        }), (0, QE.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, QE.jsx)(AE.e, {
            playerId: UE
          })
        }), (0, QE.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [pE(fm[XE]), uE && ` \xb7 ${pE(`${oE}mvp`)}`]
        }), (0, QE.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: lE(DE)
        }), (0, QE.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: pE(`${oE}podiumStats`, {
            kills: String(CE),
            score: String(LE)
          })
        })]
      })
    }

    function Gm(EE) {
      var mE, XE;
      let {
        store: OE,
        variation: pE
      } = EE;
      const UE = "lobby" !== (null !== (mE = null === (XE = (0, zE.f)(OE, "hud").wire) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : "lobby");
      return (0, bm.d)(UE), (0, uE.useEffect)((() => (0, lE.M)((EE => (0, QE.jsx)(Sm, {
        store: OE,
        variation: pE,
        state: EE
      })))), [OE, pE]), (0, QE.jsx)(Wm, {
        store: OE
      })
    }

    function nm(EE) {
      return (0, QE.jsxs)(QE.Fragment, {
        children: [(0, QE.jsx)(Tm, {
          ...EE
        }), (0, QE.jsx)(Gm, {
          ...EE
        }), (0, QE.jsx)(NE, {
          ...EE
        })]
      })
    }
    const Vm = "CubeWarfareUi",
      Ym = "CubeWarfareFfa",
      km = function(EE, mE, XE, pE) {
        let {
          localPlayerId: CE
        } = pE;
        const IE = new KE,
          cE = "tdm" === XE ? "tdm" : "ffa";
        let LE = null,
          ME = null,
          eE = null;
        return {
          onCreate: EE => {
            document.body.classList.add(Vm), document.body.classList.toggle(Ym, "ffa" === cE), ME = new DE.d(EE, CE), eE = (0, qE.f)(EE), LE = (0, lE.P)((0, uE.createElement)(uE.Fragment, null, (0, uE.createElement)(UE.d, {
              controller: ME
            }), (0, uE.createElement)(nm, {
              store: IE,
              votes: eE,
              variation: cE
            })), {
              content: (0, uE.createElement)(sE, {
                store: IE,
                variation: cE
              })
            })
          },
          onClose: () => {
            var EE, mE, XE;
            document.body.classList.remove(Vm, Ym), null === (EE = LE) || void 0 === EE || EE(), LE = null, null === (mE = ME) || void 0 === mE || mE.dispose(), ME = null, null === (XE = eE) || void 0 === XE || XE.dispose(), eE = null
          },
          onAfterRender: (EE, mE) => {
            var XE;
            null === (XE = ME) || void 0 === XE || XE.frame(mE.cameraHeading)
          },
          onReceivedMessageFromServer: (EE, mE) => {
            if (IE.RI(EE, mE), EE === OE) {
              var XE;
              const EE = IE.get("lobby").wire;
              null === (XE = eE) || void 0 === XE || XE.onCards("lobby" === EE[0] ? EE[9] : [])
            }
          }
        }
      }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);