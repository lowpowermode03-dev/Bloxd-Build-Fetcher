export const id = 233;
export const ids = [233];
export const modules = {
  40256: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Km,
      d: () => qm,
      g: () => Qm
    });
    var dm = Um(50),
      xm = Um(483),
      Am = Um(4965),
      Dm = Um(1544),
      Bm = Um(1946),
      Pm = Um(1844),
      Lm = Um(1471),
      Fm = Um(14),
      hm = Um(1336),
      bm = Um(40258),
      am = Um(10872),
      km = Um(40261);
    const Rm = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function lm(mm, Hm) {
      const Um = 0 === mm.kills ? null : Hm(1 === mm.kills && mm.finalKill ? "postMatch:potgFinalKill" : Rm[Math.min(mm.kills, Rm.length - 1)]);
      if (0 === mm.beds) return null !== Um && void 0 !== Um ? Um : "";
      if (null === Um) return 1 === mm.beds ? Hm("postMatch:potgBedBreak") : Hm("postMatch:potgBedBreaks", {
        count: String(mm.beds)
      });
      const dm = 1 === mm.beds ? Hm("postMatch:potgBedBreakJoined") : Hm("postMatch:potgBedBreaks", {
        count: String(mm.beds)
      });
      return Hm("postMatch:potgKillsAndBeds", {
        kills: Um,
        beds: dm
      })
    }
    var Im = Um(40264),
      Nm = Um(1361);
    let sm = null;
    const pm = new Set;

    function Mm() {
      const mm = Qm(),
        Hm = function() {
          const [mm, Hm] = (0, dm.useState)(sm);
          return (0, dm.useEffect)((() => {
            const mm = () => {
              Hm(sm)
            };
            return pm.add(mm), mm(), () => {
              pm.delete(mm)
            }
          }), []), mm
        }(),
        Um = (0, Im.f)(),
        xm = (0, bm.c)(),
        {
          isUiHidden: Am
        } = (0, Fm.l)(["isUiHidden"]);
      return null === mm || Hm === mm.key || Um || xm || Am ? null : mm
    }

    function Km() {
      const mm = Mm(),
        Hm = function() {
          const {
            isTouchScreen: mm,
            menuStack: Hm
          } = (0, Fm.l)(["isTouchScreen", "menuStack"]);
          return !mm && (0, hm.i)(Hm) && !(0, hm.n)(Hm, xm.q.SHOP) && !(0, hm.n)(Hm, xm.q.WORLD_CODE)
        }(),
        {
          crosshairGameView: Um
        } = (0, Fm.l)(["crosshairGameView"]);
      return null === mm || !Hm || Um ? null : (0, Nm.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Nm.jsx)(qm, {
          offer: mm,
          close: () => {
            ! function(mm) {
              sm = mm;
              for (const Hm of pm) Hm()
            }(mm.key)
          }
        })
      })
    }

    function Qm() {
      const mm = (0, Am.n)("matchReplay");
      return null !== mm && (0, am.f)(mm.key) ? null : mm
    }

    function qm(mm) {
      let {
        offer: Hm,
        close: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return (0, Nm.jsxs)(Dm.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== Hm.play && (0, Nm.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Nm.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: dm("postMatch:playOfTheGame", {
              name: Hm.play.name
            })
          }), (0, Nm.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: lm(Hm.play, dm)
          })]
        }), (0, Nm.jsxs)(Bm.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var mm, Um;
            (0, am.i)(Hm.key, null !== (mm = null === (Um = Hm.play) || void 0 === Um ? void 0 : Um.playerEntityId) && void 0 !== mm ? mm : null).catch(km.i)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Nm.jsx)(Pm.d, {
            name: "play"
          }), " ", null !== Hm.play ? dm("postMatch:watch") : dm("postMatch:watchMatch")]
        }), void 0 !== Um && (0, Nm.jsx)(Bm.f, {
          className: "MatchReplayCardClose",
          onClick: Um,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  40264: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => lm,
      d: () => Im,
      f: () => Pm,
      h: () => Fm,
      l: () => bm,
      m: () => Rm
    });
    var dm = Um(50),
      xm = Um(1597),
      Am = Um(14);
    let Dm = !1;
    const Bm = new xm.d;

    function Pm() {
      const [mm, Hm] = (0, dm.useState)(Dm);
      return (0, dm.useEffect)((() => (Hm(Dm), Bm.add(Hm))), []), mm
    }
    const Lm = 800;

    function Fm(mm) {
      return sm(mm + Lm)
    }
    const hm = 600;

    function bm(mm) {
      return sm(mm + hm)
    }
    let am = 0,
      km = 0;

    function Rm(mm) {
      (0, dm.useEffect)((() => {
        if (mm) return Nm(am + 1, km), () => {
          Nm(am - 1, km)
        }
      }), [mm])
    }

    function lm(mm) {
      (0, dm.useEffect)((() => {
        if (mm) return Am.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Am.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [mm])
    }

    function Im(mm) {
      (0, dm.useEffect)((() => {
        if (mm) return Nm(am, km + 1), () => {
          Nm(am, km - 1)
        }
      }), [mm])
    }

    function Nm(mm, Hm) {
      am = mm, km = Hm, Am.d.set({
        isUiHiddenByPostMatch: mm > 0
      });
      const Um = mm + Hm > 0;
      Um !== Dm && (Dm = Um, Bm.forEach((mm => {
        mm(Um)
      })))
    }

    function sm(mm) {
      const [Hm, Um] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        const Hm = mm - performance.now();
        if (Hm <= 0) return void Um(mm);
        const dm = window.setTimeout((() => {
          Um(mm)
        }), Hm);
        return () => {
          window.clearTimeout(dm)
        }
      }), [mm]), Hm === mm || performance.now() >= mm
    }
  },
  40261: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      i: () => Bm,
      j: () => Dm
    });
    var dm = Um(1814),
      xm = Um(10885);
    const Am = "Failed to load recording";

    function Dm(mm, Hm, Um) {
      var Am;
      console.error(Hm), dm.NotificationProvider.showAlertPopup({
        title: mm,
        subtitle: null !== (Am = (0, xm.l)(Hm)) && void 0 !== Am ? Am : Um,
        confirmText: "OK"
      })
    }

    function Bm(mm) {
      Dm(Am, mm, xm.c.cantOpen.text)
    }
  },
  40258: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am
    });
    var dm = Um(2755),
      xm = Um(7214);

    function Am() {
      const mm = (0, xm.i)(),
        Hm = (0, dm.g)("replay", (mm => null !== mm));
      return mm || Hm
    }
  },
  43204: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm
    });
    var dm = Um(50),
      xm = Um(13597),
      Am = Um(2755);

    function Dm(mm) {
      (0, Am.b)("shotDamageToShow", mm);
      const Hm = (0, dm.useRef)(mm);
      (0, dm.useLayoutEffect)((() => {
        Hm.current = mm
      })), (0, dm.useEffect)((() => (0, xm.o)((() => {
        Hm.current()
      }))), [])
    }
  },
  43164: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm
    });
    var dm = Um(115),
      xm = Um(14),
      Am = Um(2755),
      Dm = Um(1748),
      Bm = Um(1997);

    function Pm() {
      const mm = (0, Bm.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Hm,
          review: Um
        } = (0, Am.h)("connectedGame");
      return () => {
        Um ? (0, Bm.navigateToHomePage)() : (0, Dm.ob)((() => {
          (0, xm.j)("inGameReplay"), mm((0, dm.c)(Hm))
        }), "video_start")
      }
    }
  },
  13751: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm
    });
    var dm = Um(14),
      xm = Um(3158),
      Am = Um(1814),
      Dm = Um(1867),
      Bm = Um(7312);
    const Pm = async () => {
      if ((0, Dm.n)()) {
        if (!0 !== await Am.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== dm.d.get("gameState")) return
      }
      const mm = await (0, Bm.c)();
      "stay" !== mm && "inGame" === dm.d.get("gameState") && ("save" === mm && (0, Bm.j)(), (0, xm.g)())
    }
  },
  66113: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => UU
    });
    var dm = Um(50);
    const xm = "bedwarsLobby";
    var Am = Um(5e3),
      Dm = Um(66116),
      Bm = Um(1319),
      Pm = Um.n(Bm),
      Lm = Um(483),
      Fm = Um(780),
      hm = Um(451),
      bm = Um(1321),
      am = Um(13751),
      km = Um(2755),
      Rm = Um(1844),
      lm = Um(2660),
      Im = Um(1946),
      Nm = Um(1471),
      sm = Um(66127),
      pm = Um(66132),
      Mm = Um(2888),
      Km = Um(43173),
      Qm = Um(66138),
      qm = Um(40082),
      cm = Um(1361);
    const Xm = "bedwarsOverlays:",
      tm = {
        void: `${Xm}diedVoid`,
        fall: `${Xm}diedFall`,
        mob: `${Xm}diedMob`,
        other: "respawnPage:youDied"
      };

    function jm(mm, Hm) {
      return mm(tm["player" === Hm ? "other" : Hm])
    }

    function Zm(mm, Hm) {
      const [, Um, dm, xm, Am] = Hm;
      return "spectated" === Um ? "" === xm ? mm(`${Xm}matchOver`) : mm(`${Xm}teamWins`, {
        team: (0, qm.i)(mm, xm)
      }) : "win" === Um ? mm(`${Xm}victory`) : 0 === dm || Am.length <= 2 ? mm(`${Xm}defeat`) : mm(`${Xm}placeTitle`, {
        place: String(dm)
      })
    }

    function Cm(mm) {
      var Hm;
      const Um = null === (Hm = (0, Qm.g)(mm, "hud").wire) || void 0 === Hm ? void 0 : Hm[0],
        {
          wire: dm,
          lobbyAt: xm
        } = (0, Qm.g)(mm, "roundEnd"),
        Am = (0, Km.k)(xm) > 0;
      return "ended" === Um && "roundEnd" === dm[0] && "spectated" !== dm[1] && Am ? dm : null
    }

    function nm(mm) {
      let {
        result: Hm
      } = mm;
      const {
        t: Um
      } = (0, Nm.I)(), dm = Hm[3];
      return (0, cm.jsxs)("div", {
        className: Pm()("BedwarsResultHeading", {
          Won: "win" === Hm[1]
        }),
        children: [(0, cm.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Zm(Um, Hm)
        }), "" !== dm && (0, cm.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, qm.m)(dm),
          children: Um(`${Xm}teamWins`, {
            team: (0, qm.i)(Um, dm)
          })
        })]
      })
    }

    function om(mm) {
      let {
        team: Hm,
        gone: Um = !1
      } = mm;
      return (0, cm.jsx)("span", {
        className: Pm()("BedwarsBedIcon", {
          Gone: Um
        }),
        children: (0, cm.jsx)(Mm.c, {
          itemName: (0, qm.f)(Hm),
          amount: 0
        })
      })
    }

    function zm(mm) {
      var Hm;
      let {
        store: Um,
        titleKey: dm
      } = mm;
      const {
        t: xm
      } = (0, Nm.I)(), Dm = (0, Qm.g)(Um, "leaderboard"), Bm = (0, Qm.g)(Um, "spectators"), Fm = (0, pm.p)(), [, hm = "", km = "", lm = "", , Mm = []] = null !== (Hm = (0, Qm.g)(Um, "hud").wire) && void 0 !== Hm ? Hm : [], Km = Mm.filter((mm => mm[3] > 0)), tm = (0, qm.y)(Km, lm);
      return (0, cm.jsx)(sm.k, {
        titleId: "bedwarsBoardTitle",
        title: xm(`${Xm}${dm}`),
        className: Pm()("BedwarsBoard", {
          BedwarsBoardCols3: um(Mm.length)
        }),
        leading: (0, cm.jsxs)(Im.N, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, am.d)()
          },
          children: [(0, cm.jsx)(Rm.d, {
            name: "arrow-left"
          }), " ", xm(`${Xm}leave`)]
        }),
        meta: (0, cm.jsxs)(cm.Fragment, {
          children: [hm && (0, cm.jsx)("span", {
            children: hm
          }), km && (0, cm.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: km
          })]
        }),
        footer: (0, cm.jsxs)(cm.Fragment, {
          children: [(0, cm.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Bm.length > 0 && (0, cm.jsxs)(cm.Fragment, {
              children: [(0, cm.jsx)(Rm.d, {
                name: "eye"
              }), " ", xm(`${Xm}watching`, {
                count: Bm.length
              }), " ", (0, cm.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Bm.map(Fm).join(", ")
              })]
            })
          }), (0, cm.jsx)(Im.d, {
            onClick: () => {
              (0, Am.n)(), bm.d.openPage(Lm.q.LOBBY_LEADERBOARD)
            },
            children: xm(`${Xm}lobbyAndPlayers`)
          })]
        }),
        children: tm.map((mm => (0, cm.jsx)(Jm, {
          team: mm,
          mine: mm[0] === lm,
          rows: Dm.filter((Hm => Hm[2] === mm[0]))
        }, mm[0])))
      })
    }

    function Jm(mm) {
      let {
        team: [Hm, Um, dm, , xm],
        mine: Am,
        rows: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Nm.I)(), Lm = (0, pm.p)(), Fm = (0, pm.k)(), hm = (0, km.h)("lobbyLeaderboardRows"), bm = (0, km.h)("players"), am = [{
        key: "name",
        header: (0, cm.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, cm.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, cm.jsx)(om, {
              team: Hm,
              gone: "gone" === Um
            }), (0, qm.i)(Bm, Hm), Am && (0, cm.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Bm(`${Xm}you`)]
            })]
          }), (0, cm.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Um && (0, cm.jsxs)(cm.Fragment, {
              children: [(0, cm.jsx)(Rm.d, {
                name: "check"
              }), " ", Bm(`${Xm}bed`)]
            }), "gone" === Um && !xm && Bm(`${Xm}alive`, {
              players: String(dm)
            }), "gone" === Um && xm && Bm(`${Xm}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, cm.jsx)("abbr", {
          title: Bm(`${Xm}kills`),
          children: Bm(`${Xm}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, cm.jsx)("abbr", {
          title: Bm(`${Xm}finalKills`),
          children: Bm(`${Xm}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, cm.jsx)("abbr", {
          title: Bm(`${Xm}bedsBroken`),
          children: Bm(`${Xm}bedsShort`)
        })
      }];
      return (0, cm.jsx)(sm.g, {
        card: !0,
        className: Pm()("BedwarsBoardCard", {
          Mine: Am
        }),
        columns: am,
        teamStyle: (0, qm.m)(Hm),
        rows: Dm,
        getRowKey: mm => mm[0],
        renderRow: mm => {
          let [Hm, Um, , dm, xm, Am, Dm] = mm;
          return (0, cm.jsx)(sm.d, {
            playerId: Hm,
            name: Tm(bm.byId[Hm], Lm(Um)),
            mine: Hm === Fm,
            dead: "alive" !== Dm,
            note: em(hm[Hm]),
            values: [dm, xm, Am]
          })
        }
      })
    }

    function um(mm) {
      return 3 === mm || 5 === mm || 6 === mm
    }

    function Tm(mm, Hm) {
      var Um;
      if ((null === mm || void 0 === mm ? void 0 : mm.name) !== Hm) return Hm;
      const dm = null === (Um = mm.cosmetics) || void 0 === Um ? void 0 : Um.nameColour;
      return (0, cm.jsx)(lm.d, {
        text: (0, Fm.s)(mm.ranks, Hm, dm === hm.e ? void 0 : dm)
      })
    }

    function em(mm) {
      var Hm, Um;
      const dm = null === mm || void 0 === mm || null === (Hm = mm.values) || void 0 === Hm ? void 0 : Hm.rank,
        xm = null === mm || void 0 === mm || null === (Um = mm.values) || void 0 === Um ? void 0 : Um.mmrDisplay;
      return void 0 === dm || void 0 === xm ? null : (0, cm.jsxs)(cm.Fragment, {
        children: [(0, cm.jsx)(lm.d, {
          text: dm
        }), " \xb7 ", (0, cm.jsx)(lm.d, {
          text: xm
        })]
      })
    }
    var Sm = Um(66143);
    const rm = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function gm(mm) {
      return `bedwars:${mm}`
    }
    class ym extends Qm.c {
      constructor() {
        super(gm, {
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
      ab(mm, Hm) {
        switch (mm) {
          case "bedwarsHud":
            return this.receiveHud(Hm), !0;
          case xm: {
            const mm = Hm;
            return this.set("lobby", {
              wire: mm,
              startsAt: "lobby" === mm[0] ? (0, Sm.d)(mm[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const mm = Hm;
            return this.set("roundEnd", {
              wire: mm,
              lobbyAt: "roundEnd" === mm[0] ? performance.now() + mm[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [mm, Um] = Hm;
            return this.set("leaderboard", mm), this.set("spectators", Um), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(Hm), !0;
          default:
            return !1
        }
      }
      receiveHud(mm) {
        var Hm, Um;
        const dm = this.get("hud"),
          xm = (null === (Hm = dm.wire) || void 0 === Hm ? void 0 : Hm[0]) === mm[0];
        if (dm.wire && !xm && "lobby" === mm[0]) {
          for (const mm of rm) this.set(mm, null);
          this.set("eliminations", [])
        }
        const Am = new Map(xm && dm.wire ? dm.wire[6].map(((mm, Hm) => {
            let [Um] = mm;
            return [Um, dm.scheduleAt[Hm]]
          })) : []),
          [Dm, Bm] = mm[7],
          Pm = mm[8],
          Lm = xm ? null === (Um = dm.wire) || void 0 === Um ? void 0 : Um[8] : null,
          Fm = null !== Pm && (null === Lm || void 0 === Lm ? void 0 : Lm[0]) === Pm[0] && Lm[1] === Pm[1];
        this.set("hud", {
          wire: mm,
          scheduleAt: mm[6].map((mm => {
            var Hm;
            let [Um, dm] = mm;
            return (0, Sm.d)(dm, null !== (Hm = Am.get(Um)) && void 0 !== Hm ? Hm : 0)
          })),
          shrinkAt: "scheduled" === Dm ? (0, Sm.d)(Bm, dm.shrinkAt) : 0,
          matchEventAt: null === Pm ? 0 : (0, Sm.d)(Pm[2], Fm ? dm.matchEventAt : 0)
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
            const Hm = this.entry(mm);
            this.set("teamEliminated", Hm), this.set("eliminations", [...this.get("eliminations"), Hm]);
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
    var Em = Um(66149),
      Vm = Um(66155),
      Wm = Um(66176);

    function Om(mm) {
      let {
        store: Hm,
        votes: Um,
        mode: dm
      } = mm;
      const xm = (0, Qm.g)(Hm, "lobby");
      if ("lobby" !== xm.wire[0]) return null;
      const Am = xm.wire;
      return (0, cm.jsx)(Em.c, {
        status: (0, cm.jsx)(fm, {
          wire: Am,
          startsAt: xm.startsAt
        }),
        cards: Am[7].length > 0 && (0, cm.jsx)(Wm.c, {
          maps: Am[7],
          myVoteWeight: Am[8],
          mapAdd: Am[9],
          votes: Um,
          imageDir: dm.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: mm => "" === mm ? null : mm
        })
      })
    }
    const fm = (0, dm.memo)((function(mm) {
      let {
        wire: Hm,
        startsAt: Um
      } = mm;
      const [, dm, , xm, Am, Dm, Bm] = Hm, {
        t: Pm
      } = (0, Nm.I)();
      return (0, cm.jsxs)(Vm.i, {
        waiting: "waiting" === dm,
        startsAt: Um,
        children: [Dm.length > 0 && (0, cm.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, cm.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Dm.map((mm => {
              let [Hm, Um, dm] = mm;
              return (0, cm.jsx)(Vm.c, {
                className: "BedwarsLobbyPad",
                label: Bm === Hm ? (0, qm.i)(Pm, Hm) : void 0,
                title: (0, qm.i)(Pm, Hm),
                count: Um,
                cap: dm,
                mine: Bm === Hm,
                style: (0, qm.m)(Hm)
              }, Hm)
            }))
          }), (0, cm.jsx)(Vm.l, {
            onPad: "" !== Bm
          })]
        }), 0 === Dm.length && (0, cm.jsx)(Vm.f, {
          count: xm,
          max: Am
        })]
      })
    }));
    var Gm = Um(1934),
      wm = Um(43087),
      Ym = Um(14),
      im = Um(2869),
      mH = Um(1544),
      HH = Um(7279),
      UH = Um(1373),
      dH = Um(1140),
      xH = Um(66178),
      AH = Um(66162);
    const DH = "--bedwarsStatusEnd",
      BH = "data-bedwars-beside";
    var PH = Um(66183);

    function LH(mm) {
      let {
        moments: Hm
      } = mm;
      const {
        t: Um
      } = (0, Nm.I)(), {
        isTouchScreen: dm
      } = (0, Ym.l)(["isTouchScreen"]), {
        bedLost: xm,
        stamp: Am
      } = Hm;
      return (0, cm.jsxs)(cm.Fragment, {
        children: [null !== xm && (0, cm.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, xm), null !== Am && (0, cm.jsx)(PH.d, {
          place: dm ? "BelowCrosshair" : "OverHotbar",
          children: (0, cm.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, cm.jsxs)(mH.d, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, cm.jsx)(Rm.d, {
                name: "skull"
              }), Um(`${qm.d}finalKill`)]
            }), (0, cm.jsx)("span", {
              className: "SmallTextBold",
              children: Am.victimName
            })]
          }, Am.id)
        })]
      })
    }

    function FH(mm) {
      let {
        myTeam: Hm
      } = mm;
      const {
        t: Um
      } = (0, Nm.I)();
      return (0, cm.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, cm.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, cm.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, cm.jsx)(Mm.c, {
              itemName: (0, qm.f)(Hm),
              amount: 0
            })
          }), Um(`${qm.d}yourBedDestroyed`)]
        }), (0, cm.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Um(`${qm.d}noMoreRespawns`)
        })]
      })
    }

    function hH(mm) {
      var Hm;
      let {
        hud: Um,
        wire: xm,
        moments: Am,
        matchEvents: Dm,
        onToastsUnder: Bm
      } = mm;
      const [Lm, Fm] = (0, dm.useState)(null), [hm, bm] = (0, dm.useState)(null), {
        top: am
      } = (0, HH.T)(hm, Lm), {
        isTouchScreen: km
      } = (0, Ym.l)(["isTouchScreen"]), Rm = (0, dH.l)(UH.p) && km, [, , , lm, , Im, Nm, sm, pm] = xm, Mm = (0, dH.l)(UH.v) && km && 2 === Im.length;
      (0, xH.b)(hm, Mm ? null : am),
      function(mm, Hm) {
        const Um = null !== mm;
        (0, dm.useLayoutEffect)((() => Um ? (0, wm.z)() : void 0), [Um]), (0, dm.useLayoutEffect)((() => {
          if (!mm) return;
          const Hm = [...mm.querySelectorAll(".BedwarsTeamStrip, .BedwarsPhaseRow")];
          let Um = 0;
          const dm = () => {
              Um = Math.max(Um, ...Hm.map((mm => Math.ceil(mm.getBoundingClientRect().right)))), document.body.style.setProperty(DH, `${Um}px`)
            },
            xm = () => {
              Um = 0, dm()
            };
          document.body.toggleAttribute(BH, !0), dm();
          const Am = new ResizeObserver(dm);
          for (const mm of Hm) Am.observe(mm);
          return window.addEventListener("resize", xm), () => {
            Am.disconnect(), window.removeEventListener("resize", xm), document.body.toggleAttribute(BH, !1), document.body.style.removeProperty(DH)
          }
        }), [mm, Hm])
      }(Mm ? hm : null, null === (Hm = Nm[0]) || void 0 === Hm ? void 0 : Hm[0]), (0, AH.c)(hm, am, Bm);
      const Km = null !== Am.toast && (0, cm.jsx)(IH, {
          toast: Am.toast
        }, `toast-${Am.toast.id}`),
        Qm = "scheduled" === sm[0] && (0 === Nm.length || Um.shrinkAt < Um.scheduleAt[0]);
      return (0, cm.jsxs)("div", {
        ref: Fm,
        className: "BedwarsTopHud",
        style: null === am ? void 0 : {
          top: am
        },
        children: [(0, cm.jsxs)("div", {
          ref: bm,
          className: Pm()("BedwarsTopStatus", {
            Beside: Mm
          }),
          children: [(0, cm.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, qm.y)(Im, lm).map((mm => (0, cm.jsx)(bH, {
              team: mm,
              mine: mm[0] === lm,
              flashing: Am.flashes.has(mm[0])
            }, mm[0])))
          }), (0, cm.jsxs)("div", {
            className: Pm()("BedwarsPhaseRow", {
              Events: Dm
            }),
            children: [Nm.length > 0 && !Qm && (0, cm.jsx)(aH, {
              phase: Nm[0][0],
              endsAt: Um.scheduleAt[0]
            }), "collapsing" === sm[0] && (0, cm.jsx)(RH, {
              endsAt: 0
            }), Qm && (0, cm.jsx)(RH, {
              endsAt: Um.shrinkAt
            }), null !== pm && (0, cm.jsx)(kH, {
              matchEvent: pm,
              endsAt: Um.matchEventAt
            })]
          }), Rm && (0, cm.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, cm.jsx)(IH, {
              toast: lH,
              sizer: !0
            }), Km]
          })]
        }), null !== Am.bedLost && (0, cm.jsx)(FH, {
          myTeam: lm
        }, `bed-${Am.bedLost}`), !Rm && Km]
      })
    }

    function bH(mm) {
      let {
        team: Hm,
        mine: Um,
        flashing: dm
      } = mm;
      const {
        t: xm
      } = (0, Nm.I)(), {
        isTouchScreen: Am
      } = (0, Ym.l)(["isTouchScreen"]), [Dm, Bm, Lm, Fm, hm] = Hm, bm = "gone" !== Bm;
      return (0, cm.jsxs)(mH.d, {
        level: 3,
        className: Pm()("BedwarsTeamChip", {
          Mine: Um,
          Out: hm,
          NoBed: !bm && !hm,
          Flash: dm
        }),
        style: (0, qm.m)(Dm),
        children: [hm && (0, cm.jsx)(Rm.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !hm && bm && (0, cm.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, cm.jsx)(Mm.c, {
            itemName: (0, qm.f)(Dm),
            amount: 0
          })
        }), !hm && !bm && (0, cm.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Lm
        }), !hm && Fm > 1 && (0, cm.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Fm
          }, ((mm, Hm) => (0, cm.jsx)("i", {
            className: Pm()({
              On: Hm < Lm
            })
          }, Hm)))
        }), Um && !Am && (0, cm.jsx)("span", {
          className: "BedwarsYouTag",
          children: xm(`${qm.d}you`)
        })]
      })
    }

    function aH(mm) {
      let {
        phase: Hm,
        endsAt: Um
      } = mm;
      const {
        t: dm
      } = (0, Nm.I)(), xm = (0, Km.k)(Um), Am = (0, qm.v)(Hm);
      return (0, cm.jsxs)(mH.d, {
        level: 3,
        surface: "hud",
        className: Pm()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Hm,
          Pulse: xm <= 10
        }),
        children: [null !== Am && (0, cm.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, cm.jsx)(Mm.c, {
            itemName: Am,
            amount: 0
          })
        }), null === Am && (0, cm.jsx)(Rm.d, {
          name: (0, qm.t)(Hm),
          className: "BedwarsPhaseIcon"
        }), (0, cm.jsx)("span", {
          children: (0, qm.g)(dm, Hm)
        }), (0, cm.jsx)("b", {
          children: (0, Km.e)(xm)
        })]
      })
    }

    function kH(mm) {
      let {
        matchEvent: Hm,
        endsAt: Um
      } = mm;
      const {
        t: dm
      } = (0, Nm.I)(), xm = (0, Km.k)(Um), [Am, Dm, , Bm, Lm] = Hm, Fm = dm(`${qm.d}matchEvent_${Am}`), hm = "running" === Dm;
      return (0, cm.jsxs)(mH.d, {
        level: 3,
        surface: "hud",
        className: Pm()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !hm && xm <= 10
        }),
        style: {
          "--event": Lm
        },
        children: [(0, cm.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, cm.jsx)(im.d, {
            icon: Bm,
            style: {
              color: Lm,
              fontSize: "1em"
            }
          })
        }), !hm && (0, cm.jsx)("span", {
          children: dm(`${qm.d}matchEventIn`, {
            name: Fm
          })
        }), hm && (0, cm.jsxs)(cm.Fragment, {
          children: [(0, cm.jsx)("span", {
            className: "BedwarsEventName",
            children: Fm
          }), (0, cm.jsx)(Rm.d, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, cm.jsx)("span", {
            className: "BedwarsEventSafe",
            children: dm(`${qm.d}bedsSafe`)
          })]
        }), (0, cm.jsx)("b", {
          children: (0, Km.e)(xm)
        })]
      })
    }

    function RH(mm) {
      let {
        endsAt: Hm
      } = mm;
      const {
        t: Um
      } = (0, Nm.I)(), dm = (0, Km.k)(Hm);
      return (0, cm.jsxs)(mH.d, {
        level: 3,
        surface: "hud",
        className: Pm()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Hm && dm <= 10
        }),
        children: [(0, cm.jsx)(Rm.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, cm.jsx)("span", {
          children: Um(0 === Hm ? `${qm.d}arenaCollapsing` : `${qm.d}arenaCollapse`)
        }), 0 !== Hm && (0, cm.jsx)("b", {
          children: (0, Km.e)(dm)
        })]
      })
    }
    const lH = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, qm.f)("Red"),
      title: "\xa0",
      sub: ""
    };

    function IH(mm) {
      let {
        toast: Hm,
        sizer: Um = !1
      } = mm;
      const {
        accent: dm,
        iconItem: xm,
        icon: Am = "arrow-up",
        title: Dm,
        sub: Bm
      } = Hm, Lm = "team" in dm ? dm.team : null;
      return (0, cm.jsxs)(mH.d, {
        level: 3,
        surface: "hud",
        className: Pm()("BedwarsToast SmallTextBold", "tone" in dm ? dm.tone : "Team", {
          BedwarsToastSizer: Um
        }),
        style: null === Lm ? void 0 : (0, qm.m)(Lm),
        "aria-hidden": Um || void 0,
        children: [null !== xm && (0, cm.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, cm.jsx)(Mm.c, {
            itemName: xm,
            amount: 0
          })
        }), null === xm && (0, cm.jsx)(Rm.d, {
          name: Am,
          className: "BedwarsToastIcon"
        }), (0, cm.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Dm
        }), "" !== Bm && (0, cm.jsx)("span", {
          className: "BedwarsToastSub",
          children: Bm
        })]
      })
    }
    var NH = Um(1336),
      sH = Um(4965),
      pH = Um(43162),
      MH = Um(66190);
    const KH = "BedwarsWalletAboveBars";
    let QH = 1;

    function qH() {
      const mm = (0, sH.n)("currencyAmounts");
      return mm ? (0, cm.jsx)(pH.c, {
        placement: "statBars",
        children: (0, cm.jsx)(cH, {
          currencies: mm
        })
      }) : null
    }

    function cH(mm) {
      let {
        currencies: Hm
      } = mm;
      const [Um, xm] = (0, dm.useState)(null), [Am, Dm] = (0, dm.useState)(null), Bm = function(mm, Hm) {
        const [Um, xm] = (0, dm.useState)(!1);
        return (0, dm.useLayoutEffect)((() => {
          const Um = null === mm || void 0 === mm ? void 0 : mm.closest(".BottomScreenStatBarList");
          if (!mm || !Hm || !Um) return;
          const dm = () => {
            const dm = Um.getBoundingClientRect(),
              Am = Um.querySelector(".BottomScreenStatBarWrapper"),
              Dm = dm.left + Hm.getBoundingClientRect().width,
              Bm = Am ? Am.getBoundingClientRect().left - 8 : dm.right;
            xm(Bm - Dm < mm.scrollWidth)
          };
          dm();
          const Am = new ResizeObserver(dm);
          Am.observe(Um), Am.observe(mm), Am.observe(Hm);
          const Dm = new MutationObserver(dm);
          return Dm.observe(Um, {
            childList: !0
          }), () => {
            Am.disconnect(), Dm.disconnect()
          }
        }), [mm, Hm]), (0, dm.useEffect)((() => (document.body.classList.toggle(KH, Um), () => {
          document.body.classList.remove(KH)
        })), [Um]), Um
      }(Um, Am), Fm = function(mm) {
        const Hm = (0, km.g)("inventory", qm.q),
          Um = (0, dm.useRef)(!1);
        null === Hm ? Um.current = !1 : !Um.current && (0, qm.s)(mm, Hm) && (Um.current = !0);
        const xm = Um.current ? Hm : null;
        return (0, dm.useMemo)((() => (0, qm.B)(mm, xm)), [mm, xm])
      }(Hm), hm = function(mm) {
        var Hm, Um;
        const xm = (0, NH.n)((0, bm.n)(), Lm.q.SHOP),
          [Am, Dm] = (0, dm.useState)([]),
          Bm = (0, dm.useRef)({}),
          Pm = (0, dm.useRef)({}),
          Fm = (0, dm.useRef)(0);
        (0, dm.useEffect)((() => {
          let Hm = !1;
          for (const dm of qm.c) {
            const Am = mm[dm],
              Dm = Bm.current[dm];
            var Um;
            if (Bm.current[dm] = Am, void 0 !== Dm && Am > Dm && !xm) Pm.current[dm] = (null !== (Um = Pm.current[dm]) && void 0 !== Um ? Um : 0) + Am - Dm, Hm = !0
          }
          Hm && (window.clearTimeout(Fm.current), Fm.current = window.setTimeout((() => {
            const mm = performance.now(),
              Hm = qm.c.flatMap((Hm => {
                var Um;
                const dm = null !== (Um = Pm.current[Hm]) && void 0 !== Um ? Um : 0;
                return dm > 0 ? [{
                  id: QH++,
                  currency: Hm,
                  amount: dm,
                  until: mm + 1200
                }] : []
              }));
            Pm.current = {}, Dm((Um => [...Um.filter((Hm => {
              let {
                until: Um
              } = Hm;
              return Um > mm
            })), ...Hm]))
          }), 600))
        }), [mm, xm]), (0, dm.useEffect)((() => () => {
          window.clearTimeout(Fm.current)
        }), []);
        const hm = performance.now(),
          am = Am.filter((mm => {
            let {
              until: Hm
            } = mm;
            return Hm > hm
          }));
        return (0, MH.e)(null !== (Hm = null === (Um = am[0]) || void 0 === Um ? void 0 : Um.until) && void 0 !== Hm ? Hm : 0), am
      }((0, dm.useMemo)((() => (0, qm.B)(Hm, null)), [Hm]));
      return (0, cm.jsxs)(cm.Fragment, {
        children: [(0, cm.jsx)("span", {
          ref: Dm,
          className: "BedwarsWalletReach"
        }), (0, cm.jsx)("div", {
          ref: xm,
          className: Pm()("BedwarsWallet", {
            AboveBars: Bm
          }),
          children: qm.c.map((mm => {
            const Hm = Fm[mm];
            return (0, cm.jsxs)(mH.d, {
              level: 3,
              surface: "hud",
              className: Pm()("BedwarsWalletChip", {
                Zero: 0 === Hm
              }),
              children: [(0, cm.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, cm.jsx)(Mm.c, {
                  itemName: mm,
                  amount: 0
                })
              }), (0, cm.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: Hm
              }), hm.filter((Hm => Hm.currency === mm)).map((mm => (0, cm.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${mm.amount}`
              }, mm.id)))]
            }, mm)
          }))
        })]
      })
    }
    var vH = Um(43204),
      XH = Um(66193);
    const tH = {
      shown: null,
      waiting: []
    };

    function jH(mm) {
      if (mm.length <= 4) return mm;
      const Hm = mm.reduce(((mm, Hm) => Hm.at < mm.at ? Hm : mm));
      return mm.filter((mm => mm !== Hm))
    }
    let ZH = 1;

    function CH(mm, Hm) {
      var Um, xm;
      const {
        t: Am
      } = (0, Nm.I)(), Dm = (0, pm.p)(), Bm = (0, pm.k)(), [Pm, Lm] = (0, dm.useState)(tH), Fm = (0, dm.useRef)(0), hm = (0, dm.useRef)(0);
      (0, dm.useEffect)((() => {
        if (Hm) return () => {
          hm.current = performance.now()
        }
      }), [Hm]);
      const [, bm] = (0, dm.useReducer)((mm => mm + 1), 0), [am, Rm] = (0, dm.useState)(new Map), [lm, Im] = (0, dm.useState)(null), [sm, Mm] = (0, dm.useState)(null), Km = (0, dm.useRef)(null);
      Km.current ??= nH(mm.get("hud"));
      const Qm = mm => {
        const Hm = performance.now();
        Lm((Um => function(mm, Hm) {
          return {
            ...mm,
            waiting: jH([...mm.waiting, Hm])
          }
        }(Um, {
          ...mm,
          id: ZH++,
          at: Hm
        })))
      };
      (0, vH.c)((() => {
        const mm = performance.now(),
          Hm = Fm.current <= mm;
        Fm.current = mm + 4e3, Hm && bm()
      }));
      const cm = mm => {
          Rm((Hm => new Map(Hm).set(mm, performance.now() + 1600)))
        },
        tm = (0, dm.useRef)(null);
      (0, km.b)("localPlayerAliveSet", (Hm => {
        var Um;
        if (!Hm) return void(tm.current ??= performance.now());
        const dm = mm.get("death"),
          xm = tm.current;
        if (tm.current = null, null === xm || !dm || !(0, XH.e)(dm.at, xm)) return;
        const [, Bm, Pm, hm, bm, am, , , km] = dm.wire;
        if (km || "match" !== (null === (Um = mm.get("hud").wire) || void 0 === Um ? void 0 : Um[0])) return;
        const Rm = "player" === Bm && "" !== Pm,
          lm = {
            id: ZH++,
            at: performance.now(),
            accent: Rm ? {
              team: bm
            } : {
              tone: "Red"
            },
            iconItem: Rm && "" !== am ? am : null,
            icon: "skull",
            title: Rm ? Am("respawnPage:killedBy", {
              name: Dm(hm)
            }) : jm(Am, Bm),
            sub: Rm ? am : "" === hm ? "" : Am(`${Xm}lastHitBy`, {
              name: Dm(hm)
            })
          };
        Fm.current = 0, Lm((mm => function(mm, Hm) {
          return {
            shown: {
              toast: Hm,
              until: Hm.at + 3e3
            },
            waiting: mm.waiting
          }
        }(mm, lm)))
      })), (0, Gm.e)(gm("bedDestroyed"), (mm => {
        if (!mm) return;
        const [, Hm, Um, , dm, , xm] = mm.wire;
        xm ? Im({
          until: performance.now() + 2500,
          value: mm.seq
        }) : (cm(Hm), "phase" !== Um && Qm({
          accent: {
            team: Hm
          },
          iconItem: (0, qm.f)(Hm),
          title: Am(`${qm.d}bedDestroyed`, {
            team: (0, qm.i)(Am, Hm)
          }),
          sub: "" === dm ? "" : Am(`${qm.d}byPlayer`, {
            name: Dm(dm)
          })
        }))
      })), (0, Gm.e)(gm("teamEliminated"), (Hm => {
        var Um;
        const dm = null === (Um = mm.get("hud").wire) || void 0 === Um ? void 0 : Um[3];
        if (!Hm || Hm.wire[1] === dm) return;
        const xm = Hm.wire[1];
        cm(xm), Qm({
          accent: {
            team: xm
          },
          iconItem: (0, qm.f)(xm),
          title: Am(`${qm.d}teamEliminated`, {
            team: (0, qm.i)(Am, xm)
          }),
          sub: ""
        })
      })), (0, Gm.e)(gm("finalKills"), (mm => {
        const Hm = mm.at(-1);
        Hm && Hm.wire[1] === Bm && Mm({
          until: performance.now() + 1800,
          value: {
            id: Hm.seq,
            victimName: Dm(Hm.wire[5])
          }
        })
      })), (0, Gm.e)(gm("upgrade"), (mm => {
        if (!mm) return;
        const [, Hm, Um, dm, xm] = mm.wire;
        if (Hm === Bm) return;
        const Pm = (0, qm.n)(Am, dm, xm);
        Qm({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Hm ? Am(`${qm.d}upgradeFree`, {
            upgrade: Pm
          }) : Am(`${qm.d}upgradeBought`, {
            name: Dm(Um),
            upgrade: Pm
          }),
          sub: ""
        })
      })), (0, Gm.e)(gm("hud"), (mm => {
        var Hm;
        const Um = nH(mm),
          dm = performance.now();
        if ("match" === (null === (Hm = mm.wire) || void 0 === Hm ? void 0 : Hm[0]))
          for (const [Dm, Bm] of null !== (xm = Km.current) && void 0 !== xm ? xm : []) {
            var xm;
            !Um.has(Dm) && Bm <= dm + 2e3 && Qm({
              accent: {
                tone: "bedsGone" === Dm ? "Red" : "Cyan"
              },
              iconItem: (0, qm.v)(Dm),
              title: (0, qm.g)(Am, Dm),
              sub: Am(`${qm.d}phaseReached_${Dm}`)
            })
          }
        Km.current = Um
      }));
      const Zm = performance.now(),
        Cm = Fm.current > Zm,
        nm = Cm || Hm,
        {
          shown: om
        } = Pm,
        zm = null !== om && om.until > Zm;
      (0, dm.useEffect)((() => {
        const mm = performance.now();
        Lm((Um => function(mm, Hm, Um) {
          const {
            shown: dm,
            waiting: xm
          } = mm, Am = null !== dm && dm.until > Hm;
          if (Um > Hm) return Am ? {
            shown: null,
            waiting: jH([dm.toast, ...xm])
          } : mm;
          if (Am) return mm;
          const Dm = xm.filter((mm => {
            let {
              at: dm
            } = mm;
            return Hm - Math.max(dm, Um) < 15e3
          }));
          if (0 === Dm.length) return null === dm && 0 === xm.length ? mm : tH;
          const [Bm, ...Pm] = Dm;
          return {
            shown: {
              toast: Bm,
              until: Hm + (Pm.length > 0 ? 2e3 : 3e3)
            },
            waiting: Pm
          }
        }(Um, mm, Hm ? 1 / 0 : Math.max(Fm.current, hm.current))))
      }), [Pm, zm, Cm, Hm]);
      const Jm = new Map([...am].filter((mm => {
          let [, Hm] = mm;
          return Hm > Zm
        }))),
        um = [zm ? om.until : 0, ...Jm.values(), null !== (Um = null === lm || void 0 === lm ? void 0 : lm.until) && void 0 !== Um ? Um : 0, null !== (xm = null === sm || void 0 === sm ? void 0 : sm.until) && void 0 !== xm ? xm : 0, Cm && Pm.waiting.length > 0 ? Fm.current : 0].filter((mm => mm > Zm));
      return (0, MH.e)(um.length > 0 ? Math.min(...um) : 0), {
        toast: zm && !nm ? om.toast : null,
        flashes: Jm,
        bedLost: lm && lm.until > Zm ? lm.value : null,
        stamp: sm && sm.until > Zm ? sm.value : null
      }
    }

    function nH(mm) {
      var Hm, Um;
      return new Map((null !== (Hm = null === (Um = mm.wire) || void 0 === Um ? void 0 : Um[6]) && void 0 !== Hm ? Hm : []).map(((Hm, Um) => {
        let [dm] = Hm;
        return [dm, mm.scheduleAt[Um]]
      })))
    }

    function oH(mm) {
      let {
        store: Hm,
        mode: Um
      } = mm;
      const xm = (0, Qm.g)(Hm, "hud"),
        Am = (0, pm.l)(),
        [Dm, Bm] = (0, dm.useState)(!1),
        Pm = CH(Hm, Dm),
        {
          t: Lm
        } = (0, Nm.I)();
      ! function(mm, Hm) {
        (0, dm.useEffect)((() => (0, wm.x)({
          mark: (Um, dm) => function(mm, Hm, Um, dm) {
            const xm = null === Hm.victim.id ? (0, qm.w)(Hm.withItem) : null;
            if (null !== xm) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: dm(`${qm.d}bedRow`, {
                team: (0, qm.i)(dm, xm)
              })
            };
            const Am = Hm.killer.id !== Hm.victim.id && mm.get("leaderboard").some((mm => {
              let [Um] = mm;
              return Um === Hm.killer.id
            }));
            return mm.get("finalKills").some((mm => {
              let {
                at: dm,
                wire: xm
              } = mm;
              return xm[4] === Hm.victim.id && (!Am || xm[1] === Hm.killer.id) && Math.abs(dm - Um) < 1e3
            })) ? {
              tag: dm(`${qm.d}finalTag`),
              className: null,
              victimName: null
            } : null
          }(mm, Um, dm, Hm)
        })), [mm, Hm]), (0, Gm.e)(gm("finalKills"), wm.q)
      }(Hm, Lm);
      const Fm = xm.wire;
      if (!Fm || "match" !== Fm[0] || Am) return null;
      const hm = Fm[4];
      return (0, cm.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, cm.jsx)(hH, {
          hud: xm,
          wire: Fm,
          moments: Pm,
          matchEvents: Um.matchEvents,
          onToastsUnder: Bm
        }), !hm && (0, cm.jsxs)(cm.Fragment, {
          children: [Um.wallet && (0, cm.jsx)(qH, {}), (0, cm.jsx)(LH, {
            moments: Pm
          })]
        })]
      })
    }
    var zH = Um(66201),
      JH = Um(40264),
      uH = Um(66206);

    function TH(mm) {
      var Hm;
      let {
        store: Um,
        state: dm,
        noTierLossKey: xm
      } = mm;
      const {
        t: Am
      } = (0, Nm.I)(), Dm = (0, pm.p)(), Bm = (0, XH.f)((0, Qm.g)(Um, "death"), dm.alive), Lm = (0, Qm.g)(Um, "hud").wire, Fm = Cm(Um);
      (0, JH.d)(dm.showing);
      const [, hm = "other", bm = "", am = "", km = "", Rm = "", lm = []] = null !== Bm && void 0 !== Bm ? Bm : [], Im = "player" === hm && "" !== bm, sm = null === Lm || void 0 === Lm || null === (Hm = Lm[5].find((mm => {
        let [Hm] = mm;
        return Hm === Lm[3]
      }))) || void 0 === Hm ? void 0 : Hm[1], Km = Im && (0, cm.jsxs)(cm.Fragment, {
        children: [Rm && (0, cm.jsxs)(cm.Fragment, {
          children: [(0, cm.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, cm.jsx)(Mm.c, {
              itemName: Rm,
              amount: 0
            })
          }), (0, cm.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: Rm
          }), (0, cm.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, cm.jsx)(om, {
          team: km
        }), (0, cm.jsx)("span", {
          children: (0, qm.i)(Am, km)
        })]
      }), tm = !Im && "" !== am && Am(`${Xm}lastHitBy`, {
        name: Dm(am)
      });
      return (0, cm.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Im ? (0, qm.m)(km) : void 0,
        children: [Fm && (0, cm.jsx)(mH.d, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, cm.jsx)(nm, {
            result: Fm
          })
        }), (0, cm.jsx)(uH.d, {
          killerId: Im ? bm : null,
          eyebrow: Im && Am(`${Xm}killedBy`),
          title: Im ? Dm(am) : jm(Am, hm),
          detail: Km || tm,
          state: dm
        }), (0, cm.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Lm && sm && (0, cm.jsxs)(mH.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: Pm()("BedwarsDeathChip SmallTextBold", "gone" === sm ? "Bad" : "Good"),
            children: [(0, cm.jsx)(om, {
              team: Lm[3],
              gone: "gone" === sm
            }), Am("gone" === sm ? `${Xm}bedGoneLastLife` : `${Xm}bedSafe`)]
          }), Bm && lm.map((mm => (0, cm.jsx)(eH, {
            loss: mm
          }, mm[0]))), Bm && 0 === lm.length && (0, cm.jsx)(mH.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Am(`${Xm}${xm}`)
          })]
        }), (0, cm.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: dm.status
        })]
      })
    }

    function eH(mm) {
      let {
        loss: [Hm, Um, dm]
      } = mm;
      const {
        t: xm
      } = (0, Nm.I)();
      return (0, cm.jsxs)(mH.d, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== dm && (0, cm.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, cm.jsx)(Mm.c, {
            itemName: `${dm} ${Hm}`,
            amount: 0
          })
        }), xm(`${Xm}tool_${Hm}`), ": ", (0, cm.jsx)("s", {
          children: Um
        }), "" !== dm && ` \u2192 ${dm}`]
      })
    }

    function SH(mm) {
      var Hm;
      let {
        store: Um,
        actions: xm,
        showing: Am
      } = mm;
      const {
        t: Dm
      } = (0, Nm.I)(), Bm = (0, Qm.g)(Um, "hud").wire, Pm = (0, Qm.g)(Um, "eliminations"), Lm = (0, Qm.g)(Um, "leaderboard"), Fm = Cm(Um), hm = (0, pm.k)(), [bm, am] = (0, dm.useState)(null);
      (0, dm.useLayoutEffect)((() => {
        const mm = null === bm || void 0 === bm ? void 0 : bm.parentElement;
        if (!bm || !mm) return;
        const Hm = () => {
          mm.style.setProperty("--bwCardWidth", `${bm.offsetWidth+1}px`);
          const Hm = [...mm.querySelectorAll(".RespawnActionLabel")].some((mm => mm.offsetHeight > 1.6 * parseFloat(getComputedStyle(mm).fontSize)));
          mm.classList.toggle("BedwarsEliminatedWrapped", Hm)
        };
        Hm();
        const Um = new ResizeObserver(Hm);
        Um.observe(bm), Um.observe(mm);
        const dm = mm.querySelector(".BedwarsEliminatedActions");
        return dm && Um.observe(dm), () => {
          Um.disconnect()
        }
      }), [bm]);
      const km = null !== Bm && (null !== Fm || "match" === Bm[0] && Bm[4]) && "" !== Bm[3];
      if ((0, JH.d)(Am && km), !Bm || !km) return (0, cm.jsx)(cm.Fragment, {
        children: xm
      });
      const lm = Bm[3],
        Im = null === (Hm = Pm.find((mm => mm.wire[1] === lm))) || void 0 === Hm ? void 0 : Hm.wire,
        sm = Lm.find((mm => mm[0] === hm));
      return (0, cm.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, cm.jsxs)(mH.d, {
          level: 3,
          surface: "panel",
          ref: am,
          className: "BedwarsEliminatedCard",
          children: [Fm && (0, cm.jsx)(nm, {
            result: Fm
          }), !Fm && (0, cm.jsxs)(cm.Fragment, {
            children: [(0, cm.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, cm.jsx)(Rm.d, {
                name: "skull"
              }), Dm(`${Xm}eliminated`)]
            }), (0, cm.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [Im && (0, cm.jsxs)(cm.Fragment, {
                children: ["#", Im[2], " ", (0, cm.jsx)("span", {
                  children: Dm(`${Xm}ofTeams`, {
                    teams: String(Im[3])
                  })
                })]
              }), !Im && (0, cm.jsx)("span", {
                children: Dm(`${Xm}teamPlaysOn`)
              })]
            })]
          }), sm && (0, cm.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, cm.jsx)(pm.j, {
              surface: "card",
              value: String(sm[4]),
              label: Dm(`${Xm}finalKills`)
            }), (0, cm.jsx)(pm.j, {
              surface: "card",
              value: String(sm[5]),
              label: Dm(`${Xm}bedsBroken`)
            }), (0, cm.jsx)(pm.j, {
              surface: "card",
              value: String(sm[3]),
              label: Dm(`${Xm}kills`)
            })]
          })]
        }), (0, cm.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: xm
        })]
      })
    }
    var rH = Um(3158),
      gH = Um(40256),
      yH = Um(7281),
      EH = Um(43164),
      VH = Um(40010),
      WH = Um(7639),
      OH = Um(66209);

    function fH(mm) {
      var Hm;
      let {
        store: Um
      } = mm;
      const xm = (0, Qm.g)(Um, "roundEnd"),
        [Am, , , Dm = ""] = null !== (Hm = (0, Qm.g)(Um, "hud").wire) && void 0 !== Hm ? Hm : [],
        Bm = (0, km.h)("localPlayerAlive"),
        Pm = (0, Km.k)(xm.lobbyAt),
        Lm = (0, pm.l)(),
        [Fm, hm] = (0, dm.useState)(0),
        {
          isUiHidden: bm
        } = (0, Ym.l)(["isUiHidden"]),
        am = !1 === (0, yH.j)(),
        Rm = "roundEnd" === xm.wire[0] && "ended" === Am && Bm && Pm > 0 && !Lm && Fm !== xm.lobbyAt && !bm && am;
      return (0, JH.m)(Rm), (0, cm.jsx)(VH.b, {
        showing: Rm,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === xm.wire[0] && (0, cm.jsx)(GH, {
          wire: xm.wire,
          myTeam: Dm,
          secondsLeft: Pm,
          close: () => {
            hm(xm.lobbyAt)
          }
        })
      })
    }

    function GH(mm) {
      let {
        wire: Hm,
        myTeam: Um,
        secondsLeft: xm,
        close: Am
      } = mm;
      const {
        t: Dm
      } = (0, Nm.I)(), Bm = (0, EH.d)(), Lm = (0, gH.g)(), [Fm] = (0, dm.useState)((() => performance.now())), hm = (0, JH.h)(Fm), [, bm, , am, km, lm, sm, Mm, Km, Qm] = Hm;
      return (0, cm.jsx)(WH.d, {
        close: Am,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, cm.jsxs)("section", {
          className: Pm()("BedwarsResults", "win" === bm ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, cm.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, cm.jsx)(pm.h, {
              children: Zm(Dm, Hm)
            }), "spectated" !== bm && "" !== am && (0, cm.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, qm.m)(am),
              children: Dm(`${Xm}teamWins`, {
                team: (0, qm.i)(Dm, am)
              })
            })]
          }), (0, cm.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [lm && (0, cm.jsx)(wH, {
              mvp: lm
            }), "spectated" !== bm && (0, cm.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, cm.jsx)(pm.j, {
                surface: "hud",
                value: String(Mm),
                label: Dm(`${Xm}finalKills`)
              }), (0, cm.jsx)(pm.j, {
                surface: "hud",
                value: String(Km),
                label: Dm(`${Xm}bedsBroken`)
              }), (0, cm.jsx)(pm.j, {
                surface: "hud",
                value: String(sm),
                label: Dm(`${Xm}kills`)
              })]
            }), km.length > 0 && (0, cm.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: km.map((mm => (0, cm.jsx)(YH, {
                entry: mm,
                mine: mm[0] === Um && "spectated" !== bm
              }, mm[0])))
            })]
          }), (0, cm.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, cm.jsxs)(Im.N, {
              onClick: rH.g,
              disabled: !hm,
              touchPressOn: "pointerup",
              children: [(0, cm.jsx)(Rm.d, {
                name: "door-open"
              }), " ", Dm(`${Xm}leave`)]
            }), (0, cm.jsx)(Im.d, {
              onClick: Am,
              disabled: !hm,
              touchPressOn: "pointerup",
              children: Dm("sessionBasedGame:stayInLobby")
            }), (0, cm.jsxs)(Im.h, {
              className: "BedwarsResultsPlayAgain",
              onClick: Bm,
              disabled: !hm,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, cm.jsx)(OH.e, {
                secondsLeft: xm,
                totalSeconds: Math.round(Qm / 1e3),
                done: !1
              }), Dm("respawnPage:playAgain")]
            })]
          }), null !== Lm && (0, cm.jsx)(gH.d, {
            offer: Lm
          })]
        })
      })
    }

    function wH(mm) {
      let {
        mvp: [Hm, Um, dm, , , xm, Am]
      } = mm;
      const {
        t: Dm
      } = (0, Nm.I)(), Bm = (0, pm.p)();
      return (0, cm.jsxs)(mH.d, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, qm.m)(dm),
        children: [(0, cm.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, cm.jsx)(Rm.d, {
            name: "crown"
          })
        }), (0, cm.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, cm.jsx)(pm.e, {
            playerId: Hm
          })
        }), (0, cm.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Dm(`${Xm}mvp`)
        }), (0, cm.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Bm(Um)
        }), (0, cm.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Dm(`${Xm}mvpStats`, {
            finalKills: String(xm),
            beds: String(Am)
          })
        })]
      })
    }

    function YH(mm) {
      let {
        entry: [Hm, Um],
        mine: dm
      } = mm;
      const {
        t: xm
      } = (0, Nm.I)();
      return (0, cm.jsxs)("li", {
        className: Pm()("BedwarsResultsPlace SmallTextBold", {
          Mine: dm
        }),
        style: (0, qm.m)(Hm),
        children: [(0, cm.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Um]
        }), (0, cm.jsx)(om, {
          team: Hm
        }), (0, cm.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, qm.i)(xm, Hm)
        })]
      })
    }

    function iH(mm) {
      var Hm, Um;
      let {
        store: xm,
        mode: Dm
      } = mm;
      const Bm = "lobby" !== (null !== (Hm = null === (Um = (0, Qm.g)(xm, "hud").wire) || void 0 === Um ? void 0 : Um[0]) && void 0 !== Hm ? Hm : "lobby");
      return (0, zH.b)(Bm), (0, dm.useEffect)((() => {
        const mm = (0, Am.Q)((mm => (0, cm.jsx)(TH, {
            store: xm,
            state: mm,
            noTierLossKey: Dm.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          Hm = (0, Am.J)(((mm, Hm) => (0, cm.jsx)(SH, {
            store: xm,
            actions: mm,
            showing: Hm
          })));
        return () => {
          mm(), Hm()
        }
      }), [xm, Dm.noTierLossKey]), (0, cm.jsx)(fH, {
        store: xm
      })
    }

    function mU(mm) {
      return (0, cm.jsxs)(cm.Fragment, {
        children: [(0, cm.jsx)(oH, {
          ...mm
        }), (0, cm.jsx)(iH, {
          ...mm
        }), (0, cm.jsx)(Om, {
          ...mm
        })]
      })
    }
    const HU = "BedwarsUi";
    class UU {
      constructor(mm) {
        this.mode = mm, this.store = new ym, this.votes = null, this.unregisterUi = null
      }
      open(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(HU);
        const Um = (0, Dm.g)(mm);
        this.votes = Um, this.unregisterUi = (0, Am.R)((0, dm.createElement)(dm.Fragment, null, (0, dm.createElement)(mU, {
          store: this.store,
          votes: Um,
          mode: this.mode
        }), Hm), {
          content: (0, dm.createElement)(zm, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var mm, Hm;
        document.body.classList.remove(HU), null === (mm = this.unregisterUi) || void 0 === mm || mm.call(this), this.unregisterUi = null, null === (Hm = this.votes) || void 0 === Hm || Hm.dispose(), this.votes = null
      }
      ab(mm, Hm) {
        if (this.store.ab(mm, Hm) && mm === xm) {
          var Um;
          const mm = this.store.get("lobby").wire;
          null === (Um = this.votes) || void 0 === Um || Um.onCards("lobby" === mm[0] ? mm[7] : [])
        }
      }
    }
  },
  40082: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Nm,
      c: () => Am,
      d: () => xm,
      f: () => Bm,
      g: () => hm,
      i: () => Lm,
      m: () => Dm,
      n: () => Rm,
      q: () => lm,
      s: () => sm,
      t: () => am,
      v: () => bm,
      w: () => Pm,
      y: () => Fm
    });
    var dm = Um(151);
    const xm = "bedwarsHud:",
      Am = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Dm(mm) {
      if ("" !== mm) return {
        "--team": (0, dm.E)(mm),
        "--teamText": (0, dm.F)(mm)
      }
    }

    function Bm(mm) {
      return `${(0,dm.A)(mm)} Bed`
    }

    function Pm(mm) {
      const Hm = /^_?(\w+) Bed$/.exec(mm);
      return Hm ? (0, dm.w)(Hm[1]) : null
    }

    function Lm(mm, Hm) {
      return mm(`${xm}team_${Hm}`)
    }

    function Fm(mm, Hm) {
      return [...mm.filter((mm => {
        let [Um] = mm;
        return Um === Hm
      })), ...mm.filter((mm => {
        let [Um] = mm;
        return Um !== Hm
      }))]
    }

    function hm(mm, Hm) {
      return mm(`${xm}phase_${Hm}`)
    }

    function bm(mm) {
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

    function am(mm) {
      return "slowerRespawns" === mm ? "hourglass" : "shield-halved"
    }
    const km = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Rm(mm, Hm, Um) {
      return km.has(Hm) ? mm(`${xm}upgrade_${Hm}`, {
        level: (0, dm.x)(Um)
      }) : mm("alarm" === Hm && Um >= 2 ? `${xm}upgrade_recallAlarm` : `${xm}upgrade_${Hm}`)
    }

    function lm(mm) {
      return mm.chest ? null : Am.map((Hm => {
        let Um = 0;
        for (const xm of mm.player) {
          var dm;
          if ((null === xm || void 0 === xm ? void 0 : xm.name) === Hm) Um += null !== (dm = xm.amount) && void 0 !== dm ? dm : 1
        }
        return Um
      })).join(",")
    }

    function Im(mm) {
      return mm.split(",").map(Number)
    }

    function Nm(mm, Hm) {
      const Um = null === Hm ? void 0 : Im(Hm);
      return Object.fromEntries(Am.map(((Hm, dm) => {
        var xm;
        const Am = mm[Hm],
          Dm = null !== (xm = null === Am || void 0 === Am ? void 0 : Am.amount) && void 0 !== xm ? xm : 0,
          Bm = null === Am || void 0 === Am ? void 0 : Am.inventoryAmount;
        return [Hm, Um && void 0 !== Bm ? Math.max(0, Dm + Um[dm] - Bm) : Dm]
      })))
    }

    function sm(mm, Hm) {
      const Um = Im(Hm);
      return Am.every(((Hm, dm) => {
        var xm;
        return (null === (xm = mm[Hm]) || void 0 === xm ? void 0 : xm.inventoryAmount) === Um[dm]
      }))
    }
  },
  66106: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(151),
      xm = Um(43430);
    const Am = ["Leaf Bed", "_Leaf Bed Head", ...dm.tc.flatMap((mm => [`${mm} Bed`, `_${mm} Bed Head`, `${mm} Strongbed`, `_${mm} Strongbed Head`]))];

    function Dm() {
      let mm;
      return {
        onCreate(Hm) {
          mm = Hm
        },
        altVetoBlocks: Am,
        onPlayerAttemptAltAction(Hm, Um, dm, Am, Dm, Bm) {
          var Pm, Lm;
          if ((0, xm.c)(mm.getMetaInfo(Dm).rootName) && (!mm.isEntityInteractable(Bm) && (function(mm) {
              return "CubeBlock" === mm || "SlabBlock" === mm || "StairsBlock" === mm
            }(Lm = null === (Pm = mm.uE(Hm)) || void 0 === Pm ? void 0 : Pm.typeObj.type) || "TwoDBlock" === Lm))) return "preventAction"
        }
      }
    }
  },
  43430: (mm, Hm, Um) => {
    function dm(mm) {
      return mm.includes("Leaf Bed")
    }

    function xm(mm) {
      return / Bed(?: Head)?(?:\||$)/.test(mm) && !dm(mm)
    }

    function Am(mm) {
      return mm.includes(" Strongbed")
    }

    function Dm(mm) {
      return dm(mm) || xm(mm) || Am(mm)
    }
    Um.d(Hm, {
      c: () => Dm,
      g: () => dm,
      k: () => Am,
      m: () => xm
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);