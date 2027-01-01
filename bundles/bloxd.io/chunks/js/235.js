export const id = 235;
export const ids = [235];
export const modules = {
  40240: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => HC,
      g: () => OC,
      k: () => RC
    });
    var IC = zC(81),
      wC = zC(481),
      cC = zC(5096),
      gC = zC(1644),
      yC = zC(1992),
      kC = zC(1918),
      GC = zC(1598),
      vC = zC(29),
      pC = zC(1435),
      nC = zC(40249),
      MC = zC(11113),
      NC = zC(40254);
    const iC = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function tC(CC, FC) {
      const zC = 0 === CC.kills ? null : FC(1 === CC.kills && CC.finalKill ? "postMatch:potgFinalKill" : iC[Math.min(CC.kills, iC.length - 1)]);
      if (0 === CC.beds) return null !== zC && void 0 !== zC ? zC : "";
      if (null === zC) return 1 === CC.beds ? FC("postMatch:potgBedBreak") : FC("postMatch:potgBedBreaks", {
        count: String(CC.beds)
      });
      const IC = 1 === CC.beds ? FC("postMatch:potgBedBreakJoined") : FC("postMatch:potgBedBreaks", {
        count: String(CC.beds)
      });
      return FC("postMatch:potgKillsAndBeds", {
        kills: zC,
        beds: IC
      })
    }
    var JC = zC(40261),
      fC = zC(1449);
    let UC = null;
    const SC = new Set;

    function PC(CC) {
      UC = CC;
      for (const FC of SC) FC()
    }

    function WC() {
      const [CC, FC] = (0, IC.useState)(UC);
      return (0, IC.useEffect)((() => {
        const CC = () => {
          FC(UC)
        };
        return SC.add(CC), CC(), () => {
          SC.delete(CC)
        }
      }), []), CC
    }

    function VC() {
      const CC = RC(),
        FC = WC(),
        zC = (0, JC.j)(),
        IC = (0, nC.g)(),
        {
          isUiHidden: wC
        } = (0, vC.q)(["isUiHidden"]);
      return null === CC || FC === CC.key || zC || IC || wC ? null : CC
    }

    function aC() {
      const {
        isTouchScreen: CC,
        menuStack: FC
      } = (0, vC.q)(["isTouchScreen", "menuStack"]);
      return !CC && (0, pC.g)(FC) && !(0, pC.k)(FC, wC.v.SHOP) && !(0, pC.k)(FC, wC.v.WORLD_CODE)
    }

    function HC() {
      const CC = VC(),
        FC = aC(),
        {
          crosshairGameView: zC
        } = (0, vC.q)(["crosshairGameView"]);
      return null === CC || !FC || zC ? null : (0, fC.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, fC.jsx)(OC, {
          offer: CC,
          close: () => {
            PC(CC.key)
          }
        })
      })
    }

    function RC() {
      const CC = (0, cC.l)("matchReplay");
      return null !== CC && (0, MC.i)(CC.key) ? null : CC
    }

    function OC(CC) {
      let {
        offer: FC,
        close: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return (0, fC.jsxs)(gC.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== FC.play && (0, fC.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, fC.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: IC("postMatch:playOfTheGame", {
              name: FC.play.name
            })
          }), (0, fC.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: tC(FC.play, IC)
          })]
        }), (0, fC.jsxs)(yC.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var CC, zC;
            (0, MC.o)(FC.key, null !== (CC = null === (zC = FC.play) || void 0 === zC ? void 0 : zC.playerEntityId) && void 0 !== CC ? CC : null).catch(NC.h)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, fC.jsx)(kC.d, {
            name: "play"
          }), " ", null !== FC.play ? IC("postMatch:watch") : IC("postMatch:watchMatch")]
        }), void 0 !== zC && (0, fC.jsx)(yC.m, {
          className: "MatchReplayCardClose",
          onClick: zC,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  40261: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => tC,
      f: () => JC,
      j: () => kC,
      k: () => vC,
      m: () => nC,
      n: () => iC
    });
    var IC = zC(81),
      wC = zC(1697),
      cC = zC(29);
    let gC = !1;
    const yC = new wC.b;

    function kC() {
      const [CC, FC] = (0, IC.useState)(gC);
      return (0, IC.useEffect)((() => (FC(gC), yC.add(FC))), []), CC
    }
    const GC = 800;

    function vC(CC) {
      return UC(CC + GC)
    }
    const pC = 600;

    function nC(CC) {
      return UC(CC + pC)
    }
    let MC = 0,
      NC = 0;

    function iC(CC) {
      (0, IC.useEffect)((() => {
        if (CC) return fC(MC + 1, NC), () => {
          fC(MC - 1, NC)
        }
      }), [CC])
    }

    function tC(CC) {
      (0, IC.useEffect)((() => {
        if (CC) return cC.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          cC.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [CC])
    }

    function JC(CC) {
      (0, IC.useEffect)((() => {
        if (CC) return fC(MC, NC + 1), () => {
          fC(MC, NC - 1)
        }
      }), [CC])
    }

    function fC(CC, FC) {
      MC = CC, NC = FC, cC.b.set({
        isUiHiddenByPostMatch: CC > 0
      });
      const zC = CC + FC > 0;
      zC !== gC && (gC = zC, yC.forEach((CC => {
        CC(zC)
      })))
    }

    function UC(CC) {
      const [FC, zC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        const FC = CC - performance.now();
        if (FC <= 0) return void zC(CC);
        const IC = window.setTimeout((() => {
          zC(CC)
        }), FC);
        return () => {
          window.clearTimeout(IC)
        }
      }), [CC]), FC === CC || performance.now() >= CC
    }
  },
  40254: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      h: () => yC,
      k: () => gC
    });
    var IC = zC(1874),
      wC = zC(11124);
    const cC = "Failed to load recording";

    function gC(CC, FC, zC) {
      var cC;
      console.error(FC), IC.NotificationProvider.showAlertPopup({
        title: CC,
        subtitle: null !== (cC = (0, wC.l)(FC)) && void 0 !== cC ? cC : zC,
        confirmText: "OK"
      })
    }

    function yC(CC) {
      gC(cC, CC, wC.d.cantOpen.text)
    }
  },
  40249: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => gC
    });
    var IC = zC(2808),
      wC = zC(5607),
      cC = zC(7404);

    function gC() {
      const CC = (0, cC.o)(),
        FC = (0, IC.j)("replay", (CC => null !== CC));
      return CC || FC
    }

    function yC() {
      const CC = gC(),
        FC = (0, wC.h)(cC.j),
        zC = (0, IC.j)("connectedGame", (CC => CC.replay));
      return CC || FC || zC
    }
  },
  43159: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(81),
      wC = zC(13803),
      cC = zC(2808);

    function gC(CC) {
      (0, cC.e)("shotDamageToShow", CC);
      const FC = (0, IC.useRef)(CC);
      (0, IC.useLayoutEffect)((() => {
        FC.current = CC
      })), (0, IC.useEffect)((() => (0, wC.k)((() => {
        FC.current()
      }))), [])
    }
  },
  43111: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC
    });
    var IC = zC(134),
      wC = zC(29),
      cC = zC(2808),
      gC = zC(1812),
      yC = zC(2068);

    function kC() {
      const CC = (0, yC.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: FC,
          review: zC
        } = (0, cC.k)("connectedGame");
      return () => {
        zC ? (0, yC.navigateToHomePage)() : (0, gC.kb)((() => {
          (0, wC.m)("inGameReplay"), CC((0, IC.c)(FC))
        }), "video_start")
      }
    }
  },
  13956: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(29),
      wC = zC(3225),
      cC = zC(1874),
      gC = zC(1930);
    const yC = async () => {
      if ((0, gC.n)()) {
        if (!0 !== await cC.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== IC.b.get("gameState")) return
      }(0, wC.g)()
    }
  },
  65991: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => pz
    });
    var IC = zC(81);
    const wC = "bedwarsLobby";
    var cC = zC(5129),
      gC = zC(65994),
      yC = zC(1420),
      kC = zC.n(yC),
      GC = zC(481),
      vC = zC(810),
      pC = zC(450),
      nC = zC(1426),
      MC = zC(13956),
      NC = zC(2808),
      iC = zC(1918),
      tC = zC(2715),
      JC = zC(1992),
      fC = zC(1598),
      UC = zC(66009),
      SC = zC(66014),
      PC = zC(2925),
      WC = zC(43119),
      VC = zC(66019),
      aC = zC(40091),
      HC = zC(1449);
    const RC = "bedwarsOverlays:",
      OC = {
        void: `${RC}diedVoid`,
        fall: `${RC}diedFall`,
        mob: `${RC}diedMob`,
        other: "respawnPage:youDied"
      };

    function bC(CC, FC) {
      return CC(OC["player" === FC ? "other" : FC])
    }

    function xC(CC, FC) {
      const [, zC, IC, wC, cC] = FC;
      return "spectated" === zC ? "" === wC ? CC(`${RC}matchOver`) : CC(`${RC}teamWins`, {
        team: (0, aC.n)(CC, wC)
      }) : "win" === zC ? CC(`${RC}victory`) : 0 === IC || cC.length <= 2 ? CC(`${RC}defeat`) : CC(`${RC}placeTitle`, {
        place: String(IC)
      })
    }

    function ZC(CC) {
      var FC;
      const zC = null === (FC = (0, VC.d)(CC, "hud").wire) || void 0 === FC ? void 0 : FC[0],
        {
          wire: IC,
          lobbyAt: wC
        } = (0, VC.d)(CC, "roundEnd"),
        cC = (0, WC.h)(wC) > 0;
      return "ended" === zC && "roundEnd" === IC[0] && "spectated" !== IC[1] && cC ? IC : null
    }

    function EC(CC) {
      let {
        result: FC
      } = CC;
      const {
        t: zC
      } = (0, fC.D)(), IC = FC[3];
      return (0, HC.jsxs)("div", {
        className: kC()("BedwarsResultHeading", {
          Won: "win" === FC[1]
        }),
        children: [(0, HC.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: xC(zC, FC)
        }), "" !== IC && (0, HC.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, aC.p)(IC),
          children: zC(`${RC}teamWins`, {
            team: (0, aC.n)(zC, IC)
          })
        })]
      })
    }

    function QC(CC) {
      let {
        team: FC,
        gone: zC = !1
      } = CC;
      return (0, HC.jsx)("span", {
        className: kC()("BedwarsBedIcon", {
          Gone: zC
        }),
        children: (0, HC.jsx)(PC.b, {
          itemName: (0, aC.i)(FC),
          amount: 0
        })
      })
    }

    function DC(CC) {
      var FC;
      let {
        store: zC,
        titleKey: IC
      } = CC;
      const {
        t: wC
      } = (0, fC.D)(), gC = (0, VC.d)(zC, "leaderboard"), yC = (0, VC.d)(zC, "spectators"), vC = (0, SC.q)(), [, pC = "", NC = "", tC = "", , PC = []] = null !== (FC = (0, VC.d)(zC, "hud").wire) && void 0 !== FC ? FC : [], WC = PC.filter((CC => CC[3] > 0)), OC = (0, aC.C)(WC, tC);
      return (0, HC.jsx)(UC.e, {
        titleId: "bedwarsBoardTitle",
        title: wC(`${RC}${IC}`),
        className: kC()("BedwarsBoard", {
          BedwarsBoardCols3: qC(PC.length)
        }),
        leading: (0, HC.jsxs)(JC.V, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, MC.c)()
          },
          children: [(0, HC.jsx)(iC.d, {
            name: "arrow-left"
          }), " ", wC(`${RC}leave`)]
        }),
        meta: (0, HC.jsxs)(HC.Fragment, {
          children: [pC && (0, HC.jsx)("span", {
            children: pC
          }), NC && (0, HC.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: NC
          })]
        }),
        footer: (0, HC.jsxs)(HC.Fragment, {
          children: [(0, HC.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: yC.length > 0 && (0, HC.jsxs)(HC.Fragment, {
              children: [(0, HC.jsx)(iC.d, {
                name: "eye"
              }), " ", wC(`${RC}watching`, {
                count: yC.length
              }), " ", (0, HC.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: yC.map(vC).join(", ")
              })]
            })
          }), (0, HC.jsx)(JC.h, {
            onClick: () => {
              (0, cC.l)(), nC.f.openPage(GC.v.LOBBY_LEADERBOARD)
            },
            children: wC(`${RC}lobbyAndPlayers`)
          })]
        }),
        children: OC.map((CC => (0, HC.jsx)(uC, {
          team: CC,
          mine: CC[0] === tC,
          rows: gC.filter((FC => FC[2] === CC[0]))
        }, CC[0])))
      })
    }

    function uC(CC) {
      let {
        team: [FC, zC, IC, , wC],
        mine: cC,
        rows: gC
      } = CC;
      const {
        t: yC
      } = (0, fC.D)(), GC = (0, SC.q)(), vC = (0, SC.l)(), pC = (0, NC.k)("lobbyLeaderboardRows"), nC = (0, NC.k)("players"), MC = [{
        key: "name",
        header: (0, HC.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, HC.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, HC.jsx)(QC, {
              team: FC,
              gone: "gone" === zC
            }), (0, aC.n)(yC, FC), cC && (0, HC.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", yC(`${RC}you`)]
            })]
          }), (0, HC.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== zC && (0, HC.jsxs)(HC.Fragment, {
              children: [(0, HC.jsx)(iC.d, {
                name: "check"
              }), " ", yC(`${RC}bed`)]
            }), "gone" === zC && !wC && yC(`${RC}alive`, {
              players: String(IC)
            }), "gone" === zC && wC && yC(`${RC}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, HC.jsx)("abbr", {
          title: yC(`${RC}kills`),
          children: yC(`${RC}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, HC.jsx)("abbr", {
          title: yC(`${RC}finalKills`),
          children: yC(`${RC}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, HC.jsx)("abbr", {
          title: yC(`${RC}bedsBroken`),
          children: yC(`${RC}bedsShort`)
        })
      }];
      return (0, HC.jsx)(UC.d, {
        card: !0,
        className: kC()("BedwarsBoardCard", {
          Mine: cC
        }),
        columns: MC,
        teamStyle: (0, aC.p)(FC),
        rows: gC,
        getRowKey: CC => CC[0],
        renderRow: CC => {
          let [FC, zC, , IC, wC, cC, gC] = CC;
          return (0, HC.jsx)(UC.b, {
            playerId: FC,
            name: dC(nC.byId[FC], GC(zC)),
            mine: FC === vC,
            dead: "alive" !== gC,
            note: hC(pC[FC]),
            values: [IC, wC, cC]
          })
        }
      })
    }

    function qC(CC) {
      return 3 === CC || 5 === CC || 6 === CC
    }

    function dC(CC, FC) {
      var zC;
      if ((null === CC || void 0 === CC ? void 0 : CC.name) !== FC) return FC;
      const IC = null === (zC = CC.cosmetics) || void 0 === zC ? void 0 : zC.nameColour;
      return (0, HC.jsx)(tC.d, {
        text: (0, vC.r)(CC.ranks, FC, IC === pC.c ? void 0 : IC)
      })
    }

    function hC(CC) {
      var FC, zC;
      const IC = null === CC || void 0 === CC || null === (FC = CC.values) || void 0 === FC ? void 0 : FC.rank,
        wC = null === CC || void 0 === CC || null === (zC = CC.values) || void 0 === zC ? void 0 : zC.mmrDisplay;
      return void 0 === IC || void 0 === wC ? null : (0, HC.jsxs)(HC.Fragment, {
        children: [(0, HC.jsx)(tC.d, {
          text: IC
        }), " \xb7 ", (0, HC.jsx)(tC.d, {
          text: wC
        })]
      })
    }
    var TC = zC(66023);
    const BC = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function XC(CC) {
      return `bedwars:${CC}`
    }
    class mC extends VC.b {
      constructor() {
        super(XC, {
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
      Mn(CC, FC) {
        switch (CC) {
          case "bedwarsHud":
            return this.receiveHud(FC), !0;
          case wC: {
            const CC = FC;
            return this.set("lobby", {
              wire: CC,
              startsAt: "lobby" === CC[0] ? (0, TC.e)(CC[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const CC = FC;
            return this.set("roundEnd", {
              wire: CC,
              lobbyAt: "roundEnd" === CC[0] ? performance.now() + CC[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [CC, zC] = FC;
            return this.set("leaderboard", CC), this.set("spectators", zC), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(FC), !0;
          default:
            return !1
        }
      }
      receiveHud(CC) {
        var FC, zC;
        const IC = this.get("hud"),
          wC = (null === (FC = IC.wire) || void 0 === FC ? void 0 : FC[0]) === CC[0];
        if (IC.wire && !wC && "lobby" === CC[0]) {
          for (const CC of BC) this.set(CC, null);
          this.set("eliminations", [])
        }
        const cC = new Map(wC && IC.wire ? IC.wire[6].map(((CC, FC) => {
            let [zC] = CC;
            return [zC, IC.scheduleAt[FC]]
          })) : []),
          [gC, yC] = CC[7],
          kC = CC[8],
          GC = wC ? null === (zC = IC.wire) || void 0 === zC ? void 0 : zC[8] : null,
          vC = null !== kC && (null === GC || void 0 === GC ? void 0 : GC[0]) === kC[0] && GC[1] === kC[1];
        this.set("hud", {
          wire: CC,
          scheduleAt: CC[6].map((CC => {
            var FC;
            let [zC, IC] = CC;
            return (0, TC.e)(IC, null !== (FC = cC.get(zC)) && void 0 !== FC ? FC : 0)
          })),
          shrinkAt: "scheduled" === gC ? (0, TC.e)(yC, IC.shrinkAt) : 0,
          matchEventAt: null === kC ? 0 : (0, TC.e)(kC[2], vC ? IC.matchEventAt : 0)
        })
      }
      receiveEvent(CC) {
        switch (CC[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(CC)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(CC));
            break;
          case "teamEliminated": {
            const FC = this.entry(CC);
            this.set("teamEliminated", FC), this.set("eliminations", [...this.get("eliminations"), FC]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(CC));
            break;
          case "alarm":
            this.set("alarm", this.entry(CC));
            break;
          case "death":
            this.set("death", this.entry(CC))
        }
      }
    }
    var LC = zC(66025),
      lC = zC(66033),
      eC = zC(66059);

    function sC(CC) {
      let {
        store: FC,
        votes: zC,
        mode: IC
      } = CC;
      const wC = (0, VC.d)(FC, "lobby");
      if ("lobby" !== wC.wire[0]) return null;
      const cC = wC.wire;
      return (0, HC.jsx)(LC.d, {
        status: (0, HC.jsx)(jC, {
          wire: cC,
          startsAt: wC.startsAt
        }),
        cards: cC[7].length > 0 && (0, HC.jsx)(eC.c, {
          maps: cC[7],
          myVoteWeight: cC[8],
          mapAdd: cC[9],
          votes: zC,
          imageDir: IC.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: CC => "" === CC ? null : CC
        })
      })
    }
    const jC = (0, IC.memo)((function(CC) {
      let {
        wire: FC,
        startsAt: zC
      } = CC;
      const [, IC, , wC, cC, gC, yC] = FC, {
        t: kC
      } = (0, fC.D)();
      return (0, HC.jsxs)(lC.g, {
        waiting: "waiting" === IC,
        startsAt: zC,
        children: [gC.length > 0 && (0, HC.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, HC.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: gC.map((CC => {
              let [FC, zC, IC] = CC;
              return (0, HC.jsx)(lC.c, {
                className: "BedwarsLobbyPad",
                label: yC === FC ? (0, aC.n)(kC, FC) : void 0,
                title: (0, aC.n)(kC, FC),
                count: zC,
                cap: IC,
                mine: yC === FC,
                style: (0, aC.p)(FC)
              }, FC)
            }))
          }), (0, HC.jsx)(lC.h, {
            onPad: "" !== yC
          })]
        }), 0 === gC.length && (0, HC.jsx)(lC.f, {
          count: wC,
          max: cC
        })]
      })
    }));
    var KC = zC(1981),
      YC = zC(43036),
      rC = zC(29),
      AC = zC(2911),
      oC = zC(1644),
      CF = zC(7477),
      FF = zC(1470),
      zF = zC(1245),
      IF = zC(66066),
      wF = zC(66037),
      cF = zC(4870);
    const gF = "--bedwarsStatusEnd",
      yF = "data-bedwars-beside";

    function kF(CC, FC) {
      const zC = null !== CC;
      (0, IC.useLayoutEffect)((() => zC ? (0, YC.y)() : void 0), [zC]), (0, IC.useLayoutEffect)((() => {
        if (!CC) return;
        const FC = [...CC.querySelectorAll(".BedwarsTeamStrip, .BedwarsPhaseRow")];
        let zC = 0;
        const IC = () => {
          zC = Math.max(zC, ...FC.map((CC => Math.ceil(CC.getBoundingClientRect().right)))), document.body.style.setProperty(gF, `${zC}px`)
        };
        document.body.toggleAttribute(yF, !0), IC();
        const wC = new ResizeObserver(IC);
        for (const CC of FC) wC.observe(CC);
        const cC = (0, cF.n)((() => {
          zC = 0, IC()
        }));
        return () => {
          wC.disconnect(), cC(), document.body.toggleAttribute(yF, !1), document.body.style.removeProperty(gF)
        }
      }), [CC, FC])
    }
    var GF = zC(66071);

    function vF(CC) {
      let {
        moments: FC
      } = CC;
      const {
        t: zC
      } = (0, fC.D)(), {
        isTouchScreen: IC
      } = (0, rC.q)(["isTouchScreen"]), {
        bedLost: wC,
        stamp: cC
      } = FC;
      return (0, HC.jsxs)(HC.Fragment, {
        children: [null !== wC && (0, HC.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, wC), null !== cC && (0, HC.jsx)(GF.e, {
          place: IC ? "BelowCrosshair" : "OverHotbar",
          children: (0, HC.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, HC.jsxs)(oC.d, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, HC.jsx)(iC.d, {
                name: "skull"
              }), zC(`${aC.f}finalKill`)]
            }), (0, HC.jsx)("span", {
              className: "SmallTextBold",
              children: cC.victimName
            })]
          }, cC.id)
        })]
      })
    }

    function pF(CC) {
      let {
        myTeam: FC
      } = CC;
      const {
        t: zC
      } = (0, fC.D)();
      return (0, HC.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, HC.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, HC.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, HC.jsx)(PC.b, {
              itemName: (0, aC.i)(FC),
              amount: 0
            })
          }), zC(`${aC.f}yourBedDestroyed`)]
        }), (0, HC.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: zC(`${aC.f}noMoreRespawns`)
        })]
      })
    }

    function nF(CC) {
      var FC;
      let {
        hud: zC,
        wire: wC,
        moments: cC,
        matchEvents: gC,
        onToastsUnder: yC
      } = CC;
      const [GC, vC] = (0, IC.useState)(null), [pC, nC] = (0, IC.useState)(null), {
        top: MC
      } = (0, CF.cb)(pC, GC), {
        isTouchScreen: NC
      } = (0, rC.q)(["isTouchScreen"]), iC = (0, zF.q)(FF.r) && NC, [, , , tC, , JC, fC, UC, SC] = wC, PC = (0, zF.q)(FF.x) && NC && 2 === JC.length;
      (0, IF.d)(pC, PC ? null : MC), kF(PC ? pC : null, null === (FC = fC[0]) || void 0 === FC ? void 0 : FC[0]), (0, wF.b)(pC, MC, yC);
      const WC = null !== cC.toast && (0, HC.jsx)(fF, {
          toast: cC.toast
        }, `toast-${cC.toast.id}`),
        VC = "scheduled" === UC[0] && (0 === fC.length || zC.shrinkAt < zC.scheduleAt[0]);
      return (0, HC.jsxs)("div", {
        ref: vC,
        className: "BedwarsTopHud",
        style: null === MC ? void 0 : {
          top: MC
        },
        children: [(0, HC.jsxs)("div", {
          ref: nC,
          className: kC()("BedwarsTopStatus", {
            Beside: PC
          }),
          children: [(0, HC.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, aC.C)(JC, tC).map((CC => (0, HC.jsx)(MF, {
              team: CC,
              mine: CC[0] === tC,
              flashing: cC.flashes.has(CC[0])
            }, CC[0])))
          }), (0, HC.jsxs)("div", {
            className: kC()("BedwarsPhaseRow", {
              Events: gC
            }),
            children: [fC.length > 0 && !VC && (0, HC.jsx)(NF, {
              phase: fC[0][0],
              endsAt: zC.scheduleAt[0]
            }), "collapsing" === UC[0] && (0, HC.jsx)(tF, {
              endsAt: 0
            }), VC && (0, HC.jsx)(tF, {
              endsAt: zC.shrinkAt
            }), null !== SC && (0, HC.jsx)(iF, {
              matchEvent: SC,
              endsAt: zC.matchEventAt
            })]
          }), iC && (0, HC.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, HC.jsx)(fF, {
              toast: JF,
              sizer: !0
            }), WC]
          })]
        }), null !== cC.bedLost && (0, HC.jsx)(pF, {
          myTeam: tC
        }, `bed-${cC.bedLost}`), !iC && WC]
      })
    }

    function MF(CC) {
      let {
        team: FC,
        mine: zC,
        flashing: IC
      } = CC;
      const {
        t: wC
      } = (0, fC.D)(), {
        isTouchScreen: cC
      } = (0, rC.q)(["isTouchScreen"]), [gC, yC, GC, vC, pC] = FC, nC = "gone" !== yC;
      return (0, HC.jsxs)(oC.d, {
        level: 3,
        className: kC()("BedwarsTeamChip", {
          Mine: zC,
          Out: pC,
          NoBed: !nC && !pC,
          Flash: IC
        }),
        style: (0, aC.p)(gC),
        children: [pC && (0, HC.jsx)(iC.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !pC && nC && (0, HC.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, HC.jsx)(PC.b, {
            itemName: (0, aC.i)(gC),
            amount: 0
          })
        }), !pC && !nC && (0, HC.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: GC
        }), !pC && vC > 1 && (0, HC.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: vC
          }, ((CC, FC) => (0, HC.jsx)("i", {
            className: kC()({
              On: FC < GC
            })
          }, FC)))
        }), zC && !cC && (0, HC.jsx)("span", {
          className: "BedwarsYouTag",
          children: wC(`${aC.f}you`)
        })]
      })
    }

    function NF(CC) {
      let {
        phase: FC,
        endsAt: zC
      } = CC;
      const {
        t: IC
      } = (0, fC.D)(), wC = (0, WC.h)(zC), cC = (0, aC.A)(FC);
      return (0, HC.jsxs)(oC.d, {
        level: 3,
        surface: "hud",
        className: kC()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === FC,
          Pulse: wC <= 10
        }),
        children: [null !== cC && (0, HC.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, HC.jsx)(PC.b, {
            itemName: cC,
            amount: 0
          })
        }), null === cC && (0, HC.jsx)(iC.d, {
          name: (0, aC.w)(FC),
          className: "BedwarsPhaseIcon"
        }), (0, HC.jsx)("span", {
          children: (0, aC.k)(IC, FC)
        }), (0, HC.jsx)("b", {
          children: (0, WC.b)(wC)
        })]
      })
    }

    function iF(CC) {
      let {
        matchEvent: FC,
        endsAt: zC
      } = CC;
      const {
        t: IC
      } = (0, fC.D)(), wC = (0, WC.h)(zC), [cC, gC, , yC, GC] = FC, vC = IC(`${aC.f}matchEvent_${cC}`), pC = "running" === gC;
      return (0, HC.jsxs)(oC.d, {
        level: 3,
        surface: "hud",
        className: kC()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !pC && wC <= 10
        }),
        style: {
          "--event": GC
        },
        children: [(0, HC.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, HC.jsx)(AC.b, {
            icon: yC,
            style: {
              color: GC,
              fontSize: "1em"
            }
          })
        }), !pC && (0, HC.jsx)("span", {
          children: IC(`${aC.f}matchEventIn`, {
            name: vC
          })
        }), pC && (0, HC.jsxs)(HC.Fragment, {
          children: [(0, HC.jsx)("span", {
            className: "BedwarsEventName",
            children: vC
          }), (0, HC.jsx)(iC.d, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, HC.jsx)("span", {
            className: "BedwarsEventSafe",
            children: IC(`${aC.f}bedsSafe`)
          })]
        }), (0, HC.jsx)("b", {
          children: (0, WC.b)(wC)
        })]
      })
    }

    function tF(CC) {
      let {
        endsAt: FC
      } = CC;
      const {
        t: zC
      } = (0, fC.D)(), IC = (0, WC.h)(FC);
      return (0, HC.jsxs)(oC.d, {
        level: 3,
        surface: "hud",
        className: kC()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== FC && IC <= 10
        }),
        children: [(0, HC.jsx)(iC.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, HC.jsx)("span", {
          children: zC(0 === FC ? `${aC.f}arenaCollapsing` : `${aC.f}arenaCollapse`)
        }), 0 !== FC && (0, HC.jsx)("b", {
          children: (0, WC.b)(IC)
        })]
      })
    }
    const JF = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, aC.i)("Red"),
      title: "\xa0",
      sub: ""
    };

    function fF(CC) {
      let {
        toast: FC,
        sizer: zC = !1
      } = CC;
      const {
        accent: IC,
        iconItem: wC,
        icon: cC = "arrow-up",
        title: gC,
        sub: yC
      } = FC, GC = "team" in IC ? IC.team : null;
      return (0, HC.jsxs)(oC.d, {
        level: 3,
        surface: "hud",
        className: kC()("BedwarsToast SmallTextBold", "tone" in IC ? IC.tone : "Team", {
          BedwarsToastSizer: zC
        }),
        style: null === GC ? void 0 : (0, aC.p)(GC),
        "aria-hidden": zC || void 0,
        children: [null !== wC && (0, HC.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, HC.jsx)(PC.b, {
            itemName: wC,
            amount: 0
          })
        }), null === wC && (0, HC.jsx)(iC.d, {
          name: cC,
          className: "BedwarsToastIcon"
        }), (0, HC.jsx)("span", {
          className: "BedwarsToastTitle",
          children: gC
        }), "" !== yC && (0, HC.jsx)("span", {
          className: "BedwarsToastSub",
          children: yC
        })]
      })
    }
    var UF = zC(1435),
      SF = zC(5096),
      PF = zC(43102),
      WF = zC(66078);
    const VF = "BedwarsWalletAboveBars";
    let aF = 1;

    function HF() {
      const CC = (0, SF.l)("currencyAmounts");
      return CC ? (0, HC.jsx)(PF.e, {
        placement: "statBars",
        children: (0, HC.jsx)(RF, {
          currencies: CC
        })
      }) : null
    }

    function RF(CC) {
      let {
        currencies: FC
      } = CC;
      const [zC, wC] = (0, IC.useState)(null), [cC, gC] = (0, IC.useState)(null), yC = xF(zC, cC), GC = OF(FC), vC = bF((0, IC.useMemo)((() => (0, aC.F)(FC, null)), [FC]));
      return (0, HC.jsxs)(HC.Fragment, {
        children: [(0, HC.jsx)("span", {
          ref: gC,
          className: "BedwarsWalletReach"
        }), (0, HC.jsx)("div", {
          ref: wC,
          className: kC()("BedwarsWallet", {
            AboveBars: yC
          }),
          children: aC.e.map((CC => {
            const FC = GC[CC];
            return (0, HC.jsxs)(oC.d, {
              level: 3,
              surface: "hud",
              className: kC()("BedwarsWalletChip", {
                Zero: 0 === FC
              }),
              children: [(0, HC.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, HC.jsx)(PC.b, {
                  itemName: CC,
                  amount: 0
                })
              }), (0, HC.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: FC
              }), vC.filter((FC => FC.currency === CC)).map((CC => (0, HC.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${CC.amount}`
              }, CC.id)))]
            }, CC)
          }))
        })]
      })
    }

    function OF(CC) {
      const FC = (0, NC.j)("inventory", aC.t),
        zC = (0, IC.useRef)(!1);
      null === FC ? zC.current = !1 : !zC.current && (0, aC.v)(CC, FC) && (zC.current = !0);
      const wC = zC.current ? FC : null;
      return (0, IC.useMemo)((() => (0, aC.F)(CC, wC)), [CC, wC])
    }

    function bF(CC) {
      var FC, zC;
      const wC = (0, UF.k)((0, nC.l)(), GC.v.SHOP),
        [cC, gC] = (0, IC.useState)([]),
        yC = (0, IC.useRef)({}),
        kC = (0, IC.useRef)({}),
        vC = (0, IC.useRef)(0);
      (0, IC.useEffect)((() => {
        let FC = !1;
        for (const IC of aC.e) {
          const cC = CC[IC],
            gC = yC.current[IC];
          var zC;
          if (yC.current[IC] = cC, void 0 !== gC && cC > gC && !wC) kC.current[IC] = (null !== (zC = kC.current[IC]) && void 0 !== zC ? zC : 0) + cC - gC, FC = !0
        }
        FC && (window.clearTimeout(vC.current), vC.current = window.setTimeout((() => {
          const CC = performance.now(),
            FC = aC.e.flatMap((FC => {
              var zC;
              const IC = null !== (zC = kC.current[FC]) && void 0 !== zC ? zC : 0;
              return IC > 0 ? [{
                id: aF++,
                currency: FC,
                amount: IC,
                until: CC + 1200
              }] : []
            }));
          kC.current = {}, gC((zC => [...zC.filter((FC => {
            let {
              until: zC
            } = FC;
            return zC > CC
          })), ...FC]))
        }), 600))
      }), [CC, wC]), (0, IC.useEffect)((() => () => {
        window.clearTimeout(vC.current)
      }), []);
      const pC = performance.now(),
        MC = cC.filter((CC => {
          let {
            until: FC
          } = CC;
          return FC > pC
        }));
      return (0, WF.c)(null !== (FC = null === (zC = MC[0]) || void 0 === zC ? void 0 : zC.until) && void 0 !== FC ? FC : 0), MC
    }

    function xF(CC, FC) {
      const [zC, wC] = (0, IC.useState)(!1);
      return (0, IC.useLayoutEffect)((() => {
        const zC = null === CC || void 0 === CC ? void 0 : CC.closest(".BottomScreenStatBarList");
        if (!CC || !FC || !zC) return;
        const IC = () => {
          const IC = zC.getBoundingClientRect(),
            cC = zC.querySelector(".BottomScreenStatBarWrapper"),
            gC = IC.left + FC.getBoundingClientRect().width,
            yC = cC ? cC.getBoundingClientRect().left - 8 : IC.right;
          wC(yC - gC < CC.scrollWidth)
        };
        IC();
        const cC = new ResizeObserver(IC);
        cC.observe(zC), cC.observe(CC), cC.observe(FC);
        const gC = new MutationObserver(IC);
        return gC.observe(zC, {
          childList: !0
        }), () => {
          cC.disconnect(), gC.disconnect()
        }
      }), [CC, FC]), (0, IC.useEffect)((() => (document.body.classList.toggle(VF, zC), () => {
        document.body.classList.remove(VF)
      })), [zC]), zC
    }
    var ZF = zC(43159),
      EF = zC(66083);
    const QF = {
      shown: null,
      waiting: []
    };

    function DF(CC) {
      if (CC.length <= 4) return CC;
      const FC = CC.reduce(((CC, FC) => FC.at < CC.at ? FC : CC));
      return CC.filter((CC => CC !== FC))
    }

    function uF(CC, FC) {
      return {
        ...CC,
        waiting: DF([...CC.waiting, FC])
      }
    }

    function qF(CC, FC) {
      return {
        shown: {
          toast: FC,
          until: FC.at + 3e3
        },
        waiting: CC.waiting
      }
    }

    function dF(CC, FC, zC) {
      const {
        shown: IC,
        waiting: wC
      } = CC, cC = null !== IC && IC.until > FC;
      if (zC > FC) return cC ? {
        shown: null,
        waiting: DF([IC.toast, ...wC])
      } : CC;
      if (cC) return CC;
      const gC = wC.filter((CC => {
        let {
          at: IC
        } = CC;
        return FC - Math.max(IC, zC) < 15e3
      }));
      if (0 === gC.length) return null === IC && 0 === wC.length ? CC : QF;
      const [yC, ...kC] = gC;
      return {
        shown: {
          toast: yC,
          until: FC + (kC.length > 0 ? 2e3 : 3e3)
        },
        waiting: kC
      }
    }
    let hF = 1;

    function TF(CC, FC) {
      var zC, wC;
      const {
        t: cC
      } = (0, fC.D)(), gC = (0, SC.q)(), yC = (0, SC.l)(), [kC, GC] = (0, IC.useState)(QF), vC = (0, IC.useRef)(0), pC = (0, IC.useRef)(0);
      (0, IC.useEffect)((() => {
        if (FC) return () => {
          pC.current = performance.now()
        }
      }), [FC]);
      const [, nC] = (0, IC.useReducer)((CC => CC + 1), 0), [MC, iC] = (0, IC.useState)(new Map), [tC, JC] = (0, IC.useState)(null), [UC, PC] = (0, IC.useState)(null), WC = (0, IC.useRef)(null);
      WC.current ??= BF(CC.get("hud"));
      const VC = CC => {
        const FC = performance.now();
        GC((zC => uF(zC, {
          ...CC,
          id: hF++,
          at: FC
        })))
      };
      (0, ZF.c)((() => {
        const CC = performance.now(),
          FC = vC.current <= CC;
        vC.current = CC + 4e3, FC && nC()
      }));
      const HC = CC => {
          iC((FC => new Map(FC).set(CC, performance.now() + 1600)))
        },
        OC = (0, IC.useRef)(null);
      (0, NC.e)("localPlayerAliveSet", (FC => {
        var zC;
        if (!FC) return void(OC.current ??= performance.now());
        const IC = CC.get("death"),
          wC = OC.current;
        if (OC.current = null, null === wC || !IC || !(0, EF.e)(IC.at, wC)) return;
        const [, yC, kC, pC, nC, MC, , , NC] = IC.wire;
        if (NC || "match" !== (null === (zC = CC.get("hud").wire) || void 0 === zC ? void 0 : zC[0])) return;
        const iC = "player" === yC && "" !== kC,
          tC = {
            id: hF++,
            at: performance.now(),
            accent: iC ? {
              team: nC
            } : {
              tone: "Red"
            },
            iconItem: iC && "" !== MC ? MC : null,
            icon: "skull",
            title: iC ? cC("respawnPage:killedBy", {
              name: gC(pC)
            }) : bC(cC, yC),
            sub: iC ? MC : "" === pC ? "" : cC(`${RC}lastHitBy`, {
              name: gC(pC)
            })
          };
        vC.current = 0, GC((CC => qF(CC, tC)))
      })), (0, KC.d)(XC("bedDestroyed"), (CC => {
        if (!CC) return;
        const [, FC, zC, , IC, , wC] = CC.wire;
        wC ? JC({
          until: performance.now() + 2500,
          value: CC.seq
        }) : (HC(FC), "phase" !== zC && VC({
          accent: {
            team: FC
          },
          iconItem: (0, aC.i)(FC),
          title: cC(`${aC.f}bedDestroyed`, {
            team: (0, aC.n)(cC, FC)
          }),
          sub: "" === IC ? "" : cC(`${aC.f}byPlayer`, {
            name: gC(IC)
          })
        }))
      })), (0, KC.d)(XC("teamEliminated"), (FC => {
        var zC;
        const IC = null === (zC = CC.get("hud").wire) || void 0 === zC ? void 0 : zC[3];
        if (!FC || FC.wire[1] === IC) return;
        const wC = FC.wire[1];
        HC(wC), VC({
          accent: {
            team: wC
          },
          iconItem: (0, aC.i)(wC),
          title: cC(`${aC.f}teamEliminated`, {
            team: (0, aC.n)(cC, wC)
          }),
          sub: ""
        })
      })), (0, KC.d)(XC("finalKills"), (CC => {
        const FC = CC.at(-1);
        FC && FC.wire[1] === yC && PC({
          until: performance.now() + 1800,
          value: {
            id: FC.seq,
            victimName: gC(FC.wire[5])
          }
        })
      })), (0, KC.d)(XC("upgrade"), (CC => {
        if (!CC) return;
        const [, FC, zC, IC, wC] = CC.wire;
        if (FC === yC) return;
        const kC = (0, aC.s)(cC, IC, wC);
        VC({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === FC ? cC(`${aC.f}upgradeFree`, {
            upgrade: kC
          }) : cC(`${aC.f}upgradeBought`, {
            name: gC(zC),
            upgrade: kC
          }),
          sub: ""
        })
      })), (0, KC.d)(XC("hud"), (CC => {
        var FC;
        const zC = BF(CC),
          IC = performance.now();
        if ("match" === (null === (FC = CC.wire) || void 0 === FC ? void 0 : FC[0]))
          for (const [gC, yC] of null !== (wC = WC.current) && void 0 !== wC ? wC : []) {
            var wC;
            !zC.has(gC) && yC <= IC + 2e3 && VC({
              accent: {
                tone: "bedsGone" === gC ? "Red" : "Cyan"
              },
              iconItem: (0, aC.A)(gC),
              title: (0, aC.k)(cC, gC),
              sub: cC(`${aC.f}phaseReached_${gC}`)
            })
          }
        WC.current = zC
      }));
      const xC = performance.now(),
        ZC = vC.current > xC,
        EC = ZC || FC,
        {
          shown: QC
        } = kC,
        DC = null !== QC && QC.until > xC;
      (0, IC.useEffect)((() => {
        const CC = performance.now();
        GC((zC => dF(zC, CC, FC ? 1 / 0 : Math.max(vC.current, pC.current))))
      }), [kC, DC, ZC, FC]);
      const uC = new Map([...MC].filter((CC => {
          let [, FC] = CC;
          return FC > xC
        }))),
        qC = [DC ? QC.until : 0, ...uC.values(), null !== (zC = null === tC || void 0 === tC ? void 0 : tC.until) && void 0 !== zC ? zC : 0, null !== (wC = null === UC || void 0 === UC ? void 0 : UC.until) && void 0 !== wC ? wC : 0, ZC && kC.waiting.length > 0 ? vC.current : 0].filter((CC => CC > xC));
      return (0, WF.c)(qC.length > 0 ? Math.min(...qC) : 0), {
        toast: DC && !EC ? QC.toast : null,
        flashes: uC,
        bedLost: tC && tC.until > xC ? tC.value : null,
        stamp: UC && UC.until > xC ? UC.value : null
      }
    }

    function BF(CC) {
      var FC, zC;
      return new Map((null !== (FC = null === (zC = CC.wire) || void 0 === zC ? void 0 : zC[6]) && void 0 !== FC ? FC : []).map(((FC, zC) => {
        let [IC] = FC;
        return [IC, CC.scheduleAt[zC]]
      })))
    }

    function XF(CC, FC, zC, IC) {
      const wC = null === FC.victim.id ? (0, aC.B)(FC.withItem) : null;
      if (null !== wC) return {
        tag: null,
        className: "BedwarsBedRow",
        victimName: IC(`${aC.f}bedRow`, {
          team: (0, aC.n)(IC, wC)
        })
      };
      const cC = FC.killer.id !== FC.victim.id && CC.get("leaderboard").some((CC => {
        let [zC] = CC;
        return zC === FC.killer.id
      }));
      return CC.get("finalKills").some((CC => {
        let {
          at: IC,
          wire: wC
        } = CC;
        return wC[4] === FC.victim.id && (!cC || wC[1] === FC.killer.id) && Math.abs(IC - zC) < 1e3
      })) ? {
        tag: IC(`${aC.f}finalTag`),
        className: null,
        victimName: null
      } : null
    }

    function mF(CC) {
      let {
        store: FC,
        mode: zC
      } = CC;
      const wC = (0, VC.d)(FC, "hud"),
        cC = (0, SC.m)(),
        [gC, yC] = (0, IC.useState)(!1),
        kC = TF(FC, gC),
        {
          t: GC
        } = (0, fC.D)();
      LF(FC, GC);
      const vC = wC.wire;
      if (!vC || "match" !== vC[0] || cC) return null;
      const pC = vC[4];
      return (0, HC.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, HC.jsx)(nF, {
          hud: wC,
          wire: vC,
          moments: kC,
          matchEvents: zC.matchEvents,
          onToastsUnder: yC
        }), !pC && (0, HC.jsxs)(HC.Fragment, {
          children: [zC.wallet && (0, HC.jsx)(HF, {}), (0, HC.jsx)(vF, {
            moments: kC
          })]
        })]
      })
    }

    function LF(CC, FC) {
      (0, IC.useEffect)((() => (0, YC.x)({
        mark: (zC, IC) => XF(CC, zC, IC, FC)
      })), [CC, FC]), (0, KC.d)(XC("finalKills"), YC.q)
    }
    var lF = zC(66091),
      eF = zC(40261),
      sF = zC(66099);

    function jF(CC) {
      var FC;
      let {
        store: zC,
        state: IC,
        noTierLossKey: wC
      } = CC;
      const {
        t: cC
      } = (0, fC.D)(), gC = (0, SC.q)(), yC = (0, EF.f)((0, VC.d)(zC, "death"), IC.alive), GC = (0, VC.d)(zC, "hud").wire, vC = ZC(zC);
      (0, eF.f)(IC.showing);
      const [, pC = "other", nC = "", MC = "", NC = "", iC = "", tC = []] = null !== yC && void 0 !== yC ? yC : [], JC = "player" === pC && "" !== nC, UC = null === GC || void 0 === GC || null === (FC = GC[5].find((CC => {
        let [FC] = CC;
        return FC === GC[3]
      }))) || void 0 === FC ? void 0 : FC[1], WC = JC && (0, HC.jsxs)(HC.Fragment, {
        children: [iC && (0, HC.jsxs)(HC.Fragment, {
          children: [(0, HC.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, HC.jsx)(PC.b, {
              itemName: iC,
              amount: 0
            })
          }), (0, HC.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: iC
          }), (0, HC.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, HC.jsx)(QC, {
          team: NC
        }), (0, HC.jsx)("span", {
          children: (0, aC.n)(cC, NC)
        })]
      }), OC = !JC && "" !== MC && cC(`${RC}lastHitBy`, {
        name: gC(MC)
      });
      return (0, HC.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: JC ? (0, aC.p)(NC) : void 0,
        children: [vC && (0, HC.jsx)(oC.d, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, HC.jsx)(EC, {
            result: vC
          })
        }), (0, HC.jsx)(sF.d, {
          killerId: JC ? nC : null,
          eyebrow: JC && cC(`${RC}killedBy`),
          title: JC ? gC(MC) : bC(cC, pC),
          detail: WC || OC,
          state: IC
        }), (0, HC.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [GC && UC && (0, HC.jsxs)(oC.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: kC()("BedwarsDeathChip SmallTextBold", "gone" === UC ? "Bad" : "Good"),
            children: [(0, HC.jsx)(QC, {
              team: GC[3],
              gone: "gone" === UC
            }), cC("gone" === UC ? `${RC}bedGoneLastLife` : `${RC}bedSafe`)]
          }), yC && tC.map((CC => (0, HC.jsx)(KF, {
            loss: CC
          }, CC[0]))), yC && 0 === tC.length && (0, HC.jsx)(oC.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: cC(`${RC}${wC}`)
          })]
        }), (0, HC.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: IC.status
        })]
      })
    }

    function KF(CC) {
      let {
        loss: [FC, zC, IC]
      } = CC;
      const {
        t: wC
      } = (0, fC.D)();
      return (0, HC.jsxs)(oC.d, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== IC && (0, HC.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, HC.jsx)(PC.b, {
            itemName: `${IC} ${FC}`,
            amount: 0
          })
        }), wC(`${RC}tool_${FC}`), ": ", (0, HC.jsx)("s", {
          children: zC
        }), "" !== IC && ` \u2192 ${IC}`]
      })
    }

    function YF(CC) {
      var FC;
      let {
        store: zC,
        actions: wC,
        showing: cC
      } = CC;
      const {
        t: gC
      } = (0, fC.D)(), yC = (0, VC.d)(zC, "hud").wire, kC = (0, VC.d)(zC, "eliminations"), GC = (0, VC.d)(zC, "leaderboard"), vC = ZC(zC), pC = (0, SC.l)(), [nC, MC] = (0, IC.useState)(null);
      (0, IC.useLayoutEffect)((() => {
        const CC = null === nC || void 0 === nC ? void 0 : nC.parentElement;
        if (!nC || !CC) return;
        const FC = () => {
          CC.style.setProperty("--bwCardWidth", `${nC.offsetWidth+1}px`);
          const FC = [...CC.querySelectorAll(".RespawnActionLabel")].some((CC => CC.offsetHeight > 1.6 * parseFloat(getComputedStyle(CC).fontSize)));
          CC.classList.toggle("BedwarsEliminatedWrapped", FC)
        };
        FC();
        const zC = new ResizeObserver(FC);
        zC.observe(nC), zC.observe(CC);
        const IC = CC.querySelector(".BedwarsEliminatedActions");
        return IC && zC.observe(IC), () => {
          zC.disconnect()
        }
      }), [nC]);
      const NC = null !== yC && (null !== vC || "match" === yC[0] && yC[4]) && "" !== yC[3];
      if ((0, eF.f)(cC && NC), !yC || !NC) return (0, HC.jsx)(HC.Fragment, {
        children: wC
      });
      const tC = yC[3],
        JC = null === (FC = kC.find((CC => CC.wire[1] === tC))) || void 0 === FC ? void 0 : FC.wire,
        UC = GC.find((CC => CC[0] === pC));
      return (0, HC.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, HC.jsxs)(oC.d, {
          level: 3,
          surface: "panel",
          ref: MC,
          className: "BedwarsEliminatedCard",
          children: [vC && (0, HC.jsx)(EC, {
            result: vC
          }), !vC && (0, HC.jsxs)(HC.Fragment, {
            children: [(0, HC.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, HC.jsx)(iC.d, {
                name: "skull"
              }), gC(`${RC}eliminated`)]
            }), (0, HC.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [JC && (0, HC.jsxs)(HC.Fragment, {
                children: ["#", JC[2], " ", (0, HC.jsx)("span", {
                  children: gC(`${RC}ofTeams`, {
                    teams: String(JC[3])
                  })
                })]
              }), !JC && (0, HC.jsx)("span", {
                children: gC(`${RC}teamPlaysOn`)
              })]
            })]
          }), UC && (0, HC.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, HC.jsx)(SC.k, {
              surface: "card",
              value: String(UC[4]),
              label: gC(`${RC}finalKills`)
            }), (0, HC.jsx)(SC.k, {
              surface: "card",
              value: String(UC[5]),
              label: gC(`${RC}bedsBroken`)
            }), (0, HC.jsx)(SC.k, {
              surface: "card",
              value: String(UC[3]),
              label: gC(`${RC}kills`)
            })]
          })]
        }), (0, HC.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: wC
        })]
      })
    }
    var rF = zC(3225),
      AF = zC(40240),
      oF = zC(7479),
      Cz = zC(43111),
      Fz = zC(40037),
      zz = zC(7836),
      Iz = zC(66108);

    function wz(CC) {
      var FC;
      let {
        store: zC
      } = CC;
      const wC = (0, VC.d)(zC, "roundEnd"),
        [cC, , , gC = ""] = null !== (FC = (0, VC.d)(zC, "hud").wire) && void 0 !== FC ? FC : [],
        yC = (0, NC.k)("localPlayerAlive"),
        kC = (0, WC.h)(wC.lobbyAt),
        GC = (0, SC.m)(),
        [vC, pC] = (0, IC.useState)(0),
        {
          isUiHidden: nC
        } = (0, rC.q)(["isUiHidden"]),
        MC = !1 === (0, oF.j)(),
        iC = "roundEnd" === wC.wire[0] && "ended" === cC && yC && kC > 0 && !GC && vC !== wC.lobbyAt && !nC && MC;
      return (0, eF.n)(iC), (0, HC.jsx)(Fz.e, {
        showing: iC,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === wC.wire[0] && (0, HC.jsx)(cz, {
          wire: wC.wire,
          myTeam: gC,
          secondsLeft: kC,
          close: () => {
            pC(wC.lobbyAt)
          }
        })
      })
    }

    function cz(CC) {
      let {
        wire: FC,
        myTeam: zC,
        secondsLeft: wC,
        close: cC
      } = CC;
      const {
        t: gC
      } = (0, fC.D)(), yC = (0, Cz.d)(), GC = (0, AF.k)(), [vC] = (0, IC.useState)((() => performance.now())), pC = (0, eF.k)(vC), [, nC, , MC, NC, tC, UC, PC, WC, VC] = FC;
      return (0, HC.jsx)(zz.e, {
        close: cC,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, HC.jsxs)("section", {
          className: kC()("BedwarsResults", "win" === nC ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, HC.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, HC.jsx)(SC.h, {
              children: xC(gC, FC)
            }), "spectated" !== nC && "" !== MC && (0, HC.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, aC.p)(MC),
              children: gC(`${RC}teamWins`, {
                team: (0, aC.n)(gC, MC)
              })
            })]
          }), (0, HC.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [tC && (0, HC.jsx)(gz, {
              mvp: tC
            }), "spectated" !== nC && (0, HC.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, HC.jsx)(SC.k, {
                surface: "hud",
                value: String(PC),
                label: gC(`${RC}finalKills`)
              }), (0, HC.jsx)(SC.k, {
                surface: "hud",
                value: String(WC),
                label: gC(`${RC}bedsBroken`)
              }), (0, HC.jsx)(SC.k, {
                surface: "hud",
                value: String(UC),
                label: gC(`${RC}kills`)
              })]
            }), NC.length > 0 && (0, HC.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: NC.map((CC => (0, HC.jsx)(yz, {
                entry: CC,
                mine: CC[0] === zC && "spectated" !== nC
              }, CC[0])))
            })]
          }), (0, HC.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, HC.jsxs)(JC.V, {
              onClick: rF.g,
              disabled: !pC,
              touchPressOn: "pointerup",
              children: [(0, HC.jsx)(iC.d, {
                name: "door-open"
              }), " ", gC(`${RC}leave`)]
            }), (0, HC.jsx)(JC.h, {
              onClick: cC,
              disabled: !pC,
              touchPressOn: "pointerup",
              children: gC("sessionBasedGame:stayInLobby")
            }), (0, HC.jsxs)(JC.q, {
              className: "BedwarsResultsPlayAgain",
              onClick: yC,
              disabled: !pC,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, HC.jsx)(Iz.e, {
                secondsLeft: wC,
                totalSeconds: Math.round(VC / 1e3),
                done: !1
              }), gC("respawnPage:playAgain")]
            })]
          }), null !== GC && (0, HC.jsx)(AF.g, {
            offer: GC
          })]
        })
      })
    }

    function gz(CC) {
      let {
        mvp: [FC, zC, IC, , , wC, cC]
      } = CC;
      const {
        t: gC
      } = (0, fC.D)(), yC = (0, SC.q)();
      return (0, HC.jsxs)(oC.d, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, aC.p)(IC),
        children: [(0, HC.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, HC.jsx)(iC.d, {
            name: "crown"
          })
        }), (0, HC.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, HC.jsx)(SC.d, {
            playerId: FC
          })
        }), (0, HC.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: gC(`${RC}mvp`)
        }), (0, HC.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: yC(zC)
        }), (0, HC.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: gC(`${RC}mvpStats`, {
            finalKills: String(wC),
            beds: String(cC)
          })
        })]
      })
    }

    function yz(CC) {
      let {
        entry: [FC, zC],
        mine: IC
      } = CC;
      const {
        t: wC
      } = (0, fC.D)();
      return (0, HC.jsxs)("li", {
        className: kC()("BedwarsResultsPlace SmallTextBold", {
          Mine: IC
        }),
        style: (0, aC.p)(FC),
        children: [(0, HC.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", zC]
        }), (0, HC.jsx)(QC, {
          team: FC
        }), (0, HC.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, aC.n)(wC, FC)
        })]
      })
    }

    function kz(CC) {
      var FC, zC;
      let {
        store: wC,
        mode: gC
      } = CC;
      const yC = "lobby" !== (null !== (FC = null === (zC = (0, VC.d)(wC, "hud").wire) || void 0 === zC ? void 0 : zC[0]) && void 0 !== FC ? FC : "lobby");
      return (0, lF.b)(yC), (0, IC.useEffect)((() => {
        const CC = (0, cC.N)((CC => (0, HC.jsx)(jF, {
            store: wC,
            state: CC,
            noTierLossKey: gC.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          FC = (0, cC.I)(((CC, FC) => (0, HC.jsx)(YF, {
            store: wC,
            actions: CC,
            showing: FC
          })));
        return () => {
          CC(), FC()
        }
      }), [wC, gC.noTierLossKey]), (0, HC.jsx)(wz, {
        store: wC
      })
    }

    function Gz(CC) {
      return (0, HC.jsxs)(HC.Fragment, {
        children: [(0, HC.jsx)(mF, {
          ...CC
        }), (0, HC.jsx)(kz, {
          ...CC
        }), (0, HC.jsx)(sC, {
          ...CC
        })]
      })
    }
    const vz = "BedwarsUi";
    class pz {
      constructor(CC) {
        this.mode = CC, this.store = new mC, this.votes = null, this.unregisterUi = null
      }
      open(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(vz);
        const zC = (0, gC.i)(CC);
        this.votes = zC, this.unregisterUi = (0, cC.R)((0, IC.createElement)(IC.Fragment, null, (0, IC.createElement)(Gz, {
          store: this.store,
          votes: zC,
          mode: this.mode
        }), FC), {
          content: (0, IC.createElement)(DC, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var CC, FC;
        document.body.classList.remove(vz), null === (CC = this.unregisterUi) || void 0 === CC || CC.call(this), this.unregisterUi = null, null === (FC = this.votes) || void 0 === FC || FC.dispose(), this.votes = null
      }
      Mn(CC, FC) {
        if (this.store.Mn(CC, FC) && CC === wC) {
          var zC;
          const CC = this.store.get("lobby").wire;
          null === (zC = this.votes) || void 0 === zC || zC.onCards("lobby" === CC[0] ? CC[7] : [])
        }
      }
    }
  },
  40091: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => nC,
      B: () => kC,
      C: () => vC,
      F: () => fC,
      e: () => cC,
      f: () => wC,
      i: () => yC,
      k: () => pC,
      n: () => GC,
      p: () => gC,
      s: () => iC,
      t: () => tC,
      v: () => UC,
      w: () => MC
    });
    var IC = zC(169);
    const wC = "bedwarsHud:",
      cC = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function gC(CC) {
      if ("" !== CC) return {
        "--team": (0, IC.K)(CC),
        "--teamText": (0, IC.O)(CC)
      }
    }

    function yC(CC) {
      return `${(0,IC.J)(CC)} Bed`
    }

    function kC(CC) {
      const FC = /^_?(\w+) Bed$/.exec(CC);
      return FC ? (0, IC.C)(FC[1]) : null
    }

    function GC(CC, FC) {
      return CC(`${wC}team_${FC}`)
    }

    function vC(CC, FC) {
      return [...CC.filter((CC => {
        let [zC] = CC;
        return zC === FC
      })), ...CC.filter((CC => {
        let [zC] = CC;
        return zC !== FC
      }))]
    }

    function pC(CC, FC) {
      return CC(`${wC}phase_${FC}`)
    }

    function nC(CC) {
      switch (CC) {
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

    function MC(CC) {
      return "slowerRespawns" === CC ? "hourglass" : "shield-halved"
    }
    const NC = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function iC(CC, FC, zC) {
      return NC.has(FC) ? CC(`${wC}upgrade_${FC}`, {
        level: (0, IC.E)(zC)
      }) : CC("alarm" === FC && zC >= 2 ? `${wC}upgrade_recallAlarm` : `${wC}upgrade_${FC}`)
    }

    function tC(CC) {
      return CC.chest ? null : cC.map((FC => {
        let zC = 0;
        for (const wC of CC.player) {
          var IC;
          if ((null === wC || void 0 === wC ? void 0 : wC.name) === FC) zC += null !== (IC = wC.amount) && void 0 !== IC ? IC : 1
        }
        return zC
      })).join(",")
    }

    function JC(CC) {
      return CC.split(",").map(Number)
    }

    function fC(CC, FC) {
      const zC = null === FC ? void 0 : JC(FC);
      return Object.fromEntries(cC.map(((FC, IC) => {
        var wC;
        const cC = CC[FC],
          gC = null !== (wC = null === cC || void 0 === cC ? void 0 : cC.amount) && void 0 !== wC ? wC : 0,
          yC = null === cC || void 0 === cC ? void 0 : cC.inventoryAmount;
        return [FC, zC && void 0 !== yC ? Math.max(0, gC + zC[IC] - yC) : gC]
      })))
    }

    function UC(CC, FC) {
      const zC = JC(FC);
      return cC.every(((FC, IC) => {
        var wC;
        return (null === (wC = CC[FC]) || void 0 === wC ? void 0 : wC.inventoryAmount) === zC[IC]
      }))
    }
  },
  65987: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC
    });
    var IC = zC(169),
      wC = zC(43390),
      cC = zC(42432);
    const gC = ["Leaf Bed", "_Leaf Bed Head", ...IC.tc.flatMap((CC => [`${CC} Bed`, `_${CC} Bed Head`, `${CC} Strongbed`, `_${CC} Strongbed Head`]))];

    function yC() {
      let CC;
      return {
        onCreate(FC) {
          CC = FC
        },
        altVetoBlocks: gC,
        onPlayerAttemptAltAction(FC, zC, IC, gC, yC, kC) {
          var GC;
          if ((0, wC.e)(CC.getMetaInfo(yC).rootName) && !CC.isEntityInteractable(kC) && (0, cC.d)(null === (GC = CC.Zq(FC)) || void 0 === GC ? void 0 : GC.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43390: (CC, FC, zC) => {
    function IC(CC) {
      return CC.includes("Leaf Bed")
    }

    function wC(CC) {
      return / Bed(?: Head)?(?:\||$)/.test(CC) && !IC(CC)
    }

    function cC(CC) {
      return CC.includes(" Strongbed")
    }

    function gC(CC) {
      return IC(CC) || wC(CC) || cC(CC)
    }
    zC.d(FC, {
      e: () => gC,
      g: () => IC,
      j: () => cC,
      l: () => wC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);