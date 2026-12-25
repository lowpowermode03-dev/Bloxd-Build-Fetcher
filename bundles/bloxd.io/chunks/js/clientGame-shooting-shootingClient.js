export const id = 31;
export const ids = [31];
export const modules = {
  65827: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Hr
    });
    var kt = Bt(69);
    const St = "shootingLobby",
      Nt = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var gt = Bt(4453),
      Lt = Bt(65577),
      Yt = Bt(65573),
      Dt = Bt(65224),
      dt = Bt(1313),
      xt = Bt.n(dt),
      nt = Bt(1815),
      Ut = Bt(42459),
      Mt = Bt(1452),
      it = Bt(65239),
      Wt = Bt(65246),
      ft = Bt(155);
    const Kt = "shootingOverlays:";

    function Zt(tt, rt) {
      var Bt;
      return "tdm" === rt && ht(tt) ? Nt[tt] : null !== (Bt = (0, ft.bb)(tt)) && void 0 !== Bt ? Bt : "#ffffff"
    }

    function Xt(tt, rt) {
      return {
        "--team": Zt(tt, rt)
      }
    }
    const Qt = {
        Red: `${Kt}teamRed`,
        Blue: `${Kt}teamBlue`
      },
      wt = {
        diamonds: `${Kt}mutation_diamonds`,
        explosives: `${Kt}mutation_explosives`,
        gungame: `${Kt}mutation_gungame`
      };

    function ht(tt) {
      return Object.hasOwn(Nt, tt)
    }
    const Ot = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function jt(tt) {
      return Ot[tt]
    }
    var Pt = Bt(65254),
      ct = Bt(1338);
    const bt = ["Red", "Blue"],
      mt = {
        streak: `${Kt}scoreIs_streak`,
        diamonds: `${Kt}scoreIs_diamonds`,
        kills: `${Kt}scoreIs_kills`
      };

    function yt(tt) {
      var rt;
      let {
        store: Bt,
        variation: kt
      } = tt;
      const {
        t: St
      } = (0, Mt.B)(), Nt = (0, Pt.f)(Bt, "leaderboard"), gt = (0, Pt.f)(Bt, "hud"), [, Lt = "lobby", , Yt = "normal", , , Dt = "", , , dt = null] = null !== (rt = gt.wire) && void 0 !== rt ? rt : [], ft = (0, Ut.j)("match" === Lt ? gt.endsAt : 0), Zt = (0, Wt.j)(), Xt = "tdm" === kt, ht = "normal" === Yt ? null : wt[Yt], Ot = "Blue" === Dt ? [...bt].reverse() : bt, yt = tt => "tdm" !== (null === dt || void 0 === dt ? void 0 : dt[0]) ? 0 : "Red" === tt ? dt[1] : dt[2];
      return (0, ct.jsxs)(it.f, {
        titleId: "shootingBoardTitle",
        title: St(Xt ? `${Kt}teamDeathmatch` : `${Kt}freeForAll`),
        className: xt()({
          ShootingBoardFfa: !Xt
        }),
        meta: (0, ct.jsxs)(ct.Fragment, {
          children: [ht && (0, ct.jsx)("span", {
            children: St(ht)
          }), "match" === Lt && (0, ct.jsxs)("span", {
            children: [(0, ct.jsx)(nt.b, {
              name: "stopwatch"
            }), " ", (0, Ut.e)(ft)]
          })]
        }),
        footer: (0, ct.jsxs)(ct.Fragment, {
          children: [(0, ct.jsx)("span", {
            children: St(mt[jt(Yt)])
          }), (0, ct.jsx)("span", {
            children: St(`${Kt}kdLegend`)
          })]
        }),
        children: [Xt && Ot.map((tt => (0, ct.jsx)(Ft, {
          title: St(Qt[tt]),
          team: {
            id: tt,
            score: yt(tt),
            mine: tt === Dt
          },
          rows: Nt.filter((rt => rt[2] === tt)),
          localId: Zt
        }, tt))), !Xt && (0, ct.jsx)(Ft, {
          title: St(`${Kt}players`),
          team: null,
          rows: Nt,
          localId: Zt
        })]
      })
    }

    function Ft(tt) {
      let {
        title: rt,
        team: Bt,
        rows: kt,
        localId: St
      } = tt;
      const {
        t: Nt
      } = (0, Mt.B)(), gt = (0, Wt.r)(), Lt = [{
        key: "name",
        header: (0, ct.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, ct.jsxs)("span", {
            children: [rt, (null === Bt || void 0 === Bt ? void 0 : Bt.mine) && (0, ct.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Nt(`${Kt}you`)]
            })]
          }), Bt && (0, ct.jsx)("b", {
            children: Bt.score
          })]
        })
      }, {
        key: "kills",
        header: (0, ct.jsx)("abbr", {
          title: Nt(`${Kt}kills`),
          children: Nt(`${Kt}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, ct.jsx)("abbr", {
          title: Nt(`${Kt}deaths`),
          children: Nt(`${Kt}deathsShort`)
        })
      }, {
        key: "score",
        header: Nt(`${Kt}score`)
      }];
      return (0, ct.jsx)(it.e, {
        columns: Lt,
        teamStyle: Bt ? Xt(Bt.id, "tdm") : void 0,
        rows: kt,
        getRowKey: tt => tt[0],
        renderRow: (tt, rt) => {
          const [kt, Nt, Lt, Yt, Dt, dt, nt] = tt, Ut = rt + 1;
          return (0, ct.jsx)(it.d, {
            playerId: kt,
            name: gt(Nt),
            mine: kt === St,
            dead: !nt,
            style: Bt ? void 0 : Xt(Lt, "ffa"),
            lead: !Bt && (0, ct.jsx)("span", {
              className: xt()("ShootingBoardPlace", `Place${Ut}`),
              children: Ut
            }),
            values: [Yt, Dt, dt]
          })
        }
      })
    }
    var pt = Bt(65263);

    function st(tt) {
      return `shooting:${tt}`
    }
    class Ct extends Pt.c {
      constructor() {
        super(st, {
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
      rn(tt, rt) {
        switch (tt) {
          case "shootingHud":
            return this.receiveHud(rt), !0;
          case St: {
            const tt = rt;
            return this.set("lobby", {
              wire: tt,
              startsAt: "lobby" === tt[0] ? (0, pt.c)(tt[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const tt = rt;
            return this.set("roundEnd", {
              wire: tt,
              lobbyAt: "roundEnd" === tt[0] ? performance.now() + tt[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", rt), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(rt)]), !0;
          case "shootingEvent":
            return this.receiveEvent(rt), !0;
          default:
            return !1
        }
      }
      receiveHud(tt) {
        var rt;
        const Bt = this.get("hud"),
          kt = (null === (rt = Bt.wire) || void 0 === rt ? void 0 : rt[1]) === tt[1];
        Bt.wire && !kt && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: tt,
          endsAt: (0, pt.c)(tt[4], kt ? Bt.endsAt : 0),
          spawnProtectionEndsAt: 0 === tt[13] ? 0 : (0, pt.c)(tt[13], Bt.spawnProtectionEndsAt)
        })
      }
      receiveEvent(tt) {
        switch (tt[0]) {
          case "kill":
            this.set("kill", this.entry(tt));
            break;
          case "tier":
            this.set("tier", this.entry(tt));
            break;
          case "death":
            this.set("death", this.entry(tt))
        }
      }
    }
    var Vt = Bt(65271),
      Tt = Bt(65275),
      ut = Bt(65297);

    function Jt(tt) {
      var rt;
      let {
        store: Bt,
        votes: kt,
        variation: St
      } = tt;
      const {
        t: Nt
      } = (0, Mt.B)(), gt = (0, Pt.f)(Bt, "lobby");
      if ("lobby" !== gt.wire[0]) return null;
      const Lt = gt.wire;
      return (0, ct.jsx)(Vt.d, {
        status: (0, ct.jsx)(At, {
          wire: Lt,
          startsAt: gt.startsAt,
          variation: St
        }),
        cards: Lt[9].length > 0 && (0, ct.jsx)(ut.e, {
          maps: Lt[9],
          myVoteWeight: null !== (rt = Lt[10]) && void 0 !== rt ? rt : 1,
          mapAdd: Lt[11],
          votes: kt,
          imageDir: "shooting",
          mutationLabel: tt => "normal" === tt ? null : Nt(wt[tt])
        })
      })
    }
    const At = (0, kt.memo)((function(tt) {
      let {
        wire: rt,
        startsAt: Bt,
        variation: kt
      } = tt;
      const {
        t: St
      } = (0, Mt.B)(), [, Nt, , gt, Lt, Yt, Dt, dt, xt] = rt;
      return (0, ct.jsxs)(Tt.h, {
        waiting: "waiting" === Nt,
        startsAt: Bt,
        children: ["tdm" === kt && (0, ct.jsxs)(ct.Fragment, {
          children: [(0, ct.jsx)(Tt.c, {
            label: St(Qt.Blue),
            count: Dt,
            cap: dt,
            mine: "Blue" === xt,
            style: Xt("Blue", "tdm")
          }), (0, ct.jsx)(Tt.l, {
            onPad: "" !== xt
          }), (0, ct.jsx)(Tt.c, {
            label: St(Qt.Red),
            count: Yt,
            cap: dt,
            mine: "Red" === xt,
            style: Xt("Red", "tdm")
          })]
        }), "ffa" === kt && (0, ct.jsx)(Tt.e, {
          count: gt,
          max: Lt
        })]
      })
    }));
    var qt = Bt(13),
      zt = Bt(1895),
      lt = Bt(42356),
      ot = Bt(6755),
      et = Bt(2755),
      Ht = Bt(1540),
      vt = Bt(65301);
    const It = (0, kt.memo)((function(tt) {
      let {
        wire: rt,
        endsAt: Bt,
        leaderboard: St
      } = tt;
      const {
        t: Nt
      } = (0, Mt.B)(), {
        isTouchScreen: gt
      } = (0, qt.j)(["isTouchScreen"]), [Lt, Yt] = (0, kt.useState)(null), [Dt, dt] = (0, kt.useState)(null), {
        top: xt
      } = (0, ot.L)(Dt, Lt, gt);
      (0, vt.c)(Lt, xt);
      const [, , nt, Ut, , it, Wt, ft, Kt, Zt, Xt] = rt, Qt = it > 0 ? Nt("cubeWarfareHud:firstTo", {
        target: it
      }) : Nt("cubeWarfareHud:timeLeft");
      return (0, ct.jsxs)("div", {
        ref: Yt,
        className: "CubeWarfareScoreBarContainer",
        style: null === xt ? void 0 : {
          top: xt
        },
        children: [(0, ct.jsxs)("div", {
          ref: dt,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === Zt[0] && (0, ct.jsx)(Et, {
            myTeam: Wt,
            redScore: Zt[1],
            blueScore: Zt[2],
            leaderboard: St,
            target: "diamonds" === Ut ? it : 0,
            clock: (0, ct.jsx)(Rt, {
              endsAt: Bt,
              label: Qt
            })
          }), "ffa" === Zt[0] && (0, ct.jsx)(tr, {
            myTeam: Wt,
            myScore: Kt,
            myRank: Zt[1],
            playerCount: Zt[2],
            leader: Zt[3],
            second: Zt[4],
            spectating: ft,
            target: it,
            clock: (0, ct.jsx)(Rt, {
              endsAt: Bt,
              label: Qt
            })
          })]
        }), null !== Xt && (0, ct.jsxs)(Gt, {
          children: [(0, ct.jsx)("span", {
            children: Nt("cubeWarfareHud:gungameKills", {
              kills: Xt[0],
              target: it
            })
          }), "" !== Xt[2] && (0, ct.jsxs)(ct.Fragment, {
            children: [(0, ct.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, ct.jsx)("span", {
              children: Nt("cubeWarfareHud:nextWeapon")
            }), (0, ct.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, ct.jsx)(et.e, {
                itemName: Xt[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === Xt && "diamonds" === Ut && (0, ct.jsxs)(Gt, {
          children: [(0, ct.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, ct.jsx)(et.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, ct.jsx)("span", {
            children: Nt("cubeWarfareHud:collectDiamonds")
          })]
        }), null === Xt && "diamonds" !== Ut && "tdm" === nt && !ft && (0, ct.jsxs)(Gt, {
          children: [(0, ct.jsx)("span", {
            children: Nt("cubeWarfareHud:yourScore")
          }), (0, ct.jsx)("b", {
            children: Kt
          })]
        })]
      })
    }));

    function Gt(tt) {
      let {
        children: rt
      } = tt;
      return (0, ct.jsx)(Ht.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: rt
      })
    }

    function Rt(tt) {
      let {
        endsAt: rt,
        label: Bt
      } = tt;
      const kt = (0, Ut.j)(rt);
      return (0, ct.jsxs)(Ht.d, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, ct.jsx)("div", {
          className: xt()("CubeWarfareClockTime", {
            Urgent: kt < 60
          }),
          children: (0, Ut.e)(kt)
        }), (0, ct.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Bt
        })]
      })
    }

    function Et(tt) {
      const {
        t: rt
      } = (0, Mt.B)(), Bt = rt => tt.leaderboard.filter((tt => tt[2] === rt)), kt = {
        team: "Red",
        name: rt(Qt.Red),
        score: tt.redScore,
        members: Bt("Red")
      }, St = {
        team: "Blue",
        name: rt(Qt.Blue),
        score: tt.blueScore,
        members: Bt("Blue")
      }, [Nt, gt] = "Blue" === tt.myTeam ? [St, kt] : [kt, St], Lt = (Bt, kt) => (0, ct.jsxs)(Ht.d, {
        level: 3,
        surface: "hud",
        className: xt()("CubeWarfareSide", kt, `Team-${Bt.team}`, {
          Mine: Bt.team === tt.myTeam
        }),
        style: Xt(Bt.team, "tdm"),
        children: [Bt.team === tt.myTeam && (0, ct.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: rt("shootingOverlays:you")
        }), (0, ct.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Bt.members.map((tt => {
            let [rt, , , , , , Bt] = tt;
            return (0, ct.jsx)("span", {
              className: xt()("CubeWarfareHead", {
                Dead: !Bt
              }),
              children: (0, ct.jsx)(Wt.d, {
                playerId: rt
              })
            }, rt)
          }))
        }), (0, ct.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, ct.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, ct.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Bt.name
            })
          }), (0, ct.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Bt.score
          })]
        }), (0, ct.jsx)(rr, {
          score: Bt.score,
          target: tt.target
        })]
      });
      return (0, ct.jsxs)(ct.Fragment, {
        children: [Lt(Nt, "Left"), tt.clock, Lt(gt, "Right")]
      })
    }

    function tr(tt) {
      var rt;
      const {
        t: Bt
      } = (0, Mt.B)(), kt = (0, Wt.r)(), St = null !== (rt = tt.second) && void 0 !== rt ? rt : tt.spectating || tt.playerCount > 1 ? tt.leader : null;
      return (0, ct.jsxs)(ct.Fragment, {
        children: [!tt.spectating && (0, ct.jsxs)(Ht.d, {
          level: 3,
          surface: "hud",
          className: xt()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, ft.bb)(tt.myTeam)
          },
          children: [(0, ct.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Bt("shootingOverlays:you")
          }), (0, ct.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, ct.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, ct.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Bt("cubeWarfareHud:rank", {
                  rank: tt.myRank
                })
              })
            }), (0, ct.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: tt.myScore
            })]
          }), (0, ct.jsx)(rr, {
            score: tt.myScore,
            target: tt.target
          })]
        }), tt.clock, null !== St && (0, ct.jsxs)(Ht.d, {
          level: 3,
          surface: "hud",
          className: xt()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, ct.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, ct.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, ct.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== tt.second ? Bt("cubeWarfareHud:second") : Bt("cubeWarfareHud:leader")
              }), (0, ct.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: kt(St[1])
              })]
            }), (0, ct.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: St[2]
            })]
          }), (0, ct.jsx)(rr, {
            score: St[2],
            target: tt.target
          })]
        })]
      })
    }

    function rr(tt) {
      let {
        score: rt,
        target: Bt
      } = tt;
      return (0, ct.jsx)("div", {
        className: xt()("CubeWarfareStrip", {
          Progress: Bt > 0
        }),
        children: Bt > 0 && (0, ct.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,rt/Bt)})`
          }
        })
      })
    }
    var Br = Bt(42447);
    const kr = (0, kt.memo)((function(tt) {
      let {
        wire: rt
      } = tt;
      const {
        isTouchScreen: Bt
      } = (0, qt.j)(["isTouchScreen"]);
      return Bt ? (0, ct.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, ct.jsx)(Sr, {
          wire: rt,
          touch: !0
        })
      }) : (0, ct.jsx)(Br.i, {
        placement: "bottomLeft",
        children: (0, ct.jsx)(Sr, {
          wire: rt
        })
      })
    }));

    function Sr(tt) {
      let {
        wire: rt,
        touch: Bt = !1
      } = tt;
      const {
        t: kt
      } = (0, Mt.B)(), St = rt[11], Nt = rt[12], gt = Nt.findIndex((tt => {
        let [, rt] = tt;
        return St < rt
      }));
      return (0, ct.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, ct.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, ct.jsx)(nt.b, {
            name: "crosshairs"
          }), St]
        }), Nt.map(((tt, rt) => {
          let [Lt, Yt, Dt, dt, Ut] = tt;
          const Mt = St >= Yt,
            it = 0 === rt ? 0 : Nt[rt - 1][1],
            Wt = Mt ? 1 : rt === gt ? Math.max(0, (St - it) / (Yt - it)) : 0;
          return (0, ct.jsxs)("div", {
            className: xt()("CubeWarfarePerk", {
              Active: Ut,
              Reached: Mt,
              Next: rt === gt
            }),
            children: [(0, ct.jsxs)(Ht.d, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!Mt && (0, ct.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Wt})`
                }
              }), (0, ct.jsx)(nt.b, {
                name: dt || "lock"
              })]
            }), (0, ct.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, ct.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Dt || kt("cubeWarfareHud:tier", {
                  tier: Lt
                })
              }), (0, ct.jsxs)("small", {
                children: [Mt && kt(Ut ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Mt && !Bt && kt("cubeWarfareHud:toGo", {
                  count: Yt - St
                }), !Mt && Bt && (0, ct.jsxs)(ct.Fragment, {
                  children: [(0, ct.jsx)(nt.b, {
                    name: "crosshairs"
                  }), " ", Yt]
                })]
              })]
            })]
          }, Lt)
        }))]
      })
    }
    var Nr = Bt(65309);
    const gr = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Lr(tt) {
      let {
        store: rt
      } = tt;
      const Bt = xr((0, Pt.f)(rt, "kill"), 2500),
        kt = (0, Wt.r)();
      return Bt ? (0, ct.jsx)(Dr, {
        victimName: kt(Bt.wire[2]),
        headshot: Bt.wire[4],
        killsThisLife: Bt.wire[5],
        gold: Bt.wire[6]
      }, Bt.seq) : null
    }

    function Yr(tt) {
      let {
        store: rt
      } = tt;
      const Bt = xr((0, Pt.f)(rt, "tier"), 3500);
      return Bt ? (0, ct.jsx)(dr, {
        tier: Bt.wire[1],
        perk: Bt.wire[2],
        icon: Bt.wire[3]
      }, Bt.seq) : null
    }

    function Dr(tt) {
      let {
        victimName: rt,
        headshot: Bt,
        killsThisLife: kt,
        gold: St
      } = tt;
      const {
        t: Nt
      } = (0, Mt.B)(), gt = gr[Math.min(kt, gr.length - 1)];
      return (0, ct.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [gt && (0, ct.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Nt(gt)
        }), (0, ct.jsxs)(Ht.d, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, ct.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Nt("cubeWarfareHud:eliminated")
          }), (0, ct.jsx)("span", {
            className: "CubeWarfareKillName",
            children: rt
          })]
        }), (0, ct.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [St > 0 && (0, ct.jsxs)(Ht.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${St}`, (0, ct.jsx)(nt.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Bt && (0, ct.jsxs)(Ht.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, ct.jsx)(nt.b, {
              name: "crosshairs"
            }), Nt("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function dr(tt) {
      let {
        tier: rt,
        perk: Bt,
        icon: kt
      } = tt;
      const {
        t: St
      } = (0, Mt.B)();
      return (0, ct.jsxs)(Ht.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, ct.jsx)(Ht.d, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, ct.jsx)(nt.b, {
            name: kt || "crosshairs"
          })
        }), (0, ct.jsxs)("div", {
          children: [(0, ct.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: St("cubeWarfareHud:tierReached", {
              tier: rt
            })
          }), (0, ct.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Bt ? St("cubeWarfareHud:perkActive", {
              perk: Bt
            }) : St("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function xr(tt, rt) {
      return (0, Nr.b)(tt ? tt.at + rt : 0), tt && performance.now() - tt.at < rt ? tt : null
    }
    var nr = Bt(4414);

    function Ur() {
      var tt, rt;
      const Bt = null === (tt = (0, nr.n)("currencyAmounts")) || void 0 === tt || null === (rt = tt.gold) || void 0 === rt ? void 0 : rt.amount,
        [St, Nt] = (0, kt.useState)(0),
        gt = (0, kt.useRef)(Bt);
      return (0, kt.useEffect)((() => {
        void 0 !== Bt && void 0 !== gt.current && Bt > gt.current && Nt((tt => tt + 1)), gt.current = Bt
      }), [Bt]), void 0 === Bt ? null : (0, ct.jsx)(Br.i, {
        placement: "statBars",
        children: (0, ct.jsxs)(Ht.d, {
          level: 3,
          surface: "hud",
          className: xt()("CubeWarfareWallet SmallTextBold", {
            Bump: St > 0
          }),
          children: [(0, ct.jsx)(nt.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Bt]
        }, St)
      })
    }

    function Mr(tt) {
      let {
        endsAt: rt
      } = tt;
      return 0 === rt ? null : (0, ct.jsx)(Wr, {
        endsAt: rt
      }, rt)
    }

    function ir(tt) {
      let {
        endsAt: rt
      } = tt;
      return (0, Nr.b)(rt), rt <= performance.now() ? null : (0, ct.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Wr(tt) {
      let {
        endsAt: rt
      } = tt;
      const {
        t: Bt
      } = (0, Mt.B)(), [St] = (0, kt.useState)((() => Math.max(0, rt - performance.now())));
      return (0, Nr.b)(rt), rt <= performance.now() ? null : (0, ct.jsxs)(Ht.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, ct.jsx)(nt.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, ct.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Bt("cubeWarfareHud:spawnProtected"), (0, ct.jsx)("small", {
            children: Bt("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, ct.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${St}ms`
          }
        })]
      })
    }
    var fr = Bt(65307),
      Kr = Bt(2534);
    const Zr = tt => {
      var rt;
      const Bt = null === (rt = tt.attributes.customAttributes) || void 0 === rt ? void 0 : rt.shotsLeft;
      return "number" === typeof Bt && tt.clipSize ? (0, ct.jsx)(Xr, {
        item: tt,
        shotsLeft: Bt,
        clipSize: tt.clipSize
      }) : null
    };

    function Xr(tt) {
      let {
        item: rt,
        shotsLeft: Bt,
        clipSize: St
      } = tt;
      const {
        t: Nt
      } = (0, Mt.B)(), gt = function(tt, rt, Bt) {
        const [St, Nt] = (0, kt.useState)(null), gt = (0, kt.useRef)(tt), Lt = (0, kt.useRef)(0);
        return (0, zt.e)("middleScreenBarInitiate", (tt => {
          let {
            duration: Bt
          } = tt;
          Bt >= 400 && gt.current < rt && Nt({
            key: ++Lt.current,
            ms: Bt
          })
        })), (0, zt.e)("middleScreenBarRemove", (() => {
          Nt(null)
        })), (0, kt.useEffect)((() => {
          const rt = tt > gt.current;
          gt.current = tt, rt && Nt(null)
        }), [tt]), (0, kt.useEffect)((() => {
          Nt(null)
        }), [Bt]), (0, kt.useEffect)((() => {
          if (!St) return;
          const tt = window.setTimeout((() => {
            Nt(null)
          }), St.ms);
          return () => {
            window.clearTimeout(tt)
          }
        }), [St]), St
      }(Bt, St, rt.instance), Lt = Bt <= Math.ceil(.25 * St);
      return (0, ct.jsx)(Br.i, {
        placement: "statBars",
        children: (0, ct.jsxs)(Ht.d, {
          level: 3,
          surface: "hud",
          className: xt()("CubeWarfareAmmo", {
            Low: Lt,
            Reloading: null !== gt
          }),
          children: [null === gt && (0, ct.jsxs)(ct.Fragment, {
            children: [(0, ct.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Bt
            }), (0, ct.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${St}`
            })]
          }), null !== gt && (0, ct.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Nt("cubeWarfareHud:reloading"), (0, ct.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${gt.ms}ms`
              }
            }, gt.key)]
          }), (0, ct.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, ct.jsx)(et.e, {
              itemName: rt.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Lt && null === gt && (0, ct.jsx)(Kr.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Qr(tt) {
      let {
        store: rt
      } = tt;
      const Bt = (0, Pt.f)(rt, "hud"),
        St = (0, Pt.f)(rt, "leaderboard"),
        Nt = (0, Wt.n)();
      ! function(tt) {
        (0, kt.useEffect)((() => {
          const rt = (0, lt.v)({
              headshot: (rt, Bt) => {
                var kt;
                const St = performance.now(),
                  Nt = tt.get("killfeed").findLast((tt => {
                    let {
                      at: kt,
                      wire: Nt
                    } = tt;
                    return Nt[0] === rt && Nt[1] === Bt && St - kt < 3e3
                  }));
                return null !== (kt = null === Nt || void 0 === Nt ? void 0 : Nt.wire[3]) && void 0 !== kt && kt
              },
              streakLabel: tt => `\xd7${tt}`
            }),
            Bt = (0, lt.r)(Zr);
          return () => {
            rt(), Bt()
          }
        }), [tt])
      }(rt);
      const gt = Bt.wire;
      if (!gt || "match" !== gt[1] || Nt) return null;
      const Lt = !gt[7];
      return (0, ct.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, ct.jsx)(It, {
          wire: gt,
          endsAt: Bt.endsAt,
          leaderboard: St
        }), Lt && (0, ct.jsxs)(ct.Fragment, {
          children: [(0, ct.jsx)(kr, {
            wire: gt
          }), (0, ct.jsx)(wr, {
            store: rt,
            protectionEndsAt: Bt.spawnProtectionEndsAt
          }), (0, ct.jsx)(Ur, {}), (0, ct.jsx)(ir, {
            endsAt: Bt.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function wr(tt) {
      let {
        store: rt,
        protectionEndsAt: Bt
      } = tt;
      const {
        isTouchScreen: kt
      } = (0, qt.j)(["isTouchScreen"]), St = (0, zt.g)("aimingOverlay", "none"), Nt = (0, ct.jsx)(Mr, {
        endsAt: Bt
      }), gt = (0, ct.jsx)(Yr, {
        store: rt
      }), Lt = (0, ct.jsx)(Lr, {
        store: rt
      });
      if (!kt) return (0, ct.jsxs)(fr.b, {
        place: "OverHotbar",
        children: [Nt, gt, Lt]
      });
      const Yt = "sniper" === St;
      return (0, ct.jsxs)(ct.Fragment, {
        children: [(0, ct.jsxs)(fr.b, {
          place: "AboveCrosshair",
          hidden: Yt,
          children: [Nt, Lt]
        }), (0, ct.jsx)(fr.b, {
          place: "BelowCrosshair",
          hidden: Yt,
          children: gt
        })]
      })
    }
    var hr = Bt(65321),
      Or = Bt(471),
      jr = Bt(1316),
      Pr = Bt(1902),
      cr = Bt(65327),
      br = Bt(65315);

    function mr(tt) {
      var rt;
      let {
        store: Bt,
        variation: kt,
        state: St
      } = tt;
      const {
        t: Nt
      } = (0, Mt.B)(), gt = (0, Pt.f)(Bt, "death"), Lt = (0, Pt.f)(Bt, "leaderboard"), Yt = (0, Wt.r)(), Dt = (0, br.i)(gt, St.alive), [, dt, xt, Ut, it, ft, Xt, Qt, wt] = null !== Dt && void 0 !== Dt ? Dt : [], ht = "player" === dt && "" !== xt, Ot = null === (rt = Lt.find((tt => tt[0] === xt))) || void 0 === rt ? void 0 : rt[2];
      return (0, ct.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": ht && Ot ? Zt(Ot, kt) : void 0
        },
        children: [(0, ct.jsx)(cr.b, {
          killerId: ht && null !== xt && void 0 !== xt ? xt : null,
          eyebrow: ht && Nt(`${Kt}killedBy`),
          title: ht ? Yt(null !== Ut && void 0 !== Ut ? Ut : "") : Nt(yr(dt)),
          detail: it && (0, ct.jsxs)(ct.Fragment, {
            children: [(0, ct.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, ct.jsx)(et.e, {
                itemName: it,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, ct.jsx)("span", {
              children: it
            }), ft && (0, ct.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, ct.jsx)(nt.b, {
                name: "crosshairs"
              }), " ", Nt(`${Kt}headshot`)]
            })]
          }),
          state: St
        }), Dt && (0, ct.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, ct.jsx)(Wt.i, {
            surface: "card",
            value: String(Xt),
            label: Nt(`${Kt}killsThisLife`)
          }), (0, ct.jsx)(Wt.i, {
            surface: "card",
            icon: (0, ct.jsx)(nt.b, {
              name: "crosshairs"
            }),
            value: String(Qt),
            label: Nt(`${Kt}streakPoints`)
          }), (0, ct.jsx)(Wt.i, {
            surface: "card",
            icon: (0, ct.jsx)(nt.b, {
              name: "coins"
            }),
            value: `+${wt}`,
            label: Nt(`${Kt}goldEarned`),
            gold: !0
          })]
        }), (0, ct.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, ct.jsx)(Pr.g, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              jr.g.openPage(Or.j.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, ct.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Nt(`${Kt}changeLoadout`), (0, ct.jsx)(Kr.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, ct.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: St.status
          })]
        })]
      })
    }

    function yr(tt) {
      switch (tt) {
        case "self":
          return `${Kt}diedSelf`;
        case "void":
          return `${Kt}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Fr = Bt(2625);
    const pr = [1, 0, 2],
      ar = [`${Kt}place1`, `${Kt}place2`, `${Kt}place3`],
      sr = [`${Kt}place1Short`, `${Kt}place2Short`, `${Kt}place3Short`],
      Cr = {
        streak: `${Kt}reasonTimeUp_streak`,
        diamonds: `${Kt}reasonTimeUp_diamonds`,
        kills: `${Kt}reasonTimeUp_kills`
      },
      Vr = {
        streak: null,
        diamonds: `${Kt}reasonTarget_diamonds`,
        kills: `${Kt}reasonTarget_kills`
      };

    function Tr(tt) {
      let {
        store: rt
      } = tt;
      const Bt = (0, Pt.f)(rt, "roundEnd"),
        kt = (0, Pt.f)(rt, "hud").wire,
        St = (0, Fr.h)("localPlayerAlive"),
        Nt = (0, Ut.j)(Bt.lobbyAt),
        gt = (0, Wt.n)();
      return "roundEnd" !== Bt.wire[0] || !kt || !St || Nt <= 0 || gt ? null : (0, ct.jsx)(ur, {
        wire: Bt.wire,
        hud: kt,
        lobbyAt: Bt.lobbyAt,
        secondsLeft: Nt
      }, Bt.lobbyAt)
    }
    const ur = (0, kt.memo)((function(tt) {
      let {
        wire: rt,
        hud: Bt,
        lobbyAt: St,
        secondsLeft: Nt
      } = tt;
      const {
        t: gt
      } = (0, Mt.B)(), [Lt] = (0, kt.useState)((() => Math.max(0, St - performance.now()))), Yt = (0, Wt.r)(), [, Dt, dt, Ut, , it, ft, Zt, wt, ht, , Ot, Pt, bt, mt, yt, Ft, pt] = rt, [, , st, Ct, , Vt, Tt, ut] = Bt, Jt = "tdm" === st, At = tt => tt === Tt ? gt(`${Kt}teamYours`, {
        team: gt(Qt[tt])
      }) : gt(Qt[tt]);
      return (0, ct.jsxs)("div", {
        className: xt()("ShootingResults", "win" === Dt ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${pt}ms`,
          "--lobbyElapsedMs": `${Math.max(0,pt-Lt)}ms`
        },
        children: [(0, ct.jsx)(Wt.e, {
          children: Jr(gt, rt, Jt, ut, Yt)
        }), (0, ct.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Jt && (0, ct.jsxs)(ct.Fragment, {
            children: [(0, ct.jsx)("span", {
              className: "ShootingResultsTeam",
              children: At("Red")
            }), (0, ct.jsx)("b", {
              style: Xt("Red", "tdm"),
              children: Zt
            }), (0, ct.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, ct.jsx)("b", {
              style: Xt("Blue", "tdm"),
              children: wt
            }), (0, ct.jsx)("span", {
              className: "ShootingResultsTeam",
              children: At("Blue")
            })]
          }), !Jt && ("win" === Dt || "" !== it) && (0, ct.jsxs)(ct.Fragment, {
            children: [(0, ct.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Dt ? gt(`${Kt}youWonWith`) : gt(`${Kt}playerWonWith`, {
                name: Yt(it)
              })
            }), (0, ct.jsx)("b", {
              style: Xt(Ut, "ffa"),
              children: ht
            })]
          })]
        }), (0, ct.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Ar(gt, ft, Jt, jt(Ct), Vt)
        }), Ot.length > 0 && (0, ct.jsx)("div", {
          className: "ShootingResultsPodium",
          children: pr.filter((tt => tt < Ot.length)).map((tt => (0, ct.jsx)(qr, {
            entry: Ot[tt],
            place: tt,
            mvp: Ot[tt][0] === Pt,
            tdm: Jt
          }, tt)))
        }), !ut && (0, ct.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, ct.jsx)(Wt.i, {
            surface: "hud",
            value: String(bt),
            label: gt(`${Kt}kills`)
          }), (0, ct.jsx)(Wt.i, {
            surface: "hud",
            value: String(mt),
            label: gt(`${Kt}deaths`)
          }), (0, ct.jsx)(Wt.i, {
            surface: "hud",
            icon: (0, ct.jsx)(nt.b, {
              name: "crosshairs"
            }),
            value: String(yt),
            label: gt(`${Kt}bestStreak`)
          }), (0, ct.jsx)(Wt.i, {
            surface: "hud",
            icon: (0, ct.jsx)(nt.b, {
              name: "coins"
            }),
            value: `+${Ft}`,
            label: gt(`${Kt}goldEarned`),
            gold: !0
          })]
        }), (0, ct.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, ct.jsx)("span", {
            children: gt(`${Kt}backToLobby`, {
              seconds: String(Nt)
            })
          }), (0, ct.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, ct.jsx)("i", {})
          })]
        })]
      })
    }));

    function Jr(tt, rt, Bt, kt, St) {
      const [, Nt, gt, Lt, , Yt] = rt;
      return kt && Bt ? tt(`${Kt}teamWins`, {
        team: ht(Lt) ? tt(Qt[Lt]) : Lt
      }) : kt ? "" === Yt ? tt(`${Kt}matchOver`) : tt(`${Kt}playerWins`, {
        name: St(Yt)
      }) : "win" === Nt ? tt(`${Kt}victory`) : Bt || 0 === gt ? tt(`${Kt}defeat`) : gt <= ar.length ? tt(ar[gt - 1]) : tt(`${Kt}placeNth`, {
        place: String(gt)
      })
    }

    function Ar(tt, rt, Bt, kt, St) {
      switch (rt) {
        case "timeUp":
          return tt(Cr[kt]);
        case "target": {
          const rt = Vr[kt];
          return rt && St > 0 ? tt(rt, {
            target: String(St)
          }) : tt(`${Kt}reasonTarget`)
        }
        case "lastTeam":
          return tt(Bt ? `${Kt}reasonLastTeam` : `${Kt}reasonLastPlayer`)
      }
    }

    function qr(tt) {
      let {
        entry: rt,
        place: Bt,
        mvp: kt,
        tdm: St
      } = tt;
      const {
        t: Nt
      } = (0, Mt.B)(), gt = (0, Wt.r)(), [Lt, Yt, Dt, dt, Ut] = rt, it = (0, Wt.j)();
      return (0, ct.jsxs)(Ht.d, {
        level: 3,
        surface: "page",
        className: xt()("ShootingPodiumCard", `Place${Bt+1}`, {
          Mvp: kt,
          Mine: Lt === it,
          Team: St
        }),
        style: St ? Xt(Dt, "tdm") : void 0,
        children: [kt && (0, ct.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, ct.jsx)(nt.b, {
            name: "crown"
          })
        }), (0, ct.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, ct.jsx)(Wt.d, {
            playerId: Lt
          })
        }), (0, ct.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Nt(sr[Bt]), kt && ` \xb7 ${Nt(`${Kt}mvp`)}`]
        }), (0, ct.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: gt(Yt)
        }), (0, ct.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Nt(`${Kt}podiumStats`, {
            kills: String(dt),
            score: String(Ut)
          })
        })]
      })
    }

    function zr(tt) {
      var rt, Bt;
      let {
        store: St,
        variation: Nt
      } = tt;
      const Lt = "lobby" !== (null !== (rt = null === (Bt = (0, Pt.f)(St, "hud").wire) || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== rt ? rt : "lobby");
      return (0, hr.e)(Lt), (0, kt.useEffect)((() => (0, gt.Q)((tt => (0, ct.jsx)(mr, {
        store: St,
        variation: Nt,
        state: tt
      })))), [St, Nt]), (0, ct.jsx)(Tr, {
        store: St
      })
    }

    function lr(tt) {
      return (0, ct.jsxs)(ct.Fragment, {
        children: [(0, ct.jsx)(Qr, {
          ...tt
        }), (0, ct.jsx)(zr, {
          ...tt
        }), (0, ct.jsx)(Jt, {
          ...tt
        })]
      })
    }
    const or = "CubeWarfareUi",
      er = "CubeWarfareFfa",
      Hr = function(tt, rt, Bt, Nt) {
        let {
          localPlayerId: dt
        } = Nt;
        const xt = new Ct,
          nt = "tdm" === Bt ? "tdm" : "ffa";
        let Ut = null,
          Mt = null,
          it = null;
        return {
          onCreate: tt => {
            document.body.classList.add(or), document.body.classList.toggle(er, "ffa" === nt), Mt = new Yt.d(tt, dt), it = (0, Dt.c)(tt), Ut = (0, gt.R)((0, kt.createElement)(kt.Fragment, null, (0, kt.createElement)(Lt.d, {
              controller: Mt
            }), (0, kt.createElement)(lr, {
              store: xt,
              votes: it,
              variation: nt
            })), {
              content: (0, kt.createElement)(yt, {
                store: xt,
                variation: nt
              })
            })
          },
          onClose: () => {
            var tt, rt, Bt;
            document.body.classList.remove(or, er), null === (tt = Ut) || void 0 === tt || tt(), Ut = null, null === (rt = Mt) || void 0 === rt || rt.dispose(), Mt = null, null === (Bt = it) || void 0 === Bt || Bt.dispose(), it = null
          },
          onAfterRender: (tt, rt) => {
            var Bt;
            null === (Bt = Mt) || void 0 === Bt || Bt.frame(rt.cameraHeading)
          },
          onReceivedMessageFromServer: (tt, rt) => {
            if (xt.rn(tt, rt), tt === St) {
              var Bt;
              const tt = xt.get("lobby").wire;
              null === (Bt = it) || void 0 === Bt || Bt.onCards("lobby" === tt[0] ? tt[9] : [])
            }
          }
        }
      }
  },
  65577: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    var kt = Bt(69),
      St = Bt(1338);
    const Nt = (0, kt.memo)((function(tt) {
      let {
        controller: rt
      } = tt;
      return (0, St.jsxs)("div", {
        className: "DamageFeedback",
        ref: rt.bindElement,
        children: [(0, St.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, St.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, St.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65573: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt
    });
    var kt = Bt(4429),
      St = Bt(19);
    const Nt = "DamageFeedbackArcsShown",
      gt = "DamageFeedbackLowShown",
      Lt = .45,
      Yt = .2;
    class Dt {
      constructor(tt, rt) {
        let {
          arcs: Bt = !0,
          edgeGlow: kt = !0,
          lowHealthShade: Nt = !0,
          enabled: gt = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = tt, this.localPlayerId = rt, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.kB = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = tt => {
          var rt, Bt;
          this.clearHits(), this.root = tt, this.lowLayer = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackLow")) && void 0 !== rt ? rt : null, this.arcLayer = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackArcs")) && void 0 !== Bt ? Bt : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Bt,
          edgeGlow: kt,
          lowHealthShade: Nt
        }, this.enabled = gt, this.token = St.g.subscribe("damagedByOtherPlayer", (tt => {
          let {
            direction: rt,
            rB: Bt
          } = tt;
          this.onHurt(rt, Bt)
        })), this.syncHealth(), this.showBodyClasses()
      }
      Wy(tt) {
        tt !== this.enabled && (this.enabled = tt, this.showBodyClasses(), tt || this.clearHits(), this.showRoot())
      }
      frame(tt) {
        this.syncHealth(), this.cameraHeading = tt;
        for (const rt of this.arcs) this.drawArcAngle(rt)
      }
      dispose() {
        St.g.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Nt, gt)
      }
      showBodyClasses() {
        document.body.classList.toggle(Nt, this.enabled && this.parts.arcs), document.body.classList.toggle(gt, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var tt;
        const rt = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Bt = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.watchingId) && void 0 !== tt ? tt : null;
        Bt !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Bt);
        const St = (0, kt.e)(rt, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Nt = (0, kt.e)(rt, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          gt = (0, kt.e)(rt, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(St, this.readHealth) && Object.is(Nt, this.readShield) && Object.is(gt, this.readMaxHealth)) return;
        if (this.readHealth = St, this.readShield = Nt, this.readMaxHealth = gt, null === St || void 0 === St || !gt) return this.lastHealthPool = null, this.maxHealth = null, this.kB = 1, this.dead = !1, void this.drawLow();
        const Lt = St + (null !== Nt && void 0 !== Nt ? Nt : 0);
        if (null !== this.lastHealthPool && Lt < this.lastHealthPool) {
          const tt = performance.now(),
            rt = (this.lastHealthPool - Lt) / gt;
          this.lastDrop = tt - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + rt,
            at: this.lastDrop.at
          } : {
            frac: rt,
            at: tt
          }
        }
        this.dead = St <= 0, this.dead && this.clearHits(), this.lastHealthPool = Lt, this.maxHealth = gt, this.kB = St > 0 ? St / gt : 1, this.drawLow()
      }
      onHurt(tt, rt) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Bt = Math.min(1, this.takeDamageFrac(rt) / .3);
        null !== tt && this.parts.arcs && this.showArc(tt, Bt), this.parts.edgeGlow && this.flashEdge(null === tt ? null : tt - this.cameraHeading, .4 + .6 * Bt)
      }
      takeDamageFrac(tt) {
        if (void 0 !== tt && this.maxHealth) return tt / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: rt
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, rt
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const tt = xt((Lt - this.kB) / .25),
          rt = xt((Yt - this.kB) / .15000000000000002),
          Bt = this.kB < Lt;
        this.lowLayer.classList.toggle("Active", Bt), this.lowLayer.classList.toggle("Critical", this.kB < Yt), this.lowLayer.style.opacity = String(Bt ? .55 + .3 * tt + .15 * rt : 0)
      }
      showArc(tt, rt) {
        var Bt, kt;
        if (!this.arcLayer) return;
        let St = this.arcs.find((rt => dt(rt.direction, tt) < .6));
        if (!St) {
          const rt = document.createElement("div");
          rt.className = "DamageFeedbackArc", rt.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(rt), St = {
            element: rt,
            direction: tt,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(St)
        }
        St.direction = tt, this.drawArcAngle(St);
        const Nt = St.fade ? Number(getComputedStyle(St.element).opacity) : 0;
        null === (Bt = St.fade) || void 0 === Bt || Bt.cancel(), null === (kt = St.pop) || void 0 === kt || kt.cancel(), St.element.style.opacity = "1";
        const gt = St.element.animate([{
          opacity: Nt
        }, {
          opacity: 1
        }], 144);
        St.fade = gt, St.pop = St.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * rt
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Lt = St;
        gt.onfinish = () => {
          if (Lt.fade !== gt) return;
          const tt = Lt.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          tt.startTime = gt.startTime, Lt.fade = tt, tt.onfinish = () => {
            Lt.fade === tt && (Lt.element.remove(), nt(this.arcs, Lt))
          }
        }
      }
      drawArcAngle(tt) {
        const rt = tt.direction - this.cameraHeading;
        (null === tt.drawnAngle || Math.abs(rt - tt.drawnAngle) > .005) && (tt.drawnAngle = rt, tt.element.style.rotate = `${rt}rad`)
      }
      flashEdge(tt, rt) {
        var Bt, kt, St;
        if (!this.root) return;
        let Nt = this.flashes.find((rt => null === rt.angle || null === tt ? rt.angle === tt : dt(rt.angle, tt) < .5));
        if (!Nt) {
          const rt = document.createElement("div");
          rt.className = "DamageFeedbackFlash";
          const Bt = rt.appendChild(document.createElement("div"));
          Bt.className = "DamageFeedbackFlashGlow", this.root.insertBefore(rt, this.arcLayer), Nt = {
            element: rt,
            glow: Bt,
            angle: tt,
            level: 0,
            animation: null
          }, this.flashes.push(Nt)
        }
        const gt = null === (Bt = Nt.animation) || void 0 === Bt || null === (kt = Bt.effect) || void 0 === kt ? void 0 : kt.getComputedTiming().progress,
          Lt = null === gt || void 0 === gt ? 0 : Nt.level * (1 - gt);
        Nt.level = Math.min(1, Math.max(rt, Lt + .6 * rt)), Nt.angle = tt;
        const {
          x: Yt,
          y: Dt,
          rx: xt,
          ry: Ut
        } = function(tt, rt) {
          const Bt = window.innerWidth,
            kt = window.innerHeight;
          if (null === tt) return {
            x: Bt / 2,
            y: kt / 2,
            rx: 0,
            ry: 0
          };
          const St = Math.sin(tt),
            Nt = -Math.cos(tt),
            gt = Bt / 2 / Math.max(1e-6, Math.abs(St)),
            Lt = kt / 2 / Math.max(1e-6, Math.abs(Nt)),
            Yt = Math.min(gt, Lt),
            Dt = Math.round(Bt / 2 + St * Yt),
            dt = Math.round(kt / 2 + Nt * Yt),
            xt = kt / 100 * (.85 + .25 * rt),
            nt = gt <= Lt,
            Ut = Math.round((nt ? 30 : 74) * xt),
            Mt = Math.round((nt ? 58 : 26) * xt);
          return {
            x: Dt,
            y: dt,
            rx: Ut,
            ry: Mt
          }
        }(tt, Nt.level), {
          style: Mt
        } = Nt.glow;
        Nt.glow.classList.toggle("Everywhere", null === tt), Mt.setProperty("--glowX", `${Yt}px`), Mt.setProperty("--glowY", `${Dt}px`), Mt.setProperty("--glowRx", `${xt}px`), Mt.setProperty("--glowRy", `${Ut}px`), Nt.element.style.transformOrigin = `${Yt}px ${Dt}px`, null === (St = Nt.animation) || void 0 === St || St.cancel();
        const it = Nt.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Nt.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Nt.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Nt.level
        });
        Nt.animation = it;
        const Wt = Nt;
        it.onfinish = () => {
          Wt.animation === it && (Wt.element.remove(), nt(this.flashes, Wt))
        }
      }
      clearHits() {
        for (const kt of this.arcs) {
          var tt, rt;
          null === (tt = kt.fade) || void 0 === tt || tt.cancel(), kt.fade = null, null === (rt = kt.pop) || void 0 === rt || rt.cancel(), kt.element.remove()
        }
        this.arcs.length = 0;
        for (const kt of this.flashes) {
          var Bt;
          null === (Bt = kt.animation) || void 0 === Bt || Bt.cancel(), kt.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function dt(tt, rt) {
      return Math.abs(Math.atan2(Math.sin(tt - rt), Math.cos(tt - rt)))
    }

    function xt(tt) {
      return Math.max(0, Math.min(1, tt))
    }

    function nt(tt, rt) {
      const Bt = tt.indexOf(rt); - 1 !== Bt && tt.splice(Bt, 1)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);