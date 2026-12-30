export const id = 234;
export const ids = [234];
export const modules = {
  40282: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => MD,
      e: () => PD,
      f: () => AD
    });
    var cD = aD(70),
      mD = aD(442),
      kD = aD(4967),
      TD = aD(1583),
      vD = aD(2012),
      nD = aD(1911),
      sD = aD(1522),
      ID = aD(25),
      uD = aD(1415),
      yD = aD(40291),
      SD = aD(10897),
      CD = aD(40297);
    const FD = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function jD(DD, ED) {
      const aD = 0 === DD.kills ? null : ED(1 === DD.kills && DD.finalKill ? "postMatch:potgFinalKill" : FD[Math.min(DD.kills, FD.length - 1)]);
      if (0 === DD.beds) return null !== aD && void 0 !== aD ? aD : "";
      if (null === aD) return 1 === DD.beds ? ED("postMatch:potgBedBreak") : ED("postMatch:potgBedBreaks", {
        count: String(DD.beds)
      });
      const cD = 1 === DD.beds ? ED("postMatch:potgBedBreakJoined") : ED("postMatch:potgBedBreaks", {
        count: String(DD.beds)
      });
      return ED("postMatch:potgKillsAndBeds", {
        kills: aD,
        beds: cD
      })
    }
    var VD = aD(40306),
      eD = aD(1435);
    let bD = null;
    const WD = new Set;

    function wD() {
      const DD = AD(),
        ED = function() {
          const [DD, ED] = (0, cD.useState)(bD);
          return (0, cD.useEffect)((() => {
            const DD = () => {
              ED(bD)
            };
            return WD.add(DD), DD(), () => {
              WD.delete(DD)
            }
          }), []), DD
        }(),
        aD = (0, VD.e)(),
        mD = (0, yD.i)(),
        {
          isUiHidden: kD
        } = (0, ID.n)(["isUiHidden"]);
      return null === DD || ED === DD.key || aD || mD || kD ? null : DD
    }

    function MD() {
      const DD = wD(),
        ED = function() {
          const {
            isTouchScreen: DD,
            menuStack: ED
          } = (0, ID.n)(["isTouchScreen", "menuStack"]);
          return !DD && (0, uD.d)(ED) && !(0, uD.g)(ED, mD.p.SHOP) && !(0, uD.g)(ED, mD.p.WORLD_CODE)
        }(),
        {
          crosshairGameView: aD
        } = (0, ID.n)(["crosshairGameView"]);
      return null === DD || !ED || aD ? null : (0, eD.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, eD.jsx)(PD, {
          offer: DD,
          close: () => {
            ! function(DD) {
              bD = DD;
              for (const ED of WD) ED()
            }(DD.key)
          }
        })
      })
    }

    function AD() {
      const DD = (0, kD.l)("matchReplay");
      return null !== DD && (0, SD.k)(DD.key) ? null : DD
    }

    function PD(DD) {
      let {
        offer: ED,
        close: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return (0, eD.jsxs)(TD.c, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== ED.play && (0, eD.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, eD.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: cD("postMatch:playOfTheGame", {
              name: ED.play.name
            })
          }), (0, eD.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: jD(ED.play, cD)
          })]
        }), (0, eD.jsxs)(vD.i, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var DD, aD;
            (0, SD.o)(ED.key, null !== (DD = null === (aD = ED.play) || void 0 === aD ? void 0 : aD.playerEntityId) && void 0 !== DD ? DD : null).catch(CD.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, eD.jsx)(nD.e, {
            name: "play"
          }), " ", null !== ED.play ? cD("postMatch:watch") : cD("postMatch:watchMatch")]
        }), void 0 !== aD && (0, eD.jsx)(vD.l, {
          className: "MatchReplayCardClose",
          onClick: aD,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  40306: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => jD,
      d: () => VD,
      e: () => nD,
      g: () => ID,
      k: () => yD,
      o: () => FD
    });
    var cD = aD(70),
      mD = aD(1647),
      kD = aD(25);
    let TD = !1;
    const vD = new mD.b;

    function nD() {
      const [DD, ED] = (0, cD.useState)(TD);
      return (0, cD.useEffect)((() => (ED(TD), vD.add(ED))), []), DD
    }
    const sD = 800;

    function ID(DD) {
      return bD(DD + sD)
    }
    const uD = 600;

    function yD(DD) {
      return bD(DD + uD)
    }
    let SD = 0,
      CD = 0;

    function FD(DD) {
      (0, cD.useEffect)((() => {
        if (DD) return eD(SD + 1, CD), () => {
          eD(SD - 1, CD)
        }
      }), [DD])
    }

    function jD(DD) {
      (0, cD.useEffect)((() => {
        if (DD) return kD.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          kD.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [DD])
    }

    function VD(DD) {
      (0, cD.useEffect)((() => {
        if (DD) return eD(SD, CD + 1), () => {
          eD(SD, CD - 1)
        }
      }), [DD])
    }

    function eD(DD, ED) {
      SD = DD, CD = ED, kD.d.set({
        isUiHiddenByPostMatch: DD > 0
      });
      const aD = DD + ED > 0;
      aD !== TD && (TD = aD, vD.forEach((DD => {
        DD(aD)
      })))
    }

    function bD(DD) {
      const [ED, aD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        const ED = DD - performance.now();
        if (ED <= 0) return void aD(DD);
        const cD = window.setTimeout((() => {
          aD(DD)
        }), ED);
        return () => {
          window.clearTimeout(cD)
        }
      }), [DD]), ED === DD || performance.now() >= DD
    }
  },
  40297: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      g: () => vD,
      h: () => TD
    });
    var cD = aD(1870),
      mD = aD(10903);
    const kD = "Failed to load recording";

    function TD(DD, ED, aD) {
      var kD;
      console.error(ED), cD.NotificationProvider.showAlertPopup({
        title: DD,
        subtitle: null !== (kD = (0, mD.j)(ED)) && void 0 !== kD ? kD : aD,
        confirmText: "OK"
      })
    }

    function vD(DD) {
      TD(kD, DD, mD.b.cantOpen.text)
    }
  },
  40291: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => TD
    });
    var cD = aD(2820),
      mD = aD(7321),
      kD = aD(7316);

    function TD() {
      const DD = (0, kD.q)(),
        ED = (0, cD.h)("replay", (DD => null !== DD));
      return DD || ED
    }

    function vD() {
      const DD = TD(),
        ED = (0, mD.i)(kD.i),
        aD = (0, cD.h)("connectedGame", (DD => DD.replay));
      return DD || ED || aD
    }
  },
  43168: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(70),
      mD = aD(13624),
      kD = aD(2820);

    function TD(DD) {
      (0, kD.e)("shotDamageToShow", DD);
      const ED = (0, cD.useRef)(DD);
      (0, cD.useLayoutEffect)((() => {
        ED.current = DD
      })), (0, cD.useEffect)((() => (0, mD.k)((() => {
        ED.current()
      }))), [])
    }
  },
  43131: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD
    });
    var cD = aD(120),
      mD = aD(25),
      kD = aD(2820),
      TD = aD(1803),
      vD = aD(2079);

    function nD() {
      const DD = (0, vD.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: ED,
          review: aD
        } = (0, kD.j)("connectedGame");
      return () => {
        aD ? (0, vD.navigateToHomePage)() : (0, TD.eb)((() => {
          (0, mD.j)("inGameReplay"), DD((0, cD.e)(ED))
        }), "video_start")
      }
    }
  },
  13779: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD
    });
    var cD = aD(25),
      mD = aD(3178),
      kD = aD(1870),
      TD = aD(1934);
    const vD = async () => {
      if ((0, TD.j)()) {
        if (!0 !== await kD.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== cD.d.get("gameState")) return
      }(0, mD.d)()
    }
  },
  66277: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => Ea
    });
    var cD = aD(70);
    const mD = "bedwarsLobby";
    var kD = aD(4997),
      TD = aD(66284),
      vD = aD(1399),
      nD = aD.n(vD),
      sD = aD(442),
      ID = aD(715),
      uD = aD(409),
      yD = aD(1407),
      SD = aD(13779),
      CD = aD(2820),
      FD = aD(1911),
      jD = aD(2729),
      VD = aD(2012),
      eD = aD(1522),
      bD = aD(66290),
      WD = aD(66295),
      wD = aD(2915),
      MD = aD(43139),
      AD = aD(66297),
      PD = aD(40128),
      ND = aD(1435);
    const GD = "bedwarsOverlays:",
      tD = {
        void: `${GD}diedVoid`,
        fall: `${GD}diedFall`,
        mob: `${GD}diedMob`,
        other: "respawnPage:youDied"
      };

    function KD(DD, ED) {
      return DD(tD["player" === ED ? "other" : ED])
    }

    function HD(DD, ED) {
      const [, aD, cD, mD, kD] = ED;
      return "spectated" === aD ? "" === mD ? DD(`${GD}matchOver`) : DD(`${GD}teamWins`, {
        team: (0, PD.q)(DD, mD)
      }) : "win" === aD ? DD(`${GD}victory`) : 0 === cD || kD.length <= 2 ? DD(`${GD}defeat`) : DD(`${GD}placeTitle`, {
        place: String(cD)
      })
    }

    function QD(DD) {
      var ED;
      const aD = null === (ED = (0, AD.f)(DD, "hud").wire) || void 0 === ED ? void 0 : ED[0],
        {
          wire: cD,
          lobbyAt: mD
        } = (0, AD.f)(DD, "roundEnd"),
        kD = (0, MD.i)(mD) > 0;
      return "ended" === aD && "roundEnd" === cD[0] && "spectated" !== cD[1] && kD ? cD : null
    }

    function rD(DD) {
      let {
        result: ED
      } = DD;
      const {
        t: aD
      } = (0, eD.H)(), cD = ED[3];
      return (0, ND.jsxs)("div", {
        className: nD()("BedwarsResultHeading", {
          Won: "win" === ED[1]
        }),
        children: [(0, ND.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: HD(aD, ED)
        }), "" !== cD && (0, ND.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, PD.s)(cD),
          children: aD(`${GD}teamWins`, {
            team: (0, PD.q)(aD, cD)
          })
        })]
      })
    }

    function qD(DD) {
      let {
        team: ED,
        gone: aD = !1
      } = DD;
      return (0, ND.jsx)("span", {
        className: nD()("BedwarsBedIcon", {
          Gone: aD
        }),
        children: (0, ND.jsx)(wD.e, {
          itemName: (0, PD.k)(ED),
          amount: 0
        })
      })
    }

    function BD(DD) {
      var ED;
      let {
        store: aD,
        titleKey: cD
      } = DD;
      const {
        t: mD
      } = (0, eD.H)(), TD = (0, AD.f)(aD, "leaderboard"), vD = (0, AD.f)(aD, "spectators"), ID = (0, WD.o)(), [, uD = "", CD = "", jD = "", , wD = []] = null !== (ED = (0, AD.f)(aD, "hud").wire) && void 0 !== ED ? ED : [], MD = wD.filter((DD => DD[3] > 0)), tD = (0, PD.K)(MD, jD);
      return (0, ND.jsx)(bD.g, {
        titleId: "bedwarsBoardTitle",
        title: mD(`${GD}${cD}`),
        className: nD()("BedwarsBoard", {
          BedwarsBoardCols3: RD(wD.length)
        }),
        leading: (0, ND.jsxs)(VD.R, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, SD.b)()
          },
          children: [(0, ND.jsx)(FD.e, {
            name: "arrow-left"
          }), " ", mD(`${GD}leave`)]
        }),
        meta: (0, ND.jsxs)(ND.Fragment, {
          children: [uD && (0, ND.jsx)("span", {
            children: uD
          }), CD && (0, ND.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: CD
          })]
        }),
        footer: (0, ND.jsxs)(ND.Fragment, {
          children: [(0, ND.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: vD.length > 0 && (0, ND.jsxs)(ND.Fragment, {
              children: [(0, ND.jsx)(FD.e, {
                name: "eye"
              }), " ", mD(`${GD}watching`, {
                count: vD.length
              }), " ", (0, ND.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: vD.map(ID).join(", ")
              })]
            })
          }), (0, ND.jsx)(VD.h, {
            onClick: () => {
              (0, kD.n)(), yD.f.openPage(sD.p.LOBBY_LEADERBOARD)
            },
            children: mD(`${GD}lobbyAndPlayers`)
          })]
        }),
        children: tD.map((DD => (0, ND.jsx)(JD, {
          team: DD,
          mine: DD[0] === jD,
          rows: TD.filter((ED => ED[2] === DD[0]))
        }, DD[0])))
      })
    }

    function JD(DD) {
      let {
        team: [ED, aD, cD, , mD],
        mine: kD,
        rows: TD
      } = DD;
      const {
        t: vD
      } = (0, eD.H)(), sD = (0, WD.o)(), ID = (0, WD.l)(), uD = (0, CD.j)("lobbyLeaderboardRows"), yD = (0, CD.j)("players"), SD = [{
        key: "name",
        header: (0, ND.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, ND.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, ND.jsx)(qD, {
              team: ED,
              gone: "gone" === aD
            }), (0, PD.q)(vD, ED), kD && (0, ND.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", vD(`${GD}you`)]
            })]
          }), (0, ND.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== aD && (0, ND.jsxs)(ND.Fragment, {
              children: [(0, ND.jsx)(FD.e, {
                name: "check"
              }), " ", vD(`${GD}bed`)]
            }), "gone" === aD && !mD && vD(`${GD}alive`, {
              players: String(cD)
            }), "gone" === aD && mD && vD(`${GD}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, ND.jsx)("abbr", {
          title: vD(`${GD}kills`),
          children: vD(`${GD}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, ND.jsx)("abbr", {
          title: vD(`${GD}finalKills`),
          children: vD(`${GD}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, ND.jsx)("abbr", {
          title: vD(`${GD}bedsBroken`),
          children: vD(`${GD}bedsShort`)
        })
      }];
      return (0, ND.jsx)(bD.f, {
        card: !0,
        className: nD()("BedwarsBoardCard", {
          Mine: kD
        }),
        columns: SD,
        teamStyle: (0, PD.s)(ED),
        rows: TD,
        getRowKey: DD => DD[0],
        renderRow: DD => {
          let [ED, aD, , cD, mD, kD, TD] = DD;
          return (0, ND.jsx)(bD.d, {
            playerId: ED,
            name: XD(yD.byId[ED], sD(aD)),
            mine: ED === ID,
            dead: "alive" !== TD,
            note: oD(uD[ED]),
            values: [cD, mD, kD]
          })
        }
      })
    }

    function RD(DD) {
      return 3 === DD || 5 === DD || 6 === DD
    }

    function XD(DD, ED) {
      var aD;
      if ((null === DD || void 0 === DD ? void 0 : DD.name) !== ED) return ED;
      const cD = null === (aD = DD.cosmetics) || void 0 === aD ? void 0 : aD.nameColour;
      return (0, ND.jsx)(jD.c, {
        text: (0, ID.p)(DD.ranks, ED, cD === uD.d ? void 0 : cD)
      })
    }

    function oD(DD) {
      var ED, aD;
      const cD = null === DD || void 0 === DD || null === (ED = DD.values) || void 0 === ED ? void 0 : ED.rank,
        mD = null === DD || void 0 === DD || null === (aD = DD.values) || void 0 === aD ? void 0 : aD.mmrDisplay;
      return void 0 === cD || void 0 === mD ? null : (0, ND.jsxs)(ND.Fragment, {
        children: [(0, ND.jsx)(jD.c, {
          text: cD
        }), " \xb7 ", (0, ND.jsx)(jD.c, {
          text: mD
        })]
      })
    }
    var LD = aD(66301);
    const xD = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function iD(DD) {
      return `bedwars:${DD}`
    }
    class zD extends AD.e {
      constructor() {
        super(iD, {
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
      Wy(DD, ED) {
        switch (DD) {
          case "bedwarsHud":
            return this.receiveHud(ED), !0;
          case mD: {
            const DD = ED;
            return this.set("lobby", {
              wire: DD,
              startsAt: "lobby" === DD[0] ? (0, LD.b)(DD[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const DD = ED;
            return this.set("roundEnd", {
              wire: DD,
              lobbyAt: "roundEnd" === DD[0] ? performance.now() + DD[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [DD, aD] = ED;
            return this.set("leaderboard", DD), this.set("spectators", aD), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(ED), !0;
          default:
            return !1
        }
      }
      receiveHud(DD) {
        var ED, aD;
        const cD = this.get("hud"),
          mD = (null === (ED = cD.wire) || void 0 === ED ? void 0 : ED[0]) === DD[0];
        if (cD.wire && !mD && "lobby" === DD[0]) {
          for (const DD of xD) this.set(DD, null);
          this.set("eliminations", [])
        }
        const kD = new Map(mD && cD.wire ? cD.wire[6].map(((DD, ED) => {
            let [aD] = DD;
            return [aD, cD.scheduleAt[ED]]
          })) : []),
          [TD, vD] = DD[7],
          nD = DD[8],
          sD = mD ? null === (aD = cD.wire) || void 0 === aD ? void 0 : aD[8] : null,
          ID = null !== nD && (null === sD || void 0 === sD ? void 0 : sD[0]) === nD[0] && sD[1] === nD[1];
        this.set("hud", {
          wire: DD,
          scheduleAt: DD[6].map((DD => {
            var ED;
            let [aD, cD] = DD;
            return (0, LD.b)(cD, null !== (ED = kD.get(aD)) && void 0 !== ED ? ED : 0)
          })),
          shrinkAt: "scheduled" === TD ? (0, LD.b)(vD, cD.shrinkAt) : 0,
          matchEventAt: null === nD ? 0 : (0, LD.b)(nD[2], ID ? cD.matchEventAt : 0)
        })
      }
      receiveEvent(DD) {
        switch (DD[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(DD)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(DD));
            break;
          case "teamEliminated": {
            const ED = this.entry(DD);
            this.set("teamEliminated", ED), this.set("eliminations", [...this.get("eliminations"), ED]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(DD));
            break;
          case "alarm":
            this.set("alarm", this.entry(DD));
            break;
          case "death":
            this.set("death", this.entry(DD))
        }
      }
    }
    var fD = aD(66306),
      lD = aD(66312),
      hD = aD(66331);

    function YD(DD) {
      let {
        store: ED,
        votes: aD,
        mode: cD
      } = DD;
      const mD = (0, AD.f)(ED, "lobby");
      if ("lobby" !== mD.wire[0]) return null;
      const kD = mD.wire;
      return (0, ND.jsx)(fD.e, {
        status: (0, ND.jsx)(UD, {
          wire: kD,
          startsAt: mD.startsAt
        }),
        cards: kD[7].length > 0 && (0, ND.jsx)(hD.c, {
          maps: kD[7],
          myVoteWeight: kD[8],
          mapAdd: kD[9],
          votes: aD,
          imageDir: cD.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: DD => "" === DD ? null : DD
        })
      })
    }
    const UD = (0, cD.memo)((function(DD) {
      let {
        wire: ED,
        startsAt: aD
      } = DD;
      const [, cD, , mD, kD, TD, vD] = ED, {
        t: nD
      } = (0, eD.H)();
      return (0, ND.jsxs)(lD.g, {
        waiting: "waiting" === cD,
        startsAt: aD,
        children: [TD.length > 0 && (0, ND.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, ND.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: TD.map((DD => {
              let [ED, aD, cD] = DD;
              return (0, ND.jsx)(lD.e, {
                className: "BedwarsLobbyPad",
                label: vD === ED ? (0, PD.q)(nD, ED) : void 0,
                title: (0, PD.q)(nD, ED),
                count: aD,
                cap: cD,
                mine: vD === ED,
                style: (0, PD.s)(ED)
              }, ED)
            }))
          }), (0, ND.jsx)(lD.h, {
            onPad: "" !== vD
          })]
        }), 0 === TD.length && (0, ND.jsx)(lD.f, {
          count: mD,
          max: kD
        })]
      })
    }));
    var pD = aD(2e3),
      gD = aD(43049),
      ZD = aD(25),
      OD = aD(2899),
      dD = aD(1583),
      DE = aD(7400),
      EE = aD(1450),
      aE = aD(1170),
      cE = aD(66333),
      mE = aD(66315);
    const kE = "--bedwarsStatusEnd",
      TE = "data-bedwars-beside";
    var vE = aD(66336);

    function nE(DD) {
      let {
        moments: ED
      } = DD;
      const {
        t: aD
      } = (0, eD.H)(), {
        isTouchScreen: cD
      } = (0, ZD.n)(["isTouchScreen"]), {
        bedLost: mD,
        stamp: kD
      } = ED;
      return (0, ND.jsxs)(ND.Fragment, {
        children: [null !== mD && (0, ND.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, mD), null !== kD && (0, ND.jsx)(vE.b, {
          place: cD ? "BelowCrosshair" : "OverHotbar",
          children: (0, ND.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, ND.jsxs)(dD.c, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, ND.jsx)(FD.e, {
                name: "skull"
              }), aD(`${PD.g}finalKill`)]
            }), (0, ND.jsx)("span", {
              className: "SmallTextBold",
              children: kD.victimName
            })]
          }, kD.id)
        })]
      })
    }

    function sE(DD) {
      let {
        myTeam: ED
      } = DD;
      const {
        t: aD
      } = (0, eD.H)();
      return (0, ND.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, ND.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, ND.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, ND.jsx)(wD.e, {
              itemName: (0, PD.k)(ED),
              amount: 0
            })
          }), aD(`${PD.g}yourBedDestroyed`)]
        }), (0, ND.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: aD(`${PD.g}noMoreRespawns`)
        })]
      })
    }

    function IE(DD) {
      var ED;
      let {
        hud: aD,
        wire: mD,
        moments: kD,
        matchEvents: TD,
        onToastsUnder: vD
      } = DD;
      const [sD, ID] = (0, cD.useState)(null), [uD, yD] = (0, cD.useState)(null), {
        top: SD
      } = (0, DE.Q)(uD, sD), {
        isTouchScreen: CD
      } = (0, ZD.n)(["isTouchScreen"]), FD = (0, aE.k)(EE.k) && CD, [, , , jD, , VD, eD, bD, WD] = mD, wD = (0, aE.k)(EE.p) && CD && 2 === VD.length;
      (0, cE.e)(uD, wD ? null : SD),
      function(DD, ED) {
        const aD = null !== DD;
        (0, cD.useLayoutEffect)((() => aD ? (0, gD.D)() : void 0), [aD]), (0, cD.useLayoutEffect)((() => {
          if (!DD) return;
          const ED = [...DD.querySelectorAll(".BedwarsTeamStrip, .BedwarsPhaseRow")];
          let aD = 0;
          const cD = () => {
              aD = Math.max(aD, ...ED.map((DD => Math.ceil(DD.getBoundingClientRect().right)))), document.body.style.setProperty(kE, `${aD}px`)
            },
            mD = () => {
              aD = 0, cD()
            };
          document.body.toggleAttribute(TE, !0), cD();
          const kD = new ResizeObserver(cD);
          for (const DD of ED) kD.observe(DD);
          return window.addEventListener("resize", mD), () => {
            kD.disconnect(), window.removeEventListener("resize", mD), document.body.toggleAttribute(TE, !1), document.body.style.removeProperty(kE)
          }
        }), [DD, ED])
      }(wD ? uD : null, null === (ED = eD[0]) || void 0 === ED ? void 0 : ED[0]), (0, mE.e)(uD, SD, vD);
      const MD = null !== kD.toast && (0, ND.jsx)(jE, {
          toast: kD.toast
        }, `toast-${kD.toast.id}`),
        AD = "scheduled" === bD[0] && (0 === eD.length || aD.shrinkAt < aD.scheduleAt[0]);
      return (0, ND.jsxs)("div", {
        ref: ID,
        className: "BedwarsTopHud",
        style: null === SD ? void 0 : {
          top: SD
        },
        children: [(0, ND.jsxs)("div", {
          ref: yD,
          className: nD()("BedwarsTopStatus", {
            Beside: wD
          }),
          children: [(0, ND.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, PD.K)(VD, jD).map((DD => (0, ND.jsx)(uE, {
              team: DD,
              mine: DD[0] === jD,
              flashing: kD.flashes.has(DD[0])
            }, DD[0])))
          }), (0, ND.jsxs)("div", {
            className: nD()("BedwarsPhaseRow", {
              Events: TD
            }),
            children: [eD.length > 0 && !AD && (0, ND.jsx)(yE, {
              phase: eD[0][0],
              endsAt: aD.scheduleAt[0]
            }), "collapsing" === bD[0] && (0, ND.jsx)(CE, {
              endsAt: 0
            }), AD && (0, ND.jsx)(CE, {
              endsAt: aD.shrinkAt
            }), null !== WD && (0, ND.jsx)(SE, {
              matchEvent: WD,
              endsAt: aD.matchEventAt
            })]
          }), FD && (0, ND.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, ND.jsx)(jE, {
              toast: FE,
              sizer: !0
            }), MD]
          })]
        }), null !== kD.bedLost && (0, ND.jsx)(sE, {
          myTeam: jD
        }, `bed-${kD.bedLost}`), !FD && MD]
      })
    }

    function uE(DD) {
      let {
        team: ED,
        mine: aD,
        flashing: cD
      } = DD;
      const {
        t: mD
      } = (0, eD.H)(), {
        isTouchScreen: kD
      } = (0, ZD.n)(["isTouchScreen"]), [TD, vD, sD, ID, uD] = ED, yD = "gone" !== vD;
      return (0, ND.jsxs)(dD.c, {
        level: 3,
        className: nD()("BedwarsTeamChip", {
          Mine: aD,
          Out: uD,
          NoBed: !yD && !uD,
          Flash: cD
        }),
        style: (0, PD.s)(TD),
        children: [uD && (0, ND.jsx)(FD.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !uD && yD && (0, ND.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, ND.jsx)(wD.e, {
            itemName: (0, PD.k)(TD),
            amount: 0
          })
        }), !uD && !yD && (0, ND.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: sD
        }), !uD && ID > 1 && (0, ND.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: ID
          }, ((DD, ED) => (0, ND.jsx)("i", {
            className: nD()({
              On: ED < sD
            })
          }, ED)))
        }), aD && !kD && (0, ND.jsx)("span", {
          className: "BedwarsYouTag",
          children: mD(`${PD.g}you`)
        })]
      })
    }

    function yE(DD) {
      let {
        phase: ED,
        endsAt: aD
      } = DD;
      const {
        t: cD
      } = (0, eD.H)(), mD = (0, MD.i)(aD), kD = (0, PD.H)(ED);
      return (0, ND.jsxs)(dD.c, {
        level: 3,
        surface: "hud",
        className: nD()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === ED,
          Pulse: mD <= 10
        }),
        children: [null !== kD && (0, ND.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, ND.jsx)(wD.e, {
            itemName: kD,
            amount: 0
          })
        }), null === kD && (0, ND.jsx)(FD.e, {
          name: (0, PD.F)(ED),
          className: "BedwarsPhaseIcon"
        }), (0, ND.jsx)("span", {
          children: (0, PD.o)(cD, ED)
        }), (0, ND.jsx)("b", {
          children: (0, MD.b)(mD)
        })]
      })
    }

    function SE(DD) {
      let {
        matchEvent: ED,
        endsAt: aD
      } = DD;
      const {
        t: cD
      } = (0, eD.H)(), mD = (0, MD.i)(aD), [kD, TD, , vD, sD] = ED, ID = cD(`${PD.g}matchEvent_${kD}`), uD = "running" === TD;
      return (0, ND.jsxs)(dD.c, {
        level: 3,
        surface: "hud",
        className: nD()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !uD && mD <= 10
        }),
        style: {
          "--event": sD
        },
        children: [(0, ND.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, ND.jsx)(OD.e, {
            icon: vD,
            style: {
              color: sD,
              fontSize: "1em"
            }
          })
        }), !uD && (0, ND.jsx)("span", {
          children: cD(`${PD.g}matchEventIn`, {
            name: ID
          })
        }), uD && (0, ND.jsxs)(ND.Fragment, {
          children: [(0, ND.jsx)("span", {
            className: "BedwarsEventName",
            children: ID
          }), (0, ND.jsx)(FD.e, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, ND.jsx)("span", {
            className: "BedwarsEventSafe",
            children: cD(`${PD.g}bedsSafe`)
          })]
        }), (0, ND.jsx)("b", {
          children: (0, MD.b)(mD)
        })]
      })
    }

    function CE(DD) {
      let {
        endsAt: ED
      } = DD;
      const {
        t: aD
      } = (0, eD.H)(), cD = (0, MD.i)(ED);
      return (0, ND.jsxs)(dD.c, {
        level: 3,
        surface: "hud",
        className: nD()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== ED && cD <= 10
        }),
        children: [(0, ND.jsx)(FD.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, ND.jsx)("span", {
          children: aD(0 === ED ? `${PD.g}arenaCollapsing` : `${PD.g}arenaCollapse`)
        }), 0 !== ED && (0, ND.jsx)("b", {
          children: (0, MD.b)(cD)
        })]
      })
    }
    const FE = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, PD.k)("Red"),
      title: "\xa0",
      sub: ""
    };

    function jE(DD) {
      let {
        toast: ED,
        sizer: aD = !1
      } = DD;
      const {
        accent: cD,
        iconItem: mD,
        icon: kD = "arrow-up",
        title: TD,
        sub: vD
      } = ED, sD = "team" in cD ? cD.team : null;
      return (0, ND.jsxs)(dD.c, {
        level: 3,
        surface: "hud",
        className: nD()("BedwarsToast SmallTextBold", "tone" in cD ? cD.tone : "Team", {
          BedwarsToastSizer: aD
        }),
        style: null === sD ? void 0 : (0, PD.s)(sD),
        "aria-hidden": aD || void 0,
        children: [null !== mD && (0, ND.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, ND.jsx)(wD.e, {
            itemName: mD,
            amount: 0
          })
        }), null === mD && (0, ND.jsx)(FD.e, {
          name: kD,
          className: "BedwarsToastIcon"
        }), (0, ND.jsx)("span", {
          className: "BedwarsToastTitle",
          children: TD
        }), "" !== vD && (0, ND.jsx)("span", {
          className: "BedwarsToastSub",
          children: vD
        })]
      })
    }
    var VE = aD(1415),
      eE = aD(4967),
      bE = aD(43128),
      WE = aD(66343);
    const wE = "BedwarsWalletAboveBars";
    let ME = 1;

    function AE() {
      const DD = (0, eE.l)("currencyAmounts");
      return DD ? (0, ND.jsx)(bE.e, {
        placement: "statBars",
        children: (0, ND.jsx)(PE, {
          currencies: DD
        })
      }) : null
    }

    function PE(DD) {
      let {
        currencies: ED
      } = DD;
      const [aD, mD] = (0, cD.useState)(null), [kD, TD] = (0, cD.useState)(null), vD = function(DD, ED) {
        const [aD, mD] = (0, cD.useState)(!1);
        return (0, cD.useLayoutEffect)((() => {
          const aD = null === DD || void 0 === DD ? void 0 : DD.closest(".BottomScreenStatBarList");
          if (!DD || !ED || !aD) return;
          const cD = () => {
            const cD = aD.getBoundingClientRect(),
              kD = aD.querySelector(".BottomScreenStatBarWrapper"),
              TD = cD.left + ED.getBoundingClientRect().width,
              vD = kD ? kD.getBoundingClientRect().left - 8 : cD.right;
            mD(vD - TD < DD.scrollWidth)
          };
          cD();
          const kD = new ResizeObserver(cD);
          kD.observe(aD), kD.observe(DD), kD.observe(ED);
          const TD = new MutationObserver(cD);
          return TD.observe(aD, {
            childList: !0
          }), () => {
            kD.disconnect(), TD.disconnect()
          }
        }), [DD, ED]), (0, cD.useEffect)((() => (document.body.classList.toggle(wE, aD), () => {
          document.body.classList.remove(wE)
        })), [aD]), aD
      }(aD, kD), ID = function(DD) {
        const ED = (0, CD.h)("inventory", PD.A),
          aD = (0, cD.useRef)(!1);
        null === ED ? aD.current = !1 : !aD.current && (0, PD.D)(DD, ED) && (aD.current = !0);
        const mD = aD.current ? ED : null;
        return (0, cD.useMemo)((() => (0, PD.N)(DD, mD)), [DD, mD])
      }(ED), uD = function(DD) {
        var ED, aD;
        const mD = (0, VE.g)((0, yD.p)(), sD.p.SHOP),
          [kD, TD] = (0, cD.useState)([]),
          vD = (0, cD.useRef)({}),
          nD = (0, cD.useRef)({}),
          ID = (0, cD.useRef)(0);
        (0, cD.useEffect)((() => {
          let ED = !1;
          for (const cD of PD.d) {
            const kD = DD[cD],
              TD = vD.current[cD];
            var aD;
            if (vD.current[cD] = kD, void 0 !== TD && kD > TD && !mD) nD.current[cD] = (null !== (aD = nD.current[cD]) && void 0 !== aD ? aD : 0) + kD - TD, ED = !0
          }
          ED && (window.clearTimeout(ID.current), ID.current = window.setTimeout((() => {
            const DD = performance.now(),
              ED = PD.d.flatMap((ED => {
                var aD;
                const cD = null !== (aD = nD.current[ED]) && void 0 !== aD ? aD : 0;
                return cD > 0 ? [{
                  id: ME++,
                  currency: ED,
                  amount: cD,
                  until: DD + 1200
                }] : []
              }));
            nD.current = {}, TD((aD => [...aD.filter((ED => {
              let {
                until: aD
              } = ED;
              return aD > DD
            })), ...ED]))
          }), 600))
        }), [DD, mD]), (0, cD.useEffect)((() => () => {
          window.clearTimeout(ID.current)
        }), []);
        const uD = performance.now(),
          SD = kD.filter((DD => {
            let {
              until: ED
            } = DD;
            return ED > uD
          }));
        return (0, WE.b)(null !== (ED = null === (aD = SD[0]) || void 0 === aD ? void 0 : aD.until) && void 0 !== ED ? ED : 0), SD
      }((0, cD.useMemo)((() => (0, PD.N)(ED, null)), [ED]));
      return (0, ND.jsxs)(ND.Fragment, {
        children: [(0, ND.jsx)("span", {
          ref: TD,
          className: "BedwarsWalletReach"
        }), (0, ND.jsx)("div", {
          ref: mD,
          className: nD()("BedwarsWallet", {
            AboveBars: vD
          }),
          children: PD.d.map((DD => {
            const ED = ID[DD];
            return (0, ND.jsxs)(dD.c, {
              level: 3,
              surface: "hud",
              className: nD()("BedwarsWalletChip", {
                Zero: 0 === ED
              }),
              children: [(0, ND.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, ND.jsx)(wD.e, {
                  itemName: DD,
                  amount: 0
                })
              }), (0, ND.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: ED
              }), uD.filter((ED => ED.currency === DD)).map((DD => (0, ND.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${DD.amount}`
              }, DD.id)))]
            }, DD)
          }))
        })]
      })
    }
    var NE = aD(43168),
      GE = aD(66349);
    const tE = {
      shown: null,
      waiting: []
    };

    function KE(DD) {
      if (DD.length <= 4) return DD;
      const ED = DD.reduce(((DD, ED) => ED.at < DD.at ? ED : DD));
      return DD.filter((DD => DD !== ED))
    }
    let HE = 1;

    function QE(DD, ED) {
      var aD, mD;
      const {
        t: kD
      } = (0, eD.H)(), TD = (0, WD.o)(), vD = (0, WD.l)(), [nD, sD] = (0, cD.useState)(tE), ID = (0, cD.useRef)(0), uD = (0, cD.useRef)(0);
      (0, cD.useEffect)((() => {
        if (ED) return () => {
          uD.current = performance.now()
        }
      }), [ED]);
      const [, yD] = (0, cD.useReducer)((DD => DD + 1), 0), [SD, FD] = (0, cD.useState)(new Map), [jD, VD] = (0, cD.useState)(null), [bD, wD] = (0, cD.useState)(null), MD = (0, cD.useRef)(null);
      MD.current ??= rE(DD.get("hud"));
      const AD = DD => {
        const ED = performance.now();
        sD((aD => function(DD, ED) {
          return {
            ...DD,
            waiting: KE([...DD.waiting, ED])
          }
        }(aD, {
          ...DD,
          id: HE++,
          at: ED
        })))
      };
      (0, NE.b)((() => {
        const DD = performance.now(),
          ED = ID.current <= DD;
        ID.current = DD + 4e3, ED && yD()
      }));
      const ND = DD => {
          FD((ED => new Map(ED).set(DD, performance.now() + 1600)))
        },
        tD = (0, cD.useRef)(null);
      (0, CD.e)("localPlayerAliveSet", (ED => {
        var aD;
        if (!ED) return void(tD.current ??= performance.now());
        const cD = DD.get("death"),
          mD = tD.current;
        if (tD.current = null, null === mD || !cD || !(0, GE.c)(cD.at, mD)) return;
        const [, vD, nD, uD, yD, SD, , , CD] = cD.wire;
        if (CD || "match" !== (null === (aD = DD.get("hud").wire) || void 0 === aD ? void 0 : aD[0])) return;
        const FD = "player" === vD && "" !== nD,
          jD = {
            id: HE++,
            at: performance.now(),
            accent: FD ? {
              team: yD
            } : {
              tone: "Red"
            },
            iconItem: FD && "" !== SD ? SD : null,
            icon: "skull",
            title: FD ? kD("respawnPage:killedBy", {
              name: TD(uD)
            }) : KD(kD, vD),
            sub: FD ? SD : "" === uD ? "" : kD(`${GD}lastHitBy`, {
              name: TD(uD)
            })
          };
        ID.current = 0, sD((DD => function(DD, ED) {
          return {
            shown: {
              toast: ED,
              until: ED.at + 3e3
            },
            waiting: DD.waiting
          }
        }(DD, jD)))
      })), (0, pD.e)(iD("bedDestroyed"), (DD => {
        if (!DD) return;
        const [, ED, aD, , cD, , mD] = DD.wire;
        mD ? VD({
          until: performance.now() + 2500,
          value: DD.seq
        }) : (ND(ED), "phase" !== aD && AD({
          accent: {
            team: ED
          },
          iconItem: (0, PD.k)(ED),
          title: kD(`${PD.g}bedDestroyed`, {
            team: (0, PD.q)(kD, ED)
          }),
          sub: "" === cD ? "" : kD(`${PD.g}byPlayer`, {
            name: TD(cD)
          })
        }))
      })), (0, pD.e)(iD("teamEliminated"), (ED => {
        var aD;
        const cD = null === (aD = DD.get("hud").wire) || void 0 === aD ? void 0 : aD[3];
        if (!ED || ED.wire[1] === cD) return;
        const mD = ED.wire[1];
        ND(mD), AD({
          accent: {
            team: mD
          },
          iconItem: (0, PD.k)(mD),
          title: kD(`${PD.g}teamEliminated`, {
            team: (0, PD.q)(kD, mD)
          }),
          sub: ""
        })
      })), (0, pD.e)(iD("finalKills"), (DD => {
        const ED = DD.at(-1);
        ED && ED.wire[1] === vD && wD({
          until: performance.now() + 1800,
          value: {
            id: ED.seq,
            victimName: TD(ED.wire[5])
          }
        })
      })), (0, pD.e)(iD("upgrade"), (DD => {
        if (!DD) return;
        const [, ED, aD, cD, mD] = DD.wire;
        if (ED === vD) return;
        const nD = (0, PD.w)(kD, cD, mD);
        AD({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === ED ? kD(`${PD.g}upgradeFree`, {
            upgrade: nD
          }) : kD(`${PD.g}upgradeBought`, {
            name: TD(aD),
            upgrade: nD
          }),
          sub: ""
        })
      })), (0, pD.e)(iD("hud"), (DD => {
        var ED;
        const aD = rE(DD),
          cD = performance.now();
        if ("match" === (null === (ED = DD.wire) || void 0 === ED ? void 0 : ED[0]))
          for (const [TD, vD] of null !== (mD = MD.current) && void 0 !== mD ? mD : []) {
            var mD;
            !aD.has(TD) && vD <= cD + 2e3 && AD({
              accent: {
                tone: "bedsGone" === TD ? "Red" : "Cyan"
              },
              iconItem: (0, PD.H)(TD),
              title: (0, PD.o)(kD, TD),
              sub: kD(`${PD.g}phaseReached_${TD}`)
            })
          }
        MD.current = aD
      }));
      const HD = performance.now(),
        QD = ID.current > HD,
        rD = QD || ED,
        {
          shown: qD
        } = nD,
        BD = null !== qD && qD.until > HD;
      (0, cD.useEffect)((() => {
        const DD = performance.now();
        sD((aD => function(DD, ED, aD) {
          const {
            shown: cD,
            waiting: mD
          } = DD, kD = null !== cD && cD.until > ED;
          if (aD > ED) return kD ? {
            shown: null,
            waiting: KE([cD.toast, ...mD])
          } : DD;
          if (kD) return DD;
          const TD = mD.filter((DD => {
            let {
              at: cD
            } = DD;
            return ED - Math.max(cD, aD) < 15e3
          }));
          if (0 === TD.length) return null === cD && 0 === mD.length ? DD : tE;
          const [vD, ...nD] = TD;
          return {
            shown: {
              toast: vD,
              until: ED + (nD.length > 0 ? 2e3 : 3e3)
            },
            waiting: nD
          }
        }(aD, DD, ED ? 1 / 0 : Math.max(ID.current, uD.current))))
      }), [nD, BD, QD, ED]);
      const JD = new Map([...SD].filter((DD => {
          let [, ED] = DD;
          return ED > HD
        }))),
        RD = [BD ? qD.until : 0, ...JD.values(), null !== (aD = null === jD || void 0 === jD ? void 0 : jD.until) && void 0 !== aD ? aD : 0, null !== (mD = null === bD || void 0 === bD ? void 0 : bD.until) && void 0 !== mD ? mD : 0, QD && nD.waiting.length > 0 ? ID.current : 0].filter((DD => DD > HD));
      return (0, WE.b)(RD.length > 0 ? Math.min(...RD) : 0), {
        toast: BD && !rD ? qD.toast : null,
        flashes: JD,
        bedLost: jD && jD.until > HD ? jD.value : null,
        stamp: bD && bD.until > HD ? bD.value : null
      }
    }

    function rE(DD) {
      var ED, aD;
      return new Map((null !== (ED = null === (aD = DD.wire) || void 0 === aD ? void 0 : aD[6]) && void 0 !== ED ? ED : []).map(((ED, aD) => {
        let [cD] = ED;
        return [cD, DD.scheduleAt[aD]]
      })))
    }

    function qE(DD) {
      let {
        store: ED,
        mode: aD
      } = DD;
      const mD = (0, AD.f)(ED, "hud"),
        kD = (0, WD.m)(),
        [TD, vD] = (0, cD.useState)(!1),
        nD = QE(ED, TD),
        {
          t: sD
        } = (0, eD.H)();
      ! function(DD, ED) {
        (0, cD.useEffect)((() => (0, gD.z)({
          mark: (aD, cD) => function(DD, ED, aD, cD) {
            const mD = null === ED.victim.id ? (0, PD.I)(ED.withItem) : null;
            if (null !== mD) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: cD(`${PD.g}bedRow`, {
                team: (0, PD.q)(cD, mD)
              })
            };
            const kD = ED.killer.id !== ED.victim.id && DD.get("leaderboard").some((DD => {
              let [aD] = DD;
              return aD === ED.killer.id
            }));
            return DD.get("finalKills").some((DD => {
              let {
                at: cD,
                wire: mD
              } = DD;
              return mD[4] === ED.victim.id && (!kD || mD[1] === ED.killer.id) && Math.abs(cD - aD) < 1e3
            })) ? {
              tag: cD(`${PD.g}finalTag`),
              className: null,
              victimName: null
            } : null
          }(DD, aD, cD, ED)
        })), [DD, ED]), (0, pD.e)(iD("finalKills"), gD.u)
      }(ED, sD);
      const ID = mD.wire;
      if (!ID || "match" !== ID[0] || kD) return null;
      const uD = ID[4];
      return (0, ND.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, ND.jsx)(IE, {
          hud: mD,
          wire: ID,
          moments: nD,
          matchEvents: aD.matchEvents,
          onToastsUnder: vD
        }), !uD && (0, ND.jsxs)(ND.Fragment, {
          children: [aD.wallet && (0, ND.jsx)(AE, {}), (0, ND.jsx)(nE, {
            moments: nD
          })]
        })]
      })
    }
    var BE = aD(66356),
      JE = aD(40306),
      RE = aD(66362);

    function XE(DD) {
      var ED;
      let {
        store: aD,
        state: cD,
        noTierLossKey: mD
      } = DD;
      const {
        t: kD
      } = (0, eD.H)(), TD = (0, WD.o)(), vD = (0, GE.d)((0, AD.f)(aD, "death"), cD.alive), sD = (0, AD.f)(aD, "hud").wire, ID = QD(aD);
      (0, JE.d)(cD.showing);
      const [, uD = "other", yD = "", SD = "", CD = "", FD = "", jD = []] = null !== vD && void 0 !== vD ? vD : [], VD = "player" === uD && "" !== yD, bD = null === sD || void 0 === sD || null === (ED = sD[5].find((DD => {
        let [ED] = DD;
        return ED === sD[3]
      }))) || void 0 === ED ? void 0 : ED[1], MD = VD && (0, ND.jsxs)(ND.Fragment, {
        children: [FD && (0, ND.jsxs)(ND.Fragment, {
          children: [(0, ND.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, ND.jsx)(wD.e, {
              itemName: FD,
              amount: 0
            })
          }), (0, ND.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: FD
          }), (0, ND.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, ND.jsx)(qD, {
          team: CD
        }), (0, ND.jsx)("span", {
          children: (0, PD.q)(kD, CD)
        })]
      }), tD = !VD && "" !== SD && kD(`${GD}lastHitBy`, {
        name: TD(SD)
      });
      return (0, ND.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: VD ? (0, PD.s)(CD) : void 0,
        children: [ID && (0, ND.jsx)(dD.c, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, ND.jsx)(rD, {
            result: ID
          })
        }), (0, ND.jsx)(RE.c, {
          killerId: VD ? yD : null,
          eyebrow: VD && kD(`${GD}killedBy`),
          title: VD ? TD(SD) : KD(kD, uD),
          detail: MD || tD,
          state: cD
        }), (0, ND.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [sD && bD && (0, ND.jsxs)(dD.c, {
            as: "span",
            level: 3,
            surface: "card",
            className: nD()("BedwarsDeathChip SmallTextBold", "gone" === bD ? "Bad" : "Good"),
            children: [(0, ND.jsx)(qD, {
              team: sD[3],
              gone: "gone" === bD
            }), kD("gone" === bD ? `${GD}bedGoneLastLife` : `${GD}bedSafe`)]
          }), vD && jD.map((DD => (0, ND.jsx)(oE, {
            loss: DD
          }, DD[0]))), vD && 0 === jD.length && (0, ND.jsx)(dD.c, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: kD(`${GD}${mD}`)
          })]
        }), (0, ND.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: cD.status
        })]
      })
    }

    function oE(DD) {
      let {
        loss: [ED, aD, cD]
      } = DD;
      const {
        t: mD
      } = (0, eD.H)();
      return (0, ND.jsxs)(dD.c, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== cD && (0, ND.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, ND.jsx)(wD.e, {
            itemName: `${cD} ${ED}`,
            amount: 0
          })
        }), mD(`${GD}tool_${ED}`), ": ", (0, ND.jsx)("s", {
          children: aD
        }), "" !== cD && ` \u2192 ${cD}`]
      })
    }

    function LE(DD) {
      var ED;
      let {
        store: aD,
        actions: mD,
        showing: kD
      } = DD;
      const {
        t: TD
      } = (0, eD.H)(), vD = (0, AD.f)(aD, "hud").wire, nD = (0, AD.f)(aD, "eliminations"), sD = (0, AD.f)(aD, "leaderboard"), ID = QD(aD), uD = (0, WD.l)(), [yD, SD] = (0, cD.useState)(null);
      (0, cD.useLayoutEffect)((() => {
        const DD = null === yD || void 0 === yD ? void 0 : yD.parentElement;
        if (!yD || !DD) return;
        const ED = () => {
          DD.style.setProperty("--bwCardWidth", `${yD.offsetWidth+1}px`);
          const ED = [...DD.querySelectorAll(".RespawnActionLabel")].some((DD => DD.offsetHeight > 1.6 * parseFloat(getComputedStyle(DD).fontSize)));
          DD.classList.toggle("BedwarsEliminatedWrapped", ED)
        };
        ED();
        const aD = new ResizeObserver(ED);
        aD.observe(yD), aD.observe(DD);
        const cD = DD.querySelector(".BedwarsEliminatedActions");
        return cD && aD.observe(cD), () => {
          aD.disconnect()
        }
      }), [yD]);
      const CD = null !== vD && (null !== ID || "match" === vD[0] && vD[4]) && "" !== vD[3];
      if ((0, JE.d)(kD && CD), !vD || !CD) return (0, ND.jsx)(ND.Fragment, {
        children: mD
      });
      const jD = vD[3],
        VD = null === (ED = nD.find((DD => DD.wire[1] === jD))) || void 0 === ED ? void 0 : ED.wire,
        bD = sD.find((DD => DD[0] === uD));
      return (0, ND.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, ND.jsxs)(dD.c, {
          level: 3,
          surface: "panel",
          ref: SD,
          className: "BedwarsEliminatedCard",
          children: [ID && (0, ND.jsx)(rD, {
            result: ID
          }), !ID && (0, ND.jsxs)(ND.Fragment, {
            children: [(0, ND.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, ND.jsx)(FD.e, {
                name: "skull"
              }), TD(`${GD}eliminated`)]
            }), (0, ND.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [VD && (0, ND.jsxs)(ND.Fragment, {
                children: ["#", VD[2], " ", (0, ND.jsx)("span", {
                  children: TD(`${GD}ofTeams`, {
                    teams: String(VD[3])
                  })
                })]
              }), !VD && (0, ND.jsx)("span", {
                children: TD(`${GD}teamPlaysOn`)
              })]
            })]
          }), bD && (0, ND.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, ND.jsx)(WD.j, {
              surface: "card",
              value: String(bD[4]),
              label: TD(`${GD}finalKills`)
            }), (0, ND.jsx)(WD.j, {
              surface: "card",
              value: String(bD[5]),
              label: TD(`${GD}bedsBroken`)
            }), (0, ND.jsx)(WD.j, {
              surface: "card",
              value: String(bD[3]),
              label: TD(`${GD}kills`)
            })]
          })]
        }), (0, ND.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: mD
        })]
      })
    }
    var xE = aD(3178),
      iE = aD(40282),
      zE = aD(7405),
      fE = aD(43131),
      lE = aD(40062),
      hE = aD(7696),
      YE = aD(66365);

    function UE(DD) {
      var ED;
      let {
        store: aD
      } = DD;
      const mD = (0, AD.f)(aD, "roundEnd"),
        [kD, , , TD = ""] = null !== (ED = (0, AD.f)(aD, "hud").wire) && void 0 !== ED ? ED : [],
        vD = (0, CD.j)("localPlayerAlive"),
        nD = (0, MD.i)(mD.lobbyAt),
        sD = (0, WD.m)(),
        [ID, uD] = (0, cD.useState)(0),
        {
          isUiHidden: yD
        } = (0, ZD.n)(["isUiHidden"]),
        SD = !1 === (0, zE.g)(),
        FD = "roundEnd" === mD.wire[0] && "ended" === kD && vD && nD > 0 && !sD && ID !== mD.lobbyAt && !yD && SD;
      return (0, JE.o)(FD), (0, ND.jsx)(lE.e, {
        showing: FD,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === mD.wire[0] && (0, ND.jsx)(pE, {
          wire: mD.wire,
          myTeam: TD,
          secondsLeft: nD,
          close: () => {
            uD(mD.lobbyAt)
          }
        })
      })
    }

    function pE(DD) {
      let {
        wire: ED,
        myTeam: aD,
        secondsLeft: mD,
        close: kD
      } = DD;
      const {
        t: TD
      } = (0, eD.H)(), vD = (0, fE.e)(), sD = (0, iE.f)(), [ID] = (0, cD.useState)((() => performance.now())), uD = (0, JE.g)(ID), [, yD, , SD, CD, jD, bD, wD, MD, AD] = ED;
      return (0, ND.jsx)(hE.c, {
        close: kD,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, ND.jsxs)("section", {
          className: nD()("BedwarsResults", "win" === yD ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, ND.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, ND.jsx)(WD.f, {
              children: HD(TD, ED)
            }), "spectated" !== yD && "" !== SD && (0, ND.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, PD.s)(SD),
              children: TD(`${GD}teamWins`, {
                team: (0, PD.q)(TD, SD)
              })
            })]
          }), (0, ND.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [jD && (0, ND.jsx)(gE, {
              mvp: jD
            }), "spectated" !== yD && (0, ND.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, ND.jsx)(WD.j, {
                surface: "hud",
                value: String(wD),
                label: TD(`${GD}finalKills`)
              }), (0, ND.jsx)(WD.j, {
                surface: "hud",
                value: String(MD),
                label: TD(`${GD}bedsBroken`)
              }), (0, ND.jsx)(WD.j, {
                surface: "hud",
                value: String(bD),
                label: TD(`${GD}kills`)
              })]
            }), CD.length > 0 && (0, ND.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: CD.map((DD => (0, ND.jsx)(ZE, {
                entry: DD,
                mine: DD[0] === aD && "spectated" !== yD
              }, DD[0])))
            })]
          }), (0, ND.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, ND.jsxs)(VD.R, {
              onClick: xE.d,
              disabled: !uD,
              touchPressOn: "pointerup",
              children: [(0, ND.jsx)(FD.e, {
                name: "door-open"
              }), " ", TD(`${GD}leave`)]
            }), (0, ND.jsx)(VD.h, {
              onClick: kD,
              disabled: !uD,
              touchPressOn: "pointerup",
              children: TD("sessionBasedGame:stayInLobby")
            }), (0, ND.jsxs)(VD.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: vD,
              disabled: !uD,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, ND.jsx)(YE.e, {
                secondsLeft: mD,
                totalSeconds: Math.round(AD / 1e3),
                done: !1
              }), TD("respawnPage:playAgain")]
            })]
          }), null !== sD && (0, ND.jsx)(iE.e, {
            offer: sD
          })]
        })
      })
    }

    function gE(DD) {
      let {
        mvp: [ED, aD, cD, , , mD, kD]
      } = DD;
      const {
        t: TD
      } = (0, eD.H)(), vD = (0, WD.o)();
      return (0, ND.jsxs)(dD.c, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, PD.s)(cD),
        children: [(0, ND.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, ND.jsx)(FD.e, {
            name: "crown"
          })
        }), (0, ND.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, ND.jsx)(WD.e, {
            playerId: ED
          })
        }), (0, ND.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: TD(`${GD}mvp`)
        }), (0, ND.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: vD(aD)
        }), (0, ND.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: TD(`${GD}mvpStats`, {
            finalKills: String(mD),
            beds: String(kD)
          })
        })]
      })
    }

    function ZE(DD) {
      let {
        entry: [ED, aD],
        mine: cD
      } = DD;
      const {
        t: mD
      } = (0, eD.H)();
      return (0, ND.jsxs)("li", {
        className: nD()("BedwarsResultsPlace SmallTextBold", {
          Mine: cD
        }),
        style: (0, PD.s)(ED),
        children: [(0, ND.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", aD]
        }), (0, ND.jsx)(qD, {
          team: ED
        }), (0, ND.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, PD.q)(mD, ED)
        })]
      })
    }

    function OE(DD) {
      var ED, aD;
      let {
        store: mD,
        mode: TD
      } = DD;
      const vD = "lobby" !== (null !== (ED = null === (aD = (0, AD.f)(mD, "hud").wire) || void 0 === aD ? void 0 : aD[0]) && void 0 !== ED ? ED : "lobby");
      return (0, BE.b)(vD), (0, cD.useEffect)((() => {
        const DD = (0, kD.Q)((DD => (0, ND.jsx)(XE, {
            store: mD,
            state: DD,
            noTierLossKey: TD.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          ED = (0, kD.I)(((DD, ED) => (0, ND.jsx)(LE, {
            store: mD,
            actions: DD,
            showing: ED
          })));
        return () => {
          DD(), ED()
        }
      }), [mD, TD.noTierLossKey]), (0, ND.jsx)(UE, {
        store: mD
      })
    }

    function dE(DD) {
      return (0, ND.jsxs)(ND.Fragment, {
        children: [(0, ND.jsx)(qE, {
          ...DD
        }), (0, ND.jsx)(OE, {
          ...DD
        }), (0, ND.jsx)(YD, {
          ...DD
        })]
      })
    }
    const Da = "BedwarsUi";
    class Ea {
      constructor(DD) {
        this.mode = DD, this.store = new zD, this.votes = null, this.unregisterUi = null
      }
      open(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(Da);
        const aD = (0, TD.e)(DD);
        this.votes = aD, this.unregisterUi = (0, kD.S)((0, cD.createElement)(cD.Fragment, null, (0, cD.createElement)(dE, {
          store: this.store,
          votes: aD,
          mode: this.mode
        }), ED), {
          content: (0, cD.createElement)(BD, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var DD, ED;
        document.body.classList.remove(Da), null === (DD = this.unregisterUi) || void 0 === DD || DD.call(this), this.unregisterUi = null, null === (ED = this.votes) || void 0 === ED || ED.dispose(), this.votes = null
      }
      Wy(DD, ED) {
        if (this.store.Wy(DD, ED) && DD === mD) {
          var aD;
          const DD = this.store.get("lobby").wire;
          null === (aD = this.votes) || void 0 === aD || aD.onCards("lobby" === DD[0] ? DD[7] : [])
        }
      }
    }
  },
  40128: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => jD,
      D: () => bD,
      F: () => SD,
      H: () => yD,
      I: () => nD,
      K: () => ID,
      N: () => eD,
      d: () => kD,
      g: () => mD,
      k: () => vD,
      o: () => uD,
      q: () => sD,
      s: () => TD,
      w: () => FD
    });
    var cD = aD(148);
    const mD = "bedwarsHud:",
      kD = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function TD(DD) {
      if ("" !== DD) return {
        "--team": (0, cD.K)(DD),
        "--teamText": (0, cD.N)(DD)
      }
    }

    function vD(DD) {
      return `${(0,cD.J)(DD)} Bed`
    }

    function nD(DD) {
      const ED = /^_?(\w+) Bed$/.exec(DD);
      return ED ? (0, cD.C)(ED[1]) : null
    }

    function sD(DD, ED) {
      return DD(`${mD}team_${ED}`)
    }

    function ID(DD, ED) {
      return [...DD.filter((DD => {
        let [aD] = DD;
        return aD === ED
      })), ...DD.filter((DD => {
        let [aD] = DD;
        return aD !== ED
      }))]
    }

    function uD(DD, ED) {
      return DD(`${mD}phase_${ED}`)
    }

    function yD(DD) {
      switch (DD) {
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

    function SD(DD) {
      return "slowerRespawns" === DD ? "hourglass" : "shield-halved"
    }
    const CD = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function FD(DD, ED, aD) {
      return CD.has(ED) ? DD(`${mD}upgrade_${ED}`, {
        level: (0, cD.F)(aD)
      }) : DD("alarm" === ED && aD >= 2 ? `${mD}upgrade_recallAlarm` : `${mD}upgrade_${ED}`)
    }

    function jD(DD) {
      return DD.chest ? null : kD.map((ED => {
        let aD = 0;
        for (const mD of DD.player) {
          var cD;
          if ((null === mD || void 0 === mD ? void 0 : mD.name) === ED) aD += null !== (cD = mD.amount) && void 0 !== cD ? cD : 1
        }
        return aD
      })).join(",")
    }

    function VD(DD) {
      return DD.split(",").map(Number)
    }

    function eD(DD, ED) {
      const aD = null === ED ? void 0 : VD(ED);
      return Object.fromEntries(kD.map(((ED, cD) => {
        var mD;
        const kD = DD[ED],
          TD = null !== (mD = null === kD || void 0 === kD ? void 0 : kD.amount) && void 0 !== mD ? mD : 0,
          vD = null === kD || void 0 === kD ? void 0 : kD.inventoryAmount;
        return [ED, aD && void 0 !== vD ? Math.max(0, TD + aD[cD] - vD) : TD]
      })))
    }

    function bD(DD, ED) {
      const aD = VD(ED);
      return kD.every(((ED, cD) => {
        var mD;
        return (null === (mD = DD[ED]) || void 0 === mD ? void 0 : mD.inventoryAmount) === aD[cD]
      }))
    }
  },
  66272: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD
    });
    var cD = aD(148),
      mD = aD(43416),
      kD = aD(42464);
    const TD = ["Leaf Bed", "_Leaf Bed Head", ...cD.yc.flatMap((DD => [`${DD} Bed`, `_${DD} Bed Head`, `${DD} Strongbed`, `_${DD} Strongbed Head`]))];

    function vD() {
      let DD;
      return {
        onCreate(ED) {
          DD = ED
        },
        altVetoBlocks: TD,
        onPlayerAttemptAltAction(ED, aD, cD, TD, vD, nD) {
          var sD;
          if ((0, mD.c)(DD.getMetaInfo(vD).rootName) && !DD.isEntityInteractable(nD) && (0, kD.f)(null === (sD = DD.gJ(ED)) || void 0 === sD ? void 0 : sD.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43416: (DD, ED, aD) => {
    function cD(DD) {
      return DD.includes("Leaf Bed")
    }

    function mD(DD) {
      return / Bed(?: Head)?(?:\||$)/.test(DD) && !cD(DD)
    }

    function kD(DD) {
      return DD.includes(" Strongbed")
    }

    function TD(DD) {
      return cD(DD) || mD(DD) || kD(DD)
    }
    aD.d(ED, {
      c: () => TD,
      g: () => cD,
      k: () => kD,
      o: () => mD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);