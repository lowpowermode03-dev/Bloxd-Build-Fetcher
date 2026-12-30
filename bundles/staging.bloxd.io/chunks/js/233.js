export const id = 233;
export const ids = [233];
export const modules = {
  40100: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Pw,
      g: () => Ew,
      k: () => yw
    });
    var sw = xw(66),
      Kw = xw(486),
      ow = xw(4993),
      vw = xw(1649),
      Ow = xw(2053),
      Ww = xw(1943),
      Sw = xw(1567),
      Cw = xw(14),
      Hw = xw(1428),
      bw = xw(40106),
      mw = xw(10788),
      Dw = xw(40114);
    const Yw = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function tw(ww, dw) {
      const xw = 0 === ww.kills ? null : dw(1 === ww.kills && ww.finalKill ? "postMatch:potgFinalKill" : Yw[Math.min(ww.kills, Yw.length - 1)]);
      if (0 === ww.beds) return null !== xw && void 0 !== xw ? xw : "";
      if (null === xw) return 1 === ww.beds ? dw("postMatch:potgBedBreak") : dw("postMatch:potgBedBreaks", {
        count: String(ww.beds)
      });
      const sw = 1 === ww.beds ? dw("postMatch:potgBedBreakJoined") : dw("postMatch:potgBedBreaks", {
        count: String(ww.beds)
      });
      return dw("postMatch:potgKillsAndBeds", {
        kills: xw,
        beds: sw
      })
    }
    var Mw = xw(40122),
      nw = xw(1446);
    let Vw = null;
    const Iw = new Set;

    function Nw() {
      const ww = yw(),
        dw = function() {
          const [ww, dw] = (0, sw.useState)(Vw);
          return (0, sw.useEffect)((() => {
            const ww = () => {
              dw(Vw)
            };
            return Iw.add(ww), ww(), () => {
              Iw.delete(ww)
            }
          }), []), ww
        }(),
        xw = (0, Mw.h)(),
        Kw = (0, bw.e)(),
        {
          isUiHidden: ow
        } = (0, Cw.o)(["isUiHidden"]);
      return null === ww || dw === ww.key || xw || Kw || ow ? null : ww
    }

    function Pw() {
      const ww = Nw(),
        dw = function() {
          const {
            isTouchScreen: ww,
            menuStack: dw
          } = (0, Cw.o)(["isTouchScreen", "menuStack"]);
          return !ww && (0, Hw.j)(dw) && !(0, Hw.r)(dw, Kw.r.SHOP) && !(0, Hw.r)(dw, Kw.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: xw
        } = (0, Cw.o)(["crosshairGameView"]);
      return null === ww || !dw || xw ? null : (0, nw.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, nw.jsx)(Ew, {
          offer: ww,
          close: () => {
            ! function(ww) {
              Vw = ww;
              for (const dw of Iw) dw()
            }(ww.key)
          }
        })
      })
    }

    function yw() {
      const ww = (0, ow.l)("matchReplay");
      return null !== ww && (0, mw.f)(ww.key) ? null : ww
    }

    function Ew(ww) {
      let {
        offer: dw,
        close: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return (0, nw.jsxs)(vw.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== dw.play && (0, nw.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, nw.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: sw("postMatch:playOfTheGame", {
              name: dw.play.name
            })
          }), (0, nw.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: tw(dw.play, sw)
          })]
        }), (0, nw.jsxs)(Ow.h, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var ww, xw;
            (0, mw.m)(dw.key, null !== (ww = null === (xw = dw.play) || void 0 === xw ? void 0 : xw.playerEntityId) && void 0 !== ww ? ww : null).catch(Dw.h)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, nw.jsx)(Ww.b, {
            name: "play"
          }), " ", null !== dw.play ? sw("postMatch:watch") : sw("postMatch:watchMatch")]
        }), void 0 !== xw && (0, nw.jsx)(Ow.i, {
          className: "MatchReplayCardClose",
          onClick: xw,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  40122: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => tw,
      e: () => Mw,
      h: () => Ww,
      l: () => Cw,
      p: () => bw,
      s: () => Yw
    });
    var sw = xw(66),
      Kw = xw(1691),
      ow = xw(14);
    let vw = !1;
    const Ow = new Kw.e;

    function Ww() {
      const [ww, dw] = (0, sw.useState)(vw);
      return (0, sw.useEffect)((() => (dw(vw), Ow.add(dw))), []), ww
    }
    const Sw = 800;

    function Cw(ww) {
      return Vw(ww + Sw)
    }
    const Hw = 600;

    function bw(ww) {
      return Vw(ww + Hw)
    }
    let mw = 0,
      Dw = 0;

    function Yw(ww) {
      (0, sw.useEffect)((() => {
        if (ww) return nw(mw + 1, Dw), () => {
          nw(mw - 1, Dw)
        }
      }), [ww])
    }

    function tw(ww) {
      (0, sw.useEffect)((() => {
        if (ww) return ow.c.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          ow.c.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ww])
    }

    function Mw(ww) {
      (0, sw.useEffect)((() => {
        if (ww) return nw(mw, Dw + 1), () => {
          nw(mw, Dw - 1)
        }
      }), [ww])
    }

    function nw(ww, dw) {
      mw = ww, Dw = dw, ow.c.set({
        isUiHiddenByPostMatch: ww > 0
      });
      const xw = ww + dw > 0;
      xw !== vw && (vw = xw, Ow.forEach((ww => {
        ww(xw)
      })))
    }

    function Vw(ww) {
      const [dw, xw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        const dw = ww - performance.now();
        if (dw <= 0) return void xw(ww);
        const sw = window.setTimeout((() => {
          xw(ww)
        }), dw);
        return () => {
          window.clearTimeout(sw)
        }
      }), [ww]), dw === ww || performance.now() >= ww
    }
  },
  40114: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      h: () => Ow,
      i: () => vw
    });
    var sw = xw(1897),
      Kw = xw(10795);
    const ow = "Failed to load recording";

    function vw(ww, dw, xw) {
      var ow;
      console.error(dw), sw.NotificationProvider.showAlertPopup({
        title: ww,
        subtitle: null !== (ow = (0, Kw.g)(dw)) && void 0 !== ow ? ow : xw,
        confirmText: "OK"
      })
    }

    function Ow(ww) {
      vw(ow, ww, Kw.c.cantOpen.text)
    }
  },
  40106: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow
    });
    var sw = xw(2877),
      Kw = xw(7196);

    function ow() {
      const ww = (0, Kw.k)(),
        dw = (0, sw.j)("replay", (ww => null !== ww));
      return ww || dw
    }
  },
  42924: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw
    });
    var sw = xw(66),
      Kw = xw(13484),
      ow = xw(2877);

    function vw(ww) {
      (0, ow.e)("shotDamageToShow", ww);
      const dw = (0, sw.useRef)(ww);
      (0, sw.useLayoutEffect)((() => {
        dw.current = ww
      })), (0, sw.useEffect)((() => (0, Kw.l)((() => {
        dw.current()
      }))), [])
    }
  },
  42891: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww
    });
    var sw = xw(122),
      Kw = xw(14),
      ow = xw(2877),
      vw = xw(1838),
      Ow = xw(2125);

    function Ww() {
      const ww = (0, Ow.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: dw,
          review: xw
        } = (0, ow.k)("connectedGame");
      return () => {
        xw ? (0, Ow.navigateToHomePage)() : (0, vw.nb)((() => {
          (0, Kw.k)("inGameReplay"), ww((0, sw.c)(dw))
        }), "video_start")
      }
    }
  },
  13642: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww
    });
    var sw = xw(14),
      Kw = xw(3229),
      ow = xw(1897),
      vw = xw(1963),
      Ow = xw(7304);
    const Ww = async () => {
      if ((0, vw.i)()) {
        if (!0 !== await ow.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== sw.c.get("gameState")) return
      }
      const ww = await (0, Ow.e)();
      "stay" !== ww && "inGame" === sw.c.get("gameState") && ("save" === ww && (0, Ow.k)(), (0, Kw.f)())
    }
  },
  65672: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kx
    });
    var sw = xw(66);
    const Kw = "bedwarsLobby";
    var ow = xw(5027),
      vw = xw(65677),
      Ow = xw(1412),
      Ww = xw.n(Ow),
      Sw = xw(486),
      Cw = xw(801),
      Hw = xw(448),
      bw = xw(1417),
      mw = xw(13642),
      Dw = xw(2877),
      Yw = xw(1943),
      tw = xw(2797),
      Mw = xw(2053),
      nw = xw(1567),
      Vw = xw(65695),
      Iw = xw(65698),
      Nw = xw(2991),
      Pw = xw(42896),
      yw = xw(65707),
      Ew = xw(39939),
      fw = xw(1446);
    const Jw = "bedwarsOverlays:",
      pw = {
        void: `${Jw}diedVoid`,
        fall: `${Jw}diedFall`,
        mob: `${Jw}diedMob`,
        other: "respawnPage:youDied"
      };

    function Tw(ww, dw) {
      return ww(pw["player" === dw ? "other" : dw])
    }

    function Uw(ww, dw) {
      const [, xw, sw, Kw, ow] = dw;
      return "spectated" === xw ? "" === Kw ? ww(`${Jw}matchOver`) : ww(`${Jw}teamWins`, {
        team: (0, Ew.j)(ww, Kw)
      }) : "win" === xw ? ww(`${Jw}victory`) : 0 === sw || ow.length <= 2 ? ww(`${Jw}defeat`) : ww(`${Jw}placeTitle`, {
        place: String(sw)
      })
    }

    function iw(ww) {
      var dw;
      const xw = null === (dw = (0, yw.i)(ww, "hud").wire) || void 0 === dw ? void 0 : dw[0],
        {
          wire: sw,
          lobbyAt: Kw
        } = (0, yw.i)(ww, "roundEnd"),
        ow = (0, Pw.l)(Kw) > 0;
      return "ended" === xw && "roundEnd" === sw[0] && "spectated" !== sw[1] && ow ? sw : null
    }

    function aw(ww) {
      let {
        result: dw
      } = ww;
      const {
        t: xw
      } = (0, nw.I)(), sw = dw[3];
      return (0, fw.jsxs)("div", {
        className: Ww()("BedwarsResultHeading", {
          Won: "win" === dw[1]
        }),
        children: [(0, fw.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Uw(xw, dw)
        }), "" !== sw && (0, fw.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, Ew.l)(sw),
          children: xw(`${Jw}teamWins`, {
            team: (0, Ew.j)(xw, sw)
          })
        })]
      })
    }

    function Aw(ww) {
      let {
        team: dw,
        gone: xw = !1
      } = ww;
      return (0, fw.jsx)("span", {
        className: Ww()("BedwarsBedIcon", {
          Gone: xw
        }),
        children: (0, fw.jsx)(Nw.e, {
          itemName: (0, Ew.f)(dw),
          amount: 0
        })
      })
    }

    function jw(ww) {
      var dw;
      let {
        store: xw,
        titleKey: sw
      } = ww;
      const {
        t: Kw
      } = (0, nw.I)(), vw = (0, yw.i)(xw, "leaderboard"), Ow = (0, yw.i)(xw, "spectators"), Cw = (0, Iw.r)(), [, Hw = "", Dw = "", tw = "", , Nw = []] = null !== (dw = (0, yw.i)(xw, "hud").wire) && void 0 !== dw ? dw : [], Pw = Nw.filter((ww => ww[3] > 0)), pw = (0, Ew.E)(Pw, tw);
      return (0, fw.jsx)(Vw.g, {
        titleId: "bedwarsBoardTitle",
        title: Kw(`${Jw}${sw}`),
        className: Ww()("BedwarsBoard", {
          BedwarsBoardCols3: qw(Nw.length)
        }),
        leading: (0, fw.jsxs)(Mw.P, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, mw.d)()
          },
          children: [(0, fw.jsx)(Yw.b, {
            name: "arrow-left"
          }), " ", Kw(`${Jw}leave`)]
        }),
        meta: (0, fw.jsxs)(fw.Fragment, {
          children: [Hw && (0, fw.jsx)("span", {
            children: Hw
          }), Dw && (0, fw.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Dw
          })]
        }),
        footer: (0, fw.jsxs)(fw.Fragment, {
          children: [(0, fw.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Ow.length > 0 && (0, fw.jsxs)(fw.Fragment, {
              children: [(0, fw.jsx)(Yw.b, {
                name: "eye"
              }), " ", Kw(`${Jw}watching`, {
                count: Ow.length
              }), " ", (0, fw.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Ow.map(Cw).join(", ")
              })]
            })
          }), (0, fw.jsx)(Mw.f, {
            onClick: () => {
              (0, ow.m)(), bw.f.openPage(Sw.r.LOBBY_LEADERBOARD)
            },
            children: Kw(`${Jw}lobbyAndPlayers`)
          })]
        }),
        children: pw.map((ww => (0, fw.jsx)(hw, {
          team: ww,
          mine: ww[0] === tw,
          rows: vw.filter((dw => dw[2] === ww[0]))
        }, ww[0])))
      })
    }

    function hw(ww) {
      let {
        team: [dw, xw, sw, , Kw],
        mine: ow,
        rows: vw
      } = ww;
      const {
        t: Ow
      } = (0, nw.I)(), Sw = (0, Iw.r)(), Cw = (0, Iw.j)(), Hw = (0, Dw.k)("lobbyLeaderboardRows"), bw = (0, Dw.k)("players"), mw = [{
        key: "name",
        header: (0, fw.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, fw.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, fw.jsx)(Aw, {
              team: dw,
              gone: "gone" === xw
            }), (0, Ew.j)(Ow, dw), ow && (0, fw.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Ow(`${Jw}you`)]
            })]
          }), (0, fw.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== xw && (0, fw.jsxs)(fw.Fragment, {
              children: [(0, fw.jsx)(Yw.b, {
                name: "check"
              }), " ", Ow(`${Jw}bed`)]
            }), "gone" === xw && !Kw && Ow(`${Jw}alive`, {
              players: String(sw)
            }), "gone" === xw && Kw && Ow(`${Jw}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, fw.jsx)("abbr", {
          title: Ow(`${Jw}kills`),
          children: Ow(`${Jw}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, fw.jsx)("abbr", {
          title: Ow(`${Jw}finalKills`),
          children: Ow(`${Jw}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, fw.jsx)("abbr", {
          title: Ow(`${Jw}bedsBroken`),
          children: Ow(`${Jw}bedsShort`)
        })
      }];
      return (0, fw.jsx)(Vw.c, {
        card: !0,
        className: Ww()("BedwarsBoardCard", {
          Mine: ow
        }),
        columns: mw,
        teamStyle: (0, Ew.l)(dw),
        rows: vw,
        getRowKey: ww => ww[0],
        renderRow: ww => {
          let [dw, xw, , sw, Kw, ow, vw] = ww;
          return (0, fw.jsx)(Vw.b, {
            playerId: dw,
            name: uw(bw.byId[dw], Sw(xw)),
            mine: dw === Cw,
            dead: "alive" !== vw,
            note: rw(Hw[dw]),
            values: [sw, Kw, ow]
          })
        }
      })
    }

    function qw(ww) {
      return 3 === ww || 5 === ww || 6 === ww
    }

    function uw(ww, dw) {
      var xw;
      if ((null === ww || void 0 === ww ? void 0 : ww.name) !== dw) return dw;
      const sw = null === (xw = ww.cosmetics) || void 0 === xw ? void 0 : xw.nameColour;
      return (0, fw.jsx)(tw.c, {
        text: (0, Cw.s)(ww.ranks, dw, sw === Hw.b ? void 0 : sw)
      })
    }

    function rw(ww) {
      var dw, xw;
      const sw = null === ww || void 0 === ww || null === (dw = ww.values) || void 0 === dw ? void 0 : dw.rank,
        Kw = null === ww || void 0 === ww || null === (xw = ww.values) || void 0 === xw ? void 0 : xw.mmrDisplay;
      return void 0 === sw || void 0 === Kw ? null : (0, fw.jsxs)(fw.Fragment, {
        children: [(0, fw.jsx)(tw.c, {
          text: sw
        }), " \xb7 ", (0, fw.jsx)(tw.c, {
          text: Kw
        })]
      })
    }
    var lw = xw(65709);
    const kw = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Qw(ww) {
      return `bedwars:${ww}`
    }
    class Rw extends yw.e {
      constructor() {
        super(Qw, {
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
      qb(ww, dw) {
        switch (ww) {
          case "bedwarsHud":
            return this.receiveHud(dw), !0;
          case Kw: {
            const ww = dw;
            return this.set("lobby", {
              wire: ww,
              startsAt: "lobby" === ww[0] ? (0, lw.c)(ww[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ww = dw;
            return this.set("roundEnd", {
              wire: ww,
              lobbyAt: "roundEnd" === ww[0] ? performance.now() + ww[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ww, xw] = dw;
            return this.set("leaderboard", ww), this.set("spectators", xw), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(dw), !0;
          default:
            return !1
        }
      }
      receiveHud(ww) {
        var dw, xw;
        const sw = this.get("hud"),
          Kw = (null === (dw = sw.wire) || void 0 === dw ? void 0 : dw[0]) === ww[0];
        if (sw.wire && !Kw && "lobby" === ww[0]) {
          for (const ww of kw) this.set(ww, null);
          this.set("eliminations", [])
        }
        const ow = new Map(Kw && sw.wire ? sw.wire[6].map(((ww, dw) => {
            let [xw] = ww;
            return [xw, sw.scheduleAt[dw]]
          })) : []),
          [vw, Ow] = ww[7],
          Ww = ww[8],
          Sw = Kw ? null === (xw = sw.wire) || void 0 === xw ? void 0 : xw[8] : null,
          Cw = null !== Ww && (null === Sw || void 0 === Sw ? void 0 : Sw[0]) === Ww[0] && Sw[1] === Ww[1];
        this.set("hud", {
          wire: ww,
          scheduleAt: ww[6].map((ww => {
            var dw;
            let [xw, sw] = ww;
            return (0, lw.c)(sw, null !== (dw = ow.get(xw)) && void 0 !== dw ? dw : 0)
          })),
          shrinkAt: "scheduled" === vw ? (0, lw.c)(Ow, sw.shrinkAt) : 0,
          matchEventAt: null === Ww ? 0 : (0, lw.c)(Ww[2], Cw ? sw.matchEventAt : 0)
        })
      }
      receiveEvent(ww) {
        switch (ww[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(ww)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(ww));
            break;
          case "teamEliminated": {
            const dw = this.entry(ww);
            this.set("teamEliminated", dw), this.set("eliminations", [...this.get("eliminations"), dw]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(ww));
            break;
          case "alarm":
            this.set("alarm", this.entry(ww));
            break;
          case "death":
            this.set("death", this.entry(ww))
        }
      }
    }
    var zw = xw(65711),
      ew = xw(65716),
      Gw = xw(65728);

    function Fw(ww) {
      let {
        store: dw,
        votes: xw,
        mode: sw
      } = ww;
      const Kw = (0, yw.i)(dw, "lobby");
      if ("lobby" !== Kw.wire[0]) return null;
      const ow = Kw.wire;
      return (0, fw.jsx)(zw.e, {
        status: (0, fw.jsx)(Zw, {
          wire: ow,
          startsAt: Kw.startsAt
        }),
        cards: ow[7].length > 0 && (0, fw.jsx)(Gw.b, {
          maps: ow[7],
          myVoteWeight: ow[8],
          mapAdd: ow[9],
          votes: xw,
          imageDir: sw.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: ww => "" === ww ? null : ww
        })
      })
    }
    const Zw = (0, sw.memo)((function(ww) {
      let {
        wire: dw,
        startsAt: xw
      } = ww;
      const [, sw, , Kw, ow, vw, Ow] = dw, {
        t: Ww
      } = (0, nw.I)();
      return (0, fw.jsxs)(ew.k, {
        waiting: "waiting" === sw,
        startsAt: xw,
        children: [vw.length > 0 && (0, fw.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, fw.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: vw.map((ww => {
              let [dw, xw, sw] = ww;
              return (0, fw.jsx)(ew.e, {
                className: "BedwarsLobbyPad",
                label: Ow === dw ? (0, Ew.j)(Ww, dw) : void 0,
                title: (0, Ew.j)(Ww, dw),
                count: xw,
                cap: sw,
                mine: Ow === dw,
                style: (0, Ew.l)(dw)
              }, dw)
            }))
          }), (0, fw.jsx)(ew.n, {
            onPad: "" !== Ow
          })]
        }), 0 === vw.length && (0, fw.jsx)(ew.i, {
          count: Kw,
          max: ow
        })]
      })
    }));
    var Xw = xw(2038),
      Bw = xw(42810),
      Lw = xw(14),
      gw = xw(2973),
      wd = xw(1649),
      dd = xw(7265),
      xd = xw(1470),
      sd = xw(1189),
      Kd = xw(65730),
      od = xw(65718);
    const vd = "--bedwarsStatusEnd",
      Od = "data-bedwars-beside";
    var Wd = xw(65733);

    function Sd(ww) {
      let {
        moments: dw
      } = ww;
      const {
        t: xw
      } = (0, nw.I)(), {
        isTouchScreen: sw
      } = (0, Lw.o)(["isTouchScreen"]), {
        bedLost: Kw,
        stamp: ow
      } = dw;
      return (0, fw.jsxs)(fw.Fragment, {
        children: [null !== Kw && (0, fw.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Kw), null !== ow && (0, fw.jsx)(Wd.c, {
          place: sw ? "BelowCrosshair" : "OverHotbar",
          children: (0, fw.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, fw.jsxs)(wd.e, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, fw.jsx)(Yw.b, {
                name: "skull"
              }), xw(`${Ew.d}finalKill`)]
            }), (0, fw.jsx)("span", {
              className: "SmallTextBold",
              children: ow.victimName
            })]
          }, ow.id)
        })]
      })
    }

    function Cd(ww) {
      let {
        myTeam: dw
      } = ww;
      const {
        t: xw
      } = (0, nw.I)();
      return (0, fw.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, fw.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, fw.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, fw.jsx)(Nw.e, {
              itemName: (0, Ew.f)(dw),
              amount: 0
            })
          }), xw(`${Ew.d}yourBedDestroyed`)]
        }), (0, fw.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: xw(`${Ew.d}noMoreRespawns`)
        })]
      })
    }

    function Hd(ww) {
      var dw;
      let {
        hud: xw,
        wire: Kw,
        moments: ow,
        matchEvents: vw,
        onToastsUnder: Ow
      } = ww;
      const [Sw, Cw] = (0, sw.useState)(null), [Hw, bw] = (0, sw.useState)(null), {
        top: mw
      } = (0, dd._)(Hw, Sw), {
        isTouchScreen: Dw
      } = (0, Lw.o)(["isTouchScreen"]), Yw = (0, sd.j)(xd.h) && Dw, [, , , tw, , Mw, nw, Vw, Iw] = Kw, Nw = (0, sd.j)(xd.o) && Dw && 2 === Mw.length;
      (0, Kd.d)(Hw, Nw ? null : mw),
      function(ww, dw) {
        const xw = null !== ww;
        (0, sw.useLayoutEffect)((() => xw ? (0, Bw.D)() : void 0), [xw]), (0, sw.useLayoutEffect)((() => {
          if (!ww) return;
          const dw = [...ww.querySelectorAll(".BedwarsTeamStrip, .BedwarsPhaseRow")];
          let xw = 0;
          const sw = () => {
              xw = Math.max(xw, ...dw.map((ww => Math.ceil(ww.getBoundingClientRect().right)))), document.body.style.setProperty(vd, `${xw}px`)
            },
            Kw = () => {
              xw = 0, sw()
            };
          document.body.toggleAttribute(Od, !0), sw();
          const ow = new ResizeObserver(sw);
          for (const ww of dw) ow.observe(ww);
          return window.addEventListener("resize", Kw), () => {
            ow.disconnect(), window.removeEventListener("resize", Kw), document.body.toggleAttribute(Od, !1), document.body.style.removeProperty(vd)
          }
        }), [ww, dw])
      }(Nw ? Hw : null, null === (dw = nw[0]) || void 0 === dw ? void 0 : dw[0]), (0, od.e)(Hw, mw, Ow);
      const Pw = null !== ow.toast && (0, fw.jsx)(cd, {
          toast: ow.toast
        }, `toast-${ow.toast.id}`),
        yw = "scheduled" === Vw[0] && (0 === nw.length || xw.shrinkAt < xw.scheduleAt[0]);
      return (0, fw.jsxs)("div", {
        ref: Cw,
        className: "BedwarsTopHud",
        style: null === mw ? void 0 : {
          top: mw
        },
        children: [(0, fw.jsxs)("div", {
          ref: bw,
          className: Ww()("BedwarsTopStatus", {
            Beside: Nw
          }),
          children: [(0, fw.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, Ew.E)(Mw, tw).map((ww => (0, fw.jsx)(bd, {
              team: ww,
              mine: ww[0] === tw,
              flashing: ow.flashes.has(ww[0])
            }, ww[0])))
          }), (0, fw.jsxs)("div", {
            className: Ww()("BedwarsPhaseRow", {
              Events: vw
            }),
            children: [nw.length > 0 && !yw && (0, fw.jsx)(md, {
              phase: nw[0][0],
              endsAt: xw.scheduleAt[0]
            }), "collapsing" === Vw[0] && (0, fw.jsx)(Yd, {
              endsAt: 0
            }), yw && (0, fw.jsx)(Yd, {
              endsAt: xw.shrinkAt
            }), null !== Iw && (0, fw.jsx)(Dd, {
              matchEvent: Iw,
              endsAt: xw.matchEventAt
            })]
          }), Yw && (0, fw.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, fw.jsx)(cd, {
              toast: td,
              sizer: !0
            }), Pw]
          })]
        }), null !== ow.bedLost && (0, fw.jsx)(Cd, {
          myTeam: tw
        }, `bed-${ow.bedLost}`), !Yw && Pw]
      })
    }

    function bd(ww) {
      let {
        team: dw,
        mine: xw,
        flashing: sw
      } = ww;
      const {
        t: Kw
      } = (0, nw.I)(), {
        isTouchScreen: ow
      } = (0, Lw.o)(["isTouchScreen"]), [vw, Ow, Sw, Cw, Hw] = dw, bw = "gone" !== Ow;
      return (0, fw.jsxs)(wd.e, {
        level: 3,
        className: Ww()("BedwarsTeamChip", {
          Mine: xw,
          Out: Hw,
          NoBed: !bw && !Hw,
          Flash: sw
        }),
        style: (0, Ew.l)(vw),
        children: [Hw && (0, fw.jsx)(Yw.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !Hw && bw && (0, fw.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, fw.jsx)(Nw.e, {
            itemName: (0, Ew.f)(vw),
            amount: 0
          })
        }), !Hw && !bw && (0, fw.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Sw
        }), !Hw && Cw > 1 && (0, fw.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Cw
          }, ((ww, dw) => (0, fw.jsx)("i", {
            className: Ww()({
              On: dw < Sw
            })
          }, dw)))
        }), xw && !ow && (0, fw.jsx)("span", {
          className: "BedwarsYouTag",
          children: Kw(`${Ew.d}you`)
        })]
      })
    }

    function md(ww) {
      let {
        phase: dw,
        endsAt: xw
      } = ww;
      const {
        t: sw
      } = (0, nw.I)(), Kw = (0, Pw.l)(xw), ow = (0, Ew.y)(dw);
      return (0, fw.jsxs)(wd.e, {
        level: 3,
        surface: "hud",
        className: Ww()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === dw,
          Pulse: Kw <= 10
        }),
        children: [null !== ow && (0, fw.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, fw.jsx)(Nw.e, {
            itemName: ow,
            amount: 0
          })
        }), null === ow && (0, fw.jsx)(Yw.b, {
          name: (0, Ew.v)(dw),
          className: "BedwarsPhaseIcon"
        }), (0, fw.jsx)("span", {
          children: (0, Ew.i)(sw, dw)
        }), (0, fw.jsx)("b", {
          children: (0, Pw.d)(Kw)
        })]
      })
    }

    function Dd(ww) {
      let {
        matchEvent: dw,
        endsAt: xw
      } = ww;
      const {
        t: sw
      } = (0, nw.I)(), Kw = (0, Pw.l)(xw), [ow, vw, , Ow, Sw] = dw, Cw = sw(`${Ew.d}matchEvent_${ow}`), Hw = "running" === vw;
      return (0, fw.jsxs)(wd.e, {
        level: 3,
        surface: "hud",
        className: Ww()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !Hw && Kw <= 10
        }),
        style: {
          "--event": Sw
        },
        children: [(0, fw.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, fw.jsx)(gw.e, {
            icon: Ow,
            style: {
              color: Sw,
              fontSize: "1em"
            }
          })
        }), !Hw && (0, fw.jsx)("span", {
          children: sw(`${Ew.d}matchEventIn`, {
            name: Cw
          })
        }), Hw && (0, fw.jsxs)(fw.Fragment, {
          children: [(0, fw.jsx)("span", {
            className: "BedwarsEventName",
            children: Cw
          }), (0, fw.jsx)(Yw.b, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, fw.jsx)("span", {
            className: "BedwarsEventSafe",
            children: sw(`${Ew.d}bedsSafe`)
          })]
        }), (0, fw.jsx)("b", {
          children: (0, Pw.d)(Kw)
        })]
      })
    }

    function Yd(ww) {
      let {
        endsAt: dw
      } = ww;
      const {
        t: xw
      } = (0, nw.I)(), sw = (0, Pw.l)(dw);
      return (0, fw.jsxs)(wd.e, {
        level: 3,
        surface: "hud",
        className: Ww()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== dw && sw <= 10
        }),
        children: [(0, fw.jsx)(Yw.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, fw.jsx)("span", {
          children: xw(0 === dw ? `${Ew.d}arenaCollapsing` : `${Ew.d}arenaCollapse`)
        }), 0 !== dw && (0, fw.jsx)("b", {
          children: (0, Pw.d)(sw)
        })]
      })
    }
    const td = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, Ew.f)("Red"),
      title: "\xa0",
      sub: ""
    };

    function cd(ww) {
      let {
        toast: dw,
        sizer: xw = !1
      } = ww;
      const {
        accent: sw,
        iconItem: Kw,
        icon: ow = "arrow-up",
        title: vw,
        sub: Ow
      } = dw, Sw = "team" in sw ? sw.team : null;
      return (0, fw.jsxs)(wd.e, {
        level: 3,
        surface: "hud",
        className: Ww()("BedwarsToast SmallTextBold", "tone" in sw ? sw.tone : "Team", {
          BedwarsToastSizer: xw
        }),
        style: null === Sw ? void 0 : (0, Ew.l)(Sw),
        "aria-hidden": xw || void 0,
        children: [null !== Kw && (0, fw.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, fw.jsx)(Nw.e, {
            itemName: Kw,
            amount: 0
          })
        }), null === Kw && (0, fw.jsx)(Yw.b, {
          name: ow,
          className: "BedwarsToastIcon"
        }), (0, fw.jsx)("span", {
          className: "BedwarsToastTitle",
          children: vw
        }), "" !== Ow && (0, fw.jsx)("span", {
          className: "BedwarsToastSub",
          children: Ow
        })]
      })
    }
    var Md = xw(1428),
      nd = xw(4993),
      Vd = xw(42888),
      Id = xw(65740);
    const Nd = "BedwarsWalletAboveBars";
    let Pd = 1;

    function yd() {
      const ww = (0, nd.l)("currencyAmounts");
      return ww ? (0, fw.jsx)(Vd.h, {
        placement: "statBars",
        children: (0, fw.jsx)(Ed, {
          currencies: ww
        })
      }) : null
    }

    function Ed(ww) {
      let {
        currencies: dw
      } = ww;
      const [xw, Kw] = (0, sw.useState)(null), [ow, vw] = (0, sw.useState)(null), Ow = function(ww, dw) {
        const [xw, Kw] = (0, sw.useState)(!1);
        return (0, sw.useLayoutEffect)((() => {
          const xw = null === ww || void 0 === ww ? void 0 : ww.closest(".BottomScreenStatBarList");
          if (!ww || !dw || !xw) return;
          const sw = () => {
            const sw = xw.getBoundingClientRect(),
              ow = xw.querySelector(".BottomScreenStatBarWrapper"),
              vw = sw.left + dw.getBoundingClientRect().width,
              Ow = ow ? ow.getBoundingClientRect().left - 8 : sw.right;
            Kw(Ow - vw < ww.scrollWidth)
          };
          sw();
          const ow = new ResizeObserver(sw);
          ow.observe(xw), ow.observe(ww), ow.observe(dw);
          const vw = new MutationObserver(sw);
          return vw.observe(xw, {
            childList: !0
          }), () => {
            ow.disconnect(), vw.disconnect()
          }
        }), [ww, dw]), (0, sw.useEffect)((() => (document.body.classList.toggle(Nd, xw), () => {
          document.body.classList.remove(Nd)
        })), [xw]), xw
      }(xw, ow), Cw = function(ww) {
        const dw = (0, Dw.j)("inventory", Ew.r),
          xw = (0, sw.useRef)(!1);
        null === dw ? xw.current = !1 : !xw.current && (0, Ew.s)(ww, dw) && (xw.current = !0);
        const Kw = xw.current ? dw : null;
        return (0, sw.useMemo)((() => (0, Ew.G)(ww, Kw)), [ww, Kw])
      }(dw), Hw = function(ww) {
        var dw, xw;
        const Kw = (0, Md.r)((0, bw.o)(), Sw.r.SHOP),
          [ow, vw] = (0, sw.useState)([]),
          Ow = (0, sw.useRef)({}),
          Ww = (0, sw.useRef)({}),
          Cw = (0, sw.useRef)(0);
        (0, sw.useEffect)((() => {
          let dw = !1;
          for (const sw of Ew.c) {
            const ow = ww[sw],
              vw = Ow.current[sw];
            var xw;
            if (Ow.current[sw] = ow, void 0 !== vw && ow > vw && !Kw) Ww.current[sw] = (null !== (xw = Ww.current[sw]) && void 0 !== xw ? xw : 0) + ow - vw, dw = !0
          }
          dw && (window.clearTimeout(Cw.current), Cw.current = window.setTimeout((() => {
            const ww = performance.now(),
              dw = Ew.c.flatMap((dw => {
                var xw;
                const sw = null !== (xw = Ww.current[dw]) && void 0 !== xw ? xw : 0;
                return sw > 0 ? [{
                  id: Pd++,
                  currency: dw,
                  amount: sw,
                  until: ww + 1200
                }] : []
              }));
            Ww.current = {}, vw((xw => [...xw.filter((dw => {
              let {
                until: xw
              } = dw;
              return xw > ww
            })), ...dw]))
          }), 600))
        }), [ww, Kw]), (0, sw.useEffect)((() => () => {
          window.clearTimeout(Cw.current)
        }), []);
        const Hw = performance.now(),
          mw = ow.filter((ww => {
            let {
              until: dw
            } = ww;
            return dw > Hw
          }));
        return (0, Id.e)(null !== (dw = null === (xw = mw[0]) || void 0 === xw ? void 0 : xw.until) && void 0 !== dw ? dw : 0), mw
      }((0, sw.useMemo)((() => (0, Ew.G)(dw, null)), [dw]));
      return (0, fw.jsxs)(fw.Fragment, {
        children: [(0, fw.jsx)("span", {
          ref: vw,
          className: "BedwarsWalletReach"
        }), (0, fw.jsx)("div", {
          ref: Kw,
          className: Ww()("BedwarsWallet", {
            AboveBars: Ow
          }),
          children: Ew.c.map((ww => {
            const dw = Cw[ww];
            return (0, fw.jsxs)(wd.e, {
              level: 3,
              surface: "hud",
              className: Ww()("BedwarsWalletChip", {
                Zero: 0 === dw
              }),
              children: [(0, fw.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, fw.jsx)(Nw.e, {
                  itemName: ww,
                  amount: 0
                })
              }), (0, fw.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: dw
              }), Hw.filter((dw => dw.currency === ww)).map((ww => (0, fw.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ww.amount}`
              }, ww.id)))]
            }, ww)
          }))
        })]
      })
    }
    var fd = xw(42924),
      Jd = xw(65748);
    const pd = {
      shown: null,
      waiting: []
    };

    function Td(ww) {
      if (ww.length <= 4) return ww;
      const dw = ww.reduce(((ww, dw) => dw.at < ww.at ? dw : ww));
      return ww.filter((ww => ww !== dw))
    }
    let Ud = 1;

    function Ad(ww, dw) {
      var xw, Kw;
      const {
        t: ow
      } = (0, nw.I)(), vw = (0, Iw.r)(), Ow = (0, Iw.j)(), [Ww, Sw] = (0, sw.useState)(pd), Cw = (0, sw.useRef)(0), Hw = (0, sw.useRef)(0);
      (0, sw.useEffect)((() => {
        if (dw) return () => {
          Hw.current = performance.now()
        }
      }), [dw]);
      const [, bw] = (0, sw.useReducer)((ww => ww + 1), 0), [mw, Yw] = (0, sw.useState)(new Map), [tw, Mw] = (0, sw.useState)(null), [Vw, Nw] = (0, sw.useState)(null), Pw = (0, sw.useRef)(null);
      Pw.current ??= jd(ww.get("hud"));
      const yw = ww => {
        const dw = performance.now();
        Sw((xw => function(ww, dw) {
          return {
            ...ww,
            waiting: Td([...ww.waiting, dw])
          }
        }(xw, {
          ...ww,
          id: Ud++,
          at: dw
        })))
      };
      (0, fd.e)((() => {
        const ww = performance.now(),
          dw = Cw.current <= ww;
        Cw.current = ww + 4e3, dw && bw()
      }));
      const fw = ww => {
          Yw((dw => new Map(dw).set(ww, performance.now() + 1600)))
        },
        pw = (0, sw.useRef)(null);
      (0, Dw.e)("localPlayerAliveSet", (dw => {
        var xw;
        if (!dw) return void(pw.current ??= performance.now());
        const sw = ww.get("death"),
          Kw = pw.current;
        if (pw.current = null, null === Kw || !sw || !(0, Jd.c)(sw.at, Kw)) return;
        const [, Ow, Ww, Hw, bw, mw, , , Dw] = sw.wire;
        if (Dw || "match" !== (null === (xw = ww.get("hud").wire) || void 0 === xw ? void 0 : xw[0])) return;
        const Yw = "player" === Ow && "" !== Ww,
          tw = {
            id: Ud++,
            at: performance.now(),
            accent: Yw ? {
              team: bw
            } : {
              tone: "Red"
            },
            iconItem: Yw && "" !== mw ? mw : null,
            icon: "skull",
            title: Yw ? ow("respawnPage:killedBy", {
              name: vw(Hw)
            }) : Tw(ow, Ow),
            sub: Yw ? mw : "" === Hw ? "" : ow(`${Jw}lastHitBy`, {
              name: vw(Hw)
            })
          };
        Cw.current = 0, Sw((ww => function(ww, dw) {
          return {
            shown: {
              toast: dw,
              until: dw.at + 3e3
            },
            waiting: ww.waiting
          }
        }(ww, tw)))
      })), (0, Xw.h)(Qw("bedDestroyed"), (ww => {
        if (!ww) return;
        const [, dw, xw, , sw, , Kw] = ww.wire;
        Kw ? Mw({
          until: performance.now() + 2500,
          value: ww.seq
        }) : (fw(dw), "phase" !== xw && yw({
          accent: {
            team: dw
          },
          iconItem: (0, Ew.f)(dw),
          title: ow(`${Ew.d}bedDestroyed`, {
            team: (0, Ew.j)(ow, dw)
          }),
          sub: "" === sw ? "" : ow(`${Ew.d}byPlayer`, {
            name: vw(sw)
          })
        }))
      })), (0, Xw.h)(Qw("teamEliminated"), (dw => {
        var xw;
        const sw = null === (xw = ww.get("hud").wire) || void 0 === xw ? void 0 : xw[3];
        if (!dw || dw.wire[1] === sw) return;
        const Kw = dw.wire[1];
        fw(Kw), yw({
          accent: {
            team: Kw
          },
          iconItem: (0, Ew.f)(Kw),
          title: ow(`${Ew.d}teamEliminated`, {
            team: (0, Ew.j)(ow, Kw)
          }),
          sub: ""
        })
      })), (0, Xw.h)(Qw("finalKills"), (ww => {
        const dw = ww.at(-1);
        dw && dw.wire[1] === Ow && Nw({
          until: performance.now() + 1800,
          value: {
            id: dw.seq,
            victimName: vw(dw.wire[5])
          }
        })
      })), (0, Xw.h)(Qw("upgrade"), (ww => {
        if (!ww) return;
        const [, dw, xw, sw, Kw] = ww.wire;
        if (dw === Ow) return;
        const Ww = (0, Ew.p)(ow, sw, Kw);
        yw({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === dw ? ow(`${Ew.d}upgradeFree`, {
            upgrade: Ww
          }) : ow(`${Ew.d}upgradeBought`, {
            name: vw(xw),
            upgrade: Ww
          }),
          sub: ""
        })
      })), (0, Xw.h)(Qw("hud"), (ww => {
        var dw;
        const xw = jd(ww),
          sw = performance.now();
        if ("match" === (null === (dw = ww.wire) || void 0 === dw ? void 0 : dw[0]))
          for (const [vw, Ow] of null !== (Kw = Pw.current) && void 0 !== Kw ? Kw : []) {
            var Kw;
            !xw.has(vw) && Ow <= sw + 2e3 && yw({
              accent: {
                tone: "bedsGone" === vw ? "Red" : "Cyan"
              },
              iconItem: (0, Ew.y)(vw),
              title: (0, Ew.i)(ow, vw),
              sub: ow(`${Ew.d}phaseReached_${vw}`)
            })
          }
        Pw.current = xw
      }));
      const Uw = performance.now(),
        iw = Cw.current > Uw,
        aw = iw || dw,
        {
          shown: Aw
        } = Ww,
        jw = null !== Aw && Aw.until > Uw;
      (0, sw.useEffect)((() => {
        const ww = performance.now();
        Sw((xw => function(ww, dw, xw) {
          const {
            shown: sw,
            waiting: Kw
          } = ww, ow = null !== sw && sw.until > dw;
          if (xw > dw) return ow ? {
            shown: null,
            waiting: Td([sw.toast, ...Kw])
          } : ww;
          if (ow) return ww;
          const vw = Kw.filter((ww => {
            let {
              at: sw
            } = ww;
            return dw - Math.max(sw, xw) < 15e3
          }));
          if (0 === vw.length) return null === sw && 0 === Kw.length ? ww : pd;
          const [Ow, ...Ww] = vw;
          return {
            shown: {
              toast: Ow,
              until: dw + (Ww.length > 0 ? 2e3 : 3e3)
            },
            waiting: Ww
          }
        }(xw, ww, dw ? 1 / 0 : Math.max(Cw.current, Hw.current))))
      }), [Ww, jw, iw, dw]);
      const hw = new Map([...mw].filter((ww => {
          let [, dw] = ww;
          return dw > Uw
        }))),
        qw = [jw ? Aw.until : 0, ...hw.values(), null !== (xw = null === tw || void 0 === tw ? void 0 : tw.until) && void 0 !== xw ? xw : 0, null !== (Kw = null === Vw || void 0 === Vw ? void 0 : Vw.until) && void 0 !== Kw ? Kw : 0, iw && Ww.waiting.length > 0 ? Cw.current : 0].filter((ww => ww > Uw));
      return (0, Id.e)(qw.length > 0 ? Math.min(...qw) : 0), {
        toast: jw && !aw ? Aw.toast : null,
        flashes: hw,
        bedLost: tw && tw.until > Uw ? tw.value : null,
        stamp: Vw && Vw.until > Uw ? Vw.value : null
      }
    }

    function jd(ww) {
      var dw, xw;
      return new Map((null !== (dw = null === (xw = ww.wire) || void 0 === xw ? void 0 : xw[6]) && void 0 !== dw ? dw : []).map(((dw, xw) => {
        let [sw] = dw;
        return [sw, ww.scheduleAt[xw]]
      })))
    }

    function hd(ww) {
      let {
        store: dw,
        mode: xw
      } = ww;
      const Kw = (0, yw.i)(dw, "hud"),
        ow = (0, Iw.n)(),
        [vw, Ow] = (0, sw.useState)(!1),
        Ww = Ad(dw, vw),
        {
          t: Sw
        } = (0, nw.I)();
      ! function(ww, dw) {
        (0, sw.useEffect)((() => (0, Bw.z)({
          mark: (xw, sw) => function(ww, dw, xw, sw) {
            const Kw = null === dw.victim.id ? (0, Ew.C)(dw.withItem) : null;
            if (null !== Kw) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: sw(`${Ew.d}bedRow`, {
                team: (0, Ew.j)(sw, Kw)
              })
            };
            const ow = dw.killer.id !== dw.victim.id && ww.get("leaderboard").some((ww => {
              let [xw] = ww;
              return xw === dw.killer.id
            }));
            return ww.get("finalKills").some((ww => {
              let {
                at: sw,
                wire: Kw
              } = ww;
              return Kw[4] === dw.victim.id && (!ow || Kw[1] === dw.killer.id) && Math.abs(sw - xw) < 1e3
            })) ? {
              tag: sw(`${Ew.d}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ww, xw, sw, dw)
        })), [ww, dw]), (0, Xw.h)(Qw("finalKills"), Bw.s)
      }(dw, Sw);
      const Cw = Kw.wire;
      if (!Cw || "match" !== Cw[0] || ow) return null;
      const Hw = Cw[4];
      return (0, fw.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, fw.jsx)(Hd, {
          hud: Kw,
          wire: Cw,
          moments: Ww,
          matchEvents: xw.matchEvents,
          onToastsUnder: Ow
        }), !Hw && (0, fw.jsxs)(fw.Fragment, {
          children: [xw.wallet && (0, fw.jsx)(yd, {}), (0, fw.jsx)(Sd, {
            moments: Ww
          })]
        })]
      })
    }
    var qd = xw(65751),
      ud = xw(40122),
      rd = xw(65755);

    function ld(ww) {
      var dw;
      let {
        store: xw,
        state: sw,
        noTierLossKey: Kw
      } = ww;
      const {
        t: ow
      } = (0, nw.I)(), vw = (0, Iw.r)(), Ow = (0, Jd.f)((0, yw.i)(xw, "death"), sw.alive), Sw = (0, yw.i)(xw, "hud").wire, Cw = iw(xw);
      (0, ud.e)(sw.showing);
      const [, Hw = "other", bw = "", mw = "", Dw = "", Yw = "", tw = []] = null !== Ow && void 0 !== Ow ? Ow : [], Mw = "player" === Hw && "" !== bw, Vw = null === Sw || void 0 === Sw || null === (dw = Sw[5].find((ww => {
        let [dw] = ww;
        return dw === Sw[3]
      }))) || void 0 === dw ? void 0 : dw[1], Pw = Mw && (0, fw.jsxs)(fw.Fragment, {
        children: [Yw && (0, fw.jsxs)(fw.Fragment, {
          children: [(0, fw.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, fw.jsx)(Nw.e, {
              itemName: Yw,
              amount: 0
            })
          }), (0, fw.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: Yw
          }), (0, fw.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, fw.jsx)(Aw, {
          team: Dw
        }), (0, fw.jsx)("span", {
          children: (0, Ew.j)(ow, Dw)
        })]
      }), pw = !Mw && "" !== mw && ow(`${Jw}lastHitBy`, {
        name: vw(mw)
      });
      return (0, fw.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Mw ? (0, Ew.l)(Dw) : void 0,
        children: [Cw && (0, fw.jsx)(wd.e, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, fw.jsx)(aw, {
            result: Cw
          })
        }), (0, fw.jsx)(rd.b, {
          killerId: Mw ? bw : null,
          eyebrow: Mw && ow(`${Jw}killedBy`),
          title: Mw ? vw(mw) : Tw(ow, Hw),
          detail: Pw || pw,
          state: sw
        }), (0, fw.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Sw && Vw && (0, fw.jsxs)(wd.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: Ww()("BedwarsDeathChip SmallTextBold", "gone" === Vw ? "Bad" : "Good"),
            children: [(0, fw.jsx)(Aw, {
              team: Sw[3],
              gone: "gone" === Vw
            }), ow("gone" === Vw ? `${Jw}bedGoneLastLife` : `${Jw}bedSafe`)]
          }), Ow && tw.map((ww => (0, fw.jsx)(kd, {
            loss: ww
          }, ww[0]))), Ow && 0 === tw.length && (0, fw.jsx)(wd.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: ow(`${Jw}${Kw}`)
          })]
        }), (0, fw.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: sw.status
        })]
      })
    }

    function kd(ww) {
      let {
        loss: [dw, xw, sw]
      } = ww;
      const {
        t: Kw
      } = (0, nw.I)();
      return (0, fw.jsxs)(wd.e, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== sw && (0, fw.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, fw.jsx)(Nw.e, {
            itemName: `${sw} ${dw}`,
            amount: 0
          })
        }), Kw(`${Jw}tool_${dw}`), ": ", (0, fw.jsx)("s", {
          children: xw
        }), "" !== sw && ` \u2192 ${sw}`]
      })
    }

    function Qd(ww) {
      var dw;
      let {
        store: xw,
        actions: Kw,
        showing: ow
      } = ww;
      const {
        t: vw
      } = (0, nw.I)(), Ow = (0, yw.i)(xw, "hud").wire, Ww = (0, yw.i)(xw, "eliminations"), Sw = (0, yw.i)(xw, "leaderboard"), Cw = iw(xw), Hw = (0, Iw.j)(), [bw, mw] = (0, sw.useState)(null);
      (0, sw.useLayoutEffect)((() => {
        const ww = null === bw || void 0 === bw ? void 0 : bw.parentElement;
        if (!bw || !ww) return;
        const dw = () => {
          ww.style.setProperty("--bwCardWidth", `${bw.offsetWidth+1}px`);
          const dw = [...ww.querySelectorAll(".RespawnActionLabel")].some((ww => ww.offsetHeight > 1.6 * parseFloat(getComputedStyle(ww).fontSize)));
          ww.classList.toggle("BedwarsEliminatedWrapped", dw)
        };
        dw();
        const xw = new ResizeObserver(dw);
        xw.observe(bw), xw.observe(ww);
        const sw = ww.querySelector(".BedwarsEliminatedActions");
        return sw && xw.observe(sw), () => {
          xw.disconnect()
        }
      }), [bw]);
      const Dw = null !== Ow && (null !== Cw || "match" === Ow[0] && Ow[4]) && "" !== Ow[3];
      if ((0, ud.e)(ow && Dw), !Ow || !Dw) return (0, fw.jsx)(fw.Fragment, {
        children: Kw
      });
      const tw = Ow[3],
        Mw = null === (dw = Ww.find((ww => ww.wire[1] === tw))) || void 0 === dw ? void 0 : dw.wire,
        Vw = Sw.find((ww => ww[0] === Hw));
      return (0, fw.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, fw.jsxs)(wd.e, {
          level: 3,
          surface: "panel",
          ref: mw,
          className: "BedwarsEliminatedCard",
          children: [Cw && (0, fw.jsx)(aw, {
            result: Cw
          }), !Cw && (0, fw.jsxs)(fw.Fragment, {
            children: [(0, fw.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, fw.jsx)(Yw.b, {
                name: "skull"
              }), vw(`${Jw}eliminated`)]
            }), (0, fw.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [Mw && (0, fw.jsxs)(fw.Fragment, {
                children: ["#", Mw[2], " ", (0, fw.jsx)("span", {
                  children: vw(`${Jw}ofTeams`, {
                    teams: String(Mw[3])
                  })
                })]
              }), !Mw && (0, fw.jsx)("span", {
                children: vw(`${Jw}teamPlaysOn`)
              })]
            })]
          }), Vw && (0, fw.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, fw.jsx)(Iw.i, {
              surface: "card",
              value: String(Vw[4]),
              label: vw(`${Jw}finalKills`)
            }), (0, fw.jsx)(Iw.i, {
              surface: "card",
              value: String(Vw[5]),
              label: vw(`${Jw}bedsBroken`)
            }), (0, fw.jsx)(Iw.i, {
              surface: "card",
              value: String(Vw[3]),
              label: vw(`${Jw}kills`)
            })]
          })]
        }), (0, fw.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Kw
        })]
      })
    }
    var Rd = xw(3229),
      zd = xw(40100),
      ed = xw(7274),
      Gd = xw(42891),
      Fd = xw(39867),
      Zd = xw(7621),
      Xd = xw(65760);

    function Bd(ww) {
      var dw;
      let {
        store: xw
      } = ww;
      const Kw = (0, yw.i)(xw, "roundEnd"),
        [ow, , , vw = ""] = null !== (dw = (0, yw.i)(xw, "hud").wire) && void 0 !== dw ? dw : [],
        Ow = (0, Dw.k)("localPlayerAlive"),
        Ww = (0, Pw.l)(Kw.lobbyAt),
        Sw = (0, Iw.n)(),
        [Cw, Hw] = (0, sw.useState)(0),
        {
          isUiHidden: bw
        } = (0, Lw.o)(["isUiHidden"]),
        mw = !1 === (0, ed.i)(),
        Yw = "roundEnd" === Kw.wire[0] && "ended" === ow && Ow && Ww > 0 && !Sw && Cw !== Kw.lobbyAt && !bw && mw;
      return (0, ud.s)(Yw), (0, fw.jsx)(Fd.c, {
        showing: Yw,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Kw.wire[0] && (0, fw.jsx)(Ld, {
          wire: Kw.wire,
          myTeam: vw,
          secondsLeft: Ww,
          close: () => {
            Hw(Kw.lobbyAt)
          }
        })
      })
    }

    function Ld(ww) {
      let {
        wire: dw,
        myTeam: xw,
        secondsLeft: Kw,
        close: ow
      } = ww;
      const {
        t: vw
      } = (0, nw.I)(), Ow = (0, Gd.d)(), Sw = (0, zd.k)(), [Cw] = (0, sw.useState)((() => performance.now())), Hw = (0, ud.l)(Cw), [, bw, , mw, Dw, tw, Vw, Nw, Pw, yw] = dw;
      return (0, fw.jsx)(Zd.d, {
        close: ow,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, fw.jsxs)("section", {
          className: Ww()("BedwarsResults", "win" === bw ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, fw.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, fw.jsx)(Iw.g, {
              children: Uw(vw, dw)
            }), "spectated" !== bw && "" !== mw && (0, fw.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, Ew.l)(mw),
              children: vw(`${Jw}teamWins`, {
                team: (0, Ew.j)(vw, mw)
              })
            })]
          }), (0, fw.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [tw && (0, fw.jsx)(gd, {
              mvp: tw
            }), "spectated" !== bw && (0, fw.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, fw.jsx)(Iw.i, {
                surface: "hud",
                value: String(Nw),
                label: vw(`${Jw}finalKills`)
              }), (0, fw.jsx)(Iw.i, {
                surface: "hud",
                value: String(Pw),
                label: vw(`${Jw}bedsBroken`)
              }), (0, fw.jsx)(Iw.i, {
                surface: "hud",
                value: String(Vw),
                label: vw(`${Jw}kills`)
              })]
            }), Dw.length > 0 && (0, fw.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Dw.map((ww => (0, fw.jsx)(wx, {
                entry: ww,
                mine: ww[0] === xw && "spectated" !== bw
              }, ww[0])))
            })]
          }), (0, fw.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, fw.jsxs)(Mw.P, {
              onClick: Rd.f,
              disabled: !Hw,
              touchPressOn: "pointerup",
              children: [(0, fw.jsx)(Yw.b, {
                name: "door-open"
              }), " ", vw(`${Jw}leave`)]
            }), (0, fw.jsx)(Mw.f, {
              onClick: ow,
              disabled: !Hw,
              touchPressOn: "pointerup",
              children: vw("sessionBasedGame:stayInLobby")
            }), (0, fw.jsxs)(Mw.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: Ow,
              disabled: !Hw,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, fw.jsx)(Xd.c, {
                secondsLeft: Kw,
                totalSeconds: Math.round(yw / 1e3),
                done: !1
              }), vw("respawnPage:playAgain")]
            })]
          }), null !== Sw && (0, fw.jsx)(zd.g, {
            offer: Sw
          })]
        })
      })
    }

    function gd(ww) {
      let {
        mvp: [dw, xw, sw, , , Kw, ow]
      } = ww;
      const {
        t: vw
      } = (0, nw.I)(), Ow = (0, Iw.r)();
      return (0, fw.jsxs)(wd.e, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, Ew.l)(sw),
        children: [(0, fw.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, fw.jsx)(Yw.b, {
            name: "crown"
          })
        }), (0, fw.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, fw.jsx)(Iw.e, {
            playerId: dw
          })
        }), (0, fw.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: vw(`${Jw}mvp`)
        }), (0, fw.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Ow(xw)
        }), (0, fw.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: vw(`${Jw}mvpStats`, {
            finalKills: String(Kw),
            beds: String(ow)
          })
        })]
      })
    }

    function wx(ww) {
      let {
        entry: [dw, xw],
        mine: sw
      } = ww;
      const {
        t: Kw
      } = (0, nw.I)();
      return (0, fw.jsxs)("li", {
        className: Ww()("BedwarsResultsPlace SmallTextBold", {
          Mine: sw
        }),
        style: (0, Ew.l)(dw),
        children: [(0, fw.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", xw]
        }), (0, fw.jsx)(Aw, {
          team: dw
        }), (0, fw.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, Ew.j)(Kw, dw)
        })]
      })
    }

    function dx(ww) {
      var dw, xw;
      let {
        store: Kw,
        mode: vw
      } = ww;
      const Ow = "lobby" !== (null !== (dw = null === (xw = (0, yw.i)(Kw, "hud").wire) || void 0 === xw ? void 0 : xw[0]) && void 0 !== dw ? dw : "lobby");
      return (0, qd.d)(Ow), (0, sw.useEffect)((() => {
        const ww = (0, ow.L)((ww => (0, fw.jsx)(ld, {
            store: Kw,
            state: ww,
            noTierLossKey: vw.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          dw = (0, ow.D)(((ww, dw) => (0, fw.jsx)(Qd, {
            store: Kw,
            actions: ww,
            showing: dw
          })));
        return () => {
          ww(), dw()
        }
      }), [Kw, vw.noTierLossKey]), (0, fw.jsx)(Bd, {
        store: Kw
      })
    }

    function xx(ww) {
      return (0, fw.jsxs)(fw.Fragment, {
        children: [(0, fw.jsx)(hd, {
          ...ww
        }), (0, fw.jsx)(dx, {
          ...ww
        }), (0, fw.jsx)(Fw, {
          ...ww
        })]
      })
    }
    const sx = "BedwarsUi";
    class Kx {
      constructor(ww) {
        this.mode = ww, this.store = new Rw, this.votes = null, this.unregisterUi = null
      }
      open(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(sx);
        const xw = (0, vw.g)(ww);
        this.votes = xw, this.unregisterUi = (0, ow.O)((0, sw.createElement)(sw.Fragment, null, (0, sw.createElement)(xx, {
          store: this.store,
          votes: xw,
          mode: this.mode
        }), dw), {
          content: (0, sw.createElement)(jw, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var ww, dw;
        document.body.classList.remove(sx), null === (ww = this.unregisterUi) || void 0 === ww || ww.call(this), this.unregisterUi = null, null === (dw = this.votes) || void 0 === dw || dw.dispose(), this.votes = null
      }
      qb(ww, dw) {
        if (this.store.qb(ww, dw) && ww === Kw) {
          var xw;
          const ww = this.store.get("lobby").wire;
          null === (xw = this.votes) || void 0 === xw || xw.onCards("lobby" === ww[0] ? ww[7] : [])
        }
      }
    }
  },
  39939: (ww, dw, xw) => {
    xw.d(dw, {
      C: () => Ww,
      E: () => Cw,
      G: () => nw,
      c: () => ow,
      d: () => Kw,
      f: () => Ow,
      i: () => Hw,
      j: () => Sw,
      l: () => vw,
      p: () => Yw,
      r: () => tw,
      s: () => Vw,
      v: () => mw,
      y: () => bw
    });
    var sw = xw(161);
    const Kw = "bedwarsHud:",
      ow = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function vw(ww) {
      if ("" !== ww) return {
        "--team": (0, sw.N)(ww),
        "--teamText": (0, sw.R)(ww)
      }
    }

    function Ow(ww) {
      return `${(0,sw.L)(ww)} Bed`
    }

    function Ww(ww) {
      const dw = /^_?(\w+) Bed$/.exec(ww);
      return dw ? (0, sw.B)(dw[1]) : null
    }

    function Sw(ww, dw) {
      return ww(`${Kw}team_${dw}`)
    }

    function Cw(ww, dw) {
      return [...ww.filter((ww => {
        let [xw] = ww;
        return xw === dw
      })), ...ww.filter((ww => {
        let [xw] = ww;
        return xw !== dw
      }))]
    }

    function Hw(ww, dw) {
      return ww(`${Kw}phase_${dw}`)
    }

    function bw(ww) {
      switch (ww) {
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

    function mw(ww) {
      return "slowerRespawns" === ww ? "hourglass" : "shield-halved"
    }
    const Dw = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Yw(ww, dw, xw) {
      return Dw.has(dw) ? ww(`${Kw}upgrade_${dw}`, {
        level: (0, sw.D)(xw)
      }) : ww("alarm" === dw && xw >= 2 ? `${Kw}upgrade_recallAlarm` : `${Kw}upgrade_${dw}`)
    }

    function tw(ww) {
      return ww.chest ? null : ow.map((dw => {
        let xw = 0;
        for (const Kw of ww.player) {
          var sw;
          if ((null === Kw || void 0 === Kw ? void 0 : Kw.name) === dw) xw += null !== (sw = Kw.amount) && void 0 !== sw ? sw : 1
        }
        return xw
      })).join(",")
    }

    function Mw(ww) {
      return ww.split(",").map(Number)
    }

    function nw(ww, dw) {
      const xw = null === dw ? void 0 : Mw(dw);
      return Object.fromEntries(ow.map(((dw, sw) => {
        var Kw;
        const ow = ww[dw],
          vw = null !== (Kw = null === ow || void 0 === ow ? void 0 : ow.amount) && void 0 !== Kw ? Kw : 0,
          Ow = null === ow || void 0 === ow ? void 0 : ow.inventoryAmount;
        return [dw, xw && void 0 !== Ow ? Math.max(0, vw + xw[sw] - Ow) : vw]
      })))
    }

    function Vw(ww, dw) {
      const xw = Mw(dw);
      return ow.every(((dw, sw) => {
        var Kw;
        return (null === (Kw = ww[dw]) || void 0 === Kw ? void 0 : Kw.inventoryAmount) === xw[sw]
      }))
    }
  },
  65670: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(161),
      Kw = xw(43141);
    const ow = ["Leaf Bed", "_Leaf Bed Head", ...sw.oc.flatMap((ww => [`${ww} Bed`, `_${ww} Bed Head`, `${ww} Strongbed`, `_${ww} Strongbed Head`]))];

    function vw() {
      let ww;
      return {
        onCreate(dw) {
          ww = dw
        },
        altVetoBlocks: ow,
        onPlayerAttemptAltAction(dw, xw, sw, ow, vw, Ow) {
          var Ww, Sw;
          if ((0, Kw.c)(ww.getMetaInfo(vw).rootName) && (!ww.isEntityInteractable(Ow) && (function(ww) {
              return "CubeBlock" === ww || "SlabBlock" === ww || "StairsBlock" === ww
            }(Sw = null === (Ww = ww.Lk(dw)) || void 0 === Ww ? void 0 : Ww.typeObj.type) || "TwoDBlock" === Sw))) return "preventAction"
        }
      }
    }
  },
  43141: (ww, dw, xw) => {
    function sw(ww) {
      return ww.includes("Leaf Bed")
    }

    function Kw(ww) {
      return / Bed(?: Head)?(?:\||$)/.test(ww) && !sw(ww)
    }

    function ow(ww) {
      return ww.includes(" Strongbed")
    }

    function vw(ww) {
      return sw(ww) || Kw(ww) || ow(ww)
    }
    xw.d(dw, {
      c: () => vw,
      d: () => sw,
      h: () => ow,
      i: () => Kw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);