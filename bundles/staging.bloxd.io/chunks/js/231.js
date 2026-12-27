export const id = 231;
export const ids = [231];
export const modules = {
  40028: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => cZ,
      h: () => AZ,
      i: () => bZ
    });
    var aZ = QZ(74),
      sZ = QZ(481),
      GZ = QZ(4573),
      pZ = QZ(1581),
      yZ = QZ(1909),
      rZ = QZ(1829),
      NZ = QZ(1509),
      gZ = QZ(20),
      IZ = QZ(1381),
      CZ = QZ(40033),
      KZ = QZ(10643),
      vZ = QZ(40040);
    const uZ = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function qZ(ZZ, fZ) {
      const QZ = 0 === ZZ.kills ? null : fZ(1 === ZZ.kills && ZZ.finalKill ? "postMatch:potgFinalKill" : uZ[Math.min(ZZ.kills, uZ.length - 1)]);
      if (0 === ZZ.beds) return null !== QZ && void 0 !== QZ ? QZ : "";
      if (null === QZ) return 1 === ZZ.beds ? fZ("postMatch:potgBedBreak") : fZ("postMatch:potgBedBreaks", {
        count: String(ZZ.beds)
      });
      const aZ = 1 === ZZ.beds ? fZ("postMatch:potgBedBreakJoined") : fZ("postMatch:potgBedBreaks", {
        count: String(ZZ.beds)
      });
      return fZ("postMatch:potgKillsAndBeds", {
        kills: QZ,
        beds: aZ
      })
    }
    var zZ = QZ(40045),
      hZ = QZ(1395);
    let oZ = null;
    const nZ = new Set;

    function JZ() {
      const ZZ = bZ(),
        fZ = function() {
          const [ZZ, fZ] = (0, aZ.useState)(oZ);
          return (0, aZ.useEffect)((() => {
            const ZZ = () => {
              fZ(oZ)
            };
            return nZ.add(ZZ), ZZ(), () => {
              nZ.delete(ZZ)
            }
          }), []), ZZ
        }(),
        QZ = (0, zZ.l)(),
        sZ = (0, CZ.e)(),
        {
          isUiHidden: GZ
        } = (0, gZ.p)(["isUiHidden"]);
      return null === ZZ || fZ === ZZ.key || QZ || sZ || GZ ? null : ZZ
    }

    function cZ() {
      const ZZ = JZ(),
        fZ = function() {
          const {
            isTouchScreen: ZZ,
            menuStack: fZ
          } = (0, gZ.p)(["isTouchScreen", "menuStack"]);
          return !ZZ && (0, IZ.h)(fZ) && !(0, IZ.m)(fZ, sZ.s.SHOP) && !(0, IZ.m)(fZ, sZ.s.WORLD_CODE)
        }(),
        {
          crosshairGameView: QZ
        } = (0, gZ.p)(["crosshairGameView"]);
      return null === ZZ || !fZ || QZ ? null : (0, hZ.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, hZ.jsx)(AZ, {
          offer: ZZ,
          close: () => {
            ! function(ZZ) {
              oZ = ZZ;
              for (const fZ of nZ) fZ()
            }(ZZ.key)
          }
        })
      })
    }

    function bZ() {
      const ZZ = (0, GZ.i)("matchReplay");
      return null !== ZZ && (0, KZ.f)(ZZ.key) ? null : ZZ
    }

    function AZ(ZZ) {
      let {
        offer: fZ,
        close: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return (0, hZ.jsxs)(pZ.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== fZ.play && (0, hZ.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, hZ.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: aZ("postMatch:playOfTheGame", {
              name: fZ.play.name
            })
          }), (0, hZ.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: qZ(fZ.play, aZ)
          })]
        }), (0, hZ.jsxs)(yZ.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var ZZ, QZ;
            (0, KZ.m)(fZ.key, null !== (ZZ = null === (QZ = fZ.play) || void 0 === QZ ? void 0 : QZ.playerEntityId) && void 0 !== ZZ ? ZZ : null).catch(vZ.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, hZ.jsx)(rZ.d, {
            name: "play"
          }), " ", null !== fZ.play ? aZ("postMatch:watch") : aZ("postMatch:watchMatch")]
        }), void 0 !== QZ && (0, hZ.jsx)(yZ.h, {
          className: "MatchReplayCardClose",
          onClick: QZ,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  40045: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => qZ,
      h: () => zZ,
      l: () => rZ,
      o: () => gZ,
      p: () => CZ,
      s: () => uZ
    });
    var aZ = QZ(74),
      sZ = QZ(1610),
      GZ = QZ(20);
    let pZ = !1;
    const yZ = new sZ.b;

    function rZ() {
      const [ZZ, fZ] = (0, aZ.useState)(pZ);
      return (0, aZ.useEffect)((() => (fZ(pZ), yZ.add(fZ))), []), ZZ
    }
    const NZ = 800;

    function gZ(ZZ) {
      return oZ(ZZ + NZ)
    }
    const IZ = 600;

    function CZ(ZZ) {
      return oZ(ZZ + IZ)
    }
    let KZ = 0,
      vZ = 0;

    function uZ(ZZ) {
      (0, aZ.useEffect)((() => {
        if (ZZ) return hZ(KZ + 1, vZ), () => {
          hZ(KZ - 1, vZ)
        }
      }), [ZZ])
    }

    function qZ(ZZ) {
      (0, aZ.useEffect)((() => {
        if (ZZ) return GZ.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          GZ.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ZZ])
    }

    function zZ(ZZ) {
      (0, aZ.useEffect)((() => {
        if (ZZ) return hZ(KZ, vZ + 1), () => {
          hZ(KZ, vZ - 1)
        }
      }), [ZZ])
    }

    function hZ(ZZ, fZ) {
      KZ = ZZ, vZ = fZ, GZ.e.set({
        isUiHiddenByPostMatch: ZZ > 0
      });
      const QZ = ZZ + fZ > 0;
      QZ !== pZ && (pZ = QZ, yZ.forEach((ZZ => {
        ZZ(QZ)
      })))
    }

    function oZ(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        const fZ = ZZ - performance.now();
        if (fZ <= 0) return void QZ(ZZ);
        const aZ = window.setTimeout((() => {
          QZ(ZZ)
        }), fZ);
        return () => {
          window.clearTimeout(aZ)
        }
      }), [ZZ]), fZ === ZZ || performance.now() >= ZZ
    }
  },
  40040: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      g: () => yZ,
      h: () => pZ
    });
    var aZ = QZ(1782),
      sZ = QZ(10648);
    const GZ = "Failed to load recording";

    function pZ(ZZ, fZ, QZ) {
      var GZ;
      console.error(fZ), aZ.NotificationProvider.showAlertPopup({
        title: ZZ,
        subtitle: null !== (GZ = (0, sZ.n)(fZ)) && void 0 !== GZ ? GZ : QZ,
        confirmText: "OK"
      })
    }

    function yZ(ZZ) {
      pZ(GZ, ZZ, sZ.e.cantOpen.text)
    }
  },
  40033: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    var aZ = QZ(2696),
      sZ = QZ(7055);

    function GZ() {
      const ZZ = (0, sZ.m)(),
        fZ = (0, aZ.f)("replay", (ZZ => null !== ZZ));
      return ZZ || fZ
    }
  },
  42937: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(74),
      sZ = QZ(13345),
      GZ = QZ(2696);

    function pZ(ZZ) {
      (0, GZ.c)("shotDamageToShow", ZZ);
      const fZ = (0, aZ.useRef)(ZZ);
      (0, aZ.useLayoutEffect)((() => {
        fZ.current = ZZ
      })), (0, aZ.useEffect)((() => (0, sZ.u)((() => {
        fZ.current()
      }))), [])
    }
  },
  42902: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ
    });
    var aZ = QZ(137),
      sZ = QZ(20),
      GZ = QZ(2696),
      pZ = QZ(1743),
      yZ = QZ(1970);

    function rZ() {
      const ZZ = (0, yZ.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: fZ,
          review: QZ
        } = (0, GZ.i)("connectedGame");
      return () => {
        QZ ? (0, yZ.navigateToHomePage)() : (0, pZ.db)((() => {
          (0, sZ.m)("inGameReplay"), ZZ((0, aZ.d)(fZ))
        }), "video_start")
      }
    }
  },
  13498: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ
    });
    var aZ = QZ(20),
      sZ = QZ(3058),
      GZ = QZ(1782),
      pZ = QZ(1845),
      yZ = QZ(7125);
    const rZ = async () => {
      if ((0, pZ.k)()) {
        if (!0 !== await GZ.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== aZ.e.get("gameState")) return
      }
      const ZZ = await (0, yZ.c)();
      "stay" !== ZZ && "inGame" === aZ.e.get("gameState") && ("save" === ZZ && (0, yZ.h)(), (0, sZ.h)())
    }
  },
  66047: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => fQ
    });
    var aZ = QZ(74);
    const sZ = "bedwarsLobby";
    var GZ = QZ(4607),
      pZ = QZ(66052),
      yZ = QZ(1360),
      rZ = QZ.n(yZ),
      NZ = QZ(481),
      gZ = QZ(746),
      IZ = QZ(450),
      CZ = QZ(1364),
      KZ = QZ(13498),
      vZ = QZ(2696),
      uZ = QZ(1829),
      qZ = QZ(2593),
      zZ = QZ(1909),
      hZ = QZ(1509),
      oZ = QZ(66063),
      nZ = QZ(66072),
      JZ = QZ(2820),
      cZ = QZ(42908),
      bZ = QZ(66080),
      AZ = QZ(39862),
      WZ = QZ(1395);
    const SZ = "bedwarsOverlays:",
      LZ = {
        void: `${SZ}diedVoid`,
        fall: `${SZ}diedFall`,
        mob: `${SZ}diedMob`,
        other: "respawnPage:youDied"
      };

    function eZ(ZZ, fZ) {
      return ZZ(LZ["player" === fZ ? "other" : fZ])
    }

    function MZ(ZZ, fZ) {
      const [, QZ, aZ, sZ, GZ] = fZ;
      return "spectated" === QZ ? "" === sZ ? ZZ(`${SZ}matchOver`) : ZZ(`${SZ}teamWins`, {
        team: (0, AZ.m)(ZZ, sZ)
      }) : "win" === QZ ? ZZ(`${SZ}victory`) : 0 === aZ || GZ.length <= 2 ? ZZ(`${SZ}defeat`) : ZZ(`${SZ}placeTitle`, {
        place: String(aZ)
      })
    }

    function XZ(ZZ) {
      var fZ;
      const QZ = null === (fZ = (0, bZ.d)(ZZ, "hud").wire) || void 0 === fZ ? void 0 : fZ[0],
        {
          wire: aZ,
          lobbyAt: sZ
        } = (0, bZ.d)(ZZ, "roundEnd"),
        GZ = (0, cZ.h)(sZ) > 0;
      return "ended" === QZ && "roundEnd" === aZ[0] && "spectated" !== aZ[1] && GZ ? aZ : null
    }

    function dZ(ZZ) {
      let {
        result: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, hZ.J)(), aZ = fZ[3];
      return (0, WZ.jsxs)("div", {
        className: rZ()("BedwarsResultHeading", {
          Won: "win" === fZ[1]
        }),
        children: [(0, WZ.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: MZ(QZ, fZ)
        }), "" !== aZ && (0, WZ.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, AZ.q)(aZ),
          children: QZ(`${SZ}teamWins`, {
            team: (0, AZ.m)(QZ, aZ)
          })
        })]
      })
    }

    function EZ(ZZ) {
      let {
        team: fZ,
        gone: QZ = !1
      } = ZZ;
      return (0, WZ.jsx)("span", {
        className: rZ()("BedwarsBedIcon", {
          Gone: QZ
        }),
        children: (0, WZ.jsx)(JZ.d, {
          itemName: (0, AZ.i)(fZ),
          amount: 0
        })
      })
    }

    function tZ(ZZ) {
      var fZ;
      let {
        store: QZ,
        titleKey: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, hZ.J)(), pZ = (0, bZ.d)(QZ, "leaderboard"), yZ = (0, bZ.d)(QZ, "spectators"), gZ = (0, nZ.q)(), [, IZ = "", vZ = "", qZ = "", , JZ = []] = null !== (fZ = (0, bZ.d)(QZ, "hud").wire) && void 0 !== fZ ? fZ : [], cZ = JZ.filter((ZZ => ZZ[3] > 0)), LZ = (0, AZ.O)(cZ, qZ);
      return (0, WZ.jsx)(oZ.f, {
        titleId: "bedwarsBoardTitle",
        title: sZ(`${SZ}${aZ}`),
        className: rZ()("BedwarsBoard", {
          BedwarsBoardCols3: HZ(JZ.length)
        }),
        leading: (0, WZ.jsxs)(zZ.M, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, KZ.e)()
          },
          children: [(0, WZ.jsx)(uZ.d, {
            name: "arrow-left"
          }), " ", sZ(`${SZ}leave`)]
        }),
        meta: (0, WZ.jsxs)(WZ.Fragment, {
          children: [IZ && (0, WZ.jsx)("span", {
            children: IZ
          }), vZ && (0, WZ.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: vZ
          })]
        }),
        footer: (0, WZ.jsxs)(WZ.Fragment, {
          children: [(0, WZ.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: yZ.length > 0 && (0, WZ.jsxs)(WZ.Fragment, {
              children: [(0, WZ.jsx)(uZ.d, {
                name: "eye"
              }), " ", sZ(`${SZ}watching`, {
                count: yZ.length
              }), " ", (0, WZ.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: yZ.map(gZ).join(", ")
              })]
            })
          }), (0, WZ.jsx)(zZ.d, {
            onClick: () => {
              (0, GZ.i)(), CZ.f.openPage(NZ.s.LOBBY_LEADERBOARD)
            },
            children: sZ(`${SZ}lobbyAndPlayers`)
          })]
        }),
        children: LZ.map((ZZ => (0, WZ.jsx)(iZ, {
          team: ZZ,
          mine: ZZ[0] === qZ,
          rows: pZ.filter((fZ => fZ[2] === ZZ[0]))
        }, ZZ[0])))
      })
    }

    function iZ(ZZ) {
      let {
        team: [fZ, QZ, aZ, , sZ],
        mine: GZ,
        rows: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, hZ.J)(), NZ = (0, nZ.q)(), gZ = (0, nZ.l)(), IZ = (0, vZ.i)("lobbyLeaderboardRows"), CZ = (0, vZ.i)("players"), KZ = [{
        key: "name",
        header: (0, WZ.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, WZ.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, WZ.jsx)(EZ, {
              team: fZ,
              gone: "gone" === QZ
            }), (0, AZ.m)(yZ, fZ), GZ && (0, WZ.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", yZ(`${SZ}you`)]
            })]
          }), (0, WZ.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== QZ && (0, WZ.jsxs)(WZ.Fragment, {
              children: [(0, WZ.jsx)(uZ.d, {
                name: "check"
              }), " ", yZ(`${SZ}bed`)]
            }), "gone" === QZ && !sZ && yZ(`${SZ}alive`, {
              players: String(aZ)
            }), "gone" === QZ && sZ && yZ(`${SZ}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, WZ.jsx)("abbr", {
          title: yZ(`${SZ}kills`),
          children: yZ(`${SZ}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, WZ.jsx)("abbr", {
          title: yZ(`${SZ}finalKills`),
          children: yZ(`${SZ}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, WZ.jsx)("abbr", {
          title: yZ(`${SZ}bedsBroken`),
          children: yZ(`${SZ}bedsShort`)
        })
      }];
      return (0, WZ.jsx)(oZ.e, {
        card: !0,
        className: rZ()("BedwarsBoardCard", {
          Mine: GZ
        }),
        columns: KZ,
        teamStyle: (0, AZ.q)(fZ),
        rows: pZ,
        getRowKey: ZZ => ZZ[0],
        renderRow: ZZ => {
          let [fZ, QZ, , aZ, sZ, GZ, pZ] = ZZ;
          return (0, WZ.jsx)(oZ.b, {
            playerId: fZ,
            name: PZ(CZ.byId[fZ], NZ(QZ)),
            mine: fZ === gZ,
            dead: "alive" !== pZ,
            note: UZ(IZ[fZ]),
            values: [aZ, sZ, GZ]
          })
        }
      })
    }

    function HZ(ZZ) {
      return 3 === ZZ || 5 === ZZ || 6 === ZZ
    }

    function PZ(ZZ, fZ) {
      var QZ;
      if ((null === ZZ || void 0 === ZZ ? void 0 : ZZ.name) !== fZ) return fZ;
      const aZ = null === (QZ = ZZ.cosmetics) || void 0 === QZ ? void 0 : QZ.nameColour;
      return (0, WZ.jsx)(qZ.c, {
        text: (0, gZ.u)(ZZ.ranks, fZ, aZ === IZ.e ? void 0 : aZ)
      })
    }

    function UZ(ZZ) {
      var fZ, QZ;
      const aZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.values) || void 0 === fZ ? void 0 : fZ.rank,
        sZ = null === ZZ || void 0 === ZZ || null === (QZ = ZZ.values) || void 0 === QZ ? void 0 : QZ.mmrDisplay;
      return void 0 === aZ || void 0 === sZ ? null : (0, WZ.jsxs)(WZ.Fragment, {
        children: [(0, WZ.jsx)(qZ.c, {
          text: aZ
        }), " \xb7 ", (0, WZ.jsx)(qZ.c, {
          text: sZ
        })]
      })
    }
    var kZ = QZ(66083);
    const VZ = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function DZ(ZZ) {
      return `bedwars:${ZZ}`
    }
    class YZ extends bZ.b {
      constructor() {
        super(DZ, {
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
      zC(ZZ, fZ) {
        switch (ZZ) {
          case "bedwarsHud":
            return this.receiveHud(fZ), !0;
          case sZ: {
            const ZZ = fZ;
            return this.set("lobby", {
              wire: ZZ,
              startsAt: "lobby" === ZZ[0] ? (0, kZ.b)(ZZ[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ZZ = fZ;
            return this.set("roundEnd", {
              wire: ZZ,
              lobbyAt: "roundEnd" === ZZ[0] ? performance.now() + ZZ[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ZZ, QZ] = fZ;
            return this.set("leaderboard", ZZ), this.set("spectators", QZ), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(fZ), !0;
          default:
            return !1
        }
      }
      receiveHud(ZZ) {
        var fZ, QZ;
        const aZ = this.get("hud"),
          sZ = (null === (fZ = aZ.wire) || void 0 === fZ ? void 0 : fZ[0]) === ZZ[0];
        if (aZ.wire && !sZ && "lobby" === ZZ[0]) {
          for (const ZZ of VZ) this.set(ZZ, null);
          this.set("eliminations", [])
        }
        const GZ = new Map(sZ && aZ.wire ? aZ.wire[6].map(((ZZ, fZ) => {
            let [QZ] = ZZ;
            return [QZ, aZ.scheduleAt[fZ]]
          })) : []),
          [pZ, yZ] = ZZ[7],
          rZ = ZZ[8],
          NZ = sZ ? null === (QZ = aZ.wire) || void 0 === QZ ? void 0 : QZ[8] : null,
          gZ = null !== rZ && (null === NZ || void 0 === NZ ? void 0 : NZ[0]) === rZ[0] && NZ[1] === rZ[1];
        this.set("hud", {
          wire: ZZ,
          scheduleAt: ZZ[6].map((ZZ => {
            var fZ;
            let [QZ, aZ] = ZZ;
            return (0, kZ.b)(aZ, null !== (fZ = GZ.get(QZ)) && void 0 !== fZ ? fZ : 0)
          })),
          shrinkAt: "scheduled" === pZ ? (0, kZ.b)(yZ, aZ.shrinkAt) : 0,
          matchEventAt: null === rZ ? 0 : (0, kZ.b)(rZ[2], gZ ? aZ.matchEventAt : 0)
        })
      }
      receiveEvent(ZZ) {
        switch (ZZ[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(ZZ)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(ZZ));
            break;
          case "teamEliminated": {
            const fZ = this.entry(ZZ);
            this.set("teamEliminated", fZ), this.set("eliminations", [...this.get("eliminations"), fZ]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(ZZ));
            break;
          case "alarm":
            this.set("alarm", this.entry(ZZ));
            break;
          case "death":
            this.set("death", this.entry(ZZ))
        }
      }
    }
    var OZ = QZ(66087),
      FZ = QZ(66091),
      TZ = QZ(66120);

    function RZ(ZZ) {
      let {
        store: fZ,
        votes: QZ,
        mode: aZ
      } = ZZ;
      const sZ = (0, bZ.d)(fZ, "lobby");
      if ("lobby" !== sZ.wire[0]) return null;
      const GZ = sZ.wire;
      return (0, WZ.jsx)(OZ.d, {
        status: (0, WZ.jsx)(mZ, {
          wire: GZ,
          startsAt: sZ.startsAt
        }),
        cards: GZ[7].length > 0 && (0, WZ.jsx)(TZ.c, {
          maps: GZ[7],
          myVoteWeight: GZ[8],
          mapAdd: GZ[9],
          votes: QZ,
          imageDir: aZ.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: ZZ => "" === ZZ ? null : ZZ
        })
      })
    }
    const mZ = (0, aZ.memo)((function(ZZ) {
      let {
        wire: fZ,
        startsAt: QZ
      } = ZZ;
      const [, aZ, , sZ, GZ, pZ, yZ] = fZ, {
        t: rZ
      } = (0, hZ.J)();
      return (0, WZ.jsxs)(FZ.i, {
        waiting: "waiting" === aZ,
        startsAt: QZ,
        children: [pZ.length > 0 && (0, WZ.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, WZ.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: pZ.map((ZZ => {
              let [fZ, QZ, aZ] = ZZ;
              return (0, WZ.jsx)(FZ.e, {
                className: "BedwarsLobbyPad",
                label: yZ === fZ ? (0, AZ.m)(rZ, fZ) : void 0,
                title: (0, AZ.m)(rZ, fZ),
                count: QZ,
                cap: aZ,
                mine: yZ === fZ,
                style: (0, AZ.q)(fZ)
              }, fZ)
            }))
          }), (0, WZ.jsx)(FZ.m, {
            onPad: "" !== yZ
          })]
        }), 0 === pZ.length && (0, WZ.jsx)(FZ.h, {
          count: sZ,
          max: GZ
        })]
      })
    }));
    var lZ = QZ(1900),
      xZ = QZ(42808),
      wZ = QZ(20),
      jZ = QZ(2806),
      BZ = QZ(1581),
      Zf = QZ(7076),
      ff = QZ(1415),
      Qf = QZ(1167),
      af = QZ(66124),
      sf = QZ(66098),
      Gf = QZ(66132);

    function pf(ZZ) {
      let {
        moments: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, hZ.J)(), {
        isTouchScreen: aZ
      } = (0, wZ.p)(["isTouchScreen"]), {
        bedLost: sZ,
        stamp: GZ
      } = fZ;
      return (0, WZ.jsxs)(WZ.Fragment, {
        children: [null !== sZ && (0, WZ.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, sZ), null !== GZ && (0, WZ.jsx)(Gf.d, {
          place: aZ ? "BelowCrosshair" : "OverHotbar",
          children: (0, WZ.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, WZ.jsxs)(BZ.d, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, WZ.jsx)(uZ.d, {
                name: "skull"
              }), QZ(`${AZ.f}finalKill`)]
            }), (0, WZ.jsx)("span", {
              className: "SmallTextBold",
              children: GZ.victimName
            })]
          }, GZ.id)
        })]
      })
    }

    function yf(ZZ) {
      let {
        myTeam: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, hZ.J)();
      return (0, WZ.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, WZ.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, WZ.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, WZ.jsx)(JZ.d, {
              itemName: (0, AZ.i)(fZ),
              amount: 0
            })
          }), QZ(`${AZ.f}yourBedDestroyed`)]
        }), (0, WZ.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: QZ(`${AZ.f}noMoreRespawns`)
        })]
      })
    }

    function rf(ZZ) {
      let {
        hud: fZ,
        wire: QZ,
        moments: sZ,
        matchEvents: GZ,
        onToastsUnder: pZ
      } = ZZ;
      const [yZ, NZ] = (0, aZ.useState)(null), [gZ, IZ] = (0, aZ.useState)(null), {
        top: CZ
      } = (0, Zf.$)(gZ, yZ), {
        isTouchScreen: KZ
      } = (0, wZ.p)(["isTouchScreen"]), vZ = (0, Qf.o)(ff.p) && KZ;
      (0, af.b)(gZ, CZ), (0, sf.d)(gZ, CZ, pZ);
      const [, , , uZ, , qZ, zZ, hZ, oZ] = QZ, nZ = null !== sZ.toast && (0, WZ.jsx)(vf, {
        toast: sZ.toast
      }, `toast-${sZ.toast.id}`), JZ = "scheduled" === hZ[0] && (0 === zZ.length || fZ.shrinkAt < fZ.scheduleAt[0]);
      return (0, WZ.jsxs)("div", {
        ref: NZ,
        className: "BedwarsTopHud",
        style: null === CZ ? void 0 : {
          top: CZ
        },
        children: [(0, WZ.jsxs)("div", {
          ref: IZ,
          className: "BedwarsTopStatus",
          children: [(0, WZ.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, AZ.O)(qZ, uZ).map((ZZ => (0, WZ.jsx)(Nf, {
              team: ZZ,
              mine: ZZ[0] === uZ,
              flashing: sZ.flashes.has(ZZ[0])
            }, ZZ[0])))
          }), (0, WZ.jsxs)("div", {
            className: rZ()("BedwarsPhaseRow", {
              Events: GZ
            }),
            children: [zZ.length > 0 && !JZ && (0, WZ.jsx)(gf, {
              phase: zZ[0][0],
              endsAt: fZ.scheduleAt[0]
            }), "collapsing" === hZ[0] && (0, WZ.jsx)(Cf, {
              endsAt: 0
            }), JZ && (0, WZ.jsx)(Cf, {
              endsAt: fZ.shrinkAt
            }), null !== oZ && (0, WZ.jsx)(If, {
              matchEvent: oZ,
              endsAt: fZ.matchEventAt
            })]
          }), vZ && (0, WZ.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, WZ.jsx)(vf, {
              toast: Kf,
              sizer: !0
            }), nZ]
          })]
        }), null !== sZ.bedLost && (0, WZ.jsx)(yf, {
          myTeam: uZ
        }, `bed-${sZ.bedLost}`), !vZ && nZ]
      })
    }

    function Nf(ZZ) {
      let {
        team: fZ,
        mine: QZ,
        flashing: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, hZ.J)(), {
        isTouchScreen: GZ
      } = (0, wZ.p)(["isTouchScreen"]), [pZ, yZ, NZ, gZ, IZ] = fZ, CZ = "gone" !== yZ;
      return (0, WZ.jsxs)(BZ.d, {
        level: 3,
        className: rZ()("BedwarsTeamChip", {
          Mine: QZ,
          Out: IZ,
          NoBed: !CZ && !IZ,
          Flash: aZ
        }),
        style: (0, AZ.q)(pZ),
        children: [IZ && (0, WZ.jsx)(uZ.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !IZ && CZ && (0, WZ.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, WZ.jsx)(JZ.d, {
            itemName: (0, AZ.i)(pZ),
            amount: 0
          })
        }), !IZ && !CZ && (0, WZ.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: NZ
        }), !IZ && gZ > 1 && (0, WZ.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: gZ
          }, ((ZZ, fZ) => (0, WZ.jsx)("i", {
            className: rZ()({
              On: fZ < NZ
            })
          }, fZ)))
        }), QZ && !GZ && (0, WZ.jsx)("span", {
          className: "BedwarsYouTag",
          children: sZ(`${AZ.f}you`)
        })]
      })
    }

    function gf(ZZ) {
      let {
        phase: fZ,
        endsAt: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, hZ.J)(), sZ = (0, cZ.h)(QZ), GZ = (0, AZ.G)(fZ);
      return (0, WZ.jsxs)(BZ.d, {
        level: 3,
        surface: "hud",
        className: rZ()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === fZ,
          Pulse: sZ <= 10
        }),
        children: [null !== GZ && (0, WZ.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, WZ.jsx)(JZ.d, {
            itemName: GZ,
            amount: 0
          })
        }), null === GZ && (0, WZ.jsx)(uZ.d, {
          name: (0, AZ.D)(fZ),
          className: "BedwarsPhaseIcon"
        }), (0, WZ.jsx)("span", {
          children: (0, AZ.j)(aZ, fZ)
        }), (0, WZ.jsx)("b", {
          children: (0, cZ.d)(sZ)
        })]
      })
    }

    function If(ZZ) {
      let {
        matchEvent: fZ,
        endsAt: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, hZ.J)(), sZ = (0, cZ.h)(QZ), [GZ, pZ, , yZ, NZ] = fZ, gZ = aZ(`${AZ.f}matchEvent_${GZ}`), IZ = "running" === pZ;
      return (0, WZ.jsxs)(BZ.d, {
        level: 3,
        surface: "hud",
        className: rZ()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !IZ && sZ <= 10
        }),
        style: {
          "--event": NZ
        },
        children: [(0, WZ.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, WZ.jsx)(jZ.e, {
            icon: yZ,
            style: {
              color: NZ,
              fontSize: "1em"
            }
          })
        }), !IZ && (0, WZ.jsx)("span", {
          children: aZ(`${AZ.f}matchEventIn`, {
            name: gZ
          })
        }), IZ && (0, WZ.jsxs)(WZ.Fragment, {
          children: [(0, WZ.jsx)("span", {
            className: "BedwarsEventName",
            children: gZ
          }), (0, WZ.jsx)(uZ.d, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, WZ.jsx)("span", {
            className: "BedwarsEventSafe",
            children: aZ(`${AZ.f}bedsSafe`)
          })]
        }), (0, WZ.jsx)("b", {
          children: (0, cZ.d)(sZ)
        })]
      })
    }

    function Cf(ZZ) {
      let {
        endsAt: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, hZ.J)(), aZ = (0, cZ.h)(fZ);
      return (0, WZ.jsxs)(BZ.d, {
        level: 3,
        surface: "hud",
        className: rZ()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== fZ && aZ <= 10
        }),
        children: [(0, WZ.jsx)(uZ.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, WZ.jsx)("span", {
          children: QZ(0 === fZ ? `${AZ.f}arenaCollapsing` : `${AZ.f}arenaCollapse`)
        }), 0 !== fZ && (0, WZ.jsx)("b", {
          children: (0, cZ.d)(aZ)
        })]
      })
    }
    const Kf = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, AZ.i)("Red"),
      title: "\xa0",
      sub: ""
    };

    function vf(ZZ) {
      let {
        toast: fZ,
        sizer: QZ = !1
      } = ZZ;
      const {
        accent: aZ,
        iconItem: sZ,
        icon: GZ = "arrow-up",
        title: pZ,
        sub: yZ
      } = fZ, NZ = "team" in aZ ? aZ.team : null;
      return (0, WZ.jsxs)(BZ.d, {
        level: 3,
        surface: "hud",
        className: rZ()("BedwarsToast SmallTextBold", "tone" in aZ ? aZ.tone : "Team", {
          BedwarsToastSizer: QZ
        }),
        style: null === NZ ? void 0 : (0, AZ.q)(NZ),
        "aria-hidden": QZ || void 0,
        children: [null !== sZ && (0, WZ.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, WZ.jsx)(JZ.d, {
            itemName: sZ,
            amount: 0
          })
        }), null === sZ && (0, WZ.jsx)(uZ.d, {
          name: GZ,
          className: "BedwarsToastIcon"
        }), (0, WZ.jsx)("span", {
          className: "BedwarsToastTitle",
          children: pZ
        }), "" !== yZ && (0, WZ.jsx)("span", {
          className: "BedwarsToastSub",
          children: yZ
        })]
      })
    }
    var uf = QZ(1381),
      qf = QZ(4573),
      zf = QZ(42900),
      hf = QZ(66141);
    const of = "BedwarsWalletAboveBars";
    let nf = 1;

    function Jf() {
      const ZZ = (0, qf.i)("currencyAmounts");
      return ZZ ? (0, WZ.jsx)(zf.e, {
        placement: "statBars",
        children: (0, WZ.jsx)(bf, {
          currencies: ZZ
        })
      }) : null
    }

    function bf(ZZ) {
      let {
        currencies: fZ
      } = ZZ;
      const [QZ, sZ] = (0, aZ.useState)(null), [GZ, pZ] = (0, aZ.useState)(null), yZ = function(ZZ, fZ) {
        const [QZ, sZ] = (0, aZ.useState)(!1);
        return (0, aZ.useLayoutEffect)((() => {
          const QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.closest(".BottomScreenStatBarList");
          if (!ZZ || !fZ || !QZ) return;
          const aZ = () => {
            const aZ = QZ.getBoundingClientRect(),
              GZ = QZ.querySelector(".BottomScreenStatBarWrapper"),
              pZ = aZ.left + fZ.getBoundingClientRect().width,
              yZ = GZ ? GZ.getBoundingClientRect().left - 8 : aZ.right;
            sZ(yZ - pZ < ZZ.scrollWidth)
          };
          aZ();
          const GZ = new ResizeObserver(aZ);
          GZ.observe(QZ), GZ.observe(ZZ), GZ.observe(fZ);
          const pZ = new MutationObserver(aZ);
          return pZ.observe(QZ, {
            childList: !0
          }), () => {
            GZ.disconnect(), pZ.disconnect()
          }
        }), [ZZ, fZ]), (0, aZ.useEffect)((() => (document.body.classList.toggle(of, QZ), () => {
          document.body.classList.remove(of)
        })), [QZ]), QZ
      }(QZ, GZ), gZ = function(ZZ) {
        const fZ = (0, vZ.f)("inventory", AZ.y),
          QZ = (0, aZ.useRef)(!1);
        null === fZ ? QZ.current = !1 : !QZ.current && (0, AZ.C)(ZZ, fZ) && (QZ.current = !0);
        const sZ = QZ.current ? fZ : null;
        return (0, aZ.useMemo)((() => (0, AZ.S)(ZZ, sZ)), [ZZ, sZ])
      }(fZ), IZ = function(ZZ) {
        var fZ, QZ;
        const sZ = (0, uf.m)((0, CZ.p)(), NZ.s.SHOP),
          [GZ, pZ] = (0, aZ.useState)([]),
          yZ = (0, aZ.useRef)({}),
          rZ = (0, aZ.useRef)({}),
          gZ = (0, aZ.useRef)(0);
        (0, aZ.useEffect)((() => {
          let fZ = !1;
          for (const aZ of AZ.c) {
            const GZ = ZZ[aZ],
              pZ = yZ.current[aZ];
            var QZ;
            if (yZ.current[aZ] = GZ, void 0 !== pZ && GZ > pZ && !sZ) rZ.current[aZ] = (null !== (QZ = rZ.current[aZ]) && void 0 !== QZ ? QZ : 0) + GZ - pZ, fZ = !0
          }
          fZ && (window.clearTimeout(gZ.current), gZ.current = window.setTimeout((() => {
            const ZZ = performance.now(),
              fZ = AZ.c.flatMap((fZ => {
                var QZ;
                const aZ = null !== (QZ = rZ.current[fZ]) && void 0 !== QZ ? QZ : 0;
                return aZ > 0 ? [{
                  id: nf++,
                  currency: fZ,
                  amount: aZ,
                  until: ZZ + 1200
                }] : []
              }));
            rZ.current = {}, pZ((QZ => [...QZ.filter((fZ => {
              let {
                until: QZ
              } = fZ;
              return QZ > ZZ
            })), ...fZ]))
          }), 600))
        }), [ZZ, sZ]), (0, aZ.useEffect)((() => () => {
          window.clearTimeout(gZ.current)
        }), []);
        const IZ = performance.now(),
          KZ = GZ.filter((ZZ => {
            let {
              until: fZ
            } = ZZ;
            return fZ > IZ
          }));
        return (0, hf.d)(null !== (fZ = null === (QZ = KZ[0]) || void 0 === QZ ? void 0 : QZ.until) && void 0 !== fZ ? fZ : 0), KZ
      }((0, aZ.useMemo)((() => (0, AZ.S)(fZ, null)), [fZ]));
      return (0, WZ.jsxs)(WZ.Fragment, {
        children: [(0, WZ.jsx)("span", {
          ref: pZ,
          className: "BedwarsWalletReach"
        }), (0, WZ.jsx)("div", {
          ref: sZ,
          className: rZ()("BedwarsWallet", {
            AboveBars: yZ
          }),
          children: AZ.c.map((ZZ => {
            const fZ = gZ[ZZ];
            return (0, WZ.jsxs)(BZ.d, {
              level: 3,
              surface: "hud",
              className: rZ()("BedwarsWalletChip", {
                Zero: 0 === fZ
              }),
              children: [(0, WZ.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, WZ.jsx)(JZ.d, {
                  itemName: ZZ,
                  amount: 0
                })
              }), (0, WZ.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: fZ
              }), IZ.filter((fZ => fZ.currency === ZZ)).map((ZZ => (0, WZ.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ZZ.amount}`
              }, ZZ.id)))]
            }, ZZ)
          }))
        })]
      })
    }
    var Af = QZ(42937),
      Wf = QZ(66143);
    const Sf = {
      shown: null,
      waiting: []
    };

    function Lf(ZZ) {
      if (ZZ.length <= 4) return ZZ;
      const fZ = ZZ.reduce(((ZZ, fZ) => fZ.at < ZZ.at ? fZ : ZZ));
      return ZZ.filter((ZZ => ZZ !== fZ))
    }
    let ef = 1;

    function Mf(ZZ, fZ) {
      var QZ, sZ;
      const {
        t: GZ
      } = (0, hZ.J)(), pZ = (0, nZ.q)(), yZ = (0, nZ.l)(), [rZ, NZ] = (0, aZ.useState)(Sf), gZ = (0, aZ.useRef)(0), IZ = (0, aZ.useRef)(0);
      (0, aZ.useEffect)((() => {
        if (fZ) return () => {
          IZ.current = performance.now()
        }
      }), [fZ]);
      const [, CZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0), [KZ, uZ] = (0, aZ.useState)(new Map), [qZ, zZ] = (0, aZ.useState)(null), [oZ, JZ] = (0, aZ.useState)(null), cZ = (0, aZ.useRef)(null);
      cZ.current ??= Xf(ZZ.get("hud"));
      const bZ = ZZ => {
        const fZ = performance.now();
        NZ((QZ => function(ZZ, fZ) {
          return {
            ...ZZ,
            waiting: Lf([...ZZ.waiting, fZ])
          }
        }(QZ, {
          ...ZZ,
          id: ef++,
          at: fZ
        })))
      };
      (0, Af.d)((() => {
        const ZZ = performance.now(),
          fZ = gZ.current <= ZZ;
        gZ.current = ZZ + 4e3, fZ && CZ()
      }));
      const WZ = ZZ => {
          uZ((fZ => new Map(fZ).set(ZZ, performance.now() + 1600)))
        },
        LZ = (0, aZ.useRef)(null);
      (0, vZ.c)("localPlayerAliveSet", (fZ => {
        var QZ;
        if (!fZ) return void(LZ.current ??= performance.now());
        const aZ = ZZ.get("death"),
          sZ = LZ.current;
        if (LZ.current = null, null === sZ || !aZ || !(0, Wf.c)(aZ.at, sZ)) return;
        const [, yZ, rZ, IZ, CZ, KZ, , , vZ] = aZ.wire;
        if (vZ || "match" !== (null === (QZ = ZZ.get("hud").wire) || void 0 === QZ ? void 0 : QZ[0])) return;
        const uZ = "player" === yZ && "" !== rZ,
          qZ = {
            id: ef++,
            at: performance.now(),
            accent: uZ ? {
              team: CZ
            } : {
              tone: "Red"
            },
            iconItem: uZ && "" !== KZ ? KZ : null,
            icon: "skull",
            title: uZ ? GZ("respawnPage:killedBy", {
              name: pZ(IZ)
            }) : eZ(GZ, yZ),
            sub: uZ ? KZ : "" === IZ ? "" : GZ(`${SZ}lastHitBy`, {
              name: pZ(IZ)
            })
          };
        gZ.current = 0, NZ((ZZ => function(ZZ, fZ) {
          return {
            shown: {
              toast: fZ,
              until: fZ.at + 3e3
            },
            waiting: ZZ.waiting
          }
        }(ZZ, qZ)))
      })), (0, lZ.i)(DZ("bedDestroyed"), (ZZ => {
        if (!ZZ) return;
        const [, fZ, QZ, , aZ, , sZ] = ZZ.wire;
        sZ ? zZ({
          until: performance.now() + 2500,
          value: ZZ.seq
        }) : (WZ(fZ), "phase" !== QZ && bZ({
          accent: {
            team: fZ
          },
          iconItem: (0, AZ.i)(fZ),
          title: GZ(`${AZ.f}bedDestroyed`, {
            team: (0, AZ.m)(GZ, fZ)
          }),
          sub: "" === aZ ? "" : GZ(`${AZ.f}byPlayer`, {
            name: pZ(aZ)
          })
        }))
      })), (0, lZ.i)(DZ("teamEliminated"), (fZ => {
        var QZ;
        const aZ = null === (QZ = ZZ.get("hud").wire) || void 0 === QZ ? void 0 : QZ[3];
        if (!fZ || fZ.wire[1] === aZ) return;
        const sZ = fZ.wire[1];
        WZ(sZ), bZ({
          accent: {
            team: sZ
          },
          iconItem: (0, AZ.i)(sZ),
          title: GZ(`${AZ.f}teamEliminated`, {
            team: (0, AZ.m)(GZ, sZ)
          }),
          sub: ""
        })
      })), (0, lZ.i)(DZ("finalKills"), (ZZ => {
        const fZ = ZZ.at(-1);
        fZ && fZ.wire[1] === yZ && JZ({
          until: performance.now() + 1800,
          value: {
            id: fZ.seq,
            victimName: pZ(fZ.wire[5])
          }
        })
      })), (0, lZ.i)(DZ("upgrade"), (ZZ => {
        if (!ZZ) return;
        const [, fZ, QZ, aZ, sZ] = ZZ.wire;
        if (fZ === yZ) return;
        const rZ = (0, AZ.u)(GZ, aZ, sZ);
        bZ({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === fZ ? GZ(`${AZ.f}upgradeFree`, {
            upgrade: rZ
          }) : GZ(`${AZ.f}upgradeBought`, {
            name: pZ(QZ),
            upgrade: rZ
          }),
          sub: ""
        })
      })), (0, lZ.i)(DZ("hud"), (ZZ => {
        var fZ;
        const QZ = Xf(ZZ),
          aZ = performance.now();
        if ("match" === (null === (fZ = ZZ.wire) || void 0 === fZ ? void 0 : fZ[0]))
          for (const [pZ, yZ] of null !== (sZ = cZ.current) && void 0 !== sZ ? sZ : []) {
            var sZ;
            !QZ.has(pZ) && yZ <= aZ + 2e3 && bZ({
              accent: {
                tone: "bedsGone" === pZ ? "Red" : "Cyan"
              },
              iconItem: (0, AZ.G)(pZ),
              title: (0, AZ.j)(GZ, pZ),
              sub: GZ(`${AZ.f}phaseReached_${pZ}`)
            })
          }
        cZ.current = QZ
      }));
      const MZ = performance.now(),
        XZ = gZ.current > MZ,
        dZ = XZ || fZ,
        {
          shown: EZ
        } = rZ,
        tZ = null !== EZ && EZ.until > MZ;
      (0, aZ.useEffect)((() => {
        const ZZ = performance.now();
        NZ((QZ => function(ZZ, fZ, QZ) {
          const {
            shown: aZ,
            waiting: sZ
          } = ZZ, GZ = null !== aZ && aZ.until > fZ;
          if (QZ > fZ) return GZ ? {
            shown: null,
            waiting: Lf([aZ.toast, ...sZ])
          } : ZZ;
          if (GZ) return ZZ;
          const pZ = sZ.filter((ZZ => {
            let {
              at: aZ
            } = ZZ;
            return fZ - Math.max(aZ, QZ) < 15e3
          }));
          if (0 === pZ.length) return null === aZ && 0 === sZ.length ? ZZ : Sf;
          const [yZ, ...rZ] = pZ;
          return {
            shown: {
              toast: yZ,
              until: fZ + (rZ.length > 0 ? 2e3 : 3e3)
            },
            waiting: rZ
          }
        }(QZ, ZZ, fZ ? 1 / 0 : Math.max(gZ.current, IZ.current))))
      }), [rZ, tZ, XZ, fZ]);
      const iZ = new Map([...KZ].filter((ZZ => {
          let [, fZ] = ZZ;
          return fZ > MZ
        }))),
        HZ = [tZ ? EZ.until : 0, ...iZ.values(), null !== (QZ = null === qZ || void 0 === qZ ? void 0 : qZ.until) && void 0 !== QZ ? QZ : 0, null !== (sZ = null === oZ || void 0 === oZ ? void 0 : oZ.until) && void 0 !== sZ ? sZ : 0, XZ && rZ.waiting.length > 0 ? gZ.current : 0].filter((ZZ => ZZ > MZ));
      return (0, hf.d)(HZ.length > 0 ? Math.min(...HZ) : 0), {
        toast: tZ && !dZ ? EZ.toast : null,
        flashes: iZ,
        bedLost: qZ && qZ.until > MZ ? qZ.value : null,
        stamp: oZ && oZ.until > MZ ? oZ.value : null
      }
    }

    function Xf(ZZ) {
      var fZ, QZ;
      return new Map((null !== (fZ = null === (QZ = ZZ.wire) || void 0 === QZ ? void 0 : QZ[6]) && void 0 !== fZ ? fZ : []).map(((fZ, QZ) => {
        let [aZ] = fZ;
        return [aZ, ZZ.scheduleAt[QZ]]
      })))
    }

    function df(ZZ) {
      let {
        store: fZ,
        mode: QZ
      } = ZZ;
      const sZ = (0, bZ.d)(fZ, "hud"),
        GZ = (0, nZ.p)(),
        [pZ, yZ] = (0, aZ.useState)(!1),
        rZ = Mf(fZ, pZ),
        {
          t: NZ
        } = (0, hZ.J)();
      ! function(ZZ, fZ) {
        (0, aZ.useEffect)((() => (0, xZ.o)({
          mark: (QZ, aZ) => function(ZZ, fZ, QZ, aZ) {
            const sZ = null === fZ.victim.id ? (0, AZ.K)(fZ.withItem) : null;
            if (null !== sZ) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: aZ(`${AZ.f}bedRow`, {
                team: (0, AZ.m)(aZ, sZ)
              })
            };
            const GZ = fZ.killer.id !== fZ.victim.id && ZZ.get("leaderboard").some((ZZ => {
              let [QZ] = ZZ;
              return QZ === fZ.killer.id
            }));
            return ZZ.get("finalKills").some((ZZ => {
              let {
                at: aZ,
                wire: sZ
              } = ZZ;
              return sZ[4] === fZ.victim.id && (!GZ || sZ[1] === fZ.killer.id) && Math.abs(aZ - QZ) < 1e3
            })) ? {
              tag: aZ(`${AZ.f}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ZZ, QZ, aZ, fZ)
        })), [ZZ, fZ]), (0, lZ.i)(DZ("finalKills"), xZ.m)
      }(fZ, NZ);
      const gZ = sZ.wire;
      if (!gZ || "match" !== gZ[0] || GZ) return null;
      const IZ = gZ[4];
      return (0, WZ.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, WZ.jsx)(rf, {
          hud: sZ,
          wire: gZ,
          moments: rZ,
          matchEvents: QZ.matchEvents,
          onToastsUnder: yZ
        }), !IZ && (0, WZ.jsxs)(WZ.Fragment, {
          children: [QZ.wallet && (0, WZ.jsx)(Jf, {}), (0, WZ.jsx)(pf, {
            moments: rZ
          })]
        })]
      })
    }
    var Ef = QZ(66151),
      tf = QZ(40045),
      Hf = QZ(66156);

    function Pf(ZZ) {
      var fZ;
      let {
        store: QZ,
        state: aZ,
        noTierLossKey: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, hZ.J)(), pZ = (0, nZ.q)(), yZ = (0, Wf.e)((0, bZ.d)(QZ, "death"), aZ.alive), NZ = (0, bZ.d)(QZ, "hud").wire, gZ = XZ(QZ);
      (0, tf.h)(aZ.showing);
      const [, IZ = "other", CZ = "", KZ = "", vZ = "", uZ = "", qZ = []] = null !== yZ && void 0 !== yZ ? yZ : [], zZ = "player" === IZ && "" !== CZ, oZ = null === NZ || void 0 === NZ || null === (fZ = NZ[5].find((ZZ => {
        let [fZ] = ZZ;
        return fZ === NZ[3]
      }))) || void 0 === fZ ? void 0 : fZ[1], cZ = zZ && (0, WZ.jsxs)(WZ.Fragment, {
        children: [uZ && (0, WZ.jsxs)(WZ.Fragment, {
          children: [(0, WZ.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, WZ.jsx)(JZ.d, {
              itemName: uZ,
              amount: 0
            })
          }), (0, WZ.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: uZ
          }), (0, WZ.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, WZ.jsx)(EZ, {
          team: vZ
        }), (0, WZ.jsx)("span", {
          children: (0, AZ.m)(GZ, vZ)
        })]
      }), LZ = !zZ && "" !== KZ && GZ(`${SZ}lastHitBy`, {
        name: pZ(KZ)
      });
      return (0, WZ.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: zZ ? (0, AZ.q)(vZ) : void 0,
        children: [gZ && (0, WZ.jsx)(BZ.d, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, WZ.jsx)(dZ, {
            result: gZ
          })
        }), (0, WZ.jsx)(Hf.e, {
          killerId: zZ ? CZ : null,
          eyebrow: zZ && GZ(`${SZ}killedBy`),
          title: zZ ? pZ(KZ) : eZ(GZ, IZ),
          detail: cZ || LZ,
          state: aZ
        }), (0, WZ.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [NZ && oZ && (0, WZ.jsxs)(BZ.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: rZ()("BedwarsDeathChip SmallTextBold", "gone" === oZ ? "Bad" : "Good"),
            children: [(0, WZ.jsx)(EZ, {
              team: NZ[3],
              gone: "gone" === oZ
            }), GZ("gone" === oZ ? `${SZ}bedGoneLastLife` : `${SZ}bedSafe`)]
          }), yZ && qZ.map((ZZ => (0, WZ.jsx)(Uf, {
            loss: ZZ
          }, ZZ[0]))), yZ && 0 === qZ.length && (0, WZ.jsx)(BZ.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: GZ(`${SZ}${sZ}`)
          })]
        }), (0, WZ.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: aZ.status
        })]
      })
    }

    function Uf(ZZ) {
      let {
        loss: [fZ, QZ, aZ]
      } = ZZ;
      const {
        t: sZ
      } = (0, hZ.J)();
      return (0, WZ.jsxs)(BZ.d, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== aZ && (0, WZ.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, WZ.jsx)(JZ.d, {
            itemName: `${aZ} ${fZ}`,
            amount: 0
          })
        }), sZ(`${SZ}tool_${fZ}`), ": ", (0, WZ.jsx)("s", {
          children: QZ
        }), "" !== aZ && ` \u2192 ${aZ}`]
      })
    }

    function kf(ZZ) {
      var fZ;
      let {
        store: QZ,
        actions: sZ,
        showing: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, hZ.J)(), yZ = (0, bZ.d)(QZ, "hud").wire, rZ = (0, bZ.d)(QZ, "eliminations"), NZ = (0, bZ.d)(QZ, "leaderboard"), gZ = XZ(QZ), IZ = (0, nZ.l)(), [CZ, KZ] = (0, aZ.useState)(null);
      (0, aZ.useLayoutEffect)((() => {
        const ZZ = null === CZ || void 0 === CZ ? void 0 : CZ.parentElement;
        if (!CZ || !ZZ) return;
        const fZ = () => {
          ZZ.style.setProperty("--bwCardWidth", `${CZ.offsetWidth+1}px`);
          const fZ = [...ZZ.querySelectorAll(".RespawnActionLabel")].some((ZZ => ZZ.offsetHeight > 1.6 * parseFloat(getComputedStyle(ZZ).fontSize)));
          ZZ.classList.toggle("BedwarsEliminatedWrapped", fZ)
        };
        fZ();
        const QZ = new ResizeObserver(fZ);
        QZ.observe(CZ), QZ.observe(ZZ);
        const aZ = ZZ.querySelector(".BedwarsEliminatedActions");
        return aZ && QZ.observe(aZ), () => {
          QZ.disconnect()
        }
      }), [CZ]);
      const vZ = null !== yZ && (null !== gZ || "match" === yZ[0] && yZ[4]) && "" !== yZ[3];
      if ((0, tf.h)(GZ && vZ), !yZ || !vZ) return (0, WZ.jsx)(WZ.Fragment, {
        children: sZ
      });
      const qZ = yZ[3],
        zZ = null === (fZ = rZ.find((ZZ => ZZ.wire[1] === qZ))) || void 0 === fZ ? void 0 : fZ.wire,
        oZ = NZ.find((ZZ => ZZ[0] === IZ));
      return (0, WZ.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, WZ.jsxs)(BZ.d, {
          level: 3,
          surface: "panel",
          ref: KZ,
          className: "BedwarsEliminatedCard",
          children: [gZ && (0, WZ.jsx)(dZ, {
            result: gZ
          }), !gZ && (0, WZ.jsxs)(WZ.Fragment, {
            children: [(0, WZ.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, WZ.jsx)(uZ.d, {
                name: "skull"
              }), pZ(`${SZ}eliminated`)]
            }), (0, WZ.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [zZ && (0, WZ.jsxs)(WZ.Fragment, {
                children: ["#", zZ[2], " ", (0, WZ.jsx)("span", {
                  children: pZ(`${SZ}ofTeams`, {
                    teams: String(zZ[3])
                  })
                })]
              }), !zZ && (0, WZ.jsx)("span", {
                children: pZ(`${SZ}teamPlaysOn`)
              })]
            })]
          }), oZ && (0, WZ.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, WZ.jsx)(nZ.i, {
              surface: "card",
              value: String(oZ[4]),
              label: pZ(`${SZ}finalKills`)
            }), (0, WZ.jsx)(nZ.i, {
              surface: "card",
              value: String(oZ[5]),
              label: pZ(`${SZ}bedsBroken`)
            }), (0, WZ.jsx)(nZ.i, {
              surface: "card",
              value: String(oZ[3]),
              label: pZ(`${SZ}kills`)
            })]
          })]
        }), (0, WZ.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: sZ
        })]
      })
    }
    var Vf = QZ(3058),
      Df = QZ(40028),
      Yf = QZ(7085),
      Of = QZ(42902),
      Ff = QZ(39794),
      Tf = QZ(7453),
      Rf = QZ(66165);

    function mf(ZZ) {
      var fZ;
      let {
        store: QZ
      } = ZZ;
      const sZ = (0, bZ.d)(QZ, "roundEnd"),
        [GZ, , , pZ = ""] = null !== (fZ = (0, bZ.d)(QZ, "hud").wire) && void 0 !== fZ ? fZ : [],
        yZ = (0, vZ.i)("localPlayerAlive"),
        rZ = (0, cZ.h)(sZ.lobbyAt),
        NZ = (0, nZ.p)(),
        [gZ, IZ] = (0, aZ.useState)(0),
        {
          isUiHidden: CZ
        } = (0, wZ.p)(["isUiHidden"]),
        KZ = !1 === (0, Yf.j)(),
        uZ = "roundEnd" === sZ.wire[0] && "ended" === GZ && yZ && rZ > 0 && !NZ && gZ !== sZ.lobbyAt && !CZ && KZ;
      return (0, tf.s)(uZ), (0, WZ.jsx)(Ff.b, {
        showing: uZ,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === sZ.wire[0] && (0, WZ.jsx)(lf, {
          wire: sZ.wire,
          myTeam: pZ,
          secondsLeft: rZ,
          close: () => {
            IZ(sZ.lobbyAt)
          }
        })
      })
    }

    function lf(ZZ) {
      let {
        wire: fZ,
        myTeam: QZ,
        secondsLeft: sZ,
        close: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, hZ.J)(), yZ = (0, Of.d)(), NZ = (0, Df.i)(), [gZ] = (0, aZ.useState)((() => performance.now())), IZ = (0, tf.o)(gZ), [, CZ, , KZ, vZ, qZ, oZ, JZ, cZ, bZ] = fZ;
      return (0, WZ.jsx)(Tf.e, {
        close: GZ,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, WZ.jsxs)("section", {
          className: rZ()("BedwarsResults", "win" === CZ ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, WZ.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, WZ.jsx)(nZ.f, {
              children: MZ(pZ, fZ)
            }), "spectated" !== CZ && "" !== KZ && (0, WZ.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, AZ.q)(KZ),
              children: pZ(`${SZ}teamWins`, {
                team: (0, AZ.m)(pZ, KZ)
              })
            })]
          }), (0, WZ.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [qZ && (0, WZ.jsx)(xf, {
              mvp: qZ
            }), "spectated" !== CZ && (0, WZ.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, WZ.jsx)(nZ.i, {
                surface: "hud",
                value: String(JZ),
                label: pZ(`${SZ}finalKills`)
              }), (0, WZ.jsx)(nZ.i, {
                surface: "hud",
                value: String(cZ),
                label: pZ(`${SZ}bedsBroken`)
              }), (0, WZ.jsx)(nZ.i, {
                surface: "hud",
                value: String(oZ),
                label: pZ(`${SZ}kills`)
              })]
            }), vZ.length > 0 && (0, WZ.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: vZ.map((ZZ => (0, WZ.jsx)(wf, {
                entry: ZZ,
                mine: ZZ[0] === QZ && "spectated" !== CZ
              }, ZZ[0])))
            })]
          }), (0, WZ.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, WZ.jsxs)(zZ.M, {
              onClick: Vf.h,
              disabled: !IZ,
              touchPressOn: "pointerup",
              children: [(0, WZ.jsx)(uZ.d, {
                name: "door-open"
              }), " ", pZ(`${SZ}leave`)]
            }), (0, WZ.jsx)(zZ.d, {
              onClick: GZ,
              disabled: !IZ,
              touchPressOn: "pointerup",
              children: pZ("sessionBasedGame:stayInLobby")
            }), (0, WZ.jsxs)(zZ.k, {
              className: "BedwarsResultsPlayAgain",
              onClick: yZ,
              disabled: !IZ,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, WZ.jsx)(Rf.e, {
                secondsLeft: sZ,
                totalSeconds: Math.round(bZ / 1e3),
                done: !1
              }), pZ("respawnPage:playAgain")]
            })]
          }), null !== NZ && (0, WZ.jsx)(Df.h, {
            offer: NZ
          })]
        })
      })
    }

    function xf(ZZ) {
      let {
        mvp: [fZ, QZ, aZ, , , sZ, GZ]
      } = ZZ;
      const {
        t: pZ
      } = (0, hZ.J)(), yZ = (0, nZ.q)();
      return (0, WZ.jsxs)(BZ.d, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, AZ.q)(aZ),
        children: [(0, WZ.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, WZ.jsx)(uZ.d, {
            name: "crown"
          })
        }), (0, WZ.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, WZ.jsx)(nZ.c, {
            playerId: fZ
          })
        }), (0, WZ.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: pZ(`${SZ}mvp`)
        }), (0, WZ.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: yZ(QZ)
        }), (0, WZ.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: pZ(`${SZ}mvpStats`, {
            finalKills: String(sZ),
            beds: String(GZ)
          })
        })]
      })
    }

    function wf(ZZ) {
      let {
        entry: [fZ, QZ],
        mine: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, hZ.J)();
      return (0, WZ.jsxs)("li", {
        className: rZ()("BedwarsResultsPlace SmallTextBold", {
          Mine: aZ
        }),
        style: (0, AZ.q)(fZ),
        children: [(0, WZ.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", QZ]
        }), (0, WZ.jsx)(EZ, {
          team: fZ
        }), (0, WZ.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, AZ.m)(sZ, fZ)
        })]
      })
    }

    function jf(ZZ) {
      var fZ, QZ;
      let {
        store: sZ,
        mode: pZ
      } = ZZ;
      const yZ = "lobby" !== (null !== (fZ = null === (QZ = (0, bZ.d)(sZ, "hud").wire) || void 0 === QZ ? void 0 : QZ[0]) && void 0 !== fZ ? fZ : "lobby");
      return (0, Ef.c)(yZ), (0, aZ.useEffect)((() => {
        const ZZ = (0, GZ.H)((ZZ => (0, WZ.jsx)(Pf, {
            store: sZ,
            state: ZZ,
            noTierLossKey: pZ.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          fZ = (0, GZ.x)(((ZZ, fZ) => (0, WZ.jsx)(kf, {
            store: sZ,
            actions: ZZ,
            showing: fZ
          })));
        return () => {
          ZZ(), fZ()
        }
      }), [sZ, pZ.noTierLossKey]), (0, WZ.jsx)(mf, {
        store: sZ
      })
    }

    function Bf(ZZ) {
      return (0, WZ.jsxs)(WZ.Fragment, {
        children: [(0, WZ.jsx)(df, {
          ...ZZ
        }), (0, WZ.jsx)(jf, {
          ...ZZ
        }), (0, WZ.jsx)(RZ, {
          ...ZZ
        })]
      })
    }
    const ZQ = "BedwarsUi";
    class fQ {
      constructor(ZZ) {
        this.mode = ZZ, this.store = new YZ, this.votes = null, this.unregisterUi = null
      }
      open(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(ZQ);
        const QZ = (0, pZ.d)(ZZ);
        this.votes = QZ, this.unregisterUi = (0, GZ.J)((0, aZ.createElement)(aZ.Fragment, null, (0, aZ.createElement)(Bf, {
          store: this.store,
          votes: QZ,
          mode: this.mode
        }), fZ), {
          content: (0, aZ.createElement)(tZ, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var ZZ, fZ;
        document.body.classList.remove(ZQ), null === (ZZ = this.unregisterUi) || void 0 === ZZ || ZZ.call(this), this.unregisterUi = null, null === (fZ = this.votes) || void 0 === fZ || fZ.dispose(), this.votes = null
      }
      zC(ZZ, fZ) {
        if (this.store.zC(ZZ, fZ) && ZZ === sZ) {
          var QZ;
          const ZZ = this.store.get("lobby").wire;
          null === (QZ = this.votes) || void 0 === QZ || QZ.onCards("lobby" === ZZ[0] ? ZZ[7] : [])
        }
      }
    }
  },
  39862: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => oZ,
      D: () => KZ,
      G: () => CZ,
      K: () => rZ,
      O: () => gZ,
      S: () => hZ,
      c: () => GZ,
      f: () => sZ,
      i: () => yZ,
      j: () => IZ,
      m: () => NZ,
      q: () => pZ,
      u: () => uZ,
      y: () => qZ
    });
    var aZ = QZ(167);
    const sZ = "bedwarsHud:",
      GZ = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function pZ(ZZ) {
      if ("" !== ZZ) return {
        "--team": (0, aZ.N)(ZZ),
        "--teamText": (0, aZ.P)(ZZ)
      }
    }

    function yZ(ZZ) {
      return `${(0,aZ.J)(ZZ)} Bed`
    }

    function rZ(ZZ) {
      const fZ = /^_?(\w+) Bed$/.exec(ZZ);
      return fZ ? (0, aZ.A)(fZ[1]) : null
    }

    function NZ(ZZ, fZ) {
      return ZZ(`${sZ}team_${fZ}`)
    }

    function gZ(ZZ, fZ) {
      return [...ZZ.filter((ZZ => {
        let [QZ] = ZZ;
        return QZ === fZ
      })), ...ZZ.filter((ZZ => {
        let [QZ] = ZZ;
        return QZ !== fZ
      }))]
    }

    function IZ(ZZ, fZ) {
      return ZZ(`${sZ}phase_${fZ}`)
    }

    function CZ(ZZ) {
      switch (ZZ) {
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

    function KZ(ZZ) {
      return "slowerRespawns" === ZZ ? "hourglass" : "shield-halved"
    }
    const vZ = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function uZ(ZZ, fZ, QZ) {
      return vZ.has(fZ) ? ZZ(`${sZ}upgrade_${fZ}`, {
        level: (0, aZ.E)(QZ)
      }) : ZZ("alarm" === fZ && QZ >= 2 ? `${sZ}upgrade_recallAlarm` : `${sZ}upgrade_${fZ}`)
    }

    function qZ(ZZ) {
      return ZZ.chest ? null : GZ.map((fZ => {
        let QZ = 0;
        for (const sZ of ZZ.player) {
          var aZ;
          if ((null === sZ || void 0 === sZ ? void 0 : sZ.name) === fZ) QZ += null !== (aZ = sZ.amount) && void 0 !== aZ ? aZ : 1
        }
        return QZ
      })).join(",")
    }

    function zZ(ZZ) {
      return ZZ.split(",").map(Number)
    }

    function hZ(ZZ, fZ) {
      const QZ = null === fZ ? void 0 : zZ(fZ);
      return Object.fromEntries(GZ.map(((fZ, aZ) => {
        var sZ;
        const GZ = ZZ[fZ],
          pZ = null !== (sZ = null === GZ || void 0 === GZ ? void 0 : GZ.amount) && void 0 !== sZ ? sZ : 0,
          yZ = null === GZ || void 0 === GZ ? void 0 : GZ.inventoryAmount;
        return [fZ, QZ && void 0 !== yZ ? Math.max(0, pZ + QZ[aZ] - yZ) : pZ]
      })))
    }

    function oZ(ZZ, fZ) {
      const QZ = zZ(fZ);
      return GZ.every(((fZ, aZ) => {
        var sZ;
        return (null === (sZ = ZZ[fZ]) || void 0 === sZ ? void 0 : sZ.inventoryAmount) === QZ[aZ]
      }))
    }
  },
  66043: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(167),
      sZ = QZ(43187);
    const GZ = ["Leaf Bed", "_Leaf Bed Head", ...aZ.zc.flatMap((ZZ => [`${ZZ} Bed`, `_${ZZ} Bed Head`, `${ZZ} Strongbed`, `_${ZZ} Strongbed Head`]))];

    function pZ() {
      let ZZ;
      return {
        onCreate(fZ) {
          ZZ = fZ
        },
        altVetoBlocks: GZ,
        onPlayerAttemptAltAction(fZ, QZ, aZ, GZ, pZ, yZ) {
          var rZ, NZ;
          if ((0, sZ.d)(ZZ.getMetaInfo(pZ).rootName) && (!ZZ.isEntityInteractable(yZ) && (function(ZZ) {
              return "CubeBlock" === ZZ || "SlabBlock" === ZZ || "StairsBlock" === ZZ
            }(NZ = null === (rZ = ZZ.dD(fZ)) || void 0 === rZ ? void 0 : rZ.typeObj.type) || "TwoDBlock" === NZ))) return "preventAction"
        }
      }
    }
  },
  43187: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return ZZ.includes("Leaf Bed")
    }

    function sZ(ZZ) {
      return / Bed(?: Head)?(?:\||$)/.test(ZZ) && !aZ(ZZ)
    }

    function GZ(ZZ) {
      return ZZ.includes(" Strongbed")
    }

    function pZ(ZZ) {
      return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
    }
    QZ.d(fZ, {
      d: () => pZ,
      h: () => aZ,
      l: () => GZ,
      p: () => sZ
    })
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);