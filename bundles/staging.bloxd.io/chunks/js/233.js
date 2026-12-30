export const id = 233;
export const ids = [233];
export const modules = {
  40018: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => gK,
      e: () => LK,
      i: () => IK
    });
    var pK = iK(59),
      aK = iK(438),
      AK = iK(4996),
      XK = iK(1574),
      VK = iK(1974),
      rK = iK(1884),
      QK = iK(1496),
      WK = iK(26),
      UK = iK(1353),
      vK = iK(40025),
      sK = iK(10985),
      jK = iK(40027);
    const tK = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function RK(KK, wK) {
      const iK = 0 === KK.kills ? null : wK(1 === KK.kills && KK.finalKill ? "postMatch:potgFinalKill" : tK[Math.min(KK.kills, tK.length - 1)]);
      if (0 === KK.beds) return null !== iK && void 0 !== iK ? iK : "";
      if (null === iK) return 1 === KK.beds ? wK("postMatch:potgBedBreak") : wK("postMatch:potgBedBreaks", {
        count: String(KK.beds)
      });
      const pK = 1 === KK.beds ? wK("postMatch:potgBedBreakJoined") : wK("postMatch:potgBedBreaks", {
        count: String(KK.beds)
      });
      return wK("postMatch:potgKillsAndBeds", {
        kills: iK,
        beds: pK
      })
    }
    var cK = iK(40032),
      PK = iK(1368);
    let uK = null;
    const YK = new Set;

    function qK() {
      const KK = IK(),
        wK = function() {
          const [KK, wK] = (0, pK.useState)(uK);
          return (0, pK.useEffect)((() => {
            const KK = () => {
              wK(uK)
            };
            return YK.add(KK), KK(), () => {
              YK.delete(KK)
            }
          }), []), KK
        }(),
        iK = (0, cK.k)(),
        aK = (0, vK.c)(),
        {
          isUiHidden: AK
        } = (0, WK.t)(["isUiHidden"]);
      return null === KK || wK === KK.key || iK || aK || AK ? null : KK
    }

    function gK() {
      const KK = qK(),
        wK = function() {
          const {
            isTouchScreen: KK,
            menuStack: wK
          } = (0, WK.t)(["isTouchScreen", "menuStack"]);
          return !KK && (0, UK.f)(wK) && !(0, UK.k)(wK, aK.q.SHOP) && !(0, UK.k)(wK, aK.q.WORLD_CODE)
        }(),
        {
          crosshairGameView: iK
        } = (0, WK.t)(["crosshairGameView"]);
      return null === KK || !wK || iK ? null : (0, PK.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, PK.jsx)(LK, {
          offer: KK,
          close: () => {
            ! function(KK) {
              uK = KK;
              for (const wK of YK) wK()
            }(KK.key)
          }
        })
      })
    }

    function IK() {
      const KK = (0, AK.h)("matchReplay");
      return null !== KK && (0, sK.g)(KK.key) ? null : KK
    }

    function LK(KK) {
      let {
        offer: wK,
        close: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return (0, PK.jsxs)(XK.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== wK.play && (0, PK.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, PK.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: pK("postMatch:playOfTheGame", {
              name: wK.play.name
            })
          }), (0, PK.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: RK(wK.play, pK)
          })]
        }), (0, PK.jsxs)(VK.h, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var KK, iK;
            (0, sK.l)(wK.key, null !== (KK = null === (iK = wK.play) || void 0 === iK ? void 0 : iK.playerEntityId) && void 0 !== KK ? KK : null).catch(jK.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, PK.jsx)(rK.b, {
            name: "play"
          }), " ", null !== wK.play ? pK("postMatch:watch") : pK("postMatch:watchMatch")]
        }), void 0 !== iK && (0, PK.jsx)(VK.j, {
          className: "MatchReplayCardClose",
          onClick: iK,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  40032: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => RK,
      i: () => cK,
      k: () => rK,
      l: () => WK,
      m: () => vK,
      o: () => tK
    });
    var pK = iK(59),
      aK = iK(1612),
      AK = iK(26);
    let XK = !1;
    const VK = new aK.b;

    function rK() {
      const [KK, wK] = (0, pK.useState)(XK);
      return (0, pK.useEffect)((() => (wK(XK), VK.add(wK))), []), KK
    }
    const QK = 800;

    function WK(KK) {
      return uK(KK + QK)
    }
    const UK = 600;

    function vK(KK) {
      return uK(KK + UK)
    }
    let sK = 0,
      jK = 0;

    function tK(KK) {
      (0, pK.useEffect)((() => {
        if (KK) return PK(sK + 1, jK), () => {
          PK(sK - 1, jK)
        }
      }), [KK])
    }

    function RK(KK) {
      (0, pK.useEffect)((() => {
        if (KK) return AK.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          AK.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [KK])
    }

    function cK(KK) {
      (0, pK.useEffect)((() => {
        if (KK) return PK(sK, jK + 1), () => {
          PK(sK, jK - 1)
        }
      }), [KK])
    }

    function PK(KK, wK) {
      sK = KK, jK = wK, AK.e.set({
        isUiHiddenByPostMatch: KK > 0
      });
      const iK = KK + wK > 0;
      iK !== XK && (XK = iK, VK.forEach((KK => {
        KK(iK)
      })))
    }

    function uK(KK) {
      const [wK, iK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        const wK = KK - performance.now();
        if (wK <= 0) return void iK(KK);
        const pK = window.setTimeout((() => {
          iK(KK)
        }), wK);
        return () => {
          window.clearTimeout(pK)
        }
      }), [KK]), wK === KK || performance.now() >= KK
    }
  },
  40027: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      d: () => VK,
      f: () => XK
    });
    var pK = iK(1854),
      aK = iK(11001);
    const AK = "Failed to load recording";

    function XK(KK, wK, iK) {
      var AK;
      console.error(wK), pK.NotificationProvider.showAlertPopup({
        title: KK,
        subtitle: null !== (AK = (0, aK.j)(wK)) && void 0 !== AK ? AK : iK,
        confirmText: "OK"
      })
    }

    function VK(KK) {
      XK(AK, KK, aK.d.cantOpen.text)
    }
  },
  40025: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK = iK(2796),
      aK = iK(7251);

    function AK() {
      const KK = (0, aK.l)(),
        wK = (0, pK.h)("replay", (KK => null !== KK));
      return KK || wK
    }
  },
  42866: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(59),
      aK = iK(13733),
      AK = iK(2796);

    function XK(KK) {
      (0, AK.c)("shotDamageToShow", KK);
      const wK = (0, pK.useRef)(KK);
      (0, pK.useLayoutEffect)((() => {
        wK.current = KK
      })), (0, pK.useEffect)((() => (0, aK.h)((() => {
        wK.current()
      }))), [])
    }
  },
  42834: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK
    });
    var pK = iK(110),
      aK = iK(26),
      AK = iK(2796),
      XK = iK(1777),
      VK = iK(2029);

    function rK() {
      const KK = (0, VK.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: wK,
          review: iK
        } = (0, AK.k)("connectedGame");
      return () => {
        iK ? (0, VK.navigateToHomePage)() : (0, XK.kb)((() => {
          (0, aK.p)("inGameReplay"), KK((0, pK.d)(wK))
        }), "video_start")
      }
    }
  },
  13881: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK
    });
    var pK = iK(26),
      aK = iK(3174),
      AK = iK(1854),
      XK = iK(1904),
      VK = iK(7368);
    const rK = async () => {
      if ((0, XK.p)()) {
        if (!0 !== await AK.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== pK.e.get("gameState")) return
      }
      const KK = await (0, VK.c)();
      "stay" !== KK && "inGame" === pK.e.get("gameState") && ("save" === KK && (0, VK.h)(), (0, aK.i)())
    }
  },
  66079: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => ii
    });
    var pK = iK(59);
    const aK = "bedwarsLobby";
    var AK = iK(5036),
      XK = iK(66082),
      VK = iK(1340),
      rK = iK.n(VK),
      QK = iK(438),
      WK = iK(710),
      UK = iK(407),
      vK = iK(1342),
      sK = iK(13881),
      jK = iK(2796),
      tK = iK(1884),
      RK = iK(2713),
      cK = iK(1974),
      PK = iK(1496),
      uK = iK(66097),
      YK = iK(66101),
      qK = iK(2908),
      gK = iK(42840),
      IK = iK(66105),
      LK = iK(39840),
      HK = iK(1368);
    const hK = "bedwarsOverlays:",
      NK = {
        void: `${hK}diedVoid`,
        fall: `${hK}diedFall`,
        mob: `${hK}diedMob`,
        other: "respawnPage:youDied"
      };

    function bK(KK, wK) {
      return KK(NK["player" === wK ? "other" : wK])
    }

    function CK(KK, wK) {
      const [, iK, pK, aK, AK] = wK;
      return "spectated" === iK ? "" === aK ? KK(`${hK}matchOver`) : KK(`${hK}teamWins`, {
        team: (0, LK.o)(KK, aK)
      }) : "win" === iK ? KK(`${hK}victory`) : 0 === pK || AK.length <= 2 ? KK(`${hK}defeat`) : KK(`${hK}placeTitle`, {
        place: String(pK)
      })
    }

    function DK(KK) {
      var wK;
      const iK = null === (wK = (0, IK.d)(KK, "hud").wire) || void 0 === wK ? void 0 : wK[0],
        {
          wire: pK,
          lobbyAt: aK
        } = (0, IK.d)(KK, "roundEnd"),
        AK = (0, gK.j)(aK) > 0;
      return "ended" === iK && "roundEnd" === pK[0] && "spectated" !== pK[1] && AK ? pK : null
    }

    function JK(KK) {
      let {
        result: wK
      } = KK;
      const {
        t: iK
      } = (0, PK.C)(), pK = wK[3];
      return (0, HK.jsxs)("div", {
        className: rK()("BedwarsResultHeading", {
          Won: "win" === wK[1]
        }),
        children: [(0, HK.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: CK(iK, wK)
        }), "" !== pK && (0, HK.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, LK.q)(pK),
          children: iK(`${hK}teamWins`, {
            team: (0, LK.o)(iK, pK)
          })
        })]
      })
    }

    function MK(KK) {
      let {
        team: wK,
        gone: iK = !1
      } = KK;
      return (0, HK.jsx)("span", {
        className: rK()("BedwarsBedIcon", {
          Gone: iK
        }),
        children: (0, HK.jsx)(qK.e, {
          itemName: (0, LK.k)(wK),
          amount: 0
        })
      })
    }

    function OK(KK) {
      var wK;
      let {
        store: iK,
        titleKey: pK
      } = KK;
      const {
        t: aK
      } = (0, PK.C)(), XK = (0, IK.d)(iK, "leaderboard"), VK = (0, IK.d)(iK, "spectators"), WK = (0, YK.n)(), [, UK = "", jK = "", RK = "", , qK = []] = null !== (wK = (0, IK.d)(iK, "hud").wire) && void 0 !== wK ? wK : [], gK = qK.filter((KK => KK[3] > 0)), NK = (0, LK.I)(gK, RK);
      return (0, HK.jsx)(uK.f, {
        titleId: "bedwarsBoardTitle",
        title: aK(`${hK}${pK}`),
        className: rK()("BedwarsBoard", {
          BedwarsBoardCols3: fK(qK.length)
        }),
        leading: (0, HK.jsxs)(cK.R, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, sK.d)()
          },
          children: [(0, HK.jsx)(tK.b, {
            name: "arrow-left"
          }), " ", aK(`${hK}leave`)]
        }),
        meta: (0, HK.jsxs)(HK.Fragment, {
          children: [UK && (0, HK.jsx)("span", {
            children: UK
          }), jK && (0, HK.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: jK
          })]
        }),
        footer: (0, HK.jsxs)(HK.Fragment, {
          children: [(0, HK.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: VK.length > 0 && (0, HK.jsxs)(HK.Fragment, {
              children: [(0, HK.jsx)(tK.b, {
                name: "eye"
              }), " ", aK(`${hK}watching`, {
                count: VK.length
              }), " ", (0, HK.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: VK.map(WK).join(", ")
              })]
            })
          }), (0, HK.jsx)(cK.f, {
            onClick: () => {
              (0, AK.k)(), vK.h.openPage(QK.q.LOBBY_LEADERBOARD)
            },
            children: aK(`${hK}lobbyAndPlayers`)
          })]
        }),
        children: NK.map((KK => (0, HK.jsx)(dK, {
          team: KK,
          mine: KK[0] === RK,
          rows: XK.filter((wK => wK[2] === KK[0]))
        }, KK[0])))
      })
    }

    function dK(KK) {
      let {
        team: [wK, iK, pK, , aK],
        mine: AK,
        rows: XK
      } = KK;
      const {
        t: VK
      } = (0, PK.C)(), QK = (0, YK.n)(), WK = (0, YK.k)(), UK = (0, jK.k)("lobbyLeaderboardRows"), vK = (0, jK.k)("players"), sK = [{
        key: "name",
        header: (0, HK.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, HK.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, HK.jsx)(MK, {
              team: wK,
              gone: "gone" === iK
            }), (0, LK.o)(VK, wK), AK && (0, HK.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", VK(`${hK}you`)]
            })]
          }), (0, HK.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== iK && (0, HK.jsxs)(HK.Fragment, {
              children: [(0, HK.jsx)(tK.b, {
                name: "check"
              }), " ", VK(`${hK}bed`)]
            }), "gone" === iK && !aK && VK(`${hK}alive`, {
              players: String(pK)
            }), "gone" === iK && aK && VK(`${hK}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, HK.jsx)("abbr", {
          title: VK(`${hK}kills`),
          children: VK(`${hK}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, HK.jsx)("abbr", {
          title: VK(`${hK}finalKills`),
          children: VK(`${hK}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, HK.jsx)("abbr", {
          title: VK(`${hK}bedsBroken`),
          children: VK(`${hK}bedsShort`)
        })
      }];
      return (0, HK.jsx)(uK.d, {
        card: !0,
        className: rK()("BedwarsBoardCard", {
          Mine: AK
        }),
        columns: sK,
        teamStyle: (0, LK.q)(wK),
        rows: XK,
        getRowKey: KK => KK[0],
        renderRow: KK => {
          let [wK, iK, , pK, aK, AK, XK] = KK;
          return (0, HK.jsx)(uK.c, {
            playerId: wK,
            name: eK(vK.byId[wK], QK(iK)),
            mine: wK === WK,
            dead: "alive" !== XK,
            note: oK(UK[wK]),
            values: [pK, aK, AK]
          })
        }
      })
    }

    function fK(KK) {
      return 3 === KK || 5 === KK || 6 === KK
    }

    function eK(KK, wK) {
      var iK;
      if ((null === KK || void 0 === KK ? void 0 : KK.name) !== wK) return wK;
      const pK = null === (iK = KK.cosmetics) || void 0 === iK ? void 0 : iK.nameColour;
      return (0, HK.jsx)(RK.b, {
        text: (0, WK.s)(KK.ranks, wK, pK === UK.b ? void 0 : pK)
      })
    }

    function oK(KK) {
      var wK, iK;
      const pK = null === KK || void 0 === KK || null === (wK = KK.values) || void 0 === wK ? void 0 : wK.rank,
        aK = null === KK || void 0 === KK || null === (iK = KK.values) || void 0 === iK ? void 0 : iK.mmrDisplay;
      return void 0 === pK || void 0 === aK ? null : (0, HK.jsxs)(HK.Fragment, {
        children: [(0, HK.jsx)(RK.b, {
          text: pK
        }), " \xb7 ", (0, HK.jsx)(RK.b, {
          text: aK
        })]
      })
    }
    var FK = iK(66111);
    const ZK = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function xK(KK) {
      return `bedwars:${KK}`
    }
    class yK extends IK.c {
      constructor() {
        super(xK, {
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
      BU(KK, wK) {
        switch (KK) {
          case "bedwarsHud":
            return this.receiveHud(wK), !0;
          case aK: {
            const KK = wK;
            return this.set("lobby", {
              wire: KK,
              startsAt: "lobby" === KK[0] ? (0, FK.e)(KK[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const KK = wK;
            return this.set("roundEnd", {
              wire: KK,
              lobbyAt: "roundEnd" === KK[0] ? performance.now() + KK[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [KK, iK] = wK;
            return this.set("leaderboard", KK), this.set("spectators", iK), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(wK), !0;
          default:
            return !1
        }
      }
      receiveHud(KK) {
        var wK, iK;
        const pK = this.get("hud"),
          aK = (null === (wK = pK.wire) || void 0 === wK ? void 0 : wK[0]) === KK[0];
        if (pK.wire && !aK && "lobby" === KK[0]) {
          for (const KK of ZK) this.set(KK, null);
          this.set("eliminations", [])
        }
        const AK = new Map(aK && pK.wire ? pK.wire[6].map(((KK, wK) => {
            let [iK] = KK;
            return [iK, pK.scheduleAt[wK]]
          })) : []),
          [XK, VK] = KK[7],
          rK = KK[8],
          QK = aK ? null === (iK = pK.wire) || void 0 === iK ? void 0 : iK[8] : null,
          WK = null !== rK && (null === QK || void 0 === QK ? void 0 : QK[0]) === rK[0] && QK[1] === rK[1];
        this.set("hud", {
          wire: KK,
          scheduleAt: KK[6].map((KK => {
            var wK;
            let [iK, pK] = KK;
            return (0, FK.e)(pK, null !== (wK = AK.get(iK)) && void 0 !== wK ? wK : 0)
          })),
          shrinkAt: "scheduled" === XK ? (0, FK.e)(VK, pK.shrinkAt) : 0,
          matchEventAt: null === rK ? 0 : (0, FK.e)(rK[2], WK ? pK.matchEventAt : 0)
        })
      }
      receiveEvent(KK) {
        switch (KK[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(KK)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(KK));
            break;
          case "teamEliminated": {
            const wK = this.entry(KK);
            this.set("teamEliminated", wK), this.set("eliminations", [...this.get("eliminations"), wK]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(KK));
            break;
          case "alarm":
            this.set("alarm", this.entry(KK));
            break;
          case "death":
            this.set("death", this.entry(KK))
        }
      }
    }
    var zK = iK(66118),
      SK = iK(66124),
      mK = iK(66153);

    function TK(KK) {
      let {
        store: wK,
        votes: iK,
        mode: pK
      } = KK;
      const aK = (0, IK.d)(wK, "lobby");
      if ("lobby" !== aK.wire[0]) return null;
      const AK = aK.wire;
      return (0, HK.jsx)(zK.d, {
        status: (0, HK.jsx)(GK, {
          wire: AK,
          startsAt: aK.startsAt
        }),
        cards: AK[7].length > 0 && (0, HK.jsx)(mK.e, {
          maps: AK[7],
          myVoteWeight: AK[8],
          mapAdd: AK[9],
          votes: iK,
          imageDir: pK.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: KK => "" === KK ? null : KK
        })
      })
    }
    const GK = (0, pK.memo)((function(KK) {
      let {
        wire: wK,
        startsAt: iK
      } = KK;
      const [, pK, , aK, AK, XK, VK] = wK, {
        t: rK
      } = (0, PK.C)();
      return (0, HK.jsxs)(SK.i, {
        waiting: "waiting" === pK,
        startsAt: iK,
        children: [XK.length > 0 && (0, HK.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, HK.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: XK.map((KK => {
              let [wK, iK, pK] = KK;
              return (0, HK.jsx)(SK.c, {
                className: "BedwarsLobbyPad",
                label: VK === wK ? (0, LK.o)(rK, wK) : void 0,
                title: (0, LK.o)(rK, wK),
                count: iK,
                cap: pK,
                mine: VK === wK,
                style: (0, LK.q)(wK)
              }, wK)
            }))
          }), (0, HK.jsx)(SK.m, {
            onPad: "" !== VK
          })]
        }), 0 === XK.length && (0, HK.jsx)(SK.e, {
          count: aK,
          max: AK
        })]
      })
    }));
    var EK = iK(1966),
      kK = iK(42746),
      lK = iK(26),
      nK = iK(2896),
      BK = iK(1574),
      Kw = iK(7335),
      ww = iK(1388),
      iw = iK(1135),
      pw = iK(66162),
      aw = iK(66133);
    const Aw = "--bedwarsStatusEnd",
      Xw = "data-bedwars-beside";
    var Vw = iK(66165);

    function rw(KK) {
      let {
        moments: wK
      } = KK;
      const {
        t: iK
      } = (0, PK.C)(), {
        isTouchScreen: pK
      } = (0, lK.t)(["isTouchScreen"]), {
        bedLost: aK,
        stamp: AK
      } = wK;
      return (0, HK.jsxs)(HK.Fragment, {
        children: [null !== aK && (0, HK.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, aK), null !== AK && (0, HK.jsx)(Vw.d, {
          place: pK ? "BelowCrosshair" : "OverHotbar",
          children: (0, HK.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, HK.jsxs)(BK.d, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, HK.jsx)(tK.b, {
                name: "skull"
              }), iK(`${LK.h}finalKill`)]
            }), (0, HK.jsx)("span", {
              className: "SmallTextBold",
              children: AK.victimName
            })]
          }, AK.id)
        })]
      })
    }

    function Qw(KK) {
      let {
        myTeam: wK
      } = KK;
      const {
        t: iK
      } = (0, PK.C)();
      return (0, HK.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, HK.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, HK.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, HK.jsx)(qK.e, {
              itemName: (0, LK.k)(wK),
              amount: 0
            })
          }), iK(`${LK.h}yourBedDestroyed`)]
        }), (0, HK.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: iK(`${LK.h}noMoreRespawns`)
        })]
      })
    }

    function Ww(KK) {
      var wK;
      let {
        hud: iK,
        wire: aK,
        moments: AK,
        matchEvents: XK,
        onToastsUnder: VK
      } = KK;
      const [QK, WK] = (0, pK.useState)(null), [UK, vK] = (0, pK.useState)(null), {
        top: sK
      } = (0, Kw.ab)(UK, QK), {
        isTouchScreen: jK
      } = (0, lK.t)(["isTouchScreen"]), tK = (0, iw.l)(ww.q) && jK, [, , , RK, , cK, PK, uK, YK] = aK, qK = (0, iw.l)(ww.w) && jK && 2 === cK.length;
      (0, pw.e)(UK, qK ? null : sK),
      function(KK, wK) {
        const iK = null !== KK;
        (0, pK.useLayoutEffect)((() => iK ? (0, kK.E)() : void 0), [iK]), (0, pK.useLayoutEffect)((() => {
          if (!KK) return;
          const wK = [...KK.querySelectorAll(".BedwarsTeamStrip, .BedwarsPhaseRow")];
          let iK = 0;
          const pK = () => {
              iK = Math.max(iK, ...wK.map((KK => Math.ceil(KK.getBoundingClientRect().right)))), document.body.style.setProperty(Aw, `${iK}px`)
            },
            aK = () => {
              iK = 0, pK()
            };
          document.body.toggleAttribute(Xw, !0), pK();
          const AK = new ResizeObserver(pK);
          for (const KK of wK) AK.observe(KK);
          return window.addEventListener("resize", aK), () => {
            AK.disconnect(), window.removeEventListener("resize", aK), document.body.toggleAttribute(Xw, !1), document.body.style.removeProperty(Aw)
          }
        }), [KK, wK])
      }(qK ? UK : null, null === (wK = PK[0]) || void 0 === wK ? void 0 : wK[0]), (0, aw.b)(UK, sK, VK);
      const gK = null !== AK.toast && (0, HK.jsx)(Rw, {
          toast: AK.toast
        }, `toast-${AK.toast.id}`),
        IK = "scheduled" === uK[0] && (0 === PK.length || iK.shrinkAt < iK.scheduleAt[0]);
      return (0, HK.jsxs)("div", {
        ref: WK,
        className: "BedwarsTopHud",
        style: null === sK ? void 0 : {
          top: sK
        },
        children: [(0, HK.jsxs)("div", {
          ref: vK,
          className: rK()("BedwarsTopStatus", {
            Beside: qK
          }),
          children: [(0, HK.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, LK.I)(cK, RK).map((KK => (0, HK.jsx)(Uw, {
              team: KK,
              mine: KK[0] === RK,
              flashing: AK.flashes.has(KK[0])
            }, KK[0])))
          }), (0, HK.jsxs)("div", {
            className: rK()("BedwarsPhaseRow", {
              Events: XK
            }),
            children: [PK.length > 0 && !IK && (0, HK.jsx)(vw, {
              phase: PK[0][0],
              endsAt: iK.scheduleAt[0]
            }), "collapsing" === uK[0] && (0, HK.jsx)(jw, {
              endsAt: 0
            }), IK && (0, HK.jsx)(jw, {
              endsAt: iK.shrinkAt
            }), null !== YK && (0, HK.jsx)(sw, {
              matchEvent: YK,
              endsAt: iK.matchEventAt
            })]
          }), tK && (0, HK.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, HK.jsx)(Rw, {
              toast: tw,
              sizer: !0
            }), gK]
          })]
        }), null !== AK.bedLost && (0, HK.jsx)(Qw, {
          myTeam: RK
        }, `bed-${AK.bedLost}`), !tK && gK]
      })
    }

    function Uw(KK) {
      let {
        team: wK,
        mine: iK,
        flashing: pK
      } = KK;
      const {
        t: aK
      } = (0, PK.C)(), {
        isTouchScreen: AK
      } = (0, lK.t)(["isTouchScreen"]), [XK, VK, QK, WK, UK] = wK, vK = "gone" !== VK;
      return (0, HK.jsxs)(BK.d, {
        level: 3,
        className: rK()("BedwarsTeamChip", {
          Mine: iK,
          Out: UK,
          NoBed: !vK && !UK,
          Flash: pK
        }),
        style: (0, LK.q)(XK),
        children: [UK && (0, HK.jsx)(tK.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !UK && vK && (0, HK.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, HK.jsx)(qK.e, {
            itemName: (0, LK.k)(XK),
            amount: 0
          })
        }), !UK && !vK && (0, HK.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: QK
        }), !UK && WK > 1 && (0, HK.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: WK
          }, ((KK, wK) => (0, HK.jsx)("i", {
            className: rK()({
              On: wK < QK
            })
          }, wK)))
        }), iK && !AK && (0, HK.jsx)("span", {
          className: "BedwarsYouTag",
          children: aK(`${LK.h}you`)
        })]
      })
    }

    function vw(KK) {
      let {
        phase: wK,
        endsAt: iK
      } = KK;
      const {
        t: pK
      } = (0, PK.C)(), aK = (0, gK.j)(iK), AK = (0, LK.F)(wK);
      return (0, HK.jsxs)(BK.d, {
        level: 3,
        surface: "hud",
        className: rK()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === wK,
          Pulse: aK <= 10
        }),
        children: [null !== AK && (0, HK.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, HK.jsx)(qK.e, {
            itemName: AK,
            amount: 0
          })
        }), null === AK && (0, HK.jsx)(tK.b, {
          name: (0, LK.C)(wK),
          className: "BedwarsPhaseIcon"
        }), (0, HK.jsx)("span", {
          children: (0, LK.m)(pK, wK)
        }), (0, HK.jsx)("b", {
          children: (0, gK.e)(aK)
        })]
      })
    }

    function sw(KK) {
      let {
        matchEvent: wK,
        endsAt: iK
      } = KK;
      const {
        t: pK
      } = (0, PK.C)(), aK = (0, gK.j)(iK), [AK, XK, , VK, QK] = wK, WK = pK(`${LK.h}matchEvent_${AK}`), UK = "running" === XK;
      return (0, HK.jsxs)(BK.d, {
        level: 3,
        surface: "hud",
        className: rK()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !UK && aK <= 10
        }),
        style: {
          "--event": QK
        },
        children: [(0, HK.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, HK.jsx)(nK.d, {
            icon: VK,
            style: {
              color: QK,
              fontSize: "1em"
            }
          })
        }), !UK && (0, HK.jsx)("span", {
          children: pK(`${LK.h}matchEventIn`, {
            name: WK
          })
        }), UK && (0, HK.jsxs)(HK.Fragment, {
          children: [(0, HK.jsx)("span", {
            className: "BedwarsEventName",
            children: WK
          }), (0, HK.jsx)(tK.b, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, HK.jsx)("span", {
            className: "BedwarsEventSafe",
            children: pK(`${LK.h}bedsSafe`)
          })]
        }), (0, HK.jsx)("b", {
          children: (0, gK.e)(aK)
        })]
      })
    }

    function jw(KK) {
      let {
        endsAt: wK
      } = KK;
      const {
        t: iK
      } = (0, PK.C)(), pK = (0, gK.j)(wK);
      return (0, HK.jsxs)(BK.d, {
        level: 3,
        surface: "hud",
        className: rK()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== wK && pK <= 10
        }),
        children: [(0, HK.jsx)(tK.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, HK.jsx)("span", {
          children: iK(0 === wK ? `${LK.h}arenaCollapsing` : `${LK.h}arenaCollapse`)
        }), 0 !== wK && (0, HK.jsx)("b", {
          children: (0, gK.e)(pK)
        })]
      })
    }
    const tw = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, LK.k)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Rw(KK) {
      let {
        toast: wK,
        sizer: iK = !1
      } = KK;
      const {
        accent: pK,
        iconItem: aK,
        icon: AK = "arrow-up",
        title: XK,
        sub: VK
      } = wK, QK = "team" in pK ? pK.team : null;
      return (0, HK.jsxs)(BK.d, {
        level: 3,
        surface: "hud",
        className: rK()("BedwarsToast SmallTextBold", "tone" in pK ? pK.tone : "Team", {
          BedwarsToastSizer: iK
        }),
        style: null === QK ? void 0 : (0, LK.q)(QK),
        "aria-hidden": iK || void 0,
        children: [null !== aK && (0, HK.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, HK.jsx)(qK.e, {
            itemName: aK,
            amount: 0
          })
        }), null === aK && (0, HK.jsx)(tK.b, {
          name: AK,
          className: "BedwarsToastIcon"
        }), (0, HK.jsx)("span", {
          className: "BedwarsToastTitle",
          children: XK
        }), "" !== VK && (0, HK.jsx)("span", {
          className: "BedwarsToastSub",
          children: VK
        })]
      })
    }
    var Pw = iK(1353),
      uw = iK(4996),
      Yw = iK(42830),
      qw = iK(66173);
    const gw = "BedwarsWalletAboveBars";
    let Iw = 1;

    function Lw() {
      const KK = (0, uw.h)("currencyAmounts");
      return KK ? (0, HK.jsx)(Yw.g, {
        placement: "statBars",
        children: (0, HK.jsx)(Hw, {
          currencies: KK
        })
      }) : null
    }

    function Hw(KK) {
      let {
        currencies: wK
      } = KK;
      const [iK, aK] = (0, pK.useState)(null), [AK, XK] = (0, pK.useState)(null), VK = function(KK, wK) {
        const [iK, aK] = (0, pK.useState)(!1);
        return (0, pK.useLayoutEffect)((() => {
          const iK = null === KK || void 0 === KK ? void 0 : KK.closest(".BottomScreenStatBarList");
          if (!KK || !wK || !iK) return;
          const pK = () => {
            const pK = iK.getBoundingClientRect(),
              AK = iK.querySelector(".BottomScreenStatBarWrapper"),
              XK = pK.left + wK.getBoundingClientRect().width,
              VK = AK ? AK.getBoundingClientRect().left - 8 : pK.right;
            aK(VK - XK < KK.scrollWidth)
          };
          pK();
          const AK = new ResizeObserver(pK);
          AK.observe(iK), AK.observe(KK), AK.observe(wK);
          const XK = new MutationObserver(pK);
          return XK.observe(iK, {
            childList: !0
          }), () => {
            AK.disconnect(), XK.disconnect()
          }
        }), [KK, wK]), (0, pK.useEffect)((() => (document.body.classList.toggle(gw, iK), () => {
          document.body.classList.remove(gw)
        })), [iK]), iK
      }(iK, AK), WK = function(KK) {
        const wK = (0, jK.h)("inventory", LK.w),
          iK = (0, pK.useRef)(!1);
        null === wK ? iK.current = !1 : !iK.current && (0, LK.z)(KK, wK) && (iK.current = !0);
        const aK = iK.current ? wK : null;
        return (0, pK.useMemo)((() => (0, LK.M)(KK, aK)), [KK, aK])
      }(wK), UK = function(KK) {
        var wK, iK;
        const aK = (0, Pw.k)((0, vK.o)(), QK.q.SHOP),
          [AK, XK] = (0, pK.useState)([]),
          VK = (0, pK.useRef)({}),
          rK = (0, pK.useRef)({}),
          WK = (0, pK.useRef)(0);
        (0, pK.useEffect)((() => {
          let wK = !1;
          for (const pK of LK.d) {
            const AK = KK[pK],
              XK = VK.current[pK];
            var iK;
            if (VK.current[pK] = AK, void 0 !== XK && AK > XK && !aK) rK.current[pK] = (null !== (iK = rK.current[pK]) && void 0 !== iK ? iK : 0) + AK - XK, wK = !0
          }
          wK && (window.clearTimeout(WK.current), WK.current = window.setTimeout((() => {
            const KK = performance.now(),
              wK = LK.d.flatMap((wK => {
                var iK;
                const pK = null !== (iK = rK.current[wK]) && void 0 !== iK ? iK : 0;
                return pK > 0 ? [{
                  id: Iw++,
                  currency: wK,
                  amount: pK,
                  until: KK + 1200
                }] : []
              }));
            rK.current = {}, XK((iK => [...iK.filter((wK => {
              let {
                until: iK
              } = wK;
              return iK > KK
            })), ...wK]))
          }), 600))
        }), [KK, aK]), (0, pK.useEffect)((() => () => {
          window.clearTimeout(WK.current)
        }), []);
        const UK = performance.now(),
          sK = AK.filter((KK => {
            let {
              until: wK
            } = KK;
            return wK > UK
          }));
        return (0, qw.c)(null !== (wK = null === (iK = sK[0]) || void 0 === iK ? void 0 : iK.until) && void 0 !== wK ? wK : 0), sK
      }((0, pK.useMemo)((() => (0, LK.M)(wK, null)), [wK]));
      return (0, HK.jsxs)(HK.Fragment, {
        children: [(0, HK.jsx)("span", {
          ref: XK,
          className: "BedwarsWalletReach"
        }), (0, HK.jsx)("div", {
          ref: aK,
          className: rK()("BedwarsWallet", {
            AboveBars: VK
          }),
          children: LK.d.map((KK => {
            const wK = WK[KK];
            return (0, HK.jsxs)(BK.d, {
              level: 3,
              surface: "hud",
              className: rK()("BedwarsWalletChip", {
                Zero: 0 === wK
              }),
              children: [(0, HK.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, HK.jsx)(qK.e, {
                  itemName: KK,
                  amount: 0
                })
              }), (0, HK.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: wK
              }), UK.filter((wK => wK.currency === KK)).map((KK => (0, HK.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${KK.amount}`
              }, KK.id)))]
            }, KK)
          }))
        })]
      })
    }
    var hw = iK(42866),
      Nw = iK(66179);
    const bw = {
      shown: null,
      waiting: []
    };

    function Cw(KK) {
      if (KK.length <= 4) return KK;
      const wK = KK.reduce(((KK, wK) => wK.at < KK.at ? wK : KK));
      return KK.filter((KK => KK !== wK))
    }
    let Dw = 1;

    function Jw(KK, wK) {
      var iK, aK;
      const {
        t: AK
      } = (0, PK.C)(), XK = (0, YK.n)(), VK = (0, YK.k)(), [rK, QK] = (0, pK.useState)(bw), WK = (0, pK.useRef)(0), UK = (0, pK.useRef)(0);
      (0, pK.useEffect)((() => {
        if (wK) return () => {
          UK.current = performance.now()
        }
      }), [wK]);
      const [, vK] = (0, pK.useReducer)((KK => KK + 1), 0), [sK, tK] = (0, pK.useState)(new Map), [RK, cK] = (0, pK.useState)(null), [uK, qK] = (0, pK.useState)(null), gK = (0, pK.useRef)(null);
      gK.current ??= Mw(KK.get("hud"));
      const IK = KK => {
        const wK = performance.now();
        QK((iK => function(KK, wK) {
          return {
            ...KK,
            waiting: Cw([...KK.waiting, wK])
          }
        }(iK, {
          ...KK,
          id: Dw++,
          at: wK
        })))
      };
      (0, hw.c)((() => {
        const KK = performance.now(),
          wK = WK.current <= KK;
        WK.current = KK + 4e3, wK && vK()
      }));
      const HK = KK => {
          tK((wK => new Map(wK).set(KK, performance.now() + 1600)))
        },
        NK = (0, pK.useRef)(null);
      (0, jK.c)("localPlayerAliveSet", (wK => {
        var iK;
        if (!wK) return void(NK.current ??= performance.now());
        const pK = KK.get("death"),
          aK = NK.current;
        if (NK.current = null, null === aK || !pK || !(0, Nw.e)(pK.at, aK)) return;
        const [, VK, rK, UK, vK, sK, , , jK] = pK.wire;
        if (jK || "match" !== (null === (iK = KK.get("hud").wire) || void 0 === iK ? void 0 : iK[0])) return;
        const tK = "player" === VK && "" !== rK,
          RK = {
            id: Dw++,
            at: performance.now(),
            accent: tK ? {
              team: vK
            } : {
              tone: "Red"
            },
            iconItem: tK && "" !== sK ? sK : null,
            icon: "skull",
            title: tK ? AK("respawnPage:killedBy", {
              name: XK(UK)
            }) : bK(AK, VK),
            sub: tK ? sK : "" === UK ? "" : AK(`${hK}lastHitBy`, {
              name: XK(UK)
            })
          };
        WK.current = 0, QK((KK => function(KK, wK) {
          return {
            shown: {
              toast: wK,
              until: wK.at + 3e3
            },
            waiting: KK.waiting
          }
        }(KK, RK)))
      })), (0, EK.f)(xK("bedDestroyed"), (KK => {
        if (!KK) return;
        const [, wK, iK, , pK, , aK] = KK.wire;
        aK ? cK({
          until: performance.now() + 2500,
          value: KK.seq
        }) : (HK(wK), "phase" !== iK && IK({
          accent: {
            team: wK
          },
          iconItem: (0, LK.k)(wK),
          title: AK(`${LK.h}bedDestroyed`, {
            team: (0, LK.o)(AK, wK)
          }),
          sub: "" === pK ? "" : AK(`${LK.h}byPlayer`, {
            name: XK(pK)
          })
        }))
      })), (0, EK.f)(xK("teamEliminated"), (wK => {
        var iK;
        const pK = null === (iK = KK.get("hud").wire) || void 0 === iK ? void 0 : iK[3];
        if (!wK || wK.wire[1] === pK) return;
        const aK = wK.wire[1];
        HK(aK), IK({
          accent: {
            team: aK
          },
          iconItem: (0, LK.k)(aK),
          title: AK(`${LK.h}teamEliminated`, {
            team: (0, LK.o)(AK, aK)
          }),
          sub: ""
        })
      })), (0, EK.f)(xK("finalKills"), (KK => {
        const wK = KK.at(-1);
        wK && wK.wire[1] === VK && qK({
          until: performance.now() + 1800,
          value: {
            id: wK.seq,
            victimName: XK(wK.wire[5])
          }
        })
      })), (0, EK.f)(xK("upgrade"), (KK => {
        if (!KK) return;
        const [, wK, iK, pK, aK] = KK.wire;
        if (wK === VK) return;
        const rK = (0, LK.s)(AK, pK, aK);
        IK({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === wK ? AK(`${LK.h}upgradeFree`, {
            upgrade: rK
          }) : AK(`${LK.h}upgradeBought`, {
            name: XK(iK),
            upgrade: rK
          }),
          sub: ""
        })
      })), (0, EK.f)(xK("hud"), (KK => {
        var wK;
        const iK = Mw(KK),
          pK = performance.now();
        if ("match" === (null === (wK = KK.wire) || void 0 === wK ? void 0 : wK[0]))
          for (const [XK, VK] of null !== (aK = gK.current) && void 0 !== aK ? aK : []) {
            var aK;
            !iK.has(XK) && VK <= pK + 2e3 && IK({
              accent: {
                tone: "bedsGone" === XK ? "Red" : "Cyan"
              },
              iconItem: (0, LK.F)(XK),
              title: (0, LK.m)(AK, XK),
              sub: AK(`${LK.h}phaseReached_${XK}`)
            })
          }
        gK.current = iK
      }));
      const CK = performance.now(),
        DK = WK.current > CK,
        JK = DK || wK,
        {
          shown: MK
        } = rK,
        OK = null !== MK && MK.until > CK;
      (0, pK.useEffect)((() => {
        const KK = performance.now();
        QK((iK => function(KK, wK, iK) {
          const {
            shown: pK,
            waiting: aK
          } = KK, AK = null !== pK && pK.until > wK;
          if (iK > wK) return AK ? {
            shown: null,
            waiting: Cw([pK.toast, ...aK])
          } : KK;
          if (AK) return KK;
          const XK = aK.filter((KK => {
            let {
              at: pK
            } = KK;
            return wK - Math.max(pK, iK) < 15e3
          }));
          if (0 === XK.length) return null === pK && 0 === aK.length ? KK : bw;
          const [VK, ...rK] = XK;
          return {
            shown: {
              toast: VK,
              until: wK + (rK.length > 0 ? 2e3 : 3e3)
            },
            waiting: rK
          }
        }(iK, KK, wK ? 1 / 0 : Math.max(WK.current, UK.current))))
      }), [rK, OK, DK, wK]);
      const dK = new Map([...sK].filter((KK => {
          let [, wK] = KK;
          return wK > CK
        }))),
        fK = [OK ? MK.until : 0, ...dK.values(), null !== (iK = null === RK || void 0 === RK ? void 0 : RK.until) && void 0 !== iK ? iK : 0, null !== (aK = null === uK || void 0 === uK ? void 0 : uK.until) && void 0 !== aK ? aK : 0, DK && rK.waiting.length > 0 ? WK.current : 0].filter((KK => KK > CK));
      return (0, qw.c)(fK.length > 0 ? Math.min(...fK) : 0), {
        toast: OK && !JK ? MK.toast : null,
        flashes: dK,
        bedLost: RK && RK.until > CK ? RK.value : null,
        stamp: uK && uK.until > CK ? uK.value : null
      }
    }

    function Mw(KK) {
      var wK, iK;
      return new Map((null !== (wK = null === (iK = KK.wire) || void 0 === iK ? void 0 : iK[6]) && void 0 !== wK ? wK : []).map(((wK, iK) => {
        let [pK] = wK;
        return [pK, KK.scheduleAt[iK]]
      })))
    }

    function Ow(KK) {
      let {
        store: wK,
        mode: iK
      } = KK;
      const aK = (0, IK.d)(wK, "hud"),
        AK = (0, YK.m)(),
        [XK, VK] = (0, pK.useState)(!1),
        rK = Jw(wK, XK),
        {
          t: QK
        } = (0, PK.C)();
      ! function(KK, wK) {
        (0, pK.useEffect)((() => (0, kK.A)({
          mark: (iK, pK) => function(KK, wK, iK, pK) {
            const aK = null === wK.victim.id ? (0, LK.G)(wK.withItem) : null;
            if (null !== aK) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: pK(`${LK.h}bedRow`, {
                team: (0, LK.o)(pK, aK)
              })
            };
            const AK = wK.killer.id !== wK.victim.id && KK.get("leaderboard").some((KK => {
              let [iK] = KK;
              return iK === wK.killer.id
            }));
            return KK.get("finalKills").some((KK => {
              let {
                at: pK,
                wire: aK
              } = KK;
              return aK[4] === wK.victim.id && (!AK || aK[1] === wK.killer.id) && Math.abs(pK - iK) < 1e3
            })) ? {
              tag: pK(`${LK.h}finalTag`),
              className: null,
              victimName: null
            } : null
          }(KK, iK, pK, wK)
        })), [KK, wK]), (0, EK.f)(xK("finalKills"), kK.t)
      }(wK, QK);
      const WK = aK.wire;
      if (!WK || "match" !== WK[0] || AK) return null;
      const UK = WK[4];
      return (0, HK.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, HK.jsx)(Ww, {
          hud: aK,
          wire: WK,
          moments: rK,
          matchEvents: iK.matchEvents,
          onToastsUnder: VK
        }), !UK && (0, HK.jsxs)(HK.Fragment, {
          children: [iK.wallet && (0, HK.jsx)(Lw, {}), (0, HK.jsx)(rw, {
            moments: rK
          })]
        })]
      })
    }
    var dw = iK(66185),
      fw = iK(40032),
      ew = iK(66188);

    function ow(KK) {
      var wK;
      let {
        store: iK,
        state: pK,
        noTierLossKey: aK
      } = KK;
      const {
        t: AK
      } = (0, PK.C)(), XK = (0, YK.n)(), VK = (0, Nw.h)((0, IK.d)(iK, "death"), pK.alive), QK = (0, IK.d)(iK, "hud").wire, WK = DK(iK);
      (0, fw.i)(pK.showing);
      const [, UK = "other", vK = "", sK = "", jK = "", tK = "", RK = []] = null !== VK && void 0 !== VK ? VK : [], cK = "player" === UK && "" !== vK, uK = null === QK || void 0 === QK || null === (wK = QK[5].find((KK => {
        let [wK] = KK;
        return wK === QK[3]
      }))) || void 0 === wK ? void 0 : wK[1], gK = cK && (0, HK.jsxs)(HK.Fragment, {
        children: [tK && (0, HK.jsxs)(HK.Fragment, {
          children: [(0, HK.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, HK.jsx)(qK.e, {
              itemName: tK,
              amount: 0
            })
          }), (0, HK.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: tK
          }), (0, HK.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, HK.jsx)(MK, {
          team: jK
        }), (0, HK.jsx)("span", {
          children: (0, LK.o)(AK, jK)
        })]
      }), NK = !cK && "" !== sK && AK(`${hK}lastHitBy`, {
        name: XK(sK)
      });
      return (0, HK.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: cK ? (0, LK.q)(jK) : void 0,
        children: [WK && (0, HK.jsx)(BK.d, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, HK.jsx)(JK, {
            result: WK
          })
        }), (0, HK.jsx)(ew.b, {
          killerId: cK ? vK : null,
          eyebrow: cK && AK(`${hK}killedBy`),
          title: cK ? XK(sK) : bK(AK, UK),
          detail: gK || NK,
          state: pK
        }), (0, HK.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [QK && uK && (0, HK.jsxs)(BK.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: rK()("BedwarsDeathChip SmallTextBold", "gone" === uK ? "Bad" : "Good"),
            children: [(0, HK.jsx)(MK, {
              team: QK[3],
              gone: "gone" === uK
            }), AK("gone" === uK ? `${hK}bedGoneLastLife` : `${hK}bedSafe`)]
          }), VK && RK.map((KK => (0, HK.jsx)(Fw, {
            loss: KK
          }, KK[0]))), VK && 0 === RK.length && (0, HK.jsx)(BK.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: AK(`${hK}${aK}`)
          })]
        }), (0, HK.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: pK.status
        })]
      })
    }

    function Fw(KK) {
      let {
        loss: [wK, iK, pK]
      } = KK;
      const {
        t: aK
      } = (0, PK.C)();
      return (0, HK.jsxs)(BK.d, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== pK && (0, HK.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, HK.jsx)(qK.e, {
            itemName: `${pK} ${wK}`,
            amount: 0
          })
        }), aK(`${hK}tool_${wK}`), ": ", (0, HK.jsx)("s", {
          children: iK
        }), "" !== pK && ` \u2192 ${pK}`]
      })
    }

    function Zw(KK) {
      var wK;
      let {
        store: iK,
        actions: aK,
        showing: AK
      } = KK;
      const {
        t: XK
      } = (0, PK.C)(), VK = (0, IK.d)(iK, "hud").wire, rK = (0, IK.d)(iK, "eliminations"), QK = (0, IK.d)(iK, "leaderboard"), WK = DK(iK), UK = (0, YK.k)(), [vK, sK] = (0, pK.useState)(null);
      (0, pK.useLayoutEffect)((() => {
        const KK = null === vK || void 0 === vK ? void 0 : vK.parentElement;
        if (!vK || !KK) return;
        const wK = () => {
          KK.style.setProperty("--bwCardWidth", `${vK.offsetWidth+1}px`);
          const wK = [...KK.querySelectorAll(".RespawnActionLabel")].some((KK => KK.offsetHeight > 1.6 * parseFloat(getComputedStyle(KK).fontSize)));
          KK.classList.toggle("BedwarsEliminatedWrapped", wK)
        };
        wK();
        const iK = new ResizeObserver(wK);
        iK.observe(vK), iK.observe(KK);
        const pK = KK.querySelector(".BedwarsEliminatedActions");
        return pK && iK.observe(pK), () => {
          iK.disconnect()
        }
      }), [vK]);
      const jK = null !== VK && (null !== WK || "match" === VK[0] && VK[4]) && "" !== VK[3];
      if ((0, fw.i)(AK && jK), !VK || !jK) return (0, HK.jsx)(HK.Fragment, {
        children: aK
      });
      const RK = VK[3],
        cK = null === (wK = rK.find((KK => KK.wire[1] === RK))) || void 0 === wK ? void 0 : wK.wire,
        uK = QK.find((KK => KK[0] === UK));
      return (0, HK.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, HK.jsxs)(BK.d, {
          level: 3,
          surface: "panel",
          ref: sK,
          className: "BedwarsEliminatedCard",
          children: [WK && (0, HK.jsx)(JK, {
            result: WK
          }), !WK && (0, HK.jsxs)(HK.Fragment, {
            children: [(0, HK.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, HK.jsx)(tK.b, {
                name: "skull"
              }), XK(`${hK}eliminated`)]
            }), (0, HK.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [cK && (0, HK.jsxs)(HK.Fragment, {
                children: ["#", cK[2], " ", (0, HK.jsx)("span", {
                  children: XK(`${hK}ofTeams`, {
                    teams: String(cK[3])
                  })
                })]
              }), !cK && (0, HK.jsx)("span", {
                children: XK(`${hK}teamPlaysOn`)
              })]
            })]
          }), uK && (0, HK.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, HK.jsx)(YK.j, {
              surface: "card",
              value: String(uK[4]),
              label: XK(`${hK}finalKills`)
            }), (0, HK.jsx)(YK.j, {
              surface: "card",
              value: String(uK[5]),
              label: XK(`${hK}bedsBroken`)
            }), (0, HK.jsx)(YK.j, {
              surface: "card",
              value: String(uK[3]),
              label: XK(`${hK}kills`)
            })]
          })]
        }), (0, HK.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: aK
        })]
      })
    }
    var xw = iK(3174),
      yw = iK(40018),
      zw = iK(7338),
      Sw = iK(42834),
      mw = iK(39786),
      Tw = iK(7700),
      Gw = iK(66193);

    function Ew(KK) {
      var wK;
      let {
        store: iK
      } = KK;
      const aK = (0, IK.d)(iK, "roundEnd"),
        [AK, , , XK = ""] = null !== (wK = (0, IK.d)(iK, "hud").wire) && void 0 !== wK ? wK : [],
        VK = (0, jK.k)("localPlayerAlive"),
        rK = (0, gK.j)(aK.lobbyAt),
        QK = (0, YK.m)(),
        [WK, UK] = (0, pK.useState)(0),
        {
          isUiHidden: vK
        } = (0, lK.t)(["isUiHidden"]),
        sK = !1 === (0, zw.o)(),
        tK = "roundEnd" === aK.wire[0] && "ended" === AK && VK && rK > 0 && !QK && WK !== aK.lobbyAt && !vK && sK;
      return (0, fw.o)(tK), (0, HK.jsx)(mw.c, {
        showing: tK,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === aK.wire[0] && (0, HK.jsx)(kw, {
          wire: aK.wire,
          myTeam: XK,
          secondsLeft: rK,
          close: () => {
            UK(aK.lobbyAt)
          }
        })
      })
    }

    function kw(KK) {
      let {
        wire: wK,
        myTeam: iK,
        secondsLeft: aK,
        close: AK
      } = KK;
      const {
        t: XK
      } = (0, PK.C)(), VK = (0, Sw.c)(), QK = (0, yw.i)(), [WK] = (0, pK.useState)((() => performance.now())), UK = (0, fw.l)(WK), [, vK, , sK, jK, RK, uK, qK, gK, IK] = wK;
      return (0, HK.jsx)(Tw.b, {
        close: AK,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, HK.jsxs)("section", {
          className: rK()("BedwarsResults", "win" === vK ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, HK.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, HK.jsx)(YK.h, {
              children: CK(XK, wK)
            }), "spectated" !== vK && "" !== sK && (0, HK.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, LK.q)(sK),
              children: XK(`${hK}teamWins`, {
                team: (0, LK.o)(XK, sK)
              })
            })]
          }), (0, HK.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [RK && (0, HK.jsx)(lw, {
              mvp: RK
            }), "spectated" !== vK && (0, HK.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, HK.jsx)(YK.j, {
                surface: "hud",
                value: String(qK),
                label: XK(`${hK}finalKills`)
              }), (0, HK.jsx)(YK.j, {
                surface: "hud",
                value: String(gK),
                label: XK(`${hK}bedsBroken`)
              }), (0, HK.jsx)(YK.j, {
                surface: "hud",
                value: String(uK),
                label: XK(`${hK}kills`)
              })]
            }), jK.length > 0 && (0, HK.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: jK.map((KK => (0, HK.jsx)(nw, {
                entry: KK,
                mine: KK[0] === iK && "spectated" !== vK
              }, KK[0])))
            })]
          }), (0, HK.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, HK.jsxs)(cK.R, {
              onClick: xw.i,
              disabled: !UK,
              touchPressOn: "pointerup",
              children: [(0, HK.jsx)(tK.b, {
                name: "door-open"
              }), " ", XK(`${hK}leave`)]
            }), (0, HK.jsx)(cK.f, {
              onClick: AK,
              disabled: !UK,
              touchPressOn: "pointerup",
              children: XK("sessionBasedGame:stayInLobby")
            }), (0, HK.jsxs)(cK.k, {
              className: "BedwarsResultsPlayAgain",
              onClick: VK,
              disabled: !UK,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, HK.jsx)(Gw.d, {
                secondsLeft: aK,
                totalSeconds: Math.round(IK / 1e3),
                done: !1
              }), XK("respawnPage:playAgain")]
            })]
          }), null !== QK && (0, HK.jsx)(yw.e, {
            offer: QK
          })]
        })
      })
    }

    function lw(KK) {
      let {
        mvp: [wK, iK, pK, , , aK, AK]
      } = KK;
      const {
        t: XK
      } = (0, PK.C)(), VK = (0, YK.n)();
      return (0, HK.jsxs)(BK.d, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, LK.q)(pK),
        children: [(0, HK.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, HK.jsx)(tK.b, {
            name: "crown"
          })
        }), (0, HK.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, HK.jsx)(YK.d, {
            playerId: wK
          })
        }), (0, HK.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: XK(`${hK}mvp`)
        }), (0, HK.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: VK(iK)
        }), (0, HK.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: XK(`${hK}mvpStats`, {
            finalKills: String(aK),
            beds: String(AK)
          })
        })]
      })
    }

    function nw(KK) {
      let {
        entry: [wK, iK],
        mine: pK
      } = KK;
      const {
        t: aK
      } = (0, PK.C)();
      return (0, HK.jsxs)("li", {
        className: rK()("BedwarsResultsPlace SmallTextBold", {
          Mine: pK
        }),
        style: (0, LK.q)(wK),
        children: [(0, HK.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", iK]
        }), (0, HK.jsx)(MK, {
          team: wK
        }), (0, HK.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, LK.o)(aK, wK)
        })]
      })
    }

    function Bw(KK) {
      var wK, iK;
      let {
        store: aK,
        mode: XK
      } = KK;
      const VK = "lobby" !== (null !== (wK = null === (iK = (0, IK.d)(aK, "hud").wire) || void 0 === iK ? void 0 : iK[0]) && void 0 !== wK ? wK : "lobby");
      return (0, dw.d)(VK), (0, pK.useEffect)((() => {
        const KK = (0, AK.O)((KK => (0, HK.jsx)(ow, {
            store: aK,
            state: KK,
            noTierLossKey: XK.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          wK = (0, AK.F)(((KK, wK) => (0, HK.jsx)(Zw, {
            store: aK,
            actions: KK,
            showing: wK
          })));
        return () => {
          KK(), wK()
        }
      }), [aK, XK.noTierLossKey]), (0, HK.jsx)(Ew, {
        store: aK
      })
    }

    function Ki(KK) {
      return (0, HK.jsxs)(HK.Fragment, {
        children: [(0, HK.jsx)(Ow, {
          ...KK
        }), (0, HK.jsx)(Bw, {
          ...KK
        }), (0, HK.jsx)(TK, {
          ...KK
        })]
      })
    }
    const wi = "BedwarsUi";
    class ii {
      constructor(KK) {
        this.mode = KK, this.store = new yK, this.votes = null, this.unregisterUi = null
      }
      open(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(wi);
        const iK = (0, XK.d)(KK);
        this.votes = iK, this.unregisterUi = (0, AK.R)((0, pK.createElement)(pK.Fragment, null, (0, pK.createElement)(Ki, {
          store: this.store,
          votes: iK,
          mode: this.mode
        }), wK), {
          content: (0, pK.createElement)(OK, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var KK, wK;
        document.body.classList.remove(wi), null === (KK = this.unregisterUi) || void 0 === KK || KK.call(this), this.unregisterUi = null, null === (wK = this.votes) || void 0 === wK || wK.dispose(), this.votes = null
      }
      BU(KK, wK) {
        if (this.store.BU(KK, wK) && KK === aK) {
          var iK;
          const KK = this.store.get("lobby").wire;
          null === (iK = this.votes) || void 0 === iK || iK.onCards("lobby" === KK[0] ? KK[7] : [])
        }
      }
    }
  },
  39840: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => sK,
      F: () => vK,
      G: () => rK,
      I: () => WK,
      M: () => PK,
      d: () => AK,
      h: () => aK,
      k: () => VK,
      m: () => UK,
      o: () => QK,
      q: () => XK,
      s: () => tK,
      w: () => RK,
      z: () => uK
    });
    var pK = iK(146);
    const aK = "bedwarsHud:",
      AK = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function XK(KK) {
      if ("" !== KK) return {
        "--team": (0, pK.I)(KK),
        "--teamText": (0, pK.M)(KK)
      }
    }

    function VK(KK) {
      return `${(0,pK.F)(KK)} Bed`
    }

    function rK(KK) {
      const wK = /^_?(\w+) Bed$/.exec(KK);
      return wK ? (0, pK.y)(wK[1]) : null
    }

    function QK(KK, wK) {
      return KK(`${aK}team_${wK}`)
    }

    function WK(KK, wK) {
      return [...KK.filter((KK => {
        let [iK] = KK;
        return iK === wK
      })), ...KK.filter((KK => {
        let [iK] = KK;
        return iK !== wK
      }))]
    }

    function UK(KK, wK) {
      return KK(`${aK}phase_${wK}`)
    }

    function vK(KK) {
      switch (KK) {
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

    function sK(KK) {
      return "slowerRespawns" === KK ? "hourglass" : "shield-halved"
    }
    const jK = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function tK(KK, wK, iK) {
      return jK.has(wK) ? KK(`${aK}upgrade_${wK}`, {
        level: (0, pK.A)(iK)
      }) : KK("alarm" === wK && iK >= 2 ? `${aK}upgrade_recallAlarm` : `${aK}upgrade_${wK}`)
    }

    function RK(KK) {
      return KK.chest ? null : AK.map((wK => {
        let iK = 0;
        for (const aK of KK.player) {
          var pK;
          if ((null === aK || void 0 === aK ? void 0 : aK.name) === wK) iK += null !== (pK = aK.amount) && void 0 !== pK ? pK : 1
        }
        return iK
      })).join(",")
    }

    function cK(KK) {
      return KK.split(",").map(Number)
    }

    function PK(KK, wK) {
      const iK = null === wK ? void 0 : cK(wK);
      return Object.fromEntries(AK.map(((wK, pK) => {
        var aK;
        const AK = KK[wK],
          XK = null !== (aK = null === AK || void 0 === AK ? void 0 : AK.amount) && void 0 !== aK ? aK : 0,
          VK = null === AK || void 0 === AK ? void 0 : AK.inventoryAmount;
        return [wK, iK && void 0 !== VK ? Math.max(0, XK + iK[pK] - VK) : XK]
      })))
    }

    function uK(KK, wK) {
      const iK = cK(wK);
      return AK.every(((wK, pK) => {
        var aK;
        return (null === (aK = KK[wK]) || void 0 === aK ? void 0 : aK.inventoryAmount) === iK[pK]
      }))
    }
  },
  66072: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(146),
      aK = iK(43092);
    const AK = ["Leaf Bed", "_Leaf Bed Head", ...pK.nc.flatMap((KK => [`${KK} Bed`, `_${KK} Bed Head`, `${KK} Strongbed`, `_${KK} Strongbed Head`]))];

    function XK() {
      let KK;
      return {
        onCreate(wK) {
          KK = wK
        },
        altVetoBlocks: AK,
        onPlayerAttemptAltAction(wK, iK, pK, AK, XK, VK) {
          var rK, QK;
          if ((0, aK.d)(KK.getMetaInfo(XK).rootName) && (!KK.isEntityInteractable(VK) && (function(KK) {
              return "CubeBlock" === KK || "SlabBlock" === KK || "StairsBlock" === KK
            }(QK = null === (rK = KK.vy(wK)) || void 0 === rK ? void 0 : rK.typeObj.type) || "TwoDBlock" === QK))) return "preventAction"
        }
      }
    }
  },
  43092: (KK, wK, iK) => {
    function pK(KK) {
      return KK.includes("Leaf Bed")
    }

    function aK(KK) {
      return / Bed(?: Head)?(?:\||$)/.test(KK) && !pK(KK)
    }

    function AK(KK) {
      return KK.includes(" Strongbed")
    }

    function XK(KK) {
      return pK(KK) || aK(KK) || AK(KK)
    }
    iK.d(wK, {
      d: () => XK,
      f: () => pK,
      h: () => AK,
      i: () => aK
    })
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);