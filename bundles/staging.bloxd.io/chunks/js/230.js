export const id = 230;
export const ids = [230];
export const modules = {
  39555: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => wt,
      d: () => Ot,
      f: () => ht
    });
    var kt = Bt(69),
      St = Bt(471),
      Nt = Bt(4414),
      gt = Bt(1540),
      Lt = Bt(1902),
      Yt = Bt(1815),
      Dt = Bt(1452),
      dt = Bt(13),
      xt = Bt(1326),
      nt = Bt(39561),
      Ut = Bt(10418),
      Mt = Bt(39567);
    const it = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Wt(tt, rt) {
      const Bt = 0 === tt.kills ? null : rt(1 === tt.kills && tt.finalKill ? "postMatch:potgFinalKill" : it[Math.min(tt.kills, it.length - 1)]);
      if (0 === tt.beds) return null !== Bt && void 0 !== Bt ? Bt : "";
      if (null === Bt) return 1 === tt.beds ? rt("postMatch:potgBedBreak") : rt("postMatch:potgBedBreaks", {
        count: String(tt.beds)
      });
      const kt = 1 === tt.beds ? rt("postMatch:potgBedBreakJoined") : rt("postMatch:potgBedBreaks", {
        count: String(tt.beds)
      });
      return rt("postMatch:potgKillsAndBeds", {
        kills: Bt,
        beds: kt
      })
    }
    var ft = Bt(39569),
      Kt = Bt(1338);
    let Zt = null;
    const Xt = new Set;

    function Qt() {
      const tt = ht(),
        rt = function() {
          const [tt, rt] = (0, kt.useState)(Zt);
          return (0, kt.useEffect)((() => {
            const tt = () => {
              rt(Zt)
            };
            return Xt.add(tt), tt(), () => {
              Xt.delete(tt)
            }
          }), []), tt
        }(),
        Bt = (0, ft.j)(),
        St = (0, nt.c)(),
        {
          isUiHidden: Nt
        } = (0, dt.j)(["isUiHidden"]);
      return null === tt || rt === tt.key || Bt || St || Nt ? null : tt
    }

    function wt() {
      const tt = Qt(),
        rt = function() {
          const {
            isTouchScreen: tt,
            menuStack: rt
          } = (0, dt.j)(["isTouchScreen", "menuStack"]);
          return !tt && (0, xt.f)(rt) && !(0, xt.j)(rt, St.j.SHOP) && !(0, xt.j)(rt, St.j.WORLD_CODE)
        }(),
        {
          crosshairGameView: Bt
        } = (0, dt.j)(["crosshairGameView"]);
      return null === tt || !rt || Bt ? null : (0, Kt.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Kt.jsx)(Ot, {
          offer: tt,
          close: () => {
            ! function(tt) {
              Zt = tt;
              for (const rt of Xt) rt()
            }(tt.key)
          }
        })
      })
    }

    function ht() {
      const tt = (0, Nt.n)("matchReplay");
      return null !== tt && (0, Ut.e)(tt.key) ? null : tt
    }

    function Ot(tt) {
      let {
        offer: rt,
        close: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)();
      return (0, Kt.jsxs)(gt.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== rt.play && (0, Kt.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Kt.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: kt("postMatch:playOfTheGame", {
              name: rt.play.name
            })
          }), (0, Kt.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Wt(rt.play, kt)
          })]
        }), (0, Kt.jsxs)(Lt.j, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var tt, Bt;
            (0, Ut.h)(rt.key, null !== (tt = null === (Bt = rt.play) || void 0 === Bt ? void 0 : Bt.playerEntityId) && void 0 !== tt ? tt : null).catch(Mt.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Kt.jsx)(Yt.b, {
            name: "play"
          }), " ", null !== rt.play ? kt("postMatch:watch") : kt("postMatch:watchMatch")]
        }), void 0 !== Bt && (0, Kt.jsx)(Lt.k, {
          className: "MatchReplayCardClose",
          onClick: Bt,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39569: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Wt,
      h: () => ft,
      j: () => Yt,
      m: () => dt,
      o: () => nt,
      s: () => it
    });
    var kt = Bt(69),
      St = Bt(1588),
      Nt = Bt(13);
    let gt = !1;
    const Lt = new St.d;

    function Yt() {
      const [tt, rt] = (0, kt.useState)(gt);
      return (0, kt.useEffect)((() => (rt(gt), Lt.add(rt))), []), tt
    }
    const Dt = 800;

    function dt(tt) {
      return Zt(tt + Dt)
    }
    const xt = 600;

    function nt(tt) {
      return Zt(tt + xt)
    }
    let Ut = 0,
      Mt = 0;

    function it(tt) {
      (0, kt.useEffect)((() => {
        if (tt) return Kt(Ut + 1, Mt), () => {
          Kt(Ut - 1, Mt)
        }
      }), [tt])
    }

    function Wt(tt) {
      (0, kt.useEffect)((() => {
        if (tt) return Nt.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Nt.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [tt])
    }

    function ft(tt) {
      (0, kt.useEffect)((() => {
        if (tt) return Kt(Ut, Mt + 1), () => {
          Kt(Ut, Mt - 1)
        }
      }), [tt])
    }

    function Kt(tt, rt) {
      Ut = tt, Mt = rt, Nt.e.set({
        isUiHiddenByPostMatch: tt > 0
      });
      const Bt = tt + rt > 0;
      Bt !== gt && (gt = Bt, Lt.forEach((tt => {
        tt(Bt)
      })))
    }

    function Zt(tt) {
      const [rt, Bt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        const rt = tt - performance.now();
        if (rt <= 0) return void Bt(tt);
        const kt = window.setTimeout((() => {
          Bt(tt)
        }), rt);
        return () => {
          window.clearTimeout(kt)
        }
      }), [tt]), rt === tt || performance.now() >= tt
    }
  },
  39567: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => Lt,
      f: () => gt
    });
    var kt = Bt(1781),
      St = Bt(10429);
    const Nt = "Failed to load recording";

    function gt(tt, rt, Bt) {
      var Nt;
      console.error(rt), kt.NotificationProvider.showAlertPopup({
        title: tt,
        subtitle: null !== (Nt = (0, St.i)(rt)) && void 0 !== Nt ? Nt : Bt,
        confirmText: "OK"
      })
    }

    function Lt(tt) {
      gt(Nt, tt, St.c.cantOpen.text)
    }
  },
  39561: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt
    });
    var kt = Bt(2625),
      St = Bt(6732);

    function Nt() {
      const tt = (0, St.j)(),
        rt = (0, kt.e)("replay", (tt => null !== tt));
      return tt || rt
    }
  },
  42503: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(13083),
      St = Bt(2625),
      Nt = Bt(1895);

    function gt(tt) {
      (0, St.c)("shotDamageToShow", tt);
      const rt = (0, kt.h)(tt);
      (0, Nt.e)("yourAttackHit", rt), (0, Nt.e)("localGunHitmarker", tt), (0, Nt.e)("damagedByOtherPlayer", rt)
    }
  },
  42455: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt
    });
    var kt = Bt(131),
      St = Bt(13),
      Nt = Bt(2625),
      gt = Bt(1745),
      Lt = Bt(1977);

    function Yt() {
      const tt = (0, Lt.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: rt,
          review: Bt
        } = (0, Nt.h)("connectedGame");
      return () => {
        Bt ? (0, Lt.navigateToHomePage)() : (0, gt.nb)((() => {
          (0, St.i)("inGameReplay"), tt((0, kt.c)(rt))
        }), "video_start")
      }
    }
  },
  13272: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt
    });
    var kt = Bt(13),
      St = Bt(2991),
      Nt = Bt(1781),
      gt = Bt(1825),
      Lt = Bt(6799);
    const Yt = async () => {
      if ((0, gt.j)()) {
        if (!0 !== await Nt.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== kt.e.get("gameState")) return
      }
      const tt = await (0, Lt.d)();
      "stay" !== tt && "inGame" === kt.e.get("gameState") && ("save" === tt && (0, Lt.i)(), (0, St.h)())
    }
  },
  65216: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => tB
    });
    var kt = Bt(69);
    const St = "bedwarsLobby";
    var Nt = Bt(4453),
      gt = Bt(65224),
      Lt = Bt(1313),
      Yt = Bt.n(Lt),
      Dt = Bt(471),
      dt = Bt(778),
      xt = Bt(455),
      nt = Bt(1316),
      Ut = Bt(13272),
      Mt = Bt(2625),
      it = Bt(1815),
      Wt = Bt(2532),
      ft = Bt(1902),
      Kt = Bt(1452),
      Zt = Bt(65239),
      Xt = Bt(65246),
      Qt = Bt(2755),
      wt = Bt(42459),
      ht = Bt(65254),
      Ot = Bt(39397),
      jt = Bt(1338);
    const Pt = "bedwarsOverlays:",
      ct = {
        void: `${Pt}diedVoid`,
        fall: `${Pt}diedFall`,
        mob: `${Pt}diedMob`,
        other: "respawnPage:youDied"
      };

    function bt(tt, rt) {
      return tt(ct["player" === rt ? "other" : rt])
    }

    function mt(tt, rt) {
      const [, Bt, kt, St, Nt] = rt;
      return "spectated" === Bt ? "" === St ? tt(`${Pt}matchOver`) : tt(`${Pt}teamWins`, {
        team: (0, Ot.m)(tt, St)
      }) : "win" === Bt ? tt(`${Pt}victory`) : 0 === kt || Nt.length <= 2 ? tt(`${Pt}defeat`) : tt(`${Pt}placeTitle`, {
        place: String(kt)
      })
    }

    function yt(tt) {
      var rt;
      const Bt = null === (rt = (0, ht.f)(tt, "hud").wire) || void 0 === rt ? void 0 : rt[0],
        {
          wire: kt,
          lobbyAt: St
        } = (0, ht.f)(tt, "roundEnd"),
        Nt = (0, wt.j)(St) > 0;
      return "ended" === Bt && "roundEnd" === kt[0] && "spectated" !== kt[1] && Nt ? kt : null
    }

    function Ft(tt) {
      let {
        result: rt
      } = tt;
      const {
        t: Bt
      } = (0, Kt.B)(), kt = rt[3];
      return (0, jt.jsxs)("div", {
        className: Yt()("BedwarsResultHeading", {
          Won: "win" === rt[1]
        }),
        children: [(0, jt.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: mt(Bt, rt)
        }), "" !== kt && (0, jt.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, Ot.n)(kt),
          children: Bt(`${Pt}teamWins`, {
            team: (0, Ot.m)(Bt, kt)
          })
        })]
      })
    }

    function pt(tt) {
      let {
        team: rt,
        gone: Bt = !1
      } = tt;
      return (0, jt.jsx)("span", {
        className: Yt()("BedwarsBedIcon", {
          Gone: Bt
        }),
        children: (0, jt.jsx)(Qt.e, {
          itemName: (0, Ot.i)(rt),
          amount: 0
        })
      })
    }

    function st(tt) {
      var rt;
      let {
        store: Bt,
        titleKey: kt
      } = tt;
      const {
        t: St
      } = (0, Kt.B)(), gt = (0, ht.f)(Bt, "leaderboard"), Lt = (0, ht.f)(Bt, "spectators"), dt = (0, Xt.r)(), [, xt = "", Mt = "", Wt = "", , Qt = []] = null !== (rt = (0, ht.f)(Bt, "hud").wire) && void 0 !== rt ? rt : [], wt = Qt.filter((tt => tt[3] > 0)), ct = (0, Ot.J)(wt, Wt);
      return (0, jt.jsx)(Zt.f, {
        titleId: "bedwarsBoardTitle",
        title: St(`${Pt}${kt}`),
        className: Yt()("BedwarsBoard", {
          BedwarsBoardCols3: Vt(Qt.length)
        }),
        leading: (0, jt.jsxs)(ft.R, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Ut.d)()
          },
          children: [(0, jt.jsx)(it.b, {
            name: "arrow-left"
          }), " ", St(`${Pt}leave`)]
        }),
        meta: (0, jt.jsxs)(jt.Fragment, {
          children: [xt && (0, jt.jsx)("span", {
            children: xt
          }), Mt && (0, jt.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Mt
          })]
        }),
        footer: (0, jt.jsxs)(jt.Fragment, {
          children: [(0, jt.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Lt.length > 0 && (0, jt.jsxs)(jt.Fragment, {
              children: [(0, jt.jsx)(it.b, {
                name: "eye"
              }), " ", St(`${Pt}watching`, {
                count: Lt.length
              }), " ", (0, jt.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Lt.map(dt).join(", ")
              })]
            })
          }), (0, jt.jsx)(ft.g, {
            onClick: () => {
              (0, Nt.p)(), nt.g.openPage(Dt.j.LOBBY_LEADERBOARD)
            },
            children: St(`${Pt}lobbyAndPlayers`)
          })]
        }),
        children: ct.map((tt => (0, jt.jsx)(Ct, {
          team: tt,
          mine: tt[0] === Wt,
          rows: gt.filter((rt => rt[2] === tt[0]))
        }, tt[0])))
      })
    }

    function Ct(tt) {
      let {
        team: [rt, Bt, kt, , St],
        mine: Nt,
        rows: gt
      } = tt;
      const {
        t: Lt
      } = (0, Kt.B)(), Dt = (0, Xt.r)(), dt = (0, Xt.j)(), xt = (0, Mt.h)("lobbyLeaderboardRows"), nt = (0, Mt.h)("players"), Ut = [{
        key: "name",
        header: (0, jt.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, jt.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, jt.jsx)(pt, {
              team: rt,
              gone: "gone" === Bt
            }), (0, Ot.m)(Lt, rt), Nt && (0, jt.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Lt(`${Pt}you`)]
            })]
          }), (0, jt.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Bt && (0, jt.jsxs)(jt.Fragment, {
              children: [(0, jt.jsx)(it.b, {
                name: "check"
              }), " ", Lt(`${Pt}bed`)]
            }), "gone" === Bt && !St && Lt(`${Pt}alive`, {
              players: String(kt)
            }), "gone" === Bt && St && Lt(`${Pt}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, jt.jsx)("abbr", {
          title: Lt(`${Pt}kills`),
          children: Lt(`${Pt}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, jt.jsx)("abbr", {
          title: Lt(`${Pt}finalKills`),
          children: Lt(`${Pt}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, jt.jsx)("abbr", {
          title: Lt(`${Pt}bedsBroken`),
          children: Lt(`${Pt}bedsShort`)
        })
      }];
      return (0, jt.jsx)(Zt.e, {
        card: !0,
        className: Yt()("BedwarsBoardCard", {
          Mine: Nt
        }),
        columns: Ut,
        teamStyle: (0, Ot.n)(rt),
        rows: gt,
        getRowKey: tt => tt[0],
        renderRow: tt => {
          let [rt, Bt, , kt, St, Nt, gt] = tt;
          return (0, jt.jsx)(Zt.d, {
            playerId: rt,
            name: Tt(nt.byId[rt], Dt(Bt)),
            mine: rt === dt,
            dead: "alive" !== gt,
            note: ut(xt[rt]),
            values: [kt, St, Nt]
          })
        }
      })
    }

    function Vt(tt) {
      return 3 === tt || 5 === tt || 6 === tt
    }

    function Tt(tt, rt) {
      var Bt;
      if ((null === tt || void 0 === tt ? void 0 : tt.name) !== rt) return rt;
      const kt = null === (Bt = tt.cosmetics) || void 0 === Bt ? void 0 : Bt.nameColour;
      return (0, jt.jsx)(Wt.c, {
        text: (0, dt.p)(tt.ranks, rt, kt === xt.c ? void 0 : kt)
      })
    }

    function ut(tt) {
      var rt, Bt;
      const kt = null === tt || void 0 === tt || null === (rt = tt.values) || void 0 === rt ? void 0 : rt.rank,
        St = null === tt || void 0 === tt || null === (Bt = tt.values) || void 0 === Bt ? void 0 : Bt.mmrDisplay;
      return void 0 === kt || void 0 === St ? null : (0, jt.jsxs)(jt.Fragment, {
        children: [(0, jt.jsx)(Wt.c, {
          text: kt
        }), " \xb7 ", (0, jt.jsx)(Wt.c, {
          text: St
        })]
      })
    }
    var Jt = Bt(65263);
    const At = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function qt(tt) {
      return `bedwars:${tt}`
    }
    class zt extends ht.c {
      constructor() {
        super(qt, {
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
      rn(tt, rt) {
        switch (tt) {
          case "bedwarsHud":
            return this.receiveHud(rt), !0;
          case St: {
            const tt = rt;
            return this.set("lobby", {
              wire: tt,
              startsAt: "lobby" === tt[0] ? (0, Jt.c)(tt[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const tt = rt;
            return this.set("roundEnd", {
              wire: tt,
              lobbyAt: "roundEnd" === tt[0] ? performance.now() + tt[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [tt, Bt] = rt;
            return this.set("leaderboard", tt), this.set("spectators", Bt), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(rt), !0;
          default:
            return !1
        }
      }
      receiveHud(tt) {
        var rt, Bt;
        const kt = this.get("hud"),
          St = (null === (rt = kt.wire) || void 0 === rt ? void 0 : rt[0]) === tt[0];
        if (kt.wire && !St && "lobby" === tt[0]) {
          for (const tt of At) this.set(tt, null);
          this.set("eliminations", [])
        }
        const Nt = new Map(St && kt.wire ? kt.wire[6].map(((tt, rt) => {
            let [Bt] = tt;
            return [Bt, kt.scheduleAt[rt]]
          })) : []),
          [gt, Lt] = tt[7],
          Yt = tt[8],
          Dt = St ? null === (Bt = kt.wire) || void 0 === Bt ? void 0 : Bt[8] : null,
          dt = null !== Yt && (null === Dt || void 0 === Dt ? void 0 : Dt[0]) === Yt[0] && Dt[1] === Yt[1];
        this.set("hud", {
          wire: tt,
          scheduleAt: tt[6].map((tt => {
            var rt;
            let [Bt, kt] = tt;
            return (0, Jt.c)(kt, null !== (rt = Nt.get(Bt)) && void 0 !== rt ? rt : 0)
          })),
          shrinkAt: "scheduled" === gt ? (0, Jt.c)(Lt, kt.shrinkAt) : 0,
          matchEventAt: null === Yt ? 0 : (0, Jt.c)(Yt[2], dt ? kt.matchEventAt : 0)
        })
      }
      receiveEvent(tt) {
        switch (tt[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(tt)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(tt));
            break;
          case "teamEliminated": {
            const rt = this.entry(tt);
            this.set("teamEliminated", rt), this.set("eliminations", [...this.get("eliminations"), rt]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(tt));
            break;
          case "alarm":
            this.set("alarm", this.entry(tt));
            break;
          case "death":
            this.set("death", this.entry(tt))
        }
      }
    }
    var lt = Bt(65271),
      ot = Bt(65275),
      et = Bt(65297);

    function Ht(tt) {
      let {
        store: rt,
        votes: Bt,
        mode: kt
      } = tt;
      const St = (0, ht.f)(rt, "lobby");
      if ("lobby" !== St.wire[0]) return null;
      const Nt = St.wire;
      return (0, jt.jsx)(lt.d, {
        status: (0, jt.jsx)(vt, {
          wire: Nt,
          startsAt: St.startsAt
        }),
        cards: Nt[7].length > 0 && (0, jt.jsx)(et.e, {
          maps: Nt[7],
          myVoteWeight: Nt[8],
          mapAdd: Nt[9],
          votes: Bt,
          imageDir: kt.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: tt => "" === tt ? null : tt
        })
      })
    }
    const vt = (0, kt.memo)((function(tt) {
      let {
        wire: rt,
        startsAt: Bt
      } = tt;
      const [, kt, , St, Nt, gt, Lt] = rt, {
        t: Yt
      } = (0, Kt.B)();
      return (0, jt.jsxs)(ot.h, {
        waiting: "waiting" === kt,
        startsAt: Bt,
        children: [gt.length > 0 && (0, jt.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, jt.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: gt.map((tt => {
              let [rt, Bt, kt] = tt;
              return (0, jt.jsx)(ot.c, {
                className: "BedwarsLobbyPad",
                label: Lt === rt ? (0, Ot.m)(Yt, rt) : void 0,
                title: (0, Ot.m)(Yt, rt),
                count: Bt,
                cap: kt,
                mine: Lt === rt,
                style: (0, Ot.n)(rt)
              }, rt)
            }))
          }), (0, jt.jsx)(ot.l, {
            onPad: "" !== Lt
          })]
        }), 0 === gt.length && (0, jt.jsx)(ot.e, {
          count: St,
          max: Nt
        })]
      })
    }));
    var It = Bt(1895),
      Gt = Bt(42356),
      Rt = Bt(13),
      Et = Bt(2734),
      tr = Bt(1540),
      rr = Bt(6755),
      Br = Bt(1357),
      kr = Bt(1117),
      Sr = Bt(65301),
      Nr = Bt(65279),
      gr = Bt(65307);

    function Lr(tt) {
      let {
        moments: rt
      } = tt;
      const {
        t: Bt
      } = (0, Kt.B)(), {
        isTouchScreen: kt
      } = (0, Rt.j)(["isTouchScreen"]), {
        bedLost: St,
        stamp: Nt
      } = rt;
      return (0, jt.jsxs)(jt.Fragment, {
        children: [null !== St && (0, jt.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, St), null !== Nt && (0, jt.jsx)(gr.b, {
          place: kt ? "BelowCrosshair" : "OverHotbar",
          children: (0, jt.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, jt.jsxs)(tr.d, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, jt.jsx)(it.b, {
                name: "skull"
              }), Bt(`${Ot.f}finalKill`)]
            }), (0, jt.jsx)("span", {
              className: "SmallTextBold",
              children: Nt.victimName
            })]
          }, Nt.id)
        })]
      })
    }

    function Yr(tt) {
      let {
        myTeam: rt
      } = tt;
      const {
        t: Bt
      } = (0, Kt.B)();
      return (0, jt.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, jt.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, jt.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, jt.jsx)(Qt.e, {
              itemName: (0, Ot.i)(rt),
              amount: 0
            })
          }), Bt(`${Ot.f}yourBedDestroyed`)]
        }), (0, jt.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Bt(`${Ot.f}noMoreRespawns`)
        })]
      })
    }

    function Dr(tt) {
      let {
        hud: rt,
        wire: Bt,
        moments: St,
        matchEvents: Nt,
        onToastsUnder: gt
      } = tt;
      const [Lt, Dt] = (0, kt.useState)(null), [dt, xt] = (0, kt.useState)(null), {
        top: nt
      } = (0, rr.L)(dt, Lt), {
        isTouchScreen: Ut
      } = (0, Rt.j)(["isTouchScreen"]), Mt = (0, kr.n)(Br.u) && Ut;
      (0, Sr.c)(dt, nt), (0, Nr.c)(dt, nt, gt);
      const [, , , it, , Wt, ft, Kt, Zt] = Bt, Xt = null !== St.toast && (0, jt.jsx)(ir, {
        toast: St.toast
      }, `toast-${St.toast.id}`), Qt = "scheduled" === Kt[0] && (0 === ft.length || rt.shrinkAt < rt.scheduleAt[0]);
      return (0, jt.jsxs)("div", {
        ref: Dt,
        className: "BedwarsTopHud",
        style: null === nt ? void 0 : {
          top: nt
        },
        children: [(0, jt.jsxs)("div", {
          ref: xt,
          className: "BedwarsTopStatus",
          children: [(0, jt.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, Ot.J)(Wt, it).map((tt => (0, jt.jsx)(dr, {
              team: tt,
              mine: tt[0] === it,
              flashing: St.flashes.has(tt[0])
            }, tt[0])))
          }), (0, jt.jsxs)("div", {
            className: Yt()("BedwarsPhaseRow", {
              Events: Nt
            }),
            children: [ft.length > 0 && !Qt && (0, jt.jsx)(xr, {
              phase: ft[0][0],
              endsAt: rt.scheduleAt[0]
            }), "collapsing" === Kt[0] && (0, jt.jsx)(Ur, {
              endsAt: 0
            }), Qt && (0, jt.jsx)(Ur, {
              endsAt: rt.shrinkAt
            }), null !== Zt && (0, jt.jsx)(nr, {
              matchEvent: Zt,
              endsAt: rt.matchEventAt
            })]
          }), Mt && (0, jt.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, jt.jsx)(ir, {
              toast: Mr,
              sizer: !0
            }), Xt]
          })]
        }), null !== St.bedLost && (0, jt.jsx)(Yr, {
          myTeam: it
        }, `bed-${St.bedLost}`), !Mt && Xt]
      })
    }

    function dr(tt) {
      let {
        team: rt,
        mine: Bt,
        flashing: kt
      } = tt;
      const {
        t: St
      } = (0, Kt.B)(), {
        isTouchScreen: Nt
      } = (0, Rt.j)(["isTouchScreen"]), [gt, Lt, Dt, dt, xt] = rt, nt = "gone" !== Lt;
      return (0, jt.jsxs)(tr.d, {
        level: 3,
        className: Yt()("BedwarsTeamChip", {
          Mine: Bt,
          Out: xt,
          NoBed: !nt && !xt,
          Flash: kt
        }),
        style: (0, Ot.n)(gt),
        children: [xt && (0, jt.jsx)(it.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !xt && nt && (0, jt.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, jt.jsx)(Qt.e, {
            itemName: (0, Ot.i)(gt),
            amount: 0
          })
        }), !xt && !nt && (0, jt.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Dt
        }), !xt && dt > 1 && (0, jt.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: dt
          }, ((tt, rt) => (0, jt.jsx)("i", {
            className: Yt()({
              On: rt < Dt
            })
          }, rt)))
        }), Bt && !Nt && (0, jt.jsx)("span", {
          className: "BedwarsYouTag",
          children: St(`${Ot.f}you`)
        })]
      })
    }

    function xr(tt) {
      let {
        phase: rt,
        endsAt: Bt
      } = tt;
      const {
        t: kt
      } = (0, Kt.B)(), St = (0, wt.j)(Bt), Nt = (0, Ot.D)(rt);
      return (0, jt.jsxs)(tr.d, {
        level: 3,
        surface: "hud",
        className: Yt()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === rt,
          Pulse: St <= 10
        }),
        children: [null !== Nt && (0, jt.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, jt.jsx)(Qt.e, {
            itemName: Nt,
            amount: 0
          })
        }), null === Nt && (0, jt.jsx)(it.b, {
          name: (0, Ot.A)(rt),
          className: "BedwarsPhaseIcon"
        }), (0, jt.jsx)("span", {
          children: (0, Ot.j)(kt, rt)
        }), (0, jt.jsx)("b", {
          children: (0, wt.e)(St)
        })]
      })
    }

    function nr(tt) {
      let {
        matchEvent: rt,
        endsAt: Bt
      } = tt;
      const {
        t: kt
      } = (0, Kt.B)(), St = (0, wt.j)(Bt), [Nt, gt, , Lt, Dt] = rt, dt = kt(`${Ot.f}matchEvent_${Nt}`), xt = "running" === gt;
      return (0, jt.jsxs)(tr.d, {
        level: 3,
        surface: "hud",
        className: Yt()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !xt && St <= 10
        }),
        style: {
          "--event": Dt
        },
        children: [(0, jt.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, jt.jsx)(Et.c, {
            icon: Lt,
            style: {
              color: Dt,
              fontSize: "1em"
            }
          })
        }), !xt && (0, jt.jsx)("span", {
          children: kt(`${Ot.f}matchEventIn`, {
            name: dt
          })
        }), xt && (0, jt.jsxs)(jt.Fragment, {
          children: [(0, jt.jsx)("span", {
            className: "BedwarsEventName",
            children: dt
          }), (0, jt.jsx)(it.b, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, jt.jsx)("span", {
            className: "BedwarsEventSafe",
            children: kt(`${Ot.f}bedsSafe`)
          })]
        }), (0, jt.jsx)("b", {
          children: (0, wt.e)(St)
        })]
      })
    }

    function Ur(tt) {
      let {
        endsAt: rt
      } = tt;
      const {
        t: Bt
      } = (0, Kt.B)(), kt = (0, wt.j)(rt);
      return (0, jt.jsxs)(tr.d, {
        level: 3,
        surface: "hud",
        className: Yt()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== rt && kt <= 10
        }),
        children: [(0, jt.jsx)(it.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, jt.jsx)("span", {
          children: Bt(0 === rt ? `${Ot.f}arenaCollapsing` : `${Ot.f}arenaCollapse`)
        }), 0 !== rt && (0, jt.jsx)("b", {
          children: (0, wt.e)(kt)
        })]
      })
    }
    const Mr = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, Ot.i)("Red"),
      title: "\xa0",
      sub: ""
    };

    function ir(tt) {
      let {
        toast: rt,
        sizer: Bt = !1
      } = tt;
      const {
        accent: kt,
        iconItem: St,
        icon: Nt = "arrow-up",
        title: gt,
        sub: Lt
      } = rt, Dt = "team" in kt ? kt.team : null;
      return (0, jt.jsxs)(tr.d, {
        level: 3,
        surface: "hud",
        className: Yt()("BedwarsToast SmallTextBold", "tone" in kt ? kt.tone : "Team", {
          BedwarsToastSizer: Bt
        }),
        style: null === Dt ? void 0 : (0, Ot.n)(Dt),
        "aria-hidden": Bt || void 0,
        children: [null !== St && (0, jt.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, jt.jsx)(Qt.e, {
            itemName: St,
            amount: 0
          })
        }), null === St && (0, jt.jsx)(it.b, {
          name: Nt,
          className: "BedwarsToastIcon"
        }), (0, jt.jsx)("span", {
          className: "BedwarsToastTitle",
          children: gt
        }), "" !== Lt && (0, jt.jsx)("span", {
          className: "BedwarsToastSub",
          children: Lt
        })]
      })
    }
    var Wr = Bt(1326),
      fr = Bt(4414),
      Kr = Bt(42447),
      Zr = Bt(65309);
    const Xr = "BedwarsWalletAboveBars";
    let Qr = 1;

    function wr() {
      const tt = (0, fr.n)("currencyAmounts");
      return tt ? (0, jt.jsx)(Kr.i, {
        placement: "statBars",
        children: (0, jt.jsx)(hr, {
          currencies: tt
        })
      }) : null
    }

    function hr(tt) {
      let {
        currencies: rt
      } = tt;
      const [Bt, St] = (0, kt.useState)(null), [Nt, gt] = (0, kt.useState)(null), Lt = function(tt, rt) {
        const [Bt, St] = (0, kt.useState)(!1);
        return (0, kt.useLayoutEffect)((() => {
          const Bt = null === tt || void 0 === tt ? void 0 : tt.closest(".BottomScreenStatBarList");
          if (!tt || !rt || !Bt) return;
          const kt = () => {
            const kt = Bt.getBoundingClientRect(),
              Nt = Bt.querySelector(".BottomScreenStatBarWrapper"),
              gt = kt.left + rt.getBoundingClientRect().width,
              Lt = Nt ? Nt.getBoundingClientRect().left - 8 : kt.right;
            St(Lt - gt < tt.scrollWidth)
          };
          kt();
          const Nt = new ResizeObserver(kt);
          Nt.observe(Bt), Nt.observe(tt), Nt.observe(rt);
          const gt = new MutationObserver(kt);
          return gt.observe(Bt, {
            childList: !0
          }), () => {
            Nt.disconnect(), gt.disconnect()
          }
        }), [tt, rt]), (0, kt.useEffect)((() => (document.body.classList.toggle(Xr, Bt), () => {
          document.body.classList.remove(Xr)
        })), [Bt]), Bt
      }(Bt, Nt), dt = function(tt) {
        const rt = (0, Mt.e)("inventory", Ot.u),
          Bt = (0, kt.useRef)(!1);
        null === rt ? Bt.current = !1 : !Bt.current && (0, Ot.x)(tt, rt) && (Bt.current = !0);
        const St = Bt.current ? rt : null;
        return (0, kt.useMemo)((() => (0, Ot.N)(tt, St)), [tt, St])
      }(rt), xt = function(tt) {
        var rt, Bt;
        const St = (0, Wr.j)((0, nt.m)(), Dt.j.SHOP),
          [Nt, gt] = (0, kt.useState)([]),
          Lt = (0, kt.useRef)({}),
          Yt = (0, kt.useRef)({}),
          dt = (0, kt.useRef)(0);
        (0, kt.useEffect)((() => {
          let rt = !1;
          for (const kt of Ot.e) {
            const Nt = tt[kt],
              gt = Lt.current[kt];
            var Bt;
            if (Lt.current[kt] = Nt, void 0 !== gt && Nt > gt && !St) Yt.current[kt] = (null !== (Bt = Yt.current[kt]) && void 0 !== Bt ? Bt : 0) + Nt - gt, rt = !0
          }
          rt && (window.clearTimeout(dt.current), dt.current = window.setTimeout((() => {
            const tt = performance.now(),
              rt = Ot.e.flatMap((rt => {
                var Bt;
                const kt = null !== (Bt = Yt.current[rt]) && void 0 !== Bt ? Bt : 0;
                return kt > 0 ? [{
                  id: Qr++,
                  currency: rt,
                  amount: kt,
                  until: tt + 1200
                }] : []
              }));
            Yt.current = {}, gt((Bt => [...Bt.filter((rt => {
              let {
                until: Bt
              } = rt;
              return Bt > tt
            })), ...rt]))
          }), 600))
        }), [tt, St]), (0, kt.useEffect)((() => () => {
          window.clearTimeout(dt.current)
        }), []);
        const xt = performance.now(),
          Ut = Nt.filter((tt => {
            let {
              until: rt
            } = tt;
            return rt > xt
          }));
        return (0, Zr.b)(null !== (rt = null === (Bt = Ut[0]) || void 0 === Bt ? void 0 : Bt.until) && void 0 !== rt ? rt : 0), Ut
      }((0, kt.useMemo)((() => (0, Ot.N)(rt, null)), [rt]));
      return (0, jt.jsxs)(jt.Fragment, {
        children: [(0, jt.jsx)("span", {
          ref: gt,
          className: "BedwarsWalletReach"
        }), (0, jt.jsx)("div", {
          ref: St,
          className: Yt()("BedwarsWallet", {
            AboveBars: Lt
          }),
          children: Ot.e.map((tt => {
            const rt = dt[tt];
            return (0, jt.jsxs)(tr.d, {
              level: 3,
              surface: "hud",
              className: Yt()("BedwarsWalletChip", {
                Zero: 0 === rt
              }),
              children: [(0, jt.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, jt.jsx)(Qt.e, {
                  itemName: tt,
                  amount: 0
                })
              }), (0, jt.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: rt
              }), xt.filter((rt => rt.currency === tt)).map((tt => (0, jt.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${tt.amount}`
              }, tt.id)))]
            }, tt)
          }))
        })]
      })
    }
    var Or = Bt(42503),
      jr = Bt(65315);
    const Pr = {
      shown: null,
      waiting: []
    };

    function cr(tt) {
      if (tt.length <= 4) return tt;
      const rt = tt.reduce(((tt, rt) => rt.at < tt.at ? rt : tt));
      return tt.filter((tt => tt !== rt))
    }
    let br = 1;

    function mr(tt, rt) {
      var Bt, St;
      const {
        t: Nt
      } = (0, Kt.B)(), gt = (0, Xt.r)(), Lt = (0, Xt.j)(), [Yt, Dt] = (0, kt.useState)(Pr), dt = (0, kt.useRef)(0), xt = (0, kt.useRef)(0);
      (0, kt.useEffect)((() => {
        if (rt) return () => {
          xt.current = performance.now()
        }
      }), [rt]);
      const [, nt] = (0, kt.useReducer)((tt => tt + 1), 0), [Ut, it] = (0, kt.useState)(new Map), [Wt, ft] = (0, kt.useState)(null), [Zt, Qt] = (0, kt.useState)(null), wt = (0, kt.useRef)(null);
      wt.current ??= yr(tt.get("hud"));
      const ht = tt => {
        const rt = performance.now();
        Dt((Bt => function(tt, rt) {
          return {
            ...tt,
            waiting: cr([...tt.waiting, rt])
          }
        }(Bt, {
          ...tt,
          id: br++,
          at: rt
        })))
      };
      (0, Or.c)((() => {
        const tt = performance.now(),
          rt = dt.current <= tt;
        dt.current = tt + 4e3, rt && nt()
      }));
      const jt = tt => {
          it((rt => new Map(rt).set(tt, performance.now() + 1600)))
        },
        ct = (0, kt.useRef)(null);
      (0, Mt.c)("localPlayerAliveSet", (rt => {
        var Bt;
        if (!rt) return void(ct.current ??= performance.now());
        const kt = tt.get("death"),
          St = ct.current;
        if (ct.current = null, null === St || !kt || !(0, jr.e)(kt.at, St)) return;
        const [, Lt, Yt, xt, nt, Ut, , , Mt] = kt.wire;
        if (Mt || "match" !== (null === (Bt = tt.get("hud").wire) || void 0 === Bt ? void 0 : Bt[0])) return;
        const it = "player" === Lt && "" !== Yt,
          Wt = {
            id: br++,
            at: performance.now(),
            accent: it ? {
              team: nt
            } : {
              tone: "Red"
            },
            iconItem: it && "" !== Ut ? Ut : null,
            icon: "skull",
            title: it ? Nt("respawnPage:killedBy", {
              name: gt(xt)
            }) : bt(Nt, Lt),
            sub: it ? Ut : "" === xt ? "" : Nt(`${Pt}lastHitBy`, {
              name: gt(xt)
            })
          };
        dt.current = 0, Dt((tt => function(tt, rt) {
          return {
            shown: {
              toast: rt,
              until: rt.at + 3e3
            },
            waiting: tt.waiting
          }
        }(tt, Wt)))
      })), (0, It.e)(qt("bedDestroyed"), (tt => {
        if (!tt) return;
        const [, rt, Bt, , kt, , St] = tt.wire;
        St ? ft({
          until: performance.now() + 2500,
          value: tt.seq
        }) : (jt(rt), "phase" !== Bt && ht({
          accent: {
            team: rt
          },
          iconItem: (0, Ot.i)(rt),
          title: Nt(`${Ot.f}bedDestroyed`, {
            team: (0, Ot.m)(Nt, rt)
          }),
          sub: "" === kt ? "" : Nt(`${Ot.f}byPlayer`, {
            name: gt(kt)
          })
        }))
      })), (0, It.e)(qt("teamEliminated"), (rt => {
        var Bt;
        const kt = null === (Bt = tt.get("hud").wire) || void 0 === Bt ? void 0 : Bt[3];
        if (!rt || rt.wire[1] === kt) return;
        const St = rt.wire[1];
        jt(St), ht({
          accent: {
            team: St
          },
          iconItem: (0, Ot.i)(St),
          title: Nt(`${Ot.f}teamEliminated`, {
            team: (0, Ot.m)(Nt, St)
          }),
          sub: ""
        })
      })), (0, It.e)(qt("finalKills"), (tt => {
        const rt = tt.at(-1);
        rt && rt.wire[1] === Lt && Qt({
          until: performance.now() + 1800,
          value: {
            id: rt.seq,
            victimName: gt(rt.wire[5])
          }
        })
      })), (0, It.e)(qt("upgrade"), (tt => {
        if (!tt) return;
        const [, rt, Bt, kt, St] = tt.wire;
        if (rt === Lt) return;
        const Yt = (0, Ot.q)(Nt, kt, St);
        ht({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === rt ? Nt(`${Ot.f}upgradeFree`, {
            upgrade: Yt
          }) : Nt(`${Ot.f}upgradeBought`, {
            name: gt(Bt),
            upgrade: Yt
          }),
          sub: ""
        })
      })), (0, It.e)(qt("hud"), (tt => {
        var rt;
        const Bt = yr(tt),
          kt = performance.now();
        if ("match" === (null === (rt = tt.wire) || void 0 === rt ? void 0 : rt[0]))
          for (const [gt, Lt] of null !== (St = wt.current) && void 0 !== St ? St : []) {
            var St;
            !Bt.has(gt) && Lt <= kt + 2e3 && ht({
              accent: {
                tone: "bedsGone" === gt ? "Red" : "Cyan"
              },
              iconItem: (0, Ot.D)(gt),
              title: (0, Ot.j)(Nt, gt),
              sub: Nt(`${Ot.f}phaseReached_${gt}`)
            })
          }
        wt.current = Bt
      }));
      const mt = performance.now(),
        yt = dt.current > mt,
        Ft = yt || rt,
        {
          shown: pt
        } = Yt,
        st = null !== pt && pt.until > mt;
      (0, kt.useEffect)((() => {
        const tt = performance.now();
        Dt((Bt => function(tt, rt, Bt) {
          const {
            shown: kt,
            waiting: St
          } = tt, Nt = null !== kt && kt.until > rt;
          if (Bt > rt) return Nt ? {
            shown: null,
            waiting: cr([kt.toast, ...St])
          } : tt;
          if (Nt) return tt;
          const gt = St.filter((tt => {
            let {
              at: kt
            } = tt;
            return rt - Math.max(kt, Bt) < 15e3
          }));
          if (0 === gt.length) return null === kt && 0 === St.length ? tt : Pr;
          const [Lt, ...Yt] = gt;
          return {
            shown: {
              toast: Lt,
              until: rt + (Yt.length > 0 ? 2e3 : 3e3)
            },
            waiting: Yt
          }
        }(Bt, tt, rt ? 1 / 0 : Math.max(dt.current, xt.current))))
      }), [Yt, st, yt, rt]);
      const Ct = new Map([...Ut].filter((tt => {
          let [, rt] = tt;
          return rt > mt
        }))),
        Vt = [st ? pt.until : 0, ...Ct.values(), null !== (Bt = null === Wt || void 0 === Wt ? void 0 : Wt.until) && void 0 !== Bt ? Bt : 0, null !== (St = null === Zt || void 0 === Zt ? void 0 : Zt.until) && void 0 !== St ? St : 0, yt && Yt.waiting.length > 0 ? dt.current : 0].filter((tt => tt > mt));
      return (0, Zr.b)(Vt.length > 0 ? Math.min(...Vt) : 0), {
        toast: st && !Ft ? pt.toast : null,
        flashes: Ct,
        bedLost: Wt && Wt.until > mt ? Wt.value : null,
        stamp: Zt && Zt.until > mt ? Zt.value : null
      }
    }

    function yr(tt) {
      var rt, Bt;
      return new Map((null !== (rt = null === (Bt = tt.wire) || void 0 === Bt ? void 0 : Bt[6]) && void 0 !== rt ? rt : []).map(((rt, Bt) => {
        let [kt] = rt;
        return [kt, tt.scheduleAt[Bt]]
      })))
    }

    function Fr(tt) {
      let {
        store: rt,
        mode: Bt
      } = tt;
      const St = (0, ht.f)(rt, "hud"),
        Nt = (0, Xt.n)(),
        [gt, Lt] = (0, kt.useState)(!1),
        Yt = mr(rt, gt),
        {
          t: Dt
        } = (0, Kt.B)();
      ! function(tt, rt) {
        (0, kt.useEffect)((() => (0, Gt.v)({
          mark: (Bt, kt) => function(tt, rt, Bt, kt) {
            const St = null === rt.victim.id ? (0, Ot.F)(rt.withItem) : null;
            if (null !== St) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: kt(`${Ot.f}bedRow`, {
                team: (0, Ot.m)(kt, St)
              })
            };
            const Nt = rt.killer.id !== rt.victim.id && tt.get("leaderboard").some((tt => {
              let [Bt] = tt;
              return Bt === rt.killer.id
            }));
            return tt.get("finalKills").some((tt => {
              let {
                at: kt,
                wire: St
              } = tt;
              return St[4] === rt.victim.id && (!Nt || St[1] === rt.killer.id) && Math.abs(kt - Bt) < 1e3
            })) ? {
              tag: kt(`${Ot.f}finalTag`),
              className: null,
              victimName: null
            } : null
          }(tt, Bt, kt, rt)
        })), [tt, rt]), (0, It.e)(qt("finalKills"), Gt.p)
      }(rt, Dt);
      const dt = St.wire;
      if (!dt || "match" !== dt[0] || Nt) return null;
      const xt = dt[4];
      return (0, jt.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, jt.jsx)(Dr, {
          hud: St,
          wire: dt,
          moments: Yt,
          matchEvents: Bt.matchEvents,
          onToastsUnder: Lt
        }), !xt && (0, jt.jsxs)(jt.Fragment, {
          children: [Bt.wallet && (0, jt.jsx)(wr, {}), (0, jt.jsx)(Lr, {
            moments: Yt
          })]
        })]
      })
    }
    var pr = Bt(65321),
      ar = Bt(39569),
      sr = Bt(65327);

    function Cr(tt) {
      var rt;
      let {
        store: Bt,
        state: kt,
        noTierLossKey: St
      } = tt;
      const {
        t: Nt
      } = (0, Kt.B)(), gt = (0, Xt.r)(), Lt = (0, jr.i)((0, ht.f)(Bt, "death"), kt.alive), Dt = (0, ht.f)(Bt, "hud").wire, dt = yt(Bt);
      (0, ar.h)(kt.showing);
      const [, xt = "other", nt = "", Ut = "", Mt = "", it = "", Wt = []] = null !== Lt && void 0 !== Lt ? Lt : [], ft = "player" === xt && "" !== nt, Zt = null === Dt || void 0 === Dt || null === (rt = Dt[5].find((tt => {
        let [rt] = tt;
        return rt === Dt[3]
      }))) || void 0 === rt ? void 0 : rt[1], wt = ft && (0, jt.jsxs)(jt.Fragment, {
        children: [it && (0, jt.jsxs)(jt.Fragment, {
          children: [(0, jt.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, jt.jsx)(Qt.e, {
              itemName: it,
              amount: 0
            })
          }), (0, jt.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: it
          }), (0, jt.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, jt.jsx)(pt, {
          team: Mt
        }), (0, jt.jsx)("span", {
          children: (0, Ot.m)(Nt, Mt)
        })]
      }), ct = !ft && "" !== Ut && Nt(`${Pt}lastHitBy`, {
        name: gt(Ut)
      });
      return (0, jt.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: ft ? (0, Ot.n)(Mt) : void 0,
        children: [dt && (0, jt.jsx)(tr.d, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, jt.jsx)(Ft, {
            result: dt
          })
        }), (0, jt.jsx)(sr.b, {
          killerId: ft ? nt : null,
          eyebrow: ft && Nt(`${Pt}killedBy`),
          title: ft ? gt(Ut) : bt(Nt, xt),
          detail: wt || ct,
          state: kt
        }), (0, jt.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Dt && Zt && (0, jt.jsxs)(tr.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: Yt()("BedwarsDeathChip SmallTextBold", "gone" === Zt ? "Bad" : "Good"),
            children: [(0, jt.jsx)(pt, {
              team: Dt[3],
              gone: "gone" === Zt
            }), Nt("gone" === Zt ? `${Pt}bedGoneLastLife` : `${Pt}bedSafe`)]
          }), Lt && Wt.map((tt => (0, jt.jsx)(Vr, {
            loss: tt
          }, tt[0]))), Lt && 0 === Wt.length && (0, jt.jsx)(tr.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Nt(`${Pt}${St}`)
          })]
        }), (0, jt.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: kt.status
        })]
      })
    }

    function Vr(tt) {
      let {
        loss: [rt, Bt, kt]
      } = tt;
      const {
        t: St
      } = (0, Kt.B)();
      return (0, jt.jsxs)(tr.d, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== kt && (0, jt.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, jt.jsx)(Qt.e, {
            itemName: `${kt} ${rt}`,
            amount: 0
          })
        }), St(`${Pt}tool_${rt}`), ": ", (0, jt.jsx)("s", {
          children: Bt
        }), "" !== kt && ` \u2192 ${kt}`]
      })
    }

    function Tr(tt) {
      var rt;
      let {
        store: Bt,
        actions: St,
        showing: Nt
      } = tt;
      const {
        t: gt
      } = (0, Kt.B)(), Lt = (0, ht.f)(Bt, "hud").wire, Yt = (0, ht.f)(Bt, "eliminations"), Dt = (0, ht.f)(Bt, "leaderboard"), dt = yt(Bt), xt = (0, Xt.j)(), [nt, Ut] = (0, kt.useState)(null);
      (0, kt.useLayoutEffect)((() => {
        const tt = null === nt || void 0 === nt ? void 0 : nt.parentElement;
        if (!nt || !tt) return;
        const rt = () => {
          tt.style.setProperty("--bwCardWidth", `${nt.offsetWidth+1}px`);
          const rt = [...tt.querySelectorAll(".RespawnActionLabel")].some((tt => tt.offsetHeight > 1.6 * parseFloat(getComputedStyle(tt).fontSize)));
          tt.classList.toggle("BedwarsEliminatedWrapped", rt)
        };
        rt();
        const Bt = new ResizeObserver(rt);
        Bt.observe(nt), Bt.observe(tt);
        const kt = tt.querySelector(".BedwarsEliminatedActions");
        return kt && Bt.observe(kt), () => {
          Bt.disconnect()
        }
      }), [nt]);
      const Mt = null !== Lt && (null !== dt || "match" === Lt[0] && Lt[4]) && "" !== Lt[3];
      if ((0, ar.h)(Nt && Mt), !Lt || !Mt) return (0, jt.jsx)(jt.Fragment, {
        children: St
      });
      const Wt = Lt[3],
        ft = null === (rt = Yt.find((tt => tt.wire[1] === Wt))) || void 0 === rt ? void 0 : rt.wire,
        Zt = Dt.find((tt => tt[0] === xt));
      return (0, jt.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, jt.jsxs)(tr.d, {
          level: 3,
          surface: "panel",
          ref: Ut,
          className: "BedwarsEliminatedCard",
          children: [dt && (0, jt.jsx)(Ft, {
            result: dt
          }), !dt && (0, jt.jsxs)(jt.Fragment, {
            children: [(0, jt.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, jt.jsx)(it.b, {
                name: "skull"
              }), gt(`${Pt}eliminated`)]
            }), (0, jt.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [ft && (0, jt.jsxs)(jt.Fragment, {
                children: ["#", ft[2], " ", (0, jt.jsx)("span", {
                  children: gt(`${Pt}ofTeams`, {
                    teams: String(ft[3])
                  })
                })]
              }), !ft && (0, jt.jsx)("span", {
                children: gt(`${Pt}teamPlaysOn`)
              })]
            })]
          }), Zt && (0, jt.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, jt.jsx)(Xt.i, {
              surface: "card",
              value: String(Zt[4]),
              label: gt(`${Pt}finalKills`)
            }), (0, jt.jsx)(Xt.i, {
              surface: "card",
              value: String(Zt[5]),
              label: gt(`${Pt}bedsBroken`)
            }), (0, jt.jsx)(Xt.i, {
              surface: "card",
              value: String(Zt[3]),
              label: gt(`${Pt}kills`)
            })]
          })]
        }), (0, jt.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: St
        })]
      })
    }
    var ur = Bt(2991),
      Jr = Bt(39555),
      Ar = Bt(6764),
      qr = Bt(42455),
      zr = Bt(39339),
      lr = Bt(7135),
      or = Bt(65334);

    function er(tt) {
      var rt;
      let {
        store: Bt
      } = tt;
      const St = (0, ht.f)(Bt, "roundEnd"),
        [Nt, , , gt = ""] = null !== (rt = (0, ht.f)(Bt, "hud").wire) && void 0 !== rt ? rt : [],
        Lt = (0, Mt.h)("localPlayerAlive"),
        Yt = (0, wt.j)(St.lobbyAt),
        Dt = (0, Xt.n)(),
        [dt, xt] = (0, kt.useState)(0),
        {
          isUiHidden: nt
        } = (0, Rt.j)(["isUiHidden"]),
        Ut = !1 === (0, Ar.l)(),
        it = "roundEnd" === St.wire[0] && "ended" === Nt && Lt && Yt > 0 && !Dt && dt !== St.lobbyAt && !nt && Ut;
      return (0, ar.s)(it), (0, jt.jsx)(zr.d, {
        showing: it,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === St.wire[0] && (0, jt.jsx)(Hr, {
          wire: St.wire,
          myTeam: gt,
          secondsLeft: Yt,
          close: () => {
            xt(St.lobbyAt)
          }
        })
      })
    }

    function Hr(tt) {
      let {
        wire: rt,
        myTeam: Bt,
        secondsLeft: St,
        close: Nt
      } = tt;
      const {
        t: gt
      } = (0, Kt.B)(), Lt = (0, qr.d)(), Dt = (0, Jr.f)(), [dt] = (0, kt.useState)((() => performance.now())), xt = (0, ar.m)(dt), [, nt, , Ut, Mt, Wt, Zt, Qt, wt, ht] = rt;
      return (0, jt.jsx)(lr.d, {
        close: Nt,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, jt.jsxs)("section", {
          className: Yt()("BedwarsResults", "win" === nt ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, jt.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, jt.jsx)(Xt.e, {
              children: mt(gt, rt)
            }), "spectated" !== nt && "" !== Ut && (0, jt.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, Ot.n)(Ut),
              children: gt(`${Pt}teamWins`, {
                team: (0, Ot.m)(gt, Ut)
              })
            })]
          }), (0, jt.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Wt && (0, jt.jsx)(vr, {
              mvp: Wt
            }), "spectated" !== nt && (0, jt.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, jt.jsx)(Xt.i, {
                surface: "hud",
                value: String(Qt),
                label: gt(`${Pt}finalKills`)
              }), (0, jt.jsx)(Xt.i, {
                surface: "hud",
                value: String(wt),
                label: gt(`${Pt}bedsBroken`)
              }), (0, jt.jsx)(Xt.i, {
                surface: "hud",
                value: String(Zt),
                label: gt(`${Pt}kills`)
              })]
            }), Mt.length > 0 && (0, jt.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Mt.map((tt => (0, jt.jsx)(Ir, {
                entry: tt,
                mine: tt[0] === Bt && "spectated" !== nt
              }, tt[0])))
            })]
          }), (0, jt.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, jt.jsxs)(ft.R, {
              onClick: ur.h,
              disabled: !xt,
              touchPressOn: "pointerup",
              children: [(0, jt.jsx)(it.b, {
                name: "door-open"
              }), " ", gt(`${Pt}leave`)]
            }), (0, jt.jsx)(ft.g, {
              onClick: Nt,
              disabled: !xt,
              touchPressOn: "pointerup",
              children: gt("sessionBasedGame:stayInLobby")
            }), (0, jt.jsxs)(ft.l, {
              className: "BedwarsResultsPlayAgain",
              onClick: Lt,
              disabled: !xt,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, jt.jsx)(or.e, {
                secondsLeft: St,
                totalSeconds: Math.round(ht / 1e3),
                done: !1
              }), gt("respawnPage:playAgain")]
            })]
          }), null !== Dt && (0, jt.jsx)(Jr.d, {
            offer: Dt
          })]
        })
      })
    }

    function vr(tt) {
      let {
        mvp: [rt, Bt, kt, , , St, Nt]
      } = tt;
      const {
        t: gt
      } = (0, Kt.B)(), Lt = (0, Xt.r)();
      return (0, jt.jsxs)(tr.d, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, Ot.n)(kt),
        children: [(0, jt.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, jt.jsx)(it.b, {
            name: "crown"
          })
        }), (0, jt.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, jt.jsx)(Xt.d, {
            playerId: rt
          })
        }), (0, jt.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: gt(`${Pt}mvp`)
        }), (0, jt.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Lt(Bt)
        }), (0, jt.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: gt(`${Pt}mvpStats`, {
            finalKills: String(St),
            beds: String(Nt)
          })
        })]
      })
    }

    function Ir(tt) {
      let {
        entry: [rt, Bt],
        mine: kt
      } = tt;
      const {
        t: St
      } = (0, Kt.B)();
      return (0, jt.jsxs)("li", {
        className: Yt()("BedwarsResultsPlace SmallTextBold", {
          Mine: kt
        }),
        style: (0, Ot.n)(rt),
        children: [(0, jt.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Bt]
        }), (0, jt.jsx)(pt, {
          team: rt
        }), (0, jt.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, Ot.m)(St, rt)
        })]
      })
    }

    function Gr(tt) {
      var rt, Bt;
      let {
        store: St,
        mode: gt
      } = tt;
      const Lt = "lobby" !== (null !== (rt = null === (Bt = (0, ht.f)(St, "hud").wire) || void 0 === Bt ? void 0 : Bt[0]) && void 0 !== rt ? rt : "lobby");
      return (0, pr.e)(Lt), (0, kt.useEffect)((() => {
        const tt = (0, Nt.Q)((tt => (0, jt.jsx)(Cr, {
            store: St,
            state: tt,
            noTierLossKey: gt.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          rt = (0, Nt.H)(((tt, rt) => (0, jt.jsx)(Tr, {
            store: St,
            actions: tt,
            showing: rt
          })));
        return () => {
          tt(), rt()
        }
      }), [St, gt.noTierLossKey]), (0, jt.jsx)(er, {
        store: St
      })
    }

    function Rr(tt) {
      return (0, jt.jsxs)(jt.Fragment, {
        children: [(0, jt.jsx)(Fr, {
          ...tt
        }), (0, jt.jsx)(Gr, {
          ...tt
        }), (0, jt.jsx)(Ht, {
          ...tt
        })]
      })
    }
    const Er = "BedwarsUi";
    class tB {
      constructor(tt) {
        this.mode = tt, this.store = new zt, this.votes = null, this.unregisterUi = null
      }
      open(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(Er);
        const Bt = (0, gt.c)(tt);
        this.votes = Bt, this.unregisterUi = (0, Nt.R)((0, kt.createElement)(kt.Fragment, null, (0, kt.createElement)(Rr, {
          store: this.store,
          votes: Bt,
          mode: this.mode
        }), rt), {
          content: (0, kt.createElement)(st, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var tt, rt;
        document.body.classList.remove(Er), null === (tt = this.unregisterUi) || void 0 === tt || tt.call(this), this.unregisterUi = null, null === (rt = this.votes) || void 0 === rt || rt.dispose(), this.votes = null
      }
      rn(tt, rt) {
        if (this.store.rn(tt, rt) && tt === St) {
          var Bt;
          const tt = this.store.get("lobby").wire;
          null === (Bt = this.votes) || void 0 === Bt || Bt.onCards("lobby" === tt[0] ? tt[7] : [])
        }
      }
    }
  },
  39397: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Ut,
      D: () => nt,
      F: () => Yt,
      J: () => dt,
      N: () => Kt,
      e: () => Nt,
      f: () => St,
      i: () => Lt,
      j: () => xt,
      m: () => Dt,
      n: () => gt,
      q: () => it,
      u: () => Wt,
      x: () => Zt
    });
    var kt = Bt(155);
    const St = "bedwarsHud:",
      Nt = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function gt(tt) {
      if ("" !== tt) return {
        "--team": (0, kt.J)(tt),
        "--teamText": (0, kt.K)(tt)
      }
    }

    function Lt(tt) {
      return `${(0,kt.H)(tt)} Bed`
    }

    function Yt(tt) {
      const rt = /^_?(\w+) Bed$/.exec(tt);
      return rt ? (0, kt.z)(rt[1]) : null
    }

    function Dt(tt, rt) {
      return tt(`${St}team_${rt}`)
    }

    function dt(tt, rt) {
      return [...tt.filter((tt => {
        let [Bt] = tt;
        return Bt === rt
      })), ...tt.filter((tt => {
        let [Bt] = tt;
        return Bt !== rt
      }))]
    }

    function xt(tt, rt) {
      return tt(`${St}phase_${rt}`)
    }

    function nt(tt) {
      switch (tt) {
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

    function Ut(tt) {
      return "slowerRespawns" === tt ? "hourglass" : "shield-halved"
    }
    const Mt = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function it(tt, rt, Bt) {
      return Mt.has(rt) ? tt(`${St}upgrade_${rt}`, {
        level: (0, kt.B)(Bt)
      }) : tt("alarm" === rt && Bt >= 2 ? `${St}upgrade_recallAlarm` : `${St}upgrade_${rt}`)
    }

    function Wt(tt) {
      return tt.chest ? null : Nt.map((rt => {
        let Bt = 0;
        for (const St of tt.player) {
          var kt;
          if ((null === St || void 0 === St ? void 0 : St.name) === rt) Bt += null !== (kt = St.amount) && void 0 !== kt ? kt : 1
        }
        return Bt
      })).join(",")
    }

    function ft(tt) {
      return tt.split(",").map(Number)
    }

    function Kt(tt, rt) {
      const Bt = null === rt ? void 0 : ft(rt);
      return Object.fromEntries(Nt.map(((rt, kt) => {
        var St;
        const Nt = tt[rt],
          gt = null !== (St = null === Nt || void 0 === Nt ? void 0 : Nt.amount) && void 0 !== St ? St : 0,
          Lt = null === Nt || void 0 === Nt ? void 0 : Nt.inventoryAmount;
        return [rt, Bt && void 0 !== Lt ? Math.max(0, gt + Bt[kt] - Lt) : gt]
      })))
    }

    function Zt(tt, rt) {
      const Bt = ft(rt);
      return Nt.every(((rt, kt) => {
        var St;
        return (null === (St = tt[rt]) || void 0 === St ? void 0 : St.inventoryAmount) === Bt[kt]
      }))
    }
  },
  65208: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt
    });
    var kt = Bt(155),
      St = Bt(42714);
    const Nt = ["Leaf Bed", "_Leaf Bed Head", ...kt.sc.flatMap((tt => [`${tt} Bed`, `_${tt} Bed Head`, `${tt} Strongbed`, `_${tt} Strongbed Head`]))];

    function gt() {
      let tt;
      return {
        onCreate(rt) {
          tt = rt
        },
        altVetoBlocks: Nt,
        onPlayerAttemptAltAction(rt, Bt, kt, Nt, gt, Lt) {
          var Yt, Dt;
          if ((0, St.c)(tt.getMetaInfo(gt).rootName) && (!tt.isEntityInteractable(Lt) && (function(tt) {
              return "CubeBlock" === tt || "SlabBlock" === tt || "StairsBlock" === tt
            }(Dt = null === (Yt = tt.gJ(rt)) || void 0 === Yt ? void 0 : Yt.typeObj.type) || "TwoDBlock" === Dt))) return "preventAction"
        }
      }
    }
  },
  42714: (tt, rt, Bt) => {
    function kt(tt) {
      return tt.includes("Leaf Bed")
    }

    function St(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !kt(tt)
    }

    function Nt(tt) {
      return tt.includes(" Strongbed")
    }

    function gt(tt) {
      return kt(tt) || St(tt) || Nt(tt)
    }
    Bt.d(rt, {
      c: () => gt,
      e: () => kt,
      i: () => Nt,
      m: () => St
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);