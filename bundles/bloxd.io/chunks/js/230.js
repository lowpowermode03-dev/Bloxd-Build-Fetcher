export const id = 230;
export const ids = [230];
export const modules = {
  39514: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ti,
      e: () => qi,
      i: () => Ti
    });
    var ei = Ui(80),
      Ri = Ui(476),
      Wi = Ui(4538),
      mi = Ui(1557),
      li = Ui(1939),
      Gi = Ui(1845),
      Ii = Ui(1470),
      vi = Ui(22),
      Si = Ui(1347),
      Pi = Ui(39517),
      Di = Ui(10422),
      Zi = Ui(39519);
    const Xi = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Qi(ii, ui) {
      const Ui = 0 === ii.kills ? null : ui(1 === ii.kills && ii.finalKill ? "postMatch:potgFinalKill" : Xi[Math.min(ii.kills, Xi.length - 1)]);
      if (0 === ii.beds) return null !== Ui && void 0 !== Ui ? Ui : "";
      if (null === Ui) return 1 === ii.beds ? ui("postMatch:potgBedBreak") : ui("postMatch:potgBedBreaks", {
        count: String(ii.beds)
      });
      const ei = 1 === ii.beds ? ui("postMatch:potgBedBreakJoined") : ui("postMatch:potgBedBreaks", {
        count: String(ii.beds)
      });
      return ui("postMatch:potgKillsAndBeds", {
        kills: Ui,
        beds: ei
      })
    }
    var zi = Ui(39523),
      Yi = Ui(1366);
    let di = null;
    const si = new Set;

    function Oi() {
      const ii = Ti(),
        ui = function() {
          const [ii, ui] = (0, ei.useState)(di);
          return (0, ei.useEffect)((() => {
            const ii = () => {
              ui(di)
            };
            return si.add(ii), ii(), () => {
              si.delete(ii)
            }
          }), []), ii
        }(),
        Ui = (0, zi.j)(),
        Ri = (0, Pi.e)(),
        {
          isUiHidden: Wi
        } = (0, vi.j)(["isUiHidden"]);
      return null === ii || ui === ii.key || Ui || Ri || Wi ? null : ii
    }

    function ti() {
      const ii = Oi(),
        ui = function() {
          const {
            isTouchScreen: ii,
            menuStack: ui
          } = (0, vi.j)(["isTouchScreen", "menuStack"]);
          return !ii && (0, Si.h)(ui) && !(0, Si.k)(ui, Ri.r.SHOP) && !(0, Si.k)(ui, Ri.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: Ui
        } = (0, vi.j)(["crosshairGameView"]);
      return null === ii || !ui || Ui ? null : (0, Yi.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Yi.jsx)(qi, {
          offer: ii,
          close: () => {
            ! function(ii) {
              di = ii;
              for (const ui of si) ui()
            }(ii.key)
          }
        })
      })
    }

    function Ti() {
      const ii = (0, Wi.o)("matchReplay");
      return null !== ii && (0, Di.e)(ii.key) ? null : ii
    }

    function qi(ii) {
      let {
        offer: ui,
        close: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return (0, Yi.jsxs)(mi.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== ui.play && (0, Yi.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Yi.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: ei("postMatch:playOfTheGame", {
              name: ui.play.name
            })
          }), (0, Yi.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Qi(ui.play, ei)
          })]
        }), (0, Yi.jsxs)(li.f, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var ii, Ui;
            (0, Di.m)(ui.key, null !== (ii = null === (Ui = ui.play) || void 0 === Ui ? void 0 : Ui.playerEntityId) && void 0 !== ii ? ii : null).catch(Zi.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Yi.jsx)(Gi.e, {
            name: "play"
          }), " ", null !== ui.play ? ei("postMatch:watch") : ei("postMatch:watchMatch")]
        }), void 0 !== Ui && (0, Yi.jsx)(li.h, {
          className: "MatchReplayCardClose",
          onClick: Ui,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39523: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Qi,
      i: () => zi,
      j: () => Gi,
      n: () => vi,
      o: () => Pi,
      q: () => Xi
    });
    var ei = Ui(80),
      Ri = Ui(1605),
      Wi = Ui(22);
    let mi = !1;
    const li = new Ri.b;

    function Gi() {
      const [ii, ui] = (0, ei.useState)(mi);
      return (0, ei.useEffect)((() => (ui(mi), li.add(ui))), []), ii
    }
    const Ii = 800;

    function vi(ii) {
      return di(ii + Ii)
    }
    const Si = 600;

    function Pi(ii) {
      return di(ii + Si)
    }
    let Di = 0,
      Zi = 0;

    function Xi(ii) {
      (0, ei.useEffect)((() => {
        if (ii) return Yi(Di + 1, Zi), () => {
          Yi(Di - 1, Zi)
        }
      }), [ii])
    }

    function Qi(ii) {
      (0, ei.useEffect)((() => {
        if (ii) return Wi.c.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Wi.c.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ii])
    }

    function zi(ii) {
      (0, ei.useEffect)((() => {
        if (ii) return Yi(Di, Zi + 1), () => {
          Yi(Di, Zi - 1)
        }
      }), [ii])
    }

    function Yi(ii, ui) {
      Di = ii, Zi = ui, Wi.c.set({
        isUiHiddenByPostMatch: ii > 0
      });
      const Ui = ii + ui > 0;
      Ui !== mi && (mi = Ui, li.forEach((ii => {
        ii(Ui)
      })))
    }

    function di(ii) {
      const [ui, Ui] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        const ui = ii - performance.now();
        if (ui <= 0) return void Ui(ii);
        const ei = window.setTimeout((() => {
          Ui(ii)
        }), ui);
        return () => {
          window.clearTimeout(ei)
        }
      }), [ii]), ui === ii || performance.now() >= ii
    }
  },
  39519: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      f: () => li,
      g: () => mi
    });
    var ei = Ui(1803),
      Ri = Ui(10435);
    const Wi = "Failed to load recording";

    function mi(ii, ui, Ui) {
      var Wi;
      console.error(ui), ei.NotificationProvider.showAlertPopup({
        title: ii,
        subtitle: null !== (Wi = (0, Ri.j)(ui)) && void 0 !== Wi ? Wi : Ui,
        confirmText: "OK"
      })
    }

    function li(ii) {
      mi(Wi, ii, Ri.c.cantOpen.text)
    }
  },
  39517: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei = Ui(2659),
      Ri = Ui(6901);

    function Wi() {
      const ii = (0, Ri.k)(),
        ui = (0, ei.i)("replay", (ii => null !== ii));
      return ii || ui
    }
  },
  42398: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(13197),
      Ri = Ui(2659),
      Wi = Ui(1928);

    function mi(ii) {
      (0, Ri.c)("shotDamageToShow", ii);
      const ui = (0, ei.f)(ii);
      (0, Wi.h)("yourAttackHit", ui), (0, Wi.h)("localGunHitmarker", ii), (0, Wi.h)("damagedByOtherPlayer", ui)
    }
  },
  42357: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi
    });
    var ei = Ui(138),
      Ri = Ui(22),
      Wi = Ui(2659),
      mi = Ui(1755),
      li = Ui(2013);

    function Gi() {
      const ii = (0, li.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: ui,
          review: Ui
        } = (0, Wi.j)("connectedGame");
      return () => {
        Ui ? (0, li.navigateToHomePage)() : (0, mi.jb)((() => {
          (0, Ri.h)("inGameReplay"), ii((0, ei.b)(ui))
        }), "video_start")
      }
    }
  },
  13363: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi
    });
    var ei = Ui(22),
      Ri = Ui(3043),
      Wi = Ui(1803),
      mi = Ui(1859),
      li = Ui(6975);
    const Gi = async () => {
      if ((0, mi.l)()) {
        if (!0 !== await Wi.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== ei.c.get("gameState")) return
      }
      const ii = await (0, li.b)();
      "stay" !== ii && "inGame" === ei.c.get("gameState") && ("save" === ii && (0, li.g)(), (0, Ri.e)())
    }
  },
  65333: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => uU
    });
    var ei = Ui(80);
    const Ri = "bedwarsLobby";
    var Wi = Ui(4573),
      mi = Ui(65337),
      li = Ui(1320),
      Gi = Ui.n(li),
      Ii = Ui(476),
      vi = Ui(764),
      Si = Ui(424),
      Pi = Ui(1329),
      Di = Ui(13363),
      Zi = Ui(2659),
      Xi = Ui(1845),
      Qi = Ui(2579),
      zi = Ui(1939),
      Yi = Ui(1470),
      di = Ui(65347),
      si = Ui(65353),
      Oi = Ui(2778),
      ti = Ui(42359),
      Ti = Ui(65361),
      qi = Ui(39361),
      gi = Ui(1366);
    const ri = "bedwarsOverlays:",
      ki = {
        void: `${ri}diedVoid`,
        fall: `${ri}diedFall`,
        mob: `${ri}diedMob`,
        other: "respawnPage:youDied"
      };

    function ji(ii, ui) {
      return ii(ki["player" === ui ? "other" : ui])
    }

    function ni(ii, ui) {
      const [, Ui, ei, Ri, Wi] = ui;
      return "spectated" === Ui ? "" === Ri ? ii(`${ri}matchOver`) : ii(`${ri}teamWins`, {
        team: (0, qi.m)(ii, Ri)
      }) : "win" === Ui ? ii(`${ri}victory`) : 0 === ei || Wi.length <= 2 ? ii(`${ri}defeat`) : ii(`${ri}placeTitle`, {
        place: String(ei)
      })
    }

    function Vi(ii) {
      var ui;
      const Ui = null === (ui = (0, Ti.h)(ii, "hud").wire) || void 0 === ui ? void 0 : ui[0],
        {
          wire: ei,
          lobbyAt: Ri
        } = (0, Ti.h)(ii, "roundEnd"),
        Wi = (0, ti.h)(Ri) > 0;
      return "ended" === Ui && "roundEnd" === ei[0] && "spectated" !== ei[1] && Wi ? ei : null
    }

    function Hi(ii) {
      let {
        result: ui
      } = ii;
      const {
        t: Ui
      } = (0, Yi.H)(), ei = ui[3];
      return (0, gi.jsxs)("div", {
        className: Gi()("BedwarsResultHeading", {
          Won: "win" === ui[1]
        }),
        children: [(0, gi.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: ni(Ui, ui)
        }), "" !== ei && (0, gi.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, qi.q)(ei),
          children: Ui(`${ri}teamWins`, {
            team: (0, qi.m)(Ui, ei)
          })
        })]
      })
    }

    function Ei(ii) {
      let {
        team: ui,
        gone: Ui = !1
      } = ii;
      return (0, gi.jsx)("span", {
        className: Gi()("BedwarsBedIcon", {
          Gone: Ui
        }),
        children: (0, gi.jsx)(Oi.c, {
          itemName: (0, qi.h)(ui),
          amount: 0
        })
      })
    }

    function fi(ii) {
      var ui;
      let {
        store: Ui,
        titleKey: ei
      } = ii;
      const {
        t: Ri
      } = (0, Yi.H)(), mi = (0, Ti.h)(Ui, "leaderboard"), li = (0, Ti.h)(Ui, "spectators"), vi = (0, si.p)(), [, Si = "", Zi = "", Qi = "", , Oi = []] = null !== (ui = (0, Ti.h)(Ui, "hud").wire) && void 0 !== ui ? ui : [], ti = Oi.filter((ii => ii[3] > 0)), ki = (0, qi.I)(ti, Qi);
      return (0, gi.jsx)(di.l, {
        titleId: "bedwarsBoardTitle",
        title: Ri(`${ri}${ei}`),
        className: Gi()("BedwarsBoard", {
          BedwarsBoardCols3: yi(Oi.length)
        }),
        leading: (0, gi.jsxs)(zi.N, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Di.b)()
          },
          children: [(0, gi.jsx)(Xi.e, {
            name: "arrow-left"
          }), " ", Ri(`${ri}leave`)]
        }),
        meta: (0, gi.jsxs)(gi.Fragment, {
          children: [Si && (0, gi.jsx)("span", {
            children: Si
          }), Zi && (0, gi.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Zi
          })]
        }),
        footer: (0, gi.jsxs)(gi.Fragment, {
          children: [(0, gi.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: li.length > 0 && (0, gi.jsxs)(gi.Fragment, {
              children: [(0, gi.jsx)(Xi.e, {
                name: "eye"
              }), " ", Ri(`${ri}watching`, {
                count: li.length
              }), " ", (0, gi.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: li.map(vi).join(", ")
              })]
            })
          }), (0, gi.jsx)(zi.e, {
            onClick: () => {
              (0, Wi.i)(), Pi.h.openPage(Ii.r.LOBBY_LEADERBOARD)
            },
            children: Ri(`${ri}lobbyAndPlayers`)
          })]
        }),
        children: ki.map((ii => (0, gi.jsx)(Ni, {
          team: ii,
          mine: ii[0] === Qi,
          rows: mi.filter((ui => ui[2] === ii[0]))
        }, ii[0])))
      })
    }

    function Ni(ii) {
      let {
        team: [ui, Ui, ei, , Ri],
        mine: Wi,
        rows: mi
      } = ii;
      const {
        t: li
      } = (0, Yi.H)(), Ii = (0, si.p)(), vi = (0, si.l)(), Si = (0, Zi.j)("lobbyLeaderboardRows"), Pi = (0, Zi.j)("players"), Di = [{
        key: "name",
        header: (0, gi.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, gi.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, gi.jsx)(Ei, {
              team: ui,
              gone: "gone" === Ui
            }), (0, qi.m)(li, ui), Wi && (0, gi.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", li(`${ri}you`)]
            })]
          }), (0, gi.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Ui && (0, gi.jsxs)(gi.Fragment, {
              children: [(0, gi.jsx)(Xi.e, {
                name: "check"
              }), " ", li(`${ri}bed`)]
            }), "gone" === Ui && !Ri && li(`${ri}alive`, {
              players: String(ei)
            }), "gone" === Ui && Ri && li(`${ri}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, gi.jsx)("abbr", {
          title: li(`${ri}kills`),
          children: li(`${ri}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, gi.jsx)("abbr", {
          title: li(`${ri}finalKills`),
          children: li(`${ri}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, gi.jsx)("abbr", {
          title: li(`${ri}bedsBroken`),
          children: li(`${ri}bedsShort`)
        })
      }];
      return (0, gi.jsx)(di.i, {
        card: !0,
        className: Gi()("BedwarsBoardCard", {
          Mine: Wi
        }),
        columns: Di,
        teamStyle: (0, qi.q)(ui),
        rows: mi,
        getRowKey: ii => ii[0],
        renderRow: ii => {
          let [ui, Ui, , ei, Ri, Wi, mi] = ii;
          return (0, gi.jsx)(di.e, {
            playerId: ui,
            name: Ki(Pi.byId[ui], Ii(Ui)),
            mine: ui === vi,
            dead: "alive" !== mi,
            note: ci(Si[ui]),
            values: [ei, Ri, Wi]
          })
        }
      })
    }

    function yi(ii) {
      return 3 === ii || 5 === ii || 6 === ii
    }

    function Ki(ii, ui) {
      var Ui;
      if ((null === ii || void 0 === ii ? void 0 : ii.name) !== ui) return ui;
      const ei = null === (Ui = ii.cosmetics) || void 0 === Ui ? void 0 : Ui.nameColour;
      return (0, gi.jsx)(Qi.b, {
        text: (0, vi.s)(ii.ranks, ui, ei === Si.d ? void 0 : ei)
      })
    }

    function ci(ii) {
      var ui, Ui;
      const ei = null === ii || void 0 === ii || null === (ui = ii.values) || void 0 === ui ? void 0 : ui.rank,
        Ri = null === ii || void 0 === ii || null === (Ui = ii.values) || void 0 === Ui ? void 0 : Ui.mmrDisplay;
      return void 0 === ei || void 0 === Ri ? null : (0, gi.jsxs)(gi.Fragment, {
        children: [(0, gi.jsx)(Qi.b, {
          text: ei
        }), " \xb7 ", (0, gi.jsx)(Qi.b, {
          text: Ri
        })]
      })
    }
    var oi = Ui(65367);
    const Fi = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function xi(ii) {
      return `bedwars:${ii}`
    }
    class ai extends Ti.e {
      constructor() {
        super(xi, {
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
      oS(ii, ui) {
        switch (ii) {
          case "bedwarsHud":
            return this.receiveHud(ui), !0;
          case Ri: {
            const ii = ui;
            return this.set("lobby", {
              wire: ii,
              startsAt: "lobby" === ii[0] ? (0, oi.b)(ii[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ii = ui;
            return this.set("roundEnd", {
              wire: ii,
              lobbyAt: "roundEnd" === ii[0] ? performance.now() + ii[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ii, Ui] = ui;
            return this.set("leaderboard", ii), this.set("spectators", Ui), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(ui), !0;
          default:
            return !1
        }
      }
      receiveHud(ii) {
        var ui, Ui;
        const ei = this.get("hud"),
          Ri = (null === (ui = ei.wire) || void 0 === ui ? void 0 : ui[0]) === ii[0];
        if (ei.wire && !Ri && "lobby" === ii[0]) {
          for (const ii of Fi) this.set(ii, null);
          this.set("eliminations", [])
        }
        const Wi = new Map(Ri && ei.wire ? ei.wire[6].map(((ii, ui) => {
            let [Ui] = ii;
            return [Ui, ei.scheduleAt[ui]]
          })) : []),
          [mi, li] = ii[7],
          Gi = ii[8],
          Ii = Ri ? null === (Ui = ei.wire) || void 0 === Ui ? void 0 : Ui[8] : null,
          vi = null !== Gi && (null === Ii || void 0 === Ii ? void 0 : Ii[0]) === Gi[0] && Ii[1] === Gi[1];
        this.set("hud", {
          wire: ii,
          scheduleAt: ii[6].map((ii => {
            var ui;
            let [Ui, ei] = ii;
            return (0, oi.b)(ei, null !== (ui = Wi.get(Ui)) && void 0 !== ui ? ui : 0)
          })),
          shrinkAt: "scheduled" === mi ? (0, oi.b)(li, ei.shrinkAt) : 0,
          matchEventAt: null === Gi ? 0 : (0, oi.b)(Gi[2], vi ? ei.matchEventAt : 0)
        })
      }
      receiveEvent(ii) {
        switch (ii[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(ii)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(ii));
            break;
          case "teamEliminated": {
            const ui = this.entry(ii);
            this.set("teamEliminated", ui), this.set("eliminations", [...this.get("eliminations"), ui]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(ii));
            break;
          case "alarm":
            this.set("alarm", this.entry(ii));
            break;
          case "death":
            this.set("death", this.entry(ii))
        }
      }
    }
    var Ai = Ui(65374),
      Mi = Ui(65376),
      bi = Ui(65407);

    function Ji(ii) {
      let {
        store: ui,
        votes: Ui,
        mode: ei
      } = ii;
      const Ri = (0, Ti.h)(ui, "lobby");
      if ("lobby" !== Ri.wire[0]) return null;
      const Wi = Ri.wire;
      return (0, gi.jsx)(Ai.e, {
        status: (0, gi.jsx)(wi, {
          wire: Wi,
          startsAt: Ri.startsAt
        }),
        cards: Wi[7].length > 0 && (0, gi.jsx)(bi.c, {
          maps: Wi[7],
          myVoteWeight: Wi[8],
          mapAdd: Wi[9],
          votes: Ui,
          imageDir: ei.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: ii => "" === ii ? null : ii
        })
      })
    }
    const wi = (0, ei.memo)((function(ii) {
      let {
        wire: ui,
        startsAt: Ui
      } = ii;
      const [, ei, , Ri, Wi, mi, li] = ui, {
        t: Gi
      } = (0, Yi.H)();
      return (0, gi.jsxs)(Mi.j, {
        waiting: "waiting" === ei,
        startsAt: Ui,
        children: [mi.length > 0 && (0, gi.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, gi.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: mi.map((ii => {
              let [ui, Ui, ei] = ii;
              return (0, gi.jsx)(Mi.d, {
                className: "BedwarsLobbyPad",
                label: li === ui ? (0, qi.m)(Gi, ui) : void 0,
                title: (0, qi.m)(Gi, ui),
                count: Ui,
                cap: ei,
                mine: li === ui,
                style: (0, qi.q)(ui)
              }, ui)
            }))
          }), (0, gi.jsx)(Mi.n, {
            onPad: "" !== li
          })]
        }), 0 === mi.length && (0, gi.jsx)(Mi.h, {
          count: Ri,
          max: Wi
        })]
      })
    }));
    var Bi = Ui(1928),
      Li = Ui(42275),
      Ci = Ui(22),
      iu = Ui(2760),
      uu = Ui(1557),
      Uu = Ui(6929),
      eu = Ui(1390),
      Ru = Ui(1148),
      Wu = Ui(65415),
      mu = Ui(65385),
      lu = Ui(65418);

    function Gu(ii) {
      let {
        moments: ui
      } = ii;
      const {
        t: Ui
      } = (0, Yi.H)(), {
        isTouchScreen: ei
      } = (0, Ci.j)(["isTouchScreen"]), {
        bedLost: Ri,
        stamp: Wi
      } = ui;
      return (0, gi.jsxs)(gi.Fragment, {
        children: [null !== Ri && (0, gi.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Ri), null !== Wi && (0, gi.jsx)(lu.b, {
          place: ei ? "BelowCrosshair" : "OverHotbar",
          children: (0, gi.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, gi.jsxs)(uu.e, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, gi.jsx)(Xi.e, {
                name: "skull"
              }), Ui(`${qi.g}finalKill`)]
            }), (0, gi.jsx)("span", {
              className: "SmallTextBold",
              children: Wi.victimName
            })]
          }, Wi.id)
        })]
      })
    }

    function Iu(ii) {
      let {
        myTeam: ui
      } = ii;
      const {
        t: Ui
      } = (0, Yi.H)();
      return (0, gi.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, gi.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, gi.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, gi.jsx)(Oi.c, {
              itemName: (0, qi.h)(ui),
              amount: 0
            })
          }), Ui(`${qi.g}yourBedDestroyed`)]
        }), (0, gi.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Ui(`${qi.g}noMoreRespawns`)
        })]
      })
    }

    function vu(ii) {
      let {
        hud: ui,
        wire: Ui,
        moments: Ri,
        matchEvents: Wi,
        onToastsUnder: mi
      } = ii;
      const [li, Ii] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)(null), {
        top: Pi
      } = (0, Uu.M)(vi, li), {
        isTouchScreen: Di
      } = (0, Ci.j)(["isTouchScreen"]), Zi = (0, Ru.n)(eu.s) && Di;
      (0, Wu.e)(vi, Pi), (0, mu.d)(vi, Pi, mi);
      const [, , , Xi, , Qi, zi, Yi, di] = Ui, si = null !== Ri.toast && (0, gi.jsx)(Qu, {
        toast: Ri.toast
      }, `toast-${Ri.toast.id}`), Oi = "scheduled" === Yi[0] && (0 === zi.length || ui.shrinkAt < ui.scheduleAt[0]);
      return (0, gi.jsxs)("div", {
        ref: Ii,
        className: "BedwarsTopHud",
        style: null === Pi ? void 0 : {
          top: Pi
        },
        children: [(0, gi.jsxs)("div", {
          ref: Si,
          className: "BedwarsTopStatus",
          children: [(0, gi.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, qi.I)(Qi, Xi).map((ii => (0, gi.jsx)(Su, {
              team: ii,
              mine: ii[0] === Xi,
              flashing: Ri.flashes.has(ii[0])
            }, ii[0])))
          }), (0, gi.jsxs)("div", {
            className: Gi()("BedwarsPhaseRow", {
              Events: Wi
            }),
            children: [zi.length > 0 && !Oi && (0, gi.jsx)(Pu, {
              phase: zi[0][0],
              endsAt: ui.scheduleAt[0]
            }), "collapsing" === Yi[0] && (0, gi.jsx)(Zu, {
              endsAt: 0
            }), Oi && (0, gi.jsx)(Zu, {
              endsAt: ui.shrinkAt
            }), null !== di && (0, gi.jsx)(Du, {
              matchEvent: di,
              endsAt: ui.matchEventAt
            })]
          }), Zi && (0, gi.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, gi.jsx)(Qu, {
              toast: Xu,
              sizer: !0
            }), si]
          })]
        }), null !== Ri.bedLost && (0, gi.jsx)(Iu, {
          myTeam: Xi
        }, `bed-${Ri.bedLost}`), !Zi && si]
      })
    }

    function Su(ii) {
      let {
        team: ui,
        mine: Ui,
        flashing: ei
      } = ii;
      const {
        t: Ri
      } = (0, Yi.H)(), {
        isTouchScreen: Wi
      } = (0, Ci.j)(["isTouchScreen"]), [mi, li, Ii, vi, Si] = ui, Pi = "gone" !== li;
      return (0, gi.jsxs)(uu.e, {
        level: 3,
        className: Gi()("BedwarsTeamChip", {
          Mine: Ui,
          Out: Si,
          NoBed: !Pi && !Si,
          Flash: ei
        }),
        style: (0, qi.q)(mi),
        children: [Si && (0, gi.jsx)(Xi.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !Si && Pi && (0, gi.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, gi.jsx)(Oi.c, {
            itemName: (0, qi.h)(mi),
            amount: 0
          })
        }), !Si && !Pi && (0, gi.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Ii
        }), !Si && vi > 1 && (0, gi.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: vi
          }, ((ii, ui) => (0, gi.jsx)("i", {
            className: Gi()({
              On: ui < Ii
            })
          }, ui)))
        }), Ui && !Wi && (0, gi.jsx)("span", {
          className: "BedwarsYouTag",
          children: Ri(`${qi.g}you`)
        })]
      })
    }

    function Pu(ii) {
      let {
        phase: ui,
        endsAt: Ui
      } = ii;
      const {
        t: ei
      } = (0, Yi.H)(), Ri = (0, ti.h)(Ui), Wi = (0, qi.C)(ui);
      return (0, gi.jsxs)(uu.e, {
        level: 3,
        surface: "hud",
        className: Gi()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === ui,
          Pulse: Ri <= 10
        }),
        children: [null !== Wi && (0, gi.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, gi.jsx)(Oi.c, {
            itemName: Wi,
            amount: 0
          })
        }), null === Wi && (0, gi.jsx)(Xi.e, {
          name: (0, qi.z)(ui),
          className: "BedwarsPhaseIcon"
        }), (0, gi.jsx)("span", {
          children: (0, qi.k)(ei, ui)
        }), (0, gi.jsx)("b", {
          children: (0, ti.d)(Ri)
        })]
      })
    }

    function Du(ii) {
      let {
        matchEvent: ui,
        endsAt: Ui
      } = ii;
      const {
        t: ei
      } = (0, Yi.H)(), Ri = (0, ti.h)(Ui), [Wi, mi, , li, Ii] = ui, vi = ei(`${qi.g}matchEvent_${Wi}`), Si = "running" === mi;
      return (0, gi.jsxs)(uu.e, {
        level: 3,
        surface: "hud",
        className: Gi()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !Si && Ri <= 10
        }),
        style: {
          "--event": Ii
        },
        children: [(0, gi.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, gi.jsx)(iu.d, {
            icon: li,
            style: {
              color: Ii,
              fontSize: "1em"
            }
          })
        }), !Si && (0, gi.jsx)("span", {
          children: ei(`${qi.g}matchEventIn`, {
            name: vi
          })
        }), Si && (0, gi.jsxs)(gi.Fragment, {
          children: [(0, gi.jsx)("span", {
            className: "BedwarsEventName",
            children: vi
          }), (0, gi.jsx)(Xi.e, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, gi.jsx)("span", {
            className: "BedwarsEventSafe",
            children: ei(`${qi.g}bedsSafe`)
          })]
        }), (0, gi.jsx)("b", {
          children: (0, ti.d)(Ri)
        })]
      })
    }

    function Zu(ii) {
      let {
        endsAt: ui
      } = ii;
      const {
        t: Ui
      } = (0, Yi.H)(), ei = (0, ti.h)(ui);
      return (0, gi.jsxs)(uu.e, {
        level: 3,
        surface: "hud",
        className: Gi()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== ui && ei <= 10
        }),
        children: [(0, gi.jsx)(Xi.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, gi.jsx)("span", {
          children: Ui(0 === ui ? `${qi.g}arenaCollapsing` : `${qi.g}arenaCollapse`)
        }), 0 !== ui && (0, gi.jsx)("b", {
          children: (0, ti.d)(ei)
        })]
      })
    }
    const Xu = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, qi.h)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Qu(ii) {
      let {
        toast: ui,
        sizer: Ui = !1
      } = ii;
      const {
        accent: ei,
        iconItem: Ri,
        icon: Wi = "arrow-up",
        title: mi,
        sub: li
      } = ui, Ii = "team" in ei ? ei.team : null;
      return (0, gi.jsxs)(uu.e, {
        level: 3,
        surface: "hud",
        className: Gi()("BedwarsToast SmallTextBold", "tone" in ei ? ei.tone : "Team", {
          BedwarsToastSizer: Ui
        }),
        style: null === Ii ? void 0 : (0, qi.q)(Ii),
        "aria-hidden": Ui || void 0,
        children: [null !== Ri && (0, gi.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, gi.jsx)(Oi.c, {
            itemName: Ri,
            amount: 0
          })
        }), null === Ri && (0, gi.jsx)(Xi.e, {
          name: Wi,
          className: "BedwarsToastIcon"
        }), (0, gi.jsx)("span", {
          className: "BedwarsToastTitle",
          children: mi
        }), "" !== li && (0, gi.jsx)("span", {
          className: "BedwarsToastSub",
          children: li
        })]
      })
    }
    var zu = Ui(1347),
      Yu = Ui(4538),
      du = Ui(42352),
      su = Ui(65420);
    const Ou = "BedwarsWalletAboveBars";
    let tu = 1;

    function Tu() {
      const ii = (0, Yu.o)("currencyAmounts");
      return ii ? (0, gi.jsx)(du.g, {
        placement: "statBars",
        children: (0, gi.jsx)(qu, {
          currencies: ii
        })
      }) : null
    }

    function qu(ii) {
      let {
        currencies: ui
      } = ii;
      const [Ui, Ri] = (0, ei.useState)(null), [Wi, mi] = (0, ei.useState)(null), li = function(ii, ui) {
        const [Ui, Ri] = (0, ei.useState)(!1);
        return (0, ei.useLayoutEffect)((() => {
          const Ui = null === ii || void 0 === ii ? void 0 : ii.closest(".BottomScreenStatBarList");
          if (!ii || !ui || !Ui) return;
          const ei = () => {
            const ei = Ui.getBoundingClientRect(),
              Wi = Ui.querySelector(".BottomScreenStatBarWrapper"),
              mi = ei.left + ui.getBoundingClientRect().width,
              li = Wi ? Wi.getBoundingClientRect().left - 8 : ei.right;
            Ri(li - mi < ii.scrollWidth)
          };
          ei();
          const Wi = new ResizeObserver(ei);
          Wi.observe(Ui), Wi.observe(ii), Wi.observe(ui);
          const mi = new MutationObserver(ei);
          return mi.observe(Ui, {
            childList: !0
          }), () => {
            Wi.disconnect(), mi.disconnect()
          }
        }), [ii, ui]), (0, ei.useEffect)((() => (document.body.classList.toggle(Ou, Ui), () => {
          document.body.classList.remove(Ou)
        })), [Ui]), Ui
      }(Ui, Wi), vi = function(ii) {
        const ui = (0, Zi.i)("inventory", qi.v),
          Ui = (0, ei.useRef)(!1);
        null === ui ? Ui.current = !1 : !Ui.current && (0, qi.w)(ii, ui) && (Ui.current = !0);
        const Ri = Ui.current ? ui : null;
        return (0, ei.useMemo)((() => (0, qi.L)(ii, Ri)), [ii, Ri])
      }(ui), Si = function(ii) {
        var ui, Ui;
        const Ri = (0, zu.k)((0, Pi.l)(), Ii.r.SHOP),
          [Wi, mi] = (0, ei.useState)([]),
          li = (0, ei.useRef)({}),
          Gi = (0, ei.useRef)({}),
          vi = (0, ei.useRef)(0);
        (0, ei.useEffect)((() => {
          let ui = !1;
          for (const ei of qi.c) {
            const Wi = ii[ei],
              mi = li.current[ei];
            var Ui;
            if (li.current[ei] = Wi, void 0 !== mi && Wi > mi && !Ri) Gi.current[ei] = (null !== (Ui = Gi.current[ei]) && void 0 !== Ui ? Ui : 0) + Wi - mi, ui = !0
          }
          ui && (window.clearTimeout(vi.current), vi.current = window.setTimeout((() => {
            const ii = performance.now(),
              ui = qi.c.flatMap((ui => {
                var Ui;
                const ei = null !== (Ui = Gi.current[ui]) && void 0 !== Ui ? Ui : 0;
                return ei > 0 ? [{
                  id: tu++,
                  currency: ui,
                  amount: ei,
                  until: ii + 1200
                }] : []
              }));
            Gi.current = {}, mi((Ui => [...Ui.filter((ui => {
              let {
                until: Ui
              } = ui;
              return Ui > ii
            })), ...ui]))
          }), 600))
        }), [ii, Ri]), (0, ei.useEffect)((() => () => {
          window.clearTimeout(vi.current)
        }), []);
        const Si = performance.now(),
          Di = Wi.filter((ii => {
            let {
              until: ui
            } = ii;
            return ui > Si
          }));
        return (0, su.b)(null !== (ui = null === (Ui = Di[0]) || void 0 === Ui ? void 0 : Ui.until) && void 0 !== ui ? ui : 0), Di
      }((0, ei.useMemo)((() => (0, qi.L)(ui, null)), [ui]));
      return (0, gi.jsxs)(gi.Fragment, {
        children: [(0, gi.jsx)("span", {
          ref: mi,
          className: "BedwarsWalletReach"
        }), (0, gi.jsx)("div", {
          ref: Ri,
          className: Gi()("BedwarsWallet", {
            AboveBars: li
          }),
          children: qi.c.map((ii => {
            const ui = vi[ii];
            return (0, gi.jsxs)(uu.e, {
              level: 3,
              surface: "hud",
              className: Gi()("BedwarsWalletChip", {
                Zero: 0 === ui
              }),
              children: [(0, gi.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, gi.jsx)(Oi.c, {
                  itemName: ii,
                  amount: 0
                })
              }), (0, gi.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: ui
              }), Si.filter((ui => ui.currency === ii)).map((ii => (0, gi.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ii.amount}`
              }, ii.id)))]
            }, ii)
          }))
        })]
      })
    }
    var hu = Ui(42398),
      gu = Ui(65423);
    const ru = {
      shown: null,
      waiting: []
    };

    function ku(ii) {
      if (ii.length <= 4) return ii;
      const ui = ii.reduce(((ii, ui) => ui.at < ii.at ? ui : ii));
      return ii.filter((ii => ii !== ui))
    }
    let ju = 1;

    function nu(ii, ui) {
      var Ui, Ri;
      const {
        t: Wi
      } = (0, Yi.H)(), mi = (0, si.p)(), li = (0, si.l)(), [Gi, Ii] = (0, ei.useState)(ru), vi = (0, ei.useRef)(0), Si = (0, ei.useRef)(0);
      (0, ei.useEffect)((() => {
        if (ui) return () => {
          Si.current = performance.now()
        }
      }), [ui]);
      const [, Pi] = (0, ei.useReducer)((ii => ii + 1), 0), [Di, Xi] = (0, ei.useState)(new Map), [Qi, zi] = (0, ei.useState)(null), [di, Oi] = (0, ei.useState)(null), ti = (0, ei.useRef)(null);
      ti.current ??= Vu(ii.get("hud"));
      const Ti = ii => {
        const ui = performance.now();
        Ii((Ui => function(ii, ui) {
          return {
            ...ii,
            waiting: ku([...ii.waiting, ui])
          }
        }(Ui, {
          ...ii,
          id: ju++,
          at: ui
        })))
      };
      (0, hu.c)((() => {
        const ii = performance.now(),
          ui = vi.current <= ii;
        vi.current = ii + 4e3, ui && Pi()
      }));
      const gi = ii => {
          Xi((ui => new Map(ui).set(ii, performance.now() + 1600)))
        },
        ki = (0, ei.useRef)(null);
      (0, Zi.c)("localPlayerAliveSet", (ui => {
        var Ui;
        if (!ui) return void(ki.current ??= performance.now());
        const ei = ii.get("death"),
          Ri = ki.current;
        if (ki.current = null, null === Ri || !ei || !(0, gu.e)(ei.at, Ri)) return;
        const [, li, Gi, Si, Pi, Di, , , Zi] = ei.wire;
        if (Zi || "match" !== (null === (Ui = ii.get("hud").wire) || void 0 === Ui ? void 0 : Ui[0])) return;
        const Xi = "player" === li && "" !== Gi,
          Qi = {
            id: ju++,
            at: performance.now(),
            accent: Xi ? {
              team: Pi
            } : {
              tone: "Red"
            },
            iconItem: Xi && "" !== Di ? Di : null,
            icon: "skull",
            title: Xi ? Wi("respawnPage:killedBy", {
              name: mi(Si)
            }) : ji(Wi, li),
            sub: Xi ? Di : "" === Si ? "" : Wi(`${ri}lastHitBy`, {
              name: mi(Si)
            })
          };
        vi.current = 0, Ii((ii => function(ii, ui) {
          return {
            shown: {
              toast: ui,
              until: ui.at + 3e3
            },
            waiting: ii.waiting
          }
        }(ii, Qi)))
      })), (0, Bi.h)(xi("bedDestroyed"), (ii => {
        if (!ii) return;
        const [, ui, Ui, , ei, , Ri] = ii.wire;
        Ri ? zi({
          until: performance.now() + 2500,
          value: ii.seq
        }) : (gi(ui), "phase" !== Ui && Ti({
          accent: {
            team: ui
          },
          iconItem: (0, qi.h)(ui),
          title: Wi(`${qi.g}bedDestroyed`, {
            team: (0, qi.m)(Wi, ui)
          }),
          sub: "" === ei ? "" : Wi(`${qi.g}byPlayer`, {
            name: mi(ei)
          })
        }))
      })), (0, Bi.h)(xi("teamEliminated"), (ui => {
        var Ui;
        const ei = null === (Ui = ii.get("hud").wire) || void 0 === Ui ? void 0 : Ui[3];
        if (!ui || ui.wire[1] === ei) return;
        const Ri = ui.wire[1];
        gi(Ri), Ti({
          accent: {
            team: Ri
          },
          iconItem: (0, qi.h)(Ri),
          title: Wi(`${qi.g}teamEliminated`, {
            team: (0, qi.m)(Wi, Ri)
          }),
          sub: ""
        })
      })), (0, Bi.h)(xi("finalKills"), (ii => {
        const ui = ii.at(-1);
        ui && ui.wire[1] === li && Oi({
          until: performance.now() + 1800,
          value: {
            id: ui.seq,
            victimName: mi(ui.wire[5])
          }
        })
      })), (0, Bi.h)(xi("upgrade"), (ii => {
        if (!ii) return;
        const [, ui, Ui, ei, Ri] = ii.wire;
        if (ui === li) return;
        const Gi = (0, qi.u)(Wi, ei, Ri);
        Ti({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === ui ? Wi(`${qi.g}upgradeFree`, {
            upgrade: Gi
          }) : Wi(`${qi.g}upgradeBought`, {
            name: mi(Ui),
            upgrade: Gi
          }),
          sub: ""
        })
      })), (0, Bi.h)(xi("hud"), (ii => {
        var ui;
        const Ui = Vu(ii),
          ei = performance.now();
        if ("match" === (null === (ui = ii.wire) || void 0 === ui ? void 0 : ui[0]))
          for (const [mi, li] of null !== (Ri = ti.current) && void 0 !== Ri ? Ri : []) {
            var Ri;
            !Ui.has(mi) && li <= ei + 2e3 && Ti({
              accent: {
                tone: "bedsGone" === mi ? "Red" : "Cyan"
              },
              iconItem: (0, qi.C)(mi),
              title: (0, qi.k)(Wi, mi),
              sub: Wi(`${qi.g}phaseReached_${mi}`)
            })
          }
        ti.current = Ui
      }));
      const ni = performance.now(),
        Vi = vi.current > ni,
        Hi = Vi || ui,
        {
          shown: Ei
        } = Gi,
        fi = null !== Ei && Ei.until > ni;
      (0, ei.useEffect)((() => {
        const ii = performance.now();
        Ii((Ui => function(ii, ui, Ui) {
          const {
            shown: ei,
            waiting: Ri
          } = ii, Wi = null !== ei && ei.until > ui;
          if (Ui > ui) return Wi ? {
            shown: null,
            waiting: ku([ei.toast, ...Ri])
          } : ii;
          if (Wi) return ii;
          const mi = Ri.filter((ii => {
            let {
              at: ei
            } = ii;
            return ui - Math.max(ei, Ui) < 15e3
          }));
          if (0 === mi.length) return null === ei && 0 === Ri.length ? ii : ru;
          const [li, ...Gi] = mi;
          return {
            shown: {
              toast: li,
              until: ui + (Gi.length > 0 ? 2e3 : 3e3)
            },
            waiting: Gi
          }
        }(Ui, ii, ui ? 1 / 0 : Math.max(vi.current, Si.current))))
      }), [Gi, fi, Vi, ui]);
      const Ni = new Map([...Di].filter((ii => {
          let [, ui] = ii;
          return ui > ni
        }))),
        yi = [fi ? Ei.until : 0, ...Ni.values(), null !== (Ui = null === Qi || void 0 === Qi ? void 0 : Qi.until) && void 0 !== Ui ? Ui : 0, null !== (Ri = null === di || void 0 === di ? void 0 : di.until) && void 0 !== Ri ? Ri : 0, Vi && Gi.waiting.length > 0 ? vi.current : 0].filter((ii => ii > ni));
      return (0, su.b)(yi.length > 0 ? Math.min(...yi) : 0), {
        toast: fi && !Hi ? Ei.toast : null,
        flashes: Ni,
        bedLost: Qi && Qi.until > ni ? Qi.value : null,
        stamp: di && di.until > ni ? di.value : null
      }
    }

    function Vu(ii) {
      var ui, Ui;
      return new Map((null !== (ui = null === (Ui = ii.wire) || void 0 === Ui ? void 0 : Ui[6]) && void 0 !== ui ? ui : []).map(((ui, Ui) => {
        let [ei] = ui;
        return [ei, ii.scheduleAt[Ui]]
      })))
    }

    function Hu(ii) {
      let {
        store: ui,
        mode: Ui
      } = ii;
      const Ri = (0, Ti.h)(ui, "hud"),
        Wi = (0, si.m)(),
        [mi, li] = (0, ei.useState)(!1),
        Gi = nu(ui, mi),
        {
          t: Ii
        } = (0, Yi.H)();
      ! function(ii, ui) {
        (0, ei.useEffect)((() => (0, Li.q)({
          mark: (Ui, ei) => function(ii, ui, Ui, ei) {
            const Ri = null === ui.victim.id ? (0, qi.E)(ui.withItem) : null;
            if (null !== Ri) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: ei(`${qi.g}bedRow`, {
                team: (0, qi.m)(ei, Ri)
              })
            };
            const Wi = ui.killer.id !== ui.victim.id && ii.get("leaderboard").some((ii => {
              let [Ui] = ii;
              return Ui === ui.killer.id
            }));
            return ii.get("finalKills").some((ii => {
              let {
                at: ei,
                wire: Ri
              } = ii;
              return Ri[4] === ui.victim.id && (!Wi || Ri[1] === ui.killer.id) && Math.abs(ei - Ui) < 1e3
            })) ? {
              tag: ei(`${qi.g}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ii, Ui, ei, ui)
        })), [ii, ui]), (0, Bi.h)(xi("finalKills"), Li.m)
      }(ui, Ii);
      const vi = Ri.wire;
      if (!vi || "match" !== vi[0] || Wi) return null;
      const Si = vi[4];
      return (0, gi.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, gi.jsx)(vu, {
          hud: Ri,
          wire: vi,
          moments: Gi,
          matchEvents: Ui.matchEvents,
          onToastsUnder: li
        }), !Si && (0, gi.jsxs)(gi.Fragment, {
          children: [Ui.wallet && (0, gi.jsx)(Tu, {}), (0, gi.jsx)(Gu, {
            moments: Gi
          })]
        })]
      })
    }
    var Eu = Ui(65430),
      fu = Ui(39523),
      Nu = Ui(65435);

    function yu(ii) {
      var ui;
      let {
        store: Ui,
        state: ei,
        noTierLossKey: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Yi.H)(), mi = (0, si.p)(), li = (0, gu.f)((0, Ti.h)(Ui, "death"), ei.alive), Ii = (0, Ti.h)(Ui, "hud").wire, vi = Vi(Ui);
      (0, fu.i)(ei.showing);
      const [, Si = "other", Pi = "", Di = "", Zi = "", Xi = "", Qi = []] = null !== li && void 0 !== li ? li : [], zi = "player" === Si && "" !== Pi, di = null === Ii || void 0 === Ii || null === (ui = Ii[5].find((ii => {
        let [ui] = ii;
        return ui === Ii[3]
      }))) || void 0 === ui ? void 0 : ui[1], ti = zi && (0, gi.jsxs)(gi.Fragment, {
        children: [Xi && (0, gi.jsxs)(gi.Fragment, {
          children: [(0, gi.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, gi.jsx)(Oi.c, {
              itemName: Xi,
              amount: 0
            })
          }), (0, gi.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: Xi
          }), (0, gi.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, gi.jsx)(Ei, {
          team: Zi
        }), (0, gi.jsx)("span", {
          children: (0, qi.m)(Wi, Zi)
        })]
      }), ki = !zi && "" !== Di && Wi(`${ri}lastHitBy`, {
        name: mi(Di)
      });
      return (0, gi.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: zi ? (0, qi.q)(Zi) : void 0,
        children: [vi && (0, gi.jsx)(uu.e, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, gi.jsx)(Hi, {
            result: vi
          })
        }), (0, gi.jsx)(Nu.d, {
          killerId: zi ? Pi : null,
          eyebrow: zi && Wi(`${ri}killedBy`),
          title: zi ? mi(Di) : ji(Wi, Si),
          detail: ti || ki,
          state: ei
        }), (0, gi.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Ii && di && (0, gi.jsxs)(uu.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: Gi()("BedwarsDeathChip SmallTextBold", "gone" === di ? "Bad" : "Good"),
            children: [(0, gi.jsx)(Ei, {
              team: Ii[3],
              gone: "gone" === di
            }), Wi("gone" === di ? `${ri}bedGoneLastLife` : `${ri}bedSafe`)]
          }), li && Qi.map((ii => (0, gi.jsx)(Ku, {
            loss: ii
          }, ii[0]))), li && 0 === Qi.length && (0, gi.jsx)(uu.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Wi(`${ri}${Ri}`)
          })]
        }), (0, gi.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: ei.status
        })]
      })
    }

    function Ku(ii) {
      let {
        loss: [ui, Ui, ei]
      } = ii;
      const {
        t: Ri
      } = (0, Yi.H)();
      return (0, gi.jsxs)(uu.e, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== ei && (0, gi.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, gi.jsx)(Oi.c, {
            itemName: `${ei} ${ui}`,
            amount: 0
          })
        }), Ri(`${ri}tool_${ui}`), ": ", (0, gi.jsx)("s", {
          children: Ui
        }), "" !== ei && ` \u2192 ${ei}`]
      })
    }

    function cu(ii) {
      var ui;
      let {
        store: Ui,
        actions: Ri,
        showing: Wi
      } = ii;
      const {
        t: mi
      } = (0, Yi.H)(), li = (0, Ti.h)(Ui, "hud").wire, Gi = (0, Ti.h)(Ui, "eliminations"), Ii = (0, Ti.h)(Ui, "leaderboard"), vi = Vi(Ui), Si = (0, si.l)(), [Pi, Di] = (0, ei.useState)(null);
      (0, ei.useLayoutEffect)((() => {
        const ii = null === Pi || void 0 === Pi ? void 0 : Pi.parentElement;
        if (!Pi || !ii) return;
        const ui = () => {
          ii.style.setProperty("--bwCardWidth", `${Pi.offsetWidth+1}px`);
          const ui = [...ii.querySelectorAll(".RespawnActionLabel")].some((ii => ii.offsetHeight > 1.6 * parseFloat(getComputedStyle(ii).fontSize)));
          ii.classList.toggle("BedwarsEliminatedWrapped", ui)
        };
        ui();
        const Ui = new ResizeObserver(ui);
        Ui.observe(Pi), Ui.observe(ii);
        const ei = ii.querySelector(".BedwarsEliminatedActions");
        return ei && Ui.observe(ei), () => {
          Ui.disconnect()
        }
      }), [Pi]);
      const Zi = null !== li && (null !== vi || "match" === li[0] && li[4]) && "" !== li[3];
      if ((0, fu.i)(Wi && Zi), !li || !Zi) return (0, gi.jsx)(gi.Fragment, {
        children: Ri
      });
      const Qi = li[3],
        zi = null === (ui = Gi.find((ii => ii.wire[1] === Qi))) || void 0 === ui ? void 0 : ui.wire,
        di = Ii.find((ii => ii[0] === Si));
      return (0, gi.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, gi.jsxs)(uu.e, {
          level: 3,
          surface: "panel",
          ref: Di,
          className: "BedwarsEliminatedCard",
          children: [vi && (0, gi.jsx)(Hi, {
            result: vi
          }), !vi && (0, gi.jsxs)(gi.Fragment, {
            children: [(0, gi.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, gi.jsx)(Xi.e, {
                name: "skull"
              }), mi(`${ri}eliminated`)]
            }), (0, gi.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [zi && (0, gi.jsxs)(gi.Fragment, {
                children: ["#", zi[2], " ", (0, gi.jsx)("span", {
                  children: mi(`${ri}ofTeams`, {
                    teams: String(zi[3])
                  })
                })]
              }), !zi && (0, gi.jsx)("span", {
                children: mi(`${ri}teamPlaysOn`)
              })]
            })]
          }), di && (0, gi.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, gi.jsx)(si.k, {
              surface: "card",
              value: String(di[4]),
              label: mi(`${ri}finalKills`)
            }), (0, gi.jsx)(si.k, {
              surface: "card",
              value: String(di[5]),
              label: mi(`${ri}bedsBroken`)
            }), (0, gi.jsx)(si.k, {
              surface: "card",
              value: String(di[3]),
              label: mi(`${ri}kills`)
            })]
          })]
        }), (0, gi.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Ri
        })]
      })
    }
    var ou = Ui(3043),
      Fu = Ui(39514),
      xu = Ui(6938),
      au = Ui(42357),
      Au = Ui(39285),
      Mu = Ui(7291),
      bu = Ui(65441);

    function Ju(ii) {
      var ui;
      let {
        store: Ui
      } = ii;
      const Ri = (0, Ti.h)(Ui, "roundEnd"),
        [Wi, , , mi = ""] = null !== (ui = (0, Ti.h)(Ui, "hud").wire) && void 0 !== ui ? ui : [],
        li = (0, Zi.j)("localPlayerAlive"),
        Gi = (0, ti.h)(Ri.lobbyAt),
        Ii = (0, si.m)(),
        [vi, Si] = (0, ei.useState)(0),
        {
          isUiHidden: Pi
        } = (0, Ci.j)(["isUiHidden"]),
        Di = !1 === (0, xu.h)(),
        Xi = "roundEnd" === Ri.wire[0] && "ended" === Wi && li && Gi > 0 && !Ii && vi !== Ri.lobbyAt && !Pi && Di;
      return (0, fu.q)(Xi), (0, gi.jsx)(Au.d, {
        showing: Xi,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Ri.wire[0] && (0, gi.jsx)(wu, {
          wire: Ri.wire,
          myTeam: mi,
          secondsLeft: Gi,
          close: () => {
            Si(Ri.lobbyAt)
          }
        })
      })
    }

    function wu(ii) {
      let {
        wire: ui,
        myTeam: Ui,
        secondsLeft: Ri,
        close: Wi
      } = ii;
      const {
        t: mi
      } = (0, Yi.H)(), li = (0, au.b)(), Ii = (0, Fu.i)(), [vi] = (0, ei.useState)((() => performance.now())), Si = (0, fu.n)(vi), [, Pi, , Di, Zi, Qi, di, Oi, ti, Ti] = ui;
      return (0, gi.jsx)(Mu.d, {
        close: Wi,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, gi.jsxs)("section", {
          className: Gi()("BedwarsResults", "win" === Pi ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, gi.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, gi.jsx)(si.h, {
              children: ni(mi, ui)
            }), "spectated" !== Pi && "" !== Di && (0, gi.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, qi.q)(Di),
              children: mi(`${ri}teamWins`, {
                team: (0, qi.m)(mi, Di)
              })
            })]
          }), (0, gi.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Qi && (0, gi.jsx)(Bu, {
              mvp: Qi
            }), "spectated" !== Pi && (0, gi.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, gi.jsx)(si.k, {
                surface: "hud",
                value: String(Oi),
                label: mi(`${ri}finalKills`)
              }), (0, gi.jsx)(si.k, {
                surface: "hud",
                value: String(ti),
                label: mi(`${ri}bedsBroken`)
              }), (0, gi.jsx)(si.k, {
                surface: "hud",
                value: String(di),
                label: mi(`${ri}kills`)
              })]
            }), Zi.length > 0 && (0, gi.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Zi.map((ii => (0, gi.jsx)(pu, {
                entry: ii,
                mine: ii[0] === Ui && "spectated" !== Pi
              }, ii[0])))
            })]
          }), (0, gi.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, gi.jsxs)(zi.N, {
              onClick: ou.e,
              disabled: !Si,
              touchPressOn: "pointerup",
              children: [(0, gi.jsx)(Xi.e, {
                name: "door-open"
              }), " ", mi(`${ri}leave`)]
            }), (0, gi.jsx)(zi.e, {
              onClick: Wi,
              disabled: !Si,
              touchPressOn: "pointerup",
              children: mi("sessionBasedGame:stayInLobby")
            }), (0, gi.jsxs)(zi.j, {
              className: "BedwarsResultsPlayAgain",
              onClick: li,
              disabled: !Si,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, gi.jsx)(bu.b, {
                secondsLeft: Ri,
                totalSeconds: Math.round(Ti / 1e3),
                done: !1
              }), mi("respawnPage:playAgain")]
            })]
          }), null !== Ii && (0, gi.jsx)(Fu.e, {
            offer: Ii
          })]
        })
      })
    }

    function Bu(ii) {
      let {
        mvp: [ui, Ui, ei, , , Ri, Wi]
      } = ii;
      const {
        t: mi
      } = (0, Yi.H)(), li = (0, si.p)();
      return (0, gi.jsxs)(uu.e, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, qi.q)(ei),
        children: [(0, gi.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, gi.jsx)(Xi.e, {
            name: "crown"
          })
        }), (0, gi.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, gi.jsx)(si.e, {
            playerId: ui
          })
        }), (0, gi.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: mi(`${ri}mvp`)
        }), (0, gi.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: li(Ui)
        }), (0, gi.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: mi(`${ri}mvpStats`, {
            finalKills: String(Ri),
            beds: String(Wi)
          })
        })]
      })
    }

    function pu(ii) {
      let {
        entry: [ui, Ui],
        mine: ei
      } = ii;
      const {
        t: Ri
      } = (0, Yi.H)();
      return (0, gi.jsxs)("li", {
        className: Gi()("BedwarsResultsPlace SmallTextBold", {
          Mine: ei
        }),
        style: (0, qi.q)(ui),
        children: [(0, gi.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Ui]
        }), (0, gi.jsx)(Ei, {
          team: ui
        }), (0, gi.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, qi.m)(Ri, ui)
        })]
      })
    }

    function Lu(ii) {
      var ui, Ui;
      let {
        store: Ri,
        mode: mi
      } = ii;
      const li = "lobby" !== (null !== (ui = null === (Ui = (0, Ti.h)(Ri, "hud").wire) || void 0 === Ui ? void 0 : Ui[0]) && void 0 !== ui ? ui : "lobby");
      return (0, Eu.e)(li), (0, ei.useEffect)((() => {
        const ii = (0, Wi.H)((ii => (0, gi.jsx)(yu, {
            store: Ri,
            state: ii,
            noTierLossKey: mi.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          ui = (0, Wi.A)(((ii, ui) => (0, gi.jsx)(cu, {
            store: Ri,
            actions: ii,
            showing: ui
          })));
        return () => {
          ii(), ui()
        }
      }), [Ri, mi.noTierLossKey]), (0, gi.jsx)(Ju, {
        store: Ri
      })
    }

    function Cu(ii) {
      return (0, gi.jsxs)(gi.Fragment, {
        children: [(0, gi.jsx)(Hu, {
          ...ii
        }), (0, gi.jsx)(Lu, {
          ...ii
        }), (0, gi.jsx)(Ji, {
          ...ii
        })]
      })
    }
    const iU = "BedwarsUi";
    class uU {
      constructor(ii) {
        this.mode = ii, this.store = new ai, this.votes = null, this.unregisterUi = null
      }
      open(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(iU);
        const Ui = (0, mi.e)(ii);
        this.votes = Ui, this.unregisterUi = (0, Wi.J)((0, ei.createElement)(ei.Fragment, null, (0, ei.createElement)(Cu, {
          store: this.store,
          votes: Ui,
          mode: this.mode
        }), ui), {
          content: (0, ei.createElement)(fi, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var ii, ui;
        document.body.classList.remove(iU), null === (ii = this.unregisterUi) || void 0 === ii || ii.call(this), this.unregisterUi = null, null === (ui = this.votes) || void 0 === ui || ui.dispose(), this.votes = null
      }
      oS(ii, ui) {
        if (this.store.oS(ii, ui) && ii === Ri) {
          var Ui;
          const ii = this.store.get("lobby").wire;
          null === (Ui = this.votes) || void 0 === Ui || Ui.onCards("lobby" === ii[0] ? ii[7] : [])
        }
      }
    }
  },
  39361: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => Pi,
      E: () => Gi,
      I: () => vi,
      L: () => Yi,
      c: () => Wi,
      g: () => Ri,
      h: () => li,
      k: () => Si,
      m: () => Ii,
      q: () => mi,
      u: () => Xi,
      v: () => Qi,
      w: () => di,
      z: () => Di
    });
    var ei = Ui(171);
    const Ri = "bedwarsHud:",
      Wi = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function mi(ii) {
      if ("" !== ii) return {
        "--team": (0, ei.M)(ii),
        "--teamText": (0, ei.N)(ii)
      }
    }

    function li(ii) {
      return `${(0,ei.K)(ii)} Bed`
    }

    function Gi(ii) {
      const ui = /^_?(\w+) Bed$/.exec(ii);
      return ui ? (0, ei.B)(ui[1]) : null
    }

    function Ii(ii, ui) {
      return ii(`${Ri}team_${ui}`)
    }

    function vi(ii, ui) {
      return [...ii.filter((ii => {
        let [Ui] = ii;
        return Ui === ui
      })), ...ii.filter((ii => {
        let [Ui] = ii;
        return Ui !== ui
      }))]
    }

    function Si(ii, ui) {
      return ii(`${Ri}phase_${ui}`)
    }

    function Pi(ii) {
      switch (ii) {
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

    function Di(ii) {
      return "slowerRespawns" === ii ? "hourglass" : "shield-halved"
    }
    const Zi = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Xi(ii, ui, Ui) {
      return Zi.has(ui) ? ii(`${Ri}upgrade_${ui}`, {
        level: (0, ei.F)(Ui)
      }) : ii("alarm" === ui && Ui >= 2 ? `${Ri}upgrade_recallAlarm` : `${Ri}upgrade_${ui}`)
    }

    function Qi(ii) {
      return ii.chest ? null : Wi.map((ui => {
        let Ui = 0;
        for (const Ri of ii.player) {
          var ei;
          if ((null === Ri || void 0 === Ri ? void 0 : Ri.name) === ui) Ui += null !== (ei = Ri.amount) && void 0 !== ei ? ei : 1
        }
        return Ui
      })).join(",")
    }

    function zi(ii) {
      return ii.split(",").map(Number)
    }

    function Yi(ii, ui) {
      const Ui = null === ui ? void 0 : zi(ui);
      return Object.fromEntries(Wi.map(((ui, ei) => {
        var Ri;
        const Wi = ii[ui],
          mi = null !== (Ri = null === Wi || void 0 === Wi ? void 0 : Wi.amount) && void 0 !== Ri ? Ri : 0,
          li = null === Wi || void 0 === Wi ? void 0 : Wi.inventoryAmount;
        return [ui, Ui && void 0 !== li ? Math.max(0, mi + Ui[ei] - li) : mi]
      })))
    }

    function di(ii, ui) {
      const Ui = zi(ui);
      return Wi.every(((ui, ei) => {
        var Ri;
        return (null === (Ri = ii[ui]) || void 0 === Ri ? void 0 : Ri.inventoryAmount) === Ui[ei]
      }))
    }
  },
  65327: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(171),
      Ri = Ui(42620);
    const Wi = ["Leaf Bed", "_Leaf Bed Head", ...ei.Cc.flatMap((ii => [`${ii} Bed`, `_${ii} Bed Head`, `${ii} Strongbed`, `_${ii} Strongbed Head`]))];

    function mi() {
      let ii;
      return {
        onCreate(ui) {
          ii = ui
        },
        altVetoBlocks: Wi,
        onPlayerAttemptAltAction(ui, Ui, ei, Wi, mi, li) {
          var Gi, Ii;
          if ((0, Ri.e)(ii.getMetaInfo(mi).rootName) && (!ii.isEntityInteractable(li) && (function(ii) {
              return "CubeBlock" === ii || "SlabBlock" === ii || "StairsBlock" === ii
            }(Ii = null === (Gi = ii.jK(ui)) || void 0 === Gi ? void 0 : Gi.typeObj.type) || "TwoDBlock" === Ii))) return "preventAction"
        }
      }
    }
  },
  42620: (ii, ui, Ui) => {
    function ei(ii) {
      return ii.includes("Leaf Bed")
    }

    function Ri(ii) {
      return / Bed(?: Head)?(?:\||$)/.test(ii) && !ei(ii)
    }

    function Wi(ii) {
      return ii.includes(" Strongbed")
    }

    function mi(ii) {
      return ei(ii) || Ri(ii) || Wi(ii)
    }
    Ui.d(ui, {
      e: () => mi,
      i: () => ei,
      l: () => Wi,
      p: () => Ri
    })
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);