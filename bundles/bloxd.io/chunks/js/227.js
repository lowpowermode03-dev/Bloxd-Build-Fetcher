export const id = 227;
export const ids = [227];
export const modules = {
  39343: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Rk,
      h: () => Lk,
      j: () => Pk
    });
    var Qk = Gk(68),
      hk = Gk(439),
      ck = Gk(4249),
      xk = Gk(1500),
      Hk = Gk(1913),
      Jk = Gk(1807),
      dk = Gk(1424),
      Zk = Gk(19),
      jk = Gk(1307),
      Mk = Gk(39345),
      nk = Gk(10161),
      ek = Gk(39351);
    const Xk = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Uk(kk, mk) {
      const Gk = 0 === kk.kills ? null : mk(1 === kk.kills && kk.finalKill ? "postMatch:potgFinalKill" : Xk[Math.min(kk.kills, Xk.length - 1)]);
      if (0 === kk.beds) return null !== Gk && void 0 !== Gk ? Gk : "";
      if (null === Gk) return 1 === kk.beds ? mk("postMatch:potgBedBreak") : mk("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      const Qk = 1 === kk.beds ? mk("postMatch:potgBedBreakJoined") : mk("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      return mk("postMatch:potgKillsAndBeds", {
        kills: Gk,
        beds: Qk
      })
    }
    var gk = Gk(39353),
      lk = Gk(1322);
    let pk = null;
    const qk = new Set;

    function Ck() {
      const kk = Pk(),
        mk = function() {
          const [kk, mk] = (0, Qk.useState)(pk);
          return (0, Qk.useEffect)((() => {
            const kk = () => {
              mk(pk)
            };
            return qk.add(kk), kk(), () => {
              qk.delete(kk)
            }
          }), []), kk
        }(),
        Gk = (0, gk.i)(),
        hk = (0, Mk.b)(),
        {
          isUiHidden: ck
        } = (0, Zk.o)(["isUiHidden"]);
      return null === kk || mk === kk.key || Gk || hk || ck ? null : kk
    }

    function Rk() {
      const kk = Ck(),
        mk = function() {
          const {
            isTouchScreen: kk,
            menuStack: mk
          } = (0, Zk.o)(["isTouchScreen", "menuStack"]);
          return !kk && (0, jk.e)(mk) && !(0, jk.g)(mk, hk.p.SHOP) && !(0, jk.g)(mk, hk.p.WORLD_CODE)
        }(),
        {
          crosshairGameView: Gk
        } = (0, Zk.o)(["crosshairGameView"]);
      return null === kk || !mk || Gk ? null : (0, lk.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, lk.jsx)(Lk, {
          offer: kk,
          close: () => {
            ! function(kk) {
              pk = kk;
              for (const mk of qk) mk()
            }(kk.key)
          }
        })
      })
    }

    function Pk() {
      const kk = (0, ck.n)("matchReplay");
      return null !== kk && (0, nk.i)(kk.key) ? null : kk
    }

    function Lk(kk) {
      let {
        offer: mk,
        close: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return (0, lk.jsxs)(xk.c, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== mk.play && (0, lk.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, lk.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Qk("postMatch:playOfTheGame", {
              name: mk.play.name
            })
          }), (0, lk.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Uk(mk.play, Qk)
          })]
        }), (0, lk.jsxs)(Hk.f, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var kk, Gk;
            (0, nk.n)(mk.key, null !== (kk = null === (Gk = mk.play) || void 0 === Gk ? void 0 : Gk.playerEntityId) && void 0 !== kk ? kk : null).catch(ek.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, lk.jsx)(Jk.c, {
            name: "play"
          }), " ", null !== mk.play ? Qk("postMatch:watch") : Qk("postMatch:watchMatch")]
        }), void 0 !== Gk && (0, lk.jsx)(Hk.g, {
          className: "MatchReplayCardClose",
          onClick: Gk,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39353: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Uk,
      g: () => gk,
      i: () => Jk,
      m: () => Zk,
      n: () => Mk,
      r: () => Xk
    });
    var Qk = Gk(68),
      hk = Gk(1544),
      ck = Gk(19);
    let xk = !1;
    const Hk = new hk.e;

    function Jk() {
      const [kk, mk] = (0, Qk.useState)(xk);
      return (0, Qk.useEffect)((() => (mk(xk), Hk.add(mk))), []), kk
    }
    const dk = 800;

    function Zk(kk) {
      return pk(kk + dk)
    }
    const jk = 600;

    function Mk(kk) {
      return pk(kk + jk)
    }
    let nk = 0,
      ek = 0;

    function Xk(kk) {
      (0, Qk.useEffect)((() => {
        if (kk) return lk(nk + 1, ek), () => {
          lk(nk - 1, ek)
        }
      }), [kk])
    }

    function Uk(kk) {
      (0, Qk.useEffect)((() => {
        if (kk) return ck.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          ck.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [kk])
    }

    function gk(kk) {
      (0, Qk.useEffect)((() => {
        if (kk) return lk(nk, ek + 1), () => {
          lk(nk, ek - 1)
        }
      }), [kk])
    }

    function lk(kk, mk) {
      nk = kk, ek = mk, ck.b.set({
        isUiHiddenByPostMatch: kk > 0
      });
      const Gk = kk + mk > 0;
      Gk !== xk && (xk = Gk, Hk.forEach((kk => {
        kk(Gk)
      })))
    }

    function pk(kk) {
      const [mk, Gk] = (0, Qk.useState)(null);
      return (0, Qk.useEffect)((() => {
        const mk = kk - performance.now();
        if (mk <= 0) return void Gk(kk);
        const Qk = window.setTimeout((() => {
          Gk(kk)
        }), mk);
        return () => {
          window.clearTimeout(Qk)
        }
      }), [kk]), mk === kk || performance.now() >= kk
    }
  },
  39351: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      f: () => Hk,
      j: () => xk
    });
    var Qk = Gk(1757),
      hk = Gk(10170);
    const ck = "Failed to load recording";

    function xk(kk, mk, Gk) {
      var ck;
      console.error(mk), Qk.NotificationProvider.showAlertPopup({
        title: kk,
        subtitle: null !== (ck = (0, hk.n)(mk)) && void 0 !== ck ? ck : Gk,
        confirmText: "OK"
      })
    }

    function Hk(kk) {
      xk(ck, kk, hk.c.cantOpen.text)
    }
  },
  39345: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck
    });
    var Qk = Gk(2629),
      hk = Gk(6585);

    function ck() {
      const kk = (0, hk.i)(),
        mk = (0, Qk.j)("replay", (kk => null !== kk));
      return kk || mk
    }
  },
  42397: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk
    });
    var Qk = Gk(12781),
      hk = Gk(2629),
      ck = Gk(1905);

    function xk(kk) {
      (0, hk.e)("shotDamageToShow", kk);
      const mk = (0, Qk.i)(kk);
      (0, ck.h)("yourAttackHit", mk), (0, ck.h)("localGunHitmarker", kk), (0, ck.h)("damagedByOtherPlayer", mk)
    }
  },
  42354: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk
    });
    var Qk = Gk(128),
      hk = Gk(19),
      ck = Gk(2629),
      xk = Gk(1707),
      Hk = Gk(1976);

    function Jk() {
      const kk = (0, Hk.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: mk,
          review: Gk
        } = (0, ck.l)("connectedGame");
      return () => {
        Gk ? (0, Hk.navigateToHomePage)() : (0, xk.vb)((() => {
          (0, hk.l)("inGameReplay"), kk((0, Qk.b)(mk))
        }), "video_start")
      }
    }
  },
  12959: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk
    });
    var Qk = Gk(19),
      hk = Gk(2997),
      ck = Gk(1757),
      xk = Gk(1830),
      Hk = Gk(6642);
    const Jk = async () => {
      if ((0, xk.j)()) {
        if (!0 !== await ck.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== Qk.b.get("gameState")) return
      }
      const kk = await (0, Hk.c)();
      "stay" !== kk && "inGame" === Qk.b.get("gameState") && ("save" === kk && (0, Hk.h)(), (0, hk.d)())
    }
  },
  65372: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => mG
    });
    var Qk = Gk(68);
    const hk = "bedwarsLobby";
    var ck = Gk(4287),
      xk = Gk(65380),
      Hk = Gk(1291),
      Jk = Gk.n(Hk),
      dk = Gk(439),
      Zk = Gk(434),
      jk = Gk(722),
      Mk = Gk(1298),
      nk = Gk(12959),
      ek = Gk(2629),
      Xk = Gk(1807),
      Uk = Gk(2548),
      gk = Gk(1913),
      lk = Gk(1424),
      pk = Gk(65396),
      qk = Gk(65400),
      Ck = Gk(2748),
      Rk = Gk(42359),
      Pk = Gk(65408),
      Lk = Gk(39173),
      ik = Gk(1322);
    const Ik = "bedwarsOverlays:",
      Tk = {
        void: `${Ik}diedVoid`,
        fall: `${Ik}diedFall`,
        mob: `${Ik}diedMob`,
        other: "respawnPage:youDied"
      };

    function vk(kk, mk) {
      return kk(Tk["player" === mk ? "other" : mk])
    }

    function Sk(kk, mk) {
      const [, Gk, Qk, hk, ck] = mk;
      return "spectated" === Gk ? "" === hk ? kk(`${Ik}matchOver`) : kk(`${Ik}teamWins`, {
        team: (0, Lk.m)(kk, hk)
      }) : "win" === Gk ? kk(`${Ik}victory`) : 0 === Qk || ck.length <= 2 ? kk(`${Ik}defeat`) : kk(`${Ik}placeTitle`, {
        place: String(Qk)
      })
    }

    function uk(kk) {
      var mk;
      const Gk = null === (mk = (0, Pk.e)(kk, "hud").wire) || void 0 === mk ? void 0 : mk[0],
        {
          wire: Qk,
          lobbyAt: hk
        } = (0, Pk.e)(kk, "roundEnd"),
        ck = (0, Rk.g)(hk) > 0;
      return "ended" === Gk && "roundEnd" === Qk[0] && "spectated" !== Qk[1] && ck ? Qk : null
    }

    function Dk(kk) {
      let {
        result: mk
      } = kk;
      const {
        t: Gk
      } = (0, lk.F)(), Qk = mk[3];
      return (0, ik.jsxs)("div", {
        className: Jk()("BedwarsResultHeading", {
          Won: "win" === mk[1]
        }),
        children: [(0, ik.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Sk(Gk, mk)
        }), "" !== Qk && (0, ik.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, Lk.n)(Qk),
          children: Gk(`${Ik}teamWins`, {
            team: (0, Lk.m)(Gk, Qk)
          })
        })]
      })
    }

    function ak(kk) {
      let {
        team: mk,
        gone: Gk = !1
      } = kk;
      return (0, ik.jsx)("span", {
        className: Jk()("BedwarsBedIcon", {
          Gone: Gk
        }),
        children: (0, ik.jsx)(Ck.b, {
          itemName: (0, Lk.i)(mk),
          amount: 0
        })
      })
    }

    function wk(kk) {
      var mk;
      let {
        store: Gk,
        titleKey: Qk
      } = kk;
      const {
        t: hk
      } = (0, lk.F)(), xk = (0, Pk.e)(Gk, "leaderboard"), Hk = (0, Pk.e)(Gk, "spectators"), Zk = (0, qk.o)(), [, jk = "", ek = "", Uk = "", , Ck = []] = null !== (mk = (0, Pk.e)(Gk, "hud").wire) && void 0 !== mk ? mk : [], Rk = Ck.filter((kk => kk[3] > 0)), Tk = (0, Lk.C)(Rk, Uk);
      return (0, ik.jsx)(pk.g, {
        titleId: "bedwarsBoardTitle",
        title: hk(`${Ik}${Qk}`),
        className: Jk()("BedwarsBoard", {
          BedwarsBoardCols3: Yk(Ck.length)
        }),
        leading: (0, ik.jsxs)(gk.S, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, nk.e)()
          },
          children: [(0, ik.jsx)(Xk.c, {
            name: "arrow-left"
          }), " ", hk(`${Ik}leave`)]
        }),
        meta: (0, ik.jsxs)(ik.Fragment, {
          children: [jk && (0, ik.jsx)("span", {
            children: jk
          }), ek && (0, ik.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: ek
          })]
        }),
        footer: (0, ik.jsxs)(ik.Fragment, {
          children: [(0, ik.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Hk.length > 0 && (0, ik.jsxs)(ik.Fragment, {
              children: [(0, ik.jsx)(Xk.c, {
                name: "eye"
              }), " ", hk(`${Ik}watching`, {
                count: Hk.length
              }), " ", (0, ik.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Hk.map(Zk).join(", ")
              })]
            })
          }), (0, ik.jsx)(gk.d, {
            onClick: () => {
              (0, ck.p)(), Mk.f.openPage(dk.p.LOBBY_LEADERBOARD)
            },
            children: hk(`${Ik}lobbyAndPlayers`)
          })]
        }),
        children: Tk.map((kk => (0, ik.jsx)(Ek, {
          team: kk,
          mine: kk[0] === Uk,
          rows: xk.filter((mk => mk[2] === kk[0]))
        }, kk[0])))
      })
    }

    function Ek(kk) {
      let {
        team: [mk, Gk, Qk, , hk],
        mine: ck,
        rows: xk
      } = kk;
      const {
        t: Hk
      } = (0, lk.F)(), dk = (0, qk.o)(), Zk = (0, qk.l)(), jk = (0, ek.l)("lobbyLeaderboardRows"), Mk = (0, ek.l)("players"), nk = [{
        key: "name",
        header: (0, ik.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, ik.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, ik.jsx)(ak, {
              team: mk,
              gone: "gone" === Gk
            }), (0, Lk.m)(Hk, mk), ck && (0, ik.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Hk(`${Ik}you`)]
            })]
          }), (0, ik.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Gk && (0, ik.jsxs)(ik.Fragment, {
              children: [(0, ik.jsx)(Xk.c, {
                name: "check"
              }), " ", Hk(`${Ik}bed`)]
            }), "gone" === Gk && !hk && Hk(`${Ik}alive`, {
              players: String(Qk)
            }), "gone" === Gk && hk && Hk(`${Ik}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, ik.jsx)("abbr", {
          title: Hk(`${Ik}kills`),
          children: Hk(`${Ik}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, ik.jsx)("abbr", {
          title: Hk(`${Ik}finalKills`),
          children: Hk(`${Ik}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, ik.jsx)("abbr", {
          title: Hk(`${Ik}bedsBroken`),
          children: Hk(`${Ik}bedsShort`)
        })
      }];
      return (0, ik.jsx)(pk.e, {
        card: !0,
        className: Jk()("BedwarsBoardCard", {
          Mine: ck
        }),
        columns: nk,
        teamStyle: (0, Lk.n)(mk),
        rows: xk,
        getRowKey: kk => kk[0],
        renderRow: kk => {
          let [mk, Gk, , Qk, hk, ck, xk] = kk;
          return (0, ik.jsx)(pk.b, {
            playerId: mk,
            name: Ok(Mk.byId[mk], dk(Gk)),
            mine: mk === Zk,
            dead: "alive" !== xk,
            note: Kk(jk[mk]),
            values: [Qk, hk, ck]
          })
        }
      })
    }

    function Yk(kk) {
      return 3 === kk || 5 === kk || 6 === kk
    }

    function Ok(kk, mk) {
      var Gk;
      if ((null === kk || void 0 === kk ? void 0 : kk.name) !== mk) return mk;
      const Qk = null === (Gk = kk.cosmetics) || void 0 === Gk ? void 0 : Gk.nameColour;
      return (0, ik.jsx)(Uk.d, {
        text: (0, Zk.k)(kk.ranks, mk, Qk === jk.c ? void 0 : Qk)
      })
    }

    function Kk(kk) {
      var mk, Gk;
      const Qk = null === kk || void 0 === kk || null === (mk = kk.values) || void 0 === mk ? void 0 : mk.rank,
        hk = null === kk || void 0 === kk || null === (Gk = kk.values) || void 0 === Gk ? void 0 : Gk.mmrDisplay;
      return void 0 === Qk || void 0 === hk ? null : (0, ik.jsxs)(ik.Fragment, {
        children: [(0, ik.jsx)(Uk.d, {
          text: Qk
        }), " \xb7 ", (0, ik.jsx)(Uk.d, {
          text: hk
        })]
      })
    }
    var bk = Gk(65416);
    const tk = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Bk(kk) {
      return `bedwars:${kk}`
    }
    class Nk extends Pk.b {
      constructor() {
        super(Bk, {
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
      fj(kk, mk) {
        switch (kk) {
          case "bedwarsHud":
            return this.receiveHud(mk), !0;
          case hk: {
            const kk = mk;
            return this.set("lobby", {
              wire: kk,
              startsAt: "lobby" === kk[0] ? (0, bk.d)(kk[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const kk = mk;
            return this.set("roundEnd", {
              wire: kk,
              lobbyAt: "roundEnd" === kk[0] ? performance.now() + kk[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [kk, Gk] = mk;
            return this.set("leaderboard", kk), this.set("spectators", Gk), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(mk), !0;
          default:
            return !1
        }
      }
      receiveHud(kk) {
        var mk, Gk;
        const Qk = this.get("hud"),
          hk = (null === (mk = Qk.wire) || void 0 === mk ? void 0 : mk[0]) === kk[0];
        if (Qk.wire && !hk && "lobby" === kk[0]) {
          for (const kk of tk) this.set(kk, null);
          this.set("eliminations", [])
        }
        const ck = new Map(hk && Qk.wire ? Qk.wire[6].map(((kk, mk) => {
            let [Gk] = kk;
            return [Gk, Qk.scheduleAt[mk]]
          })) : []),
          [xk, Hk] = kk[7],
          Jk = kk[8],
          dk = hk ? null === (Gk = Qk.wire) || void 0 === Gk ? void 0 : Gk[8] : null,
          Zk = null !== Jk && (null === dk || void 0 === dk ? void 0 : dk[0]) === Jk[0] && dk[1] === Jk[1];
        this.set("hud", {
          wire: kk,
          scheduleAt: kk[6].map((kk => {
            var mk;
            let [Gk, Qk] = kk;
            return (0, bk.d)(Qk, null !== (mk = ck.get(Gk)) && void 0 !== mk ? mk : 0)
          })),
          shrinkAt: "scheduled" === xk ? (0, bk.d)(Hk, Qk.shrinkAt) : 0,
          matchEventAt: null === Jk ? 0 : (0, bk.d)(Jk[2], Zk ? Qk.matchEventAt : 0)
        })
      }
      receiveEvent(kk) {
        switch (kk[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(kk)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(kk));
            break;
          case "teamEliminated": {
            const mk = this.entry(kk);
            this.set("teamEliminated", mk), this.set("eliminations", [...this.get("eliminations"), mk]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(kk));
            break;
          case "alarm":
            this.set("alarm", this.entry(kk));
            break;
          case "death":
            this.set("death", this.entry(kk))
        }
      }
    }
    var Wk = Gk(65419),
      Vk = Gk(65425),
      zk = Gk(65449);

    function Ak(kk) {
      let {
        store: mk,
        votes: Gk,
        mode: Qk
      } = kk;
      const hk = (0, Pk.e)(mk, "lobby");
      if ("lobby" !== hk.wire[0]) return null;
      const ck = hk.wire;
      return (0, ik.jsx)(Wk.e, {
        status: (0, ik.jsx)(yk, {
          wire: ck,
          startsAt: hk.startsAt
        }),
        cards: ck[7].length > 0 && (0, ik.jsx)(zk.e, {
          maps: ck[7],
          myVoteWeight: ck[8],
          mapAdd: ck[9],
          votes: Gk,
          imageDir: Qk.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: kk => "" === kk ? null : kk
        })
      })
    }
    const yk = (0, Qk.memo)((function(kk) {
      let {
        wire: mk,
        startsAt: Gk
      } = kk;
      const [, Qk, , hk, ck, xk, Hk] = mk, {
        t: Jk
      } = (0, lk.F)();
      return (0, ik.jsxs)(Vk.f, {
        waiting: "waiting" === Qk,
        startsAt: Gk,
        children: [xk.length > 0 && (0, ik.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, ik.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: xk.map((kk => {
              let [mk, Gk, Qk] = kk;
              return (0, ik.jsx)(Vk.b, {
                className: "BedwarsLobbyPad",
                label: Hk === mk ? (0, Lk.m)(Jk, mk) : void 0,
                title: (0, Lk.m)(Jk, mk),
                count: Gk,
                cap: Qk,
                mine: Hk === mk,
                style: (0, Lk.n)(mk)
              }, mk)
            }))
          }), (0, ik.jsx)(Vk.i, {
            onPad: "" !== Hk
          })]
        }), 0 === xk.length && (0, ik.jsx)(Vk.e, {
          count: hk,
          max: ck
        })]
      })
    }));
    var Fk = Gk(1905),
      fk = Gk(42141),
      rk = Gk(19),
      sk = Gk(2732),
      km = Gk(1500),
      mm = Gk(13034),
      Gm = Gk(1347),
      Qm = Gk(1111),
      hm = Gk(65455),
      cm = Gk(65431),
      xm = Gk(65459);

    function Hm(kk) {
      let {
        moments: mk
      } = kk;
      const {
        t: Gk
      } = (0, lk.F)(), {
        isTouchScreen: Qk
      } = (0, rk.o)(["isTouchScreen"]), {
        bedLost: hk,
        stamp: ck
      } = mk;
      return (0, ik.jsxs)(ik.Fragment, {
        children: [null !== hk && (0, ik.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, hk), null !== ck && (0, ik.jsx)(xm.b, {
          place: Qk ? "BelowCrosshair" : "OverHotbar",
          children: (0, ik.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, ik.jsxs)(km.c, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, ik.jsx)(Xk.c, {
                name: "skull"
              }), Gk(`${Lk.e}finalKill`)]
            }), (0, ik.jsx)("span", {
              className: "SmallTextBold",
              children: ck.victimName
            })]
          }, ck.id)
        })]
      })
    }

    function Jm(kk) {
      let {
        myTeam: mk
      } = kk;
      const {
        t: Gk
      } = (0, lk.F)();
      return (0, ik.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, ik.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, ik.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, ik.jsx)(Ck.b, {
              itemName: (0, Lk.i)(mk),
              amount: 0
            })
          }), Gk(`${Lk.e}yourBedDestroyed`)]
        }), (0, ik.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Gk(`${Lk.e}noMoreRespawns`)
        })]
      })
    }

    function dm(kk) {
      let {
        hud: mk,
        wire: Gk,
        moments: hk,
        matchEvents: ck,
        onToastsUnder: xk
      } = kk;
      const [Hk, dk] = (0, Qk.useState)(null), [Zk, jk] = (0, Qk.useState)(null), {
        top: Mk
      } = (0, mm.O)(Zk, Hk), {
        isTouchScreen: nk
      } = (0, rk.o)(["isTouchScreen"]), ek = (0, Qm.i)(Gm.q) && nk;
      (0, hm.b)(Zk, Mk), (0, cm.b)(Zk, Mk, xk);
      const [, , , Xk, , Uk, gk, lk, pk] = Gk, qk = null !== hk.toast && (0, ik.jsx)(Xm, {
        toast: hk.toast
      }, `toast-${hk.toast.id}`), Ck = "scheduled" === lk[0] && (0 === gk.length || mk.shrinkAt < mk.scheduleAt[0]);
      return (0, ik.jsxs)("div", {
        ref: dk,
        className: "BedwarsTopHud",
        style: null === Mk ? void 0 : {
          top: Mk
        },
        children: [(0, ik.jsxs)("div", {
          ref: jk,
          className: "BedwarsTopStatus",
          children: [(0, ik.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, Lk.C)(Uk, Xk).map((kk => (0, ik.jsx)(Zm, {
              team: kk,
              mine: kk[0] === Xk,
              flashing: hk.flashes.has(kk[0])
            }, kk[0])))
          }), (0, ik.jsxs)("div", {
            className: Jk()("BedwarsPhaseRow", {
              Events: ck
            }),
            children: [gk.length > 0 && !Ck && (0, ik.jsx)(jm, {
              phase: gk[0][0],
              endsAt: mk.scheduleAt[0]
            }), "collapsing" === lk[0] && (0, ik.jsx)(nm, {
              endsAt: 0
            }), Ck && (0, ik.jsx)(nm, {
              endsAt: mk.shrinkAt
            }), null !== pk && (0, ik.jsx)(Mm, {
              matchEvent: pk,
              endsAt: mk.matchEventAt
            })]
          }), ek && (0, ik.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, ik.jsx)(Xm, {
              toast: em,
              sizer: !0
            }), qk]
          })]
        }), null !== hk.bedLost && (0, ik.jsx)(Jm, {
          myTeam: Xk
        }, `bed-${hk.bedLost}`), !ek && qk]
      })
    }

    function Zm(kk) {
      let {
        team: mk,
        mine: Gk,
        flashing: Qk
      } = kk;
      const {
        t: hk
      } = (0, lk.F)(), {
        isTouchScreen: ck
      } = (0, rk.o)(["isTouchScreen"]), [xk, Hk, dk, Zk, jk] = mk, Mk = "gone" !== Hk;
      return (0, ik.jsxs)(km.c, {
        level: 3,
        className: Jk()("BedwarsTeamChip", {
          Mine: Gk,
          Out: jk,
          NoBed: !Mk && !jk,
          Flash: Qk
        }),
        style: (0, Lk.n)(xk),
        children: [jk && (0, ik.jsx)(Xk.c, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !jk && Mk && (0, ik.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, ik.jsx)(Ck.b, {
            itemName: (0, Lk.i)(xk),
            amount: 0
          })
        }), !jk && !Mk && (0, ik.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: dk
        }), !jk && Zk > 1 && (0, ik.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Zk
          }, ((kk, mk) => (0, ik.jsx)("i", {
            className: Jk()({
              On: mk < dk
            })
          }, mk)))
        }), Gk && !ck && (0, ik.jsx)("span", {
          className: "BedwarsYouTag",
          children: hk(`${Lk.e}you`)
        })]
      })
    }

    function jm(kk) {
      let {
        phase: mk,
        endsAt: Gk
      } = kk;
      const {
        t: Qk
      } = (0, lk.F)(), hk = (0, Rk.g)(Gk), ck = (0, Lk.z)(mk);
      return (0, ik.jsxs)(km.c, {
        level: 3,
        surface: "hud",
        className: Jk()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === mk,
          Pulse: hk <= 10
        }),
        children: [null !== ck && (0, ik.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, ik.jsx)(Ck.b, {
            itemName: ck,
            amount: 0
          })
        }), null === ck && (0, ik.jsx)(Xk.c, {
          name: (0, Lk.v)(mk),
          className: "BedwarsPhaseIcon"
        }), (0, ik.jsx)("span", {
          children: (0, Lk.j)(Qk, mk)
        }), (0, ik.jsx)("b", {
          children: (0, Rk.c)(hk)
        })]
      })
    }

    function Mm(kk) {
      let {
        matchEvent: mk,
        endsAt: Gk
      } = kk;
      const {
        t: Qk
      } = (0, lk.F)(), hk = (0, Rk.g)(Gk), [ck, xk, , Hk, dk] = mk, Zk = Qk(`${Lk.e}matchEvent_${ck}`), jk = "running" === xk;
      return (0, ik.jsxs)(km.c, {
        level: 3,
        surface: "hud",
        className: Jk()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !jk && hk <= 10
        }),
        style: {
          "--event": dk
        },
        children: [(0, ik.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, ik.jsx)(sk.e, {
            icon: Hk,
            style: {
              color: dk,
              fontSize: "1em"
            }
          })
        }), !jk && (0, ik.jsx)("span", {
          children: Qk(`${Lk.e}matchEventIn`, {
            name: Zk
          })
        }), jk && (0, ik.jsxs)(ik.Fragment, {
          children: [(0, ik.jsx)("span", {
            className: "BedwarsEventName",
            children: Zk
          }), (0, ik.jsx)(Xk.c, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, ik.jsx)("span", {
            className: "BedwarsEventSafe",
            children: Qk(`${Lk.e}bedsSafe`)
          })]
        }), (0, ik.jsx)("b", {
          children: (0, Rk.c)(hk)
        })]
      })
    }

    function nm(kk) {
      let {
        endsAt: mk
      } = kk;
      const {
        t: Gk
      } = (0, lk.F)(), Qk = (0, Rk.g)(mk);
      return (0, ik.jsxs)(km.c, {
        level: 3,
        surface: "hud",
        className: Jk()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== mk && Qk <= 10
        }),
        children: [(0, ik.jsx)(Xk.c, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, ik.jsx)("span", {
          children: Gk(0 === mk ? `${Lk.e}arenaCollapsing` : `${Lk.e}arenaCollapse`)
        }), 0 !== mk && (0, ik.jsx)("b", {
          children: (0, Rk.c)(Qk)
        })]
      })
    }
    const em = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, Lk.i)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Xm(kk) {
      let {
        toast: mk,
        sizer: Gk = !1
      } = kk;
      const {
        accent: Qk,
        iconItem: hk,
        icon: ck = "arrow-up",
        title: xk,
        sub: Hk
      } = mk, dk = "team" in Qk ? Qk.team : null;
      return (0, ik.jsxs)(km.c, {
        level: 3,
        surface: "hud",
        className: Jk()("BedwarsToast SmallTextBold", "tone" in Qk ? Qk.tone : "Team", {
          BedwarsToastSizer: Gk
        }),
        style: null === dk ? void 0 : (0, Lk.n)(dk),
        "aria-hidden": Gk || void 0,
        children: [null !== hk && (0, ik.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, ik.jsx)(Ck.b, {
            itemName: hk,
            amount: 0
          })
        }), null === hk && (0, ik.jsx)(Xk.c, {
          name: ck,
          className: "BedwarsToastIcon"
        }), (0, ik.jsx)("span", {
          className: "BedwarsToastTitle",
          children: xk
        }), "" !== Hk && (0, ik.jsx)("span", {
          className: "BedwarsToastSub",
          children: Hk
        })]
      })
    }
    var Um = Gk(1307),
      gm = Gk(4249),
      lm = Gk(42350),
      pm = Gk(65466);
    const qm = "BedwarsWalletAboveBars";
    let Cm = 1;

    function om() {
      const kk = (0, gm.n)("currencyAmounts");
      return kk ? (0, ik.jsx)(lm.g, {
        placement: "statBars",
        children: (0, ik.jsx)(Rm, {
          currencies: kk
        })
      }) : null
    }

    function Rm(kk) {
      let {
        currencies: mk
      } = kk;
      const [Gk, hk] = (0, Qk.useState)(null), [ck, xk] = (0, Qk.useState)(null), Hk = function(kk, mk) {
        const [Gk, hk] = (0, Qk.useState)(!1);
        return (0, Qk.useLayoutEffect)((() => {
          const Gk = null === kk || void 0 === kk ? void 0 : kk.closest(".BottomScreenStatBarList");
          if (!kk || !mk || !Gk) return;
          const Qk = () => {
            const Qk = Gk.getBoundingClientRect(),
              ck = Gk.querySelector(".BottomScreenStatBarWrapper"),
              xk = Qk.left + mk.getBoundingClientRect().width,
              Hk = ck ? ck.getBoundingClientRect().left - 8 : Qk.right;
            hk(Hk - xk < kk.scrollWidth)
          };
          Qk();
          const ck = new ResizeObserver(Qk);
          ck.observe(Gk), ck.observe(kk), ck.observe(mk);
          const xk = new MutationObserver(Qk);
          return xk.observe(Gk, {
            childList: !0
          }), () => {
            ck.disconnect(), xk.disconnect()
          }
        }), [kk, mk]), (0, Qk.useEffect)((() => (document.body.classList.toggle(qm, Gk), () => {
          document.body.classList.remove(qm)
        })), [Gk]), Gk
      }(Gk, ck), Zk = function(kk) {
        const mk = (0, ek.j)("inventory", Lk.p),
          Gk = (0, Qk.useRef)(!1);
        null === mk ? Gk.current = !1 : !Gk.current && (0, Lk.r)(kk, mk) && (Gk.current = !0);
        const hk = Gk.current ? mk : null;
        return (0, Qk.useMemo)((() => (0, Lk.E)(kk, hk)), [kk, hk])
      }(mk), jk = function(kk) {
        var mk, Gk;
        const hk = (0, Um.g)((0, Mk.j)(), dk.p.SHOP),
          [ck, xk] = (0, Qk.useState)([]),
          Hk = (0, Qk.useRef)({}),
          Jk = (0, Qk.useRef)({}),
          Zk = (0, Qk.useRef)(0);
        (0, Qk.useEffect)((() => {
          let mk = !1;
          for (const Qk of Lk.d) {
            const ck = kk[Qk],
              xk = Hk.current[Qk];
            var Gk;
            if (Hk.current[Qk] = ck, void 0 !== xk && ck > xk && !hk) Jk.current[Qk] = (null !== (Gk = Jk.current[Qk]) && void 0 !== Gk ? Gk : 0) + ck - xk, mk = !0
          }
          mk && (window.clearTimeout(Zk.current), Zk.current = window.setTimeout((() => {
            const kk = performance.now(),
              mk = Lk.d.flatMap((mk => {
                var Gk;
                const Qk = null !== (Gk = Jk.current[mk]) && void 0 !== Gk ? Gk : 0;
                return Qk > 0 ? [{
                  id: Cm++,
                  currency: mk,
                  amount: Qk,
                  until: kk + 1200
                }] : []
              }));
            Jk.current = {}, xk((Gk => [...Gk.filter((mk => {
              let {
                until: Gk
              } = mk;
              return Gk > kk
            })), ...mk]))
          }), 600))
        }), [kk, hk]), (0, Qk.useEffect)((() => () => {
          window.clearTimeout(Zk.current)
        }), []);
        const jk = performance.now(),
          nk = ck.filter((kk => {
            let {
              until: mk
            } = kk;
            return mk > jk
          }));
        return (0, pm.c)(null !== (mk = null === (Gk = nk[0]) || void 0 === Gk ? void 0 : Gk.until) && void 0 !== mk ? mk : 0), nk
      }((0, Qk.useMemo)((() => (0, Lk.E)(mk, null)), [mk]));
      return (0, ik.jsxs)(ik.Fragment, {
        children: [(0, ik.jsx)("span", {
          ref: xk,
          className: "BedwarsWalletReach"
        }), (0, ik.jsx)("div", {
          ref: hk,
          className: Jk()("BedwarsWallet", {
            AboveBars: Hk
          }),
          children: Lk.d.map((kk => {
            const mk = Zk[kk];
            return (0, ik.jsxs)(km.c, {
              level: 3,
              surface: "hud",
              className: Jk()("BedwarsWalletChip", {
                Zero: 0 === mk
              }),
              children: [(0, ik.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, ik.jsx)(Ck.b, {
                  itemName: kk,
                  amount: 0
                })
              }), (0, ik.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: mk
              }), jk.filter((mk => mk.currency === kk)).map((kk => (0, ik.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${kk.amount}`
              }, kk.id)))]
            }, kk)
          }))
        })]
      })
    }
    var Pm = Gk(42397),
      Lm = Gk(65473);
    const im = {
      shown: null,
      waiting: []
    };

    function Im(kk) {
      if (kk.length <= 4) return kk;
      const mk = kk.reduce(((kk, mk) => mk.at < kk.at ? mk : kk));
      return kk.filter((kk => kk !== mk))
    }
    let Tm = 1;

    function Sm(kk, mk) {
      var Gk, hk;
      const {
        t: ck
      } = (0, lk.F)(), xk = (0, qk.o)(), Hk = (0, qk.l)(), [Jk, dk] = (0, Qk.useState)(im), Zk = (0, Qk.useRef)(0), jk = (0, Qk.useRef)(0);
      (0, Qk.useEffect)((() => {
        if (mk) return () => {
          jk.current = performance.now()
        }
      }), [mk]);
      const [, Mk] = (0, Qk.useReducer)((kk => kk + 1), 0), [nk, Xk] = (0, Qk.useState)(new Map), [Uk, gk] = (0, Qk.useState)(null), [pk, Ck] = (0, Qk.useState)(null), Rk = (0, Qk.useRef)(null);
      Rk.current ??= um(kk.get("hud"));
      const Pk = kk => {
        const mk = performance.now();
        dk((Gk => function(kk, mk) {
          return {
            ...kk,
            waiting: Im([...kk.waiting, mk])
          }
        }(Gk, {
          ...kk,
          id: Tm++,
          at: mk
        })))
      };
      (0, Pm.d)((() => {
        const kk = performance.now(),
          mk = Zk.current <= kk;
        Zk.current = kk + 4e3, mk && Mk()
      }));
      const ik = kk => {
          Xk((mk => new Map(mk).set(kk, performance.now() + 1600)))
        },
        Tk = (0, Qk.useRef)(null);
      (0, ek.e)("localPlayerAliveSet", (mk => {
        var Gk;
        if (!mk) return void(Tk.current ??= performance.now());
        const Qk = kk.get("death"),
          hk = Tk.current;
        if (Tk.current = null, null === hk || !Qk || !(0, Lm.e)(Qk.at, hk)) return;
        const [, Hk, Jk, jk, Mk, nk, , , ek] = Qk.wire;
        if (ek || "match" !== (null === (Gk = kk.get("hud").wire) || void 0 === Gk ? void 0 : Gk[0])) return;
        const Xk = "player" === Hk && "" !== Jk,
          Uk = {
            id: Tm++,
            at: performance.now(),
            accent: Xk ? {
              team: Mk
            } : {
              tone: "Red"
            },
            iconItem: Xk && "" !== nk ? nk : null,
            icon: "skull",
            title: Xk ? ck("respawnPage:killedBy", {
              name: xk(jk)
            }) : vk(ck, Hk),
            sub: Xk ? nk : "" === jk ? "" : ck(`${Ik}lastHitBy`, {
              name: xk(jk)
            })
          };
        Zk.current = 0, dk((kk => function(kk, mk) {
          return {
            shown: {
              toast: mk,
              until: mk.at + 3e3
            },
            waiting: kk.waiting
          }
        }(kk, Uk)))
      })), (0, Fk.h)(Bk("bedDestroyed"), (kk => {
        if (!kk) return;
        const [, mk, Gk, , Qk, , hk] = kk.wire;
        hk ? gk({
          until: performance.now() + 2500,
          value: kk.seq
        }) : (ik(mk), "phase" !== Gk && Pk({
          accent: {
            team: mk
          },
          iconItem: (0, Lk.i)(mk),
          title: ck(`${Lk.e}bedDestroyed`, {
            team: (0, Lk.m)(ck, mk)
          }),
          sub: "" === Qk ? "" : ck(`${Lk.e}byPlayer`, {
            name: xk(Qk)
          })
        }))
      })), (0, Fk.h)(Bk("teamEliminated"), (mk => {
        var Gk;
        const Qk = null === (Gk = kk.get("hud").wire) || void 0 === Gk ? void 0 : Gk[3];
        if (!mk || mk.wire[1] === Qk) return;
        const hk = mk.wire[1];
        ik(hk), Pk({
          accent: {
            team: hk
          },
          iconItem: (0, Lk.i)(hk),
          title: ck(`${Lk.e}teamEliminated`, {
            team: (0, Lk.m)(ck, hk)
          }),
          sub: ""
        })
      })), (0, Fk.h)(Bk("finalKills"), (kk => {
        const mk = kk.at(-1);
        mk && mk.wire[1] === Hk && Ck({
          until: performance.now() + 1800,
          value: {
            id: mk.seq,
            victimName: xk(mk.wire[5])
          }
        })
      })), (0, Fk.h)(Bk("upgrade"), (kk => {
        if (!kk) return;
        const [, mk, Gk, Qk, hk] = kk.wire;
        if (mk === Hk) return;
        const Jk = (0, Lk.o)(ck, Qk, hk);
        Pk({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === mk ? ck(`${Lk.e}upgradeFree`, {
            upgrade: Jk
          }) : ck(`${Lk.e}upgradeBought`, {
            name: xk(Gk),
            upgrade: Jk
          }),
          sub: ""
        })
      })), (0, Fk.h)(Bk("hud"), (kk => {
        var mk;
        const Gk = um(kk),
          Qk = performance.now();
        if ("match" === (null === (mk = kk.wire) || void 0 === mk ? void 0 : mk[0]))
          for (const [xk, Hk] of null !== (hk = Rk.current) && void 0 !== hk ? hk : []) {
            var hk;
            !Gk.has(xk) && Hk <= Qk + 2e3 && Pk({
              accent: {
                tone: "bedsGone" === xk ? "Red" : "Cyan"
              },
              iconItem: (0, Lk.z)(xk),
              title: (0, Lk.j)(ck, xk),
              sub: ck(`${Lk.e}phaseReached_${xk}`)
            })
          }
        Rk.current = Gk
      }));
      const Sk = performance.now(),
        uk = Zk.current > Sk,
        Dk = uk || mk,
        {
          shown: ak
        } = Jk,
        wk = null !== ak && ak.until > Sk;
      (0, Qk.useEffect)((() => {
        const kk = performance.now();
        dk((Gk => function(kk, mk, Gk) {
          const {
            shown: Qk,
            waiting: hk
          } = kk, ck = null !== Qk && Qk.until > mk;
          if (Gk > mk) return ck ? {
            shown: null,
            waiting: Im([Qk.toast, ...hk])
          } : kk;
          if (ck) return kk;
          const xk = hk.filter((kk => {
            let {
              at: Qk
            } = kk;
            return mk - Math.max(Qk, Gk) < 15e3
          }));
          if (0 === xk.length) return null === Qk && 0 === hk.length ? kk : im;
          const [Hk, ...Jk] = xk;
          return {
            shown: {
              toast: Hk,
              until: mk + (Jk.length > 0 ? 2e3 : 3e3)
            },
            waiting: Jk
          }
        }(Gk, kk, mk ? 1 / 0 : Math.max(Zk.current, jk.current))))
      }), [Jk, wk, uk, mk]);
      const Ek = new Map([...nk].filter((kk => {
          let [, mk] = kk;
          return mk > Sk
        }))),
        Yk = [wk ? ak.until : 0, ...Ek.values(), null !== (Gk = null === Uk || void 0 === Uk ? void 0 : Uk.until) && void 0 !== Gk ? Gk : 0, null !== (hk = null === pk || void 0 === pk ? void 0 : pk.until) && void 0 !== hk ? hk : 0, uk && Jk.waiting.length > 0 ? Zk.current : 0].filter((kk => kk > Sk));
      return (0, pm.c)(Yk.length > 0 ? Math.min(...Yk) : 0), {
        toast: wk && !Dk ? ak.toast : null,
        flashes: Ek,
        bedLost: Uk && Uk.until > Sk ? Uk.value : null,
        stamp: pk && pk.until > Sk ? pk.value : null
      }
    }

    function um(kk) {
      var mk, Gk;
      return new Map((null !== (mk = null === (Gk = kk.wire) || void 0 === Gk ? void 0 : Gk[6]) && void 0 !== mk ? mk : []).map(((mk, Gk) => {
        let [Qk] = mk;
        return [Qk, kk.scheduleAt[Gk]]
      })))
    }

    function Dm(kk) {
      let {
        store: mk,
        mode: Gk
      } = kk;
      const hk = (0, Pk.e)(mk, "hud"),
        ck = (0, qk.m)(),
        [xk, Hk] = (0, Qk.useState)(!1),
        Jk = Sm(mk, xk),
        {
          t: dk
        } = (0, lk.F)();
      ! function(kk, mk) {
        (0, Qk.useEffect)((() => (0, fk.r)({
          mark: (Gk, Qk) => function(kk, mk, Gk, Qk) {
            const hk = null === mk.victim.id ? (0, Lk.A)(mk.withItem) : null;
            if (null !== hk) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: Qk(`${Lk.e}bedRow`, {
                team: (0, Lk.m)(Qk, hk)
              })
            };
            const ck = mk.killer.id !== mk.victim.id && kk.get("leaderboard").some((kk => {
              let [Gk] = kk;
              return Gk === mk.killer.id
            }));
            return kk.get("finalKills").some((kk => {
              let {
                at: Qk,
                wire: hk
              } = kk;
              return hk[4] === mk.victim.id && (!ck || hk[1] === mk.killer.id) && Math.abs(Qk - Gk) < 1e3
            })) ? {
              tag: Qk(`${Lk.e}finalTag`),
              className: null,
              victimName: null
            } : null
          }(kk, Gk, Qk, mk)
        })), [kk, mk]), (0, Fk.h)(Bk("finalKills"), fk.k)
      }(mk, dk);
      const Zk = hk.wire;
      if (!Zk || "match" !== Zk[0] || ck) return null;
      const jk = Zk[4];
      return (0, ik.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, ik.jsx)(dm, {
          hud: hk,
          wire: Zk,
          moments: Jk,
          matchEvents: Gk.matchEvents,
          onToastsUnder: Hk
        }), !jk && (0, ik.jsxs)(ik.Fragment, {
          children: [Gk.wallet && (0, ik.jsx)(om, {}), (0, ik.jsx)(Hm, {
            moments: Jk
          })]
        })]
      })
    }
    var am = Gk(65478),
      wm = Gk(39353),
      Em = Gk(65482);

    function Ym(kk) {
      var mk;
      let {
        store: Gk,
        state: Qk,
        noTierLossKey: hk
      } = kk;
      const {
        t: ck
      } = (0, lk.F)(), xk = (0, qk.o)(), Hk = (0, Lm.f)((0, Pk.e)(Gk, "death"), Qk.alive), dk = (0, Pk.e)(Gk, "hud").wire, Zk = uk(Gk);
      (0, wm.g)(Qk.showing);
      const [, jk = "other", Mk = "", nk = "", ek = "", Xk = "", Uk = []] = null !== Hk && void 0 !== Hk ? Hk : [], gk = "player" === jk && "" !== Mk, pk = null === dk || void 0 === dk || null === (mk = dk[5].find((kk => {
        let [mk] = kk;
        return mk === dk[3]
      }))) || void 0 === mk ? void 0 : mk[1], Rk = gk && (0, ik.jsxs)(ik.Fragment, {
        children: [Xk && (0, ik.jsxs)(ik.Fragment, {
          children: [(0, ik.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, ik.jsx)(Ck.b, {
              itemName: Xk,
              amount: 0
            })
          }), (0, ik.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: Xk
          }), (0, ik.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, ik.jsx)(ak, {
          team: ek
        }), (0, ik.jsx)("span", {
          children: (0, Lk.m)(ck, ek)
        })]
      }), Tk = !gk && "" !== nk && ck(`${Ik}lastHitBy`, {
        name: xk(nk)
      });
      return (0, ik.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: gk ? (0, Lk.n)(ek) : void 0,
        children: [Zk && (0, ik.jsx)(km.c, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, ik.jsx)(Dk, {
            result: Zk
          })
        }), (0, ik.jsx)(Em.d, {
          killerId: gk ? Mk : null,
          eyebrow: gk && ck(`${Ik}killedBy`),
          title: gk ? xk(nk) : vk(ck, jk),
          detail: Rk || Tk,
          state: Qk
        }), (0, ik.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [dk && pk && (0, ik.jsxs)(km.c, {
            as: "span",
            level: 3,
            surface: "card",
            className: Jk()("BedwarsDeathChip SmallTextBold", "gone" === pk ? "Bad" : "Good"),
            children: [(0, ik.jsx)(ak, {
              team: dk[3],
              gone: "gone" === pk
            }), ck("gone" === pk ? `${Ik}bedGoneLastLife` : `${Ik}bedSafe`)]
          }), Hk && Uk.map((kk => (0, ik.jsx)(Om, {
            loss: kk
          }, kk[0]))), Hk && 0 === Uk.length && (0, ik.jsx)(km.c, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: ck(`${Ik}${hk}`)
          })]
        }), (0, ik.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Qk.status
        })]
      })
    }

    function Om(kk) {
      let {
        loss: [mk, Gk, Qk]
      } = kk;
      const {
        t: hk
      } = (0, lk.F)();
      return (0, ik.jsxs)(km.c, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Qk && (0, ik.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, ik.jsx)(Ck.b, {
            itemName: `${Qk} ${mk}`,
            amount: 0
          })
        }), hk(`${Ik}tool_${mk}`), ": ", (0, ik.jsx)("s", {
          children: Gk
        }), "" !== Qk && ` \u2192 ${Qk}`]
      })
    }

    function Km(kk) {
      var mk;
      let {
        store: Gk,
        actions: hk,
        showing: ck
      } = kk;
      const {
        t: xk
      } = (0, lk.F)(), Hk = (0, Pk.e)(Gk, "hud").wire, Jk = (0, Pk.e)(Gk, "eliminations"), dk = (0, Pk.e)(Gk, "leaderboard"), Zk = uk(Gk), jk = (0, qk.l)(), [Mk, nk] = (0, Qk.useState)(null);
      (0, Qk.useLayoutEffect)((() => {
        const kk = null === Mk || void 0 === Mk ? void 0 : Mk.parentElement;
        if (!Mk || !kk) return;
        const mk = () => {
          kk.style.setProperty("--bwCardWidth", `${Mk.offsetWidth+1}px`);
          const mk = [...kk.querySelectorAll(".RespawnActionLabel")].some((kk => kk.offsetHeight > 1.6 * parseFloat(getComputedStyle(kk).fontSize)));
          kk.classList.toggle("BedwarsEliminatedWrapped", mk)
        };
        mk();
        const Gk = new ResizeObserver(mk);
        Gk.observe(Mk), Gk.observe(kk);
        const Qk = kk.querySelector(".BedwarsEliminatedActions");
        return Qk && Gk.observe(Qk), () => {
          Gk.disconnect()
        }
      }), [Mk]);
      const ek = null !== Hk && (null !== Zk || "match" === Hk[0] && Hk[4]) && "" !== Hk[3];
      if ((0, wm.g)(ck && ek), !Hk || !ek) return (0, ik.jsx)(ik.Fragment, {
        children: hk
      });
      const Uk = Hk[3],
        gk = null === (mk = Jk.find((kk => kk.wire[1] === Uk))) || void 0 === mk ? void 0 : mk.wire,
        pk = dk.find((kk => kk[0] === jk));
      return (0, ik.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, ik.jsxs)(km.c, {
          level: 3,
          surface: "panel",
          ref: nk,
          className: "BedwarsEliminatedCard",
          children: [Zk && (0, ik.jsx)(Dk, {
            result: Zk
          }), !Zk && (0, ik.jsxs)(ik.Fragment, {
            children: [(0, ik.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, ik.jsx)(Xk.c, {
                name: "skull"
              }), xk(`${Ik}eliminated`)]
            }), (0, ik.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [gk && (0, ik.jsxs)(ik.Fragment, {
                children: ["#", gk[2], " ", (0, ik.jsx)("span", {
                  children: xk(`${Ik}ofTeams`, {
                    teams: String(gk[3])
                  })
                })]
              }), !gk && (0, ik.jsx)("span", {
                children: xk(`${Ik}teamPlaysOn`)
              })]
            })]
          }), pk && (0, ik.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, ik.jsx)(qk.h, {
              surface: "card",
              value: String(pk[4]),
              label: xk(`${Ik}finalKills`)
            }), (0, ik.jsx)(qk.h, {
              surface: "card",
              value: String(pk[5]),
              label: xk(`${Ik}bedsBroken`)
            }), (0, ik.jsx)(qk.h, {
              surface: "card",
              value: String(pk[3]),
              label: xk(`${Ik}kills`)
            })]
          })]
        }), (0, ik.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: hk
        })]
      })
    }
    var bm = Gk(2997),
      tm = Gk(39343),
      Bm = Gk(6605),
      Nm = Gk(42354),
      Wm = Gk(39111),
      Vm = Gk(6948),
      zm = Gk(65486);

    function Am(kk) {
      var mk;
      let {
        store: Gk
      } = kk;
      const hk = (0, Pk.e)(Gk, "roundEnd"),
        [ck, , , xk = ""] = null !== (mk = (0, Pk.e)(Gk, "hud").wire) && void 0 !== mk ? mk : [],
        Hk = (0, ek.l)("localPlayerAlive"),
        Jk = (0, Rk.g)(hk.lobbyAt),
        dk = (0, qk.m)(),
        [Zk, jk] = (0, Qk.useState)(0),
        {
          isUiHidden: Mk
        } = (0, rk.o)(["isUiHidden"]),
        nk = !1 === (0, Bm.j)(),
        Xk = "roundEnd" === hk.wire[0] && "ended" === ck && Hk && Jk > 0 && !dk && Zk !== hk.lobbyAt && !Mk && nk;
      return (0, wm.r)(Xk), (0, ik.jsx)(Wm.d, {
        showing: Xk,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === hk.wire[0] && (0, ik.jsx)(ym, {
          wire: hk.wire,
          myTeam: xk,
          secondsLeft: Jk,
          close: () => {
            jk(hk.lobbyAt)
          }
        })
      })
    }

    function ym(kk) {
      let {
        wire: mk,
        myTeam: Gk,
        secondsLeft: hk,
        close: ck
      } = kk;
      const {
        t: xk
      } = (0, lk.F)(), Hk = (0, Nm.c)(), dk = (0, tm.j)(), [Zk] = (0, Qk.useState)((() => performance.now())), jk = (0, wm.m)(Zk), [, Mk, , nk, ek, Uk, pk, Ck, Rk, Pk] = mk;
      return (0, ik.jsx)(Vm.b, {
        close: ck,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, ik.jsxs)("section", {
          className: Jk()("BedwarsResults", "win" === Mk ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, ik.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, ik.jsx)(qk.f, {
              children: Sk(xk, mk)
            }), "spectated" !== Mk && "" !== nk && (0, ik.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, Lk.n)(nk),
              children: xk(`${Ik}teamWins`, {
                team: (0, Lk.m)(xk, nk)
              })
            })]
          }), (0, ik.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Uk && (0, ik.jsx)(Fm, {
              mvp: Uk
            }), "spectated" !== Mk && (0, ik.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, ik.jsx)(qk.h, {
                surface: "hud",
                value: String(Ck),
                label: xk(`${Ik}finalKills`)
              }), (0, ik.jsx)(qk.h, {
                surface: "hud",
                value: String(Rk),
                label: xk(`${Ik}bedsBroken`)
              }), (0, ik.jsx)(qk.h, {
                surface: "hud",
                value: String(pk),
                label: xk(`${Ik}kills`)
              })]
            }), ek.length > 0 && (0, ik.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: ek.map((kk => (0, ik.jsx)(fm, {
                entry: kk,
                mine: kk[0] === Gk && "spectated" !== Mk
              }, kk[0])))
            })]
          }), (0, ik.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, ik.jsxs)(gk.S, {
              onClick: bm.d,
              disabled: !jk,
              touchPressOn: "pointerup",
              children: [(0, ik.jsx)(Xk.c, {
                name: "door-open"
              }), " ", xk(`${Ik}leave`)]
            }), (0, ik.jsx)(gk.d, {
              onClick: ck,
              disabled: !jk,
              touchPressOn: "pointerup",
              children: xk("sessionBasedGame:stayInLobby")
            }), (0, ik.jsxs)(gk.k, {
              className: "BedwarsResultsPlayAgain",
              onClick: Hk,
              disabled: !jk,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, ik.jsx)(zm.c, {
                secondsLeft: hk,
                totalSeconds: Math.round(Pk / 1e3),
                done: !1
              }), xk("respawnPage:playAgain")]
            })]
          }), null !== dk && (0, ik.jsx)(tm.h, {
            offer: dk
          })]
        })
      })
    }

    function Fm(kk) {
      let {
        mvp: [mk, Gk, Qk, , , hk, ck]
      } = kk;
      const {
        t: xk
      } = (0, lk.F)(), Hk = (0, qk.o)();
      return (0, ik.jsxs)(km.c, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, Lk.n)(Qk),
        children: [(0, ik.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, ik.jsx)(Xk.c, {
            name: "crown"
          })
        }), (0, ik.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, ik.jsx)(qk.e, {
            playerId: mk
          })
        }), (0, ik.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: xk(`${Ik}mvp`)
        }), (0, ik.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Hk(Gk)
        }), (0, ik.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: xk(`${Ik}mvpStats`, {
            finalKills: String(hk),
            beds: String(ck)
          })
        })]
      })
    }

    function fm(kk) {
      let {
        entry: [mk, Gk],
        mine: Qk
      } = kk;
      const {
        t: hk
      } = (0, lk.F)();
      return (0, ik.jsxs)("li", {
        className: Jk()("BedwarsResultsPlace SmallTextBold", {
          Mine: Qk
        }),
        style: (0, Lk.n)(mk),
        children: [(0, ik.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Gk]
        }), (0, ik.jsx)(ak, {
          team: mk
        }), (0, ik.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, Lk.m)(hk, mk)
        })]
      })
    }

    function rm(kk) {
      var mk, Gk;
      let {
        store: hk,
        mode: xk
      } = kk;
      const Hk = "lobby" !== (null !== (mk = null === (Gk = (0, Pk.e)(hk, "hud").wire) || void 0 === Gk ? void 0 : Gk[0]) && void 0 !== mk ? mk : "lobby");
      return (0, am.e)(Hk), (0, Qk.useEffect)((() => {
        const kk = (0, ck.Q)((kk => (0, ik.jsx)(Ym, {
            store: hk,
            state: kk,
            noTierLossKey: xk.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          mk = (0, ck.I)(((kk, mk) => (0, ik.jsx)(Km, {
            store: hk,
            actions: kk,
            showing: mk
          })));
        return () => {
          kk(), mk()
        }
      }), [hk, xk.noTierLossKey]), (0, ik.jsx)(Am, {
        store: hk
      })
    }

    function sm(kk) {
      return (0, ik.jsxs)(ik.Fragment, {
        children: [(0, ik.jsx)(Dm, {
          ...kk
        }), (0, ik.jsx)(rm, {
          ...kk
        }), (0, ik.jsx)(Ak, {
          ...kk
        })]
      })
    }
    const kG = "BedwarsUi";
    class mG {
      constructor(kk) {
        this.mode = kk, this.store = new Nk, this.votes = null, this.unregisterUi = null
      }
      open(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(kG);
        const Gk = (0, xk.g)(kk);
        this.votes = Gk, this.unregisterUi = (0, ck.S)((0, Qk.createElement)(Qk.Fragment, null, (0, Qk.createElement)(sm, {
          store: this.store,
          votes: Gk,
          mode: this.mode
        }), mk), {
          content: (0, Qk.createElement)(wk, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var kk, mk;
        document.body.classList.remove(kG), null === (kk = this.unregisterUi) || void 0 === kk || kk.call(this), this.unregisterUi = null, null === (mk = this.votes) || void 0 === mk || mk.dispose(), this.votes = null
      }
      fj(kk, mk) {
        if (this.store.fj(kk, mk) && kk === hk) {
          var Gk;
          const kk = this.store.get("lobby").wire;
          null === (Gk = this.votes) || void 0 === Gk || Gk.onCards("lobby" === kk[0] ? kk[7] : [])
        }
      }
    }
  },
  39173: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Jk,
      C: () => Zk,
      E: () => lk,
      d: () => ck,
      e: () => hk,
      i: () => Hk,
      j: () => jk,
      m: () => dk,
      n: () => xk,
      o: () => Xk,
      p: () => Uk,
      r: () => pk,
      v: () => nk,
      z: () => Mk
    });
    var Qk = Gk(450);
    const hk = "bedwarsHud:",
      ck = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function xk(kk) {
      if ("" !== kk) return {
        "--team": (0, Qk.J)(kk),
        "--teamText": (0, Qk.M)(kk)
      }
    }

    function Hk(kk) {
      return `${(0,Qk.I)(kk)} Bed`
    }

    function Jk(kk) {
      const mk = /^_?(\w+) Bed$/.exec(kk);
      return mk ? (0, Qk.z)(mk[1]) : null
    }

    function dk(kk, mk) {
      return kk(`${hk}team_${mk}`)
    }

    function Zk(kk, mk) {
      return [...kk.filter((kk => {
        let [Gk] = kk;
        return Gk === mk
      })), ...kk.filter((kk => {
        let [Gk] = kk;
        return Gk !== mk
      }))]
    }

    function jk(kk, mk) {
      return kk(`${hk}phase_${mk}`)
    }

    function Mk(kk) {
      switch (kk) {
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

    function nk(kk) {
      return "slowerRespawns" === kk ? "hourglass" : "shield-halved"
    }
    const ek = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Xk(kk, mk, Gk) {
      return ek.has(mk) ? kk(`${hk}upgrade_${mk}`, {
        level: (0, Qk.D)(Gk)
      }) : kk("alarm" === mk && Gk >= 2 ? `${hk}upgrade_recallAlarm` : `${hk}upgrade_${mk}`)
    }

    function Uk(kk) {
      return kk.chest ? null : ck.map((mk => {
        let Gk = 0;
        for (const hk of kk.player) {
          var Qk;
          if ((null === hk || void 0 === hk ? void 0 : hk.name) === mk) Gk += null !== (Qk = hk.amount) && void 0 !== Qk ? Qk : 1
        }
        return Gk
      })).join(",")
    }

    function gk(kk) {
      return kk.split(",").map(Number)
    }

    function lk(kk, mk) {
      const Gk = null === mk ? void 0 : gk(mk);
      return Object.fromEntries(ck.map(((mk, Qk) => {
        var hk;
        const ck = kk[mk],
          xk = null !== (hk = null === ck || void 0 === ck ? void 0 : ck.amount) && void 0 !== hk ? hk : 0,
          Hk = null === ck || void 0 === ck ? void 0 : ck.inventoryAmount;
        return [mk, Gk && void 0 !== Hk ? Math.max(0, xk + Gk[Qk] - Hk) : xk]
      })))
    }

    function pk(kk, mk) {
      const Gk = gk(mk);
      return ck.every(((mk, Qk) => {
        var hk;
        return (null === (hk = kk[mk]) || void 0 === hk ? void 0 : hk.inventoryAmount) === Gk[Qk]
      }))
    }
  },
  65363: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(450),
      hk = Gk(42663);
    const ck = ["Leaf Bed", "_Leaf Bed Head", ...Qk.uc.flatMap((kk => [`${kk} Bed`, `_${kk} Bed Head`, `${kk} Strongbed`, `_${kk} Strongbed Head`]))];

    function xk() {
      let kk;
      return {
        onCreate(mk) {
          kk = mk
        },
        altVetoBlocks: ck,
        onPlayerAttemptAltAction(mk, Gk, Qk, ck, xk, Hk) {
          var Jk, dk;
          if ((0, hk.d)(kk.getMetaInfo(xk).rootName) && (!kk.isEntityInteractable(Hk) && (function(kk) {
              return "CubeBlock" === kk || "SlabBlock" === kk || "StairsBlock" === kk
            }(dk = null === (Jk = kk.zK(mk)) || void 0 === Jk ? void 0 : Jk.typeObj.type) || "TwoDBlock" === dk))) return "preventAction"
        }
      }
    }
  },
  42663: (kk, mk, Gk) => {
    function Qk(kk) {
      return kk.includes("Leaf Bed")
    }

    function hk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !Qk(kk)
    }

    function ck(kk) {
      return kk.includes(" Strongbed")
    }

    function xk(kk) {
      return Qk(kk) || hk(kk) || ck(kk)
    }
    Gk.d(mk, {
      d: () => xk,
      e: () => Qk,
      h: () => ck,
      j: () => hk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);