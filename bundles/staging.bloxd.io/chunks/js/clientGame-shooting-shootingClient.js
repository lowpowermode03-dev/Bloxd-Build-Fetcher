export const id = 31;
export const ids = [31];
export const modules = {
  66664: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => wH
    });
    var dm = Um(50);
    const xm = "shootingLobby",
      Am = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var Dm = Um(5e3),
      Bm = Um(66448),
      Pm = Um(66440),
      Lm = Um(66116),
      Fm = Um(1319),
      hm = Um.n(Fm),
      bm = Um(1844),
      am = Um(43173),
      km = Um(1471),
      Rm = Um(66127),
      lm = Um(66132),
      Im = Um(151);
    const Nm = "shootingOverlays:";

    function sm(mm, Hm) {
      var Um;
      return "tdm" === Hm && Qm(mm) ? Am[mm] : null !== (Um = (0, Im.$)(mm)) && void 0 !== Um ? Um : "#ffffff"
    }

    function pm(mm, Hm) {
      return {
        "--team": sm(mm, Hm)
      }
    }
    const Mm = {
        Red: `${Nm}teamRed`,
        Blue: `${Nm}teamBlue`
      },
      Km = {
        diamonds: `${Nm}mutation_diamonds`,
        explosives: `${Nm}mutation_explosives`,
        gungame: `${Nm}mutation_gungame`
      };

    function Qm(mm) {
      return Object.hasOwn(Am, mm)
    }
    const qm = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function cm(mm) {
      return qm[mm]
    }
    var Xm = Um(66138),
      tm = Um(1361);
    const jm = ["Red", "Blue"],
      Zm = {
        streak: `${Nm}scoreIs_streak`,
        diamonds: `${Nm}scoreIs_diamonds`,
        kills: `${Nm}scoreIs_kills`
      };

    function Cm(mm) {
      var Hm;
      let {
        store: Um,
        variation: dm
      } = mm;
      const {
        t: xm
      } = (0, km.I)(), Am = (0, Xm.g)(Um, "leaderboard"), Dm = (0, Xm.g)(Um, "hud"), [, Bm = "lobby", , Pm = "normal", , , Lm = "", , , Fm = null] = null !== (Hm = Dm.wire) && void 0 !== Hm ? Hm : [], Im = (0, am.k)("match" === Bm ? Dm.endsAt : 0), sm = (0, lm.k)(), pm = "tdm" === dm, Qm = "normal" === Pm ? null : Km[Pm], qm = "Blue" === Lm ? [...jm].reverse() : jm, Cm = mm => "tdm" !== (null === Fm || void 0 === Fm ? void 0 : Fm[0]) ? 0 : "Red" === mm ? Fm[1] : Fm[2];
      return (0, tm.jsxs)(Rm.k, {
        titleId: "shootingBoardTitle",
        title: xm(pm ? `${Nm}teamDeathmatch` : `${Nm}freeForAll`),
        className: hm()({
          ShootingBoardFfa: !pm
        }),
        meta: (0, tm.jsxs)(tm.Fragment, {
          children: [Qm && (0, tm.jsx)("span", {
            children: xm(Qm)
          }), "match" === Bm && (0, tm.jsxs)("span", {
            children: [(0, tm.jsx)(bm.d, {
              name: "stopwatch"
            }), " ", (0, am.e)(Im)]
          })]
        }),
        footer: (0, tm.jsxs)(tm.Fragment, {
          children: [(0, tm.jsx)("span", {
            children: xm(Zm[cm(Pm)])
          }), (0, tm.jsx)("span", {
            children: xm(`${Nm}kdLegend`)
          })]
        }),
        children: [pm && qm.map((mm => (0, tm.jsx)(nm, {
          title: xm(Mm[mm]),
          team: {
            id: mm,
            score: Cm(mm),
            mine: mm === Lm
          },
          rows: Am.filter((Hm => Hm[2] === mm)),
          localId: sm
        }, mm))), !pm && (0, tm.jsx)(nm, {
          title: xm(`${Nm}players`),
          team: null,
          rows: Am,
          localId: sm
        })]
      })
    }

    function nm(mm) {
      let {
        title: Hm,
        team: Um,
        rows: dm,
        localId: xm
      } = mm;
      const {
        t: Am
      } = (0, km.I)(), Dm = (0, lm.p)(), Bm = [{
        key: "name",
        header: (0, tm.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, tm.jsxs)("span", {
            children: [Hm, (null === Um || void 0 === Um ? void 0 : Um.mine) && (0, tm.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Am(`${Nm}you`)]
            })]
          }), Um && (0, tm.jsx)("b", {
            children: Um.score
          })]
        })
      }, {
        key: "kills",
        header: (0, tm.jsx)("abbr", {
          title: Am(`${Nm}kills`),
          children: Am(`${Nm}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, tm.jsx)("abbr", {
          title: Am(`${Nm}deaths`),
          children: Am(`${Nm}deathsShort`)
        })
      }, {
        key: "score",
        header: Am(`${Nm}score`)
      }];
      return (0, tm.jsx)(Rm.g, {
        columns: Bm,
        teamStyle: Um ? pm(Um.id, "tdm") : void 0,
        rows: dm,
        getRowKey: mm => mm[0],
        renderRow: (mm, Hm) => {
          const [dm, Am, Bm, Pm, Lm, Fm, bm] = mm, am = Hm + 1;
          return (0, tm.jsx)(Rm.d, {
            playerId: dm,
            name: Dm(Am),
            mine: dm === xm,
            dead: !bm,
            style: Um ? void 0 : pm(Bm, "ffa"),
            lead: !Um && (0, tm.jsx)("span", {
              className: hm()("ShootingBoardPlace", `Place${am}`),
              children: am
            }),
            values: [Pm, Lm, Fm]
          })
        }
      })
    }
    var om = Um(66143);

    function zm(mm) {
      return `shooting:${mm}`
    }
    class Jm extends Xm.c {
      constructor() {
        super(zm, {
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
      ab(mm, Hm) {
        switch (mm) {
          case "shootingHud":
            return this.receiveHud(Hm), !0;
          case xm: {
            const mm = Hm;
            return this.set("lobby", {
              wire: mm,
              startsAt: "lobby" === mm[0] ? (0, om.d)(mm[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const mm = Hm;
            return this.set("roundEnd", {
              wire: mm,
              lobbyAt: "roundEnd" === mm[0] ? performance.now() + mm[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Hm), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Hm)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Hm), !0;
          default:
            return !1
        }
      }
      receiveHud(mm) {
        var Hm;
        const Um = this.get("hud"),
          dm = (null === (Hm = Um.wire) || void 0 === Hm ? void 0 : Hm[1]) === mm[1];
        Um.wire && !dm && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: mm,
          endsAt: (0, om.d)(mm[4], dm ? Um.endsAt : 0),
          spawnProtectionEndsAt: 0 === mm[13] ? 0 : (0, om.d)(mm[13], Um.spawnProtectionEndsAt)
        })
      }
      receiveEvent(mm) {
        switch (mm[0]) {
          case "kill":
            this.set("kill", this.entry(mm));
            break;
          case "tier":
            this.set("tier", this.entry(mm));
            break;
          case "death":
            this.set("death", this.entry(mm))
        }
      }
    }
    var um = Um(66149),
      Tm = Um(66155),
      em = Um(66176);

    function Sm(mm) {
      var Hm;
      let {
        store: Um,
        votes: dm,
        variation: xm
      } = mm;
      const {
        t: Am
      } = (0, km.I)(), Dm = (0, Xm.g)(Um, "lobby");
      if ("lobby" !== Dm.wire[0]) return null;
      const Bm = Dm.wire;
      return (0, tm.jsx)(um.c, {
        status: (0, tm.jsx)(rm, {
          wire: Bm,
          startsAt: Dm.startsAt,
          variation: xm
        }),
        cards: Bm[9].length > 0 && (0, tm.jsx)(em.c, {
          maps: Bm[9],
          myVoteWeight: null !== (Hm = Bm[10]) && void 0 !== Hm ? Hm : 1,
          mapAdd: Bm[11],
          votes: dm,
          imageDir: "shooting",
          mutationLabel: mm => "normal" === mm ? null : Am(Km[mm])
        })
      })
    }
    const rm = (0, dm.memo)((function(mm) {
      let {
        wire: Hm,
        startsAt: Um,
        variation: dm
      } = mm;
      const {
        t: xm
      } = (0, km.I)(), [, Am, , Dm, Bm, Pm, Lm, Fm, hm] = Hm;
      return (0, tm.jsxs)(Tm.i, {
        waiting: "waiting" === Am,
        startsAt: Um,
        children: ["tdm" === dm && (0, tm.jsxs)(tm.Fragment, {
          children: [(0, tm.jsx)(Tm.c, {
            label: xm(Mm.Blue),
            count: Lm,
            cap: Fm,
            mine: "Blue" === hm,
            style: pm("Blue", "tdm")
          }), (0, tm.jsx)(Tm.l, {
            onPad: "" !== hm
          }), (0, tm.jsx)(Tm.c, {
            label: xm(Mm.Red),
            count: Pm,
            cap: Fm,
            mine: "Red" === hm,
            style: pm("Red", "tdm")
          })]
        }), "ffa" === dm && (0, tm.jsx)(Tm.f, {
          count: Dm,
          max: Bm
        })]
      })
    }));
    var gm = Um(14),
      ym = Um(1934),
      Em = Um(4965);
    const Vm = "CubeWarfareLoneOfferCovered";

    function Wm(mm) {
      var Hm, Um;
      let {
        store: xm,
        votes: Am
      } = mm;
      const Dm = null !== (Hm = null === (Um = (0, Em.n)("customButtons")) || void 0 === Um ? void 0 : Um.some((mm => "findFullerMatch" === mm.id))) && void 0 !== Hm && Hm,
        Bm = (0, ym.h)(Lm.d, Am.getView()),
        {
          isTouchScreen: Pm,
          loadingOverlayVisible: Fm
        } = (0, gm.l)(["isTouchScreen", "loadingOverlayVisible"]),
        hm = (0, dm.useRef)(!1),
        bm = function() {
          const mm = (0, dm.useRef)(-1 / 0),
            Hm = (0, dm.useRef)(-1 / 0);
          return (0, dm.useEffect)((() => {
            const Um = Hm => {
                Hm.target instanceof Element && Hm.target.closest(".MapVoteOverlay") && (mm.current = performance.now())
              },
              dm = () => {
                Hm.current = performance.now()
              };
            return window.addEventListener("pointerdown", Um, {
              capture: !0
            }), window.addEventListener("pointerup", dm, {
              capture: !0
            }), window.addEventListener("pointercancel", dm, {
              capture: !0
            }), () => {
              window.removeEventListener("pointerdown", Um, {
                capture: !0
              }), window.removeEventListener("pointerup", dm, {
                capture: !0
              }), window.removeEventListener("pointercancel", dm, {
                capture: !0
              })
            }
          }), []), (0, dm.useCallback)((() => {
            const Um = performance.now() - mm.current;
            return Um < 1500 || Hm.current < mm.current && Um < 1e4
          }), [])
        }(),
        am = Dm && !Bm.hidden,
        km = (0, Xm.g)(xm, "lobby").wire;
      return Om("CubeWarfareLoneOfferPlace", "lobby" === km[0] && !0 === km[12]), Om("CubeWarfareLoneOffer", Dm), (0, dm.useEffect)((() => {
        hm.current = Dm && Am.getView().hidden
      }), [Dm, Am]), (0, dm.useEffect)((() => {
        if (!am) return;
        const mm = document.body.classList;
        mm.add(Vm);
        const Hm = () => {
          const Hm = function() {
            var mm;
            const Hm = null === (mm = document.querySelector(".MapVoteStrip")) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
            if (!Hm) return !1;
            const Um = [...document.querySelectorAll(".CustomIcon, .CustomIconDescription")].map((mm => mm.getBoundingClientRect())).filter((mm => mm.height > 0));
            if (0 === Um.length) return null;
            return Um.some((mm => Hm.left - 4 < mm.right && mm.left < Hm.right + 4 && Hm.top - 4 < mm.bottom && mm.top < Hm.bottom + 4))
          }();
          if (!0 === Hm && Pm && !hm.current && !bm() && null === document.querySelector(".MapVoteStrip .MapVoteCards[hidden]")) return hm.current = !0, void Am.setHidden(!0);
          mm.toggle(Vm, !1 !== Hm)
        };
        let Um = 0,
          dm = 0;
        const xm = () => {
            Hm(), Um = performance.now() < dm ? requestAnimationFrame(xm) : 0
          },
          Dm = () => {
            dm = performance.now() + 600, 0 === Um && (Um = requestAnimationFrame(xm))
          },
          Bm = () => {
            mm.add(Vm), Dm()
          };
        Dm();
        const Lm = setInterval(Hm, 250);
        return window.addEventListener("resize", Bm), () => {
          clearInterval(Lm), cancelAnimationFrame(Um), window.removeEventListener("resize", Bm), mm.remove(Vm)
        }
      }), [am, Fm, Pm, Am, bm]), null
    }

    function Om(mm, Hm) {
      (0, dm.useLayoutEffect)((() => {
        if (Hm) return document.body.classList.add(mm), () => {
          document.body.classList.remove(mm)
        }
      }), [mm, Hm])
    }
    var fm = Um(43087),
      Gm = Um(7279),
      wm = Um(2888),
      Ym = Um(1544),
      im = Um(66178);
    const mH = (0, dm.memo)((function(mm) {
      let {
        wire: Hm,
        endsAt: Um,
        leaderboard: xm
      } = mm;
      const {
        t: Am
      } = (0, km.I)(), {
        isTouchScreen: Dm
      } = (0, gm.l)(["isTouchScreen"]), [Bm, Pm] = (0, dm.useState)(null), [Lm, Fm] = (0, dm.useState)(null), {
        top: hm
      } = (0, Gm.T)(Lm, Bm, Dm);
      (0, im.b)(Bm, hm);
      const [, , bm, am, , Rm, lm, Im, Nm, sm, pm] = Hm, Mm = Rm > 0 ? Am("cubeWarfareHud:firstTo", {
        target: Rm
      }) : Am("cubeWarfareHud:timeLeft");
      return (0, tm.jsxs)("div", {
        ref: Pm,
        className: "CubeWarfareScoreBarContainer",
        style: null === hm ? void 0 : {
          top: hm
        },
        children: [(0, tm.jsxs)("div", {
          ref: Fm,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === sm[0] && (0, tm.jsx)(dH, {
            myTeam: lm,
            redScore: sm[1],
            blueScore: sm[2],
            leaderboard: xm,
            target: "diamonds" === am ? Rm : 0,
            clock: (0, tm.jsx)(UH, {
              endsAt: Um,
              label: Mm
            })
          }), "ffa" === sm[0] && (0, tm.jsx)(xH, {
            myTeam: lm,
            myScore: Nm,
            myRank: sm[1],
            playerCount: sm[2],
            leader: sm[3],
            second: sm[4],
            spectating: Im,
            target: Rm,
            clock: (0, tm.jsx)(UH, {
              endsAt: Um,
              label: Mm
            })
          })]
        }), null !== pm && (0, tm.jsxs)(HH, {
          children: [(0, tm.jsx)("span", {
            children: Am("cubeWarfareHud:gungameKills", {
              kills: pm[0],
              target: Rm
            })
          }), "" !== pm[2] && (0, tm.jsxs)(tm.Fragment, {
            children: [(0, tm.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, tm.jsx)("span", {
              children: Am("cubeWarfareHud:nextWeapon")
            }), (0, tm.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, tm.jsx)(wm.c, {
                itemName: pm[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === pm && "diamonds" === am && (0, tm.jsxs)(HH, {
          children: [(0, tm.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, tm.jsx)(wm.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, tm.jsx)("span", {
            children: Am("cubeWarfareHud:collectDiamonds")
          })]
        }), null === pm && "diamonds" !== am && "tdm" === bm && !Im && (0, tm.jsxs)(HH, {
          children: [(0, tm.jsx)("span", {
            children: Am("cubeWarfareHud:yourScore")
          }), (0, tm.jsx)("b", {
            children: Nm
          })]
        })]
      })
    }));

    function HH(mm) {
      let {
        children: Hm
      } = mm;
      return (0, tm.jsx)(Ym.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: Hm
      })
    }

    function UH(mm) {
      let {
        endsAt: Hm,
        label: Um
      } = mm;
      const dm = (0, am.k)(Hm);
      return (0, tm.jsxs)(Ym.d, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, tm.jsx)("div", {
          className: hm()("CubeWarfareClockTime", {
            Urgent: dm < 60
          }),
          children: (0, am.e)(dm)
        }), (0, tm.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Um
        })]
      })
    }

    function dH(mm) {
      const {
        t: Hm
      } = (0, km.I)(), Um = Hm => mm.leaderboard.filter((mm => mm[2] === Hm)), dm = {
        team: "Red",
        name: Hm(Mm.Red),
        score: mm.redScore,
        members: Um("Red")
      }, xm = {
        team: "Blue",
        name: Hm(Mm.Blue),
        score: mm.blueScore,
        members: Um("Blue")
      }, [Am, Dm] = "Blue" === mm.myTeam ? [xm, dm] : [dm, xm], Bm = (Um, dm) => (0, tm.jsxs)(Ym.d, {
        level: 3,
        surface: "hud",
        className: hm()("CubeWarfareSide", dm, `Team-${Um.team}`, {
          Mine: Um.team === mm.myTeam
        }),
        style: pm(Um.team, "tdm"),
        children: [Um.team === mm.myTeam && (0, tm.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Hm("shootingOverlays:you")
        }), (0, tm.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Um.members.map((mm => {
            let [Hm, , , , , , Um] = mm;
            return (0, tm.jsx)("span", {
              className: hm()("CubeWarfareHead", {
                Dead: !Um
              }),
              children: (0, tm.jsx)(lm.e, {
                playerId: Hm
              })
            }, Hm)
          }))
        }), (0, tm.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, tm.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, tm.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Um.name
            })
          }), (0, tm.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Um.score
          })]
        }), (0, tm.jsx)(AH, {
          score: Um.score,
          target: mm.target
        })]
      });
      return (0, tm.jsxs)(tm.Fragment, {
        children: [Bm(Am, "Left"), mm.clock, Bm(Dm, "Right")]
      })
    }

    function xH(mm) {
      var Hm;
      const {
        t: Um
      } = (0, km.I)(), dm = (0, lm.p)(), xm = null !== (Hm = mm.second) && void 0 !== Hm ? Hm : mm.spectating || mm.playerCount > 1 ? mm.leader : null;
      return (0, tm.jsxs)(tm.Fragment, {
        children: [!mm.spectating && (0, tm.jsxs)(Ym.d, {
          level: 3,
          surface: "hud",
          className: hm()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Im.$)(mm.myTeam)
          },
          children: [(0, tm.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Um("shootingOverlays:you")
          }), (0, tm.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, tm.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, tm.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Um("cubeWarfareHud:rank", {
                  rank: mm.myRank
                })
              })
            }), (0, tm.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: mm.myScore
            })]
          }), (0, tm.jsx)(AH, {
            score: mm.myScore,
            target: mm.target
          })]
        }), mm.clock, null !== xm && (0, tm.jsxs)(Ym.d, {
          level: 3,
          surface: "hud",
          className: hm()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, tm.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, tm.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, tm.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== mm.second ? Um("cubeWarfareHud:second") : Um("cubeWarfareHud:leader")
              }), (0, tm.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: dm(xm[1])
              })]
            }), (0, tm.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: xm[2]
            })]
          }), (0, tm.jsx)(AH, {
            score: xm[2],
            target: mm.target
          })]
        })]
      })
    }

    function AH(mm) {
      let {
        score: Hm,
        target: Um
      } = mm;
      return (0, tm.jsx)("div", {
        className: hm()("CubeWarfareStrip", {
          Progress: Um > 0
        }),
        children: Um > 0 && (0, tm.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Hm/Um)})`
          }
        })
      })
    }
    var DH = Um(43162);
    const BH = (0, dm.memo)((function(mm) {
      let {
        wire: Hm
      } = mm;
      const {
        isTouchScreen: Um
      } = (0, gm.l)(["isTouchScreen"]);
      return Um ? (0, tm.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, tm.jsx)(PH, {
          wire: Hm,
          touch: !0
        })
      }) : (0, tm.jsx)(DH.c, {
        placement: "bottomLeft",
        children: (0, tm.jsx)(PH, {
          wire: Hm
        })
      })
    }));

    function PH(mm) {
      let {
        wire: Hm,
        touch: Um = !1
      } = mm;
      const {
        t: dm
      } = (0, km.I)(), xm = Hm[11], Am = Hm[12], Dm = Am.findIndex((mm => {
        let [, Hm] = mm;
        return xm < Hm
      }));
      return (0, tm.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, tm.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, tm.jsx)(bm.d, {
            name: "crosshairs"
          }), xm]
        }), Am.map(((mm, Hm) => {
          let [Bm, Pm, Lm, Fm, am] = mm;
          const km = xm >= Pm,
            Rm = 0 === Hm ? 0 : Am[Hm - 1][1],
            lm = km ? 1 : Hm === Dm ? Math.max(0, (xm - Rm) / (Pm - Rm)) : 0;
          return (0, tm.jsxs)("div", {
            className: hm()("CubeWarfarePerk", {
              Active: am,
              Reached: km,
              Next: Hm === Dm
            }),
            children: [(0, tm.jsxs)(Ym.d, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!km && (0, tm.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${lm})`
                }
              }), (0, tm.jsx)(bm.d, {
                name: Fm || "lock"
              })]
            }), (0, tm.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, tm.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Lm || dm("cubeWarfareHud:tier", {
                  tier: Bm
                })
              }), (0, tm.jsxs)("small", {
                children: [km && dm(am ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !km && !Um && dm("cubeWarfareHud:toGo", {
                  count: Pm - xm
                }), !km && Um && (0, tm.jsxs)(tm.Fragment, {
                  children: [(0, tm.jsx)(bm.d, {
                    name: "crosshairs"
                  }), " ", Pm]
                })]
              })]
            })]
          }, Bm)
        }))]
      })
    }
    var LH = Um(66190);
    const FH = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function hH(mm) {
      let {
        store: Hm
      } = mm;
      const Um = RH((0, Xm.g)(Hm, "kill"), 2500),
        dm = (0, lm.p)();
      return Um ? (0, tm.jsx)(aH, {
        victimName: dm(Um.wire[2]),
        headshot: Um.wire[4],
        killsThisLife: Um.wire[5],
        gold: Um.wire[6]
      }, Um.seq) : null
    }

    function bH(mm) {
      let {
        store: Hm
      } = mm;
      const Um = RH((0, Xm.g)(Hm, "tier"), 3500);
      return Um ? (0, tm.jsx)(kH, {
        tier: Um.wire[1],
        perk: Um.wire[2],
        icon: Um.wire[3]
      }, Um.seq) : null
    }

    function aH(mm) {
      let {
        victimName: Hm,
        headshot: Um,
        killsThisLife: dm,
        gold: xm
      } = mm;
      const {
        t: Am
      } = (0, km.I)(), Dm = FH[Math.min(dm, FH.length - 1)];
      return (0, tm.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Dm && (0, tm.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Am(Dm)
        }), (0, tm.jsxs)(Ym.d, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, tm.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Am("cubeWarfareHud:eliminated")
          }), (0, tm.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Hm
          })]
        }), (0, tm.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [xm > 0 && (0, tm.jsxs)(Ym.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${xm}`, (0, tm.jsx)(bm.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Um && (0, tm.jsxs)(Ym.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, tm.jsx)(bm.d, {
              name: "crosshairs"
            }), Am("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function kH(mm) {
      let {
        tier: Hm,
        perk: Um,
        icon: dm
      } = mm;
      const {
        t: xm
      } = (0, km.I)();
      return (0, tm.jsxs)(Ym.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, tm.jsx)(Ym.d, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, tm.jsx)(bm.d, {
            name: dm || "crosshairs"
          })
        }), (0, tm.jsxs)("div", {
          children: [(0, tm.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: xm("cubeWarfareHud:tierReached", {
              tier: Hm
            })
          }), (0, tm.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Um ? xm("cubeWarfareHud:perkActive", {
              perk: Um
            }) : xm("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function RH(mm, Hm) {
      return (0, LH.e)(mm ? mm.at + Hm : 0), mm && performance.now() - mm.at < Hm ? mm : null
    }

    function lH() {
      var mm, Hm;
      const Um = null === (mm = (0, Em.n)("currencyAmounts")) || void 0 === mm || null === (Hm = mm.gold) || void 0 === Hm ? void 0 : Hm.amount,
        [xm, Am] = (0, dm.useState)(0),
        Dm = (0, dm.useRef)(Um);
      return (0, dm.useEffect)((() => {
        void 0 !== Um && void 0 !== Dm.current && Um > Dm.current && Am((mm => mm + 1)), Dm.current = Um
      }), [Um]), void 0 === Um ? null : (0, tm.jsx)(DH.c, {
        placement: "statBars",
        children: (0, tm.jsxs)(Ym.d, {
          level: 3,
          surface: "hud",
          className: hm()("CubeWarfareWallet SmallTextBold", {
            Bump: xm > 0
          }),
          children: [(0, tm.jsx)(bm.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Um]
        }, xm)
      })
    }

    function IH(mm) {
      let {
        endsAt: Hm
      } = mm;
      return 0 === Hm ? null : (0, tm.jsx)(sH, {
        endsAt: Hm
      }, Hm)
    }

    function NH(mm) {
      let {
        endsAt: Hm
      } = mm;
      return (0, LH.e)(Hm), Hm <= performance.now() ? null : (0, tm.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function sH(mm) {
      let {
        endsAt: Hm
      } = mm;
      const {
        t: Um
      } = (0, km.I)(), [xm] = (0, dm.useState)((() => Math.max(0, Hm - performance.now())));
      return (0, LH.e)(Hm), Hm <= performance.now() ? null : (0, tm.jsxs)(Ym.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, tm.jsx)(bm.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, tm.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Um("cubeWarfareHud:spawnProtected"), (0, tm.jsx)("small", {
            children: Um("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, tm.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${xm}ms`
          }
        })]
      })
    }
    var pH = Um(66183),
      MH = Um(2663);
    const KH = mm => {
      var Hm;
      const Um = null === (Hm = mm.attributes.customAttributes) || void 0 === Hm ? void 0 : Hm.shotsLeft;
      return "number" === typeof Um && mm.clipSize ? (0, tm.jsx)(QH, {
        item: mm,
        shotsLeft: Um,
        clipSize: mm.clipSize
      }) : null
    };

    function QH(mm) {
      let {
        item: Hm,
        shotsLeft: Um,
        clipSize: xm
      } = mm;
      const {
        t: Am
      } = (0, km.I)(), Dm = function(mm, Hm, Um) {
        const [xm, Am] = (0, dm.useState)(null), Dm = (0, dm.useRef)(mm), Bm = (0, dm.useRef)(0);
        return (0, ym.e)("middleScreenBarInitiate", (mm => {
          let {
            duration: Um
          } = mm;
          Um >= 400 && Dm.current < Hm && Am({
            key: ++Bm.current,
            ms: Um
          })
        })), (0, ym.e)("middleScreenBarRemove", (() => {
          Am(null)
        })), (0, dm.useEffect)((() => {
          const Hm = mm > Dm.current;
          Dm.current = mm, Hm && Am(null)
        }), [mm]), (0, dm.useEffect)((() => {
          Am(null)
        }), [Um]), (0, dm.useEffect)((() => {
          if (!xm) return;
          const mm = window.setTimeout((() => {
            Am(null)
          }), xm.ms);
          return () => {
            window.clearTimeout(mm)
          }
        }), [xm]), xm
      }(Um, xm, Hm.instance), Bm = Um <= Math.ceil(.25 * xm);
      return (0, tm.jsx)(DH.c, {
        placement: "statBars",
        children: (0, tm.jsxs)(Ym.d, {
          level: 3,
          surface: "hud",
          className: hm()("CubeWarfareAmmo", {
            Low: Bm,
            Reloading: null !== Dm
          }),
          children: [null === Dm && (0, tm.jsxs)(tm.Fragment, {
            children: [(0, tm.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Um
            }), (0, tm.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${xm}`
            })]
          }), null !== Dm && (0, tm.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Am("cubeWarfareHud:reloading"), (0, tm.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Dm.ms}ms`
              }
            }, Dm.key)]
          }), (0, tm.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, tm.jsx)(wm.c, {
              itemName: Hm.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Bm && null === Dm && (0, tm.jsx)(MH.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function qH(mm) {
      let {
        store: Hm
      } = mm;
      const Um = (0, Xm.g)(Hm, "hud"),
        xm = (0, Xm.g)(Hm, "leaderboard"),
        Am = (0, lm.l)();
      ! function(mm) {
        (0, dm.useEffect)((() => {
          const Hm = (0, fm.x)({
              headshot: (Hm, Um) => {
                var dm;
                const xm = performance.now(),
                  Am = mm.get("killfeed").findLast((mm => {
                    let {
                      at: dm,
                      wire: Am
                    } = mm;
                    return Am[0] === Hm && Am[1] === Um && xm - dm < 3e3
                  }));
                return null !== (dm = null === Am || void 0 === Am ? void 0 : Am.wire[3]) && void 0 !== dm && dm
              },
              streakLabel: mm => `\xd7${mm}`
            }),
            Um = (0, fm.u)(KH);
          return () => {
            Hm(), Um()
          }
        }), [mm])
      }(Hm);
      const Dm = Um.wire;
      if (!Dm || "match" !== Dm[1] || Am) return null;
      const Bm = !Dm[7];
      return (0, tm.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, tm.jsx)(mH, {
          wire: Dm,
          endsAt: Um.endsAt,
          leaderboard: xm
        }), Bm && (0, tm.jsxs)(tm.Fragment, {
          children: [(0, tm.jsx)(BH, {
            wire: Dm
          }), (0, tm.jsx)(cH, {
            store: Hm,
            protectionEndsAt: Um.spawnProtectionEndsAt
          }), (0, tm.jsx)(lH, {}), (0, tm.jsx)(NH, {
            endsAt: Um.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function cH(mm) {
      let {
        store: Hm,
        protectionEndsAt: Um
      } = mm;
      const {
        isTouchScreen: dm
      } = (0, gm.l)(["isTouchScreen"]), xm = (0, ym.h)("aimingOverlay", "none"), Am = (0, tm.jsx)(IH, {
        endsAt: Um
      }), Dm = (0, tm.jsx)(bH, {
        store: Hm
      }), Bm = (0, tm.jsx)(hH, {
        store: Hm
      });
      if (!dm) return (0, tm.jsxs)(pH.d, {
        place: "OverHotbar",
        children: [Am, Dm, Bm]
      });
      const Pm = "sniper" === xm;
      return (0, tm.jsxs)(tm.Fragment, {
        children: [(0, tm.jsxs)(pH.d, {
          place: "AboveCrosshair",
          hidden: Pm,
          children: [Am, Bm]
        }), (0, tm.jsx)(pH.d, {
          place: "BelowCrosshair",
          hidden: Pm,
          children: Dm
        })]
      })
    }
    var vH = Um(66201),
      XH = Um(483),
      tH = Um(1321),
      jH = Um(1946),
      ZH = Um(66206),
      CH = Um(66193);

    function nH(mm) {
      var Hm;
      let {
        store: Um,
        variation: dm,
        state: xm
      } = mm;
      const {
        t: Am
      } = (0, km.I)(), Dm = (0, Xm.g)(Um, "death"), Bm = (0, Xm.g)(Um, "leaderboard"), Pm = (0, lm.p)(), Lm = (0, CH.f)(Dm, xm.alive), [, Fm, hm, am, Rm, Im, pm, Mm, Km] = null !== Lm && void 0 !== Lm ? Lm : [], Qm = "player" === Fm && "" !== hm, qm = null === (Hm = Bm.find((mm => mm[0] === hm))) || void 0 === Hm ? void 0 : Hm[2];
      return (0, tm.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": Qm && qm ? sm(qm, dm) : void 0
        },
        children: [(0, tm.jsx)(ZH.d, {
          killerId: Qm && null !== hm && void 0 !== hm ? hm : null,
          eyebrow: Qm && Am(`${Nm}killedBy`),
          title: Qm ? Pm(null !== am && void 0 !== am ? am : "") : Am(oH(Fm)),
          detail: Rm && (0, tm.jsxs)(tm.Fragment, {
            children: [(0, tm.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, tm.jsx)(wm.c, {
                itemName: Rm,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, tm.jsx)("span", {
              children: Rm
            }), Im && (0, tm.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, tm.jsx)(bm.d, {
                name: "crosshairs"
              }), " ", Am(`${Nm}headshot`)]
            })]
          }),
          state: xm
        }), Lm && (0, tm.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, tm.jsx)(lm.j, {
            surface: "card",
            value: String(pm),
            label: Am(`${Nm}killsThisLife`)
          }), (0, tm.jsx)(lm.j, {
            surface: "card",
            icon: (0, tm.jsx)(bm.d, {
              name: "crosshairs"
            }),
            value: String(Mm),
            label: Am(`${Nm}streakPoints`)
          }), (0, tm.jsx)(lm.j, {
            surface: "card",
            icon: (0, tm.jsx)(bm.d, {
              name: "coins"
            }),
            value: `+${Km}`,
            label: Am(`${Nm}goldEarned`),
            gold: !0
          })]
        }), (0, tm.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, tm.jsx)(jH.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              tH.d.openPage(XH.q.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, tm.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Am(`${Nm}changeLoadout`), (0, tm.jsx)(MH.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, tm.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: xm.status
          })]
        })]
      })
    }

    function oH(mm) {
      switch (mm) {
        case "self":
          return `${Nm}diedSelf`;
        case "void":
          return `${Nm}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var zH = Um(2755);
    const JH = [1, 0, 2],
      uH = [`${Nm}place1`, `${Nm}place2`, `${Nm}place3`],
      TH = [`${Nm}place1Short`, `${Nm}place2Short`, `${Nm}place3Short`],
      eH = {
        streak: `${Nm}reasonTimeUp_streak`,
        diamonds: `${Nm}reasonTimeUp_diamonds`,
        kills: `${Nm}reasonTimeUp_kills`
      },
      SH = {
        streak: null,
        diamonds: `${Nm}reasonTarget_diamonds`,
        kills: `${Nm}reasonTarget_kills`
      };

    function rH(mm) {
      let {
        store: Hm
      } = mm;
      const Um = (0, Xm.g)(Hm, "roundEnd"),
        dm = (0, Xm.g)(Hm, "hud").wire,
        xm = (0, zH.h)("localPlayerAlive"),
        Am = (0, am.k)(Um.lobbyAt),
        Dm = (0, lm.l)();
      return "roundEnd" !== Um.wire[0] || !dm || !xm || Am <= 0 || Dm ? null : (0, tm.jsx)(gH, {
        wire: Um.wire,
        hud: dm,
        lobbyAt: Um.lobbyAt,
        secondsLeft: Am
      }, Um.lobbyAt)
    }
    const gH = (0, dm.memo)((function(mm) {
      let {
        wire: Hm,
        hud: Um,
        lobbyAt: xm,
        secondsLeft: Am
      } = mm;
      const {
        t: Dm
      } = (0, km.I)(), [Bm] = (0, dm.useState)((() => Math.max(0, xm - performance.now()))), Pm = (0, lm.p)(), [, Lm, Fm, am, , Rm, Im, sm, Km, Qm, , qm, Xm, jm, Zm, Cm, nm, om] = Hm, [, , zm, Jm, , um, Tm, em] = Um, Sm = "tdm" === zm, rm = mm => mm === Tm ? Dm(`${Nm}teamYours`, {
        team: Dm(Mm[mm])
      }) : Dm(Mm[mm]);
      return (0, tm.jsxs)("div", {
        className: hm()("ShootingResults", "win" === Lm ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${om}ms`,
          "--lobbyElapsedMs": `${Math.max(0,om-Bm)}ms`
        },
        children: [(0, tm.jsx)(lm.h, {
          children: yH(Dm, Hm, Sm, em, Pm)
        }), (0, tm.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Sm && (0, tm.jsxs)(tm.Fragment, {
            children: [(0, tm.jsx)("span", {
              className: "ShootingResultsTeam",
              children: rm("Red")
            }), (0, tm.jsx)("b", {
              style: pm("Red", "tdm"),
              children: sm
            }), (0, tm.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, tm.jsx)("b", {
              style: pm("Blue", "tdm"),
              children: Km
            }), (0, tm.jsx)("span", {
              className: "ShootingResultsTeam",
              children: rm("Blue")
            })]
          }), !Sm && ("win" === Lm || "" !== Rm) && (0, tm.jsxs)(tm.Fragment, {
            children: [(0, tm.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Lm ? Dm(`${Nm}youWonWith`) : Dm(`${Nm}playerWonWith`, {
                name: Pm(Rm)
              })
            }), (0, tm.jsx)("b", {
              style: pm(am, "ffa"),
              children: Qm
            })]
          })]
        }), (0, tm.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: EH(Dm, Im, Sm, cm(Jm), um)
        }), qm.length > 0 && (0, tm.jsx)("div", {
          className: "ShootingResultsPodium",
          children: JH.filter((mm => mm < qm.length)).map((mm => (0, tm.jsx)(VH, {
            entry: qm[mm],
            place: mm,
            mvp: qm[mm][0] === Xm,
            tdm: Sm
          }, mm)))
        }), !em && (0, tm.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, tm.jsx)(lm.j, {
            surface: "hud",
            value: String(jm),
            label: Dm(`${Nm}kills`)
          }), (0, tm.jsx)(lm.j, {
            surface: "hud",
            value: String(Zm),
            label: Dm(`${Nm}deaths`)
          }), (0, tm.jsx)(lm.j, {
            surface: "hud",
            icon: (0, tm.jsx)(bm.d, {
              name: "crosshairs"
            }),
            value: String(Cm),
            label: Dm(`${Nm}bestStreak`)
          }), (0, tm.jsx)(lm.j, {
            surface: "hud",
            icon: (0, tm.jsx)(bm.d, {
              name: "coins"
            }),
            value: `+${nm}`,
            label: Dm(`${Nm}goldEarned`),
            gold: !0
          })]
        }), (0, tm.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, tm.jsx)("span", {
            children: Dm(`${Nm}backToLobby`, {
              seconds: String(Am)
            })
          }), (0, tm.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, tm.jsx)("i", {})
          })]
        })]
      })
    }));

    function yH(mm, Hm, Um, dm, xm) {
      const [, Am, Dm, Bm, , Pm] = Hm;
      return dm && Um ? mm(`${Nm}teamWins`, {
        team: Qm(Bm) ? mm(Mm[Bm]) : Bm
      }) : dm ? "" === Pm ? mm(`${Nm}matchOver`) : mm(`${Nm}playerWins`, {
        name: xm(Pm)
      }) : "win" === Am ? mm(`${Nm}victory`) : Um || 0 === Dm ? mm(`${Nm}defeat`) : Dm <= uH.length ? mm(uH[Dm - 1]) : mm(`${Nm}placeNth`, {
        place: String(Dm)
      })
    }

    function EH(mm, Hm, Um, dm, xm) {
      switch (Hm) {
        case "timeUp":
          return mm(eH[dm]);
        case "target": {
          const Hm = SH[dm];
          return Hm && xm > 0 ? mm(Hm, {
            target: String(xm)
          }) : mm(`${Nm}reasonTarget`)
        }
        case "lastTeam":
          return mm(Um ? `${Nm}reasonLastTeam` : `${Nm}reasonLastPlayer`)
      }
    }

    function VH(mm) {
      let {
        entry: Hm,
        place: Um,
        mvp: dm,
        tdm: xm
      } = mm;
      const {
        t: Am
      } = (0, km.I)(), Dm = (0, lm.p)(), [Bm, Pm, Lm, Fm, am] = Hm, Rm = (0, lm.k)();
      return (0, tm.jsxs)(Ym.d, {
        level: 3,
        surface: "page",
        className: hm()("ShootingPodiumCard", `Place${Um+1}`, {
          Mvp: dm,
          Mine: Bm === Rm,
          Team: xm
        }),
        style: xm ? pm(Lm, "tdm") : void 0,
        children: [dm && (0, tm.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, tm.jsx)(bm.d, {
            name: "crown"
          })
        }), (0, tm.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, tm.jsx)(lm.e, {
            playerId: Bm
          })
        }), (0, tm.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Am(TH[Um]), dm && ` \xb7 ${Am(`${Nm}mvp`)}`]
        }), (0, tm.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Dm(Pm)
        }), (0, tm.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Am(`${Nm}podiumStats`, {
            kills: String(Fm),
            score: String(am)
          })
        })]
      })
    }

    function WH(mm) {
      var Hm, Um;
      let {
        store: xm,
        variation: Am
      } = mm;
      const Bm = "lobby" !== (null !== (Hm = null === (Um = (0, Xm.g)(xm, "hud").wire) || void 0 === Um ? void 0 : Um[1]) && void 0 !== Hm ? Hm : "lobby");
      return (0, vH.b)(Bm), (0, dm.useEffect)((() => (0, Dm.Q)((mm => (0, tm.jsx)(nH, {
        store: xm,
        variation: Am,
        state: mm
      })))), [xm, Am]), (0, tm.jsx)(rH, {
        store: xm
      })
    }

    function OH(mm) {
      return (0, tm.jsxs)(tm.Fragment, {
        children: [(0, tm.jsx)(qH, {
          ...mm
        }), (0, tm.jsx)(WH, {
          ...mm
        }), (0, tm.jsx)(Sm, {
          ...mm
        }), (0, tm.jsx)(Wm, {
          ...mm
        })]
      })
    }
    const fH = "CubeWarfareUi",
      GH = "CubeWarfareFfa",
      wH = function(mm, Hm, Um, Am) {
        let {
          localPlayerId: Fm
        } = Am;
        const hm = new Jm,
          bm = "tdm" === Um ? "tdm" : "ffa";
        let am = null,
          km = null,
          Rm = null;
        return {
          onCreate: mm => {
            document.body.classList.add(fH), document.body.classList.toggle(GH, "ffa" === bm), km = new Pm.e(mm, Fm), Rm = (0, Lm.g)(mm), am = (0, Dm.R)((0, dm.createElement)(dm.Fragment, null, (0, dm.createElement)(Bm.c, {
              controller: km
            }), (0, dm.createElement)(OH, {
              store: hm,
              votes: Rm,
              variation: bm
            })), {
              content: (0, dm.createElement)(Cm, {
                store: hm,
                variation: bm
              })
            })
          },
          onClose: () => {
            var mm, Hm, Um;
            document.body.classList.remove(fH, GH), null === (mm = am) || void 0 === mm || mm(), am = null, null === (Hm = km) || void 0 === Hm || Hm.dispose(), km = null, null === (Um = Rm) || void 0 === Um || Um.dispose(), Rm = null
          },
          onAfterRender: (mm, Hm) => {
            var Um;
            null === (Um = km) || void 0 === Um || Um.frame(Hm.cameraHeading)
          },
          onReceivedMessageFromServer: (mm, Hm) => {
            if (hm.ab(mm, Hm), mm === xm) {
              var Um;
              const mm = hm.get("lobby").wire;
              null === (Um = Rm) || void 0 === Um || Um.onCards("lobby" === mm[0] ? mm[9] : [])
            }
          }
        }
      }
  },
  66448: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am
    });
    var dm = Um(50),
      xm = Um(1361);
    const Am = (0, dm.memo)((function(mm) {
      let {
        controller: Hm
      } = mm;
      return (0, xm.jsxs)("div", {
        className: "DamageFeedback",
        ref: Hm.bindElement,
        children: [(0, xm.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, xm.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, xm.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66440: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm
    });
    var dm = Um(4980),
      xm = Um(17);
    const Am = "DamageFeedbackArcsShown",
      Dm = "DamageFeedbackLowShown",
      Bm = .45,
      Pm = .2;
    class Lm {
      constructor(mm, Hm) {
        let {
          arcs: Um = !0,
          edgeGlow: dm = !0,
          lowHealthShade: Am = !0,
          enabled: Dm = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = mm, this.localPlayerId = Hm, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.jD = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = mm => {
          var Hm, Um;
          this.clearHits(), this.root = mm, this.lowLayer = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".DamageFeedbackLow")) && void 0 !== Hm ? Hm : null, this.arcLayer = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.querySelector(".DamageFeedbackArcs")) && void 0 !== Um ? Um : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Um,
          edgeGlow: dm,
          lowHealthShade: Am
        }, this.enabled = Dm, this.token = xm.l.subscribe("damagedByOtherPlayer", (mm => {
          let {
            direction: Hm,
            XD: Um
          } = mm;
          this.onHurt(Hm, Um)
        })), this.syncHealth(), this.showBodyClasses()
      }
      Mq(mm) {
        mm !== this.enabled && (this.enabled = mm, this.showBodyClasses(), mm || this.clearHits(), this.showRoot())
      }
      frame(mm) {
        this.syncHealth(), this.cameraHeading = mm;
        for (const Hm of this.arcs) this.drawArcAngle(Hm)
      }
      dispose() {
        xm.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Am, Dm)
      }
      showBodyClasses() {
        document.body.classList.toggle(Am, this.enabled && this.parts.arcs), document.body.classList.toggle(Dm, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var mm;
        const Hm = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Um = null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.watchingId) && void 0 !== mm ? mm : null;
        Um !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Um);
        const xm = (0, dm.d)(Hm, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Am = (0, dm.d)(Hm, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Dm = (0, dm.d)(Hm, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(xm, this.readHealth) && Object.is(Am, this.readShield) && Object.is(Dm, this.readMaxHealth)) return;
        if (this.readHealth = xm, this.readShield = Am, this.readMaxHealth = Dm, null === xm || void 0 === xm || !Dm) return this.lastHealthPool = null, this.maxHealth = null, this.jD = 1, this.dead = !1, void this.drawLow();
        const Bm = xm + (null !== Am && void 0 !== Am ? Am : 0);
        if (null !== this.lastHealthPool && Bm < this.lastHealthPool) {
          const mm = performance.now(),
            Hm = (this.lastHealthPool - Bm) / Dm;
          this.lastDrop = mm - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Hm,
            at: this.lastDrop.at
          } : {
            frac: Hm,
            at: mm
          }
        }
        this.dead = xm <= 0, this.dead && this.clearHits(), this.lastHealthPool = Bm, this.maxHealth = Dm, this.jD = xm > 0 ? xm / Dm : 1, this.drawLow()
      }
      onHurt(mm, Hm) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Um = Math.min(1, this.takeDamageFrac(Hm) / .3);
        null !== mm && this.parts.arcs && this.showArc(mm, Um), this.parts.edgeGlow && this.flashEdge(null === mm ? null : mm - this.cameraHeading, .4 + .6 * Um)
      }
      takeDamageFrac(mm) {
        if (void 0 !== mm && this.maxHealth) return mm / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Hm
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Hm
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const mm = hm((Bm - this.jD) / .25),
          Hm = hm((Pm - this.jD) / .15000000000000002),
          Um = this.jD < Bm;
        this.lowLayer.classList.toggle("Active", Um), this.lowLayer.classList.toggle("Critical", this.jD < Pm), this.lowLayer.style.opacity = String(Um ? .55 + .3 * mm + .15 * Hm : 0)
      }
      showArc(mm, Hm) {
        var Um, dm;
        if (!this.arcLayer) return;
        let xm = this.arcs.find((Hm => Fm(Hm.direction, mm) < .6));
        if (!xm) {
          const Hm = document.createElement("div");
          Hm.className = "DamageFeedbackArc", Hm.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Hm), xm = {
            element: Hm,
            direction: mm,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(xm)
        }
        xm.direction = mm, this.drawArcAngle(xm);
        const Am = xm.fade ? Number(getComputedStyle(xm.element).opacity) : 0;
        null === (Um = xm.fade) || void 0 === Um || Um.cancel(), null === (dm = xm.pop) || void 0 === dm || dm.cancel(), xm.element.style.opacity = "1";
        const Dm = xm.element.animate([{
          opacity: Am
        }, {
          opacity: 1
        }], 144);
        xm.fade = Dm, xm.pop = xm.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Hm
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Bm = xm;
        Dm.onfinish = () => {
          if (Bm.fade !== Dm) return;
          const mm = Bm.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          mm.startTime = Dm.startTime, Bm.fade = mm, mm.onfinish = () => {
            Bm.fade === mm && (Bm.element.remove(), bm(this.arcs, Bm))
          }
        }
      }
      drawArcAngle(mm) {
        const Hm = mm.direction - this.cameraHeading;
        (null === mm.drawnAngle || Math.abs(Hm - mm.drawnAngle) > .005) && (mm.drawnAngle = Hm, mm.element.style.rotate = `${Hm}rad`)
      }
      flashEdge(mm, Hm) {
        var Um, dm, xm;
        if (!this.root) return;
        let Am = this.flashes.find((Hm => null === Hm.angle || null === mm ? Hm.angle === mm : Fm(Hm.angle, mm) < .5));
        if (!Am) {
          const Hm = document.createElement("div");
          Hm.className = "DamageFeedbackFlash";
          const Um = Hm.appendChild(document.createElement("div"));
          Um.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Hm, this.arcLayer), Am = {
            element: Hm,
            glow: Um,
            angle: mm,
            level: 0,
            animation: null
          }, this.flashes.push(Am)
        }
        const Dm = null === (Um = Am.animation) || void 0 === Um || null === (dm = Um.effect) || void 0 === dm ? void 0 : dm.getComputedTiming().progress,
          Bm = null === Dm || void 0 === Dm ? 0 : Am.level * (1 - Dm);
        Am.level = Math.min(1, Math.max(Hm, Bm + .6 * Hm)), Am.angle = mm;
        const {
          x: Pm,
          y: Lm,
          rx: hm,
          ry: am
        } = function(mm, Hm) {
          const Um = window.innerWidth,
            dm = window.innerHeight;
          if (null === mm) return {
            x: Um / 2,
            y: dm / 2,
            rx: 0,
            ry: 0
          };
          const xm = Math.sin(mm),
            Am = -Math.cos(mm),
            Dm = Um / 2 / Math.max(1e-6, Math.abs(xm)),
            Bm = dm / 2 / Math.max(1e-6, Math.abs(Am)),
            Pm = Math.min(Dm, Bm),
            Lm = Math.round(Um / 2 + xm * Pm),
            Fm = Math.round(dm / 2 + Am * Pm),
            hm = dm / 100 * (.85 + .25 * Hm),
            bm = Dm <= Bm,
            am = Math.round((bm ? 30 : 74) * hm),
            km = Math.round((bm ? 58 : 26) * hm);
          return {
            x: Lm,
            y: Fm,
            rx: am,
            ry: km
          }
        }(mm, Am.level), {
          style: km
        } = Am.glow;
        Am.glow.classList.toggle("Everywhere", null === mm), km.setProperty("--glowX", `${Pm}px`), km.setProperty("--glowY", `${Lm}px`), km.setProperty("--glowRx", `${hm}px`), km.setProperty("--glowRy", `${am}px`), Am.element.style.transformOrigin = `${Pm}px ${Lm}px`, null === (xm = Am.animation) || void 0 === xm || xm.cancel();
        const Rm = Am.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Am.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Am.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Am.level
        });
        Am.animation = Rm;
        const lm = Am;
        Rm.onfinish = () => {
          lm.animation === Rm && (lm.element.remove(), bm(this.flashes, lm))
        }
      }
      clearHits() {
        for (const dm of this.arcs) {
          var mm, Hm;
          null === (mm = dm.fade) || void 0 === mm || mm.cancel(), dm.fade = null, null === (Hm = dm.pop) || void 0 === Hm || Hm.cancel(), dm.element.remove()
        }
        this.arcs.length = 0;
        for (const dm of this.flashes) {
          var Um;
          null === (Um = dm.animation) || void 0 === Um || Um.cancel(), dm.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Fm(mm, Hm) {
      return Math.abs(Math.atan2(Math.sin(mm - Hm), Math.cos(mm - Hm)))
    }

    function hm(mm) {
      return Math.max(0, Math.min(1, mm))
    }

    function bm(mm, Hm) {
      const Um = mm.indexOf(Hm); - 1 !== Um && mm.splice(Um, 1)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);