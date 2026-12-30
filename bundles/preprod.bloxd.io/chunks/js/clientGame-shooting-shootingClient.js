export const id = 31;
export const ids = [31];
export const modules = {
  66411: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Cx
    });
    var am = Qm(54);
    const Xm = "shootingLobby",
      Om = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var nm = Qm(5094),
      gm = Qm(66191),
      Ym = Qm(66188),
      cm = Qm(65836),
      Km = Qm(1349),
      ym = Qm.n(Km),
      em = Qm(1835),
      Fm = Qm(42781),
      bm = Qm(1469),
      Vm = Qm(65849),
      Dm = Qm(65855),
      um = Qm(135);
    const Pm = "shootingOverlays:";

    function tm(mm, xm) {
      var Qm;
      return "tdm" === xm && km(mm) ? Om[mm] : null !== (Qm = (0, um.Z)(mm)) && void 0 !== Qm ? Qm : "#ffffff"
    }

    function Jm(mm, xm) {
      return {
        "--team": tm(mm, xm)
      }
    }
    const Am = {
        Red: `${Pm}teamRed`,
        Blue: `${Pm}teamBlue`
      },
      Zm = {
        diamonds: `${Pm}mutation_diamonds`,
        explosives: `${Pm}mutation_explosives`,
        gungame: `${Pm}mutation_gungame`
      };

    function km(mm) {
      return Object.hasOwn(Om, mm)
    }
    const om = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Sm(mm) {
      return om[mm]
    }
    var Tm = Qm(65858),
      rm = Qm(1375);
    const dm = ["Red", "Blue"],
      sm = {
        streak: `${Pm}scoreIs_streak`,
        diamonds: `${Pm}scoreIs_diamonds`,
        kills: `${Pm}scoreIs_kills`
      };

    function Gm(mm) {
      var xm;
      let {
        store: Qm,
        variation: am
      } = mm;
      const {
        t: Xm
      } = (0, bm.A)(), Om = (0, Tm.f)(Qm, "leaderboard"), nm = (0, Tm.f)(Qm, "hud"), [, gm = "lobby", , Ym = "normal", , , cm = "", , , Km = null] = null !== (xm = nm.wire) && void 0 !== xm ? xm : [], um = (0, Fm.e)("match" === gm ? nm.endsAt : 0), tm = (0, Dm.i)(), Jm = "tdm" === am, km = "normal" === Ym ? null : Zm[Ym], om = "Blue" === cm ? [...dm].reverse() : dm, Gm = mm => "tdm" !== (null === Km || void 0 === Km ? void 0 : Km[0]) ? 0 : "Red" === mm ? Km[1] : Km[2];
      return (0, rm.jsxs)(Vm.h, {
        titleId: "shootingBoardTitle",
        title: Xm(Jm ? `${Pm}teamDeathmatch` : `${Pm}freeForAll`),
        className: ym()({
          ShootingBoardFfa: !Jm
        }),
        meta: (0, rm.jsxs)(rm.Fragment, {
          children: [km && (0, rm.jsx)("span", {
            children: Xm(km)
          }), "match" === gm && (0, rm.jsxs)("span", {
            children: [(0, rm.jsx)(em.d, {
              name: "stopwatch"
            }), " ", (0, Fm.b)(um)]
          })]
        }),
        footer: (0, rm.jsxs)(rm.Fragment, {
          children: [(0, rm.jsx)("span", {
            children: Xm(sm[Sm(Ym)])
          }), (0, rm.jsx)("span", {
            children: Xm(`${Pm}kdLegend`)
          })]
        }),
        children: [Jm && om.map((mm => (0, rm.jsx)(fm, {
          title: Xm(Am[mm]),
          team: {
            id: mm,
            score: Gm(mm),
            mine: mm === cm
          },
          rows: Om.filter((xm => xm[2] === mm)),
          localId: tm
        }, mm))), !Jm && (0, rm.jsx)(fm, {
          title: Xm(`${Pm}players`),
          team: null,
          rows: Om,
          localId: tm
        })]
      })
    }

    function fm(mm) {
      let {
        title: xm,
        team: Qm,
        rows: am,
        localId: Xm
      } = mm;
      const {
        t: Om
      } = (0, bm.A)(), nm = (0, Dm.q)(), gm = [{
        key: "name",
        header: (0, rm.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, rm.jsxs)("span", {
            children: [xm, (null === Qm || void 0 === Qm ? void 0 : Qm.mine) && (0, rm.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Om(`${Pm}you`)]
            })]
          }), Qm && (0, rm.jsx)("b", {
            children: Qm.score
          })]
        })
      }, {
        key: "kills",
        header: (0, rm.jsx)("abbr", {
          title: Om(`${Pm}kills`),
          children: Om(`${Pm}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, rm.jsx)("abbr", {
          title: Om(`${Pm}deaths`),
          children: Om(`${Pm}deathsShort`)
        })
      }, {
        key: "score",
        header: Om(`${Pm}score`)
      }];
      return (0, rm.jsx)(Vm.g, {
        columns: gm,
        teamStyle: Qm ? Jm(Qm.id, "tdm") : void 0,
        rows: am,
        getRowKey: mm => mm[0],
        renderRow: (mm, xm) => {
          const [am, Om, gm, Ym, cm, Km, em] = mm, Fm = xm + 1;
          return (0, rm.jsx)(Vm.c, {
            playerId: am,
            name: nm(Om),
            mine: am === Xm,
            dead: !em,
            style: Qm ? void 0 : Jm(gm, "ffa"),
            lead: !Qm && (0, rm.jsx)("span", {
              className: ym()("ShootingBoardPlace", `Place${Fm}`),
              children: Fm
            }),
            values: [Ym, cm, Km]
          })
        }
      })
    }
    var hm = Qm(65866);

    function Um(mm) {
      return `shooting:${mm}`
    }
    class Nm extends Tm.e {
      constructor() {
        super(Um, {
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
      Dy(mm, xm) {
        switch (mm) {
          case "shootingHud":
            return this.receiveHud(xm), !0;
          case Xm: {
            const mm = xm;
            return this.set("lobby", {
              wire: mm,
              startsAt: "lobby" === mm[0] ? (0, hm.e)(mm[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const mm = xm;
            return this.set("roundEnd", {
              wire: mm,
              lobbyAt: "roundEnd" === mm[0] ? performance.now() + mm[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", xm), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(xm)]), !0;
          case "shootingEvent":
            return this.receiveEvent(xm), !0;
          default:
            return !1
        }
      }
      receiveHud(mm) {
        var xm;
        const Qm = this.get("hud"),
          am = (null === (xm = Qm.wire) || void 0 === xm ? void 0 : xm[1]) === mm[1];
        Qm.wire && !am && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: mm,
          endsAt: (0, hm.e)(mm[4], am ? Qm.endsAt : 0),
          spawnProtectionEndsAt: 0 === mm[13] ? 0 : (0, hm.e)(mm[13], Qm.spawnProtectionEndsAt)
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
    var wm = Qm(65873),
      Im = Qm(65875),
      Em = Qm(65892);

    function Bm(mm) {
      var xm;
      let {
        store: Qm,
        votes: am,
        variation: Xm
      } = mm;
      const {
        t: Om
      } = (0, bm.A)(), nm = (0, Tm.f)(Qm, "lobby");
      if ("lobby" !== nm.wire[0]) return null;
      const gm = nm.wire;
      return (0, rm.jsx)(wm.b, {
        status: (0, rm.jsx)(pm, {
          wire: gm,
          startsAt: nm.startsAt,
          variation: Xm
        }),
        cards: gm[9].length > 0 && (0, rm.jsx)(Em.b, {
          maps: gm[9],
          myVoteWeight: null !== (xm = gm[10]) && void 0 !== xm ? xm : 1,
          mapAdd: gm[11],
          votes: am,
          imageDir: "shooting",
          mutationLabel: mm => "normal" === mm ? null : Om(Zm[mm])
        })
      })
    }
    const pm = (0, am.memo)((function(mm) {
      let {
        wire: xm,
        startsAt: Qm,
        variation: am
      } = mm;
      const {
        t: Xm
      } = (0, bm.A)(), [, Om, , nm, gm, Ym, cm, Km, ym] = xm;
      return (0, rm.jsxs)(Im.e, {
        waiting: "waiting" === Om,
        startsAt: Qm,
        children: ["tdm" === am && (0, rm.jsxs)(rm.Fragment, {
          children: [(0, rm.jsx)(Im.b, {
            label: Xm(Am.Blue),
            count: cm,
            cap: Km,
            mine: "Blue" === ym,
            style: Jm("Blue", "tdm")
          }), (0, rm.jsx)(Im.g, {
            onPad: "" !== ym
          }), (0, rm.jsx)(Im.b, {
            label: Xm(Am.Red),
            count: Ym,
            cap: Km,
            mine: "Red" === ym,
            style: Jm("Red", "tdm")
          })]
        }), "ffa" === am && (0, rm.jsx)(Im.c, {
          count: nm,
          max: gm
        })]
      })
    }));
    var lm = Qm(16),
      Mm = Qm(1920),
      im = Qm(5067);
    const Wm = "CubeWarfareLoneOfferCovered";

    function jm(mm) {
      var xm, Qm;
      let {
        store: Xm,
        votes: Om
      } = mm;
      const nm = null !== (xm = null === (Qm = (0, im.j)("customButtons")) || void 0 === Qm ? void 0 : Qm.some((mm => "findFullerMatch" === mm.id))) && void 0 !== xm && xm,
        gm = (0, Mm.h)(cm.d, Om.getView()),
        {
          isTouchScreen: Ym,
          loadingOverlayVisible: Km
        } = (0, lm.s)(["isTouchScreen", "loadingOverlayVisible"]),
        ym = (0, am.useRef)(!1),
        em = function() {
          const mm = (0, am.useRef)(-1 / 0),
            xm = (0, am.useRef)(-1 / 0);
          return (0, am.useEffect)((() => {
            const Qm = xm => {
                xm.target instanceof Element && xm.target.closest(".MapVoteOverlay") && (mm.current = performance.now())
              },
              am = () => {
                xm.current = performance.now()
              };
            return window.addEventListener("pointerdown", Qm, {
              capture: !0
            }), window.addEventListener("pointerup", am, {
              capture: !0
            }), window.addEventListener("pointercancel", am, {
              capture: !0
            }), () => {
              window.removeEventListener("pointerdown", Qm, {
                capture: !0
              }), window.removeEventListener("pointerup", am, {
                capture: !0
              }), window.removeEventListener("pointercancel", am, {
                capture: !0
              })
            }
          }), []), (0, am.useCallback)((() => {
            const Qm = performance.now() - mm.current;
            return Qm < 1500 || xm.current < mm.current && Qm < 1e4
          }), [])
        }(),
        Fm = nm && !gm.hidden,
        bm = (0, Tm.f)(Xm, "lobby").wire;
      return qm("CubeWarfareLoneOfferPlace", "lobby" === bm[0] && !0 === bm[12]), qm("CubeWarfareLoneOffer", nm), (0, am.useEffect)((() => {
        ym.current = nm && Om.getView().hidden
      }), [nm, Om]), (0, am.useEffect)((() => {
        if (!Fm) return;
        const mm = document.body.classList;
        mm.add(Wm);
        const xm = () => {
          const xm = function() {
            var mm;
            const xm = null === (mm = document.querySelector(".MapVoteStrip")) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
            if (!xm) return !1;
            const Qm = [...document.querySelectorAll(".CustomIcon, .CustomIconDescription")].map((mm => mm.getBoundingClientRect())).filter((mm => mm.height > 0));
            if (0 === Qm.length) return null;
            return Qm.some((mm => xm.left - 4 < mm.right && mm.left < xm.right + 4 && xm.top - 4 < mm.bottom && mm.top < xm.bottom + 4))
          }();
          if (!0 === xm && Ym && !ym.current && !em() && null === document.querySelector(".MapVoteStrip .MapVoteCards[hidden]")) return ym.current = !0, void Om.setHidden(!0);
          mm.toggle(Wm, !1 !== xm)
        };
        let Qm = 0,
          am = 0;
        const Xm = () => {
            xm(), Qm = performance.now() < am ? requestAnimationFrame(Xm) : 0
          },
          nm = () => {
            am = performance.now() + 600, 0 === Qm && (Qm = requestAnimationFrame(Xm))
          },
          gm = () => {
            mm.add(Wm), nm()
          };
        nm();
        const cm = setInterval(xm, 250);
        return window.addEventListener("resize", gm), () => {
          clearInterval(cm), cancelAnimationFrame(Qm), window.removeEventListener("resize", gm), mm.remove(Wm)
        }
      }), [Fm, Km, Ym, Om, em]), null
    }

    function qm(mm, xm) {
      (0, am.useLayoutEffect)((() => {
        if (xm) return document.body.classList.add(mm), () => {
          document.body.classList.remove(mm)
        }
      }), [mm, xm])
    }
    var zm = Qm(42688),
      Lm = Qm(7309),
      Cm = Qm(2873),
      Rm = Qm(1523),
      Hm = Qm(65899);
    const mx = (0, am.memo)((function(mm) {
      let {
        wire: xm,
        endsAt: Qm,
        leaderboard: Xm
      } = mm;
      const {
        t: Om
      } = (0, bm.A)(), {
        isTouchScreen: nm
      } = (0, lm.s)(["isTouchScreen"]), [gm, Ym] = (0, am.useState)(null), [cm, Km] = (0, am.useState)(null), {
        top: ym
      } = (0, Lm.N)(cm, gm, nm);
      (0, Hm.d)(gm, ym);
      const [, , em, Fm, , Vm, Dm, um, Pm, tm, Jm] = xm, Am = Vm > 0 ? Om("cubeWarfareHud:firstTo", {
        target: Vm
      }) : Om("cubeWarfareHud:timeLeft");
      return (0, rm.jsxs)("div", {
        ref: Ym,
        className: "CubeWarfareScoreBarContainer",
        style: null === ym ? void 0 : {
          top: ym
        },
        children: [(0, rm.jsxs)("div", {
          ref: Km,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === tm[0] && (0, rm.jsx)(ax, {
            myTeam: Dm,
            redScore: tm[1],
            blueScore: tm[2],
            leaderboard: Xm,
            target: "diamonds" === Fm ? Vm : 0,
            clock: (0, rm.jsx)(Qx, {
              endsAt: Qm,
              label: Am
            })
          }), "ffa" === tm[0] && (0, rm.jsx)(Xx, {
            myTeam: Dm,
            myScore: Pm,
            myRank: tm[1],
            playerCount: tm[2],
            leader: tm[3],
            second: tm[4],
            spectating: um,
            target: Vm,
            clock: (0, rm.jsx)(Qx, {
              endsAt: Qm,
              label: Am
            })
          })]
        }), null !== Jm && (0, rm.jsxs)(xx, {
          children: [(0, rm.jsx)("span", {
            children: Om("cubeWarfareHud:gungameKills", {
              kills: Jm[0],
              target: Vm
            })
          }), "" !== Jm[2] && (0, rm.jsxs)(rm.Fragment, {
            children: [(0, rm.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, rm.jsx)("span", {
              children: Om("cubeWarfareHud:nextWeapon")
            }), (0, rm.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, rm.jsx)(Cm.d, {
                itemName: Jm[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === Jm && "diamonds" === Fm && (0, rm.jsxs)(xx, {
          children: [(0, rm.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, rm.jsx)(Cm.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, rm.jsx)("span", {
            children: Om("cubeWarfareHud:collectDiamonds")
          })]
        }), null === Jm && "diamonds" !== Fm && "tdm" === em && !um && (0, rm.jsxs)(xx, {
          children: [(0, rm.jsx)("span", {
            children: Om("cubeWarfareHud:yourScore")
          }), (0, rm.jsx)("b", {
            children: Pm
          })]
        })]
      })
    }));

    function xx(mm) {
      let {
        children: xm
      } = mm;
      return (0, rm.jsx)(Rm.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: xm
      })
    }

    function Qx(mm) {
      let {
        endsAt: xm,
        label: Qm
      } = mm;
      const am = (0, Fm.e)(xm);
      return (0, rm.jsxs)(Rm.e, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, rm.jsx)("div", {
          className: ym()("CubeWarfareClockTime", {
            Urgent: am < 60
          }),
          children: (0, Fm.b)(am)
        }), (0, rm.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Qm
        })]
      })
    }

    function ax(mm) {
      const {
        t: xm
      } = (0, bm.A)(), Qm = xm => mm.leaderboard.filter((mm => mm[2] === xm)), am = {
        team: "Red",
        name: xm(Am.Red),
        score: mm.redScore,
        members: Qm("Red")
      }, Xm = {
        team: "Blue",
        name: xm(Am.Blue),
        score: mm.blueScore,
        members: Qm("Blue")
      }, [Om, nm] = "Blue" === mm.myTeam ? [Xm, am] : [am, Xm], gm = (Qm, am) => (0, rm.jsxs)(Rm.e, {
        level: 3,
        surface: "hud",
        className: ym()("CubeWarfareSide", am, `Team-${Qm.team}`, {
          Mine: Qm.team === mm.myTeam
        }),
        style: Jm(Qm.team, "tdm"),
        children: [Qm.team === mm.myTeam && (0, rm.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: xm("shootingOverlays:you")
        }), (0, rm.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Qm.members.map((mm => {
            let [xm, , , , , , Qm] = mm;
            return (0, rm.jsx)("span", {
              className: ym()("CubeWarfareHead", {
                Dead: !Qm
              }),
              children: (0, rm.jsx)(Dm.b, {
                playerId: xm
              })
            }, xm)
          }))
        }), (0, rm.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, rm.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, rm.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Qm.name
            })
          }), (0, rm.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Qm.score
          })]
        }), (0, rm.jsx)(Ox, {
          score: Qm.score,
          target: mm.target
        })]
      });
      return (0, rm.jsxs)(rm.Fragment, {
        children: [gm(Om, "Left"), mm.clock, gm(nm, "Right")]
      })
    }

    function Xx(mm) {
      var xm;
      const {
        t: Qm
      } = (0, bm.A)(), am = (0, Dm.q)(), Xm = null !== (xm = mm.second) && void 0 !== xm ? xm : mm.spectating || mm.playerCount > 1 ? mm.leader : null;
      return (0, rm.jsxs)(rm.Fragment, {
        children: [!mm.spectating && (0, rm.jsxs)(Rm.e, {
          level: 3,
          surface: "hud",
          className: ym()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, um.Z)(mm.myTeam)
          },
          children: [(0, rm.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Qm("shootingOverlays:you")
          }), (0, rm.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, rm.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, rm.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Qm("cubeWarfareHud:rank", {
                  rank: mm.myRank
                })
              })
            }), (0, rm.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: mm.myScore
            })]
          }), (0, rm.jsx)(Ox, {
            score: mm.myScore,
            target: mm.target
          })]
        }), mm.clock, null !== Xm && (0, rm.jsxs)(Rm.e, {
          level: 3,
          surface: "hud",
          className: ym()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, rm.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, rm.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, rm.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== mm.second ? Qm("cubeWarfareHud:second") : Qm("cubeWarfareHud:leader")
              }), (0, rm.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: am(Xm[1])
              })]
            }), (0, rm.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Xm[2]
            })]
          }), (0, rm.jsx)(Ox, {
            score: Xm[2],
            target: mm.target
          })]
        })]
      })
    }

    function Ox(mm) {
      let {
        score: xm,
        target: Qm
      } = mm;
      return (0, rm.jsx)("div", {
        className: ym()("CubeWarfareStrip", {
          Progress: Qm > 0
        }),
        children: Qm > 0 && (0, rm.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,xm/Qm)})`
          }
        })
      })
    }
    var nx = Qm(42764);
    const gx = (0, am.memo)((function(mm) {
      let {
        wire: xm
      } = mm;
      const {
        isTouchScreen: Qm
      } = (0, lm.s)(["isTouchScreen"]);
      return Qm ? (0, rm.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, rm.jsx)(Yx, {
          wire: xm,
          touch: !0
        })
      }) : (0, rm.jsx)(nx.c, {
        placement: "bottomLeft",
        children: (0, rm.jsx)(Yx, {
          wire: xm
        })
      })
    }));

    function Yx(mm) {
      let {
        wire: xm,
        touch: Qm = !1
      } = mm;
      const {
        t: am
      } = (0, bm.A)(), Xm = xm[11], Om = xm[12], nm = Om.findIndex((mm => {
        let [, xm] = mm;
        return Xm < xm
      }));
      return (0, rm.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, rm.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, rm.jsx)(em.d, {
            name: "crosshairs"
          }), Xm]
        }), Om.map(((mm, xm) => {
          let [gm, Ym, cm, Km, Fm] = mm;
          const bm = Xm >= Ym,
            Vm = 0 === xm ? 0 : Om[xm - 1][1],
            Dm = bm ? 1 : xm === nm ? Math.max(0, (Xm - Vm) / (Ym - Vm)) : 0;
          return (0, rm.jsxs)("div", {
            className: ym()("CubeWarfarePerk", {
              Active: Fm,
              Reached: bm,
              Next: xm === nm
            }),
            children: [(0, rm.jsxs)(Rm.e, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!bm && (0, rm.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Dm})`
                }
              }), (0, rm.jsx)(em.d, {
                name: Km || "lock"
              })]
            }), (0, rm.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, rm.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: cm || am("cubeWarfareHud:tier", {
                  tier: gm
                })
              }), (0, rm.jsxs)("small", {
                children: [bm && am(Fm ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !bm && !Qm && am("cubeWarfareHud:toGo", {
                  count: Ym - Xm
                }), !bm && Qm && (0, rm.jsxs)(rm.Fragment, {
                  children: [(0, rm.jsx)(em.d, {
                    name: "crosshairs"
                  }), " ", Ym]
                })]
              })]
            })]
          }, gm)
        }))]
      })
    }
    var vx = Qm(65911);
    const cx = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Kx(mm) {
      let {
        store: xm
      } = mm;
      const Qm = bx((0, Tm.f)(xm, "kill"), 2500),
        am = (0, Dm.q)();
      return Qm ? (0, rm.jsx)(ex, {
        victimName: am(Qm.wire[2]),
        headshot: Qm.wire[4],
        killsThisLife: Qm.wire[5],
        gold: Qm.wire[6]
      }, Qm.seq) : null
    }

    function yx(mm) {
      let {
        store: xm
      } = mm;
      const Qm = bx((0, Tm.f)(xm, "tier"), 3500);
      return Qm ? (0, rm.jsx)(Fx, {
        tier: Qm.wire[1],
        perk: Qm.wire[2],
        icon: Qm.wire[3]
      }, Qm.seq) : null
    }

    function ex(mm) {
      let {
        victimName: xm,
        headshot: Qm,
        killsThisLife: am,
        gold: Xm
      } = mm;
      const {
        t: Om
      } = (0, bm.A)(), nm = cx[Math.min(am, cx.length - 1)];
      return (0, rm.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [nm && (0, rm.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Om(nm)
        }), (0, rm.jsxs)(Rm.e, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, rm.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Om("cubeWarfareHud:eliminated")
          }), (0, rm.jsx)("span", {
            className: "CubeWarfareKillName",
            children: xm
          })]
        }), (0, rm.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Xm > 0 && (0, rm.jsxs)(Rm.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Xm}`, (0, rm.jsx)(em.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Qm && (0, rm.jsxs)(Rm.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, rm.jsx)(em.d, {
              name: "crosshairs"
            }), Om("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Fx(mm) {
      let {
        tier: xm,
        perk: Qm,
        icon: am
      } = mm;
      const {
        t: Xm
      } = (0, bm.A)();
      return (0, rm.jsxs)(Rm.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, rm.jsx)(Rm.e, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, rm.jsx)(em.d, {
            name: am || "crosshairs"
          })
        }), (0, rm.jsxs)("div", {
          children: [(0, rm.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Xm("cubeWarfareHud:tierReached", {
              tier: xm
            })
          }), (0, rm.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Qm ? Xm("cubeWarfareHud:perkActive", {
              perk: Qm
            }) : Xm("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function bx(mm, xm) {
      return (0, vx.d)(mm ? mm.at + xm : 0), mm && performance.now() - mm.at < xm ? mm : null
    }

    function Vx() {
      var mm, xm;
      const Qm = null === (mm = (0, im.j)("currencyAmounts")) || void 0 === mm || null === (xm = mm.gold) || void 0 === xm ? void 0 : xm.amount,
        [Xm, Om] = (0, am.useState)(0),
        nm = (0, am.useRef)(Qm);
      return (0, am.useEffect)((() => {
        void 0 !== Qm && void 0 !== nm.current && Qm > nm.current && Om((mm => mm + 1)), nm.current = Qm
      }), [Qm]), void 0 === Qm ? null : (0, rm.jsx)(nx.c, {
        placement: "statBars",
        children: (0, rm.jsxs)(Rm.e, {
          level: 3,
          surface: "hud",
          className: ym()("CubeWarfareWallet SmallTextBold", {
            Bump: Xm > 0
          }),
          children: [(0, rm.jsx)(em.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Qm]
        }, Xm)
      })
    }

    function Dx(mm) {
      let {
        endsAt: xm
      } = mm;
      return 0 === xm ? null : (0, rm.jsx)(Px, {
        endsAt: xm
      }, xm)
    }

    function ux(mm) {
      let {
        endsAt: xm
      } = mm;
      return (0, vx.d)(xm), xm <= performance.now() ? null : (0, rm.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Px(mm) {
      let {
        endsAt: xm
      } = mm;
      const {
        t: Qm
      } = (0, bm.A)(), [Xm] = (0, am.useState)((() => Math.max(0, xm - performance.now())));
      return (0, vx.d)(xm), xm <= performance.now() ? null : (0, rm.jsxs)(Rm.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, rm.jsx)(em.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, rm.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Qm("cubeWarfareHud:spawnProtected"), (0, rm.jsx)("small", {
            children: Qm("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, rm.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Xm}ms`
          }
        })]
      })
    }
    var tx = Qm(65902),
      Jx = Qm(2659);
    const Ax = mm => {
      var xm;
      const Qm = null === (xm = mm.attributes.customAttributes) || void 0 === xm ? void 0 : xm.shotsLeft;
      return "number" === typeof Qm && mm.clipSize ? (0, rm.jsx)(Zx, {
        item: mm,
        shotsLeft: Qm,
        clipSize: mm.clipSize
      }) : null
    };

    function Zx(mm) {
      let {
        item: xm,
        shotsLeft: Qm,
        clipSize: Xm
      } = mm;
      const {
        t: Om
      } = (0, bm.A)(), nm = function(mm, xm, Qm) {
        const [Xm, Om] = (0, am.useState)(null), nm = (0, am.useRef)(mm), gm = (0, am.useRef)(0);
        return (0, Mm.d)("middleScreenBarInitiate", (mm => {
          let {
            duration: Qm
          } = mm;
          Qm >= 400 && nm.current < xm && Om({
            key: ++gm.current,
            ms: Qm
          })
        })), (0, Mm.d)("middleScreenBarRemove", (() => {
          Om(null)
        })), (0, am.useEffect)((() => {
          const xm = mm > nm.current;
          nm.current = mm, xm && Om(null)
        }), [mm]), (0, am.useEffect)((() => {
          Om(null)
        }), [Qm]), (0, am.useEffect)((() => {
          if (!Xm) return;
          const mm = window.setTimeout((() => {
            Om(null)
          }), Xm.ms);
          return () => {
            window.clearTimeout(mm)
          }
        }), [Xm]), Xm
      }(Qm, Xm, xm.instance), gm = Qm <= Math.ceil(.25 * Xm);
      return (0, rm.jsx)(nx.c, {
        placement: "statBars",
        children: (0, rm.jsxs)(Rm.e, {
          level: 3,
          surface: "hud",
          className: ym()("CubeWarfareAmmo", {
            Low: gm,
            Reloading: null !== nm
          }),
          children: [null === nm && (0, rm.jsxs)(rm.Fragment, {
            children: [(0, rm.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Qm
            }), (0, rm.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Xm}`
            })]
          }), null !== nm && (0, rm.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Om("cubeWarfareHud:reloading"), (0, rm.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${nm.ms}ms`
              }
            }, nm.key)]
          }), (0, rm.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, rm.jsx)(Cm.d, {
              itemName: xm.name,
              amount: 0,
              gunTransform: "none"
            })
          }), gm && null === nm && (0, rm.jsx)(Jx.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function kx(mm) {
      let {
        store: xm
      } = mm;
      const Qm = (0, Tm.f)(xm, "hud"),
        Xm = (0, Tm.f)(xm, "leaderboard"),
        Om = (0, Dm.m)();
      ! function(mm) {
        (0, am.useEffect)((() => {
          const xm = (0, zm.y)({
              headshot: (xm, Qm) => {
                var am;
                const Xm = performance.now(),
                  Om = mm.get("killfeed").findLast((mm => {
                    let {
                      at: am,
                      wire: Om
                    } = mm;
                    return Om[0] === xm && Om[1] === Qm && Xm - am < 3e3
                  }));
                return null !== (am = null === Om || void 0 === Om ? void 0 : Om.wire[3]) && void 0 !== am && am
              },
              streakLabel: mm => `\xd7${mm}`
            }),
            Qm = (0, zm.v)(Ax);
          return () => {
            xm(), Qm()
          }
        }), [mm])
      }(xm);
      const nm = Qm.wire;
      if (!nm || "match" !== nm[1] || Om) return null;
      const gm = !nm[7];
      return (0, rm.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, rm.jsx)(mx, {
          wire: nm,
          endsAt: Qm.endsAt,
          leaderboard: Xm
        }), gm && (0, rm.jsxs)(rm.Fragment, {
          children: [(0, rm.jsx)(gx, {
            wire: nm
          }), (0, rm.jsx)(ox, {
            store: xm,
            protectionEndsAt: Qm.spawnProtectionEndsAt
          }), (0, rm.jsx)(Vx, {}), (0, rm.jsx)(ux, {
            endsAt: Qm.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function ox(mm) {
      let {
        store: xm,
        protectionEndsAt: Qm
      } = mm;
      const {
        isTouchScreen: am
      } = (0, lm.s)(["isTouchScreen"]), Xm = (0, Mm.h)("aimingOverlay", "none"), Om = (0, rm.jsx)(Dx, {
        endsAt: Qm
      }), nm = (0, rm.jsx)(yx, {
        store: xm
      }), gm = (0, rm.jsx)(Kx, {
        store: xm
      });
      if (!am) return (0, rm.jsxs)(tx.d, {
        place: "OverHotbar",
        children: [Om, nm, gm]
      });
      const Ym = "sniper" === Xm;
      return (0, rm.jsxs)(rm.Fragment, {
        children: [(0, rm.jsxs)(tx.d, {
          place: "AboveCrosshair",
          hidden: Ym,
          children: [Om, gm]
        }), (0, rm.jsx)(tx.d, {
          place: "BelowCrosshair",
          hidden: Ym,
          children: nm
        })]
      })
    }
    var Sx = Qm(65924),
      Tx = Qm(454),
      rx = Qm(1351),
      dx = Qm(1934),
      sx = Qm(65926),
      Gx = Qm(65916);

    function fx(mm) {
      var xm;
      let {
        store: Qm,
        variation: am,
        state: Xm
      } = mm;
      const {
        t: Om
      } = (0, bm.A)(), nm = (0, Tm.f)(Qm, "death"), gm = (0, Tm.f)(Qm, "leaderboard"), Ym = (0, Dm.q)(), cm = (0, Gx.h)(nm, Xm.alive), [, Km, ym, Fm, Vm, um, Jm, Am, Zm] = null !== cm && void 0 !== cm ? cm : [], km = "player" === Km && "" !== ym, om = null === (xm = gm.find((mm => mm[0] === ym))) || void 0 === xm ? void 0 : xm[2];
      return (0, rm.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": km && om ? tm(om, am) : void 0
        },
        children: [(0, rm.jsx)(sx.c, {
          killerId: km && null !== ym && void 0 !== ym ? ym : null,
          eyebrow: km && Om(`${Pm}killedBy`),
          title: km ? Ym(null !== Fm && void 0 !== Fm ? Fm : "") : Om(hx(Km)),
          detail: Vm && (0, rm.jsxs)(rm.Fragment, {
            children: [(0, rm.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, rm.jsx)(Cm.d, {
                itemName: Vm,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, rm.jsx)("span", {
              children: Vm
            }), um && (0, rm.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, rm.jsx)(em.d, {
                name: "crosshairs"
              }), " ", Om(`${Pm}headshot`)]
            })]
          }),
          state: Xm
        }), cm && (0, rm.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, rm.jsx)(Dm.g, {
            surface: "card",
            value: String(Jm),
            label: Om(`${Pm}killsThisLife`)
          }), (0, rm.jsx)(Dm.g, {
            surface: "card",
            icon: (0, rm.jsx)(em.d, {
              name: "crosshairs"
            }),
            value: String(Am),
            label: Om(`${Pm}streakPoints`)
          }), (0, rm.jsx)(Dm.g, {
            surface: "card",
            icon: (0, rm.jsx)(em.d, {
              name: "coins"
            }),
            value: `+${Zm}`,
            label: Om(`${Pm}goldEarned`),
            gold: !0
          })]
        }), (0, rm.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, rm.jsx)(dx.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              rx.d.openPage(Tx.r.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, rm.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Om(`${Pm}changeLoadout`), (0, rm.jsx)(Jx.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, rm.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Xm.status
          })]
        })]
      })
    }

    function hx(mm) {
      switch (mm) {
        case "self":
          return `${Pm}diedSelf`;
        case "void":
          return `${Pm}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Ux = Qm(2762);
    const Nx = [1, 0, 2],
      wx = [`${Pm}place1`, `${Pm}place2`, `${Pm}place3`],
      Ix = [`${Pm}place1Short`, `${Pm}place2Short`, `${Pm}place3Short`],
      Ex = {
        streak: `${Pm}reasonTimeUp_streak`,
        diamonds: `${Pm}reasonTimeUp_diamonds`,
        kills: `${Pm}reasonTimeUp_kills`
      },
      Bx = {
        streak: null,
        diamonds: `${Pm}reasonTarget_diamonds`,
        kills: `${Pm}reasonTarget_kills`
      };

    function px(mm) {
      let {
        store: xm
      } = mm;
      const Qm = (0, Tm.f)(xm, "roundEnd"),
        am = (0, Tm.f)(xm, "hud").wire,
        Xm = (0, Ux.k)("localPlayerAlive"),
        Om = (0, Fm.e)(Qm.lobbyAt),
        nm = (0, Dm.m)();
      return "roundEnd" !== Qm.wire[0] || !am || !Xm || Om <= 0 || nm ? null : (0, rm.jsx)(lx, {
        wire: Qm.wire,
        hud: am,
        lobbyAt: Qm.lobbyAt,
        secondsLeft: Om
      }, Qm.lobbyAt)
    }
    const lx = (0, am.memo)((function(mm) {
      let {
        wire: xm,
        hud: Qm,
        lobbyAt: Xm,
        secondsLeft: Om
      } = mm;
      const {
        t: nm
      } = (0, bm.A)(), [gm] = (0, am.useState)((() => Math.max(0, Xm - performance.now()))), Ym = (0, Dm.q)(), [, cm, Km, Fm, , Vm, um, tm, Zm, km, , om, Tm, dm, sm, Gm, fm, hm] = xm, [, , Um, Nm, , wm, Im, Em] = Qm, Bm = "tdm" === Um, pm = mm => mm === Im ? nm(`${Pm}teamYours`, {
        team: nm(Am[mm])
      }) : nm(Am[mm]);
      return (0, rm.jsxs)("div", {
        className: ym()("ShootingResults", "win" === cm ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${hm}ms`,
          "--lobbyElapsedMs": `${Math.max(0,hm-gm)}ms`
        },
        children: [(0, rm.jsx)(Dm.c, {
          children: Mx(nm, xm, Bm, Em, Ym)
        }), (0, rm.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Bm && (0, rm.jsxs)(rm.Fragment, {
            children: [(0, rm.jsx)("span", {
              className: "ShootingResultsTeam",
              children: pm("Red")
            }), (0, rm.jsx)("b", {
              style: Jm("Red", "tdm"),
              children: tm
            }), (0, rm.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, rm.jsx)("b", {
              style: Jm("Blue", "tdm"),
              children: Zm
            }), (0, rm.jsx)("span", {
              className: "ShootingResultsTeam",
              children: pm("Blue")
            })]
          }), !Bm && ("win" === cm || "" !== Vm) && (0, rm.jsxs)(rm.Fragment, {
            children: [(0, rm.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === cm ? nm(`${Pm}youWonWith`) : nm(`${Pm}playerWonWith`, {
                name: Ym(Vm)
              })
            }), (0, rm.jsx)("b", {
              style: Jm(Fm, "ffa"),
              children: km
            })]
          })]
        }), (0, rm.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: ix(nm, um, Bm, Sm(Nm), wm)
        }), om.length > 0 && (0, rm.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Nx.filter((mm => mm < om.length)).map((mm => (0, rm.jsx)(Wx, {
            entry: om[mm],
            place: mm,
            mvp: om[mm][0] === Tm,
            tdm: Bm
          }, mm)))
        }), !Em && (0, rm.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, rm.jsx)(Dm.g, {
            surface: "hud",
            value: String(dm),
            label: nm(`${Pm}kills`)
          }), (0, rm.jsx)(Dm.g, {
            surface: "hud",
            value: String(sm),
            label: nm(`${Pm}deaths`)
          }), (0, rm.jsx)(Dm.g, {
            surface: "hud",
            icon: (0, rm.jsx)(em.d, {
              name: "crosshairs"
            }),
            value: String(Gm),
            label: nm(`${Pm}bestStreak`)
          }), (0, rm.jsx)(Dm.g, {
            surface: "hud",
            icon: (0, rm.jsx)(em.d, {
              name: "coins"
            }),
            value: `+${fm}`,
            label: nm(`${Pm}goldEarned`),
            gold: !0
          })]
        }), (0, rm.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, rm.jsx)("span", {
            children: nm(`${Pm}backToLobby`, {
              seconds: String(Om)
            })
          }), (0, rm.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, rm.jsx)("i", {})
          })]
        })]
      })
    }));

    function Mx(mm, xm, Qm, am, Xm) {
      const [, Om, nm, gm, , Ym] = xm;
      return am && Qm ? mm(`${Pm}teamWins`, {
        team: km(gm) ? mm(Am[gm]) : gm
      }) : am ? "" === Ym ? mm(`${Pm}matchOver`) : mm(`${Pm}playerWins`, {
        name: Xm(Ym)
      }) : "win" === Om ? mm(`${Pm}victory`) : Qm || 0 === nm ? mm(`${Pm}defeat`) : nm <= wx.length ? mm(wx[nm - 1]) : mm(`${Pm}placeNth`, {
        place: String(nm)
      })
    }

    function ix(mm, xm, Qm, am, Xm) {
      switch (xm) {
        case "timeUp":
          return mm(Ex[am]);
        case "target": {
          const xm = Bx[am];
          return xm && Xm > 0 ? mm(xm, {
            target: String(Xm)
          }) : mm(`${Pm}reasonTarget`)
        }
        case "lastTeam":
          return mm(Qm ? `${Pm}reasonLastTeam` : `${Pm}reasonLastPlayer`)
      }
    }

    function Wx(mm) {
      let {
        entry: xm,
        place: Qm,
        mvp: am,
        tdm: Xm
      } = mm;
      const {
        t: Om
      } = (0, bm.A)(), nm = (0, Dm.q)(), [gm, Ym, cm, Km, Fm] = xm, Vm = (0, Dm.i)();
      return (0, rm.jsxs)(Rm.e, {
        level: 3,
        surface: "page",
        className: ym()("ShootingPodiumCard", `Place${Qm+1}`, {
          Mvp: am,
          Mine: gm === Vm,
          Team: Xm
        }),
        style: Xm ? Jm(cm, "tdm") : void 0,
        children: [am && (0, rm.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, rm.jsx)(em.d, {
            name: "crown"
          })
        }), (0, rm.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, rm.jsx)(Dm.b, {
            playerId: gm
          })
        }), (0, rm.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Om(Ix[Qm]), am && ` \xb7 ${Om(`${Pm}mvp`)}`]
        }), (0, rm.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: nm(Ym)
        }), (0, rm.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Om(`${Pm}podiumStats`, {
            kills: String(Km),
            score: String(Fm)
          })
        })]
      })
    }

    function jx(mm) {
      var xm, Qm;
      let {
        store: Xm,
        variation: Om
      } = mm;
      const gm = "lobby" !== (null !== (xm = null === (Qm = (0, Tm.f)(Xm, "hud").wire) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : "lobby");
      return (0, Sx.e)(gm), (0, am.useEffect)((() => (0, nm.N)((mm => (0, rm.jsx)(fx, {
        store: Xm,
        variation: Om,
        state: mm
      })))), [Xm, Om]), (0, rm.jsx)(px, {
        store: Xm
      })
    }

    function qx(mm) {
      return (0, rm.jsxs)(rm.Fragment, {
        children: [(0, rm.jsx)(kx, {
          ...mm
        }), (0, rm.jsx)(jx, {
          ...mm
        }), (0, rm.jsx)(Bm, {
          ...mm
        }), (0, rm.jsx)(jm, {
          ...mm
        })]
      })
    }
    const zx = "CubeWarfareUi",
      Lx = "CubeWarfareFfa",
      Cx = function(mm, xm, Qm, Om) {
        let {
          localPlayerId: Km
        } = Om;
        const ym = new Nm,
          em = "tdm" === Qm ? "tdm" : "ffa";
        let Fm = null,
          bm = null,
          Vm = null;
        return {
          onCreate: mm => {
            document.body.classList.add(zx), document.body.classList.toggle(Lx, "ffa" === em), bm = new Ym.e(mm, Km), Vm = (0, cm.g)(mm), Fm = (0, nm.P)((0, am.createElement)(am.Fragment, null, (0, am.createElement)(gm.b, {
              controller: bm
            }), (0, am.createElement)(qx, {
              store: ym,
              votes: Vm,
              variation: em
            })), {
              content: (0, am.createElement)(Gm, {
                store: ym,
                variation: em
              })
            })
          },
          onClose: () => {
            var mm, xm, Qm;
            document.body.classList.remove(zx, Lx), null === (mm = Fm) || void 0 === mm || mm(), Fm = null, null === (xm = bm) || void 0 === xm || xm.dispose(), bm = null, null === (Qm = Vm) || void 0 === Qm || Qm.dispose(), Vm = null
          },
          onAfterRender: (mm, xm) => {
            var Qm;
            null === (Qm = bm) || void 0 === Qm || Qm.frame(xm.cameraHeading)
          },
          onReceivedMessageFromServer: (mm, xm) => {
            if (ym.Dy(mm, xm), mm === Xm) {
              var Qm;
              const mm = ym.get("lobby").wire;
              null === (Qm = Vm) || void 0 === Qm || Qm.onCards("lobby" === mm[0] ? mm[9] : [])
            }
          }
        }
      }
  },
  66191: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    var am = Qm(54),
      Xm = Qm(1375);
    const Om = (0, am.memo)((function(mm) {
      let {
        controller: xm
      } = mm;
      return (0, Xm.jsxs)("div", {
        className: "DamageFeedback",
        ref: xm.bindElement,
        children: [(0, Xm.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Xm.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Xm.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66188: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm
    });
    var am = Qm(5078),
      Xm = Qm(23);
    const Om = "DamageFeedbackArcsShown",
      nm = "DamageFeedbackLowShown",
      gm = .45,
      Ym = .2;
    class cm {
      constructor(mm, xm) {
        let {
          arcs: Qm = !0,
          edgeGlow: am = !0,
          lowHealthShade: Om = !0,
          enabled: nm = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = mm, this.localPlayerId = xm, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.lO = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = mm => {
          var xm, Qm;
          this.clearHits(), this.root = mm, this.lowLayer = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".DamageFeedbackLow")) && void 0 !== xm ? xm : null, this.arcLayer = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".DamageFeedbackArcs")) && void 0 !== Qm ? Qm : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Qm,
          edgeGlow: am,
          lowHealthShade: Om
        }, this.enabled = nm, this.token = Xm.k.subscribe("damagedByOtherPlayer", (mm => {
          let {
            direction: xm,
            BO: Qm
          } = mm;
          this.onHurt(xm, Qm)
        })), this.syncHealth(), this.showBodyClasses()
      }
      kS(mm) {
        mm !== this.enabled && (this.enabled = mm, this.showBodyClasses(), mm || this.clearHits(), this.showRoot())
      }
      frame(mm) {
        this.syncHealth(), this.cameraHeading = mm;
        for (const xm of this.arcs) this.drawArcAngle(xm)
      }
      dispose() {
        Xm.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Om, nm)
      }
      showBodyClasses() {
        document.body.classList.toggle(Om, this.enabled && this.parts.arcs), document.body.classList.toggle(nm, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var mm;
        const xm = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Qm = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.watchingId) && void 0 !== mm ? mm : null;
        Qm !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Qm);
        const Xm = (0, am.h)(xm, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Om = (0, am.h)(xm, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          nm = (0, am.h)(xm, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Xm, this.readHealth) && Object.is(Om, this.readShield) && Object.is(nm, this.readMaxHealth)) return;
        if (this.readHealth = Xm, this.readShield = Om, this.readMaxHealth = nm, null === Xm || void 0 === Xm || !nm) return this.lastHealthPool = null, this.maxHealth = null, this.lO = 1, this.dead = !1, void this.drawLow();
        const gm = Xm + (null !== Om && void 0 !== Om ? Om : 0);
        if (null !== this.lastHealthPool && gm < this.lastHealthPool) {
          const mm = performance.now(),
            xm = (this.lastHealthPool - gm) / nm;
          this.lastDrop = mm - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + xm,
            at: this.lastDrop.at
          } : {
            frac: xm,
            at: mm
          }
        }
        this.dead = Xm <= 0, this.dead && this.clearHits(), this.lastHealthPool = gm, this.maxHealth = nm, this.lO = Xm > 0 ? Xm / nm : 1, this.drawLow()
      }
      onHurt(mm, xm) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Qm = Math.min(1, this.takeDamageFrac(xm) / .3);
        null !== mm && this.parts.arcs && this.showArc(mm, Qm), this.parts.edgeGlow && this.flashEdge(null === mm ? null : mm - this.cameraHeading, .4 + .6 * Qm)
      }
      takeDamageFrac(mm) {
        if (void 0 !== mm && this.maxHealth) return mm / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: xm
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, xm
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const mm = ym((gm - this.lO) / .25),
          xm = ym((Ym - this.lO) / .15000000000000002),
          Qm = this.lO < gm;
        this.lowLayer.classList.toggle("Active", Qm), this.lowLayer.classList.toggle("Critical", this.lO < Ym), this.lowLayer.style.opacity = String(Qm ? .55 + .3 * mm + .15 * xm : 0)
      }
      showArc(mm, xm) {
        var Qm, am;
        if (!this.arcLayer) return;
        let Xm = this.arcs.find((xm => Km(xm.direction, mm) < .6));
        if (!Xm) {
          const xm = document.createElement("div");
          xm.className = "DamageFeedbackArc", xm.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(xm), Xm = {
            element: xm,
            direction: mm,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Xm)
        }
        Xm.direction = mm, this.drawArcAngle(Xm);
        const Om = Xm.fade ? Number(getComputedStyle(Xm.element).opacity) : 0;
        null === (Qm = Xm.fade) || void 0 === Qm || Qm.cancel(), null === (am = Xm.pop) || void 0 === am || am.cancel(), Xm.element.style.opacity = "1";
        const nm = Xm.element.animate([{
          opacity: Om
        }, {
          opacity: 1
        }], 144);
        Xm.fade = nm, Xm.pop = Xm.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * xm
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const gm = Xm;
        nm.onfinish = () => {
          if (gm.fade !== nm) return;
          const mm = gm.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          mm.startTime = nm.startTime, gm.fade = mm, mm.onfinish = () => {
            gm.fade === mm && (gm.element.remove(), em(this.arcs, gm))
          }
        }
      }
      drawArcAngle(mm) {
        const xm = mm.direction - this.cameraHeading;
        (null === mm.drawnAngle || Math.abs(xm - mm.drawnAngle) > .005) && (mm.drawnAngle = xm, mm.element.style.rotate = `${xm}rad`)
      }
      flashEdge(mm, xm) {
        var Qm, am, Xm;
        if (!this.root) return;
        let Om = this.flashes.find((xm => null === xm.angle || null === mm ? xm.angle === mm : Km(xm.angle, mm) < .5));
        if (!Om) {
          const xm = document.createElement("div");
          xm.className = "DamageFeedbackFlash";
          const Qm = xm.appendChild(document.createElement("div"));
          Qm.className = "DamageFeedbackFlashGlow", this.root.insertBefore(xm, this.arcLayer), Om = {
            element: xm,
            glow: Qm,
            angle: mm,
            level: 0,
            animation: null
          }, this.flashes.push(Om)
        }
        const nm = null === (Qm = Om.animation) || void 0 === Qm || null === (am = Qm.effect) || void 0 === am ? void 0 : am.getComputedTiming().progress,
          gm = null === nm || void 0 === nm ? 0 : Om.level * (1 - nm);
        Om.level = Math.min(1, Math.max(xm, gm + .6 * xm)), Om.angle = mm;
        const {
          x: Ym,
          y: cm,
          rx: ym,
          ry: Fm
        } = function(mm, xm) {
          const Qm = window.innerWidth,
            am = window.innerHeight;
          if (null === mm) return {
            x: Qm / 2,
            y: am / 2,
            rx: 0,
            ry: 0
          };
          const Xm = Math.sin(mm),
            Om = -Math.cos(mm),
            nm = Qm / 2 / Math.max(1e-6, Math.abs(Xm)),
            gm = am / 2 / Math.max(1e-6, Math.abs(Om)),
            Ym = Math.min(nm, gm),
            cm = Math.round(Qm / 2 + Xm * Ym),
            Km = Math.round(am / 2 + Om * Ym),
            ym = am / 100 * (.85 + .25 * xm),
            em = nm <= gm,
            Fm = Math.round((em ? 30 : 74) * ym),
            bm = Math.round((em ? 58 : 26) * ym);
          return {
            x: cm,
            y: Km,
            rx: Fm,
            ry: bm
          }
        }(mm, Om.level), {
          style: bm
        } = Om.glow;
        Om.glow.classList.toggle("Everywhere", null === mm), bm.setProperty("--glowX", `${Ym}px`), bm.setProperty("--glowY", `${cm}px`), bm.setProperty("--glowRx", `${ym}px`), bm.setProperty("--glowRy", `${Fm}px`), Om.element.style.transformOrigin = `${Ym}px ${cm}px`, null === (Xm = Om.animation) || void 0 === Xm || Xm.cancel();
        const Vm = Om.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Om.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Om.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Om.level
        });
        Om.animation = Vm;
        const Dm = Om;
        Vm.onfinish = () => {
          Dm.animation === Vm && (Dm.element.remove(), em(this.flashes, Dm))
        }
      }
      clearHits() {
        for (const am of this.arcs) {
          var mm, xm;
          null === (mm = am.fade) || void 0 === mm || mm.cancel(), am.fade = null, null === (xm = am.pop) || void 0 === xm || xm.cancel(), am.element.remove()
        }
        this.arcs.length = 0;
        for (const am of this.flashes) {
          var Qm;
          null === (Qm = am.animation) || void 0 === Qm || Qm.cancel(), am.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Km(mm, xm) {
      return Math.abs(Math.atan2(Math.sin(mm - xm), Math.cos(mm - xm)))
    }

    function ym(mm) {
      return Math.max(0, Math.min(1, mm))
    }

    function em(mm, xm) {
      const Qm = mm.indexOf(xm); - 1 !== Qm && mm.splice(Qm, 1)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);