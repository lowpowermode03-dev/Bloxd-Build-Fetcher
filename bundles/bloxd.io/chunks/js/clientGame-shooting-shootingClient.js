export const id = 31;
export const ids = [31];
export const modules = {
  66655: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Ab
    });
    var xh = Bh(52);
    const Vh = "shootingLobby",
      kh = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var Oh = Bh(4905),
      vh = Bh(66407),
      Zh = Bh(66405),
      Rh = Bh(66072),
      nh = Bh(1326),
      oh = Bh.n(nh),
      Wh = Bh(1835),
      Th = Bh(42848),
      Hh = Bh(1467),
      th = Bh(66078),
      fh = Bh(66080),
      Xh = Bh(133);
    const Kh = "shootingOverlays:";

    function mh(hh, bh) {
      var Bh;
      return "tdm" === bh && ih(hh) ? kh[hh] : null !== (Bh = (0, Xh.db)(hh)) && void 0 !== Bh ? Bh : "#ffffff"
    }

    function wh(hh, bh) {
      return {
        "--team": mh(hh, bh)
      }
    }
    const lh = {
        Red: `${Kh}teamRed`,
        Blue: `${Kh}teamBlue`
      },
      Ch = {
        diamonds: `${Kh}mutation_diamonds`,
        explosives: `${Kh}mutation_explosives`,
        gungame: `${Kh}mutation_gungame`
      };

    function ih(hh) {
      return Object.hasOwn(kh, hh)
    }
    const Yh = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Qh(hh) {
      return Yh[hh]
    }
    var Lh = Bh(66085),
      ph = Bh(1364);
    const dh = ["Red", "Blue"],
      Ih = {
        streak: `${Kh}scoreIs_streak`,
        diamonds: `${Kh}scoreIs_diamonds`,
        kills: `${Kh}scoreIs_kills`
      };

    function Jh(hh) {
      var bh;
      let {
        store: Bh,
        variation: xh
      } = hh;
      const {
        t: Vh
      } = (0, Hh.D)(), kh = (0, Lh.e)(Bh, "leaderboard"), Oh = (0, Lh.e)(Bh, "hud"), [, vh = "lobby", , Zh = "normal", , , Rh = "", , , nh = null] = null !== (bh = Oh.wire) && void 0 !== bh ? bh : [], Xh = (0, Th.i)("match" === vh ? Oh.endsAt : 0), mh = (0, fh.j)(), wh = "tdm" === xh, ih = "normal" === Zh ? null : Ch[Zh], Yh = "Blue" === Rh ? [...dh].reverse() : dh, Jh = hh => "tdm" !== (null === nh || void 0 === nh ? void 0 : nh[0]) ? 0 : "Red" === hh ? nh[1] : nh[2];
      return (0, ph.jsxs)(th.g, {
        titleId: "shootingBoardTitle",
        title: Vh(wh ? `${Kh}teamDeathmatch` : `${Kh}freeForAll`),
        className: oh()({
          ShootingBoardFfa: !wh
        }),
        meta: (0, ph.jsxs)(ph.Fragment, {
          children: [ih && (0, ph.jsx)("span", {
            children: Vh(ih)
          }), "match" === vh && (0, ph.jsxs)("span", {
            children: [(0, ph.jsx)(Wh.b, {
              name: "stopwatch"
            }), " ", (0, Th.d)(Xh)]
          })]
        }),
        footer: (0, ph.jsxs)(ph.Fragment, {
          children: [(0, ph.jsx)("span", {
            children: Vh(Ih[Qh(Zh)])
          }), (0, ph.jsx)("span", {
            children: Vh(`${Kh}kdLegend`)
          })]
        }),
        children: [wh && Yh.map((hh => (0, ph.jsx)(Sh, {
          title: Vh(lh[hh]),
          team: {
            id: hh,
            score: Jh(hh),
            mine: hh === Rh
          },
          rows: kh.filter((bh => bh[2] === hh)),
          localId: mh
        }, hh))), !wh && (0, ph.jsx)(Sh, {
          title: Vh(`${Kh}players`),
          team: null,
          rows: kh,
          localId: mh
        })]
      })
    }

    function Sh(hh) {
      let {
        title: bh,
        team: Bh,
        rows: xh,
        localId: Vh
      } = hh;
      const {
        t: kh
      } = (0, Hh.D)(), Oh = (0, fh.o)(), vh = [{
        key: "name",
        header: (0, ph.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, ph.jsxs)("span", {
            children: [bh, (null === Bh || void 0 === Bh ? void 0 : Bh.mine) && (0, ph.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", kh(`${Kh}you`)]
            })]
          }), Bh && (0, ph.jsx)("b", {
            children: Bh.score
          })]
        })
      }, {
        key: "kills",
        header: (0, ph.jsx)("abbr", {
          title: kh(`${Kh}kills`),
          children: kh(`${Kh}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, ph.jsx)("abbr", {
          title: kh(`${Kh}deaths`),
          children: kh(`${Kh}deathsShort`)
        })
      }, {
        key: "score",
        header: kh(`${Kh}score`)
      }];
      return (0, ph.jsx)(th.d, {
        columns: vh,
        teamStyle: Bh ? wh(Bh.id, "tdm") : void 0,
        rows: xh,
        getRowKey: hh => hh[0],
        renderRow: (hh, bh) => {
          const [xh, kh, vh, Zh, Rh, nh, Wh] = hh, Th = bh + 1;
          return (0, ph.jsx)(th.c, {
            playerId: xh,
            name: Oh(kh),
            mine: xh === Vh,
            dead: !Wh,
            style: Bh ? void 0 : wh(vh, "ffa"),
            lead: !Bh && (0, ph.jsx)("span", {
              className: oh()("ShootingBoardPlace", `Place${Th}`),
              children: Th
            }),
            values: [Zh, Rh, nh]
          })
        }
      })
    }
    var ah = Bh(66090);

    function Nh(hh) {
      return `shooting:${hh}`
    }
    class gh extends Lh.d {
      constructor() {
        super(Nh, {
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
      QW(hh, bh) {
        switch (hh) {
          case "shootingHud":
            return this.receiveHud(bh), !0;
          case Vh: {
            const hh = bh;
            return this.set("lobby", {
              wire: hh,
              startsAt: "lobby" === hh[0] ? (0, ah.e)(hh[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const hh = bh;
            return this.set("roundEnd", {
              wire: hh,
              lobbyAt: "roundEnd" === hh[0] ? performance.now() + hh[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", bh), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(bh)]), !0;
          case "shootingEvent":
            return this.receiveEvent(bh), !0;
          default:
            return !1
        }
      }
      receiveHud(hh) {
        var bh;
        const Bh = this.get("hud"),
          xh = (null === (bh = Bh.wire) || void 0 === bh ? void 0 : bh[1]) === hh[1];
        Bh.wire && !xh && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: hh,
          endsAt: (0, ah.e)(hh[4], xh ? Bh.endsAt : 0),
          spawnProtectionEndsAt: 0 === hh[13] ? 0 : (0, ah.e)(hh[13], Bh.spawnProtectionEndsAt)
        })
      }
      receiveEvent(hh) {
        switch (hh[0]) {
          case "kill":
            this.set("kill", this.entry(hh));
            break;
          case "tier":
            this.set("tier", this.entry(hh));
            break;
          case "death":
            this.set("death", this.entry(hh))
        }
      }
    }
    var Fh = Bh(66096),
      sh = Bh(66100),
      qh = Bh(66119);

    function zh(hh) {
      var bh;
      let {
        store: Bh,
        votes: xh,
        variation: Vh
      } = hh;
      const {
        t: kh
      } = (0, Hh.D)(), Oh = (0, Lh.e)(Bh, "lobby");
      if ("lobby" !== Oh.wire[0]) return null;
      const vh = Oh.wire;
      return (0, ph.jsx)(Fh.c, {
        status: (0, ph.jsx)(ch, {
          wire: vh,
          startsAt: Oh.startsAt,
          variation: Vh
        }),
        cards: vh[9].length > 0 && (0, ph.jsx)(qh.b, {
          maps: vh[9],
          myVoteWeight: null !== (bh = vh[10]) && void 0 !== bh ? bh : 1,
          mapAdd: vh[11],
          votes: xh,
          imageDir: "shooting",
          mutationLabel: hh => "normal" === hh ? null : kh(Ch[hh])
        })
      })
    }
    const ch = (0, xh.memo)((function(hh) {
      let {
        wire: bh,
        startsAt: Bh,
        variation: xh
      } = hh;
      const {
        t: Vh
      } = (0, Hh.D)(), [, kh, , Oh, vh, Zh, Rh, nh, oh] = bh;
      return (0, ph.jsxs)(sh.d, {
        waiting: "waiting" === kh,
        startsAt: Bh,
        children: ["tdm" === xh && (0, ph.jsxs)(ph.Fragment, {
          children: [(0, ph.jsx)(sh.b, {
            label: Vh(lh.Blue),
            count: Rh,
            cap: nh,
            mine: "Blue" === oh,
            style: wh("Blue", "tdm")
          }), (0, ph.jsx)(sh.e, {
            onPad: "" !== oh
          }), (0, ph.jsx)(sh.b, {
            label: Vh(lh.Red),
            count: Zh,
            cap: nh,
            mine: "Red" === oh,
            style: wh("Red", "tdm")
          })]
        }), "ffa" === xh && (0, ph.jsx)(sh.c, {
          count: Oh,
          max: vh
        })]
      })
    }));
    var Dh = Bh(19),
      jh = Bh(1910),
      eh = Bh(4869);
    const Gh = "CubeWarfareLoneOfferCovered";

    function yh(hh) {
      var bh, Bh;
      let {
        store: Vh,
        votes: kh
      } = hh;
      const Oh = null !== (bh = null === (Bh = (0, eh.h)("customButtons")) || void 0 === Bh ? void 0 : Bh.some((hh => "findFullerMatch" === hh.id))) && void 0 !== bh && bh,
        vh = (0, jh.i)(Rh.e, kh.getView()),
        {
          isTouchScreen: Zh,
          loadingOverlayVisible: nh
        } = (0, Dh.m)(["isTouchScreen", "loadingOverlayVisible"]),
        oh = (0, xh.useRef)(!1),
        Wh = function() {
          const hh = (0, xh.useRef)(-1 / 0),
            bh = (0, xh.useRef)(-1 / 0);
          return (0, xh.useEffect)((() => {
            const Bh = bh => {
                bh.target instanceof Element && bh.target.closest(".MapVoteOverlay") && (hh.current = performance.now())
              },
              xh = () => {
                bh.current = performance.now()
              };
            return window.addEventListener("pointerdown", Bh, {
              capture: !0
            }), window.addEventListener("pointerup", xh, {
              capture: !0
            }), window.addEventListener("pointercancel", xh, {
              capture: !0
            }), () => {
              window.removeEventListener("pointerdown", Bh, {
                capture: !0
              }), window.removeEventListener("pointerup", xh, {
                capture: !0
              }), window.removeEventListener("pointercancel", xh, {
                capture: !0
              })
            }
          }), []), (0, xh.useCallback)((() => {
            const Bh = performance.now() - hh.current;
            return Bh < 1500 || bh.current < hh.current && Bh < 1e4
          }), [])
        }(),
        Th = Oh && !vh.hidden,
        Hh = (0, Lh.e)(Vh, "lobby").wire;
      return Ph("CubeWarfareLoneOfferPlace", "lobby" === Hh[0] && !0 === Hh[12]), Ph("CubeWarfareLoneOffer", Oh), (0, xh.useEffect)((() => {
        oh.current = Oh && kh.getView().hidden
      }), [Oh, kh]), (0, xh.useEffect)((() => {
        if (!Th) return;
        const hh = document.body.classList;
        hh.add(Gh);
        const bh = () => {
          const bh = function() {
            var hh;
            const bh = null === (hh = document.querySelector(".MapVoteStrip")) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
            if (!bh) return !1;
            const Bh = [...document.querySelectorAll(".CustomIcon, .CustomIconDescription")].map((hh => hh.getBoundingClientRect())).filter((hh => hh.height > 0));
            if (0 === Bh.length) return null;
            return Bh.some((hh => bh.left - 4 < hh.right && hh.left < bh.right + 4 && bh.top - 4 < hh.bottom && hh.top < bh.bottom + 4))
          }();
          if (!0 === bh && Zh && !oh.current && !Wh() && null === document.querySelector(".MapVoteStrip .MapVoteCards[hidden]")) return oh.current = !0, void kh.setHidden(!0);
          hh.toggle(Gh, !1 !== bh)
        };
        let Bh = 0,
          xh = 0;
        const Vh = () => {
            bh(), Bh = performance.now() < xh ? requestAnimationFrame(Vh) : 0
          },
          Oh = () => {
            xh = performance.now() + 600, 0 === Bh && (Bh = requestAnimationFrame(Vh))
          },
          vh = () => {
            hh.add(Gh), Oh()
          };
        Oh();
        const Rh = setInterval(bh, 250);
        return window.addEventListener("resize", vh), () => {
          clearInterval(Rh), cancelAnimationFrame(Bh), window.removeEventListener("resize", vh), hh.remove(Gh)
        }
      }), [Th, nh, Zh, kh, Wh]), null
    }

    function Ph(hh, bh) {
      (0, xh.useLayoutEffect)((() => {
        if (bh) return document.body.classList.add(hh), () => {
          document.body.classList.remove(hh)
        }
      }), [hh, bh])
    }
    var rh = Bh(42768),
      Uh = Bh(7145),
      Ah = Bh(2802),
      Mh = Bh(1546),
      Eh = Bh(66128);
    const uh = (0, xh.memo)((function(hh) {
      let {
        wire: bh,
        endsAt: Bh,
        leaderboard: Vh
      } = hh;
      const {
        t: kh
      } = (0, Hh.D)(), {
        isTouchScreen: Oh
      } = (0, Dh.m)(["isTouchScreen"]), [vh, Zh] = (0, xh.useState)(null), [Rh, nh] = (0, xh.useState)(null), {
        top: oh
      } = (0, Uh.Y)(Rh, vh, Oh);
      (0, Eh.e)(vh, oh);
      const [, , Wh, Th, , th, fh, Xh, Kh, mh, wh] = bh, lh = th > 0 ? kh("cubeWarfareHud:firstTo", {
        target: th
      }) : kh("cubeWarfareHud:timeLeft");
      return (0, ph.jsxs)("div", {
        ref: Zh,
        className: "CubeWarfareScoreBarContainer",
        style: null === oh ? void 0 : {
          top: oh
        },
        children: [(0, ph.jsxs)("div", {
          ref: nh,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === mh[0] && (0, ph.jsx)(Bb, {
            myTeam: fh,
            redScore: mh[1],
            blueScore: mh[2],
            leaderboard: Vh,
            target: "diamonds" === Th ? th : 0,
            clock: (0, ph.jsx)(bb, {
              endsAt: Bh,
              label: lh
            })
          }), "ffa" === mh[0] && (0, ph.jsx)(xb, {
            myTeam: fh,
            myScore: Kh,
            myRank: mh[1],
            playerCount: mh[2],
            leader: mh[3],
            second: mh[4],
            spectating: Xh,
            target: th,
            clock: (0, ph.jsx)(bb, {
              endsAt: Bh,
              label: lh
            })
          })]
        }), null !== wh && (0, ph.jsxs)(hb, {
          children: [(0, ph.jsx)("span", {
            children: kh("cubeWarfareHud:gungameKills", {
              kills: wh[0],
              target: th
            })
          }), "" !== wh[2] && (0, ph.jsxs)(ph.Fragment, {
            children: [(0, ph.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, ph.jsx)("span", {
              children: kh("cubeWarfareHud:nextWeapon")
            }), (0, ph.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, ph.jsx)(Ah.e, {
                itemName: wh[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === wh && "diamonds" === Th && (0, ph.jsxs)(hb, {
          children: [(0, ph.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, ph.jsx)(Ah.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, ph.jsx)("span", {
            children: kh("cubeWarfareHud:collectDiamonds")
          })]
        }), null === wh && "diamonds" !== Th && "tdm" === Wh && !Xh && (0, ph.jsxs)(hb, {
          children: [(0, ph.jsx)("span", {
            children: kh("cubeWarfareHud:yourScore")
          }), (0, ph.jsx)("b", {
            children: Kh
          })]
        })]
      })
    }));

    function hb(hh) {
      let {
        children: bh
      } = hh;
      return (0, ph.jsx)(Mh.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: bh
      })
    }

    function bb(hh) {
      let {
        endsAt: bh,
        label: Bh
      } = hh;
      const xh = (0, Th.i)(bh);
      return (0, ph.jsxs)(Mh.c, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, ph.jsx)("div", {
          className: oh()("CubeWarfareClockTime", {
            Urgent: xh < 60
          }),
          children: (0, Th.d)(xh)
        }), (0, ph.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Bh
        })]
      })
    }

    function Bb(hh) {
      const {
        t: bh
      } = (0, Hh.D)(), Bh = bh => hh.leaderboard.filter((hh => hh[2] === bh)), xh = {
        team: "Red",
        name: bh(lh.Red),
        score: hh.redScore,
        members: Bh("Red")
      }, Vh = {
        team: "Blue",
        name: bh(lh.Blue),
        score: hh.blueScore,
        members: Bh("Blue")
      }, [kh, Oh] = "Blue" === hh.myTeam ? [Vh, xh] : [xh, Vh], vh = (Bh, xh) => (0, ph.jsxs)(Mh.c, {
        level: 3,
        surface: "hud",
        className: oh()("CubeWarfareSide", xh, `Team-${Bh.team}`, {
          Mine: Bh.team === hh.myTeam
        }),
        style: wh(Bh.team, "tdm"),
        children: [Bh.team === hh.myTeam && (0, ph.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: bh("shootingOverlays:you")
        }), (0, ph.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Bh.members.map((hh => {
            let [bh, , , , , , Bh] = hh;
            return (0, ph.jsx)("span", {
              className: oh()("CubeWarfareHead", {
                Dead: !Bh
              }),
              children: (0, ph.jsx)(fh.e, {
                playerId: bh
              })
            }, bh)
          }))
        }), (0, ph.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, ph.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, ph.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Bh.name
            })
          }), (0, ph.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Bh.score
          })]
        }), (0, ph.jsx)(Vb, {
          score: Bh.score,
          target: hh.target
        })]
      });
      return (0, ph.jsxs)(ph.Fragment, {
        children: [vh(kh, "Left"), hh.clock, vh(Oh, "Right")]
      })
    }

    function xb(hh) {
      var bh;
      const {
        t: Bh
      } = (0, Hh.D)(), xh = (0, fh.o)(), Vh = null !== (bh = hh.second) && void 0 !== bh ? bh : hh.spectating || hh.playerCount > 1 ? hh.leader : null;
      return (0, ph.jsxs)(ph.Fragment, {
        children: [!hh.spectating && (0, ph.jsxs)(Mh.c, {
          level: 3,
          surface: "hud",
          className: oh()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Xh.db)(hh.myTeam)
          },
          children: [(0, ph.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Bh("shootingOverlays:you")
          }), (0, ph.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, ph.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, ph.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Bh("cubeWarfareHud:rank", {
                  rank: hh.myRank
                })
              })
            }), (0, ph.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: hh.myScore
            })]
          }), (0, ph.jsx)(Vb, {
            score: hh.myScore,
            target: hh.target
          })]
        }), hh.clock, null !== Vh && (0, ph.jsxs)(Mh.c, {
          level: 3,
          surface: "hud",
          className: oh()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, ph.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, ph.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, ph.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== hh.second ? Bh("cubeWarfareHud:second") : Bh("cubeWarfareHud:leader")
              }), (0, ph.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: xh(Vh[1])
              })]
            }), (0, ph.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Vh[2]
            })]
          }), (0, ph.jsx)(Vb, {
            score: Vh[2],
            target: hh.target
          })]
        })]
      })
    }

    function Vb(hh) {
      let {
        score: bh,
        target: Bh
      } = hh;
      return (0, ph.jsx)("div", {
        className: oh()("CubeWarfareStrip", {
          Progress: Bh > 0
        }),
        children: Bh > 0 && (0, ph.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,bh/Bh)})`
          }
        })
      })
    }
    var kb = Bh(42840);
    const Ob = (0, xh.memo)((function(hh) {
      let {
        wire: bh
      } = hh;
      const {
        isTouchScreen: Bh
      } = (0, Dh.m)(["isTouchScreen"]);
      return Bh ? (0, ph.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, ph.jsx)(vb, {
          wire: bh,
          touch: !0
        })
      }) : (0, ph.jsx)(kb.g, {
        placement: "bottomLeft",
        children: (0, ph.jsx)(vb, {
          wire: bh
        })
      })
    }));

    function vb(hh) {
      let {
        wire: bh,
        touch: Bh = !1
      } = hh;
      const {
        t: xh
      } = (0, Hh.D)(), Vh = bh[11], kh = bh[12], Oh = kh.findIndex((hh => {
        let [, bh] = hh;
        return Vh < bh
      }));
      return (0, ph.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, ph.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, ph.jsx)(Wh.b, {
            name: "crosshairs"
          }), Vh]
        }), kh.map(((hh, bh) => {
          let [vh, Zh, Rh, nh, Th] = hh;
          const Hh = Vh >= Zh,
            th = 0 === bh ? 0 : kh[bh - 1][1],
            fh = Hh ? 1 : bh === Oh ? Math.max(0, (Vh - th) / (Zh - th)) : 0;
          return (0, ph.jsxs)("div", {
            className: oh()("CubeWarfarePerk", {
              Active: Th,
              Reached: Hh,
              Next: bh === Oh
            }),
            children: [(0, ph.jsxs)(Mh.c, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!Hh && (0, ph.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${fh})`
                }
              }), (0, ph.jsx)(Wh.b, {
                name: nh || "lock"
              })]
            }), (0, ph.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, ph.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Rh || xh("cubeWarfareHud:tier", {
                  tier: vh
                })
              }), (0, ph.jsxs)("small", {
                children: [Hh && xh(Th ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Hh && !Bh && xh("cubeWarfareHud:toGo", {
                  count: Zh - Vh
                }), !Hh && Bh && (0, ph.jsxs)(ph.Fragment, {
                  children: [(0, ph.jsx)(Wh.b, {
                    name: "crosshairs"
                  }), " ", Zh]
                })]
              })]
            })]
          }, vh)
        }))]
      })
    }
    var Zb = Bh(66137);
    const Rb = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function nb(hh) {
      let {
        store: bh
      } = hh;
      const Bh = Hb((0, Lh.e)(bh, "kill"), 2500),
        xh = (0, fh.o)();
      return Bh ? (0, ph.jsx)(Wb, {
        victimName: xh(Bh.wire[2]),
        headshot: Bh.wire[4],
        killsThisLife: Bh.wire[5],
        gold: Bh.wire[6]
      }, Bh.seq) : null
    }

    function ob(hh) {
      let {
        store: bh
      } = hh;
      const Bh = Hb((0, Lh.e)(bh, "tier"), 3500);
      return Bh ? (0, ph.jsx)(Tb, {
        tier: Bh.wire[1],
        perk: Bh.wire[2],
        icon: Bh.wire[3]
      }, Bh.seq) : null
    }

    function Wb(hh) {
      let {
        victimName: bh,
        headshot: Bh,
        killsThisLife: xh,
        gold: Vh
      } = hh;
      const {
        t: kh
      } = (0, Hh.D)(), Oh = Rb[Math.min(xh, Rb.length - 1)];
      return (0, ph.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Oh && (0, ph.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: kh(Oh)
        }), (0, ph.jsxs)(Mh.c, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, ph.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: kh("cubeWarfareHud:eliminated")
          }), (0, ph.jsx)("span", {
            className: "CubeWarfareKillName",
            children: bh
          })]
        }), (0, ph.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Vh > 0 && (0, ph.jsxs)(Mh.c, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Vh}`, (0, ph.jsx)(Wh.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Bh && (0, ph.jsxs)(Mh.c, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, ph.jsx)(Wh.b, {
              name: "crosshairs"
            }), kh("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Tb(hh) {
      let {
        tier: bh,
        perk: Bh,
        icon: xh
      } = hh;
      const {
        t: Vh
      } = (0, Hh.D)();
      return (0, ph.jsxs)(Mh.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, ph.jsx)(Mh.c, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, ph.jsx)(Wh.b, {
            name: xh || "crosshairs"
          })
        }), (0, ph.jsxs)("div", {
          children: [(0, ph.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Vh("cubeWarfareHud:tierReached", {
              tier: bh
            })
          }), (0, ph.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Bh ? Vh("cubeWarfareHud:perkActive", {
              perk: Bh
            }) : Vh("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Hb(hh, bh) {
      return (0, Zb.e)(hh ? hh.at + bh : 0), hh && performance.now() - hh.at < bh ? hh : null
    }

    function tb() {
      var hh, bh;
      const Bh = null === (hh = (0, eh.h)("currencyAmounts")) || void 0 === hh || null === (bh = hh.gold) || void 0 === bh ? void 0 : bh.amount,
        [Vh, kh] = (0, xh.useState)(0),
        Oh = (0, xh.useRef)(Bh);
      return (0, xh.useEffect)((() => {
        void 0 !== Bh && void 0 !== Oh.current && Bh > Oh.current && kh((hh => hh + 1)), Oh.current = Bh
      }), [Bh]), void 0 === Bh ? null : (0, ph.jsx)(kb.g, {
        placement: "statBars",
        children: (0, ph.jsxs)(Mh.c, {
          level: 3,
          surface: "hud",
          className: oh()("CubeWarfareWallet SmallTextBold", {
            Bump: Vh > 0
          }),
          children: [(0, ph.jsx)(Wh.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Bh]
        }, Vh)
      })
    }

    function fb(hh) {
      let {
        endsAt: bh
      } = hh;
      return 0 === bh ? null : (0, ph.jsx)(Kb, {
        endsAt: bh
      }, bh)
    }

    function Xb(hh) {
      let {
        endsAt: bh
      } = hh;
      return (0, Zb.e)(bh), bh <= performance.now() ? null : (0, ph.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Kb(hh) {
      let {
        endsAt: bh
      } = hh;
      const {
        t: Bh
      } = (0, Hh.D)(), [Vh] = (0, xh.useState)((() => Math.max(0, bh - performance.now())));
      return (0, Zb.e)(bh), bh <= performance.now() ? null : (0, ph.jsxs)(Mh.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, ph.jsx)(Wh.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, ph.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Bh("cubeWarfareHud:spawnProtected"), (0, ph.jsx)("small", {
            children: Bh("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, ph.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Vh}ms`
          }
        })]
      })
    }
    var mb = Bh(66132),
      wb = Bh(2607);
    const lb = hh => {
      var bh;
      const Bh = null === (bh = hh.attributes.customAttributes) || void 0 === bh ? void 0 : bh.shotsLeft;
      return "number" === typeof Bh && hh.clipSize ? (0, ph.jsx)(Cb, {
        item: hh,
        shotsLeft: Bh,
        clipSize: hh.clipSize
      }) : null
    };

    function Cb(hh) {
      let {
        item: bh,
        shotsLeft: Bh,
        clipSize: Vh
      } = hh;
      const {
        t: kh
      } = (0, Hh.D)(), Oh = function(hh, bh, Bh) {
        const [Vh, kh] = (0, xh.useState)(null), Oh = (0, xh.useRef)(hh), vh = (0, xh.useRef)(0);
        return (0, jh.h)("middleScreenBarInitiate", (hh => {
          let {
            duration: Bh
          } = hh;
          Bh >= 400 && Oh.current < bh && kh({
            key: ++vh.current,
            ms: Bh
          })
        })), (0, jh.h)("middleScreenBarRemove", (() => {
          kh(null)
        })), (0, xh.useEffect)((() => {
          const bh = hh > Oh.current;
          Oh.current = hh, bh && kh(null)
        }), [hh]), (0, xh.useEffect)((() => {
          kh(null)
        }), [Bh]), (0, xh.useEffect)((() => {
          if (!Vh) return;
          const hh = window.setTimeout((() => {
            kh(null)
          }), Vh.ms);
          return () => {
            window.clearTimeout(hh)
          }
        }), [Vh]), Vh
      }(Bh, Vh, bh.instance), vh = Bh <= Math.ceil(.25 * Vh);
      return (0, ph.jsx)(kb.g, {
        placement: "statBars",
        children: (0, ph.jsxs)(Mh.c, {
          level: 3,
          surface: "hud",
          className: oh()("CubeWarfareAmmo", {
            Low: vh,
            Reloading: null !== Oh
          }),
          children: [null === Oh && (0, ph.jsxs)(ph.Fragment, {
            children: [(0, ph.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Bh
            }), (0, ph.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Vh}`
            })]
          }), null !== Oh && (0, ph.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [kh("cubeWarfareHud:reloading"), (0, ph.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Oh.ms}ms`
              }
            }, Oh.key)]
          }), (0, ph.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, ph.jsx)(Ah.e, {
              itemName: bh.name,
              amount: 0,
              gunTransform: "none"
            })
          }), vh && null === Oh && (0, ph.jsx)(wb.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function ib(hh) {
      let {
        store: bh
      } = hh;
      const Bh = (0, Lh.e)(bh, "hud"),
        Vh = (0, Lh.e)(bh, "leaderboard"),
        kh = (0, fh.k)();
      ! function(hh) {
        (0, xh.useEffect)((() => {
          const bh = (0, rh.v)({
              headshot: (bh, Bh) => {
                var xh;
                const Vh = performance.now(),
                  kh = hh.get("killfeed").findLast((hh => {
                    let {
                      at: xh,
                      wire: kh
                    } = hh;
                    return kh[0] === bh && kh[1] === Bh && Vh - xh < 3e3
                  }));
                return null !== (xh = null === kh || void 0 === kh ? void 0 : kh.wire[3]) && void 0 !== xh && xh
              },
              streakLabel: hh => `\xd7${hh}`
            }),
            Bh = (0, rh.u)(lb);
          return () => {
            bh(), Bh()
          }
        }), [hh])
      }(bh);
      const Oh = Bh.wire;
      if (!Oh || "match" !== Oh[1] || kh) return null;
      const vh = !Oh[7];
      return (0, ph.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, ph.jsx)(uh, {
          wire: Oh,
          endsAt: Bh.endsAt,
          leaderboard: Vh
        }), vh && (0, ph.jsxs)(ph.Fragment, {
          children: [(0, ph.jsx)(Ob, {
            wire: Oh
          }), (0, ph.jsx)(Yb, {
            store: bh,
            protectionEndsAt: Bh.spawnProtectionEndsAt
          }), (0, ph.jsx)(tb, {}), (0, ph.jsx)(Xb, {
            endsAt: Bh.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Yb(hh) {
      let {
        store: bh,
        protectionEndsAt: Bh
      } = hh;
      const {
        isTouchScreen: xh
      } = (0, Dh.m)(["isTouchScreen"]), Vh = (0, jh.i)("aimingOverlay", "none"), kh = (0, ph.jsx)(fb, {
        endsAt: Bh
      }), Oh = (0, ph.jsx)(ob, {
        store: bh
      }), vh = (0, ph.jsx)(nb, {
        store: bh
      });
      if (!xh) return (0, ph.jsxs)(mb.d, {
        place: "OverHotbar",
        children: [kh, Oh, vh]
      });
      const Zh = "sniper" === Vh;
      return (0, ph.jsxs)(ph.Fragment, {
        children: [(0, ph.jsxs)(mb.d, {
          place: "AboveCrosshair",
          hidden: Zh,
          children: [kh, vh]
        }), (0, ph.jsx)(mb.d, {
          place: "BelowCrosshair",
          hidden: Zh,
          children: Oh
        })]
      })
    }
    var Qb = Bh(66147),
      Lb = Bh(429),
      pb = Bh(1334),
      db = Bh(1924),
      Ib = Bh(66150),
      Jb = Bh(66141);

    function Sb(hh) {
      var bh;
      let {
        store: Bh,
        variation: xh,
        state: Vh
      } = hh;
      const {
        t: kh
      } = (0, Hh.D)(), Oh = (0, Lh.e)(Bh, "death"), vh = (0, Lh.e)(Bh, "leaderboard"), Zh = (0, fh.o)(), Rh = (0, Jb.e)(Oh, Vh.alive), [, nh, oh, Th, th, Xh, wh, lh, Ch] = null !== Rh && void 0 !== Rh ? Rh : [], ih = "player" === nh && "" !== oh, Yh = null === (bh = vh.find((hh => hh[0] === oh))) || void 0 === bh ? void 0 : bh[2];
      return (0, ph.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": ih && Yh ? mh(Yh, xh) : void 0
        },
        children: [(0, ph.jsx)(Ib.b, {
          killerId: ih && null !== oh && void 0 !== oh ? oh : null,
          eyebrow: ih && kh(`${Kh}killedBy`),
          title: ih ? Zh(null !== Th && void 0 !== Th ? Th : "") : kh(ab(nh)),
          detail: th && (0, ph.jsxs)(ph.Fragment, {
            children: [(0, ph.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, ph.jsx)(Ah.e, {
                itemName: th,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, ph.jsx)("span", {
              children: th
            }), Xh && (0, ph.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, ph.jsx)(Wh.b, {
                name: "crosshairs"
              }), " ", kh(`${Kh}headshot`)]
            })]
          }),
          state: Vh
        }), Rh && (0, ph.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, ph.jsx)(fh.i, {
            surface: "card",
            value: String(wh),
            label: kh(`${Kh}killsThisLife`)
          }), (0, ph.jsx)(fh.i, {
            surface: "card",
            icon: (0, ph.jsx)(Wh.b, {
              name: "crosshairs"
            }),
            value: String(lh),
            label: kh(`${Kh}streakPoints`)
          }), (0, ph.jsx)(fh.i, {
            surface: "card",
            icon: (0, ph.jsx)(Wh.b, {
              name: "coins"
            }),
            value: `+${Ch}`,
            label: kh(`${Kh}goldEarned`),
            gold: !0
          })]
        }), (0, ph.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, ph.jsx)(db.c, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              pb.f.openPage(Lb.o.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, ph.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [kh(`${Kh}changeLoadout`), (0, ph.jsx)(wb.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, ph.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Vh.status
          })]
        })]
      })
    }

    function ab(hh) {
      switch (hh) {
        case "self":
          return `${Kh}diedSelf`;
        case "void":
          return `${Kh}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Nb = Bh(2706);
    const gb = [1, 0, 2],
      Fb = [`${Kh}place1`, `${Kh}place2`, `${Kh}place3`],
      sb = [`${Kh}place1Short`, `${Kh}place2Short`, `${Kh}place3Short`],
      qb = {
        streak: `${Kh}reasonTimeUp_streak`,
        diamonds: `${Kh}reasonTimeUp_diamonds`,
        kills: `${Kh}reasonTimeUp_kills`
      },
      zb = {
        streak: null,
        diamonds: `${Kh}reasonTarget_diamonds`,
        kills: `${Kh}reasonTarget_kills`
      };

    function cb(hh) {
      let {
        store: bh
      } = hh;
      const Bh = (0, Lh.e)(bh, "roundEnd"),
        xh = (0, Lh.e)(bh, "hud").wire,
        Vh = (0, Nb.m)("localPlayerAlive"),
        kh = (0, Th.i)(Bh.lobbyAt),
        Oh = (0, fh.k)();
      return "roundEnd" !== Bh.wire[0] || !xh || !Vh || kh <= 0 || Oh ? null : (0, ph.jsx)(Db, {
        wire: Bh.wire,
        hud: xh,
        lobbyAt: Bh.lobbyAt,
        secondsLeft: kh
      }, Bh.lobbyAt)
    }
    const Db = (0, xh.memo)((function(hh) {
      let {
        wire: bh,
        hud: Bh,
        lobbyAt: Vh,
        secondsLeft: kh
      } = hh;
      const {
        t: Oh
      } = (0, Hh.D)(), [vh] = (0, xh.useState)((() => Math.max(0, Vh - performance.now()))), Zh = (0, fh.o)(), [, Rh, nh, Th, , th, Xh, mh, Ch, ih, , Yh, Lh, dh, Ih, Jh, Sh, ah] = bh, [, , Nh, gh, , Fh, sh, qh] = Bh, zh = "tdm" === Nh, ch = hh => hh === sh ? Oh(`${Kh}teamYours`, {
        team: Oh(lh[hh])
      }) : Oh(lh[hh]);
      return (0, ph.jsxs)("div", {
        className: oh()("ShootingResults", "win" === Rh ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${ah}ms`,
          "--lobbyElapsedMs": `${Math.max(0,ah-vh)}ms`
        },
        children: [(0, ph.jsx)(fh.h, {
          children: jb(Oh, bh, zh, qh, Zh)
        }), (0, ph.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [zh && (0, ph.jsxs)(ph.Fragment, {
            children: [(0, ph.jsx)("span", {
              className: "ShootingResultsTeam",
              children: ch("Red")
            }), (0, ph.jsx)("b", {
              style: wh("Red", "tdm"),
              children: mh
            }), (0, ph.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, ph.jsx)("b", {
              style: wh("Blue", "tdm"),
              children: Ch
            }), (0, ph.jsx)("span", {
              className: "ShootingResultsTeam",
              children: ch("Blue")
            })]
          }), !zh && ("win" === Rh || "" !== th) && (0, ph.jsxs)(ph.Fragment, {
            children: [(0, ph.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Rh ? Oh(`${Kh}youWonWith`) : Oh(`${Kh}playerWonWith`, {
                name: Zh(th)
              })
            }), (0, ph.jsx)("b", {
              style: wh(Th, "ffa"),
              children: ih
            })]
          })]
        }), (0, ph.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: eb(Oh, Xh, zh, Qh(gh), Fh)
        }), Yh.length > 0 && (0, ph.jsx)("div", {
          className: "ShootingResultsPodium",
          children: gb.filter((hh => hh < Yh.length)).map((hh => (0, ph.jsx)(Gb, {
            entry: Yh[hh],
            place: hh,
            mvp: Yh[hh][0] === Lh,
            tdm: zh
          }, hh)))
        }), !qh && (0, ph.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, ph.jsx)(fh.i, {
            surface: "hud",
            value: String(dh),
            label: Oh(`${Kh}kills`)
          }), (0, ph.jsx)(fh.i, {
            surface: "hud",
            value: String(Ih),
            label: Oh(`${Kh}deaths`)
          }), (0, ph.jsx)(fh.i, {
            surface: "hud",
            icon: (0, ph.jsx)(Wh.b, {
              name: "crosshairs"
            }),
            value: String(Jh),
            label: Oh(`${Kh}bestStreak`)
          }), (0, ph.jsx)(fh.i, {
            surface: "hud",
            icon: (0, ph.jsx)(Wh.b, {
              name: "coins"
            }),
            value: `+${Sh}`,
            label: Oh(`${Kh}goldEarned`),
            gold: !0
          })]
        }), (0, ph.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, ph.jsx)("span", {
            children: Oh(`${Kh}backToLobby`, {
              seconds: String(kh)
            })
          }), (0, ph.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, ph.jsx)("i", {})
          })]
        })]
      })
    }));

    function jb(hh, bh, Bh, xh, Vh) {
      const [, kh, Oh, vh, , Zh] = bh;
      return xh && Bh ? hh(`${Kh}teamWins`, {
        team: ih(vh) ? hh(lh[vh]) : vh
      }) : xh ? "" === Zh ? hh(`${Kh}matchOver`) : hh(`${Kh}playerWins`, {
        name: Vh(Zh)
      }) : "win" === kh ? hh(`${Kh}victory`) : Bh || 0 === Oh ? hh(`${Kh}defeat`) : Oh <= Fb.length ? hh(Fb[Oh - 1]) : hh(`${Kh}placeNth`, {
        place: String(Oh)
      })
    }

    function eb(hh, bh, Bh, xh, Vh) {
      switch (bh) {
        case "timeUp":
          return hh(qb[xh]);
        case "target": {
          const bh = zb[xh];
          return bh && Vh > 0 ? hh(bh, {
            target: String(Vh)
          }) : hh(`${Kh}reasonTarget`)
        }
        case "lastTeam":
          return hh(Bh ? `${Kh}reasonLastTeam` : `${Kh}reasonLastPlayer`)
      }
    }

    function Gb(hh) {
      let {
        entry: bh,
        place: Bh,
        mvp: xh,
        tdm: Vh
      } = hh;
      const {
        t: kh
      } = (0, Hh.D)(), Oh = (0, fh.o)(), [vh, Zh, Rh, nh, Th] = bh, th = (0, fh.j)();
      return (0, ph.jsxs)(Mh.c, {
        level: 3,
        surface: "page",
        className: oh()("ShootingPodiumCard", `Place${Bh+1}`, {
          Mvp: xh,
          Mine: vh === th,
          Team: Vh
        }),
        style: Vh ? wh(Rh, "tdm") : void 0,
        children: [xh && (0, ph.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, ph.jsx)(Wh.b, {
            name: "crown"
          })
        }), (0, ph.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, ph.jsx)(fh.e, {
            playerId: vh
          })
        }), (0, ph.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [kh(sb[Bh]), xh && ` \xb7 ${kh(`${Kh}mvp`)}`]
        }), (0, ph.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Oh(Zh)
        }), (0, ph.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: kh(`${Kh}podiumStats`, {
            kills: String(nh),
            score: String(Th)
          })
        })]
      })
    }

    function yb(hh) {
      var bh, Bh;
      let {
        store: Vh,
        variation: kh
      } = hh;
      const vh = "lobby" !== (null !== (bh = null === (Bh = (0, Lh.e)(Vh, "hud").wire) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : "lobby");
      return (0, Qb.b)(vh), (0, xh.useEffect)((() => (0, Oh.R)((hh => (0, ph.jsx)(Sb, {
        store: Vh,
        variation: kh,
        state: hh
      })))), [Vh, kh]), (0, ph.jsx)(cb, {
        store: Vh
      })
    }

    function Pb(hh) {
      return (0, ph.jsxs)(ph.Fragment, {
        children: [(0, ph.jsx)(ib, {
          ...hh
        }), (0, ph.jsx)(yb, {
          ...hh
        }), (0, ph.jsx)(zh, {
          ...hh
        }), (0, ph.jsx)(yh, {
          ...hh
        })]
      })
    }
    const rb = "CubeWarfareUi",
      Ub = "CubeWarfareFfa",
      Ab = function(hh, bh, Bh, kh) {
        let {
          localPlayerId: nh
        } = kh;
        const oh = new gh,
          Wh = "tdm" === Bh ? "tdm" : "ffa";
        let Th = null,
          Hh = null,
          th = null;
        return {
          onCreate: hh => {
            document.body.classList.add(rb), document.body.classList.toggle(Ub, "ffa" === Wh), Hh = new Zh.c(hh, nh), th = (0, Rh.f)(hh), Th = (0, Oh.U)((0, xh.createElement)(xh.Fragment, null, (0, xh.createElement)(vh.b, {
              controller: Hh
            }), (0, xh.createElement)(Pb, {
              store: oh,
              votes: th,
              variation: Wh
            })), {
              content: (0, xh.createElement)(Jh, {
                store: oh,
                variation: Wh
              })
            })
          },
          onClose: () => {
            var hh, bh, Bh;
            document.body.classList.remove(rb, Ub), null === (hh = Th) || void 0 === hh || hh(), Th = null, null === (bh = Hh) || void 0 === bh || bh.dispose(), Hh = null, null === (Bh = th) || void 0 === Bh || Bh.dispose(), th = null
          },
          onAfterRender: (hh, bh) => {
            var Bh;
            null === (Bh = Hh) || void 0 === Bh || Bh.frame(bh.cameraHeading)
          },
          onReceivedMessageFromServer: (hh, bh) => {
            if (oh.QW(hh, bh), hh === Vh) {
              var Bh;
              const hh = oh.get("lobby").wire;
              null === (Bh = th) || void 0 === Bh || Bh.onCards("lobby" === hh[0] ? hh[9] : [])
            }
          }
        }
      }
  },
  66407: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    var xh = Bh(52),
      Vh = Bh(1364);
    const kh = (0, xh.memo)((function(hh) {
      let {
        controller: bh
      } = hh;
      return (0, Vh.jsxs)("div", {
        className: "DamageFeedback",
        ref: bh.bindElement,
        children: [(0, Vh.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Vh.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Vh.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66405: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh
    });
    var xh = Bh(4882),
      Vh = Bh(23);
    const kh = "DamageFeedbackArcsShown",
      Oh = "DamageFeedbackLowShown",
      vh = .45,
      Zh = .2;
    class Rh {
      constructor(hh, bh) {
        let {
          arcs: Bh = !0,
          edgeGlow: xh = !0,
          lowHealthShade: kh = !0,
          enabled: Oh = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = hh, this.localPlayerId = bh, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.LO = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = hh => {
          var bh, Bh;
          this.clearHits(), this.root = hh, this.lowLayer = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.querySelector(".DamageFeedbackLow")) && void 0 !== bh ? bh : null, this.arcLayer = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.querySelector(".DamageFeedbackArcs")) && void 0 !== Bh ? Bh : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Bh,
          edgeGlow: xh,
          lowHealthShade: kh
        }, this.enabled = Oh, this.token = Vh.i.subscribe("damagedByOtherPlayer", (hh => {
          let {
            direction: bh,
            YO: Bh
          } = hh;
          this.onHurt(bh, Bh)
        })), this.syncHealth(), this.showBodyClasses()
      }
      vI(hh) {
        hh !== this.enabled && (this.enabled = hh, this.showBodyClasses(), hh || this.clearHits(), this.showRoot())
      }
      frame(hh) {
        this.syncHealth(), this.cameraHeading = hh;
        for (const bh of this.arcs) this.drawArcAngle(bh)
      }
      dispose() {
        Vh.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(kh, Oh)
      }
      showBodyClasses() {
        document.body.classList.toggle(kh, this.enabled && this.parts.arcs), document.body.classList.toggle(Oh, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var hh;
        const bh = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Bh = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null;
        Bh !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Bh);
        const Vh = (0, xh.f)(bh, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          kh = (0, xh.f)(bh, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Oh = (0, xh.f)(bh, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Vh, this.readHealth) && Object.is(kh, this.readShield) && Object.is(Oh, this.readMaxHealth)) return;
        if (this.readHealth = Vh, this.readShield = kh, this.readMaxHealth = Oh, null === Vh || void 0 === Vh || !Oh) return this.lastHealthPool = null, this.maxHealth = null, this.LO = 1, this.dead = !1, void this.drawLow();
        const vh = Vh + (null !== kh && void 0 !== kh ? kh : 0);
        if (null !== this.lastHealthPool && vh < this.lastHealthPool) {
          const hh = performance.now(),
            bh = (this.lastHealthPool - vh) / Oh;
          this.lastDrop = hh - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + bh,
            at: this.lastDrop.at
          } : {
            frac: bh,
            at: hh
          }
        }
        this.dead = Vh <= 0, this.dead && this.clearHits(), this.lastHealthPool = vh, this.maxHealth = Oh, this.LO = Vh > 0 ? Vh / Oh : 1, this.drawLow()
      }
      onHurt(hh, bh) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Bh = Math.min(1, this.takeDamageFrac(bh) / .3);
        null !== hh && this.parts.arcs && this.showArc(hh, Bh), this.parts.edgeGlow && this.flashEdge(null === hh ? null : hh - this.cameraHeading, .4 + .6 * Bh)
      }
      takeDamageFrac(hh) {
        if (void 0 !== hh && this.maxHealth) return hh / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: bh
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, bh
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const hh = oh((vh - this.LO) / .25),
          bh = oh((Zh - this.LO) / .15000000000000002),
          Bh = this.LO < vh;
        this.lowLayer.classList.toggle("Active", Bh), this.lowLayer.classList.toggle("Critical", this.LO < Zh), this.lowLayer.style.opacity = String(Bh ? .55 + .3 * hh + .15 * bh : 0)
      }
      showArc(hh, bh) {
        var Bh, xh;
        if (!this.arcLayer) return;
        let Vh = this.arcs.find((bh => nh(bh.direction, hh) < .6));
        if (!Vh) {
          const bh = document.createElement("div");
          bh.className = "DamageFeedbackArc", bh.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(bh), Vh = {
            element: bh,
            direction: hh,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Vh)
        }
        Vh.direction = hh, this.drawArcAngle(Vh);
        const kh = Vh.fade ? Number(getComputedStyle(Vh.element).opacity) : 0;
        null === (Bh = Vh.fade) || void 0 === Bh || Bh.cancel(), null === (xh = Vh.pop) || void 0 === xh || xh.cancel(), Vh.element.style.opacity = "1";
        const Oh = Vh.element.animate([{
          opacity: kh
        }, {
          opacity: 1
        }], 144);
        Vh.fade = Oh, Vh.pop = Vh.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * bh
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const vh = Vh;
        Oh.onfinish = () => {
          if (vh.fade !== Oh) return;
          const hh = vh.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          hh.startTime = Oh.startTime, vh.fade = hh, hh.onfinish = () => {
            vh.fade === hh && (vh.element.remove(), Wh(this.arcs, vh))
          }
        }
      }
      drawArcAngle(hh) {
        const bh = hh.direction - this.cameraHeading;
        (null === hh.drawnAngle || Math.abs(bh - hh.drawnAngle) > .005) && (hh.drawnAngle = bh, hh.element.style.rotate = `${bh}rad`)
      }
      flashEdge(hh, bh) {
        var Bh, xh, Vh;
        if (!this.root) return;
        let kh = this.flashes.find((bh => null === bh.angle || null === hh ? bh.angle === hh : nh(bh.angle, hh) < .5));
        if (!kh) {
          const bh = document.createElement("div");
          bh.className = "DamageFeedbackFlash";
          const Bh = bh.appendChild(document.createElement("div"));
          Bh.className = "DamageFeedbackFlashGlow", this.root.insertBefore(bh, this.arcLayer), kh = {
            element: bh,
            glow: Bh,
            angle: hh,
            level: 0,
            animation: null
          }, this.flashes.push(kh)
        }
        const Oh = null === (Bh = kh.animation) || void 0 === Bh || null === (xh = Bh.effect) || void 0 === xh ? void 0 : xh.getComputedTiming().progress,
          vh = null === Oh || void 0 === Oh ? 0 : kh.level * (1 - Oh);
        kh.level = Math.min(1, Math.max(bh, vh + .6 * bh)), kh.angle = hh;
        const {
          x: Zh,
          y: Rh,
          rx: oh,
          ry: Th
        } = function(hh, bh) {
          const Bh = window.innerWidth,
            xh = window.innerHeight;
          if (null === hh) return {
            x: Bh / 2,
            y: xh / 2,
            rx: 0,
            ry: 0
          };
          const Vh = Math.sin(hh),
            kh = -Math.cos(hh),
            Oh = Bh / 2 / Math.max(1e-6, Math.abs(Vh)),
            vh = xh / 2 / Math.max(1e-6, Math.abs(kh)),
            Zh = Math.min(Oh, vh),
            Rh = Math.round(Bh / 2 + Vh * Zh),
            nh = Math.round(xh / 2 + kh * Zh),
            oh = xh / 100 * (.85 + .25 * bh),
            Wh = Oh <= vh,
            Th = Math.round((Wh ? 30 : 74) * oh),
            Hh = Math.round((Wh ? 58 : 26) * oh);
          return {
            x: Rh,
            y: nh,
            rx: Th,
            ry: Hh
          }
        }(hh, kh.level), {
          style: Hh
        } = kh.glow;
        kh.glow.classList.toggle("Everywhere", null === hh), Hh.setProperty("--glowX", `${Zh}px`), Hh.setProperty("--glowY", `${Rh}px`), Hh.setProperty("--glowRx", `${oh}px`), Hh.setProperty("--glowRy", `${Th}px`), kh.element.style.transformOrigin = `${Zh}px ${Rh}px`, null === (Vh = kh.animation) || void 0 === Vh || Vh.cancel();
        const th = kh.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: kh.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * kh.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * kh.level
        });
        kh.animation = th;
        const fh = kh;
        th.onfinish = () => {
          fh.animation === th && (fh.element.remove(), Wh(this.flashes, fh))
        }
      }
      clearHits() {
        for (const xh of this.arcs) {
          var hh, bh;
          null === (hh = xh.fade) || void 0 === hh || hh.cancel(), xh.fade = null, null === (bh = xh.pop) || void 0 === bh || bh.cancel(), xh.element.remove()
        }
        this.arcs.length = 0;
        for (const xh of this.flashes) {
          var Bh;
          null === (Bh = xh.animation) || void 0 === Bh || Bh.cancel(), xh.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function nh(hh, bh) {
      return Math.abs(Math.atan2(Math.sin(hh - bh), Math.cos(hh - bh)))
    }

    function oh(hh) {
      return Math.max(0, Math.min(1, hh))
    }

    function Wh(hh, bh) {
      const Bh = hh.indexOf(bh); - 1 !== Bh && hh.splice(Bh, 1)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);