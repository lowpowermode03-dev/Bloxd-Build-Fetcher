export const id = 31;
export const ids = [31];
export const modules = {
  66859: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => gE
    });
    var cD = aD(70);
    const mD = "shootingLobby",
      kD = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var TD = aD(4997),
      vD = aD(66612),
      nD = aD(66607),
      sD = aD(66284),
      ID = aD(1399),
      uD = aD.n(ID),
      yD = aD(1911),
      SD = aD(43139),
      CD = aD(1522),
      FD = aD(66290),
      jD = aD(66295),
      VD = aD(148);
    const eD = "shootingOverlays:";

    function bD(DD, ED) {
      var aD;
      return "tdm" === ED && AD(DD) ? kD[DD] : null !== (aD = (0, VD.gb)(DD)) && void 0 !== aD ? aD : "#ffffff"
    }

    function WD(DD, ED) {
      return {
        "--team": bD(DD, ED)
      }
    }
    const wD = {
        Red: `${eD}teamRed`,
        Blue: `${eD}teamBlue`
      },
      MD = {
        diamonds: `${eD}mutation_diamonds`,
        explosives: `${eD}mutation_explosives`,
        gungame: `${eD}mutation_gungame`
      };

    function AD(DD) {
      return Object.hasOwn(kD, DD)
    }
    const PD = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function ND(DD) {
      return PD[DD]
    }
    var GD = aD(66297),
      tD = aD(1435);
    const KD = ["Red", "Blue"],
      HD = {
        streak: `${eD}scoreIs_streak`,
        diamonds: `${eD}scoreIs_diamonds`,
        kills: `${eD}scoreIs_kills`
      };

    function QD(DD) {
      var ED;
      let {
        store: aD,
        variation: cD
      } = DD;
      const {
        t: mD
      } = (0, CD.H)(), kD = (0, GD.f)(aD, "leaderboard"), TD = (0, GD.f)(aD, "hud"), [, vD = "lobby", , nD = "normal", , , sD = "", , , ID = null] = null !== (ED = TD.wire) && void 0 !== ED ? ED : [], VD = (0, SD.i)("match" === vD ? TD.endsAt : 0), bD = (0, jD.l)(), WD = "tdm" === cD, AD = "normal" === nD ? null : MD[nD], PD = "Blue" === sD ? [...KD].reverse() : KD, QD = DD => "tdm" !== (null === ID || void 0 === ID ? void 0 : ID[0]) ? 0 : "Red" === DD ? ID[1] : ID[2];
      return (0, tD.jsxs)(FD.g, {
        titleId: "shootingBoardTitle",
        title: mD(WD ? `${eD}teamDeathmatch` : `${eD}freeForAll`),
        className: uD()({
          ShootingBoardFfa: !WD
        }),
        meta: (0, tD.jsxs)(tD.Fragment, {
          children: [AD && (0, tD.jsx)("span", {
            children: mD(AD)
          }), "match" === vD && (0, tD.jsxs)("span", {
            children: [(0, tD.jsx)(yD.e, {
              name: "stopwatch"
            }), " ", (0, SD.b)(VD)]
          })]
        }),
        footer: (0, tD.jsxs)(tD.Fragment, {
          children: [(0, tD.jsx)("span", {
            children: mD(HD[ND(nD)])
          }), (0, tD.jsx)("span", {
            children: mD(`${eD}kdLegend`)
          })]
        }),
        children: [WD && PD.map((DD => (0, tD.jsx)(rD, {
          title: mD(wD[DD]),
          team: {
            id: DD,
            score: QD(DD),
            mine: DD === sD
          },
          rows: kD.filter((ED => ED[2] === DD)),
          localId: bD
        }, DD))), !WD && (0, tD.jsx)(rD, {
          title: mD(`${eD}players`),
          team: null,
          rows: kD,
          localId: bD
        })]
      })
    }

    function rD(DD) {
      let {
        title: ED,
        team: aD,
        rows: cD,
        localId: mD
      } = DD;
      const {
        t: kD
      } = (0, CD.H)(), TD = (0, jD.o)(), vD = [{
        key: "name",
        header: (0, tD.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, tD.jsxs)("span", {
            children: [ED, (null === aD || void 0 === aD ? void 0 : aD.mine) && (0, tD.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", kD(`${eD}you`)]
            })]
          }), aD && (0, tD.jsx)("b", {
            children: aD.score
          })]
        })
      }, {
        key: "kills",
        header: (0, tD.jsx)("abbr", {
          title: kD(`${eD}kills`),
          children: kD(`${eD}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, tD.jsx)("abbr", {
          title: kD(`${eD}deaths`),
          children: kD(`${eD}deathsShort`)
        })
      }, {
        key: "score",
        header: kD(`${eD}score`)
      }];
      return (0, tD.jsx)(FD.f, {
        columns: vD,
        teamStyle: aD ? WD(aD.id, "tdm") : void 0,
        rows: cD,
        getRowKey: DD => DD[0],
        renderRow: (DD, ED) => {
          const [cD, kD, vD, nD, sD, ID, yD] = DD, SD = ED + 1;
          return (0, tD.jsx)(FD.d, {
            playerId: cD,
            name: TD(kD),
            mine: cD === mD,
            dead: !yD,
            style: aD ? void 0 : WD(vD, "ffa"),
            lead: !aD && (0, tD.jsx)("span", {
              className: uD()("ShootingBoardPlace", `Place${SD}`),
              children: SD
            }),
            values: [nD, sD, ID]
          })
        }
      })
    }
    var qD = aD(66301);

    function BD(DD) {
      return `shooting:${DD}`
    }
    class JD extends GD.e {
      constructor() {
        super(BD, {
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
      Wy(DD, ED) {
        switch (DD) {
          case "shootingHud":
            return this.receiveHud(ED), !0;
          case mD: {
            const DD = ED;
            return this.set("lobby", {
              wire: DD,
              startsAt: "lobby" === DD[0] ? (0, qD.b)(DD[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const DD = ED;
            return this.set("roundEnd", {
              wire: DD,
              lobbyAt: "roundEnd" === DD[0] ? performance.now() + DD[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", ED), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(ED)]), !0;
          case "shootingEvent":
            return this.receiveEvent(ED), !0;
          default:
            return !1
        }
      }
      receiveHud(DD) {
        var ED;
        const aD = this.get("hud"),
          cD = (null === (ED = aD.wire) || void 0 === ED ? void 0 : ED[1]) === DD[1];
        aD.wire && !cD && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: DD,
          endsAt: (0, qD.b)(DD[4], cD ? aD.endsAt : 0),
          spawnProtectionEndsAt: 0 === DD[13] ? 0 : (0, qD.b)(DD[13], aD.spawnProtectionEndsAt)
        })
      }
      receiveEvent(DD) {
        switch (DD[0]) {
          case "kill":
            this.set("kill", this.entry(DD));
            break;
          case "tier":
            this.set("tier", this.entry(DD));
            break;
          case "death":
            this.set("death", this.entry(DD))
        }
      }
    }
    var RD = aD(66306),
      XD = aD(66312),
      oD = aD(66331);

    function LD(DD) {
      var ED;
      let {
        store: aD,
        votes: cD,
        variation: mD
      } = DD;
      const {
        t: kD
      } = (0, CD.H)(), TD = (0, GD.f)(aD, "lobby");
      if ("lobby" !== TD.wire[0]) return null;
      const vD = TD.wire;
      return (0, tD.jsx)(RD.e, {
        status: (0, tD.jsx)(xD, {
          wire: vD,
          startsAt: TD.startsAt,
          variation: mD
        }),
        cards: vD[9].length > 0 && (0, tD.jsx)(oD.c, {
          maps: vD[9],
          myVoteWeight: null !== (ED = vD[10]) && void 0 !== ED ? ED : 1,
          mapAdd: vD[11],
          votes: cD,
          imageDir: "shooting",
          mutationLabel: DD => "normal" === DD ? null : kD(MD[DD])
        })
      })
    }
    const xD = (0, cD.memo)((function(DD) {
      let {
        wire: ED,
        startsAt: aD,
        variation: cD
      } = DD;
      const {
        t: mD
      } = (0, CD.H)(), [, kD, , TD, vD, nD, sD, ID, uD] = ED;
      return (0, tD.jsxs)(XD.g, {
        waiting: "waiting" === kD,
        startsAt: aD,
        children: ["tdm" === cD && (0, tD.jsxs)(tD.Fragment, {
          children: [(0, tD.jsx)(XD.e, {
            label: mD(wD.Blue),
            count: sD,
            cap: ID,
            mine: "Blue" === uD,
            style: WD("Blue", "tdm")
          }), (0, tD.jsx)(XD.h, {
            onPad: "" !== uD
          }), (0, tD.jsx)(XD.e, {
            label: mD(wD.Red),
            count: nD,
            cap: ID,
            mine: "Red" === uD,
            style: WD("Red", "tdm")
          })]
        }), "ffa" === cD && (0, tD.jsx)(XD.f, {
          count: TD,
          max: vD
        })]
      })
    }));
    var iD = aD(25),
      zD = aD(2e3),
      fD = aD(4967);
    const lD = "CubeWarfareLoneOfferCovered";

    function hD(DD) {
      var ED, aD;
      let {
        store: mD,
        votes: kD
      } = DD;
      const TD = null !== (ED = null === (aD = (0, fD.l)("customButtons")) || void 0 === aD ? void 0 : aD.some((DD => "findFullerMatch" === DD.id))) && void 0 !== ED && ED,
        vD = (0, zD.i)(sD.d, kD.getView()),
        {
          isTouchScreen: nD,
          loadingOverlayVisible: ID
        } = (0, iD.n)(["isTouchScreen", "loadingOverlayVisible"]),
        uD = (0, cD.useRef)(!1),
        yD = function() {
          const DD = (0, cD.useRef)(-1 / 0),
            ED = (0, cD.useRef)(-1 / 0);
          return (0, cD.useEffect)((() => {
            const aD = ED => {
                ED.target instanceof Element && ED.target.closest(".MapVoteOverlay") && (DD.current = performance.now())
              },
              cD = () => {
                ED.current = performance.now()
              };
            return window.addEventListener("pointerdown", aD, {
              capture: !0
            }), window.addEventListener("pointerup", cD, {
              capture: !0
            }), window.addEventListener("pointercancel", cD, {
              capture: !0
            }), () => {
              window.removeEventListener("pointerdown", aD, {
                capture: !0
              }), window.removeEventListener("pointerup", cD, {
                capture: !0
              }), window.removeEventListener("pointercancel", cD, {
                capture: !0
              })
            }
          }), []), (0, cD.useCallback)((() => {
            const aD = performance.now() - DD.current;
            return aD < 1500 || ED.current < DD.current && aD < 1e4
          }), [])
        }(),
        SD = TD && !vD.hidden,
        CD = (0, GD.f)(mD, "lobby").wire;
      return YD("CubeWarfareLoneOfferPlace", "lobby" === CD[0] && !0 === CD[12]), YD("CubeWarfareLoneOffer", TD), (0, cD.useEffect)((() => {
        uD.current = TD && kD.getView().hidden
      }), [TD, kD]), (0, cD.useEffect)((() => {
        if (!SD) return;
        const DD = document.body.classList;
        DD.add(lD);
        const ED = () => {
          const ED = function() {
            var DD;
            const ED = null === (DD = document.querySelector(".MapVoteStrip")) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
            if (!ED) return !1;
            const aD = [...document.querySelectorAll(".CustomIcon, .CustomIconDescription")].map((DD => DD.getBoundingClientRect())).filter((DD => DD.height > 0));
            if (0 === aD.length) return null;
            return aD.some((DD => ED.left - 4 < DD.right && DD.left < ED.right + 4 && ED.top - 4 < DD.bottom && DD.top < ED.bottom + 4))
          }();
          if (!0 === ED && nD && !uD.current && !yD() && null === document.querySelector(".MapVoteStrip .MapVoteCards[hidden]")) return uD.current = !0, void kD.setHidden(!0);
          DD.toggle(lD, !1 !== ED)
        };
        let aD = 0,
          cD = 0;
        const mD = () => {
            ED(), aD = performance.now() < cD ? requestAnimationFrame(mD) : 0
          },
          TD = () => {
            cD = performance.now() + 600, 0 === aD && (aD = requestAnimationFrame(mD))
          },
          vD = () => {
            DD.add(lD), TD()
          };
        TD();
        const sD = setInterval(ED, 250);
        return window.addEventListener("resize", vD), () => {
          clearInterval(sD), cancelAnimationFrame(aD), window.removeEventListener("resize", vD), DD.remove(lD)
        }
      }), [SD, ID, nD, kD, yD]), null
    }

    function YD(DD, ED) {
      (0, cD.useLayoutEffect)((() => {
        if (ED) return document.body.classList.add(DD), () => {
          document.body.classList.remove(DD)
        }
      }), [DD, ED])
    }
    var UD = aD(43049),
      pD = aD(7400),
      gD = aD(2915),
      ZD = aD(1583),
      OD = aD(66333);
    const dD = (0, cD.memo)((function(DD) {
      let {
        wire: ED,
        endsAt: aD,
        leaderboard: mD
      } = DD;
      const {
        t: kD
      } = (0, CD.H)(), {
        isTouchScreen: TD
      } = (0, iD.n)(["isTouchScreen"]), [vD, nD] = (0, cD.useState)(null), [sD, ID] = (0, cD.useState)(null), {
        top: uD
      } = (0, pD.Q)(sD, vD, TD);
      (0, OD.e)(vD, uD);
      const [, , yD, SD, , FD, jD, VD, eD, bD, WD] = ED, wD = FD > 0 ? kD("cubeWarfareHud:firstTo", {
        target: FD
      }) : kD("cubeWarfareHud:timeLeft");
      return (0, tD.jsxs)("div", {
        ref: nD,
        className: "CubeWarfareScoreBarContainer",
        style: null === uD ? void 0 : {
          top: uD
        },
        children: [(0, tD.jsxs)("div", {
          ref: ID,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === bD[0] && (0, tD.jsx)(aE, {
            myTeam: jD,
            redScore: bD[1],
            blueScore: bD[2],
            leaderboard: mD,
            target: "diamonds" === SD ? FD : 0,
            clock: (0, tD.jsx)(EE, {
              endsAt: aD,
              label: wD
            })
          }), "ffa" === bD[0] && (0, tD.jsx)(cE, {
            myTeam: jD,
            myScore: eD,
            myRank: bD[1],
            playerCount: bD[2],
            leader: bD[3],
            second: bD[4],
            spectating: VD,
            target: FD,
            clock: (0, tD.jsx)(EE, {
              endsAt: aD,
              label: wD
            })
          })]
        }), null !== WD && (0, tD.jsxs)(DE, {
          children: [(0, tD.jsx)("span", {
            children: kD("cubeWarfareHud:gungameKills", {
              kills: WD[0],
              target: FD
            })
          }), "" !== WD[2] && (0, tD.jsxs)(tD.Fragment, {
            children: [(0, tD.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, tD.jsx)("span", {
              children: kD("cubeWarfareHud:nextWeapon")
            }), (0, tD.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, tD.jsx)(gD.e, {
                itemName: WD[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === WD && "diamonds" === SD && (0, tD.jsxs)(DE, {
          children: [(0, tD.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, tD.jsx)(gD.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, tD.jsx)("span", {
            children: kD("cubeWarfareHud:collectDiamonds")
          })]
        }), null === WD && "diamonds" !== SD && "tdm" === yD && !VD && (0, tD.jsxs)(DE, {
          children: [(0, tD.jsx)("span", {
            children: kD("cubeWarfareHud:yourScore")
          }), (0, tD.jsx)("b", {
            children: eD
          })]
        })]
      })
    }));

    function DE(DD) {
      let {
        children: ED
      } = DD;
      return (0, tD.jsx)(ZD.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: ED
      })
    }

    function EE(DD) {
      let {
        endsAt: ED,
        label: aD
      } = DD;
      const cD = (0, SD.i)(ED);
      return (0, tD.jsxs)(ZD.c, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, tD.jsx)("div", {
          className: uD()("CubeWarfareClockTime", {
            Urgent: cD < 60
          }),
          children: (0, SD.b)(cD)
        }), (0, tD.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: aD
        })]
      })
    }

    function aE(DD) {
      const {
        t: ED
      } = (0, CD.H)(), aD = ED => DD.leaderboard.filter((DD => DD[2] === ED)), cD = {
        team: "Red",
        name: ED(wD.Red),
        score: DD.redScore,
        members: aD("Red")
      }, mD = {
        team: "Blue",
        name: ED(wD.Blue),
        score: DD.blueScore,
        members: aD("Blue")
      }, [kD, TD] = "Blue" === DD.myTeam ? [mD, cD] : [cD, mD], vD = (aD, cD) => (0, tD.jsxs)(ZD.c, {
        level: 3,
        surface: "hud",
        className: uD()("CubeWarfareSide", cD, `Team-${aD.team}`, {
          Mine: aD.team === DD.myTeam
        }),
        style: WD(aD.team, "tdm"),
        children: [aD.team === DD.myTeam && (0, tD.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: ED("shootingOverlays:you")
        }), (0, tD.jsx)("div", {
          className: "CubeWarfareHeads",
          children: aD.members.map((DD => {
            let [ED, , , , , , aD] = DD;
            return (0, tD.jsx)("span", {
              className: uD()("CubeWarfareHead", {
                Dead: !aD
              }),
              children: (0, tD.jsx)(jD.e, {
                playerId: ED
              })
            }, ED)
          }))
        }), (0, tD.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, tD.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, tD.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: aD.name
            })
          }), (0, tD.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: aD.score
          })]
        }), (0, tD.jsx)(mE, {
          score: aD.score,
          target: DD.target
        })]
      });
      return (0, tD.jsxs)(tD.Fragment, {
        children: [vD(kD, "Left"), DD.clock, vD(TD, "Right")]
      })
    }

    function cE(DD) {
      var ED;
      const {
        t: aD
      } = (0, CD.H)(), cD = (0, jD.o)(), mD = null !== (ED = DD.second) && void 0 !== ED ? ED : DD.spectating || DD.playerCount > 1 ? DD.leader : null;
      return (0, tD.jsxs)(tD.Fragment, {
        children: [!DD.spectating && (0, tD.jsxs)(ZD.c, {
          level: 3,
          surface: "hud",
          className: uD()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, VD.gb)(DD.myTeam)
          },
          children: [(0, tD.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: aD("shootingOverlays:you")
          }), (0, tD.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, tD.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, tD.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: aD("cubeWarfareHud:rank", {
                  rank: DD.myRank
                })
              })
            }), (0, tD.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: DD.myScore
            })]
          }), (0, tD.jsx)(mE, {
            score: DD.myScore,
            target: DD.target
          })]
        }), DD.clock, null !== mD && (0, tD.jsxs)(ZD.c, {
          level: 3,
          surface: "hud",
          className: uD()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, tD.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, tD.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, tD.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== DD.second ? aD("cubeWarfareHud:second") : aD("cubeWarfareHud:leader")
              }), (0, tD.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: cD(mD[1])
              })]
            }), (0, tD.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: mD[2]
            })]
          }), (0, tD.jsx)(mE, {
            score: mD[2],
            target: DD.target
          })]
        })]
      })
    }

    function mE(DD) {
      let {
        score: ED,
        target: aD
      } = DD;
      return (0, tD.jsx)("div", {
        className: uD()("CubeWarfareStrip", {
          Progress: aD > 0
        }),
        children: aD > 0 && (0, tD.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,ED/aD)})`
          }
        })
      })
    }
    var kE = aD(43128);
    const TE = (0, cD.memo)((function(DD) {
      let {
        wire: ED
      } = DD;
      const {
        isTouchScreen: aD
      } = (0, iD.n)(["isTouchScreen"]);
      return aD ? (0, tD.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, tD.jsx)(vE, {
          wire: ED,
          touch: !0
        })
      }) : (0, tD.jsx)(kE.e, {
        placement: "bottomLeft",
        children: (0, tD.jsx)(vE, {
          wire: ED
        })
      })
    }));

    function vE(DD) {
      let {
        wire: ED,
        touch: aD = !1
      } = DD;
      const {
        t: cD
      } = (0, CD.H)(), mD = ED[11], kD = ED[12], TD = kD.findIndex((DD => {
        let [, ED] = DD;
        return mD < ED
      }));
      return (0, tD.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, tD.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, tD.jsx)(yD.e, {
            name: "crosshairs"
          }), mD]
        }), kD.map(((DD, ED) => {
          let [vD, nD, sD, ID, SD] = DD;
          const CD = mD >= nD,
            FD = 0 === ED ? 0 : kD[ED - 1][1],
            jD = CD ? 1 : ED === TD ? Math.max(0, (mD - FD) / (nD - FD)) : 0;
          return (0, tD.jsxs)("div", {
            className: uD()("CubeWarfarePerk", {
              Active: SD,
              Reached: CD,
              Next: ED === TD
            }),
            children: [(0, tD.jsxs)(ZD.c, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!CD && (0, tD.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${jD})`
                }
              }), (0, tD.jsx)(yD.e, {
                name: ID || "lock"
              })]
            }), (0, tD.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, tD.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: sD || cD("cubeWarfareHud:tier", {
                  tier: vD
                })
              }), (0, tD.jsxs)("small", {
                children: [CD && cD(SD ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !CD && !aD && cD("cubeWarfareHud:toGo", {
                  count: nD - mD
                }), !CD && aD && (0, tD.jsxs)(tD.Fragment, {
                  children: [(0, tD.jsx)(yD.e, {
                    name: "crosshairs"
                  }), " ", nD]
                })]
              })]
            })]
          }, vD)
        }))]
      })
    }
    var nE = aD(66343);
    const sE = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function IE(DD) {
      let {
        store: ED
      } = DD;
      const aD = CE((0, GD.f)(ED, "kill"), 2500),
        cD = (0, jD.o)();
      return aD ? (0, tD.jsx)(yE, {
        victimName: cD(aD.wire[2]),
        headshot: aD.wire[4],
        killsThisLife: aD.wire[5],
        gold: aD.wire[6]
      }, aD.seq) : null
    }

    function uE(DD) {
      let {
        store: ED
      } = DD;
      const aD = CE((0, GD.f)(ED, "tier"), 3500);
      return aD ? (0, tD.jsx)(SE, {
        tier: aD.wire[1],
        perk: aD.wire[2],
        icon: aD.wire[3]
      }, aD.seq) : null
    }

    function yE(DD) {
      let {
        victimName: ED,
        headshot: aD,
        killsThisLife: cD,
        gold: mD
      } = DD;
      const {
        t: kD
      } = (0, CD.H)(), TD = sE[Math.min(cD, sE.length - 1)];
      return (0, tD.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [TD && (0, tD.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: kD(TD)
        }), (0, tD.jsxs)(ZD.c, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, tD.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: kD("cubeWarfareHud:eliminated")
          }), (0, tD.jsx)("span", {
            className: "CubeWarfareKillName",
            children: ED
          })]
        }), (0, tD.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [mD > 0 && (0, tD.jsxs)(ZD.c, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${mD}`, (0, tD.jsx)(yD.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), aD && (0, tD.jsxs)(ZD.c, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, tD.jsx)(yD.e, {
              name: "crosshairs"
            }), kD("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function SE(DD) {
      let {
        tier: ED,
        perk: aD,
        icon: cD
      } = DD;
      const {
        t: mD
      } = (0, CD.H)();
      return (0, tD.jsxs)(ZD.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, tD.jsx)(ZD.c, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, tD.jsx)(yD.e, {
            name: cD || "crosshairs"
          })
        }), (0, tD.jsxs)("div", {
          children: [(0, tD.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: mD("cubeWarfareHud:tierReached", {
              tier: ED
            })
          }), (0, tD.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: aD ? mD("cubeWarfareHud:perkActive", {
              perk: aD
            }) : mD("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function CE(DD, ED) {
      return (0, nE.b)(DD ? DD.at + ED : 0), DD && performance.now() - DD.at < ED ? DD : null
    }

    function FE() {
      var DD, ED;
      const aD = null === (DD = (0, fD.l)("currencyAmounts")) || void 0 === DD || null === (ED = DD.gold) || void 0 === ED ? void 0 : ED.amount,
        [mD, kD] = (0, cD.useState)(0),
        TD = (0, cD.useRef)(aD);
      return (0, cD.useEffect)((() => {
        void 0 !== aD && void 0 !== TD.current && aD > TD.current && kD((DD => DD + 1)), TD.current = aD
      }), [aD]), void 0 === aD ? null : (0, tD.jsx)(kE.e, {
        placement: "statBars",
        children: (0, tD.jsxs)(ZD.c, {
          level: 3,
          surface: "hud",
          className: uD()("CubeWarfareWallet SmallTextBold", {
            Bump: mD > 0
          }),
          children: [(0, tD.jsx)(yD.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), aD]
        }, mD)
      })
    }

    function jE(DD) {
      let {
        endsAt: ED
      } = DD;
      return 0 === ED ? null : (0, tD.jsx)(eE, {
        endsAt: ED
      }, ED)
    }

    function VE(DD) {
      let {
        endsAt: ED
      } = DD;
      return (0, nE.b)(ED), ED <= performance.now() ? null : (0, tD.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function eE(DD) {
      let {
        endsAt: ED
      } = DD;
      const {
        t: aD
      } = (0, CD.H)(), [mD] = (0, cD.useState)((() => Math.max(0, ED - performance.now())));
      return (0, nE.b)(ED), ED <= performance.now() ? null : (0, tD.jsxs)(ZD.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, tD.jsx)(yD.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, tD.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [aD("cubeWarfareHud:spawnProtected"), (0, tD.jsx)("small", {
            children: aD("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, tD.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${mD}ms`
          }
        })]
      })
    }
    var bE = aD(66336),
      WE = aD(2734);
    const wE = DD => {
      var ED;
      const aD = null === (ED = DD.attributes.customAttributes) || void 0 === ED ? void 0 : ED.shotsLeft;
      return "number" === typeof aD && DD.clipSize ? (0, tD.jsx)(ME, {
        item: DD,
        shotsLeft: aD,
        clipSize: DD.clipSize
      }) : null
    };

    function ME(DD) {
      let {
        item: ED,
        shotsLeft: aD,
        clipSize: mD
      } = DD;
      const {
        t: kD
      } = (0, CD.H)(), TD = function(DD, ED, aD) {
        const [mD, kD] = (0, cD.useState)(null), TD = (0, cD.useRef)(DD), vD = (0, cD.useRef)(0);
        return (0, zD.e)("middleScreenBarInitiate", (DD => {
          let {
            duration: aD
          } = DD;
          aD >= 400 && TD.current < ED && kD({
            key: ++vD.current,
            ms: aD
          })
        })), (0, zD.e)("middleScreenBarRemove", (() => {
          kD(null)
        })), (0, cD.useEffect)((() => {
          const ED = DD > TD.current;
          TD.current = DD, ED && kD(null)
        }), [DD]), (0, cD.useEffect)((() => {
          kD(null)
        }), [aD]), (0, cD.useEffect)((() => {
          if (!mD) return;
          const DD = window.setTimeout((() => {
            kD(null)
          }), mD.ms);
          return () => {
            window.clearTimeout(DD)
          }
        }), [mD]), mD
      }(aD, mD, ED.instance), vD = aD <= Math.ceil(.25 * mD);
      return (0, tD.jsx)(kE.e, {
        placement: "statBars",
        children: (0, tD.jsxs)(ZD.c, {
          level: 3,
          surface: "hud",
          className: uD()("CubeWarfareAmmo", {
            Low: vD,
            Reloading: null !== TD
          }),
          children: [null === TD && (0, tD.jsxs)(tD.Fragment, {
            children: [(0, tD.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: aD
            }), (0, tD.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${mD}`
            })]
          }), null !== TD && (0, tD.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [kD("cubeWarfareHud:reloading"), (0, tD.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${TD.ms}ms`
              }
            }, TD.key)]
          }), (0, tD.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, tD.jsx)(gD.e, {
              itemName: ED.name,
              amount: 0,
              gunTransform: "none"
            })
          }), vD && null === TD && (0, tD.jsx)(WE.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function AE(DD) {
      let {
        store: ED
      } = DD;
      const aD = (0, GD.f)(ED, "hud"),
        mD = (0, GD.f)(ED, "leaderboard"),
        kD = (0, jD.m)();
      ! function(DD) {
        (0, cD.useEffect)((() => {
          const ED = (0, UD.z)({
              headshot: (ED, aD) => {
                var cD;
                const mD = performance.now(),
                  kD = DD.get("killfeed").findLast((DD => {
                    let {
                      at: cD,
                      wire: kD
                    } = DD;
                    return kD[0] === ED && kD[1] === aD && mD - cD < 3e3
                  }));
                return null !== (cD = null === kD || void 0 === kD ? void 0 : kD.wire[3]) && void 0 !== cD && cD
              },
              streakLabel: DD => `\xd7${DD}`
            }),
            aD = (0, UD.w)(wE);
          return () => {
            ED(), aD()
          }
        }), [DD])
      }(ED);
      const TD = aD.wire;
      if (!TD || "match" !== TD[1] || kD) return null;
      const vD = !TD[7];
      return (0, tD.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, tD.jsx)(dD, {
          wire: TD,
          endsAt: aD.endsAt,
          leaderboard: mD
        }), vD && (0, tD.jsxs)(tD.Fragment, {
          children: [(0, tD.jsx)(TE, {
            wire: TD
          }), (0, tD.jsx)(PE, {
            store: ED,
            protectionEndsAt: aD.spawnProtectionEndsAt
          }), (0, tD.jsx)(FE, {}), (0, tD.jsx)(VE, {
            endsAt: aD.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function PE(DD) {
      let {
        store: ED,
        protectionEndsAt: aD
      } = DD;
      const {
        isTouchScreen: cD
      } = (0, iD.n)(["isTouchScreen"]), mD = (0, zD.i)("aimingOverlay", "none"), kD = (0, tD.jsx)(jE, {
        endsAt: aD
      }), TD = (0, tD.jsx)(uE, {
        store: ED
      }), vD = (0, tD.jsx)(IE, {
        store: ED
      });
      if (!cD) return (0, tD.jsxs)(bE.b, {
        place: "OverHotbar",
        children: [kD, TD, vD]
      });
      const nD = "sniper" === mD;
      return (0, tD.jsxs)(tD.Fragment, {
        children: [(0, tD.jsxs)(bE.b, {
          place: "AboveCrosshair",
          hidden: nD,
          children: [kD, vD]
        }), (0, tD.jsx)(bE.b, {
          place: "BelowCrosshair",
          hidden: nD,
          children: TD
        })]
      })
    }
    var NE = aD(66356),
      GE = aD(442),
      tE = aD(1407),
      KE = aD(2012),
      HE = aD(66362),
      QE = aD(66349);

    function rE(DD) {
      var ED;
      let {
        store: aD,
        variation: cD,
        state: mD
      } = DD;
      const {
        t: kD
      } = (0, CD.H)(), TD = (0, GD.f)(aD, "death"), vD = (0, GD.f)(aD, "leaderboard"), nD = (0, jD.o)(), sD = (0, QE.d)(TD, mD.alive), [, ID, uD, SD, FD, VD, WD, wD, MD] = null !== sD && void 0 !== sD ? sD : [], AD = "player" === ID && "" !== uD, PD = null === (ED = vD.find((DD => DD[0] === uD))) || void 0 === ED ? void 0 : ED[2];
      return (0, tD.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": AD && PD ? bD(PD, cD) : void 0
        },
        children: [(0, tD.jsx)(HE.c, {
          killerId: AD && null !== uD && void 0 !== uD ? uD : null,
          eyebrow: AD && kD(`${eD}killedBy`),
          title: AD ? nD(null !== SD && void 0 !== SD ? SD : "") : kD(qE(ID)),
          detail: FD && (0, tD.jsxs)(tD.Fragment, {
            children: [(0, tD.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, tD.jsx)(gD.e, {
                itemName: FD,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, tD.jsx)("span", {
              children: FD
            }), VD && (0, tD.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, tD.jsx)(yD.e, {
                name: "crosshairs"
              }), " ", kD(`${eD}headshot`)]
            })]
          }),
          state: mD
        }), sD && (0, tD.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, tD.jsx)(jD.j, {
            surface: "card",
            value: String(WD),
            label: kD(`${eD}killsThisLife`)
          }), (0, tD.jsx)(jD.j, {
            surface: "card",
            icon: (0, tD.jsx)(yD.e, {
              name: "crosshairs"
            }),
            value: String(wD),
            label: kD(`${eD}streakPoints`)
          }), (0, tD.jsx)(jD.j, {
            surface: "card",
            icon: (0, tD.jsx)(yD.e, {
              name: "coins"
            }),
            value: `+${MD}`,
            label: kD(`${eD}goldEarned`),
            gold: !0
          })]
        }), (0, tD.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, tD.jsx)(KE.h, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              tE.f.openPage(GE.p.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, tD.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [kD(`${eD}changeLoadout`), (0, tD.jsx)(WE.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, tD.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: mD.status
          })]
        })]
      })
    }

    function qE(DD) {
      switch (DD) {
        case "self":
          return `${eD}diedSelf`;
        case "void":
          return `${eD}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var BE = aD(2820);
    const JE = [1, 0, 2],
      RE = [`${eD}place1`, `${eD}place2`, `${eD}place3`],
      XE = [`${eD}place1Short`, `${eD}place2Short`, `${eD}place3Short`],
      oE = {
        streak: `${eD}reasonTimeUp_streak`,
        diamonds: `${eD}reasonTimeUp_diamonds`,
        kills: `${eD}reasonTimeUp_kills`
      },
      LE = {
        streak: null,
        diamonds: `${eD}reasonTarget_diamonds`,
        kills: `${eD}reasonTarget_kills`
      };

    function xE(DD) {
      let {
        store: ED
      } = DD;
      const aD = (0, GD.f)(ED, "roundEnd"),
        cD = (0, GD.f)(ED, "hud").wire,
        mD = (0, BE.j)("localPlayerAlive"),
        kD = (0, SD.i)(aD.lobbyAt),
        TD = (0, jD.m)();
      return "roundEnd" !== aD.wire[0] || !cD || !mD || kD <= 0 || TD ? null : (0, tD.jsx)(iE, {
        wire: aD.wire,
        hud: cD,
        lobbyAt: aD.lobbyAt,
        secondsLeft: kD
      }, aD.lobbyAt)
    }
    const iE = (0, cD.memo)((function(DD) {
      let {
        wire: ED,
        hud: aD,
        lobbyAt: mD,
        secondsLeft: kD
      } = DD;
      const {
        t: TD
      } = (0, CD.H)(), [vD] = (0, cD.useState)((() => Math.max(0, mD - performance.now()))), nD = (0, jD.o)(), [, sD, ID, SD, , FD, VD, bD, MD, AD, , PD, GD, KD, HD, QD, rD, qD] = ED, [, , BD, JD, , RD, XD, oD] = aD, LD = "tdm" === BD, xD = DD => DD === XD ? TD(`${eD}teamYours`, {
        team: TD(wD[DD])
      }) : TD(wD[DD]);
      return (0, tD.jsxs)("div", {
        className: uD()("ShootingResults", "win" === sD ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${qD}ms`,
          "--lobbyElapsedMs": `${Math.max(0,qD-vD)}ms`
        },
        children: [(0, tD.jsx)(jD.f, {
          children: zE(TD, ED, LD, oD, nD)
        }), (0, tD.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [LD && (0, tD.jsxs)(tD.Fragment, {
            children: [(0, tD.jsx)("span", {
              className: "ShootingResultsTeam",
              children: xD("Red")
            }), (0, tD.jsx)("b", {
              style: WD("Red", "tdm"),
              children: bD
            }), (0, tD.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, tD.jsx)("b", {
              style: WD("Blue", "tdm"),
              children: MD
            }), (0, tD.jsx)("span", {
              className: "ShootingResultsTeam",
              children: xD("Blue")
            })]
          }), !LD && ("win" === sD || "" !== FD) && (0, tD.jsxs)(tD.Fragment, {
            children: [(0, tD.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === sD ? TD(`${eD}youWonWith`) : TD(`${eD}playerWonWith`, {
                name: nD(FD)
              })
            }), (0, tD.jsx)("b", {
              style: WD(SD, "ffa"),
              children: AD
            })]
          })]
        }), (0, tD.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: fE(TD, VD, LD, ND(JD), RD)
        }), PD.length > 0 && (0, tD.jsx)("div", {
          className: "ShootingResultsPodium",
          children: JE.filter((DD => DD < PD.length)).map((DD => (0, tD.jsx)(lE, {
            entry: PD[DD],
            place: DD,
            mvp: PD[DD][0] === GD,
            tdm: LD
          }, DD)))
        }), !oD && (0, tD.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, tD.jsx)(jD.j, {
            surface: "hud",
            value: String(KD),
            label: TD(`${eD}kills`)
          }), (0, tD.jsx)(jD.j, {
            surface: "hud",
            value: String(HD),
            label: TD(`${eD}deaths`)
          }), (0, tD.jsx)(jD.j, {
            surface: "hud",
            icon: (0, tD.jsx)(yD.e, {
              name: "crosshairs"
            }),
            value: String(QD),
            label: TD(`${eD}bestStreak`)
          }), (0, tD.jsx)(jD.j, {
            surface: "hud",
            icon: (0, tD.jsx)(yD.e, {
              name: "coins"
            }),
            value: `+${rD}`,
            label: TD(`${eD}goldEarned`),
            gold: !0
          })]
        }), (0, tD.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, tD.jsx)("span", {
            children: TD(`${eD}backToLobby`, {
              seconds: String(kD)
            })
          }), (0, tD.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, tD.jsx)("i", {})
          })]
        })]
      })
    }));

    function zE(DD, ED, aD, cD, mD) {
      const [, kD, TD, vD, , nD] = ED;
      return cD && aD ? DD(`${eD}teamWins`, {
        team: AD(vD) ? DD(wD[vD]) : vD
      }) : cD ? "" === nD ? DD(`${eD}matchOver`) : DD(`${eD}playerWins`, {
        name: mD(nD)
      }) : "win" === kD ? DD(`${eD}victory`) : aD || 0 === TD ? DD(`${eD}defeat`) : TD <= RE.length ? DD(RE[TD - 1]) : DD(`${eD}placeNth`, {
        place: String(TD)
      })
    }

    function fE(DD, ED, aD, cD, mD) {
      switch (ED) {
        case "timeUp":
          return DD(oE[cD]);
        case "target": {
          const ED = LE[cD];
          return ED && mD > 0 ? DD(ED, {
            target: String(mD)
          }) : DD(`${eD}reasonTarget`)
        }
        case "lastTeam":
          return DD(aD ? `${eD}reasonLastTeam` : `${eD}reasonLastPlayer`)
      }
    }

    function lE(DD) {
      let {
        entry: ED,
        place: aD,
        mvp: cD,
        tdm: mD
      } = DD;
      const {
        t: kD
      } = (0, CD.H)(), TD = (0, jD.o)(), [vD, nD, sD, ID, SD] = ED, FD = (0, jD.l)();
      return (0, tD.jsxs)(ZD.c, {
        level: 3,
        surface: "page",
        className: uD()("ShootingPodiumCard", `Place${aD+1}`, {
          Mvp: cD,
          Mine: vD === FD,
          Team: mD
        }),
        style: mD ? WD(sD, "tdm") : void 0,
        children: [cD && (0, tD.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, tD.jsx)(yD.e, {
            name: "crown"
          })
        }), (0, tD.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, tD.jsx)(jD.e, {
            playerId: vD
          })
        }), (0, tD.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [kD(XE[aD]), cD && ` \xb7 ${kD(`${eD}mvp`)}`]
        }), (0, tD.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: TD(nD)
        }), (0, tD.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: kD(`${eD}podiumStats`, {
            kills: String(ID),
            score: String(SD)
          })
        })]
      })
    }

    function hE(DD) {
      var ED, aD;
      let {
        store: mD,
        variation: kD
      } = DD;
      const vD = "lobby" !== (null !== (ED = null === (aD = (0, GD.f)(mD, "hud").wire) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : "lobby");
      return (0, NE.b)(vD), (0, cD.useEffect)((() => (0, TD.Q)((DD => (0, tD.jsx)(rE, {
        store: mD,
        variation: kD,
        state: DD
      })))), [mD, kD]), (0, tD.jsx)(xE, {
        store: mD
      })
    }

    function YE(DD) {
      return (0, tD.jsxs)(tD.Fragment, {
        children: [(0, tD.jsx)(AE, {
          ...DD
        }), (0, tD.jsx)(hE, {
          ...DD
        }), (0, tD.jsx)(LD, {
          ...DD
        }), (0, tD.jsx)(hD, {
          ...DD
        })]
      })
    }
    const UE = "CubeWarfareUi",
      pE = "CubeWarfareFfa",
      gE = function(DD, ED, aD, kD) {
        let {
          localPlayerId: ID
        } = kD;
        const uD = new JD,
          yD = "tdm" === aD ? "tdm" : "ffa";
        let SD = null,
          CD = null,
          FD = null;
        return {
          onCreate: DD => {
            document.body.classList.add(UE), document.body.classList.toggle(pE, "ffa" === yD), CD = new nD.e(DD, ID), FD = (0, sD.e)(DD), SD = (0, TD.S)((0, cD.createElement)(cD.Fragment, null, (0, cD.createElement)(vD.d, {
              controller: CD
            }), (0, cD.createElement)(YE, {
              store: uD,
              votes: FD,
              variation: yD
            })), {
              content: (0, cD.createElement)(QD, {
                store: uD,
                variation: yD
              })
            })
          },
          onClose: () => {
            var DD, ED, aD;
            document.body.classList.remove(UE, pE), null === (DD = SD) || void 0 === DD || DD(), SD = null, null === (ED = CD) || void 0 === ED || ED.dispose(), CD = null, null === (aD = FD) || void 0 === aD || aD.dispose(), FD = null
          },
          onAfterRender: (DD, ED) => {
            var aD;
            null === (aD = CD) || void 0 === aD || aD.frame(ED.cameraHeading)
          },
          onReceivedMessageFromServer: (DD, ED) => {
            if (uD.Wy(DD, ED), DD === mD) {
              var aD;
              const DD = uD.get("lobby").wire;
              null === (aD = FD) || void 0 === aD || aD.onCards("lobby" === DD[0] ? DD[9] : [])
            }
          }
        }
      }
  },
  66612: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD
    });
    var cD = aD(70),
      mD = aD(1435);
    const kD = (0, cD.memo)((function(DD) {
      let {
        controller: ED
      } = DD;
      return (0, mD.jsxs)("div", {
        className: "DamageFeedback",
        ref: ED.bindElement,
        children: [(0, mD.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, mD.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, mD.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66607: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD
    });
    var cD = aD(4976),
      mD = aD(28);
    const kD = "DamageFeedbackArcsShown",
      TD = "DamageFeedbackLowShown",
      vD = .45,
      nD = .2;
    class sD {
      constructor(DD, ED) {
        let {
          arcs: aD = !0,
          edgeGlow: cD = !0,
          lowHealthShade: kD = !0,
          enabled: TD = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = DD, this.localPlayerId = ED, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Xk = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = DD => {
          var ED, aD;
          this.clearHits(), this.root = DD, this.lowLayer = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.querySelector(".DamageFeedbackLow")) && void 0 !== ED ? ED : null, this.arcLayer = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".DamageFeedbackArcs")) && void 0 !== aD ? aD : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: aD,
          edgeGlow: cD,
          lowHealthShade: kD
        }, this.enabled = TD, this.token = mD.l.subscribe("damagedByOtherPlayer", (DD => {
          let {
            direction: ED,
            Jk: aD
          } = DD;
          this.onHurt(ED, aD)
        })), this.syncHealth(), this.showBodyClasses()
      }
      nG(DD) {
        DD !== this.enabled && (this.enabled = DD, this.showBodyClasses(), DD || this.clearHits(), this.showRoot())
      }
      frame(DD) {
        this.syncHealth(), this.cameraHeading = DD;
        for (const ED of this.arcs) this.drawArcAngle(ED)
      }
      dispose() {
        mD.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(kD, TD)
      }
      showBodyClasses() {
        document.body.classList.toggle(kD, this.enabled && this.parts.arcs), document.body.classList.toggle(TD, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var DD;
        const ED = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          aD = null !== (DD = null === ED || void 0 === ED ? void 0 : ED.watchingId) && void 0 !== DD ? DD : null;
        aD !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = aD);
        const mD = (0, cD.i)(ED, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          kD = (0, cD.i)(ED, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          TD = (0, cD.i)(ED, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(mD, this.readHealth) && Object.is(kD, this.readShield) && Object.is(TD, this.readMaxHealth)) return;
        if (this.readHealth = mD, this.readShield = kD, this.readMaxHealth = TD, null === mD || void 0 === mD || !TD) return this.lastHealthPool = null, this.maxHealth = null, this.Xk = 1, this.dead = !1, void this.drawLow();
        const vD = mD + (null !== kD && void 0 !== kD ? kD : 0);
        if (null !== this.lastHealthPool && vD < this.lastHealthPool) {
          const DD = performance.now(),
            ED = (this.lastHealthPool - vD) / TD;
          this.lastDrop = DD - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ED,
            at: this.lastDrop.at
          } : {
            frac: ED,
            at: DD
          }
        }
        this.dead = mD <= 0, this.dead && this.clearHits(), this.lastHealthPool = vD, this.maxHealth = TD, this.Xk = mD > 0 ? mD / TD : 1, this.drawLow()
      }
      onHurt(DD, ED) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const aD = Math.min(1, this.takeDamageFrac(ED) / .3);
        null !== DD && this.parts.arcs && this.showArc(DD, aD), this.parts.edgeGlow && this.flashEdge(null === DD ? null : DD - this.cameraHeading, .4 + .6 * aD)
      }
      takeDamageFrac(DD) {
        if (void 0 !== DD && this.maxHealth) return DD / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ED
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ED
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const DD = uD((vD - this.Xk) / .25),
          ED = uD((nD - this.Xk) / .15000000000000002),
          aD = this.Xk < vD;
        this.lowLayer.classList.toggle("Active", aD), this.lowLayer.classList.toggle("Critical", this.Xk < nD), this.lowLayer.style.opacity = String(aD ? .55 + .3 * DD + .15 * ED : 0)
      }
      showArc(DD, ED) {
        var aD, cD;
        if (!this.arcLayer) return;
        let mD = this.arcs.find((ED => ID(ED.direction, DD) < .6));
        if (!mD) {
          const ED = document.createElement("div");
          ED.className = "DamageFeedbackArc", ED.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ED), mD = {
            element: ED,
            direction: DD,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(mD)
        }
        mD.direction = DD, this.drawArcAngle(mD);
        const kD = mD.fade ? Number(getComputedStyle(mD.element).opacity) : 0;
        null === (aD = mD.fade) || void 0 === aD || aD.cancel(), null === (cD = mD.pop) || void 0 === cD || cD.cancel(), mD.element.style.opacity = "1";
        const TD = mD.element.animate([{
          opacity: kD
        }, {
          opacity: 1
        }], 144);
        mD.fade = TD, mD.pop = mD.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ED
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const vD = mD;
        TD.onfinish = () => {
          if (vD.fade !== TD) return;
          const DD = vD.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          DD.startTime = TD.startTime, vD.fade = DD, DD.onfinish = () => {
            vD.fade === DD && (vD.element.remove(), yD(this.arcs, vD))
          }
        }
      }
      drawArcAngle(DD) {
        const ED = DD.direction - this.cameraHeading;
        (null === DD.drawnAngle || Math.abs(ED - DD.drawnAngle) > .005) && (DD.drawnAngle = ED, DD.element.style.rotate = `${ED}rad`)
      }
      flashEdge(DD, ED) {
        var aD, cD, mD;
        if (!this.root) return;
        let kD = this.flashes.find((ED => null === ED.angle || null === DD ? ED.angle === DD : ID(ED.angle, DD) < .5));
        if (!kD) {
          const ED = document.createElement("div");
          ED.className = "DamageFeedbackFlash";
          const aD = ED.appendChild(document.createElement("div"));
          aD.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ED, this.arcLayer), kD = {
            element: ED,
            glow: aD,
            angle: DD,
            level: 0,
            animation: null
          }, this.flashes.push(kD)
        }
        const TD = null === (aD = kD.animation) || void 0 === aD || null === (cD = aD.effect) || void 0 === cD ? void 0 : cD.getComputedTiming().progress,
          vD = null === TD || void 0 === TD ? 0 : kD.level * (1 - TD);
        kD.level = Math.min(1, Math.max(ED, vD + .6 * ED)), kD.angle = DD;
        const {
          x: nD,
          y: sD,
          rx: uD,
          ry: SD
        } = function(DD, ED) {
          const aD = window.innerWidth,
            cD = window.innerHeight;
          if (null === DD) return {
            x: aD / 2,
            y: cD / 2,
            rx: 0,
            ry: 0
          };
          const mD = Math.sin(DD),
            kD = -Math.cos(DD),
            TD = aD / 2 / Math.max(1e-6, Math.abs(mD)),
            vD = cD / 2 / Math.max(1e-6, Math.abs(kD)),
            nD = Math.min(TD, vD),
            sD = Math.round(aD / 2 + mD * nD),
            ID = Math.round(cD / 2 + kD * nD),
            uD = cD / 100 * (.85 + .25 * ED),
            yD = TD <= vD,
            SD = Math.round((yD ? 30 : 74) * uD),
            CD = Math.round((yD ? 58 : 26) * uD);
          return {
            x: sD,
            y: ID,
            rx: SD,
            ry: CD
          }
        }(DD, kD.level), {
          style: CD
        } = kD.glow;
        kD.glow.classList.toggle("Everywhere", null === DD), CD.setProperty("--glowX", `${nD}px`), CD.setProperty("--glowY", `${sD}px`), CD.setProperty("--glowRx", `${uD}px`), CD.setProperty("--glowRy", `${SD}px`), kD.element.style.transformOrigin = `${nD}px ${sD}px`, null === (mD = kD.animation) || void 0 === mD || mD.cancel();
        const FD = kD.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: kD.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * kD.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * kD.level
        });
        kD.animation = FD;
        const jD = kD;
        FD.onfinish = () => {
          jD.animation === FD && (jD.element.remove(), yD(this.flashes, jD))
        }
      }
      clearHits() {
        for (const cD of this.arcs) {
          var DD, ED;
          null === (DD = cD.fade) || void 0 === DD || DD.cancel(), cD.fade = null, null === (ED = cD.pop) || void 0 === ED || ED.cancel(), cD.element.remove()
        }
        this.arcs.length = 0;
        for (const cD of this.flashes) {
          var aD;
          null === (aD = cD.animation) || void 0 === aD || aD.cancel(), cD.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function ID(DD, ED) {
      return Math.abs(Math.atan2(Math.sin(DD - ED), Math.cos(DD - ED)))
    }

    function uD(DD) {
      return Math.max(0, Math.min(1, DD))
    }

    function yD(DD, ED) {
      const aD = DD.indexOf(ED); - 1 !== aD && DD.splice(aD, 1)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);