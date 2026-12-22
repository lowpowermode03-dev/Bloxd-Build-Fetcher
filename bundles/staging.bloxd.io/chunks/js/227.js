export const id = 227;
export const ids = [227];
export const modules = {
  39383: (II, LI, eI) => {
    eI.d(LI, {
      b: () => CI,
      f: () => mI,
      j: () => wI
    });
    var AI = eI(73),
      XI = eI(435),
      aI = eI(4126),
      KI = eI(1533),
      SI = eI(1853),
      fI = eI(1771),
      GI = eI(1438),
      uI = eI(26),
      yI = eI(1326),
      TI = eI(39386),
      HI = eI(9928),
      vI = eI(39389);
    const cI = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function JI(II, LI) {
      const eI = 0 === II.kills ? null : LI(1 === II.kills && II.finalKill ? "postMatch:potgFinalKill" : cI[Math.min(II.kills, cI.length - 1)]);
      if (0 === II.beds) return null !== eI && void 0 !== eI ? eI : "";
      if (null === eI) return 1 === II.beds ? LI("postMatch:potgBedBreak") : LI("postMatch:potgBedBreaks", {
        count: String(II.beds)
      });
      const AI = 1 === II.beds ? LI("postMatch:potgBedBreakJoined") : LI("postMatch:potgBedBreaks", {
        count: String(II.beds)
      });
      return LI("postMatch:potgKillsAndBeds", {
        kills: eI,
        beds: AI
      })
    }
    var BI = eI(39397),
      hI = eI(1336);
    let pI = null;
    const zI = new Set;

    function dI() {
      const II = wI(),
        LI = function() {
          const [II, LI] = (0, AI.useState)(pI);
          return (0, AI.useEffect)((() => {
            const II = () => {
              LI(pI)
            };
            return zI.add(II), II(), () => {
              zI.delete(II)
            }
          }), []), II
        }(),
        eI = (0, BI.l)(),
        XI = (0, TI.b)(),
        {
          isUiHidden: aI
        } = (0, uI.n)(["isUiHidden"]);
      return null === II || LI === II.key || eI || XI || aI ? null : II
    }

    function CI() {
      const II = dI(),
        LI = function() {
          const {
            isTouchScreen: II,
            menuStack: LI
          } = (0, uI.n)(["isTouchScreen", "menuStack"]);
          return !II && (0, yI.f)(LI) && !(0, yI.i)(LI, XI.r.SHOP) && !(0, yI.i)(LI, XI.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: eI
        } = (0, uI.n)(["crosshairGameView"]);
      return null === II || !LI || eI ? null : (0, hI.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, hI.jsx)(mI, {
          offer: II,
          close: () => {
            ! function(II) {
              pI = II;
              for (const LI of zI) LI()
            }(II.key)
          }
        })
      })
    }

    function wI() {
      const II = (0, aI.j)("matchReplay");
      return null !== II && (0, HI.f)(II.key) ? null : II
    }

    function mI(II) {
      let {
        offer: LI,
        close: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return (0, hI.jsxs)(KI.b, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== LI.play && (0, hI.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, hI.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: AI("postMatch:playOfTheGame", {
              name: LI.play.name
            })
          }), (0, hI.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: JI(LI.play, AI)
          })]
        }), (0, hI.jsxs)(SI.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var II, eI;
            (0, HI.m)(LI.key, null !== (II = null === (eI = LI.play) || void 0 === eI ? void 0 : eI.playerEntityId) && void 0 !== II ? II : null).catch(vI.c)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, hI.jsx)(fI.d, {
            name: "play"
          }), " ", null !== LI.play ? AI("postMatch:watch") : AI("postMatch:watchMatch")]
        }), void 0 !== eI && (0, hI.jsx)(SI.i, {
          className: "MatchReplayCardClose",
          onClick: eI,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39397: (II, LI, eI) => {
    eI.d(LI, {
      e: () => JI,
      h: () => BI,
      l: () => fI,
      m: () => uI,
      n: () => TI,
      o: () => cI
    });
    var AI = eI(73),
      XI = eI(1570),
      aI = eI(26);
    let KI = !1;
    const SI = new XI.d;

    function fI() {
      const [II, LI] = (0, AI.useState)(KI);
      return (0, AI.useEffect)((() => (LI(KI), SI.add(LI))), []), II
    }
    const GI = 800;

    function uI(II) {
      return pI(II + GI)
    }
    const yI = 600;

    function TI(II) {
      return pI(II + yI)
    }
    let HI = 0,
      vI = 0;

    function cI(II) {
      (0, AI.useEffect)((() => {
        if (II) return hI(HI + 1, vI), () => {
          hI(HI - 1, vI)
        }
      }), [II])
    }

    function JI(II) {
      (0, AI.useEffect)((() => {
        if (II) return aI.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          aI.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [II])
    }

    function BI(II) {
      (0, AI.useEffect)((() => {
        if (II) return hI(HI, vI + 1), () => {
          hI(HI, vI - 1)
        }
      }), [II])
    }

    function hI(II, LI) {
      HI = II, vI = LI, aI.e.set({
        isUiHiddenByPostMatch: II > 0
      });
      const eI = II + LI > 0;
      eI !== KI && (KI = eI, SI.forEach((II => {
        II(eI)
      })))
    }

    function pI(II) {
      const [LI, eI] = (0, AI.useState)(null);
      return (0, AI.useEffect)((() => {
        const LI = II - performance.now();
        if (LI <= 0) return void eI(II);
        const AI = window.setTimeout((() => {
          eI(II)
        }), LI);
        return () => {
          window.clearTimeout(AI)
        }
      }), [II]), LI === II || performance.now() >= II
    }
  },
  39389: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      c: () => SI,
      f: () => KI
    });
    var AI = eI(1736),
      XI = eI(9938);
    const aI = "Failed to load recording";

    function KI(II, LI, eI) {
      var aI;
      console.error(LI), AI.NotificationProvider.showAlertPopup({
        title: II,
        subtitle: null !== (aI = (0, XI.h)(LI)) && void 0 !== aI ? aI : eI,
        confirmText: "OK"
      })
    }

    function SI(II) {
      KI(aI, II, XI.b.cantOpen.text)
    }
  },
  39386: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI
    });
    var AI = eI(2593),
      XI = eI(6448);

    function aI() {
      const II = (0, XI.j)(),
        LI = (0, AI.i)("replay", (II => null !== II));
      return II || LI
    }
  },
  42421: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI
    });
    var AI = eI(12602),
      XI = eI(2593),
      aI = eI(1840);

    function KI(II) {
      (0, XI.c)("shotDamageToShow", II);
      const LI = (0, AI.h)(II);
      (0, aI.i)("yourAttackHit", LI), (0, aI.i)("localGunHitmarker", II), (0, aI.i)("damagedByOtherPlayer", LI)
    }
  },
  42387: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI
    });
    var AI = eI(139),
      XI = eI(26),
      aI = eI(2593),
      KI = eI(1702),
      SI = eI(1921);

    function fI() {
      const II = (0, SI.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: LI,
          review: eI
        } = (0, aI.m)("connectedGame");
      return () => {
        eI ? (0, SI.navigateToHomePage)() : (0, KI.qb)((() => {
          (0, XI.m)("inGameReplay"), II((0, AI.d)(LI))
        }), "video_start")
      }
    }
  },
  12776: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI
    });
    var AI = eI(26),
      XI = eI(2951),
      aI = eI(1736),
      KI = eI(1784),
      SI = eI(6509);
    const fI = async () => {
      if ((0, KI.j)()) {
        if (!0 !== await aI.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== AI.e.get("gameState")) return
      }
      const II = await (0, SI.b)();
      "stay" !== II && "inGame" === AI.e.get("gameState") && ("save" === II && (0, SI.f)(), (0, XI.f)())
    }
  },
  65427: (II, LI, eI) => {
    eI.d(LI, {
      b: () => oL
    });
    var AI = eI(73);
    const XI = "bedwarsLobby";
    var aI = eI(4155),
      KI = eI(65430),
      SI = eI(1309),
      fI = eI.n(SI),
      GI = eI(435),
      uI = eI(424),
      yI = eI(703),
      TI = eI(1315),
      HI = eI(12776),
      vI = eI(2593),
      cI = eI(1771),
      JI = eI(2492),
      BI = eI(1853),
      hI = eI(1438),
      pI = eI(65446),
      zI = eI(65453),
      dI = eI(2706),
      CI = eI(42394),
      wI = eI(65455),
      mI = eI(39230),
      UI = eI(1336);
    const sI = "bedwarsOverlays:",
      WI = {
        void: `${sI}diedVoid`,
        fall: `${sI}diedFall`,
        mob: `${sI}diedMob`,
        other: "respawnPage:youDied"
      };

    function FI(II, LI) {
      return II(WI["player" === LI ? "other" : LI])
    }

    function lI(II, LI) {
      const [, eI, AI, XI, aI] = LI;
      return "spectated" === eI ? "" === XI ? II(`${sI}matchOver`) : II(`${sI}teamWins`, {
        team: (0, mI.l)(II, XI)
      }) : "win" === eI ? II(`${sI}victory`) : 0 === AI || aI.length <= 2 ? II(`${sI}defeat`) : II(`${sI}placeTitle`, {
        place: String(AI)
      })
    }

    function nI(II) {
      var LI;
      const eI = null === (LI = (0, wI.f)(II, "hud").wire) || void 0 === LI ? void 0 : LI[0],
        {
          wire: AI,
          lobbyAt: XI
        } = (0, wI.f)(II, "roundEnd"),
        aI = (0, CI.i)(XI) > 0;
      return "ended" === eI && "roundEnd" === AI[0] && "spectated" !== AI[1] && aI ? AI : null
    }

    function DI(II) {
      let {
        result: LI
      } = II;
      const {
        t: eI
      } = (0, hI.C)(), AI = LI[3];
      return (0, UI.jsxs)("div", {
        className: fI()("BedwarsResultHeading", {
          Won: "win" === LI[1]
        }),
        children: [(0, UI.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: lI(eI, LI)
        }), "" !== AI && (0, UI.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, mI.o)(AI),
          children: eI(`${sI}teamWins`, {
            team: (0, mI.l)(eI, AI)
          })
        })]
      })
    }

    function OI(II) {
      let {
        team: LI,
        gone: eI = !1
      } = II;
      return (0, UI.jsx)("span", {
        className: fI()("BedwarsBedIcon", {
          Gone: eI
        }),
        children: (0, UI.jsx)(dI.b, {
          itemName: (0, mI.f)(LI),
          amount: 0
        })
      })
    }

    function MI(II) {
      var LI;
      let {
        store: eI,
        titleKey: AI
      } = II;
      const {
        t: XI
      } = (0, hI.C)(), KI = (0, wI.f)(eI, "leaderboard"), SI = (0, wI.f)(eI, "spectators"), uI = (0, zI.q)(), [, yI = "", vI = "", JI = "", , dI = []] = null !== (LI = (0, wI.f)(eI, "hud").wire) && void 0 !== LI ? LI : [], CI = dI.filter((II => II[3] > 0)), WI = (0, mI.H)(CI, JI);
      return (0, UI.jsx)(pI.f, {
        titleId: "bedwarsBoardTitle",
        title: XI(`${sI}${AI}`),
        className: fI()("BedwarsBoard", {
          BedwarsBoardCols3: ZI(dI.length)
        }),
        leading: (0, UI.jsxs)(BI.N, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, HI.d)()
          },
          children: [(0, UI.jsx)(cI.d, {
            name: "arrow-left"
          }), " ", XI(`${sI}leave`)]
        }),
        meta: (0, UI.jsxs)(UI.Fragment, {
          children: [yI && (0, UI.jsx)("span", {
            children: yI
          }), vI && (0, UI.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: vI
          })]
        }),
        footer: (0, UI.jsxs)(UI.Fragment, {
          children: [(0, UI.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: SI.length > 0 && (0, UI.jsxs)(UI.Fragment, {
              children: [(0, UI.jsx)(cI.d, {
                name: "eye"
              }), " ", XI(`${sI}watching`, {
                count: SI.length
              }), " ", (0, UI.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: SI.map(uI).join(", ")
              })]
            })
          }), (0, UI.jsx)(BI.f, {
            onClick: () => {
              (0, aI.m)(), TI.h.openPage(GI.r.LOBBY_LEADERBOARD)
            },
            children: XI(`${sI}lobbyAndPlayers`)
          })]
        }),
        children: WI.map((II => (0, UI.jsx)(NI, {
          team: II,
          mine: II[0] === JI,
          rows: KI.filter((LI => LI[2] === II[0]))
        }, II[0])))
      })
    }

    function NI(II) {
      let {
        team: [LI, eI, AI, , XI],
        mine: aI,
        rows: KI
      } = II;
      const {
        t: SI
      } = (0, hI.C)(), GI = (0, zI.q)(), uI = (0, zI.l)(), yI = (0, vI.m)("lobbyLeaderboardRows"), TI = (0, vI.m)("players"), HI = [{
        key: "name",
        header: (0, UI.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, UI.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, UI.jsx)(OI, {
              team: LI,
              gone: "gone" === eI
            }), (0, mI.l)(SI, LI), aI && (0, UI.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", SI(`${sI}you`)]
            })]
          }), (0, UI.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== eI && (0, UI.jsxs)(UI.Fragment, {
              children: [(0, UI.jsx)(cI.d, {
                name: "check"
              }), " ", SI(`${sI}bed`)]
            }), "gone" === eI && !XI && SI(`${sI}alive`, {
              players: String(AI)
            }), "gone" === eI && XI && SI(`${sI}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, UI.jsx)("abbr", {
          title: SI(`${sI}kills`),
          children: SI(`${sI}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, UI.jsx)("abbr", {
          title: SI(`${sI}finalKills`),
          children: SI(`${sI}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, UI.jsx)("abbr", {
          title: SI(`${sI}bedsBroken`),
          children: SI(`${sI}bedsShort`)
        })
      }];
      return (0, UI.jsx)(pI.d, {
        card: !0,
        className: fI()("BedwarsBoardCard", {
          Mine: aI
        }),
        columns: HI,
        teamStyle: (0, mI.o)(LI),
        rows: KI,
        getRowKey: II => II[0],
        renderRow: II => {
          let [LI, eI, , AI, XI, aI, KI] = II;
          return (0, UI.jsx)(pI.b, {
            playerId: LI,
            name: jI(TI.byId[LI], GI(eI)),
            mine: LI === uI,
            dead: "alive" !== KI,
            note: QI(yI[LI]),
            values: [AI, XI, aI]
          })
        }
      })
    }

    function ZI(II) {
      return 3 === II || 5 === II || 6 === II
    }

    function jI(II, LI) {
      var eI;
      if ((null === II || void 0 === II ? void 0 : II.name) !== LI) return LI;
      const AI = null === (eI = II.cosmetics) || void 0 === eI ? void 0 : eI.nameColour;
      return (0, UI.jsx)(JI.b, {
        text: (0, uI.l)(II.ranks, LI, AI === yI.c ? void 0 : AI)
      })
    }

    function QI(II) {
      var LI, eI;
      const AI = null === II || void 0 === II || null === (LI = II.values) || void 0 === LI ? void 0 : LI.rank,
        XI = null === II || void 0 === II || null === (eI = II.values) || void 0 === eI ? void 0 : eI.mmrDisplay;
      return void 0 === AI || void 0 === XI ? null : (0, UI.jsxs)(UI.Fragment, {
        children: [(0, UI.jsx)(JI.b, {
          text: AI
        }), " \xb7 ", (0, UI.jsx)(JI.b, {
          text: XI
        })]
      })
    }
    var iI = eI(65460);
    const VI = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function EI(II) {
      return `bedwars:${II}`
    }
    class xI extends wI.b {
      constructor() {
        super(EI, {
          hud: {
            wire: null,
            scheduleAt: [],
            shrinkAt: 0,
            matchEventAt: 0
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
          spectators: [],
          finalKills: [],
          bedDestroyed: null,
          teamEliminated: null,
          eliminations: [],
          upgrade: null,
          alarm: null,
          death: null
        })
      }
      Ry(II, LI) {
        switch (II) {
          case "bedwarsHud":
            return this.receiveHud(LI), !0;
          case XI: {
            const II = LI;
            return this.set("lobby", {
              wire: II,
              startsAt: "lobby" === II[0] ? (0, iI.d)(II[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const II = LI;
            return this.set("roundEnd", {
              wire: II,
              lobbyAt: "roundEnd" === II[0] ? performance.now() + II[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [II, eI] = LI;
            return this.set("leaderboard", II), this.set("spectators", eI), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(LI), !0;
          default:
            return !1
        }
      }
      receiveHud(II) {
        var LI, eI;
        const AI = this.get("hud"),
          XI = (null === (LI = AI.wire) || void 0 === LI ? void 0 : LI[0]) === II[0];
        if (AI.wire && !XI && "lobby" === II[0]) {
          for (const II of VI) this.set(II, null);
          this.set("eliminations", [])
        }
        const aI = new Map(XI && AI.wire ? AI.wire[6].map(((II, LI) => {
            let [eI] = II;
            return [eI, AI.scheduleAt[LI]]
          })) : []),
          [KI, SI] = II[7],
          fI = II[8],
          GI = XI ? null === (eI = AI.wire) || void 0 === eI ? void 0 : eI[8] : null,
          uI = null !== fI && (null === GI || void 0 === GI ? void 0 : GI[0]) === fI[0] && GI[1] === fI[1];
        this.set("hud", {
          wire: II,
          scheduleAt: II[6].map((II => {
            var LI;
            let [eI, AI] = II;
            return (0, iI.d)(AI, null !== (LI = aI.get(eI)) && void 0 !== LI ? LI : 0)
          })),
          shrinkAt: "scheduled" === KI ? (0, iI.d)(SI, AI.shrinkAt) : 0,
          matchEventAt: null === fI ? 0 : (0, iI.d)(fI[2], uI ? AI.matchEventAt : 0)
        })
      }
      receiveEvent(II) {
        switch (II[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(II)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(II));
            break;
          case "teamEliminated": {
            const LI = this.entry(II);
            this.set("teamEliminated", LI), this.set("eliminations", [...this.get("eliminations"), LI]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(II));
            break;
          case "alarm":
            this.set("alarm", this.entry(II));
            break;
          case "death":
            this.set("death", this.entry(II))
        }
      }
    }
    var YI = eI(65467),
      rI = eI(65474),
      RI = eI(65500);

    function qI(II) {
      let {
        store: LI,
        votes: eI,
        mode: AI
      } = II;
      const XI = (0, wI.f)(LI, "lobby");
      if ("lobby" !== XI.wire[0]) return null;
      const aI = XI.wire;
      return (0, UI.jsx)(YI.d, {
        status: (0, UI.jsx)(tI, {
          wire: aI,
          startsAt: XI.startsAt
        }),
        cards: aI[7].length > 0 && (0, UI.jsx)(RI.b, {
          maps: aI[7],
          myVoteWeight: aI[8],
          mapAdd: aI[9],
          votes: eI,
          imageDir: AI.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: II => "" === II ? null : II
        })
      })
    }
    const tI = (0, AI.memo)((function(II) {
      let {
        wire: LI,
        startsAt: eI
      } = II;
      const [, AI, , XI, aI, KI, SI] = LI, {
        t: fI
      } = (0, hI.C)();
      return (0, UI.jsxs)(rI.g, {
        waiting: "waiting" === AI,
        startsAt: eI,
        children: [KI.length > 0 && (0, UI.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, UI.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: KI.map((II => {
              let [LI, eI, AI] = II;
              return (0, UI.jsx)(rI.e, {
                className: "BedwarsLobbyPad",
                label: SI === LI ? (0, mI.l)(fI, LI) : void 0,
                title: (0, mI.l)(fI, LI),
                count: eI,
                cap: AI,
                mine: SI === LI,
                style: (0, mI.o)(LI)
              }, LI)
            }))
          }), (0, UI.jsx)(rI.h, {
            onPad: "" !== SI
          })]
        }), 0 === KI.length && (0, UI.jsx)(rI.f, {
          count: XI,
          max: aI
        })]
      })
    }));
    var gI = eI(1840),
      PI = eI(42157),
      bI = eI(26),
      kI = eI(2692),
      oI = eI(1533),
      IL = eI(12858),
      LL = eI(1360),
      eL = eI(1114),
      AL = eI(65509),
      XL = eI(65479),
      aL = eI(65514);

    function KL(II) {
      let {
        moments: LI
      } = II;
      const {
        t: eI
      } = (0, hI.C)(), {
        isTouchScreen: AI
      } = (0, bI.n)(["isTouchScreen"]), {
        bedLost: XI,
        stamp: aI
      } = LI;
      return (0, UI.jsxs)(UI.Fragment, {
        children: [null !== XI && (0, UI.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, XI), null !== aI && (0, UI.jsx)(aL.e, {
          place: AI ? "BelowCrosshair" : "OverHotbar",
          children: (0, UI.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, UI.jsxs)(oI.b, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, UI.jsx)(cI.d, {
                name: "skull"
              }), eI(`${mI.c}finalKill`)]
            }), (0, UI.jsx)("span", {
              className: "SmallTextBold",
              children: aI.victimName
            })]
          }, aI.id)
        })]
      })
    }

    function SL(II) {
      let {
        myTeam: LI
      } = II;
      const {
        t: eI
      } = (0, hI.C)();
      return (0, UI.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, UI.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, UI.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, UI.jsx)(dI.b, {
              itemName: (0, mI.f)(LI),
              amount: 0
            })
          }), eI(`${mI.c}yourBedDestroyed`)]
        }), (0, UI.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: eI(`${mI.c}noMoreRespawns`)
        })]
      })
    }

    function fL(II) {
      let {
        hud: LI,
        wire: eI,
        moments: XI,
        matchEvents: aI,
        onToastsUnder: KI
      } = II;
      const [SI, GI] = (0, AI.useState)(null), [uI, yI] = (0, AI.useState)(null), {
        top: TI
      } = (0, IL.G)(uI, SI), {
        isTouchScreen: HI
      } = (0, bI.n)(["isTouchScreen"]), vI = (0, eL.m)(LL.m) && HI;
      (0, AL.c)(uI, TI), (0, XL.b)(uI, TI, KI);
      const [, , , cI, , JI, BI, hI, pI] = eI, zI = null !== XI.toast && (0, UI.jsx)(vL, {
        toast: XI.toast
      }, `toast-${XI.toast.id}`), dI = "scheduled" === hI[0] && (0 === BI.length || LI.shrinkAt < LI.scheduleAt[0]);
      return (0, UI.jsxs)("div", {
        ref: GI,
        className: "BedwarsTopHud",
        style: null === TI ? void 0 : {
          top: TI
        },
        children: [(0, UI.jsxs)("div", {
          ref: yI,
          className: "BedwarsTopStatus",
          children: [(0, UI.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, mI.H)(JI, cI).map((II => (0, UI.jsx)(GL, {
              team: II,
              mine: II[0] === cI,
              flashing: XI.flashes.has(II[0])
            }, II[0])))
          }), (0, UI.jsxs)("div", {
            className: fI()("BedwarsPhaseRow", {
              Events: aI
            }),
            children: [BI.length > 0 && !dI && (0, UI.jsx)(uL, {
              phase: BI[0][0],
              endsAt: LI.scheduleAt[0]
            }), "collapsing" === hI[0] && (0, UI.jsx)(TL, {
              endsAt: 0
            }), dI && (0, UI.jsx)(TL, {
              endsAt: LI.shrinkAt
            }), null !== pI && (0, UI.jsx)(yL, {
              matchEvent: pI,
              endsAt: LI.matchEventAt
            })]
          }), vI && (0, UI.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, UI.jsx)(vL, {
              toast: HL,
              sizer: !0
            }), zI]
          })]
        }), null !== XI.bedLost && (0, UI.jsx)(SL, {
          myTeam: cI
        }, `bed-${XI.bedLost}`), !vI && zI]
      })
    }

    function GL(II) {
      let {
        team: LI,
        mine: eI,
        flashing: AI
      } = II;
      const {
        t: XI
      } = (0, hI.C)(), {
        isTouchScreen: aI
      } = (0, bI.n)(["isTouchScreen"]), [KI, SI, GI, uI, yI] = LI, TI = "gone" !== SI;
      return (0, UI.jsxs)(oI.b, {
        level: 3,
        className: fI()("BedwarsTeamChip", {
          Mine: eI,
          Out: yI,
          NoBed: !TI && !yI,
          Flash: AI
        }),
        style: (0, mI.o)(KI),
        children: [yI && (0, UI.jsx)(cI.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !yI && TI && (0, UI.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, UI.jsx)(dI.b, {
            itemName: (0, mI.f)(KI),
            amount: 0
          })
        }), !yI && !TI && (0, UI.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: GI
        }), !yI && uI > 1 && (0, UI.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: uI
          }, ((II, LI) => (0, UI.jsx)("i", {
            className: fI()({
              On: LI < GI
            })
          }, LI)))
        }), eI && !aI && (0, UI.jsx)("span", {
          className: "BedwarsYouTag",
          children: XI(`${mI.c}you`)
        })]
      })
    }

    function uL(II) {
      let {
        phase: LI,
        endsAt: eI
      } = II;
      const {
        t: AI
      } = (0, hI.C)(), XI = (0, CI.i)(eI), aI = (0, mI.A)(LI);
      return (0, UI.jsxs)(oI.b, {
        level: 3,
        surface: "hud",
        className: fI()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === LI,
          Pulse: XI <= 10
        }),
        children: [null !== aI && (0, UI.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, UI.jsx)(dI.b, {
            itemName: aI,
            amount: 0
          })
        }), null === aI && (0, UI.jsx)(cI.d, {
          name: (0, mI.z)(LI),
          className: "BedwarsPhaseIcon"
        }), (0, UI.jsx)("span", {
          children: (0, mI.h)(AI, LI)
        }), (0, UI.jsx)("b", {
          children: (0, CI.c)(XI)
        })]
      })
    }

    function yL(II) {
      let {
        matchEvent: LI,
        endsAt: eI
      } = II;
      const {
        t: AI
      } = (0, hI.C)(), XI = (0, CI.i)(eI), [aI, KI, , SI, GI] = LI, uI = AI(`${mI.c}matchEvent_${aI}`), yI = "running" === KI;
      return (0, UI.jsxs)(oI.b, {
        level: 3,
        surface: "hud",
        className: fI()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !yI && XI <= 10
        }),
        style: {
          "--event": GI
        },
        children: [(0, UI.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, UI.jsx)(kI.d, {
            icon: SI,
            style: {
              color: GI,
              fontSize: "1em"
            }
          })
        }), !yI && (0, UI.jsx)("span", {
          children: AI(`${mI.c}matchEventIn`, {
            name: uI
          })
        }), yI && (0, UI.jsxs)(UI.Fragment, {
          children: [(0, UI.jsx)("span", {
            className: "BedwarsEventName",
            children: uI
          }), (0, UI.jsx)(cI.d, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, UI.jsx)("span", {
            className: "BedwarsEventSafe",
            children: AI(`${mI.c}bedsSafe`)
          })]
        }), (0, UI.jsx)("b", {
          children: (0, CI.c)(XI)
        })]
      })
    }

    function TL(II) {
      let {
        endsAt: LI
      } = II;
      const {
        t: eI
      } = (0, hI.C)(), AI = (0, CI.i)(LI);
      return (0, UI.jsxs)(oI.b, {
        level: 3,
        surface: "hud",
        className: fI()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== LI && AI <= 10
        }),
        children: [(0, UI.jsx)(cI.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, UI.jsx)("span", {
          children: eI(0 === LI ? `${mI.c}arenaCollapsing` : `${mI.c}arenaCollapse`)
        }), 0 !== LI && (0, UI.jsx)("b", {
          children: (0, CI.c)(AI)
        })]
      })
    }
    const HL = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, mI.f)("Red"),
      title: "\xa0",
      sub: ""
    };

    function vL(II) {
      let {
        toast: LI,
        sizer: eI = !1
      } = II;
      const {
        accent: AI,
        iconItem: XI,
        icon: aI = "arrow-up",
        title: KI,
        sub: SI
      } = LI, GI = "team" in AI ? AI.team : null;
      return (0, UI.jsxs)(oI.b, {
        level: 3,
        surface: "hud",
        className: fI()("BedwarsToast SmallTextBold", "tone" in AI ? AI.tone : "Team", {
          BedwarsToastSizer: eI
        }),
        style: null === GI ? void 0 : (0, mI.o)(GI),
        "aria-hidden": eI || void 0,
        children: [null !== XI && (0, UI.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, UI.jsx)(dI.b, {
            itemName: XI,
            amount: 0
          })
        }), null === XI && (0, UI.jsx)(cI.d, {
          name: aI,
          className: "BedwarsToastIcon"
        }), (0, UI.jsx)("span", {
          className: "BedwarsToastTitle",
          children: KI
        }), "" !== SI && (0, UI.jsx)("span", {
          className: "BedwarsToastSub",
          children: SI
        })]
      })
    }
    var cL = eI(1326),
      JL = eI(4126),
      BL = eI(42380),
      hL = eI(65518);
    const pL = "BedwarsWalletAboveBars";
    let zL = 1;

    function dL() {
      const II = (0, JL.j)("currencyAmounts");
      return II ? (0, UI.jsx)(BL.h, {
        placement: "statBars",
        children: (0, UI.jsx)(CL, {
          currencies: II
        })
      }) : null
    }

    function CL(II) {
      let {
        currencies: LI
      } = II;
      const [eI, XI] = (0, AI.useState)(null), [aI, KI] = (0, AI.useState)(null), SI = function(II, LI) {
        const [eI, XI] = (0, AI.useState)(!1);
        return (0, AI.useLayoutEffect)((() => {
          const eI = null === II || void 0 === II ? void 0 : II.closest(".BottomScreenStatBarList");
          if (!II || !LI || !eI) return;
          const AI = () => {
            const AI = eI.getBoundingClientRect(),
              aI = eI.querySelector(".BottomScreenStatBarWrapper"),
              KI = AI.left + LI.getBoundingClientRect().width,
              SI = aI ? aI.getBoundingClientRect().left - 8 : AI.right;
            XI(SI - KI < II.scrollWidth)
          };
          AI();
          const aI = new ResizeObserver(AI);
          aI.observe(eI), aI.observe(II), aI.observe(LI);
          const KI = new MutationObserver(AI);
          return KI.observe(eI, {
            childList: !0
          }), () => {
            aI.disconnect(), KI.disconnect()
          }
        }), [II, LI]), (0, AI.useEffect)((() => (document.body.classList.toggle(pL, eI), () => {
          document.body.classList.remove(pL)
        })), [eI]), eI
      }(eI, aI), uI = function(II) {
        const LI = (0, vI.i)("inventory", mI.s),
          eI = (0, AI.useRef)(!1);
        null === LI ? eI.current = !1 : !eI.current && (0, mI.w)(II, LI) && (eI.current = !0);
        const XI = eI.current ? LI : null;
        return (0, AI.useMemo)((() => (0, mI.I)(II, XI)), [II, XI])
      }(LI), yI = function(II) {
        var LI, eI;
        const XI = (0, cL.i)((0, TI.l)(), GI.r.SHOP),
          [aI, KI] = (0, AI.useState)([]),
          SI = (0, AI.useRef)({}),
          fI = (0, AI.useRef)({}),
          uI = (0, AI.useRef)(0);
        (0, AI.useEffect)((() => {
          let LI = !1;
          for (const AI of mI.b) {
            const aI = II[AI],
              KI = SI.current[AI];
            var eI;
            if (SI.current[AI] = aI, void 0 !== KI && aI > KI && !XI) fI.current[AI] = (null !== (eI = fI.current[AI]) && void 0 !== eI ? eI : 0) + aI - KI, LI = !0
          }
          LI && (window.clearTimeout(uI.current), uI.current = window.setTimeout((() => {
            const II = performance.now(),
              LI = mI.b.flatMap((LI => {
                var eI;
                const AI = null !== (eI = fI.current[LI]) && void 0 !== eI ? eI : 0;
                return AI > 0 ? [{
                  id: zL++,
                  currency: LI,
                  amount: AI,
                  until: II + 1200
                }] : []
              }));
            fI.current = {}, KI((eI => [...eI.filter((LI => {
              let {
                until: eI
              } = LI;
              return eI > II
            })), ...LI]))
          }), 600))
        }), [II, XI]), (0, AI.useEffect)((() => () => {
          window.clearTimeout(uI.current)
        }), []);
        const yI = performance.now(),
          HI = aI.filter((II => {
            let {
              until: LI
            } = II;
            return LI > yI
          }));
        return (0, hL.e)(null !== (LI = null === (eI = HI[0]) || void 0 === eI ? void 0 : eI.until) && void 0 !== LI ? LI : 0), HI
      }((0, AI.useMemo)((() => (0, mI.I)(LI, null)), [LI]));
      return (0, UI.jsxs)(UI.Fragment, {
        children: [(0, UI.jsx)("span", {
          ref: KI,
          className: "BedwarsWalletReach"
        }), (0, UI.jsx)("div", {
          ref: XI,
          className: fI()("BedwarsWallet", {
            AboveBars: SI
          }),
          children: mI.b.map((II => {
            const LI = uI[II];
            return (0, UI.jsxs)(oI.b, {
              level: 3,
              surface: "hud",
              className: fI()("BedwarsWalletChip", {
                Zero: 0 === LI
              }),
              children: [(0, UI.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, UI.jsx)(dI.b, {
                  itemName: II,
                  amount: 0
                })
              }), (0, UI.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: LI
              }), yI.filter((LI => LI.currency === II)).map((II => (0, UI.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${II.amount}`
              }, II.id)))]
            }, II)
          }))
        })]
      })
    }
    var wL = eI(42421),
      mL = eI(65523);
    const UL = {
      shown: null,
      waiting: []
    };

    function sL(II) {
      if (II.length <= 4) return II;
      const LI = II.reduce(((II, LI) => LI.at < II.at ? LI : II));
      return II.filter((II => II !== LI))
    }
    let WL = 1;

    function FL(II, LI) {
      var eI, XI;
      const {
        t: aI
      } = (0, hI.C)(), KI = (0, zI.q)(), SI = (0, zI.l)(), [fI, GI] = (0, AI.useState)(UL), uI = (0, AI.useRef)(0), yI = (0, AI.useRef)(0);
      (0, AI.useEffect)((() => {
        if (LI) return () => {
          yI.current = performance.now()
        }
      }), [LI]);
      const [, TI] = (0, AI.useReducer)((II => II + 1), 0), [HI, cI] = (0, AI.useState)(new Map), [JI, BI] = (0, AI.useState)(null), [pI, dI] = (0, AI.useState)(null), CI = (0, AI.useRef)(null);
      CI.current ??= lL(II.get("hud"));
      const wI = II => {
        const LI = performance.now();
        GI((eI => function(II, LI) {
          return {
            ...II,
            waiting: sL([...II.waiting, LI])
          }
        }(eI, {
          ...II,
          id: WL++,
          at: LI
        })))
      };
      (0, wL.e)((() => {
        const II = performance.now(),
          LI = uI.current <= II;
        uI.current = II + 4e3, LI && TI()
      }));
      const UI = II => {
          cI((LI => new Map(LI).set(II, performance.now() + 1600)))
        },
        WI = (0, AI.useRef)(null);
      (0, vI.c)("localPlayerAliveSet", (LI => {
        var eI;
        if (!LI) return void(WI.current ??= performance.now());
        const AI = II.get("death"),
          XI = WI.current;
        if (WI.current = null, null === XI || !AI || !(0, mL.e)(AI.at, XI)) return;
        const [, SI, fI, yI, TI, HI, , , vI] = AI.wire;
        if (vI || "match" !== (null === (eI = II.get("hud").wire) || void 0 === eI ? void 0 : eI[0])) return;
        const cI = "player" === SI && "" !== fI,
          JI = {
            id: WL++,
            at: performance.now(),
            accent: cI ? {
              team: TI
            } : {
              tone: "Red"
            },
            iconItem: cI && "" !== HI ? HI : null,
            icon: "skull",
            title: cI ? aI("respawnPage:killedBy", {
              name: KI(yI)
            }) : FI(aI, SI),
            sub: cI ? HI : "" === yI ? "" : aI(`${sI}lastHitBy`, {
              name: KI(yI)
            })
          };
        uI.current = 0, GI((II => function(II, LI) {
          return {
            shown: {
              toast: LI,
              until: LI.at + 3e3
            },
            waiting: II.waiting
          }
        }(II, JI)))
      })), (0, gI.i)(EI("bedDestroyed"), (II => {
        if (!II) return;
        const [, LI, eI, , AI, , XI] = II.wire;
        XI ? BI({
          until: performance.now() + 2500,
          value: II.seq
        }) : (UI(LI), "phase" !== eI && wI({
          accent: {
            team: LI
          },
          iconItem: (0, mI.f)(LI),
          title: aI(`${mI.c}bedDestroyed`, {
            team: (0, mI.l)(aI, LI)
          }),
          sub: "" === AI ? "" : aI(`${mI.c}byPlayer`, {
            name: KI(AI)
          })
        }))
      })), (0, gI.i)(EI("teamEliminated"), (LI => {
        var eI;
        const AI = null === (eI = II.get("hud").wire) || void 0 === eI ? void 0 : eI[3];
        if (!LI || LI.wire[1] === AI) return;
        const XI = LI.wire[1];
        UI(XI), wI({
          accent: {
            team: XI
          },
          iconItem: (0, mI.f)(XI),
          title: aI(`${mI.c}teamEliminated`, {
            team: (0, mI.l)(aI, XI)
          }),
          sub: ""
        })
      })), (0, gI.i)(EI("finalKills"), (II => {
        const LI = II.at(-1);
        LI && LI.wire[1] === SI && dI({
          until: performance.now() + 1800,
          value: {
            id: LI.seq,
            victimName: KI(LI.wire[5])
          }
        })
      })), (0, gI.i)(EI("upgrade"), (II => {
        if (!II) return;
        const [, LI, eI, AI, XI] = II.wire;
        if (LI === SI) return;
        const fI = (0, mI.p)(aI, AI, XI);
        wI({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === LI ? aI(`${mI.c}upgradeFree`, {
            upgrade: fI
          }) : aI(`${mI.c}upgradeBought`, {
            name: KI(eI),
            upgrade: fI
          }),
          sub: ""
        })
      })), (0, gI.i)(EI("hud"), (II => {
        var LI;
        const eI = lL(II),
          AI = performance.now();
        if ("match" === (null === (LI = II.wire) || void 0 === LI ? void 0 : LI[0]))
          for (const [KI, SI] of null !== (XI = CI.current) && void 0 !== XI ? XI : []) {
            var XI;
            !eI.has(KI) && SI <= AI + 2e3 && wI({
              accent: {
                tone: "bedsGone" === KI ? "Red" : "Cyan"
              },
              iconItem: (0, mI.A)(KI),
              title: (0, mI.h)(aI, KI),
              sub: aI(`${mI.c}phaseReached_${KI}`)
            })
          }
        CI.current = eI
      }));
      const lI = performance.now(),
        nI = uI.current > lI,
        DI = nI || LI,
        {
          shown: OI
        } = fI,
        MI = null !== OI && OI.until > lI;
      (0, AI.useEffect)((() => {
        const II = performance.now();
        GI((eI => function(II, LI, eI) {
          const {
            shown: AI,
            waiting: XI
          } = II, aI = null !== AI && AI.until > LI;
          if (eI > LI) return aI ? {
            shown: null,
            waiting: sL([AI.toast, ...XI])
          } : II;
          if (aI) return II;
          const KI = XI.filter((II => {
            let {
              at: AI
            } = II;
            return LI - Math.max(AI, eI) < 15e3
          }));
          if (0 === KI.length) return null === AI && 0 === XI.length ? II : UL;
          const [SI, ...fI] = KI;
          return {
            shown: {
              toast: SI,
              until: LI + (fI.length > 0 ? 2e3 : 3e3)
            },
            waiting: fI
          }
        }(eI, II, LI ? 1 / 0 : Math.max(uI.current, yI.current))))
      }), [fI, MI, nI, LI]);
      const NI = new Map([...HI].filter((II => {
          let [, LI] = II;
          return LI > lI
        }))),
        ZI = [MI ? OI.until : 0, ...NI.values(), null !== (eI = null === JI || void 0 === JI ? void 0 : JI.until) && void 0 !== eI ? eI : 0, null !== (XI = null === pI || void 0 === pI ? void 0 : pI.until) && void 0 !== XI ? XI : 0, nI && fI.waiting.length > 0 ? uI.current : 0].filter((II => II > lI));
      return (0, hL.e)(ZI.length > 0 ? Math.min(...ZI) : 0), {
        toast: MI && !DI ? OI.toast : null,
        flashes: NI,
        bedLost: JI && JI.until > lI ? JI.value : null,
        stamp: pI && pI.until > lI ? pI.value : null
      }
    }

    function lL(II) {
      var LI, eI;
      return new Map((null !== (LI = null === (eI = II.wire) || void 0 === eI ? void 0 : eI[6]) && void 0 !== LI ? LI : []).map(((LI, eI) => {
        let [AI] = LI;
        return [AI, II.scheduleAt[eI]]
      })))
    }

    function nL(II) {
      let {
        store: LI,
        mode: eI
      } = II;
      const XI = (0, wI.f)(LI, "hud"),
        aI = (0, zI.p)(),
        [KI, SI] = (0, AI.useState)(!1),
        fI = FL(LI, KI),
        {
          t: GI
        } = (0, hI.C)();
      ! function(II, LI) {
        (0, AI.useEffect)((() => (0, PI.w)({
          mark: (eI, AI) => function(II, LI, eI, AI) {
            const XI = null === LI.victim.id ? (0, mI.E)(LI.withItem) : null;
            if (null !== XI) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: AI(`${mI.c}bedRow`, {
                team: (0, mI.l)(AI, XI)
              })
            };
            const aI = LI.killer.id !== LI.victim.id && II.get("leaderboard").some((II => {
              let [eI] = II;
              return eI === LI.killer.id
            }));
            return II.get("finalKills").some((II => {
              let {
                at: AI,
                wire: XI
              } = II;
              return XI[4] === LI.victim.id && (!aI || XI[1] === LI.killer.id) && Math.abs(AI - eI) < 1e3
            })) ? {
              tag: AI(`${mI.c}finalTag`),
              className: null,
              victimName: null
            } : null
          }(II, eI, AI, LI)
        })), [II, LI]), (0, gI.i)(EI("finalKills"), PI.p)
      }(LI, GI);
      const uI = XI.wire;
      if (!uI || "match" !== uI[0] || aI) return null;
      const yI = uI[4];
      return (0, UI.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, UI.jsx)(fL, {
          hud: XI,
          wire: uI,
          moments: fI,
          matchEvents: eI.matchEvents,
          onToastsUnder: SI
        }), !yI && (0, UI.jsxs)(UI.Fragment, {
          children: [eI.wallet && (0, UI.jsx)(dL, {}), (0, UI.jsx)(KL, {
            moments: fI
          })]
        })]
      })
    }
    var DL = eI(65530),
      OL = eI(39397),
      ML = eI(65538);

    function NL(II) {
      var LI;
      let {
        store: eI,
        state: AI,
        noTierLossKey: XI
      } = II;
      const {
        t: aI
      } = (0, hI.C)(), KI = (0, zI.q)(), SI = (0, mL.h)((0, wI.f)(eI, "death"), AI.alive), GI = (0, wI.f)(eI, "hud").wire, uI = nI(eI);
      (0, OL.h)(AI.showing);
      const [, yI = "other", TI = "", HI = "", vI = "", cI = "", JI = []] = null !== SI && void 0 !== SI ? SI : [], BI = "player" === yI && "" !== TI, pI = null === GI || void 0 === GI || null === (LI = GI[5].find((II => {
        let [LI] = II;
        return LI === GI[3]
      }))) || void 0 === LI ? void 0 : LI[1], CI = BI && (0, UI.jsxs)(UI.Fragment, {
        children: [cI && (0, UI.jsxs)(UI.Fragment, {
          children: [(0, UI.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, UI.jsx)(dI.b, {
              itemName: cI,
              amount: 0
            })
          }), (0, UI.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: cI
          }), (0, UI.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, UI.jsx)(OI, {
          team: vI
        }), (0, UI.jsx)("span", {
          children: (0, mI.l)(aI, vI)
        })]
      }), WI = !BI && "" !== HI && aI(`${sI}lastHitBy`, {
        name: KI(HI)
      });
      return (0, UI.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: BI ? (0, mI.o)(vI) : void 0,
        children: [uI && (0, UI.jsx)(oI.b, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, UI.jsx)(DI, {
            result: uI
          })
        }), (0, UI.jsx)(ML.d, {
          killerId: BI ? TI : null,
          eyebrow: BI && aI(`${sI}killedBy`),
          title: BI ? KI(HI) : FI(aI, yI),
          detail: CI || WI,
          state: AI
        }), (0, UI.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [GI && pI && (0, UI.jsxs)(oI.b, {
            as: "span",
            level: 3,
            surface: "card",
            className: fI()("BedwarsDeathChip SmallTextBold", "gone" === pI ? "Bad" : "Good"),
            children: [(0, UI.jsx)(OI, {
              team: GI[3],
              gone: "gone" === pI
            }), aI("gone" === pI ? `${sI}bedGoneLastLife` : `${sI}bedSafe`)]
          }), SI && JI.map((II => (0, UI.jsx)(ZL, {
            loss: II
          }, II[0]))), SI && 0 === JI.length && (0, UI.jsx)(oI.b, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: aI(`${sI}${XI}`)
          })]
        }), (0, UI.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: AI.status
        })]
      })
    }

    function ZL(II) {
      let {
        loss: [LI, eI, AI]
      } = II;
      const {
        t: XI
      } = (0, hI.C)();
      return (0, UI.jsxs)(oI.b, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== AI && (0, UI.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, UI.jsx)(dI.b, {
            itemName: `${AI} ${LI}`,
            amount: 0
          })
        }), XI(`${sI}tool_${LI}`), ": ", (0, UI.jsx)("s", {
          children: eI
        }), "" !== AI && ` \u2192 ${AI}`]
      })
    }

    function jL(II) {
      var LI;
      let {
        store: eI,
        actions: XI,
        showing: aI
      } = II;
      const {
        t: KI
      } = (0, hI.C)(), SI = (0, wI.f)(eI, "hud").wire, fI = (0, wI.f)(eI, "eliminations"), GI = (0, wI.f)(eI, "leaderboard"), uI = nI(eI), yI = (0, zI.l)(), [TI, HI] = (0, AI.useState)(null);
      (0, AI.useLayoutEffect)((() => {
        const II = null === TI || void 0 === TI ? void 0 : TI.parentElement;
        if (!TI || !II) return;
        const LI = () => {
          II.style.setProperty("--bwCardWidth", `${TI.offsetWidth+1}px`);
          const LI = [...II.querySelectorAll(".RespawnActionLabel")].some((II => II.offsetHeight > 1.6 * parseFloat(getComputedStyle(II).fontSize)));
          II.classList.toggle("BedwarsEliminatedWrapped", LI)
        };
        LI();
        const eI = new ResizeObserver(LI);
        eI.observe(TI), eI.observe(II);
        const AI = II.querySelector(".BedwarsEliminatedActions");
        return AI && eI.observe(AI), () => {
          eI.disconnect()
        }
      }), [TI]);
      const vI = null !== SI && (null !== uI || "match" === SI[0] && SI[4]) && "" !== SI[3];
      if ((0, OL.h)(aI && vI), !SI || !vI) return (0, UI.jsx)(UI.Fragment, {
        children: XI
      });
      const JI = SI[3],
        BI = null === (LI = fI.find((II => II.wire[1] === JI))) || void 0 === LI ? void 0 : LI.wire,
        pI = GI.find((II => II[0] === yI));
      return (0, UI.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, UI.jsxs)(oI.b, {
          level: 3,
          surface: "panel",
          ref: HI,
          className: "BedwarsEliminatedCard",
          children: [uI && (0, UI.jsx)(DI, {
            result: uI
          }), !uI && (0, UI.jsxs)(UI.Fragment, {
            children: [(0, UI.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, UI.jsx)(cI.d, {
                name: "skull"
              }), KI(`${sI}eliminated`)]
            }), (0, UI.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [BI && (0, UI.jsxs)(UI.Fragment, {
                children: ["#", BI[2], " ", (0, UI.jsx)("span", {
                  children: KI(`${sI}ofTeams`, {
                    teams: String(BI[3])
                  })
                })]
              }), !BI && (0, UI.jsx)("span", {
                children: KI(`${sI}teamPlaysOn`)
              })]
            })]
          }), pI && (0, UI.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, UI.jsx)(zI.i, {
              surface: "card",
              value: String(pI[4]),
              label: KI(`${sI}finalKills`)
            }), (0, UI.jsx)(zI.i, {
              surface: "card",
              value: String(pI[5]),
              label: KI(`${sI}bedsBroken`)
            }), (0, UI.jsx)(zI.i, {
              surface: "card",
              value: String(pI[3]),
              label: KI(`${sI}kills`)
            })]
          })]
        }), (0, UI.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: XI
        })]
      })
    }
    var QL = eI(2951),
      iL = eI(39383),
      VL = eI(6475),
      EL = eI(42387),
      xL = eI(39175),
      YL = eI(6828),
      rL = eI(65543);

    function RL(II) {
      var LI;
      let {
        store: eI
      } = II;
      const XI = (0, wI.f)(eI, "roundEnd"),
        [aI, , , KI = ""] = null !== (LI = (0, wI.f)(eI, "hud").wire) && void 0 !== LI ? LI : [],
        SI = (0, vI.m)("localPlayerAlive"),
        fI = (0, CI.i)(XI.lobbyAt),
        GI = (0, zI.p)(),
        [uI, yI] = (0, AI.useState)(0),
        {
          isUiHidden: TI
        } = (0, bI.n)(["isUiHidden"]),
        HI = !1 === (0, VL.i)(),
        cI = "roundEnd" === XI.wire[0] && "ended" === aI && SI && fI > 0 && !GI && uI !== XI.lobbyAt && !TI && HI;
      return (0, OL.o)(cI), (0, UI.jsx)(xL.e, {
        showing: cI,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === XI.wire[0] && (0, UI.jsx)(qL, {
          wire: XI.wire,
          myTeam: KI,
          secondsLeft: fI,
          close: () => {
            yI(XI.lobbyAt)
          }
        })
      })
    }

    function qL(II) {
      let {
        wire: LI,
        myTeam: eI,
        secondsLeft: XI,
        close: aI
      } = II;
      const {
        t: KI
      } = (0, hI.C)(), SI = (0, EL.b)(), GI = (0, iL.j)(), [uI] = (0, AI.useState)((() => performance.now())), yI = (0, OL.m)(uI), [, TI, , HI, vI, JI, pI, dI, CI, wI] = LI;
      return (0, UI.jsx)(YL.b, {
        close: aI,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, UI.jsxs)("section", {
          className: fI()("BedwarsResults", "win" === TI ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, UI.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, UI.jsx)(zI.e, {
              children: lI(KI, LI)
            }), "spectated" !== TI && "" !== HI && (0, UI.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, mI.o)(HI),
              children: KI(`${sI}teamWins`, {
                team: (0, mI.l)(KI, HI)
              })
            })]
          }), (0, UI.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [JI && (0, UI.jsx)(tL, {
              mvp: JI
            }), "spectated" !== TI && (0, UI.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, UI.jsx)(zI.i, {
                surface: "hud",
                value: String(dI),
                label: KI(`${sI}finalKills`)
              }), (0, UI.jsx)(zI.i, {
                surface: "hud",
                value: String(CI),
                label: KI(`${sI}bedsBroken`)
              }), (0, UI.jsx)(zI.i, {
                surface: "hud",
                value: String(pI),
                label: KI(`${sI}kills`)
              })]
            }), vI.length > 0 && (0, UI.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: vI.map((II => (0, UI.jsx)(gL, {
                entry: II,
                mine: II[0] === eI && "spectated" !== TI
              }, II[0])))
            })]
          }), (0, UI.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, UI.jsxs)(BI.N, {
              onClick: QL.f,
              disabled: !yI,
              touchPressOn: "pointerup",
              children: [(0, UI.jsx)(cI.d, {
                name: "door-open"
              }), " ", KI(`${sI}leave`)]
            }), (0, UI.jsx)(BI.f, {
              onClick: aI,
              disabled: !yI,
              touchPressOn: "pointerup",
              children: KI("sessionBasedGame:stayInLobby")
            }), (0, UI.jsxs)(BI.k, {
              className: "BedwarsResultsPlayAgain",
              onClick: SI,
              disabled: !yI,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, UI.jsx)(rL.c, {
                secondsLeft: XI,
                totalSeconds: Math.round(wI / 1e3),
                done: !1
              }), KI("respawnPage:playAgain")]
            })]
          }), null !== GI && (0, UI.jsx)(iL.f, {
            offer: GI
          })]
        })
      })
    }

    function tL(II) {
      let {
        mvp: [LI, eI, AI, , , XI, aI]
      } = II;
      const {
        t: KI
      } = (0, hI.C)(), SI = (0, zI.q)();
      return (0, UI.jsxs)(oI.b, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, mI.o)(AI),
        children: [(0, UI.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, UI.jsx)(cI.d, {
            name: "crown"
          })
        }), (0, UI.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, UI.jsx)(zI.b, {
            playerId: LI
          })
        }), (0, UI.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: KI(`${sI}mvp`)
        }), (0, UI.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: SI(eI)
        }), (0, UI.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: KI(`${sI}mvpStats`, {
            finalKills: String(XI),
            beds: String(aI)
          })
        })]
      })
    }

    function gL(II) {
      let {
        entry: [LI, eI],
        mine: AI
      } = II;
      const {
        t: XI
      } = (0, hI.C)();
      return (0, UI.jsxs)("li", {
        className: fI()("BedwarsResultsPlace SmallTextBold", {
          Mine: AI
        }),
        style: (0, mI.o)(LI),
        children: [(0, UI.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", eI]
        }), (0, UI.jsx)(OI, {
          team: LI
        }), (0, UI.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, mI.l)(XI, LI)
        })]
      })
    }

    function PL(II) {
      var LI, eI;
      let {
        store: XI,
        mode: KI
      } = II;
      const SI = "lobby" !== (null !== (LI = null === (eI = (0, wI.f)(XI, "hud").wire) || void 0 === eI ? void 0 : eI[0]) && void 0 !== LI ? LI : "lobby");
      return (0, DL.d)(SI), (0, AI.useEffect)((() => {
        const II = (0, aI.H)((II => (0, UI.jsx)(NL, {
            store: XI,
            state: II,
            noTierLossKey: KI.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          LI = (0, aI.y)(((II, LI) => (0, UI.jsx)(jL, {
            store: XI,
            actions: II,
            showing: LI
          })));
        return () => {
          II(), LI()
        }
      }), [XI, KI.noTierLossKey]), (0, UI.jsx)(RL, {
        store: XI
      })
    }

    function bL(II) {
      return (0, UI.jsxs)(UI.Fragment, {
        children: [(0, UI.jsx)(nL, {
          ...II
        }), (0, UI.jsx)(PL, {
          ...II
        }), (0, UI.jsx)(qI, {
          ...II
        })]
      })
    }
    const kL = "BedwarsUi";
    class oL {
      constructor(II) {
        this.mode = II, this.store = new xI, this.votes = null, this.unregisterUi = null
      }
      open(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(kL);
        const eI = (0, KI.f)(II);
        this.votes = eI, this.unregisterUi = (0, aI.I)((0, AI.createElement)(AI.Fragment, null, (0, AI.createElement)(bL, {
          store: this.store,
          votes: eI,
          mode: this.mode
        }), LI), {
          content: (0, AI.createElement)(MI, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var II, LI;
        document.body.classList.remove(kL), null === (II = this.unregisterUi) || void 0 === II || II.call(this), this.unregisterUi = null, null === (LI = this.votes) || void 0 === LI || LI.dispose(), this.votes = null
      }
      Ry(II, LI) {
        if (this.store.Ry(II, LI) && II === XI) {
          var eI;
          const II = this.store.get("lobby").wire;
          null === (eI = this.votes) || void 0 === eI || eI.onCards("lobby" === II[0] ? II[7] : [])
        }
      }
    }
  },
  39230: (II, LI, eI) => {
    eI.d(LI, {
      A: () => TI,
      E: () => fI,
      H: () => uI,
      I: () => hI,
      b: () => aI,
      c: () => XI,
      f: () => SI,
      h: () => yI,
      l: () => GI,
      o: () => KI,
      p: () => cI,
      s: () => JI,
      w: () => pI,
      z: () => HI
    });
    var AI = eI(441);
    const XI = "bedwarsHud:",
      aI = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function KI(II) {
      if ("" !== II) return {
        "--team": (0, AI.N)(II),
        "--teamText": (0, AI.P)(II)
      }
    }

    function SI(II) {
      return `${(0,AI.J)(II)} Bed`
    }

    function fI(II) {
      const LI = /^_?(\w+) Bed$/.exec(II);
      return LI ? (0, AI.F)(LI[1]) : null
    }

    function GI(II, LI) {
      return II(`${XI}team_${LI}`)
    }

    function uI(II, LI) {
      return [...II.filter((II => {
        let [eI] = II;
        return eI === LI
      })), ...II.filter((II => {
        let [eI] = II;
        return eI !== LI
      }))]
    }

    function yI(II, LI) {
      return II(`${XI}phase_${LI}`)
    }

    function TI(II) {
      switch (II) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function HI(II) {
      return "slowerRespawns" === II ? "hourglass" : "shield-halved"
    }
    const vI = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function cI(II, LI, eI) {
      return vI.has(LI) ? II(`${XI}upgrade_${LI}`, {
        level: (0, AI.G)(eI)
      }) : II("alarm" === LI && eI >= 2 ? `${XI}upgrade_recallAlarm` : `${XI}upgrade_${LI}`)
    }

    function JI(II) {
      return II.chest ? null : aI.map((LI => {
        let eI = 0;
        for (const XI of II.player) {
          var AI;
          if ((null === XI || void 0 === XI ? void 0 : XI.name) === LI) eI += null !== (AI = XI.amount) && void 0 !== AI ? AI : 1
        }
        return eI
      })).join(",")
    }

    function BI(II) {
      return II.split(",").map(Number)
    }

    function hI(II, LI) {
      const eI = null === LI ? void 0 : BI(LI);
      return Object.fromEntries(aI.map(((LI, AI) => {
        var XI;
        const aI = II[LI],
          KI = null !== (XI = null === aI || void 0 === aI ? void 0 : aI.amount) && void 0 !== XI ? XI : 0,
          SI = null === aI || void 0 === aI ? void 0 : aI.inventoryAmount;
        return [LI, eI && void 0 !== SI ? Math.max(0, KI + eI[AI] - SI) : KI]
      })))
    }

    function pI(II, LI) {
      const eI = BI(LI);
      return aI.every(((LI, AI) => {
        var XI;
        return (null === (XI = II[LI]) || void 0 === XI ? void 0 : XI.inventoryAmount) === eI[AI]
      }))
    }
  },
  65422: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI
    });
    var AI = eI(441),
      XI = eI(42647);
    const aI = ["Leaf Bed", "_Leaf Bed Head", ...AI.Bc.flatMap((II => [`${II} Bed`, `_${II} Bed Head`, `${II} Strongbed`, `_${II} Strongbed Head`]))];

    function KI() {
      let II;
      return {
        onCreate(LI) {
          II = LI
        },
        altVetoBlocks: aI,
        onPlayerAttemptAltAction(LI, eI, AI, aI, KI, SI) {
          var fI, GI;
          if ((0, XI.e)(II.getMetaInfo(KI).rootName) && (!II.isEntityInteractable(SI) && (function(II) {
              return "CubeBlock" === II || "SlabBlock" === II || "StairsBlock" === II
            }(GI = null === (fI = II.tV(LI)) || void 0 === fI ? void 0 : fI.typeObj.type) || "TwoDBlock" === GI))) return "preventAction"
        }
      }
    }
  },
  42647: (II, LI, eI) => {
    function AI(II) {
      return II.includes("Leaf Bed")
    }

    function XI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !AI(II)
    }

    function aI(II) {
      return II.includes(" Strongbed")
    }

    function KI(II) {
      return AI(II) || XI(II) || aI(II)
    }
    eI.d(LI, {
      e: () => KI,
      h: () => AI,
      l: () => aI,
      m: () => XI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);