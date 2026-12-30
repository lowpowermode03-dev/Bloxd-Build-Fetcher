export const id = 234;
export const ids = [234];
export const modules = {
  39960: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Zm,
      g: () => om,
      h: () => km
    });
    var am = Qm(54),
      Xm = Qm(454),
      Om = Qm(5067),
      nm = Qm(1523),
      gm = Qm(1934),
      Ym = Qm(1835),
      cm = Qm(1469),
      Km = Qm(16),
      ym = Qm(1361),
      em = Qm(39962),
      Fm = Qm(10855),
      bm = Qm(39965);
    const Vm = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Dm(mm, xm) {
      const Qm = 0 === mm.kills ? null : xm(1 === mm.kills && mm.finalKill ? "postMatch:potgFinalKill" : Vm[Math.min(mm.kills, Vm.length - 1)]);
      if (0 === mm.beds) return null !== Qm && void 0 !== Qm ? Qm : "";
      if (null === Qm) return 1 === mm.beds ? xm("postMatch:potgBedBreak") : xm("postMatch:potgBedBreaks", {
        count: String(mm.beds)
      });
      const am = 1 === mm.beds ? xm("postMatch:potgBedBreakJoined") : xm("postMatch:potgBedBreaks", {
        count: String(mm.beds)
      });
      return xm("postMatch:potgKillsAndBeds", {
        kills: Qm,
        beds: am
      })
    }
    var um = Qm(39970),
      Pm = Qm(1375);
    let tm = null;
    const Jm = new Set;

    function Am() {
      const mm = km(),
        xm = function() {
          const [mm, xm] = (0, am.useState)(tm);
          return (0, am.useEffect)((() => {
            const mm = () => {
              xm(tm)
            };
            return Jm.add(mm), mm(), () => {
              Jm.delete(mm)
            }
          }), []), mm
        }(),
        Qm = (0, um.g)(),
        Xm = (0, em.f)(),
        {
          isUiHidden: Om
        } = (0, Km.s)(["isUiHidden"]);
      return null === mm || xm === mm.key || Qm || Xm || Om ? null : mm
    }

    function Zm() {
      const mm = Am(),
        xm = function() {
          const {
            isTouchScreen: mm,
            menuStack: xm
          } = (0, Km.s)(["isTouchScreen", "menuStack"]);
          return !mm && (0, ym.j)(xm) && !(0, ym.o)(xm, Xm.r.SHOP) && !(0, ym.o)(xm, Xm.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: Qm
        } = (0, Km.s)(["crosshairGameView"]);
      return null === mm || !xm || Qm ? null : (0, Pm.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Pm.jsx)(om, {
          offer: mm,
          close: () => {
            ! function(mm) {
              tm = mm;
              for (const xm of Jm) xm()
            }(mm.key)
          }
        })
      })
    }

    function km() {
      const mm = (0, Om.j)("matchReplay");
      return null !== mm && (0, Fm.g)(mm.key) ? null : mm
    }

    function om(mm) {
      let {
        offer: xm,
        close: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return (0, Pm.jsxs)(nm.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== xm.play && (0, Pm.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Pm.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: am("postMatch:playOfTheGame", {
              name: xm.play.name
            })
          }), (0, Pm.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Dm(xm.play, am)
          })]
        }), (0, Pm.jsxs)(gm.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var mm, Qm;
            (0, Fm.j)(xm.key, null !== (mm = null === (Qm = xm.play) || void 0 === Qm ? void 0 : Qm.playerEntityId) && void 0 !== mm ? mm : null).catch(bm.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Pm.jsx)(Ym.d, {
            name: "play"
          }), " ", null !== xm.play ? am("postMatch:watch") : am("postMatch:watchMatch")]
        }), void 0 !== Qm && (0, Pm.jsx)(gm.h, {
          className: "MatchReplayCardClose",
          onClick: Qm,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39970: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Dm,
      e: () => um,
      g: () => Ym,
      i: () => Km,
      k: () => em,
      n: () => Vm
    });
    var am = Qm(54),
      Xm = Qm(1586),
      Om = Qm(16);
    let nm = !1;
    const gm = new Xm.e;

    function Ym() {
      const [mm, xm] = (0, am.useState)(nm);
      return (0, am.useEffect)((() => (xm(nm), gm.add(xm))), []), mm
    }
    const cm = 800;

    function Km(mm) {
      return tm(mm + cm)
    }
    const ym = 600;

    function em(mm) {
      return tm(mm + ym)
    }
    let Fm = 0,
      bm = 0;

    function Vm(mm) {
      (0, am.useEffect)((() => {
        if (mm) return Pm(Fm + 1, bm), () => {
          Pm(Fm - 1, bm)
        }
      }), [mm])
    }

    function Dm(mm) {
      (0, am.useEffect)((() => {
        if (mm) return Om.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Om.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [mm])
    }

    function um(mm) {
      (0, am.useEffect)((() => {
        if (mm) return Pm(Fm, bm + 1), () => {
          Pm(Fm, bm - 1)
        }
      }), [mm])
    }

    function Pm(mm, xm) {
      Fm = mm, bm = xm, Om.e.set({
        isUiHiddenByPostMatch: mm > 0
      });
      const Qm = mm + xm > 0;
      Qm !== nm && (nm = Qm, gm.forEach((mm => {
        mm(Qm)
      })))
    }

    function tm(mm) {
      const [xm, Qm] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        const xm = mm - performance.now();
        if (xm <= 0) return void Qm(mm);
        const am = window.setTimeout((() => {
          Qm(mm)
        }), xm);
        return () => {
          window.clearTimeout(am)
        }
      }), [mm]), xm === mm || performance.now() >= mm
    }
  },
  39965: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => gm,
      g: () => nm
    });
    var am = Qm(1805),
      Xm = Qm(10867);
    const Om = "Failed to load recording";

    function nm(mm, xm, Qm) {
      var Om;
      console.error(xm), am.NotificationProvider.showAlertPopup({
        title: mm,
        subtitle: null !== (Om = (0, Xm.o)(xm)) && void 0 !== Om ? Om : Qm,
        confirmText: "OK"
      })
    }

    function gm(mm) {
      nm(Om, mm, Xm.d.cantOpen.text)
    }
  },
  39962: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => nm
    });
    var am = Qm(2762),
      Xm = Qm(7239),
      Om = Qm(7234);

    function nm() {
      const mm = (0, Om.j)(),
        xm = (0, am.h)("replay", (mm => null !== mm));
      return mm || xm
    }

    function gm() {
      const mm = nm(),
        xm = (0, Xm.g)(Om.g),
        Qm = (0, am.h)("connectedGame", (mm => mm.replay));
      return mm || xm || Qm
    }
  },
  42815: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(54),
      Xm = Qm(13502),
      Om = Qm(2762);

    function nm(mm) {
      (0, Om.c)("shotDamageToShow", mm);
      const xm = (0, am.useRef)(mm);
      (0, am.useLayoutEffect)((() => {
        xm.current = mm
      })), (0, am.useEffect)((() => (0, Xm.m)((() => {
        xm.current()
      }))), [])
    }
  },
  42772: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym
    });
    var am = Qm(104),
      Xm = Qm(16),
      Om = Qm(2762),
      nm = Qm(1733),
      gm = Qm(2007);

    function Ym() {
      const mm = (0, gm.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: xm,
          review: Qm
        } = (0, Om.k)("connectedGame");
      return () => {
        Qm ? (0, gm.navigateToHomePage)() : (0, nm.kb)((() => {
          (0, Xm.o)("inGameReplay"), mm((0, am.d)(xm))
        }), "video_start")
      }
    }
  },
  13657: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm
    });
    var am = Qm(16),
      Xm = Qm(3129),
      Om = Qm(1805),
      nm = Qm(1851);
    const gm = async () => {
      if ((0, nm.k)()) {
        if (!0 !== await Om.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== am.e.get("gameState")) return
      }(0, Xm.e)()
    }
  },
  65831: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => QQ
    });
    var am = Qm(54);
    const Xm = "bedwarsLobby";
    var Om = Qm(5094),
      nm = Qm(65836),
      gm = Qm(1349),
      Ym = Qm.n(gm),
      cm = Qm(454),
      Km = Qm(715),
      ym = Qm(428),
      em = Qm(1351),
      Fm = Qm(13657),
      bm = Qm(2762),
      Vm = Qm(1835),
      Dm = Qm(2653),
      um = Qm(1934),
      Pm = Qm(1469),
      tm = Qm(65849),
      Jm = Qm(65855),
      Am = Qm(2873),
      Zm = Qm(42781),
      km = Qm(65858),
      om = Qm(39799),
      Sm = Qm(1375);
    const Tm = "bedwarsOverlays:",
      rm = {
        void: `${Tm}diedVoid`,
        fall: `${Tm}diedFall`,
        mob: `${Tm}diedMob`,
        other: "respawnPage:youDied"
      };

    function dm(mm, xm) {
      return mm(rm["player" === xm ? "other" : xm])
    }

    function sm(mm, xm) {
      const [, Qm, am, Xm, Om] = xm;
      return "spectated" === Qm ? "" === Xm ? mm(`${Tm}matchOver`) : mm(`${Tm}teamWins`, {
        team: (0, om.g)(mm, Xm)
      }) : "win" === Qm ? mm(`${Tm}victory`) : 0 === am || Om.length <= 2 ? mm(`${Tm}defeat`) : mm(`${Tm}placeTitle`, {
        place: String(am)
      })
    }

    function Gm(mm) {
      var xm;
      const Qm = null === (xm = (0, km.f)(mm, "hud").wire) || void 0 === xm ? void 0 : xm[0],
        {
          wire: am,
          lobbyAt: Xm
        } = (0, km.f)(mm, "roundEnd"),
        Om = (0, Zm.e)(Xm) > 0;
      return "ended" === Qm && "roundEnd" === am[0] && "spectated" !== am[1] && Om ? am : null
    }

    function fm(mm) {
      let {
        result: xm
      } = mm;
      const {
        t: Qm
      } = (0, Pm.A)(), am = xm[3];
      return (0, Sm.jsxs)("div", {
        className: Ym()("BedwarsResultHeading", {
          Won: "win" === xm[1]
        }),
        children: [(0, Sm.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: sm(Qm, xm)
        }), "" !== am && (0, Sm.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, om.i)(am),
          children: Qm(`${Tm}teamWins`, {
            team: (0, om.g)(Qm, am)
          })
        })]
      })
    }

    function hm(mm) {
      let {
        team: xm,
        gone: Qm = !1
      } = mm;
      return (0, Sm.jsx)("span", {
        className: Ym()("BedwarsBedIcon", {
          Gone: Qm
        }),
        children: (0, Sm.jsx)(Am.d, {
          itemName: (0, om.d)(xm),
          amount: 0
        })
      })
    }

    function Um(mm) {
      var xm;
      let {
        store: Qm,
        titleKey: am
      } = mm;
      const {
        t: Xm
      } = (0, Pm.A)(), nm = (0, km.f)(Qm, "leaderboard"), gm = (0, km.f)(Qm, "spectators"), Km = (0, Jm.q)(), [, ym = "", bm = "", Dm = "", , Am = []] = null !== (xm = (0, km.f)(Qm, "hud").wire) && void 0 !== xm ? xm : [], Zm = Am.filter((mm => mm[3] > 0)), rm = (0, om.B)(Zm, Dm);
      return (0, Sm.jsx)(tm.h, {
        titleId: "bedwarsBoardTitle",
        title: Xm(`${Tm}${am}`),
        className: Ym()("BedwarsBoard", {
          BedwarsBoardCols3: wm(Am.length)
        }),
        leading: (0, Sm.jsxs)(um.T, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Fm.d)()
          },
          children: [(0, Sm.jsx)(Vm.d, {
            name: "arrow-left"
          }), " ", Xm(`${Tm}leave`)]
        }),
        meta: (0, Sm.jsxs)(Sm.Fragment, {
          children: [ym && (0, Sm.jsx)("span", {
            children: ym
          }), bm && (0, Sm.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: bm
          })]
        }),
        footer: (0, Sm.jsxs)(Sm.Fragment, {
          children: [(0, Sm.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: gm.length > 0 && (0, Sm.jsxs)(Sm.Fragment, {
              children: [(0, Sm.jsx)(Vm.d, {
                name: "eye"
              }), " ", Xm(`${Tm}watching`, {
                count: gm.length
              }), " ", (0, Sm.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: gm.map(Km).join(", ")
              })]
            })
          }), (0, Sm.jsx)(um.f, {
            onClick: () => {
              (0, Om.p)(), em.d.openPage(cm.r.LOBBY_LEADERBOARD)
            },
            children: Xm(`${Tm}lobbyAndPlayers`)
          })]
        }),
        children: rm.map((mm => (0, Sm.jsx)(Nm, {
          team: mm,
          mine: mm[0] === Dm,
          rows: nm.filter((xm => xm[2] === mm[0]))
        }, mm[0])))
      })
    }

    function Nm(mm) {
      let {
        team: [xm, Qm, am, , Xm],
        mine: Om,
        rows: nm
      } = mm;
      const {
        t: gm
      } = (0, Pm.A)(), cm = (0, Jm.q)(), Km = (0, Jm.i)(), ym = (0, bm.k)("lobbyLeaderboardRows"), em = (0, bm.k)("players"), Fm = [{
        key: "name",
        header: (0, Sm.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Sm.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Sm.jsx)(hm, {
              team: xm,
              gone: "gone" === Qm
            }), (0, om.g)(gm, xm), Om && (0, Sm.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", gm(`${Tm}you`)]
            })]
          }), (0, Sm.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Qm && (0, Sm.jsxs)(Sm.Fragment, {
              children: [(0, Sm.jsx)(Vm.d, {
                name: "check"
              }), " ", gm(`${Tm}bed`)]
            }), "gone" === Qm && !Xm && gm(`${Tm}alive`, {
              players: String(am)
            }), "gone" === Qm && Xm && gm(`${Tm}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Sm.jsx)("abbr", {
          title: gm(`${Tm}kills`),
          children: gm(`${Tm}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Sm.jsx)("abbr", {
          title: gm(`${Tm}finalKills`),
          children: gm(`${Tm}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Sm.jsx)("abbr", {
          title: gm(`${Tm}bedsBroken`),
          children: gm(`${Tm}bedsShort`)
        })
      }];
      return (0, Sm.jsx)(tm.g, {
        card: !0,
        className: Ym()("BedwarsBoardCard", {
          Mine: Om
        }),
        columns: Fm,
        teamStyle: (0, om.i)(xm),
        rows: nm,
        getRowKey: mm => mm[0],
        renderRow: mm => {
          let [xm, Qm, , am, Xm, Om, nm] = mm;
          return (0, Sm.jsx)(tm.c, {
            playerId: xm,
            name: Im(em.byId[xm], cm(Qm)),
            mine: xm === Km,
            dead: "alive" !== nm,
            note: Em(ym[xm]),
            values: [am, Xm, Om]
          })
        }
      })
    }

    function wm(mm) {
      return 3 === mm || 5 === mm || 6 === mm
    }

    function Im(mm, xm) {
      var Qm;
      if ((null === mm || void 0 === mm ? void 0 : mm.name) !== xm) return xm;
      const am = null === (Qm = mm.cosmetics) || void 0 === Qm ? void 0 : Qm.nameColour;
      return (0, Sm.jsx)(Dm.b, {
        text: (0, Km.k)(mm.ranks, xm, am === ym.b ? void 0 : am)
      })
    }

    function Em(mm) {
      var xm, Qm;
      const am = null === mm || void 0 === mm || null === (xm = mm.values) || void 0 === xm ? void 0 : xm.rank,
        Xm = null === mm || void 0 === mm || null === (Qm = mm.values) || void 0 === Qm ? void 0 : Qm.mmrDisplay;
      return void 0 === am || void 0 === Xm ? null : (0, Sm.jsxs)(Sm.Fragment, {
        children: [(0, Sm.jsx)(Dm.b, {
          text: am
        }), " \xb7 ", (0, Sm.jsx)(Dm.b, {
          text: Xm
        })]
      })
    }
    var Bm = Qm(65866);
    const pm = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function lm(mm) {
      return `bedwars:${mm}`
    }
    class Mm extends km.e {
      constructor() {
        super(lm, {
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
      Dy(mm, xm) {
        switch (mm) {
          case "bedwarsHud":
            return this.receiveHud(xm), !0;
          case Xm: {
            const mm = xm;
            return this.set("lobby", {
              wire: mm,
              startsAt: "lobby" === mm[0] ? (0, Bm.e)(mm[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const mm = xm;
            return this.set("roundEnd", {
              wire: mm,
              lobbyAt: "roundEnd" === mm[0] ? performance.now() + mm[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [mm, Qm] = xm;
            return this.set("leaderboard", mm), this.set("spectators", Qm), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(xm), !0;
          default:
            return !1
        }
      }
      receiveHud(mm) {
        var xm, Qm;
        const am = this.get("hud"),
          Xm = (null === (xm = am.wire) || void 0 === xm ? void 0 : xm[0]) === mm[0];
        if (am.wire && !Xm && "lobby" === mm[0]) {
          for (const mm of pm) this.set(mm, null);
          this.set("eliminations", [])
        }
        const Om = new Map(Xm && am.wire ? am.wire[6].map(((mm, xm) => {
            let [Qm] = mm;
            return [Qm, am.scheduleAt[xm]]
          })) : []),
          [nm, gm] = mm[7],
          Ym = mm[8],
          cm = Xm ? null === (Qm = am.wire) || void 0 === Qm ? void 0 : Qm[8] : null,
          Km = null !== Ym && (null === cm || void 0 === cm ? void 0 : cm[0]) === Ym[0] && cm[1] === Ym[1];
        this.set("hud", {
          wire: mm,
          scheduleAt: mm[6].map((mm => {
            var xm;
            let [Qm, am] = mm;
            return (0, Bm.e)(am, null !== (xm = Om.get(Qm)) && void 0 !== xm ? xm : 0)
          })),
          shrinkAt: "scheduled" === nm ? (0, Bm.e)(gm, am.shrinkAt) : 0,
          matchEventAt: null === Ym ? 0 : (0, Bm.e)(Ym[2], Km ? am.matchEventAt : 0)
        })
      }
      receiveEvent(mm) {
        switch (mm[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(mm)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(mm));
            break;
          case "teamEliminated": {
            const xm = this.entry(mm);
            this.set("teamEliminated", xm), this.set("eliminations", [...this.get("eliminations"), xm]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(mm));
            break;
          case "alarm":
            this.set("alarm", this.entry(mm));
            break;
          case "death":
            this.set("death", this.entry(mm))
        }
      }
    }
    var im = Qm(65873),
      Wm = Qm(65875),
      jm = Qm(65892);

    function qm(mm) {
      let {
        store: xm,
        votes: Qm,
        mode: am
      } = mm;
      const Xm = (0, km.f)(xm, "lobby");
      if ("lobby" !== Xm.wire[0]) return null;
      const Om = Xm.wire;
      return (0, Sm.jsx)(im.b, {
        status: (0, Sm.jsx)(zm, {
          wire: Om,
          startsAt: Xm.startsAt
        }),
        cards: Om[7].length > 0 && (0, Sm.jsx)(jm.b, {
          maps: Om[7],
          myVoteWeight: Om[8],
          mapAdd: Om[9],
          votes: Qm,
          imageDir: am.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: mm => "" === mm ? null : mm
        })
      })
    }
    const zm = (0, am.memo)((function(mm) {
      let {
        wire: xm,
        startsAt: Qm
      } = mm;
      const [, am, , Xm, Om, nm, gm] = xm, {
        t: Ym
      } = (0, Pm.A)();
      return (0, Sm.jsxs)(Wm.e, {
        waiting: "waiting" === am,
        startsAt: Qm,
        children: [nm.length > 0 && (0, Sm.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Sm.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: nm.map((mm => {
              let [xm, Qm, am] = mm;
              return (0, Sm.jsx)(Wm.b, {
                className: "BedwarsLobbyPad",
                label: gm === xm ? (0, om.g)(Ym, xm) : void 0,
                title: (0, om.g)(Ym, xm),
                count: Qm,
                cap: am,
                mine: gm === xm,
                style: (0, om.i)(xm)
              }, xm)
            }))
          }), (0, Sm.jsx)(Wm.g, {
            onPad: "" !== gm
          })]
        }), 0 === nm.length && (0, Sm.jsx)(Wm.c, {
          count: Xm,
          max: Om
        })]
      })
    }));
    var Lm = Qm(1920),
      Cm = Qm(42688),
      Rm = Qm(16),
      Hm = Qm(2853),
      mx = Qm(1523),
      xx = Qm(7309),
      Qx = Qm(1391),
      ax = Qm(1136),
      Xx = Qm(65899),
      Ox = Qm(65877);
    const nx = "--bedwarsStatusEnd",
      gx = "data-bedwars-beside";
    var Yx = Qm(65902);

    function vx(mm) {
      let {
        moments: xm
      } = mm;
      const {
        t: Qm
      } = (0, Pm.A)(), {
        isTouchScreen: am
      } = (0, Rm.s)(["isTouchScreen"]), {
        bedLost: Xm,
        stamp: Om
      } = xm;
      return (0, Sm.jsxs)(Sm.Fragment, {
        children: [null !== Xm && (0, Sm.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Xm), null !== Om && (0, Sm.jsx)(Yx.d, {
          place: am ? "BelowCrosshair" : "OverHotbar",
          children: (0, Sm.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Sm.jsxs)(mx.e, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, Sm.jsx)(Vm.d, {
                name: "skull"
              }), Qm(`${om.c}finalKill`)]
            }), (0, Sm.jsx)("span", {
              className: "SmallTextBold",
              children: Om.victimName
            })]
          }, Om.id)
        })]
      })
    }

    function cx(mm) {
      let {
        myTeam: xm
      } = mm;
      const {
        t: Qm
      } = (0, Pm.A)();
      return (0, Sm.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Sm.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Sm.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Sm.jsx)(Am.d, {
              itemName: (0, om.d)(xm),
              amount: 0
            })
          }), Qm(`${om.c}yourBedDestroyed`)]
        }), (0, Sm.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Qm(`${om.c}noMoreRespawns`)
        })]
      })
    }

    function Kx(mm) {
      var xm;
      let {
        hud: Qm,
        wire: Xm,
        moments: Om,
        matchEvents: nm,
        onToastsUnder: gm
      } = mm;
      const [cm, Km] = (0, am.useState)(null), [ym, em] = (0, am.useState)(null), {
        top: Fm
      } = (0, xx.N)(ym, cm), {
        isTouchScreen: bm
      } = (0, Rm.s)(["isTouchScreen"]), Vm = (0, ax.k)(Qx.u) && bm, [, , , Dm, , um, Pm, tm, Jm] = Xm, Am = (0, ax.k)(Qx.w) && bm && 2 === um.length;
      (0, Xx.d)(ym, Am ? null : Fm),
      function(mm, xm) {
        const Qm = null !== mm;
        (0, am.useLayoutEffect)((() => Qm ? (0, Cm.A)() : void 0), [Qm]), (0, am.useLayoutEffect)((() => {
          if (!mm) return;
          const xm = [...mm.querySelectorAll(".BedwarsTeamStrip, .BedwarsPhaseRow")];
          let Qm = 0;
          const am = () => {
              Qm = Math.max(Qm, ...xm.map((mm => Math.ceil(mm.getBoundingClientRect().right)))), document.body.style.setProperty(nx, `${Qm}px`)
            },
            Xm = () => {
              Qm = 0, am()
            };
          document.body.toggleAttribute(gx, !0), am();
          const Om = new ResizeObserver(am);
          for (const mm of xm) Om.observe(mm);
          return window.addEventListener("resize", Xm), () => {
            Om.disconnect(), window.removeEventListener("resize", Xm), document.body.toggleAttribute(gx, !1), document.body.style.removeProperty(nx)
          }
        }), [mm, xm])
      }(Am ? ym : null, null === (xm = Pm[0]) || void 0 === xm ? void 0 : xm[0]), (0, Ox.d)(ym, Fm, gm);
      const Zm = null !== Om.toast && (0, Sm.jsx)(Dx, {
          toast: Om.toast
        }, `toast-${Om.toast.id}`),
        km = "scheduled" === tm[0] && (0 === Pm.length || Qm.shrinkAt < Qm.scheduleAt[0]);
      return (0, Sm.jsxs)("div", {
        ref: Km,
        className: "BedwarsTopHud",
        style: null === Fm ? void 0 : {
          top: Fm
        },
        children: [(0, Sm.jsxs)("div", {
          ref: em,
          className: Ym()("BedwarsTopStatus", {
            Beside: Am
          }),
          children: [(0, Sm.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, om.B)(um, Dm).map((mm => (0, Sm.jsx)(yx, {
              team: mm,
              mine: mm[0] === Dm,
              flashing: Om.flashes.has(mm[0])
            }, mm[0])))
          }), (0, Sm.jsxs)("div", {
            className: Ym()("BedwarsPhaseRow", {
              Events: nm
            }),
            children: [Pm.length > 0 && !km && (0, Sm.jsx)(ex, {
              phase: Pm[0][0],
              endsAt: Qm.scheduleAt[0]
            }), "collapsing" === tm[0] && (0, Sm.jsx)(bx, {
              endsAt: 0
            }), km && (0, Sm.jsx)(bx, {
              endsAt: Qm.shrinkAt
            }), null !== Jm && (0, Sm.jsx)(Fx, {
              matchEvent: Jm,
              endsAt: Qm.matchEventAt
            })]
          }), Vm && (0, Sm.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, Sm.jsx)(Dx, {
              toast: Vx,
              sizer: !0
            }), Zm]
          })]
        }), null !== Om.bedLost && (0, Sm.jsx)(cx, {
          myTeam: Dm
        }, `bed-${Om.bedLost}`), !Vm && Zm]
      })
    }

    function yx(mm) {
      let {
        team: xm,
        mine: Qm,
        flashing: am
      } = mm;
      const {
        t: Xm
      } = (0, Pm.A)(), {
        isTouchScreen: Om
      } = (0, Rm.s)(["isTouchScreen"]), [nm, gm, cm, Km, ym] = xm, em = "gone" !== gm;
      return (0, Sm.jsxs)(mx.e, {
        level: 3,
        className: Ym()("BedwarsTeamChip", {
          Mine: Qm,
          Out: ym,
          NoBed: !em && !ym,
          Flash: am
        }),
        style: (0, om.i)(nm),
        children: [ym && (0, Sm.jsx)(Vm.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !ym && em && (0, Sm.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Sm.jsx)(Am.d, {
            itemName: (0, om.d)(nm),
            amount: 0
          })
        }), !ym && !em && (0, Sm.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: cm
        }), !ym && Km > 1 && (0, Sm.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Km
          }, ((mm, xm) => (0, Sm.jsx)("i", {
            className: Ym()({
              On: xm < cm
            })
          }, xm)))
        }), Qm && !Om && (0, Sm.jsx)("span", {
          className: "BedwarsYouTag",
          children: Xm(`${om.c}you`)
        })]
      })
    }

    function ex(mm) {
      let {
        phase: xm,
        endsAt: Qm
      } = mm;
      const {
        t: am
      } = (0, Pm.A)(), Xm = (0, Zm.e)(Qm), Om = (0, om.t)(xm);
      return (0, Sm.jsxs)(mx.e, {
        level: 3,
        surface: "hud",
        className: Ym()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === xm,
          Pulse: Xm <= 10
        }),
        children: [null !== Om && (0, Sm.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Sm.jsx)(Am.d, {
            itemName: Om,
            amount: 0
          })
        }), null === Om && (0, Sm.jsx)(Vm.d, {
          name: (0, om.q)(xm),
          className: "BedwarsPhaseIcon"
        }), (0, Sm.jsx)("span", {
          children: (0, om.f)(am, xm)
        }), (0, Sm.jsx)("b", {
          children: (0, Zm.b)(Xm)
        })]
      })
    }

    function Fx(mm) {
      let {
        matchEvent: xm,
        endsAt: Qm
      } = mm;
      const {
        t: am
      } = (0, Pm.A)(), Xm = (0, Zm.e)(Qm), [Om, nm, , gm, cm] = xm, Km = am(`${om.c}matchEvent_${Om}`), ym = "running" === nm;
      return (0, Sm.jsxs)(mx.e, {
        level: 3,
        surface: "hud",
        className: Ym()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !ym && Xm <= 10
        }),
        style: {
          "--event": cm
        },
        children: [(0, Sm.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, Sm.jsx)(Hm.d, {
            icon: gm,
            style: {
              color: cm,
              fontSize: "1em"
            }
          })
        }), !ym && (0, Sm.jsx)("span", {
          children: am(`${om.c}matchEventIn`, {
            name: Km
          })
        }), ym && (0, Sm.jsxs)(Sm.Fragment, {
          children: [(0, Sm.jsx)("span", {
            className: "BedwarsEventName",
            children: Km
          }), (0, Sm.jsx)(Vm.d, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, Sm.jsx)("span", {
            className: "BedwarsEventSafe",
            children: am(`${om.c}bedsSafe`)
          })]
        }), (0, Sm.jsx)("b", {
          children: (0, Zm.b)(Xm)
        })]
      })
    }

    function bx(mm) {
      let {
        endsAt: xm
      } = mm;
      const {
        t: Qm
      } = (0, Pm.A)(), am = (0, Zm.e)(xm);
      return (0, Sm.jsxs)(mx.e, {
        level: 3,
        surface: "hud",
        className: Ym()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== xm && am <= 10
        }),
        children: [(0, Sm.jsx)(Vm.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Sm.jsx)("span", {
          children: Qm(0 === xm ? `${om.c}arenaCollapsing` : `${om.c}arenaCollapse`)
        }), 0 !== xm && (0, Sm.jsx)("b", {
          children: (0, Zm.b)(am)
        })]
      })
    }
    const Vx = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, om.d)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Dx(mm) {
      let {
        toast: xm,
        sizer: Qm = !1
      } = mm;
      const {
        accent: am,
        iconItem: Xm,
        icon: Om = "arrow-up",
        title: nm,
        sub: gm
      } = xm, cm = "team" in am ? am.team : null;
      return (0, Sm.jsxs)(mx.e, {
        level: 3,
        surface: "hud",
        className: Ym()("BedwarsToast SmallTextBold", "tone" in am ? am.tone : "Team", {
          BedwarsToastSizer: Qm
        }),
        style: null === cm ? void 0 : (0, om.i)(cm),
        "aria-hidden": Qm || void 0,
        children: [null !== Xm && (0, Sm.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Sm.jsx)(Am.d, {
            itemName: Xm,
            amount: 0
          })
        }), null === Xm && (0, Sm.jsx)(Vm.d, {
          name: Om,
          className: "BedwarsToastIcon"
        }), (0, Sm.jsx)("span", {
          className: "BedwarsToastTitle",
          children: nm
        }), "" !== gm && (0, Sm.jsx)("span", {
          className: "BedwarsToastSub",
          children: gm
        })]
      })
    }
    var ux = Qm(1361),
      Px = Qm(5067),
      tx = Qm(42764),
      Jx = Qm(65911);
    const Ax = "BedwarsWalletAboveBars";
    let Zx = 1;

    function kx() {
      const mm = (0, Px.j)("currencyAmounts");
      return mm ? (0, Sm.jsx)(tx.c, {
        placement: "statBars",
        children: (0, Sm.jsx)(ox, {
          currencies: mm
        })
      }) : null
    }

    function ox(mm) {
      let {
        currencies: xm
      } = mm;
      const [Qm, Xm] = (0, am.useState)(null), [Om, nm] = (0, am.useState)(null), gm = function(mm, xm) {
        const [Qm, Xm] = (0, am.useState)(!1);
        return (0, am.useLayoutEffect)((() => {
          const Qm = null === mm || void 0 === mm ? void 0 : mm.closest(".BottomScreenStatBarList");
          if (!mm || !xm || !Qm) return;
          const am = () => {
            const am = Qm.getBoundingClientRect(),
              Om = Qm.querySelector(".BottomScreenStatBarWrapper"),
              nm = am.left + xm.getBoundingClientRect().width,
              gm = Om ? Om.getBoundingClientRect().left - 8 : am.right;
            Xm(gm - nm < mm.scrollWidth)
          };
          am();
          const Om = new ResizeObserver(am);
          Om.observe(Qm), Om.observe(mm), Om.observe(xm);
          const nm = new MutationObserver(am);
          return nm.observe(Qm, {
            childList: !0
          }), () => {
            Om.disconnect(), nm.disconnect()
          }
        }), [mm, xm]), (0, am.useEffect)((() => (document.body.classList.toggle(Ax, Qm), () => {
          document.body.classList.remove(Ax)
        })), [Qm]), Qm
      }(Qm, Om), Km = function(mm) {
        const xm = (0, bm.h)("inventory", om.m),
          Qm = (0, am.useRef)(!1);
        null === xm ? Qm.current = !1 : !Qm.current && (0, om.o)(mm, xm) && (Qm.current = !0);
        const Xm = Qm.current ? xm : null;
        return (0, am.useMemo)((() => (0, om.C)(mm, Xm)), [mm, Xm])
      }(xm), ym = function(mm) {
        var xm, Qm;
        const Xm = (0, ux.o)((0, em.m)(), cm.r.SHOP),
          [Om, nm] = (0, am.useState)([]),
          gm = (0, am.useRef)({}),
          Ym = (0, am.useRef)({}),
          Km = (0, am.useRef)(0);
        (0, am.useEffect)((() => {
          let xm = !1;
          for (const am of om.b) {
            const Om = mm[am],
              nm = gm.current[am];
            var Qm;
            if (gm.current[am] = Om, void 0 !== nm && Om > nm && !Xm) Ym.current[am] = (null !== (Qm = Ym.current[am]) && void 0 !== Qm ? Qm : 0) + Om - nm, xm = !0
          }
          xm && (window.clearTimeout(Km.current), Km.current = window.setTimeout((() => {
            const mm = performance.now(),
              xm = om.b.flatMap((xm => {
                var Qm;
                const am = null !== (Qm = Ym.current[xm]) && void 0 !== Qm ? Qm : 0;
                return am > 0 ? [{
                  id: Zx++,
                  currency: xm,
                  amount: am,
                  until: mm + 1200
                }] : []
              }));
            Ym.current = {}, nm((Qm => [...Qm.filter((xm => {
              let {
                until: Qm
              } = xm;
              return Qm > mm
            })), ...xm]))
          }), 600))
        }), [mm, Xm]), (0, am.useEffect)((() => () => {
          window.clearTimeout(Km.current)
        }), []);
        const ym = performance.now(),
          Fm = Om.filter((mm => {
            let {
              until: xm
            } = mm;
            return xm > ym
          }));
        return (0, Jx.d)(null !== (xm = null === (Qm = Fm[0]) || void 0 === Qm ? void 0 : Qm.until) && void 0 !== xm ? xm : 0), Fm
      }((0, am.useMemo)((() => (0, om.C)(xm, null)), [xm]));
      return (0, Sm.jsxs)(Sm.Fragment, {
        children: [(0, Sm.jsx)("span", {
          ref: nm,
          className: "BedwarsWalletReach"
        }), (0, Sm.jsx)("div", {
          ref: Xm,
          className: Ym()("BedwarsWallet", {
            AboveBars: gm
          }),
          children: om.b.map((mm => {
            const xm = Km[mm];
            return (0, Sm.jsxs)(mx.e, {
              level: 3,
              surface: "hud",
              className: Ym()("BedwarsWalletChip", {
                Zero: 0 === xm
              }),
              children: [(0, Sm.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Sm.jsx)(Am.d, {
                  itemName: mm,
                  amount: 0
                })
              }), (0, Sm.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: xm
              }), ym.filter((xm => xm.currency === mm)).map((mm => (0, Sm.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${mm.amount}`
              }, mm.id)))]
            }, mm)
          }))
        })]
      })
    }
    var Sx = Qm(42815),
      Tx = Qm(65916);
    const rx = {
      shown: null,
      waiting: []
    };

    function dx(mm) {
      if (mm.length <= 4) return mm;
      const xm = mm.reduce(((mm, xm) => xm.at < mm.at ? xm : mm));
      return mm.filter((mm => mm !== xm))
    }
    let sx = 1;

    function Gx(mm, xm) {
      var Qm, Xm;
      const {
        t: Om
      } = (0, Pm.A)(), nm = (0, Jm.q)(), gm = (0, Jm.i)(), [Ym, cm] = (0, am.useState)(rx), Km = (0, am.useRef)(0), ym = (0, am.useRef)(0);
      (0, am.useEffect)((() => {
        if (xm) return () => {
          ym.current = performance.now()
        }
      }), [xm]);
      const [, em] = (0, am.useReducer)((mm => mm + 1), 0), [Fm, Vm] = (0, am.useState)(new Map), [Dm, um] = (0, am.useState)(null), [tm, Am] = (0, am.useState)(null), Zm = (0, am.useRef)(null);
      Zm.current ??= fx(mm.get("hud"));
      const km = mm => {
        const xm = performance.now();
        cm((Qm => function(mm, xm) {
          return {
            ...mm,
            waiting: dx([...mm.waiting, xm])
          }
        }(Qm, {
          ...mm,
          id: sx++,
          at: xm
        })))
      };
      (0, Sx.c)((() => {
        const mm = performance.now(),
          xm = Km.current <= mm;
        Km.current = mm + 4e3, xm && em()
      }));
      const Sm = mm => {
          Vm((xm => new Map(xm).set(mm, performance.now() + 1600)))
        },
        rm = (0, am.useRef)(null);
      (0, bm.c)("localPlayerAliveSet", (xm => {
        var Qm;
        if (!xm) return void(rm.current ??= performance.now());
        const am = mm.get("death"),
          Xm = rm.current;
        if (rm.current = null, null === Xm || !am || !(0, Tx.e)(am.at, Xm)) return;
        const [, gm, Ym, ym, em, Fm, , , bm] = am.wire;
        if (bm || "match" !== (null === (Qm = mm.get("hud").wire) || void 0 === Qm ? void 0 : Qm[0])) return;
        const Vm = "player" === gm && "" !== Ym,
          Dm = {
            id: sx++,
            at: performance.now(),
            accent: Vm ? {
              team: em
            } : {
              tone: "Red"
            },
            iconItem: Vm && "" !== Fm ? Fm : null,
            icon: "skull",
            title: Vm ? Om("respawnPage:killedBy", {
              name: nm(ym)
            }) : dm(Om, gm),
            sub: Vm ? Fm : "" === ym ? "" : Om(`${Tm}lastHitBy`, {
              name: nm(ym)
            })
          };
        Km.current = 0, cm((mm => function(mm, xm) {
          return {
            shown: {
              toast: xm,
              until: xm.at + 3e3
            },
            waiting: mm.waiting
          }
        }(mm, Dm)))
      })), (0, Lm.d)(lm("bedDestroyed"), (mm => {
        if (!mm) return;
        const [, xm, Qm, , am, , Xm] = mm.wire;
        Xm ? um({
          until: performance.now() + 2500,
          value: mm.seq
        }) : (Sm(xm), "phase" !== Qm && km({
          accent: {
            team: xm
          },
          iconItem: (0, om.d)(xm),
          title: Om(`${om.c}bedDestroyed`, {
            team: (0, om.g)(Om, xm)
          }),
          sub: "" === am ? "" : Om(`${om.c}byPlayer`, {
            name: nm(am)
          })
        }))
      })), (0, Lm.d)(lm("teamEliminated"), (xm => {
        var Qm;
        const am = null === (Qm = mm.get("hud").wire) || void 0 === Qm ? void 0 : Qm[3];
        if (!xm || xm.wire[1] === am) return;
        const Xm = xm.wire[1];
        Sm(Xm), km({
          accent: {
            team: Xm
          },
          iconItem: (0, om.d)(Xm),
          title: Om(`${om.c}teamEliminated`, {
            team: (0, om.g)(Om, Xm)
          }),
          sub: ""
        })
      })), (0, Lm.d)(lm("finalKills"), (mm => {
        const xm = mm.at(-1);
        xm && xm.wire[1] === gm && Am({
          until: performance.now() + 1800,
          value: {
            id: xm.seq,
            victimName: nm(xm.wire[5])
          }
        })
      })), (0, Lm.d)(lm("upgrade"), (mm => {
        if (!mm) return;
        const [, xm, Qm, am, Xm] = mm.wire;
        if (xm === gm) return;
        const Ym = (0, om.k)(Om, am, Xm);
        km({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === xm ? Om(`${om.c}upgradeFree`, {
            upgrade: Ym
          }) : Om(`${om.c}upgradeBought`, {
            name: nm(Qm),
            upgrade: Ym
          }),
          sub: ""
        })
      })), (0, Lm.d)(lm("hud"), (mm => {
        var xm;
        const Qm = fx(mm),
          am = performance.now();
        if ("match" === (null === (xm = mm.wire) || void 0 === xm ? void 0 : xm[0]))
          for (const [nm, gm] of null !== (Xm = Zm.current) && void 0 !== Xm ? Xm : []) {
            var Xm;
            !Qm.has(nm) && gm <= am + 2e3 && km({
              accent: {
                tone: "bedsGone" === nm ? "Red" : "Cyan"
              },
              iconItem: (0, om.t)(nm),
              title: (0, om.f)(Om, nm),
              sub: Om(`${om.c}phaseReached_${nm}`)
            })
          }
        Zm.current = Qm
      }));
      const sm = performance.now(),
        Gm = Km.current > sm,
        fm = Gm || xm,
        {
          shown: hm
        } = Ym,
        Um = null !== hm && hm.until > sm;
      (0, am.useEffect)((() => {
        const mm = performance.now();
        cm((Qm => function(mm, xm, Qm) {
          const {
            shown: am,
            waiting: Xm
          } = mm, Om = null !== am && am.until > xm;
          if (Qm > xm) return Om ? {
            shown: null,
            waiting: dx([am.toast, ...Xm])
          } : mm;
          if (Om) return mm;
          const nm = Xm.filter((mm => {
            let {
              at: am
            } = mm;
            return xm - Math.max(am, Qm) < 15e3
          }));
          if (0 === nm.length) return null === am && 0 === Xm.length ? mm : rx;
          const [gm, ...Ym] = nm;
          return {
            shown: {
              toast: gm,
              until: xm + (Ym.length > 0 ? 2e3 : 3e3)
            },
            waiting: Ym
          }
        }(Qm, mm, xm ? 1 / 0 : Math.max(Km.current, ym.current))))
      }), [Ym, Um, Gm, xm]);
      const Nm = new Map([...Fm].filter((mm => {
          let [, xm] = mm;
          return xm > sm
        }))),
        wm = [Um ? hm.until : 0, ...Nm.values(), null !== (Qm = null === Dm || void 0 === Dm ? void 0 : Dm.until) && void 0 !== Qm ? Qm : 0, null !== (Xm = null === tm || void 0 === tm ? void 0 : tm.until) && void 0 !== Xm ? Xm : 0, Gm && Ym.waiting.length > 0 ? Km.current : 0].filter((mm => mm > sm));
      return (0, Jx.d)(wm.length > 0 ? Math.min(...wm) : 0), {
        toast: Um && !fm ? hm.toast : null,
        flashes: Nm,
        bedLost: Dm && Dm.until > sm ? Dm.value : null,
        stamp: tm && tm.until > sm ? tm.value : null
      }
    }

    function fx(mm) {
      var xm, Qm;
      return new Map((null !== (xm = null === (Qm = mm.wire) || void 0 === Qm ? void 0 : Qm[6]) && void 0 !== xm ? xm : []).map(((xm, Qm) => {
        let [am] = xm;
        return [am, mm.scheduleAt[Qm]]
      })))
    }

    function hx(mm) {
      let {
        store: xm,
        mode: Qm
      } = mm;
      const Xm = (0, km.f)(xm, "hud"),
        Om = (0, Jm.m)(),
        [nm, gm] = (0, am.useState)(!1),
        Ym = Gx(xm, nm),
        {
          t: cm
        } = (0, Pm.A)();
      ! function(mm, xm) {
        (0, am.useEffect)((() => (0, Cm.y)({
          mark: (Qm, am) => function(mm, xm, Qm, am) {
            const Xm = null === xm.victim.id ? (0, om.x)(xm.withItem) : null;
            if (null !== Xm) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: am(`${om.c}bedRow`, {
                team: (0, om.g)(am, Xm)
              })
            };
            const Om = xm.killer.id !== xm.victim.id && mm.get("leaderboard").some((mm => {
              let [Qm] = mm;
              return Qm === xm.killer.id
            }));
            return mm.get("finalKills").some((mm => {
              let {
                at: am,
                wire: Xm
              } = mm;
              return Xm[4] === xm.victim.id && (!Om || Xm[1] === xm.killer.id) && Math.abs(am - Qm) < 1e3
            })) ? {
              tag: am(`${om.c}finalTag`),
              className: null,
              victimName: null
            } : null
          }(mm, Qm, am, xm)
        })), [mm, xm]), (0, Lm.d)(lm("finalKills"), Cm.s)
      }(xm, cm);
      const Km = Xm.wire;
      if (!Km || "match" !== Km[0] || Om) return null;
      const ym = Km[4];
      return (0, Sm.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Sm.jsx)(Kx, {
          hud: Xm,
          wire: Km,
          moments: Ym,
          matchEvents: Qm.matchEvents,
          onToastsUnder: gm
        }), !ym && (0, Sm.jsxs)(Sm.Fragment, {
          children: [Qm.wallet && (0, Sm.jsx)(kx, {}), (0, Sm.jsx)(vx, {
            moments: Ym
          })]
        })]
      })
    }
    var Ux = Qm(65924),
      Nx = Qm(39970),
      wx = Qm(65926);

    function Ix(mm) {
      var xm;
      let {
        store: Qm,
        state: am,
        noTierLossKey: Xm
      } = mm;
      const {
        t: Om
      } = (0, Pm.A)(), nm = (0, Jm.q)(), gm = (0, Tx.h)((0, km.f)(Qm, "death"), am.alive), cm = (0, km.f)(Qm, "hud").wire, Km = Gm(Qm);
      (0, Nx.e)(am.showing);
      const [, ym = "other", em = "", Fm = "", bm = "", Vm = "", Dm = []] = null !== gm && void 0 !== gm ? gm : [], um = "player" === ym && "" !== em, tm = null === cm || void 0 === cm || null === (xm = cm[5].find((mm => {
        let [xm] = mm;
        return xm === cm[3]
      }))) || void 0 === xm ? void 0 : xm[1], Zm = um && (0, Sm.jsxs)(Sm.Fragment, {
        children: [Vm && (0, Sm.jsxs)(Sm.Fragment, {
          children: [(0, Sm.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Sm.jsx)(Am.d, {
              itemName: Vm,
              amount: 0
            })
          }), (0, Sm.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: Vm
          }), (0, Sm.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Sm.jsx)(hm, {
          team: bm
        }), (0, Sm.jsx)("span", {
          children: (0, om.g)(Om, bm)
        })]
      }), rm = !um && "" !== Fm && Om(`${Tm}lastHitBy`, {
        name: nm(Fm)
      });
      return (0, Sm.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: um ? (0, om.i)(bm) : void 0,
        children: [Km && (0, Sm.jsx)(mx.e, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, Sm.jsx)(fm, {
            result: Km
          })
        }), (0, Sm.jsx)(wx.c, {
          killerId: um ? em : null,
          eyebrow: um && Om(`${Tm}killedBy`),
          title: um ? nm(Fm) : dm(Om, ym),
          detail: Zm || rm,
          state: am
        }), (0, Sm.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [cm && tm && (0, Sm.jsxs)(mx.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: Ym()("BedwarsDeathChip SmallTextBold", "gone" === tm ? "Bad" : "Good"),
            children: [(0, Sm.jsx)(hm, {
              team: cm[3],
              gone: "gone" === tm
            }), Om("gone" === tm ? `${Tm}bedGoneLastLife` : `${Tm}bedSafe`)]
          }), gm && Dm.map((mm => (0, Sm.jsx)(Ex, {
            loss: mm
          }, mm[0]))), gm && 0 === Dm.length && (0, Sm.jsx)(mx.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Om(`${Tm}${Xm}`)
          })]
        }), (0, Sm.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: am.status
        })]
      })
    }

    function Ex(mm) {
      let {
        loss: [xm, Qm, am]
      } = mm;
      const {
        t: Xm
      } = (0, Pm.A)();
      return (0, Sm.jsxs)(mx.e, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== am && (0, Sm.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Sm.jsx)(Am.d, {
            itemName: `${am} ${xm}`,
            amount: 0
          })
        }), Xm(`${Tm}tool_${xm}`), ": ", (0, Sm.jsx)("s", {
          children: Qm
        }), "" !== am && ` \u2192 ${am}`]
      })
    }

    function Bx(mm) {
      var xm;
      let {
        store: Qm,
        actions: Xm,
        showing: Om
      } = mm;
      const {
        t: nm
      } = (0, Pm.A)(), gm = (0, km.f)(Qm, "hud").wire, Ym = (0, km.f)(Qm, "eliminations"), cm = (0, km.f)(Qm, "leaderboard"), Km = Gm(Qm), ym = (0, Jm.i)(), [em, Fm] = (0, am.useState)(null);
      (0, am.useLayoutEffect)((() => {
        const mm = null === em || void 0 === em ? void 0 : em.parentElement;
        if (!em || !mm) return;
        const xm = () => {
          mm.style.setProperty("--bwCardWidth", `${em.offsetWidth+1}px`);
          const xm = [...mm.querySelectorAll(".RespawnActionLabel")].some((mm => mm.offsetHeight > 1.6 * parseFloat(getComputedStyle(mm).fontSize)));
          mm.classList.toggle("BedwarsEliminatedWrapped", xm)
        };
        xm();
        const Qm = new ResizeObserver(xm);
        Qm.observe(em), Qm.observe(mm);
        const am = mm.querySelector(".BedwarsEliminatedActions");
        return am && Qm.observe(am), () => {
          Qm.disconnect()
        }
      }), [em]);
      const bm = null !== gm && (null !== Km || "match" === gm[0] && gm[4]) && "" !== gm[3];
      if ((0, Nx.e)(Om && bm), !gm || !bm) return (0, Sm.jsx)(Sm.Fragment, {
        children: Xm
      });
      const Dm = gm[3],
        um = null === (xm = Ym.find((mm => mm.wire[1] === Dm))) || void 0 === xm ? void 0 : xm.wire,
        tm = cm.find((mm => mm[0] === ym));
      return (0, Sm.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Sm.jsxs)(mx.e, {
          level: 3,
          surface: "panel",
          ref: Fm,
          className: "BedwarsEliminatedCard",
          children: [Km && (0, Sm.jsx)(fm, {
            result: Km
          }), !Km && (0, Sm.jsxs)(Sm.Fragment, {
            children: [(0, Sm.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Sm.jsx)(Vm.d, {
                name: "skull"
              }), nm(`${Tm}eliminated`)]
            }), (0, Sm.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [um && (0, Sm.jsxs)(Sm.Fragment, {
                children: ["#", um[2], " ", (0, Sm.jsx)("span", {
                  children: nm(`${Tm}ofTeams`, {
                    teams: String(um[3])
                  })
                })]
              }), !um && (0, Sm.jsx)("span", {
                children: nm(`${Tm}teamPlaysOn`)
              })]
            })]
          }), tm && (0, Sm.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Sm.jsx)(Jm.g, {
              surface: "card",
              value: String(tm[4]),
              label: nm(`${Tm}finalKills`)
            }), (0, Sm.jsx)(Jm.g, {
              surface: "card",
              value: String(tm[5]),
              label: nm(`${Tm}bedsBroken`)
            }), (0, Sm.jsx)(Jm.g, {
              surface: "card",
              value: String(tm[3]),
              label: nm(`${Tm}kills`)
            })]
          })]
        }), (0, Sm.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Xm
        })]
      })
    }
    var px = Qm(3129),
      lx = Qm(39960),
      Mx = Qm(7317),
      ix = Qm(42772),
      Wx = Qm(39728),
      jx = Qm(7663),
      qx = Qm(65933);

    function zx(mm) {
      var xm;
      let {
        store: Qm
      } = mm;
      const Xm = (0, km.f)(Qm, "roundEnd"),
        [Om, , , nm = ""] = null !== (xm = (0, km.f)(Qm, "hud").wire) && void 0 !== xm ? xm : [],
        gm = (0, bm.k)("localPlayerAlive"),
        Ym = (0, Zm.e)(Xm.lobbyAt),
        cm = (0, Jm.m)(),
        [Km, ym] = (0, am.useState)(0),
        {
          isUiHidden: em
        } = (0, Rm.s)(["isUiHidden"]),
        Fm = !1 === (0, Mx.j)(),
        Vm = "roundEnd" === Xm.wire[0] && "ended" === Om && gm && Ym > 0 && !cm && Km !== Xm.lobbyAt && !em && Fm;
      return (0, Nx.n)(Vm), (0, Sm.jsx)(Wx.d, {
        showing: Vm,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Xm.wire[0] && (0, Sm.jsx)(Lx, {
          wire: Xm.wire,
          myTeam: nm,
          secondsLeft: Ym,
          close: () => {
            ym(Xm.lobbyAt)
          }
        })
      })
    }

    function Lx(mm) {
      let {
        wire: xm,
        myTeam: Qm,
        secondsLeft: Xm,
        close: Om
      } = mm;
      const {
        t: nm
      } = (0, Pm.A)(), gm = (0, ix.b)(), cm = (0, lx.h)(), [Km] = (0, am.useState)((() => performance.now())), ym = (0, Nx.i)(Km), [, em, , Fm, bm, Dm, tm, Am, Zm, km] = xm;
      return (0, Sm.jsx)(jx.e, {
        close: Om,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Sm.jsxs)("section", {
          className: Ym()("BedwarsResults", "win" === em ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Sm.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Sm.jsx)(Jm.c, {
              children: sm(nm, xm)
            }), "spectated" !== em && "" !== Fm && (0, Sm.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, om.i)(Fm),
              children: nm(`${Tm}teamWins`, {
                team: (0, om.g)(nm, Fm)
              })
            })]
          }), (0, Sm.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Dm && (0, Sm.jsx)(Cx, {
              mvp: Dm
            }), "spectated" !== em && (0, Sm.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Sm.jsx)(Jm.g, {
                surface: "hud",
                value: String(Am),
                label: nm(`${Tm}finalKills`)
              }), (0, Sm.jsx)(Jm.g, {
                surface: "hud",
                value: String(Zm),
                label: nm(`${Tm}bedsBroken`)
              }), (0, Sm.jsx)(Jm.g, {
                surface: "hud",
                value: String(tm),
                label: nm(`${Tm}kills`)
              })]
            }), bm.length > 0 && (0, Sm.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: bm.map((mm => (0, Sm.jsx)(Rx, {
                entry: mm,
                mine: mm[0] === Qm && "spectated" !== em
              }, mm[0])))
            })]
          }), (0, Sm.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Sm.jsxs)(um.T, {
              onClick: px.e,
              disabled: !ym,
              touchPressOn: "pointerup",
              children: [(0, Sm.jsx)(Vm.d, {
                name: "door-open"
              }), " ", nm(`${Tm}leave`)]
            }), (0, Sm.jsx)(um.f, {
              onClick: Om,
              disabled: !ym,
              touchPressOn: "pointerup",
              children: nm("sessionBasedGame:stayInLobby")
            }), (0, Sm.jsxs)(um.l, {
              className: "BedwarsResultsPlayAgain",
              onClick: gm,
              disabled: !ym,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Sm.jsx)(qx.e, {
                secondsLeft: Xm,
                totalSeconds: Math.round(km / 1e3),
                done: !1
              }), nm("respawnPage:playAgain")]
            })]
          }), null !== cm && (0, Sm.jsx)(lx.g, {
            offer: cm
          })]
        })
      })
    }

    function Cx(mm) {
      let {
        mvp: [xm, Qm, am, , , Xm, Om]
      } = mm;
      const {
        t: nm
      } = (0, Pm.A)(), gm = (0, Jm.q)();
      return (0, Sm.jsxs)(mx.e, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, om.i)(am),
        children: [(0, Sm.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Sm.jsx)(Vm.d, {
            name: "crown"
          })
        }), (0, Sm.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Sm.jsx)(Jm.b, {
            playerId: xm
          })
        }), (0, Sm.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: nm(`${Tm}mvp`)
        }), (0, Sm.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: gm(Qm)
        }), (0, Sm.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: nm(`${Tm}mvpStats`, {
            finalKills: String(Xm),
            beds: String(Om)
          })
        })]
      })
    }

    function Rx(mm) {
      let {
        entry: [xm, Qm],
        mine: am
      } = mm;
      const {
        t: Xm
      } = (0, Pm.A)();
      return (0, Sm.jsxs)("li", {
        className: Ym()("BedwarsResultsPlace SmallTextBold", {
          Mine: am
        }),
        style: (0, om.i)(xm),
        children: [(0, Sm.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Qm]
        }), (0, Sm.jsx)(hm, {
          team: xm
        }), (0, Sm.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, om.g)(Xm, xm)
        })]
      })
    }

    function Hx(mm) {
      var xm, Qm;
      let {
        store: Xm,
        mode: nm
      } = mm;
      const gm = "lobby" !== (null !== (xm = null === (Qm = (0, km.f)(Xm, "hud").wire) || void 0 === Qm ? void 0 : Qm[0]) && void 0 !== xm ? xm : "lobby");
      return (0, Ux.e)(gm), (0, am.useEffect)((() => {
        const mm = (0, Om.N)((mm => (0, Sm.jsx)(Ix, {
            store: Xm,
            state: mm,
            noTierLossKey: nm.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          xm = (0, Om.H)(((mm, xm) => (0, Sm.jsx)(Bx, {
            store: Xm,
            actions: mm,
            showing: xm
          })));
        return () => {
          mm(), xm()
        }
      }), [Xm, nm.noTierLossKey]), (0, Sm.jsx)(zx, {
        store: Xm
      })
    }

    function mQ(mm) {
      return (0, Sm.jsxs)(Sm.Fragment, {
        children: [(0, Sm.jsx)(hx, {
          ...mm
        }), (0, Sm.jsx)(Hx, {
          ...mm
        }), (0, Sm.jsx)(qm, {
          ...mm
        })]
      })
    }
    const xQ = "BedwarsUi";
    class QQ {
      constructor(mm) {
        this.mode = mm, this.store = new Mm, this.votes = null, this.unregisterUi = null
      }
      open(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(xQ);
        const Qm = (0, nm.g)(mm);
        this.votes = Qm, this.unregisterUi = (0, Om.P)((0, am.createElement)(am.Fragment, null, (0, am.createElement)(mQ, {
          store: this.store,
          votes: Qm,
          mode: this.mode
        }), xm), {
          content: (0, am.createElement)(Um, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var mm, xm;
        document.body.classList.remove(xQ), null === (mm = this.unregisterUi) || void 0 === mm || mm.call(this), this.unregisterUi = null, null === (xm = this.votes) || void 0 === xm || xm.dispose(), this.votes = null
      }
      Dy(mm, xm) {
        if (this.store.Dy(mm, xm) && mm === Xm) {
          var Qm;
          const mm = this.store.get("lobby").wire;
          null === (Qm = this.votes) || void 0 === Qm || Qm.onCards("lobby" === mm[0] ? mm[7] : [])
        }
      }
    }
  },
  39799: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Km,
      C: () => Pm,
      b: () => Om,
      c: () => Xm,
      d: () => gm,
      f: () => ym,
      g: () => cm,
      i: () => nm,
      k: () => Vm,
      m: () => Dm,
      o: () => tm,
      q: () => Fm,
      t: () => em,
      x: () => Ym
    });
    var am = Qm(135);
    const Xm = "bedwarsHud:",
      Om = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function nm(mm) {
      if ("" !== mm) return {
        "--team": (0, am.C)(mm),
        "--teamText": (0, am.D)(mm)
      }
    }

    function gm(mm) {
      return `${(0,am.y)(mm)} Bed`
    }

    function Ym(mm) {
      const xm = /^_?(\w+) Bed$/.exec(mm);
      return xm ? (0, am.v)(xm[1]) : null
    }

    function cm(mm, xm) {
      return mm(`${Xm}team_${xm}`)
    }

    function Km(mm, xm) {
      return [...mm.filter((mm => {
        let [Qm] = mm;
        return Qm === xm
      })), ...mm.filter((mm => {
        let [Qm] = mm;
        return Qm !== xm
      }))]
    }

    function ym(mm, xm) {
      return mm(`${Xm}phase_${xm}`)
    }

    function em(mm) {
      switch (mm) {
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

    function Fm(mm) {
      return "slowerRespawns" === mm ? "hourglass" : "shield-halved"
    }
    const bm = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Vm(mm, xm, Qm) {
      return bm.has(xm) ? mm(`${Xm}upgrade_${xm}`, {
        level: (0, am.w)(Qm)
      }) : mm("alarm" === xm && Qm >= 2 ? `${Xm}upgrade_recallAlarm` : `${Xm}upgrade_${xm}`)
    }

    function Dm(mm) {
      return mm.chest ? null : Om.map((xm => {
        let Qm = 0;
        for (const Xm of mm.player) {
          var am;
          if ((null === Xm || void 0 === Xm ? void 0 : Xm.name) === xm) Qm += null !== (am = Xm.amount) && void 0 !== am ? am : 1
        }
        return Qm
      })).join(",")
    }

    function um(mm) {
      return mm.split(",").map(Number)
    }

    function Pm(mm, xm) {
      const Qm = null === xm ? void 0 : um(xm);
      return Object.fromEntries(Om.map(((xm, am) => {
        var Xm;
        const Om = mm[xm],
          nm = null !== (Xm = null === Om || void 0 === Om ? void 0 : Om.amount) && void 0 !== Xm ? Xm : 0,
          gm = null === Om || void 0 === Om ? void 0 : Om.inventoryAmount;
        return [xm, Qm && void 0 !== gm ? Math.max(0, nm + Qm[am] - gm) : nm]
      })))
    }

    function tm(mm, xm) {
      const Qm = um(xm);
      return Om.every(((xm, am) => {
        var Xm;
        return (null === (Xm = mm[xm]) || void 0 === Xm ? void 0 : Xm.inventoryAmount) === Qm[am]
      }))
    }
  },
  65822: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm
    });
    var am = Qm(135),
      Xm = Qm(43048),
      Om = Qm(42086);
    const nm = ["Leaf Bed", "_Leaf Bed Head", ...am.lc.flatMap((mm => [`${mm} Bed`, `_${mm} Bed Head`, `${mm} Strongbed`, `_${mm} Strongbed Head`]))];

    function gm() {
      let mm;
      return {
        onCreate(xm) {
          mm = xm
        },
        altVetoBlocks: nm,
        onPlayerAttemptAltAction(xm, Qm, am, nm, gm, Ym) {
          var cm;
          if ((0, Xm.d)(mm.getMetaInfo(gm).rootName) && !mm.isEntityInteractable(Ym) && (0, Om.f)(null === (cm = mm.yI(xm)) || void 0 === cm ? void 0 : cm.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43048: (mm, xm, Qm) => {
    function am(mm) {
      return mm.includes("Leaf Bed")
    }

    function Xm(mm) {
      return / Bed(?: Head)?(?:\||$)/.test(mm) && !am(mm)
    }

    function Om(mm) {
      return mm.includes(" Strongbed")
    }

    function nm(mm) {
      return am(mm) || Xm(mm) || Om(mm)
    }
    Qm.d(xm, {
      d: () => nm,
      f: () => am,
      j: () => Om,
      k: () => Xm
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);