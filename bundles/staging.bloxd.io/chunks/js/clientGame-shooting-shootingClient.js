export const id = 31;
export const ids = [31];
export const modules = {
  66696: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => lw
    });
    var pK = iK(59);
    const aK = "shootingLobby",
      AK = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var XK = iK(5036),
      VK = iK(66434),
      rK = iK(66431),
      QK = iK(66082),
      WK = iK(1340),
      UK = iK.n(WK),
      vK = iK(1884),
      sK = iK(42840),
      jK = iK(1496),
      tK = iK(66097),
      RK = iK(66101),
      cK = iK(146);
    const PK = "shootingOverlays:";

    function uK(KK, wK) {
      var iK;
      return "tdm" === wK && IK(KK) ? AK[KK] : null !== (iK = (0, cK.db)(KK)) && void 0 !== iK ? iK : "#ffffff"
    }

    function YK(KK, wK) {
      return {
        "--team": uK(KK, wK)
      }
    }
    const qK = {
        Red: `${PK}teamRed`,
        Blue: `${PK}teamBlue`
      },
      gK = {
        diamonds: `${PK}mutation_diamonds`,
        explosives: `${PK}mutation_explosives`,
        gungame: `${PK}mutation_gungame`
      };

    function IK(KK) {
      return Object.hasOwn(AK, KK)
    }
    const LK = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function HK(KK) {
      return LK[KK]
    }
    var hK = iK(66105),
      NK = iK(1368);
    const bK = ["Red", "Blue"],
      CK = {
        streak: `${PK}scoreIs_streak`,
        diamonds: `${PK}scoreIs_diamonds`,
        kills: `${PK}scoreIs_kills`
      };

    function DK(KK) {
      var wK;
      let {
        store: iK,
        variation: pK
      } = KK;
      const {
        t: aK
      } = (0, jK.C)(), AK = (0, hK.d)(iK, "leaderboard"), XK = (0, hK.d)(iK, "hud"), [, VK = "lobby", , rK = "normal", , , QK = "", , , WK = null] = null !== (wK = XK.wire) && void 0 !== wK ? wK : [], cK = (0, sK.j)("match" === VK ? XK.endsAt : 0), uK = (0, RK.k)(), YK = "tdm" === pK, IK = "normal" === rK ? null : gK[rK], LK = "Blue" === QK ? [...bK].reverse() : bK, DK = KK => "tdm" !== (null === WK || void 0 === WK ? void 0 : WK[0]) ? 0 : "Red" === KK ? WK[1] : WK[2];
      return (0, NK.jsxs)(tK.f, {
        titleId: "shootingBoardTitle",
        title: aK(YK ? `${PK}teamDeathmatch` : `${PK}freeForAll`),
        className: UK()({
          ShootingBoardFfa: !YK
        }),
        meta: (0, NK.jsxs)(NK.Fragment, {
          children: [IK && (0, NK.jsx)("span", {
            children: aK(IK)
          }), "match" === VK && (0, NK.jsxs)("span", {
            children: [(0, NK.jsx)(vK.b, {
              name: "stopwatch"
            }), " ", (0, sK.e)(cK)]
          })]
        }),
        footer: (0, NK.jsxs)(NK.Fragment, {
          children: [(0, NK.jsx)("span", {
            children: aK(CK[HK(rK)])
          }), (0, NK.jsx)("span", {
            children: aK(`${PK}kdLegend`)
          })]
        }),
        children: [YK && LK.map((KK => (0, NK.jsx)(JK, {
          title: aK(qK[KK]),
          team: {
            id: KK,
            score: DK(KK),
            mine: KK === QK
          },
          rows: AK.filter((wK => wK[2] === KK)),
          localId: uK
        }, KK))), !YK && (0, NK.jsx)(JK, {
          title: aK(`${PK}players`),
          team: null,
          rows: AK,
          localId: uK
        })]
      })
    }

    function JK(KK) {
      let {
        title: wK,
        team: iK,
        rows: pK,
        localId: aK
      } = KK;
      const {
        t: AK
      } = (0, jK.C)(), XK = (0, RK.n)(), VK = [{
        key: "name",
        header: (0, NK.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, NK.jsxs)("span", {
            children: [wK, (null === iK || void 0 === iK ? void 0 : iK.mine) && (0, NK.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", AK(`${PK}you`)]
            })]
          }), iK && (0, NK.jsx)("b", {
            children: iK.score
          })]
        })
      }, {
        key: "kills",
        header: (0, NK.jsx)("abbr", {
          title: AK(`${PK}kills`),
          children: AK(`${PK}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, NK.jsx)("abbr", {
          title: AK(`${PK}deaths`),
          children: AK(`${PK}deathsShort`)
        })
      }, {
        key: "score",
        header: AK(`${PK}score`)
      }];
      return (0, NK.jsx)(tK.d, {
        columns: VK,
        teamStyle: iK ? YK(iK.id, "tdm") : void 0,
        rows: pK,
        getRowKey: KK => KK[0],
        renderRow: (KK, wK) => {
          const [pK, AK, VK, rK, QK, WK, vK] = KK, sK = wK + 1;
          return (0, NK.jsx)(tK.c, {
            playerId: pK,
            name: XK(AK),
            mine: pK === aK,
            dead: !vK,
            style: iK ? void 0 : YK(VK, "ffa"),
            lead: !iK && (0, NK.jsx)("span", {
              className: UK()("ShootingBoardPlace", `Place${sK}`),
              children: sK
            }),
            values: [rK, QK, WK]
          })
        }
      })
    }
    var MK = iK(66111);

    function OK(KK) {
      return `shooting:${KK}`
    }
    class dK extends hK.c {
      constructor() {
        super(OK, {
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
      BU(KK, wK) {
        switch (KK) {
          case "shootingHud":
            return this.receiveHud(wK), !0;
          case aK: {
            const KK = wK;
            return this.set("lobby", {
              wire: KK,
              startsAt: "lobby" === KK[0] ? (0, MK.e)(KK[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const KK = wK;
            return this.set("roundEnd", {
              wire: KK,
              lobbyAt: "roundEnd" === KK[0] ? performance.now() + KK[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", wK), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(wK)]), !0;
          case "shootingEvent":
            return this.receiveEvent(wK), !0;
          default:
            return !1
        }
      }
      receiveHud(KK) {
        var wK;
        const iK = this.get("hud"),
          pK = (null === (wK = iK.wire) || void 0 === wK ? void 0 : wK[1]) === KK[1];
        iK.wire && !pK && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: KK,
          endsAt: (0, MK.e)(KK[4], pK ? iK.endsAt : 0),
          spawnProtectionEndsAt: 0 === KK[13] ? 0 : (0, MK.e)(KK[13], iK.spawnProtectionEndsAt)
        })
      }
      receiveEvent(KK) {
        switch (KK[0]) {
          case "kill":
            this.set("kill", this.entry(KK));
            break;
          case "tier":
            this.set("tier", this.entry(KK));
            break;
          case "death":
            this.set("death", this.entry(KK))
        }
      }
    }
    var fK = iK(66118),
      eK = iK(66124),
      oK = iK(66153);

    function FK(KK) {
      var wK;
      let {
        store: iK,
        votes: pK,
        variation: aK
      } = KK;
      const {
        t: AK
      } = (0, jK.C)(), XK = (0, hK.d)(iK, "lobby");
      if ("lobby" !== XK.wire[0]) return null;
      const VK = XK.wire;
      return (0, NK.jsx)(fK.d, {
        status: (0, NK.jsx)(ZK, {
          wire: VK,
          startsAt: XK.startsAt,
          variation: aK
        }),
        cards: VK[9].length > 0 && (0, NK.jsx)(oK.e, {
          maps: VK[9],
          myVoteWeight: null !== (wK = VK[10]) && void 0 !== wK ? wK : 1,
          mapAdd: VK[11],
          votes: pK,
          imageDir: "shooting",
          mutationLabel: KK => "normal" === KK ? null : AK(gK[KK])
        })
      })
    }
    const ZK = (0, pK.memo)((function(KK) {
      let {
        wire: wK,
        startsAt: iK,
        variation: pK
      } = KK;
      const {
        t: aK
      } = (0, jK.C)(), [, AK, , XK, VK, rK, QK, WK, UK] = wK;
      return (0, NK.jsxs)(eK.i, {
        waiting: "waiting" === AK,
        startsAt: iK,
        children: ["tdm" === pK && (0, NK.jsxs)(NK.Fragment, {
          children: [(0, NK.jsx)(eK.c, {
            label: aK(qK.Blue),
            count: QK,
            cap: WK,
            mine: "Blue" === UK,
            style: YK("Blue", "tdm")
          }), (0, NK.jsx)(eK.m, {
            onPad: "" !== UK
          }), (0, NK.jsx)(eK.c, {
            label: aK(qK.Red),
            count: rK,
            cap: WK,
            mine: "Red" === UK,
            style: YK("Red", "tdm")
          })]
        }), "ffa" === pK && (0, NK.jsx)(eK.e, {
          count: XK,
          max: VK
        })]
      })
    }));
    var xK = iK(26),
      yK = iK(1966),
      zK = iK(4996);
    const SK = "CubeWarfareLoneOfferCovered";

    function mK(KK) {
      var wK, iK;
      let {
        store: aK,
        votes: AK
      } = KK;
      const XK = null !== (wK = null === (iK = (0, zK.h)("customButtons")) || void 0 === iK ? void 0 : iK.some((KK => "findFullerMatch" === KK.id))) && void 0 !== wK && wK,
        VK = (0, yK.i)(QK.b, AK.getView()),
        {
          isTouchScreen: rK,
          loadingOverlayVisible: WK
        } = (0, xK.t)(["isTouchScreen", "loadingOverlayVisible"]),
        UK = (0, pK.useRef)(!1),
        vK = function() {
          const KK = (0, pK.useRef)(-1 / 0),
            wK = (0, pK.useRef)(-1 / 0);
          return (0, pK.useEffect)((() => {
            const iK = wK => {
                wK.target instanceof Element && wK.target.closest(".MapVoteOverlay") && (KK.current = performance.now())
              },
              pK = () => {
                wK.current = performance.now()
              };
            return window.addEventListener("pointerdown", iK, {
              capture: !0
            }), window.addEventListener("pointerup", pK, {
              capture: !0
            }), window.addEventListener("pointercancel", pK, {
              capture: !0
            }), () => {
              window.removeEventListener("pointerdown", iK, {
                capture: !0
              }), window.removeEventListener("pointerup", pK, {
                capture: !0
              }), window.removeEventListener("pointercancel", pK, {
                capture: !0
              })
            }
          }), []), (0, pK.useCallback)((() => {
            const iK = performance.now() - KK.current;
            return iK < 1500 || wK.current < KK.current && iK < 1e4
          }), [])
        }(),
        sK = XK && !VK.hidden,
        jK = (0, hK.d)(aK, "lobby").wire;
      return TK("CubeWarfareLoneOfferPlace", "lobby" === jK[0] && !0 === jK[12]), TK("CubeWarfareLoneOffer", XK), (0, pK.useEffect)((() => {
        UK.current = XK && AK.getView().hidden
      }), [XK, AK]), (0, pK.useEffect)((() => {
        if (!sK) return;
        const KK = document.body.classList;
        KK.add(SK);
        const wK = () => {
          const wK = function() {
            var KK;
            const wK = null === (KK = document.querySelector(".MapVoteStrip")) || void 0 === KK ? void 0 : KK.getBoundingClientRect();
            if (!wK) return !1;
            const iK = [...document.querySelectorAll(".CustomIcon, .CustomIconDescription")].map((KK => KK.getBoundingClientRect())).filter((KK => KK.height > 0));
            if (0 === iK.length) return null;
            return iK.some((KK => wK.left - 4 < KK.right && KK.left < wK.right + 4 && wK.top - 4 < KK.bottom && KK.top < wK.bottom + 4))
          }();
          if (!0 === wK && rK && !UK.current && !vK() && null === document.querySelector(".MapVoteStrip .MapVoteCards[hidden]")) return UK.current = !0, void AK.setHidden(!0);
          KK.toggle(SK, !1 !== wK)
        };
        let iK = 0,
          pK = 0;
        const aK = () => {
            wK(), iK = performance.now() < pK ? requestAnimationFrame(aK) : 0
          },
          XK = () => {
            pK = performance.now() + 600, 0 === iK && (iK = requestAnimationFrame(aK))
          },
          VK = () => {
            KK.add(SK), XK()
          };
        XK();
        const QK = setInterval(wK, 250);
        return window.addEventListener("resize", VK), () => {
          clearInterval(QK), cancelAnimationFrame(iK), window.removeEventListener("resize", VK), KK.remove(SK)
        }
      }), [sK, WK, rK, AK, vK]), null
    }

    function TK(KK, wK) {
      (0, pK.useLayoutEffect)((() => {
        if (wK) return document.body.classList.add(KK), () => {
          document.body.classList.remove(KK)
        }
      }), [KK, wK])
    }
    var GK = iK(42746),
      EK = iK(7335),
      kK = iK(2908),
      lK = iK(1574),
      nK = iK(66162);
    const BK = (0, pK.memo)((function(KK) {
      let {
        wire: wK,
        endsAt: iK,
        leaderboard: aK
      } = KK;
      const {
        t: AK
      } = (0, jK.C)(), {
        isTouchScreen: XK
      } = (0, xK.t)(["isTouchScreen"]), [VK, rK] = (0, pK.useState)(null), [QK, WK] = (0, pK.useState)(null), {
        top: UK
      } = (0, EK.ab)(QK, VK, XK);
      (0, nK.e)(VK, UK);
      const [, , vK, sK, , tK, RK, cK, PK, uK, YK] = wK, qK = tK > 0 ? AK("cubeWarfareHud:firstTo", {
        target: tK
      }) : AK("cubeWarfareHud:timeLeft");
      return (0, NK.jsxs)("div", {
        ref: rK,
        className: "CubeWarfareScoreBarContainer",
        style: null === UK ? void 0 : {
          top: UK
        },
        children: [(0, NK.jsxs)("div", {
          ref: WK,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === uK[0] && (0, NK.jsx)(iw, {
            myTeam: RK,
            redScore: uK[1],
            blueScore: uK[2],
            leaderboard: aK,
            target: "diamonds" === sK ? tK : 0,
            clock: (0, NK.jsx)(ww, {
              endsAt: iK,
              label: qK
            })
          }), "ffa" === uK[0] && (0, NK.jsx)(pw, {
            myTeam: RK,
            myScore: PK,
            myRank: uK[1],
            playerCount: uK[2],
            leader: uK[3],
            second: uK[4],
            spectating: cK,
            target: tK,
            clock: (0, NK.jsx)(ww, {
              endsAt: iK,
              label: qK
            })
          })]
        }), null !== YK && (0, NK.jsxs)(Kw, {
          children: [(0, NK.jsx)("span", {
            children: AK("cubeWarfareHud:gungameKills", {
              kills: YK[0],
              target: tK
            })
          }), "" !== YK[2] && (0, NK.jsxs)(NK.Fragment, {
            children: [(0, NK.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, NK.jsx)("span", {
              children: AK("cubeWarfareHud:nextWeapon")
            }), (0, NK.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, NK.jsx)(kK.e, {
                itemName: YK[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === YK && "diamonds" === sK && (0, NK.jsxs)(Kw, {
          children: [(0, NK.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, NK.jsx)(kK.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, NK.jsx)("span", {
            children: AK("cubeWarfareHud:collectDiamonds")
          })]
        }), null === YK && "diamonds" !== sK && "tdm" === vK && !cK && (0, NK.jsxs)(Kw, {
          children: [(0, NK.jsx)("span", {
            children: AK("cubeWarfareHud:yourScore")
          }), (0, NK.jsx)("b", {
            children: PK
          })]
        })]
      })
    }));

    function Kw(KK) {
      let {
        children: wK
      } = KK;
      return (0, NK.jsx)(lK.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: wK
      })
    }

    function ww(KK) {
      let {
        endsAt: wK,
        label: iK
      } = KK;
      const pK = (0, sK.j)(wK);
      return (0, NK.jsxs)(lK.d, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, NK.jsx)("div", {
          className: UK()("CubeWarfareClockTime", {
            Urgent: pK < 60
          }),
          children: (0, sK.e)(pK)
        }), (0, NK.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: iK
        })]
      })
    }

    function iw(KK) {
      const {
        t: wK
      } = (0, jK.C)(), iK = wK => KK.leaderboard.filter((KK => KK[2] === wK)), pK = {
        team: "Red",
        name: wK(qK.Red),
        score: KK.redScore,
        members: iK("Red")
      }, aK = {
        team: "Blue",
        name: wK(qK.Blue),
        score: KK.blueScore,
        members: iK("Blue")
      }, [AK, XK] = "Blue" === KK.myTeam ? [aK, pK] : [pK, aK], VK = (iK, pK) => (0, NK.jsxs)(lK.d, {
        level: 3,
        surface: "hud",
        className: UK()("CubeWarfareSide", pK, `Team-${iK.team}`, {
          Mine: iK.team === KK.myTeam
        }),
        style: YK(iK.team, "tdm"),
        children: [iK.team === KK.myTeam && (0, NK.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: wK("shootingOverlays:you")
        }), (0, NK.jsx)("div", {
          className: "CubeWarfareHeads",
          children: iK.members.map((KK => {
            let [wK, , , , , , iK] = KK;
            return (0, NK.jsx)("span", {
              className: UK()("CubeWarfareHead", {
                Dead: !iK
              }),
              children: (0, NK.jsx)(RK.d, {
                playerId: wK
              })
            }, wK)
          }))
        }), (0, NK.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, NK.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, NK.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: iK.name
            })
          }), (0, NK.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: iK.score
          })]
        }), (0, NK.jsx)(aw, {
          score: iK.score,
          target: KK.target
        })]
      });
      return (0, NK.jsxs)(NK.Fragment, {
        children: [VK(AK, "Left"), KK.clock, VK(XK, "Right")]
      })
    }

    function pw(KK) {
      var wK;
      const {
        t: iK
      } = (0, jK.C)(), pK = (0, RK.n)(), aK = null !== (wK = KK.second) && void 0 !== wK ? wK : KK.spectating || KK.playerCount > 1 ? KK.leader : null;
      return (0, NK.jsxs)(NK.Fragment, {
        children: [!KK.spectating && (0, NK.jsxs)(lK.d, {
          level: 3,
          surface: "hud",
          className: UK()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, cK.db)(KK.myTeam)
          },
          children: [(0, NK.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: iK("shootingOverlays:you")
          }), (0, NK.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, NK.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, NK.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: iK("cubeWarfareHud:rank", {
                  rank: KK.myRank
                })
              })
            }), (0, NK.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: KK.myScore
            })]
          }), (0, NK.jsx)(aw, {
            score: KK.myScore,
            target: KK.target
          })]
        }), KK.clock, null !== aK && (0, NK.jsxs)(lK.d, {
          level: 3,
          surface: "hud",
          className: UK()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, NK.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, NK.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, NK.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== KK.second ? iK("cubeWarfareHud:second") : iK("cubeWarfareHud:leader")
              }), (0, NK.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: pK(aK[1])
              })]
            }), (0, NK.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: aK[2]
            })]
          }), (0, NK.jsx)(aw, {
            score: aK[2],
            target: KK.target
          })]
        })]
      })
    }

    function aw(KK) {
      let {
        score: wK,
        target: iK
      } = KK;
      return (0, NK.jsx)("div", {
        className: UK()("CubeWarfareStrip", {
          Progress: iK > 0
        }),
        children: iK > 0 && (0, NK.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,wK/iK)})`
          }
        })
      })
    }
    var Aw = iK(42830);
    const Xw = (0, pK.memo)((function(KK) {
      let {
        wire: wK
      } = KK;
      const {
        isTouchScreen: iK
      } = (0, xK.t)(["isTouchScreen"]);
      return iK ? (0, NK.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, NK.jsx)(Vw, {
          wire: wK,
          touch: !0
        })
      }) : (0, NK.jsx)(Aw.g, {
        placement: "bottomLeft",
        children: (0, NK.jsx)(Vw, {
          wire: wK
        })
      })
    }));

    function Vw(KK) {
      let {
        wire: wK,
        touch: iK = !1
      } = KK;
      const {
        t: pK
      } = (0, jK.C)(), aK = wK[11], AK = wK[12], XK = AK.findIndex((KK => {
        let [, wK] = KK;
        return aK < wK
      }));
      return (0, NK.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, NK.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, NK.jsx)(vK.b, {
            name: "crosshairs"
          }), aK]
        }), AK.map(((KK, wK) => {
          let [VK, rK, QK, WK, sK] = KK;
          const jK = aK >= rK,
            tK = 0 === wK ? 0 : AK[wK - 1][1],
            RK = jK ? 1 : wK === XK ? Math.max(0, (aK - tK) / (rK - tK)) : 0;
          return (0, NK.jsxs)("div", {
            className: UK()("CubeWarfarePerk", {
              Active: sK,
              Reached: jK,
              Next: wK === XK
            }),
            children: [(0, NK.jsxs)(lK.d, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!jK && (0, NK.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${RK})`
                }
              }), (0, NK.jsx)(vK.b, {
                name: WK || "lock"
              })]
            }), (0, NK.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, NK.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: QK || pK("cubeWarfareHud:tier", {
                  tier: VK
                })
              }), (0, NK.jsxs)("small", {
                children: [jK && pK(sK ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !jK && !iK && pK("cubeWarfareHud:toGo", {
                  count: rK - aK
                }), !jK && iK && (0, NK.jsxs)(NK.Fragment, {
                  children: [(0, NK.jsx)(vK.b, {
                    name: "crosshairs"
                  }), " ", rK]
                })]
              })]
            })]
          }, VK)
        }))]
      })
    }
    var rw = iK(66173);
    const Qw = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Ww(KK) {
      let {
        store: wK
      } = KK;
      const iK = jw((0, hK.d)(wK, "kill"), 2500),
        pK = (0, RK.n)();
      return iK ? (0, NK.jsx)(vw, {
        victimName: pK(iK.wire[2]),
        headshot: iK.wire[4],
        killsThisLife: iK.wire[5],
        gold: iK.wire[6]
      }, iK.seq) : null
    }

    function Uw(KK) {
      let {
        store: wK
      } = KK;
      const iK = jw((0, hK.d)(wK, "tier"), 3500);
      return iK ? (0, NK.jsx)(sw, {
        tier: iK.wire[1],
        perk: iK.wire[2],
        icon: iK.wire[3]
      }, iK.seq) : null
    }

    function vw(KK) {
      let {
        victimName: wK,
        headshot: iK,
        killsThisLife: pK,
        gold: aK
      } = KK;
      const {
        t: AK
      } = (0, jK.C)(), XK = Qw[Math.min(pK, Qw.length - 1)];
      return (0, NK.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [XK && (0, NK.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: AK(XK)
        }), (0, NK.jsxs)(lK.d, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, NK.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: AK("cubeWarfareHud:eliminated")
          }), (0, NK.jsx)("span", {
            className: "CubeWarfareKillName",
            children: wK
          })]
        }), (0, NK.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [aK > 0 && (0, NK.jsxs)(lK.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${aK}`, (0, NK.jsx)(vK.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), iK && (0, NK.jsxs)(lK.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, NK.jsx)(vK.b, {
              name: "crosshairs"
            }), AK("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function sw(KK) {
      let {
        tier: wK,
        perk: iK,
        icon: pK
      } = KK;
      const {
        t: aK
      } = (0, jK.C)();
      return (0, NK.jsxs)(lK.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, NK.jsx)(lK.d, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, NK.jsx)(vK.b, {
            name: pK || "crosshairs"
          })
        }), (0, NK.jsxs)("div", {
          children: [(0, NK.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: aK("cubeWarfareHud:tierReached", {
              tier: wK
            })
          }), (0, NK.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: iK ? aK("cubeWarfareHud:perkActive", {
              perk: iK
            }) : aK("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function jw(KK, wK) {
      return (0, rw.c)(KK ? KK.at + wK : 0), KK && performance.now() - KK.at < wK ? KK : null
    }

    function tw() {
      var KK, wK;
      const iK = null === (KK = (0, zK.h)("currencyAmounts")) || void 0 === KK || null === (wK = KK.gold) || void 0 === wK ? void 0 : wK.amount,
        [aK, AK] = (0, pK.useState)(0),
        XK = (0, pK.useRef)(iK);
      return (0, pK.useEffect)((() => {
        void 0 !== iK && void 0 !== XK.current && iK > XK.current && AK((KK => KK + 1)), XK.current = iK
      }), [iK]), void 0 === iK ? null : (0, NK.jsx)(Aw.g, {
        placement: "statBars",
        children: (0, NK.jsxs)(lK.d, {
          level: 3,
          surface: "hud",
          className: UK()("CubeWarfareWallet SmallTextBold", {
            Bump: aK > 0
          }),
          children: [(0, NK.jsx)(vK.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), iK]
        }, aK)
      })
    }

    function Rw(KK) {
      let {
        endsAt: wK
      } = KK;
      return 0 === wK ? null : (0, NK.jsx)(uw, {
        endsAt: wK
      }, wK)
    }

    function Pw(KK) {
      let {
        endsAt: wK
      } = KK;
      return (0, rw.c)(wK), wK <= performance.now() ? null : (0, NK.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function uw(KK) {
      let {
        endsAt: wK
      } = KK;
      const {
        t: iK
      } = (0, jK.C)(), [aK] = (0, pK.useState)((() => Math.max(0, wK - performance.now())));
      return (0, rw.c)(wK), wK <= performance.now() ? null : (0, NK.jsxs)(lK.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, NK.jsx)(vK.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, NK.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [iK("cubeWarfareHud:spawnProtected"), (0, NK.jsx)("small", {
            children: iK("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, NK.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${aK}ms`
          }
        })]
      })
    }
    var Yw = iK(66165),
      qw = iK(2720);
    const gw = KK => {
      var wK;
      const iK = null === (wK = KK.attributes.customAttributes) || void 0 === wK ? void 0 : wK.shotsLeft;
      return "number" === typeof iK && KK.clipSize ? (0, NK.jsx)(Iw, {
        item: KK,
        shotsLeft: iK,
        clipSize: KK.clipSize
      }) : null
    };

    function Iw(KK) {
      let {
        item: wK,
        shotsLeft: iK,
        clipSize: aK
      } = KK;
      const {
        t: AK
      } = (0, jK.C)(), XK = function(KK, wK, iK) {
        const [aK, AK] = (0, pK.useState)(null), XK = (0, pK.useRef)(KK), VK = (0, pK.useRef)(0);
        return (0, yK.f)("middleScreenBarInitiate", (KK => {
          let {
            duration: iK
          } = KK;
          iK >= 400 && XK.current < wK && AK({
            key: ++VK.current,
            ms: iK
          })
        })), (0, yK.f)("middleScreenBarRemove", (() => {
          AK(null)
        })), (0, pK.useEffect)((() => {
          const wK = KK > XK.current;
          XK.current = KK, wK && AK(null)
        }), [KK]), (0, pK.useEffect)((() => {
          AK(null)
        }), [iK]), (0, pK.useEffect)((() => {
          if (!aK) return;
          const KK = window.setTimeout((() => {
            AK(null)
          }), aK.ms);
          return () => {
            window.clearTimeout(KK)
          }
        }), [aK]), aK
      }(iK, aK, wK.instance), VK = iK <= Math.ceil(.25 * aK);
      return (0, NK.jsx)(Aw.g, {
        placement: "statBars",
        children: (0, NK.jsxs)(lK.d, {
          level: 3,
          surface: "hud",
          className: UK()("CubeWarfareAmmo", {
            Low: VK,
            Reloading: null !== XK
          }),
          children: [null === XK && (0, NK.jsxs)(NK.Fragment, {
            children: [(0, NK.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: iK
            }), (0, NK.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${aK}`
            })]
          }), null !== XK && (0, NK.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [AK("cubeWarfareHud:reloading"), (0, NK.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${XK.ms}ms`
              }
            }, XK.key)]
          }), (0, NK.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, NK.jsx)(kK.e, {
              itemName: wK.name,
              amount: 0,
              gunTransform: "none"
            })
          }), VK && null === XK && (0, NK.jsx)(qw.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Lw(KK) {
      let {
        store: wK
      } = KK;
      const iK = (0, hK.d)(wK, "hud"),
        aK = (0, hK.d)(wK, "leaderboard"),
        AK = (0, RK.m)();
      ! function(KK) {
        (0, pK.useEffect)((() => {
          const wK = (0, GK.A)({
              headshot: (wK, iK) => {
                var pK;
                const aK = performance.now(),
                  AK = KK.get("killfeed").findLast((KK => {
                    let {
                      at: pK,
                      wire: AK
                    } = KK;
                    return AK[0] === wK && AK[1] === iK && aK - pK < 3e3
                  }));
                return null !== (pK = null === AK || void 0 === AK ? void 0 : AK.wire[3]) && void 0 !== pK && pK
              },
              streakLabel: KK => `\xd7${KK}`
            }),
            iK = (0, GK.x)(gw);
          return () => {
            wK(), iK()
          }
        }), [KK])
      }(wK);
      const XK = iK.wire;
      if (!XK || "match" !== XK[1] || AK) return null;
      const VK = !XK[7];
      return (0, NK.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, NK.jsx)(BK, {
          wire: XK,
          endsAt: iK.endsAt,
          leaderboard: aK
        }), VK && (0, NK.jsxs)(NK.Fragment, {
          children: [(0, NK.jsx)(Xw, {
            wire: XK
          }), (0, NK.jsx)(Hw, {
            store: wK,
            protectionEndsAt: iK.spawnProtectionEndsAt
          }), (0, NK.jsx)(tw, {}), (0, NK.jsx)(Pw, {
            endsAt: iK.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Hw(KK) {
      let {
        store: wK,
        protectionEndsAt: iK
      } = KK;
      const {
        isTouchScreen: pK
      } = (0, xK.t)(["isTouchScreen"]), aK = (0, yK.i)("aimingOverlay", "none"), AK = (0, NK.jsx)(Rw, {
        endsAt: iK
      }), XK = (0, NK.jsx)(Uw, {
        store: wK
      }), VK = (0, NK.jsx)(Ww, {
        store: wK
      });
      if (!pK) return (0, NK.jsxs)(Yw.d, {
        place: "OverHotbar",
        children: [AK, XK, VK]
      });
      const rK = "sniper" === aK;
      return (0, NK.jsxs)(NK.Fragment, {
        children: [(0, NK.jsxs)(Yw.d, {
          place: "AboveCrosshair",
          hidden: rK,
          children: [AK, VK]
        }), (0, NK.jsx)(Yw.d, {
          place: "BelowCrosshair",
          hidden: rK,
          children: XK
        })]
      })
    }
    var hw = iK(66185),
      Nw = iK(438),
      bw = iK(1342),
      Cw = iK(1974),
      Dw = iK(66188),
      Jw = iK(66179);

    function Mw(KK) {
      var wK;
      let {
        store: iK,
        variation: pK,
        state: aK
      } = KK;
      const {
        t: AK
      } = (0, jK.C)(), XK = (0, hK.d)(iK, "death"), VK = (0, hK.d)(iK, "leaderboard"), rK = (0, RK.n)(), QK = (0, Jw.h)(XK, aK.alive), [, WK, UK, sK, tK, cK, YK, qK, gK] = null !== QK && void 0 !== QK ? QK : [], IK = "player" === WK && "" !== UK, LK = null === (wK = VK.find((KK => KK[0] === UK))) || void 0 === wK ? void 0 : wK[2];
      return (0, NK.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": IK && LK ? uK(LK, pK) : void 0
        },
        children: [(0, NK.jsx)(Dw.b, {
          killerId: IK && null !== UK && void 0 !== UK ? UK : null,
          eyebrow: IK && AK(`${PK}killedBy`),
          title: IK ? rK(null !== sK && void 0 !== sK ? sK : "") : AK(Ow(WK)),
          detail: tK && (0, NK.jsxs)(NK.Fragment, {
            children: [(0, NK.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, NK.jsx)(kK.e, {
                itemName: tK,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, NK.jsx)("span", {
              children: tK
            }), cK && (0, NK.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, NK.jsx)(vK.b, {
                name: "crosshairs"
              }), " ", AK(`${PK}headshot`)]
            })]
          }),
          state: aK
        }), QK && (0, NK.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, NK.jsx)(RK.j, {
            surface: "card",
            value: String(YK),
            label: AK(`${PK}killsThisLife`)
          }), (0, NK.jsx)(RK.j, {
            surface: "card",
            icon: (0, NK.jsx)(vK.b, {
              name: "crosshairs"
            }),
            value: String(qK),
            label: AK(`${PK}streakPoints`)
          }), (0, NK.jsx)(RK.j, {
            surface: "card",
            icon: (0, NK.jsx)(vK.b, {
              name: "coins"
            }),
            value: `+${gK}`,
            label: AK(`${PK}goldEarned`),
            gold: !0
          })]
        }), (0, NK.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, NK.jsx)(Cw.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              bw.h.openPage(Nw.q.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, NK.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [AK(`${PK}changeLoadout`), (0, NK.jsx)(qw.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, NK.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: aK.status
          })]
        })]
      })
    }

    function Ow(KK) {
      switch (KK) {
        case "self":
          return `${PK}diedSelf`;
        case "void":
          return `${PK}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var dw = iK(2796);
    const fw = [1, 0, 2],
      ew = [`${PK}place1`, `${PK}place2`, `${PK}place3`],
      ow = [`${PK}place1Short`, `${PK}place2Short`, `${PK}place3Short`],
      Fw = {
        streak: `${PK}reasonTimeUp_streak`,
        diamonds: `${PK}reasonTimeUp_diamonds`,
        kills: `${PK}reasonTimeUp_kills`
      },
      Zw = {
        streak: null,
        diamonds: `${PK}reasonTarget_diamonds`,
        kills: `${PK}reasonTarget_kills`
      };

    function xw(KK) {
      let {
        store: wK
      } = KK;
      const iK = (0, hK.d)(wK, "roundEnd"),
        pK = (0, hK.d)(wK, "hud").wire,
        aK = (0, dw.k)("localPlayerAlive"),
        AK = (0, sK.j)(iK.lobbyAt),
        XK = (0, RK.m)();
      return "roundEnd" !== iK.wire[0] || !pK || !aK || AK <= 0 || XK ? null : (0, NK.jsx)(yw, {
        wire: iK.wire,
        hud: pK,
        lobbyAt: iK.lobbyAt,
        secondsLeft: AK
      }, iK.lobbyAt)
    }
    const yw = (0, pK.memo)((function(KK) {
      let {
        wire: wK,
        hud: iK,
        lobbyAt: aK,
        secondsLeft: AK
      } = KK;
      const {
        t: XK
      } = (0, jK.C)(), [VK] = (0, pK.useState)((() => Math.max(0, aK - performance.now()))), rK = (0, RK.n)(), [, QK, WK, sK, , tK, cK, uK, gK, IK, , LK, hK, bK, CK, DK, JK, MK] = wK, [, , OK, dK, , fK, eK, oK] = iK, FK = "tdm" === OK, ZK = KK => KK === eK ? XK(`${PK}teamYours`, {
        team: XK(qK[KK])
      }) : XK(qK[KK]);
      return (0, NK.jsxs)("div", {
        className: UK()("ShootingResults", "win" === QK ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${MK}ms`,
          "--lobbyElapsedMs": `${Math.max(0,MK-VK)}ms`
        },
        children: [(0, NK.jsx)(RK.h, {
          children: zw(XK, wK, FK, oK, rK)
        }), (0, NK.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [FK && (0, NK.jsxs)(NK.Fragment, {
            children: [(0, NK.jsx)("span", {
              className: "ShootingResultsTeam",
              children: ZK("Red")
            }), (0, NK.jsx)("b", {
              style: YK("Red", "tdm"),
              children: uK
            }), (0, NK.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, NK.jsx)("b", {
              style: YK("Blue", "tdm"),
              children: gK
            }), (0, NK.jsx)("span", {
              className: "ShootingResultsTeam",
              children: ZK("Blue")
            })]
          }), !FK && ("win" === QK || "" !== tK) && (0, NK.jsxs)(NK.Fragment, {
            children: [(0, NK.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === QK ? XK(`${PK}youWonWith`) : XK(`${PK}playerWonWith`, {
                name: rK(tK)
              })
            }), (0, NK.jsx)("b", {
              style: YK(sK, "ffa"),
              children: IK
            })]
          })]
        }), (0, NK.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Sw(XK, cK, FK, HK(dK), fK)
        }), LK.length > 0 && (0, NK.jsx)("div", {
          className: "ShootingResultsPodium",
          children: fw.filter((KK => KK < LK.length)).map((KK => (0, NK.jsx)(mw, {
            entry: LK[KK],
            place: KK,
            mvp: LK[KK][0] === hK,
            tdm: FK
          }, KK)))
        }), !oK && (0, NK.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, NK.jsx)(RK.j, {
            surface: "hud",
            value: String(bK),
            label: XK(`${PK}kills`)
          }), (0, NK.jsx)(RK.j, {
            surface: "hud",
            value: String(CK),
            label: XK(`${PK}deaths`)
          }), (0, NK.jsx)(RK.j, {
            surface: "hud",
            icon: (0, NK.jsx)(vK.b, {
              name: "crosshairs"
            }),
            value: String(DK),
            label: XK(`${PK}bestStreak`)
          }), (0, NK.jsx)(RK.j, {
            surface: "hud",
            icon: (0, NK.jsx)(vK.b, {
              name: "coins"
            }),
            value: `+${JK}`,
            label: XK(`${PK}goldEarned`),
            gold: !0
          })]
        }), (0, NK.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, NK.jsx)("span", {
            children: XK(`${PK}backToLobby`, {
              seconds: String(AK)
            })
          }), (0, NK.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, NK.jsx)("i", {})
          })]
        })]
      })
    }));

    function zw(KK, wK, iK, pK, aK) {
      const [, AK, XK, VK, , rK] = wK;
      return pK && iK ? KK(`${PK}teamWins`, {
        team: IK(VK) ? KK(qK[VK]) : VK
      }) : pK ? "" === rK ? KK(`${PK}matchOver`) : KK(`${PK}playerWins`, {
        name: aK(rK)
      }) : "win" === AK ? KK(`${PK}victory`) : iK || 0 === XK ? KK(`${PK}defeat`) : XK <= ew.length ? KK(ew[XK - 1]) : KK(`${PK}placeNth`, {
        place: String(XK)
      })
    }

    function Sw(KK, wK, iK, pK, aK) {
      switch (wK) {
        case "timeUp":
          return KK(Fw[pK]);
        case "target": {
          const wK = Zw[pK];
          return wK && aK > 0 ? KK(wK, {
            target: String(aK)
          }) : KK(`${PK}reasonTarget`)
        }
        case "lastTeam":
          return KK(iK ? `${PK}reasonLastTeam` : `${PK}reasonLastPlayer`)
      }
    }

    function mw(KK) {
      let {
        entry: wK,
        place: iK,
        mvp: pK,
        tdm: aK
      } = KK;
      const {
        t: AK
      } = (0, jK.C)(), XK = (0, RK.n)(), [VK, rK, QK, WK, sK] = wK, tK = (0, RK.k)();
      return (0, NK.jsxs)(lK.d, {
        level: 3,
        surface: "page",
        className: UK()("ShootingPodiumCard", `Place${iK+1}`, {
          Mvp: pK,
          Mine: VK === tK,
          Team: aK
        }),
        style: aK ? YK(QK, "tdm") : void 0,
        children: [pK && (0, NK.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, NK.jsx)(vK.b, {
            name: "crown"
          })
        }), (0, NK.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, NK.jsx)(RK.d, {
            playerId: VK
          })
        }), (0, NK.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [AK(ow[iK]), pK && ` \xb7 ${AK(`${PK}mvp`)}`]
        }), (0, NK.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: XK(rK)
        }), (0, NK.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: AK(`${PK}podiumStats`, {
            kills: String(WK),
            score: String(sK)
          })
        })]
      })
    }

    function Tw(KK) {
      var wK, iK;
      let {
        store: aK,
        variation: AK
      } = KK;
      const VK = "lobby" !== (null !== (wK = null === (iK = (0, hK.d)(aK, "hud").wire) || void 0 === iK ? void 0 : iK[1]) && void 0 !== wK ? wK : "lobby");
      return (0, hw.d)(VK), (0, pK.useEffect)((() => (0, XK.O)((KK => (0, NK.jsx)(Mw, {
        store: aK,
        variation: AK,
        state: KK
      })))), [aK, AK]), (0, NK.jsx)(xw, {
        store: aK
      })
    }

    function Gw(KK) {
      return (0, NK.jsxs)(NK.Fragment, {
        children: [(0, NK.jsx)(Lw, {
          ...KK
        }), (0, NK.jsx)(Tw, {
          ...KK
        }), (0, NK.jsx)(FK, {
          ...KK
        }), (0, NK.jsx)(mK, {
          ...KK
        })]
      })
    }
    const Ew = "CubeWarfareUi",
      kw = "CubeWarfareFfa",
      lw = function(KK, wK, iK, AK) {
        let {
          localPlayerId: WK
        } = AK;
        const UK = new dK,
          vK = "tdm" === iK ? "tdm" : "ffa";
        let sK = null,
          jK = null,
          tK = null;
        return {
          onCreate: KK => {
            document.body.classList.add(Ew), document.body.classList.toggle(kw, "ffa" === vK), jK = new rK.e(KK, WK), tK = (0, QK.d)(KK), sK = (0, XK.R)((0, pK.createElement)(pK.Fragment, null, (0, pK.createElement)(VK.c, {
              controller: jK
            }), (0, pK.createElement)(Gw, {
              store: UK,
              votes: tK,
              variation: vK
            })), {
              content: (0, pK.createElement)(DK, {
                store: UK,
                variation: vK
              })
            })
          },
          onClose: () => {
            var KK, wK, iK;
            document.body.classList.remove(Ew, kw), null === (KK = sK) || void 0 === KK || KK(), sK = null, null === (wK = jK) || void 0 === wK || wK.dispose(), jK = null, null === (iK = tK) || void 0 === iK || iK.dispose(), tK = null
          },
          onAfterRender: (KK, wK) => {
            var iK;
            null === (iK = jK) || void 0 === iK || iK.frame(wK.cameraHeading)
          },
          onReceivedMessageFromServer: (KK, wK) => {
            if (UK.BU(KK, wK), KK === aK) {
              var iK;
              const KK = UK.get("lobby").wire;
              null === (iK = tK) || void 0 === iK || iK.onCards("lobby" === KK[0] ? KK[9] : [])
            }
          }
        }
      }
  },
  66434: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK = iK(59),
      aK = iK(1368);
    const AK = (0, pK.memo)((function(KK) {
      let {
        controller: wK
      } = KK;
      return (0, aK.jsxs)("div", {
        className: "DamageFeedback",
        ref: wK.bindElement,
        children: [(0, aK.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, aK.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, aK.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66431: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK
    });
    var pK = iK(5008),
      aK = iK(29);
    const AK = "DamageFeedbackArcsShown",
      XK = "DamageFeedbackLowShown",
      VK = .45,
      rK = .2;
    class QK {
      constructor(KK, wK) {
        let {
          arcs: iK = !0,
          edgeGlow: pK = !0,
          lowHealthShade: AK = !0,
          enabled: XK = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = KK, this.localPlayerId = wK, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.cX = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = KK => {
          var wK, iK;
          this.clearHits(), this.root = KK, this.lowLayer = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.querySelector(".DamageFeedbackLow")) && void 0 !== wK ? wK : null, this.arcLayer = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.querySelector(".DamageFeedbackArcs")) && void 0 !== iK ? iK : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: iK,
          edgeGlow: pK,
          lowHealthShade: AK
        }, this.enabled = XK, this.token = aK.m.subscribe("damagedByOtherPlayer", (KK => {
          let {
            direction: wK,
            tX: iK
          } = KK;
          this.onHurt(wK, iK)
        })), this.syncHealth(), this.showBodyClasses()
      }
      kN(KK) {
        KK !== this.enabled && (this.enabled = KK, this.showBodyClasses(), KK || this.clearHits(), this.showRoot())
      }
      frame(KK) {
        this.syncHealth(), this.cameraHeading = KK;
        for (const wK of this.arcs) this.drawArcAngle(wK)
      }
      dispose() {
        aK.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(AK, XK)
      }
      showBodyClasses() {
        document.body.classList.toggle(AK, this.enabled && this.parts.arcs), document.body.classList.toggle(XK, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var KK;
        const wK = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          iK = null !== (KK = null === wK || void 0 === wK ? void 0 : wK.watchingId) && void 0 !== KK ? KK : null;
        iK !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = iK);
        const aK = (0, pK.f)(wK, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          AK = (0, pK.f)(wK, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          XK = (0, pK.f)(wK, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(aK, this.readHealth) && Object.is(AK, this.readShield) && Object.is(XK, this.readMaxHealth)) return;
        if (this.readHealth = aK, this.readShield = AK, this.readMaxHealth = XK, null === aK || void 0 === aK || !XK) return this.lastHealthPool = null, this.maxHealth = null, this.cX = 1, this.dead = !1, void this.drawLow();
        const VK = aK + (null !== AK && void 0 !== AK ? AK : 0);
        if (null !== this.lastHealthPool && VK < this.lastHealthPool) {
          const KK = performance.now(),
            wK = (this.lastHealthPool - VK) / XK;
          this.lastDrop = KK - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + wK,
            at: this.lastDrop.at
          } : {
            frac: wK,
            at: KK
          }
        }
        this.dead = aK <= 0, this.dead && this.clearHits(), this.lastHealthPool = VK, this.maxHealth = XK, this.cX = aK > 0 ? aK / XK : 1, this.drawLow()
      }
      onHurt(KK, wK) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const iK = Math.min(1, this.takeDamageFrac(wK) / .3);
        null !== KK && this.parts.arcs && this.showArc(KK, iK), this.parts.edgeGlow && this.flashEdge(null === KK ? null : KK - this.cameraHeading, .4 + .6 * iK)
      }
      takeDamageFrac(KK) {
        if (void 0 !== KK && this.maxHealth) return KK / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: wK
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, wK
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const KK = UK((VK - this.cX) / .25),
          wK = UK((rK - this.cX) / .15000000000000002),
          iK = this.cX < VK;
        this.lowLayer.classList.toggle("Active", iK), this.lowLayer.classList.toggle("Critical", this.cX < rK), this.lowLayer.style.opacity = String(iK ? .55 + .3 * KK + .15 * wK : 0)
      }
      showArc(KK, wK) {
        var iK, pK;
        if (!this.arcLayer) return;
        let aK = this.arcs.find((wK => WK(wK.direction, KK) < .6));
        if (!aK) {
          const wK = document.createElement("div");
          wK.className = "DamageFeedbackArc", wK.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(wK), aK = {
            element: wK,
            direction: KK,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(aK)
        }
        aK.direction = KK, this.drawArcAngle(aK);
        const AK = aK.fade ? Number(getComputedStyle(aK.element).opacity) : 0;
        null === (iK = aK.fade) || void 0 === iK || iK.cancel(), null === (pK = aK.pop) || void 0 === pK || pK.cancel(), aK.element.style.opacity = "1";
        const XK = aK.element.animate([{
          opacity: AK
        }, {
          opacity: 1
        }], 144);
        aK.fade = XK, aK.pop = aK.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * wK
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const VK = aK;
        XK.onfinish = () => {
          if (VK.fade !== XK) return;
          const KK = VK.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          KK.startTime = XK.startTime, VK.fade = KK, KK.onfinish = () => {
            VK.fade === KK && (VK.element.remove(), vK(this.arcs, VK))
          }
        }
      }
      drawArcAngle(KK) {
        const wK = KK.direction - this.cameraHeading;
        (null === KK.drawnAngle || Math.abs(wK - KK.drawnAngle) > .005) && (KK.drawnAngle = wK, KK.element.style.rotate = `${wK}rad`)
      }
      flashEdge(KK, wK) {
        var iK, pK, aK;
        if (!this.root) return;
        let AK = this.flashes.find((wK => null === wK.angle || null === KK ? wK.angle === KK : WK(wK.angle, KK) < .5));
        if (!AK) {
          const wK = document.createElement("div");
          wK.className = "DamageFeedbackFlash";
          const iK = wK.appendChild(document.createElement("div"));
          iK.className = "DamageFeedbackFlashGlow", this.root.insertBefore(wK, this.arcLayer), AK = {
            element: wK,
            glow: iK,
            angle: KK,
            level: 0,
            animation: null
          }, this.flashes.push(AK)
        }
        const XK = null === (iK = AK.animation) || void 0 === iK || null === (pK = iK.effect) || void 0 === pK ? void 0 : pK.getComputedTiming().progress,
          VK = null === XK || void 0 === XK ? 0 : AK.level * (1 - XK);
        AK.level = Math.min(1, Math.max(wK, VK + .6 * wK)), AK.angle = KK;
        const {
          x: rK,
          y: QK,
          rx: UK,
          ry: sK
        } = function(KK, wK) {
          const iK = window.innerWidth,
            pK = window.innerHeight;
          if (null === KK) return {
            x: iK / 2,
            y: pK / 2,
            rx: 0,
            ry: 0
          };
          const aK = Math.sin(KK),
            AK = -Math.cos(KK),
            XK = iK / 2 / Math.max(1e-6, Math.abs(aK)),
            VK = pK / 2 / Math.max(1e-6, Math.abs(AK)),
            rK = Math.min(XK, VK),
            QK = Math.round(iK / 2 + aK * rK),
            WK = Math.round(pK / 2 + AK * rK),
            UK = pK / 100 * (.85 + .25 * wK),
            vK = XK <= VK,
            sK = Math.round((vK ? 30 : 74) * UK),
            jK = Math.round((vK ? 58 : 26) * UK);
          return {
            x: QK,
            y: WK,
            rx: sK,
            ry: jK
          }
        }(KK, AK.level), {
          style: jK
        } = AK.glow;
        AK.glow.classList.toggle("Everywhere", null === KK), jK.setProperty("--glowX", `${rK}px`), jK.setProperty("--glowY", `${QK}px`), jK.setProperty("--glowRx", `${UK}px`), jK.setProperty("--glowRy", `${sK}px`), AK.element.style.transformOrigin = `${rK}px ${QK}px`, null === (aK = AK.animation) || void 0 === aK || aK.cancel();
        const tK = AK.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: AK.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * AK.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * AK.level
        });
        AK.animation = tK;
        const RK = AK;
        tK.onfinish = () => {
          RK.animation === tK && (RK.element.remove(), vK(this.flashes, RK))
        }
      }
      clearHits() {
        for (const pK of this.arcs) {
          var KK, wK;
          null === (KK = pK.fade) || void 0 === KK || KK.cancel(), pK.fade = null, null === (wK = pK.pop) || void 0 === wK || wK.cancel(), pK.element.remove()
        }
        this.arcs.length = 0;
        for (const pK of this.flashes) {
          var iK;
          null === (iK = pK.animation) || void 0 === iK || iK.cancel(), pK.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function WK(KK, wK) {
      return Math.abs(Math.atan2(Math.sin(KK - wK), Math.cos(KK - wK)))
    }

    function UK(KK) {
      return Math.max(0, Math.min(1, KK))
    }

    function vK(KK, wK) {
      const iK = KK.indexOf(wK); - 1 !== iK && KK.splice(iK, 1)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);