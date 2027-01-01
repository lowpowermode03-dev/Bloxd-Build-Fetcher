export const id = 31;
export const ids = [31];
export const modules = {
  66613: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => Cz
    });
    var IC = zC(81);
    const wC = "shootingLobby",
      cC = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var gC = zC(5129),
      yC = zC(66361),
      kC = zC(66356),
      GC = zC(65994),
      vC = zC(1420),
      pC = zC.n(vC),
      nC = zC(1918),
      MC = zC(43119),
      NC = zC(1598),
      iC = zC(66009),
      tC = zC(66014),
      JC = zC(169);
    const fC = "shootingOverlays:";

    function UC(CC, FC) {
      var zC;
      return "tdm" === FC && VC(CC) ? cC[CC] : null !== (zC = (0, JC.hb)(CC)) && void 0 !== zC ? zC : "#ffffff"
    }

    function SC(CC, FC) {
      return {
        "--team": UC(CC, FC)
      }
    }
    const PC = {
        Red: `${fC}teamRed`,
        Blue: `${fC}teamBlue`
      },
      WC = {
        diamonds: `${fC}mutation_diamonds`,
        explosives: `${fC}mutation_explosives`,
        gungame: `${fC}mutation_gungame`
      };

    function VC(CC) {
      return Object.hasOwn(cC, CC)
    }
    const aC = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function HC(CC) {
      return aC[CC]
    }
    var RC = zC(66019),
      OC = zC(1449);
    const bC = ["Red", "Blue"],
      xC = {
        streak: `${fC}scoreIs_streak`,
        diamonds: `${fC}scoreIs_diamonds`,
        kills: `${fC}scoreIs_kills`
      };

    function ZC(CC) {
      var FC;
      let {
        store: zC,
        variation: IC
      } = CC;
      const {
        t: wC
      } = (0, NC.D)(), cC = (0, RC.d)(zC, "leaderboard"), gC = (0, RC.d)(zC, "hud"), [, yC = "lobby", , kC = "normal", , , GC = "", , , vC = null] = null !== (FC = gC.wire) && void 0 !== FC ? FC : [], JC = (0, MC.h)("match" === yC ? gC.endsAt : 0), UC = (0, tC.l)(), SC = "tdm" === IC, VC = "normal" === kC ? null : WC[kC], aC = "Blue" === GC ? [...bC].reverse() : bC, ZC = CC => "tdm" !== (null === vC || void 0 === vC ? void 0 : vC[0]) ? 0 : "Red" === CC ? vC[1] : vC[2];
      return (0, OC.jsxs)(iC.e, {
        titleId: "shootingBoardTitle",
        title: wC(SC ? `${fC}teamDeathmatch` : `${fC}freeForAll`),
        className: pC()({
          ShootingBoardFfa: !SC
        }),
        meta: (0, OC.jsxs)(OC.Fragment, {
          children: [VC && (0, OC.jsx)("span", {
            children: wC(VC)
          }), "match" === yC && (0, OC.jsxs)("span", {
            children: [(0, OC.jsx)(nC.d, {
              name: "stopwatch"
            }), " ", (0, MC.b)(JC)]
          })]
        }),
        footer: (0, OC.jsxs)(OC.Fragment, {
          children: [(0, OC.jsx)("span", {
            children: wC(xC[HC(kC)])
          }), (0, OC.jsx)("span", {
            children: wC(`${fC}kdLegend`)
          })]
        }),
        children: [SC && aC.map((CC => (0, OC.jsx)(EC, {
          title: wC(PC[CC]),
          team: {
            id: CC,
            score: ZC(CC),
            mine: CC === GC
          },
          rows: cC.filter((FC => FC[2] === CC)),
          localId: UC
        }, CC))), !SC && (0, OC.jsx)(EC, {
          title: wC(`${fC}players`),
          team: null,
          rows: cC,
          localId: UC
        })]
      })
    }

    function EC(CC) {
      let {
        title: FC,
        team: zC,
        rows: IC,
        localId: wC
      } = CC;
      const {
        t: cC
      } = (0, NC.D)(), gC = (0, tC.q)(), yC = [{
        key: "name",
        header: (0, OC.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, OC.jsxs)("span", {
            children: [FC, (null === zC || void 0 === zC ? void 0 : zC.mine) && (0, OC.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", cC(`${fC}you`)]
            })]
          }), zC && (0, OC.jsx)("b", {
            children: zC.score
          })]
        })
      }, {
        key: "kills",
        header: (0, OC.jsx)("abbr", {
          title: cC(`${fC}kills`),
          children: cC(`${fC}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, OC.jsx)("abbr", {
          title: cC(`${fC}deaths`),
          children: cC(`${fC}deathsShort`)
        })
      }, {
        key: "score",
        header: cC(`${fC}score`)
      }];
      return (0, OC.jsx)(iC.d, {
        columns: yC,
        teamStyle: zC ? SC(zC.id, "tdm") : void 0,
        rows: IC,
        getRowKey: CC => CC[0],
        renderRow: (CC, FC) => {
          const [IC, cC, yC, kC, GC, vC, nC] = CC, MC = FC + 1;
          return (0, OC.jsx)(iC.b, {
            playerId: IC,
            name: gC(cC),
            mine: IC === wC,
            dead: !nC,
            style: zC ? void 0 : SC(yC, "ffa"),
            lead: !zC && (0, OC.jsx)("span", {
              className: pC()("ShootingBoardPlace", `Place${MC}`),
              children: MC
            }),
            values: [kC, GC, vC]
          })
        }
      })
    }
    var QC = zC(66023);

    function DC(CC) {
      return `shooting:${CC}`
    }
    class uC extends RC.b {
      constructor() {
        super(DC, {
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
      Mn(CC, FC) {
        switch (CC) {
          case "shootingHud":
            return this.receiveHud(FC), !0;
          case wC: {
            const CC = FC;
            return this.set("lobby", {
              wire: CC,
              startsAt: "lobby" === CC[0] ? (0, QC.e)(CC[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const CC = FC;
            return this.set("roundEnd", {
              wire: CC,
              lobbyAt: "roundEnd" === CC[0] ? performance.now() + CC[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", FC), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(FC)]), !0;
          case "shootingEvent":
            return this.receiveEvent(FC), !0;
          default:
            return !1
        }
      }
      receiveHud(CC) {
        var FC;
        const zC = this.get("hud"),
          IC = (null === (FC = zC.wire) || void 0 === FC ? void 0 : FC[1]) === CC[1];
        zC.wire && !IC && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: CC,
          endsAt: (0, QC.e)(CC[4], IC ? zC.endsAt : 0),
          spawnProtectionEndsAt: 0 === CC[13] ? 0 : (0, QC.e)(CC[13], zC.spawnProtectionEndsAt)
        })
      }
      receiveEvent(CC) {
        switch (CC[0]) {
          case "kill":
            this.set("kill", this.entry(CC));
            break;
          case "tier":
            this.set("tier", this.entry(CC));
            break;
          case "death":
            this.set("death", this.entry(CC))
        }
      }
    }
    var qC = zC(66025),
      dC = zC(66033),
      hC = zC(66059);

    function TC(CC) {
      var FC;
      let {
        store: zC,
        votes: IC,
        variation: wC
      } = CC;
      const {
        t: cC
      } = (0, NC.D)(), gC = (0, RC.d)(zC, "lobby");
      if ("lobby" !== gC.wire[0]) return null;
      const yC = gC.wire;
      return (0, OC.jsx)(qC.d, {
        status: (0, OC.jsx)(BC, {
          wire: yC,
          startsAt: gC.startsAt,
          variation: wC
        }),
        cards: yC[9].length > 0 && (0, OC.jsx)(hC.c, {
          maps: yC[9],
          myVoteWeight: null !== (FC = yC[10]) && void 0 !== FC ? FC : 1,
          mapAdd: yC[11],
          votes: IC,
          imageDir: "shooting",
          mutationLabel: CC => "normal" === CC ? null : cC(WC[CC])
        })
      })
    }
    const BC = (0, IC.memo)((function(CC) {
      let {
        wire: FC,
        startsAt: zC,
        variation: IC
      } = CC;
      const {
        t: wC
      } = (0, NC.D)(), [, cC, , gC, yC, kC, GC, vC, pC] = FC;
      return (0, OC.jsxs)(dC.g, {
        waiting: "waiting" === cC,
        startsAt: zC,
        children: ["tdm" === IC && (0, OC.jsxs)(OC.Fragment, {
          children: [(0, OC.jsx)(dC.c, {
            label: wC(PC.Blue),
            count: GC,
            cap: vC,
            mine: "Blue" === pC,
            style: SC("Blue", "tdm")
          }), (0, OC.jsx)(dC.h, {
            onPad: "" !== pC
          }), (0, OC.jsx)(dC.c, {
            label: wC(PC.Red),
            count: kC,
            cap: vC,
            mine: "Red" === pC,
            style: SC("Red", "tdm")
          })]
        }), "ffa" === IC && (0, OC.jsx)(dC.f, {
          count: gC,
          max: yC
        })]
      })
    }));
    var XC = zC(29),
      mC = zC(1981),
      LC = zC(5096);
    const lC = "CubeWarfareLoneOfferCovered";

    function eC(CC) {
      var FC, zC;
      let {
        store: wC,
        votes: cC
      } = CC;
      const gC = null !== (FC = null === (zC = (0, LC.l)("customButtons")) || void 0 === zC ? void 0 : zC.some((CC => "findFullerMatch" === CC.id))) && void 0 !== FC && FC,
        yC = (0, mC.g)(GC.e, cC.getView()),
        {
          isTouchScreen: kC,
          loadingOverlayVisible: vC
        } = (0, XC.q)(["isTouchScreen", "loadingOverlayVisible"]),
        pC = (0, IC.useRef)(!1),
        nC = sC(),
        MC = gC && !yC.hidden,
        NC = (0, RC.d)(wC, "lobby").wire;
      return jC("CubeWarfareLoneOfferPlace", "lobby" === NC[0] && !0 === NC[12]), jC("CubeWarfareLoneOffer", gC), (0, IC.useEffect)((() => {
        pC.current = gC && cC.getView().hidden
      }), [gC, cC]), (0, IC.useEffect)((() => {
        if (!MC) return;
        const CC = document.body.classList;
        CC.add(lC);
        const FC = () => {
          const FC = KC();
          if (!0 === FC && kC && !pC.current && !nC() && null === document.querySelector(".MapVoteStrip .MapVoteCards[hidden]")) return pC.current = !0, void cC.setHidden(!0);
          CC.toggle(lC, !1 !== FC)
        };
        let zC = 0,
          IC = 0;
        const wC = () => {
            FC(), zC = performance.now() < IC ? requestAnimationFrame(wC) : 0
          },
          gC = () => {
            IC = performance.now() + 600, 0 === zC && (zC = requestAnimationFrame(wC))
          },
          yC = () => {
            CC.add(lC), gC()
          };
        gC();
        const GC = setInterval(FC, 250);
        return window.addEventListener("resize", yC), () => {
          clearInterval(GC), cancelAnimationFrame(zC), window.removeEventListener("resize", yC), CC.remove(lC)
        }
      }), [MC, vC, kC, cC, nC]), null
    }

    function sC() {
      const CC = (0, IC.useRef)(-1 / 0),
        FC = (0, IC.useRef)(-1 / 0);
      return (0, IC.useEffect)((() => {
        const zC = FC => {
            FC.target instanceof Element && FC.target.closest(".MapVoteOverlay") && (CC.current = performance.now())
          },
          IC = () => {
            FC.current = performance.now()
          };
        return window.addEventListener("pointerdown", zC, {
          capture: !0
        }), window.addEventListener("pointerup", IC, {
          capture: !0
        }), window.addEventListener("pointercancel", IC, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", zC, {
            capture: !0
          }), window.removeEventListener("pointerup", IC, {
            capture: !0
          }), window.removeEventListener("pointercancel", IC, {
            capture: !0
          })
        }
      }), []), (0, IC.useCallback)((() => {
        const zC = performance.now() - CC.current;
        return zC < 1500 || FC.current < CC.current && zC < 1e4
      }), [])
    }

    function jC(CC, FC) {
      (0, IC.useLayoutEffect)((() => {
        if (FC) return document.body.classList.add(CC), () => {
          document.body.classList.remove(CC)
        }
      }), [CC, FC])
    }

    function KC() {
      var CC;
      const FC = null === (CC = document.querySelector(".MapVoteStrip")) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
      if (!FC) return !1;
      const zC = [...document.querySelectorAll(".CustomIcon, .CustomIconDescription")].map((CC => CC.getBoundingClientRect())).filter((CC => CC.height > 0));
      return 0 === zC.length ? null : zC.some((CC => FC.left - 4 < CC.right && CC.left < FC.right + 4 && FC.top - 4 < CC.bottom && CC.top < FC.bottom + 4))
    }
    var YC = zC(43036),
      rC = zC(7477),
      AC = zC(2925),
      oC = zC(1644),
      CF = zC(66066);
    const FF = (0, IC.memo)((function(CC) {
      let {
        wire: FC,
        endsAt: zC,
        leaderboard: wC
      } = CC;
      const {
        t: cC
      } = (0, NC.D)(), {
        isTouchScreen: gC
      } = (0, XC.q)(["isTouchScreen"]), [yC, kC] = (0, IC.useState)(null), [GC, vC] = (0, IC.useState)(null), {
        top: pC
      } = (0, rC.cb)(GC, yC, gC);
      (0, CF.d)(yC, pC);
      const [, , nC, MC, , iC, tC, JC, fC, UC, SC] = FC, PC = iC > 0 ? cC("cubeWarfareHud:firstTo", {
        target: iC
      }) : cC("cubeWarfareHud:timeLeft");
      return (0, OC.jsxs)("div", {
        ref: kC,
        className: "CubeWarfareScoreBarContainer",
        style: null === pC ? void 0 : {
          top: pC
        },
        children: [(0, OC.jsxs)("div", {
          ref: vC,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === UC[0] && (0, OC.jsx)(wF, {
            myTeam: tC,
            redScore: UC[1],
            blueScore: UC[2],
            leaderboard: wC,
            target: "diamonds" === MC ? iC : 0,
            clock: (0, OC.jsx)(IF, {
              endsAt: zC,
              label: PC
            })
          }), "ffa" === UC[0] && (0, OC.jsx)(cF, {
            myTeam: tC,
            myScore: fC,
            myRank: UC[1],
            playerCount: UC[2],
            leader: UC[3],
            second: UC[4],
            spectating: JC,
            target: iC,
            clock: (0, OC.jsx)(IF, {
              endsAt: zC,
              label: PC
            })
          })]
        }), null !== SC && (0, OC.jsxs)(zF, {
          children: [(0, OC.jsx)("span", {
            children: cC("cubeWarfareHud:gungameKills", {
              kills: SC[0],
              target: iC
            })
          }), "" !== SC[2] && (0, OC.jsxs)(OC.Fragment, {
            children: [(0, OC.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, OC.jsx)("span", {
              children: cC("cubeWarfareHud:nextWeapon")
            }), (0, OC.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, OC.jsx)(AC.b, {
                itemName: SC[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === SC && "diamonds" === MC && (0, OC.jsxs)(zF, {
          children: [(0, OC.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, OC.jsx)(AC.b, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, OC.jsx)("span", {
            children: cC("cubeWarfareHud:collectDiamonds")
          })]
        }), null === SC && "diamonds" !== MC && "tdm" === nC && !JC && (0, OC.jsxs)(zF, {
          children: [(0, OC.jsx)("span", {
            children: cC("cubeWarfareHud:yourScore")
          }), (0, OC.jsx)("b", {
            children: fC
          })]
        })]
      })
    }));

    function zF(CC) {
      let {
        children: FC
      } = CC;
      return (0, OC.jsx)(oC.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: FC
      })
    }

    function IF(CC) {
      let {
        endsAt: FC,
        label: zC
      } = CC;
      const IC = (0, MC.h)(FC);
      return (0, OC.jsxs)(oC.d, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, OC.jsx)("div", {
          className: pC()("CubeWarfareClockTime", {
            Urgent: IC < 60
          }),
          children: (0, MC.b)(IC)
        }), (0, OC.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: zC
        })]
      })
    }

    function wF(CC) {
      const {
        t: FC
      } = (0, NC.D)(), zC = FC => CC.leaderboard.filter((CC => CC[2] === FC)), IC = {
        team: "Red",
        name: FC(PC.Red),
        score: CC.redScore,
        members: zC("Red")
      }, wC = {
        team: "Blue",
        name: FC(PC.Blue),
        score: CC.blueScore,
        members: zC("Blue")
      }, [cC, gC] = "Blue" === CC.myTeam ? [wC, IC] : [IC, wC], yC = (zC, IC) => (0, OC.jsxs)(oC.d, {
        level: 3,
        surface: "hud",
        className: pC()("CubeWarfareSide", IC, `Team-${zC.team}`, {
          Mine: zC.team === CC.myTeam
        }),
        style: SC(zC.team, "tdm"),
        children: [zC.team === CC.myTeam && (0, OC.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: FC("shootingOverlays:you")
        }), (0, OC.jsx)("div", {
          className: "CubeWarfareHeads",
          children: zC.members.map((CC => {
            let [FC, , , , , , zC] = CC;
            return (0, OC.jsx)("span", {
              className: pC()("CubeWarfareHead", {
                Dead: !zC
              }),
              children: (0, OC.jsx)(tC.d, {
                playerId: FC
              })
            }, FC)
          }))
        }), (0, OC.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, OC.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, OC.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: zC.name
            })
          }), (0, OC.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: zC.score
          })]
        }), (0, OC.jsx)(gF, {
          score: zC.score,
          target: CC.target
        })]
      });
      return (0, OC.jsxs)(OC.Fragment, {
        children: [yC(cC, "Left"), CC.clock, yC(gC, "Right")]
      })
    }

    function cF(CC) {
      var FC;
      const {
        t: zC
      } = (0, NC.D)(), IC = (0, tC.q)(), wC = null !== (FC = CC.second) && void 0 !== FC ? FC : CC.spectating || CC.playerCount > 1 ? CC.leader : null;
      return (0, OC.jsxs)(OC.Fragment, {
        children: [!CC.spectating && (0, OC.jsxs)(oC.d, {
          level: 3,
          surface: "hud",
          className: pC()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, JC.hb)(CC.myTeam)
          },
          children: [(0, OC.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: zC("shootingOverlays:you")
          }), (0, OC.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, OC.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, OC.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: zC("cubeWarfareHud:rank", {
                  rank: CC.myRank
                })
              })
            }), (0, OC.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: CC.myScore
            })]
          }), (0, OC.jsx)(gF, {
            score: CC.myScore,
            target: CC.target
          })]
        }), CC.clock, null !== wC && (0, OC.jsxs)(oC.d, {
          level: 3,
          surface: "hud",
          className: pC()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, OC.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, OC.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, OC.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== CC.second ? zC("cubeWarfareHud:second") : zC("cubeWarfareHud:leader")
              }), (0, OC.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: IC(wC[1])
              })]
            }), (0, OC.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: wC[2]
            })]
          }), (0, OC.jsx)(gF, {
            score: wC[2],
            target: CC.target
          })]
        })]
      })
    }

    function gF(CC) {
      let {
        score: FC,
        target: zC
      } = CC;
      return (0, OC.jsx)("div", {
        className: pC()("CubeWarfareStrip", {
          Progress: zC > 0
        }),
        children: zC > 0 && (0, OC.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,FC/zC)})`
          }
        })
      })
    }
    var yF = zC(43102);
    const kF = (0, IC.memo)((function(CC) {
      let {
        wire: FC
      } = CC;
      const {
        isTouchScreen: zC
      } = (0, XC.q)(["isTouchScreen"]);
      return zC ? (0, OC.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, OC.jsx)(GF, {
          wire: FC,
          touch: !0
        })
      }) : (0, OC.jsx)(yF.e, {
        placement: "bottomLeft",
        children: (0, OC.jsx)(GF, {
          wire: FC
        })
      })
    }));

    function GF(CC) {
      let {
        wire: FC,
        touch: zC = !1
      } = CC;
      const {
        t: IC
      } = (0, NC.D)(), wC = FC[11], cC = FC[12], gC = cC.findIndex((CC => {
        let [, FC] = CC;
        return wC < FC
      }));
      return (0, OC.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, OC.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, OC.jsx)(nC.d, {
            name: "crosshairs"
          }), wC]
        }), cC.map(((CC, FC) => {
          let [yC, kC, GC, vC, MC] = CC;
          const NC = wC >= kC,
            iC = 0 === FC ? 0 : cC[FC - 1][1],
            tC = NC ? 1 : FC === gC ? Math.max(0, (wC - iC) / (kC - iC)) : 0;
          return (0, OC.jsxs)("div", {
            className: pC()("CubeWarfarePerk", {
              Active: MC,
              Reached: NC,
              Next: FC === gC
            }),
            children: [(0, OC.jsxs)(oC.d, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!NC && (0, OC.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${tC})`
                }
              }), (0, OC.jsx)(nC.d, {
                name: vC || "lock"
              })]
            }), (0, OC.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, OC.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: GC || IC("cubeWarfareHud:tier", {
                  tier: yC
                })
              }), (0, OC.jsxs)("small", {
                children: [NC && IC(MC ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !NC && !zC && IC("cubeWarfareHud:toGo", {
                  count: kC - wC
                }), !NC && zC && (0, OC.jsxs)(OC.Fragment, {
                  children: [(0, OC.jsx)(nC.d, {
                    name: "crosshairs"
                  }), " ", kC]
                })]
              })]
            })]
          }, yC)
        }))]
      })
    }
    var vF = zC(66078);
    const pF = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function nF(CC) {
      let {
        store: FC
      } = CC;
      const zC = tF((0, RC.d)(FC, "kill"), 2500),
        IC = (0, tC.q)();
      return zC ? (0, OC.jsx)(NF, {
        victimName: IC(zC.wire[2]),
        headshot: zC.wire[4],
        killsThisLife: zC.wire[5],
        gold: zC.wire[6]
      }, zC.seq) : null
    }

    function MF(CC) {
      let {
        store: FC
      } = CC;
      const zC = tF((0, RC.d)(FC, "tier"), 3500);
      return zC ? (0, OC.jsx)(iF, {
        tier: zC.wire[1],
        perk: zC.wire[2],
        icon: zC.wire[3]
      }, zC.seq) : null
    }

    function NF(CC) {
      let {
        victimName: FC,
        headshot: zC,
        killsThisLife: IC,
        gold: wC
      } = CC;
      const {
        t: cC
      } = (0, NC.D)(), gC = pF[Math.min(IC, pF.length - 1)];
      return (0, OC.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [gC && (0, OC.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: cC(gC)
        }), (0, OC.jsxs)(oC.d, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, OC.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: cC("cubeWarfareHud:eliminated")
          }), (0, OC.jsx)("span", {
            className: "CubeWarfareKillName",
            children: FC
          })]
        }), (0, OC.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [wC > 0 && (0, OC.jsxs)(oC.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${wC}`, (0, OC.jsx)(nC.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), zC && (0, OC.jsxs)(oC.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, OC.jsx)(nC.d, {
              name: "crosshairs"
            }), cC("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function iF(CC) {
      let {
        tier: FC,
        perk: zC,
        icon: IC
      } = CC;
      const {
        t: wC
      } = (0, NC.D)();
      return (0, OC.jsxs)(oC.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, OC.jsx)(oC.d, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, OC.jsx)(nC.d, {
            name: IC || "crosshairs"
          })
        }), (0, OC.jsxs)("div", {
          children: [(0, OC.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: wC("cubeWarfareHud:tierReached", {
              tier: FC
            })
          }), (0, OC.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: zC ? wC("cubeWarfareHud:perkActive", {
              perk: zC
            }) : wC("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function tF(CC, FC) {
      return (0, vF.c)(CC ? CC.at + FC : 0), CC && performance.now() - CC.at < FC ? CC : null
    }

    function JF() {
      var CC, FC;
      const zC = null === (CC = (0, LC.l)("currencyAmounts")) || void 0 === CC || null === (FC = CC.gold) || void 0 === FC ? void 0 : FC.amount,
        [wC, cC] = (0, IC.useState)(0),
        gC = (0, IC.useRef)(zC);
      return (0, IC.useEffect)((() => {
        void 0 !== zC && void 0 !== gC.current && zC > gC.current && cC((CC => CC + 1)), gC.current = zC
      }), [zC]), void 0 === zC ? null : (0, OC.jsx)(yF.e, {
        placement: "statBars",
        children: (0, OC.jsxs)(oC.d, {
          level: 3,
          surface: "hud",
          className: pC()("CubeWarfareWallet SmallTextBold", {
            Bump: wC > 0
          }),
          children: [(0, OC.jsx)(nC.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), zC]
        }, wC)
      })
    }

    function fF(CC) {
      let {
        endsAt: FC
      } = CC;
      return 0 === FC ? null : (0, OC.jsx)(SF, {
        endsAt: FC
      }, FC)
    }

    function UF(CC) {
      let {
        endsAt: FC
      } = CC;
      return (0, vF.c)(FC), FC <= performance.now() ? null : (0, OC.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function SF(CC) {
      let {
        endsAt: FC
      } = CC;
      const {
        t: zC
      } = (0, NC.D)(), [wC] = (0, IC.useState)((() => Math.max(0, FC - performance.now())));
      return (0, vF.c)(FC), FC <= performance.now() ? null : (0, OC.jsxs)(oC.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, OC.jsx)(nC.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, OC.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [zC("cubeWarfareHud:spawnProtected"), (0, OC.jsx)("small", {
            children: zC("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, OC.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${wC}ms`
          }
        })]
      })
    }
    var PF = zC(66071),
      WF = zC(2719);
    const VF = CC => {
      var FC;
      const zC = null === (FC = CC.attributes.customAttributes) || void 0 === FC ? void 0 : FC.shotsLeft;
      return "number" === typeof zC && CC.clipSize ? (0, OC.jsx)(aF, {
        item: CC,
        shotsLeft: zC,
        clipSize: CC.clipSize
      }) : null
    };

    function aF(CC) {
      let {
        item: FC,
        shotsLeft: zC,
        clipSize: IC
      } = CC;
      const {
        t: wC
      } = (0, NC.D)(), cC = HF(zC, IC, FC.instance), gC = zC <= Math.ceil(.25 * IC);
      return (0, OC.jsx)(yF.e, {
        placement: "statBars",
        children: (0, OC.jsxs)(oC.d, {
          level: 3,
          surface: "hud",
          className: pC()("CubeWarfareAmmo", {
            Low: gC,
            Reloading: null !== cC
          }),
          children: [null === cC && (0, OC.jsxs)(OC.Fragment, {
            children: [(0, OC.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: zC
            }), (0, OC.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${IC}`
            })]
          }), null !== cC && (0, OC.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [wC("cubeWarfareHud:reloading"), (0, OC.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${cC.ms}ms`
              }
            }, cC.key)]
          }), (0, OC.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, OC.jsx)(AC.b, {
              itemName: FC.name,
              amount: 0,
              gunTransform: "none"
            })
          }), gC && null === cC && (0, OC.jsx)(WF.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function HF(CC, FC, zC) {
      const [wC, cC] = (0, IC.useState)(null), gC = (0, IC.useRef)(CC), yC = (0, IC.useRef)(0);
      return (0, mC.d)("middleScreenBarInitiate", (CC => {
        let {
          duration: zC
        } = CC;
        zC >= 400 && gC.current < FC && cC({
          key: ++yC.current,
          ms: zC
        })
      })), (0, mC.d)("middleScreenBarRemove", (() => {
        cC(null)
      })), (0, IC.useEffect)((() => {
        const FC = CC > gC.current;
        gC.current = CC, FC && cC(null)
      }), [CC]), (0, IC.useEffect)((() => {
        cC(null)
      }), [zC]), (0, IC.useEffect)((() => {
        if (!wC) return;
        const CC = window.setTimeout((() => {
          cC(null)
        }), wC.ms);
        return () => {
          window.clearTimeout(CC)
        }
      }), [wC]), wC
    }

    function RF(CC) {
      let {
        store: FC
      } = CC;
      const zC = (0, RC.d)(FC, "hud"),
        IC = (0, RC.d)(FC, "leaderboard"),
        wC = (0, tC.m)();
      bF(FC);
      const cC = zC.wire;
      if (!cC || "match" !== cC[1] || wC) return null;
      const gC = !cC[7];
      return (0, OC.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, OC.jsx)(FF, {
          wire: cC,
          endsAt: zC.endsAt,
          leaderboard: IC
        }), gC && (0, OC.jsxs)(OC.Fragment, {
          children: [(0, OC.jsx)(kF, {
            wire: cC
          }), (0, OC.jsx)(OF, {
            store: FC,
            protectionEndsAt: zC.spawnProtectionEndsAt
          }), (0, OC.jsx)(JF, {}), (0, OC.jsx)(UF, {
            endsAt: zC.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function OF(CC) {
      let {
        store: FC,
        protectionEndsAt: zC
      } = CC;
      const {
        isTouchScreen: IC
      } = (0, XC.q)(["isTouchScreen"]), wC = (0, mC.g)("aimingOverlay", "none"), cC = (0, OC.jsx)(fF, {
        endsAt: zC
      }), gC = (0, OC.jsx)(MF, {
        store: FC
      }), yC = (0, OC.jsx)(nF, {
        store: FC
      });
      if (!IC) return (0, OC.jsxs)(PF.e, {
        place: "OverHotbar",
        children: [cC, gC, yC]
      });
      const kC = "sniper" === wC;
      return (0, OC.jsxs)(OC.Fragment, {
        children: [(0, OC.jsxs)(PF.e, {
          place: "AboveCrosshair",
          hidden: kC,
          children: [cC, yC]
        }), (0, OC.jsx)(PF.e, {
          place: "BelowCrosshair",
          hidden: kC,
          children: gC
        })]
      })
    }

    function bF(CC) {
      (0, IC.useEffect)((() => {
        const FC = (0, YC.x)({
            headshot: (FC, zC) => {
              var IC;
              const wC = performance.now(),
                cC = CC.get("killfeed").findLast((CC => {
                  let {
                    at: IC,
                    wire: cC
                  } = CC;
                  return cC[0] === FC && cC[1] === zC && wC - IC < 3e3
                }));
              return null !== (IC = null === cC || void 0 === cC ? void 0 : cC.wire[3]) && void 0 !== IC && IC
            },
            streakLabel: CC => `\xd7${CC}`
          }),
          zC = (0, YC.u)(VF);
        return () => {
          FC(), zC()
        }
      }), [CC])
    }
    var xF = zC(66091),
      ZF = zC(481),
      EF = zC(1426),
      QF = zC(1992),
      DF = zC(66099),
      uF = zC(66083);

    function qF(CC) {
      var FC;
      let {
        store: zC,
        variation: IC,
        state: wC
      } = CC;
      const {
        t: cC
      } = (0, NC.D)(), gC = (0, RC.d)(zC, "death"), yC = (0, RC.d)(zC, "leaderboard"), kC = (0, tC.q)(), GC = (0, uF.f)(gC, wC.alive), [, vC, pC, MC, iC, JC, SC, PC, WC] = null !== GC && void 0 !== GC ? GC : [], VC = "player" === vC && "" !== pC, aC = null === (FC = yC.find((CC => CC[0] === pC))) || void 0 === FC ? void 0 : FC[2];
      return (0, OC.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": VC && aC ? UC(aC, IC) : void 0
        },
        children: [(0, OC.jsx)(DF.d, {
          killerId: VC && null !== pC && void 0 !== pC ? pC : null,
          eyebrow: VC && cC(`${fC}killedBy`),
          title: VC ? kC(null !== MC && void 0 !== MC ? MC : "") : cC(dF(vC)),
          detail: iC && (0, OC.jsxs)(OC.Fragment, {
            children: [(0, OC.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, OC.jsx)(AC.b, {
                itemName: iC,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, OC.jsx)("span", {
              children: iC
            }), JC && (0, OC.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, OC.jsx)(nC.d, {
                name: "crosshairs"
              }), " ", cC(`${fC}headshot`)]
            })]
          }),
          state: wC
        }), GC && (0, OC.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, OC.jsx)(tC.k, {
            surface: "card",
            value: String(SC),
            label: cC(`${fC}killsThisLife`)
          }), (0, OC.jsx)(tC.k, {
            surface: "card",
            icon: (0, OC.jsx)(nC.d, {
              name: "crosshairs"
            }),
            value: String(PC),
            label: cC(`${fC}streakPoints`)
          }), (0, OC.jsx)(tC.k, {
            surface: "card",
            icon: (0, OC.jsx)(nC.d, {
              name: "coins"
            }),
            value: `+${WC}`,
            label: cC(`${fC}goldEarned`),
            gold: !0
          })]
        }), (0, OC.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, OC.jsx)(QF.h, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              EF.f.openPage(ZF.v.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, OC.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [cC(`${fC}changeLoadout`), (0, OC.jsx)(WF.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, OC.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: wC.status
          })]
        })]
      })
    }

    function dF(CC) {
      switch (CC) {
        case "self":
          return `${fC}diedSelf`;
        case "void":
          return `${fC}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var hF = zC(2808);
    const TF = [1, 0, 2],
      BF = [`${fC}place1`, `${fC}place2`, `${fC}place3`],
      XF = [`${fC}place1Short`, `${fC}place2Short`, `${fC}place3Short`],
      mF = {
        streak: `${fC}reasonTimeUp_streak`,
        diamonds: `${fC}reasonTimeUp_diamonds`,
        kills: `${fC}reasonTimeUp_kills`
      },
      LF = {
        streak: null,
        diamonds: `${fC}reasonTarget_diamonds`,
        kills: `${fC}reasonTarget_kills`
      };

    function lF(CC) {
      let {
        store: FC
      } = CC;
      const zC = (0, RC.d)(FC, "roundEnd"),
        IC = (0, RC.d)(FC, "hud").wire,
        wC = (0, hF.k)("localPlayerAlive"),
        cC = (0, MC.h)(zC.lobbyAt),
        gC = (0, tC.m)();
      return "roundEnd" !== zC.wire[0] || !IC || !wC || cC <= 0 || gC ? null : (0, OC.jsx)(eF, {
        wire: zC.wire,
        hud: IC,
        lobbyAt: zC.lobbyAt,
        secondsLeft: cC
      }, zC.lobbyAt)
    }
    const eF = (0, IC.memo)((function(CC) {
      let {
        wire: FC,
        hud: zC,
        lobbyAt: wC,
        secondsLeft: cC
      } = CC;
      const {
        t: gC
      } = (0, NC.D)(), [yC] = (0, IC.useState)((() => Math.max(0, wC - performance.now()))), kC = (0, tC.q)(), [, GC, vC, MC, , iC, JC, UC, WC, VC, , aC, RC, bC, xC, ZC, EC, QC] = FC, [, , DC, uC, , qC, dC, hC] = zC, TC = "tdm" === DC, BC = CC => CC === dC ? gC(`${fC}teamYours`, {
        team: gC(PC[CC])
      }) : gC(PC[CC]);
      return (0, OC.jsxs)("div", {
        className: pC()("ShootingResults", "win" === GC ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${QC}ms`,
          "--lobbyElapsedMs": `${Math.max(0,QC-yC)}ms`
        },
        children: [(0, OC.jsx)(tC.h, {
          children: sF(gC, FC, TC, hC, kC)
        }), (0, OC.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [TC && (0, OC.jsxs)(OC.Fragment, {
            children: [(0, OC.jsx)("span", {
              className: "ShootingResultsTeam",
              children: BC("Red")
            }), (0, OC.jsx)("b", {
              style: SC("Red", "tdm"),
              children: UC
            }), (0, OC.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, OC.jsx)("b", {
              style: SC("Blue", "tdm"),
              children: WC
            }), (0, OC.jsx)("span", {
              className: "ShootingResultsTeam",
              children: BC("Blue")
            })]
          }), !TC && ("win" === GC || "" !== iC) && (0, OC.jsxs)(OC.Fragment, {
            children: [(0, OC.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === GC ? gC(`${fC}youWonWith`) : gC(`${fC}playerWonWith`, {
                name: kC(iC)
              })
            }), (0, OC.jsx)("b", {
              style: SC(MC, "ffa"),
              children: VC
            })]
          })]
        }), (0, OC.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: jF(gC, JC, TC, HC(uC), qC)
        }), aC.length > 0 && (0, OC.jsx)("div", {
          className: "ShootingResultsPodium",
          children: TF.filter((CC => CC < aC.length)).map((CC => (0, OC.jsx)(KF, {
            entry: aC[CC],
            place: CC,
            mvp: aC[CC][0] === RC,
            tdm: TC
          }, CC)))
        }), !hC && (0, OC.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, OC.jsx)(tC.k, {
            surface: "hud",
            value: String(bC),
            label: gC(`${fC}kills`)
          }), (0, OC.jsx)(tC.k, {
            surface: "hud",
            value: String(xC),
            label: gC(`${fC}deaths`)
          }), (0, OC.jsx)(tC.k, {
            surface: "hud",
            icon: (0, OC.jsx)(nC.d, {
              name: "crosshairs"
            }),
            value: String(ZC),
            label: gC(`${fC}bestStreak`)
          }), (0, OC.jsx)(tC.k, {
            surface: "hud",
            icon: (0, OC.jsx)(nC.d, {
              name: "coins"
            }),
            value: `+${EC}`,
            label: gC(`${fC}goldEarned`),
            gold: !0
          })]
        }), (0, OC.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, OC.jsx)("span", {
            children: gC(`${fC}backToLobby`, {
              seconds: String(cC)
            })
          }), (0, OC.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, OC.jsx)("i", {})
          })]
        })]
      })
    }));

    function sF(CC, FC, zC, IC, wC) {
      const [, cC, gC, yC, , kC] = FC;
      return IC && zC ? CC(`${fC}teamWins`, {
        team: VC(yC) ? CC(PC[yC]) : yC
      }) : IC ? "" === kC ? CC(`${fC}matchOver`) : CC(`${fC}playerWins`, {
        name: wC(kC)
      }) : "win" === cC ? CC(`${fC}victory`) : zC || 0 === gC ? CC(`${fC}defeat`) : gC <= BF.length ? CC(BF[gC - 1]) : CC(`${fC}placeNth`, {
        place: String(gC)
      })
    }

    function jF(CC, FC, zC, IC, wC) {
      switch (FC) {
        case "timeUp":
          return CC(mF[IC]);
        case "target": {
          const FC = LF[IC];
          return FC && wC > 0 ? CC(FC, {
            target: String(wC)
          }) : CC(`${fC}reasonTarget`)
        }
        case "lastTeam":
          return CC(zC ? `${fC}reasonLastTeam` : `${fC}reasonLastPlayer`)
      }
    }

    function KF(CC) {
      let {
        entry: FC,
        place: zC,
        mvp: IC,
        tdm: wC
      } = CC;
      const {
        t: cC
      } = (0, NC.D)(), gC = (0, tC.q)(), [yC, kC, GC, vC, MC] = FC, iC = (0, tC.l)();
      return (0, OC.jsxs)(oC.d, {
        level: 3,
        surface: "page",
        className: pC()("ShootingPodiumCard", `Place${zC+1}`, {
          Mvp: IC,
          Mine: yC === iC,
          Team: wC
        }),
        style: wC ? SC(GC, "tdm") : void 0,
        children: [IC && (0, OC.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, OC.jsx)(nC.d, {
            name: "crown"
          })
        }), (0, OC.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, OC.jsx)(tC.d, {
            playerId: yC
          })
        }), (0, OC.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [cC(XF[zC]), IC && ` \xb7 ${cC(`${fC}mvp`)}`]
        }), (0, OC.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: gC(kC)
        }), (0, OC.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: cC(`${fC}podiumStats`, {
            kills: String(vC),
            score: String(MC)
          })
        })]
      })
    }

    function YF(CC) {
      var FC, zC;
      let {
        store: wC,
        variation: cC
      } = CC;
      const yC = "lobby" !== (null !== (FC = null === (zC = (0, RC.d)(wC, "hud").wire) || void 0 === zC ? void 0 : zC[1]) && void 0 !== FC ? FC : "lobby");
      return (0, xF.b)(yC), (0, IC.useEffect)((() => (0, gC.N)((CC => (0, OC.jsx)(qF, {
        store: wC,
        variation: cC,
        state: CC
      })))), [wC, cC]), (0, OC.jsx)(lF, {
        store: wC
      })
    }

    function rF(CC) {
      return (0, OC.jsxs)(OC.Fragment, {
        children: [(0, OC.jsx)(RF, {
          ...CC
        }), (0, OC.jsx)(YF, {
          ...CC
        }), (0, OC.jsx)(TC, {
          ...CC
        }), (0, OC.jsx)(eC, {
          ...CC
        })]
      })
    }
    const AF = "CubeWarfareUi",
      oF = "CubeWarfareFfa",
      Cz = function(CC, FC, zC, cC) {
        let {
          localPlayerId: vC
        } = cC;
        const pC = new uC,
          nC = "tdm" === zC ? "tdm" : "ffa";
        let MC = null,
          NC = null,
          iC = null;
        return {
          onCreate: CC => {
            document.body.classList.add(AF), document.body.classList.toggle(oF, "ffa" === nC), NC = new kC.c(CC, vC), iC = (0, GC.i)(CC), MC = (0, gC.R)((0, IC.createElement)(IC.Fragment, null, (0, IC.createElement)(yC.c, {
              controller: NC
            }), (0, IC.createElement)(rF, {
              store: pC,
              votes: iC,
              variation: nC
            })), {
              content: (0, IC.createElement)(ZC, {
                store: pC,
                variation: nC
              })
            })
          },
          onClose: () => {
            var CC, FC, zC;
            document.body.classList.remove(AF, oF), null === (CC = MC) || void 0 === CC || CC(), MC = null, null === (FC = NC) || void 0 === FC || FC.dispose(), NC = null, null === (zC = iC) || void 0 === zC || zC.dispose(), iC = null
          },
          onAfterRender: (CC, FC) => {
            var zC;
            null === (zC = NC) || void 0 === zC || zC.frame(FC.cameraHeading)
          },
          onReceivedMessageFromServer: (CC, FC) => {
            if (pC.Mn(CC, FC), CC === wC) {
              var zC;
              const CC = pC.get("lobby").wire;
              null === (zC = iC) || void 0 === zC || zC.onCards("lobby" === CC[0] ? CC[9] : [])
            }
          }
        }
      }
  },
  66361: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC
    });
    var IC = zC(81),
      wC = zC(1449);
    const cC = (0, IC.memo)((function(CC) {
      let {
        controller: FC
      } = CC;
      return (0, wC.jsxs)("div", {
        className: "DamageFeedback",
        ref: FC.bindElement,
        children: [(0, wC.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, wC.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, wC.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66356: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC
    });
    var IC = zC(5107),
      wC = zC(37);
    const cC = "DamageFeedbackArcsShown",
      gC = "DamageFeedbackLowShown",
      yC = .45,
      kC = .2;
    class GC {
      constructor(CC, FC) {
        let {
          arcs: zC = !0,
          edgeGlow: IC = !0,
          lowHealthShade: cC = !0,
          enabled: gC = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = CC, this.localPlayerId = FC, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.UC = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = CC => {
          var FC, zC;
          this.clearHits(), this.root = CC, this.lowLayer = null !== (FC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".DamageFeedbackLow")) && void 0 !== FC ? FC : null, this.arcLayer = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".DamageFeedbackArcs")) && void 0 !== zC ? zC : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: zC,
          edgeGlow: IC,
          lowHealthShade: cC
        }, this.enabled = gC, this.token = wC.k.subscribe("damagedByOtherPlayer", (CC => {
          let {
            direction: FC,
            JC: zC
          } = CC;
          this.onHurt(FC, zC)
        })), this.syncHealth(), this.showBodyClasses()
      }
      gR(CC) {
        CC !== this.enabled && (this.enabled = CC, this.showBodyClasses(), CC || this.clearHits(), this.showRoot())
      }
      frame(CC) {
        this.syncHealth(), this.cameraHeading = CC;
        for (const FC of this.arcs) this.drawArcAngle(FC)
      }
      dispose() {
        wC.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(cC, gC)
      }
      showBodyClasses() {
        document.body.classList.toggle(cC, this.enabled && this.parts.arcs), document.body.classList.toggle(gC, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var CC;
        const FC = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          zC = null !== (CC = null === FC || void 0 === FC ? void 0 : FC.watchingId) && void 0 !== CC ? CC : null;
        zC !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = zC);
        const wC = (0, IC.f)(FC, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          cC = (0, IC.f)(FC, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          gC = (0, IC.f)(FC, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(wC, this.readHealth) && Object.is(cC, this.readShield) && Object.is(gC, this.readMaxHealth)) return;
        if (this.readHealth = wC, this.readShield = cC, this.readMaxHealth = gC, null === wC || void 0 === wC || !gC) return this.lastHealthPool = null, this.maxHealth = null, this.UC = 1, this.dead = !1, void this.drawLow();
        const yC = wC + (null !== cC && void 0 !== cC ? cC : 0);
        if (null !== this.lastHealthPool && yC < this.lastHealthPool) {
          const CC = performance.now(),
            FC = (this.lastHealthPool - yC) / gC;
          this.lastDrop = CC - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + FC,
            at: this.lastDrop.at
          } : {
            frac: FC,
            at: CC
          }
        }
        this.dead = wC <= 0, this.dead && this.clearHits(), this.lastHealthPool = yC, this.maxHealth = gC, this.UC = wC > 0 ? wC / gC : 1, this.drawLow()
      }
      onHurt(CC, FC) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const zC = Math.min(1, this.takeDamageFrac(FC) / .3);
        null !== CC && this.parts.arcs && this.showArc(CC, zC), this.parts.edgeGlow && this.flashEdge(null === CC ? null : CC - this.cameraHeading, .4 + .6 * zC)
      }
      takeDamageFrac(CC) {
        if (void 0 !== CC && this.maxHealth) return CC / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: FC
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, FC
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const CC = nC((yC - this.UC) / .25),
          FC = nC((kC - this.UC) / .15000000000000002),
          zC = this.UC < yC;
        this.lowLayer.classList.toggle("Active", zC), this.lowLayer.classList.toggle("Critical", this.UC < kC), this.lowLayer.style.opacity = String(zC ? .55 + .3 * CC + .15 * FC : 0)
      }
      showArc(CC, FC) {
        var zC, IC;
        if (!this.arcLayer) return;
        let wC = this.arcs.find((FC => pC(FC.direction, CC) < .6));
        if (!wC) {
          const FC = document.createElement("div");
          FC.className = "DamageFeedbackArc", FC.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(FC), wC = {
            element: FC,
            direction: CC,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(wC)
        }
        wC.direction = CC, this.drawArcAngle(wC);
        const cC = wC.fade ? Number(getComputedStyle(wC.element).opacity) : 0;
        null === (zC = wC.fade) || void 0 === zC || zC.cancel(), null === (IC = wC.pop) || void 0 === IC || IC.cancel(), wC.element.style.opacity = "1";
        const gC = wC.element.animate([{
          opacity: cC
        }, {
          opacity: 1
        }], 144);
        wC.fade = gC, wC.pop = wC.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * FC
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const yC = wC;
        gC.onfinish = () => {
          if (yC.fade !== gC) return;
          const CC = yC.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          CC.startTime = gC.startTime, yC.fade = CC, CC.onfinish = () => {
            yC.fade === CC && (yC.element.remove(), MC(this.arcs, yC))
          }
        }
      }
      drawArcAngle(CC) {
        const FC = CC.direction - this.cameraHeading;
        (null === CC.drawnAngle || Math.abs(FC - CC.drawnAngle) > .005) && (CC.drawnAngle = FC, CC.element.style.rotate = `${FC}rad`)
      }
      flashEdge(CC, FC) {
        var zC, IC, wC;
        if (!this.root) return;
        let cC = this.flashes.find((FC => null === FC.angle || null === CC ? FC.angle === CC : pC(FC.angle, CC) < .5));
        if (!cC) {
          const FC = document.createElement("div");
          FC.className = "DamageFeedbackFlash";
          const zC = FC.appendChild(document.createElement("div"));
          zC.className = "DamageFeedbackFlashGlow", this.root.insertBefore(FC, this.arcLayer), cC = {
            element: FC,
            glow: zC,
            angle: CC,
            level: 0,
            animation: null
          }, this.flashes.push(cC)
        }
        const gC = null === (zC = cC.animation) || void 0 === zC || null === (IC = zC.effect) || void 0 === IC ? void 0 : IC.getComputedTiming().progress,
          yC = null === gC || void 0 === gC ? 0 : cC.level * (1 - gC);
        cC.level = Math.min(1, Math.max(FC, yC + .6 * FC)), cC.angle = CC;
        const {
          x: kC,
          y: GC,
          rx: nC,
          ry: NC
        } = vC(CC, cC.level), {
          style: iC
        } = cC.glow;
        cC.glow.classList.toggle("Everywhere", null === CC), iC.setProperty("--glowX", `${kC}px`), iC.setProperty("--glowY", `${GC}px`), iC.setProperty("--glowRx", `${nC}px`), iC.setProperty("--glowRy", `${NC}px`), cC.element.style.transformOrigin = `${kC}px ${GC}px`, null === (wC = cC.animation) || void 0 === wC || wC.cancel();
        const tC = cC.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: cC.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * cC.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * cC.level
        });
        cC.animation = tC;
        const JC = cC;
        tC.onfinish = () => {
          JC.animation === tC && (JC.element.remove(), MC(this.flashes, JC))
        }
      }
      clearHits() {
        for (const IC of this.arcs) {
          var CC, FC;
          null === (CC = IC.fade) || void 0 === CC || CC.cancel(), IC.fade = null, null === (FC = IC.pop) || void 0 === FC || FC.cancel(), IC.element.remove()
        }
        this.arcs.length = 0;
        for (const IC of this.flashes) {
          var zC;
          null === (zC = IC.animation) || void 0 === zC || zC.cancel(), IC.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function vC(CC, FC) {
      const zC = window.innerWidth,
        IC = window.innerHeight;
      if (null === CC) return {
        x: zC / 2,
        y: IC / 2,
        rx: 0,
        ry: 0
      };
      const wC = Math.sin(CC),
        cC = -Math.cos(CC),
        gC = zC / 2 / Math.max(1e-6, Math.abs(wC)),
        yC = IC / 2 / Math.max(1e-6, Math.abs(cC)),
        kC = Math.min(gC, yC),
        GC = IC / 100 * (.85 + .25 * FC),
        vC = gC <= yC;
      return {
        x: Math.round(zC / 2 + wC * kC),
        y: Math.round(IC / 2 + cC * kC),
        rx: Math.round((vC ? 30 : 74) * GC),
        ry: Math.round((vC ? 58 : 26) * GC)
      }
    }

    function pC(CC, FC) {
      return Math.abs(Math.atan2(Math.sin(CC - FC), Math.cos(CC - FC)))
    }

    function nC(CC) {
      return Math.max(0, Math.min(1, CC))
    }

    function MC(CC, FC) {
      const zC = CC.indexOf(FC); - 1 !== zC && CC.splice(zC, 1)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);