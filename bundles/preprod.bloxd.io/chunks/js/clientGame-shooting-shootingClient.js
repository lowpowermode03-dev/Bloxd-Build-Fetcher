export const id = 31;
export const ids = [31];
export const modules = {
  65970: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => wu
    });
    var ei = Ui(80);
    const Ri = "shootingLobby",
      Wi = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var mi = Ui(4573),
      li = Ui(65719),
      Gi = Ui(65715),
      Ii = Ui(65337),
      vi = Ui(1320),
      Si = Ui.n(vi),
      Pi = Ui(1845),
      Di = Ui(42359),
      Zi = Ui(1470),
      Xi = Ui(65347),
      Qi = Ui(65353),
      zi = Ui(171);
    const Yi = "shootingOverlays:";

    function di(ii, ui) {
      var Ui;
      return "tdm" === ui && Ti(ii) ? Wi[ii] : null !== (Ui = (0, zi.lb)(ii)) && void 0 !== Ui ? Ui : "#ffffff"
    }

    function si(ii, ui) {
      return {
        "--team": di(ii, ui)
      }
    }
    const Oi = {
        Red: `${Yi}teamRed`,
        Blue: `${Yi}teamBlue`
      },
      ti = {
        diamonds: `${Yi}mutation_diamonds`,
        explosives: `${Yi}mutation_explosives`,
        gungame: `${Yi}mutation_gungame`
      };

    function Ti(ii) {
      return Object.hasOwn(Wi, ii)
    }
    const qi = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function gi(ii) {
      return qi[ii]
    }
    var ri = Ui(65361),
      ki = Ui(1366);
    const ji = ["Red", "Blue"],
      ni = {
        streak: `${Yi}scoreIs_streak`,
        diamonds: `${Yi}scoreIs_diamonds`,
        kills: `${Yi}scoreIs_kills`
      };

    function Vi(ii) {
      var ui;
      let {
        store: Ui,
        variation: ei
      } = ii;
      const {
        t: Ri
      } = (0, Zi.H)(), Wi = (0, ri.h)(Ui, "leaderboard"), mi = (0, ri.h)(Ui, "hud"), [, li = "lobby", , Gi = "normal", , , Ii = "", , , vi = null] = null !== (ui = mi.wire) && void 0 !== ui ? ui : [], zi = (0, Di.h)("match" === li ? mi.endsAt : 0), di = (0, Qi.l)(), si = "tdm" === ei, Ti = "normal" === Gi ? null : ti[Gi], qi = "Blue" === Ii ? [...ji].reverse() : ji, Vi = ii => "tdm" !== (null === vi || void 0 === vi ? void 0 : vi[0]) ? 0 : "Red" === ii ? vi[1] : vi[2];
      return (0, ki.jsxs)(Xi.l, {
        titleId: "shootingBoardTitle",
        title: Ri(si ? `${Yi}teamDeathmatch` : `${Yi}freeForAll`),
        className: Si()({
          ShootingBoardFfa: !si
        }),
        meta: (0, ki.jsxs)(ki.Fragment, {
          children: [Ti && (0, ki.jsx)("span", {
            children: Ri(Ti)
          }), "match" === li && (0, ki.jsxs)("span", {
            children: [(0, ki.jsx)(Pi.e, {
              name: "stopwatch"
            }), " ", (0, Di.d)(zi)]
          })]
        }),
        footer: (0, ki.jsxs)(ki.Fragment, {
          children: [(0, ki.jsx)("span", {
            children: Ri(ni[gi(Gi)])
          }), (0, ki.jsx)("span", {
            children: Ri(`${Yi}kdLegend`)
          })]
        }),
        children: [si && qi.map((ii => (0, ki.jsx)(Hi, {
          title: Ri(Oi[ii]),
          team: {
            id: ii,
            score: Vi(ii),
            mine: ii === Ii
          },
          rows: Wi.filter((ui => ui[2] === ii)),
          localId: di
        }, ii))), !si && (0, ki.jsx)(Hi, {
          title: Ri(`${Yi}players`),
          team: null,
          rows: Wi,
          localId: di
        })]
      })
    }

    function Hi(ii) {
      let {
        title: ui,
        team: Ui,
        rows: ei,
        localId: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Zi.H)(), mi = (0, Qi.p)(), li = [{
        key: "name",
        header: (0, ki.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, ki.jsxs)("span", {
            children: [ui, (null === Ui || void 0 === Ui ? void 0 : Ui.mine) && (0, ki.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Wi(`${Yi}you`)]
            })]
          }), Ui && (0, ki.jsx)("b", {
            children: Ui.score
          })]
        })
      }, {
        key: "kills",
        header: (0, ki.jsx)("abbr", {
          title: Wi(`${Yi}kills`),
          children: Wi(`${Yi}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, ki.jsx)("abbr", {
          title: Wi(`${Yi}deaths`),
          children: Wi(`${Yi}deathsShort`)
        })
      }, {
        key: "score",
        header: Wi(`${Yi}score`)
      }];
      return (0, ki.jsx)(Xi.i, {
        columns: li,
        teamStyle: Ui ? si(Ui.id, "tdm") : void 0,
        rows: ei,
        getRowKey: ii => ii[0],
        renderRow: (ii, ui) => {
          const [ei, Wi, li, Gi, Ii, vi, Pi] = ii, Di = ui + 1;
          return (0, ki.jsx)(Xi.e, {
            playerId: ei,
            name: mi(Wi),
            mine: ei === Ri,
            dead: !Pi,
            style: Ui ? void 0 : si(li, "ffa"),
            lead: !Ui && (0, ki.jsx)("span", {
              className: Si()("ShootingBoardPlace", `Place${Di}`),
              children: Di
            }),
            values: [Gi, Ii, vi]
          })
        }
      })
    }
    var Ei = Ui(65367);

    function fi(ii) {
      return `shooting:${ii}`
    }
    class Ni extends ri.e {
      constructor() {
        super(fi, {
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
      oS(ii, ui) {
        switch (ii) {
          case "shootingHud":
            return this.receiveHud(ui), !0;
          case Ri: {
            const ii = ui;
            return this.set("lobby", {
              wire: ii,
              startsAt: "lobby" === ii[0] ? (0, Ei.b)(ii[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ii = ui;
            return this.set("roundEnd", {
              wire: ii,
              lobbyAt: "roundEnd" === ii[0] ? performance.now() + ii[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", ui), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(ui)]), !0;
          case "shootingEvent":
            return this.receiveEvent(ui), !0;
          default:
            return !1
        }
      }
      receiveHud(ii) {
        var ui;
        const Ui = this.get("hud"),
          ei = (null === (ui = Ui.wire) || void 0 === ui ? void 0 : ui[1]) === ii[1];
        Ui.wire && !ei && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ii,
          endsAt: (0, Ei.b)(ii[4], ei ? Ui.endsAt : 0),
          spawnProtectionEndsAt: 0 === ii[13] ? 0 : (0, Ei.b)(ii[13], Ui.spawnProtectionEndsAt)
        })
      }
      receiveEvent(ii) {
        switch (ii[0]) {
          case "kill":
            this.set("kill", this.entry(ii));
            break;
          case "tier":
            this.set("tier", this.entry(ii));
            break;
          case "death":
            this.set("death", this.entry(ii))
        }
      }
    }
    var yi = Ui(65374),
      Ki = Ui(65376),
      ci = Ui(65407);

    function oi(ii) {
      var ui;
      let {
        store: Ui,
        votes: ei,
        variation: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Zi.H)(), mi = (0, ri.h)(Ui, "lobby");
      if ("lobby" !== mi.wire[0]) return null;
      const li = mi.wire;
      return (0, ki.jsx)(yi.e, {
        status: (0, ki.jsx)(Fi, {
          wire: li,
          startsAt: mi.startsAt,
          variation: Ri
        }),
        cards: li[9].length > 0 && (0, ki.jsx)(ci.c, {
          maps: li[9],
          myVoteWeight: null !== (ui = li[10]) && void 0 !== ui ? ui : 1,
          mapAdd: li[11],
          votes: ei,
          imageDir: "shooting",
          mutationLabel: ii => "normal" === ii ? null : Wi(ti[ii])
        })
      })
    }
    const Fi = (0, ei.memo)((function(ii) {
      let {
        wire: ui,
        startsAt: Ui,
        variation: ei
      } = ii;
      const {
        t: Ri
      } = (0, Zi.H)(), [, Wi, , mi, li, Gi, Ii, vi, Si] = ui;
      return (0, ki.jsxs)(Ki.j, {
        waiting: "waiting" === Wi,
        startsAt: Ui,
        children: ["tdm" === ei && (0, ki.jsxs)(ki.Fragment, {
          children: [(0, ki.jsx)(Ki.d, {
            label: Ri(Oi.Blue),
            count: Ii,
            cap: vi,
            mine: "Blue" === Si,
            style: si("Blue", "tdm")
          }), (0, ki.jsx)(Ki.n, {
            onPad: "" !== Si
          }), (0, ki.jsx)(Ki.d, {
            label: Ri(Oi.Red),
            count: Gi,
            cap: vi,
            mine: "Red" === Si,
            style: si("Red", "tdm")
          })]
        }), "ffa" === ei && (0, ki.jsx)(Ki.h, {
          count: mi,
          max: li
        })]
      })
    }));
    var xi = Ui(22),
      ai = Ui(1928),
      Ai = Ui(42275),
      Mi = Ui(6929),
      bi = Ui(2778),
      Ji = Ui(1557),
      wi = Ui(65415);
    const Bi = (0, ei.memo)((function(ii) {
      let {
        wire: ui,
        endsAt: Ui,
        leaderboard: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Zi.H)(), {
        isTouchScreen: mi
      } = (0, xi.j)(["isTouchScreen"]), [li, Gi] = (0, ei.useState)(null), [Ii, vi] = (0, ei.useState)(null), {
        top: Si
      } = (0, Mi.M)(Ii, li, mi);
      (0, wi.e)(li, Si);
      const [, , Pi, Di, , Xi, Qi, zi, Yi, di, si] = ui, Oi = Xi > 0 ? Wi("cubeWarfareHud:firstTo", {
        target: Xi
      }) : Wi("cubeWarfareHud:timeLeft");
      return (0, ki.jsxs)("div", {
        ref: Gi,
        className: "CubeWarfareScoreBarContainer",
        style: null === Si ? void 0 : {
          top: Si
        },
        children: [(0, ki.jsxs)("div", {
          ref: vi,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === di[0] && (0, ki.jsx)(iu, {
            myTeam: Qi,
            redScore: di[1],
            blueScore: di[2],
            leaderboard: Ri,
            target: "diamonds" === Di ? Xi : 0,
            clock: (0, ki.jsx)(Ci, {
              endsAt: Ui,
              label: Oi
            })
          }), "ffa" === di[0] && (0, ki.jsx)(uu, {
            myTeam: Qi,
            myScore: Yi,
            myRank: di[1],
            playerCount: di[2],
            leader: di[3],
            second: di[4],
            spectating: zi,
            target: Xi,
            clock: (0, ki.jsx)(Ci, {
              endsAt: Ui,
              label: Oi
            })
          })]
        }), null !== si && (0, ki.jsxs)(Li, {
          children: [(0, ki.jsx)("span", {
            children: Wi("cubeWarfareHud:gungameKills", {
              kills: si[0],
              target: Xi
            })
          }), "" !== si[2] && (0, ki.jsxs)(ki.Fragment, {
            children: [(0, ki.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, ki.jsx)("span", {
              children: Wi("cubeWarfareHud:nextWeapon")
            }), (0, ki.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, ki.jsx)(bi.c, {
                itemName: si[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === si && "diamonds" === Di && (0, ki.jsxs)(Li, {
          children: [(0, ki.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, ki.jsx)(bi.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, ki.jsx)("span", {
            children: Wi("cubeWarfareHud:collectDiamonds")
          })]
        }), null === si && "diamonds" !== Di && "tdm" === Pi && !zi && (0, ki.jsxs)(Li, {
          children: [(0, ki.jsx)("span", {
            children: Wi("cubeWarfareHud:yourScore")
          }), (0, ki.jsx)("b", {
            children: Yi
          })]
        })]
      })
    }));

    function Li(ii) {
      let {
        children: ui
      } = ii;
      return (0, ki.jsx)(Ji.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: ui
      })
    }

    function Ci(ii) {
      let {
        endsAt: ui,
        label: Ui
      } = ii;
      const ei = (0, Di.h)(ui);
      return (0, ki.jsxs)(Ji.e, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, ki.jsx)("div", {
          className: Si()("CubeWarfareClockTime", {
            Urgent: ei < 60
          }),
          children: (0, Di.d)(ei)
        }), (0, ki.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Ui
        })]
      })
    }

    function iu(ii) {
      const {
        t: ui
      } = (0, Zi.H)(), Ui = ui => ii.leaderboard.filter((ii => ii[2] === ui)), ei = {
        team: "Red",
        name: ui(Oi.Red),
        score: ii.redScore,
        members: Ui("Red")
      }, Ri = {
        team: "Blue",
        name: ui(Oi.Blue),
        score: ii.blueScore,
        members: Ui("Blue")
      }, [Wi, mi] = "Blue" === ii.myTeam ? [Ri, ei] : [ei, Ri], li = (Ui, ei) => (0, ki.jsxs)(Ji.e, {
        level: 3,
        surface: "hud",
        className: Si()("CubeWarfareSide", ei, `Team-${Ui.team}`, {
          Mine: Ui.team === ii.myTeam
        }),
        style: si(Ui.team, "tdm"),
        children: [Ui.team === ii.myTeam && (0, ki.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: ui("shootingOverlays:you")
        }), (0, ki.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Ui.members.map((ii => {
            let [ui, , , , , , Ui] = ii;
            return (0, ki.jsx)("span", {
              className: Si()("CubeWarfareHead", {
                Dead: !Ui
              }),
              children: (0, ki.jsx)(Qi.e, {
                playerId: ui
              })
            }, ui)
          }))
        }), (0, ki.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, ki.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, ki.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Ui.name
            })
          }), (0, ki.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Ui.score
          })]
        }), (0, ki.jsx)(Uu, {
          score: Ui.score,
          target: ii.target
        })]
      });
      return (0, ki.jsxs)(ki.Fragment, {
        children: [li(Wi, "Left"), ii.clock, li(mi, "Right")]
      })
    }

    function uu(ii) {
      var ui;
      const {
        t: Ui
      } = (0, Zi.H)(), ei = (0, Qi.p)(), Ri = null !== (ui = ii.second) && void 0 !== ui ? ui : ii.spectating || ii.playerCount > 1 ? ii.leader : null;
      return (0, ki.jsxs)(ki.Fragment, {
        children: [!ii.spectating && (0, ki.jsxs)(Ji.e, {
          level: 3,
          surface: "hud",
          className: Si()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, zi.lb)(ii.myTeam)
          },
          children: [(0, ki.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Ui("shootingOverlays:you")
          }), (0, ki.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, ki.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, ki.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Ui("cubeWarfareHud:rank", {
                  rank: ii.myRank
                })
              })
            }), (0, ki.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ii.myScore
            })]
          }), (0, ki.jsx)(Uu, {
            score: ii.myScore,
            target: ii.target
          })]
        }), ii.clock, null !== Ri && (0, ki.jsxs)(Ji.e, {
          level: 3,
          surface: "hud",
          className: Si()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, ki.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, ki.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, ki.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ii.second ? Ui("cubeWarfareHud:second") : Ui("cubeWarfareHud:leader")
              }), (0, ki.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: ei(Ri[1])
              })]
            }), (0, ki.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Ri[2]
            })]
          }), (0, ki.jsx)(Uu, {
            score: Ri[2],
            target: ii.target
          })]
        })]
      })
    }

    function Uu(ii) {
      let {
        score: ui,
        target: Ui
      } = ii;
      return (0, ki.jsx)("div", {
        className: Si()("CubeWarfareStrip", {
          Progress: Ui > 0
        }),
        children: Ui > 0 && (0, ki.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,ui/Ui)})`
          }
        })
      })
    }
    var eu = Ui(42352);
    const Ru = (0, ei.memo)((function(ii) {
      let {
        wire: ui
      } = ii;
      const {
        isTouchScreen: Ui
      } = (0, xi.j)(["isTouchScreen"]);
      return Ui ? (0, ki.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, ki.jsx)(Wu, {
          wire: ui,
          touch: !0
        })
      }) : (0, ki.jsx)(eu.g, {
        placement: "bottomLeft",
        children: (0, ki.jsx)(Wu, {
          wire: ui
        })
      })
    }));

    function Wu(ii) {
      let {
        wire: ui,
        touch: Ui = !1
      } = ii;
      const {
        t: ei
      } = (0, Zi.H)(), Ri = ui[11], Wi = ui[12], mi = Wi.findIndex((ii => {
        let [, ui] = ii;
        return Ri < ui
      }));
      return (0, ki.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, ki.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, ki.jsx)(Pi.e, {
            name: "crosshairs"
          }), Ri]
        }), Wi.map(((ii, ui) => {
          let [li, Gi, Ii, vi, Di] = ii;
          const Zi = Ri >= Gi,
            Xi = 0 === ui ? 0 : Wi[ui - 1][1],
            Qi = Zi ? 1 : ui === mi ? Math.max(0, (Ri - Xi) / (Gi - Xi)) : 0;
          return (0, ki.jsxs)("div", {
            className: Si()("CubeWarfarePerk", {
              Active: Di,
              Reached: Zi,
              Next: ui === mi
            }),
            children: [(0, ki.jsxs)(Ji.e, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!Zi && (0, ki.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Qi})`
                }
              }), (0, ki.jsx)(Pi.e, {
                name: vi || "lock"
              })]
            }), (0, ki.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, ki.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Ii || ei("cubeWarfareHud:tier", {
                  tier: li
                })
              }), (0, ki.jsxs)("small", {
                children: [Zi && ei(Di ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Zi && !Ui && ei("cubeWarfareHud:toGo", {
                  count: Gi - Ri
                }), !Zi && Ui && (0, ki.jsxs)(ki.Fragment, {
                  children: [(0, ki.jsx)(Pi.e, {
                    name: "crosshairs"
                  }), " ", Gi]
                })]
              })]
            })]
          }, li)
        }))]
      })
    }
    var mu = Ui(65420);
    const lu = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Gu(ii) {
      let {
        store: ui
      } = ii;
      const Ui = Pu((0, ri.h)(ui, "kill"), 2500),
        ei = (0, Qi.p)();
      return Ui ? (0, ki.jsx)(vu, {
        victimName: ei(Ui.wire[2]),
        headshot: Ui.wire[4],
        killsThisLife: Ui.wire[5],
        gold: Ui.wire[6]
      }, Ui.seq) : null
    }

    function Iu(ii) {
      let {
        store: ui
      } = ii;
      const Ui = Pu((0, ri.h)(ui, "tier"), 3500);
      return Ui ? (0, ki.jsx)(Su, {
        tier: Ui.wire[1],
        perk: Ui.wire[2],
        icon: Ui.wire[3]
      }, Ui.seq) : null
    }

    function vu(ii) {
      let {
        victimName: ui,
        headshot: Ui,
        killsThisLife: ei,
        gold: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Zi.H)(), mi = lu[Math.min(ei, lu.length - 1)];
      return (0, ki.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [mi && (0, ki.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Wi(mi)
        }), (0, ki.jsxs)(Ji.e, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, ki.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Wi("cubeWarfareHud:eliminated")
          }), (0, ki.jsx)("span", {
            className: "CubeWarfareKillName",
            children: ui
          })]
        }), (0, ki.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Ri > 0 && (0, ki.jsxs)(Ji.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Ri}`, (0, ki.jsx)(Pi.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Ui && (0, ki.jsxs)(Ji.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, ki.jsx)(Pi.e, {
              name: "crosshairs"
            }), Wi("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Su(ii) {
      let {
        tier: ui,
        perk: Ui,
        icon: ei
      } = ii;
      const {
        t: Ri
      } = (0, Zi.H)();
      return (0, ki.jsxs)(Ji.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, ki.jsx)(Ji.e, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, ki.jsx)(Pi.e, {
            name: ei || "crosshairs"
          })
        }), (0, ki.jsxs)("div", {
          children: [(0, ki.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Ri("cubeWarfareHud:tierReached", {
              tier: ui
            })
          }), (0, ki.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Ui ? Ri("cubeWarfareHud:perkActive", {
              perk: Ui
            }) : Ri("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Pu(ii, ui) {
      return (0, mu.b)(ii ? ii.at + ui : 0), ii && performance.now() - ii.at < ui ? ii : null
    }
    var Du = Ui(4538);

    function Zu() {
      var ii, ui;
      const Ui = null === (ii = (0, Du.o)("currencyAmounts")) || void 0 === ii || null === (ui = ii.gold) || void 0 === ui ? void 0 : ui.amount,
        [Ri, Wi] = (0, ei.useState)(0),
        mi = (0, ei.useRef)(Ui);
      return (0, ei.useEffect)((() => {
        void 0 !== Ui && void 0 !== mi.current && Ui > mi.current && Wi((ii => ii + 1)), mi.current = Ui
      }), [Ui]), void 0 === Ui ? null : (0, ki.jsx)(eu.g, {
        placement: "statBars",
        children: (0, ki.jsxs)(Ji.e, {
          level: 3,
          surface: "hud",
          className: Si()("CubeWarfareWallet SmallTextBold", {
            Bump: Ri > 0
          }),
          children: [(0, ki.jsx)(Pi.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Ui]
        }, Ri)
      })
    }

    function Xu(ii) {
      let {
        endsAt: ui
      } = ii;
      return 0 === ui ? null : (0, ki.jsx)(zu, {
        endsAt: ui
      }, ui)
    }

    function Qu(ii) {
      let {
        endsAt: ui
      } = ii;
      return (0, mu.b)(ui), ui <= performance.now() ? null : (0, ki.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function zu(ii) {
      let {
        endsAt: ui
      } = ii;
      const {
        t: Ui
      } = (0, Zi.H)(), [Ri] = (0, ei.useState)((() => Math.max(0, ui - performance.now())));
      return (0, mu.b)(ui), ui <= performance.now() ? null : (0, ki.jsxs)(Ji.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, ki.jsx)(Pi.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, ki.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Ui("cubeWarfareHud:spawnProtected"), (0, ki.jsx)("small", {
            children: Ui("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, ki.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Ri}ms`
          }
        })]
      })
    }
    var Yu = Ui(65418),
      du = Ui(2586);
    const su = ii => {
      var ui;
      const Ui = null === (ui = ii.attributes.customAttributes) || void 0 === ui ? void 0 : ui.shotsLeft;
      return "number" === typeof Ui && ii.clipSize ? (0, ki.jsx)(Ou, {
        item: ii,
        shotsLeft: Ui,
        clipSize: ii.clipSize
      }) : null
    };

    function Ou(ii) {
      let {
        item: ui,
        shotsLeft: Ui,
        clipSize: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Zi.H)(), mi = function(ii, ui, Ui) {
        const [Ri, Wi] = (0, ei.useState)(null), mi = (0, ei.useRef)(ii), li = (0, ei.useRef)(0);
        return (0, ai.h)("middleScreenBarInitiate", (ii => {
          let {
            duration: Ui
          } = ii;
          Ui >= 400 && mi.current < ui && Wi({
            key: ++li.current,
            ms: Ui
          })
        })), (0, ai.h)("middleScreenBarRemove", (() => {
          Wi(null)
        })), (0, ei.useEffect)((() => {
          const ui = ii > mi.current;
          mi.current = ii, ui && Wi(null)
        }), [ii]), (0, ei.useEffect)((() => {
          Wi(null)
        }), [Ui]), (0, ei.useEffect)((() => {
          if (!Ri) return;
          const ii = window.setTimeout((() => {
            Wi(null)
          }), Ri.ms);
          return () => {
            window.clearTimeout(ii)
          }
        }), [Ri]), Ri
      }(Ui, Ri, ui.instance), li = Ui <= Math.ceil(.25 * Ri);
      return (0, ki.jsx)(eu.g, {
        placement: "statBars",
        children: (0, ki.jsxs)(Ji.e, {
          level: 3,
          surface: "hud",
          className: Si()("CubeWarfareAmmo", {
            Low: li,
            Reloading: null !== mi
          }),
          children: [null === mi && (0, ki.jsxs)(ki.Fragment, {
            children: [(0, ki.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Ui
            }), (0, ki.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Ri}`
            })]
          }), null !== mi && (0, ki.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Wi("cubeWarfareHud:reloading"), (0, ki.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${mi.ms}ms`
              }
            }, mi.key)]
          }), (0, ki.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, ki.jsx)(bi.c, {
              itemName: ui.name,
              amount: 0,
              gunTransform: "none"
            })
          }), li && null === mi && (0, ki.jsx)(du.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function tu(ii) {
      let {
        store: ui
      } = ii;
      const Ui = (0, ri.h)(ui, "hud"),
        Ri = (0, ri.h)(ui, "leaderboard"),
        Wi = (0, Qi.m)();
      ! function(ii) {
        (0, ei.useEffect)((() => {
          const ui = (0, Ai.q)({
              headshot: (ui, Ui) => {
                var ei;
                const Ri = performance.now(),
                  Wi = ii.get("killfeed").findLast((ii => {
                    let {
                      at: ei,
                      wire: Wi
                    } = ii;
                    return Wi[0] === ui && Wi[1] === Ui && Ri - ei < 3e3
                  }));
                return null !== (ei = null === Wi || void 0 === Wi ? void 0 : Wi.wire[3]) && void 0 !== ei && ei
              },
              streakLabel: ii => `\xd7${ii}`
            }),
            Ui = (0, Ai.p)(su);
          return () => {
            ui(), Ui()
          }
        }), [ii])
      }(ui);
      const mi = Ui.wire;
      if (!mi || "match" !== mi[1] || Wi) return null;
      const li = !mi[7];
      return (0, ki.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, ki.jsx)(Bi, {
          wire: mi,
          endsAt: Ui.endsAt,
          leaderboard: Ri
        }), li && (0, ki.jsxs)(ki.Fragment, {
          children: [(0, ki.jsx)(Ru, {
            wire: mi
          }), (0, ki.jsx)(Tu, {
            store: ui,
            protectionEndsAt: Ui.spawnProtectionEndsAt
          }), (0, ki.jsx)(Zu, {}), (0, ki.jsx)(Qu, {
            endsAt: Ui.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Tu(ii) {
      let {
        store: ui,
        protectionEndsAt: Ui
      } = ii;
      const {
        isTouchScreen: ei
      } = (0, xi.j)(["isTouchScreen"]), Ri = (0, ai.i)("aimingOverlay", "none"), Wi = (0, ki.jsx)(Xu, {
        endsAt: Ui
      }), mi = (0, ki.jsx)(Iu, {
        store: ui
      }), li = (0, ki.jsx)(Gu, {
        store: ui
      });
      if (!ei) return (0, ki.jsxs)(Yu.b, {
        place: "OverHotbar",
        children: [Wi, mi, li]
      });
      const Gi = "sniper" === Ri;
      return (0, ki.jsxs)(ki.Fragment, {
        children: [(0, ki.jsxs)(Yu.b, {
          place: "AboveCrosshair",
          hidden: Gi,
          children: [Wi, li]
        }), (0, ki.jsx)(Yu.b, {
          place: "BelowCrosshair",
          hidden: Gi,
          children: mi
        })]
      })
    }
    var qu = Ui(65430),
      hu = Ui(476),
      gu = Ui(1329),
      ru = Ui(1939),
      ku = Ui(65435),
      ju = Ui(65423);

    function nu(ii) {
      var ui;
      let {
        store: Ui,
        variation: ei,
        state: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Zi.H)(), mi = (0, ri.h)(Ui, "death"), li = (0, ri.h)(Ui, "leaderboard"), Gi = (0, Qi.p)(), Ii = (0, ju.f)(mi, Ri.alive), [, vi, Si, Di, Xi, zi, si, Oi, ti] = null !== Ii && void 0 !== Ii ? Ii : [], Ti = "player" === vi && "" !== Si, qi = null === (ui = li.find((ii => ii[0] === Si))) || void 0 === ui ? void 0 : ui[2];
      return (0, ki.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": Ti && qi ? di(qi, ei) : void 0
        },
        children: [(0, ki.jsx)(ku.d, {
          killerId: Ti && null !== Si && void 0 !== Si ? Si : null,
          eyebrow: Ti && Wi(`${Yi}killedBy`),
          title: Ti ? Gi(null !== Di && void 0 !== Di ? Di : "") : Wi(Vu(vi)),
          detail: Xi && (0, ki.jsxs)(ki.Fragment, {
            children: [(0, ki.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, ki.jsx)(bi.c, {
                itemName: Xi,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, ki.jsx)("span", {
              children: Xi
            }), zi && (0, ki.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, ki.jsx)(Pi.e, {
                name: "crosshairs"
              }), " ", Wi(`${Yi}headshot`)]
            })]
          }),
          state: Ri
        }), Ii && (0, ki.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, ki.jsx)(Qi.k, {
            surface: "card",
            value: String(si),
            label: Wi(`${Yi}killsThisLife`)
          }), (0, ki.jsx)(Qi.k, {
            surface: "card",
            icon: (0, ki.jsx)(Pi.e, {
              name: "crosshairs"
            }),
            value: String(Oi),
            label: Wi(`${Yi}streakPoints`)
          }), (0, ki.jsx)(Qi.k, {
            surface: "card",
            icon: (0, ki.jsx)(Pi.e, {
              name: "coins"
            }),
            value: `+${ti}`,
            label: Wi(`${Yi}goldEarned`),
            gold: !0
          })]
        }), (0, ki.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, ki.jsx)(ru.e, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              gu.h.openPage(hu.r.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, ki.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Wi(`${Yi}changeLoadout`), (0, ki.jsx)(du.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, ki.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Ri.status
          })]
        })]
      })
    }

    function Vu(ii) {
      switch (ii) {
        case "self":
          return `${Yi}diedSelf`;
        case "void":
          return `${Yi}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Hu = Ui(2659);
    const Eu = [1, 0, 2],
      fu = [`${Yi}place1`, `${Yi}place2`, `${Yi}place3`],
      Nu = [`${Yi}place1Short`, `${Yi}place2Short`, `${Yi}place3Short`],
      yu = {
        streak: `${Yi}reasonTimeUp_streak`,
        diamonds: `${Yi}reasonTimeUp_diamonds`,
        kills: `${Yi}reasonTimeUp_kills`
      },
      Ku = {
        streak: null,
        diamonds: `${Yi}reasonTarget_diamonds`,
        kills: `${Yi}reasonTarget_kills`
      };

    function cu(ii) {
      let {
        store: ui
      } = ii;
      const Ui = (0, ri.h)(ui, "roundEnd"),
        ei = (0, ri.h)(ui, "hud").wire,
        Ri = (0, Hu.j)("localPlayerAlive"),
        Wi = (0, Di.h)(Ui.lobbyAt),
        mi = (0, Qi.m)();
      return "roundEnd" !== Ui.wire[0] || !ei || !Ri || Wi <= 0 || mi ? null : (0, ki.jsx)(ou, {
        wire: Ui.wire,
        hud: ei,
        lobbyAt: Ui.lobbyAt,
        secondsLeft: Wi
      }, Ui.lobbyAt)
    }
    const ou = (0, ei.memo)((function(ii) {
      let {
        wire: ui,
        hud: Ui,
        lobbyAt: Ri,
        secondsLeft: Wi
      } = ii;
      const {
        t: mi
      } = (0, Zi.H)(), [li] = (0, ei.useState)((() => Math.max(0, Ri - performance.now()))), Gi = (0, Qi.p)(), [, Ii, vi, Di, , Xi, zi, di, ti, Ti, , qi, ri, ji, ni, Vi, Hi, Ei] = ui, [, , fi, Ni, , yi, Ki, ci] = Ui, oi = "tdm" === fi, Fi = ii => ii === Ki ? mi(`${Yi}teamYours`, {
        team: mi(Oi[ii])
      }) : mi(Oi[ii]);
      return (0, ki.jsxs)("div", {
        className: Si()("ShootingResults", "win" === Ii ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${Ei}ms`,
          "--lobbyElapsedMs": `${Math.max(0,Ei-li)}ms`
        },
        children: [(0, ki.jsx)(Qi.h, {
          children: Fu(mi, ui, oi, ci, Gi)
        }), (0, ki.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [oi && (0, ki.jsxs)(ki.Fragment, {
            children: [(0, ki.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Fi("Red")
            }), (0, ki.jsx)("b", {
              style: si("Red", "tdm"),
              children: di
            }), (0, ki.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, ki.jsx)("b", {
              style: si("Blue", "tdm"),
              children: ti
            }), (0, ki.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Fi("Blue")
            })]
          }), !oi && ("win" === Ii || "" !== Xi) && (0, ki.jsxs)(ki.Fragment, {
            children: [(0, ki.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Ii ? mi(`${Yi}youWonWith`) : mi(`${Yi}playerWonWith`, {
                name: Gi(Xi)
              })
            }), (0, ki.jsx)("b", {
              style: si(Di, "ffa"),
              children: Ti
            })]
          })]
        }), (0, ki.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: xu(mi, zi, oi, gi(Ni), yi)
        }), qi.length > 0 && (0, ki.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Eu.filter((ii => ii < qi.length)).map((ii => (0, ki.jsx)(au, {
            entry: qi[ii],
            place: ii,
            mvp: qi[ii][0] === ri,
            tdm: oi
          }, ii)))
        }), !ci && (0, ki.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, ki.jsx)(Qi.k, {
            surface: "hud",
            value: String(ji),
            label: mi(`${Yi}kills`)
          }), (0, ki.jsx)(Qi.k, {
            surface: "hud",
            value: String(ni),
            label: mi(`${Yi}deaths`)
          }), (0, ki.jsx)(Qi.k, {
            surface: "hud",
            icon: (0, ki.jsx)(Pi.e, {
              name: "crosshairs"
            }),
            value: String(Vi),
            label: mi(`${Yi}bestStreak`)
          }), (0, ki.jsx)(Qi.k, {
            surface: "hud",
            icon: (0, ki.jsx)(Pi.e, {
              name: "coins"
            }),
            value: `+${Hi}`,
            label: mi(`${Yi}goldEarned`),
            gold: !0
          })]
        }), (0, ki.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, ki.jsx)("span", {
            children: mi(`${Yi}backToLobby`, {
              seconds: String(Wi)
            })
          }), (0, ki.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, ki.jsx)("i", {})
          })]
        })]
      })
    }));

    function Fu(ii, ui, Ui, ei, Ri) {
      const [, Wi, mi, li, , Gi] = ui;
      return ei && Ui ? ii(`${Yi}teamWins`, {
        team: Ti(li) ? ii(Oi[li]) : li
      }) : ei ? "" === Gi ? ii(`${Yi}matchOver`) : ii(`${Yi}playerWins`, {
        name: Ri(Gi)
      }) : "win" === Wi ? ii(`${Yi}victory`) : Ui || 0 === mi ? ii(`${Yi}defeat`) : mi <= fu.length ? ii(fu[mi - 1]) : ii(`${Yi}placeNth`, {
        place: String(mi)
      })
    }

    function xu(ii, ui, Ui, ei, Ri) {
      switch (ui) {
        case "timeUp":
          return ii(yu[ei]);
        case "target": {
          const ui = Ku[ei];
          return ui && Ri > 0 ? ii(ui, {
            target: String(Ri)
          }) : ii(`${Yi}reasonTarget`)
        }
        case "lastTeam":
          return ii(Ui ? `${Yi}reasonLastTeam` : `${Yi}reasonLastPlayer`)
      }
    }

    function au(ii) {
      let {
        entry: ui,
        place: Ui,
        mvp: ei,
        tdm: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Zi.H)(), mi = (0, Qi.p)(), [li, Gi, Ii, vi, Di] = ui, Xi = (0, Qi.l)();
      return (0, ki.jsxs)(Ji.e, {
        level: 3,
        surface: "page",
        className: Si()("ShootingPodiumCard", `Place${Ui+1}`, {
          Mvp: ei,
          Mine: li === Xi,
          Team: Ri
        }),
        style: Ri ? si(Ii, "tdm") : void 0,
        children: [ei && (0, ki.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, ki.jsx)(Pi.e, {
            name: "crown"
          })
        }), (0, ki.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, ki.jsx)(Qi.e, {
            playerId: li
          })
        }), (0, ki.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Wi(Nu[Ui]), ei && ` \xb7 ${Wi(`${Yi}mvp`)}`]
        }), (0, ki.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: mi(Gi)
        }), (0, ki.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Wi(`${Yi}podiumStats`, {
            kills: String(vi),
            score: String(Di)
          })
        })]
      })
    }

    function Au(ii) {
      var ui, Ui;
      let {
        store: Ri,
        variation: Wi
      } = ii;
      const li = "lobby" !== (null !== (ui = null === (Ui = (0, ri.h)(Ri, "hud").wire) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : "lobby");
      return (0, qu.e)(li), (0, ei.useEffect)((() => (0, mi.H)((ii => (0, ki.jsx)(nu, {
        store: Ri,
        variation: Wi,
        state: ii
      })))), [Ri, Wi]), (0, ki.jsx)(cu, {
        store: Ri
      })
    }

    function Mu(ii) {
      return (0, ki.jsxs)(ki.Fragment, {
        children: [(0, ki.jsx)(tu, {
          ...ii
        }), (0, ki.jsx)(Au, {
          ...ii
        }), (0, ki.jsx)(oi, {
          ...ii
        })]
      })
    }
    const bu = "CubeWarfareUi",
      Ju = "CubeWarfareFfa",
      wu = function(ii, ui, Ui, Wi) {
        let {
          localPlayerId: vi
        } = Wi;
        const Si = new Ni,
          Pi = "tdm" === Ui ? "tdm" : "ffa";
        let Di = null,
          Zi = null,
          Xi = null;
        return {
          onCreate: ii => {
            document.body.classList.add(bu), document.body.classList.toggle(Ju, "ffa" === Pi), Zi = new Gi.d(ii, vi), Xi = (0, Ii.e)(ii), Di = (0, mi.J)((0, ei.createElement)(ei.Fragment, null, (0, ei.createElement)(li.e, {
              controller: Zi
            }), (0, ei.createElement)(Mu, {
              store: Si,
              votes: Xi,
              variation: Pi
            })), {
              content: (0, ei.createElement)(Vi, {
                store: Si,
                variation: Pi
              })
            })
          },
          onClose: () => {
            var ii, ui, Ui;
            document.body.classList.remove(bu, Ju), null === (ii = Di) || void 0 === ii || ii(), Di = null, null === (ui = Zi) || void 0 === ui || ui.dispose(), Zi = null, null === (Ui = Xi) || void 0 === Ui || Ui.dispose(), Xi = null
          },
          onAfterRender: (ii, ui) => {
            var Ui;
            null === (Ui = Zi) || void 0 === Ui || Ui.frame(ui.cameraHeading)
          },
          onReceivedMessageFromServer: (ii, ui) => {
            if (Si.oS(ii, ui), ii === Ri) {
              var Ui;
              const ii = Si.get("lobby").wire;
              null === (Ui = Xi) || void 0 === Ui || Ui.onCards("lobby" === ii[0] ? ii[9] : [])
            }
          }
        }
      }
  },
  65719: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei = Ui(80),
      Ri = Ui(1366);
    const Wi = (0, ei.memo)((function(ii) {
      let {
        controller: ui
      } = ii;
      return (0, Ri.jsxs)("div", {
        className: "DamageFeedback",
        ref: ui.bindElement,
        children: [(0, Ri.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Ri.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Ri.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65715: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii
    });
    var ei = Ui(4547),
      Ri = Ui(31);
    const Wi = "DamageFeedbackArcsShown",
      mi = "DamageFeedbackLowShown",
      li = .45,
      Gi = .2;
    class Ii {
      constructor(ii, ui) {
        let {
          arcs: Ui = !0,
          edgeGlow: ei = !0,
          lowHealthShade: Wi = !0,
          enabled: mi = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ii, this.localPlayerId = ui, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.pu = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ii => {
          var ui, Ui;
          this.clearHits(), this.root = ii, this.lowLayer = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.querySelector(".DamageFeedbackLow")) && void 0 !== ui ? ui : null, this.arcLayer = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.querySelector(".DamageFeedbackArcs")) && void 0 !== Ui ? Ui : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Ui,
          edgeGlow: ei,
          lowHealthShade: Wi
        }, this.enabled = mi, this.token = Ri.h.subscribe("damagedByOtherPlayer", (ii => {
          let {
            direction: ui,
            wu: Ui
          } = ii;
          this.onHurt(ui, Ui)
        })), this.syncHealth(), this.showBodyClasses()
      }
      GV(ii) {
        ii !== this.enabled && (this.enabled = ii, this.showBodyClasses(), ii || this.clearHits(), this.showRoot())
      }
      frame(ii) {
        this.syncHealth(), this.cameraHeading = ii;
        for (const ui of this.arcs) this.drawArcAngle(ui)
      }
      dispose() {
        Ri.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Wi, mi)
      }
      showBodyClasses() {
        document.body.classList.toggle(Wi, this.enabled && this.parts.arcs), document.body.classList.toggle(mi, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ii;
        const ui = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.watchingId) && void 0 !== ii ? ii : null;
        Ui !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Ui);
        const Ri = (0, ei.i)(ui, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Wi = (0, ei.i)(ui, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          mi = (0, ei.i)(ui, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Ri, this.readHealth) && Object.is(Wi, this.readShield) && Object.is(mi, this.readMaxHealth)) return;
        if (this.readHealth = Ri, this.readShield = Wi, this.readMaxHealth = mi, null === Ri || void 0 === Ri || !mi) return this.lastHealthPool = null, this.maxHealth = null, this.pu = 1, this.dead = !1, void this.drawLow();
        const li = Ri + (null !== Wi && void 0 !== Wi ? Wi : 0);
        if (null !== this.lastHealthPool && li < this.lastHealthPool) {
          const ii = performance.now(),
            ui = (this.lastHealthPool - li) / mi;
          this.lastDrop = ii - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ui,
            at: this.lastDrop.at
          } : {
            frac: ui,
            at: ii
          }
        }
        this.dead = Ri <= 0, this.dead && this.clearHits(), this.lastHealthPool = li, this.maxHealth = mi, this.pu = Ri > 0 ? Ri / mi : 1, this.drawLow()
      }
      onHurt(ii, ui) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Ui = Math.min(1, this.takeDamageFrac(ui) / .3);
        null !== ii && this.parts.arcs && this.showArc(ii, Ui), this.parts.edgeGlow && this.flashEdge(null === ii ? null : ii - this.cameraHeading, .4 + .6 * Ui)
      }
      takeDamageFrac(ii) {
        if (void 0 !== ii && this.maxHealth) return ii / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ui
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ui
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ii = Si((li - this.pu) / .25),
          ui = Si((Gi - this.pu) / .15000000000000002),
          Ui = this.pu < li;
        this.lowLayer.classList.toggle("Active", Ui), this.lowLayer.classList.toggle("Critical", this.pu < Gi), this.lowLayer.style.opacity = String(Ui ? .55 + .3 * ii + .15 * ui : 0)
      }
      showArc(ii, ui) {
        var Ui, ei;
        if (!this.arcLayer) return;
        let Ri = this.arcs.find((ui => vi(ui.direction, ii) < .6));
        if (!Ri) {
          const ui = document.createElement("div");
          ui.className = "DamageFeedbackArc", ui.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ui), Ri = {
            element: ui,
            direction: ii,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Ri)
        }
        Ri.direction = ii, this.drawArcAngle(Ri);
        const Wi = Ri.fade ? Number(getComputedStyle(Ri.element).opacity) : 0;
        null === (Ui = Ri.fade) || void 0 === Ui || Ui.cancel(), null === (ei = Ri.pop) || void 0 === ei || ei.cancel(), Ri.element.style.opacity = "1";
        const mi = Ri.element.animate([{
          opacity: Wi
        }, {
          opacity: 1
        }], 144);
        Ri.fade = mi, Ri.pop = Ri.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ui
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const li = Ri;
        mi.onfinish = () => {
          if (li.fade !== mi) return;
          const ii = li.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ii.startTime = mi.startTime, li.fade = ii, ii.onfinish = () => {
            li.fade === ii && (li.element.remove(), Pi(this.arcs, li))
          }
        }
      }
      drawArcAngle(ii) {
        const ui = ii.direction - this.cameraHeading;
        (null === ii.drawnAngle || Math.abs(ui - ii.drawnAngle) > .005) && (ii.drawnAngle = ui, ii.element.style.rotate = `${ui}rad`)
      }
      flashEdge(ii, ui) {
        var Ui, ei, Ri;
        if (!this.root) return;
        let Wi = this.flashes.find((ui => null === ui.angle || null === ii ? ui.angle === ii : vi(ui.angle, ii) < .5));
        if (!Wi) {
          const ui = document.createElement("div");
          ui.className = "DamageFeedbackFlash";
          const Ui = ui.appendChild(document.createElement("div"));
          Ui.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ui, this.arcLayer), Wi = {
            element: ui,
            glow: Ui,
            angle: ii,
            level: 0,
            animation: null
          }, this.flashes.push(Wi)
        }
        const mi = null === (Ui = Wi.animation) || void 0 === Ui || null === (ei = Ui.effect) || void 0 === ei ? void 0 : ei.getComputedTiming().progress,
          li = null === mi || void 0 === mi ? 0 : Wi.level * (1 - mi);
        Wi.level = Math.min(1, Math.max(ui, li + .6 * ui)), Wi.angle = ii;
        const {
          x: Gi,
          y: Ii,
          rx: Si,
          ry: Di
        } = function(ii, ui) {
          const Ui = window.innerWidth,
            ei = window.innerHeight;
          if (null === ii) return {
            x: Ui / 2,
            y: ei / 2,
            rx: 0,
            ry: 0
          };
          const Ri = Math.sin(ii),
            Wi = -Math.cos(ii),
            mi = Ui / 2 / Math.max(1e-6, Math.abs(Ri)),
            li = ei / 2 / Math.max(1e-6, Math.abs(Wi)),
            Gi = Math.min(mi, li),
            Ii = Math.round(Ui / 2 + Ri * Gi),
            vi = Math.round(ei / 2 + Wi * Gi),
            Si = ei / 100 * (.85 + .25 * ui),
            Pi = mi <= li,
            Di = Math.round((Pi ? 30 : 74) * Si),
            Zi = Math.round((Pi ? 58 : 26) * Si);
          return {
            x: Ii,
            y: vi,
            rx: Di,
            ry: Zi
          }
        }(ii, Wi.level), {
          style: Zi
        } = Wi.glow;
        Wi.glow.classList.toggle("Everywhere", null === ii), Zi.setProperty("--glowX", `${Gi}px`), Zi.setProperty("--glowY", `${Ii}px`), Zi.setProperty("--glowRx", `${Si}px`), Zi.setProperty("--glowRy", `${Di}px`), Wi.element.style.transformOrigin = `${Gi}px ${Ii}px`, null === (Ri = Wi.animation) || void 0 === Ri || Ri.cancel();
        const Xi = Wi.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Wi.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Wi.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Wi.level
        });
        Wi.animation = Xi;
        const Qi = Wi;
        Xi.onfinish = () => {
          Qi.animation === Xi && (Qi.element.remove(), Pi(this.flashes, Qi))
        }
      }
      clearHits() {
        for (const ei of this.arcs) {
          var ii, ui;
          null === (ii = ei.fade) || void 0 === ii || ii.cancel(), ei.fade = null, null === (ui = ei.pop) || void 0 === ui || ui.cancel(), ei.element.remove()
        }
        this.arcs.length = 0;
        for (const ei of this.flashes) {
          var Ui;
          null === (Ui = ei.animation) || void 0 === Ui || Ui.cancel(), ei.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function vi(ii, ui) {
      return Math.abs(Math.atan2(Math.sin(ii - ui), Math.cos(ii - ui)))
    }

    function Si(ii) {
      return Math.max(0, Math.min(1, ii))
    }

    function Pi(ii, ui) {
      const Ui = ii.indexOf(ui); - 1 !== Ui && ii.splice(Ui, 1)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);