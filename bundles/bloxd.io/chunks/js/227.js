export const id = 227;
export const ids = [227];
export const modules = {
  39510: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => aF,
      h: () => qF,
      j: () => RF
    });
    var EF = yF(70),
      VF = yF(430),
      UF = yF(4224),
      ZF = yF(1546),
      pF = yF(1936),
      uF = yF(1824),
      HF = yF(1469),
      NF = yF(15),
      rF = yF(1325),
      AF = yF(39519),
      CF = yF(10120),
      JF = yF(39521);
    const GF = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function eF(FF, LF) {
      const yF = 0 === FF.kills ? null : LF(1 === FF.kills && FF.finalKill ? "postMatch:potgFinalKill" : GF[Math.min(FF.kills, GF.length - 1)]);
      if (0 === FF.beds) return null !== yF && void 0 !== yF ? yF : "";
      if (null === yF) return 1 === FF.beds ? LF("postMatch:potgBedBreak") : LF("postMatch:potgBedBreaks", {
        count: String(FF.beds)
      });
      const EF = 1 === FF.beds ? LF("postMatch:potgBedBreakJoined") : LF("postMatch:potgBedBreaks", {
        count: String(FF.beds)
      });
      return LF("postMatch:potgKillsAndBeds", {
        kills: yF,
        beds: EF
      })
    }
    var bF = yF(39525),
      vF = yF(1343);
    let QF = null;
    const MF = new Set;

    function wF() {
      const FF = RF(),
        LF = function() {
          const [FF, LF] = (0, EF.useState)(QF);
          return (0, EF.useEffect)((() => {
            const FF = () => {
              LF(QF)
            };
            return MF.add(FF), FF(), () => {
              MF.delete(FF)
            }
          }), []), FF
        }(),
        yF = (0, bF.g)(),
        VF = (0, AF.d)(),
        {
          isUiHidden: UF
        } = (0, NF.k)(["isUiHidden"]);
      return null === FF || LF === FF.key || yF || VF || UF ? null : FF
    }

    function aF() {
      const FF = wF(),
        LF = function() {
          const {
            isTouchScreen: FF,
            menuStack: LF
          } = (0, NF.k)(["isTouchScreen", "menuStack"]);
          return !FF && (0, rF.f)(LF) && !(0, rF.j)(LF, VF.m.SHOP) && !(0, rF.j)(LF, VF.m.WORLD_CODE)
        }(),
        {
          crosshairGameView: yF
        } = (0, NF.k)(["crosshairGameView"]);
      return null === FF || !LF || yF ? null : (0, vF.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, vF.jsx)(qF, {
          offer: FF,
          close: () => {
            ! function(FF) {
              QF = FF;
              for (const LF of MF) LF()
            }(FF.key)
          }
        })
      })
    }

    function RF() {
      const FF = (0, UF.j)("matchReplay");
      return null !== FF && (0, CF.c)(FF.key) ? null : FF
    }

    function qF(FF) {
      let {
        offer: LF,
        close: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return (0, vF.jsxs)(ZF.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== LF.play && (0, vF.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, vF.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: EF("postMatch:playOfTheGame", {
              name: LF.play.name
            })
          }), (0, vF.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: eF(LF.play, EF)
          })]
        }), (0, vF.jsxs)(pF.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var FF, yF;
            (0, CF.h)(LF.key, null !== (FF = null === (yF = LF.play) || void 0 === yF ? void 0 : yF.playerEntityId) && void 0 !== FF ? FF : null).catch(JF.e)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, vF.jsx)(uF.b, {
            name: "play"
          }), " ", null !== LF.play ? EF("postMatch:watch") : EF("postMatch:watchMatch")]
        }), void 0 !== yF && (0, vF.jsx)(pF.h, {
          className: "MatchReplayCardClose",
          onClick: yF,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39525: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => eF,
      e: () => bF,
      g: () => uF,
      i: () => NF,
      l: () => AF,
      n: () => GF
    });
    var EF = yF(70),
      VF = yF(1600),
      UF = yF(15);
    let ZF = !1;
    const pF = new VF.d;

    function uF() {
      const [FF, LF] = (0, EF.useState)(ZF);
      return (0, EF.useEffect)((() => (LF(ZF), pF.add(LF))), []), FF
    }
    const HF = 800;

    function NF(FF) {
      return QF(FF + HF)
    }
    const rF = 600;

    function AF(FF) {
      return QF(FF + rF)
    }
    let CF = 0,
      JF = 0;

    function GF(FF) {
      (0, EF.useEffect)((() => {
        if (FF) return vF(CF + 1, JF), () => {
          vF(CF - 1, JF)
        }
      }), [FF])
    }

    function eF(FF) {
      (0, EF.useEffect)((() => {
        if (FF) return UF.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          UF.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [FF])
    }

    function bF(FF) {
      (0, EF.useEffect)((() => {
        if (FF) return vF(CF, JF + 1), () => {
          vF(CF, JF - 1)
        }
      }), [FF])
    }

    function vF(FF, LF) {
      CF = FF, JF = LF, UF.b.set({
        isUiHiddenByPostMatch: FF > 0
      });
      const yF = FF + LF > 0;
      yF !== ZF && (ZF = yF, pF.forEach((FF => {
        FF(yF)
      })))
    }

    function QF(FF) {
      const [LF, yF] = (0, EF.useState)(null);
      return (0, EF.useEffect)((() => {
        const LF = FF - performance.now();
        if (LF <= 0) return void yF(FF);
        const EF = window.setTimeout((() => {
          yF(FF)
        }), LF);
        return () => {
          window.clearTimeout(EF)
        }
      }), [FF]), LF === FF || performance.now() >= FF
    }
  },
  39521: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      e: () => pF,
      h: () => ZF
    });
    var EF = yF(1789),
      VF = yF(10131);
    const UF = "Failed to load recording";

    function ZF(FF, LF, yF) {
      var UF;
      console.error(LF), EF.NotificationProvider.showAlertPopup({
        title: FF,
        subtitle: null !== (UF = (0, VF.j)(LF)) && void 0 !== UF ? UF : yF,
        confirmText: "OK"
      })
    }

    function pF(FF) {
      ZF(UF, FF, VF.b.cantOpen.text)
    }
  },
  39519: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF
    });
    var EF = yF(2687),
      VF = yF(6571);

    function UF() {
      const FF = (0, VF.j)(),
        LF = (0, EF.f)("replay", (FF => null !== FF));
      return FF || LF
    }
  },
  42502: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(12761),
      VF = yF(2687),
      UF = yF(1920);

    function ZF(FF) {
      (0, VF.c)("shotDamageToShow", FF);
      const LF = (0, EF.i)(FF);
      (0, UF.f)("yourAttackHit", LF), (0, UF.f)("localGunHitmarker", FF), (0, UF.f)("damagedByOtherPlayer", LF)
    }
  },
  42458: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF
    });
    var EF = yF(120),
      VF = yF(15),
      UF = yF(2687),
      ZF = yF(1750),
      pF = yF(2001);

    function uF() {
      const FF = (0, pF.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: LF,
          review: yF
        } = (0, UF.i)("connectedGame");
      return () => {
        yF ? (0, pF.navigateToHomePage)() : (0, ZF.lb)((() => {
          (0, VF.h)("inGameReplay"), FF((0, EF.e)(LF))
        }), "video_start")
      }
    }
  },
  12928: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF
    });
    var EF = yF(15),
      VF = yF(3005),
      UF = yF(1789),
      ZF = yF(1842),
      pF = yF(6639);
    const uF = async () => {
      if ((0, ZF.m)()) {
        if (!0 !== await UF.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== EF.b.get("gameState")) return
      }
      const FF = await (0, pF.d)();
      "stay" !== FF && "inGame" === EF.b.get("gameState") && ("save" === FF && (0, pF.j)(), (0, VF.g)())
    }
  },
  65333: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => dL
    });
    var EF = yF(70);
    const VF = "bedwarsLobby";
    var UF = yF(4263),
      ZF = yF(65336),
      pF = yF(1302),
      uF = yF.n(pF),
      HF = yF(430),
      NF = yF(419),
      rF = yF(681),
      AF = yF(1309),
      CF = yF(12928),
      JF = yF(2687),
      GF = yF(1824),
      eF = yF(2597),
      bF = yF(1936),
      vF = yF(1469),
      QF = yF(65350),
      MF = yF(65356),
      wF = yF(2783),
      aF = yF(42466),
      RF = yF(65364),
      qF = yF(39343),
      gF = yF(1343);
    const fF = "bedwarsOverlays:",
      tF = {
        void: `${fF}diedVoid`,
        fall: `${fF}diedFall`,
        mob: `${fF}diedMob`,
        other: "respawnPage:youDied"
      };

    function XF(FF, LF) {
      return FF(tF["player" === LF ? "other" : LF])
    }

    function kF(FF, LF) {
      const [, yF, EF, VF, UF] = LF;
      return "spectated" === yF ? "" === VF ? FF(`${fF}matchOver`) : FF(`${fF}teamWins`, {
        team: (0, qF.s)(FF, VF)
      }) : "win" === yF ? FF(`${fF}victory`) : 0 === EF || UF.length <= 2 ? FF(`${fF}defeat`) : FF(`${fF}placeTitle`, {
        place: String(EF)
      })
    }

    function PF(FF) {
      var LF;
      const yF = null === (LF = (0, RF.g)(FF, "hud").wire) || void 0 === LF ? void 0 : LF[0],
        {
          wire: EF,
          lobbyAt: VF
        } = (0, RF.g)(FF, "roundEnd"),
        UF = (0, aF.e)(VF) > 0;
      return "ended" === yF && "roundEnd" === EF[0] && "spectated" !== EF[1] && UF ? EF : null
    }

    function nF(FF) {
      let {
        result: LF
      } = FF;
      const {
        t: yF
      } = (0, vF.H)(), EF = LF[3];
      return (0, gF.jsxs)("div", {
        className: uF()("BedwarsResultHeading", {
          Won: "win" === LF[1]
        }),
        children: [(0, gF.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: kF(yF, LF)
        }), "" !== EF && (0, gF.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, qF.v)(EF),
          children: yF(`${fF}teamWins`, {
            team: (0, qF.s)(yF, EF)
          })
        })]
      })
    }

    function IF(FF) {
      let {
        team: LF,
        gone: yF = !1
      } = FF;
      return (0, gF.jsx)("span", {
        className: uF()("BedwarsBedIcon", {
          Gone: yF
        }),
        children: (0, gF.jsx)(wF.d, {
          itemName: (0, qF.l)(LF),
          amount: 0
        })
      })
    }

    function DF(FF) {
      var LF;
      let {
        store: yF,
        titleKey: EF
      } = FF;
      const {
        t: VF
      } = (0, vF.H)(), ZF = (0, RF.g)(yF, "leaderboard"), pF = (0, RF.g)(yF, "spectators"), NF = (0, MF.q)(), [, rF = "", JF = "", eF = "", , wF = []] = null !== (LF = (0, RF.g)(yF, "hud").wire) && void 0 !== LF ? LF : [], aF = wF.filter((FF => FF[3] > 0)), tF = (0, qF.N)(aF, eF);
      return (0, gF.jsx)(QF.e, {
        titleId: "bedwarsBoardTitle",
        title: VF(`${fF}${EF}`),
        className: uF()("BedwarsBoard", {
          BedwarsBoardCols3: KF(wF.length)
        }),
        leading: (0, gF.jsxs)(bF.I, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, CF.d)()
          },
          children: [(0, gF.jsx)(GF.b, {
            name: "arrow-left"
          }), " ", VF(`${fF}leave`)]
        }),
        meta: (0, gF.jsxs)(gF.Fragment, {
          children: [rF && (0, gF.jsx)("span", {
            children: rF
          }), JF && (0, gF.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: JF
          })]
        }),
        footer: (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: pF.length > 0 && (0, gF.jsxs)(gF.Fragment, {
              children: [(0, gF.jsx)(GF.b, {
                name: "eye"
              }), " ", VF(`${fF}watching`, {
                count: pF.length
              }), " ", (0, gF.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: pF.map(NF).join(", ")
              })]
            })
          }), (0, gF.jsx)(bF.d, {
            onClick: () => {
              (0, UF.k)(), AF.e.openPage(HF.m.LOBBY_LEADERBOARD)
            },
            children: VF(`${fF}lobbyAndPlayers`)
          })]
        }),
        children: tF.map((FF => (0, gF.jsx)(WF, {
          team: FF,
          mine: FF[0] === eF,
          rows: ZF.filter((LF => LF[2] === FF[0]))
        }, FF[0])))
      })
    }

    function WF(FF) {
      let {
        team: [LF, yF, EF, , VF],
        mine: UF,
        rows: ZF
      } = FF;
      const {
        t: pF
      } = (0, vF.H)(), HF = (0, MF.q)(), NF = (0, MF.l)(), rF = (0, JF.i)("lobbyLeaderboardRows"), AF = (0, JF.i)("players"), CF = [{
        key: "name",
        header: (0, gF.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, gF.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, gF.jsx)(IF, {
              team: LF,
              gone: "gone" === yF
            }), (0, qF.s)(pF, LF), UF && (0, gF.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", pF(`${fF}you`)]
            })]
          }), (0, gF.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== yF && (0, gF.jsxs)(gF.Fragment, {
              children: [(0, gF.jsx)(GF.b, {
                name: "check"
              }), " ", pF(`${fF}bed`)]
            }), "gone" === yF && !VF && pF(`${fF}alive`, {
              players: String(EF)
            }), "gone" === yF && VF && pF(`${fF}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, gF.jsx)("abbr", {
          title: pF(`${fF}kills`),
          children: pF(`${fF}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, gF.jsx)("abbr", {
          title: pF(`${fF}finalKills`),
          children: pF(`${fF}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, gF.jsx)("abbr", {
          title: pF(`${fF}bedsBroken`),
          children: pF(`${fF}bedsShort`)
        })
      }];
      return (0, gF.jsx)(QF.d, {
        card: !0,
        className: uF()("BedwarsBoardCard", {
          Mine: UF
        }),
        columns: CF,
        teamStyle: (0, qF.v)(LF),
        rows: ZF,
        getRowKey: FF => FF[0],
        renderRow: FF => {
          let [LF, yF, , EF, VF, UF, ZF] = FF;
          return (0, gF.jsx)(QF.c, {
            playerId: LF,
            name: cF(AF.byId[LF], HF(yF)),
            mine: LF === NF,
            dead: "alive" !== ZF,
            note: mF(rF[LF]),
            values: [EF, VF, UF]
          })
        }
      })
    }

    function KF(FF) {
      return 3 === FF || 5 === FF || 6 === FF
    }

    function cF(FF, LF) {
      var yF;
      if ((null === FF || void 0 === FF ? void 0 : FF.name) !== LF) return LF;
      const EF = null === (yF = FF.cosmetics) || void 0 === yF ? void 0 : yF.nameColour;
      return (0, gF.jsx)(eF.b, {
        text: (0, NF.l)(FF.ranks, LF, EF === rF.b ? void 0 : EF)
      })
    }

    function mF(FF) {
      var LF, yF;
      const EF = null === FF || void 0 === FF || null === (LF = FF.values) || void 0 === LF ? void 0 : LF.rank,
        VF = null === FF || void 0 === FF || null === (yF = FF.values) || void 0 === yF ? void 0 : yF.mmrDisplay;
      return void 0 === EF || void 0 === VF ? null : (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsx)(eF.b, {
          text: EF
        }), " \xb7 ", (0, gF.jsx)(eF.b, {
          text: VF
        })]
      })
    }
    var hF = yF(65373);
    const zF = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function BF(FF) {
      return `bedwars:${FF}`
    }
    class oF extends RF.c {
      constructor() {
        super(BF, {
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
      Ir(FF, LF) {
        switch (FF) {
          case "bedwarsHud":
            return this.receiveHud(LF), !0;
          case VF: {
            const FF = LF;
            return this.set("lobby", {
              wire: FF,
              startsAt: "lobby" === FF[0] ? (0, hF.d)(FF[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const FF = LF;
            return this.set("roundEnd", {
              wire: FF,
              lobbyAt: "roundEnd" === FF[0] ? performance.now() + FF[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [FF, yF] = LF;
            return this.set("leaderboard", FF), this.set("spectators", yF), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(LF), !0;
          default:
            return !1
        }
      }
      receiveHud(FF) {
        var LF, yF;
        const EF = this.get("hud"),
          VF = (null === (LF = EF.wire) || void 0 === LF ? void 0 : LF[0]) === FF[0];
        if (EF.wire && !VF && "lobby" === FF[0]) {
          for (const FF of zF) this.set(FF, null);
          this.set("eliminations", [])
        }
        const UF = new Map(VF && EF.wire ? EF.wire[6].map(((FF, LF) => {
            let [yF] = FF;
            return [yF, EF.scheduleAt[LF]]
          })) : []),
          [ZF, pF] = FF[7],
          uF = FF[8],
          HF = VF ? null === (yF = EF.wire) || void 0 === yF ? void 0 : yF[8] : null,
          NF = null !== uF && (null === HF || void 0 === HF ? void 0 : HF[0]) === uF[0] && HF[1] === uF[1];
        this.set("hud", {
          wire: FF,
          scheduleAt: FF[6].map((FF => {
            var LF;
            let [yF, EF] = FF;
            return (0, hF.d)(EF, null !== (LF = UF.get(yF)) && void 0 !== LF ? LF : 0)
          })),
          shrinkAt: "scheduled" === ZF ? (0, hF.d)(pF, EF.shrinkAt) : 0,
          matchEventAt: null === uF ? 0 : (0, hF.d)(uF[2], NF ? EF.matchEventAt : 0)
        })
      }
      receiveEvent(FF) {
        switch (FF[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(FF)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(FF));
            break;
          case "teamEliminated": {
            const LF = this.entry(FF);
            this.set("teamEliminated", LF), this.set("eliminations", [...this.get("eliminations"), LF]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(FF));
            break;
          case "alarm":
            this.set("alarm", this.entry(FF));
            break;
          case "death":
            this.set("death", this.entry(FF))
        }
      }
    }
    var sF = yF(65381),
      SF = yF(65383),
      lF = yF(65402);

    function OF(FF) {
      let {
        store: LF,
        votes: yF,
        mode: EF
      } = FF;
      const VF = (0, RF.g)(LF, "lobby");
      if ("lobby" !== VF.wire[0]) return null;
      const UF = VF.wire;
      return (0, gF.jsx)(sF.c, {
        status: (0, gF.jsx)(jF, {
          wire: UF,
          startsAt: VF.startsAt
        }),
        cards: UF[7].length > 0 && (0, gF.jsx)(lF.e, {
          maps: UF[7],
          myVoteWeight: UF[8],
          mapAdd: UF[9],
          votes: yF,
          imageDir: EF.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: FF => "" === FF ? null : FF
        })
      })
    }
    const jF = (0, EF.memo)((function(FF) {
      let {
        wire: LF,
        startsAt: yF
      } = FF;
      const [, EF, , VF, UF, ZF, pF] = LF, {
        t: uF
      } = (0, vF.H)();
      return (0, gF.jsxs)(SF.h, {
        waiting: "waiting" === EF,
        startsAt: yF,
        children: [ZF.length > 0 && (0, gF.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, gF.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: ZF.map((FF => {
              let [LF, yF, EF] = FF;
              return (0, gF.jsx)(SF.b, {
                className: "BedwarsLobbyPad",
                label: pF === LF ? (0, qF.s)(uF, LF) : void 0,
                title: (0, qF.s)(uF, LF),
                count: yF,
                cap: EF,
                mine: pF === LF,
                style: (0, qF.v)(LF)
              }, LF)
            }))
          }), (0, gF.jsx)(SF.i, {
            onPad: "" !== pF
          })]
        }), 0 === ZF.length && (0, gF.jsx)(SF.f, {
          count: VF,
          max: UF
        })]
      })
    }));
    var YF = yF(1920),
      xF = yF(42267),
      TF = yF(15),
      iF = yF(2768),
      dF = yF(1546),
      FL = yF(13025),
      LL = yF(1368),
      yL = yF(1078),
      EL = yF(65404),
      VL = yF(65388),
      UL = yF(65412);

    function ZL(FF) {
      let {
        moments: LF
      } = FF;
      const {
        t: yF
      } = (0, vF.H)(), {
        isTouchScreen: EF
      } = (0, TF.k)(["isTouchScreen"]), {
        bedLost: VF,
        stamp: UF
      } = LF;
      return (0, gF.jsxs)(gF.Fragment, {
        children: [null !== VF && (0, gF.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, VF), null !== UF && (0, gF.jsx)(UL.e, {
          place: EF ? "BelowCrosshair" : "OverHotbar",
          children: (0, gF.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, gF.jsxs)(dF.d, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, gF.jsx)(GF.b, {
                name: "skull"
              }), yF(`${qF.h}finalKill`)]
            }), (0, gF.jsx)("span", {
              className: "SmallTextBold",
              children: UF.victimName
            })]
          }, UF.id)
        })]
      })
    }

    function pL(FF) {
      let {
        myTeam: LF
      } = FF;
      const {
        t: yF
      } = (0, vF.H)();
      return (0, gF.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, gF.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, gF.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, gF.jsx)(wF.d, {
              itemName: (0, qF.l)(LF),
              amount: 0
            })
          }), yF(`${qF.h}yourBedDestroyed`)]
        }), (0, gF.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: yF(`${qF.h}noMoreRespawns`)
        })]
      })
    }

    function uL(FF) {
      let {
        hud: LF,
        wire: yF,
        moments: VF,
        matchEvents: UF,
        onToastsUnder: ZF
      } = FF;
      const [pF, HF] = (0, EF.useState)(null), [NF, rF] = (0, EF.useState)(null), {
        top: AF
      } = (0, FL.O)(NF, pF), {
        isTouchScreen: CF
      } = (0, TF.k)(["isTouchScreen"]), JF = (0, yL.l)(LL.q) && CF;
      (0, EL.d)(NF, AF), (0, VL.d)(NF, AF, ZF);
      const [, , , GF, , eF, bF, vF, QF] = yF, MF = null !== VF.toast && (0, gF.jsx)(JL, {
        toast: VF.toast
      }, `toast-${VF.toast.id}`), wF = "scheduled" === vF[0] && (0 === bF.length || LF.shrinkAt < LF.scheduleAt[0]);
      return (0, gF.jsxs)("div", {
        ref: HF,
        className: "BedwarsTopHud",
        style: null === AF ? void 0 : {
          top: AF
        },
        children: [(0, gF.jsxs)("div", {
          ref: rF,
          className: "BedwarsTopStatus",
          children: [(0, gF.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, qF.N)(eF, GF).map((FF => (0, gF.jsx)(HL, {
              team: FF,
              mine: FF[0] === GF,
              flashing: VF.flashes.has(FF[0])
            }, FF[0])))
          }), (0, gF.jsxs)("div", {
            className: uF()("BedwarsPhaseRow", {
              Events: UF
            }),
            children: [bF.length > 0 && !wF && (0, gF.jsx)(NL, {
              phase: bF[0][0],
              endsAt: LF.scheduleAt[0]
            }), "collapsing" === vF[0] && (0, gF.jsx)(AL, {
              endsAt: 0
            }), wF && (0, gF.jsx)(AL, {
              endsAt: LF.shrinkAt
            }), null !== QF && (0, gF.jsx)(rL, {
              matchEvent: QF,
              endsAt: LF.matchEventAt
            })]
          }), JF && (0, gF.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, gF.jsx)(JL, {
              toast: CL,
              sizer: !0
            }), MF]
          })]
        }), null !== VF.bedLost && (0, gF.jsx)(pL, {
          myTeam: GF
        }, `bed-${VF.bedLost}`), !JF && MF]
      })
    }

    function HL(FF) {
      let {
        team: LF,
        mine: yF,
        flashing: EF
      } = FF;
      const {
        t: VF
      } = (0, vF.H)(), {
        isTouchScreen: UF
      } = (0, TF.k)(["isTouchScreen"]), [ZF, pF, HF, NF, rF] = LF, AF = "gone" !== pF;
      return (0, gF.jsxs)(dF.d, {
        level: 3,
        className: uF()("BedwarsTeamChip", {
          Mine: yF,
          Out: rF,
          NoBed: !AF && !rF,
          Flash: EF
        }),
        style: (0, qF.v)(ZF),
        children: [rF && (0, gF.jsx)(GF.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !rF && AF && (0, gF.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, gF.jsx)(wF.d, {
            itemName: (0, qF.l)(ZF),
            amount: 0
          })
        }), !rF && !AF && (0, gF.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: HF
        }), !rF && NF > 1 && (0, gF.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: NF
          }, ((FF, LF) => (0, gF.jsx)("i", {
            className: uF()({
              On: LF < HF
            })
          }, LF)))
        }), yF && !UF && (0, gF.jsx)("span", {
          className: "BedwarsYouTag",
          children: VF(`${qF.h}you`)
        })]
      })
    }

    function NL(FF) {
      let {
        phase: LF,
        endsAt: yF
      } = FF;
      const {
        t: EF
      } = (0, vF.H)(), VF = (0, aF.e)(yF), UF = (0, qF.J)(LF);
      return (0, gF.jsxs)(dF.d, {
        level: 3,
        surface: "hud",
        className: uF()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === LF,
          Pulse: VF <= 10
        }),
        children: [null !== UF && (0, gF.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, gF.jsx)(wF.d, {
            itemName: UF,
            amount: 0
          })
        }), null === UF && (0, gF.jsx)(GF.b, {
          name: (0, qF.I)(LF),
          className: "BedwarsPhaseIcon"
        }), (0, gF.jsx)("span", {
          children: (0, qF.p)(EF, LF)
        }), (0, gF.jsx)("b", {
          children: (0, aF.b)(VF)
        })]
      })
    }

    function rL(FF) {
      let {
        matchEvent: LF,
        endsAt: yF
      } = FF;
      const {
        t: EF
      } = (0, vF.H)(), VF = (0, aF.e)(yF), [UF, ZF, , pF, HF] = LF, NF = EF(`${qF.h}matchEvent_${UF}`), rF = "running" === ZF;
      return (0, gF.jsxs)(dF.d, {
        level: 3,
        surface: "hud",
        className: uF()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !rF && VF <= 10
        }),
        style: {
          "--event": HF
        },
        children: [(0, gF.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, gF.jsx)(iF.c, {
            icon: pF,
            style: {
              color: HF,
              fontSize: "1em"
            }
          })
        }), !rF && (0, gF.jsx)("span", {
          children: EF(`${qF.h}matchEventIn`, {
            name: NF
          })
        }), rF && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)("span", {
            className: "BedwarsEventName",
            children: NF
          }), (0, gF.jsx)(GF.b, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, gF.jsx)("span", {
            className: "BedwarsEventSafe",
            children: EF(`${qF.h}bedsSafe`)
          })]
        }), (0, gF.jsx)("b", {
          children: (0, aF.b)(VF)
        })]
      })
    }

    function AL(FF) {
      let {
        endsAt: LF
      } = FF;
      const {
        t: yF
      } = (0, vF.H)(), EF = (0, aF.e)(LF);
      return (0, gF.jsxs)(dF.d, {
        level: 3,
        surface: "hud",
        className: uF()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== LF && EF <= 10
        }),
        children: [(0, gF.jsx)(GF.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, gF.jsx)("span", {
          children: yF(0 === LF ? `${qF.h}arenaCollapsing` : `${qF.h}arenaCollapse`)
        }), 0 !== LF && (0, gF.jsx)("b", {
          children: (0, aF.b)(EF)
        })]
      })
    }
    const CL = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, qF.l)("Red"),
      title: "\xa0",
      sub: ""
    };

    function JL(FF) {
      let {
        toast: LF,
        sizer: yF = !1
      } = FF;
      const {
        accent: EF,
        iconItem: VF,
        icon: UF = "arrow-up",
        title: ZF,
        sub: pF
      } = LF, HF = "team" in EF ? EF.team : null;
      return (0, gF.jsxs)(dF.d, {
        level: 3,
        surface: "hud",
        className: uF()("BedwarsToast SmallTextBold", "tone" in EF ? EF.tone : "Team", {
          BedwarsToastSizer: yF
        }),
        style: null === HF ? void 0 : (0, qF.v)(HF),
        "aria-hidden": yF || void 0,
        children: [null !== VF && (0, gF.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, gF.jsx)(wF.d, {
            itemName: VF,
            amount: 0
          })
        }), null === VF && (0, gF.jsx)(GF.b, {
          name: UF,
          className: "BedwarsToastIcon"
        }), (0, gF.jsx)("span", {
          className: "BedwarsToastTitle",
          children: ZF
        }), "" !== pF && (0, gF.jsx)("span", {
          className: "BedwarsToastSub",
          children: pF
        })]
      })
    }
    var GL = yF(1325),
      eL = yF(4224),
      bL = yF(42453),
      vL = yF(65417);
    const QL = "BedwarsWalletAboveBars";
    let ML = 1;

    function wL() {
      const FF = (0, eL.j)("currencyAmounts");
      return FF ? (0, gF.jsx)(bL.f, {
        placement: "statBars",
        children: (0, gF.jsx)(aL, {
          currencies: FF
        })
      }) : null
    }

    function aL(FF) {
      let {
        currencies: LF
      } = FF;
      const [yF, VF] = (0, EF.useState)(null), [UF, ZF] = (0, EF.useState)(null), pF = function(FF, LF) {
        const [yF, VF] = (0, EF.useState)(!1);
        return (0, EF.useLayoutEffect)((() => {
          const yF = null === FF || void 0 === FF ? void 0 : FF.closest(".BottomScreenStatBarList");
          if (!FF || !LF || !yF) return;
          const EF = () => {
            const EF = yF.getBoundingClientRect(),
              UF = yF.querySelector(".BottomScreenStatBarWrapper"),
              ZF = EF.left + LF.getBoundingClientRect().width,
              pF = UF ? UF.getBoundingClientRect().left - 8 : EF.right;
            VF(pF - ZF < FF.scrollWidth)
          };
          EF();
          const UF = new ResizeObserver(EF);
          UF.observe(yF), UF.observe(FF), UF.observe(LF);
          const ZF = new MutationObserver(EF);
          return ZF.observe(yF, {
            childList: !0
          }), () => {
            UF.disconnect(), ZF.disconnect()
          }
        }), [FF, LF]), (0, EF.useEffect)((() => (document.body.classList.toggle(QL, yF), () => {
          document.body.classList.remove(QL)
        })), [yF]), yF
      }(yF, UF), NF = function(FF) {
        const LF = (0, JF.f)("inventory", qF.C),
          yF = (0, EF.useRef)(!1);
        null === LF ? yF.current = !1 : !yF.current && (0, qF.F)(FF, LF) && (yF.current = !0);
        const VF = yF.current ? LF : null;
        return (0, EF.useMemo)((() => (0, qF.O)(FF, VF)), [FF, VF])
      }(LF), rF = function(FF) {
        var LF, yF;
        const VF = (0, GL.j)((0, AF.l)(), HF.m.SHOP),
          [UF, ZF] = (0, EF.useState)([]),
          pF = (0, EF.useRef)({}),
          uF = (0, EF.useRef)({}),
          NF = (0, EF.useRef)(0);
        (0, EF.useEffect)((() => {
          let LF = !1;
          for (const EF of qF.d) {
            const UF = FF[EF],
              ZF = pF.current[EF];
            var yF;
            if (pF.current[EF] = UF, void 0 !== ZF && UF > ZF && !VF) uF.current[EF] = (null !== (yF = uF.current[EF]) && void 0 !== yF ? yF : 0) + UF - ZF, LF = !0
          }
          LF && (window.clearTimeout(NF.current), NF.current = window.setTimeout((() => {
            const FF = performance.now(),
              LF = qF.d.flatMap((LF => {
                var yF;
                const EF = null !== (yF = uF.current[LF]) && void 0 !== yF ? yF : 0;
                return EF > 0 ? [{
                  id: ML++,
                  currency: LF,
                  amount: EF,
                  until: FF + 1200
                }] : []
              }));
            uF.current = {}, ZF((yF => [...yF.filter((LF => {
              let {
                until: yF
              } = LF;
              return yF > FF
            })), ...LF]))
          }), 600))
        }), [FF, VF]), (0, EF.useEffect)((() => () => {
          window.clearTimeout(NF.current)
        }), []);
        const rF = performance.now(),
          CF = UF.filter((FF => {
            let {
              until: LF
            } = FF;
            return LF > rF
          }));
        return (0, vL.b)(null !== (LF = null === (yF = CF[0]) || void 0 === yF ? void 0 : yF.until) && void 0 !== LF ? LF : 0), CF
      }((0, EF.useMemo)((() => (0, qF.O)(LF, null)), [LF]));
      return (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsx)("span", {
          ref: ZF,
          className: "BedwarsWalletReach"
        }), (0, gF.jsx)("div", {
          ref: VF,
          className: uF()("BedwarsWallet", {
            AboveBars: pF
          }),
          children: qF.d.map((FF => {
            const LF = NF[FF];
            return (0, gF.jsxs)(dF.d, {
              level: 3,
              surface: "hud",
              className: uF()("BedwarsWalletChip", {
                Zero: 0 === LF
              }),
              children: [(0, gF.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, gF.jsx)(wF.d, {
                  itemName: FF,
                  amount: 0
                })
              }), (0, gF.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: LF
              }), rF.filter((LF => LF.currency === FF)).map((FF => (0, gF.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${FF.amount}`
              }, FF.id)))]
            }, FF)
          }))
        })]
      })
    }
    var RL = yF(42502),
      qL = yF(65423);
    const gL = {
      shown: null,
      waiting: []
    };

    function fL(FF) {
      if (FF.length <= 4) return FF;
      const LF = FF.reduce(((FF, LF) => LF.at < FF.at ? LF : FF));
      return FF.filter((FF => FF !== LF))
    }
    let tL = 1;

    function XL(FF, LF) {
      var yF, VF;
      const {
        t: UF
      } = (0, vF.H)(), ZF = (0, MF.q)(), pF = (0, MF.l)(), [uF, HF] = (0, EF.useState)(gL), NF = (0, EF.useRef)(0), rF = (0, EF.useRef)(0);
      (0, EF.useEffect)((() => {
        if (LF) return () => {
          rF.current = performance.now()
        }
      }), [LF]);
      const [, AF] = (0, EF.useReducer)((FF => FF + 1), 0), [CF, GF] = (0, EF.useState)(new Map), [eF, bF] = (0, EF.useState)(null), [QF, wF] = (0, EF.useState)(null), aF = (0, EF.useRef)(null);
      aF.current ??= kL(FF.get("hud"));
      const RF = FF => {
        const LF = performance.now();
        HF((yF => function(FF, LF) {
          return {
            ...FF,
            waiting: fL([...FF.waiting, LF])
          }
        }(yF, {
          ...FF,
          id: tL++,
          at: LF
        })))
      };
      (0, RL.c)((() => {
        const FF = performance.now(),
          LF = NF.current <= FF;
        NF.current = FF + 4e3, LF && AF()
      }));
      const gF = FF => {
          GF((LF => new Map(LF).set(FF, performance.now() + 1600)))
        },
        tF = (0, EF.useRef)(null);
      (0, JF.c)("localPlayerAliveSet", (LF => {
        var yF;
        if (!LF) return void(tF.current ??= performance.now());
        const EF = FF.get("death"),
          VF = tF.current;
        if (tF.current = null, null === VF || !EF || !(0, qL.b)(EF.at, VF)) return;
        const [, pF, uF, rF, AF, CF, , , JF] = EF.wire;
        if (JF || "match" !== (null === (yF = FF.get("hud").wire) || void 0 === yF ? void 0 : yF[0])) return;
        const GF = "player" === pF && "" !== uF,
          eF = {
            id: tL++,
            at: performance.now(),
            accent: GF ? {
              team: AF
            } : {
              tone: "Red"
            },
            iconItem: GF && "" !== CF ? CF : null,
            icon: "skull",
            title: GF ? UF("respawnPage:killedBy", {
              name: ZF(rF)
            }) : XF(UF, pF),
            sub: GF ? CF : "" === rF ? "" : UF(`${fF}lastHitBy`, {
              name: ZF(rF)
            })
          };
        NF.current = 0, HF((FF => function(FF, LF) {
          return {
            shown: {
              toast: LF,
              until: LF.at + 3e3
            },
            waiting: FF.waiting
          }
        }(FF, eF)))
      })), (0, YF.f)(BF("bedDestroyed"), (FF => {
        if (!FF) return;
        const [, LF, yF, , EF, , VF] = FF.wire;
        VF ? bF({
          until: performance.now() + 2500,
          value: FF.seq
        }) : (gF(LF), "phase" !== yF && RF({
          accent: {
            team: LF
          },
          iconItem: (0, qF.l)(LF),
          title: UF(`${qF.h}bedDestroyed`, {
            team: (0, qF.s)(UF, LF)
          }),
          sub: "" === EF ? "" : UF(`${qF.h}byPlayer`, {
            name: ZF(EF)
          })
        }))
      })), (0, YF.f)(BF("teamEliminated"), (LF => {
        var yF;
        const EF = null === (yF = FF.get("hud").wire) || void 0 === yF ? void 0 : yF[3];
        if (!LF || LF.wire[1] === EF) return;
        const VF = LF.wire[1];
        gF(VF), RF({
          accent: {
            team: VF
          },
          iconItem: (0, qF.l)(VF),
          title: UF(`${qF.h}teamEliminated`, {
            team: (0, qF.s)(UF, VF)
          }),
          sub: ""
        })
      })), (0, YF.f)(BF("finalKills"), (FF => {
        const LF = FF.at(-1);
        LF && LF.wire[1] === pF && wF({
          until: performance.now() + 1800,
          value: {
            id: LF.seq,
            victimName: ZF(LF.wire[5])
          }
        })
      })), (0, YF.f)(BF("upgrade"), (FF => {
        if (!FF) return;
        const [, LF, yF, EF, VF] = FF.wire;
        if (LF === pF) return;
        const uF = (0, qF.z)(UF, EF, VF);
        RF({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === LF ? UF(`${qF.h}upgradeFree`, {
            upgrade: uF
          }) : UF(`${qF.h}upgradeBought`, {
            name: ZF(yF),
            upgrade: uF
          }),
          sub: ""
        })
      })), (0, YF.f)(BF("hud"), (FF => {
        var LF;
        const yF = kL(FF),
          EF = performance.now();
        if ("match" === (null === (LF = FF.wire) || void 0 === LF ? void 0 : LF[0]))
          for (const [ZF, pF] of null !== (VF = aF.current) && void 0 !== VF ? VF : []) {
            var VF;
            !yF.has(ZF) && pF <= EF + 2e3 && RF({
              accent: {
                tone: "bedsGone" === ZF ? "Red" : "Cyan"
              },
              iconItem: (0, qF.J)(ZF),
              title: (0, qF.p)(UF, ZF),
              sub: UF(`${qF.h}phaseReached_${ZF}`)
            })
          }
        aF.current = yF
      }));
      const kF = performance.now(),
        PF = NF.current > kF,
        nF = PF || LF,
        {
          shown: IF
        } = uF,
        DF = null !== IF && IF.until > kF;
      (0, EF.useEffect)((() => {
        const FF = performance.now();
        HF((yF => function(FF, LF, yF) {
          const {
            shown: EF,
            waiting: VF
          } = FF, UF = null !== EF && EF.until > LF;
          if (yF > LF) return UF ? {
            shown: null,
            waiting: fL([EF.toast, ...VF])
          } : FF;
          if (UF) return FF;
          const ZF = VF.filter((FF => {
            let {
              at: EF
            } = FF;
            return LF - Math.max(EF, yF) < 15e3
          }));
          if (0 === ZF.length) return null === EF && 0 === VF.length ? FF : gL;
          const [pF, ...uF] = ZF;
          return {
            shown: {
              toast: pF,
              until: LF + (uF.length > 0 ? 2e3 : 3e3)
            },
            waiting: uF
          }
        }(yF, FF, LF ? 1 / 0 : Math.max(NF.current, rF.current))))
      }), [uF, DF, PF, LF]);
      const WF = new Map([...CF].filter((FF => {
          let [, LF] = FF;
          return LF > kF
        }))),
        KF = [DF ? IF.until : 0, ...WF.values(), null !== (yF = null === eF || void 0 === eF ? void 0 : eF.until) && void 0 !== yF ? yF : 0, null !== (VF = null === QF || void 0 === QF ? void 0 : QF.until) && void 0 !== VF ? VF : 0, PF && uF.waiting.length > 0 ? NF.current : 0].filter((FF => FF > kF));
      return (0, vL.b)(KF.length > 0 ? Math.min(...KF) : 0), {
        toast: DF && !nF ? IF.toast : null,
        flashes: WF,
        bedLost: eF && eF.until > kF ? eF.value : null,
        stamp: QF && QF.until > kF ? QF.value : null
      }
    }

    function kL(FF) {
      var LF, yF;
      return new Map((null !== (LF = null === (yF = FF.wire) || void 0 === yF ? void 0 : yF[6]) && void 0 !== LF ? LF : []).map(((LF, yF) => {
        let [EF] = LF;
        return [EF, FF.scheduleAt[yF]]
      })))
    }

    function PL(FF) {
      let {
        store: LF,
        mode: yF
      } = FF;
      const VF = (0, RF.g)(LF, "hud"),
        UF = (0, MF.p)(),
        [ZF, pF] = (0, EF.useState)(!1),
        uF = XL(LF, ZF),
        {
          t: HF
        } = (0, vF.H)();
      ! function(FF, LF) {
        (0, EF.useEffect)((() => (0, xF.r)({
          mark: (yF, EF) => function(FF, LF, yF, EF) {
            const VF = null === LF.victim.id ? (0, qF.L)(LF.withItem) : null;
            if (null !== VF) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: EF(`${qF.h}bedRow`, {
                team: (0, qF.s)(EF, VF)
              })
            };
            const UF = LF.killer.id !== LF.victim.id && FF.get("leaderboard").some((FF => {
              let [yF] = FF;
              return yF === LF.killer.id
            }));
            return FF.get("finalKills").some((FF => {
              let {
                at: EF,
                wire: VF
              } = FF;
              return VF[4] === LF.victim.id && (!UF || VF[1] === LF.killer.id) && Math.abs(EF - yF) < 1e3
            })) ? {
              tag: EF(`${qF.h}finalTag`),
              className: null,
              victimName: null
            } : null
          }(FF, yF, EF, LF)
        })), [FF, LF]), (0, YF.f)(BF("finalKills"), xF.k)
      }(LF, HF);
      const NF = VF.wire;
      if (!NF || "match" !== NF[0] || UF) return null;
      const rF = NF[4];
      return (0, gF.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, gF.jsx)(uL, {
          hud: VF,
          wire: NF,
          moments: uF,
          matchEvents: yF.matchEvents,
          onToastsUnder: pF
        }), !rF && (0, gF.jsxs)(gF.Fragment, {
          children: [yF.wallet && (0, gF.jsx)(wL, {}), (0, gF.jsx)(ZL, {
            moments: uF
          })]
        })]
      })
    }
    var nL = yF(65426),
      IL = yF(39525),
      DL = yF(65428);

    function WL(FF) {
      var LF;
      let {
        store: yF,
        state: EF,
        noTierLossKey: VF
      } = FF;
      const {
        t: UF
      } = (0, vF.H)(), ZF = (0, MF.q)(), pF = (0, qL.f)((0, RF.g)(yF, "death"), EF.alive), HF = (0, RF.g)(yF, "hud").wire, NF = PF(yF);
      (0, IL.e)(EF.showing);
      const [, rF = "other", AF = "", CF = "", JF = "", GF = "", eF = []] = null !== pF && void 0 !== pF ? pF : [], bF = "player" === rF && "" !== AF, QF = null === HF || void 0 === HF || null === (LF = HF[5].find((FF => {
        let [LF] = FF;
        return LF === HF[3]
      }))) || void 0 === LF ? void 0 : LF[1], aF = bF && (0, gF.jsxs)(gF.Fragment, {
        children: [GF && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, gF.jsx)(wF.d, {
              itemName: GF,
              amount: 0
            })
          }), (0, gF.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: GF
          }), (0, gF.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, gF.jsx)(IF, {
          team: JF
        }), (0, gF.jsx)("span", {
          children: (0, qF.s)(UF, JF)
        })]
      }), tF = !bF && "" !== CF && UF(`${fF}lastHitBy`, {
        name: ZF(CF)
      });
      return (0, gF.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: bF ? (0, qF.v)(JF) : void 0,
        children: [NF && (0, gF.jsx)(dF.d, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, gF.jsx)(nF, {
            result: NF
          })
        }), (0, gF.jsx)(DL.b, {
          killerId: bF ? AF : null,
          eyebrow: bF && UF(`${fF}killedBy`),
          title: bF ? ZF(CF) : XF(UF, rF),
          detail: aF || tF,
          state: EF
        }), (0, gF.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [HF && QF && (0, gF.jsxs)(dF.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: uF()("BedwarsDeathChip SmallTextBold", "gone" === QF ? "Bad" : "Good"),
            children: [(0, gF.jsx)(IF, {
              team: HF[3],
              gone: "gone" === QF
            }), UF("gone" === QF ? `${fF}bedGoneLastLife` : `${fF}bedSafe`)]
          }), pF && eF.map((FF => (0, gF.jsx)(KL, {
            loss: FF
          }, FF[0]))), pF && 0 === eF.length && (0, gF.jsx)(dF.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: UF(`${fF}${VF}`)
          })]
        }), (0, gF.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: EF.status
        })]
      })
    }

    function KL(FF) {
      let {
        loss: [LF, yF, EF]
      } = FF;
      const {
        t: VF
      } = (0, vF.H)();
      return (0, gF.jsxs)(dF.d, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== EF && (0, gF.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, gF.jsx)(wF.d, {
            itemName: `${EF} ${LF}`,
            amount: 0
          })
        }), VF(`${fF}tool_${LF}`), ": ", (0, gF.jsx)("s", {
          children: yF
        }), "" !== EF && ` \u2192 ${EF}`]
      })
    }

    function cL(FF) {
      var LF;
      let {
        store: yF,
        actions: VF,
        showing: UF
      } = FF;
      const {
        t: ZF
      } = (0, vF.H)(), pF = (0, RF.g)(yF, "hud").wire, uF = (0, RF.g)(yF, "eliminations"), HF = (0, RF.g)(yF, "leaderboard"), NF = PF(yF), rF = (0, MF.l)(), [AF, CF] = (0, EF.useState)(null);
      (0, EF.useLayoutEffect)((() => {
        const FF = null === AF || void 0 === AF ? void 0 : AF.parentElement;
        if (!AF || !FF) return;
        const LF = () => {
          FF.style.setProperty("--bwCardWidth", `${AF.offsetWidth+1}px`);
          const LF = [...FF.querySelectorAll(".RespawnActionLabel")].some((FF => FF.offsetHeight > 1.6 * parseFloat(getComputedStyle(FF).fontSize)));
          FF.classList.toggle("BedwarsEliminatedWrapped", LF)
        };
        LF();
        const yF = new ResizeObserver(LF);
        yF.observe(AF), yF.observe(FF);
        const EF = FF.querySelector(".BedwarsEliminatedActions");
        return EF && yF.observe(EF), () => {
          yF.disconnect()
        }
      }), [AF]);
      const JF = null !== pF && (null !== NF || "match" === pF[0] && pF[4]) && "" !== pF[3];
      if ((0, IL.e)(UF && JF), !pF || !JF) return (0, gF.jsx)(gF.Fragment, {
        children: VF
      });
      const eF = pF[3],
        bF = null === (LF = uF.find((FF => FF.wire[1] === eF))) || void 0 === LF ? void 0 : LF.wire,
        QF = HF.find((FF => FF[0] === rF));
      return (0, gF.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, gF.jsxs)(dF.d, {
          level: 3,
          surface: "panel",
          ref: CF,
          className: "BedwarsEliminatedCard",
          children: [NF && (0, gF.jsx)(nF, {
            result: NF
          }), !NF && (0, gF.jsxs)(gF.Fragment, {
            children: [(0, gF.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, gF.jsx)(GF.b, {
                name: "skull"
              }), ZF(`${fF}eliminated`)]
            }), (0, gF.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [bF && (0, gF.jsxs)(gF.Fragment, {
                children: ["#", bF[2], " ", (0, gF.jsx)("span", {
                  children: ZF(`${fF}ofTeams`, {
                    teams: String(bF[3])
                  })
                })]
              }), !bF && (0, gF.jsx)("span", {
                children: ZF(`${fF}teamPlaysOn`)
              })]
            })]
          }), QF && (0, gF.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, gF.jsx)(MF.i, {
              surface: "card",
              value: String(QF[4]),
              label: ZF(`${fF}finalKills`)
            }), (0, gF.jsx)(MF.i, {
              surface: "card",
              value: String(QF[5]),
              label: ZF(`${fF}bedsBroken`)
            }), (0, gF.jsx)(MF.i, {
              surface: "card",
              value: String(QF[3]),
              label: ZF(`${fF}kills`)
            })]
          })]
        }), (0, gF.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: VF
        })]
      })
    }
    var mL = yF(3005),
      hL = yF(39510),
      zL = yF(6599),
      BL = yF(42458),
      oL = yF(39270),
      sL = yF(6983),
      SL = yF(65434);

    function lL(FF) {
      var LF;
      let {
        store: yF
      } = FF;
      const VF = (0, RF.g)(yF, "roundEnd"),
        [UF, , , ZF = ""] = null !== (LF = (0, RF.g)(yF, "hud").wire) && void 0 !== LF ? LF : [],
        pF = (0, JF.i)("localPlayerAlive"),
        uF = (0, aF.e)(VF.lobbyAt),
        HF = (0, MF.p)(),
        [NF, rF] = (0, EF.useState)(0),
        {
          isUiHidden: AF
        } = (0, TF.k)(["isUiHidden"]),
        CF = !1 === (0, zL.j)(),
        GF = "roundEnd" === VF.wire[0] && "ended" === UF && pF && uF > 0 && !HF && NF !== VF.lobbyAt && !AF && CF;
      return (0, IL.n)(GF), (0, gF.jsx)(oL.b, {
        showing: GF,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === VF.wire[0] && (0, gF.jsx)(OL, {
          wire: VF.wire,
          myTeam: ZF,
          secondsLeft: uF,
          close: () => {
            rF(VF.lobbyAt)
          }
        })
      })
    }

    function OL(FF) {
      let {
        wire: LF,
        myTeam: yF,
        secondsLeft: VF,
        close: UF
      } = FF;
      const {
        t: ZF
      } = (0, vF.H)(), pF = (0, BL.e)(), HF = (0, hL.j)(), [NF] = (0, EF.useState)((() => performance.now())), rF = (0, IL.i)(NF), [, AF, , CF, JF, eF, QF, wF, aF, RF] = LF;
      return (0, gF.jsx)(sL.c, {
        close: UF,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, gF.jsxs)("section", {
          className: uF()("BedwarsResults", "win" === AF ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, gF.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, gF.jsx)(MF.g, {
              children: kF(ZF, LF)
            }), "spectated" !== AF && "" !== CF && (0, gF.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, qF.v)(CF),
              children: ZF(`${fF}teamWins`, {
                team: (0, qF.s)(ZF, CF)
              })
            })]
          }), (0, gF.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [eF && (0, gF.jsx)(jL, {
              mvp: eF
            }), "spectated" !== AF && (0, gF.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, gF.jsx)(MF.i, {
                surface: "hud",
                value: String(wF),
                label: ZF(`${fF}finalKills`)
              }), (0, gF.jsx)(MF.i, {
                surface: "hud",
                value: String(aF),
                label: ZF(`${fF}bedsBroken`)
              }), (0, gF.jsx)(MF.i, {
                surface: "hud",
                value: String(QF),
                label: ZF(`${fF}kills`)
              })]
            }), JF.length > 0 && (0, gF.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: JF.map((FF => (0, gF.jsx)(YL, {
                entry: FF,
                mine: FF[0] === yF && "spectated" !== AF
              }, FF[0])))
            })]
          }), (0, gF.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, gF.jsxs)(bF.I, {
              onClick: mL.g,
              disabled: !rF,
              touchPressOn: "pointerup",
              children: [(0, gF.jsx)(GF.b, {
                name: "door-open"
              }), " ", ZF(`${fF}leave`)]
            }), (0, gF.jsx)(bF.d, {
              onClick: UF,
              disabled: !rF,
              touchPressOn: "pointerup",
              children: ZF("sessionBasedGame:stayInLobby")
            }), (0, gF.jsxs)(bF.i, {
              className: "BedwarsResultsPlayAgain",
              onClick: pF,
              disabled: !rF,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, gF.jsx)(SL.b, {
                secondsLeft: VF,
                totalSeconds: Math.round(RF / 1e3),
                done: !1
              }), ZF("respawnPage:playAgain")]
            })]
          }), null !== HF && (0, gF.jsx)(hL.h, {
            offer: HF
          })]
        })
      })
    }

    function jL(FF) {
      let {
        mvp: [LF, yF, EF, , , VF, UF]
      } = FF;
      const {
        t: ZF
      } = (0, vF.H)(), pF = (0, MF.q)();
      return (0, gF.jsxs)(dF.d, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, qF.v)(EF),
        children: [(0, gF.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, gF.jsx)(GF.b, {
            name: "crown"
          })
        }), (0, gF.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, gF.jsx)(MF.c, {
            playerId: LF
          })
        }), (0, gF.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: ZF(`${fF}mvp`)
        }), (0, gF.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: pF(yF)
        }), (0, gF.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: ZF(`${fF}mvpStats`, {
            finalKills: String(VF),
            beds: String(UF)
          })
        })]
      })
    }

    function YL(FF) {
      let {
        entry: [LF, yF],
        mine: EF
      } = FF;
      const {
        t: VF
      } = (0, vF.H)();
      return (0, gF.jsxs)("li", {
        className: uF()("BedwarsResultsPlace SmallTextBold", {
          Mine: EF
        }),
        style: (0, qF.v)(LF),
        children: [(0, gF.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", yF]
        }), (0, gF.jsx)(IF, {
          team: LF
        }), (0, gF.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, qF.s)(VF, LF)
        })]
      })
    }

    function xL(FF) {
      var LF, yF;
      let {
        store: VF,
        mode: ZF
      } = FF;
      const pF = "lobby" !== (null !== (LF = null === (yF = (0, RF.g)(VF, "hud").wire) || void 0 === yF ? void 0 : yF[0]) && void 0 !== LF ? LF : "lobby");
      return (0, nL.e)(pF), (0, EF.useEffect)((() => {
        const FF = (0, UF.L)((FF => (0, gF.jsx)(WL, {
            store: VF,
            state: FF,
            noTierLossKey: ZF.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          LF = (0, UF.D)(((FF, LF) => (0, gF.jsx)(cL, {
            store: VF,
            actions: FF,
            showing: LF
          })));
        return () => {
          FF(), LF()
        }
      }), [VF, ZF.noTierLossKey]), (0, gF.jsx)(lL, {
        store: VF
      })
    }

    function TL(FF) {
      return (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsx)(PL, {
          ...FF
        }), (0, gF.jsx)(xL, {
          ...FF
        }), (0, gF.jsx)(OF, {
          ...FF
        })]
      })
    }
    const iL = "BedwarsUi";
    class dL {
      constructor(FF) {
        this.mode = FF, this.store = new oF, this.votes = null, this.unregisterUi = null
      }
      open(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(iL);
        const yF = (0, ZF.f)(FF);
        this.votes = yF, this.unregisterUi = (0, UF.N)((0, EF.createElement)(EF.Fragment, null, (0, EF.createElement)(TL, {
          store: this.store,
          votes: yF,
          mode: this.mode
        }), LF), {
          content: (0, EF.createElement)(DF, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var FF, LF;
        document.body.classList.remove(iL), null === (FF = this.unregisterUi) || void 0 === FF || FF.call(this), this.unregisterUi = null, null === (LF = this.votes) || void 0 === LF || LF.dispose(), this.votes = null
      }
      Ir(FF, LF) {
        if (this.store.Ir(FF, LF) && FF === VF) {
          var yF;
          const FF = this.store.get("lobby").wire;
          null === (yF = this.votes) || void 0 === yF || yF.onCards("lobby" === FF[0] ? FF[7] : [])
        }
      }
    }
  },
  39343: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => eF,
      F: () => QF,
      I: () => CF,
      J: () => AF,
      L: () => uF,
      N: () => NF,
      O: () => vF,
      d: () => UF,
      h: () => VF,
      l: () => pF,
      p: () => rF,
      s: () => HF,
      v: () => ZF,
      z: () => GF
    });
    var EF = yF(439);
    const VF = "bedwarsHud:",
      UF = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function ZF(FF) {
      if ("" !== FF) return {
        "--team": (0, EF.K)(FF),
        "--teamText": (0, EF.M)(FF)
      }
    }

    function pF(FF) {
      return `${(0,EF.G)(FF)} Bed`
    }

    function uF(FF) {
      const LF = /^_?(\w+) Bed$/.exec(FF);
      return LF ? (0, EF.z)(LF[1]) : null
    }

    function HF(FF, LF) {
      return FF(`${VF}team_${LF}`)
    }

    function NF(FF, LF) {
      return [...FF.filter((FF => {
        let [yF] = FF;
        return yF === LF
      })), ...FF.filter((FF => {
        let [yF] = FF;
        return yF !== LF
      }))]
    }

    function rF(FF, LF) {
      return FF(`${VF}phase_${LF}`)
    }

    function AF(FF) {
      switch (FF) {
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

    function CF(FF) {
      return "slowerRespawns" === FF ? "hourglass" : "shield-halved"
    }
    const JF = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function GF(FF, LF, yF) {
      return JF.has(LF) ? FF(`${VF}upgrade_${LF}`, {
        level: (0, EF.B)(yF)
      }) : FF("alarm" === LF && yF >= 2 ? `${VF}upgrade_recallAlarm` : `${VF}upgrade_${LF}`)
    }

    function eF(FF) {
      return FF.chest ? null : UF.map((LF => {
        let yF = 0;
        for (const VF of FF.player) {
          var EF;
          if ((null === VF || void 0 === VF ? void 0 : VF.name) === LF) yF += null !== (EF = VF.amount) && void 0 !== EF ? EF : 1
        }
        return yF
      })).join(",")
    }

    function bF(FF) {
      return FF.split(",").map(Number)
    }

    function vF(FF, LF) {
      const yF = null === LF ? void 0 : bF(LF);
      return Object.fromEntries(UF.map(((LF, EF) => {
        var VF;
        const UF = FF[LF],
          ZF = null !== (VF = null === UF || void 0 === UF ? void 0 : UF.amount) && void 0 !== VF ? VF : 0,
          pF = null === UF || void 0 === UF ? void 0 : UF.inventoryAmount;
        return [LF, yF && void 0 !== pF ? Math.max(0, ZF + yF[EF] - pF) : ZF]
      })))
    }

    function QF(FF, LF) {
      const yF = bF(LF);
      return UF.every(((LF, EF) => {
        var VF;
        return (null === (VF = FF[LF]) || void 0 === VF ? void 0 : VF.inventoryAmount) === yF[EF]
      }))
    }
  },
  65324: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(439),
      VF = yF(42751);
    const UF = ["Leaf Bed", "_Leaf Bed Head", ...EF.tc.flatMap((FF => [`${FF} Bed`, `_${FF} Bed Head`, `${FF} Strongbed`, `_${FF} Strongbed Head`]))];

    function ZF() {
      let FF;
      return {
        onCreate(LF) {
          FF = LF
        },
        altVetoBlocks: UF,
        onPlayerAttemptAltAction(LF, yF, EF, UF, ZF, pF) {
          var uF, HF;
          if ((0, VF.d)(FF.getMetaInfo(ZF).rootName) && (!FF.isEntityInteractable(pF) && (function(FF) {
              return "CubeBlock" === FF || "SlabBlock" === FF || "StairsBlock" === FF
            }(HF = null === (uF = FF.LO(LF)) || void 0 === uF ? void 0 : uF.typeObj.type) || "TwoDBlock" === HF))) return "preventAction"
        }
      }
    }
  },
  42751: (FF, LF, yF) => {
    function EF(FF) {
      return FF.includes("Leaf Bed")
    }

    function VF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !EF(FF)
    }

    function UF(FF) {
      return FF.includes(" Strongbed")
    }

    function ZF(FF) {
      return EF(FF) || VF(FF) || UF(FF)
    }
    yF.d(LF, {
      d: () => ZF,
      e: () => EF,
      h: () => UF,
      l: () => VF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);