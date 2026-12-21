export const id = 282;
export const ids = [282];
export const modules = {
  39021: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => bE,
      g: () => hE,
      j: () => HE
    });
    var uE = XE(86),
      OE = XE(452),
      pE = XE(4247),
      lE = XE(1607),
      UE = XE(1991),
      DE = XE(1897),
      qE = XE(1530),
      CE = XE(25),
      IE = XE(1401),
      cE = XE(39030),
      LE = XE(39038),
      ME = XE(39072);
    const eE = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function AE(EE, mE) {
      const XE = 0 === EE.kills ? null : mE(1 === EE.kills && EE.finalKill ? "postMatch:potgFinalKill" : eE[Math.min(EE.kills, eE.length - 1)]);
      if (0 === EE.beds) return null !== XE && void 0 !== XE ? XE : "";
      if (null === XE) return 1 === EE.beds ? mE("postMatch:potgBedBreak") : mE("postMatch:potgBedBreaks", {
        count: String(EE.beds)
      });
      const uE = 1 === EE.beds ? mE("postMatch:potgBedBreakJoined") : mE("postMatch:potgBedBreaks", {
        count: String(EE.beds)
      });
      return mE("postMatch:potgKillsAndBeds", {
        kills: XE,
        beds: uE
      })
    }
    var PE = XE(39076),
      oE = XE(1412);
    let JE = null;
    const TE = new Set;

    function yE() {
      const EE = HE(),
        mE = function() {
          const [EE, mE] = (0, uE.useState)(JE);
          return (0, uE.useEffect)((() => {
            const EE = () => {
              mE(JE)
            };
            return TE.add(EE), EE(), () => {
              TE.delete(EE)
            }
          }), []), EE
        }(),
        XE = (0, PE.f)(),
        OE = (0, cE.b)(),
        {
          isUiHidden: pE
        } = (0, CE.m)(["isUiHidden"]);
      return null === EE || mE === EE.key || XE || OE || pE ? null : EE
    }

    function bE() {
      const EE = yE(),
        mE = function() {
          const {
            isTouchScreen: EE,
            menuStack: mE
          } = (0, CE.m)(["isTouchScreen", "menuStack"]);
          return !EE && (0, IE.h)(mE) && !(0, IE.l)(mE, OE.o.SHOP) && !(0, IE.l)(mE, OE.o.WORLD_CODE)
        }(),
        {
          crosshairGameView: XE
        } = (0, CE.m)(["crosshairGameView"]);
      return null === EE || !mE || XE ? null : (0, oE.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, oE.jsx)(hE, {
          offer: EE,
          close: () => {
            ! function(EE) {
              JE = EE;
              for (const mE of TE) mE()
            }(EE.key)
          }
        })
      })
    }

    function HE() {
      const EE = (0, pE.l)("matchReplay");
      return null !== EE && (0, LE.e)(EE.key) ? null : EE
    }

    function hE(EE) {
      let {
        offer: mE,
        close: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return (0, oE.jsxs)(lE.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== mE.play && (0, oE.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, oE.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: uE("postMatch:playOfTheGame", {
              name: mE.play.name
            })
          }), (0, oE.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: AE(mE.play, uE)
          })]
        }), (0, oE.jsxs)(UE.j, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var EE, XE;
            (0, LE.k)(mE.key, null !== (EE = null === (XE = mE.play) || void 0 === XE ? void 0 : XE.playerEntityId) && void 0 !== EE ? EE : null).catch(ME.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, oE.jsx)(DE.d, {
            name: "play"
          }), " ", null !== mE.play ? uE("postMatch:watch") : uE("postMatch:watchMatch")]
        }), void 0 !== XE && (0, oE.jsx)(UE.l, {
          className: "MatchReplayCardClose",
          onClick: XE,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  42e3: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(12553),
      OE = XE(2682),
      pE = XE(1979);

    function lE(EE) {
      (0, OE.e)("shotDamageToShow", EE);
      const mE = (0, uE.f)(EE);
      (0, pE.c)("yourAttackHit", mE), (0, pE.c)("localGunHitmarker", EE), (0, pE.c)("damagedByOtherPlayer", mE)
    }
  },
  41935: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE
    });
    var uE = XE(146),
      OE = XE(25),
      pE = XE(2682),
      lE = XE(1806),
      UE = XE(2050);

    function DE() {
      const EE = (0, UE.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: mE,
          review: XE
        } = (0, pE.k)("connectedGame");
      return () => {
        XE ? (0, UE.navigateToHomePage)() : (0, lE.jb)((() => {
          (0, OE.l)("inGameReplay"), EE((0, uE.c)(mE))
        }), "video_start")
      }
    }
  },
  64468: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => EX
    });
    var uE = XE(86);
    const OE = "bedwarsLobby";
    var pE = XE(4274),
      lE = XE(64473),
      UE = XE(1392),
      DE = XE.n(UE),
      qE = XE(452),
      CE = XE(441),
      IE = XE(735),
      cE = XE(1394),
      LE = XE(12735),
      ME = XE(2682),
      eE = XE(1897),
      AE = XE(2599),
      PE = XE(1991),
      oE = XE(1530),
      JE = XE(64479),
      TE = XE(64488),
      yE = XE(2778),
      bE = XE(41962),
      HE = XE(64497),
      hE = XE(38868),
      jE = XE(1412);
    const zE = "bedwarsOverlays:",
      QE = {
        void: `${zE}diedVoid`,
        fall: `${zE}diedFall`,
        mob: `${zE}diedMob`,
        other: "respawnPage:youDied"
      };

    function SE(EE, mE) {
      return EE(QE["player" === mE ? "other" : mE])
    }

    function iE(EE, mE) {
      const [, XE, uE, OE, pE] = mE;
      return "spectated" === XE ? "" === OE ? EE(`${zE}matchOver`) : EE(`${zE}teamWins`, {
        team: (0, hE.m)(EE, OE)
      }) : "win" === XE ? EE(`${zE}victory`) : 0 === uE || pE.length <= 2 ? EE(`${zE}defeat`) : EE(`${zE}placeTitle`, {
        place: String(uE)
      })
    }

    function sE(EE) {
      var mE;
      const XE = null === (mE = (0, HE.f)(EE, "hud").wire) || void 0 === mE ? void 0 : mE[0],
        {
          wire: uE,
          lobbyAt: OE
        } = (0, HE.f)(EE, "roundEnd"),
        pE = (0, bE.f)(OE) > 0;
      return "ended" === XE && "roundEnd" === uE[0] && "spectated" !== uE[1] && pE ? uE : null
    }

    function RE(EE) {
      let {
        result: mE
      } = EE;
      const {
        t: XE
      } = (0, oE.F)(), uE = mE[3];
      return (0, jE.jsxs)("div", {
        className: DE()("BedwarsResultHeading", {
          Won: "win" === mE[1]
        }),
        children: [(0, jE.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: iE(XE, mE)
        }), "" !== uE && (0, jE.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, hE.q)(uE),
          children: XE(`${zE}teamWins`, {
            team: (0, hE.m)(XE, uE)
          })
        })]
      })
    }

    function BE(EE) {
      let {
        team: mE,
        gone: XE = !1
      } = EE;
      return (0, jE.jsx)("span", {
        className: DE()("BedwarsBedIcon", {
          Gone: XE
        }),
        children: (0, jE.jsx)(yE.e, {
          itemName: (0, hE.i)(mE),
          amount: 0
        })
      })
    }

    function fE(EE) {
      var mE;
      let {
        store: XE,
        titleKey: uE
      } = EE;
      const {
        t: OE
      } = (0, oE.F)(), lE = (0, HE.f)(XE, "leaderboard"), UE = (0, HE.f)(XE, "spectators"), CE = (0, TE.l)(), [, IE = "", ME = "", AE = "", , yE = []] = null !== (mE = (0, HE.f)(XE, "hud").wire) && void 0 !== mE ? mE : [], bE = yE.filter((EE => EE[3] > 0)), QE = (0, hE.J)(bE, AE);
      return (0, jE.jsx)(JE.g, {
        titleId: "bedwarsBoardTitle",
        title: OE(`${zE}${uE}`),
        className: DE()("BedwarsBoard", {
          BedwarsBoardCols3: gE(yE.length)
        }),
        leading: (0, jE.jsxs)(PE.P, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, LE.d)()
          },
          children: [(0, jE.jsx)(eE.d, {
            name: "arrow-left"
          }), " ", OE(`${zE}leave`)]
        }),
        meta: (0, jE.jsxs)(jE.Fragment, {
          children: [IE && (0, jE.jsx)("span", {
            children: IE
          }), ME && (0, jE.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: ME
          })]
        }),
        footer: (0, jE.jsxs)(jE.Fragment, {
          children: [(0, jE.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: UE.length > 0 && (0, jE.jsxs)(jE.Fragment, {
              children: [(0, jE.jsx)(eE.d, {
                name: "eye"
              }), " ", OE(`${zE}watching`, {
                count: UE.length
              }), " ", (0, jE.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: UE.map(CE).join(", ")
              })]
            })
          }), (0, jE.jsx)(PE.f, {
            onClick: () => {
              (0, pE.q)(), cE.f.openPage(qE.o.LOBBY_LEADERBOARD)
            },
            children: OE(`${zE}lobbyAndPlayers`)
          })]
        }),
        children: QE.map((EE => (0, jE.jsx)(KE, {
          team: EE,
          mine: EE[0] === AE,
          rows: lE.filter((mE => mE[2] === EE[0]))
        }, EE[0])))
      })
    }

    function KE(EE) {
      let {
        team: [mE, XE, uE, , OE],
        mine: pE,
        rows: lE
      } = EE;
      const {
        t: UE
      } = (0, oE.F)(), qE = (0, TE.l)(), CE = (0, TE.i)(), IE = (0, ME.k)("lobbyLeaderboardRows"), cE = (0, ME.k)("players"), LE = [{
        key: "name",
        header: (0, jE.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, jE.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, jE.jsx)(BE, {
              team: mE,
              gone: "gone" === XE
            }), (0, hE.m)(UE, mE), pE && (0, jE.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", UE(`${zE}you`)]
            })]
          }), (0, jE.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== XE && (0, jE.jsxs)(jE.Fragment, {
              children: [(0, jE.jsx)(eE.d, {
                name: "check"
              }), " ", UE(`${zE}bed`)]
            }), "gone" === XE && !OE && UE(`${zE}alive`, {
              players: String(uE)
            }), "gone" === XE && OE && UE(`${zE}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, jE.jsx)("abbr", {
          title: UE(`${zE}kills`),
          children: UE(`${zE}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, jE.jsx)("abbr", {
          title: UE(`${zE}finalKills`),
          children: UE(`${zE}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, jE.jsx)("abbr", {
          title: UE(`${zE}bedsBroken`),
          children: UE(`${zE}bedsShort`)
        })
      }];
      return (0, jE.jsx)(JE.e, {
        card: !0,
        className: DE()("BedwarsBoardCard", {
          Mine: pE
        }),
        columns: LE,
        teamStyle: (0, hE.q)(mE),
        rows: lE,
        getRowKey: EE => EE[0],
        renderRow: EE => {
          let [mE, XE, , uE, OE, pE, lE] = EE;
          return (0, jE.jsx)(JE.c, {
            playerId: mE,
            name: WE(cE.byId[mE], qE(XE)),
            mine: mE === CE,
            dead: "alive" !== lE,
            note: xE(IE[mE]),
            values: [uE, OE, pE]
          })
        }
      })
    }

    function gE(EE) {
      return 3 === EE || 5 === EE || 6 === EE
    }

    function WE(EE, mE) {
      var XE;
      if ((null === EE || void 0 === EE ? void 0 : EE.name) !== mE) return mE;
      const uE = null === (XE = EE.cosmetics) || void 0 === XE ? void 0 : XE.nameColour;
      return (0, jE.jsx)(AE.c, {
        text: (0, CE.q)(EE.ranks, mE, uE === IE.e ? void 0 : uE)
      })
    }

    function xE(EE) {
      var mE, XE;
      const uE = null === EE || void 0 === EE || null === (mE = EE.values) || void 0 === mE ? void 0 : mE.rank,
        OE = null === EE || void 0 === EE || null === (XE = EE.values) || void 0 === XE ? void 0 : XE.mmrDisplay;
      return void 0 === uE || void 0 === OE ? null : (0, jE.jsxs)(jE.Fragment, {
        children: [(0, jE.jsx)(AE.c, {
          text: uE
        }), " \xb7 ", (0, jE.jsx)(AE.c, {
          text: OE
        })]
      })
    }
    var NE = XE(64500);
    const FE = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function wE(EE) {
      return `bedwars:${EE}`
    }
    class GE extends HE.d {
      constructor() {
        super(wE, {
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
      RI(EE, mE) {
        switch (EE) {
          case "bedwarsHud":
            return this.receiveHud(mE), !0;
          case OE: {
            const EE = mE;
            return this.set("lobby", {
              wire: EE,
              startsAt: "lobby" === EE[0] ? (0, NE.b)(EE[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const EE = mE;
            return this.set("roundEnd", {
              wire: EE,
              lobbyAt: "roundEnd" === EE[0] ? performance.now() + EE[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [EE, XE] = mE;
            return this.set("leaderboard", EE), this.set("spectators", XE), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(mE), !0;
          default:
            return !1
        }
      }
      receiveHud(EE) {
        var mE, XE;
        const uE = this.get("hud"),
          OE = (null === (mE = uE.wire) || void 0 === mE ? void 0 : mE[0]) === EE[0];
        if (uE.wire && !OE && "lobby" === EE[0]) {
          for (const EE of FE) this.set(EE, null);
          this.set("eliminations", [])
        }
        const pE = new Map(OE && uE.wire ? uE.wire[6].map(((EE, mE) => {
            let [XE] = EE;
            return [XE, uE.scheduleAt[mE]]
          })) : []),
          [lE, UE] = EE[7],
          DE = EE[8],
          qE = OE ? null === (XE = uE.wire) || void 0 === XE ? void 0 : XE[8] : null,
          CE = null !== DE && (null === qE || void 0 === qE ? void 0 : qE[0]) === DE[0] && qE[1] === DE[1];
        this.set("hud", {
          wire: EE,
          scheduleAt: EE[6].map((EE => {
            var mE;
            let [XE, uE] = EE;
            return (0, NE.b)(uE, null !== (mE = pE.get(XE)) && void 0 !== mE ? mE : 0)
          })),
          shrinkAt: "scheduled" === lE ? (0, NE.b)(UE, uE.shrinkAt) : 0,
          matchEventAt: null === DE ? 0 : (0, NE.b)(DE[2], CE ? uE.matchEventAt : 0)
        })
      }
      receiveEvent(EE) {
        switch (EE[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(EE)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(EE));
            break;
          case "teamEliminated": {
            const mE = this.entry(EE);
            this.set("teamEliminated", mE), this.set("eliminations", [...this.get("eliminations"), mE]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(EE));
            break;
          case "alarm":
            this.set("alarm", this.entry(EE));
            break;
          case "death":
            this.set("death", this.entry(EE))
        }
      }
    }
    var vE = XE(64507),
      nE = XE(64512),
      VE = XE(64527);

    function YE(EE) {
      let {
        store: mE,
        votes: XE,
        mode: uE
      } = EE;
      const OE = (0, HE.f)(mE, "lobby");
      if ("lobby" !== OE.wire[0]) return null;
      const pE = OE.wire;
      return (0, jE.jsx)(vE.e, {
        status: (0, jE.jsx)(kE, {
          wire: pE,
          startsAt: OE.startsAt
        }),
        cards: pE[7].length > 0 && (0, jE.jsx)(VE.b, {
          maps: pE[7],
          myVoteWeight: pE[8],
          mapAdd: pE[9],
          votes: XE,
          imageDir: uE.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: EE => "" === EE ? null : EE
        })
      })
    }
    const kE = (0, uE.memo)((function(EE) {
      let {
        wire: mE,
        startsAt: XE
      } = EE;
      const [, uE, , OE, pE, lE, UE] = mE, {
        t: DE
      } = (0, oE.F)();
      return (0, jE.jsxs)(nE.e, {
        waiting: "waiting" === uE,
        startsAt: XE,
        children: [lE.length > 0 && (0, jE.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, jE.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: lE.map((EE => {
              let [mE, XE, uE] = EE;
              return (0, jE.jsx)(nE.b, {
                className: "BedwarsLobbyPad",
                label: UE === mE ? (0, hE.m)(DE, mE) : void 0,
                title: (0, hE.m)(DE, mE),
                count: XE,
                cap: uE,
                mine: UE === mE,
                style: (0, hE.q)(mE)
              }, mE)
            }))
          }), (0, jE.jsx)(nE.i, {
            onPad: "" !== UE
          })]
        }), 0 === lE.length && (0, jE.jsx)(nE.d, {
          count: OE,
          max: pE
        })]
      })
    }));
    var rE = XE(1979),
      ZE = XE(41747),
      dE = XE(25),
      aE = XE(2757),
      tE = XE(1607),
      Em = XE(12805),
      mm = XE(1433),
      Xm = XE(1184),
      um = XE(64530),
      Om = XE(64514),
      pm = XE(64539);

    function lm(EE) {
      let {
        moments: mE
      } = EE;
      const {
        t: XE
      } = (0, oE.F)(), {
        isTouchScreen: uE
      } = (0, dE.m)(["isTouchScreen"]), {
        bedLost: OE,
        stamp: pE
      } = mE;
      return (0, jE.jsxs)(jE.Fragment, {
        children: [null !== OE && (0, jE.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, OE), null !== pE && (0, jE.jsx)(pm.b, {
          place: uE ? "BelowCrosshair" : "OverHotbar",
          children: (0, jE.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, jE.jsxs)(tE.e, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, jE.jsx)(eE.d, {
                name: "skull"
              }), XE(`${hE.e}finalKill`)]
            }), (0, jE.jsx)("span", {
              className: "SmallTextBold",
              children: pE.victimName
            })]
          }, pE.id)
        })]
      })
    }

    function Um(EE) {
      let {
        myTeam: mE
      } = EE;
      const {
        t: XE
      } = (0, oE.F)();
      return (0, jE.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, jE.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, jE.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, jE.jsx)(yE.e, {
              itemName: (0, hE.i)(mE),
              amount: 0
            })
          }), XE(`${hE.e}yourBedDestroyed`)]
        }), (0, jE.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: XE(`${hE.e}noMoreRespawns`)
        })]
      })
    }

    function Dm(EE) {
      let {
        hud: mE,
        wire: XE,
        moments: OE,
        matchEvents: pE,
        onToastsUnder: lE
      } = EE;
      const [UE, qE] = (0, uE.useState)(null), [CE, IE] = (0, uE.useState)(null), {
        top: cE
      } = (0, Em.M)(CE, UE), {
        isTouchScreen: LE
      } = (0, dE.m)(["isTouchScreen"]), ME = (0, Xm.q)(mm.o) && LE;
      (0, um.e)(CE, cE), (0, Om.c)(CE, cE, lE);
      const [, , , eE, , AE, PE, oE, JE] = XE, TE = null !== OE.toast && (0, jE.jsx)(Mm, {
        toast: OE.toast
      }, `toast-${OE.toast.id}`), yE = "scheduled" === oE[0] && (0 === PE.length || mE.shrinkAt < mE.scheduleAt[0]);
      return (0, jE.jsxs)("div", {
        ref: qE,
        className: "BedwarsTopHud",
        style: null === cE ? void 0 : {
          top: cE
        },
        children: [(0, jE.jsxs)("div", {
          ref: IE,
          className: "BedwarsTopStatus",
          children: [(0, jE.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, hE.J)(AE, eE).map((EE => (0, jE.jsx)(qm, {
              team: EE,
              mine: EE[0] === eE,
              flashing: OE.flashes.has(EE[0])
            }, EE[0])))
          }), (0, jE.jsxs)("div", {
            className: DE()("BedwarsPhaseRow", {
              Events: pE
            }),
            children: [PE.length > 0 && !yE && (0, jE.jsx)(Cm, {
              phase: PE[0][0],
              endsAt: mE.scheduleAt[0]
            }), "collapsing" === oE[0] && (0, jE.jsx)(cm, {
              endsAt: 0
            }), yE && (0, jE.jsx)(cm, {
              endsAt: mE.shrinkAt
            }), null !== JE && (0, jE.jsx)(Im, {
              matchEvent: JE,
              endsAt: mE.matchEventAt
            })]
          }), ME && (0, jE.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, jE.jsx)(Mm, {
              toast: Lm,
              sizer: !0
            }), TE]
          })]
        }), null !== OE.bedLost && (0, jE.jsx)(Um, {
          myTeam: eE
        }, `bed-${OE.bedLost}`), !ME && TE]
      })
    }

    function qm(EE) {
      let {
        team: mE,
        mine: XE,
        flashing: uE
      } = EE;
      const {
        t: OE
      } = (0, oE.F)(), {
        isTouchScreen: pE
      } = (0, dE.m)(["isTouchScreen"]), [lE, UE, qE, CE, IE] = mE, cE = "gone" !== UE;
      return (0, jE.jsxs)(tE.e, {
        level: 3,
        className: DE()("BedwarsTeamChip", {
          Mine: XE,
          Out: IE,
          NoBed: !cE && !IE,
          Flash: uE
        }),
        style: (0, hE.q)(lE),
        children: [IE && (0, jE.jsx)(eE.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !IE && cE && (0, jE.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, jE.jsx)(yE.e, {
            itemName: (0, hE.i)(lE),
            amount: 0
          })
        }), !IE && !cE && (0, jE.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: qE
        }), !IE && CE > 1 && (0, jE.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: CE
          }, ((EE, mE) => (0, jE.jsx)("i", {
            className: DE()({
              On: mE < qE
            })
          }, mE)))
        }), XE && !pE && (0, jE.jsx)("span", {
          className: "BedwarsYouTag",
          children: OE(`${hE.e}you`)
        })]
      })
    }

    function Cm(EE) {
      let {
        phase: mE,
        endsAt: XE
      } = EE;
      const {
        t: uE
      } = (0, oE.F)(), OE = (0, bE.f)(XE), pE = (0, hE.D)(mE);
      return (0, jE.jsxs)(tE.e, {
        level: 3,
        surface: "hud",
        className: DE()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === mE,
          Pulse: OE <= 10
        }),
        children: [null !== pE && (0, jE.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, jE.jsx)(yE.e, {
            itemName: pE,
            amount: 0
          })
        }), null === pE && (0, jE.jsx)(eE.d, {
          name: (0, hE.B)(mE),
          className: "BedwarsPhaseIcon"
        }), (0, jE.jsx)("span", {
          children: (0, hE.k)(uE, mE)
        }), (0, jE.jsx)("b", {
          children: (0, bE.c)(OE)
        })]
      })
    }

    function Im(EE) {
      let {
        matchEvent: mE,
        endsAt: XE
      } = EE;
      const {
        t: uE
      } = (0, oE.F)(), OE = (0, bE.f)(XE), [pE, lE, , UE, qE] = mE, CE = uE(`${hE.e}matchEvent_${pE}`), IE = "running" === lE;
      return (0, jE.jsxs)(tE.e, {
        level: 3,
        surface: "hud",
        className: DE()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !IE && OE <= 10
        }),
        style: {
          "--event": qE
        },
        children: [(0, jE.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, jE.jsx)(aE.b, {
            icon: UE,
            style: {
              color: qE,
              fontSize: "1em"
            }
          })
        }), !IE && (0, jE.jsx)("span", {
          children: uE(`${hE.e}matchEventIn`, {
            name: CE
          })
        }), IE && (0, jE.jsxs)(jE.Fragment, {
          children: [(0, jE.jsx)("span", {
            className: "BedwarsEventName",
            children: CE
          }), (0, jE.jsx)(eE.d, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, jE.jsx)("span", {
            className: "BedwarsEventSafe",
            children: uE(`${hE.e}bedsSafe`)
          })]
        }), (0, jE.jsx)("b", {
          children: (0, bE.c)(OE)
        })]
      })
    }

    function cm(EE) {
      let {
        endsAt: mE
      } = EE;
      const {
        t: XE
      } = (0, oE.F)(), uE = (0, bE.f)(mE);
      return (0, jE.jsxs)(tE.e, {
        level: 3,
        surface: "hud",
        className: DE()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== mE && uE <= 10
        }),
        children: [(0, jE.jsx)(eE.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, jE.jsx)("span", {
          children: XE(0 === mE ? `${hE.e}arenaCollapsing` : `${hE.e}arenaCollapse`)
        }), 0 !== mE && (0, jE.jsx)("b", {
          children: (0, bE.c)(uE)
        })]
      })
    }
    const Lm = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, hE.i)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Mm(EE) {
      let {
        toast: mE,
        sizer: XE = !1
      } = EE;
      const {
        accent: uE,
        iconItem: OE,
        icon: pE = "arrow-up",
        title: lE,
        sub: UE
      } = mE, qE = "team" in uE ? uE.team : null;
      return (0, jE.jsxs)(tE.e, {
        level: 3,
        surface: "hud",
        className: DE()("BedwarsToast SmallTextBold", "tone" in uE ? uE.tone : "Team", {
          BedwarsToastSizer: XE
        }),
        style: null === qE ? void 0 : (0, hE.q)(qE),
        "aria-hidden": XE || void 0,
        children: [null !== OE && (0, jE.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, jE.jsx)(yE.e, {
            itemName: OE,
            amount: 0
          })
        }), null === OE && (0, jE.jsx)(eE.d, {
          name: pE,
          className: "BedwarsToastIcon"
        }), (0, jE.jsx)("span", {
          className: "BedwarsToastTitle",
          children: lE
        }), "" !== UE && (0, jE.jsx)("span", {
          className: "BedwarsToastSub",
          children: UE
        })]
      })
    }
    var em = XE(1401),
      Am = XE(4247),
      Pm = XE(41932),
      om = XE(64545);
    const Jm = "BedwarsWalletAboveBars";
    let Tm = 1;

    function ym() {
      const EE = (0, Am.l)("currencyAmounts");
      return EE ? (0, jE.jsx)(Pm.g, {
        placement: "statBars",
        children: (0, jE.jsx)(bm, {
          currencies: EE
        })
      }) : null
    }

    function bm(EE) {
      let {
        currencies: mE
      } = EE;
      const [XE, OE] = (0, uE.useState)(null), [pE, lE] = (0, uE.useState)(null), UE = function(EE, mE) {
        const [XE, OE] = (0, uE.useState)(!1);
        return (0, uE.useLayoutEffect)((() => {
          const XE = null === EE || void 0 === EE ? void 0 : EE.closest(".BottomScreenStatBarList");
          if (!EE || !mE || !XE) return;
          const uE = () => {
            const uE = XE.getBoundingClientRect(),
              pE = XE.querySelector(".BottomScreenStatBarWrapper"),
              lE = uE.left + mE.getBoundingClientRect().width,
              UE = pE ? pE.getBoundingClientRect().left - 8 : uE.right;
            OE(UE - lE < EE.scrollWidth)
          };
          uE();
          const pE = new ResizeObserver(uE);
          pE.observe(XE), pE.observe(EE), pE.observe(mE);
          const lE = new MutationObserver(uE);
          return lE.observe(XE, {
            childList: !0
          }), () => {
            pE.disconnect(), lE.disconnect()
          }
        }), [EE, mE]), (0, uE.useEffect)((() => (document.body.classList.toggle(Jm, XE), () => {
          document.body.classList.remove(Jm)
        })), [XE]), XE
      }(XE, pE), CE = function(EE) {
        const mE = (0, ME.j)("inventory", hE.w),
          XE = (0, uE.useRef)(!1);
        null === mE ? XE.current = !1 : !XE.current && (0, hE.z)(EE, mE) && (XE.current = !0);
        const OE = XE.current ? mE : null;
        return (0, uE.useMemo)((() => (0, hE.K)(EE, OE)), [EE, OE])
      }(mE), IE = function(EE) {
        var mE, XE;
        const OE = (0, em.l)((0, cE.j)(), qE.o.SHOP),
          [pE, lE] = (0, uE.useState)([]),
          UE = (0, uE.useRef)({}),
          DE = (0, uE.useRef)({}),
          CE = (0, uE.useRef)(0);
        (0, uE.useEffect)((() => {
          let mE = !1;
          for (const uE of hE.c) {
            const pE = EE[uE],
              lE = UE.current[uE];
            var XE;
            if (UE.current[uE] = pE, void 0 !== lE && pE > lE && !OE) DE.current[uE] = (null !== (XE = DE.current[uE]) && void 0 !== XE ? XE : 0) + pE - lE, mE = !0
          }
          mE && (window.clearTimeout(CE.current), CE.current = window.setTimeout((() => {
            const EE = performance.now(),
              mE = hE.c.flatMap((mE => {
                var XE;
                const uE = null !== (XE = DE.current[mE]) && void 0 !== XE ? XE : 0;
                return uE > 0 ? [{
                  id: Tm++,
                  currency: mE,
                  amount: uE,
                  until: EE + 1200
                }] : []
              }));
            DE.current = {}, lE((XE => [...XE.filter((mE => {
              let {
                until: XE
              } = mE;
              return XE > EE
            })), ...mE]))
          }), 600))
        }), [EE, OE]), (0, uE.useEffect)((() => () => {
          window.clearTimeout(CE.current)
        }), []);
        const IE = performance.now(),
          LE = pE.filter((EE => {
            let {
              until: mE
            } = EE;
            return mE > IE
          }));
        return (0, om.e)(null !== (mE = null === (XE = LE[0]) || void 0 === XE ? void 0 : XE.until) && void 0 !== mE ? mE : 0), LE
      }((0, uE.useMemo)((() => (0, hE.K)(mE, null)), [mE]));
      return (0, jE.jsxs)(jE.Fragment, {
        children: [(0, jE.jsx)("span", {
          ref: lE,
          className: "BedwarsWalletReach"
        }), (0, jE.jsx)("div", {
          ref: OE,
          className: DE()("BedwarsWallet", {
            AboveBars: UE
          }),
          children: hE.c.map((EE => {
            const mE = CE[EE];
            return (0, jE.jsxs)(tE.e, {
              level: 3,
              surface: "hud",
              className: DE()("BedwarsWalletChip", {
                Zero: 0 === mE
              }),
              children: [(0, jE.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, jE.jsx)(yE.e, {
                  itemName: EE,
                  amount: 0
                })
              }), (0, jE.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: mE
              }), IE.filter((mE => mE.currency === EE)).map((EE => (0, jE.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${EE.amount}`
              }, EE.id)))]
            }, EE)
          }))
        })]
      })
    }
    var Hm = XE(42e3),
      hm = XE(64547);
    const jm = {
      shown: null,
      waiting: []
    };

    function zm(EE) {
      if (EE.length <= 4) return EE;
      const mE = EE.reduce(((EE, mE) => mE.at < EE.at ? mE : EE));
      return EE.filter((EE => EE !== mE))
    }
    let Qm = 1;

    function Sm(EE, mE) {
      var XE, OE;
      const {
        t: pE
      } = (0, oE.F)(), lE = (0, TE.l)(), UE = (0, TE.i)(), [DE, qE] = (0, uE.useState)(jm), CE = (0, uE.useRef)(0), IE = (0, uE.useRef)(0);
      (0, uE.useEffect)((() => {
        if (mE) return () => {
          IE.current = performance.now()
        }
      }), [mE]);
      const [, cE] = (0, uE.useReducer)((EE => EE + 1), 0), [LE, eE] = (0, uE.useState)(new Map), [AE, PE] = (0, uE.useState)(null), [JE, yE] = (0, uE.useState)(null), bE = (0, uE.useRef)(null);
      bE.current ??= im(EE.get("hud"));
      const HE = EE => {
        const mE = performance.now();
        qE((XE => function(EE, mE) {
          return {
            ...EE,
            waiting: zm([...EE.waiting, mE])
          }
        }(XE, {
          ...EE,
          id: Qm++,
          at: mE
        })))
      };
      (0, Hm.e)((() => {
        const EE = performance.now(),
          mE = CE.current <= EE;
        CE.current = EE + 4e3, mE && cE()
      }));
      const jE = EE => {
          eE((mE => new Map(mE).set(EE, performance.now() + 1600)))
        },
        QE = (0, uE.useRef)(null);
      (0, ME.e)("localPlayerAliveSet", (mE => {
        var XE;
        if (!mE) return void(QE.current ??= performance.now());
        const uE = EE.get("death"),
          OE = QE.current;
        if (QE.current = null, null === OE || !uE || !(0, hm.b)(uE.at, OE)) return;
        const [, UE, DE, IE, cE, LE, , , ME] = uE.wire;
        if (ME || "match" !== (null === (XE = EE.get("hud").wire) || void 0 === XE ? void 0 : XE[0])) return;
        const eE = "player" === UE && "" !== DE,
          AE = {
            id: Qm++,
            at: performance.now(),
            accent: eE ? {
              team: cE
            } : {
              tone: "Red"
            },
            iconItem: eE && "" !== LE ? LE : null,
            icon: "skull",
            title: eE ? pE("respawnPage:killedBy", {
              name: lE(IE)
            }) : SE(pE, UE),
            sub: eE ? LE : "" === IE ? "" : pE(`${zE}lastHitBy`, {
              name: lE(IE)
            })
          };
        CE.current = 0, qE((EE => function(EE, mE) {
          return {
            shown: {
              toast: mE,
              until: mE.at + 3e3
            },
            waiting: EE.waiting
          }
        }(EE, AE)))
      })), (0, rE.c)(wE("bedDestroyed"), (EE => {
        if (!EE) return;
        const [, mE, XE, , uE, , OE] = EE.wire;
        OE ? PE({
          until: performance.now() + 2500,
          value: EE.seq
        }) : (jE(mE), "phase" !== XE && HE({
          accent: {
            team: mE
          },
          iconItem: (0, hE.i)(mE),
          title: pE(`${hE.e}bedDestroyed`, {
            team: (0, hE.m)(pE, mE)
          }),
          sub: "" === uE ? "" : pE(`${hE.e}byPlayer`, {
            name: lE(uE)
          })
        }))
      })), (0, rE.c)(wE("teamEliminated"), (mE => {
        var XE;
        const uE = null === (XE = EE.get("hud").wire) || void 0 === XE ? void 0 : XE[3];
        if (!mE || mE.wire[1] === uE) return;
        const OE = mE.wire[1];
        jE(OE), HE({
          accent: {
            team: OE
          },
          iconItem: (0, hE.i)(OE),
          title: pE(`${hE.e}teamEliminated`, {
            team: (0, hE.m)(pE, OE)
          }),
          sub: ""
        })
      })), (0, rE.c)(wE("finalKills"), (EE => {
        const mE = EE.at(-1);
        mE && mE.wire[1] === UE && yE({
          until: performance.now() + 1800,
          value: {
            id: mE.seq,
            victimName: lE(mE.wire[5])
          }
        })
      })), (0, rE.c)(wE("upgrade"), (EE => {
        if (!EE) return;
        const [, mE, XE, uE, OE] = EE.wire;
        if (mE === UE) return;
        const DE = (0, hE.s)(pE, uE, OE);
        HE({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === mE ? pE(`${hE.e}upgradeFree`, {
            upgrade: DE
          }) : pE(`${hE.e}upgradeBought`, {
            name: lE(XE),
            upgrade: DE
          }),
          sub: ""
        })
      })), (0, rE.c)(wE("hud"), (EE => {
        var mE;
        const XE = im(EE),
          uE = performance.now();
        if ("match" === (null === (mE = EE.wire) || void 0 === mE ? void 0 : mE[0]))
          for (const [lE, UE] of null !== (OE = bE.current) && void 0 !== OE ? OE : []) {
            var OE;
            !XE.has(lE) && UE <= uE + 2e3 && HE({
              accent: {
                tone: "bedsGone" === lE ? "Red" : "Cyan"
              },
              iconItem: (0, hE.D)(lE),
              title: (0, hE.k)(pE, lE),
              sub: pE(`${hE.e}phaseReached_${lE}`)
            })
          }
        bE.current = XE
      }));
      const iE = performance.now(),
        sE = CE.current > iE,
        RE = sE || mE,
        {
          shown: BE
        } = DE,
        fE = null !== BE && BE.until > iE;
      (0, uE.useEffect)((() => {
        const EE = performance.now();
        qE((XE => function(EE, mE, XE) {
          const {
            shown: uE,
            waiting: OE
          } = EE, pE = null !== uE && uE.until > mE;
          if (XE > mE) return pE ? {
            shown: null,
            waiting: zm([uE.toast, ...OE])
          } : EE;
          if (pE) return EE;
          const lE = OE.filter((EE => {
            let {
              at: uE
            } = EE;
            return mE - Math.max(uE, XE) < 15e3
          }));
          if (0 === lE.length) return null === uE && 0 === OE.length ? EE : jm;
          const [UE, ...DE] = lE;
          return {
            shown: {
              toast: UE,
              until: mE + (DE.length > 0 ? 2e3 : 3e3)
            },
            waiting: DE
          }
        }(XE, EE, mE ? 1 / 0 : Math.max(CE.current, IE.current))))
      }), [DE, fE, sE, mE]);
      const KE = new Map([...LE].filter((EE => {
          let [, mE] = EE;
          return mE > iE
        }))),
        gE = [fE ? BE.until : 0, ...KE.values(), null !== (XE = null === AE || void 0 === AE ? void 0 : AE.until) && void 0 !== XE ? XE : 0, null !== (OE = null === JE || void 0 === JE ? void 0 : JE.until) && void 0 !== OE ? OE : 0, sE && DE.waiting.length > 0 ? CE.current : 0].filter((EE => EE > iE));
      return (0, om.e)(gE.length > 0 ? Math.min(...gE) : 0), {
        toast: fE && !RE ? BE.toast : null,
        flashes: KE,
        bedLost: AE && AE.until > iE ? AE.value : null,
        stamp: JE && JE.until > iE ? JE.value : null
      }
    }

    function im(EE) {
      var mE, XE;
      return new Map((null !== (mE = null === (XE = EE.wire) || void 0 === XE ? void 0 : XE[6]) && void 0 !== mE ? mE : []).map(((mE, XE) => {
        let [uE] = mE;
        return [uE, EE.scheduleAt[XE]]
      })))
    }

    function sm(EE) {
      let {
        store: mE,
        mode: XE
      } = EE;
      const OE = (0, HE.f)(mE, "hud"),
        pE = (0, TE.k)(),
        [lE, UE] = (0, uE.useState)(!1),
        DE = Sm(mE, lE),
        {
          t: qE
        } = (0, oE.F)();
      ! function(EE, mE) {
        (0, uE.useEffect)((() => (0, ZE.v)({
          mark: (XE, uE) => function(EE, mE, XE, uE) {
            const OE = null === mE.victim.id ? (0, hE.F)(mE.withItem) : null;
            if (null !== OE) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: uE(`${hE.e}bedRow`, {
                team: (0, hE.m)(uE, OE)
              })
            };
            const pE = mE.killer.id !== mE.victim.id && EE.get("leaderboard").some((EE => {
              let [XE] = EE;
              return XE === mE.killer.id
            }));
            return EE.get("finalKills").some((EE => {
              let {
                at: uE,
                wire: OE
              } = EE;
              return OE[4] === mE.victim.id && (!pE || OE[1] === mE.killer.id) && Math.abs(uE - XE) < 1e3
            })) ? {
              tag: uE(`${hE.e}finalTag`),
              className: null,
              victimName: null
            } : null
          }(EE, XE, uE, mE)
        })), [EE, mE]), (0, rE.c)(wE("finalKills"), ZE.n)
      }(mE, qE);
      const CE = OE.wire;
      if (!CE || "match" !== CE[0] || pE) return null;
      const IE = CE[4];
      return (0, jE.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, jE.jsx)(Dm, {
          hud: OE,
          wire: CE,
          moments: DE,
          matchEvents: XE.matchEvents,
          onToastsUnder: UE
        }), !IE && (0, jE.jsxs)(jE.Fragment, {
          children: [XE.wallet && (0, jE.jsx)(ym, {}), (0, jE.jsx)(lm, {
            moments: DE
          })]
        })]
      })
    }
    var Rm = XE(64552),
      Bm = XE(39076),
      fm = XE(64561);

    function Km(EE) {
      var mE;
      let {
        store: XE,
        state: uE,
        noTierLossKey: OE
      } = EE;
      const {
        t: pE
      } = (0, oE.F)(), lE = (0, TE.l)(), UE = (0, hm.f)((0, HE.f)(XE, "death"), uE.alive), qE = (0, HE.f)(XE, "hud").wire, CE = sE(XE);
      (0, Bm.c)(uE.showing);
      const [, IE = "other", cE = "", LE = "", ME = "", eE = "", AE = []] = null !== UE && void 0 !== UE ? UE : [], PE = "player" === IE && "" !== cE, JE = null === qE || void 0 === qE || null === (mE = qE[5].find((EE => {
        let [mE] = EE;
        return mE === qE[3]
      }))) || void 0 === mE ? void 0 : mE[1], bE = PE && (0, jE.jsxs)(jE.Fragment, {
        children: [eE && (0, jE.jsxs)(jE.Fragment, {
          children: [(0, jE.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, jE.jsx)(yE.e, {
              itemName: eE,
              amount: 0
            })
          }), (0, jE.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: eE
          }), (0, jE.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, jE.jsx)(BE, {
          team: ME
        }), (0, jE.jsx)("span", {
          children: (0, hE.m)(pE, ME)
        })]
      }), QE = !PE && "" !== LE && pE(`${zE}lastHitBy`, {
        name: lE(LE)
      });
      return (0, jE.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: PE ? (0, hE.q)(ME) : void 0,
        children: [CE && (0, jE.jsx)(tE.e, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, jE.jsx)(RE, {
            result: CE
          })
        }), (0, jE.jsx)(fm.b, {
          killerId: PE ? cE : null,
          eyebrow: PE && pE(`${zE}killedBy`),
          title: PE ? lE(LE) : SE(pE, IE),
          detail: bE || QE,
          state: uE
        }), (0, jE.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [qE && JE && (0, jE.jsxs)(tE.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: DE()("BedwarsDeathChip SmallTextBold", "gone" === JE ? "Bad" : "Good"),
            children: [(0, jE.jsx)(BE, {
              team: qE[3],
              gone: "gone" === JE
            }), pE("gone" === JE ? `${zE}bedGoneLastLife` : `${zE}bedSafe`)]
          }), UE && AE.map((EE => (0, jE.jsx)(gm, {
            loss: EE
          }, EE[0]))), UE && 0 === AE.length && (0, jE.jsx)(tE.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: pE(`${zE}${OE}`)
          })]
        }), (0, jE.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: uE.status
        })]
      })
    }

    function gm(EE) {
      let {
        loss: [mE, XE, uE]
      } = EE;
      const {
        t: OE
      } = (0, oE.F)();
      return (0, jE.jsxs)(tE.e, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== uE && (0, jE.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, jE.jsx)(yE.e, {
            itemName: `${uE} ${mE}`,
            amount: 0
          })
        }), OE(`${zE}tool_${mE}`), ": ", (0, jE.jsx)("s", {
          children: XE
        }), "" !== uE && ` \u2192 ${uE}`]
      })
    }

    function Wm(EE) {
      var mE;
      let {
        store: XE,
        actions: OE,
        showing: pE
      } = EE;
      const {
        t: lE
      } = (0, oE.F)(), UE = (0, HE.f)(XE, "hud").wire, DE = (0, HE.f)(XE, "eliminations"), qE = (0, HE.f)(XE, "leaderboard"), CE = sE(XE), IE = (0, TE.i)(), [cE, LE] = (0, uE.useState)(null);
      (0, uE.useLayoutEffect)((() => {
        const EE = null === cE || void 0 === cE ? void 0 : cE.parentElement;
        if (!cE || !EE) return;
        const mE = () => {
          EE.style.setProperty("--bwCardWidth", `${cE.offsetWidth+1}px`);
          const mE = [...EE.querySelectorAll(".RespawnActionLabel")].some((EE => EE.offsetHeight > 1.6 * parseFloat(getComputedStyle(EE).fontSize)));
          EE.classList.toggle("BedwarsEliminatedWrapped", mE)
        };
        mE();
        const XE = new ResizeObserver(mE);
        XE.observe(cE), XE.observe(EE);
        const uE = EE.querySelector(".BedwarsEliminatedActions");
        return uE && XE.observe(uE), () => {
          XE.disconnect()
        }
      }), [cE]);
      const ME = null !== UE && (null !== CE || "match" === UE[0] && UE[4]) && "" !== UE[3];
      if ((0, Bm.c)(pE && ME), !UE || !ME) return (0, jE.jsx)(jE.Fragment, {
        children: OE
      });
      const AE = UE[3],
        PE = null === (mE = DE.find((EE => EE.wire[1] === AE))) || void 0 === mE ? void 0 : mE.wire,
        JE = qE.find((EE => EE[0] === IE));
      return (0, jE.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, jE.jsxs)(tE.e, {
          level: 3,
          surface: "panel",
          ref: LE,
          className: "BedwarsEliminatedCard",
          children: [CE && (0, jE.jsx)(RE, {
            result: CE
          }), !CE && (0, jE.jsxs)(jE.Fragment, {
            children: [(0, jE.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, jE.jsx)(eE.d, {
                name: "skull"
              }), lE(`${zE}eliminated`)]
            }), (0, jE.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [PE && (0, jE.jsxs)(jE.Fragment, {
                children: ["#", PE[2], " ", (0, jE.jsx)("span", {
                  children: lE(`${zE}ofTeams`, {
                    teams: String(PE[3])
                  })
                })]
              }), !PE && (0, jE.jsx)("span", {
                children: lE(`${zE}teamPlaysOn`)
              })]
            })]
          }), JE && (0, jE.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, jE.jsx)(TE.h, {
              surface: "card",
              value: String(JE[4]),
              label: lE(`${zE}finalKills`)
            }), (0, jE.jsx)(TE.h, {
              surface: "card",
              value: String(JE[5]),
              label: lE(`${zE}bedsBroken`)
            }), (0, jE.jsx)(TE.h, {
              surface: "card",
              value: String(JE[3]),
              label: lE(`${zE}kills`)
            })]
          })]
        }), (0, jE.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: OE
        })]
      })
    }
    var xm = XE(2992),
      Nm = XE(39021),
      Fm = XE(6672),
      wm = XE(41935),
      Gm = XE(38813),
      nm = XE(7006),
      Vm = XE(64569);

    function Ym(EE) {
      var mE;
      let {
        store: XE
      } = EE;
      const OE = (0, HE.f)(XE, "roundEnd"),
        [pE, , , lE = ""] = null !== (mE = (0, HE.f)(XE, "hud").wire) && void 0 !== mE ? mE : [],
        UE = (0, ME.k)("localPlayerAlive"),
        DE = (0, bE.f)(OE.lobbyAt),
        qE = (0, TE.k)(),
        [CE, IE] = (0, uE.useState)(0),
        {
          isUiHidden: cE
        } = (0, dE.m)(["isUiHidden"]),
        LE = !1 === (0, Fm.m)(),
        eE = "roundEnd" === OE.wire[0] && "ended" === pE && UE && DE > 0 && !qE && CE !== OE.lobbyAt && !cE && LE;
      return (0, Bm.m)(eE), (0, jE.jsx)(Gm.c, {
        showing: eE,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === OE.wire[0] && (0, jE.jsx)(km, {
          wire: OE.wire,
          myTeam: lE,
          secondsLeft: DE,
          close: () => {
            IE(OE.lobbyAt)
          }
        })
      })
    }

    function km(EE) {
      let {
        wire: mE,
        myTeam: XE,
        secondsLeft: OE,
        close: pE
      } = EE;
      const {
        t: lE
      } = (0, oE.F)(), UE = (0, wm.d)(), qE = (0, Nm.j)(), [CE] = (0, uE.useState)((() => performance.now())), IE = (0, Bm.h)(CE), [, cE, , LE, ME, AE, JE, yE, bE, HE] = mE;
      return (0, jE.jsx)(nm.b, {
        close: pE,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, jE.jsxs)("section", {
          className: DE()("BedwarsResults", "win" === cE ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, jE.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, jE.jsx)(TE.f, {
              children: iE(lE, mE)
            }), "spectated" !== cE && "" !== LE && (0, jE.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, hE.q)(LE),
              children: lE(`${zE}teamWins`, {
                team: (0, hE.m)(lE, LE)
              })
            })]
          }), (0, jE.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [AE && (0, jE.jsx)(rm, {
              mvp: AE
            }), "spectated" !== cE && (0, jE.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, jE.jsx)(TE.h, {
                surface: "hud",
                value: String(yE),
                label: lE(`${zE}finalKills`)
              }), (0, jE.jsx)(TE.h, {
                surface: "hud",
                value: String(bE),
                label: lE(`${zE}bedsBroken`)
              }), (0, jE.jsx)(TE.h, {
                surface: "hud",
                value: String(JE),
                label: lE(`${zE}kills`)
              })]
            }), ME.length > 0 && (0, jE.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: ME.map((EE => (0, jE.jsx)(Zm, {
                entry: EE,
                mine: EE[0] === XE && "spectated" !== cE
              }, EE[0])))
            })]
          }), (0, jE.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, jE.jsxs)(PE.P, {
              onClick: xm.d,
              disabled: !IE,
              touchPressOn: "pointerup",
              children: [(0, jE.jsx)(eE.d, {
                name: "door-open"
              }), " ", lE(`${zE}leave`)]
            }), (0, jE.jsx)(PE.f, {
              onClick: pE,
              disabled: !IE,
              touchPressOn: "pointerup",
              children: lE("sessionBasedGame:stayInLobby")
            }), (0, jE.jsxs)(PE.o, {
              className: "BedwarsResultsPlayAgain",
              onClick: UE,
              disabled: !IE,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, jE.jsx)(Vm.d, {
                secondsLeft: OE,
                totalSeconds: Math.round(HE / 1e3),
                done: !1
              }), lE("respawnPage:playAgain")]
            })]
          }), null !== qE && (0, jE.jsx)(Nm.g, {
            offer: qE
          })]
        })
      })
    }

    function rm(EE) {
      let {
        mvp: [mE, XE, uE, , , OE, pE]
      } = EE;
      const {
        t: lE
      } = (0, oE.F)(), UE = (0, TE.l)();
      return (0, jE.jsxs)(tE.e, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, hE.q)(uE),
        children: [(0, jE.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, jE.jsx)(eE.d, {
            name: "crown"
          })
        }), (0, jE.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, jE.jsx)(TE.e, {
            playerId: mE
          })
        }), (0, jE.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: lE(`${zE}mvp`)
        }), (0, jE.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: UE(XE)
        }), (0, jE.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: lE(`${zE}mvpStats`, {
            finalKills: String(OE),
            beds: String(pE)
          })
        })]
      })
    }

    function Zm(EE) {
      let {
        entry: [mE, XE],
        mine: uE
      } = EE;
      const {
        t: OE
      } = (0, oE.F)();
      return (0, jE.jsxs)("li", {
        className: DE()("BedwarsResultsPlace SmallTextBold", {
          Mine: uE
        }),
        style: (0, hE.q)(mE),
        children: [(0, jE.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", XE]
        }), (0, jE.jsx)(BE, {
          team: mE
        }), (0, jE.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, hE.m)(OE, mE)
        })]
      })
    }

    function dm(EE) {
      var mE, XE;
      let {
        store: OE,
        mode: lE
      } = EE;
      const UE = "lobby" !== (null !== (mE = null === (XE = (0, HE.f)(OE, "hud").wire) || void 0 === XE ? void 0 : XE[0]) && void 0 !== mE ? mE : "lobby");
      return (0, Rm.d)(UE), (0, uE.useEffect)((() => {
        const EE = (0, pE.M)((EE => (0, jE.jsx)(Km, {
            store: OE,
            state: EE,
            noTierLossKey: lE.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          mE = (0, pE.G)(((EE, mE) => (0, jE.jsx)(Wm, {
            store: OE,
            actions: EE,
            showing: mE
          })));
        return () => {
          EE(), mE()
        }
      }), [OE, lE.noTierLossKey]), (0, jE.jsx)(Ym, {
        store: OE
      })
    }

    function am(EE) {
      return (0, jE.jsxs)(jE.Fragment, {
        children: [(0, jE.jsx)(sm, {
          ...EE
        }), (0, jE.jsx)(dm, {
          ...EE
        }), (0, jE.jsx)(YE, {
          ...EE
        })]
      })
    }
    const tm = "BedwarsUi";
    class EX {
      constructor(EE) {
        this.mode = EE, this.store = new GE, this.votes = null, this.unregisterUi = null
      }
      open(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(tm);
        const XE = (0, lE.f)(EE);
        this.votes = XE, this.unregisterUi = (0, pE.P)((0, uE.createElement)(uE.Fragment, null, (0, uE.createElement)(am, {
          store: this.store,
          votes: XE,
          mode: this.mode
        }), mE), {
          content: (0, uE.createElement)(fE, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var EE, mE;
        document.body.classList.remove(tm), null === (EE = this.unregisterUi) || void 0 === EE || EE.call(this), this.unregisterUi = null, null === (mE = this.votes) || void 0 === mE || mE.dispose(), this.votes = null
      }
      RI(EE, mE) {
        if (this.store.RI(EE, mE) && EE === OE) {
          var XE;
          const EE = this.store.get("lobby").wire;
          null === (XE = this.votes) || void 0 === XE || XE.onCards("lobby" === EE[0] ? EE[7] : [])
        }
      }
    }
  },
  38868: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => LE,
      D: () => cE,
      F: () => DE,
      J: () => CE,
      K: () => oE,
      c: () => pE,
      e: () => OE,
      i: () => UE,
      k: () => IE,
      m: () => qE,
      q: () => lE,
      s: () => eE,
      w: () => AE,
      z: () => JE
    });
    var uE = XE(460);
    const OE = "bedwarsHud:",
      pE = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function lE(EE) {
      if ("" !== EE) return {
        "--team": (0, uE.D)(EE),
        "--teamText": (0, uE.G)(EE)
      }
    }

    function UE(EE) {
      return `${(0,uE.C)(EE)} Bed`
    }

    function DE(EE) {
      const mE = /^_?(\w+) Bed$/.exec(EE);
      return mE ? (0, uE.u)(mE[1]) : null
    }

    function qE(EE, mE) {
      return EE(`${OE}team_${mE}`)
    }

    function CE(EE, mE) {
      return [...EE.filter((EE => {
        let [XE] = EE;
        return XE === mE
      })), ...EE.filter((EE => {
        let [XE] = EE;
        return XE !== mE
      }))]
    }

    function IE(EE, mE) {
      return EE(`${OE}phase_${mE}`)
    }

    function cE(EE) {
      switch (EE) {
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

    function LE(EE) {
      return "slowerRespawns" === EE ? "hourglass" : "shield-halved"
    }
    const ME = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function eE(EE, mE, XE) {
      return ME.has(mE) ? EE(`${OE}upgrade_${mE}`, {
        level: (0, uE.v)(XE)
      }) : EE("alarm" === mE && XE >= 2 ? `${OE}upgrade_recallAlarm` : `${OE}upgrade_${mE}`)
    }

    function AE(EE) {
      return EE.chest ? null : pE.map((mE => {
        let XE = 0;
        for (const OE of EE.player) {
          var uE;
          if ((null === OE || void 0 === OE ? void 0 : OE.name) === mE) XE += null !== (uE = OE.amount) && void 0 !== uE ? uE : 1
        }
        return XE
      })).join(",")
    }

    function PE(EE) {
      return EE.split(",").map(Number)
    }

    function oE(EE, mE) {
      const XE = null === mE ? void 0 : PE(mE);
      return Object.fromEntries(pE.map(((mE, uE) => {
        var OE;
        const pE = EE[mE],
          lE = null !== (OE = null === pE || void 0 === pE ? void 0 : pE.amount) && void 0 !== OE ? OE : 0,
          UE = null === pE || void 0 === pE ? void 0 : pE.inventoryAmount;
        return [mE, XE && void 0 !== UE ? Math.max(0, lE + XE[uE] - UE) : lE]
      })))
    }

    function JE(EE, mE) {
      const XE = PE(mE);
      return pE.every(((mE, uE) => {
        var OE;
        return (null === (OE = EE[mE]) || void 0 === OE ? void 0 : OE.inventoryAmount) === XE[uE]
      }))
    }
  },
  64459: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE
    });
    var uE = XE(460),
      OE = XE(42247);
    const pE = ["Leaf Bed", "_Leaf Bed Head", ...uE.oc.flatMap((EE => [`${EE} Bed`, `_${EE} Bed Head`, `${EE} Strongbed`, `_${EE} Strongbed Head`]))];

    function lE() {
      let EE;
      return {
        onCreate(mE) {
          EE = mE
        },
        altVetoBlocks: pE,
        onPlayerAttemptAltAction(mE, XE, uE, pE, lE, UE) {
          var DE, qE;
          if ((0, OE.d)(EE.getMetaInfo(lE).rootName) && (!EE.isEntityInteractable(UE) && (function(EE) {
              return "CubeBlock" === EE || "SlabBlock" === EE || "StairsBlock" === EE
            }(qE = null === (DE = EE.GV(mE)) || void 0 === DE ? void 0 : DE.typeObj.type) || "TwoDBlock" === qE))) return "preventAction"
        }
      }
    }
  },
  42247: (EE, mE, XE) => {
    function uE(EE) {
      return EE.includes("Leaf Bed")
    }

    function OE(EE) {
      return / Bed(?: Head)?(?:\||$)/.test(EE) && !uE(EE)
    }

    function pE(EE) {
      return EE.includes(" Strongbed")
    }

    function lE(EE) {
      return uE(EE) || OE(EE) || pE(EE)
    }
    XE.d(mE, {
      d: () => lE,
      e: () => uE,
      g: () => pE,
      j: () => OE
    })
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);