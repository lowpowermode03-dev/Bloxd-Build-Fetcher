export const id = 31;
export const ids = [31];
export const modules = {
  66250: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => gd
    });
    var sw = xw(66);
    const Kw = "shootingLobby",
      ow = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var vw = xw(5027),
      Ow = xw(66025),
      Ww = xw(66019),
      Sw = xw(65677),
      Cw = xw(1412),
      Hw = xw.n(Cw),
      bw = xw(1943),
      mw = xw(42896),
      Dw = xw(1567),
      Yw = xw(65695),
      tw = xw(65698),
      Mw = xw(161);
    const nw = "shootingOverlays:";

    function Vw(ww, dw) {
      var xw;
      return "tdm" === dw && yw(ww) ? ow[ww] : null !== (xw = (0, Mw.gb)(ww)) && void 0 !== xw ? xw : "#ffffff"
    }

    function Iw(ww, dw) {
      return {
        "--team": Vw(ww, dw)
      }
    }
    const Nw = {
        Red: `${nw}teamRed`,
        Blue: `${nw}teamBlue`
      },
      Pw = {
        diamonds: `${nw}mutation_diamonds`,
        explosives: `${nw}mutation_explosives`,
        gungame: `${nw}mutation_gungame`
      };

    function yw(ww) {
      return Object.hasOwn(ow, ww)
    }
    const Ew = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function fw(ww) {
      return Ew[ww]
    }
    var Jw = xw(65707),
      pw = xw(1446);
    const Tw = ["Red", "Blue"],
      Uw = {
        streak: `${nw}scoreIs_streak`,
        diamonds: `${nw}scoreIs_diamonds`,
        kills: `${nw}scoreIs_kills`
      };

    function iw(ww) {
      var dw;
      let {
        store: xw,
        variation: sw
      } = ww;
      const {
        t: Kw
      } = (0, Dw.I)(), ow = (0, Jw.i)(xw, "leaderboard"), vw = (0, Jw.i)(xw, "hud"), [, Ow = "lobby", , Ww = "normal", , , Sw = "", , , Cw = null] = null !== (dw = vw.wire) && void 0 !== dw ? dw : [], Mw = (0, mw.l)("match" === Ow ? vw.endsAt : 0), Vw = (0, tw.j)(), Iw = "tdm" === sw, yw = "normal" === Ww ? null : Pw[Ww], Ew = "Blue" === Sw ? [...Tw].reverse() : Tw, iw = ww => "tdm" !== (null === Cw || void 0 === Cw ? void 0 : Cw[0]) ? 0 : "Red" === ww ? Cw[1] : Cw[2];
      return (0, pw.jsxs)(Yw.g, {
        titleId: "shootingBoardTitle",
        title: Kw(Iw ? `${nw}teamDeathmatch` : `${nw}freeForAll`),
        className: Hw()({
          ShootingBoardFfa: !Iw
        }),
        meta: (0, pw.jsxs)(pw.Fragment, {
          children: [yw && (0, pw.jsx)("span", {
            children: Kw(yw)
          }), "match" === Ow && (0, pw.jsxs)("span", {
            children: [(0, pw.jsx)(bw.b, {
              name: "stopwatch"
            }), " ", (0, mw.d)(Mw)]
          })]
        }),
        footer: (0, pw.jsxs)(pw.Fragment, {
          children: [(0, pw.jsx)("span", {
            children: Kw(Uw[fw(Ww)])
          }), (0, pw.jsx)("span", {
            children: Kw(`${nw}kdLegend`)
          })]
        }),
        children: [Iw && Ew.map((ww => (0, pw.jsx)(aw, {
          title: Kw(Nw[ww]),
          team: {
            id: ww,
            score: iw(ww),
            mine: ww === Sw
          },
          rows: ow.filter((dw => dw[2] === ww)),
          localId: Vw
        }, ww))), !Iw && (0, pw.jsx)(aw, {
          title: Kw(`${nw}players`),
          team: null,
          rows: ow,
          localId: Vw
        })]
      })
    }

    function aw(ww) {
      let {
        title: dw,
        team: xw,
        rows: sw,
        localId: Kw
      } = ww;
      const {
        t: ow
      } = (0, Dw.I)(), vw = (0, tw.r)(), Ow = [{
        key: "name",
        header: (0, pw.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, pw.jsxs)("span", {
            children: [dw, (null === xw || void 0 === xw ? void 0 : xw.mine) && (0, pw.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", ow(`${nw}you`)]
            })]
          }), xw && (0, pw.jsx)("b", {
            children: xw.score
          })]
        })
      }, {
        key: "kills",
        header: (0, pw.jsx)("abbr", {
          title: ow(`${nw}kills`),
          children: ow(`${nw}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, pw.jsx)("abbr", {
          title: ow(`${nw}deaths`),
          children: ow(`${nw}deathsShort`)
        })
      }, {
        key: "score",
        header: ow(`${nw}score`)
      }];
      return (0, pw.jsx)(Yw.c, {
        columns: Ow,
        teamStyle: xw ? Iw(xw.id, "tdm") : void 0,
        rows: sw,
        getRowKey: ww => ww[0],
        renderRow: (ww, dw) => {
          const [sw, ow, Ow, Ww, Sw, Cw, bw] = ww, mw = dw + 1;
          return (0, pw.jsx)(Yw.b, {
            playerId: sw,
            name: vw(ow),
            mine: sw === Kw,
            dead: !bw,
            style: xw ? void 0 : Iw(Ow, "ffa"),
            lead: !xw && (0, pw.jsx)("span", {
              className: Hw()("ShootingBoardPlace", `Place${mw}`),
              children: mw
            }),
            values: [Ww, Sw, Cw]
          })
        }
      })
    }
    var Aw = xw(65709);

    function jw(ww) {
      return `shooting:${ww}`
    }
    class hw extends Jw.e {
      constructor() {
        super(jw, {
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
      qb(ww, dw) {
        switch (ww) {
          case "shootingHud":
            return this.receiveHud(dw), !0;
          case Kw: {
            const ww = dw;
            return this.set("lobby", {
              wire: ww,
              startsAt: "lobby" === ww[0] ? (0, Aw.c)(ww[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ww = dw;
            return this.set("roundEnd", {
              wire: ww,
              lobbyAt: "roundEnd" === ww[0] ? performance.now() + ww[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", dw), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(dw)]), !0;
          case "shootingEvent":
            return this.receiveEvent(dw), !0;
          default:
            return !1
        }
      }
      receiveHud(ww) {
        var dw;
        const xw = this.get("hud"),
          sw = (null === (dw = xw.wire) || void 0 === dw ? void 0 : dw[1]) === ww[1];
        xw.wire && !sw && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ww,
          endsAt: (0, Aw.c)(ww[4], sw ? xw.endsAt : 0),
          spawnProtectionEndsAt: 0 === ww[13] ? 0 : (0, Aw.c)(ww[13], xw.spawnProtectionEndsAt)
        })
      }
      receiveEvent(ww) {
        switch (ww[0]) {
          case "kill":
            this.set("kill", this.entry(ww));
            break;
          case "tier":
            this.set("tier", this.entry(ww));
            break;
          case "death":
            this.set("death", this.entry(ww))
        }
      }
    }
    var qw = xw(65711),
      uw = xw(65716),
      rw = xw(65728);

    function lw(ww) {
      var dw;
      let {
        store: xw,
        votes: sw,
        variation: Kw
      } = ww;
      const {
        t: ow
      } = (0, Dw.I)(), vw = (0, Jw.i)(xw, "lobby");
      if ("lobby" !== vw.wire[0]) return null;
      const Ow = vw.wire;
      return (0, pw.jsx)(qw.e, {
        status: (0, pw.jsx)(kw, {
          wire: Ow,
          startsAt: vw.startsAt,
          variation: Kw
        }),
        cards: Ow[9].length > 0 && (0, pw.jsx)(rw.b, {
          maps: Ow[9],
          myVoteWeight: null !== (dw = Ow[10]) && void 0 !== dw ? dw : 1,
          mapAdd: Ow[11],
          votes: sw,
          imageDir: "shooting",
          mutationLabel: ww => "normal" === ww ? null : ow(Pw[ww])
        })
      })
    }
    const kw = (0, sw.memo)((function(ww) {
      let {
        wire: dw,
        startsAt: xw,
        variation: sw
      } = ww;
      const {
        t: Kw
      } = (0, Dw.I)(), [, ow, , vw, Ow, Ww, Sw, Cw, Hw] = dw;
      return (0, pw.jsxs)(uw.k, {
        waiting: "waiting" === ow,
        startsAt: xw,
        children: ["tdm" === sw && (0, pw.jsxs)(pw.Fragment, {
          children: [(0, pw.jsx)(uw.e, {
            label: Kw(Nw.Blue),
            count: Sw,
            cap: Cw,
            mine: "Blue" === Hw,
            style: Iw("Blue", "tdm")
          }), (0, pw.jsx)(uw.n, {
            onPad: "" !== Hw
          }), (0, pw.jsx)(uw.e, {
            label: Kw(Nw.Red),
            count: Ww,
            cap: Cw,
            mine: "Red" === Hw,
            style: Iw("Red", "tdm")
          })]
        }), "ffa" === sw && (0, pw.jsx)(uw.i, {
          count: vw,
          max: Ow
        })]
      })
    }));
    var Qw = xw(14),
      Rw = xw(2038),
      zw = xw(4993);
    const ew = "CubeWarfareLoneOfferCovered";

    function Gw(ww) {
      var dw, xw;
      let {
        store: Kw,
        votes: ow
      } = ww;
      const vw = null !== (dw = null === (xw = (0, zw.l)("customButtons")) || void 0 === xw ? void 0 : xw.some((ww => "findFullerMatch" === ww.id))) && void 0 !== dw && dw,
        Ow = (0, Rw.j)(Sw.d, ow.getView()),
        {
          isTouchScreen: Ww,
          loadingOverlayVisible: Cw
        } = (0, Qw.o)(["isTouchScreen", "loadingOverlayVisible"]),
        Hw = (0, sw.useRef)(!1),
        bw = function() {
          const ww = (0, sw.useRef)(-1 / 0),
            dw = (0, sw.useRef)(-1 / 0);
          return (0, sw.useEffect)((() => {
            const xw = dw => {
                dw.target instanceof Element && dw.target.closest(".MapVoteOverlay") && (ww.current = performance.now())
              },
              sw = () => {
                dw.current = performance.now()
              };
            return window.addEventListener("pointerdown", xw, {
              capture: !0
            }), window.addEventListener("pointerup", sw, {
              capture: !0
            }), window.addEventListener("pointercancel", sw, {
              capture: !0
            }), () => {
              window.removeEventListener("pointerdown", xw, {
                capture: !0
              }), window.removeEventListener("pointerup", sw, {
                capture: !0
              }), window.removeEventListener("pointercancel", sw, {
                capture: !0
              })
            }
          }), []), (0, sw.useCallback)((() => {
            const xw = performance.now() - ww.current;
            return xw < 1500 || dw.current < ww.current && xw < 1e4
          }), [])
        }(),
        mw = vw && !Ow.hidden,
        Dw = (0, Jw.i)(Kw, "lobby").wire;
      return Fw("CubeWarfareLoneOfferPlace", "lobby" === Dw[0] && !0 === Dw[12]), Fw("CubeWarfareLoneOffer", vw), (0, sw.useEffect)((() => {
        Hw.current = vw && ow.getView().hidden
      }), [vw, ow]), (0, sw.useEffect)((() => {
        if (!mw) return;
        const ww = document.body.classList;
        ww.add(ew);
        const dw = () => {
          const dw = function() {
            var ww;
            const dw = null === (ww = document.querySelector(".MapVoteStrip")) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
            if (!dw) return !1;
            const xw = [...document.querySelectorAll(".CustomIcon, .CustomIconDescription")].map((ww => ww.getBoundingClientRect())).filter((ww => ww.height > 0));
            if (0 === xw.length) return null;
            return xw.some((ww => dw.left - 4 < ww.right && ww.left < dw.right + 4 && dw.top - 4 < ww.bottom && ww.top < dw.bottom + 4))
          }();
          if (!0 === dw && Ww && !Hw.current && !bw() && null === document.querySelector(".MapVoteStrip .MapVoteCards[hidden]")) return Hw.current = !0, void ow.setHidden(!0);
          ww.toggle(ew, !1 !== dw)
        };
        let xw = 0,
          sw = 0;
        const Kw = () => {
            dw(), xw = performance.now() < sw ? requestAnimationFrame(Kw) : 0
          },
          vw = () => {
            sw = performance.now() + 600, 0 === xw && (xw = requestAnimationFrame(Kw))
          },
          Ow = () => {
            ww.add(ew), vw()
          };
        vw();
        const Sw = setInterval(dw, 250);
        return window.addEventListener("resize", Ow), () => {
          clearInterval(Sw), cancelAnimationFrame(xw), window.removeEventListener("resize", Ow), ww.remove(ew)
        }
      }), [mw, Cw, Ww, ow, bw]), null
    }

    function Fw(ww, dw) {
      (0, sw.useLayoutEffect)((() => {
        if (dw) return document.body.classList.add(ww), () => {
          document.body.classList.remove(ww)
        }
      }), [ww, dw])
    }
    var Zw = xw(42810),
      Xw = xw(7265),
      Bw = xw(2991),
      Lw = xw(1649),
      gw = xw(65730);
    const wd = (0, sw.memo)((function(ww) {
      let {
        wire: dw,
        endsAt: xw,
        leaderboard: Kw
      } = ww;
      const {
        t: ow
      } = (0, Dw.I)(), {
        isTouchScreen: vw
      } = (0, Qw.o)(["isTouchScreen"]), [Ow, Ww] = (0, sw.useState)(null), [Sw, Cw] = (0, sw.useState)(null), {
        top: Hw
      } = (0, Xw._)(Sw, Ow, vw);
      (0, gw.d)(Ow, Hw);
      const [, , bw, mw, , Yw, tw, Mw, nw, Vw, Iw] = dw, Nw = Yw > 0 ? ow("cubeWarfareHud:firstTo", {
        target: Yw
      }) : ow("cubeWarfareHud:timeLeft");
      return (0, pw.jsxs)("div", {
        ref: Ww,
        className: "CubeWarfareScoreBarContainer",
        style: null === Hw ? void 0 : {
          top: Hw
        },
        children: [(0, pw.jsxs)("div", {
          ref: Cw,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === Vw[0] && (0, pw.jsx)(sd, {
            myTeam: tw,
            redScore: Vw[1],
            blueScore: Vw[2],
            leaderboard: Kw,
            target: "diamonds" === mw ? Yw : 0,
            clock: (0, pw.jsx)(xd, {
              endsAt: xw,
              label: Nw
            })
          }), "ffa" === Vw[0] && (0, pw.jsx)(Kd, {
            myTeam: tw,
            myScore: nw,
            myRank: Vw[1],
            playerCount: Vw[2],
            leader: Vw[3],
            second: Vw[4],
            spectating: Mw,
            target: Yw,
            clock: (0, pw.jsx)(xd, {
              endsAt: xw,
              label: Nw
            })
          })]
        }), null !== Iw && (0, pw.jsxs)(dd, {
          children: [(0, pw.jsx)("span", {
            children: ow("cubeWarfareHud:gungameKills", {
              kills: Iw[0],
              target: Yw
            })
          }), "" !== Iw[2] && (0, pw.jsxs)(pw.Fragment, {
            children: [(0, pw.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, pw.jsx)("span", {
              children: ow("cubeWarfareHud:nextWeapon")
            }), (0, pw.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, pw.jsx)(Bw.e, {
                itemName: Iw[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === Iw && "diamonds" === mw && (0, pw.jsxs)(dd, {
          children: [(0, pw.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, pw.jsx)(Bw.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, pw.jsx)("span", {
            children: ow("cubeWarfareHud:collectDiamonds")
          })]
        }), null === Iw && "diamonds" !== mw && "tdm" === bw && !Mw && (0, pw.jsxs)(dd, {
          children: [(0, pw.jsx)("span", {
            children: ow("cubeWarfareHud:yourScore")
          }), (0, pw.jsx)("b", {
            children: nw
          })]
        })]
      })
    }));

    function dd(ww) {
      let {
        children: dw
      } = ww;
      return (0, pw.jsx)(Lw.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: dw
      })
    }

    function xd(ww) {
      let {
        endsAt: dw,
        label: xw
      } = ww;
      const sw = (0, mw.l)(dw);
      return (0, pw.jsxs)(Lw.e, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, pw.jsx)("div", {
          className: Hw()("CubeWarfareClockTime", {
            Urgent: sw < 60
          }),
          children: (0, mw.d)(sw)
        }), (0, pw.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: xw
        })]
      })
    }

    function sd(ww) {
      const {
        t: dw
      } = (0, Dw.I)(), xw = dw => ww.leaderboard.filter((ww => ww[2] === dw)), sw = {
        team: "Red",
        name: dw(Nw.Red),
        score: ww.redScore,
        members: xw("Red")
      }, Kw = {
        team: "Blue",
        name: dw(Nw.Blue),
        score: ww.blueScore,
        members: xw("Blue")
      }, [ow, vw] = "Blue" === ww.myTeam ? [Kw, sw] : [sw, Kw], Ow = (xw, sw) => (0, pw.jsxs)(Lw.e, {
        level: 3,
        surface: "hud",
        className: Hw()("CubeWarfareSide", sw, `Team-${xw.team}`, {
          Mine: xw.team === ww.myTeam
        }),
        style: Iw(xw.team, "tdm"),
        children: [xw.team === ww.myTeam && (0, pw.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: dw("shootingOverlays:you")
        }), (0, pw.jsx)("div", {
          className: "CubeWarfareHeads",
          children: xw.members.map((ww => {
            let [dw, , , , , , xw] = ww;
            return (0, pw.jsx)("span", {
              className: Hw()("CubeWarfareHead", {
                Dead: !xw
              }),
              children: (0, pw.jsx)(tw.e, {
                playerId: dw
              })
            }, dw)
          }))
        }), (0, pw.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, pw.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, pw.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: xw.name
            })
          }), (0, pw.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: xw.score
          })]
        }), (0, pw.jsx)(od, {
          score: xw.score,
          target: ww.target
        })]
      });
      return (0, pw.jsxs)(pw.Fragment, {
        children: [Ow(ow, "Left"), ww.clock, Ow(vw, "Right")]
      })
    }

    function Kd(ww) {
      var dw;
      const {
        t: xw
      } = (0, Dw.I)(), sw = (0, tw.r)(), Kw = null !== (dw = ww.second) && void 0 !== dw ? dw : ww.spectating || ww.playerCount > 1 ? ww.leader : null;
      return (0, pw.jsxs)(pw.Fragment, {
        children: [!ww.spectating && (0, pw.jsxs)(Lw.e, {
          level: 3,
          surface: "hud",
          className: Hw()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Mw.gb)(ww.myTeam)
          },
          children: [(0, pw.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: xw("shootingOverlays:you")
          }), (0, pw.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, pw.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, pw.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: xw("cubeWarfareHud:rank", {
                  rank: ww.myRank
                })
              })
            }), (0, pw.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ww.myScore
            })]
          }), (0, pw.jsx)(od, {
            score: ww.myScore,
            target: ww.target
          })]
        }), ww.clock, null !== Kw && (0, pw.jsxs)(Lw.e, {
          level: 3,
          surface: "hud",
          className: Hw()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, pw.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, pw.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, pw.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ww.second ? xw("cubeWarfareHud:second") : xw("cubeWarfareHud:leader")
              }), (0, pw.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: sw(Kw[1])
              })]
            }), (0, pw.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Kw[2]
            })]
          }), (0, pw.jsx)(od, {
            score: Kw[2],
            target: ww.target
          })]
        })]
      })
    }

    function od(ww) {
      let {
        score: dw,
        target: xw
      } = ww;
      return (0, pw.jsx)("div", {
        className: Hw()("CubeWarfareStrip", {
          Progress: xw > 0
        }),
        children: xw > 0 && (0, pw.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,dw/xw)})`
          }
        })
      })
    }
    var vd = xw(42888);
    const Od = (0, sw.memo)((function(ww) {
      let {
        wire: dw
      } = ww;
      const {
        isTouchScreen: xw
      } = (0, Qw.o)(["isTouchScreen"]);
      return xw ? (0, pw.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, pw.jsx)(Wd, {
          wire: dw,
          touch: !0
        })
      }) : (0, pw.jsx)(vd.h, {
        placement: "bottomLeft",
        children: (0, pw.jsx)(Wd, {
          wire: dw
        })
      })
    }));

    function Wd(ww) {
      let {
        wire: dw,
        touch: xw = !1
      } = ww;
      const {
        t: sw
      } = (0, Dw.I)(), Kw = dw[11], ow = dw[12], vw = ow.findIndex((ww => {
        let [, dw] = ww;
        return Kw < dw
      }));
      return (0, pw.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, pw.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, pw.jsx)(bw.b, {
            name: "crosshairs"
          }), Kw]
        }), ow.map(((ww, dw) => {
          let [Ow, Ww, Sw, Cw, mw] = ww;
          const Dw = Kw >= Ww,
            Yw = 0 === dw ? 0 : ow[dw - 1][1],
            tw = Dw ? 1 : dw === vw ? Math.max(0, (Kw - Yw) / (Ww - Yw)) : 0;
          return (0, pw.jsxs)("div", {
            className: Hw()("CubeWarfarePerk", {
              Active: mw,
              Reached: Dw,
              Next: dw === vw
            }),
            children: [(0, pw.jsxs)(Lw.e, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!Dw && (0, pw.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${tw})`
                }
              }), (0, pw.jsx)(bw.b, {
                name: Cw || "lock"
              })]
            }), (0, pw.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, pw.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Sw || sw("cubeWarfareHud:tier", {
                  tier: Ow
                })
              }), (0, pw.jsxs)("small", {
                children: [Dw && sw(mw ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Dw && !xw && sw("cubeWarfareHud:toGo", {
                  count: Ww - Kw
                }), !Dw && xw && (0, pw.jsxs)(pw.Fragment, {
                  children: [(0, pw.jsx)(bw.b, {
                    name: "crosshairs"
                  }), " ", Ww]
                })]
              })]
            })]
          }, Ow)
        }))]
      })
    }
    var Sd = xw(65740);
    const Cd = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Hd(ww) {
      let {
        store: dw
      } = ww;
      const xw = Yd((0, Jw.i)(dw, "kill"), 2500),
        sw = (0, tw.r)();
      return xw ? (0, pw.jsx)(md, {
        victimName: sw(xw.wire[2]),
        headshot: xw.wire[4],
        killsThisLife: xw.wire[5],
        gold: xw.wire[6]
      }, xw.seq) : null
    }

    function bd(ww) {
      let {
        store: dw
      } = ww;
      const xw = Yd((0, Jw.i)(dw, "tier"), 3500);
      return xw ? (0, pw.jsx)(Dd, {
        tier: xw.wire[1],
        perk: xw.wire[2],
        icon: xw.wire[3]
      }, xw.seq) : null
    }

    function md(ww) {
      let {
        victimName: dw,
        headshot: xw,
        killsThisLife: sw,
        gold: Kw
      } = ww;
      const {
        t: ow
      } = (0, Dw.I)(), vw = Cd[Math.min(sw, Cd.length - 1)];
      return (0, pw.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [vw && (0, pw.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: ow(vw)
        }), (0, pw.jsxs)(Lw.e, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, pw.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: ow("cubeWarfareHud:eliminated")
          }), (0, pw.jsx)("span", {
            className: "CubeWarfareKillName",
            children: dw
          })]
        }), (0, pw.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Kw > 0 && (0, pw.jsxs)(Lw.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Kw}`, (0, pw.jsx)(bw.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), xw && (0, pw.jsxs)(Lw.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, pw.jsx)(bw.b, {
              name: "crosshairs"
            }), ow("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Dd(ww) {
      let {
        tier: dw,
        perk: xw,
        icon: sw
      } = ww;
      const {
        t: Kw
      } = (0, Dw.I)();
      return (0, pw.jsxs)(Lw.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, pw.jsx)(Lw.e, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, pw.jsx)(bw.b, {
            name: sw || "crosshairs"
          })
        }), (0, pw.jsxs)("div", {
          children: [(0, pw.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Kw("cubeWarfareHud:tierReached", {
              tier: dw
            })
          }), (0, pw.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: xw ? Kw("cubeWarfareHud:perkActive", {
              perk: xw
            }) : Kw("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Yd(ww, dw) {
      return (0, Sd.e)(ww ? ww.at + dw : 0), ww && performance.now() - ww.at < dw ? ww : null
    }

    function td() {
      var ww, dw;
      const xw = null === (ww = (0, zw.l)("currencyAmounts")) || void 0 === ww || null === (dw = ww.gold) || void 0 === dw ? void 0 : dw.amount,
        [Kw, ow] = (0, sw.useState)(0),
        vw = (0, sw.useRef)(xw);
      return (0, sw.useEffect)((() => {
        void 0 !== xw && void 0 !== vw.current && xw > vw.current && ow((ww => ww + 1)), vw.current = xw
      }), [xw]), void 0 === xw ? null : (0, pw.jsx)(vd.h, {
        placement: "statBars",
        children: (0, pw.jsxs)(Lw.e, {
          level: 3,
          surface: "hud",
          className: Hw()("CubeWarfareWallet SmallTextBold", {
            Bump: Kw > 0
          }),
          children: [(0, pw.jsx)(bw.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), xw]
        }, Kw)
      })
    }

    function cd(ww) {
      let {
        endsAt: dw
      } = ww;
      return 0 === dw ? null : (0, pw.jsx)(nd, {
        endsAt: dw
      }, dw)
    }

    function Md(ww) {
      let {
        endsAt: dw
      } = ww;
      return (0, Sd.e)(dw), dw <= performance.now() ? null : (0, pw.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function nd(ww) {
      let {
        endsAt: dw
      } = ww;
      const {
        t: xw
      } = (0, Dw.I)(), [Kw] = (0, sw.useState)((() => Math.max(0, dw - performance.now())));
      return (0, Sd.e)(dw), dw <= performance.now() ? null : (0, pw.jsxs)(Lw.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, pw.jsx)(bw.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, pw.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [xw("cubeWarfareHud:spawnProtected"), (0, pw.jsx)("small", {
            children: xw("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, pw.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Kw}ms`
          }
        })]
      })
    }
    var Vd = xw(65733),
      Id = xw(2802);
    const Nd = ww => {
      var dw;
      const xw = null === (dw = ww.attributes.customAttributes) || void 0 === dw ? void 0 : dw.shotsLeft;
      return "number" === typeof xw && ww.clipSize ? (0, pw.jsx)(Pd, {
        item: ww,
        shotsLeft: xw,
        clipSize: ww.clipSize
      }) : null
    };

    function Pd(ww) {
      let {
        item: dw,
        shotsLeft: xw,
        clipSize: Kw
      } = ww;
      const {
        t: ow
      } = (0, Dw.I)(), vw = function(ww, dw, xw) {
        const [Kw, ow] = (0, sw.useState)(null), vw = (0, sw.useRef)(ww), Ow = (0, sw.useRef)(0);
        return (0, Rw.h)("middleScreenBarInitiate", (ww => {
          let {
            duration: xw
          } = ww;
          xw >= 400 && vw.current < dw && ow({
            key: ++Ow.current,
            ms: xw
          })
        })), (0, Rw.h)("middleScreenBarRemove", (() => {
          ow(null)
        })), (0, sw.useEffect)((() => {
          const dw = ww > vw.current;
          vw.current = ww, dw && ow(null)
        }), [ww]), (0, sw.useEffect)((() => {
          ow(null)
        }), [xw]), (0, sw.useEffect)((() => {
          if (!Kw) return;
          const ww = window.setTimeout((() => {
            ow(null)
          }), Kw.ms);
          return () => {
            window.clearTimeout(ww)
          }
        }), [Kw]), Kw
      }(xw, Kw, dw.instance), Ow = xw <= Math.ceil(.25 * Kw);
      return (0, pw.jsx)(vd.h, {
        placement: "statBars",
        children: (0, pw.jsxs)(Lw.e, {
          level: 3,
          surface: "hud",
          className: Hw()("CubeWarfareAmmo", {
            Low: Ow,
            Reloading: null !== vw
          }),
          children: [null === vw && (0, pw.jsxs)(pw.Fragment, {
            children: [(0, pw.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: xw
            }), (0, pw.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Kw}`
            })]
          }), null !== vw && (0, pw.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [ow("cubeWarfareHud:reloading"), (0, pw.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${vw.ms}ms`
              }
            }, vw.key)]
          }), (0, pw.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, pw.jsx)(Bw.e, {
              itemName: dw.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Ow && null === vw && (0, pw.jsx)(Id.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function yd(ww) {
      let {
        store: dw
      } = ww;
      const xw = (0, Jw.i)(dw, "hud"),
        Kw = (0, Jw.i)(dw, "leaderboard"),
        ow = (0, tw.n)();
      ! function(ww) {
        (0, sw.useEffect)((() => {
          const dw = (0, Zw.z)({
              headshot: (dw, xw) => {
                var sw;
                const Kw = performance.now(),
                  ow = ww.get("killfeed").findLast((ww => {
                    let {
                      at: sw,
                      wire: ow
                    } = ww;
                    return ow[0] === dw && ow[1] === xw && Kw - sw < 3e3
                  }));
                return null !== (sw = null === ow || void 0 === ow ? void 0 : ow.wire[3]) && void 0 !== sw && sw
              },
              streakLabel: ww => `\xd7${ww}`
            }),
            xw = (0, Zw.w)(Nd);
          return () => {
            dw(), xw()
          }
        }), [ww])
      }(dw);
      const vw = xw.wire;
      if (!vw || "match" !== vw[1] || ow) return null;
      const Ow = !vw[7];
      return (0, pw.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, pw.jsx)(wd, {
          wire: vw,
          endsAt: xw.endsAt,
          leaderboard: Kw
        }), Ow && (0, pw.jsxs)(pw.Fragment, {
          children: [(0, pw.jsx)(Od, {
            wire: vw
          }), (0, pw.jsx)(Ed, {
            store: dw,
            protectionEndsAt: xw.spawnProtectionEndsAt
          }), (0, pw.jsx)(td, {}), (0, pw.jsx)(Md, {
            endsAt: xw.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Ed(ww) {
      let {
        store: dw,
        protectionEndsAt: xw
      } = ww;
      const {
        isTouchScreen: sw
      } = (0, Qw.o)(["isTouchScreen"]), Kw = (0, Rw.j)("aimingOverlay", "none"), ow = (0, pw.jsx)(cd, {
        endsAt: xw
      }), vw = (0, pw.jsx)(bd, {
        store: dw
      }), Ow = (0, pw.jsx)(Hd, {
        store: dw
      });
      if (!sw) return (0, pw.jsxs)(Vd.c, {
        place: "OverHotbar",
        children: [ow, vw, Ow]
      });
      const Ww = "sniper" === Kw;
      return (0, pw.jsxs)(pw.Fragment, {
        children: [(0, pw.jsxs)(Vd.c, {
          place: "AboveCrosshair",
          hidden: Ww,
          children: [ow, Ow]
        }), (0, pw.jsx)(Vd.c, {
          place: "BelowCrosshair",
          hidden: Ww,
          children: vw
        })]
      })
    }
    var fd = xw(65751),
      Jd = xw(486),
      pd = xw(1417),
      Td = xw(2053),
      Ud = xw(65755),
      Ad = xw(65748);

    function jd(ww) {
      var dw;
      let {
        store: xw,
        variation: sw,
        state: Kw
      } = ww;
      const {
        t: ow
      } = (0, Dw.I)(), vw = (0, Jw.i)(xw, "death"), Ow = (0, Jw.i)(xw, "leaderboard"), Ww = (0, tw.r)(), Sw = (0, Ad.f)(vw, Kw.alive), [, Cw, Hw, mw, Yw, Mw, Iw, Nw, Pw] = null !== Sw && void 0 !== Sw ? Sw : [], yw = "player" === Cw && "" !== Hw, Ew = null === (dw = Ow.find((ww => ww[0] === Hw))) || void 0 === dw ? void 0 : dw[2];
      return (0, pw.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": yw && Ew ? Vw(Ew, sw) : void 0
        },
        children: [(0, pw.jsx)(Ud.b, {
          killerId: yw && null !== Hw && void 0 !== Hw ? Hw : null,
          eyebrow: yw && ow(`${nw}killedBy`),
          title: yw ? Ww(null !== mw && void 0 !== mw ? mw : "") : ow(hd(Cw)),
          detail: Yw && (0, pw.jsxs)(pw.Fragment, {
            children: [(0, pw.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, pw.jsx)(Bw.e, {
                itemName: Yw,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, pw.jsx)("span", {
              children: Yw
            }), Mw && (0, pw.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, pw.jsx)(bw.b, {
                name: "crosshairs"
              }), " ", ow(`${nw}headshot`)]
            })]
          }),
          state: Kw
        }), Sw && (0, pw.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, pw.jsx)(tw.i, {
            surface: "card",
            value: String(Iw),
            label: ow(`${nw}killsThisLife`)
          }), (0, pw.jsx)(tw.i, {
            surface: "card",
            icon: (0, pw.jsx)(bw.b, {
              name: "crosshairs"
            }),
            value: String(Nw),
            label: ow(`${nw}streakPoints`)
          }), (0, pw.jsx)(tw.i, {
            surface: "card",
            icon: (0, pw.jsx)(bw.b, {
              name: "coins"
            }),
            value: `+${Pw}`,
            label: ow(`${nw}goldEarned`),
            gold: !0
          })]
        }), (0, pw.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, pw.jsx)(Td.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              pd.f.openPage(Jd.r.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, pw.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [ow(`${nw}changeLoadout`), (0, pw.jsx)(Id.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, pw.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Kw.status
          })]
        })]
      })
    }

    function hd(ww) {
      switch (ww) {
        case "self":
          return `${nw}diedSelf`;
        case "void":
          return `${nw}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var qd = xw(2877);
    const ud = [1, 0, 2],
      rd = [`${nw}place1`, `${nw}place2`, `${nw}place3`],
      ld = [`${nw}place1Short`, `${nw}place2Short`, `${nw}place3Short`],
      kd = {
        streak: `${nw}reasonTimeUp_streak`,
        diamonds: `${nw}reasonTimeUp_diamonds`,
        kills: `${nw}reasonTimeUp_kills`
      },
      Qd = {
        streak: null,
        diamonds: `${nw}reasonTarget_diamonds`,
        kills: `${nw}reasonTarget_kills`
      };

    function Rd(ww) {
      let {
        store: dw
      } = ww;
      const xw = (0, Jw.i)(dw, "roundEnd"),
        sw = (0, Jw.i)(dw, "hud").wire,
        Kw = (0, qd.k)("localPlayerAlive"),
        ow = (0, mw.l)(xw.lobbyAt),
        vw = (0, tw.n)();
      return "roundEnd" !== xw.wire[0] || !sw || !Kw || ow <= 0 || vw ? null : (0, pw.jsx)(zd, {
        wire: xw.wire,
        hud: sw,
        lobbyAt: xw.lobbyAt,
        secondsLeft: ow
      }, xw.lobbyAt)
    }
    const zd = (0, sw.memo)((function(ww) {
      let {
        wire: dw,
        hud: xw,
        lobbyAt: Kw,
        secondsLeft: ow
      } = ww;
      const {
        t: vw
      } = (0, Dw.I)(), [Ow] = (0, sw.useState)((() => Math.max(0, Kw - performance.now()))), Ww = (0, tw.r)(), [, Sw, Cw, mw, , Yw, Mw, Vw, Pw, yw, , Ew, Jw, Tw, Uw, iw, aw, Aw] = dw, [, , jw, hw, , qw, uw, rw] = xw, lw = "tdm" === jw, kw = ww => ww === uw ? vw(`${nw}teamYours`, {
        team: vw(Nw[ww])
      }) : vw(Nw[ww]);
      return (0, pw.jsxs)("div", {
        className: Hw()("ShootingResults", "win" === Sw ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${Aw}ms`,
          "--lobbyElapsedMs": `${Math.max(0,Aw-Ow)}ms`
        },
        children: [(0, pw.jsx)(tw.g, {
          children: ed(vw, dw, lw, rw, Ww)
        }), (0, pw.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [lw && (0, pw.jsxs)(pw.Fragment, {
            children: [(0, pw.jsx)("span", {
              className: "ShootingResultsTeam",
              children: kw("Red")
            }), (0, pw.jsx)("b", {
              style: Iw("Red", "tdm"),
              children: Vw
            }), (0, pw.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, pw.jsx)("b", {
              style: Iw("Blue", "tdm"),
              children: Pw
            }), (0, pw.jsx)("span", {
              className: "ShootingResultsTeam",
              children: kw("Blue")
            })]
          }), !lw && ("win" === Sw || "" !== Yw) && (0, pw.jsxs)(pw.Fragment, {
            children: [(0, pw.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Sw ? vw(`${nw}youWonWith`) : vw(`${nw}playerWonWith`, {
                name: Ww(Yw)
              })
            }), (0, pw.jsx)("b", {
              style: Iw(mw, "ffa"),
              children: yw
            })]
          })]
        }), (0, pw.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Gd(vw, Mw, lw, fw(hw), qw)
        }), Ew.length > 0 && (0, pw.jsx)("div", {
          className: "ShootingResultsPodium",
          children: ud.filter((ww => ww < Ew.length)).map((ww => (0, pw.jsx)(Fd, {
            entry: Ew[ww],
            place: ww,
            mvp: Ew[ww][0] === Jw,
            tdm: lw
          }, ww)))
        }), !rw && (0, pw.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, pw.jsx)(tw.i, {
            surface: "hud",
            value: String(Tw),
            label: vw(`${nw}kills`)
          }), (0, pw.jsx)(tw.i, {
            surface: "hud",
            value: String(Uw),
            label: vw(`${nw}deaths`)
          }), (0, pw.jsx)(tw.i, {
            surface: "hud",
            icon: (0, pw.jsx)(bw.b, {
              name: "crosshairs"
            }),
            value: String(iw),
            label: vw(`${nw}bestStreak`)
          }), (0, pw.jsx)(tw.i, {
            surface: "hud",
            icon: (0, pw.jsx)(bw.b, {
              name: "coins"
            }),
            value: `+${aw}`,
            label: vw(`${nw}goldEarned`),
            gold: !0
          })]
        }), (0, pw.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, pw.jsx)("span", {
            children: vw(`${nw}backToLobby`, {
              seconds: String(ow)
            })
          }), (0, pw.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, pw.jsx)("i", {})
          })]
        })]
      })
    }));

    function ed(ww, dw, xw, sw, Kw) {
      const [, ow, vw, Ow, , Ww] = dw;
      return sw && xw ? ww(`${nw}teamWins`, {
        team: yw(Ow) ? ww(Nw[Ow]) : Ow
      }) : sw ? "" === Ww ? ww(`${nw}matchOver`) : ww(`${nw}playerWins`, {
        name: Kw(Ww)
      }) : "win" === ow ? ww(`${nw}victory`) : xw || 0 === vw ? ww(`${nw}defeat`) : vw <= rd.length ? ww(rd[vw - 1]) : ww(`${nw}placeNth`, {
        place: String(vw)
      })
    }

    function Gd(ww, dw, xw, sw, Kw) {
      switch (dw) {
        case "timeUp":
          return ww(kd[sw]);
        case "target": {
          const dw = Qd[sw];
          return dw && Kw > 0 ? ww(dw, {
            target: String(Kw)
          }) : ww(`${nw}reasonTarget`)
        }
        case "lastTeam":
          return ww(xw ? `${nw}reasonLastTeam` : `${nw}reasonLastPlayer`)
      }
    }

    function Fd(ww) {
      let {
        entry: dw,
        place: xw,
        mvp: sw,
        tdm: Kw
      } = ww;
      const {
        t: ow
      } = (0, Dw.I)(), vw = (0, tw.r)(), [Ow, Ww, Sw, Cw, mw] = dw, Yw = (0, tw.j)();
      return (0, pw.jsxs)(Lw.e, {
        level: 3,
        surface: "page",
        className: Hw()("ShootingPodiumCard", `Place${xw+1}`, {
          Mvp: sw,
          Mine: Ow === Yw,
          Team: Kw
        }),
        style: Kw ? Iw(Sw, "tdm") : void 0,
        children: [sw && (0, pw.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, pw.jsx)(bw.b, {
            name: "crown"
          })
        }), (0, pw.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, pw.jsx)(tw.e, {
            playerId: Ow
          })
        }), (0, pw.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [ow(ld[xw]), sw && ` \xb7 ${ow(`${nw}mvp`)}`]
        }), (0, pw.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: vw(Ww)
        }), (0, pw.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: ow(`${nw}podiumStats`, {
            kills: String(Cw),
            score: String(mw)
          })
        })]
      })
    }

    function Zd(ww) {
      var dw, xw;
      let {
        store: Kw,
        variation: ow
      } = ww;
      const Ow = "lobby" !== (null !== (dw = null === (xw = (0, Jw.i)(Kw, "hud").wire) || void 0 === xw ? void 0 : xw[1]) && void 0 !== dw ? dw : "lobby");
      return (0, fd.d)(Ow), (0, sw.useEffect)((() => (0, vw.L)((ww => (0, pw.jsx)(jd, {
        store: Kw,
        variation: ow,
        state: ww
      })))), [Kw, ow]), (0, pw.jsx)(Rd, {
        store: Kw
      })
    }

    function Xd(ww) {
      return (0, pw.jsxs)(pw.Fragment, {
        children: [(0, pw.jsx)(yd, {
          ...ww
        }), (0, pw.jsx)(Zd, {
          ...ww
        }), (0, pw.jsx)(lw, {
          ...ww
        }), (0, pw.jsx)(Gw, {
          ...ww
        })]
      })
    }
    const Bd = "CubeWarfareUi",
      Ld = "CubeWarfareFfa",
      gd = function(ww, dw, xw, ow) {
        let {
          localPlayerId: Cw
        } = ow;
        const Hw = new hw,
          bw = "tdm" === xw ? "tdm" : "ffa";
        let mw = null,
          Dw = null,
          Yw = null;
        return {
          onCreate: ww => {
            document.body.classList.add(Bd), document.body.classList.toggle(Ld, "ffa" === bw), Dw = new Ww.b(ww, Cw), Yw = (0, Sw.g)(ww), mw = (0, vw.O)((0, sw.createElement)(sw.Fragment, null, (0, sw.createElement)(Ow.c, {
              controller: Dw
            }), (0, sw.createElement)(Xd, {
              store: Hw,
              votes: Yw,
              variation: bw
            })), {
              content: (0, sw.createElement)(iw, {
                store: Hw,
                variation: bw
              })
            })
          },
          onClose: () => {
            var ww, dw, xw;
            document.body.classList.remove(Bd, Ld), null === (ww = mw) || void 0 === ww || ww(), mw = null, null === (dw = Dw) || void 0 === dw || dw.dispose(), Dw = null, null === (xw = Yw) || void 0 === xw || xw.dispose(), Yw = null
          },
          onAfterRender: (ww, dw) => {
            var xw;
            null === (xw = Dw) || void 0 === xw || xw.frame(dw.cameraHeading)
          },
          onReceivedMessageFromServer: (ww, dw) => {
            if (Hw.qb(ww, dw), ww === Kw) {
              var xw;
              const ww = Hw.get("lobby").wire;
              null === (xw = Yw) || void 0 === xw || xw.onCards("lobby" === ww[0] ? ww[9] : [])
            }
          }
        }
      }
  },
  66025: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(66),
      Kw = xw(1446);
    const ow = (0, sw.memo)((function(ww) {
      let {
        controller: dw
      } = ww;
      return (0, Kw.jsxs)("div", {
        className: "DamageFeedback",
        ref: dw.bindElement,
        children: [(0, Kw.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Kw.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Kw.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66019: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw
    });
    var sw = xw(5004),
      Kw = xw(17);
    const ow = "DamageFeedbackArcsShown",
      vw = "DamageFeedbackLowShown",
      Ow = .45,
      Ww = .2;
    class Sw {
      constructor(ww, dw) {
        let {
          arcs: xw = !0,
          edgeGlow: sw = !0,
          lowHealthShade: ow = !0,
          enabled: vw = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ww, this.localPlayerId = dw, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Gv = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ww => {
          var dw, xw;
          this.clearHits(), this.root = ww, this.lowLayer = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".DamageFeedbackLow")) && void 0 !== dw ? dw : null, this.arcLayer = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".DamageFeedbackArcs")) && void 0 !== xw ? xw : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: xw,
          edgeGlow: sw,
          lowHealthShade: ow
        }, this.enabled = vw, this.token = Kw.m.subscribe("damagedByOtherPlayer", (ww => {
          let {
            direction: dw,
            zv: xw
          } = ww;
          this.onHurt(dw, xw)
        })), this.syncHealth(), this.showBodyClasses()
      }
      yE(ww) {
        ww !== this.enabled && (this.enabled = ww, this.showBodyClasses(), ww || this.clearHits(), this.showRoot())
      }
      frame(ww) {
        this.syncHealth(), this.cameraHeading = ww;
        for (const dw of this.arcs) this.drawArcAngle(dw)
      }
      dispose() {
        Kw.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ow, vw)
      }
      showBodyClasses() {
        document.body.classList.toggle(ow, this.enabled && this.parts.arcs), document.body.classList.toggle(vw, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ww;
        const dw = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          xw = null !== (ww = null === dw || void 0 === dw ? void 0 : dw.watchingId) && void 0 !== ww ? ww : null;
        xw !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = xw);
        const Kw = (0, sw.e)(dw, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          ow = (0, sw.e)(dw, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          vw = (0, sw.e)(dw, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Kw, this.readHealth) && Object.is(ow, this.readShield) && Object.is(vw, this.readMaxHealth)) return;
        if (this.readHealth = Kw, this.readShield = ow, this.readMaxHealth = vw, null === Kw || void 0 === Kw || !vw) return this.lastHealthPool = null, this.maxHealth = null, this.Gv = 1, this.dead = !1, void this.drawLow();
        const Ow = Kw + (null !== ow && void 0 !== ow ? ow : 0);
        if (null !== this.lastHealthPool && Ow < this.lastHealthPool) {
          const ww = performance.now(),
            dw = (this.lastHealthPool - Ow) / vw;
          this.lastDrop = ww - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + dw,
            at: this.lastDrop.at
          } : {
            frac: dw,
            at: ww
          }
        }
        this.dead = Kw <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ow, this.maxHealth = vw, this.Gv = Kw > 0 ? Kw / vw : 1, this.drawLow()
      }
      onHurt(ww, dw) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const xw = Math.min(1, this.takeDamageFrac(dw) / .3);
        null !== ww && this.parts.arcs && this.showArc(ww, xw), this.parts.edgeGlow && this.flashEdge(null === ww ? null : ww - this.cameraHeading, .4 + .6 * xw)
      }
      takeDamageFrac(ww) {
        if (void 0 !== ww && this.maxHealth) return ww / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: dw
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, dw
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ww = Hw((Ow - this.Gv) / .25),
          dw = Hw((Ww - this.Gv) / .15000000000000002),
          xw = this.Gv < Ow;
        this.lowLayer.classList.toggle("Active", xw), this.lowLayer.classList.toggle("Critical", this.Gv < Ww), this.lowLayer.style.opacity = String(xw ? .55 + .3 * ww + .15 * dw : 0)
      }
      showArc(ww, dw) {
        var xw, sw;
        if (!this.arcLayer) return;
        let Kw = this.arcs.find((dw => Cw(dw.direction, ww) < .6));
        if (!Kw) {
          const dw = document.createElement("div");
          dw.className = "DamageFeedbackArc", dw.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(dw), Kw = {
            element: dw,
            direction: ww,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Kw)
        }
        Kw.direction = ww, this.drawArcAngle(Kw);
        const ow = Kw.fade ? Number(getComputedStyle(Kw.element).opacity) : 0;
        null === (xw = Kw.fade) || void 0 === xw || xw.cancel(), null === (sw = Kw.pop) || void 0 === sw || sw.cancel(), Kw.element.style.opacity = "1";
        const vw = Kw.element.animate([{
          opacity: ow
        }, {
          opacity: 1
        }], 144);
        Kw.fade = vw, Kw.pop = Kw.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * dw
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Ow = Kw;
        vw.onfinish = () => {
          if (Ow.fade !== vw) return;
          const ww = Ow.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ww.startTime = vw.startTime, Ow.fade = ww, ww.onfinish = () => {
            Ow.fade === ww && (Ow.element.remove(), bw(this.arcs, Ow))
          }
        }
      }
      drawArcAngle(ww) {
        const dw = ww.direction - this.cameraHeading;
        (null === ww.drawnAngle || Math.abs(dw - ww.drawnAngle) > .005) && (ww.drawnAngle = dw, ww.element.style.rotate = `${dw}rad`)
      }
      flashEdge(ww, dw) {
        var xw, sw, Kw;
        if (!this.root) return;
        let ow = this.flashes.find((dw => null === dw.angle || null === ww ? dw.angle === ww : Cw(dw.angle, ww) < .5));
        if (!ow) {
          const dw = document.createElement("div");
          dw.className = "DamageFeedbackFlash";
          const xw = dw.appendChild(document.createElement("div"));
          xw.className = "DamageFeedbackFlashGlow", this.root.insertBefore(dw, this.arcLayer), ow = {
            element: dw,
            glow: xw,
            angle: ww,
            level: 0,
            animation: null
          }, this.flashes.push(ow)
        }
        const vw = null === (xw = ow.animation) || void 0 === xw || null === (sw = xw.effect) || void 0 === sw ? void 0 : sw.getComputedTiming().progress,
          Ow = null === vw || void 0 === vw ? 0 : ow.level * (1 - vw);
        ow.level = Math.min(1, Math.max(dw, Ow + .6 * dw)), ow.angle = ww;
        const {
          x: Ww,
          y: Sw,
          rx: Hw,
          ry: mw
        } = function(ww, dw) {
          const xw = window.innerWidth,
            sw = window.innerHeight;
          if (null === ww) return {
            x: xw / 2,
            y: sw / 2,
            rx: 0,
            ry: 0
          };
          const Kw = Math.sin(ww),
            ow = -Math.cos(ww),
            vw = xw / 2 / Math.max(1e-6, Math.abs(Kw)),
            Ow = sw / 2 / Math.max(1e-6, Math.abs(ow)),
            Ww = Math.min(vw, Ow),
            Sw = Math.round(xw / 2 + Kw * Ww),
            Cw = Math.round(sw / 2 + ow * Ww),
            Hw = sw / 100 * (.85 + .25 * dw),
            bw = vw <= Ow,
            mw = Math.round((bw ? 30 : 74) * Hw),
            Dw = Math.round((bw ? 58 : 26) * Hw);
          return {
            x: Sw,
            y: Cw,
            rx: mw,
            ry: Dw
          }
        }(ww, ow.level), {
          style: Dw
        } = ow.glow;
        ow.glow.classList.toggle("Everywhere", null === ww), Dw.setProperty("--glowX", `${Ww}px`), Dw.setProperty("--glowY", `${Sw}px`), Dw.setProperty("--glowRx", `${Hw}px`), Dw.setProperty("--glowRy", `${mw}px`), ow.element.style.transformOrigin = `${Ww}px ${Sw}px`, null === (Kw = ow.animation) || void 0 === Kw || Kw.cancel();
        const Yw = ow.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: ow.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * ow.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * ow.level
        });
        ow.animation = Yw;
        const tw = ow;
        Yw.onfinish = () => {
          tw.animation === Yw && (tw.element.remove(), bw(this.flashes, tw))
        }
      }
      clearHits() {
        for (const sw of this.arcs) {
          var ww, dw;
          null === (ww = sw.fade) || void 0 === ww || ww.cancel(), sw.fade = null, null === (dw = sw.pop) || void 0 === dw || dw.cancel(), sw.element.remove()
        }
        this.arcs.length = 0;
        for (const sw of this.flashes) {
          var xw;
          null === (xw = sw.animation) || void 0 === xw || xw.cancel(), sw.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Cw(ww, dw) {
      return Math.abs(Math.atan2(Math.sin(ww - dw), Math.cos(ww - dw)))
    }

    function Hw(ww) {
      return Math.max(0, Math.min(1, ww))
    }

    function bw(ww, dw) {
      const xw = ww.indexOf(dw); - 1 !== xw && ww.splice(xw, 1)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);