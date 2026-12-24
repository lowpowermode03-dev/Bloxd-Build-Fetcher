export const id = 34;
export const ids = [34];
export const modules = {
  39508: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(80);

    function Ri(ii, ui) {
      (0, ei.useLayoutEffect)((() => {
        if (!ui) return;
        const Ui = document.documentElement.classList;
        return Ui.add(ii), () => {
          Ui.remove(ii)
        }
      }), [ii, ui])
    }
  },
  65732: (ii, ui, Ui) => {
    function ei(ii, ui, Ui) {
      var ei;
      const {
        width: Ri,
        height: Wi
      } = Ui, mi = null !== (ei = ii.text) && void 0 !== ei ? ei : ii, li = (mi.x / 100 - .5) * Ri, Gi = (mi.y / 100 - .5) * Wi, Ii = Ri / 2 - ui.x;
      if (null !== ii.text && Math.abs(li) <= Ii && Gi >= ui.top - Wi / 2 && Gi <= Wi / 2 - ui.bottom) return {
        x: mi.x,
        y: mi.y
      };
      const vi = Math.min(0 === li ? 1 / 0 : Ii / Math.abs(li), Gi > 0 ? (Wi / 2 - ui.bottom) / Gi : Gi < 0 ? (ui.top - Wi / 2) / Gi : 1 / 0);
      return !Number.isFinite(vi) || vi < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + li * vi / Ri * 100,
        y: 50 + Gi * vi / Wi * 100
      }
    }
    Ui.d(ui, {
      c: () => ei
    })
  },
  66065: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => wu
    });
    let ei = function(ii) {
      return ii[ii.Info = 0] = "Info", ii[ii.Own = 1] = "Own", ii[ii.Present = 2] = "Present", ii[ii.Urgent = 3] = "Urgent", ii
    }({});
    const Ri = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      Wi = 2.5,
      mi = 1500,
      li = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Gi = Ui(80),
      Ii = Ui(4573),
      vi = Ui(65815),
      Si = Ui(65821),
      Pi = Ui(1320),
      Di = Ui.n(Pi),
      Zi = Ui(42352),
      Xi = Ui(1470),
      Qi = Ui(6929),
      zi = Ui(1928),
      Yi = Ui(39508),
      di = Ui(42359),
      si = Ui(31),
      Oi = Ui(45),
      ti = Ui(65367);
    const Ti = 180,
      qi = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function gi(ii, ui, Ui) {
      const [, , ...ei] = ii;
      return [ui, Ui, ...ei]
    }

    function ri(ii, ui, Ui) {
      const ei = JSON.stringify(ui.wire[1]),
        Ri = ii.waiting.filter((ii => JSON.stringify(ii.wire[1]) !== ei)),
        Wi = ui.wire[5],
        mi = Ri.findIndex((ii => ii.wire[5] < Wi)),
        li = -1 === mi ? [...Ri, ui] : [...Ri.slice(0, mi), ui, ...Ri.slice(mi)];
      if (li.length > 4) {
        const ii = li[li.length - 1].wire[5];
        li.splice(li.findIndex((ui => ui.wire[5] === ii)), 1)
      }
      const {
        plate: Gi
      } = ii, Ii = null !== Gi && Gi.until > Ui ? {
        ...Gi,
        until: Math.max(Ui, Math.min(Gi.until, ii.plateShownAt + 1800))
      } : Gi;
      return {
        ...ii,
        plate: Ii,
        waiting: li
      }
    }

    function ki(ii, ui) {
      let Ui = ii;
      if (Ui.big && ui >= Ui.big.until + Ti && (Ui = {
          ...Ui,
          big: null
        }), Ui.plate && ui < Ui.plate.until + Ti) return Ui;
      const ei = Ui.waiting.filter((ii => ui - ii.at < 8e3));
      if (0 === ei.length) return null === Ui.plate && 0 === Ui.waiting.length ? Ui : {
        ...Ui,
        plate: null,
        waiting: []
      };
      const [Ri, ...Wi] = ei, mi = Wi.length > 0 ? Math.min(Ri.wire[3], 1800) : Ri.wire[3];
      return {
        ...Ui,
        plate: {
          ...Ri,
          until: ui + mi
        },
        plateShownAt: ui,
        waiting: Wi
      }
    }
    const ji = "fortsRoundChanged",
      ni = "fortsSelfChanged",
      Vi = "fortsToastChanged",
      Hi = "fortsMarkersChanged",
      Ei = "fortsRoundEndChanged",
      fi = "fortsFrozenByChanged",
      Ni = "fortsItemChanged",
      yi = "fortsBoardChanged",
      Ki = "fortsIntroChanged",
      ci = ["", !1, 0, 0, [], null],
      oi = "snowballFortsHintsSeen";

    function Fi() {
      var ii;
      return null !== (ii = Oi.i.getItem(oi)) && void 0 !== ii ? ii : []
    }

    function xi(ii) {
      var ui;
      const Ui = ii[1][0];
      return null !== (ui = Ri.find((ii => ii === Ui))) && void 0 !== ui ? ui : null
    }
    class ai {
      constructor() {
        this.round = {
          wire: ["none"],
          endsAt: 0,
          move: null
        }, this.self = {
          frozenEndsAt: 0,
          frozenMs: 1,
          thawing: !1,
          protectedEndsAt: 0
        }, this.toasts = qi, this.intro = {
          map: "",
          isNew: !1,
          modifier: "",
          key: 0,
          until: 0
        }, this.markers = [], this.markersAt = 0, this.roundEnd = {
          wire: ["none"],
          key: 0,
          closesAt: 0
        }, this.frozenBy = ["", 0, 0], this.item = {
          item: "",
          charges: 0,
          endsAt: 0,
          ms: 1
        }, this.board = {
          wire: ci,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(ii) {
        const ui = "round" === ii[0] && "starting" !== ii[5] ? (0, ti.b)(ii[4], this.round.endsAt) : 0;
        this.round = {
          wire: ii,
          endsAt: ui,
          move: this.lineMove(ii)
        }, "round" === ii[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === ii[0] && this.receiveBoard(ci), si.h.dS(ji, this.round, !0)
      }
      lineMove(ii) {
        const ui = this.round.wire;
        if ("round" !== ii[0] || "starting" === ii[5]) return null;
        if ("round" !== ui[0] || "starting" === ui[5] || ui[2] === ii[2]) return this.round.move;
        const Ui = ii[2] - ui[2],
          ei = Ui > 0 ? "Ice" : "Snow",
          Ri = Math.abs(Ui),
          Wi = performance.now(),
          mi = this.round.move,
          li = (null === mi || void 0 === mi ? void 0 : mi.gainer) === ei && Wi - this.moveAt < 100;
        return this.moveAt = Wi, {
          gainer: ei,
          rows: li ? mi.rows + Ri : Ri,
          key: ++this.moveKey
        }
      }
      receiveSelf(ii) {
        let [, , ui, Ui, ei] = ii;
        const Ri = performance.now(),
          Wi = this.self.frozenEndsAt > Ri;
        this.self = {
          frozenEndsAt: ui > 0 ? Ri + ui : 0,
          frozenMs: ui > 0 ? Wi ? this.self.frozenMs : ui : 1,
          thawing: Ui,
          protectedEndsAt: ei > 0 ? Ri + ei : 0
        }, si.h.dS(ni, this.self, !0)
      }
      receiveToast(ii) {
        const ui = this.unseenOnly(ii);
        ui && this.setToasts(function(ii, ui, Ui, Ri) {
          const Wi = {
            wire: ui,
            key: Ui,
            at: Ri,
            until: Ri + ui[3]
          };
          if ("big" === ui[0]) {
            if (ui[5] === ei.Urgent || Ri - ii.lastBigAt >= 15e3) {
              const {
                big: ui
              } = ii;
              return ki({
                ...null !== ui && ui.until - Ri > ui.wire[3] / 2 && ui.wire[5] !== ei.Urgent ? ri(ii, {
                  ...ui,
                  at: Ri,
                  wire: gi(ui.wire, "plate", ui.wire[1])
                }, Ri) : ii,
                big: Wi,
                lastBigAt: Ri
              }, Ri)
            }
            return ki(ri(ii, {
              ...Wi,
              wire: gi(ui, "plate", ui[1])
            }, Ri), Ri)
          }
          return ki(ri(ii, Wi, Ri), Ri)
        }(this.toasts, ui, ++this.toastKey, performance.now()))
      }
      receiveIntro(ii) {
        let [ui, Ui, ei, Ri] = ii;
        this.intro = {
          map: ui,
          isNew: Ui,
          modifier: ei,
          key: this.intro.key + 1,
          until: performance.now() + Ri
        }, si.h.dS(Ki, this.intro, !0)
      }
      receiveMarkers(ii) {
        this.markers = ii, this.markersAt = performance.now(), si.h.dS(Hi, this.markers, !0)
      }
      receiveRoundEnd(ii) {
        const ui = "roundEnd" === ii[0] ? performance.now() + ii[6] : 0;
        this.roundEnd = {
          wire: ii,
          key: this.roundEnd.key + 1,
          closesAt: ui
        }, si.h.dS(Ei, this.roundEnd, !0)
      }
      receiveItem(ii) {
        let [ui, Ui, ei, Ri] = ii;
        this.item = {
          item: ui,
          charges: Ui,
          endsAt: performance.now() + ei,
          ms: Math.max(1, Ri)
        }, si.h.dS(Ni, this.item, !0)
      }
      receiveBoard(ii) {
        this.board = {
          wire: ii,
          startsAt: (0, ti.b)(ii[2], this.board.startsAt)
        }, si.h.dS(yi, this.board, !0)
      }
      receiveFrozenBy(ii) {
        this.frozenBy = ii, si.h.dS(fi, this.frozenBy, !0)
      }
      unseenOnly(ii) {
        const ui = xi(ii);
        return ui && Fi().includes(ui) ? "warmGot" === ui ? gi(ii, ii[0], ["warmReady"]) : null : ii
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(ii) {
        var ui;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Ui
        } = ii;
        Ui && Ui.key !== (null === (ui = this.toasts.plate) || void 0 === ui ? void 0 : ui.key) && function(ii) {
          const ui = xi(ii),
            Ui = Fi();
          ui && !Ui.includes(ui) && Oi.i.setItem(oi, [...Ui, ui])
        }(Ui.wire), ii !== this.toasts && (this.toasts = ii, si.h.dS(Vi, this.toasts, !0));
        const ei = function(ii) {
          const ui = [ii.big, ii.plate].filter((ii => null !== ii)).map((ii => ii.until + Ti));
          return ui.length > 0 ? Math.min(...ui) : null
        }(ii);
        null !== ei && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(ki(this.toasts, performance.now()))
        }), Math.max(0, ei - performance.now())))
      }
    }
    const Ai = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Mi = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      bi = {
        elfSpeed: {
          name: "snowballFortsHud:modifierElfSpeed",
          detail: "snowballFortsHud:modifierElfSpeedDetail"
        },
        moonJump: {
          name: "snowballFortsHud:modifierMoonJump",
          detail: "snowballFortsHud:modifierMoonJumpDetail"
        },
        crateParty: {
          name: "snowballFortsHud:modifierCrateParty",
          detail: "snowballFortsHud:modifierCratePartyDetail"
        }
      },
      Ji = {
        snowdrift: {
          title: "snowballFortsHud:momentSnowdrift",
          detail: "snowballFortsHud:momentSnowdriftDetail"
        },
        crumble: {
          title: "snowballFortsHud:momentCrumble",
          detail: "snowballFortsHud:momentCrumbleDetail"
        },
        avalanche: {
          title: "snowballFortsHud:momentAvalanche",
          detail: "snowballFortsHud:momentAvalancheDetail"
        },
        sleighRun: {
          title: "snowballFortsHud:momentSleighRun",
          detail: "snowballFortsHud:momentSleighRunDetail"
        },
        hayDrop: {
          title: "snowballFortsHud:momentHayDrop",
          detail: "snowballFortsHud:momentHayDropDetail"
        },
        iceCracks: {
          title: "snowballFortsHud:momentIceCracks",
          detail: "snowballFortsHud:momentIceCracksDetail"
        },
        giftRun: {
          title: "snowballFortsHud:momentGiftRun",
          detail: "snowballFortsHud:momentGiftRunDetail"
        },
        sugarRush: {
          title: "snowballFortsHud:momentSugarRush",
          detail: "snowballFortsHud:momentRushDetail"
        },
        toyDelivery: {
          title: "snowballFortsHud:momentToyDelivery",
          detail: "snowballFortsHud:momentToyDeliveryDetail"
        },
        luggageDrop: {
          title: "snowballFortsHud:momentLuggageDrop",
          detail: "snowballFortsHud:momentLuggageDropDetail"
        },
        shake: {
          title: "snowballFortsHud:momentShake",
          detail: "snowballFortsHud:momentShakeDetail"
        },
        auroraRush: {
          title: "snowballFortsHud:momentAuroraRush",
          detail: "snowballFortsHud:momentRushDetail"
        },
        yetiStomp: {
          title: "snowballFortsHud:momentYetiStomp",
          detail: "snowballFortsHud:momentYetiStompDetail"
        },
        cookieDrop: {
          title: "snowballFortsHud:momentCookieDrop",
          detail: "snowballFortsHud:momentSleighRunDetail"
        },
        timber: {
          title: "snowballFortsHud:momentTimber",
          detail: "snowballFortsHud:momentTimberDetail"
        },
        mailRun: {
          title: "snowballFortsHud:momentMailRun",
          detail: "snowballFortsHud:momentMailRunDetail"
        },
        iceberg: {
          title: "snowballFortsHud:momentIceberg",
          detail: "snowballFortsHud:momentIcebergDetail"
        }
      },
      wi = {
        throw: ["snowballFortsHud:toastThrow", ""],
        blizzard: ["snowballFortsHud:toastBlizzard", "snowballFortsHud:toastBlizzardDetail"],
        suddenDeath: ["snowballFortsHud:toastSuddenDeath", "snowballFortsHud:toastSuddenDeathDetail"],
        buildHint: ["snowballFortsHud:toastBuildHint", "snowballFortsHud:toastBuildHintDetail"],
        hutThrow: ["snowballFortsHud:toastHutThrow", "snowballFortsHud:toastHutThrowDetail"],
        cantCross: ["snowballFortsHud:toastCantCross", "snowballFortsHud:toastCantCrossDetail"],
        buildOnYourSide: ["snowballFortsHud:toastBuildOnYourSide", "snowballFortsHud:toastBuildOnYourSideDetail"],
        friendFrozen: ["snowballFortsHud:toastFriendFrozen", "snowballFortsHud:toastFriendFrozenDetail"],
        warmGot: ["snowballFortsHud:toastWarmGot", "snowballFortsHud:toastWarmGotDetail"],
        fortDanger: ["snowballFortsHud:toastFortDanger", "snowballFortsHud:toastFortDangerDetail"],
        lobbyStar: ["snowballFortsHud:toastLobbyStar", "snowballFortsHud:toastLobbyStarDetail"],
        mvp: ["snowballFortsHud:toastMvp", "snowballFortsHud:toastMvpDetail"],
        teamNeedsYou: ["snowballFortsHud:toastTeamNeedsYou", "snowballFortsHud:toastTeamNeedsYouDetail"],
        warmReady: ["snowballFortsHud:toastWarmReady", "snowballFortsHud:toastInYourHotbar"],
        warmWhere: ["snowballFortsHud:toastWarmWhere", "snowballFortsHud:toastWarmWhereDetail"],
        nextRoundSoon: ["snowballFortsHud:toastNextRoundSoon", "snowballFortsHud:toastNextRoundSoonDetail"]
      },
      Bi = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Li = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Ci(ii) {
      return ii.length > 12 ? `${ii.slice(0,12)}\u2026` : ii
    }
    var iu = Ui(1366);

    function uu(ii) {
      let {
        className: ui
      } = ii;
      return (0, iu.jsx)("svg", {
        className: ui,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, iu.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ii => (0, iu.jsxs)("g", {
            transform: `rotate(${ii})`,
            children: [(0, iu.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, iu.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, iu.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ii)))
        })
      })
    }

    function Uu(ii) {
      let {
        className: ui
      } = ii;
      return (0, iu.jsxs)("svg", {
        className: ui,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, iu.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, iu.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, iu.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, iu.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, iu.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, iu.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, iu.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function eu(ii) {
      let {
        className: ui
      } = ii;
      return (0, iu.jsxs)("svg", {
        className: ui,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, iu.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, iu.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, iu.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, iu.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Ru(ii) {
      let {
        className: ui
      } = ii;
      return (0, iu.jsx)("svg", {
        className: ui,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, iu.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Wu = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      mu = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      lu = (0, Gi.memo)((function(ii) {
        let {
          store: ui
        } = ii;
        const {
          t: Ui
        } = (0, Xi.H)(), ei = (0, zi.i)(Ei, ui.roundEnd), Ri = Math.max(0, Math.ceil((0, di.f)(ei.closesAt))), {
          wire: Wi
        } = ei, mi = "roundEnd" === Wi[0];
        if ((0, Yi.d)("FortsStateRoundOver", mi), !mi) return null;
        const [, li, Gi, Ii, vi, Si, , Pi, Zi, Qi] = Wi, si = function(ii, ui) {
          let [, , Ui, ei, Ri, , , , , , Wi] = ui;
          if (!Ui) return "suddenDeathTime" === Wi ? ii("snowballFortsHud:decidedLevel") : "";
          const mi = ii(Ai[Ui]),
            li = ii(Ai["Ice" === Ui ? "Snow" : "Ice"]),
            Gi = "Ice" === Ui ? ei : Ri - ei;
          switch (Wi) {
            case "fort":
              return ii("snowballFortsHud:decidedFort", {
                team: mi,
                loser: li
              });
            case "ground":
              return ii("snowballFortsHud:decidedGround", {
                team: mi,
                won: Gi,
                lost: Ri - Gi
              });
            case "suddenDeath":
              return ii("snowballFortsHud:decidedSuddenDeath", {
                team: mi
              });
            case "suddenDeathTime":
              return ii("snowballFortsHud:decidedSuddenDeathTime", {
                team: mi
              });
            case "teamLeft":
              return ii("snowballFortsHud:decidedTeamLeft", {
                team: mi,
                loser: li
              });
            default:
              return ii("snowballFortsHud:teamWins", {
                team: mi
              })
          }
        }(Ui, Wi);
        return (0, iu.jsxs)("div", {
          className: Di()("FortsRoundEnd", `Result-${li}`, Gi && `Winner-${Gi}`),
          children: [(0, iu.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, iu.jsx)("div", {
              className: "FortsRibbon",
              children: (0, iu.jsx)("span", {
                children: Ui(Wu[li])
              })
            })
          }), si && (0, iu.jsx)("div", {
            className: "FortsRoundEndSub",
            children: si
          }), (0, iu.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, iu.jsx)(uu, {
              className: "FortsRoundEndCrest Ice"
            }), (0, iu.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, iu.jsx)("i", {
                style: {
                  width: Ii / vi * 100 + "%"
                }
              }), (0, iu.jsx)("b", {
                style: {
                  left: Ii / vi * 100 + "%"
                }
              })]
            }), (0, iu.jsx)(Uu, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, iu.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Ui("snowballFortsHud:youStats", {
              freezes: Zi,
              thaws: Qi
            })
          }), Si.length > 0 && (0, iu.jsx)("div", {
            className: "FortsAwards",
            children: Si.map((ii => {
              let [ui, ei, Ri, Wi] = ii;
              return (0, iu.jsxs)("div", {
                className: Di()("FortsAward", `Team-${Wi}`),
                children: [(0, iu.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Ui(mu[ui].title)
                }), (0, iu.jsx)("div", {
                  className: Di()("FortsAwardName", {
                    Long: ei.length > 14
                  }),
                  children: ei
                }), (0, iu.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Ui(mu[ui].count, {
                    count: Ri
                  })
                })]
              }, ui)
            }))
          }), (0, iu.jsxs)("div", {
            className: "FortsNextRound",
            children: [Ui("snowballFortsHud:toLobby", {
              seconds: Ri
            }), Pi && (0, iu.jsx)("b", {
              children: Ui("snowballFortsHud:nextMap", {
                map: Pi
              })
            })]
          })]
        }, ei.key)
      }));
    var Gu = Ui(22),
      Iu = Ui(1859);
    const vu = {
      gift: {
        Icon: eu,
        fill: "Gold"
      },
      crate: {
        Icon: function(ii) {
          let {
            className: ui
          } = ii;
          return (0, iu.jsxs)("svg", {
            className: ui,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iu.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, iu.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, iu.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, iu.jsx)("rect", {
              x: "10.5",
              y: "4",
              width: "3",
              height: "16",
              fill: "#c8102e"
            })]
          })
        },
        fill: "Gold"
      },
      jingle: {
        Icon: function(ii) {
          let {
            className: ui
          } = ii;
          return (0, iu.jsxs)("svg", {
            className: ui,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iu.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, iu.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, iu.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, iu.jsx)("path", {
              d: "M8.5 3.5 L12 1.5 L15.5 3.5",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round",
              fill: "none"
            })]
          })
        },
        fill: "Berry"
      },
      scatter: {
        Icon: function(ii) {
          let {
            className: ui
          } = ii;
          return (0, iu.jsxs)("svg", {
            className: ui,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iu.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, iu.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, iu.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#c8102e",
              strokeWidth: "3.4",
              strokeDasharray: "2.2 2.2",
              fill: "none"
            })]
          })
        },
        fill: "Candy"
      },
      reindeer: {
        Icon: function(ii) {
          let {
            className: ui
          } = ii;
          return (0, iu.jsxs)("svg", {
            className: ui,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iu.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, iu.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, iu.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, iu.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, iu.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, iu.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, iu.jsx)("circle", {
              cx: "13.7",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            })]
          })
        },
        fill: "Brown"
      },
      mistletoe: {
        Icon: function(ii) {
          let {
            className: ui
          } = ii;
          return (0, iu.jsxs)("svg", {
            className: ui,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iu.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, iu.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, iu.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, iu.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, iu.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, iu.jsx)("circle", {
              cx: "14.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            })]
          })
        },
        fill: "Pine"
      },
      warm: {
        Icon: function(ii) {
          let {
            className: ui
          } = ii;
          return (0, iu.jsxs)("svg", {
            className: ui,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iu.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, iu.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: uu,
        fill: "Ice"
      },
      snowman: {
        Icon: Uu,
        fill: "Ice"
      },
      star: {
        Icon: Ru,
        fill: "Pine"
      },
      wall: {
        Icon: function(ii) {
          let {
            className: ui
          } = ii;
          return (0, iu.jsxs)("svg", {
            className: ui,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iu.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, iu.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Su(ii) {
      let {
        icon: ui,
        className: Ui
      } = ii;
      if (!ui || !(ui in vu)) return null;
      const {
        Icon: ei,
        fill: Ri
      } = vu[ui];
      return (0, iu.jsx)("div", {
        className: `FortsBadge Fill-${Ri}${Ui?` ${Ui}`:""}`,
        children: (0, iu.jsx)(ei, {})
      })
    }
    const Pu = "snowballFortsIntroShown";

    function Du(ii) {
      var ui;
      const Ui = (0, zi.i)(Ki, ii.intro),
        [ei, Ri] = (0, Gi.useState)(null);
      (0, Gi.useEffect)((() => {
        var ii;
        const ui = performance.now();
        if (Ui.until <= ui) return;
        const ei = null !== (ii = Oi.i.getItem(Pu)) && void 0 !== ii ? ii : 0;
        Oi.i.setItem(Pu, ei + 1);
        const Wi = ei < 3;
        Ri({
          view: Ui,
          card: Wi,
          until: Wi ? ui + 11e3 : Ui.until,
          closableAt: ui + 1e3
        })
      }), [Ui]);
      return {
        shown: function(ii) {
          const [, ui] = (0, Gi.useState)(0);
          return (0, Gi.useEffect)((() => {
            const Ui = ii - performance.now();
            if (Ui <= 0) return;
            const ei = window.setTimeout((() => {
              ui((ii => ii + 1))
            }), Ui);
            return () => {
              window.clearTimeout(ei)
            }
          }), [ii]), ii > performance.now()
        }(null !== (ui = null === ei || void 0 === ei ? void 0 : ei.until) && void 0 !== ui ? ui : 0) ? ei : null,
        close: (0, Gi.useCallback)((() => {
          Ri(null)
        }), [])
      }
    }

    function Zu(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui
      } = (0, Xi.H)();
      return (0, iu.jsxs)(iu.Fragment, {
        children: [ui.map, ui.isNew && (0, iu.jsx)("span", {
          className: "FortsNewMap",
          children: Ui("clientGameLobby:new")
        }), ui.modifier && `${ui.map?" \xb7 ":""}${Ui(bi[ui.modifier].name)}`]
      })
    }

    function Xu(ii) {
      var ui, Ui;
      let {
        shown: ei,
        team: Ri,
        close: Wi
      } = ii;
      const {
        t: mi
      } = (0, Xi.H)(), {
        isTouchScreen: li
      } = (0, Gu.j)(["isTouchScreen"]), Ii = (0, Iu.v)(), [vi, Si] = (0, Gi.useState)(null), {
        top: Pi
      } = (0, Qi.M)(vi), Zi = null !== (ui = null === ei || void 0 === ei ? void 0 : ei.card) && void 0 !== ui && ui;
      (0, Yi.d)("FortsStateIntro", Zi);
      const zi = null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.closableAt) && void 0 !== Ui ? Ui : 0;
      if ((0, Gi.useEffect)((() => {
          if (!Zi) return;
          const ii = () => {
            performance.now() >= zi && Wi()
          };
          return window.addEventListener("pointerdown", ii, !0), () => {
            window.removeEventListener("pointerdown", ii, !0)
          }
        }), [Zi, zi, Wi]), !Zi || !ei) return null;
      const di = Boolean(ei.view.map || ei.view.modifier);
      return (0, iu.jsxs)("div", {
        ref: Si,
        className: Di()("FortsIntro", `Team-${Ri}`),
        style: null === Pi ? void 0 : {
          top: `max(${Pi}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [di && (0, iu.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, iu.jsx)(Zu, {
            view: ei.view
          })
        }), (0, iu.jsx)("div", {
          className: "FortsIntroLead",
          children: mi("snowballFortsHud:youreOn")
        }), (0, iu.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Ri ? (0, iu.jsx)(uu, {
            className: "FortsIntroCrest"
          }) : (0, iu.jsx)(Uu, {
            className: "FortsIntroCrest"
          }), mi(Ai[Ri])]
        }), (0, iu.jsx)("div", {
          className: "FortsIntroGoal",
          children: mi("snowballFortsHud:introGoal")
        }), (0, iu.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, iu.jsx)(zu, {
            icon: "snowflake",
            text: mi("snowballFortsHud:stepThrow")
          }), (0, iu.jsx)(zu, {
            icon: "wall",
            text: mi("snowballFortsHud:stepBuild")
          }), (0, iu.jsx)(zu, {
            icon: "snowman",
            text: mi("snowballFortsHud:stepThaw")
          })]
        }), !Ii && (0, iu.jsx)("div", {
          className: "FortsIntroClose",
          children: mi(li ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, ei.view.key)
    }

    function Qu(ii) {
      let {
        shown: ui,
        team: Ui
      } = ii;
      const {
        t: ei
      } = (0, Xi.H)();
      if (!ui || ui.card) return null;
      const Ri = Boolean(ui.view.map || ui.view.modifier);
      return (0, iu.jsxs)("div", {
        className: Di()("FortsTeamChip", `Team-${Ui}`),
        children: ["Ice" === Ui ? (0, iu.jsx)(uu, {
          className: "FortsTeamChipCrest"
        }) : (0, iu.jsx)(Uu, {
          className: "FortsTeamChipCrest"
        }), (0, iu.jsx)("b", {
          children: ei(Ai[Ui])
        }), Ri && (0, iu.jsx)("span", {
          children: (0, iu.jsx)(Zu, {
            view: ui.view
          })
        })]
      }, ui.view.key)
    }

    function zu(ii) {
      let {
        icon: ui,
        text: Ui
      } = ii;
      return (0, iu.jsxs)("div", {
        className: "FortsStep",
        children: [(0, iu.jsx)(Su, {
          icon: ui,
          className: "FortsStepBadge"
        }), (0, iu.jsx)("span", {
          children: Ui
        })]
      })
    }
    var Yu = Ui(65374),
      du = Ui(65376);

    function su(ii) {
      let {
        store: ui,
        roundOver: Ui
      } = ii;
      const {
        t: ei
      } = (0, Xi.H)(), {
        wire: Ri,
        startsAt: Wi
      } = (0, zi.i)(yi, ui.board), [mi, li, , Gi, , Ii] = Ri, vi = Gi > 0;
      return !mi || Ui && !vi ? null : (0, iu.jsx)(Yu.e, {
        status: (0, iu.jsx)(du.j, {
          waiting: vi,
          waitingFor: Gi,
          startsAt: Wi,
          lead: (0, iu.jsxs)(iu.Fragment, {
            children: [mi, li && (0, iu.jsx)("span", {
              className: "FortsNewMap",
              children: ei("clientGameLobby:new")
            })]
          }),
          children: Ii ? (0, iu.jsx)(tu, {
            prize: Ii
          }) : void 0
        }),
        cards: null
      })
    }

    function Ou(ii) {
      let {
        store: ui
      } = ii;
      const {
        t: Ui
      } = (0, Xi.H)(), ei = (0, zi.i)(yi, ui.board).wire[4];
      return 0 === ei.length ? null : (0, iu.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, iu.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, iu.jsx)(Ru, {
            className: "FortsStarBoardIcon"
          }), Ui("snowballFortsHud:starBoard")]
        }), ei.map(((ii, ui) => {
          let [Ui, ei] = ii;
          return (0, iu.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, iu.jsx)("b", {
              children: ui + 1
            }), (0, iu.jsx)("span", {
              children: Ui
            }), (0, iu.jsxs)("em", {
              children: ["\u2b50 ", ei]
            })]
          }, Ui)
        })), (0, iu.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Ui("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function tu(ii) {
      let {
        prize: [ui, Ui]
      } = ii;
      const {
        t: ei
      } = (0, Xi.H)();
      return ui >= Ui ? (0, iu.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, iu.jsx)(eu, {
          className: "FortsPrizeIcon"
        }), ei("snowballFortsHud:prizeEarned")]
      }) : (0, iu.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, iu.jsx)(eu, {
          className: "FortsPrizeIcon"
        }), (0, iu.jsx)("span", {
          children: ei("snowballFortsHud:prizeGoal", {
            target: Ui
          })
        }), (0, iu.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, iu.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, iu.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: ui / Ui * 100 + "%"
              }
            })
          }), (0, iu.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [ui, "/", Ui]
          })]
        })]
      })
    }
    const Tu = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function qu(ii) {
      let {
        store: ui
      } = ii;
      const {
        t: Ui
      } = (0, Xi.H)(), ei = (0, zi.i)(Ni, ui.item), Ri = (0, di.f)(ei.endsAt);
      if (!ei.item || Ri <= 0) return null;
      const Wi = li[ei.item];
      return (0, iu.jsxs)("div", {
        className: Di()("FortsItemChip", `Item-${ei.item}`),
        children: [(0, iu.jsx)(Su, {
          icon: ei.item,
          className: "FortsItemBadge"
        }), (0, iu.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, iu.jsxs)("div", {
            className: "FortsItemName",
            children: [Ui(Mi[ei.item]), Wi > 0 && (0, iu.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Wi
              }, ((ii, ui) => (0, iu.jsx)("i", {
                className: Di()({
                  Spent: ui >= ei.charges
                })
              }, ui)))
            })]
          }), (0, iu.jsx)("div", {
            className: "FortsItemHint",
            children: Ui(Tu[ei.item])
          }), (0, iu.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, iu.jsx)("i", {
              style: {
                animationDuration: `${ei.ms}ms`,
                animationDelay: `${Math.round(1e3*Ri-ei.ms)}ms`
              }
            })
          })]
        })]
      }, `${ei.item}${ei.endsAt}`)
    }
    const hu = (0, Gi.forwardRef)((function(ii, ui) {
        let {
          item: Ui
        } = ii;
        const {
          t: ei
        } = (0, Xi.H)(), {
          Icon: Ri,
          fill: Wi
        } = vu[Ui && Ui in vu ? Ui : "crate"];
        return (0, iu.jsxs)("div", {
          ref: ui,
          className: "FortsMarker Kind-crate",
          children: [(0, iu.jsx)("div", {
            className: `FortsCrateBadge Fill-${Wi}`,
            children: (0, iu.jsx)(Ri, {
              className: "FortsMarkerIcon"
            })
          }), (0, iu.jsx)("span", {
            children: ei(Ui && Ui in Mi ? Mi[Ui] : "snowballFortsHud:grab")
          })]
        })
      })),
      gu = "--fortsTopBarBottom",
      ru = 2 * Math.PI * 15;

    function ku(ii) {
      let {
        store: ui,
        reticle: Ui,
        markers: ei
      } = ii;
      const Ri = (0, zi.i)(ji, ui.round),
        Wi = (0, zi.i)(ni, ui.self),
        mi = (0, zi.i)(Vi, ui.toasts),
        li = (0, zi.i)(Hi, ui.markers),
        Gi = (0, zi.i)(fi, ui.frozenBy),
        Ii = "roundEnd" === (0, zi.i)(Ei, ui.roundEnd).wire[0],
        vi = "round" === Ri.wire[0] ? Ri.wire[1] : null,
        Si = Du(ui);
      return (0, iu.jsxs)(iu.Fragment, {
        children: [(0, iu.jsx)(fu, {
          wire: li,
          markers: ei
        }), (0, iu.jsx)(Eu, {
          self: Wi,
          frozenByName: Gi[0],
          markers: ei
        }), (0, iu.jsx)(Hu, {
          reticle: Ui
        }), vi && (0, iu.jsx)(Xu, {
          shown: Si.shown,
          team: vi,
          close: Si.close
        }), (0, iu.jsx)(lu, {
          store: ui
        }), (0, iu.jsx)(Nu, {
          toast: mi.big,
          className: "FortsBig"
        }), !Ii && (0, iu.jsx)(ju, {
          round: Ri,
          markers: ei,
          intro: Si.shown
        }), !vi && (0, iu.jsx)(su, {
          store: ui,
          roundOver: Ii
        }), !vi && !Ii && (0, iu.jsx)(Ou, {
          store: ui
        }), (0, iu.jsxs)(Zi.g, {
          children: [(0, iu.jsx)(qu, {
            store: ui
          }), (0, iu.jsx)(Nu, {
            toast: mi.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const ju = (0, Gi.memo)((function(ii) {
      let {
        round: ui,
        markers: Ui,
        intro: ei
      } = ii;
      const {
        t: Ri
      } = (0, Xi.H)(), [Wi, mi] = (0, Gi.useState)(null), {
        top: li
      } = (0, Qi.M)(Wi), Ii = "round" === ui.wire[0] ? ui.wire[5] : null;
      if ((0, Gi.useLayoutEffect)((() => {
          if (!Wi) return;
          const ii = Wi.querySelector(".FortsClock"),
            ui = () => {
              var ui, ei;
              const Ri = (null !== ii && void 0 !== ii ? ii : Wi).getBoundingClientRect().bottom;
              Ui.setTopBarBottom(Ri), Ui.refreshRootFont();
              const mi = null !== (ui = null === (ei = Wi.offsetParent) || void 0 === ei ? void 0 : ei.getBoundingClientRect().top) && void 0 !== ui ? ui : 0;
              document.documentElement.style.setProperty(gu, `${Math.ceil(Ri-mi)}px`)
            };
          ui();
          const ei = new ResizeObserver(ui);
          return ei.observe(Wi), null === ii || void 0 === ii || ii.addEventListener("transitionend", ui), ii && ei.observe(ii), () => {
            ei.disconnect(), null === ii || void 0 === ii || ii.removeEventListener("transitionend", ui), Ui.setTopBarBottom(0), document.documentElement.style.removeProperty(gu)
          }
        }), [Wi, li, Ii, Ui]), "round" !== ui.wire[0]) return null;
      const [, vi, Si, Pi, , Zi] = ui.wire, zi = Si / Pi * 100;
      return (0, iu.jsxs)("div", {
        ref: mi,
        className: Di()("FortsTopBar", `You-${vi}`, `Phase-${Zi}`),
        style: null === li ? void 0 : {
          top: li
        },
        children: [(0, iu.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, iu.jsx)(uu, {
            className: "FortsCrestIcon"
          }), (0, iu.jsx)("span", {
            children: Ri("snowballFortsHud:ice")
          }), "Ice" === vi && (0, iu.jsx)("em", {
            children: Ri("snowballFortsHud:you")
          })]
        }), (0, iu.jsx)(nu, {
          team: "Ice",
          rows: Si,
          leading: 2 * Si > Pi,
          move: ui.move
        }), (0, iu.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, iu.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${zi}%`
            }
          }), (0, iu.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${zi}%`
            }
          }, Si)]
        }), (0, iu.jsx)(nu, {
          team: "Snow",
          rows: Pi - Si,
          leading: 2 * Si < Pi,
          move: ui.move
        }), (0, iu.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, iu.jsx)(Uu, {
            className: "FortsCrestIcon"
          }), (0, iu.jsx)("span", {
            children: Ri("snowballFortsHud:snow")
          }), "Snow" === vi && (0, iu.jsx)("em", {
            children: Ri("snowballFortsHud:you")
          })]
        }), (0, iu.jsx)(Vu, {
          round: ui
        }), (0, iu.jsx)(Qu, {
          shown: ei,
          team: vi
        })]
      })
    }));

    function nu(ii) {
      var ui, Ui;
      let {
        team: ei,
        rows: Ri,
        leading: Wi,
        move: mi
      } = ii;
      const li = (null === mi || void 0 === mi ? void 0 : mi.gainer) === ei ? mi : null,
        [Ii, vi] = (0, Gi.useState)(null !== (ui = null === li || void 0 === li ? void 0 : li.key) && void 0 !== ui ? ui : 0),
        Si = null !== li && li.key !== Ii;
      return (0, iu.jsxs)("div", {
        className: Di()("FortsRowsHeld", ei, {
          Leading: Wi
        }),
        children: [(0, iu.jsx)("b", {
          className: Di()({
            Gained: Si
          }),
          children: Ri
        }, `rows${null!==(Ui=null===li||void 0===li?void 0:li.key)&&void 0!==Ui?Ui:0}`), Si && (0, iu.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            vi(li.key)
          },
          children: ["+", li.rows]
        }, `gain${li.key}`)]
      })
    }

    function Vu(ii) {
      let {
        round: ui
      } = ii;
      const {
        t: Ui
      } = (0, Xi.H)(), ei = Math.max(0, Math.ceil((0, di.f)(ui.endsAt)));
      if ("round" !== ui.wire[0]) return null;
      const Ri = ui.wire[5],
        Wi = "starting" === Ri ? Math.ceil(ui.wire[4] / 1e3) : ei,
        mi = "starting" !== Ri && ei <= 10;
      return (0, iu.jsxs)("div", {
        className: Di()("FortsClock", {
          Urgent: mi
        }),
        children: ["blizzard" === Ri && (0, iu.jsx)("span", {
          className: "FortsClockTag",
          children: Ui("snowballFortsHud:blizzard")
        }), "suddenDeath" === Ri && (0, iu.jsx)("span", {
          className: "FortsClockTag",
          children: Ui("snowballFortsHud:suddenDeath")
        }), (0, iu.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Wi / 60), ":", String(Wi % 60).padStart(2, "0")]
        }, mi ? Wi : "time")]
      })
    }
    const Hu = (0, Gi.memo)((function(ii) {
      let {
        reticle: ui
      } = ii;
      return (0, iu.jsxs)("div", {
        className: "FortsReticle",
        ref: ui.bindElement,
        children: [(0, iu.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, iu.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, iu.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: ru
            }
          }), (0, iu.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, iu.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, iu.jsx)(uu, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function Eu(ii) {
      let {
        self: ui,
        frozenByName: Ui,
        markers: ei
      } = ii;
      const {
        t: Ri
      } = (0, Xi.H)(), Wi = (0, di.f)(ui.frozenEndsAt), mi = 0 !== ui.frozenEndsAt && Wi > 0, li = (0, di.f)(ui.protectedEndsAt) > 0 && 0 !== ui.protectedEndsAt;
      return (0, Yi.d)("FortsStateFrozen", mi), mi ? (0, iu.jsxs)("div", {
        className: Di()("FortsFrozen", {
          Thawing: ui.thawing
        }),
        children: [(0, iu.jsx)("div", {
          className: "FortsFrost"
        }), (0, iu.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, iu.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, iu.jsx)(uu, {
              className: "FortsFrozenIcon"
            }), Ri("snowballFortsHud:frozen")]
          }), Ui && (0, iu.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, iu.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: ei.bindArrow,
              children: "\u25b2"
            }), Ri("snowballFortsHud:frozenBy", {
              name: Ci(Ui)
            })]
          }), (0, iu.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, iu.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, iu.jsx)("i", {
                style: {
                  animationDuration: `${ui.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Wi-ui.frozenMs)}ms`
                }
              }, ui.frozenEndsAt)
            }), (0, iu.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Wi)
            })]
          }), (0, iu.jsx)("div", {
            className: "FortsFrozenHint",
            children: ui.thawing ? Ri("snowballFortsHud:thawing") : Ri("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : li ? (0, iu.jsx)("div", {
        className: "FortsSafe",
        children: Ri("snowballFortsHud:safe")
      }) : null
    }
    const fu = (0, Gi.memo)((function(ii) {
      let {
        wire: ui,
        markers: Ui
      } = ii;
      const {
        t: ei
      } = (0, Xi.H)();
      return (0, iu.jsxs)("div", {
        ref: Ui.bindRoot,
        className: "FortsMarkers",
        children: [(0, iu.jsxs)("div", {
          ref: Ui.bindThawBar,
          className: "FortsThawBar",
          children: [(0, iu.jsx)("span", {
            children: ei("snowballFortsHud:thawingFriend")
          }), (0, iu.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, iu.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, iu.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, iu.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: ui.map(((ii, ui) => {
            let [ei] = ii;
            return "frozenFriend" === ei ? (0, iu.jsxs)("g", {
              ref: Ui.bindRing(ui),
              children: [(0, iu.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, iu.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${ei}${ui}`) : null
          }))
        }), ui.map(((ii, ui) => {
          let [Ri, , , , , , Wi] = ii;
          return "crate" === Ri ? (0, iu.jsx)(hu, {
            ref: Ui.bindMarker(ui),
            item: null !== Wi && void 0 !== Wi ? Wi : ""
          }, `${Ri}${ui}`) : "present" === Ri ? (0, iu.jsxs)("div", {
            ref: Ui.bindMarker(ui),
            className: "FortsMarker Kind-present",
            children: [(0, iu.jsx)(eu, {
              className: "FortsMarkerIcon"
            }), (0, iu.jsx)("span", {
              children: ei("snowballFortsHud:grab")
            })]
          }, `${Ri}${ui}`) : (0, iu.jsxs)("div", {
            ref: Ui.bindMarker(ui),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, iu.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, iu.jsx)(uu, {
                className: "FortsMarkerIcon"
              }), (0, iu.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, iu.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, iu.jsx)("span", {
              className: "FortsThawOut",
              children: ei("snowballFortsHud:thaw")
            }), (0, iu.jsx)("span", {
              className: "FortsThawBlocked",
              children: ei("snowballFortsHud:thawBlocked")
            }), (0, iu.jsxs)("span", {
              className: "FortsThawIn",
              children: [ei("snowballFortsHud:thawStay"), " ", (0, iu.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${Ri}${ui}`)
        }))]
      })
    }));

    function Nu(ii) {
      let {
        toast: ui,
        className: Ui
      } = ii;
      const {
        t: ei
      } = (0, Xi.H)(), Ri = function(ii) {
        const [, ui] = (0, Gi.useState)(0);
        (0, Gi.useEffect)((() => {
          if (!ii) return;
          const Ui = [ii.until, ii.until + Ti].map((ii => window.setTimeout((() => {
            ui((ii => ii + 1))
          }), Math.max(0, ii - performance.now()))));
          return () => {
            for (const ii of Ui) window.clearTimeout(ii)
          }
        }), [ii]);
        const Ui = performance.now();
        if (!ii || Ui >= ii.until + Ti) return "hidden";
        return Ui >= ii.until ? "leaving" : "shown"
      }(ui);
      if ("hidden" === Ri || !ui) return null;
      const [, Wi, mi, , li] = ui.wire, {
        title: Ii,
        detail: vi
      } = function(ii, ui) {
        switch (ui[0]) {
          case "countdown":
            return {
              title: String(ui[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: ii(Ji[ui[1]].title), detail: ii("snowballFortsHud:toastMomentSoon", {
                seconds: ui[2]
              })
            };
          case "moment":
            return {
              title: ii(Ji[ui[1]].title), detail: ii(Ji[ui[1]].detail)
            };
          case "modifier": {
            const Ui = bi[ui[1]];
            return {
              title: ii("snowballFortsHud:toastModifier", {
                name: ii(Ui.name)
              }),
              detail: ii(Ui.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: ii("streakLost" === ui[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: ii("snowballFortsHud:toastStreakEnded", {
                by: Ci(ui[1]),
                name: Ci(ui[2]),
                rows: ui[3]
              })
            };
          case "streakYou":
            return {
              title: ii("snowballFortsHud:toastStreakYou", {
                count: ui[1]
              }), detail: ii("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: ui[1] ? ii("snowballFortsHud:toastCrateFor", {
                team: ii(Ai[ui[1]])
              }) : ii("snowballFortsHud:toastCrateDrop"), detail: ii(ui[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: ii("snowballFortsHud:toastAlreadyHaveItem", {
                item: ii(Mi[ui[1]])
              }), detail: ii("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: ii(Bi[ui[0]], {
                item: ii(Mi[ui[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: ii("snowballFortsHud:toastEnemyHasItem", {
                name: Ci(ui[1]),
                item: ii(Mi[ui[2]])
              }), detail: ii("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === ui[1] ? ii("snowballFortsHud:toastMistletoeThawedOne") : ii("snowballFortsHud:toastMistletoeThawedMany", {
                count: ui[1]
              }), detail: ii("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return ui[2] ? {
              title: ii("snowballFortsHud:toastPresentForYou"),
              detail: ii("snowballFortsHud:toastPresentGrab", {
                rows: ui[3]
              })
            } : {
              title: ii("snowballFortsHud:toastPresentFor", {
                team: ii(Ai[ui[1]])
              }),
              detail: ii("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: ii("snowballFortsHud:toastGotPresent"), detail: ii("snowballFortsHud:toastPresentMoves", {
                rows: ui[1]
              })
            };
          case "almostThere":
            return {
              title: ii("snowballFortsHud:toastAlmostThere"), detail: ii("snowballFortsHud:toastPushInto", {
                team: ii(Ai[ui[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Ui, ei] = Li[ui[0]];
            return {
              title: ii(Ui, {
                name: Ci(ui[1])
              }),
              detail: ii(ei)
            }
          }
          default: {
            const [Ui, ei] = wi[ui[0]];
            return {
              title: ii(Ui),
              detail: ei ? ii(ei) : ""
            }
          }
        }
      }(ei, Wi), Si = (0, iu.jsxs)("div", {
        className: Di()(Ui, `Tone-${mi}`, {
          Leaving: "leaving" === Ri,
          HasIcon: !!li
        }),
        children: [(0, iu.jsx)(Su, {
          icon: li,
          className: `${Ui}Badge`
        }), (0, iu.jsxs)("div", {
          className: `${Ui}Text`,
          children: [(0, iu.jsx)("div", {
            className: `${Ui}Title`,
            children: Ii
          }), vi && (0, iu.jsx)("div", {
            className: `${Ui}Detail`,
            children: vi
          })]
        })]
      }, ui.key);
      return "FortsPlate" === Ui ? (0, iu.jsx)("div", {
        className: Di()("FortsPlateWrap", {
          Leaving: "leaving" === Ri
        }),
        children: Si
      }, ui.key) : Si
    }
    var yu = Ui(65478),
      Ku = Ui(65732);
    const cu = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class ou {
      constructor(ii, ui, Ui) {
        this.api = ii, this.localPlayerId = ui, this.store = Ui, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Fu(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ii => {
          this.bar = ii ? {
            root: ii,
            fill: ii.querySelector(".FortsThawBarFill"),
            seconds: ii.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ii => {
          this.root = ii, this.shownSelfFrozen = !1
        }, this.bindArrow = ii => {
          this.arrow = ii, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.vY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Fu()
        }, window.addEventListener("resize", this.vY)
      }
      bindMarker(ii) {
        let ui = this.refs.get(ii);
        return ui || (ui = ui => {
          this.shownFlags.delete(ii), this.shownEdgeDeg.delete(ii), ui ? this.markers.set(ii, {
            marker: ui,
            meter: ui.querySelector(".FortsThawMeterFill"),
            seconds: ui.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ii)
        }, this.refs.set(ii, ui)), ui
      }
      bindRing(ii) {
        let ui = this.ringRefs.get(ii);
        return ui || (ui = ui => {
          ui ? this.rings.set(ii, {
            group: ui,
            paths: [...ui.querySelectorAll("path")]
          }) : this.rings.delete(ii)
        }, this.ringRefs.set(ii, ui)), ui
      }
      setTopBarBottom(ii) {
        this.topBarBottom = ii
      }
      refreshRootFont() {
        this.rootFontPx = Fu()
      }
      frame(ii) {
        const ui = (50 - ii.screenBandPct.y) / 100 * this.viewport.height,
          Ui = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + ui
          },
          ei = this.api.checkValid(this.localPlayerId) ? this.api.bY(this.localPlayerId) : null,
          Ri = performance.now(),
          mi = this.store.self.frozenEndsAt > Ri;
        this.root && mi !== this.shownSelfFrozen && (this.shownSelfFrozen = mi, this.root.classList.toggle("SelfFrozen", mi)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ii => {
          let [ui] = ii;
          return "frozenFriend" === ui
        })).length));
        let li = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Gi = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Ii = this.store.markers.map(((ii, ui) => ui)).sort(((ii, ui) => {
            var Ui, ei;
            return (null !== (Ui = cu[this.store.markers[ii][0]]) && void 0 !== Ui ? Ui : 9) - (null !== (ei = cu[this.store.markers[ui][0]]) && void 0 !== ei ? ei : 9)
          }));
        for (const vi of Ii) {
          const [ui, Ii, Si, Pi, Di, Zi] = this.store.markers[vi], Xi = this.markers.get(vi);
          if (!Xi) continue;
          this.target[0] = Ii, this.target[1] = Si + 3.3, this.target[2] = Pi;
          const Qi = ii.projectWorldPosToViewport(this.target),
            zi = null !== Qi && void 0 !== Qi ? Qi : ii.projectWorldPosToScreenPos(this.target),
            Yi = (0, Ku.c)({
              x: zi.x,
              y: zi.y,
              text: Qi
            }, Ui, this.viewport),
            di = !Qi || Yi.x !== zi.x || Yi.y !== zi.y;
          if (di && this.touch && Yi.y > 55 && (Yi.x = Math.min(Yi.x, 78)), di) {
            this.spreadOnEdge(Yi);
            const ii = Math.round(180 * Math.atan2((Yi.y - 50) / 100 * this.viewport.height, (Yi.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(vi) !== ii && (this.shownEdgeDeg.set(vi, ii), Xi.marker.style.setProperty("--edgeDeg", 5 * ii + "deg"))
          }
          di || this.spreadOnScreen(Yi);
          const si = !di && Math.hypot((Yi.x - 50) / 100 * this.viewport.width, (Yi.y - 50) / 100 * this.viewport.height) < Gi;
          if (this.showFlags(vi, Xi.marker, di, si), (0, yu.b)(Xi.marker, Math.round(100 * Yi.x) / 100, Math.round(100 * Yi.y) / 100), "frozenFriend" === ui) {
            const ui = ei && !mi ? Math.hypot(ei[0] - Ii, ei[2] - Pi) : 1 / 0,
              Ui = this.runThaw(vi, Xi, ui <= Wi, Di, Zi, Ri);
            ui <= Wi && (li = Math.max(li, Ui)), this.drawRing(vi, ii, Ii, Si, Pi, ui)
          }
        }
        this.showBar(li), this.turnArrow(ii.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.vY), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ii, ui, Ui, ei, Ri, Wi) {
        let li = this.thaw.get(ii);
        li || (li = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ii, li)), Ui && !li.inRange && (li.enteredAt = Wi);
        let Gi = 0;
        var Ii;
        (Ri && (Gi = ei + (Wi - this.store.markersAt) / mi * 100), Ui && (Gi = Math.max(Gi, (Wi - li.enteredAt) / mi * 100)), Gi = Ui || Ri ? Math.min(100, Math.max(Gi, li.shownPct)) : 0, Ui !== li.inRange && (li.inRange = Ui, ui.marker.classList.toggle("InRange", Ui)), Math.round(Gi) !== Math.round(li.shownPct)) && (null === (Ii = ui.meter) || void 0 === Ii || Ii.style.setProperty("stroke-dashoffset", String(100 - Math.round(Gi))));
        li.shownPct = Gi;
        const vi = xu(Gi);
        return ui.seconds && vi !== li.seconds && (li.seconds = vi, ui.seconds.textContent = vi), Gi
      }
      showFlags(ii, ui, Ui, ei) {
        const Ri = (Ui ? 1 : 0) | (ei ? 2 : 0);
        this.shownFlags.get(ii) === Ri && this.shownMarkerEls.get(ii) === ui || (this.shownFlags.set(ii, Ri), this.shownMarkerEls.set(ii, ui), ui.classList.toggle("AtEdge", Ui), ui.classList.toggle("NearCentre", ei))
      }
      spreadOnScreen(ii) {
        const {
          width: ui,
          height: Ui
        } = this.viewport;
        for (let ei = 0; ei < 4; ei++) {
          const ei = this.screenPlaced.find((ei => Math.hypot((ei.x - ii.x) / 100 * ui, (ei.y - ii.y) / 100 * Ui) < 52));
          if (!ei) break;
          const Ri = ii.x >= ei.x ? 1 : -1;
          ii.x = Math.max(2, Math.min(98, ei.x + Ri * (60 / ui) * 100))
        }
        this.screenPlaced.push({
          x: ii.x,
          y: ii.y
        })
      }
      spreadOnEdge(ii) {
        const {
          width: ui,
          height: Ui
        } = this.viewport, ei = Math.abs(ii.x - 50) / 100 >= Math.abs(ii.y - 50) / 100 - .001 && (ii.x < 10 || ii.x > 90);
        for (let Ri = 0; Ri < 6; Ri++) {
          if (!this.edgePlaced.some((ei => Math.hypot((ei.x - ii.x) / 100 * ui, (ei.y - ii.y) / 100 * Ui) < 48))) break;
          ei ? ii.y = Math.min(90, ii.y + 48 / Ui * 100) : ii.x = Math.min(90, ii.x + 48 / ui * 100)
        }
        this.edgePlaced.push({
          x: ii.x,
          y: ii.y
        })
      }
      showBar(ii) {
        var ui;
        if (!this.bar) return;
        const Ui = Math.round(ii);
        if (Ui === this.barShownPct) return;
        const ei = Ui >= 0;
        if (ei !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", ei), this.barShownPct = Ui, Ui < 0) return;
        null === (ui = this.bar.fill) || void 0 === ui || ui.style.setProperty("transform", `scaleX(${Ui/100})`);
        const Ri = xu(ii);
        this.bar.seconds && Ri !== this.barSeconds && (this.barSeconds = Ri, this.bar.seconds.textContent = Ri)
      }
      keepThawFor(ii) {
        ii !== this.shownCount && (this.shownCount = ii, this.thaw.clear())
      }
      drawRing(ii, ui, Ui, ei, Ri, mi) {
        var li;
        const Gi = this.rings.get(ii);
        if (!Gi) return;
        const Ii = mi <= Wi;
        Gi.group.classList.contains("InRange") !== Ii && Gi.group.classList.toggle("InRange", Ii);
        let vi = "";
        if (mi <= 24) {
          let ii = !1;
          for (let mi = 0; mi <= 40; mi++) {
            const li = mi / 40 * Math.PI * 2;
            this.target[0] = Ui + Math.cos(li) * Wi, this.target[1] = ei + .06, this.target[2] = Ri + Math.sin(li) * Wi;
            const Gi = ui.projectWorldPosToViewport(this.target);
            Gi ? (vi += `${ii?"L":"M"}${Gi.x.toFixed(2)} ${Gi.y.toFixed(2)}`, ii = !0) : ii = !1
          }
        }
        if ((null === (li = Gi.paths[0]) || void 0 === li ? void 0 : li.getAttribute("d")) !== vi)
          for (const Wi of Gi.paths) Wi.setAttribute("d", vi)
      }
      turnArrow(ii) {
        const [ui, Ui, ei] = this.store.frozenBy;
        if (!this.arrow || !ui || !this.api.checkValid(this.localPlayerId)) return;
        const Ri = this.api.bY(this.localPlayerId),
          Wi = Math.round(180 * (Math.atan2(Ui - Ri[0], ei - Ri[2]) - ii) / Math.PI);
        Wi !== this.shownArrowDeg && (this.shownArrowDeg = Wi, this.arrow.style.transform = `rotate(${Wi}deg)`)
      }
    }
    const Fu = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      xu = ii => `${Math.max(0,(100-ii)/100*1.5).toFixed(1)}s`;
    Ui(914).e.clientTicksPerSecond;
    var au = Ui(39235);
    const Au = "FortsHudActive";
    class Mu {
      constructor(ii, ui, Ui) {
        this.api = ii, this.localPlayerId = ui, this.store = Ui, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = ii => {
          this.element = ii, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = ii => {
          let {
            duration: ui
          } = ii;
          if (!(ui >= 300) || !this.holdsLauncher()) return;
          const Ui = performance.now();
          this.firedAt = Ui, this.readyAt = Ui + ui, this.fireMs = ui
        }, this.onTouchEnd = ii => {
          const ui = ii.changedTouches[0];
          ui && ii.target instanceof HTMLCanvasElement && (this.tap = {
            x: ui.clientX,
            y: ui.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(Au), this.barToken = si.h.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const ii = this.element;
        if (!ii) return;
        const ui = performance.now(),
          Ui = this.store.self.frozenEndsAt > ui,
          ei = Math.max(0, this.readyAt - ui),
          Ri = Math.round(48 * (1 - Math.min(1, ei / this.fireMs))) / 48;
        Ri !== this.shownFill && (this.shownFill = Ri, ii.style.setProperty("--fortsReload", String(Ri)));
        const Wi = 0 === ei;
        Wi !== this.shownReady && (Wi && !1 === this.shownReady && !Ui && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Wi, ii.classList.toggle("Ready", Wi)), Ui !== this.shownFrozen && (this.shownFrozen = Ui, ii.classList.toggle("Frozen", Ui));
        const mi = (0, au.e)();
        mi !== this.shownTapAim && (this.shownTapAim = mi, ii.classList.toggle("TapAim", mi)), Wi || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const li = mi && this.tapPlaced && ui < this.tapShownUntil;
        li !== this.shownTapVisible && (this.shownTapVisible = li, ii.classList.toggle("TapShown", li))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const ii = performance.now();
        if (!(this.store.self.frozenEndsAt > ii) && this.holdsLauncher()) {
          if ((0, au.e)()) {
            if (ii - this.tap.at > 150) return;
            this.placeAtTap()
          }
          ii >= this.readyAt - 50 || ii - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const ii of this.timers.values()) window.clearTimeout(ii);
        si.h.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(Au), this.element = null
      }
      holdsLauncher() {
        var ii;
        return "Snowball Launcher" === (null === (ii = this.api.jK(this.localPlayerId)) || void 0 === ii ? void 0 : ii.name)
      }
      placeAtTap() {
        const ii = this.element;
        ii && (this.tapPlaced = !0, ii.style.setProperty("--fortsTapX", `${this.tap.x}px`), ii.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(ii, ui) {
        const Ui = this.element;
        Ui && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + ui), Ui.classList.remove(ii), Ui.offsetWidth, Ui.classList.add(ii), window.clearTimeout(this.timers.get(ii)), this.timers.set(ii, window.setTimeout((() => {
          Ui.classList.remove(ii)
        }), ui)))
      }
    }
    class bu {
      constructor(ii) {
        this.api = ii, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ii, ui) {
        const Ui = document.createElement("div");
        Ui.className = "FortsSplat Froze", Ui.hidden = !0;
        for (let Ri = 0; Ri < 8; Ri++) {
          const ii = document.createElement("i");
          ii.style.rotate = 45 * Ri + "deg", Ui.append(ii)
        }
        const ei = document.createElement("b");
        ei.textContent = "FROZEN!", Ui.append(ei), this.root.append(Ui), this.splats.push({
          element: Ui,
          victimId: ii,
          feet: ui,
          until: performance.now() + 800
        })
      }
      frame(ii) {
        if (0 === this.splats.length) return;
        const ui = performance.now();
        this.splats = this.splats.filter((Ui => {
          var ei;
          if (ui >= Ui.until) return Ui.element.remove(), !1;
          const Ri = null !== (ei = this.api.getPositionView(Ui.victimId)) && void 0 !== ei ? ei : Ui.feet;
          this.target[0] = Ri[0], this.target[1] = Ri[1] + 1.1, this.target[2] = Ri[2];
          const Wi = ii.projectWorldPosToViewport(this.target);
          return (0, yu.c)(Ui.element, !Wi), Wi && (0, yu.b)(Ui.element, Wi.x, Wi.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Ju = {
      ...Si.f,
      desktop: {
        capacity: 1400,
        perS: 120
      },
      touch: {
        capacity: 600,
        perS: 50
      },
      roofThickness: 1
    };
    const wu = function(ii, ui, Ui, ei) {
      let {
        localPlayerId: Ri
      } = ei;
      const Wi = new ai;
      let mi = null,
        li = null,
        Si = null,
        Pi = null,
        Di = null;
      return {
        onCreate: ii => {
          mi = new Mu(ii, Ri, Wi), li = new ou(ii, Ri, Wi), Si = new bu(ii), Pi = new vi.d(ii, Ju), Di = (0, Ii.J)((0, Gi.createElement)(ku, {
            store: Wi,
            reticle: mi,
            markers: li
          }))
        },
        onClose: () => {
          var ii, ui, Ui, ei, Ri;
          null === (ii = Di) || void 0 === ii || ii(), null === (ui = mi) || void 0 === ui || ui.dispose(), mi = null, null === (Ui = li) || void 0 === Ui || Ui.dispose(), li = null, null === (ei = Si) || void 0 === ei || ei.dispose(), Si = null, null === (Ri = Pi) || void 0 === Ri || Ri.dispose(), Pi = null, Wi.dispose()
        },
        onAfterRender: (ii, ui) => {
          var Ui, ei, Ri, Gi;
          null === (Ui = mi) || void 0 === Ui || Ui.frame(), null === (ei = li) || void 0 === ei || ei.frame(ui), null === (Ri = Si) || void 0 === Ri || Ri.frame(ui), null === (Gi = Pi) || void 0 === Gi || Gi.onAfterRender(ui.cameraPosition, function(ii) {
            const ui = ii.round.wire;
            return "round" !== ui[0] ? 0 : "blizzard" === ui[5] || "suddenDeath" === ui[5] ? 1 : .25
          }(Wi))
        },
        onPlayerClick: ii => {
          var ui;
          ii === Ri && (null === (ui = mi) || void 0 === ui || ui.clicked())
        },
        onReceivedMessageFromServer: (ii, ui) => {
          switch (ii) {
            case "fortsRound":
              Wi.receiveRound(ui);
              break;
            case "fortsSelf":
              Wi.receiveSelf(ui);
              break;
            case "fortsToast":
              Wi.receiveToast(ui);
              break;
            case "fortsIntro":
              Wi.receiveIntro(ui);
              break;
            case "fortsHit": {
              var Ui, ei;
              const [ii, Ri, Wi, li] = ui;
              null === (Ui = mi) || void 0 === Ui || Ui.hit(), null === (ei = Si) || void 0 === ei || ei.add(ii, [Ri, Wi, li]);
              break
            }
            case "fortsFrozenBy":
              Wi.receiveFrozenBy(ui);
              break;
            case "fortsMarkers":
              Wi.receiveMarkers(ui);
              break;
            case "fortsBoard":
              Wi.receiveBoard(ui);
              break;
            case "fortsItem":
              Wi.receiveItem(ui);
              break;
            case "fortsRoundEnd":
              Wi.receiveRoundEnd(ui)
          }
        }
      }
    }
  },
  65245: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      e: () => li,
      f: () => Ri
    });
    const ei = 1 / .6;

    function Ri(ii, ui, Ui) {
      return {
        at: ii,
        colours: [ui, Ui],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Wi = {
      kind: "smokePuff"
    };

    function mi(ii) {
      const [
        [ui, Ui, ei],
        [Ri, Wi, mi]
      ] = ii.colours, [li, Gi] = "number" === typeof ii.alpha ? [ii.alpha, ii.alpha] : ii.alpha, Ii = {
        minColor: [ui, Ui, ei, li],
        maxColor: [Ri, Wi, mi, Gi]
      }, vi = [{
        timeFraction: 0,
        ...Ii
      }];
      return ii.hold && vi.push({
        timeFraction: ii.hold,
        ...Ii
      }), vi.push({
        timeFraction: 1,
        minColor: [ui, Ui, ei, 0],
        maxColor: [Ri, Wi, mi, 0]
      }), vi
    }
    class li {
      constructor(ii, ui, Ui) {
        this.style = ii, this.capacity = ui, this.half = Ui, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ii, ui, Ui) {
        var ei;
        let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ui === this.lastFrame) return !1;
        if (this.lastFrame = Ui, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Wi = null !== (ei = this.particles) && void 0 !== ei ? ei : this.make(ii, ui, Ui);
        return Wi && (Wi.moveTo(ui, this.half), Wi.emit(Ri)), !0
      }
      make(ii, ui, Ui) {
        if (Ui - this.failedFrame < this.retryFrames && Ui >= this.failedFrame) return null;
        const Ri = ii.createParticles(function(ii, ui) {
          var Ui, Ri;
          return {
            texture: null !== (Ui = ii.texture) && void 0 !== Ui ? Ui : ii.soft ? Wi : "square_particle",
            capacity: ui,
            minLifeTime: ii.life[0] / ei,
            maxLifeTime: ii.life[1] / ei,
            minEmitPower: ii.power[0] * ei,
            maxEmitPower: ii.power[1] * ei,
            minSize: ii.size[0],
            maxSize: ii.size[1],
            emitRate: 0,
            gravity: [0, ii.lift * ei * ei, 0],
            dir1: [-ii.spread, 1, -ii.spread],
            dir2: [ii.spread, 1, ii.spread],
            colorGradients: ii.ramp ? (Ri = ii.ramp, Ri.map((ii => {
              let {
                at: ui,
                colours: [
                  [Ui, ei, Ri],
                  [Wi, mi, li]
                ],
                alpha: Gi
              } = ii;
              return {
                timeFraction: ui,
                minColor: [Ui, ei, Ri, Gi],
                maxColor: [Wi, mi, li, Gi]
              }
            }))) : mi(ii),
            blendMode: ii.blendMode,
            shrinkFrom: ii.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ui,
          half: this.half
        });
        return Ri.isLive() ? (this.retryFrames = 0, this.particles = Ri, Ri) : (Ri.dispose(), this.failedFrame = Ui, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ii;
        null === (ii = this.particles) || void 0 === ii || ii.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65815: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(121);
    class Ri {
      constructor(ii, ui) {
        this.api = ii, this.style = ui, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, ei.isMobile)() ? ui.touch : ui.desktop;
        const {
          half: Ui,
          low: Ri,
          high: Wi
        } = ui.box;
        this.boxHalfExtents = [Ui, (Wi - Ri) / 2, Ui]
      }
      onAfterRender(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ui = performance.now(),
          ei = 0 === this.lastMs ? 0 : Math.min(Ui - this.lastMs, 250) / 1e3;
        this.lastMs = Ui;
        const {
          half: Ri,
          low: Wi,
          high: mi
        } = this.style.box, li = Math.hypot(ii[0] - this.last[0], ii[1] - this.last[1], ii[2] - this.last[2]) > Ri;
        if (this.last[0] = ii[0], this.last[1] = ii[1], this.last[2] = ii[2], li && this.dispose(), (li || Ui >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Ui + 250, this.roofed = this.hasRoof(ii)), !this.api.particlesEnabled()) return void this.dispose();
        const Gi = this.tier.perS * ui;
        if (this.roofed || Gi <= 0) return void(this.budget = 0);
        const Ii = this.at;
        let vi;
        Ii[0] = ii[0], Ii[1] = ii[1] + (Wi + mi) / 2, Ii[2] = ii[2], this.system ? (this.budget = Math.min(this.budget + Gi * ei, Gi / 4), vi = Math.floor(this.budget), this.budget -= vi) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Ii,
          half: this.boxHalfExtents
        }), vi = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), vi > 0 && (this.system.moveTo(Ii, this.boxHalfExtents), this.system.emit(vi))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ii;
        null === (ii = this.system) || void 0 === ii || ii.dispose(), this.system = null
      }
      hasRoof(ii) {
        let [ui, Ui, ei] = ii;
        const Ri = Math.floor(ui),
          Wi = Math.floor(ei);
        let mi = 0;
        for (let li = Math.floor(Ui) + 1; li <= Math.floor(Ui) + this.style.box.high; li++)
          if (mi = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Ri, li, Wi)) ? mi + 1 : 0, mi >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65821: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      f: () => Gi
    });
    var ei = Ui(3983),
      Ri = Ui(65245);

    function Wi(ii, ui, Ui, ei) {
      let [Ri, Wi, mi] = ii;
      return [{
        timeFraction: 0,
        minColor: [Ri, Wi, mi, 0]
      }, {
        timeFraction: Ui,
        minColor: [Ri, Wi, mi, ui]
      }, {
        timeFraction: ei,
        minColor: [Ri, Wi, mi, ui]
      }, {
        timeFraction: 1,
        minColor: [Ri, Wi, mi, 0]
      }]
    }
    const mi = [8, 12],
      li = .3,
      Gi = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: mi[0] / Ri.c,
          maxLifeTime: mi[1] / Ri.c,
          minEmitPower: 1.1 * Ri.c * .8,
          maxEmitPower: 1.1 * Ri.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [li, -1, li],
          colorGradients: Wi([245, 250, 255], .9, .12, .85),
          blendMode: ei.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Ii = [.9, 1.2],
      vi = [.04, .1],
      Si = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: Ii[0] / Ri.c,
          maxLifeTime: Ii[1] / Ri.c,
          minEmitPower: 14 * Ri.c * .9,
          maxEmitPower: 14 * Ri.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [vi[0], -1, vi[0]],
          dir2: [vi[1], -1, vi[1]],
          colorGradients: Wi([190, 210, 235], .6, .08, .9),
          blendMode: ei.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  65478: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      c: () => Wi
    });
    const ei = new WeakMap;

    function Ri(ii) {
      let ui = ei.get(ii);
      return ui || (ui = {
        hidden: ii.hidden,
        x: NaN,
        y: NaN
      }, ei.set(ii, ui)), ui
    }

    function Wi(ii, ui) {
      const Ui = Ri(ii);
      Ui.hidden !== ui && (Ui.hidden = ui, ii.hidden = ui)
    }

    function mi(ii, ui, Ui) {
      const ei = Ri(ii);
      ei.x === ui && ei.y === Ui || (ei.x = ui, ei.y = Ui, ii.style.translate = `${ui}vw ${Ui}vh`)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);