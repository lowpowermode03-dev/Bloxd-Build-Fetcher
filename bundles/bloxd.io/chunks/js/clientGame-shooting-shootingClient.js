export const id = 31;
export const ids = [31];
export const modules = {
  65989: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => ym
    });
    var Qk = Gk(68);
    const hk = "shootingLobby",
      ck = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var xk = Gk(4287),
      Hk = Gk(65752),
      Jk = Gk(65743),
      dk = Gk(65380),
      Zk = Gk(1291),
      jk = Gk.n(Zk),
      Mk = Gk(1807),
      nk = Gk(42359),
      ek = Gk(1424),
      Xk = Gk(65396),
      Uk = Gk(65400),
      gk = Gk(450);
    const lk = "shootingOverlays:";

    function pk(kk, mk) {
      var Gk;
      return "tdm" === mk && Pk(kk) ? ck[kk] : null !== (Gk = (0, gk.fb)(kk)) && void 0 !== Gk ? Gk : "#ffffff"
    }

    function qk(kk, mk) {
      return {
        "--team": pk(kk, mk)
      }
    }
    const Ck = {
        Red: `${lk}teamRed`,
        Blue: `${lk}teamBlue`
      },
      Rk = {
        diamonds: `${lk}mutation_diamonds`,
        explosives: `${lk}mutation_explosives`,
        gungame: `${lk}mutation_gungame`
      };

    function Pk(kk) {
      return Object.hasOwn(ck, kk)
    }
    const Lk = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function ik(kk) {
      return Lk[kk]
    }
    var Ik = Gk(65408),
      Tk = Gk(1322);
    const vk = ["Red", "Blue"],
      Sk = {
        streak: `${lk}scoreIs_streak`,
        diamonds: `${lk}scoreIs_diamonds`,
        kills: `${lk}scoreIs_kills`
      };

    function uk(kk) {
      var mk;
      let {
        store: Gk,
        variation: Qk
      } = kk;
      const {
        t: hk
      } = (0, ek.F)(), ck = (0, Ik.e)(Gk, "leaderboard"), xk = (0, Ik.e)(Gk, "hud"), [, Hk = "lobby", , Jk = "normal", , , dk = "", , , Zk = null] = null !== (mk = xk.wire) && void 0 !== mk ? mk : [], gk = (0, nk.g)("match" === Hk ? xk.endsAt : 0), pk = (0, Uk.l)(), qk = "tdm" === Qk, Pk = "normal" === Jk ? null : Rk[Jk], Lk = "Blue" === dk ? [...vk].reverse() : vk, uk = kk => "tdm" !== (null === Zk || void 0 === Zk ? void 0 : Zk[0]) ? 0 : "Red" === kk ? Zk[1] : Zk[2];
      return (0, Tk.jsxs)(Xk.g, {
        titleId: "shootingBoardTitle",
        title: hk(qk ? `${lk}teamDeathmatch` : `${lk}freeForAll`),
        className: jk()({
          ShootingBoardFfa: !qk
        }),
        meta: (0, Tk.jsxs)(Tk.Fragment, {
          children: [Pk && (0, Tk.jsx)("span", {
            children: hk(Pk)
          }), "match" === Hk && (0, Tk.jsxs)("span", {
            children: [(0, Tk.jsx)(Mk.c, {
              name: "stopwatch"
            }), " ", (0, nk.c)(gk)]
          })]
        }),
        footer: (0, Tk.jsxs)(Tk.Fragment, {
          children: [(0, Tk.jsx)("span", {
            children: hk(Sk[ik(Jk)])
          }), (0, Tk.jsx)("span", {
            children: hk(`${lk}kdLegend`)
          })]
        }),
        children: [qk && Lk.map((kk => (0, Tk.jsx)(Dk, {
          title: hk(Ck[kk]),
          team: {
            id: kk,
            score: uk(kk),
            mine: kk === dk
          },
          rows: ck.filter((mk => mk[2] === kk)),
          localId: pk
        }, kk))), !qk && (0, Tk.jsx)(Dk, {
          title: hk(`${lk}players`),
          team: null,
          rows: ck,
          localId: pk
        })]
      })
    }

    function Dk(kk) {
      let {
        title: mk,
        team: Gk,
        rows: Qk,
        localId: hk
      } = kk;
      const {
        t: ck
      } = (0, ek.F)(), xk = (0, Uk.o)(), Hk = [{
        key: "name",
        header: (0, Tk.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Tk.jsxs)("span", {
            children: [mk, (null === Gk || void 0 === Gk ? void 0 : Gk.mine) && (0, Tk.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", ck(`${lk}you`)]
            })]
          }), Gk && (0, Tk.jsx)("b", {
            children: Gk.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Tk.jsx)("abbr", {
          title: ck(`${lk}kills`),
          children: ck(`${lk}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Tk.jsx)("abbr", {
          title: ck(`${lk}deaths`),
          children: ck(`${lk}deathsShort`)
        })
      }, {
        key: "score",
        header: ck(`${lk}score`)
      }];
      return (0, Tk.jsx)(Xk.e, {
        columns: Hk,
        teamStyle: Gk ? qk(Gk.id, "tdm") : void 0,
        rows: Qk,
        getRowKey: kk => kk[0],
        renderRow: (kk, mk) => {
          const [Qk, ck, Hk, Jk, dk, Zk, Mk] = kk, nk = mk + 1;
          return (0, Tk.jsx)(Xk.b, {
            playerId: Qk,
            name: xk(ck),
            mine: Qk === hk,
            dead: !Mk,
            style: Gk ? void 0 : qk(Hk, "ffa"),
            lead: !Gk && (0, Tk.jsx)("span", {
              className: jk()("ShootingBoardPlace", `Place${nk}`),
              children: nk
            }),
            values: [Jk, dk, Zk]
          })
        }
      })
    }
    var ak = Gk(65416);

    function wk(kk) {
      return `shooting:${kk}`
    }
    class Ek extends Ik.b {
      constructor() {
        super(wk, {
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
      fj(kk, mk) {
        switch (kk) {
          case "shootingHud":
            return this.receiveHud(mk), !0;
          case hk: {
            const kk = mk;
            return this.set("lobby", {
              wire: kk,
              startsAt: "lobby" === kk[0] ? (0, ak.d)(kk[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const kk = mk;
            return this.set("roundEnd", {
              wire: kk,
              lobbyAt: "roundEnd" === kk[0] ? performance.now() + kk[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", mk), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(mk)]), !0;
          case "shootingEvent":
            return this.receiveEvent(mk), !0;
          default:
            return !1
        }
      }
      receiveHud(kk) {
        var mk;
        const Gk = this.get("hud"),
          Qk = (null === (mk = Gk.wire) || void 0 === mk ? void 0 : mk[1]) === kk[1];
        Gk.wire && !Qk && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: kk,
          endsAt: (0, ak.d)(kk[4], Qk ? Gk.endsAt : 0),
          spawnProtectionEndsAt: 0 === kk[13] ? 0 : (0, ak.d)(kk[13], Gk.spawnProtectionEndsAt)
        })
      }
      receiveEvent(kk) {
        switch (kk[0]) {
          case "kill":
            this.set("kill", this.entry(kk));
            break;
          case "tier":
            this.set("tier", this.entry(kk));
            break;
          case "death":
            this.set("death", this.entry(kk))
        }
      }
    }
    var Yk = Gk(65419),
      Ok = Gk(65425),
      Kk = Gk(65449);

    function bk(kk) {
      var mk;
      let {
        store: Gk,
        votes: Qk,
        variation: hk
      } = kk;
      const {
        t: ck
      } = (0, ek.F)(), xk = (0, Ik.e)(Gk, "lobby");
      if ("lobby" !== xk.wire[0]) return null;
      const Hk = xk.wire;
      return (0, Tk.jsx)(Yk.e, {
        status: (0, Tk.jsx)(tk, {
          wire: Hk,
          startsAt: xk.startsAt,
          variation: hk
        }),
        cards: Hk[9].length > 0 && (0, Tk.jsx)(Kk.e, {
          maps: Hk[9],
          myVoteWeight: null !== (mk = Hk[10]) && void 0 !== mk ? mk : 1,
          mapAdd: Hk[11],
          votes: Qk,
          imageDir: "shooting",
          mutationLabel: kk => "normal" === kk ? null : ck(Rk[kk])
        })
      })
    }
    const tk = (0, Qk.memo)((function(kk) {
      let {
        wire: mk,
        startsAt: Gk,
        variation: Qk
      } = kk;
      const {
        t: hk
      } = (0, ek.F)(), [, ck, , xk, Hk, Jk, dk, Zk, jk] = mk;
      return (0, Tk.jsxs)(Ok.f, {
        waiting: "waiting" === ck,
        startsAt: Gk,
        children: ["tdm" === Qk && (0, Tk.jsxs)(Tk.Fragment, {
          children: [(0, Tk.jsx)(Ok.b, {
            label: hk(Ck.Blue),
            count: dk,
            cap: Zk,
            mine: "Blue" === jk,
            style: qk("Blue", "tdm")
          }), (0, Tk.jsx)(Ok.i, {
            onPad: "" !== jk
          }), (0, Tk.jsx)(Ok.b, {
            label: hk(Ck.Red),
            count: Jk,
            cap: Zk,
            mine: "Red" === jk,
            style: qk("Red", "tdm")
          })]
        }), "ffa" === Qk && (0, Tk.jsx)(Ok.e, {
          count: xk,
          max: Hk
        })]
      })
    }));
    var Bk = Gk(19),
      Nk = Gk(1905),
      Wk = Gk(42141),
      Vk = Gk(13034),
      zk = Gk(2748),
      Ak = Gk(1500),
      yk = Gk(65455);
    const Fk = (0, Qk.memo)((function(kk) {
      let {
        wire: mk,
        endsAt: Gk,
        leaderboard: hk
      } = kk;
      const {
        t: ck
      } = (0, ek.F)(), {
        isTouchScreen: xk
      } = (0, Bk.o)(["isTouchScreen"]), [Hk, Jk] = (0, Qk.useState)(null), [dk, Zk] = (0, Qk.useState)(null), {
        top: jk
      } = (0, Vk.O)(dk, Hk, xk);
      (0, yk.b)(Hk, jk);
      const [, , Mk, nk, , Xk, Uk, gk, lk, pk, qk] = mk, Ck = Xk > 0 ? ck("cubeWarfareHud:firstTo", {
        target: Xk
      }) : ck("cubeWarfareHud:timeLeft");
      return (0, Tk.jsxs)("div", {
        ref: Jk,
        className: "CubeWarfareScoreBarContainer",
        style: null === jk ? void 0 : {
          top: jk
        },
        children: [(0, Tk.jsxs)("div", {
          ref: Zk,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === pk[0] && (0, Tk.jsx)(sk, {
            myTeam: Uk,
            redScore: pk[1],
            blueScore: pk[2],
            leaderboard: hk,
            target: "diamonds" === nk ? Xk : 0,
            clock: (0, Tk.jsx)(rk, {
              endsAt: Gk,
              label: Ck
            })
          }), "ffa" === pk[0] && (0, Tk.jsx)(km, {
            myTeam: Uk,
            myScore: lk,
            myRank: pk[1],
            playerCount: pk[2],
            leader: pk[3],
            second: pk[4],
            spectating: gk,
            target: Xk,
            clock: (0, Tk.jsx)(rk, {
              endsAt: Gk,
              label: Ck
            })
          })]
        }), null !== qk && (0, Tk.jsxs)(fk, {
          children: [(0, Tk.jsx)("span", {
            children: ck("cubeWarfareHud:gungameKills", {
              kills: qk[0],
              target: Xk
            })
          }), "" !== qk[2] && (0, Tk.jsxs)(Tk.Fragment, {
            children: [(0, Tk.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, Tk.jsx)("span", {
              children: ck("cubeWarfareHud:nextWeapon")
            }), (0, Tk.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Tk.jsx)(zk.b, {
                itemName: qk[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === qk && "diamonds" === nk && (0, Tk.jsxs)(fk, {
          children: [(0, Tk.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, Tk.jsx)(zk.b, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, Tk.jsx)("span", {
            children: ck("cubeWarfareHud:collectDiamonds")
          })]
        }), null === qk && "diamonds" !== nk && "tdm" === Mk && !gk && (0, Tk.jsxs)(fk, {
          children: [(0, Tk.jsx)("span", {
            children: ck("cubeWarfareHud:yourScore")
          }), (0, Tk.jsx)("b", {
            children: lk
          })]
        })]
      })
    }));

    function fk(kk) {
      let {
        children: mk
      } = kk;
      return (0, Tk.jsx)(Ak.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: mk
      })
    }

    function rk(kk) {
      let {
        endsAt: mk,
        label: Gk
      } = kk;
      const Qk = (0, nk.g)(mk);
      return (0, Tk.jsxs)(Ak.c, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, Tk.jsx)("div", {
          className: jk()("CubeWarfareClockTime", {
            Urgent: Qk < 60
          }),
          children: (0, nk.c)(Qk)
        }), (0, Tk.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Gk
        })]
      })
    }

    function sk(kk) {
      const {
        t: mk
      } = (0, ek.F)(), Gk = mk => kk.leaderboard.filter((kk => kk[2] === mk)), Qk = {
        team: "Red",
        name: mk(Ck.Red),
        score: kk.redScore,
        members: Gk("Red")
      }, hk = {
        team: "Blue",
        name: mk(Ck.Blue),
        score: kk.blueScore,
        members: Gk("Blue")
      }, [ck, xk] = "Blue" === kk.myTeam ? [hk, Qk] : [Qk, hk], Hk = (Gk, Qk) => (0, Tk.jsxs)(Ak.c, {
        level: 3,
        surface: "hud",
        className: jk()("CubeWarfareSide", Qk, `Team-${Gk.team}`, {
          Mine: Gk.team === kk.myTeam
        }),
        style: qk(Gk.team, "tdm"),
        children: [Gk.team === kk.myTeam && (0, Tk.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: mk("shootingOverlays:you")
        }), (0, Tk.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Gk.members.map((kk => {
            let [mk, , , , , , Gk] = kk;
            return (0, Tk.jsx)("span", {
              className: jk()("CubeWarfareHead", {
                Dead: !Gk
              }),
              children: (0, Tk.jsx)(Uk.e, {
                playerId: mk
              })
            }, mk)
          }))
        }), (0, Tk.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Tk.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Tk.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Gk.name
            })
          }), (0, Tk.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Gk.score
          })]
        }), (0, Tk.jsx)(mm, {
          score: Gk.score,
          target: kk.target
        })]
      });
      return (0, Tk.jsxs)(Tk.Fragment, {
        children: [Hk(ck, "Left"), kk.clock, Hk(xk, "Right")]
      })
    }

    function km(kk) {
      var mk;
      const {
        t: Gk
      } = (0, ek.F)(), Qk = (0, Uk.o)(), hk = null !== (mk = kk.second) && void 0 !== mk ? mk : kk.spectating || kk.playerCount > 1 ? kk.leader : null;
      return (0, Tk.jsxs)(Tk.Fragment, {
        children: [!kk.spectating && (0, Tk.jsxs)(Ak.c, {
          level: 3,
          surface: "hud",
          className: jk()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, gk.fb)(kk.myTeam)
          },
          children: [(0, Tk.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Gk("shootingOverlays:you")
          }), (0, Tk.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Tk.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Tk.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Gk("cubeWarfareHud:rank", {
                  rank: kk.myRank
                })
              })
            }), (0, Tk.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: kk.myScore
            })]
          }), (0, Tk.jsx)(mm, {
            score: kk.myScore,
            target: kk.target
          })]
        }), kk.clock, null !== hk && (0, Tk.jsxs)(Ak.c, {
          level: 3,
          surface: "hud",
          className: jk()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Tk.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Tk.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Tk.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== kk.second ? Gk("cubeWarfareHud:second") : Gk("cubeWarfareHud:leader")
              }), (0, Tk.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Qk(hk[1])
              })]
            }), (0, Tk.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: hk[2]
            })]
          }), (0, Tk.jsx)(mm, {
            score: hk[2],
            target: kk.target
          })]
        })]
      })
    }

    function mm(kk) {
      let {
        score: mk,
        target: Gk
      } = kk;
      return (0, Tk.jsx)("div", {
        className: jk()("CubeWarfareStrip", {
          Progress: Gk > 0
        }),
        children: Gk > 0 && (0, Tk.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,mk/Gk)})`
          }
        })
      })
    }
    var Gm = Gk(42350);
    const Qm = (0, Qk.memo)((function(kk) {
      let {
        wire: mk
      } = kk;
      const {
        isTouchScreen: Gk
      } = (0, Bk.o)(["isTouchScreen"]);
      return Gk ? (0, Tk.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Tk.jsx)(hm, {
          wire: mk,
          touch: !0
        })
      }) : (0, Tk.jsx)(Gm.g, {
        placement: "bottomLeft",
        children: (0, Tk.jsx)(hm, {
          wire: mk
        })
      })
    }));

    function hm(kk) {
      let {
        wire: mk,
        touch: Gk = !1
      } = kk;
      const {
        t: Qk
      } = (0, ek.F)(), hk = mk[11], ck = mk[12], xk = ck.findIndex((kk => {
        let [, mk] = kk;
        return hk < mk
      }));
      return (0, Tk.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Tk.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Tk.jsx)(Mk.c, {
            name: "crosshairs"
          }), hk]
        }), ck.map(((kk, mk) => {
          let [Hk, Jk, dk, Zk, nk] = kk;
          const ek = hk >= Jk,
            Xk = 0 === mk ? 0 : ck[mk - 1][1],
            Uk = ek ? 1 : mk === xk ? Math.max(0, (hk - Xk) / (Jk - Xk)) : 0;
          return (0, Tk.jsxs)("div", {
            className: jk()("CubeWarfarePerk", {
              Active: nk,
              Reached: ek,
              Next: mk === xk
            }),
            children: [(0, Tk.jsxs)(Ak.c, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!ek && (0, Tk.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Uk})`
                }
              }), (0, Tk.jsx)(Mk.c, {
                name: Zk || "lock"
              })]
            }), (0, Tk.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Tk.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: dk || Qk("cubeWarfareHud:tier", {
                  tier: Hk
                })
              }), (0, Tk.jsxs)("small", {
                children: [ek && Qk(nk ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !ek && !Gk && Qk("cubeWarfareHud:toGo", {
                  count: Jk - hk
                }), !ek && Gk && (0, Tk.jsxs)(Tk.Fragment, {
                  children: [(0, Tk.jsx)(Mk.c, {
                    name: "crosshairs"
                  }), " ", Jk]
                })]
              })]
            })]
          }, Hk)
        }))]
      })
    }
    var cm = Gk(65466);
    const xm = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Hm(kk) {
      let {
        store: mk
      } = kk;
      const Gk = jm((0, Ik.e)(mk, "kill"), 2500),
        Qk = (0, Uk.o)();
      return Gk ? (0, Tk.jsx)(dm, {
        victimName: Qk(Gk.wire[2]),
        headshot: Gk.wire[4],
        killsThisLife: Gk.wire[5],
        gold: Gk.wire[6]
      }, Gk.seq) : null
    }

    function Jm(kk) {
      let {
        store: mk
      } = kk;
      const Gk = jm((0, Ik.e)(mk, "tier"), 3500);
      return Gk ? (0, Tk.jsx)(Zm, {
        tier: Gk.wire[1],
        perk: Gk.wire[2],
        icon: Gk.wire[3]
      }, Gk.seq) : null
    }

    function dm(kk) {
      let {
        victimName: mk,
        headshot: Gk,
        killsThisLife: Qk,
        gold: hk
      } = kk;
      const {
        t: ck
      } = (0, ek.F)(), xk = xm[Math.min(Qk, xm.length - 1)];
      return (0, Tk.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [xk && (0, Tk.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: ck(xk)
        }), (0, Tk.jsxs)(Ak.c, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Tk.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: ck("cubeWarfareHud:eliminated")
          }), (0, Tk.jsx)("span", {
            className: "CubeWarfareKillName",
            children: mk
          })]
        }), (0, Tk.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [hk > 0 && (0, Tk.jsxs)(Ak.c, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${hk}`, (0, Tk.jsx)(Mk.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Gk && (0, Tk.jsxs)(Ak.c, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Tk.jsx)(Mk.c, {
              name: "crosshairs"
            }), ck("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Zm(kk) {
      let {
        tier: mk,
        perk: Gk,
        icon: Qk
      } = kk;
      const {
        t: hk
      } = (0, ek.F)();
      return (0, Tk.jsxs)(Ak.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, Tk.jsx)(Ak.c, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, Tk.jsx)(Mk.c, {
            name: Qk || "crosshairs"
          })
        }), (0, Tk.jsxs)("div", {
          children: [(0, Tk.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: hk("cubeWarfareHud:tierReached", {
              tier: mk
            })
          }), (0, Tk.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Gk ? hk("cubeWarfareHud:perkActive", {
              perk: Gk
            }) : hk("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function jm(kk, mk) {
      return (0, cm.c)(kk ? kk.at + mk : 0), kk && performance.now() - kk.at < mk ? kk : null
    }
    var Mm = Gk(4249);

    function nm() {
      var kk, mk;
      const Gk = null === (kk = (0, Mm.n)("currencyAmounts")) || void 0 === kk || null === (mk = kk.gold) || void 0 === mk ? void 0 : mk.amount,
        [hk, ck] = (0, Qk.useState)(0),
        xk = (0, Qk.useRef)(Gk);
      return (0, Qk.useEffect)((() => {
        void 0 !== Gk && void 0 !== xk.current && Gk > xk.current && ck((kk => kk + 1)), xk.current = Gk
      }), [Gk]), void 0 === Gk ? null : (0, Tk.jsx)(Gm.g, {
        placement: "statBars",
        children: (0, Tk.jsxs)(Ak.c, {
          level: 3,
          surface: "hud",
          className: jk()("CubeWarfareWallet SmallTextBold", {
            Bump: hk > 0
          }),
          children: [(0, Tk.jsx)(Mk.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Gk]
        }, hk)
      })
    }

    function em(kk) {
      let {
        endsAt: mk
      } = kk;
      return 0 === mk ? null : (0, Tk.jsx)(Um, {
        endsAt: mk
      }, mk)
    }

    function Xm(kk) {
      let {
        endsAt: mk
      } = kk;
      return (0, cm.c)(mk), mk <= performance.now() ? null : (0, Tk.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Um(kk) {
      let {
        endsAt: mk
      } = kk;
      const {
        t: Gk
      } = (0, ek.F)(), [hk] = (0, Qk.useState)((() => Math.max(0, mk - performance.now())));
      return (0, cm.c)(mk), mk <= performance.now() ? null : (0, Tk.jsxs)(Ak.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, Tk.jsx)(Mk.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Tk.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Gk("cubeWarfareHud:spawnProtected"), (0, Tk.jsx)("small", {
            children: Gk("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Tk.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${hk}ms`
          }
        })]
      })
    }
    var gm = Gk(65459),
      lm = Gk(2556);
    const pm = kk => {
      var mk;
      const Gk = null === (mk = kk.attributes.customAttributes) || void 0 === mk ? void 0 : mk.shotsLeft;
      return "number" === typeof Gk && kk.clipSize ? (0, Tk.jsx)(qm, {
        item: kk,
        shotsLeft: Gk,
        clipSize: kk.clipSize
      }) : null
    };

    function qm(kk) {
      let {
        item: mk,
        shotsLeft: Gk,
        clipSize: hk
      } = kk;
      const {
        t: ck
      } = (0, ek.F)(), xk = function(kk, mk, Gk) {
        const [hk, ck] = (0, Qk.useState)(null), xk = (0, Qk.useRef)(kk), Hk = (0, Qk.useRef)(0);
        return (0, Nk.h)("middleScreenBarInitiate", (kk => {
          let {
            duration: Gk
          } = kk;
          Gk >= 400 && xk.current < mk && ck({
            key: ++Hk.current,
            ms: Gk
          })
        })), (0, Nk.h)("middleScreenBarRemove", (() => {
          ck(null)
        })), (0, Qk.useEffect)((() => {
          const mk = kk > xk.current;
          xk.current = kk, mk && ck(null)
        }), [kk]), (0, Qk.useEffect)((() => {
          ck(null)
        }), [Gk]), (0, Qk.useEffect)((() => {
          if (!hk) return;
          const kk = window.setTimeout((() => {
            ck(null)
          }), hk.ms);
          return () => {
            window.clearTimeout(kk)
          }
        }), [hk]), hk
      }(Gk, hk, mk.instance), Hk = Gk <= Math.ceil(.25 * hk);
      return (0, Tk.jsx)(Gm.g, {
        placement: "statBars",
        children: (0, Tk.jsxs)(Ak.c, {
          level: 3,
          surface: "hud",
          className: jk()("CubeWarfareAmmo", {
            Low: Hk,
            Reloading: null !== xk
          }),
          children: [null === xk && (0, Tk.jsxs)(Tk.Fragment, {
            children: [(0, Tk.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Gk
            }), (0, Tk.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${hk}`
            })]
          }), null !== xk && (0, Tk.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [ck("cubeWarfareHud:reloading"), (0, Tk.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${xk.ms}ms`
              }
            }, xk.key)]
          }), (0, Tk.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Tk.jsx)(zk.b, {
              itemName: mk.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Hk && null === xk && (0, Tk.jsx)(lm.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Cm(kk) {
      let {
        store: mk
      } = kk;
      const Gk = (0, Ik.e)(mk, "hud"),
        hk = (0, Ik.e)(mk, "leaderboard"),
        ck = (0, Uk.m)();
      ! function(kk) {
        (0, Qk.useEffect)((() => {
          const mk = (0, Wk.r)({
              headshot: (mk, Gk) => {
                var Qk;
                const hk = performance.now(),
                  ck = kk.get("killfeed").findLast((kk => {
                    let {
                      at: Qk,
                      wire: ck
                    } = kk;
                    return ck[0] === mk && ck[1] === Gk && hk - Qk < 3e3
                  }));
                return null !== (Qk = null === ck || void 0 === ck ? void 0 : ck.wire[3]) && void 0 !== Qk && Qk
              },
              streakLabel: kk => `\xd7${kk}`
            }),
            Gk = (0, Wk.n)(pm);
          return () => {
            mk(), Gk()
          }
        }), [kk])
      }(mk);
      const xk = Gk.wire;
      if (!xk || "match" !== xk[1] || ck) return null;
      const Hk = !xk[7];
      return (0, Tk.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Tk.jsx)(Fk, {
          wire: xk,
          endsAt: Gk.endsAt,
          leaderboard: hk
        }), Hk && (0, Tk.jsxs)(Tk.Fragment, {
          children: [(0, Tk.jsx)(Qm, {
            wire: xk
          }), (0, Tk.jsx)(om, {
            store: mk,
            protectionEndsAt: Gk.spawnProtectionEndsAt
          }), (0, Tk.jsx)(nm, {}), (0, Tk.jsx)(Xm, {
            endsAt: Gk.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function om(kk) {
      let {
        store: mk,
        protectionEndsAt: Gk
      } = kk;
      const {
        isTouchScreen: Qk
      } = (0, Bk.o)(["isTouchScreen"]), hk = (0, Nk.k)("aimingOverlay", "none"), ck = (0, Tk.jsx)(em, {
        endsAt: Gk
      }), xk = (0, Tk.jsx)(Jm, {
        store: mk
      }), Hk = (0, Tk.jsx)(Hm, {
        store: mk
      });
      if (!Qk) return (0, Tk.jsxs)(gm.b, {
        place: "OverHotbar",
        children: [ck, xk, Hk]
      });
      const Jk = "sniper" === hk;
      return (0, Tk.jsxs)(Tk.Fragment, {
        children: [(0, Tk.jsxs)(gm.b, {
          place: "AboveCrosshair",
          hidden: Jk,
          children: [ck, Hk]
        }), (0, Tk.jsx)(gm.b, {
          place: "BelowCrosshair",
          hidden: Jk,
          children: xk
        })]
      })
    }
    var Rm = Gk(65478),
      Pm = Gk(439),
      Lm = Gk(1298),
      im = Gk(1913),
      Im = Gk(65482),
      Tm = Gk(65473);

    function Sm(kk) {
      var mk;
      let {
        store: Gk,
        variation: Qk,
        state: hk
      } = kk;
      const {
        t: ck
      } = (0, ek.F)(), xk = (0, Ik.e)(Gk, "death"), Hk = (0, Ik.e)(Gk, "leaderboard"), Jk = (0, Uk.o)(), dk = (0, Tm.f)(xk, hk.alive), [, Zk, jk, nk, Xk, gk, qk, Ck, Rk] = null !== dk && void 0 !== dk ? dk : [], Pk = "player" === Zk && "" !== jk, Lk = null === (mk = Hk.find((kk => kk[0] === jk))) || void 0 === mk ? void 0 : mk[2];
      return (0, Tk.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": Pk && Lk ? pk(Lk, Qk) : void 0
        },
        children: [(0, Tk.jsx)(Im.d, {
          killerId: Pk && null !== jk && void 0 !== jk ? jk : null,
          eyebrow: Pk && ck(`${lk}killedBy`),
          title: Pk ? Jk(null !== nk && void 0 !== nk ? nk : "") : ck(um(Zk)),
          detail: Xk && (0, Tk.jsxs)(Tk.Fragment, {
            children: [(0, Tk.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, Tk.jsx)(zk.b, {
                itemName: Xk,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, Tk.jsx)("span", {
              children: Xk
            }), gk && (0, Tk.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, Tk.jsx)(Mk.c, {
                name: "crosshairs"
              }), " ", ck(`${lk}headshot`)]
            })]
          }),
          state: hk
        }), dk && (0, Tk.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Tk.jsx)(Uk.h, {
            surface: "card",
            value: String(qk),
            label: ck(`${lk}killsThisLife`)
          }), (0, Tk.jsx)(Uk.h, {
            surface: "card",
            icon: (0, Tk.jsx)(Mk.c, {
              name: "crosshairs"
            }),
            value: String(Ck),
            label: ck(`${lk}streakPoints`)
          }), (0, Tk.jsx)(Uk.h, {
            surface: "card",
            icon: (0, Tk.jsx)(Mk.c, {
              name: "coins"
            }),
            value: `+${Rk}`,
            label: ck(`${lk}goldEarned`),
            gold: !0
          })]
        }), (0, Tk.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Tk.jsx)(im.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Lm.f.openPage(Pm.p.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, Tk.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [ck(`${lk}changeLoadout`), (0, Tk.jsx)(lm.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Tk.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: hk.status
          })]
        })]
      })
    }

    function um(kk) {
      switch (kk) {
        case "self":
          return `${lk}diedSelf`;
        case "void":
          return `${lk}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Dm = Gk(2629);
    const am = [1, 0, 2],
      wm = [`${lk}place1`, `${lk}place2`, `${lk}place3`],
      Em = [`${lk}place1Short`, `${lk}place2Short`, `${lk}place3Short`],
      Ym = {
        streak: `${lk}reasonTimeUp_streak`,
        diamonds: `${lk}reasonTimeUp_diamonds`,
        kills: `${lk}reasonTimeUp_kills`
      },
      Om = {
        streak: null,
        diamonds: `${lk}reasonTarget_diamonds`,
        kills: `${lk}reasonTarget_kills`
      };

    function Km(kk) {
      let {
        store: mk
      } = kk;
      const Gk = (0, Ik.e)(mk, "roundEnd"),
        Qk = (0, Ik.e)(mk, "hud").wire,
        hk = (0, Dm.l)("localPlayerAlive"),
        ck = (0, nk.g)(Gk.lobbyAt),
        xk = (0, Uk.m)();
      return "roundEnd" !== Gk.wire[0] || !Qk || !hk || ck <= 0 || xk ? null : (0, Tk.jsx)(bm, {
        wire: Gk.wire,
        hud: Qk,
        lobbyAt: Gk.lobbyAt,
        secondsLeft: ck
      }, Gk.lobbyAt)
    }
    const bm = (0, Qk.memo)((function(kk) {
      let {
        wire: mk,
        hud: Gk,
        lobbyAt: hk,
        secondsLeft: ck
      } = kk;
      const {
        t: xk
      } = (0, ek.F)(), [Hk] = (0, Qk.useState)((() => Math.max(0, hk - performance.now()))), Jk = (0, Uk.o)(), [, dk, Zk, nk, , Xk, gk, pk, Rk, Pk, , Lk, Ik, vk, Sk, uk, Dk, ak] = mk, [, , wk, Ek, , Yk, Ok, Kk] = Gk, bk = "tdm" === wk, tk = kk => kk === Ok ? xk(`${lk}teamYours`, {
        team: xk(Ck[kk])
      }) : xk(Ck[kk]);
      return (0, Tk.jsxs)("div", {
        className: jk()("ShootingResults", "win" === dk ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${ak}ms`,
          "--lobbyElapsedMs": `${Math.max(0,ak-Hk)}ms`
        },
        children: [(0, Tk.jsx)(Uk.f, {
          children: tm(xk, mk, bk, Kk, Jk)
        }), (0, Tk.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [bk && (0, Tk.jsxs)(Tk.Fragment, {
            children: [(0, Tk.jsx)("span", {
              className: "ShootingResultsTeam",
              children: tk("Red")
            }), (0, Tk.jsx)("b", {
              style: qk("Red", "tdm"),
              children: pk
            }), (0, Tk.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Tk.jsx)("b", {
              style: qk("Blue", "tdm"),
              children: Rk
            }), (0, Tk.jsx)("span", {
              className: "ShootingResultsTeam",
              children: tk("Blue")
            })]
          }), !bk && ("win" === dk || "" !== Xk) && (0, Tk.jsxs)(Tk.Fragment, {
            children: [(0, Tk.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === dk ? xk(`${lk}youWonWith`) : xk(`${lk}playerWonWith`, {
                name: Jk(Xk)
              })
            }), (0, Tk.jsx)("b", {
              style: qk(nk, "ffa"),
              children: Pk
            })]
          })]
        }), (0, Tk.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Bm(xk, gk, bk, ik(Ek), Yk)
        }), Lk.length > 0 && (0, Tk.jsx)("div", {
          className: "ShootingResultsPodium",
          children: am.filter((kk => kk < Lk.length)).map((kk => (0, Tk.jsx)(Nm, {
            entry: Lk[kk],
            place: kk,
            mvp: Lk[kk][0] === Ik,
            tdm: bk
          }, kk)))
        }), !Kk && (0, Tk.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Tk.jsx)(Uk.h, {
            surface: "hud",
            value: String(vk),
            label: xk(`${lk}kills`)
          }), (0, Tk.jsx)(Uk.h, {
            surface: "hud",
            value: String(Sk),
            label: xk(`${lk}deaths`)
          }), (0, Tk.jsx)(Uk.h, {
            surface: "hud",
            icon: (0, Tk.jsx)(Mk.c, {
              name: "crosshairs"
            }),
            value: String(uk),
            label: xk(`${lk}bestStreak`)
          }), (0, Tk.jsx)(Uk.h, {
            surface: "hud",
            icon: (0, Tk.jsx)(Mk.c, {
              name: "coins"
            }),
            value: `+${Dk}`,
            label: xk(`${lk}goldEarned`),
            gold: !0
          })]
        }), (0, Tk.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Tk.jsx)("span", {
            children: xk(`${lk}backToLobby`, {
              seconds: String(ck)
            })
          }), (0, Tk.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Tk.jsx)("i", {})
          })]
        })]
      })
    }));

    function tm(kk, mk, Gk, Qk, hk) {
      const [, ck, xk, Hk, , Jk] = mk;
      return Qk && Gk ? kk(`${lk}teamWins`, {
        team: Pk(Hk) ? kk(Ck[Hk]) : Hk
      }) : Qk ? "" === Jk ? kk(`${lk}matchOver`) : kk(`${lk}playerWins`, {
        name: hk(Jk)
      }) : "win" === ck ? kk(`${lk}victory`) : Gk || 0 === xk ? kk(`${lk}defeat`) : xk <= wm.length ? kk(wm[xk - 1]) : kk(`${lk}placeNth`, {
        place: String(xk)
      })
    }

    function Bm(kk, mk, Gk, Qk, hk) {
      switch (mk) {
        case "timeUp":
          return kk(Ym[Qk]);
        case "target": {
          const mk = Om[Qk];
          return mk && hk > 0 ? kk(mk, {
            target: String(hk)
          }) : kk(`${lk}reasonTarget`)
        }
        case "lastTeam":
          return kk(Gk ? `${lk}reasonLastTeam` : `${lk}reasonLastPlayer`)
      }
    }

    function Nm(kk) {
      let {
        entry: mk,
        place: Gk,
        mvp: Qk,
        tdm: hk
      } = kk;
      const {
        t: ck
      } = (0, ek.F)(), xk = (0, Uk.o)(), [Hk, Jk, dk, Zk, nk] = mk, Xk = (0, Uk.l)();
      return (0, Tk.jsxs)(Ak.c, {
        level: 3,
        surface: "page",
        className: jk()("ShootingPodiumCard", `Place${Gk+1}`, {
          Mvp: Qk,
          Mine: Hk === Xk,
          Team: hk
        }),
        style: hk ? qk(dk, "tdm") : void 0,
        children: [Qk && (0, Tk.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Tk.jsx)(Mk.c, {
            name: "crown"
          })
        }), (0, Tk.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Tk.jsx)(Uk.e, {
            playerId: Hk
          })
        }), (0, Tk.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [ck(Em[Gk]), Qk && ` \xb7 ${ck(`${lk}mvp`)}`]
        }), (0, Tk.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: xk(Jk)
        }), (0, Tk.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: ck(`${lk}podiumStats`, {
            kills: String(Zk),
            score: String(nk)
          })
        })]
      })
    }

    function Wm(kk) {
      var mk, Gk;
      let {
        store: hk,
        variation: ck
      } = kk;
      const Hk = "lobby" !== (null !== (mk = null === (Gk = (0, Ik.e)(hk, "hud").wire) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : "lobby");
      return (0, Rm.e)(Hk), (0, Qk.useEffect)((() => (0, xk.Q)((kk => (0, Tk.jsx)(Sm, {
        store: hk,
        variation: ck,
        state: kk
      })))), [hk, ck]), (0, Tk.jsx)(Km, {
        store: hk
      })
    }

    function Vm(kk) {
      return (0, Tk.jsxs)(Tk.Fragment, {
        children: [(0, Tk.jsx)(Cm, {
          ...kk
        }), (0, Tk.jsx)(Wm, {
          ...kk
        }), (0, Tk.jsx)(bk, {
          ...kk
        })]
      })
    }
    const zm = "CubeWarfareUi",
      Am = "CubeWarfareFfa",
      ym = function(kk, mk, Gk, ck) {
        let {
          localPlayerId: Zk
        } = ck;
        const jk = new Ek,
          Mk = "tdm" === Gk ? "tdm" : "ffa";
        let nk = null,
          ek = null,
          Xk = null;
        return {
          onCreate: kk => {
            document.body.classList.add(zm), document.body.classList.toggle(Am, "ffa" === Mk), ek = new Jk.d(kk, Zk), Xk = (0, dk.g)(kk), nk = (0, xk.S)((0, Qk.createElement)(Qk.Fragment, null, (0, Qk.createElement)(Hk.e, {
              controller: ek
            }), (0, Qk.createElement)(Vm, {
              store: jk,
              votes: Xk,
              variation: Mk
            })), {
              content: (0, Qk.createElement)(uk, {
                store: jk,
                variation: Mk
              })
            })
          },
          onClose: () => {
            var kk, mk, Gk;
            document.body.classList.remove(zm, Am), null === (kk = nk) || void 0 === kk || kk(), nk = null, null === (mk = ek) || void 0 === mk || mk.dispose(), ek = null, null === (Gk = Xk) || void 0 === Gk || Gk.dispose(), Xk = null
          },
          onAfterRender: (kk, mk) => {
            var Gk;
            null === (Gk = ek) || void 0 === Gk || Gk.frame(mk.cameraHeading)
          },
          onReceivedMessageFromServer: (kk, mk) => {
            if (jk.fj(kk, mk), kk === hk) {
              var Gk;
              const kk = jk.get("lobby").wire;
              null === (Gk = Xk) || void 0 === Gk || Gk.onCards("lobby" === kk[0] ? kk[9] : [])
            }
          }
        }
      }
  },
  65752: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck
    });
    var Qk = Gk(68),
      hk = Gk(1322);
    const ck = (0, Qk.memo)((function(kk) {
      let {
        controller: mk
      } = kk;
      return (0, hk.jsxs)("div", {
        className: "DamageFeedback",
        ref: mk.bindElement,
        children: [(0, hk.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, hk.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, hk.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65743: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk
    });
    var Qk = Gk(4260),
      hk = Gk(27);
    const ck = "DamageFeedbackArcsShown",
      xk = "DamageFeedbackLowShown",
      Hk = .45,
      Jk = .2;
    class dk {
      constructor(kk, mk) {
        let {
          arcs: Gk = !0,
          edgeGlow: Qk = !0,
          lowHealthShade: ck = !0,
          enabled: xk = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = kk, this.localPlayerId = mk, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.YQ = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = kk => {
          var mk, Gk;
          this.clearHits(), this.root = kk, this.lowLayer = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackLow")) && void 0 !== mk ? mk : null, this.arcLayer = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackArcs")) && void 0 !== Gk ? Gk : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Gk,
          edgeGlow: Qk,
          lowHealthShade: ck
        }, this.enabled = xk, this.token = hk.l.subscribe("damagedByOtherPlayer", (kk => {
          let {
            direction: mk,
            wQ: Gk
          } = kk;
          this.onHurt(mk, Gk)
        })), this.syncHealth(), this.showBodyClasses()
      }
      pT(kk) {
        kk !== this.enabled && (this.enabled = kk, this.showBodyClasses(), kk || this.clearHits(), this.showRoot())
      }
      frame(kk) {
        this.syncHealth(), this.cameraHeading = kk;
        for (const mk of this.arcs) this.drawArcAngle(mk)
      }
      dispose() {
        hk.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ck, xk)
      }
      showBodyClasses() {
        document.body.classList.toggle(ck, this.enabled && this.parts.arcs), document.body.classList.toggle(xk, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var kk;
        const mk = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Gk = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.watchingId) && void 0 !== kk ? kk : null;
        Gk !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Gk);
        const hk = (0, Qk.d)(mk, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          ck = (0, Qk.d)(mk, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          xk = (0, Qk.d)(mk, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(hk, this.readHealth) && Object.is(ck, this.readShield) && Object.is(xk, this.readMaxHealth)) return;
        if (this.readHealth = hk, this.readShield = ck, this.readMaxHealth = xk, null === hk || void 0 === hk || !xk) return this.lastHealthPool = null, this.maxHealth = null, this.YQ = 1, this.dead = !1, void this.drawLow();
        const Hk = hk + (null !== ck && void 0 !== ck ? ck : 0);
        if (null !== this.lastHealthPool && Hk < this.lastHealthPool) {
          const kk = performance.now(),
            mk = (this.lastHealthPool - Hk) / xk;
          this.lastDrop = kk - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + mk,
            at: this.lastDrop.at
          } : {
            frac: mk,
            at: kk
          }
        }
        this.dead = hk <= 0, this.dead && this.clearHits(), this.lastHealthPool = Hk, this.maxHealth = xk, this.YQ = hk > 0 ? hk / xk : 1, this.drawLow()
      }
      onHurt(kk, mk) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Gk = Math.min(1, this.takeDamageFrac(mk) / .3);
        null !== kk && this.parts.arcs && this.showArc(kk, Gk), this.parts.edgeGlow && this.flashEdge(null === kk ? null : kk - this.cameraHeading, .4 + .6 * Gk)
      }
      takeDamageFrac(kk) {
        if (void 0 !== kk && this.maxHealth) return kk / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: mk
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, mk
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const kk = jk((Hk - this.YQ) / .25),
          mk = jk((Jk - this.YQ) / .15000000000000002),
          Gk = this.YQ < Hk;
        this.lowLayer.classList.toggle("Active", Gk), this.lowLayer.classList.toggle("Critical", this.YQ < Jk), this.lowLayer.style.opacity = String(Gk ? .55 + .3 * kk + .15 * mk : 0)
      }
      showArc(kk, mk) {
        var Gk, Qk;
        if (!this.arcLayer) return;
        let hk = this.arcs.find((mk => Zk(mk.direction, kk) < .6));
        if (!hk) {
          const mk = document.createElement("div");
          mk.className = "DamageFeedbackArc", mk.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(mk), hk = {
            element: mk,
            direction: kk,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(hk)
        }
        hk.direction = kk, this.drawArcAngle(hk);
        const ck = hk.fade ? Number(getComputedStyle(hk.element).opacity) : 0;
        null === (Gk = hk.fade) || void 0 === Gk || Gk.cancel(), null === (Qk = hk.pop) || void 0 === Qk || Qk.cancel(), hk.element.style.opacity = "1";
        const xk = hk.element.animate([{
          opacity: ck
        }, {
          opacity: 1
        }], 144);
        hk.fade = xk, hk.pop = hk.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * mk
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Hk = hk;
        xk.onfinish = () => {
          if (Hk.fade !== xk) return;
          const kk = Hk.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          kk.startTime = xk.startTime, Hk.fade = kk, kk.onfinish = () => {
            Hk.fade === kk && (Hk.element.remove(), Mk(this.arcs, Hk))
          }
        }
      }
      drawArcAngle(kk) {
        const mk = kk.direction - this.cameraHeading;
        (null === kk.drawnAngle || Math.abs(mk - kk.drawnAngle) > .005) && (kk.drawnAngle = mk, kk.element.style.rotate = `${mk}rad`)
      }
      flashEdge(kk, mk) {
        var Gk, Qk, hk;
        if (!this.root) return;
        let ck = this.flashes.find((mk => null === mk.angle || null === kk ? mk.angle === kk : Zk(mk.angle, kk) < .5));
        if (!ck) {
          const mk = document.createElement("div");
          mk.className = "DamageFeedbackFlash";
          const Gk = mk.appendChild(document.createElement("div"));
          Gk.className = "DamageFeedbackFlashGlow", this.root.insertBefore(mk, this.arcLayer), ck = {
            element: mk,
            glow: Gk,
            angle: kk,
            level: 0,
            animation: null
          }, this.flashes.push(ck)
        }
        const xk = null === (Gk = ck.animation) || void 0 === Gk || null === (Qk = Gk.effect) || void 0 === Qk ? void 0 : Qk.getComputedTiming().progress,
          Hk = null === xk || void 0 === xk ? 0 : ck.level * (1 - xk);
        ck.level = Math.min(1, Math.max(mk, Hk + .6 * mk)), ck.angle = kk;
        const {
          x: Jk,
          y: dk,
          rx: jk,
          ry: nk
        } = function(kk, mk) {
          const Gk = window.innerWidth,
            Qk = window.innerHeight;
          if (null === kk) return {
            x: Gk / 2,
            y: Qk / 2,
            rx: 0,
            ry: 0
          };
          const hk = Math.sin(kk),
            ck = -Math.cos(kk),
            xk = Gk / 2 / Math.max(1e-6, Math.abs(hk)),
            Hk = Qk / 2 / Math.max(1e-6, Math.abs(ck)),
            Jk = Math.min(xk, Hk),
            dk = Math.round(Gk / 2 + hk * Jk),
            Zk = Math.round(Qk / 2 + ck * Jk),
            jk = Qk / 100 * (.85 + .25 * mk),
            Mk = xk <= Hk,
            nk = Math.round((Mk ? 30 : 74) * jk),
            ek = Math.round((Mk ? 58 : 26) * jk);
          return {
            x: dk,
            y: Zk,
            rx: nk,
            ry: ek
          }
        }(kk, ck.level), {
          style: ek
        } = ck.glow;
        ck.glow.classList.toggle("Everywhere", null === kk), ek.setProperty("--glowX", `${Jk}px`), ek.setProperty("--glowY", `${dk}px`), ek.setProperty("--glowRx", `${jk}px`), ek.setProperty("--glowRy", `${nk}px`), ck.element.style.transformOrigin = `${Jk}px ${dk}px`, null === (hk = ck.animation) || void 0 === hk || hk.cancel();
        const Xk = ck.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: ck.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * ck.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * ck.level
        });
        ck.animation = Xk;
        const Uk = ck;
        Xk.onfinish = () => {
          Uk.animation === Xk && (Uk.element.remove(), Mk(this.flashes, Uk))
        }
      }
      clearHits() {
        for (const Qk of this.arcs) {
          var kk, mk;
          null === (kk = Qk.fade) || void 0 === kk || kk.cancel(), Qk.fade = null, null === (mk = Qk.pop) || void 0 === mk || mk.cancel(), Qk.element.remove()
        }
        this.arcs.length = 0;
        for (const Qk of this.flashes) {
          var Gk;
          null === (Gk = Qk.animation) || void 0 === Gk || Gk.cancel(), Qk.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Zk(kk, mk) {
      return Math.abs(Math.atan2(Math.sin(kk - mk), Math.cos(kk - mk)))
    }

    function jk(kk) {
      return Math.max(0, Math.min(1, kk))
    }

    function Mk(kk, mk) {
      const Gk = kk.indexOf(mk); - 1 !== Gk && kk.splice(Gk, 1)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);