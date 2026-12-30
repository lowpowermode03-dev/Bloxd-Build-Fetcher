export const id = 34;
export const ids = [34];
export const modules = {
  40096: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(66);

    function Kw(ww, dw) {
      (0, sw.useLayoutEffect)((() => {
        if (!dw) return;
        const xw = document.documentElement.classList;
        return xw.add(ww), () => {
          xw.remove(ww)
        }
      }), [ww, dw])
    }
  },
  66037: (ww, dw, xw) => {
    function sw(ww, dw, xw) {
      var sw;
      const {
        width: Kw,
        height: ow
      } = xw, vw = null !== (sw = ww.text) && void 0 !== sw ? sw : ww, Ow = (vw.x / 100 - .5) * Kw, Ww = (vw.y / 100 - .5) * ow, Sw = Kw / 2 - dw.x;
      if (null !== ww.text && Math.abs(Ow) <= Sw && Ww >= dw.top - ow / 2 && Ww <= ow / 2 - dw.bottom) return {
        x: vw.x,
        y: vw.y
      };
      const Cw = Math.min(0 === Ow ? 1 / 0 : Sw / Math.abs(Ow), Ww > 0 ? (ow / 2 - dw.bottom) / Ww : Ww < 0 ? (dw.top - ow / 2) / Ww : 1 / 0);
      return !Number.isFinite(Cw) || Cw < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Ow * Cw / Kw * 100,
        y: 50 + Ww * Cw / ow * 100
      }
    }
    xw.d(dw, {
      e: () => sw
    })
  },
  66348: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Xd
    });
    let sw = function(ww) {
      return ww[ww.Info = 0] = "Info", ww[ww.Own = 1] = "Own", ww[ww.Present = 2] = "Present", ww[ww.Urgent = 3] = "Urgent", ww
    }({});
    const Kw = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      ow = 2.5,
      vw = 1500,
      Ow = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Ww = xw(66),
      Sw = xw(5027),
      Cw = xw(66117),
      Hw = xw(66123),
      bw = xw(1412),
      mw = xw.n(bw),
      Dw = xw(42888),
      Yw = xw(1567),
      tw = xw(7265),
      Mw = xw(2038),
      nw = xw(40096),
      Vw = xw(42896),
      Iw = xw(17),
      Nw = xw(30),
      Pw = xw(65709);
    const yw = 180,
      Ew = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function fw(ww, dw, xw) {
      const [, , ...sw] = ww;
      return [dw, xw, ...sw]
    }

    function Jw(ww, dw, xw) {
      const sw = JSON.stringify(dw.wire[1]),
        Kw = ww.waiting.filter((ww => JSON.stringify(ww.wire[1]) !== sw)),
        ow = dw.wire[5],
        vw = Kw.findIndex((ww => ww.wire[5] < ow)),
        Ow = -1 === vw ? [...Kw, dw] : [...Kw.slice(0, vw), dw, ...Kw.slice(vw)];
      if (Ow.length > 4) {
        const ww = Ow[Ow.length - 1].wire[5];
        Ow.splice(Ow.findIndex((dw => dw.wire[5] === ww)), 1)
      }
      const {
        plate: Ww
      } = ww, Sw = null !== Ww && Ww.until > xw ? {
        ...Ww,
        until: Math.max(xw, Math.min(Ww.until, ww.plateShownAt + 1800))
      } : Ww;
      return {
        ...ww,
        plate: Sw,
        waiting: Ow
      }
    }

    function pw(ww, dw) {
      let xw = ww;
      if (xw.big && dw >= xw.big.until + yw && (xw = {
          ...xw,
          big: null
        }), xw.plate && dw < xw.plate.until + yw) return xw;
      const sw = xw.waiting.filter((ww => dw - ww.at < 8e3));
      if (0 === sw.length) return null === xw.plate && 0 === xw.waiting.length ? xw : {
        ...xw,
        plate: null,
        waiting: []
      };
      const [Kw, ...ow] = sw, vw = ow.length > 0 ? Math.min(Kw.wire[3], 1800) : Kw.wire[3];
      return {
        ...xw,
        plate: {
          ...Kw,
          until: dw + vw
        },
        plateShownAt: dw,
        waiting: ow
      }
    }
    const Tw = "fortsRoundChanged",
      Uw = "fortsSelfChanged",
      iw = "fortsToastChanged",
      aw = "fortsMarkersChanged",
      Aw = "fortsRoundEndChanged",
      jw = "fortsFrozenByChanged",
      hw = "fortsItemChanged",
      qw = "fortsBoardChanged",
      uw = "fortsIntroChanged",
      rw = ["", !1, 0, 0, [], null],
      lw = "snowballFortsHintsSeen";

    function kw() {
      var ww;
      return null !== (ww = Nw.k.getItem(lw)) && void 0 !== ww ? ww : []
    }

    function Qw(ww) {
      var dw;
      const xw = ww[1][0];
      return null !== (dw = Kw.find((ww => ww === xw))) && void 0 !== dw ? dw : null
    }
    class Rw {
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
        }, this.toasts = Ew, this.intro = {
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
          wire: rw,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(ww) {
        const dw = "round" === ww[0] && "starting" !== ww[5] ? (0, Pw.c)(ww[4], this.round.endsAt) : 0;
        this.round = {
          wire: ww,
          endsAt: dw,
          move: this.lineMove(ww)
        }, "round" === ww[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === ww[0] && this.receiveBoard(rw), Iw.m.Mb(Tw, this.round, !0)
      }
      lineMove(ww) {
        const dw = this.round.wire;
        if ("round" !== ww[0] || "starting" === ww[5]) return null;
        if ("round" !== dw[0] || "starting" === dw[5] || dw[2] === ww[2]) return this.round.move;
        const xw = ww[2] - dw[2],
          sw = xw > 0 ? "Ice" : "Snow",
          Kw = Math.abs(xw),
          ow = performance.now(),
          vw = this.round.move,
          Ow = (null === vw || void 0 === vw ? void 0 : vw.gainer) === sw && ow - this.moveAt < 100;
        return this.moveAt = ow, {
          gainer: sw,
          rows: Ow ? vw.rows + Kw : Kw,
          key: ++this.moveKey
        }
      }
      receiveSelf(ww) {
        let [, , dw, xw, sw] = ww;
        const Kw = performance.now(),
          ow = this.self.frozenEndsAt > Kw;
        this.self = {
          frozenEndsAt: dw > 0 ? Kw + dw : 0,
          frozenMs: dw > 0 ? ow ? this.self.frozenMs : dw : 1,
          thawing: xw,
          protectedEndsAt: sw > 0 ? Kw + sw : 0
        }, Iw.m.Mb(Uw, this.self, !0)
      }
      receiveToast(ww) {
        const dw = this.unseenOnly(ww);
        dw && this.setToasts(function(ww, dw, xw, Kw) {
          const ow = {
            wire: dw,
            key: xw,
            at: Kw,
            until: Kw + dw[3]
          };
          if ("big" === dw[0]) {
            if (dw[5] === sw.Urgent || Kw - ww.lastBigAt >= 15e3) {
              const {
                big: dw
              } = ww;
              return pw({
                ...null !== dw && dw.until - Kw > dw.wire[3] / 2 && dw.wire[5] !== sw.Urgent ? Jw(ww, {
                  ...dw,
                  at: Kw,
                  wire: fw(dw.wire, "plate", dw.wire[1])
                }, Kw) : ww,
                big: ow,
                lastBigAt: Kw
              }, Kw)
            }
            return pw(Jw(ww, {
              ...ow,
              wire: fw(dw, "plate", dw[1])
            }, Kw), Kw)
          }
          return pw(Jw(ww, ow, Kw), Kw)
        }(this.toasts, dw, ++this.toastKey, performance.now()))
      }
      receiveIntro(ww) {
        let [dw, xw, sw, Kw] = ww;
        this.intro = {
          map: dw,
          isNew: xw,
          modifier: sw,
          key: this.intro.key + 1,
          until: performance.now() + Kw
        }, Iw.m.Mb(uw, this.intro, !0)
      }
      receiveMarkers(ww) {
        this.markers = ww, this.markersAt = performance.now(), Iw.m.Mb(aw, this.markers, !0)
      }
      receiveRoundEnd(ww) {
        const dw = "roundEnd" === ww[0] ? performance.now() + ww[6] : 0;
        this.roundEnd = {
          wire: ww,
          key: this.roundEnd.key + 1,
          closesAt: dw
        }, Iw.m.Mb(Aw, this.roundEnd, !0)
      }
      receiveItem(ww) {
        let [dw, xw, sw, Kw] = ww;
        this.item = {
          item: dw,
          charges: xw,
          endsAt: performance.now() + sw,
          ms: Math.max(1, Kw)
        }, Iw.m.Mb(hw, this.item, !0)
      }
      receiveBoard(ww) {
        this.board = {
          wire: ww,
          startsAt: (0, Pw.c)(ww[2], this.board.startsAt)
        }, Iw.m.Mb(qw, this.board, !0)
      }
      receiveFrozenBy(ww) {
        this.frozenBy = ww, Iw.m.Mb(jw, this.frozenBy, !0)
      }
      unseenOnly(ww) {
        const dw = Qw(ww);
        return dw && kw().includes(dw) ? "warmGot" === dw ? fw(ww, ww[0], ["warmReady"]) : null : ww
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(ww) {
        var dw;
        window.clearTimeout(this.toastTimer);
        const {
          plate: xw
        } = ww;
        xw && xw.key !== (null === (dw = this.toasts.plate) || void 0 === dw ? void 0 : dw.key) && function(ww) {
          const dw = Qw(ww),
            xw = kw();
          dw && !xw.includes(dw) && Nw.k.setItem(lw, [...xw, dw])
        }(xw.wire), ww !== this.toasts && (this.toasts = ww, Iw.m.Mb(iw, this.toasts, !0));
        const sw = function(ww) {
          const dw = [ww.big, ww.plate].filter((ww => null !== ww)).map((ww => ww.until + yw));
          return dw.length > 0 ? Math.min(...dw) : null
        }(ww);
        null !== sw && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(pw(this.toasts, performance.now()))
        }), Math.max(0, sw - performance.now())))
      }
    }
    const zw = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      ew = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Gw = {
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
      Fw = {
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
      Zw = {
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
      Xw = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Bw = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Lw(ww) {
      return ww.length > 12 ? `${ww.slice(0,12)}\u2026` : ww
    }
    var gw = xw(1446);

    function wd(ww) {
      let {
        className: dw
      } = ww;
      return (0, gw.jsx)("svg", {
        className: dw,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, gw.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ww => (0, gw.jsxs)("g", {
            transform: `rotate(${ww})`,
            children: [(0, gw.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, gw.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, gw.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ww)))
        })
      })
    }

    function dd(ww) {
      let {
        className: dw
      } = ww;
      return (0, gw.jsxs)("svg", {
        className: dw,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, gw.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, gw.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, gw.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, gw.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, gw.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, gw.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, gw.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function xd(ww) {
      let {
        className: dw
      } = ww;
      return (0, gw.jsxs)("svg", {
        className: dw,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, gw.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, gw.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, gw.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, gw.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function sd(ww) {
      let {
        className: dw
      } = ww;
      return (0, gw.jsx)("svg", {
        className: dw,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, gw.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Kd = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      od = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      vd = (0, Ww.memo)((function(ww) {
        let {
          store: dw
        } = ww;
        const {
          t: xw
        } = (0, Yw.I)(), sw = (0, Mw.j)(Aw, dw.roundEnd), Kw = Math.max(0, Math.ceil((0, Vw.h)(sw.closesAt))), {
          wire: ow
        } = sw, vw = "roundEnd" === ow[0];
        if ((0, nw.c)("FortsStateRoundOver", vw), !vw) return null;
        const [, Ow, Ww, Sw, Cw, Hw, , bw, Dw, tw] = ow, Iw = function(ww, dw) {
          let [, , xw, sw, Kw, , , , , , ow] = dw;
          if (!xw) return "suddenDeathTime" === ow ? ww("snowballFortsHud:decidedLevel") : "";
          const vw = ww(zw[xw]),
            Ow = ww(zw["Ice" === xw ? "Snow" : "Ice"]),
            Ww = "Ice" === xw ? sw : Kw - sw;
          switch (ow) {
            case "fort":
              return ww("snowballFortsHud:decidedFort", {
                team: vw,
                loser: Ow
              });
            case "ground":
              return ww("snowballFortsHud:decidedGround", {
                team: vw,
                won: Ww,
                lost: Kw - Ww
              });
            case "suddenDeath":
              return ww("snowballFortsHud:decidedSuddenDeath", {
                team: vw
              });
            case "suddenDeathTime":
              return ww("snowballFortsHud:decidedSuddenDeathTime", {
                team: vw
              });
            case "teamLeft":
              return ww("snowballFortsHud:decidedTeamLeft", {
                team: vw,
                loser: Ow
              });
            default:
              return ww("snowballFortsHud:teamWins", {
                team: vw
              })
          }
        }(xw, ow);
        return (0, gw.jsxs)("div", {
          className: mw()("FortsRoundEnd", `Result-${Ow}`, Ww && `Winner-${Ww}`),
          children: [(0, gw.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, gw.jsx)("div", {
              className: "FortsRibbon",
              children: (0, gw.jsx)("span", {
                children: xw(Kd[Ow])
              })
            })
          }), Iw && (0, gw.jsx)("div", {
            className: "FortsRoundEndSub",
            children: Iw
          }), (0, gw.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, gw.jsx)(wd, {
              className: "FortsRoundEndCrest Ice"
            }), (0, gw.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, gw.jsx)("i", {
                style: {
                  width: Sw / Cw * 100 + "%"
                }
              }), (0, gw.jsx)("b", {
                style: {
                  left: Sw / Cw * 100 + "%"
                }
              })]
            }), (0, gw.jsx)(dd, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, gw.jsx)("div", {
            className: "FortsRoundEndYou",
            children: xw("snowballFortsHud:youStats", {
              freezes: Dw,
              thaws: tw
            })
          }), Hw.length > 0 && (0, gw.jsx)("div", {
            className: "FortsAwards",
            children: Hw.map((ww => {
              let [dw, sw, Kw, ow] = ww;
              return (0, gw.jsxs)("div", {
                className: mw()("FortsAward", `Team-${ow}`),
                children: [(0, gw.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: xw(od[dw].title)
                }), (0, gw.jsx)("div", {
                  className: mw()("FortsAwardName", {
                    Long: sw.length > 14
                  }),
                  children: sw
                }), (0, gw.jsx)("div", {
                  className: "FortsAwardValue",
                  children: xw(od[dw].count, {
                    count: Kw
                  })
                })]
              }, dw)
            }))
          }), (0, gw.jsxs)("div", {
            className: "FortsNextRound",
            children: [xw("snowballFortsHud:toLobby", {
              seconds: Kw
            }), bw && (0, gw.jsx)("b", {
              children: xw("snowballFortsHud:nextMap", {
                map: bw
              })
            })]
          })]
        }, sw.key)
      }));
    var Od = xw(14),
      Wd = xw(1963);
    const Sd = {
      gift: {
        Icon: xd,
        fill: "Gold"
      },
      crate: {
        Icon: function(ww) {
          let {
            className: dw
          } = ww;
          return (0, gw.jsxs)("svg", {
            className: dw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gw.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, gw.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, gw.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, gw.jsx)("rect", {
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
        Icon: function(ww) {
          let {
            className: dw
          } = ww;
          return (0, gw.jsxs)("svg", {
            className: dw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gw.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, gw.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, gw.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, gw.jsx)("path", {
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
        Icon: function(ww) {
          let {
            className: dw
          } = ww;
          return (0, gw.jsxs)("svg", {
            className: dw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gw.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, gw.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, gw.jsx)("path", {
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
        Icon: function(ww) {
          let {
            className: dw
          } = ww;
          return (0, gw.jsxs)("svg", {
            className: dw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gw.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, gw.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, gw.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, gw.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, gw.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, gw.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, gw.jsx)("circle", {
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
        Icon: function(ww) {
          let {
            className: dw
          } = ww;
          return (0, gw.jsxs)("svg", {
            className: dw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gw.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, gw.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, gw.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, gw.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, gw.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, gw.jsx)("circle", {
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
        Icon: function(ww) {
          let {
            className: dw
          } = ww;
          return (0, gw.jsxs)("svg", {
            className: dw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gw.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, gw.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: wd,
        fill: "Ice"
      },
      snowman: {
        Icon: dd,
        fill: "Ice"
      },
      star: {
        Icon: sd,
        fill: "Pine"
      },
      wall: {
        Icon: function(ww) {
          let {
            className: dw
          } = ww;
          return (0, gw.jsxs)("svg", {
            className: dw,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gw.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, gw.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Cd(ww) {
      let {
        icon: dw,
        className: xw
      } = ww;
      if (!dw || !(dw in Sd)) return null;
      const {
        Icon: sw,
        fill: Kw
      } = Sd[dw];
      return (0, gw.jsx)("div", {
        className: `FortsBadge Fill-${Kw}${xw?` ${xw}`:""}`,
        children: (0, gw.jsx)(sw, {})
      })
    }
    const Hd = "snowballFortsIntroShown";

    function bd(ww) {
      var dw;
      const xw = (0, Mw.j)(uw, ww.intro),
        [sw, Kw] = (0, Ww.useState)(null);
      (0, Ww.useEffect)((() => {
        var ww;
        const dw = performance.now();
        if (xw.until <= dw) return;
        const sw = null !== (ww = Nw.k.getItem(Hd)) && void 0 !== ww ? ww : 0;
        Nw.k.setItem(Hd, sw + 1);
        const ow = sw < 3;
        Kw({
          view: xw,
          card: ow,
          until: ow ? dw + 11e3 : xw.until,
          closableAt: dw + 1e3
        })
      }), [xw]);
      return {
        shown: function(ww) {
          const [, dw] = (0, Ww.useState)(0);
          return (0, Ww.useEffect)((() => {
            const xw = ww - performance.now();
            if (xw <= 0) return;
            const sw = window.setTimeout((() => {
              dw((ww => ww + 1))
            }), xw);
            return () => {
              window.clearTimeout(sw)
            }
          }), [ww]), ww > performance.now()
        }(null !== (dw = null === sw || void 0 === sw ? void 0 : sw.until) && void 0 !== dw ? dw : 0) ? sw : null,
        close: (0, Ww.useCallback)((() => {
          Kw(null)
        }), [])
      }
    }

    function md(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw
      } = (0, Yw.I)();
      return (0, gw.jsxs)(gw.Fragment, {
        children: [dw.map, dw.isNew && (0, gw.jsx)("span", {
          className: "FortsNewMap",
          children: xw("clientGameLobby:new")
        }), dw.modifier && `${dw.map?" \xb7 ":""}${xw(Gw[dw.modifier].name)}`]
      })
    }

    function Dd(ww) {
      var dw, xw;
      let {
        shown: sw,
        team: Kw,
        close: ow
      } = ww;
      const {
        t: vw
      } = (0, Yw.I)(), {
        isTouchScreen: Ow
      } = (0, Od.o)(["isTouchScreen"]), Sw = (0, Wd.w)(), [Cw, Hw] = (0, Ww.useState)(null), {
        top: bw
      } = (0, tw._)(Cw), Dw = null !== (dw = null === sw || void 0 === sw ? void 0 : sw.card) && void 0 !== dw && dw;
      (0, nw.c)("FortsStateIntro", Dw);
      const Mw = null !== (xw = null === sw || void 0 === sw ? void 0 : sw.closableAt) && void 0 !== xw ? xw : 0;
      if ((0, Ww.useEffect)((() => {
          if (!Dw) return;
          const ww = () => {
            performance.now() >= Mw && ow()
          };
          return window.addEventListener("pointerdown", ww, !0), () => {
            window.removeEventListener("pointerdown", ww, !0)
          }
        }), [Dw, Mw, ow]), !Dw || !sw) return null;
      const Vw = Boolean(sw.view.map || sw.view.modifier);
      return (0, gw.jsxs)("div", {
        ref: Hw,
        className: mw()("FortsIntro", `Team-${Kw}`),
        style: null === bw ? void 0 : {
          top: `max(${bw}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [Vw && (0, gw.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, gw.jsx)(md, {
            view: sw.view
          })
        }), (0, gw.jsx)("div", {
          className: "FortsIntroLead",
          children: vw("snowballFortsHud:youreOn")
        }), (0, gw.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Kw ? (0, gw.jsx)(wd, {
            className: "FortsIntroCrest"
          }) : (0, gw.jsx)(dd, {
            className: "FortsIntroCrest"
          }), vw(zw[Kw])]
        }), (0, gw.jsx)("div", {
          className: "FortsIntroGoal",
          children: vw("snowballFortsHud:introGoal")
        }), (0, gw.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, gw.jsx)(td, {
            icon: "snowflake",
            text: vw("snowballFortsHud:stepThrow")
          }), (0, gw.jsx)(td, {
            icon: "wall",
            text: vw("snowballFortsHud:stepBuild")
          }), (0, gw.jsx)(td, {
            icon: "snowman",
            text: vw("snowballFortsHud:stepThaw")
          })]
        }), !Sw && (0, gw.jsx)("div", {
          className: "FortsIntroClose",
          children: vw(Ow ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, sw.view.key)
    }

    function Yd(ww) {
      let {
        shown: dw,
        team: xw
      } = ww;
      const {
        t: sw
      } = (0, Yw.I)();
      if (!dw || dw.card) return null;
      const Kw = Boolean(dw.view.map || dw.view.modifier);
      return (0, gw.jsxs)("div", {
        className: mw()("FortsTeamChip", `Team-${xw}`),
        children: ["Ice" === xw ? (0, gw.jsx)(wd, {
          className: "FortsTeamChipCrest"
        }) : (0, gw.jsx)(dd, {
          className: "FortsTeamChipCrest"
        }), (0, gw.jsx)("b", {
          children: sw(zw[xw])
        }), Kw && (0, gw.jsx)("span", {
          children: (0, gw.jsx)(md, {
            view: dw.view
          })
        })]
      }, dw.view.key)
    }

    function td(ww) {
      let {
        icon: dw,
        text: xw
      } = ww;
      return (0, gw.jsxs)("div", {
        className: "FortsStep",
        children: [(0, gw.jsx)(Cd, {
          icon: dw,
          className: "FortsStepBadge"
        }), (0, gw.jsx)("span", {
          children: xw
        })]
      })
    }
    var cd = xw(65711),
      Md = xw(65716);

    function nd(ww) {
      let {
        store: dw,
        roundOver: xw
      } = ww;
      const {
        t: sw
      } = (0, Yw.I)(), {
        wire: Kw,
        startsAt: ow
      } = (0, Mw.j)(qw, dw.board), [vw, Ow, , Ww, , Sw] = Kw, Cw = Ww > 0;
      return !vw || xw && !Cw ? null : (0, gw.jsx)(cd.e, {
        status: (0, gw.jsx)(Md.k, {
          waiting: Cw,
          waitingFor: Ww,
          startsAt: ow,
          lead: (0, gw.jsxs)(gw.Fragment, {
            children: [vw, Ow && (0, gw.jsx)("span", {
              className: "FortsNewMap",
              children: sw("clientGameLobby:new")
            })]
          }),
          children: Sw ? (0, gw.jsx)(Id, {
            prize: Sw
          }) : void 0
        }),
        cards: null
      })
    }

    function Vd(ww) {
      let {
        store: dw
      } = ww;
      const {
        t: xw
      } = (0, Yw.I)(), sw = (0, Mw.j)(qw, dw.board).wire[4];
      return 0 === sw.length ? null : (0, gw.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, gw.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, gw.jsx)(sd, {
            className: "FortsStarBoardIcon"
          }), xw("snowballFortsHud:starBoard")]
        }), sw.map(((ww, dw) => {
          let [xw, sw] = ww;
          return (0, gw.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, gw.jsx)("b", {
              children: dw + 1
            }), (0, gw.jsx)("span", {
              children: xw
            }), (0, gw.jsxs)("em", {
              children: ["\u2b50 ", sw]
            })]
          }, xw)
        })), (0, gw.jsx)("div", {
          className: "FortsStarBoardHint",
          children: xw("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function Id(ww) {
      let {
        prize: [dw, xw]
      } = ww;
      const {
        t: sw
      } = (0, Yw.I)();
      return dw >= xw ? (0, gw.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, gw.jsx)(xd, {
          className: "FortsPrizeIcon"
        }), sw("snowballFortsHud:prizeEarned")]
      }) : (0, gw.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, gw.jsx)(xd, {
          className: "FortsPrizeIcon"
        }), (0, gw.jsx)("span", {
          children: sw("snowballFortsHud:prizeGoal", {
            target: xw
          })
        }), (0, gw.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, gw.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, gw.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: dw / xw * 100 + "%"
              }
            })
          }), (0, gw.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [dw, "/", xw]
          })]
        })]
      })
    }
    const Nd = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Pd(ww) {
      let {
        store: dw
      } = ww;
      const {
        t: xw
      } = (0, Yw.I)(), sw = (0, Mw.j)(hw, dw.item), Kw = (0, Vw.h)(sw.endsAt);
      if (!sw.item || Kw <= 0) return null;
      const ow = Ow[sw.item];
      return (0, gw.jsxs)("div", {
        className: mw()("FortsItemChip", `Item-${sw.item}`),
        children: [(0, gw.jsx)(Cd, {
          icon: sw.item,
          className: "FortsItemBadge"
        }), (0, gw.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, gw.jsxs)("div", {
            className: "FortsItemName",
            children: [xw(ew[sw.item]), ow > 0 && (0, gw.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: ow
              }, ((ww, dw) => (0, gw.jsx)("i", {
                className: mw()({
                  Spent: dw >= sw.charges
                })
              }, dw)))
            })]
          }), (0, gw.jsx)("div", {
            className: "FortsItemHint",
            children: xw(Nd[sw.item])
          }), (0, gw.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, gw.jsx)("i", {
              style: {
                animationDuration: `${sw.ms}ms`,
                animationDelay: `${Math.round(1e3*Kw-sw.ms)}ms`
              }
            })
          })]
        })]
      }, `${sw.item}${sw.endsAt}`)
    }
    const yd = (0, Ww.forwardRef)((function(ww, dw) {
        let {
          item: xw
        } = ww;
        const {
          t: sw
        } = (0, Yw.I)(), {
          Icon: Kw,
          fill: ow
        } = Sd[xw && xw in Sd ? xw : "crate"];
        return (0, gw.jsxs)("div", {
          ref: dw,
          className: "FortsMarker Kind-crate",
          children: [(0, gw.jsx)("div", {
            className: `FortsCrateBadge Fill-${ow}`,
            children: (0, gw.jsx)(Kw, {
              className: "FortsMarkerIcon"
            })
          }), (0, gw.jsx)("span", {
            children: sw(xw && xw in ew ? ew[xw] : "snowballFortsHud:grab")
          })]
        })
      })),
      Ed = "--fortsTopBarBottom",
      fd = 2 * Math.PI * 15;

    function Jd(ww) {
      let {
        store: dw,
        reticle: xw,
        markers: sw
      } = ww;
      const Kw = (0, Mw.j)(Tw, dw.round),
        ow = (0, Mw.j)(Uw, dw.self),
        vw = (0, Mw.j)(iw, dw.toasts),
        Ow = (0, Mw.j)(aw, dw.markers),
        Ww = (0, Mw.j)(jw, dw.frozenBy),
        Sw = "roundEnd" === (0, Mw.j)(Aw, dw.roundEnd).wire[0],
        Cw = "round" === Kw.wire[0] ? Kw.wire[1] : null,
        Hw = bd(dw);
      return (0, gw.jsxs)(gw.Fragment, {
        children: [(0, gw.jsx)(hd, {
          wire: Ow,
          markers: sw
        }), (0, gw.jsx)(jd, {
          self: ow,
          frozenByName: Ww[0],
          markers: sw
        }), (0, gw.jsx)(Ad, {
          reticle: xw
        }), Cw && (0, gw.jsx)(Dd, {
          shown: Hw.shown,
          team: Cw,
          close: Hw.close
        }), (0, gw.jsx)(vd, {
          store: dw
        }), (0, gw.jsx)(qd, {
          toast: vw.big,
          className: "FortsBig"
        }), !Sw && (0, gw.jsx)(pd, {
          round: Kw,
          markers: sw,
          intro: Hw.shown
        }), !Cw && (0, gw.jsx)(nd, {
          store: dw,
          roundOver: Sw
        }), !Cw && !Sw && (0, gw.jsx)(Vd, {
          store: dw
        }), (0, gw.jsxs)(Dw.h, {
          children: [(0, gw.jsx)(Pd, {
            store: dw
          }), (0, gw.jsx)(qd, {
            toast: vw.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const pd = (0, Ww.memo)((function(ww) {
      let {
        round: dw,
        markers: xw,
        intro: sw
      } = ww;
      const {
        t: Kw
      } = (0, Yw.I)(), [ow, vw] = (0, Ww.useState)(null), {
        top: Ow
      } = (0, tw._)(ow), Sw = "round" === dw.wire[0] ? dw.wire[5] : null;
      if ((0, Ww.useLayoutEffect)((() => {
          if (!ow) return;
          const ww = ow.querySelector(".FortsClock"),
            dw = () => {
              var dw, sw;
              const Kw = (null !== ww && void 0 !== ww ? ww : ow).getBoundingClientRect().bottom;
              xw.setTopBarBottom(Kw), xw.refreshRootFont();
              const vw = null !== (dw = null === (sw = ow.offsetParent) || void 0 === sw ? void 0 : sw.getBoundingClientRect().top) && void 0 !== dw ? dw : 0;
              document.documentElement.style.setProperty(Ed, `${Math.ceil(Kw-vw)}px`)
            };
          dw();
          const sw = new ResizeObserver(dw);
          return sw.observe(ow), null === ww || void 0 === ww || ww.addEventListener("transitionend", dw), ww && sw.observe(ww), () => {
            sw.disconnect(), null === ww || void 0 === ww || ww.removeEventListener("transitionend", dw), xw.setTopBarBottom(0), document.documentElement.style.removeProperty(Ed)
          }
        }), [ow, Ow, Sw, xw]), "round" !== dw.wire[0]) return null;
      const [, Cw, Hw, bw, , Dw] = dw.wire, Mw = Hw / bw * 100;
      return (0, gw.jsxs)("div", {
        ref: vw,
        className: mw()("FortsTopBar", `You-${Cw}`, `Phase-${Dw}`),
        style: null === Ow ? void 0 : {
          top: Ow
        },
        children: [(0, gw.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, gw.jsx)(wd, {
            className: "FortsCrestIcon"
          }), (0, gw.jsx)("span", {
            children: Kw("snowballFortsHud:ice")
          }), "Ice" === Cw && (0, gw.jsx)("em", {
            children: Kw("snowballFortsHud:you")
          })]
        }), (0, gw.jsx)(Td, {
          team: "Ice",
          rows: Hw,
          leading: 2 * Hw > bw,
          move: dw.move
        }), (0, gw.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, gw.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${Mw}%`
            }
          }), (0, gw.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${Mw}%`
            }
          }, Hw)]
        }), (0, gw.jsx)(Td, {
          team: "Snow",
          rows: bw - Hw,
          leading: 2 * Hw < bw,
          move: dw.move
        }), (0, gw.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, gw.jsx)(dd, {
            className: "FortsCrestIcon"
          }), (0, gw.jsx)("span", {
            children: Kw("snowballFortsHud:snow")
          }), "Snow" === Cw && (0, gw.jsx)("em", {
            children: Kw("snowballFortsHud:you")
          })]
        }), (0, gw.jsx)(Ud, {
          round: dw
        }), (0, gw.jsx)(Yd, {
          shown: sw,
          team: Cw
        })]
      })
    }));

    function Td(ww) {
      var dw, xw;
      let {
        team: sw,
        rows: Kw,
        leading: ow,
        move: vw
      } = ww;
      const Ow = (null === vw || void 0 === vw ? void 0 : vw.gainer) === sw ? vw : null,
        [Sw, Cw] = (0, Ww.useState)(null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.key) && void 0 !== dw ? dw : 0),
        Hw = null !== Ow && Ow.key !== Sw;
      return (0, gw.jsxs)("div", {
        className: mw()("FortsRowsHeld", sw, {
          Leading: ow
        }),
        children: [(0, gw.jsx)("b", {
          className: mw()({
            Gained: Hw
          }),
          children: Kw
        }, `rows${null!==(xw=null===Ow||void 0===Ow?void 0:Ow.key)&&void 0!==xw?xw:0}`), Hw && (0, gw.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            Cw(Ow.key)
          },
          children: ["+", Ow.rows]
        }, `gain${Ow.key}`)]
      })
    }

    function Ud(ww) {
      let {
        round: dw
      } = ww;
      const {
        t: xw
      } = (0, Yw.I)(), sw = Math.max(0, Math.ceil((0, Vw.h)(dw.endsAt)));
      if ("round" !== dw.wire[0]) return null;
      const Kw = dw.wire[5],
        ow = "starting" === Kw ? Math.ceil(dw.wire[4] / 1e3) : sw,
        vw = "starting" !== Kw && sw <= 10;
      return (0, gw.jsxs)("div", {
        className: mw()("FortsClock", {
          Urgent: vw
        }),
        children: ["blizzard" === Kw && (0, gw.jsx)("span", {
          className: "FortsClockTag",
          children: xw("snowballFortsHud:blizzard")
        }), "suddenDeath" === Kw && (0, gw.jsx)("span", {
          className: "FortsClockTag",
          children: xw("snowballFortsHud:suddenDeath")
        }), (0, gw.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(ow / 60), ":", String(ow % 60).padStart(2, "0")]
        }, vw ? ow : "time")]
      })
    }
    const Ad = (0, Ww.memo)((function(ww) {
      let {
        reticle: dw
      } = ww;
      return (0, gw.jsxs)("div", {
        className: "FortsReticle",
        ref: dw.bindElement,
        children: [(0, gw.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, gw.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, gw.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: fd
            }
          }), (0, gw.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, gw.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, gw.jsx)(wd, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function jd(ww) {
      let {
        self: dw,
        frozenByName: xw,
        markers: sw
      } = ww;
      const {
        t: Kw
      } = (0, Yw.I)(), ow = (0, Vw.h)(dw.frozenEndsAt), vw = 0 !== dw.frozenEndsAt && ow > 0, Ow = (0, Vw.h)(dw.protectedEndsAt) > 0 && 0 !== dw.protectedEndsAt;
      return (0, nw.c)("FortsStateFrozen", vw), vw ? (0, gw.jsxs)("div", {
        className: mw()("FortsFrozen", {
          Thawing: dw.thawing
        }),
        children: [(0, gw.jsx)("div", {
          className: "FortsFrost"
        }), (0, gw.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, gw.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, gw.jsx)(wd, {
              className: "FortsFrozenIcon"
            }), Kw("snowballFortsHud:frozen")]
          }), xw && (0, gw.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, gw.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: sw.bindArrow,
              children: "\u25b2"
            }), Kw("snowballFortsHud:frozenBy", {
              name: Lw(xw)
            })]
          }), (0, gw.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, gw.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, gw.jsx)("i", {
                style: {
                  animationDuration: `${dw.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*ow-dw.frozenMs)}ms`
                }
              }, dw.frozenEndsAt)
            }), (0, gw.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(ow)
            })]
          }), (0, gw.jsx)("div", {
            className: "FortsFrozenHint",
            children: dw.thawing ? Kw("snowballFortsHud:thawing") : Kw("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Ow ? (0, gw.jsx)("div", {
        className: "FortsSafe",
        children: Kw("snowballFortsHud:safe")
      }) : null
    }
    const hd = (0, Ww.memo)((function(ww) {
      let {
        wire: dw,
        markers: xw
      } = ww;
      const {
        t: sw
      } = (0, Yw.I)();
      return (0, gw.jsxs)("div", {
        ref: xw.bindRoot,
        className: "FortsMarkers",
        children: [(0, gw.jsxs)("div", {
          ref: xw.bindThawBar,
          className: "FortsThawBar",
          children: [(0, gw.jsx)("span", {
            children: sw("snowballFortsHud:thawingFriend")
          }), (0, gw.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, gw.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, gw.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, gw.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: dw.map(((ww, dw) => {
            let [sw] = ww;
            return "frozenFriend" === sw ? (0, gw.jsxs)("g", {
              ref: xw.bindRing(dw),
              children: [(0, gw.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, gw.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${sw}${dw}`) : null
          }))
        }), dw.map(((ww, dw) => {
          let [Kw, , , , , , ow] = ww;
          return "crate" === Kw ? (0, gw.jsx)(yd, {
            ref: xw.bindMarker(dw),
            item: null !== ow && void 0 !== ow ? ow : ""
          }, `${Kw}${dw}`) : "present" === Kw ? (0, gw.jsxs)("div", {
            ref: xw.bindMarker(dw),
            className: "FortsMarker Kind-present",
            children: [(0, gw.jsx)(xd, {
              className: "FortsMarkerIcon"
            }), (0, gw.jsx)("span", {
              children: sw("snowballFortsHud:grab")
            })]
          }, `${Kw}${dw}`) : (0, gw.jsxs)("div", {
            ref: xw.bindMarker(dw),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, gw.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, gw.jsx)(wd, {
                className: "FortsMarkerIcon"
              }), (0, gw.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, gw.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, gw.jsx)("span", {
              className: "FortsThawOut",
              children: sw("snowballFortsHud:thaw")
            }), (0, gw.jsx)("span", {
              className: "FortsThawBlocked",
              children: sw("snowballFortsHud:thawBlocked")
            }), (0, gw.jsxs)("span", {
              className: "FortsThawIn",
              children: [sw("snowballFortsHud:thawStay"), " ", (0, gw.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${Kw}${dw}`)
        }))]
      })
    }));

    function qd(ww) {
      let {
        toast: dw,
        className: xw
      } = ww;
      const {
        t: sw
      } = (0, Yw.I)(), Kw = function(ww) {
        const [, dw] = (0, Ww.useState)(0);
        (0, Ww.useEffect)((() => {
          if (!ww) return;
          const xw = [ww.until, ww.until + yw].map((ww => window.setTimeout((() => {
            dw((ww => ww + 1))
          }), Math.max(0, ww - performance.now()))));
          return () => {
            for (const ww of xw) window.clearTimeout(ww)
          }
        }), [ww]);
        const xw = performance.now();
        if (!ww || xw >= ww.until + yw) return "hidden";
        return xw >= ww.until ? "leaving" : "shown"
      }(dw);
      if ("hidden" === Kw || !dw) return null;
      const [, ow, vw, , Ow] = dw.wire, {
        title: Sw,
        detail: Cw
      } = function(ww, dw) {
        switch (dw[0]) {
          case "countdown":
            return {
              title: String(dw[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: ww(Fw[dw[1]].title), detail: ww("snowballFortsHud:toastMomentSoon", {
                seconds: dw[2]
              })
            };
          case "moment":
            return {
              title: ww(Fw[dw[1]].title), detail: ww(Fw[dw[1]].detail)
            };
          case "modifier": {
            const xw = Gw[dw[1]];
            return {
              title: ww("snowballFortsHud:toastModifier", {
                name: ww(xw.name)
              }),
              detail: ww(xw.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: ww("streakLost" === dw[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: ww("snowballFortsHud:toastStreakEnded", {
                by: Lw(dw[1]),
                name: Lw(dw[2]),
                rows: dw[3]
              })
            };
          case "streakYou":
            return {
              title: ww("snowballFortsHud:toastStreakYou", {
                count: dw[1]
              }), detail: ww("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: dw[1] ? ww("snowballFortsHud:toastCrateFor", {
                team: ww(zw[dw[1]])
              }) : ww("snowballFortsHud:toastCrateDrop"), detail: ww(dw[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: ww("snowballFortsHud:toastAlreadyHaveItem", {
                item: ww(ew[dw[1]])
              }), detail: ww("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: ww(Xw[dw[0]], {
                item: ww(ew[dw[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: ww("snowballFortsHud:toastEnemyHasItem", {
                name: Lw(dw[1]),
                item: ww(ew[dw[2]])
              }), detail: ww("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === dw[1] ? ww("snowballFortsHud:toastMistletoeThawedOne") : ww("snowballFortsHud:toastMistletoeThawedMany", {
                count: dw[1]
              }), detail: ww("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return dw[2] ? {
              title: ww("snowballFortsHud:toastPresentForYou"),
              detail: ww("snowballFortsHud:toastPresentGrab", {
                rows: dw[3]
              })
            } : {
              title: ww("snowballFortsHud:toastPresentFor", {
                team: ww(zw[dw[1]])
              }),
              detail: ww("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: ww("snowballFortsHud:toastGotPresent"), detail: ww("snowballFortsHud:toastPresentMoves", {
                rows: dw[1]
              })
            };
          case "almostThere":
            return {
              title: ww("snowballFortsHud:toastAlmostThere"), detail: ww("snowballFortsHud:toastPushInto", {
                team: ww(zw[dw[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [xw, sw] = Bw[dw[0]];
            return {
              title: ww(xw, {
                name: Lw(dw[1])
              }),
              detail: ww(sw)
            }
          }
          default: {
            const [xw, sw] = Zw[dw[0]];
            return {
              title: ww(xw),
              detail: sw ? ww(sw) : ""
            }
          }
        }
      }(sw, ow), Hw = (0, gw.jsxs)("div", {
        className: mw()(xw, `Tone-${vw}`, {
          Leaving: "leaving" === Kw,
          HasIcon: !!Ow
        }),
        children: [(0, gw.jsx)(Cd, {
          icon: Ow,
          className: `${xw}Badge`
        }), (0, gw.jsxs)("div", {
          className: `${xw}Text`,
          children: [(0, gw.jsx)("div", {
            className: `${xw}Title`,
            children: Sw
          }), Cw && (0, gw.jsx)("div", {
            className: `${xw}Detail`,
            children: Cw
          })]
        })]
      }, dw.key);
      return "FortsPlate" === xw ? (0, gw.jsx)("div", {
        className: mw()("FortsPlateWrap", {
          Leaving: "leaving" === Kw
        }),
        children: Hw
      }, dw.key) : Hw
    }
    var ud = xw(65793),
      rd = xw(66037);
    const ld = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class kd {
      constructor(ww, dw, xw) {
        this.api = ww, this.localPlayerId = dw, this.store = xw, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Qd(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ww => {
          this.bar = ww ? {
            root: ww,
            fill: ww.querySelector(".FortsThawBarFill"),
            seconds: ww.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ww => {
          this.root = ww, this.shownSelfFrozen = !1
        }, this.bindArrow = ww => {
          this.arrow = ww, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.mV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Qd()
        }, window.addEventListener("resize", this.mV)
      }
      bindMarker(ww) {
        let dw = this.refs.get(ww);
        return dw || (dw = dw => {
          this.shownFlags.delete(ww), this.shownEdgeDeg.delete(ww), dw ? this.markers.set(ww, {
            marker: dw,
            meter: dw.querySelector(".FortsThawMeterFill"),
            seconds: dw.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ww)
        }, this.refs.set(ww, dw)), dw
      }
      bindRing(ww) {
        let dw = this.ringRefs.get(ww);
        return dw || (dw = dw => {
          dw ? this.rings.set(ww, {
            group: dw,
            paths: [...dw.querySelectorAll("path")]
          }) : this.rings.delete(ww)
        }, this.ringRefs.set(ww, dw)), dw
      }
      setTopBarBottom(ww) {
        this.topBarBottom = ww
      }
      refreshRootFont() {
        this.rootFontPx = Qd()
      }
      frame(ww) {
        const dw = (50 - ww.screenBandPct.y) / 100 * this.viewport.height,
          xw = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + dw
          },
          sw = this.api.checkValid(this.localPlayerId) ? this.api.yI(this.localPlayerId) : null,
          Kw = performance.now(),
          vw = this.store.self.frozenEndsAt > Kw;
        this.root && vw !== this.shownSelfFrozen && (this.shownSelfFrozen = vw, this.root.classList.toggle("SelfFrozen", vw)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ww => {
          let [dw] = ww;
          return "frozenFriend" === dw
        })).length));
        let Ow = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Ww = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Sw = this.store.markers.map(((ww, dw) => dw)).sort(((ww, dw) => {
            var xw, sw;
            return (null !== (xw = ld[this.store.markers[ww][0]]) && void 0 !== xw ? xw : 9) - (null !== (sw = ld[this.store.markers[dw][0]]) && void 0 !== sw ? sw : 9)
          }));
        for (const Cw of Sw) {
          const [dw, Sw, Hw, bw, mw, Dw] = this.store.markers[Cw], Yw = this.markers.get(Cw);
          if (!Yw) continue;
          this.target[0] = Sw, this.target[1] = Hw + 3.3, this.target[2] = bw;
          const tw = ww.projectWorldPosToViewport(this.target),
            Mw = null !== tw && void 0 !== tw ? tw : ww.projectWorldPosToScreenPos(this.target),
            nw = (0, rd.e)({
              x: Mw.x,
              y: Mw.y,
              text: tw
            }, xw, this.viewport),
            Vw = !tw || nw.x !== Mw.x || nw.y !== Mw.y;
          if (Vw && this.touch && nw.y > 55 && (nw.x = Math.min(nw.x, 78)), Vw) {
            this.spreadOnEdge(nw);
            const ww = Math.round(180 * Math.atan2((nw.y - 50) / 100 * this.viewport.height, (nw.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Cw) !== ww && (this.shownEdgeDeg.set(Cw, ww), Yw.marker.style.setProperty("--edgeDeg", 5 * ww + "deg"))
          }
          Vw || this.spreadOnScreen(nw);
          const Iw = !Vw && Math.hypot((nw.x - 50) / 100 * this.viewport.width, (nw.y - 50) / 100 * this.viewport.height) < Ww;
          if (this.showFlags(Cw, Yw.marker, Vw, Iw), (0, ud.c)(Yw.marker, Math.round(100 * nw.x) / 100, Math.round(100 * nw.y) / 100), "frozenFriend" === dw) {
            const dw = sw && !vw ? Math.hypot(sw[0] - Sw, sw[2] - bw) : 1 / 0,
              xw = this.runThaw(Cw, Yw, dw <= ow, mw, Dw, Kw);
            dw <= ow && (Ow = Math.max(Ow, xw)), this.drawRing(Cw, ww, Sw, Hw, bw, dw)
          }
        }
        this.showBar(Ow), this.turnArrow(ww.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.mV), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ww, dw, xw, sw, Kw, ow) {
        let Ow = this.thaw.get(ww);
        Ow || (Ow = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ww, Ow)), xw && !Ow.inRange && (Ow.enteredAt = ow);
        let Ww = 0;
        var Sw;
        (Kw && (Ww = sw + (ow - this.store.markersAt) / vw * 100), xw && (Ww = Math.max(Ww, (ow - Ow.enteredAt) / vw * 100)), Ww = xw || Kw ? Math.min(100, Math.max(Ww, Ow.shownPct)) : 0, xw !== Ow.inRange && (Ow.inRange = xw, dw.marker.classList.toggle("InRange", xw)), Math.round(Ww) !== Math.round(Ow.shownPct)) && (null === (Sw = dw.meter) || void 0 === Sw || Sw.style.setProperty("stroke-dashoffset", String(100 - Math.round(Ww))));
        Ow.shownPct = Ww;
        const Cw = Rd(Ww);
        return dw.seconds && Cw !== Ow.seconds && (Ow.seconds = Cw, dw.seconds.textContent = Cw), Ww
      }
      showFlags(ww, dw, xw, sw) {
        const Kw = (xw ? 1 : 0) | (sw ? 2 : 0);
        this.shownFlags.get(ww) === Kw && this.shownMarkerEls.get(ww) === dw || (this.shownFlags.set(ww, Kw), this.shownMarkerEls.set(ww, dw), dw.classList.toggle("AtEdge", xw), dw.classList.toggle("NearCentre", sw))
      }
      spreadOnScreen(ww) {
        const {
          width: dw,
          height: xw
        } = this.viewport;
        for (let sw = 0; sw < 4; sw++) {
          const sw = this.screenPlaced.find((sw => Math.hypot((sw.x - ww.x) / 100 * dw, (sw.y - ww.y) / 100 * xw) < 52));
          if (!sw) break;
          const Kw = ww.x >= sw.x ? 1 : -1;
          ww.x = Math.max(2, Math.min(98, sw.x + Kw * (60 / dw) * 100))
        }
        this.screenPlaced.push({
          x: ww.x,
          y: ww.y
        })
      }
      spreadOnEdge(ww) {
        const {
          width: dw,
          height: xw
        } = this.viewport, sw = Math.abs(ww.x - 50) / 100 >= Math.abs(ww.y - 50) / 100 - .001 && (ww.x < 10 || ww.x > 90);
        for (let Kw = 0; Kw < 6; Kw++) {
          if (!this.edgePlaced.some((sw => Math.hypot((sw.x - ww.x) / 100 * dw, (sw.y - ww.y) / 100 * xw) < 48))) break;
          sw ? ww.y = Math.min(90, ww.y + 48 / xw * 100) : ww.x = Math.min(90, ww.x + 48 / dw * 100)
        }
        this.edgePlaced.push({
          x: ww.x,
          y: ww.y
        })
      }
      showBar(ww) {
        var dw;
        if (!this.bar) return;
        const xw = Math.round(ww);
        if (xw === this.barShownPct) return;
        const sw = xw >= 0;
        if (sw !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", sw), this.barShownPct = xw, xw < 0) return;
        null === (dw = this.bar.fill) || void 0 === dw || dw.style.setProperty("transform", `scaleX(${xw/100})`);
        const Kw = Rd(ww);
        this.bar.seconds && Kw !== this.barSeconds && (this.barSeconds = Kw, this.bar.seconds.textContent = Kw)
      }
      keepThawFor(ww) {
        ww !== this.shownCount && (this.shownCount = ww, this.thaw.clear())
      }
      drawRing(ww, dw, xw, sw, Kw, vw) {
        var Ow;
        const Ww = this.rings.get(ww);
        if (!Ww) return;
        const Sw = vw <= ow;
        Ww.group.classList.contains("InRange") !== Sw && Ww.group.classList.toggle("InRange", Sw);
        let Cw = "";
        if (vw <= 24) {
          let ww = !1;
          for (let vw = 0; vw <= 40; vw++) {
            const Ow = vw / 40 * Math.PI * 2;
            this.target[0] = xw + Math.cos(Ow) * ow, this.target[1] = sw + .06, this.target[2] = Kw + Math.sin(Ow) * ow;
            const Ww = dw.projectWorldPosToViewport(this.target);
            Ww ? (Cw += `${ww?"L":"M"}${Ww.x.toFixed(2)} ${Ww.y.toFixed(2)}`, ww = !0) : ww = !1
          }
        }
        if ((null === (Ow = Ww.paths[0]) || void 0 === Ow ? void 0 : Ow.getAttribute("d")) !== Cw)
          for (const ow of Ww.paths) ow.setAttribute("d", Cw)
      }
      turnArrow(ww) {
        const [dw, xw, sw] = this.store.frozenBy;
        if (!this.arrow || !dw || !this.api.checkValid(this.localPlayerId)) return;
        const Kw = this.api.yI(this.localPlayerId),
          ow = Math.round(180 * (Math.atan2(xw - Kw[0], sw - Kw[2]) - ww) / Math.PI);
        ow !== this.shownArrowDeg && (this.shownArrowDeg = ow, this.arrow.style.transform = `rotate(${ow}deg)`)
      }
    }
    const Qd = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Rd = ww => `${Math.max(0,(100-ww)/100*1.5).toFixed(1)}s`;
    xw(952).f.clientTicksPerSecond;
    var zd = xw(39806);
    const ed = "FortsHudActive";
    class Gd {
      constructor(ww, dw, xw) {
        this.api = ww, this.localPlayerId = dw, this.store = xw, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = ww => {
          this.element = ww, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = ww => {
          let {
            duration: dw
          } = ww;
          if (!(dw >= 300) || !this.holdsLauncher()) return;
          const xw = performance.now();
          this.firedAt = xw, this.readyAt = xw + dw, this.fireMs = dw
        }, this.onTouchEnd = ww => {
          const dw = ww.changedTouches[0];
          dw && ww.target instanceof HTMLCanvasElement && (this.tap = {
            x: dw.clientX,
            y: dw.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(ed), this.barToken = Iw.m.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const ww = this.element;
        if (!ww) return;
        const dw = performance.now(),
          xw = this.store.self.frozenEndsAt > dw,
          sw = Math.max(0, this.readyAt - dw),
          Kw = Math.round(48 * (1 - Math.min(1, sw / this.fireMs))) / 48;
        Kw !== this.shownFill && (this.shownFill = Kw, ww.style.setProperty("--fortsReload", String(Kw)));
        const ow = 0 === sw;
        ow !== this.shownReady && (ow && !1 === this.shownReady && !xw && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = ow, ww.classList.toggle("Ready", ow)), xw !== this.shownFrozen && (this.shownFrozen = xw, ww.classList.toggle("Frozen", xw));
        const vw = (0, zd.c)();
        vw !== this.shownTapAim && (this.shownTapAim = vw, ww.classList.toggle("TapAim", vw)), ow || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const Ow = vw && this.tapPlaced && dw < this.tapShownUntil;
        Ow !== this.shownTapVisible && (this.shownTapVisible = Ow, ww.classList.toggle("TapShown", Ow))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const ww = performance.now();
        if (!(this.store.self.frozenEndsAt > ww) && this.holdsLauncher()) {
          if ((0, zd.c)()) {
            if (ww - this.tap.at > 150) return;
            this.placeAtTap()
          }
          ww >= this.readyAt - 50 || ww - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const ww of this.timers.values()) window.clearTimeout(ww);
        Iw.m.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(ed), this.element = null
      }
      holdsLauncher() {
        var ww;
        return "Snowball Launcher" === (null === (ww = this.api.Lk(this.localPlayerId)) || void 0 === ww ? void 0 : ww.name)
      }
      placeAtTap() {
        const ww = this.element;
        ww && (this.tapPlaced = !0, ww.style.setProperty("--fortsTapX", `${this.tap.x}px`), ww.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(ww, dw) {
        const xw = this.element;
        xw && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + dw), xw.classList.remove(ww), xw.offsetWidth, xw.classList.add(ww), window.clearTimeout(this.timers.get(ww)), this.timers.set(ww, window.setTimeout((() => {
          xw.classList.remove(ww)
        }), dw)))
      }
    }
    class Fd {
      constructor(ww) {
        this.api = ww, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ww, dw) {
        const xw = document.createElement("div");
        xw.className = "FortsSplat Froze", xw.hidden = !0;
        for (let Kw = 0; Kw < 8; Kw++) {
          const ww = document.createElement("i");
          ww.style.rotate = 45 * Kw + "deg", xw.append(ww)
        }
        const sw = document.createElement("b");
        sw.textContent = "FROZEN!", xw.append(sw), this.root.append(xw), this.splats.push({
          element: xw,
          victimId: ww,
          feet: dw,
          until: performance.now() + 800
        })
      }
      frame(ww) {
        if (0 === this.splats.length) return;
        const dw = performance.now();
        this.splats = this.splats.filter((xw => {
          var sw;
          if (dw >= xw.until) return xw.element.remove(), !1;
          const Kw = null !== (sw = this.api.getPositionView(xw.victimId)) && void 0 !== sw ? sw : xw.feet;
          this.target[0] = Kw[0], this.target[1] = Kw[1] + 1.1, this.target[2] = Kw[2];
          const ow = ww.projectWorldPosToViewport(this.target);
          return (0, ud.e)(xw.element, !ow), ow && (0, ud.c)(xw.element, ow.x, ow.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Zd = {
      ...Hw.f,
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
    const Xd = function(ww, dw, xw, sw) {
      let {
        localPlayerId: Kw
      } = sw;
      const ow = new Rw;
      let vw = null,
        Ow = null,
        Hw = null,
        bw = null,
        mw = null;
      return {
        onCreate: ww => {
          vw = new Gd(ww, Kw, ow), Ow = new kd(ww, Kw, ow), Hw = new Fd(ww), bw = new Cw.b(ww, Zd), mw = (0, Sw.O)((0, Ww.createElement)(Jd, {
            store: ow,
            reticle: vw,
            markers: Ow
          }))
        },
        onClose: () => {
          var ww, dw, xw, sw, Kw;
          null === (ww = mw) || void 0 === ww || ww(), null === (dw = vw) || void 0 === dw || dw.dispose(), vw = null, null === (xw = Ow) || void 0 === xw || xw.dispose(), Ow = null, null === (sw = Hw) || void 0 === sw || sw.dispose(), Hw = null, null === (Kw = bw) || void 0 === Kw || Kw.dispose(), bw = null, ow.dispose()
        },
        onAfterRender: (ww, dw) => {
          var xw, sw, Kw, Ww;
          null === (xw = vw) || void 0 === xw || xw.frame(), null === (sw = Ow) || void 0 === sw || sw.frame(dw), null === (Kw = Hw) || void 0 === Kw || Kw.frame(dw), null === (Ww = bw) || void 0 === Ww || Ww.onAfterRender(dw.cameraPosition, function(ww) {
            const dw = ww.round.wire;
            return "round" !== dw[0] ? 0 : "blizzard" === dw[5] || "suddenDeath" === dw[5] ? 1 : .25
          }(ow))
        },
        onPlayerClick: ww => {
          var dw;
          ww === Kw && (null === (dw = vw) || void 0 === dw || dw.clicked())
        },
        onReceivedMessageFromServer: (ww, dw) => {
          switch (ww) {
            case "fortsRound":
              ow.receiveRound(dw);
              break;
            case "fortsSelf":
              ow.receiveSelf(dw);
              break;
            case "fortsToast":
              ow.receiveToast(dw);
              break;
            case "fortsIntro":
              ow.receiveIntro(dw);
              break;
            case "fortsHit": {
              var xw, sw;
              const [ww, Kw, ow, Ow] = dw;
              null === (xw = vw) || void 0 === xw || xw.hit(), null === (sw = Hw) || void 0 === sw || sw.add(ww, [Kw, ow, Ow]);
              break
            }
            case "fortsFrozenBy":
              ow.receiveFrozenBy(dw);
              break;
            case "fortsMarkers":
              ow.receiveMarkers(dw);
              break;
            case "fortsBoard":
              ow.receiveBoard(dw);
              break;
            case "fortsItem":
              ow.receiveItem(dw);
              break;
            case "fortsRoundEnd":
              ow.receiveRoundEnd(dw)
          }
        }
      }
    }
  },
  65590: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      h: () => Ow,
      l: () => Kw
    });
    const sw = 1 / .6;

    function Kw(ww, dw, xw) {
      return {
        at: ww,
        colours: [dw, xw],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const ow = {
      kind: "smokePuff"
    };

    function vw(ww) {
      const [
        [dw, xw, sw],
        [Kw, ow, vw]
      ] = ww.colours, [Ow, Ww] = "number" === typeof ww.alpha ? [ww.alpha, ww.alpha] : ww.alpha, Sw = {
        minColor: [dw, xw, sw, Ow],
        maxColor: [Kw, ow, vw, Ww]
      }, Cw = [{
        timeFraction: 0,
        ...Sw
      }];
      return ww.hold && Cw.push({
        timeFraction: ww.hold,
        ...Sw
      }), Cw.push({
        timeFraction: 1,
        minColor: [dw, xw, sw, 0],
        maxColor: [Kw, ow, vw, 0]
      }), Cw
    }
    class Ow {
      constructor(ww, dw, xw) {
        this.style = ww, this.capacity = dw, this.half = xw, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ww, dw, xw) {
        var sw;
        let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (xw === this.lastFrame) return !1;
        if (this.lastFrame = xw, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ow = null !== (sw = this.particles) && void 0 !== sw ? sw : this.make(ww, dw, xw);
        return ow && (ow.moveTo(dw, this.half), ow.emit(Kw)), !0
      }
      make(ww, dw, xw) {
        if (xw - this.failedFrame < this.retryFrames && xw >= this.failedFrame) return null;
        const Kw = ww.createParticles(function(ww, dw) {
          var xw, Kw;
          return {
            texture: null !== (xw = ww.texture) && void 0 !== xw ? xw : ww.soft ? ow : "square_particle",
            capacity: dw,
            minLifeTime: ww.life[0] / sw,
            maxLifeTime: ww.life[1] / sw,
            minEmitPower: ww.power[0] * sw,
            maxEmitPower: ww.power[1] * sw,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            emitRate: 0,
            gravity: [0, ww.lift * sw * sw, 0],
            dir1: [-ww.spread, 1, -ww.spread],
            dir2: [ww.spread, 1, ww.spread],
            colorGradients: ww.ramp ? (Kw = ww.ramp, Kw.map((ww => {
              let {
                at: dw,
                colours: [
                  [xw, sw, Kw],
                  [ow, vw, Ow]
                ],
                alpha: Ww
              } = ww;
              return {
                timeFraction: dw,
                minColor: [xw, sw, Kw, Ww],
                maxColor: [ow, vw, Ow, Ww]
              }
            }))) : vw(ww),
            blendMode: ww.blendMode,
            shrinkFrom: ww.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: dw,
          half: this.half
        });
        return Kw.isLive() ? (this.retryFrames = 0, this.particles = Kw, Kw) : (Kw.dispose(), this.failedFrame = xw, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66117: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    var sw = xw(106);
    class Kw {
      constructor(ww, dw) {
        this.api = ww, this.style = dw, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, sw.isMobile)() ? dw.touch : dw.desktop;
        const {
          half: xw,
          low: Kw,
          high: ow
        } = dw.box;
        this.boxHalfExtents = [xw, (ow - Kw) / 2, xw]
      }
      onAfterRender(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const xw = performance.now(),
          sw = 0 === this.lastMs ? 0 : Math.min(xw - this.lastMs, 250) / 1e3;
        this.lastMs = xw;
        const {
          half: Kw,
          low: ow,
          high: vw
        } = this.style.box, Ow = Math.hypot(ww[0] - this.last[0], ww[1] - this.last[1], ww[2] - this.last[2]) > Kw;
        if (this.last[0] = ww[0], this.last[1] = ww[1], this.last[2] = ww[2], Ow && this.dispose(), (Ow || xw >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = xw + 250, this.roofed = this.hasRoof(ww)), !this.api.particlesEnabled()) return void this.dispose();
        const Ww = this.tier.perS * dw;
        if (this.roofed || Ww <= 0) return void(this.budget = 0);
        const Sw = this.at;
        let Cw;
        Sw[0] = ww[0], Sw[1] = ww[1] + (ow + vw) / 2, Sw[2] = ww[2], this.system ? (this.budget = Math.min(this.budget + Ww * sw, Ww / 4), Cw = Math.floor(this.budget), this.budget -= Cw) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Sw,
          half: this.boxHalfExtents
        }), Cw = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Cw > 0 && (this.system.moveTo(Sw, this.boxHalfExtents), this.system.emit(Cw))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ww;
        null === (ww = this.system) || void 0 === ww || ww.dispose(), this.system = null
      }
      hasRoof(ww) {
        let [dw, xw, sw] = ww;
        const Kw = Math.floor(dw),
          ow = Math.floor(sw);
        let vw = 0;
        for (let Ow = Math.floor(xw) + 1; Ow <= Math.floor(xw) + this.style.box.high; Ow++)
          if (vw = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Kw, Ow, ow)) ? vw + 1 : 0, vw >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66123: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      f: () => Ww
    });
    var sw = xw(4770),
      Kw = xw(65590);

    function ow(ww, dw, xw, sw) {
      let [Kw, ow, vw] = ww;
      return [{
        timeFraction: 0,
        minColor: [Kw, ow, vw, 0]
      }, {
        timeFraction: xw,
        minColor: [Kw, ow, vw, dw]
      }, {
        timeFraction: sw,
        minColor: [Kw, ow, vw, dw]
      }, {
        timeFraction: 1,
        minColor: [Kw, ow, vw, 0]
      }]
    }
    const vw = [8, 12],
      Ow = .3,
      Ww = {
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
          minLifeTime: vw[0] / Kw.e,
          maxLifeTime: vw[1] / Kw.e,
          minEmitPower: 1.1 * Kw.e * .8,
          maxEmitPower: 1.1 * Kw.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Ow, -1, Ow],
          colorGradients: ow([245, 250, 255], .9, .12, .85),
          blendMode: sw.b.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Sw = [.9, 1.2],
      Cw = [.04, .1],
      Hw = {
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
          minLifeTime: Sw[0] / Kw.e,
          maxLifeTime: Sw[1] / Kw.e,
          minEmitPower: 14 * Kw.e * .9,
          maxEmitPower: 14 * Kw.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Cw[0], -1, Cw[0]],
          dir2: [Cw[1], -1, Cw[1]],
          colorGradients: ow([190, 210, 235], .6, .08, .9),
          blendMode: sw.b.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  65793: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      e: () => ow
    });
    const sw = new WeakMap;

    function Kw(ww) {
      let dw = sw.get(ww);
      return dw || (dw = {
        hidden: ww.hidden,
        x: NaN,
        y: NaN
      }, sw.set(ww, dw)), dw
    }

    function ow(ww, dw) {
      const xw = Kw(ww);
      xw.hidden !== dw && (xw.hidden = dw, ww.hidden = dw)
    }

    function vw(ww, dw, xw) {
      const sw = Kw(ww);
      sw.x === dw && sw.y === xw || (sw.x = dw, sw.y = xw, ww.style.translate = `${dw}vw ${xw}vh`)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);