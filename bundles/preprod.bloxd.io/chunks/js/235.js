export const id = 235;
export const ids = [235];
export const modules = {
  40550: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => RU,
      d: () => PU,
      e: () => FU
    });
    var EU = aU(76),
      cU = aU(467),
      XU = aU(5093),
      dU = aU(1651),
      HU = aU(2018),
      sU = aU(1932),
      hU = aU(1609),
      DU = aU(28),
      vU = aU(1436),
      AU = aU(40552),
      nU = aU(11017),
      MU = aU(40554);
    const KU = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function VU(UU, pU) {
      const aU = 0 === UU.kills ? null : pU(1 === UU.kills && UU.finalKill ? "postMatch:potgFinalKill" : KU[Math.min(UU.kills, KU.length - 1)]);
      if (0 === UU.beds) return null !== aU && void 0 !== aU ? aU : "";
      if (null === aU) return 1 === UU.beds ? pU("postMatch:potgBedBreak") : pU("postMatch:potgBedBreaks", {
        count: String(UU.beds)
      });
      const EU = 1 === UU.beds ? pU("postMatch:potgBedBreakJoined") : pU("postMatch:potgBedBreaks", {
        count: String(UU.beds)
      });
      return pU("postMatch:potgKillsAndBeds", {
        kills: aU,
        beds: EU
      })
    }
    var bU = aU(40561),
      CU = aU(1455);
    let rU = null;
    const TU = new Set;

    function fU(UU) {
      rU = UU;
      for (const pU of TU) pU()
    }

    function WU() {
      const [UU, pU] = (0, EU.useState)(rU);
      return (0, EU.useEffect)((() => {
        const UU = () => {
          pU(rU)
        };
        return TU.add(UU), UU(), () => {
          TU.delete(UU)
        }
      }), []), UU
    }

    function qU() {
      const UU = FU(),
        pU = WU(),
        aU = (0, bU.e)(),
        EU = (0, AU.i)(),
        {
          isUiHidden: cU
        } = (0, DU.o)(["isUiHidden"]);
      return null === UU || pU === UU.key || aU || EU || cU ? null : UU
    }

    function lU() {
      const {
        isTouchScreen: UU,
        menuStack: pU
      } = (0, DU.o)(["isTouchScreen", "menuStack"]);
      return !UU && (0, vU.h)(pU) && !(0, vU.m)(pU, cU.t.SHOP) && !(0, vU.m)(pU, cU.t.WORLD_CODE)
    }

    function RU() {
      const UU = qU(),
        pU = lU(),
        {
          crosshairGameView: aU
        } = (0, DU.o)(["crosshairGameView"]);
      return null === UU || !pU || aU ? null : (0, CU.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, CU.jsx)(PU, {
          offer: UU,
          close: () => {
            fU(UU.key)
          }
        })
      })
    }

    function FU() {
      const UU = (0, XU.h)("matchReplay");
      return null !== UU && (0, nU.i)(UU.key) ? null : UU
    }

    function PU(UU) {
      let {
        offer: pU,
        close: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return (0, CU.jsxs)(dU.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== pU.play && (0, CU.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, CU.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: EU("postMatch:playOfTheGame", {
              name: pU.play.name
            })
          }), (0, CU.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: VU(pU.play, EU)
          })]
        }), (0, CU.jsxs)(HU.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var UU, aU;
            (0, nU.o)(pU.key, null !== (UU = null === (aU = pU.play) || void 0 === aU ? void 0 : aU.playerEntityId) && void 0 !== UU ? UU : null).catch(MU.c)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, CU.jsx)(sU.d, {
            name: "play"
          }), " ", null !== pU.play ? EU("postMatch:watch") : EU("postMatch:watchMatch")]
        }), void 0 !== aU && (0, CU.jsx)(HU.f, {
          className: "MatchReplayCardClose",
          onClick: aU,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  40561: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      c: () => bU,
      e: () => sU,
      i: () => DU,
      k: () => AU,
      n: () => KU
    });
    var EU = aU(76),
      cU = aU(1709),
      XU = aU(28);
    let dU = !1;
    const HU = new cU.b;

    function sU() {
      const [UU, pU] = (0, EU.useState)(dU);
      return (0, EU.useEffect)((() => (pU(dU), HU.add(pU))), []), UU
    }
    const hU = 800;

    function DU(UU) {
      return rU(UU + hU)
    }
    const vU = 600;

    function AU(UU) {
      return rU(UU + vU)
    }
    let nU = 0,
      MU = 0;

    function KU(UU) {
      (0, EU.useEffect)((() => {
        if (UU) return CU(nU + 1, MU), () => {
          CU(nU - 1, MU)
        }
      }), [UU])
    }

    function VU(UU) {
      (0, EU.useEffect)((() => {
        if (UU) return XU.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          XU.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [UU])
    }

    function bU(UU) {
      (0, EU.useEffect)((() => {
        if (UU) return CU(nU, MU + 1), () => {
          CU(nU, MU - 1)
        }
      }), [UU])
    }

    function CU(UU, pU) {
      nU = UU, MU = pU, XU.e.set({
        isUiHiddenByPostMatch: UU > 0
      });
      const aU = UU + pU > 0;
      aU !== dU && (dU = aU, HU.forEach((UU => {
        UU(aU)
      })))
    }

    function rU(UU) {
      const [pU, aU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        const pU = UU - performance.now();
        if (pU <= 0) return void aU(UU);
        const EU = window.setTimeout((() => {
          aU(UU)
        }), pU);
        return () => {
          window.clearTimeout(EU)
        }
      }), [UU]), pU === UU || performance.now() >= UU
    }
  },
  40554: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      c: () => HU,
      e: () => dU
    });
    var EU = aU(1897),
      cU = aU(11029);
    const XU = "Failed to load recording";

    function dU(UU, pU, aU) {
      var XU;
      console.error(pU), EU.NotificationProvider.showAlertPopup({
        title: UU,
        subtitle: null !== (XU = (0, cU.k)(pU)) && void 0 !== XU ? XU : aU,
        confirmText: "OK"
      })
    }

    function HU(UU) {
      dU(XU, UU, cU.b.cantOpen.text)
    }
  },
  40552: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      i: () => dU
    });
    var EU = aU(2820),
      cU = aU(5625),
      XU = aU(7397);

    function dU() {
      const UU = (0, XU.n)(),
        pU = (0, EU.j)("replay", (UU => null !== UU));
      return UU || pU
    }

    function HU() {
      const UU = dU(),
        pU = (0, cU.d)(XU.h),
        aU = (0, EU.j)("connectedGame", (UU => UU.replay));
      return UU || pU || aU
    }
  },
  43424: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(76),
      cU = aU(13798),
      XU = aU(2820);

    function dU(UU) {
      (0, XU.b)("shotDamageToShow", UU);
      const pU = (0, EU.useRef)(UU);
      (0, EU.useLayoutEffect)((() => {
        pU.current = UU
      })), (0, EU.useEffect)((() => (0, cU.j)((() => {
        pU.current()
      }))), [])
    }
  },
  43379: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU
    });
    var EU = aU(118),
      cU = aU(28),
      XU = aU(2820),
      dU = aU(1832),
      HU = aU(2071);

    function sU() {
      const UU = (0, HU.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: pU,
          review: aU
        } = (0, XU.l)("connectedGame");
      return () => {
        aU ? (0, HU.navigateToHomePage)() : (0, dU.hb)((() => {
          (0, cU.m)("inGameReplay"), UU((0, EU.e)(pU))
        }), "video_start")
      }
    }
  },
  13963: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU
    });
    var EU = aU(28),
      cU = aU(3233),
      XU = aU(1897),
      dU = aU(1944);
    const HU = async () => {
      if ((0, dU.m)()) {
        if (!0 !== await XU.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== EU.e.get("gameState")) return
      }(0, cU.f)()
    }
  },
  66668: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => Aa
    });
    var EU = aU(76);
    const cU = "bedwarsLobby";
    var XU = aU(5128),
      dU = aU(66675),
      HU = aU(1423),
      sU = aU.n(HU),
      hU = aU(467),
      DU = aU(768),
      vU = aU(428),
      AU = aU(1428),
      nU = aU(13963),
      MU = aU(2820),
      KU = aU(1932),
      VU = aU(2716),
      bU = aU(2018),
      CU = aU(1609),
      rU = aU(66690),
      TU = aU(66694),
      fU = aU(2926),
      WU = aU(43388),
      qU = aU(66698),
      lU = aU(40396),
      RU = aU(1455);
    const FU = "bedwarsOverlays:",
      PU = {
        void: `${FU}diedVoid`,
        fall: `${FU}diedFall`,
        mob: `${FU}diedMob`,
        other: "respawnPage:youDied"
      };

    function IU(UU, pU) {
      return UU(PU["player" === pU ? "other" : pU])
    }

    function ZU(UU, pU) {
      const [, aU, EU, cU, XU] = pU;
      return "spectated" === aU ? "" === cU ? UU(`${FU}matchOver`) : UU(`${FU}teamWins`, {
        team: (0, lU.l)(UU, cU)
      }) : "win" === aU ? UU(`${FU}victory`) : 0 === EU || XU.length <= 2 ? UU(`${FU}defeat`) : UU(`${FU}placeTitle`, {
        place: String(EU)
      })
    }

    function xU(UU) {
      var pU;
      const aU = null === (pU = (0, qU.h)(UU, "hud").wire) || void 0 === pU ? void 0 : pU[0],
        {
          wire: EU,
          lobbyAt: cU
        } = (0, qU.h)(UU, "roundEnd"),
        XU = (0, WU.g)(cU) > 0;
      return "ended" === aU && "roundEnd" === EU[0] && "spectated" !== EU[1] && XU ? EU : null
    }

    function zU(UU) {
      let {
        result: pU
      } = UU;
      const {
        t: aU
      } = (0, CU.J)(), EU = pU[3];
      return (0, RU.jsxs)("div", {
        className: sU()("BedwarsResultHeading", {
          Won: "win" === pU[1]
        }),
        children: [(0, RU.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: ZU(aU, pU)
        }), "" !== EU && (0, RU.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, lU.p)(EU),
          children: aU(`${FU}teamWins`, {
            team: (0, lU.l)(aU, EU)
          })
        })]
      })
    }

    function BU(UU) {
      let {
        team: pU,
        gone: aU = !1
      } = UU;
      return (0, RU.jsx)("span", {
        className: sU()("BedwarsBedIcon", {
          Gone: aU
        }),
        children: (0, RU.jsx)(fU.d, {
          itemName: (0, lU.h)(pU),
          amount: 0
        })
      })
    }

    function uU(UU) {
      var pU;
      let {
        store: aU,
        titleKey: EU
      } = UU;
      const {
        t: cU
      } = (0, CU.J)(), dU = (0, qU.h)(aU, "leaderboard"), HU = (0, qU.h)(aU, "spectators"), DU = (0, TU.u)(), [, vU = "", MU = "", VU = "", , fU = []] = null !== (pU = (0, qU.h)(aU, "hud").wire) && void 0 !== pU ? pU : [], WU = fU.filter((UU => UU[3] > 0)), PU = (0, lU.D)(WU, VU);
      return (0, RU.jsx)(rU.e, {
        titleId: "bedwarsBoardTitle",
        title: cU(`${FU}${EU}`),
        className: sU()("BedwarsBoard", {
          BedwarsBoardCols3: NU(fU.length)
        }),
        leading: (0, RU.jsxs)(bU.K, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, nU.b)()
          },
          children: [(0, RU.jsx)(KU.d, {
            name: "arrow-left"
          }), " ", cU(`${FU}leave`)]
        }),
        meta: (0, RU.jsxs)(RU.Fragment, {
          children: [vU && (0, RU.jsx)("span", {
            children: vU
          }), MU && (0, RU.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: MU
          })]
        }),
        footer: (0, RU.jsxs)(RU.Fragment, {
          children: [(0, RU.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: HU.length > 0 && (0, RU.jsxs)(RU.Fragment, {
              children: [(0, RU.jsx)(KU.d, {
                name: "eye"
              }), " ", cU(`${FU}watching`, {
                count: HU.length
              }), " ", (0, RU.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: HU.map(DU).join(", ")
              })]
            })
          }), (0, RU.jsx)(bU.c, {
            onClick: () => {
              (0, XU.n)(), AU.d.openPage(hU.t.LOBBY_LEADERBOARD)
            },
            children: cU(`${FU}lobbyAndPlayers`)
          })]
        }),
        children: PU.map((UU => (0, RU.jsx)(YU, {
          team: UU,
          mine: UU[0] === VU,
          rows: dU.filter((pU => pU[2] === UU[0]))
        }, UU[0])))
      })
    }

    function YU(UU) {
      let {
        team: [pU, aU, EU, , cU],
        mine: XU,
        rows: dU
      } = UU;
      const {
        t: HU
      } = (0, CU.J)(), hU = (0, TU.u)(), DU = (0, TU.m)(), vU = (0, MU.l)("lobbyLeaderboardRows"), AU = (0, MU.l)("players"), nU = [{
        key: "name",
        header: (0, RU.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, RU.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, RU.jsx)(BU, {
              team: pU,
              gone: "gone" === aU
            }), (0, lU.l)(HU, pU), XU && (0, RU.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", HU(`${FU}you`)]
            })]
          }), (0, RU.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== aU && (0, RU.jsxs)(RU.Fragment, {
              children: [(0, RU.jsx)(KU.d, {
                name: "check"
              }), " ", HU(`${FU}bed`)]
            }), "gone" === aU && !cU && HU(`${FU}alive`, {
              players: String(EU)
            }), "gone" === aU && cU && HU(`${FU}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, RU.jsx)("abbr", {
          title: HU(`${FU}kills`),
          children: HU(`${FU}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, RU.jsx)("abbr", {
          title: HU(`${FU}finalKills`),
          children: HU(`${FU}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, RU.jsx)("abbr", {
          title: HU(`${FU}bedsBroken`),
          children: HU(`${FU}bedsShort`)
        })
      }];
      return (0, RU.jsx)(rU.d, {
        card: !0,
        className: sU()("BedwarsBoardCard", {
          Mine: XU
        }),
        columns: nU,
        teamStyle: (0, lU.p)(pU),
        rows: dU,
        getRowKey: UU => UU[0],
        renderRow: UU => {
          let [pU, aU, , EU, cU, XU, dU] = UU;
          return (0, RU.jsx)(rU.c, {
            playerId: pU,
            name: LU(AU.byId[pU], hU(aU)),
            mine: pU === DU,
            dead: "alive" !== dU,
            note: GU(vU[pU]),
            values: [EU, cU, XU]
          })
        }
      })
    }

    function NU(UU) {
      return 3 === UU || 5 === UU || 6 === UU
    }

    function LU(UU, pU) {
      var aU;
      if ((null === UU || void 0 === UU ? void 0 : UU.name) !== pU) return pU;
      const EU = null === (aU = UU.cosmetics) || void 0 === aU ? void 0 : aU.nameColour;
      return (0, RU.jsx)(VU.c, {
        text: (0, DU.o)(UU.ranks, pU, EU === vU.b ? void 0 : EU)
      })
    }

    function GU(UU) {
      var pU, aU;
      const EU = null === UU || void 0 === UU || null === (pU = UU.values) || void 0 === pU ? void 0 : pU.rank,
        cU = null === UU || void 0 === UU || null === (aU = UU.values) || void 0 === aU ? void 0 : aU.mmrDisplay;
      return void 0 === EU || void 0 === cU ? null : (0, RU.jsxs)(RU.Fragment, {
        children: [(0, RU.jsx)(VU.c, {
          text: EU
        }), " \xb7 ", (0, RU.jsx)(VU.c, {
          text: cU
        })]
      })
    }
    var SU = aU(66706);
    const iU = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function jU(UU) {
      return `bedwars:${UU}`
    }
    class eU extends qU.e {
      constructor() {
        super(jU, {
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
      bA(UU, pU) {
        switch (UU) {
          case "bedwarsHud":
            return this.receiveHud(pU), !0;
          case cU: {
            const UU = pU;
            return this.set("lobby", {
              wire: UU,
              startsAt: "lobby" === UU[0] ? (0, SU.e)(UU[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const UU = pU;
            return this.set("roundEnd", {
              wire: UU,
              lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [UU, aU] = pU;
            return this.set("leaderboard", UU), this.set("spectators", aU), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(pU), !0;
          default:
            return !1
        }
      }
      receiveHud(UU) {
        var pU, aU;
        const EU = this.get("hud"),
          cU = (null === (pU = EU.wire) || void 0 === pU ? void 0 : pU[0]) === UU[0];
        if (EU.wire && !cU && "lobby" === UU[0]) {
          for (const UU of iU) this.set(UU, null);
          this.set("eliminations", [])
        }
        const XU = new Map(cU && EU.wire ? EU.wire[6].map(((UU, pU) => {
            let [aU] = UU;
            return [aU, EU.scheduleAt[pU]]
          })) : []),
          [dU, HU] = UU[7],
          sU = UU[8],
          hU = cU ? null === (aU = EU.wire) || void 0 === aU ? void 0 : aU[8] : null,
          DU = null !== sU && (null === hU || void 0 === hU ? void 0 : hU[0]) === sU[0] && hU[1] === sU[1];
        this.set("hud", {
          wire: UU,
          scheduleAt: UU[6].map((UU => {
            var pU;
            let [aU, EU] = UU;
            return (0, SU.e)(EU, null !== (pU = XU.get(aU)) && void 0 !== pU ? pU : 0)
          })),
          shrinkAt: "scheduled" === dU ? (0, SU.e)(HU, EU.shrinkAt) : 0,
          matchEventAt: null === sU ? 0 : (0, SU.e)(sU[2], DU ? EU.matchEventAt : 0)
        })
      }
      receiveEvent(UU) {
        switch (UU[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(UU)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(UU));
            break;
          case "teamEliminated": {
            const pU = this.entry(UU);
            this.set("teamEliminated", pU), this.set("eliminations", [...this.get("eliminations"), pU]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(UU));
            break;
          case "alarm":
            this.set("alarm", this.entry(UU));
            break;
          case "death":
            this.set("death", this.entry(UU))
        }
      }
    }
    var QU = aU(66714),
      tU = aU(66717),
      JU = aU(66736);

    function yU(UU) {
      let {
        store: pU,
        votes: aU,
        mode: EU
      } = UU;
      const cU = (0, qU.h)(pU, "lobby");
      if ("lobby" !== cU.wire[0]) return null;
      const XU = cU.wire;
      return (0, RU.jsx)(QU.b, {
        status: (0, RU.jsx)(kU, {
          wire: XU,
          startsAt: cU.startsAt
        }),
        cards: XU[7].length > 0 && (0, RU.jsx)(JU.c, {
          maps: XU[7],
          myVoteWeight: XU[8],
          mapAdd: XU[9],
          votes: aU,
          imageDir: EU.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: UU => "" === UU ? null : UU
        })
      })
    }
    const kU = (0, EU.memo)((function(UU) {
      let {
        wire: pU,
        startsAt: aU
      } = UU;
      const [, EU, , cU, XU, dU, HU] = pU, {
        t: sU
      } = (0, CU.J)();
      return (0, RU.jsxs)(tU.j, {
        waiting: "waiting" === EU,
        startsAt: aU,
        children: [dU.length > 0 && (0, RU.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, RU.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: dU.map((UU => {
              let [pU, aU, EU] = UU;
              return (0, RU.jsx)(tU.d, {
                className: "BedwarsLobbyPad",
                label: HU === pU ? (0, lU.l)(sU, pU) : void 0,
                title: (0, lU.l)(sU, pU),
                count: aU,
                cap: EU,
                mine: HU === pU,
                style: (0, lU.p)(pU)
              }, pU)
            }))
          }), (0, RU.jsx)(tU.l, {
            onPad: "" !== HU
          })]
        }), 0 === dU.length && (0, RU.jsx)(tU.g, {
          count: cU,
          max: XU
        })]
      })
    }));
    var oU = aU(2010),
      gU = aU(43300),
      mU = aU(28),
      wU = aU(2914),
      OU = aU(1651),
      Up = aU(7462),
      pp = aU(1473),
      ap = aU(1199),
      Ep = aU(66745),
      cp = aU(66721),
      Xp = aU(4855);
    const dp = "--bedwarsStatusEnd",
      Hp = "data-bedwars-beside";

    function sp(UU, pU) {
      const aU = null !== UU;
      (0, EU.useLayoutEffect)((() => aU ? (0, gU.v)() : void 0), [aU]), (0, EU.useLayoutEffect)((() => {
        if (!UU) return;
        const pU = [...UU.querySelectorAll(".BedwarsTeamStrip, .BedwarsPhaseRow")];
        let aU = 0;
        const EU = () => {
          aU = Math.max(aU, ...pU.map((UU => Math.ceil(UU.getBoundingClientRect().right)))), document.body.style.setProperty(dp, `${aU}px`)
        };
        document.body.toggleAttribute(Hp, !0), EU();
        const cU = new ResizeObserver(EU);
        for (const UU of pU) cU.observe(UU);
        const XU = (0, Xp.k)((() => {
          aU = 0, EU()
        }));
        return () => {
          cU.disconnect(), XU(), document.body.toggleAttribute(Hp, !1), document.body.style.removeProperty(dp)
        }
      }), [UU, pU])
    }
    var hp = aU(66749);

    function Dp(UU) {
      let {
        moments: pU
      } = UU;
      const {
        t: aU
      } = (0, CU.J)(), {
        isTouchScreen: EU
      } = (0, mU.o)(["isTouchScreen"]), {
        bedLost: cU,
        stamp: XU
      } = pU;
      return (0, RU.jsxs)(RU.Fragment, {
        children: [null !== cU && (0, RU.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, cU), null !== XU && (0, RU.jsx)(hp.c, {
          place: EU ? "BelowCrosshair" : "OverHotbar",
          children: (0, RU.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, RU.jsxs)(OU.e, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, RU.jsx)(KU.d, {
                name: "skull"
              }), aU(`${lU.d}finalKill`)]
            }), (0, RU.jsx)("span", {
              className: "SmallTextBold",
              children: XU.victimName
            })]
          }, XU.id)
        })]
      })
    }

    function vp(UU) {
      let {
        myTeam: pU
      } = UU;
      const {
        t: aU
      } = (0, CU.J)();
      return (0, RU.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, RU.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, RU.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, RU.jsx)(fU.d, {
              itemName: (0, lU.h)(pU),
              amount: 0
            })
          }), aU(`${lU.d}yourBedDestroyed`)]
        }), (0, RU.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: aU(`${lU.d}noMoreRespawns`)
        })]
      })
    }

    function Ap(UU) {
      var pU;
      let {
        hud: aU,
        wire: cU,
        moments: XU,
        matchEvents: dU,
        onToastsUnder: HU
      } = UU;
      const [hU, DU] = (0, EU.useState)(null), [vU, AU] = (0, EU.useState)(null), {
        top: nU
      } = (0, Up.N)(vU, hU), {
        isTouchScreen: MU
      } = (0, mU.o)(["isTouchScreen"]), KU = (0, ap.m)(pp.o) && MU, [, , , VU, , bU, CU, rU, TU] = cU, fU = (0, ap.m)(pp.y) && MU && 2 === bU.length;
      (0, Ep.d)(vU, fU ? null : nU), sp(fU ? vU : null, null === (pU = CU[0]) || void 0 === pU ? void 0 : pU[0]), (0, cp.e)(vU, nU, HU);
      const WU = null !== XU.toast && (0, RU.jsx)(Cp, {
          toast: XU.toast
        }, `toast-${XU.toast.id}`),
        qU = "scheduled" === rU[0] && (0 === CU.length || aU.shrinkAt < aU.scheduleAt[0]);
      return (0, RU.jsxs)("div", {
        ref: DU,
        className: "BedwarsTopHud",
        style: null === nU ? void 0 : {
          top: nU
        },
        children: [(0, RU.jsxs)("div", {
          ref: AU,
          className: sU()("BedwarsTopStatus", {
            Beside: fU
          }),
          children: [(0, RU.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, lU.D)(bU, VU).map((UU => (0, RU.jsx)(np, {
              team: UU,
              mine: UU[0] === VU,
              flashing: XU.flashes.has(UU[0])
            }, UU[0])))
          }), (0, RU.jsxs)("div", {
            className: sU()("BedwarsPhaseRow", {
              Events: dU
            }),
            children: [CU.length > 0 && !qU && (0, RU.jsx)(Mp, {
              phase: CU[0][0],
              endsAt: aU.scheduleAt[0]
            }), "collapsing" === rU[0] && (0, RU.jsx)(Vp, {
              endsAt: 0
            }), qU && (0, RU.jsx)(Vp, {
              endsAt: aU.shrinkAt
            }), null !== TU && (0, RU.jsx)(Kp, {
              matchEvent: TU,
              endsAt: aU.matchEventAt
            })]
          }), KU && (0, RU.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, RU.jsx)(Cp, {
              toast: bp,
              sizer: !0
            }), WU]
          })]
        }), null !== XU.bedLost && (0, RU.jsx)(vp, {
          myTeam: VU
        }, `bed-${XU.bedLost}`), !KU && WU]
      })
    }

    function np(UU) {
      let {
        team: pU,
        mine: aU,
        flashing: EU
      } = UU;
      const {
        t: cU
      } = (0, CU.J)(), {
        isTouchScreen: XU
      } = (0, mU.o)(["isTouchScreen"]), [dU, HU, hU, DU, vU] = pU, AU = "gone" !== HU;
      return (0, RU.jsxs)(OU.e, {
        level: 3,
        className: sU()("BedwarsTeamChip", {
          Mine: aU,
          Out: vU,
          NoBed: !AU && !vU,
          Flash: EU
        }),
        style: (0, lU.p)(dU),
        children: [vU && (0, RU.jsx)(KU.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !vU && AU && (0, RU.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, RU.jsx)(fU.d, {
            itemName: (0, lU.h)(dU),
            amount: 0
          })
        }), !vU && !AU && (0, RU.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: hU
        }), !vU && DU > 1 && (0, RU.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: DU
          }, ((UU, pU) => (0, RU.jsx)("i", {
            className: sU()({
              On: pU < hU
            })
          }, pU)))
        }), aU && !XU && (0, RU.jsx)("span", {
          className: "BedwarsYouTag",
          children: cU(`${lU.d}you`)
        })]
      })
    }

    function Mp(UU) {
      let {
        phase: pU,
        endsAt: aU
      } = UU;
      const {
        t: EU
      } = (0, CU.J)(), cU = (0, WU.g)(aU), XU = (0, lU.y)(pU);
      return (0, RU.jsxs)(OU.e, {
        level: 3,
        surface: "hud",
        className: sU()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === pU,
          Pulse: cU <= 10
        }),
        children: [null !== XU && (0, RU.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, RU.jsx)(fU.d, {
            itemName: XU,
            amount: 0
          })
        }), null === XU && (0, RU.jsx)(KU.d, {
          name: (0, lU.u)(pU),
          className: "BedwarsPhaseIcon"
        }), (0, RU.jsx)("span", {
          children: (0, lU.j)(EU, pU)
        }), (0, RU.jsx)("b", {
          children: (0, WU.c)(cU)
        })]
      })
    }

    function Kp(UU) {
      let {
        matchEvent: pU,
        endsAt: aU
      } = UU;
      const {
        t: EU
      } = (0, CU.J)(), cU = (0, WU.g)(aU), [XU, dU, , HU, hU] = pU, DU = EU(`${lU.d}matchEvent_${XU}`), vU = "running" === dU;
      return (0, RU.jsxs)(OU.e, {
        level: 3,
        surface: "hud",
        className: sU()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !vU && cU <= 10
        }),
        style: {
          "--event": hU
        },
        children: [(0, RU.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, RU.jsx)(wU.c, {
            icon: HU,
            style: {
              color: hU,
              fontSize: "1em"
            }
          })
        }), !vU && (0, RU.jsx)("span", {
          children: EU(`${lU.d}matchEventIn`, {
            name: DU
          })
        }), vU && (0, RU.jsxs)(RU.Fragment, {
          children: [(0, RU.jsx)("span", {
            className: "BedwarsEventName",
            children: DU
          }), (0, RU.jsx)(KU.d, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, RU.jsx)("span", {
            className: "BedwarsEventSafe",
            children: EU(`${lU.d}bedsSafe`)
          })]
        }), (0, RU.jsx)("b", {
          children: (0, WU.c)(cU)
        })]
      })
    }

    function Vp(UU) {
      let {
        endsAt: pU
      } = UU;
      const {
        t: aU
      } = (0, CU.J)(), EU = (0, WU.g)(pU);
      return (0, RU.jsxs)(OU.e, {
        level: 3,
        surface: "hud",
        className: sU()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== pU && EU <= 10
        }),
        children: [(0, RU.jsx)(KU.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, RU.jsx)("span", {
          children: aU(0 === pU ? `${lU.d}arenaCollapsing` : `${lU.d}arenaCollapse`)
        }), 0 !== pU && (0, RU.jsx)("b", {
          children: (0, WU.c)(EU)
        })]
      })
    }
    const bp = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, lU.h)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Cp(UU) {
      let {
        toast: pU,
        sizer: aU = !1
      } = UU;
      const {
        accent: EU,
        iconItem: cU,
        icon: XU = "arrow-up",
        title: dU,
        sub: HU
      } = pU, hU = "team" in EU ? EU.team : null;
      return (0, RU.jsxs)(OU.e, {
        level: 3,
        surface: "hud",
        className: sU()("BedwarsToast SmallTextBold", "tone" in EU ? EU.tone : "Team", {
          BedwarsToastSizer: aU
        }),
        style: null === hU ? void 0 : (0, lU.p)(hU),
        "aria-hidden": aU || void 0,
        children: [null !== cU && (0, RU.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, RU.jsx)(fU.d, {
            itemName: cU,
            amount: 0
          })
        }), null === cU && (0, RU.jsx)(KU.d, {
          name: XU,
          className: "BedwarsToastIcon"
        }), (0, RU.jsx)("span", {
          className: "BedwarsToastTitle",
          children: dU
        }), "" !== HU && (0, RU.jsx)("span", {
          className: "BedwarsToastSub",
          children: HU
        })]
      })
    }
    var rp = aU(1436),
      Tp = aU(5093),
      fp = aU(43370),
      Wp = aU(66753);
    const qp = "BedwarsWalletAboveBars";
    let lp = 1;

    function Rp() {
      const UU = (0, Tp.h)("currencyAmounts");
      return UU ? (0, RU.jsx)(fp.d, {
        placement: "statBars",
        children: (0, RU.jsx)(Fp, {
          currencies: UU
        })
      }) : null
    }

    function Fp(UU) {
      let {
        currencies: pU
      } = UU;
      const [aU, cU] = (0, EU.useState)(null), [XU, dU] = (0, EU.useState)(null), HU = Zp(aU, XU), hU = Pp(pU), DU = Ip((0, EU.useMemo)((() => (0, lU.E)(pU, null)), [pU]));
      return (0, RU.jsxs)(RU.Fragment, {
        children: [(0, RU.jsx)("span", {
          ref: dU,
          className: "BedwarsWalletReach"
        }), (0, RU.jsx)("div", {
          ref: cU,
          className: sU()("BedwarsWallet", {
            AboveBars: HU
          }),
          children: lU.c.map((UU => {
            const pU = hU[UU];
            return (0, RU.jsxs)(OU.e, {
              level: 3,
              surface: "hud",
              className: sU()("BedwarsWalletChip", {
                Zero: 0 === pU
              }),
              children: [(0, RU.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, RU.jsx)(fU.d, {
                  itemName: UU,
                  amount: 0
                })
              }), (0, RU.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: pU
              }), DU.filter((pU => pU.currency === UU)).map((UU => (0, RU.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${UU.amount}`
              }, UU.id)))]
            }, UU)
          }))
        })]
      })
    }

    function Pp(UU) {
      const pU = (0, MU.j)("inventory", lU.s),
        aU = (0, EU.useRef)(!1);
      null === pU ? aU.current = !1 : !aU.current && (0, lU.t)(UU, pU) && (aU.current = !0);
      const cU = aU.current ? pU : null;
      return (0, EU.useMemo)((() => (0, lU.E)(UU, cU)), [UU, cU])
    }

    function Ip(UU) {
      var pU, aU;
      const cU = (0, rp.m)((0, AU.n)(), hU.t.SHOP),
        [XU, dU] = (0, EU.useState)([]),
        HU = (0, EU.useRef)({}),
        sU = (0, EU.useRef)({}),
        DU = (0, EU.useRef)(0);
      (0, EU.useEffect)((() => {
        let pU = !1;
        for (const EU of lU.c) {
          const XU = UU[EU],
            dU = HU.current[EU];
          var aU;
          if (HU.current[EU] = XU, void 0 !== dU && XU > dU && !cU) sU.current[EU] = (null !== (aU = sU.current[EU]) && void 0 !== aU ? aU : 0) + XU - dU, pU = !0
        }
        pU && (window.clearTimeout(DU.current), DU.current = window.setTimeout((() => {
          const UU = performance.now(),
            pU = lU.c.flatMap((pU => {
              var aU;
              const EU = null !== (aU = sU.current[pU]) && void 0 !== aU ? aU : 0;
              return EU > 0 ? [{
                id: lp++,
                currency: pU,
                amount: EU,
                until: UU + 1200
              }] : []
            }));
          sU.current = {}, dU((aU => [...aU.filter((pU => {
            let {
              until: aU
            } = pU;
            return aU > UU
          })), ...pU]))
        }), 600))
      }), [UU, cU]), (0, EU.useEffect)((() => () => {
        window.clearTimeout(DU.current)
      }), []);
      const vU = performance.now(),
        nU = XU.filter((UU => {
          let {
            until: pU
          } = UU;
          return pU > vU
        }));
      return (0, Wp.e)(null !== (pU = null === (aU = nU[0]) || void 0 === aU ? void 0 : aU.until) && void 0 !== pU ? pU : 0), nU
    }

    function Zp(UU, pU) {
      const [aU, cU] = (0, EU.useState)(!1);
      return (0, EU.useLayoutEffect)((() => {
        const aU = null === UU || void 0 === UU ? void 0 : UU.closest(".BottomScreenStatBarList");
        if (!UU || !pU || !aU) return;
        const EU = () => {
          const EU = aU.getBoundingClientRect(),
            XU = aU.querySelector(".BottomScreenStatBarWrapper"),
            dU = EU.left + pU.getBoundingClientRect().width,
            HU = XU ? XU.getBoundingClientRect().left - 8 : EU.right;
          cU(HU - dU < UU.scrollWidth)
        };
        EU();
        const XU = new ResizeObserver(EU);
        XU.observe(aU), XU.observe(UU), XU.observe(pU);
        const dU = new MutationObserver(EU);
        return dU.observe(aU, {
          childList: !0
        }), () => {
          XU.disconnect(), dU.disconnect()
        }
      }), [UU, pU]), (0, EU.useEffect)((() => (document.body.classList.toggle(qp, aU), () => {
        document.body.classList.remove(qp)
      })), [aU]), aU
    }
    var xp = aU(43424),
      zp = aU(66761);
    const Bp = {
      shown: null,
      waiting: []
    };

    function Yp(UU) {
      if (UU.length <= 4) return UU;
      const pU = UU.reduce(((UU, pU) => pU.at < UU.at ? pU : UU));
      return UU.filter((UU => UU !== pU))
    }

    function Np(UU, pU) {
      return {
        ...UU,
        waiting: Yp([...UU.waiting, pU])
      }
    }

    function Lp(UU, pU) {
      return {
        shown: {
          toast: pU,
          until: pU.at + 3e3
        },
        waiting: UU.waiting
      }
    }

    function Gp(UU, pU, aU) {
      const {
        shown: EU,
        waiting: cU
      } = UU, XU = null !== EU && EU.until > pU;
      if (aU > pU) return XU ? {
        shown: null,
        waiting: Yp([EU.toast, ...cU])
      } : UU;
      if (XU) return UU;
      const dU = cU.filter((UU => {
        let {
          at: EU
        } = UU;
        return pU - Math.max(EU, aU) < 15e3
      }));
      if (0 === dU.length) return null === EU && 0 === cU.length ? UU : Bp;
      const [HU, ...sU] = dU;
      return {
        shown: {
          toast: HU,
          until: pU + (sU.length > 0 ? 2e3 : 3e3)
        },
        waiting: sU
      }
    }
    let Sp = 1;

    function ip(UU, pU) {
      var aU, cU;
      const {
        t: XU
      } = (0, CU.J)(), dU = (0, TU.u)(), HU = (0, TU.m)(), [sU, hU] = (0, EU.useState)(Bp), DU = (0, EU.useRef)(0), vU = (0, EU.useRef)(0);
      (0, EU.useEffect)((() => {
        if (pU) return () => {
          vU.current = performance.now()
        }
      }), [pU]);
      const [, AU] = (0, EU.useReducer)((UU => UU + 1), 0), [nU, KU] = (0, EU.useState)(new Map), [VU, bU] = (0, EU.useState)(null), [rU, fU] = (0, EU.useState)(null), WU = (0, EU.useRef)(null);
      WU.current ??= jp(UU.get("hud"));
      const qU = UU => {
        const pU = performance.now();
        hU((aU => Np(aU, {
          ...UU,
          id: Sp++,
          at: pU
        })))
      };
      (0, xp.c)((() => {
        const UU = performance.now(),
          pU = DU.current <= UU;
        DU.current = UU + 4e3, pU && AU()
      }));
      const RU = UU => {
          KU((pU => new Map(pU).set(UU, performance.now() + 1600)))
        },
        PU = (0, EU.useRef)(null);
      (0, MU.b)("localPlayerAliveSet", (pU => {
        var aU;
        if (!pU) return void(PU.current ??= performance.now());
        const EU = UU.get("death"),
          cU = PU.current;
        if (PU.current = null, null === cU || !EU || !(0, zp.c)(EU.at, cU)) return;
        const [, HU, sU, vU, AU, nU, , , MU] = EU.wire;
        if (MU || "match" !== (null === (aU = UU.get("hud").wire) || void 0 === aU ? void 0 : aU[0])) return;
        const KU = "player" === HU && "" !== sU,
          VU = {
            id: Sp++,
            at: performance.now(),
            accent: KU ? {
              team: AU
            } : {
              tone: "Red"
            },
            iconItem: KU && "" !== nU ? nU : null,
            icon: "skull",
            title: KU ? XU("respawnPage:killedBy", {
              name: dU(vU)
            }) : IU(XU, HU),
            sub: KU ? nU : "" === vU ? "" : XU(`${FU}lastHitBy`, {
              name: dU(vU)
            })
          };
        DU.current = 0, hU((UU => Lp(UU, VU)))
      })), (0, oU.c)(jU("bedDestroyed"), (UU => {
        if (!UU) return;
        const [, pU, aU, , EU, , cU] = UU.wire;
        cU ? bU({
          until: performance.now() + 2500,
          value: UU.seq
        }) : (RU(pU), "phase" !== aU && qU({
          accent: {
            team: pU
          },
          iconItem: (0, lU.h)(pU),
          title: XU(`${lU.d}bedDestroyed`, {
            team: (0, lU.l)(XU, pU)
          }),
          sub: "" === EU ? "" : XU(`${lU.d}byPlayer`, {
            name: dU(EU)
          })
        }))
      })), (0, oU.c)(jU("teamEliminated"), (pU => {
        var aU;
        const EU = null === (aU = UU.get("hud").wire) || void 0 === aU ? void 0 : aU[3];
        if (!pU || pU.wire[1] === EU) return;
        const cU = pU.wire[1];
        RU(cU), qU({
          accent: {
            team: cU
          },
          iconItem: (0, lU.h)(cU),
          title: XU(`${lU.d}teamEliminated`, {
            team: (0, lU.l)(XU, cU)
          }),
          sub: ""
        })
      })), (0, oU.c)(jU("finalKills"), (UU => {
        const pU = UU.at(-1);
        pU && pU.wire[1] === HU && fU({
          until: performance.now() + 1800,
          value: {
            id: pU.seq,
            victimName: dU(pU.wire[5])
          }
        })
      })), (0, oU.c)(jU("upgrade"), (UU => {
        if (!UU) return;
        const [, pU, aU, EU, cU] = UU.wire;
        if (pU === HU) return;
        const sU = (0, lU.q)(XU, EU, cU);
        qU({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === pU ? XU(`${lU.d}upgradeFree`, {
            upgrade: sU
          }) : XU(`${lU.d}upgradeBought`, {
            name: dU(aU),
            upgrade: sU
          }),
          sub: ""
        })
      })), (0, oU.c)(jU("hud"), (UU => {
        var pU;
        const aU = jp(UU),
          EU = performance.now();
        if ("match" === (null === (pU = UU.wire) || void 0 === pU ? void 0 : pU[0]))
          for (const [dU, HU] of null !== (cU = WU.current) && void 0 !== cU ? cU : []) {
            var cU;
            !aU.has(dU) && HU <= EU + 2e3 && qU({
              accent: {
                tone: "bedsGone" === dU ? "Red" : "Cyan"
              },
              iconItem: (0, lU.y)(dU),
              title: (0, lU.j)(XU, dU),
              sub: XU(`${lU.d}phaseReached_${dU}`)
            })
          }
        WU.current = aU
      }));
      const ZU = performance.now(),
        xU = DU.current > ZU,
        zU = xU || pU,
        {
          shown: BU
        } = sU,
        uU = null !== BU && BU.until > ZU;
      (0, EU.useEffect)((() => {
        const UU = performance.now();
        hU((aU => Gp(aU, UU, pU ? 1 / 0 : Math.max(DU.current, vU.current))))
      }), [sU, uU, xU, pU]);
      const YU = new Map([...nU].filter((UU => {
          let [, pU] = UU;
          return pU > ZU
        }))),
        NU = [uU ? BU.until : 0, ...YU.values(), null !== (aU = null === VU || void 0 === VU ? void 0 : VU.until) && void 0 !== aU ? aU : 0, null !== (cU = null === rU || void 0 === rU ? void 0 : rU.until) && void 0 !== cU ? cU : 0, xU && sU.waiting.length > 0 ? DU.current : 0].filter((UU => UU > ZU));
      return (0, Wp.e)(NU.length > 0 ? Math.min(...NU) : 0), {
        toast: uU && !zU ? BU.toast : null,
        flashes: YU,
        bedLost: VU && VU.until > ZU ? VU.value : null,
        stamp: rU && rU.until > ZU ? rU.value : null
      }
    }

    function jp(UU) {
      var pU, aU;
      return new Map((null !== (pU = null === (aU = UU.wire) || void 0 === aU ? void 0 : aU[6]) && void 0 !== pU ? pU : []).map(((pU, aU) => {
        let [EU] = pU;
        return [EU, UU.scheduleAt[aU]]
      })))
    }

    function ep(UU, pU, aU, EU) {
      const cU = null === pU.victim.id ? (0, lU.C)(pU.withItem) : null;
      if (null !== cU) return {
        tag: null,
        className: "BedwarsBedRow",
        victimName: EU(`${lU.d}bedRow`, {
          team: (0, lU.l)(EU, cU)
        })
      };
      const XU = pU.killer.id !== pU.victim.id && UU.get("leaderboard").some((UU => {
        let [aU] = UU;
        return aU === pU.killer.id
      }));
      return UU.get("finalKills").some((UU => {
        let {
          at: EU,
          wire: cU
        } = UU;
        return cU[4] === pU.victim.id && (!XU || cU[1] === pU.killer.id) && Math.abs(EU - aU) < 1e3
      })) ? {
        tag: EU(`${lU.d}finalTag`),
        className: null,
        victimName: null
      } : null
    }

    function Qp(UU) {
      let {
        store: pU,
        mode: aU
      } = UU;
      const cU = (0, qU.h)(pU, "hud"),
        XU = (0, TU.q)(),
        [dU, HU] = (0, EU.useState)(!1),
        sU = ip(pU, dU),
        {
          t: hU
        } = (0, CU.J)();
      tp(pU, hU);
      const DU = cU.wire;
      if (!DU || "match" !== DU[0] || XU) return null;
      const vU = DU[4];
      return (0, RU.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, RU.jsx)(Ap, {
          hud: cU,
          wire: DU,
          moments: sU,
          matchEvents: aU.matchEvents,
          onToastsUnder: HU
        }), !vU && (0, RU.jsxs)(RU.Fragment, {
          children: [aU.wallet && (0, RU.jsx)(Rp, {}), (0, RU.jsx)(Dp, {
            moments: sU
          })]
        })]
      })
    }

    function tp(UU, pU) {
      (0, EU.useEffect)((() => (0, gU.s)({
        mark: (aU, EU) => ep(UU, aU, EU, pU)
      })), [UU, pU]), (0, oU.c)(jU("finalKills"), gU.o)
    }
    var Jp = aU(66765),
      yp = aU(40561),
      kp = aU(66774);

    function op(UU) {
      var pU;
      let {
        store: aU,
        state: EU,
        noTierLossKey: cU
      } = UU;
      const {
        t: XU
      } = (0, CU.J)(), dU = (0, TU.u)(), HU = (0, zp.e)((0, qU.h)(aU, "death"), EU.alive), hU = (0, qU.h)(aU, "hud").wire, DU = xU(aU);
      (0, yp.c)(EU.showing);
      const [, vU = "other", AU = "", nU = "", MU = "", KU = "", VU = []] = null !== HU && void 0 !== HU ? HU : [], bU = "player" === vU && "" !== AU, rU = null === hU || void 0 === hU || null === (pU = hU[5].find((UU => {
        let [pU] = UU;
        return pU === hU[3]
      }))) || void 0 === pU ? void 0 : pU[1], WU = bU && (0, RU.jsxs)(RU.Fragment, {
        children: [KU && (0, RU.jsxs)(RU.Fragment, {
          children: [(0, RU.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, RU.jsx)(fU.d, {
              itemName: KU,
              amount: 0
            })
          }), (0, RU.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: KU
          }), (0, RU.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, RU.jsx)(BU, {
          team: MU
        }), (0, RU.jsx)("span", {
          children: (0, lU.l)(XU, MU)
        })]
      }), PU = !bU && "" !== nU && XU(`${FU}lastHitBy`, {
        name: dU(nU)
      });
      return (0, RU.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: bU ? (0, lU.p)(MU) : void 0,
        children: [DU && (0, RU.jsx)(OU.e, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, RU.jsx)(zU, {
            result: DU
          })
        }), (0, RU.jsx)(kp.d, {
          killerId: bU ? AU : null,
          eyebrow: bU && XU(`${FU}killedBy`),
          title: bU ? dU(nU) : IU(XU, vU),
          detail: WU || PU,
          state: EU
        }), (0, RU.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [hU && rU && (0, RU.jsxs)(OU.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: sU()("BedwarsDeathChip SmallTextBold", "gone" === rU ? "Bad" : "Good"),
            children: [(0, RU.jsx)(BU, {
              team: hU[3],
              gone: "gone" === rU
            }), XU("gone" === rU ? `${FU}bedGoneLastLife` : `${FU}bedSafe`)]
          }), HU && VU.map((UU => (0, RU.jsx)(gp, {
            loss: UU
          }, UU[0]))), HU && 0 === VU.length && (0, RU.jsx)(OU.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: XU(`${FU}${cU}`)
          })]
        }), (0, RU.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: EU.status
        })]
      })
    }

    function gp(UU) {
      let {
        loss: [pU, aU, EU]
      } = UU;
      const {
        t: cU
      } = (0, CU.J)();
      return (0, RU.jsxs)(OU.e, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== EU && (0, RU.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, RU.jsx)(fU.d, {
            itemName: `${EU} ${pU}`,
            amount: 0
          })
        }), cU(`${FU}tool_${pU}`), ": ", (0, RU.jsx)("s", {
          children: aU
        }), "" !== EU && ` \u2192 ${EU}`]
      })
    }

    function mp(UU) {
      var pU;
      let {
        store: aU,
        actions: cU,
        showing: XU
      } = UU;
      const {
        t: dU
      } = (0, CU.J)(), HU = (0, qU.h)(aU, "hud").wire, sU = (0, qU.h)(aU, "eliminations"), hU = (0, qU.h)(aU, "leaderboard"), DU = xU(aU), vU = (0, TU.m)(), [AU, nU] = (0, EU.useState)(null);
      (0, EU.useLayoutEffect)((() => {
        const UU = null === AU || void 0 === AU ? void 0 : AU.parentElement;
        if (!AU || !UU) return;
        const pU = () => {
          UU.style.setProperty("--bwCardWidth", `${AU.offsetWidth+1}px`);
          const pU = [...UU.querySelectorAll(".RespawnActionLabel")].some((UU => UU.offsetHeight > 1.6 * parseFloat(getComputedStyle(UU).fontSize)));
          UU.classList.toggle("BedwarsEliminatedWrapped", pU)
        };
        pU();
        const aU = new ResizeObserver(pU);
        aU.observe(AU), aU.observe(UU);
        const EU = UU.querySelector(".BedwarsEliminatedActions");
        return EU && aU.observe(EU), () => {
          aU.disconnect()
        }
      }), [AU]);
      const MU = null !== HU && (null !== DU || "match" === HU[0] && HU[4]) && "" !== HU[3];
      if ((0, yp.c)(XU && MU), !HU || !MU) return (0, RU.jsx)(RU.Fragment, {
        children: cU
      });
      const VU = HU[3],
        bU = null === (pU = sU.find((UU => UU.wire[1] === VU))) || void 0 === pU ? void 0 : pU.wire,
        rU = hU.find((UU => UU[0] === vU));
      return (0, RU.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, RU.jsxs)(OU.e, {
          level: 3,
          surface: "panel",
          ref: nU,
          className: "BedwarsEliminatedCard",
          children: [DU && (0, RU.jsx)(zU, {
            result: DU
          }), !DU && (0, RU.jsxs)(RU.Fragment, {
            children: [(0, RU.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, RU.jsx)(KU.d, {
                name: "skull"
              }), dU(`${FU}eliminated`)]
            }), (0, RU.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [bU && (0, RU.jsxs)(RU.Fragment, {
                children: ["#", bU[2], " ", (0, RU.jsx)("span", {
                  children: dU(`${FU}ofTeams`, {
                    teams: String(bU[3])
                  })
                })]
              }), !bU && (0, RU.jsx)("span", {
                children: dU(`${FU}teamPlaysOn`)
              })]
            })]
          }), rU && (0, RU.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, RU.jsx)(TU.j, {
              surface: "card",
              value: String(rU[4]),
              label: dU(`${FU}finalKills`)
            }), (0, RU.jsx)(TU.j, {
              surface: "card",
              value: String(rU[5]),
              label: dU(`${FU}bedsBroken`)
            }), (0, RU.jsx)(TU.j, {
              surface: "card",
              value: String(rU[3]),
              label: dU(`${FU}kills`)
            })]
          })]
        }), (0, RU.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: cU
        })]
      })
    }
    var wp = aU(3233),
      Op = aU(40550),
      Ua = aU(7468),
      pa = aU(43379),
      aa = aU(40325),
      Ea = aU(7812),
      ca = aU(66779);

    function Xa(UU) {
      var pU;
      let {
        store: aU
      } = UU;
      const cU = (0, qU.h)(aU, "roundEnd"),
        [XU, , , dU = ""] = null !== (pU = (0, qU.h)(aU, "hud").wire) && void 0 !== pU ? pU : [],
        HU = (0, MU.l)("localPlayerAlive"),
        sU = (0, WU.g)(cU.lobbyAt),
        hU = (0, TU.q)(),
        [DU, vU] = (0, EU.useState)(0),
        {
          isUiHidden: AU
        } = (0, mU.o)(["isUiHidden"]),
        nU = !1 === (0, Ua.l)(),
        KU = "roundEnd" === cU.wire[0] && "ended" === XU && HU && sU > 0 && !hU && DU !== cU.lobbyAt && !AU && nU;
      return (0, yp.n)(KU), (0, RU.jsx)(aa.c, {
        showing: KU,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === cU.wire[0] && (0, RU.jsx)(da, {
          wire: cU.wire,
          myTeam: dU,
          secondsLeft: sU,
          close: () => {
            vU(cU.lobbyAt)
          }
        })
      })
    }

    function da(UU) {
      let {
        wire: pU,
        myTeam: aU,
        secondsLeft: cU,
        close: XU
      } = UU;
      const {
        t: dU
      } = (0, CU.J)(), HU = (0, pa.b)(), hU = (0, Op.e)(), [DU] = (0, EU.useState)((() => performance.now())), vU = (0, yp.i)(DU), [, AU, , nU, MU, VU, rU, fU, WU, qU] = pU;
      return (0, RU.jsx)(Ea.e, {
        close: XU,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, RU.jsxs)("section", {
          className: sU()("BedwarsResults", "win" === AU ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, RU.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, RU.jsx)(TU.i, {
              children: ZU(dU, pU)
            }), "spectated" !== AU && "" !== nU && (0, RU.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, lU.p)(nU),
              children: dU(`${FU}teamWins`, {
                team: (0, lU.l)(dU, nU)
              })
            })]
          }), (0, RU.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [VU && (0, RU.jsx)(Ha, {
              mvp: VU
            }), "spectated" !== AU && (0, RU.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, RU.jsx)(TU.j, {
                surface: "hud",
                value: String(fU),
                label: dU(`${FU}finalKills`)
              }), (0, RU.jsx)(TU.j, {
                surface: "hud",
                value: String(WU),
                label: dU(`${FU}bedsBroken`)
              }), (0, RU.jsx)(TU.j, {
                surface: "hud",
                value: String(rU),
                label: dU(`${FU}kills`)
              })]
            }), MU.length > 0 && (0, RU.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: MU.map((UU => (0, RU.jsx)(sa, {
                entry: UU,
                mine: UU[0] === aU && "spectated" !== AU
              }, UU[0])))
            })]
          }), (0, RU.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, RU.jsxs)(bU.K, {
              onClick: wp.f,
              disabled: !vU,
              touchPressOn: "pointerup",
              children: [(0, RU.jsx)(KU.d, {
                name: "door-open"
              }), " ", dU(`${FU}leave`)]
            }), (0, RU.jsx)(bU.c, {
              onClick: XU,
              disabled: !vU,
              touchPressOn: "pointerup",
              children: dU("sessionBasedGame:stayInLobby")
            }), (0, RU.jsxs)(bU.j, {
              className: "BedwarsResultsPlayAgain",
              onClick: HU,
              disabled: !vU,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, RU.jsx)(ca.b, {
                secondsLeft: cU,
                totalSeconds: Math.round(qU / 1e3),
                done: !1
              }), dU("respawnPage:playAgain")]
            })]
          }), null !== hU && (0, RU.jsx)(Op.d, {
            offer: hU
          })]
        })
      })
    }

    function Ha(UU) {
      let {
        mvp: [pU, aU, EU, , , cU, XU]
      } = UU;
      const {
        t: dU
      } = (0, CU.J)(), HU = (0, TU.u)();
      return (0, RU.jsxs)(OU.e, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, lU.p)(EU),
        children: [(0, RU.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, RU.jsx)(KU.d, {
            name: "crown"
          })
        }), (0, RU.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, RU.jsx)(TU.e, {
            playerId: pU
          })
        }), (0, RU.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: dU(`${FU}mvp`)
        }), (0, RU.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: HU(aU)
        }), (0, RU.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: dU(`${FU}mvpStats`, {
            finalKills: String(cU),
            beds: String(XU)
          })
        })]
      })
    }

    function sa(UU) {
      let {
        entry: [pU, aU],
        mine: EU
      } = UU;
      const {
        t: cU
      } = (0, CU.J)();
      return (0, RU.jsxs)("li", {
        className: sU()("BedwarsResultsPlace SmallTextBold", {
          Mine: EU
        }),
        style: (0, lU.p)(pU),
        children: [(0, RU.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", aU]
        }), (0, RU.jsx)(BU, {
          team: pU
        }), (0, RU.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, lU.l)(cU, pU)
        })]
      })
    }

    function ha(UU) {
      var pU, aU;
      let {
        store: cU,
        mode: dU
      } = UU;
      const HU = "lobby" !== (null !== (pU = null === (aU = (0, qU.h)(cU, "hud").wire) || void 0 === aU ? void 0 : aU[0]) && void 0 !== pU ? pU : "lobby");
      return (0, Jp.c)(HU), (0, EU.useEffect)((() => {
        const UU = (0, XU.O)((UU => (0, RU.jsx)(op, {
            store: cU,
            state: UU,
            noTierLossKey: dU.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          pU = (0, XU.F)(((UU, pU) => (0, RU.jsx)(mp, {
            store: cU,
            actions: UU,
            showing: pU
          })));
        return () => {
          UU(), pU()
        }
      }), [cU, dU.noTierLossKey]), (0, RU.jsx)(Xa, {
        store: cU
      })
    }

    function Da(UU) {
      return (0, RU.jsxs)(RU.Fragment, {
        children: [(0, RU.jsx)(Qp, {
          ...UU
        }), (0, RU.jsx)(ha, {
          ...UU
        }), (0, RU.jsx)(yU, {
          ...UU
        })]
      })
    }
    const va = "BedwarsUi";
    class Aa {
      constructor(UU) {
        this.mode = UU, this.store = new eU, this.votes = null, this.unregisterUi = null
      }
      open(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(va);
        const aU = (0, dU.e)(UU);
        this.votes = aU, this.unregisterUi = (0, XU.R)((0, EU.createElement)(EU.Fragment, null, (0, EU.createElement)(Da, {
          store: this.store,
          votes: aU,
          mode: this.mode
        }), pU), {
          content: (0, EU.createElement)(uU, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var UU, pU;
        document.body.classList.remove(va), null === (UU = this.unregisterUi) || void 0 === UU || UU.call(this), this.unregisterUi = null, null === (pU = this.votes) || void 0 === pU || pU.dispose(), this.votes = null
      }
      bA(UU, pU) {
        if (this.store.bA(UU, pU) && UU === cU) {
          var aU;
          const UU = this.store.get("lobby").wire;
          null === (aU = this.votes) || void 0 === aU || aU.onCards("lobby" === UU[0] ? UU[7] : [])
        }
      }
    }
  },
  40396: (UU, pU, aU) => {
    aU.d(pU, {
      C: () => sU,
      D: () => DU,
      E: () => CU,
      c: () => XU,
      d: () => cU,
      h: () => HU,
      j: () => vU,
      l: () => hU,
      p: () => dU,
      q: () => KU,
      s: () => VU,
      t: () => rU,
      u: () => nU,
      y: () => AU
    });
    var EU = aU(153);
    const cU = "bedwarsHud:",
      XU = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function dU(UU) {
      if ("" !== UU) return {
        "--team": (0, EU.J)(UU),
        "--teamText": (0, EU.N)(UU)
      }
    }

    function HU(UU) {
      return `${(0,EU.H)(UU)} Bed`
    }

    function sU(UU) {
      const pU = /^_?(\w+) Bed$/.exec(UU);
      return pU ? (0, EU.A)(pU[1]) : null
    }

    function hU(UU, pU) {
      return UU(`${cU}team_${pU}`)
    }

    function DU(UU, pU) {
      return [...UU.filter((UU => {
        let [aU] = UU;
        return aU === pU
      })), ...UU.filter((UU => {
        let [aU] = UU;
        return aU !== pU
      }))]
    }

    function vU(UU, pU) {
      return UU(`${cU}phase_${pU}`)
    }

    function AU(UU) {
      switch (UU) {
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

    function nU(UU) {
      return "slowerRespawns" === UU ? "hourglass" : "shield-halved"
    }
    const MU = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function KU(UU, pU, aU) {
      return MU.has(pU) ? UU(`${cU}upgrade_${pU}`, {
        level: (0, EU.B)(aU)
      }) : UU("alarm" === pU && aU >= 2 ? `${cU}upgrade_recallAlarm` : `${cU}upgrade_${pU}`)
    }

    function VU(UU) {
      return UU.chest ? null : XU.map((pU => {
        let aU = 0;
        for (const cU of UU.player) {
          var EU;
          if ((null === cU || void 0 === cU ? void 0 : cU.name) === pU) aU += null !== (EU = cU.amount) && void 0 !== EU ? EU : 1
        }
        return aU
      })).join(",")
    }

    function bU(UU) {
      return UU.split(",").map(Number)
    }

    function CU(UU, pU) {
      const aU = null === pU ? void 0 : bU(pU);
      return Object.fromEntries(XU.map(((pU, EU) => {
        var cU;
        const XU = UU[pU],
          dU = null !== (cU = null === XU || void 0 === XU ? void 0 : XU.amount) && void 0 !== cU ? cU : 0,
          HU = null === XU || void 0 === XU ? void 0 : XU.inventoryAmount;
        return [pU, aU && void 0 !== HU ? Math.max(0, dU + aU[EU] - HU) : dU]
      })))
    }

    function rU(UU, pU) {
      const aU = bU(pU);
      return XU.every(((pU, EU) => {
        var cU;
        return (null === (cU = UU[pU]) || void 0 === cU ? void 0 : cU.inventoryAmount) === aU[EU]
      }))
    }
  },
  66659: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU
    });
    var EU = aU(153),
      cU = aU(43643),
      XU = aU(42670);
    const dU = ["Leaf Bed", "_Leaf Bed Head", ...EU.Kc.flatMap((UU => [`${UU} Bed`, `_${UU} Bed Head`, `${UU} Strongbed`, `_${UU} Strongbed Head`]))];

    function HU() {
      let UU;
      return {
        onCreate(pU) {
          UU = pU
        },
        altVetoBlocks: dU,
        onPlayerAttemptAltAction(pU, aU, EU, dU, HU, sU) {
          var hU;
          if ((0, cU.b)(UU.getMetaInfo(HU).rootName) && !UU.isEntityInteractable(sU) && (0, XU.e)(null === (hU = UU.rY(pU)) || void 0 === hU ? void 0 : hU.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43643: (UU, pU, aU) => {
    function EU(UU) {
      return UU.includes("Leaf Bed")
    }

    function cU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !EU(UU)
    }

    function XU(UU) {
      return UU.includes(" Strongbed")
    }

    function dU(UU) {
      return EU(UU) || cU(UU) || XU(UU)
    }
    aU.d(pU, {
      b: () => dU,
      e: () => EU,
      g: () => XU,
      h: () => cU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);