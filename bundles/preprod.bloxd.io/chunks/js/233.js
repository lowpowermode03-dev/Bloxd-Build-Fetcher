export const id = 233;
export const ids = [233];
export const modules = {
  39982: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Ch,
      i: () => Yh,
      m: () => ih
    });
    var xh = Bh(52),
      Vh = Bh(429),
      kh = Bh(4869),
      Oh = Bh(1546),
      vh = Bh(1924),
      Zh = Bh(1835),
      Rh = Bh(1467),
      nh = Bh(19),
      oh = Bh(1342),
      Wh = Bh(39988),
      Th = Bh(10680),
      Hh = Bh(39993);
    const th = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function fh(hh, bh) {
      const Bh = 0 === hh.kills ? null : bh(1 === hh.kills && hh.finalKill ? "postMatch:potgFinalKill" : th[Math.min(hh.kills, th.length - 1)]);
      if (0 === hh.beds) return null !== Bh && void 0 !== Bh ? Bh : "";
      if (null === Bh) return 1 === hh.beds ? bh("postMatch:potgBedBreak") : bh("postMatch:potgBedBreaks", {
        count: String(hh.beds)
      });
      const xh = 1 === hh.beds ? bh("postMatch:potgBedBreakJoined") : bh("postMatch:potgBedBreaks", {
        count: String(hh.beds)
      });
      return bh("postMatch:potgKillsAndBeds", {
        kills: Bh,
        beds: xh
      })
    }
    var Xh = Bh(39995),
      Kh = Bh(1364);
    let mh = null;
    const wh = new Set;

    function lh() {
      const hh = ih(),
        bh = function() {
          const [hh, bh] = (0, xh.useState)(mh);
          return (0, xh.useEffect)((() => {
            const hh = () => {
              bh(mh)
            };
            return wh.add(hh), hh(), () => {
              wh.delete(hh)
            }
          }), []), hh
        }(),
        Bh = (0, Xh.h)(),
        Vh = (0, Wh.c)(),
        {
          isUiHidden: kh
        } = (0, nh.m)(["isUiHidden"]);
      return null === hh || bh === hh.key || Bh || Vh || kh ? null : hh
    }

    function Ch() {
      const hh = lh(),
        bh = function() {
          const {
            isTouchScreen: hh,
            menuStack: bh
          } = (0, nh.m)(["isTouchScreen", "menuStack"]);
          return !hh && (0, oh.i)(bh) && !(0, oh.l)(bh, Vh.o.SHOP) && !(0, oh.l)(bh, Vh.o.WORLD_CODE)
        }(),
        {
          crosshairGameView: Bh
        } = (0, nh.m)(["crosshairGameView"]);
      return null === hh || !bh || Bh ? null : (0, Kh.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Kh.jsx)(Yh, {
          offer: hh,
          close: () => {
            ! function(hh) {
              mh = hh;
              for (const bh of wh) bh()
            }(hh.key)
          }
        })
      })
    }

    function ih() {
      const hh = (0, kh.h)("matchReplay");
      return null !== hh && (0, Th.e)(hh.key) ? null : hh
    }

    function Yh(hh) {
      let {
        offer: bh,
        close: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return (0, Kh.jsxs)(Oh.c, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== bh.play && (0, Kh.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Kh.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: xh("postMatch:playOfTheGame", {
              name: bh.play.name
            })
          }), (0, Kh.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: fh(bh.play, xh)
          })]
        }), (0, Kh.jsxs)(vh.f, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var hh, Bh;
            (0, Th.j)(bh.key, null !== (hh = null === (Bh = bh.play) || void 0 === Bh ? void 0 : Bh.playerEntityId) && void 0 !== hh ? hh : null).catch(Hh.e)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Kh.jsx)(Zh.b, {
            name: "play"
          }), " ", null !== bh.play ? xh("postMatch:watch") : xh("postMatch:watchMatch")]
        }), void 0 !== Bh && (0, Kh.jsx)(vh.j, {
          className: "MatchReplayCardClose",
          onClick: Bh,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39995: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      e: () => Xh,
      h: () => Zh,
      k: () => nh,
      o: () => Wh,
      p: () => th
    });
    var xh = Bh(52),
      Vh = Bh(1587),
      kh = Bh(19);
    let Oh = !1;
    const vh = new Vh.b;

    function Zh() {
      const [hh, bh] = (0, xh.useState)(Oh);
      return (0, xh.useEffect)((() => (bh(Oh), vh.add(bh))), []), hh
    }
    const Rh = 800;

    function nh(hh) {
      return mh(hh + Rh)
    }
    const oh = 600;

    function Wh(hh) {
      return mh(hh + oh)
    }
    let Th = 0,
      Hh = 0;

    function th(hh) {
      (0, xh.useEffect)((() => {
        if (hh) return Kh(Th + 1, Hh), () => {
          Kh(Th - 1, Hh)
        }
      }), [hh])
    }

    function fh(hh) {
      (0, xh.useEffect)((() => {
        if (hh) return kh.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          kh.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [hh])
    }

    function Xh(hh) {
      (0, xh.useEffect)((() => {
        if (hh) return Kh(Th, Hh + 1), () => {
          Kh(Th, Hh - 1)
        }
      }), [hh])
    }

    function Kh(hh, bh) {
      Th = hh, Hh = bh, kh.d.set({
        isUiHiddenByPostMatch: hh > 0
      });
      const Bh = hh + bh > 0;
      Bh !== Oh && (Oh = Bh, vh.forEach((hh => {
        hh(Bh)
      })))
    }

    function mh(hh) {
      const [bh, Bh] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        const bh = hh - performance.now();
        if (bh <= 0) return void Bh(hh);
        const xh = window.setTimeout((() => {
          Bh(hh)
        }), bh);
        return () => {
          window.clearTimeout(xh)
        }
      }), [hh]), bh === hh || performance.now() >= hh
    }
  },
  39993: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      e: () => vh,
      f: () => Oh
    });
    var xh = Bh(1804),
      Vh = Bh(10688);
    const kh = "Failed to load recording";

    function Oh(hh, bh, Bh) {
      var kh;
      console.error(bh), xh.NotificationProvider.showAlertPopup({
        title: hh,
        subtitle: null !== (kh = (0, Vh.l)(bh)) && void 0 !== kh ? kh : Bh,
        confirmText: "OK"
      })
    }

    function vh(hh) {
      Oh(kh, hh, Vh.d.cantOpen.text)
    }
  },
  39988: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh
    });
    var xh = Bh(2706),
      Vh = Bh(7089);

    function kh() {
      const hh = (0, Vh.i)(),
        bh = (0, xh.j)("replay", (hh => null !== hh));
      return hh || bh
    }
  },
  42886: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(52),
      Vh = Bh(13467),
      kh = Bh(2706);

    function Oh(hh) {
      (0, kh.e)("shotDamageToShow", hh);
      const bh = (0, xh.useRef)(hh);
      (0, xh.useLayoutEffect)((() => {
        bh.current = hh
      })), (0, xh.useEffect)((() => (0, Vh.o)((() => {
        bh.current()
      }))), [])
    }
  },
  42846: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh
    });
    var xh = Bh(101),
      Vh = Bh(19),
      kh = Bh(2706),
      Oh = Bh(1738),
      vh = Bh(1974);

    function Zh() {
      const hh = (0, vh.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: bh,
          review: Bh
        } = (0, kh.m)("connectedGame");
      return () => {
        Bh ? (0, vh.navigateToHomePage)() : (0, Oh.bb)((() => {
          (0, Vh.l)("inGameReplay"), hh((0, xh.d)(bh))
        }), "video_start")
      }
    }
  },
  13616: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh
    });
    var xh = Bh(19),
      Vh = Bh(3046),
      kh = Bh(1804),
      Oh = Bh(1851),
      vh = Bh(7191);
    const Zh = async () => {
      if ((0, Oh.i)()) {
        if (!0 !== await kh.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== xh.d.get("gameState")) return
      }
      const hh = await (0, vh.b)();
      "stay" !== hh && "inGame" === xh.d.get("gameState") && ("save" === hh && (0, vh.g)(), (0, Vh.f)())
    }
  },
  66067: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => bB
    });
    var xh = Bh(52);
    const Vh = "bedwarsLobby";
    var kh = Bh(4905),
      Oh = Bh(66072),
      vh = Bh(1326),
      Zh = Bh.n(vh),
      Rh = Bh(429),
      nh = Bh(734),
      oh = Bh(391),
      Wh = Bh(1334),
      Th = Bh(13616),
      Hh = Bh(2706),
      th = Bh(1835),
      fh = Bh(2601),
      Xh = Bh(1924),
      Kh = Bh(1467),
      mh = Bh(66078),
      wh = Bh(66080),
      lh = Bh(2802),
      Ch = Bh(42848),
      ih = Bh(66085),
      Yh = Bh(39822),
      Qh = Bh(1364);
    const Lh = "bedwarsOverlays:",
      ph = {
        void: `${Lh}diedVoid`,
        fall: `${Lh}diedFall`,
        mob: `${Lh}diedMob`,
        other: "respawnPage:youDied"
      };

    function dh(hh, bh) {
      return hh(ph["player" === bh ? "other" : bh])
    }

    function Ih(hh, bh) {
      const [, Bh, xh, Vh, kh] = bh;
      return "spectated" === Bh ? "" === Vh ? hh(`${Lh}matchOver`) : hh(`${Lh}teamWins`, {
        team: (0, Yh.o)(hh, Vh)
      }) : "win" === Bh ? hh(`${Lh}victory`) : 0 === xh || kh.length <= 2 ? hh(`${Lh}defeat`) : hh(`${Lh}placeTitle`, {
        place: String(xh)
      })
    }

    function Jh(hh) {
      var bh;
      const Bh = null === (bh = (0, ih.e)(hh, "hud").wire) || void 0 === bh ? void 0 : bh[0],
        {
          wire: xh,
          lobbyAt: Vh
        } = (0, ih.e)(hh, "roundEnd"),
        kh = (0, Ch.i)(Vh) > 0;
      return "ended" === Bh && "roundEnd" === xh[0] && "spectated" !== xh[1] && kh ? xh : null
    }

    function Sh(hh) {
      let {
        result: bh
      } = hh;
      const {
        t: Bh
      } = (0, Kh.D)(), xh = bh[3];
      return (0, Qh.jsxs)("div", {
        className: Zh()("BedwarsResultHeading", {
          Won: "win" === bh[1]
        }),
        children: [(0, Qh.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Ih(Bh, bh)
        }), "" !== xh && (0, Qh.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, Yh.p)(xh),
          children: Bh(`${Lh}teamWins`, {
            team: (0, Yh.o)(Bh, xh)
          })
        })]
      })
    }

    function ah(hh) {
      let {
        team: bh,
        gone: Bh = !1
      } = hh;
      return (0, Qh.jsx)("span", {
        className: Zh()("BedwarsBedIcon", {
          Gone: Bh
        }),
        children: (0, Qh.jsx)(lh.e, {
          itemName: (0, Yh.j)(bh),
          amount: 0
        })
      })
    }

    function Nh(hh) {
      var bh;
      let {
        store: Bh,
        titleKey: xh
      } = hh;
      const {
        t: Vh
      } = (0, Kh.D)(), Oh = (0, ih.e)(Bh, "leaderboard"), vh = (0, ih.e)(Bh, "spectators"), nh = (0, wh.o)(), [, oh = "", Hh = "", fh = "", , lh = []] = null !== (bh = (0, ih.e)(Bh, "hud").wire) && void 0 !== bh ? bh : [], Ch = lh.filter((hh => hh[3] > 0)), ph = (0, Yh.E)(Ch, fh);
      return (0, Qh.jsx)(mh.g, {
        titleId: "bedwarsBoardTitle",
        title: Vh(`${Lh}${xh}`),
        className: Zh()("BedwarsBoard", {
          BedwarsBoardCols3: Fh(lh.length)
        }),
        leading: (0, Qh.jsxs)(Xh.R, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Th.d)()
          },
          children: [(0, Qh.jsx)(th.b, {
            name: "arrow-left"
          }), " ", Vh(`${Lh}leave`)]
        }),
        meta: (0, Qh.jsxs)(Qh.Fragment, {
          children: [oh && (0, Qh.jsx)("span", {
            children: oh
          }), Hh && (0, Qh.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Hh
          })]
        }),
        footer: (0, Qh.jsxs)(Qh.Fragment, {
          children: [(0, Qh.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: vh.length > 0 && (0, Qh.jsxs)(Qh.Fragment, {
              children: [(0, Qh.jsx)(th.b, {
                name: "eye"
              }), " ", Vh(`${Lh}watching`, {
                count: vh.length
              }), " ", (0, Qh.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: vh.map(nh).join(", ")
              })]
            })
          }), (0, Qh.jsx)(Xh.c, {
            onClick: () => {
              (0, kh.l)(), Wh.f.openPage(Rh.o.LOBBY_LEADERBOARD)
            },
            children: Vh(`${Lh}lobbyAndPlayers`)
          })]
        }),
        children: ph.map((hh => (0, Qh.jsx)(gh, {
          team: hh,
          mine: hh[0] === fh,
          rows: Oh.filter((bh => bh[2] === hh[0]))
        }, hh[0])))
      })
    }

    function gh(hh) {
      let {
        team: [bh, Bh, xh, , Vh],
        mine: kh,
        rows: Oh
      } = hh;
      const {
        t: vh
      } = (0, Kh.D)(), Rh = (0, wh.o)(), nh = (0, wh.j)(), oh = (0, Hh.m)("lobbyLeaderboardRows"), Wh = (0, Hh.m)("players"), Th = [{
        key: "name",
        header: (0, Qh.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Qh.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Qh.jsx)(ah, {
              team: bh,
              gone: "gone" === Bh
            }), (0, Yh.o)(vh, bh), kh && (0, Qh.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", vh(`${Lh}you`)]
            })]
          }), (0, Qh.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Bh && (0, Qh.jsxs)(Qh.Fragment, {
              children: [(0, Qh.jsx)(th.b, {
                name: "check"
              }), " ", vh(`${Lh}bed`)]
            }), "gone" === Bh && !Vh && vh(`${Lh}alive`, {
              players: String(xh)
            }), "gone" === Bh && Vh && vh(`${Lh}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Qh.jsx)("abbr", {
          title: vh(`${Lh}kills`),
          children: vh(`${Lh}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Qh.jsx)("abbr", {
          title: vh(`${Lh}finalKills`),
          children: vh(`${Lh}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Qh.jsx)("abbr", {
          title: vh(`${Lh}bedsBroken`),
          children: vh(`${Lh}bedsShort`)
        })
      }];
      return (0, Qh.jsx)(mh.d, {
        card: !0,
        className: Zh()("BedwarsBoardCard", {
          Mine: kh
        }),
        columns: Th,
        teamStyle: (0, Yh.p)(bh),
        rows: Oh,
        getRowKey: hh => hh[0],
        renderRow: hh => {
          let [bh, Bh, , xh, Vh, kh, Oh] = hh;
          return (0, Qh.jsx)(mh.c, {
            playerId: bh,
            name: sh(Wh.byId[bh], Rh(Bh)),
            mine: bh === nh,
            dead: "alive" !== Oh,
            note: qh(oh[bh]),
            values: [xh, Vh, kh]
          })
        }
      })
    }

    function Fh(hh) {
      return 3 === hh || 5 === hh || 6 === hh
    }

    function sh(hh, bh) {
      var Bh;
      if ((null === hh || void 0 === hh ? void 0 : hh.name) !== bh) return bh;
      const xh = null === (Bh = hh.cosmetics) || void 0 === Bh ? void 0 : Bh.nameColour;
      return (0, Qh.jsx)(fh.c, {
        text: (0, nh.m)(hh.ranks, bh, xh === oh.b ? void 0 : xh)
      })
    }

    function qh(hh) {
      var bh, Bh;
      const xh = null === hh || void 0 === hh || null === (bh = hh.values) || void 0 === bh ? void 0 : bh.rank,
        Vh = null === hh || void 0 === hh || null === (Bh = hh.values) || void 0 === Bh ? void 0 : Bh.mmrDisplay;
      return void 0 === xh || void 0 === Vh ? null : (0, Qh.jsxs)(Qh.Fragment, {
        children: [(0, Qh.jsx)(fh.c, {
          text: xh
        }), " \xb7 ", (0, Qh.jsx)(fh.c, {
          text: Vh
        })]
      })
    }
    var zh = Bh(66090);
    const ch = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Dh(hh) {
      return `bedwars:${hh}`
    }
    class jh extends ih.d {
      constructor() {
        super(Dh, {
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
      QW(hh, bh) {
        switch (hh) {
          case "bedwarsHud":
            return this.receiveHud(bh), !0;
          case Vh: {
            const hh = bh;
            return this.set("lobby", {
              wire: hh,
              startsAt: "lobby" === hh[0] ? (0, zh.e)(hh[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const hh = bh;
            return this.set("roundEnd", {
              wire: hh,
              lobbyAt: "roundEnd" === hh[0] ? performance.now() + hh[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [hh, Bh] = bh;
            return this.set("leaderboard", hh), this.set("spectators", Bh), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(bh), !0;
          default:
            return !1
        }
      }
      receiveHud(hh) {
        var bh, Bh;
        const xh = this.get("hud"),
          Vh = (null === (bh = xh.wire) || void 0 === bh ? void 0 : bh[0]) === hh[0];
        if (xh.wire && !Vh && "lobby" === hh[0]) {
          for (const hh of ch) this.set(hh, null);
          this.set("eliminations", [])
        }
        const kh = new Map(Vh && xh.wire ? xh.wire[6].map(((hh, bh) => {
            let [Bh] = hh;
            return [Bh, xh.scheduleAt[bh]]
          })) : []),
          [Oh, vh] = hh[7],
          Zh = hh[8],
          Rh = Vh ? null === (Bh = xh.wire) || void 0 === Bh ? void 0 : Bh[8] : null,
          nh = null !== Zh && (null === Rh || void 0 === Rh ? void 0 : Rh[0]) === Zh[0] && Rh[1] === Zh[1];
        this.set("hud", {
          wire: hh,
          scheduleAt: hh[6].map((hh => {
            var bh;
            let [Bh, xh] = hh;
            return (0, zh.e)(xh, null !== (bh = kh.get(Bh)) && void 0 !== bh ? bh : 0)
          })),
          shrinkAt: "scheduled" === Oh ? (0, zh.e)(vh, xh.shrinkAt) : 0,
          matchEventAt: null === Zh ? 0 : (0, zh.e)(Zh[2], nh ? xh.matchEventAt : 0)
        })
      }
      receiveEvent(hh) {
        switch (hh[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(hh)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(hh));
            break;
          case "teamEliminated": {
            const bh = this.entry(hh);
            this.set("teamEliminated", bh), this.set("eliminations", [...this.get("eliminations"), bh]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(hh));
            break;
          case "alarm":
            this.set("alarm", this.entry(hh));
            break;
          case "death":
            this.set("death", this.entry(hh))
        }
      }
    }
    var eh = Bh(66096),
      Gh = Bh(66100),
      yh = Bh(66119);

    function Ph(hh) {
      let {
        store: bh,
        votes: Bh,
        mode: xh
      } = hh;
      const Vh = (0, ih.e)(bh, "lobby");
      if ("lobby" !== Vh.wire[0]) return null;
      const kh = Vh.wire;
      return (0, Qh.jsx)(eh.c, {
        status: (0, Qh.jsx)(rh, {
          wire: kh,
          startsAt: Vh.startsAt
        }),
        cards: kh[7].length > 0 && (0, Qh.jsx)(yh.b, {
          maps: kh[7],
          myVoteWeight: kh[8],
          mapAdd: kh[9],
          votes: Bh,
          imageDir: xh.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: hh => "" === hh ? null : hh
        })
      })
    }
    const rh = (0, xh.memo)((function(hh) {
      let {
        wire: bh,
        startsAt: Bh
      } = hh;
      const [, xh, , Vh, kh, Oh, vh] = bh, {
        t: Zh
      } = (0, Kh.D)();
      return (0, Qh.jsxs)(Gh.d, {
        waiting: "waiting" === xh,
        startsAt: Bh,
        children: [Oh.length > 0 && (0, Qh.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Qh.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Oh.map((hh => {
              let [bh, Bh, xh] = hh;
              return (0, Qh.jsx)(Gh.b, {
                className: "BedwarsLobbyPad",
                label: vh === bh ? (0, Yh.o)(Zh, bh) : void 0,
                title: (0, Yh.o)(Zh, bh),
                count: Bh,
                cap: xh,
                mine: vh === bh,
                style: (0, Yh.p)(bh)
              }, bh)
            }))
          }), (0, Qh.jsx)(Gh.e, {
            onPad: "" !== vh
          })]
        }), 0 === Oh.length && (0, Qh.jsx)(Gh.c, {
          count: Vh,
          max: kh
        })]
      })
    }));
    var Uh = Bh(1910),
      Ah = Bh(42768),
      Mh = Bh(19),
      Eh = Bh(2791),
      uh = Bh(1546),
      hb = Bh(7145),
      bb = Bh(1384),
      Bb = Bh(1114),
      xb = Bh(66128),
      Vb = Bh(66103);
    const kb = "--bedwarsStatusEnd",
      Ob = "data-bedwars-beside";
    var vb = Bh(66132);

    function Zb(hh) {
      let {
        moments: bh
      } = hh;
      const {
        t: Bh
      } = (0, Kh.D)(), {
        isTouchScreen: xh
      } = (0, Mh.m)(["isTouchScreen"]), {
        bedLost: Vh,
        stamp: kh
      } = bh;
      return (0, Qh.jsxs)(Qh.Fragment, {
        children: [null !== Vh && (0, Qh.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Vh), null !== kh && (0, Qh.jsx)(vb.d, {
          place: xh ? "BelowCrosshair" : "OverHotbar",
          children: (0, Qh.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Qh.jsxs)(uh.c, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, Qh.jsx)(th.b, {
                name: "skull"
              }), Bh(`${Yh.h}finalKill`)]
            }), (0, Qh.jsx)("span", {
              className: "SmallTextBold",
              children: kh.victimName
            })]
          }, kh.id)
        })]
      })
    }

    function Rb(hh) {
      let {
        myTeam: bh
      } = hh;
      const {
        t: Bh
      } = (0, Kh.D)();
      return (0, Qh.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Qh.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Qh.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Qh.jsx)(lh.e, {
              itemName: (0, Yh.j)(bh),
              amount: 0
            })
          }), Bh(`${Yh.h}yourBedDestroyed`)]
        }), (0, Qh.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Bh(`${Yh.h}noMoreRespawns`)
        })]
      })
    }

    function nb(hh) {
      var bh;
      let {
        hud: Bh,
        wire: Vh,
        moments: kh,
        matchEvents: Oh,
        onToastsUnder: vh
      } = hh;
      const [Rh, nh] = (0, xh.useState)(null), [oh, Wh] = (0, xh.useState)(null), {
        top: Th
      } = (0, hb.Y)(oh, Rh), {
        isTouchScreen: Hh
      } = (0, Mh.m)(["isTouchScreen"]), th = (0, Bb.k)(bb.p) && Hh, [, , , fh, , Xh, Kh, mh, wh] = Vh, lh = (0, Bb.k)(bb.u) && Hh && 2 === Xh.length;
      (0, xb.e)(oh, lh ? null : Th),
      function(hh, bh) {
        const Bh = null !== hh;
        (0, xh.useLayoutEffect)((() => Bh ? (0, Ah.z)() : void 0), [Bh]), (0, xh.useLayoutEffect)((() => {
          if (!hh) return;
          const bh = [...hh.querySelectorAll(".BedwarsTeamStrip, .BedwarsPhaseRow")];
          let Bh = 0;
          const xh = () => {
              Bh = Math.max(Bh, ...bh.map((hh => Math.ceil(hh.getBoundingClientRect().right)))), document.body.style.setProperty(kb, `${Bh}px`)
            },
            Vh = () => {
              Bh = 0, xh()
            };
          document.body.toggleAttribute(Ob, !0), xh();
          const kh = new ResizeObserver(xh);
          for (const hh of bh) kh.observe(hh);
          return window.addEventListener("resize", Vh), () => {
            kh.disconnect(), window.removeEventListener("resize", Vh), document.body.toggleAttribute(Ob, !1), document.body.style.removeProperty(kb)
          }
        }), [hh, bh])
      }(lh ? oh : null, null === (bh = Kh[0]) || void 0 === bh ? void 0 : bh[0]), (0, Vb.b)(oh, Th, vh);
      const Ch = null !== kh.toast && (0, Qh.jsx)(fb, {
          toast: kh.toast
        }, `toast-${kh.toast.id}`),
        ih = "scheduled" === mh[0] && (0 === Kh.length || Bh.shrinkAt < Bh.scheduleAt[0]);
      return (0, Qh.jsxs)("div", {
        ref: nh,
        className: "BedwarsTopHud",
        style: null === Th ? void 0 : {
          top: Th
        },
        children: [(0, Qh.jsxs)("div", {
          ref: Wh,
          className: Zh()("BedwarsTopStatus", {
            Beside: lh
          }),
          children: [(0, Qh.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, Yh.E)(Xh, fh).map((hh => (0, Qh.jsx)(ob, {
              team: hh,
              mine: hh[0] === fh,
              flashing: kh.flashes.has(hh[0])
            }, hh[0])))
          }), (0, Qh.jsxs)("div", {
            className: Zh()("BedwarsPhaseRow", {
              Events: Oh
            }),
            children: [Kh.length > 0 && !ih && (0, Qh.jsx)(Wb, {
              phase: Kh[0][0],
              endsAt: Bh.scheduleAt[0]
            }), "collapsing" === mh[0] && (0, Qh.jsx)(Hb, {
              endsAt: 0
            }), ih && (0, Qh.jsx)(Hb, {
              endsAt: Bh.shrinkAt
            }), null !== wh && (0, Qh.jsx)(Tb, {
              matchEvent: wh,
              endsAt: Bh.matchEventAt
            })]
          }), th && (0, Qh.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, Qh.jsx)(fb, {
              toast: tb,
              sizer: !0
            }), Ch]
          })]
        }), null !== kh.bedLost && (0, Qh.jsx)(Rb, {
          myTeam: fh
        }, `bed-${kh.bedLost}`), !th && Ch]
      })
    }

    function ob(hh) {
      let {
        team: bh,
        mine: Bh,
        flashing: xh
      } = hh;
      const {
        t: Vh
      } = (0, Kh.D)(), {
        isTouchScreen: kh
      } = (0, Mh.m)(["isTouchScreen"]), [Oh, vh, Rh, nh, oh] = bh, Wh = "gone" !== vh;
      return (0, Qh.jsxs)(uh.c, {
        level: 3,
        className: Zh()("BedwarsTeamChip", {
          Mine: Bh,
          Out: oh,
          NoBed: !Wh && !oh,
          Flash: xh
        }),
        style: (0, Yh.p)(Oh),
        children: [oh && (0, Qh.jsx)(th.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !oh && Wh && (0, Qh.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Qh.jsx)(lh.e, {
            itemName: (0, Yh.j)(Oh),
            amount: 0
          })
        }), !oh && !Wh && (0, Qh.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Rh
        }), !oh && nh > 1 && (0, Qh.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: nh
          }, ((hh, bh) => (0, Qh.jsx)("i", {
            className: Zh()({
              On: bh < Rh
            })
          }, bh)))
        }), Bh && !kh && (0, Qh.jsx)("span", {
          className: "BedwarsYouTag",
          children: Vh(`${Yh.h}you`)
        })]
      })
    }

    function Wb(hh) {
      let {
        phase: bh,
        endsAt: Bh
      } = hh;
      const {
        t: xh
      } = (0, Kh.D)(), Vh = (0, Ch.i)(Bh), kh = (0, Yh.A)(bh);
      return (0, Qh.jsxs)(uh.c, {
        level: 3,
        surface: "hud",
        className: Zh()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === bh,
          Pulse: Vh <= 10
        }),
        children: [null !== kh && (0, Qh.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Qh.jsx)(lh.e, {
            itemName: kh,
            amount: 0
          })
        }), null === kh && (0, Qh.jsx)(th.b, {
          name: (0, Yh.x)(bh),
          className: "BedwarsPhaseIcon"
        }), (0, Qh.jsx)("span", {
          children: (0, Yh.l)(xh, bh)
        }), (0, Qh.jsx)("b", {
          children: (0, Ch.d)(Vh)
        })]
      })
    }

    function Tb(hh) {
      let {
        matchEvent: bh,
        endsAt: Bh
      } = hh;
      const {
        t: xh
      } = (0, Kh.D)(), Vh = (0, Ch.i)(Bh), [kh, Oh, , vh, Rh] = bh, nh = xh(`${Yh.h}matchEvent_${kh}`), oh = "running" === Oh;
      return (0, Qh.jsxs)(uh.c, {
        level: 3,
        surface: "hud",
        className: Zh()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !oh && Vh <= 10
        }),
        style: {
          "--event": Rh
        },
        children: [(0, Qh.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, Qh.jsx)(Eh.c, {
            icon: vh,
            style: {
              color: Rh,
              fontSize: "1em"
            }
          })
        }), !oh && (0, Qh.jsx)("span", {
          children: xh(`${Yh.h}matchEventIn`, {
            name: nh
          })
        }), oh && (0, Qh.jsxs)(Qh.Fragment, {
          children: [(0, Qh.jsx)("span", {
            className: "BedwarsEventName",
            children: nh
          }), (0, Qh.jsx)(th.b, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, Qh.jsx)("span", {
            className: "BedwarsEventSafe",
            children: xh(`${Yh.h}bedsSafe`)
          })]
        }), (0, Qh.jsx)("b", {
          children: (0, Ch.d)(Vh)
        })]
      })
    }

    function Hb(hh) {
      let {
        endsAt: bh
      } = hh;
      const {
        t: Bh
      } = (0, Kh.D)(), xh = (0, Ch.i)(bh);
      return (0, Qh.jsxs)(uh.c, {
        level: 3,
        surface: "hud",
        className: Zh()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== bh && xh <= 10
        }),
        children: [(0, Qh.jsx)(th.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Qh.jsx)("span", {
          children: Bh(0 === bh ? `${Yh.h}arenaCollapsing` : `${Yh.h}arenaCollapse`)
        }), 0 !== bh && (0, Qh.jsx)("b", {
          children: (0, Ch.d)(xh)
        })]
      })
    }
    const tb = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, Yh.j)("Red"),
      title: "\xa0",
      sub: ""
    };

    function fb(hh) {
      let {
        toast: bh,
        sizer: Bh = !1
      } = hh;
      const {
        accent: xh,
        iconItem: Vh,
        icon: kh = "arrow-up",
        title: Oh,
        sub: vh
      } = bh, Rh = "team" in xh ? xh.team : null;
      return (0, Qh.jsxs)(uh.c, {
        level: 3,
        surface: "hud",
        className: Zh()("BedwarsToast SmallTextBold", "tone" in xh ? xh.tone : "Team", {
          BedwarsToastSizer: Bh
        }),
        style: null === Rh ? void 0 : (0, Yh.p)(Rh),
        "aria-hidden": Bh || void 0,
        children: [null !== Vh && (0, Qh.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Qh.jsx)(lh.e, {
            itemName: Vh,
            amount: 0
          })
        }), null === Vh && (0, Qh.jsx)(th.b, {
          name: kh,
          className: "BedwarsToastIcon"
        }), (0, Qh.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Oh
        }), "" !== vh && (0, Qh.jsx)("span", {
          className: "BedwarsToastSub",
          children: vh
        })]
      })
    }
    var Xb = Bh(1342),
      Kb = Bh(4869),
      mb = Bh(42840),
      wb = Bh(66137);
    const lb = "BedwarsWalletAboveBars";
    let Cb = 1;

    function ib() {
      const hh = (0, Kb.h)("currencyAmounts");
      return hh ? (0, Qh.jsx)(mb.g, {
        placement: "statBars",
        children: (0, Qh.jsx)(Yb, {
          currencies: hh
        })
      }) : null
    }

    function Yb(hh) {
      let {
        currencies: bh
      } = hh;
      const [Bh, Vh] = (0, xh.useState)(null), [kh, Oh] = (0, xh.useState)(null), vh = function(hh, bh) {
        const [Bh, Vh] = (0, xh.useState)(!1);
        return (0, xh.useLayoutEffect)((() => {
          const Bh = null === hh || void 0 === hh ? void 0 : hh.closest(".BottomScreenStatBarList");
          if (!hh || !bh || !Bh) return;
          const xh = () => {
            const xh = Bh.getBoundingClientRect(),
              kh = Bh.querySelector(".BottomScreenStatBarWrapper"),
              Oh = xh.left + bh.getBoundingClientRect().width,
              vh = kh ? kh.getBoundingClientRect().left - 8 : xh.right;
            Vh(vh - Oh < hh.scrollWidth)
          };
          xh();
          const kh = new ResizeObserver(xh);
          kh.observe(Bh), kh.observe(hh), kh.observe(bh);
          const Oh = new MutationObserver(xh);
          return Oh.observe(Bh, {
            childList: !0
          }), () => {
            kh.disconnect(), Oh.disconnect()
          }
        }), [hh, bh]), (0, xh.useEffect)((() => (document.body.classList.toggle(lb, Bh), () => {
          document.body.classList.remove(lb)
        })), [Bh]), Bh
      }(Bh, kh), nh = function(hh) {
        const bh = (0, Hh.j)("inventory", Yh.v),
          Bh = (0, xh.useRef)(!1);
        null === bh ? Bh.current = !1 : !Bh.current && (0, Yh.w)(hh, bh) && (Bh.current = !0);
        const Vh = Bh.current ? bh : null;
        return (0, xh.useMemo)((() => (0, Yh.H)(hh, Vh)), [hh, Vh])
      }(bh), oh = function(hh) {
        var bh, Bh;
        const Vh = (0, Xb.l)((0, Wh.n)(), Rh.o.SHOP),
          [kh, Oh] = (0, xh.useState)([]),
          vh = (0, xh.useRef)({}),
          Zh = (0, xh.useRef)({}),
          nh = (0, xh.useRef)(0);
        (0, xh.useEffect)((() => {
          let bh = !1;
          for (const xh of Yh.e) {
            const kh = hh[xh],
              Oh = vh.current[xh];
            var Bh;
            if (vh.current[xh] = kh, void 0 !== Oh && kh > Oh && !Vh) Zh.current[xh] = (null !== (Bh = Zh.current[xh]) && void 0 !== Bh ? Bh : 0) + kh - Oh, bh = !0
          }
          bh && (window.clearTimeout(nh.current), nh.current = window.setTimeout((() => {
            const hh = performance.now(),
              bh = Yh.e.flatMap((bh => {
                var Bh;
                const xh = null !== (Bh = Zh.current[bh]) && void 0 !== Bh ? Bh : 0;
                return xh > 0 ? [{
                  id: Cb++,
                  currency: bh,
                  amount: xh,
                  until: hh + 1200
                }] : []
              }));
            Zh.current = {}, Oh((Bh => [...Bh.filter((bh => {
              let {
                until: Bh
              } = bh;
              return Bh > hh
            })), ...bh]))
          }), 600))
        }), [hh, Vh]), (0, xh.useEffect)((() => () => {
          window.clearTimeout(nh.current)
        }), []);
        const oh = performance.now(),
          Th = kh.filter((hh => {
            let {
              until: bh
            } = hh;
            return bh > oh
          }));
        return (0, wb.e)(null !== (bh = null === (Bh = Th[0]) || void 0 === Bh ? void 0 : Bh.until) && void 0 !== bh ? bh : 0), Th
      }((0, xh.useMemo)((() => (0, Yh.H)(bh, null)), [bh]));
      return (0, Qh.jsxs)(Qh.Fragment, {
        children: [(0, Qh.jsx)("span", {
          ref: Oh,
          className: "BedwarsWalletReach"
        }), (0, Qh.jsx)("div", {
          ref: Vh,
          className: Zh()("BedwarsWallet", {
            AboveBars: vh
          }),
          children: Yh.e.map((hh => {
            const bh = nh[hh];
            return (0, Qh.jsxs)(uh.c, {
              level: 3,
              surface: "hud",
              className: Zh()("BedwarsWalletChip", {
                Zero: 0 === bh
              }),
              children: [(0, Qh.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Qh.jsx)(lh.e, {
                  itemName: hh,
                  amount: 0
                })
              }), (0, Qh.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: bh
              }), oh.filter((bh => bh.currency === hh)).map((hh => (0, Qh.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${hh.amount}`
              }, hh.id)))]
            }, hh)
          }))
        })]
      })
    }
    var Qb = Bh(42886),
      Lb = Bh(66141);
    const pb = {
      shown: null,
      waiting: []
    };

    function db(hh) {
      if (hh.length <= 4) return hh;
      const bh = hh.reduce(((hh, bh) => bh.at < hh.at ? bh : hh));
      return hh.filter((hh => hh !== bh))
    }
    let Ib = 1;

    function Jb(hh, bh) {
      var Bh, Vh;
      const {
        t: kh
      } = (0, Kh.D)(), Oh = (0, wh.o)(), vh = (0, wh.j)(), [Zh, Rh] = (0, xh.useState)(pb), nh = (0, xh.useRef)(0), oh = (0, xh.useRef)(0);
      (0, xh.useEffect)((() => {
        if (bh) return () => {
          oh.current = performance.now()
        }
      }), [bh]);
      const [, Wh] = (0, xh.useReducer)((hh => hh + 1), 0), [Th, th] = (0, xh.useState)(new Map), [fh, Xh] = (0, xh.useState)(null), [mh, lh] = (0, xh.useState)(null), Ch = (0, xh.useRef)(null);
      Ch.current ??= Sb(hh.get("hud"));
      const ih = hh => {
        const bh = performance.now();
        Rh((Bh => function(hh, bh) {
          return {
            ...hh,
            waiting: db([...hh.waiting, bh])
          }
        }(Bh, {
          ...hh,
          id: Ib++,
          at: bh
        })))
      };
      (0, Qb.c)((() => {
        const hh = performance.now(),
          bh = nh.current <= hh;
        nh.current = hh + 4e3, bh && Wh()
      }));
      const Qh = hh => {
          th((bh => new Map(bh).set(hh, performance.now() + 1600)))
        },
        ph = (0, xh.useRef)(null);
      (0, Hh.e)("localPlayerAliveSet", (bh => {
        var Bh;
        if (!bh) return void(ph.current ??= performance.now());
        const xh = hh.get("death"),
          Vh = ph.current;
        if (ph.current = null, null === Vh || !xh || !(0, Lb.b)(xh.at, Vh)) return;
        const [, vh, Zh, oh, Wh, Th, , , Hh] = xh.wire;
        if (Hh || "match" !== (null === (Bh = hh.get("hud").wire) || void 0 === Bh ? void 0 : Bh[0])) return;
        const th = "player" === vh && "" !== Zh,
          fh = {
            id: Ib++,
            at: performance.now(),
            accent: th ? {
              team: Wh
            } : {
              tone: "Red"
            },
            iconItem: th && "" !== Th ? Th : null,
            icon: "skull",
            title: th ? kh("respawnPage:killedBy", {
              name: Oh(oh)
            }) : dh(kh, vh),
            sub: th ? Th : "" === oh ? "" : kh(`${Lh}lastHitBy`, {
              name: Oh(oh)
            })
          };
        nh.current = 0, Rh((hh => function(hh, bh) {
          return {
            shown: {
              toast: bh,
              until: bh.at + 3e3
            },
            waiting: hh.waiting
          }
        }(hh, fh)))
      })), (0, Uh.h)(Dh("bedDestroyed"), (hh => {
        if (!hh) return;
        const [, bh, Bh, , xh, , Vh] = hh.wire;
        Vh ? Xh({
          until: performance.now() + 2500,
          value: hh.seq
        }) : (Qh(bh), "phase" !== Bh && ih({
          accent: {
            team: bh
          },
          iconItem: (0, Yh.j)(bh),
          title: kh(`${Yh.h}bedDestroyed`, {
            team: (0, Yh.o)(kh, bh)
          }),
          sub: "" === xh ? "" : kh(`${Yh.h}byPlayer`, {
            name: Oh(xh)
          })
        }))
      })), (0, Uh.h)(Dh("teamEliminated"), (bh => {
        var Bh;
        const xh = null === (Bh = hh.get("hud").wire) || void 0 === Bh ? void 0 : Bh[3];
        if (!bh || bh.wire[1] === xh) return;
        const Vh = bh.wire[1];
        Qh(Vh), ih({
          accent: {
            team: Vh
          },
          iconItem: (0, Yh.j)(Vh),
          title: kh(`${Yh.h}teamEliminated`, {
            team: (0, Yh.o)(kh, Vh)
          }),
          sub: ""
        })
      })), (0, Uh.h)(Dh("finalKills"), (hh => {
        const bh = hh.at(-1);
        bh && bh.wire[1] === vh && lh({
          until: performance.now() + 1800,
          value: {
            id: bh.seq,
            victimName: Oh(bh.wire[5])
          }
        })
      })), (0, Uh.h)(Dh("upgrade"), (hh => {
        if (!hh) return;
        const [, bh, Bh, xh, Vh] = hh.wire;
        if (bh === vh) return;
        const Zh = (0, Yh.r)(kh, xh, Vh);
        ih({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === bh ? kh(`${Yh.h}upgradeFree`, {
            upgrade: Zh
          }) : kh(`${Yh.h}upgradeBought`, {
            name: Oh(Bh),
            upgrade: Zh
          }),
          sub: ""
        })
      })), (0, Uh.h)(Dh("hud"), (hh => {
        var bh;
        const Bh = Sb(hh),
          xh = performance.now();
        if ("match" === (null === (bh = hh.wire) || void 0 === bh ? void 0 : bh[0]))
          for (const [Oh, vh] of null !== (Vh = Ch.current) && void 0 !== Vh ? Vh : []) {
            var Vh;
            !Bh.has(Oh) && vh <= xh + 2e3 && ih({
              accent: {
                tone: "bedsGone" === Oh ? "Red" : "Cyan"
              },
              iconItem: (0, Yh.A)(Oh),
              title: (0, Yh.l)(kh, Oh),
              sub: kh(`${Yh.h}phaseReached_${Oh}`)
            })
          }
        Ch.current = Bh
      }));
      const Ih = performance.now(),
        Jh = nh.current > Ih,
        Sh = Jh || bh,
        {
          shown: ah
        } = Zh,
        Nh = null !== ah && ah.until > Ih;
      (0, xh.useEffect)((() => {
        const hh = performance.now();
        Rh((Bh => function(hh, bh, Bh) {
          const {
            shown: xh,
            waiting: Vh
          } = hh, kh = null !== xh && xh.until > bh;
          if (Bh > bh) return kh ? {
            shown: null,
            waiting: db([xh.toast, ...Vh])
          } : hh;
          if (kh) return hh;
          const Oh = Vh.filter((hh => {
            let {
              at: xh
            } = hh;
            return bh - Math.max(xh, Bh) < 15e3
          }));
          if (0 === Oh.length) return null === xh && 0 === Vh.length ? hh : pb;
          const [vh, ...Zh] = Oh;
          return {
            shown: {
              toast: vh,
              until: bh + (Zh.length > 0 ? 2e3 : 3e3)
            },
            waiting: Zh
          }
        }(Bh, hh, bh ? 1 / 0 : Math.max(nh.current, oh.current))))
      }), [Zh, Nh, Jh, bh]);
      const gh = new Map([...Th].filter((hh => {
          let [, bh] = hh;
          return bh > Ih
        }))),
        Fh = [Nh ? ah.until : 0, ...gh.values(), null !== (Bh = null === fh || void 0 === fh ? void 0 : fh.until) && void 0 !== Bh ? Bh : 0, null !== (Vh = null === mh || void 0 === mh ? void 0 : mh.until) && void 0 !== Vh ? Vh : 0, Jh && Zh.waiting.length > 0 ? nh.current : 0].filter((hh => hh > Ih));
      return (0, wb.e)(Fh.length > 0 ? Math.min(...Fh) : 0), {
        toast: Nh && !Sh ? ah.toast : null,
        flashes: gh,
        bedLost: fh && fh.until > Ih ? fh.value : null,
        stamp: mh && mh.until > Ih ? mh.value : null
      }
    }

    function Sb(hh) {
      var bh, Bh;
      return new Map((null !== (bh = null === (Bh = hh.wire) || void 0 === Bh ? void 0 : Bh[6]) && void 0 !== bh ? bh : []).map(((bh, Bh) => {
        let [xh] = bh;
        return [xh, hh.scheduleAt[Bh]]
      })))
    }

    function ab(hh) {
      let {
        store: bh,
        mode: Bh
      } = hh;
      const Vh = (0, ih.e)(bh, "hud"),
        kh = (0, wh.k)(),
        [Oh, vh] = (0, xh.useState)(!1),
        Zh = Jb(bh, Oh),
        {
          t: Rh
        } = (0, Kh.D)();
      ! function(hh, bh) {
        (0, xh.useEffect)((() => (0, Ah.v)({
          mark: (Bh, xh) => function(hh, bh, Bh, xh) {
            const Vh = null === bh.victim.id ? (0, Yh.B)(bh.withItem) : null;
            if (null !== Vh) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: xh(`${Yh.h}bedRow`, {
                team: (0, Yh.o)(xh, Vh)
              })
            };
            const kh = bh.killer.id !== bh.victim.id && hh.get("leaderboard").some((hh => {
              let [Bh] = hh;
              return Bh === bh.killer.id
            }));
            return hh.get("finalKills").some((hh => {
              let {
                at: xh,
                wire: Vh
              } = hh;
              return Vh[4] === bh.victim.id && (!kh || Vh[1] === bh.killer.id) && Math.abs(xh - Bh) < 1e3
            })) ? {
              tag: xh(`${Yh.h}finalTag`),
              className: null,
              victimName: null
            } : null
          }(hh, Bh, xh, bh)
        })), [hh, bh]), (0, Uh.h)(Dh("finalKills"), Ah.s)
      }(bh, Rh);
      const nh = Vh.wire;
      if (!nh || "match" !== nh[0] || kh) return null;
      const oh = nh[4];
      return (0, Qh.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Qh.jsx)(nb, {
          hud: Vh,
          wire: nh,
          moments: Zh,
          matchEvents: Bh.matchEvents,
          onToastsUnder: vh
        }), !oh && (0, Qh.jsxs)(Qh.Fragment, {
          children: [Bh.wallet && (0, Qh.jsx)(ib, {}), (0, Qh.jsx)(Zb, {
            moments: Zh
          })]
        })]
      })
    }
    var Nb = Bh(66147),
      gb = Bh(39995),
      Fb = Bh(66150);

    function sb(hh) {
      var bh;
      let {
        store: Bh,
        state: xh,
        noTierLossKey: Vh
      } = hh;
      const {
        t: kh
      } = (0, Kh.D)(), Oh = (0, wh.o)(), vh = (0, Lb.e)((0, ih.e)(Bh, "death"), xh.alive), Rh = (0, ih.e)(Bh, "hud").wire, nh = Jh(Bh);
      (0, gb.e)(xh.showing);
      const [, oh = "other", Wh = "", Th = "", Hh = "", th = "", fh = []] = null !== vh && void 0 !== vh ? vh : [], Xh = "player" === oh && "" !== Wh, mh = null === Rh || void 0 === Rh || null === (bh = Rh[5].find((hh => {
        let [bh] = hh;
        return bh === Rh[3]
      }))) || void 0 === bh ? void 0 : bh[1], Ch = Xh && (0, Qh.jsxs)(Qh.Fragment, {
        children: [th && (0, Qh.jsxs)(Qh.Fragment, {
          children: [(0, Qh.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Qh.jsx)(lh.e, {
              itemName: th,
              amount: 0
            })
          }), (0, Qh.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: th
          }), (0, Qh.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Qh.jsx)(ah, {
          team: Hh
        }), (0, Qh.jsx)("span", {
          children: (0, Yh.o)(kh, Hh)
        })]
      }), ph = !Xh && "" !== Th && kh(`${Lh}lastHitBy`, {
        name: Oh(Th)
      });
      return (0, Qh.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Xh ? (0, Yh.p)(Hh) : void 0,
        children: [nh && (0, Qh.jsx)(uh.c, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, Qh.jsx)(Sh, {
            result: nh
          })
        }), (0, Qh.jsx)(Fb.b, {
          killerId: Xh ? Wh : null,
          eyebrow: Xh && kh(`${Lh}killedBy`),
          title: Xh ? Oh(Th) : dh(kh, oh),
          detail: Ch || ph,
          state: xh
        }), (0, Qh.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Rh && mh && (0, Qh.jsxs)(uh.c, {
            as: "span",
            level: 3,
            surface: "card",
            className: Zh()("BedwarsDeathChip SmallTextBold", "gone" === mh ? "Bad" : "Good"),
            children: [(0, Qh.jsx)(ah, {
              team: Rh[3],
              gone: "gone" === mh
            }), kh("gone" === mh ? `${Lh}bedGoneLastLife` : `${Lh}bedSafe`)]
          }), vh && fh.map((hh => (0, Qh.jsx)(qb, {
            loss: hh
          }, hh[0]))), vh && 0 === fh.length && (0, Qh.jsx)(uh.c, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: kh(`${Lh}${Vh}`)
          })]
        }), (0, Qh.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: xh.status
        })]
      })
    }

    function qb(hh) {
      let {
        loss: [bh, Bh, xh]
      } = hh;
      const {
        t: Vh
      } = (0, Kh.D)();
      return (0, Qh.jsxs)(uh.c, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== xh && (0, Qh.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Qh.jsx)(lh.e, {
            itemName: `${xh} ${bh}`,
            amount: 0
          })
        }), Vh(`${Lh}tool_${bh}`), ": ", (0, Qh.jsx)("s", {
          children: Bh
        }), "" !== xh && ` \u2192 ${xh}`]
      })
    }

    function zb(hh) {
      var bh;
      let {
        store: Bh,
        actions: Vh,
        showing: kh
      } = hh;
      const {
        t: Oh
      } = (0, Kh.D)(), vh = (0, ih.e)(Bh, "hud").wire, Zh = (0, ih.e)(Bh, "eliminations"), Rh = (0, ih.e)(Bh, "leaderboard"), nh = Jh(Bh), oh = (0, wh.j)(), [Wh, Th] = (0, xh.useState)(null);
      (0, xh.useLayoutEffect)((() => {
        const hh = null === Wh || void 0 === Wh ? void 0 : Wh.parentElement;
        if (!Wh || !hh) return;
        const bh = () => {
          hh.style.setProperty("--bwCardWidth", `${Wh.offsetWidth+1}px`);
          const bh = [...hh.querySelectorAll(".RespawnActionLabel")].some((hh => hh.offsetHeight > 1.6 * parseFloat(getComputedStyle(hh).fontSize)));
          hh.classList.toggle("BedwarsEliminatedWrapped", bh)
        };
        bh();
        const Bh = new ResizeObserver(bh);
        Bh.observe(Wh), Bh.observe(hh);
        const xh = hh.querySelector(".BedwarsEliminatedActions");
        return xh && Bh.observe(xh), () => {
          Bh.disconnect()
        }
      }), [Wh]);
      const Hh = null !== vh && (null !== nh || "match" === vh[0] && vh[4]) && "" !== vh[3];
      if ((0, gb.e)(kh && Hh), !vh || !Hh) return (0, Qh.jsx)(Qh.Fragment, {
        children: Vh
      });
      const fh = vh[3],
        Xh = null === (bh = Zh.find((hh => hh.wire[1] === fh))) || void 0 === bh ? void 0 : bh.wire,
        mh = Rh.find((hh => hh[0] === oh));
      return (0, Qh.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Qh.jsxs)(uh.c, {
          level: 3,
          surface: "panel",
          ref: Th,
          className: "BedwarsEliminatedCard",
          children: [nh && (0, Qh.jsx)(Sh, {
            result: nh
          }), !nh && (0, Qh.jsxs)(Qh.Fragment, {
            children: [(0, Qh.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Qh.jsx)(th.b, {
                name: "skull"
              }), Oh(`${Lh}eliminated`)]
            }), (0, Qh.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [Xh && (0, Qh.jsxs)(Qh.Fragment, {
                children: ["#", Xh[2], " ", (0, Qh.jsx)("span", {
                  children: Oh(`${Lh}ofTeams`, {
                    teams: String(Xh[3])
                  })
                })]
              }), !Xh && (0, Qh.jsx)("span", {
                children: Oh(`${Lh}teamPlaysOn`)
              })]
            })]
          }), mh && (0, Qh.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Qh.jsx)(wh.i, {
              surface: "card",
              value: String(mh[4]),
              label: Oh(`${Lh}finalKills`)
            }), (0, Qh.jsx)(wh.i, {
              surface: "card",
              value: String(mh[5]),
              label: Oh(`${Lh}bedsBroken`)
            }), (0, Qh.jsx)(wh.i, {
              surface: "card",
              value: String(mh[3]),
              label: Oh(`${Lh}kills`)
            })]
          })]
        }), (0, Qh.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Vh
        })]
      })
    }
    var cb = Bh(3046),
      Db = Bh(39982),
      jb = Bh(7153),
      eb = Bh(42846),
      Gb = Bh(39752),
      yb = Bh(7498),
      Pb = Bh(66153);

    function rb(hh) {
      var bh;
      let {
        store: Bh
      } = hh;
      const Vh = (0, ih.e)(Bh, "roundEnd"),
        [kh, , , Oh = ""] = null !== (bh = (0, ih.e)(Bh, "hud").wire) && void 0 !== bh ? bh : [],
        vh = (0, Hh.m)("localPlayerAlive"),
        Zh = (0, Ch.i)(Vh.lobbyAt),
        Rh = (0, wh.k)(),
        [nh, oh] = (0, xh.useState)(0),
        {
          isUiHidden: Wh
        } = (0, Mh.m)(["isUiHidden"]),
        Th = !1 === (0, jb.k)(),
        th = "roundEnd" === Vh.wire[0] && "ended" === kh && vh && Zh > 0 && !Rh && nh !== Vh.lobbyAt && !Wh && Th;
      return (0, gb.p)(th), (0, Qh.jsx)(Gb.b, {
        showing: th,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Vh.wire[0] && (0, Qh.jsx)(Ub, {
          wire: Vh.wire,
          myTeam: Oh,
          secondsLeft: Zh,
          close: () => {
            oh(Vh.lobbyAt)
          }
        })
      })
    }

    function Ub(hh) {
      let {
        wire: bh,
        myTeam: Bh,
        secondsLeft: Vh,
        close: kh
      } = hh;
      const {
        t: Oh
      } = (0, Kh.D)(), vh = (0, eb.d)(), Rh = (0, Db.m)(), [nh] = (0, xh.useState)((() => performance.now())), oh = (0, gb.k)(nh), [, Wh, , Th, Hh, fh, mh, lh, Ch, ih] = bh;
      return (0, Qh.jsx)(yb.c, {
        close: kh,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Qh.jsxs)("section", {
          className: Zh()("BedwarsResults", "win" === Wh ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Qh.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Qh.jsx)(wh.h, {
              children: Ih(Oh, bh)
            }), "spectated" !== Wh && "" !== Th && (0, Qh.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, Yh.p)(Th),
              children: Oh(`${Lh}teamWins`, {
                team: (0, Yh.o)(Oh, Th)
              })
            })]
          }), (0, Qh.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [fh && (0, Qh.jsx)(Ab, {
              mvp: fh
            }), "spectated" !== Wh && (0, Qh.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Qh.jsx)(wh.i, {
                surface: "hud",
                value: String(lh),
                label: Oh(`${Lh}finalKills`)
              }), (0, Qh.jsx)(wh.i, {
                surface: "hud",
                value: String(Ch),
                label: Oh(`${Lh}bedsBroken`)
              }), (0, Qh.jsx)(wh.i, {
                surface: "hud",
                value: String(mh),
                label: Oh(`${Lh}kills`)
              })]
            }), Hh.length > 0 && (0, Qh.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Hh.map((hh => (0, Qh.jsx)(Mb, {
                entry: hh,
                mine: hh[0] === Bh && "spectated" !== Wh
              }, hh[0])))
            })]
          }), (0, Qh.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Qh.jsxs)(Xh.R, {
              onClick: cb.f,
              disabled: !oh,
              touchPressOn: "pointerup",
              children: [(0, Qh.jsx)(th.b, {
                name: "door-open"
              }), " ", Oh(`${Lh}leave`)]
            }), (0, Qh.jsx)(Xh.c, {
              onClick: kh,
              disabled: !oh,
              touchPressOn: "pointerup",
              children: Oh("sessionBasedGame:stayInLobby")
            }), (0, Qh.jsxs)(Xh.l, {
              className: "BedwarsResultsPlayAgain",
              onClick: vh,
              disabled: !oh,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Qh.jsx)(Pb.b, {
                secondsLeft: Vh,
                totalSeconds: Math.round(ih / 1e3),
                done: !1
              }), Oh("respawnPage:playAgain")]
            })]
          }), null !== Rh && (0, Qh.jsx)(Db.i, {
            offer: Rh
          })]
        })
      })
    }

    function Ab(hh) {
      let {
        mvp: [bh, Bh, xh, , , Vh, kh]
      } = hh;
      const {
        t: Oh
      } = (0, Kh.D)(), vh = (0, wh.o)();
      return (0, Qh.jsxs)(uh.c, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, Yh.p)(xh),
        children: [(0, Qh.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Qh.jsx)(th.b, {
            name: "crown"
          })
        }), (0, Qh.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Qh.jsx)(wh.e, {
            playerId: bh
          })
        }), (0, Qh.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Oh(`${Lh}mvp`)
        }), (0, Qh.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: vh(Bh)
        }), (0, Qh.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Oh(`${Lh}mvpStats`, {
            finalKills: String(Vh),
            beds: String(kh)
          })
        })]
      })
    }

    function Mb(hh) {
      let {
        entry: [bh, Bh],
        mine: xh
      } = hh;
      const {
        t: Vh
      } = (0, Kh.D)();
      return (0, Qh.jsxs)("li", {
        className: Zh()("BedwarsResultsPlace SmallTextBold", {
          Mine: xh
        }),
        style: (0, Yh.p)(bh),
        children: [(0, Qh.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Bh]
        }), (0, Qh.jsx)(ah, {
          team: bh
        }), (0, Qh.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, Yh.o)(Vh, bh)
        })]
      })
    }

    function Eb(hh) {
      var bh, Bh;
      let {
        store: Vh,
        mode: Oh
      } = hh;
      const vh = "lobby" !== (null !== (bh = null === (Bh = (0, ih.e)(Vh, "hud").wire) || void 0 === Bh ? void 0 : Bh[0]) && void 0 !== bh ? bh : "lobby");
      return (0, Nb.b)(vh), (0, xh.useEffect)((() => {
        const hh = (0, kh.R)((hh => (0, Qh.jsx)(sb, {
            store: Vh,
            state: hh,
            noTierLossKey: Oh.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          bh = (0, kh.K)(((hh, bh) => (0, Qh.jsx)(zb, {
            store: Vh,
            actions: hh,
            showing: bh
          })));
        return () => {
          hh(), bh()
        }
      }), [Vh, Oh.noTierLossKey]), (0, Qh.jsx)(rb, {
        store: Vh
      })
    }

    function ub(hh) {
      return (0, Qh.jsxs)(Qh.Fragment, {
        children: [(0, Qh.jsx)(ab, {
          ...hh
        }), (0, Qh.jsx)(Eb, {
          ...hh
        }), (0, Qh.jsx)(Ph, {
          ...hh
        })]
      })
    }
    const hB = "BedwarsUi";
    class bB {
      constructor(hh) {
        this.mode = hh, this.store = new jh, this.votes = null, this.unregisterUi = null
      }
      open(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(hB);
        const Bh = (0, Oh.f)(hh);
        this.votes = Bh, this.unregisterUi = (0, kh.U)((0, xh.createElement)(xh.Fragment, null, (0, xh.createElement)(ub, {
          store: this.store,
          votes: Bh,
          mode: this.mode
        }), bh), {
          content: (0, xh.createElement)(Nh, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var hh, bh;
        document.body.classList.remove(hB), null === (hh = this.unregisterUi) || void 0 === hh || hh.call(this), this.unregisterUi = null, null === (bh = this.votes) || void 0 === bh || bh.dispose(), this.votes = null
      }
      QW(hh, bh) {
        if (this.store.QW(hh, bh) && hh === Vh) {
          var Bh;
          const hh = this.store.get("lobby").wire;
          null === (Bh = this.votes) || void 0 === Bh || Bh.onCards("lobby" === hh[0] ? hh[7] : [])
        }
      }
    }
  },
  39822: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Wh,
      B: () => Zh,
      E: () => nh,
      H: () => Kh,
      e: () => kh,
      h: () => Vh,
      j: () => vh,
      l: () => oh,
      o: () => Rh,
      p: () => Oh,
      r: () => th,
      v: () => fh,
      w: () => mh,
      x: () => Th
    });
    var xh = Bh(133);
    const Vh = "bedwarsHud:",
      kh = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Oh(hh) {
      if ("" !== hh) return {
        "--team": (0, xh.F)(hh),
        "--teamText": (0, xh.J)(hh)
      }
    }

    function vh(hh) {
      return `${(0,xh.E)(hh)} Bed`
    }

    function Zh(hh) {
      const bh = /^_?(\w+) Bed$/.exec(hh);
      return bh ? (0, xh.w)(bh[1]) : null
    }

    function Rh(hh, bh) {
      return hh(`${Vh}team_${bh}`)
    }

    function nh(hh, bh) {
      return [...hh.filter((hh => {
        let [Bh] = hh;
        return Bh === bh
      })), ...hh.filter((hh => {
        let [Bh] = hh;
        return Bh !== bh
      }))]
    }

    function oh(hh, bh) {
      return hh(`${Vh}phase_${bh}`)
    }

    function Wh(hh) {
      switch (hh) {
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

    function Th(hh) {
      return "slowerRespawns" === hh ? "hourglass" : "shield-halved"
    }
    const Hh = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function th(hh, bh, Bh) {
      return Hh.has(bh) ? hh(`${Vh}upgrade_${bh}`, {
        level: (0, xh.A)(Bh)
      }) : hh("alarm" === bh && Bh >= 2 ? `${Vh}upgrade_recallAlarm` : `${Vh}upgrade_${bh}`)
    }

    function fh(hh) {
      return hh.chest ? null : kh.map((bh => {
        let Bh = 0;
        for (const Vh of hh.player) {
          var xh;
          if ((null === Vh || void 0 === Vh ? void 0 : Vh.name) === bh) Bh += null !== (xh = Vh.amount) && void 0 !== xh ? xh : 1
        }
        return Bh
      })).join(",")
    }

    function Xh(hh) {
      return hh.split(",").map(Number)
    }

    function Kh(hh, bh) {
      const Bh = null === bh ? void 0 : Xh(bh);
      return Object.fromEntries(kh.map(((bh, xh) => {
        var Vh;
        const kh = hh[bh],
          Oh = null !== (Vh = null === kh || void 0 === kh ? void 0 : kh.amount) && void 0 !== Vh ? Vh : 0,
          vh = null === kh || void 0 === kh ? void 0 : kh.inventoryAmount;
        return [bh, Bh && void 0 !== vh ? Math.max(0, Oh + Bh[xh] - vh) : Oh]
      })))
    }

    function mh(hh, bh) {
      const Bh = Xh(bh);
      return kh.every(((bh, xh) => {
        var Vh;
        return (null === (Vh = hh[bh]) || void 0 === Vh ? void 0 : Vh.inventoryAmount) === Bh[xh]
      }))
    }
  },
  66061: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh
    });
    var xh = Bh(133),
      Vh = Bh(43093);
    const kh = ["Leaf Bed", "_Leaf Bed Head", ...xh.gc.flatMap((hh => [`${hh} Bed`, `_${hh} Bed Head`, `${hh} Strongbed`, `_${hh} Strongbed Head`]))];

    function Oh() {
      let hh;
      return {
        onCreate(bh) {
          hh = bh
        },
        altVetoBlocks: kh,
        onPlayerAttemptAltAction(bh, Bh, xh, kh, Oh, vh) {
          var Zh, Rh;
          if ((0, Vh.c)(hh.getMetaInfo(Oh).rootName) && (!hh.isEntityInteractable(vh) && (function(hh) {
              return "CubeBlock" === hh || "SlabBlock" === hh || "StairsBlock" === hh
            }(Rh = null === (Zh = hh.eD(bh)) || void 0 === Zh ? void 0 : Zh.typeObj.type) || "TwoDBlock" === Rh))) return "preventAction"
        }
      }
    }
  },
  43093: (hh, bh, Bh) => {
    function xh(hh) {
      return hh.includes("Leaf Bed")
    }

    function Vh(hh) {
      return / Bed(?: Head)?(?:\||$)/.test(hh) && !xh(hh)
    }

    function kh(hh) {
      return hh.includes(" Strongbed")
    }

    function Oh(hh) {
      return xh(hh) || Vh(hh) || kh(hh)
    }
    Bh.d(bh, {
      c: () => Oh,
      g: () => xh,
      k: () => kh,
      n: () => Vh
    })
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);