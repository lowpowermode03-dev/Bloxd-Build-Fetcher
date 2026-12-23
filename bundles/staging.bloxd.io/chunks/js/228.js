export const id = 228;
export const ids = [228];
export const modules = {
  39492: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => tV,
      c: () => AV,
      e: () => qV
    });
    var kV = FV(76),
      iV = FV(481),
      lV = FV(4304),
      fV = FV(1649),
      KV = FV(1979),
      yV = FV(1897),
      IV = FV(1565),
      dV = FV(21),
      XV = FV(1428),
      MV = FV(39499),
      LV = FV(10200),
      jV = FV(39504);
    const RV = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function eV(VV, GV) {
      const FV = 0 === VV.kills ? null : GV(1 === VV.kills && VV.finalKill ? "postMatch:potgFinalKill" : RV[Math.min(VV.kills, RV.length - 1)]);
      if (0 === VV.beds) return null !== FV && void 0 !== FV ? FV : "";
      if (null === FV) return 1 === VV.beds ? GV("postMatch:potgBedBreak") : GV("postMatch:potgBedBreaks", {
        count: String(VV.beds)
      });
      const kV = 1 === VV.beds ? GV("postMatch:potgBedBreakJoined") : GV("postMatch:potgBedBreaks", {
        count: String(VV.beds)
      });
      return GV("postMatch:potgKillsAndBeds", {
        kills: FV,
        beds: kV
      })
    }
    var gV = FV(39508),
      YV = FV(1444);
    let wV = null;
    const oV = new Set;

    function OV() {
      const VV = qV(),
        GV = function() {
          const [VV, GV] = (0, kV.useState)(wV);
          return (0, kV.useEffect)((() => {
            const VV = () => {
              GV(wV)
            };
            return oV.add(VV), VV(), () => {
              oV.delete(VV)
            }
          }), []), VV
        }(),
        FV = (0, gV.j)(),
        iV = (0, MV.c)(),
        {
          isUiHidden: lV
        } = (0, dV.l)(["isUiHidden"]);
      return null === VV || GV === VV.key || FV || iV || lV ? null : VV
    }

    function tV() {
      const VV = OV(),
        GV = function() {
          const {
            isTouchScreen: VV,
            menuStack: GV
          } = (0, dV.l)(["isTouchScreen", "menuStack"]);
          return !VV && (0, XV.i)(GV) && !(0, XV.l)(GV, iV.j.SHOP) && !(0, XV.l)(GV, iV.j.WORLD_CODE)
        }(),
        {
          crosshairGameView: FV
        } = (0, dV.l)(["crosshairGameView"]);
      return null === VV || !GV || FV ? null : (0, YV.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, YV.jsx)(AV, {
          offer: VV,
          close: () => {
            ! function(VV) {
              wV = VV;
              for (const GV of oV) GV()
            }(VV.key)
          }
        })
      })
    }

    function qV() {
      const VV = (0, lV.l)("matchReplay");
      return null !== VV && (0, LV.e)(VV.key) ? null : VV
    }

    function AV(VV) {
      let {
        offer: GV,
        close: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return (0, YV.jsxs)(fV.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== GV.play && (0, YV.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, YV.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: kV("postMatch:playOfTheGame", {
              name: GV.play.name
            })
          }), (0, YV.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: eV(GV.play, kV)
          })]
        }), (0, YV.jsxs)(KV.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var VV, FV;
            (0, LV.i)(GV.key, null !== (VV = null === (FV = GV.play) || void 0 === FV ? void 0 : FV.playerEntityId) && void 0 !== VV ? VV : null).catch(jV.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, YV.jsx)(yV.e, {
            name: "play"
          }), " ", null !== GV.play ? kV("postMatch:watch") : kV("postMatch:watchMatch")]
        }), void 0 !== FV && (0, YV.jsx)(KV.g, {
          className: "MatchReplayCardClose",
          onClick: FV,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39508: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => eV,
      f: () => gV,
      j: () => yV,
      l: () => dV,
      p: () => MV,
      t: () => RV
    });
    var kV = FV(76),
      iV = FV(1692),
      lV = FV(21);
    let fV = !1;
    const KV = new iV.b;

    function yV() {
      const [VV, GV] = (0, kV.useState)(fV);
      return (0, kV.useEffect)((() => (GV(fV), KV.add(GV))), []), VV
    }
    const IV = 800;

    function dV(VV) {
      return wV(VV + IV)
    }
    const XV = 600;

    function MV(VV) {
      return wV(VV + XV)
    }
    let LV = 0,
      jV = 0;

    function RV(VV) {
      (0, kV.useEffect)((() => {
        if (VV) return YV(LV + 1, jV), () => {
          YV(LV - 1, jV)
        }
      }), [VV])
    }

    function eV(VV) {
      (0, kV.useEffect)((() => {
        if (VV) return lV.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          lV.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [VV])
    }

    function gV(VV) {
      (0, kV.useEffect)((() => {
        if (VV) return YV(LV, jV + 1), () => {
          YV(LV, jV - 1)
        }
      }), [VV])
    }

    function YV(VV, GV) {
      LV = VV, jV = GV, lV.e.set({
        isUiHiddenByPostMatch: VV > 0
      });
      const FV = VV + GV > 0;
      FV !== fV && (fV = FV, KV.forEach((VV => {
        VV(FV)
      })))
    }

    function wV(VV) {
      const [GV, FV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        const GV = VV - performance.now();
        if (GV <= 0) return void FV(VV);
        const kV = window.setTimeout((() => {
          FV(VV)
        }), GV);
        return () => {
          window.clearTimeout(kV)
        }
      }), [VV]), GV === VV || performance.now() >= VV
    }
  },
  39504: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => KV,
      i: () => fV
    });
    var kV = FV(1863),
      iV = FV(10210);
    const lV = "Failed to load recording";

    function fV(VV, GV, FV) {
      var lV;
      console.error(GV), kV.NotificationProvider.showAlertPopup({
        title: VV,
        subtitle: null !== (lV = (0, iV.h)(GV)) && void 0 !== lV ? lV : FV,
        confirmText: "OK"
      })
    }

    function KV(VV) {
      fV(lV, VV, iV.b.cantOpen.text)
    }
  },
  39499: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV
    });
    var kV = FV(2696),
      iV = FV(6640);

    function lV() {
      const VV = (0, iV.n)(),
        GV = (0, kV.g)("replay", (VV => null !== VV));
      return VV || GV
    }
  },
  42401: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(12828),
      iV = FV(2696),
      lV = FV(1966);

    function fV(VV) {
      (0, iV.c)("shotDamageToShow", VV);
      const GV = (0, kV.l)(VV);
      (0, lV.d)("yourAttackHit", GV), (0, lV.d)("localGunHitmarker", VV), (0, lV.d)("damagedByOtherPlayer", GV)
    }
  },
  42371: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV
    });
    var kV = FV(138),
      iV = FV(21),
      lV = FV(2696),
      fV = FV(1832),
      KV = FV(2043);

    function yV() {
      const VV = (0, KV.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: GV,
          review: FV
        } = (0, lV.i)("connectedGame");
      return () => {
        FV ? (0, KV.navigateToHomePage)() : (0, fV.sb)((() => {
          (0, iV.j)("inGameReplay"), VV((0, kV.b)(GV))
        }), "video_start")
      }
    }
  },
  12985: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(21),
      iV = FV(3032),
      lV = FV(1863),
      fV = FV(1909),
      KV = FV(6696);
    const yV = async () => {
      if ((0, fV.k)()) {
        if (!0 !== await lV.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== kV.e.get("gameState")) return
      }
      const VV = await (0, KV.d)();
      "stay" !== VV && "inGame" === kV.e.get("gameState") && ("save" === VV && (0, KV.j)(), (0, iV.d)())
    }
  },
  65257: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => QG
    });
    var kV = FV(76);
    const iV = "bedwarsLobby";
    var lV = FV(4327),
      fV = FV(65261),
      KV = FV(1414),
      yV = FV.n(KV),
      IV = FV(481),
      dV = FV(786),
      XV = FV(448),
      MV = FV(1422),
      LV = FV(12985),
      jV = FV(2696),
      RV = FV(1897),
      eV = FV(2605),
      gV = FV(1979),
      YV = FV(1565),
      wV = FV(65269),
      oV = FV(65271),
      OV = FV(2812),
      tV = FV(42374),
      qV = FV(65276),
      AV = FV(39306),
      TV = FV(1444);
    const cV = "bedwarsOverlays:",
      pV = {
        void: `${cV}diedVoid`,
        fall: `${cV}diedFall`,
        mob: `${cV}diedMob`,
        other: "respawnPage:youDied"
      };

    function aV(VV, GV) {
      return VV(pV["player" === GV ? "other" : GV])
    }

    function BV(VV, GV) {
      const [, FV, kV, iV, lV] = GV;
      return "spectated" === FV ? "" === iV ? VV(`${cV}matchOver`) : VV(`${cV}teamWins`, {
        team: (0, AV.m)(VV, iV)
      }) : "win" === FV ? VV(`${cV}victory`) : 0 === kV || lV.length <= 2 ? VV(`${cV}defeat`) : VV(`${cV}placeTitle`, {
        place: String(kV)
      })
    }

    function mV(VV) {
      var GV;
      const FV = null === (GV = (0, qV.h)(VV, "hud").wire) || void 0 === GV ? void 0 : GV[0],
        {
          wire: kV,
          lobbyAt: iV
        } = (0, qV.h)(VV, "roundEnd"),
        lV = (0, tV.j)(iV) > 0;
      return "ended" === FV && "roundEnd" === kV[0] && "spectated" !== kV[1] && lV ? kV : null
    }

    function DV(VV) {
      let {
        result: GV
      } = VV;
      const {
        t: FV
      } = (0, YV.D)(), kV = GV[3];
      return (0, TV.jsxs)("div", {
        className: yV()("BedwarsResultHeading", {
          Won: "win" === GV[1]
        }),
        children: [(0, TV.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: BV(FV, GV)
        }), "" !== kV && (0, TV.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, AV.q)(kV),
          children: FV(`${cV}teamWins`, {
            team: (0, AV.m)(FV, kV)
          })
        })]
      })
    }

    function CV(VV) {
      let {
        team: GV,
        gone: FV = !1
      } = VV;
      return (0, TV.jsx)("span", {
        className: yV()("BedwarsBedIcon", {
          Gone: FV
        }),
        children: (0, TV.jsx)(OV.e, {
          itemName: (0, AV.f)(GV),
          amount: 0
        })
      })
    }

    function UV(VV) {
      var GV;
      let {
        store: FV,
        titleKey: kV
      } = VV;
      const {
        t: iV
      } = (0, YV.D)(), fV = (0, qV.h)(FV, "leaderboard"), KV = (0, qV.h)(FV, "spectators"), dV = (0, oV.s)(), [, XV = "", jV = "", eV = "", , OV = []] = null !== (GV = (0, qV.h)(FV, "hud").wire) && void 0 !== GV ? GV : [], tV = OV.filter((VV => VV[3] > 0)), pV = (0, AV.F)(tV, eV);
      return (0, TV.jsx)(wV.i, {
        titleId: "bedwarsBoardTitle",
        title: iV(`${cV}${kV}`),
        className: yV()("BedwarsBoard", {
          BedwarsBoardCols3: EV(OV.length)
        }),
        leading: (0, TV.jsxs)(gV.N, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, LV.c)()
          },
          children: [(0, TV.jsx)(RV.e, {
            name: "arrow-left"
          }), " ", iV(`${cV}leave`)]
        }),
        meta: (0, TV.jsxs)(TV.Fragment, {
          children: [XV && (0, TV.jsx)("span", {
            children: XV
          }), jV && (0, TV.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: jV
          })]
        }),
        footer: (0, TV.jsxs)(TV.Fragment, {
          children: [(0, TV.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: KV.length > 0 && (0, TV.jsxs)(TV.Fragment, {
              children: [(0, TV.jsx)(RV.e, {
                name: "eye"
              }), " ", iV(`${cV}watching`, {
                count: KV.length
              }), " ", (0, TV.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: KV.map(dV).join(", ")
              })]
            })
          }), (0, TV.jsx)(gV.d, {
            onClick: () => {
              (0, lV.m)(), MV.f.openPage(IV.j.LOBBY_LEADERBOARD)
            },
            children: iV(`${cV}lobbyAndPlayers`)
          })]
        }),
        children: pV.map((VV => (0, TV.jsx)(JV, {
          team: VV,
          mine: VV[0] === eV,
          rows: fV.filter((GV => GV[2] === VV[0]))
        }, VV[0])))
      })
    }

    function JV(VV) {
      let {
        team: [GV, FV, kV, , iV],
        mine: lV,
        rows: fV
      } = VV;
      const {
        t: KV
      } = (0, YV.D)(), IV = (0, oV.s)(), dV = (0, oV.l)(), XV = (0, jV.i)("lobbyLeaderboardRows"), MV = (0, jV.i)("players"), LV = [{
        key: "name",
        header: (0, TV.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, TV.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, TV.jsx)(CV, {
              team: GV,
              gone: "gone" === FV
            }), (0, AV.m)(KV, GV), lV && (0, TV.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", KV(`${cV}you`)]
            })]
          }), (0, TV.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== FV && (0, TV.jsxs)(TV.Fragment, {
              children: [(0, TV.jsx)(RV.e, {
                name: "check"
              }), " ", KV(`${cV}bed`)]
            }), "gone" === FV && !iV && KV(`${cV}alive`, {
              players: String(kV)
            }), "gone" === FV && iV && KV(`${cV}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, TV.jsx)("abbr", {
          title: KV(`${cV}kills`),
          children: KV(`${cV}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, TV.jsx)("abbr", {
          title: KV(`${cV}finalKills`),
          children: KV(`${cV}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, TV.jsx)("abbr", {
          title: KV(`${cV}bedsBroken`),
          children: KV(`${cV}bedsShort`)
        })
      }];
      return (0, TV.jsx)(wV.e, {
        card: !0,
        className: yV()("BedwarsBoardCard", {
          Mine: lV
        }),
        columns: LV,
        teamStyle: (0, AV.q)(GV),
        rows: fV,
        getRowKey: VV => VV[0],
        renderRow: VV => {
          let [GV, FV, , kV, iV, lV, fV] = VV;
          return (0, TV.jsx)(wV.b, {
            playerId: GV,
            name: uV(MV.byId[GV], IV(FV)),
            mine: GV === dV,
            dead: "alive" !== fV,
            note: rV(XV[GV]),
            values: [kV, iV, lV]
          })
        }
      })
    }

    function EV(VV) {
      return 3 === VV || 5 === VV || 6 === VV
    }

    function uV(VV, GV) {
      var FV;
      if ((null === VV || void 0 === VV ? void 0 : VV.name) !== GV) return GV;
      const kV = null === (FV = VV.cosmetics) || void 0 === FV ? void 0 : FV.nameColour;
      return (0, TV.jsx)(eV.c, {
        text: (0, dV.r)(VV.ranks, GV, kV === XV.e ? void 0 : kV)
      })
    }

    function rV(VV) {
      var GV, FV;
      const kV = null === VV || void 0 === VV || null === (GV = VV.values) || void 0 === GV ? void 0 : GV.rank,
        iV = null === VV || void 0 === VV || null === (FV = VV.values) || void 0 === FV ? void 0 : FV.mmrDisplay;
      return void 0 === kV || void 0 === iV ? null : (0, TV.jsxs)(TV.Fragment, {
        children: [(0, TV.jsx)(eV.c, {
          text: kV
        }), " \xb7 ", (0, TV.jsx)(eV.c, {
          text: iV
        })]
      })
    }
    var ZV = FV(65278);
    const WV = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function vV(VV) {
      return `bedwars:${VV}`
    }
    class SV extends qV.e {
      constructor() {
        super(vV, {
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
      WX(VV, GV) {
        switch (VV) {
          case "bedwarsHud":
            return this.receiveHud(GV), !0;
          case iV: {
            const VV = GV;
            return this.set("lobby", {
              wire: VV,
              startsAt: "lobby" === VV[0] ? (0, ZV.e)(VV[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const VV = GV;
            return this.set("roundEnd", {
              wire: VV,
              lobbyAt: "roundEnd" === VV[0] ? performance.now() + VV[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [VV, FV] = GV;
            return this.set("leaderboard", VV), this.set("spectators", FV), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(GV), !0;
          default:
            return !1
        }
      }
      receiveHud(VV) {
        var GV, FV;
        const kV = this.get("hud"),
          iV = (null === (GV = kV.wire) || void 0 === GV ? void 0 : GV[0]) === VV[0];
        if (kV.wire && !iV && "lobby" === VV[0]) {
          for (const VV of WV) this.set(VV, null);
          this.set("eliminations", [])
        }
        const lV = new Map(iV && kV.wire ? kV.wire[6].map(((VV, GV) => {
            let [FV] = VV;
            return [FV, kV.scheduleAt[GV]]
          })) : []),
          [fV, KV] = VV[7],
          yV = VV[8],
          IV = iV ? null === (FV = kV.wire) || void 0 === FV ? void 0 : FV[8] : null,
          dV = null !== yV && (null === IV || void 0 === IV ? void 0 : IV[0]) === yV[0] && IV[1] === yV[1];
        this.set("hud", {
          wire: VV,
          scheduleAt: VV[6].map((VV => {
            var GV;
            let [FV, kV] = VV;
            return (0, ZV.e)(kV, null !== (GV = lV.get(FV)) && void 0 !== GV ? GV : 0)
          })),
          shrinkAt: "scheduled" === fV ? (0, ZV.e)(KV, kV.shrinkAt) : 0,
          matchEventAt: null === yV ? 0 : (0, ZV.e)(yV[2], dV ? kV.matchEventAt : 0)
        })
      }
      receiveEvent(VV) {
        switch (VV[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(VV)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(VV));
            break;
          case "teamEliminated": {
            const GV = this.entry(VV);
            this.set("teamEliminated", GV), this.set("eliminations", [...this.get("eliminations"), GV]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(VV));
            break;
          case "alarm":
            this.set("alarm", this.entry(VV));
            break;
          case "death":
            this.set("death", this.entry(VV))
        }
      }
    }
    var PV = FV(65282),
      HV = FV(65290),
      nV = FV(65313);

    function xV(VV) {
      let {
        store: GV,
        votes: FV,
        mode: kV
      } = VV;
      const iV = (0, qV.h)(GV, "lobby");
      if ("lobby" !== iV.wire[0]) return null;
      const lV = iV.wire;
      return (0, TV.jsx)(PV.c, {
        status: (0, TV.jsx)(sV, {
          wire: lV,
          startsAt: iV.startsAt
        }),
        cards: lV[7].length > 0 && (0, TV.jsx)(nV.d, {
          maps: lV[7],
          myVoteWeight: lV[8],
          mapAdd: lV[9],
          votes: FV,
          imageDir: kV.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: VV => "" === VV ? null : VV
        })
      })
    }
    const sV = (0, kV.memo)((function(VV) {
      let {
        wire: GV,
        startsAt: FV
      } = VV;
      const [, kV, , iV, lV, fV, KV] = GV, {
        t: yV
      } = (0, YV.D)();
      return (0, TV.jsxs)(HV.j, {
        waiting: "waiting" === kV,
        startsAt: FV,
        children: [fV.length > 0 && (0, TV.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, TV.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: fV.map((VV => {
              let [GV, FV, kV] = VV;
              return (0, TV.jsx)(HV.e, {
                className: "BedwarsLobbyPad",
                label: KV === GV ? (0, AV.m)(yV, GV) : void 0,
                title: (0, AV.m)(yV, GV),
                count: FV,
                cap: kV,
                mine: KV === GV,
                style: (0, AV.q)(GV)
              }, GV)
            }))
          }), (0, TV.jsx)(HV.m, {
            onPad: "" !== KV
          })]
        }), 0 === fV.length && (0, TV.jsx)(HV.g, {
          count: iV,
          max: lV
        })]
      })
    }));
    var NV = FV(1966),
      zV = FV(42173),
      bV = FV(21),
      hV = FV(2790),
      QV = FV(1649),
      VG = FV(6669),
      GG = FV(1463),
      FG = FV(1186),
      kG = FV(65315),
      iG = FV(65299),
      lG = FV(65318);

    function fG(VV) {
      let {
        moments: GV
      } = VV;
      const {
        t: FV
      } = (0, YV.D)(), {
        isTouchScreen: kV
      } = (0, bV.l)(["isTouchScreen"]), {
        bedLost: iV,
        stamp: lV
      } = GV;
      return (0, TV.jsxs)(TV.Fragment, {
        children: [null !== iV && (0, TV.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, iV), null !== lV && (0, TV.jsx)(lG.c, {
          place: kV ? "BelowCrosshair" : "OverHotbar",
          children: (0, TV.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, TV.jsxs)(QV.e, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, TV.jsx)(RV.e, {
                name: "skull"
              }), FV(`${AV.e}finalKill`)]
            }), (0, TV.jsx)("span", {
              className: "SmallTextBold",
              children: lV.victimName
            })]
          }, lV.id)
        })]
      })
    }

    function KG(VV) {
      let {
        myTeam: GV
      } = VV;
      const {
        t: FV
      } = (0, YV.D)();
      return (0, TV.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, TV.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, TV.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, TV.jsx)(OV.e, {
              itemName: (0, AV.f)(GV),
              amount: 0
            })
          }), FV(`${AV.e}yourBedDestroyed`)]
        }), (0, TV.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: FV(`${AV.e}noMoreRespawns`)
        })]
      })
    }

    function yG(VV) {
      let {
        hud: GV,
        wire: FV,
        moments: iV,
        matchEvents: lV,
        onToastsUnder: fV
      } = VV;
      const [KV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(null), {
        top: MV
      } = (0, VG.J)(dV, KV), {
        isTouchScreen: LV
      } = (0, bV.l)(["isTouchScreen"]), jV = (0, FG.g)(GG.s) && LV;
      (0, kG.d)(dV, MV), (0, iG.e)(dV, MV, fV);
      const [, , , RV, , eV, gV, YV, wV] = FV, oV = null !== iV.toast && (0, TV.jsx)(jG, {
        toast: iV.toast
      }, `toast-${iV.toast.id}`), OV = "scheduled" === YV[0] && (0 === gV.length || GV.shrinkAt < GV.scheduleAt[0]);
      return (0, TV.jsxs)("div", {
        ref: IV,
        className: "BedwarsTopHud",
        style: null === MV ? void 0 : {
          top: MV
        },
        children: [(0, TV.jsxs)("div", {
          ref: XV,
          className: "BedwarsTopStatus",
          children: [(0, TV.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, AV.F)(eV, RV).map((VV => (0, TV.jsx)(IG, {
              team: VV,
              mine: VV[0] === RV,
              flashing: iV.flashes.has(VV[0])
            }, VV[0])))
          }), (0, TV.jsxs)("div", {
            className: yV()("BedwarsPhaseRow", {
              Events: lV
            }),
            children: [gV.length > 0 && !OV && (0, TV.jsx)(dG, {
              phase: gV[0][0],
              endsAt: GV.scheduleAt[0]
            }), "collapsing" === YV[0] && (0, TV.jsx)(MG, {
              endsAt: 0
            }), OV && (0, TV.jsx)(MG, {
              endsAt: GV.shrinkAt
            }), null !== wV && (0, TV.jsx)(XG, {
              matchEvent: wV,
              endsAt: GV.matchEventAt
            })]
          }), jV && (0, TV.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, TV.jsx)(jG, {
              toast: LG,
              sizer: !0
            }), oV]
          })]
        }), null !== iV.bedLost && (0, TV.jsx)(KG, {
          myTeam: RV
        }, `bed-${iV.bedLost}`), !jV && oV]
      })
    }

    function IG(VV) {
      let {
        team: GV,
        mine: FV,
        flashing: kV
      } = VV;
      const {
        t: iV
      } = (0, YV.D)(), {
        isTouchScreen: lV
      } = (0, bV.l)(["isTouchScreen"]), [fV, KV, IV, dV, XV] = GV, MV = "gone" !== KV;
      return (0, TV.jsxs)(QV.e, {
        level: 3,
        className: yV()("BedwarsTeamChip", {
          Mine: FV,
          Out: XV,
          NoBed: !MV && !XV,
          Flash: kV
        }),
        style: (0, AV.q)(fV),
        children: [XV && (0, TV.jsx)(RV.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !XV && MV && (0, TV.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, TV.jsx)(OV.e, {
            itemName: (0, AV.f)(fV),
            amount: 0
          })
        }), !XV && !MV && (0, TV.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: IV
        }), !XV && dV > 1 && (0, TV.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: dV
          }, ((VV, GV) => (0, TV.jsx)("i", {
            className: yV()({
              On: GV < IV
            })
          }, GV)))
        }), FV && !lV && (0, TV.jsx)("span", {
          className: "BedwarsYouTag",
          children: iV(`${AV.e}you`)
        })]
      })
    }

    function dG(VV) {
      let {
        phase: GV,
        endsAt: FV
      } = VV;
      const {
        t: kV
      } = (0, YV.D)(), iV = (0, tV.j)(FV), lV = (0, AV.C)(GV);
      return (0, TV.jsxs)(QV.e, {
        level: 3,
        surface: "hud",
        className: yV()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === GV,
          Pulse: iV <= 10
        }),
        children: [null !== lV && (0, TV.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, TV.jsx)(OV.e, {
            itemName: lV,
            amount: 0
          })
        }), null === lV && (0, TV.jsx)(RV.e, {
          name: (0, AV.B)(GV),
          className: "BedwarsPhaseIcon"
        }), (0, TV.jsx)("span", {
          children: (0, AV.i)(kV, GV)
        }), (0, TV.jsx)("b", {
          children: (0, tV.d)(iV)
        })]
      })
    }

    function XG(VV) {
      let {
        matchEvent: GV,
        endsAt: FV
      } = VV;
      const {
        t: kV
      } = (0, YV.D)(), iV = (0, tV.j)(FV), [lV, fV, , KV, IV] = GV, dV = kV(`${AV.e}matchEvent_${lV}`), XV = "running" === fV;
      return (0, TV.jsxs)(QV.e, {
        level: 3,
        surface: "hud",
        className: yV()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !XV && iV <= 10
        }),
        style: {
          "--event": IV
        },
        children: [(0, TV.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, TV.jsx)(hV.c, {
            icon: KV,
            style: {
              color: IV,
              fontSize: "1em"
            }
          })
        }), !XV && (0, TV.jsx)("span", {
          children: kV(`${AV.e}matchEventIn`, {
            name: dV
          })
        }), XV && (0, TV.jsxs)(TV.Fragment, {
          children: [(0, TV.jsx)("span", {
            className: "BedwarsEventName",
            children: dV
          }), (0, TV.jsx)(RV.e, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, TV.jsx)("span", {
            className: "BedwarsEventSafe",
            children: kV(`${AV.e}bedsSafe`)
          })]
        }), (0, TV.jsx)("b", {
          children: (0, tV.d)(iV)
        })]
      })
    }

    function MG(VV) {
      let {
        endsAt: GV
      } = VV;
      const {
        t: FV
      } = (0, YV.D)(), kV = (0, tV.j)(GV);
      return (0, TV.jsxs)(QV.e, {
        level: 3,
        surface: "hud",
        className: yV()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== GV && kV <= 10
        }),
        children: [(0, TV.jsx)(RV.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, TV.jsx)("span", {
          children: FV(0 === GV ? `${AV.e}arenaCollapsing` : `${AV.e}arenaCollapse`)
        }), 0 !== GV && (0, TV.jsx)("b", {
          children: (0, tV.d)(kV)
        })]
      })
    }
    const LG = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, AV.f)("Red"),
      title: "\xa0",
      sub: ""
    };

    function jG(VV) {
      let {
        toast: GV,
        sizer: FV = !1
      } = VV;
      const {
        accent: kV,
        iconItem: iV,
        icon: lV = "arrow-up",
        title: fV,
        sub: KV
      } = GV, IV = "team" in kV ? kV.team : null;
      return (0, TV.jsxs)(QV.e, {
        level: 3,
        surface: "hud",
        className: yV()("BedwarsToast SmallTextBold", "tone" in kV ? kV.tone : "Team", {
          BedwarsToastSizer: FV
        }),
        style: null === IV ? void 0 : (0, AV.q)(IV),
        "aria-hidden": FV || void 0,
        children: [null !== iV && (0, TV.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, TV.jsx)(OV.e, {
            itemName: iV,
            amount: 0
          })
        }), null === iV && (0, TV.jsx)(RV.e, {
          name: lV,
          className: "BedwarsToastIcon"
        }), (0, TV.jsx)("span", {
          className: "BedwarsToastTitle",
          children: fV
        }), "" !== KV && (0, TV.jsx)("span", {
          className: "BedwarsToastSub",
          children: KV
        })]
      })
    }
    var RG = FV(1428),
      eG = FV(4304),
      gG = FV(42367),
      YG = FV(65321);
    const wG = "BedwarsWalletAboveBars";
    let oG = 1;

    function OG() {
      const VV = (0, eG.l)("currencyAmounts");
      return VV ? (0, TV.jsx)(gG.f, {
        placement: "statBars",
        children: (0, TV.jsx)(tG, {
          currencies: VV
        })
      }) : null
    }

    function tG(VV) {
      let {
        currencies: GV
      } = VV;
      const [FV, iV] = (0, kV.useState)(null), [lV, fV] = (0, kV.useState)(null), KV = function(VV, GV) {
        const [FV, iV] = (0, kV.useState)(!1);
        return (0, kV.useLayoutEffect)((() => {
          const FV = null === VV || void 0 === VV ? void 0 : VV.closest(".BottomScreenStatBarList");
          if (!VV || !GV || !FV) return;
          const kV = () => {
            const kV = FV.getBoundingClientRect(),
              lV = FV.querySelector(".BottomScreenStatBarWrapper"),
              fV = kV.left + GV.getBoundingClientRect().width,
              KV = lV ? lV.getBoundingClientRect().left - 8 : kV.right;
            iV(KV - fV < VV.scrollWidth)
          };
          kV();
          const lV = new ResizeObserver(kV);
          lV.observe(FV), lV.observe(VV), lV.observe(GV);
          const fV = new MutationObserver(kV);
          return fV.observe(FV, {
            childList: !0
          }), () => {
            lV.disconnect(), fV.disconnect()
          }
        }), [VV, GV]), (0, kV.useEffect)((() => (document.body.classList.toggle(wG, FV), () => {
          document.body.classList.remove(wG)
        })), [FV]), FV
      }(FV, lV), dV = function(VV) {
        const GV = (0, jV.g)("inventory", AV.u),
          FV = (0, kV.useRef)(!1);
        null === GV ? FV.current = !1 : !FV.current && (0, AV.y)(VV, GV) && (FV.current = !0);
        const iV = FV.current ? GV : null;
        return (0, kV.useMemo)((() => (0, AV.H)(VV, iV)), [VV, iV])
      }(GV), XV = function(VV) {
        var GV, FV;
        const iV = (0, RG.l)((0, MV.k)(), IV.j.SHOP),
          [lV, fV] = (0, kV.useState)([]),
          KV = (0, kV.useRef)({}),
          yV = (0, kV.useRef)({}),
          dV = (0, kV.useRef)(0);
        (0, kV.useEffect)((() => {
          let GV = !1;
          for (const kV of AV.d) {
            const lV = VV[kV],
              fV = KV.current[kV];
            var FV;
            if (KV.current[kV] = lV, void 0 !== fV && lV > fV && !iV) yV.current[kV] = (null !== (FV = yV.current[kV]) && void 0 !== FV ? FV : 0) + lV - fV, GV = !0
          }
          GV && (window.clearTimeout(dV.current), dV.current = window.setTimeout((() => {
            const VV = performance.now(),
              GV = AV.d.flatMap((GV => {
                var FV;
                const kV = null !== (FV = yV.current[GV]) && void 0 !== FV ? FV : 0;
                return kV > 0 ? [{
                  id: oG++,
                  currency: GV,
                  amount: kV,
                  until: VV + 1200
                }] : []
              }));
            yV.current = {}, fV((FV => [...FV.filter((GV => {
              let {
                until: FV
              } = GV;
              return FV > VV
            })), ...GV]))
          }), 600))
        }), [VV, iV]), (0, kV.useEffect)((() => () => {
          window.clearTimeout(dV.current)
        }), []);
        const XV = performance.now(),
          LV = lV.filter((VV => {
            let {
              until: GV
            } = VV;
            return GV > XV
          }));
        return (0, YG.c)(null !== (GV = null === (FV = LV[0]) || void 0 === FV ? void 0 : FV.until) && void 0 !== GV ? GV : 0), LV
      }((0, kV.useMemo)((() => (0, AV.H)(GV, null)), [GV]));
      return (0, TV.jsxs)(TV.Fragment, {
        children: [(0, TV.jsx)("span", {
          ref: fV,
          className: "BedwarsWalletReach"
        }), (0, TV.jsx)("div", {
          ref: iV,
          className: yV()("BedwarsWallet", {
            AboveBars: KV
          }),
          children: AV.d.map((VV => {
            const GV = dV[VV];
            return (0, TV.jsxs)(QV.e, {
              level: 3,
              surface: "hud",
              className: yV()("BedwarsWalletChip", {
                Zero: 0 === GV
              }),
              children: [(0, TV.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, TV.jsx)(OV.e, {
                  itemName: VV,
                  amount: 0
                })
              }), (0, TV.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: GV
              }), XV.filter((GV => GV.currency === VV)).map((VV => (0, TV.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${VV.amount}`
              }, VV.id)))]
            }, VV)
          }))
        })]
      })
    }
    var qG = FV(42401),
      AG = FV(65323);
    const TG = {
      shown: null,
      waiting: []
    };

    function cG(VV) {
      if (VV.length <= 4) return VV;
      const GV = VV.reduce(((VV, GV) => GV.at < VV.at ? GV : VV));
      return VV.filter((VV => VV !== GV))
    }
    let pG = 1;

    function aG(VV, GV) {
      var FV, iV;
      const {
        t: lV
      } = (0, YV.D)(), fV = (0, oV.s)(), KV = (0, oV.l)(), [yV, IV] = (0, kV.useState)(TG), dV = (0, kV.useRef)(0), XV = (0, kV.useRef)(0);
      (0, kV.useEffect)((() => {
        if (GV) return () => {
          XV.current = performance.now()
        }
      }), [GV]);
      const [, MV] = (0, kV.useReducer)((VV => VV + 1), 0), [LV, RV] = (0, kV.useState)(new Map), [eV, gV] = (0, kV.useState)(null), [wV, OV] = (0, kV.useState)(null), tV = (0, kV.useRef)(null);
      tV.current ??= BG(VV.get("hud"));
      const qV = VV => {
        const GV = performance.now();
        IV((FV => function(VV, GV) {
          return {
            ...VV,
            waiting: cG([...VV.waiting, GV])
          }
        }(FV, {
          ...VV,
          id: pG++,
          at: GV
        })))
      };
      (0, qG.c)((() => {
        const VV = performance.now(),
          GV = dV.current <= VV;
        dV.current = VV + 4e3, GV && MV()
      }));
      const TV = VV => {
          RV((GV => new Map(GV).set(VV, performance.now() + 1600)))
        },
        pV = (0, kV.useRef)(null);
      (0, jV.c)("localPlayerAliveSet", (GV => {
        var FV;
        if (!GV) return void(pV.current ??= performance.now());
        const kV = VV.get("death"),
          iV = pV.current;
        if (pV.current = null, null === iV || !kV || !(0, AG.e)(kV.at, iV)) return;
        const [, KV, yV, XV, MV, LV, , , jV] = kV.wire;
        if (jV || "match" !== (null === (FV = VV.get("hud").wire) || void 0 === FV ? void 0 : FV[0])) return;
        const RV = "player" === KV && "" !== yV,
          eV = {
            id: pG++,
            at: performance.now(),
            accent: RV ? {
              team: MV
            } : {
              tone: "Red"
            },
            iconItem: RV && "" !== LV ? LV : null,
            icon: "skull",
            title: RV ? lV("respawnPage:killedBy", {
              name: fV(XV)
            }) : aV(lV, KV),
            sub: RV ? LV : "" === XV ? "" : lV(`${cV}lastHitBy`, {
              name: fV(XV)
            })
          };
        dV.current = 0, IV((VV => function(VV, GV) {
          return {
            shown: {
              toast: GV,
              until: GV.at + 3e3
            },
            waiting: VV.waiting
          }
        }(VV, eV)))
      })), (0, NV.d)(vV("bedDestroyed"), (VV => {
        if (!VV) return;
        const [, GV, FV, , kV, , iV] = VV.wire;
        iV ? gV({
          until: performance.now() + 2500,
          value: VV.seq
        }) : (TV(GV), "phase" !== FV && qV({
          accent: {
            team: GV
          },
          iconItem: (0, AV.f)(GV),
          title: lV(`${AV.e}bedDestroyed`, {
            team: (0, AV.m)(lV, GV)
          }),
          sub: "" === kV ? "" : lV(`${AV.e}byPlayer`, {
            name: fV(kV)
          })
        }))
      })), (0, NV.d)(vV("teamEliminated"), (GV => {
        var FV;
        const kV = null === (FV = VV.get("hud").wire) || void 0 === FV ? void 0 : FV[3];
        if (!GV || GV.wire[1] === kV) return;
        const iV = GV.wire[1];
        TV(iV), qV({
          accent: {
            team: iV
          },
          iconItem: (0, AV.f)(iV),
          title: lV(`${AV.e}teamEliminated`, {
            team: (0, AV.m)(lV, iV)
          }),
          sub: ""
        })
      })), (0, NV.d)(vV("finalKills"), (VV => {
        const GV = VV.at(-1);
        GV && GV.wire[1] === KV && OV({
          until: performance.now() + 1800,
          value: {
            id: GV.seq,
            victimName: fV(GV.wire[5])
          }
        })
      })), (0, NV.d)(vV("upgrade"), (VV => {
        if (!VV) return;
        const [, GV, FV, kV, iV] = VV.wire;
        if (GV === KV) return;
        const yV = (0, AV.r)(lV, kV, iV);
        qV({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === GV ? lV(`${AV.e}upgradeFree`, {
            upgrade: yV
          }) : lV(`${AV.e}upgradeBought`, {
            name: fV(FV),
            upgrade: yV
          }),
          sub: ""
        })
      })), (0, NV.d)(vV("hud"), (VV => {
        var GV;
        const FV = BG(VV),
          kV = performance.now();
        if ("match" === (null === (GV = VV.wire) || void 0 === GV ? void 0 : GV[0]))
          for (const [fV, KV] of null !== (iV = tV.current) && void 0 !== iV ? iV : []) {
            var iV;
            !FV.has(fV) && KV <= kV + 2e3 && qV({
              accent: {
                tone: "bedsGone" === fV ? "Red" : "Cyan"
              },
              iconItem: (0, AV.C)(fV),
              title: (0, AV.i)(lV, fV),
              sub: lV(`${AV.e}phaseReached_${fV}`)
            })
          }
        tV.current = FV
      }));
      const BV = performance.now(),
        mV = dV.current > BV,
        DV = mV || GV,
        {
          shown: CV
        } = yV,
        UV = null !== CV && CV.until > BV;
      (0, kV.useEffect)((() => {
        const VV = performance.now();
        IV((FV => function(VV, GV, FV) {
          const {
            shown: kV,
            waiting: iV
          } = VV, lV = null !== kV && kV.until > GV;
          if (FV > GV) return lV ? {
            shown: null,
            waiting: cG([kV.toast, ...iV])
          } : VV;
          if (lV) return VV;
          const fV = iV.filter((VV => {
            let {
              at: kV
            } = VV;
            return GV - Math.max(kV, FV) < 15e3
          }));
          if (0 === fV.length) return null === kV && 0 === iV.length ? VV : TG;
          const [KV, ...yV] = fV;
          return {
            shown: {
              toast: KV,
              until: GV + (yV.length > 0 ? 2e3 : 3e3)
            },
            waiting: yV
          }
        }(FV, VV, GV ? 1 / 0 : Math.max(dV.current, XV.current))))
      }), [yV, UV, mV, GV]);
      const JV = new Map([...LV].filter((VV => {
          let [, GV] = VV;
          return GV > BV
        }))),
        EV = [UV ? CV.until : 0, ...JV.values(), null !== (FV = null === eV || void 0 === eV ? void 0 : eV.until) && void 0 !== FV ? FV : 0, null !== (iV = null === wV || void 0 === wV ? void 0 : wV.until) && void 0 !== iV ? iV : 0, mV && yV.waiting.length > 0 ? dV.current : 0].filter((VV => VV > BV));
      return (0, YG.c)(EV.length > 0 ? Math.min(...EV) : 0), {
        toast: UV && !DV ? CV.toast : null,
        flashes: JV,
        bedLost: eV && eV.until > BV ? eV.value : null,
        stamp: wV && wV.until > BV ? wV.value : null
      }
    }

    function BG(VV) {
      var GV, FV;
      return new Map((null !== (GV = null === (FV = VV.wire) || void 0 === FV ? void 0 : FV[6]) && void 0 !== GV ? GV : []).map(((GV, FV) => {
        let [kV] = GV;
        return [kV, VV.scheduleAt[FV]]
      })))
    }

    function mG(VV) {
      let {
        store: GV,
        mode: FV
      } = VV;
      const iV = (0, qV.h)(GV, "hud"),
        lV = (0, oV.o)(),
        [fV, KV] = (0, kV.useState)(!1),
        yV = aG(GV, fV),
        {
          t: IV
        } = (0, YV.D)();
      ! function(VV, GV) {
        (0, kV.useEffect)((() => (0, zV.t)({
          mark: (FV, kV) => function(VV, GV, FV, kV) {
            const iV = null === GV.victim.id ? (0, AV.E)(GV.withItem) : null;
            if (null !== iV) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: kV(`${AV.e}bedRow`, {
                team: (0, AV.m)(kV, iV)
              })
            };
            const lV = GV.killer.id !== GV.victim.id && VV.get("leaderboard").some((VV => {
              let [FV] = VV;
              return FV === GV.killer.id
            }));
            return VV.get("finalKills").some((VV => {
              let {
                at: kV,
                wire: iV
              } = VV;
              return iV[4] === GV.victim.id && (!lV || iV[1] === GV.killer.id) && Math.abs(kV - FV) < 1e3
            })) ? {
              tag: kV(`${AV.e}finalTag`),
              className: null,
              victimName: null
            } : null
          }(VV, FV, kV, GV)
        })), [VV, GV]), (0, NV.d)(vV("finalKills"), zV.m)
      }(GV, IV);
      const dV = iV.wire;
      if (!dV || "match" !== dV[0] || lV) return null;
      const XV = dV[4];
      return (0, TV.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, TV.jsx)(yG, {
          hud: iV,
          wire: dV,
          moments: yV,
          matchEvents: FV.matchEvents,
          onToastsUnder: KV
        }), !XV && (0, TV.jsxs)(TV.Fragment, {
          children: [FV.wallet && (0, TV.jsx)(OG, {}), (0, TV.jsx)(fG, {
            moments: yV
          })]
        })]
      })
    }
    var DG = FV(65331),
      CG = FV(39508),
      UG = FV(65339);

    function JG(VV) {
      var GV;
      let {
        store: FV,
        state: kV,
        noTierLossKey: iV
      } = VV;
      const {
        t: lV
      } = (0, YV.D)(), fV = (0, oV.s)(), KV = (0, AG.i)((0, qV.h)(FV, "death"), kV.alive), IV = (0, qV.h)(FV, "hud").wire, dV = mV(FV);
      (0, CG.f)(kV.showing);
      const [, XV = "other", MV = "", LV = "", jV = "", RV = "", eV = []] = null !== KV && void 0 !== KV ? KV : [], gV = "player" === XV && "" !== MV, wV = null === IV || void 0 === IV || null === (GV = IV[5].find((VV => {
        let [GV] = VV;
        return GV === IV[3]
      }))) || void 0 === GV ? void 0 : GV[1], tV = gV && (0, TV.jsxs)(TV.Fragment, {
        children: [RV && (0, TV.jsxs)(TV.Fragment, {
          children: [(0, TV.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, TV.jsx)(OV.e, {
              itemName: RV,
              amount: 0
            })
          }), (0, TV.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: RV
          }), (0, TV.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, TV.jsx)(CV, {
          team: jV
        }), (0, TV.jsx)("span", {
          children: (0, AV.m)(lV, jV)
        })]
      }), pV = !gV && "" !== LV && lV(`${cV}lastHitBy`, {
        name: fV(LV)
      });
      return (0, TV.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: gV ? (0, AV.q)(jV) : void 0,
        children: [dV && (0, TV.jsx)(QV.e, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, TV.jsx)(DV, {
            result: dV
          })
        }), (0, TV.jsx)(UG.b, {
          killerId: gV ? MV : null,
          eyebrow: gV && lV(`${cV}killedBy`),
          title: gV ? fV(LV) : aV(lV, XV),
          detail: tV || pV,
          state: kV
        }), (0, TV.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [IV && wV && (0, TV.jsxs)(QV.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: yV()("BedwarsDeathChip SmallTextBold", "gone" === wV ? "Bad" : "Good"),
            children: [(0, TV.jsx)(CV, {
              team: IV[3],
              gone: "gone" === wV
            }), lV("gone" === wV ? `${cV}bedGoneLastLife` : `${cV}bedSafe`)]
          }), KV && eV.map((VV => (0, TV.jsx)(EG, {
            loss: VV
          }, VV[0]))), KV && 0 === eV.length && (0, TV.jsx)(QV.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: lV(`${cV}${iV}`)
          })]
        }), (0, TV.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: kV.status
        })]
      })
    }

    function EG(VV) {
      let {
        loss: [GV, FV, kV]
      } = VV;
      const {
        t: iV
      } = (0, YV.D)();
      return (0, TV.jsxs)(QV.e, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== kV && (0, TV.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, TV.jsx)(OV.e, {
            itemName: `${kV} ${GV}`,
            amount: 0
          })
        }), iV(`${cV}tool_${GV}`), ": ", (0, TV.jsx)("s", {
          children: FV
        }), "" !== kV && ` \u2192 ${kV}`]
      })
    }

    function uG(VV) {
      var GV;
      let {
        store: FV,
        actions: iV,
        showing: lV
      } = VV;
      const {
        t: fV
      } = (0, YV.D)(), KV = (0, qV.h)(FV, "hud").wire, yV = (0, qV.h)(FV, "eliminations"), IV = (0, qV.h)(FV, "leaderboard"), dV = mV(FV), XV = (0, oV.l)(), [MV, LV] = (0, kV.useState)(null);
      (0, kV.useLayoutEffect)((() => {
        const VV = null === MV || void 0 === MV ? void 0 : MV.parentElement;
        if (!MV || !VV) return;
        const GV = () => {
          VV.style.setProperty("--bwCardWidth", `${MV.offsetWidth+1}px`);
          const GV = [...VV.querySelectorAll(".RespawnActionLabel")].some((VV => VV.offsetHeight > 1.6 * parseFloat(getComputedStyle(VV).fontSize)));
          VV.classList.toggle("BedwarsEliminatedWrapped", GV)
        };
        GV();
        const FV = new ResizeObserver(GV);
        FV.observe(MV), FV.observe(VV);
        const kV = VV.querySelector(".BedwarsEliminatedActions");
        return kV && FV.observe(kV), () => {
          FV.disconnect()
        }
      }), [MV]);
      const jV = null !== KV && (null !== dV || "match" === KV[0] && KV[4]) && "" !== KV[3];
      if ((0, CG.f)(lV && jV), !KV || !jV) return (0, TV.jsx)(TV.Fragment, {
        children: iV
      });
      const eV = KV[3],
        gV = null === (GV = yV.find((VV => VV.wire[1] === eV))) || void 0 === GV ? void 0 : GV.wire,
        wV = IV.find((VV => VV[0] === XV));
      return (0, TV.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, TV.jsxs)(QV.e, {
          level: 3,
          surface: "panel",
          ref: LV,
          className: "BedwarsEliminatedCard",
          children: [dV && (0, TV.jsx)(DV, {
            result: dV
          }), !dV && (0, TV.jsxs)(TV.Fragment, {
            children: [(0, TV.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, TV.jsx)(RV.e, {
                name: "skull"
              }), fV(`${cV}eliminated`)]
            }), (0, TV.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [gV && (0, TV.jsxs)(TV.Fragment, {
                children: ["#", gV[2], " ", (0, TV.jsx)("span", {
                  children: fV(`${cV}ofTeams`, {
                    teams: String(gV[3])
                  })
                })]
              }), !gV && (0, TV.jsx)("span", {
                children: fV(`${cV}teamPlaysOn`)
              })]
            })]
          }), wV && (0, TV.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, TV.jsx)(oV.i, {
              surface: "card",
              value: String(wV[4]),
              label: fV(`${cV}finalKills`)
            }), (0, TV.jsx)(oV.i, {
              surface: "card",
              value: String(wV[5]),
              label: fV(`${cV}bedsBroken`)
            }), (0, TV.jsx)(oV.i, {
              surface: "card",
              value: String(wV[3]),
              label: fV(`${cV}kills`)
            })]
          })]
        }), (0, TV.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: iV
        })]
      })
    }
    var rG = FV(3032),
      ZG = FV(39492),
      WG = FV(6673),
      vG = FV(42371),
      SG = FV(39246),
      PG = FV(7017),
      HG = FV(65348);

    function nG(VV) {
      var GV;
      let {
        store: FV
      } = VV;
      const iV = (0, qV.h)(FV, "roundEnd"),
        [lV, , , fV = ""] = null !== (GV = (0, qV.h)(FV, "hud").wire) && void 0 !== GV ? GV : [],
        KV = (0, jV.i)("localPlayerAlive"),
        yV = (0, tV.j)(iV.lobbyAt),
        IV = (0, oV.o)(),
        [dV, XV] = (0, kV.useState)(0),
        {
          isUiHidden: MV
        } = (0, bV.l)(["isUiHidden"]),
        LV = !1 === (0, WG.g)(),
        RV = "roundEnd" === iV.wire[0] && "ended" === lV && KV && yV > 0 && !IV && dV !== iV.lobbyAt && !MV && LV;
      return (0, CG.t)(RV), (0, TV.jsx)(SG.b, {
        showing: RV,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === iV.wire[0] && (0, TV.jsx)(xG, {
          wire: iV.wire,
          myTeam: fV,
          secondsLeft: yV,
          close: () => {
            XV(iV.lobbyAt)
          }
        })
      })
    }

    function xG(VV) {
      let {
        wire: GV,
        myTeam: FV,
        secondsLeft: iV,
        close: lV
      } = VV;
      const {
        t: fV
      } = (0, YV.D)(), KV = (0, vG.b)(), IV = (0, ZG.e)(), [dV] = (0, kV.useState)((() => performance.now())), XV = (0, CG.l)(dV), [, MV, , LV, jV, eV, wV, OV, tV, qV] = GV;
      return (0, TV.jsx)(PG.d, {
        close: lV,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, TV.jsxs)("section", {
          className: yV()("BedwarsResults", "win" === MV ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, TV.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, TV.jsx)(oV.f, {
              children: BV(fV, GV)
            }), "spectated" !== MV && "" !== LV && (0, TV.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, AV.q)(LV),
              children: fV(`${cV}teamWins`, {
                team: (0, AV.m)(fV, LV)
              })
            })]
          }), (0, TV.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [eV && (0, TV.jsx)(sG, {
              mvp: eV
            }), "spectated" !== MV && (0, TV.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, TV.jsx)(oV.i, {
                surface: "hud",
                value: String(OV),
                label: fV(`${cV}finalKills`)
              }), (0, TV.jsx)(oV.i, {
                surface: "hud",
                value: String(tV),
                label: fV(`${cV}bedsBroken`)
              }), (0, TV.jsx)(oV.i, {
                surface: "hud",
                value: String(wV),
                label: fV(`${cV}kills`)
              })]
            }), jV.length > 0 && (0, TV.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: jV.map((VV => (0, TV.jsx)(NG, {
                entry: VV,
                mine: VV[0] === FV && "spectated" !== MV
              }, VV[0])))
            })]
          }), (0, TV.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, TV.jsxs)(gV.N, {
              onClick: rG.d,
              disabled: !XV,
              touchPressOn: "pointerup",
              children: [(0, TV.jsx)(RV.e, {
                name: "door-open"
              }), " ", fV(`${cV}leave`)]
            }), (0, TV.jsx)(gV.d, {
              onClick: lV,
              disabled: !XV,
              touchPressOn: "pointerup",
              children: fV("sessionBasedGame:stayInLobby")
            }), (0, TV.jsxs)(gV.h, {
              className: "BedwarsResultsPlayAgain",
              onClick: KV,
              disabled: !XV,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, TV.jsx)(HG.d, {
                secondsLeft: iV,
                totalSeconds: Math.round(qV / 1e3),
                done: !1
              }), fV("respawnPage:playAgain")]
            })]
          }), null !== IV && (0, TV.jsx)(ZG.c, {
            offer: IV
          })]
        })
      })
    }

    function sG(VV) {
      let {
        mvp: [GV, FV, kV, , , iV, lV]
      } = VV;
      const {
        t: fV
      } = (0, YV.D)(), KV = (0, oV.s)();
      return (0, TV.jsxs)(QV.e, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, AV.q)(kV),
        children: [(0, TV.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, TV.jsx)(RV.e, {
            name: "crown"
          })
        }), (0, TV.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, TV.jsx)(oV.b, {
            playerId: GV
          })
        }), (0, TV.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: fV(`${cV}mvp`)
        }), (0, TV.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: KV(FV)
        }), (0, TV.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: fV(`${cV}mvpStats`, {
            finalKills: String(iV),
            beds: String(lV)
          })
        })]
      })
    }

    function NG(VV) {
      let {
        entry: [GV, FV],
        mine: kV
      } = VV;
      const {
        t: iV
      } = (0, YV.D)();
      return (0, TV.jsxs)("li", {
        className: yV()("BedwarsResultsPlace SmallTextBold", {
          Mine: kV
        }),
        style: (0, AV.q)(GV),
        children: [(0, TV.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", FV]
        }), (0, TV.jsx)(CV, {
          team: GV
        }), (0, TV.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, AV.m)(iV, GV)
        })]
      })
    }

    function zG(VV) {
      var GV, FV;
      let {
        store: iV,
        mode: fV
      } = VV;
      const KV = "lobby" !== (null !== (GV = null === (FV = (0, qV.h)(iV, "hud").wire) || void 0 === FV ? void 0 : FV[0]) && void 0 !== GV ? GV : "lobby");
      return (0, DG.e)(KV), (0, kV.useEffect)((() => {
        const VV = (0, lV.P)((VV => (0, TV.jsx)(JG, {
            store: iV,
            state: VV,
            noTierLossKey: fV.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          GV = (0, lV.G)(((VV, GV) => (0, TV.jsx)(uG, {
            store: iV,
            actions: VV,
            showing: GV
          })));
        return () => {
          VV(), GV()
        }
      }), [iV, fV.noTierLossKey]), (0, TV.jsx)(nG, {
        store: iV
      })
    }

    function bG(VV) {
      return (0, TV.jsxs)(TV.Fragment, {
        children: [(0, TV.jsx)(mG, {
          ...VV
        }), (0, TV.jsx)(zG, {
          ...VV
        }), (0, TV.jsx)(xV, {
          ...VV
        })]
      })
    }
    const hG = "BedwarsUi";
    class QG {
      constructor(VV) {
        this.mode = VV, this.store = new SV, this.votes = null, this.unregisterUi = null
      }
      open(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(hG);
        const FV = (0, fV.i)(VV);
        this.votes = FV, this.unregisterUi = (0, lV.Q)((0, kV.createElement)(kV.Fragment, null, (0, kV.createElement)(bG, {
          store: this.store,
          votes: FV,
          mode: this.mode
        }), GV), {
          content: (0, kV.createElement)(UV, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var VV, GV;
        document.body.classList.remove(hG), null === (VV = this.unregisterUi) || void 0 === VV || VV.call(this), this.unregisterUi = null, null === (GV = this.votes) || void 0 === GV || GV.dispose(), this.votes = null
      }
      WX(VV, GV) {
        if (this.store.WX(VV, GV) && VV === iV) {
          var FV;
          const VV = this.store.get("lobby").wire;
          null === (FV = this.votes) || void 0 === FV || FV.onCards("lobby" === VV[0] ? VV[7] : [])
        }
      }
    }
  },
  39306: (VV, GV, FV) => {
    FV.d(GV, {
      B: () => LV,
      C: () => MV,
      E: () => yV,
      F: () => dV,
      H: () => YV,
      d: () => lV,
      e: () => iV,
      f: () => KV,
      i: () => XV,
      m: () => IV,
      q: () => fV,
      r: () => RV,
      u: () => eV,
      y: () => wV
    });
    var kV = FV(169);
    const iV = "bedwarsHud:",
      lV = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function fV(VV) {
      if ("" !== VV) return {
        "--team": (0, kV.I)(VV),
        "--teamText": (0, kV.M)(VV)
      }
    }

    function KV(VV) {
      return `${(0,kV.E)(VV)} Bed`
    }

    function yV(VV) {
      const GV = /^_?(\w+) Bed$/.exec(VV);
      return GV ? (0, kV.w)(GV[1]) : null
    }

    function IV(VV, GV) {
      return VV(`${iV}team_${GV}`)
    }

    function dV(VV, GV) {
      return [...VV.filter((VV => {
        let [FV] = VV;
        return FV === GV
      })), ...VV.filter((VV => {
        let [FV] = VV;
        return FV !== GV
      }))]
    }

    function XV(VV, GV) {
      return VV(`${iV}phase_${GV}`)
    }

    function MV(VV) {
      switch (VV) {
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

    function LV(VV) {
      return "slowerRespawns" === VV ? "hourglass" : "shield-halved"
    }
    const jV = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function RV(VV, GV, FV) {
      return jV.has(GV) ? VV(`${iV}upgrade_${GV}`, {
        level: (0, kV.A)(FV)
      }) : VV("alarm" === GV && FV >= 2 ? `${iV}upgrade_recallAlarm` : `${iV}upgrade_${GV}`)
    }

    function eV(VV) {
      return VV.chest ? null : lV.map((GV => {
        let FV = 0;
        for (const iV of VV.player) {
          var kV;
          if ((null === iV || void 0 === iV ? void 0 : iV.name) === GV) FV += null !== (kV = iV.amount) && void 0 !== kV ? kV : 1
        }
        return FV
      })).join(",")
    }

    function gV(VV) {
      return VV.split(",").map(Number)
    }

    function YV(VV, GV) {
      const FV = null === GV ? void 0 : gV(GV);
      return Object.fromEntries(lV.map(((GV, kV) => {
        var iV;
        const lV = VV[GV],
          fV = null !== (iV = null === lV || void 0 === lV ? void 0 : lV.amount) && void 0 !== iV ? iV : 0,
          KV = null === lV || void 0 === lV ? void 0 : lV.inventoryAmount;
        return [GV, FV && void 0 !== KV ? Math.max(0, fV + FV[kV] - KV) : fV]
      })))
    }

    function wV(VV, GV) {
      const FV = gV(GV);
      return lV.every(((GV, kV) => {
        var iV;
        return (null === (iV = VV[GV]) || void 0 === iV ? void 0 : iV.inventoryAmount) === FV[kV]
      }))
    }
  },
  65248: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(169),
      iV = FV(42640);
    const lV = ["Leaf Bed", "_Leaf Bed Head", ...kV.oc.flatMap((VV => [`${VV} Bed`, `_${VV} Bed Head`, `${VV} Strongbed`, `_${VV} Strongbed Head`]))];

    function fV() {
      let VV;
      return {
        onCreate(GV) {
          VV = GV
        },
        altVetoBlocks: lV,
        onPlayerAttemptAltAction(GV, FV, kV, lV, fV, KV) {
          var yV, IV;
          if ((0, iV.b)(VV.getMetaInfo(fV).rootName) && (!VV.isEntityInteractable(KV) && (function(VV) {
              return "CubeBlock" === VV || "SlabBlock" === VV || "StairsBlock" === VV
            }(IV = null === (yV = VV.uE(GV)) || void 0 === yV ? void 0 : yV.typeObj.type) || "TwoDBlock" === IV))) return "preventAction"
        }
      }
    }
  },
  42640: (VV, GV, FV) => {
    function kV(VV) {
      return VV.includes("Leaf Bed")
    }

    function iV(VV) {
      return / Bed(?: Head)?(?:\||$)/.test(VV) && !kV(VV)
    }

    function lV(VV) {
      return VV.includes(" Strongbed")
    }

    function fV(VV) {
      return kV(VV) || iV(VV) || lV(VV)
    }
    FV.d(GV, {
      b: () => fV,
      f: () => kV,
      h: () => lV,
      k: () => iV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);