export const id = 34;
export const ids = [34];
export const modules = {
  39546: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(69);

    function St(tt, rt) {
      (0, kt.useLayoutEffect)((() => {
        if (!rt) return;
        const Bt = document.documentElement.classList;
        return Bt.add(tt), () => {
          Bt.remove(tt)
        }
      }), [tt, rt])
    }
  },
  65587: (tt, rt, Bt) => {
    function kt(tt, rt, Bt) {
      var kt;
      const {
        width: St,
        height: Nt
      } = Bt, gt = null !== (kt = tt.text) && void 0 !== kt ? kt : tt, Lt = (gt.x / 100 - .5) * St, Yt = (gt.y / 100 - .5) * Nt, Dt = St / 2 - rt.x;
      if (null !== tt.text && Math.abs(Lt) <= Dt && Yt >= rt.top - Nt / 2 && Yt <= Nt / 2 - rt.bottom) return {
        x: gt.x,
        y: gt.y
      };
      const dt = Math.min(0 === Lt ? 1 / 0 : Dt / Math.abs(Lt), Yt > 0 ? (Nt / 2 - rt.bottom) / Yt : Yt < 0 ? (rt.top - Nt / 2) / Yt : 1 / 0);
      return !Number.isFinite(dt) || dt < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Lt * dt / St * 100,
        y: 50 + Yt * dt / Nt * 100
      }
    }
    Bt.d(rt, {
      e: () => kt
    })
  },
  65912: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Hr
    });
    let kt = function(tt) {
      return tt[tt.Info = 0] = "Info", tt[tt.Own = 1] = "Own", tt[tt.Present = 2] = "Present", tt[tt.Urgent = 3] = "Urgent", tt
    }({});
    const St = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      Nt = 2.5,
      gt = 1500,
      Lt = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Yt = Bt(69),
      Dt = Bt(4453),
      dt = Bt(65683),
      xt = Bt(65685),
      nt = Bt(1313),
      Ut = Bt.n(nt),
      Mt = Bt(42447),
      it = Bt(1452),
      Wt = Bt(6755),
      ft = Bt(1895),
      Kt = Bt(39546),
      Zt = Bt(42459),
      Xt = Bt(19),
      Qt = Bt(31),
      wt = Bt(65263);
    const ht = 180,
      Ot = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function jt(tt, rt, Bt) {
      const [, , ...kt] = tt;
      return [rt, Bt, ...kt]
    }

    function Pt(tt, rt, Bt) {
      const kt = JSON.stringify(rt.wire[1]),
        St = tt.waiting.filter((tt => JSON.stringify(tt.wire[1]) !== kt)),
        Nt = rt.wire[5],
        gt = St.findIndex((tt => tt.wire[5] < Nt)),
        Lt = -1 === gt ? [...St, rt] : [...St.slice(0, gt), rt, ...St.slice(gt)];
      if (Lt.length > 4) {
        const tt = Lt[Lt.length - 1].wire[5];
        Lt.splice(Lt.findIndex((rt => rt.wire[5] === tt)), 1)
      }
      const {
        plate: Yt
      } = tt, Dt = null !== Yt && Yt.until > Bt ? {
        ...Yt,
        until: Math.max(Bt, Math.min(Yt.until, tt.plateShownAt + 1800))
      } : Yt;
      return {
        ...tt,
        plate: Dt,
        waiting: Lt
      }
    }

    function ct(tt, rt) {
      let Bt = tt;
      if (Bt.big && rt >= Bt.big.until + ht && (Bt = {
          ...Bt,
          big: null
        }), Bt.plate && rt < Bt.plate.until + ht) return Bt;
      const kt = Bt.waiting.filter((tt => rt - tt.at < 8e3));
      if (0 === kt.length) return null === Bt.plate && 0 === Bt.waiting.length ? Bt : {
        ...Bt,
        plate: null,
        waiting: []
      };
      const [St, ...Nt] = kt, gt = Nt.length > 0 ? Math.min(St.wire[3], 1800) : St.wire[3];
      return {
        ...Bt,
        plate: {
          ...St,
          until: rt + gt
        },
        plateShownAt: rt,
        waiting: Nt
      }
    }
    const bt = "fortsRoundChanged",
      mt = "fortsSelfChanged",
      yt = "fortsToastChanged",
      Ft = "fortsMarkersChanged",
      pt = "fortsRoundEndChanged",
      st = "fortsFrozenByChanged",
      Ct = "fortsItemChanged",
      Vt = "fortsBoardChanged",
      Tt = "fortsIntroChanged",
      ut = ["", !1, 0, 0, [], null],
      Jt = "snowballFortsHintsSeen";

    function At() {
      var tt;
      return null !== (tt = Qt.i.getItem(Jt)) && void 0 !== tt ? tt : []
    }

    function qt(tt) {
      var rt;
      const Bt = tt[1][0];
      return null !== (rt = St.find((tt => tt === Bt))) && void 0 !== rt ? rt : null
    }
    class zt {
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
        }, this.toasts = Ot, this.intro = {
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
          wire: ut,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(tt) {
        const rt = "round" === tt[0] && "starting" !== tt[5] ? (0, wt.c)(tt[4], this.round.endsAt) : 0;
        this.round = {
          wire: tt,
          endsAt: rt,
          move: this.lineMove(tt)
        }, "round" === tt[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === tt[0] && this.receiveBoard(ut), Xt.g.Fx(bt, this.round, !0)
      }
      lineMove(tt) {
        const rt = this.round.wire;
        if ("round" !== tt[0] || "starting" === tt[5]) return null;
        if ("round" !== rt[0] || "starting" === rt[5] || rt[2] === tt[2]) return this.round.move;
        const Bt = tt[2] - rt[2],
          kt = Bt > 0 ? "Ice" : "Snow",
          St = Math.abs(Bt),
          Nt = performance.now(),
          gt = this.round.move,
          Lt = (null === gt || void 0 === gt ? void 0 : gt.gainer) === kt && Nt - this.moveAt < 100;
        return this.moveAt = Nt, {
          gainer: kt,
          rows: Lt ? gt.rows + St : St,
          key: ++this.moveKey
        }
      }
      receiveSelf(tt) {
        let [, , rt, Bt, kt] = tt;
        const St = performance.now(),
          Nt = this.self.frozenEndsAt > St;
        this.self = {
          frozenEndsAt: rt > 0 ? St + rt : 0,
          frozenMs: rt > 0 ? Nt ? this.self.frozenMs : rt : 1,
          thawing: Bt,
          protectedEndsAt: kt > 0 ? St + kt : 0
        }, Xt.g.Fx(mt, this.self, !0)
      }
      receiveToast(tt) {
        const rt = this.unseenOnly(tt);
        rt && this.setToasts(function(tt, rt, Bt, St) {
          const Nt = {
            wire: rt,
            key: Bt,
            at: St,
            until: St + rt[3]
          };
          if ("big" === rt[0]) {
            if (rt[5] === kt.Urgent || St - tt.lastBigAt >= 15e3) {
              const {
                big: rt
              } = tt;
              return ct({
                ...null !== rt && rt.until - St > rt.wire[3] / 2 && rt.wire[5] !== kt.Urgent ? Pt(tt, {
                  ...rt,
                  at: St,
                  wire: jt(rt.wire, "plate", rt.wire[1])
                }, St) : tt,
                big: Nt,
                lastBigAt: St
              }, St)
            }
            return ct(Pt(tt, {
              ...Nt,
              wire: jt(rt, "plate", rt[1])
            }, St), St)
          }
          return ct(Pt(tt, Nt, St), St)
        }(this.toasts, rt, ++this.toastKey, performance.now()))
      }
      receiveIntro(tt) {
        let [rt, Bt, kt, St] = tt;
        this.intro = {
          map: rt,
          isNew: Bt,
          modifier: kt,
          key: this.intro.key + 1,
          until: performance.now() + St
        }, Xt.g.Fx(Tt, this.intro, !0)
      }
      receiveMarkers(tt) {
        this.markers = tt, this.markersAt = performance.now(), Xt.g.Fx(Ft, this.markers, !0)
      }
      receiveRoundEnd(tt) {
        const rt = "roundEnd" === tt[0] ? performance.now() + tt[6] : 0;
        this.roundEnd = {
          wire: tt,
          key: this.roundEnd.key + 1,
          closesAt: rt
        }, Xt.g.Fx(pt, this.roundEnd, !0)
      }
      receiveItem(tt) {
        let [rt, Bt, kt, St] = tt;
        this.item = {
          item: rt,
          charges: Bt,
          endsAt: performance.now() + kt,
          ms: Math.max(1, St)
        }, Xt.g.Fx(Ct, this.item, !0)
      }
      receiveBoard(tt) {
        this.board = {
          wire: tt,
          startsAt: (0, wt.c)(tt[2], this.board.startsAt)
        }, Xt.g.Fx(Vt, this.board, !0)
      }
      receiveFrozenBy(tt) {
        this.frozenBy = tt, Xt.g.Fx(st, this.frozenBy, !0)
      }
      unseenOnly(tt) {
        const rt = qt(tt);
        return rt && At().includes(rt) ? "warmGot" === rt ? jt(tt, tt[0], ["warmReady"]) : null : tt
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(tt) {
        var rt;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Bt
        } = tt;
        Bt && Bt.key !== (null === (rt = this.toasts.plate) || void 0 === rt ? void 0 : rt.key) && function(tt) {
          const rt = qt(tt),
            Bt = At();
          rt && !Bt.includes(rt) && Qt.i.setItem(Jt, [...Bt, rt])
        }(Bt.wire), tt !== this.toasts && (this.toasts = tt, Xt.g.Fx(yt, this.toasts, !0));
        const kt = function(tt) {
          const rt = [tt.big, tt.plate].filter((tt => null !== tt)).map((tt => tt.until + ht));
          return rt.length > 0 ? Math.min(...rt) : null
        }(tt);
        null !== kt && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(ct(this.toasts, performance.now()))
        }), Math.max(0, kt - performance.now())))
      }
    }
    const lt = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      ot = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      et = {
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
      Ht = {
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
      vt = {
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
      It = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Gt = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Rt(tt) {
      return tt.length > 12 ? `${tt.slice(0,12)}\u2026` : tt
    }
    var Et = Bt(1338);

    function tr(tt) {
      let {
        className: rt
      } = tt;
      return (0, Et.jsx)("svg", {
        className: rt,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Et.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((tt => (0, Et.jsxs)("g", {
            transform: `rotate(${tt})`,
            children: [(0, Et.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Et.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Et.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, tt)))
        })
      })
    }

    function rr(tt) {
      let {
        className: rt
      } = tt;
      return (0, Et.jsxs)("svg", {
        className: rt,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Et.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Et.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Et.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Et.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Et.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Et.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Et.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function Br(tt) {
      let {
        className: rt
      } = tt;
      return (0, Et.jsxs)("svg", {
        className: rt,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Et.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Et.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Et.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Et.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function kr(tt) {
      let {
        className: rt
      } = tt;
      return (0, Et.jsx)("svg", {
        className: rt,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Et.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Sr = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Nr = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      gr = (0, Yt.memo)((function(tt) {
        let {
          store: rt
        } = tt;
        const {
          t: Bt
        } = (0, it.B)(), kt = (0, ft.g)(pt, rt.roundEnd), St = Math.max(0, Math.ceil((0, Zt.h)(kt.closesAt))), {
          wire: Nt
        } = kt, gt = "roundEnd" === Nt[0];
        if ((0, Kt.b)("FortsStateRoundOver", gt), !gt) return null;
        const [, Lt, Yt, Dt, dt, xt, , nt, Mt, Wt] = Nt, Xt = function(tt, rt) {
          let [, , Bt, kt, St, , , , , , Nt] = rt;
          if (!Bt) return "suddenDeathTime" === Nt ? tt("snowballFortsHud:decidedLevel") : "";
          const gt = tt(lt[Bt]),
            Lt = tt(lt["Ice" === Bt ? "Snow" : "Ice"]),
            Yt = "Ice" === Bt ? kt : St - kt;
          switch (Nt) {
            case "fort":
              return tt("snowballFortsHud:decidedFort", {
                team: gt,
                loser: Lt
              });
            case "ground":
              return tt("snowballFortsHud:decidedGround", {
                team: gt,
                won: Yt,
                lost: St - Yt
              });
            case "suddenDeath":
              return tt("snowballFortsHud:decidedSuddenDeath", {
                team: gt
              });
            case "suddenDeathTime":
              return tt("snowballFortsHud:decidedSuddenDeathTime", {
                team: gt
              });
            case "teamLeft":
              return tt("snowballFortsHud:decidedTeamLeft", {
                team: gt,
                loser: Lt
              });
            default:
              return tt("snowballFortsHud:teamWins", {
                team: gt
              })
          }
        }(Bt, Nt);
        return (0, Et.jsxs)("div", {
          className: Ut()("FortsRoundEnd", `Result-${Lt}`, Yt && `Winner-${Yt}`),
          children: [(0, Et.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, Et.jsx)("div", {
              className: "FortsRibbon",
              children: (0, Et.jsx)("span", {
                children: Bt(Sr[Lt])
              })
            })
          }), Xt && (0, Et.jsx)("div", {
            className: "FortsRoundEndSub",
            children: Xt
          }), (0, Et.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, Et.jsx)(tr, {
              className: "FortsRoundEndCrest Ice"
            }), (0, Et.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, Et.jsx)("i", {
                style: {
                  width: Dt / dt * 100 + "%"
                }
              }), (0, Et.jsx)("b", {
                style: {
                  left: Dt / dt * 100 + "%"
                }
              })]
            }), (0, Et.jsx)(rr, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, Et.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Bt("snowballFortsHud:youStats", {
              freezes: Mt,
              thaws: Wt
            })
          }), xt.length > 0 && (0, Et.jsx)("div", {
            className: "FortsAwards",
            children: xt.map((tt => {
              let [rt, kt, St, Nt] = tt;
              return (0, Et.jsxs)("div", {
                className: Ut()("FortsAward", `Team-${Nt}`),
                children: [(0, Et.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Bt(Nr[rt].title)
                }), (0, Et.jsx)("div", {
                  className: Ut()("FortsAwardName", {
                    Long: kt.length > 14
                  }),
                  children: kt
                }), (0, Et.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Bt(Nr[rt].count, {
                    count: St
                  })
                })]
              }, rt)
            }))
          }), (0, Et.jsxs)("div", {
            className: "FortsNextRound",
            children: [Bt("snowballFortsHud:toLobby", {
              seconds: St
            }), nt && (0, Et.jsx)("b", {
              children: Bt("snowballFortsHud:nextMap", {
                map: nt
              })
            })]
          })]
        }, kt.key)
      }));
    var Lr = Bt(13),
      Yr = Bt(1825);
    const Dr = {
      gift: {
        Icon: Br,
        fill: "Gold"
      },
      crate: {
        Icon: function(tt) {
          let {
            className: rt
          } = tt;
          return (0, Et.jsxs)("svg", {
            className: rt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Et.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Et.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Et.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Et.jsx)("rect", {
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
        Icon: function(tt) {
          let {
            className: rt
          } = tt;
          return (0, Et.jsxs)("svg", {
            className: rt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Et.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Et.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Et.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Et.jsx)("path", {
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
        Icon: function(tt) {
          let {
            className: rt
          } = tt;
          return (0, Et.jsxs)("svg", {
            className: rt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Et.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Et.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Et.jsx)("path", {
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
        Icon: function(tt) {
          let {
            className: rt
          } = tt;
          return (0, Et.jsxs)("svg", {
            className: rt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Et.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Et.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Et.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Et.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Et.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Et.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Et.jsx)("circle", {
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
        Icon: function(tt) {
          let {
            className: rt
          } = tt;
          return (0, Et.jsxs)("svg", {
            className: rt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Et.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Et.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Et.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Et.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Et.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Et.jsx)("circle", {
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
        Icon: function(tt) {
          let {
            className: rt
          } = tt;
          return (0, Et.jsxs)("svg", {
            className: rt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Et.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Et.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: tr,
        fill: "Ice"
      },
      snowman: {
        Icon: rr,
        fill: "Ice"
      },
      star: {
        Icon: kr,
        fill: "Pine"
      },
      wall: {
        Icon: function(tt) {
          let {
            className: rt
          } = tt;
          return (0, Et.jsxs)("svg", {
            className: rt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Et.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Et.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function dr(tt) {
      let {
        icon: rt,
        className: Bt
      } = tt;
      if (!rt || !(rt in Dr)) return null;
      const {
        Icon: kt,
        fill: St
      } = Dr[rt];
      return (0, Et.jsx)("div", {
        className: `FortsBadge Fill-${St}${Bt?` ${Bt}`:""}`,
        children: (0, Et.jsx)(kt, {})
      })
    }
    const xr = "snowballFortsIntroShown";

    function nr(tt) {
      var rt;
      const Bt = (0, ft.g)(Tt, tt.intro),
        [kt, St] = (0, Yt.useState)(null);
      (0, Yt.useEffect)((() => {
        var tt;
        const rt = performance.now();
        if (Bt.until <= rt) return;
        const kt = null !== (tt = Qt.i.getItem(xr)) && void 0 !== tt ? tt : 0;
        Qt.i.setItem(xr, kt + 1);
        const Nt = kt < 3;
        St({
          view: Bt,
          card: Nt,
          until: Nt ? rt + 11e3 : Bt.until,
          closableAt: rt + 1e3
        })
      }), [Bt]);
      return {
        shown: function(tt) {
          const [, rt] = (0, Yt.useState)(0);
          return (0, Yt.useEffect)((() => {
            const Bt = tt - performance.now();
            if (Bt <= 0) return;
            const kt = window.setTimeout((() => {
              rt((tt => tt + 1))
            }), Bt);
            return () => {
              window.clearTimeout(kt)
            }
          }), [tt]), tt > performance.now()
        }(null !== (rt = null === kt || void 0 === kt ? void 0 : kt.until) && void 0 !== rt ? rt : 0) ? kt : null,
        close: (0, Yt.useCallback)((() => {
          St(null)
        }), [])
      }
    }

    function Ur(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt
      } = (0, it.B)();
      return (0, Et.jsxs)(Et.Fragment, {
        children: [rt.map, rt.isNew && (0, Et.jsx)("span", {
          className: "FortsNewMap",
          children: Bt("clientGameLobby:new")
        }), rt.modifier && `${rt.map?" \xb7 ":""}${Bt(et[rt.modifier].name)}`]
      })
    }

    function Mr(tt) {
      var rt, Bt;
      let {
        shown: kt,
        team: St,
        close: Nt
      } = tt;
      const {
        t: gt
      } = (0, it.B)(), {
        isTouchScreen: Lt
      } = (0, Lr.j)(["isTouchScreen"]), Dt = (0, Yr.x)(), [dt, xt] = (0, Yt.useState)(null), {
        top: nt
      } = (0, Wt.L)(dt), Mt = null !== (rt = null === kt || void 0 === kt ? void 0 : kt.card) && void 0 !== rt && rt;
      (0, Kt.b)("FortsStateIntro", Mt);
      const ft = null !== (Bt = null === kt || void 0 === kt ? void 0 : kt.closableAt) && void 0 !== Bt ? Bt : 0;
      if ((0, Yt.useEffect)((() => {
          if (!Mt) return;
          const tt = () => {
            performance.now() >= ft && Nt()
          };
          return window.addEventListener("pointerdown", tt, !0), () => {
            window.removeEventListener("pointerdown", tt, !0)
          }
        }), [Mt, ft, Nt]), !Mt || !kt) return null;
      const Zt = Boolean(kt.view.map || kt.view.modifier);
      return (0, Et.jsxs)("div", {
        ref: xt,
        className: Ut()("FortsIntro", `Team-${St}`),
        style: null === nt ? void 0 : {
          top: `max(${nt}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [Zt && (0, Et.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, Et.jsx)(Ur, {
            view: kt.view
          })
        }), (0, Et.jsx)("div", {
          className: "FortsIntroLead",
          children: gt("snowballFortsHud:youreOn")
        }), (0, Et.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === St ? (0, Et.jsx)(tr, {
            className: "FortsIntroCrest"
          }) : (0, Et.jsx)(rr, {
            className: "FortsIntroCrest"
          }), gt(lt[St])]
        }), (0, Et.jsx)("div", {
          className: "FortsIntroGoal",
          children: gt("snowballFortsHud:introGoal")
        }), (0, Et.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Et.jsx)(Wr, {
            icon: "snowflake",
            text: gt("snowballFortsHud:stepThrow")
          }), (0, Et.jsx)(Wr, {
            icon: "wall",
            text: gt("snowballFortsHud:stepBuild")
          }), (0, Et.jsx)(Wr, {
            icon: "snowman",
            text: gt("snowballFortsHud:stepThaw")
          })]
        }), !Dt && (0, Et.jsx)("div", {
          className: "FortsIntroClose",
          children: gt(Lt ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, kt.view.key)
    }

    function ir(tt) {
      let {
        shown: rt,
        team: Bt
      } = tt;
      const {
        t: kt
      } = (0, it.B)();
      if (!rt || rt.card) return null;
      const St = Boolean(rt.view.map || rt.view.modifier);
      return (0, Et.jsxs)("div", {
        className: Ut()("FortsTeamChip", `Team-${Bt}`),
        children: ["Ice" === Bt ? (0, Et.jsx)(tr, {
          className: "FortsTeamChipCrest"
        }) : (0, Et.jsx)(rr, {
          className: "FortsTeamChipCrest"
        }), (0, Et.jsx)("b", {
          children: kt(lt[Bt])
        }), St && (0, Et.jsx)("span", {
          children: (0, Et.jsx)(Ur, {
            view: rt.view
          })
        })]
      }, rt.view.key)
    }

    function Wr(tt) {
      let {
        icon: rt,
        text: Bt
      } = tt;
      return (0, Et.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Et.jsx)(dr, {
          icon: rt,
          className: "FortsStepBadge"
        }), (0, Et.jsx)("span", {
          children: Bt
        })]
      })
    }
    var fr = Bt(65271),
      Kr = Bt(65275);

    function Zr(tt) {
      let {
        store: rt,
        roundOver: Bt
      } = tt;
      const {
        t: kt
      } = (0, it.B)(), {
        wire: St,
        startsAt: Nt
      } = (0, ft.g)(Vt, rt.board), [gt, Lt, , Yt, , Dt] = St, dt = Yt > 0;
      return !gt || Bt && !dt ? null : (0, Et.jsx)(fr.d, {
        status: (0, Et.jsx)(Kr.h, {
          waiting: dt,
          waitingFor: Yt,
          startsAt: Nt,
          lead: (0, Et.jsxs)(Et.Fragment, {
            children: [gt, Lt && (0, Et.jsx)("span", {
              className: "FortsNewMap",
              children: kt("clientGameLobby:new")
            })]
          }),
          children: Dt ? (0, Et.jsx)(Qr, {
            prize: Dt
          }) : void 0
        }),
        cards: null
      })
    }

    function Xr(tt) {
      let {
        store: rt
      } = tt;
      const {
        t: Bt
      } = (0, it.B)(), kt = (0, ft.g)(Vt, rt.board).wire[4];
      return 0 === kt.length ? null : (0, Et.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, Et.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Et.jsx)(kr, {
            className: "FortsStarBoardIcon"
          }), Bt("snowballFortsHud:starBoard")]
        }), kt.map(((tt, rt) => {
          let [Bt, kt] = tt;
          return (0, Et.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Et.jsx)("b", {
              children: rt + 1
            }), (0, Et.jsx)("span", {
              children: Bt
            }), (0, Et.jsxs)("em", {
              children: ["\u2b50 ", kt]
            })]
          }, Bt)
        })), (0, Et.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Bt("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function Qr(tt) {
      let {
        prize: [rt, Bt]
      } = tt;
      const {
        t: kt
      } = (0, it.B)();
      return rt >= Bt ? (0, Et.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, Et.jsx)(Br, {
          className: "FortsPrizeIcon"
        }), kt("snowballFortsHud:prizeEarned")]
      }) : (0, Et.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, Et.jsx)(Br, {
          className: "FortsPrizeIcon"
        }), (0, Et.jsx)("span", {
          children: kt("snowballFortsHud:prizeGoal", {
            target: Bt
          })
        }), (0, Et.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, Et.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, Et.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: rt / Bt * 100 + "%"
              }
            })
          }), (0, Et.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [rt, "/", Bt]
          })]
        })]
      })
    }
    const wr = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function hr(tt) {
      let {
        store: rt
      } = tt;
      const {
        t: Bt
      } = (0, it.B)(), kt = (0, ft.g)(Ct, rt.item), St = (0, Zt.h)(kt.endsAt);
      if (!kt.item || St <= 0) return null;
      const Nt = Lt[kt.item];
      return (0, Et.jsxs)("div", {
        className: Ut()("FortsItemChip", `Item-${kt.item}`),
        children: [(0, Et.jsx)(dr, {
          icon: kt.item,
          className: "FortsItemBadge"
        }), (0, Et.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Et.jsxs)("div", {
            className: "FortsItemName",
            children: [Bt(ot[kt.item]), Nt > 0 && (0, Et.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Nt
              }, ((tt, rt) => (0, Et.jsx)("i", {
                className: Ut()({
                  Spent: rt >= kt.charges
                })
              }, rt)))
            })]
          }), (0, Et.jsx)("div", {
            className: "FortsItemHint",
            children: Bt(wr[kt.item])
          }), (0, Et.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Et.jsx)("i", {
              style: {
                animationDuration: `${kt.ms}ms`,
                animationDelay: `${Math.round(1e3*St-kt.ms)}ms`
              }
            })
          })]
        })]
      }, `${kt.item}${kt.endsAt}`)
    }
    const Or = (0, Yt.forwardRef)((function(tt, rt) {
        let {
          item: Bt
        } = tt;
        const {
          t: kt
        } = (0, it.B)(), {
          Icon: St,
          fill: Nt
        } = Dr[Bt && Bt in Dr ? Bt : "crate"];
        return (0, Et.jsxs)("div", {
          ref: rt,
          className: "FortsMarker Kind-crate",
          children: [(0, Et.jsx)("div", {
            className: `FortsCrateBadge Fill-${Nt}`,
            children: (0, Et.jsx)(St, {
              className: "FortsMarkerIcon"
            })
          }), (0, Et.jsx)("span", {
            children: kt(Bt && Bt in ot ? ot[Bt] : "snowballFortsHud:grab")
          })]
        })
      })),
      jr = "--fortsTopBarBottom",
      Pr = 2 * Math.PI * 15;

    function cr(tt) {
      let {
        store: rt,
        reticle: Bt,
        markers: kt
      } = tt;
      const St = (0, ft.g)(bt, rt.round),
        Nt = (0, ft.g)(mt, rt.self),
        gt = (0, ft.g)(yt, rt.toasts),
        Lt = (0, ft.g)(Ft, rt.markers),
        Yt = (0, ft.g)(st, rt.frozenBy),
        Dt = "roundEnd" === (0, ft.g)(pt, rt.roundEnd).wire[0],
        dt = "round" === St.wire[0] ? St.wire[1] : null,
        xt = nr(rt);
      return (0, Et.jsxs)(Et.Fragment, {
        children: [(0, Et.jsx)(ar, {
          wire: Lt,
          markers: kt
        }), (0, Et.jsx)(pr, {
          self: Nt,
          frozenByName: Yt[0],
          markers: kt
        }), (0, Et.jsx)(Fr, {
          reticle: Bt
        }), dt && (0, Et.jsx)(Mr, {
          shown: xt.shown,
          team: dt,
          close: xt.close
        }), (0, Et.jsx)(gr, {
          store: rt
        }), (0, Et.jsx)(sr, {
          toast: gt.big,
          className: "FortsBig"
        }), !Dt && (0, Et.jsx)(br, {
          round: St,
          markers: kt,
          intro: xt.shown
        }), !dt && (0, Et.jsx)(Zr, {
          store: rt,
          roundOver: Dt
        }), !dt && !Dt && (0, Et.jsx)(Xr, {
          store: rt
        }), (0, Et.jsxs)(Mt.i, {
          children: [(0, Et.jsx)(hr, {
            store: rt
          }), (0, Et.jsx)(sr, {
            toast: gt.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const br = (0, Yt.memo)((function(tt) {
      let {
        round: rt,
        markers: Bt,
        intro: kt
      } = tt;
      const {
        t: St
      } = (0, it.B)(), [Nt, gt] = (0, Yt.useState)(null), {
        top: Lt
      } = (0, Wt.L)(Nt), Dt = "round" === rt.wire[0] ? rt.wire[5] : null;
      if ((0, Yt.useLayoutEffect)((() => {
          if (!Nt) return;
          const tt = Nt.querySelector(".FortsClock"),
            rt = () => {
              var rt, kt;
              const St = (null !== tt && void 0 !== tt ? tt : Nt).getBoundingClientRect().bottom;
              Bt.setTopBarBottom(St), Bt.refreshRootFont();
              const gt = null !== (rt = null === (kt = Nt.offsetParent) || void 0 === kt ? void 0 : kt.getBoundingClientRect().top) && void 0 !== rt ? rt : 0;
              document.documentElement.style.setProperty(jr, `${Math.ceil(St-gt)}px`)
            };
          rt();
          const kt = new ResizeObserver(rt);
          return kt.observe(Nt), null === tt || void 0 === tt || tt.addEventListener("transitionend", rt), tt && kt.observe(tt), () => {
            kt.disconnect(), null === tt || void 0 === tt || tt.removeEventListener("transitionend", rt), Bt.setTopBarBottom(0), document.documentElement.style.removeProperty(jr)
          }
        }), [Nt, Lt, Dt, Bt]), "round" !== rt.wire[0]) return null;
      const [, dt, xt, nt, , Mt] = rt.wire, ft = xt / nt * 100;
      return (0, Et.jsxs)("div", {
        ref: gt,
        className: Ut()("FortsTopBar", `You-${dt}`, `Phase-${Mt}`),
        style: null === Lt ? void 0 : {
          top: Lt
        },
        children: [(0, Et.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Et.jsx)(tr, {
            className: "FortsCrestIcon"
          }), (0, Et.jsx)("span", {
            children: St("snowballFortsHud:ice")
          }), "Ice" === dt && (0, Et.jsx)("em", {
            children: St("snowballFortsHud:you")
          })]
        }), (0, Et.jsx)(mr, {
          team: "Ice",
          rows: xt,
          leading: 2 * xt > nt,
          move: rt.move
        }), (0, Et.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Et.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${ft}%`
            }
          }), (0, Et.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${ft}%`
            }
          }, xt)]
        }), (0, Et.jsx)(mr, {
          team: "Snow",
          rows: nt - xt,
          leading: 2 * xt < nt,
          move: rt.move
        }), (0, Et.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Et.jsx)(rr, {
            className: "FortsCrestIcon"
          }), (0, Et.jsx)("span", {
            children: St("snowballFortsHud:snow")
          }), "Snow" === dt && (0, Et.jsx)("em", {
            children: St("snowballFortsHud:you")
          })]
        }), (0, Et.jsx)(yr, {
          round: rt
        }), (0, Et.jsx)(ir, {
          shown: kt,
          team: dt
        })]
      })
    }));

    function mr(tt) {
      var rt, Bt;
      let {
        team: kt,
        rows: St,
        leading: Nt,
        move: gt
      } = tt;
      const Lt = (null === gt || void 0 === gt ? void 0 : gt.gainer) === kt ? gt : null,
        [Dt, dt] = (0, Yt.useState)(null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt.key) && void 0 !== rt ? rt : 0),
        xt = null !== Lt && Lt.key !== Dt;
      return (0, Et.jsxs)("div", {
        className: Ut()("FortsRowsHeld", kt, {
          Leading: Nt
        }),
        children: [(0, Et.jsx)("b", {
          className: Ut()({
            Gained: xt
          }),
          children: St
        }, `rows${null!==(Bt=null===Lt||void 0===Lt?void 0:Lt.key)&&void 0!==Bt?Bt:0}`), xt && (0, Et.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            dt(Lt.key)
          },
          children: ["+", Lt.rows]
        }, `gain${Lt.key}`)]
      })
    }

    function yr(tt) {
      let {
        round: rt
      } = tt;
      const {
        t: Bt
      } = (0, it.B)(), kt = Math.max(0, Math.ceil((0, Zt.h)(rt.endsAt)));
      if ("round" !== rt.wire[0]) return null;
      const St = rt.wire[5],
        Nt = "starting" === St ? Math.ceil(rt.wire[4] / 1e3) : kt,
        gt = "starting" !== St && kt <= 10;
      return (0, Et.jsxs)("div", {
        className: Ut()("FortsClock", {
          Urgent: gt
        }),
        children: ["blizzard" === St && (0, Et.jsx)("span", {
          className: "FortsClockTag",
          children: Bt("snowballFortsHud:blizzard")
        }), "suddenDeath" === St && (0, Et.jsx)("span", {
          className: "FortsClockTag",
          children: Bt("snowballFortsHud:suddenDeath")
        }), (0, Et.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Nt / 60), ":", String(Nt % 60).padStart(2, "0")]
        }, gt ? Nt : "time")]
      })
    }
    const Fr = (0, Yt.memo)((function(tt) {
      let {
        reticle: rt
      } = tt;
      return (0, Et.jsxs)("div", {
        className: "FortsReticle",
        ref: rt.bindElement,
        children: [(0, Et.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Et.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Et.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Pr
            }
          }), (0, Et.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Et.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Et.jsx)(tr, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function pr(tt) {
      let {
        self: rt,
        frozenByName: Bt,
        markers: kt
      } = tt;
      const {
        t: St
      } = (0, it.B)(), Nt = (0, Zt.h)(rt.frozenEndsAt), gt = 0 !== rt.frozenEndsAt && Nt > 0, Lt = (0, Zt.h)(rt.protectedEndsAt) > 0 && 0 !== rt.protectedEndsAt;
      return (0, Kt.b)("FortsStateFrozen", gt), gt ? (0, Et.jsxs)("div", {
        className: Ut()("FortsFrozen", {
          Thawing: rt.thawing
        }),
        children: [(0, Et.jsx)("div", {
          className: "FortsFrost"
        }), (0, Et.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Et.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Et.jsx)(tr, {
              className: "FortsFrozenIcon"
            }), St("snowballFortsHud:frozen")]
          }), Bt && (0, Et.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Et.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: kt.bindArrow,
              children: "\u25b2"
            }), St("snowballFortsHud:frozenBy", {
              name: Rt(Bt)
            })]
          }), (0, Et.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Et.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Et.jsx)("i", {
                style: {
                  animationDuration: `${rt.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Nt-rt.frozenMs)}ms`
                }
              }, rt.frozenEndsAt)
            }), (0, Et.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Nt)
            })]
          }), (0, Et.jsx)("div", {
            className: "FortsFrozenHint",
            children: rt.thawing ? St("snowballFortsHud:thawing") : St("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Lt ? (0, Et.jsx)("div", {
        className: "FortsSafe",
        children: St("snowballFortsHud:safe")
      }) : null
    }
    const ar = (0, Yt.memo)((function(tt) {
      let {
        wire: rt,
        markers: Bt
      } = tt;
      const {
        t: kt
      } = (0, it.B)();
      return (0, Et.jsxs)("div", {
        ref: Bt.bindRoot,
        className: "FortsMarkers",
        children: [(0, Et.jsxs)("div", {
          ref: Bt.bindThawBar,
          className: "FortsThawBar",
          children: [(0, Et.jsx)("span", {
            children: kt("snowballFortsHud:thawingFriend")
          }), (0, Et.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, Et.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, Et.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, Et.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: rt.map(((tt, rt) => {
            let [kt] = tt;
            return "frozenFriend" === kt ? (0, Et.jsxs)("g", {
              ref: Bt.bindRing(rt),
              children: [(0, Et.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, Et.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${kt}${rt}`) : null
          }))
        }), rt.map(((tt, rt) => {
          let [St, , , , , , Nt] = tt;
          return "crate" === St ? (0, Et.jsx)(Or, {
            ref: Bt.bindMarker(rt),
            item: null !== Nt && void 0 !== Nt ? Nt : ""
          }, `${St}${rt}`) : "present" === St ? (0, Et.jsxs)("div", {
            ref: Bt.bindMarker(rt),
            className: "FortsMarker Kind-present",
            children: [(0, Et.jsx)(Br, {
              className: "FortsMarkerIcon"
            }), (0, Et.jsx)("span", {
              children: kt("snowballFortsHud:grab")
            })]
          }, `${St}${rt}`) : (0, Et.jsxs)("div", {
            ref: Bt.bindMarker(rt),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, Et.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, Et.jsx)(tr, {
                className: "FortsMarkerIcon"
              }), (0, Et.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, Et.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, Et.jsx)("span", {
              className: "FortsThawOut",
              children: kt("snowballFortsHud:thaw")
            }), (0, Et.jsx)("span", {
              className: "FortsThawBlocked",
              children: kt("snowballFortsHud:thawBlocked")
            }), (0, Et.jsxs)("span", {
              className: "FortsThawIn",
              children: [kt("snowballFortsHud:thawStay"), " ", (0, Et.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${St}${rt}`)
        }))]
      })
    }));

    function sr(tt) {
      let {
        toast: rt,
        className: Bt
      } = tt;
      const {
        t: kt
      } = (0, it.B)(), St = function(tt) {
        const [, rt] = (0, Yt.useState)(0);
        (0, Yt.useEffect)((() => {
          if (!tt) return;
          const Bt = [tt.until, tt.until + ht].map((tt => window.setTimeout((() => {
            rt((tt => tt + 1))
          }), Math.max(0, tt - performance.now()))));
          return () => {
            for (const tt of Bt) window.clearTimeout(tt)
          }
        }), [tt]);
        const Bt = performance.now();
        if (!tt || Bt >= tt.until + ht) return "hidden";
        return Bt >= tt.until ? "leaving" : "shown"
      }(rt);
      if ("hidden" === St || !rt) return null;
      const [, Nt, gt, , Lt] = rt.wire, {
        title: Dt,
        detail: dt
      } = function(tt, rt) {
        switch (rt[0]) {
          case "countdown":
            return {
              title: String(rt[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: tt(Ht[rt[1]].title), detail: tt("snowballFortsHud:toastMomentSoon", {
                seconds: rt[2]
              })
            };
          case "moment":
            return {
              title: tt(Ht[rt[1]].title), detail: tt(Ht[rt[1]].detail)
            };
          case "modifier": {
            const Bt = et[rt[1]];
            return {
              title: tt("snowballFortsHud:toastModifier", {
                name: tt(Bt.name)
              }),
              detail: tt(Bt.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: tt("streakLost" === rt[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: tt("snowballFortsHud:toastStreakEnded", {
                by: Rt(rt[1]),
                name: Rt(rt[2]),
                rows: rt[3]
              })
            };
          case "streakYou":
            return {
              title: tt("snowballFortsHud:toastStreakYou", {
                count: rt[1]
              }), detail: tt("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: rt[1] ? tt("snowballFortsHud:toastCrateFor", {
                team: tt(lt[rt[1]])
              }) : tt("snowballFortsHud:toastCrateDrop"), detail: tt(rt[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: tt("snowballFortsHud:toastAlreadyHaveItem", {
                item: tt(ot[rt[1]])
              }), detail: tt("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: tt(It[rt[0]], {
                item: tt(ot[rt[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: tt("snowballFortsHud:toastEnemyHasItem", {
                name: Rt(rt[1]),
                item: tt(ot[rt[2]])
              }), detail: tt("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === rt[1] ? tt("snowballFortsHud:toastMistletoeThawedOne") : tt("snowballFortsHud:toastMistletoeThawedMany", {
                count: rt[1]
              }), detail: tt("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return rt[2] ? {
              title: tt("snowballFortsHud:toastPresentForYou"),
              detail: tt("snowballFortsHud:toastPresentGrab", {
                rows: rt[3]
              })
            } : {
              title: tt("snowballFortsHud:toastPresentFor", {
                team: tt(lt[rt[1]])
              }),
              detail: tt("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: tt("snowballFortsHud:toastGotPresent"), detail: tt("snowballFortsHud:toastPresentMoves", {
                rows: rt[1]
              })
            };
          case "almostThere":
            return {
              title: tt("snowballFortsHud:toastAlmostThere"), detail: tt("snowballFortsHud:toastPushInto", {
                team: tt(lt[rt[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Bt, kt] = Gt[rt[0]];
            return {
              title: tt(Bt, {
                name: Rt(rt[1])
              }),
              detail: tt(kt)
            }
          }
          default: {
            const [Bt, kt] = vt[rt[0]];
            return {
              title: tt(Bt),
              detail: kt ? tt(kt) : ""
            }
          }
        }
      }(kt, Nt), xt = (0, Et.jsxs)("div", {
        className: Ut()(Bt, `Tone-${gt}`, {
          Leaving: "leaving" === St,
          HasIcon: !!Lt
        }),
        children: [(0, Et.jsx)(dr, {
          icon: Lt,
          className: `${Bt}Badge`
        }), (0, Et.jsxs)("div", {
          className: `${Bt}Text`,
          children: [(0, Et.jsx)("div", {
            className: `${Bt}Title`,
            children: Dt
          }), dt && (0, Et.jsx)("div", {
            className: `${Bt}Detail`,
            children: dt
          })]
        })]
      }, rt.key);
      return "FortsPlate" === Bt ? (0, Et.jsx)("div", {
        className: Ut()("FortsPlateWrap", {
          Leaving: "leaving" === St
        }),
        children: xt
      }, rt.key) : xt
    }
    var Cr = Bt(65358),
      Vr = Bt(65587);
    const Tr = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class ur {
      constructor(tt, rt, Bt) {
        this.api = tt, this.localPlayerId = rt, this.store = Bt, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Jr(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = tt => {
          this.bar = tt ? {
            root: tt,
            fill: tt.querySelector(".FortsThawBarFill"),
            seconds: tt.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = tt => {
          this.root = tt, this.shownSelfFrozen = !1
        }, this.bindArrow = tt => {
          this.arrow = tt, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.jK = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Jr()
        }, window.addEventListener("resize", this.jK)
      }
      bindMarker(tt) {
        let rt = this.refs.get(tt);
        return rt || (rt = rt => {
          this.shownFlags.delete(tt), this.shownEdgeDeg.delete(tt), rt ? this.markers.set(tt, {
            marker: rt,
            meter: rt.querySelector(".FortsThawMeterFill"),
            seconds: rt.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(tt)
        }, this.refs.set(tt, rt)), rt
      }
      bindRing(tt) {
        let rt = this.ringRefs.get(tt);
        return rt || (rt = rt => {
          rt ? this.rings.set(tt, {
            group: rt,
            paths: [...rt.querySelectorAll("path")]
          }) : this.rings.delete(tt)
        }, this.ringRefs.set(tt, rt)), rt
      }
      setTopBarBottom(tt) {
        this.topBarBottom = tt
      }
      refreshRootFont() {
        this.rootFontPx = Jr()
      }
      frame(tt) {
        const rt = (50 - tt.screenBandPct.y) / 100 * this.viewport.height,
          Bt = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + rt
          },
          kt = this.api.checkValid(this.localPlayerId) ? this.api.wZ(this.localPlayerId) : null,
          St = performance.now(),
          gt = this.store.self.frozenEndsAt > St;
        this.root && gt !== this.shownSelfFrozen && (this.shownSelfFrozen = gt, this.root.classList.toggle("SelfFrozen", gt)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((tt => {
          let [rt] = tt;
          return "frozenFriend" === rt
        })).length));
        let Lt = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Yt = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Dt = this.store.markers.map(((tt, rt) => rt)).sort(((tt, rt) => {
            var Bt, kt;
            return (null !== (Bt = Tr[this.store.markers[tt][0]]) && void 0 !== Bt ? Bt : 9) - (null !== (kt = Tr[this.store.markers[rt][0]]) && void 0 !== kt ? kt : 9)
          }));
        for (const dt of Dt) {
          const [rt, Dt, xt, nt, Ut, Mt] = this.store.markers[dt], it = this.markers.get(dt);
          if (!it) continue;
          this.target[0] = Dt, this.target[1] = xt + 3.3, this.target[2] = nt;
          const Wt = tt.projectWorldPosToViewport(this.target),
            ft = null !== Wt && void 0 !== Wt ? Wt : tt.projectWorldPosToScreenPos(this.target),
            Kt = (0, Vr.e)({
              x: ft.x,
              y: ft.y,
              text: Wt
            }, Bt, this.viewport),
            Zt = !Wt || Kt.x !== ft.x || Kt.y !== ft.y;
          if (Zt && this.touch && Kt.y > 55 && (Kt.x = Math.min(Kt.x, 78)), Zt) {
            this.spreadOnEdge(Kt);
            const tt = Math.round(180 * Math.atan2((Kt.y - 50) / 100 * this.viewport.height, (Kt.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(dt) !== tt && (this.shownEdgeDeg.set(dt, tt), it.marker.style.setProperty("--edgeDeg", 5 * tt + "deg"))
          }
          Zt || this.spreadOnScreen(Kt);
          const Xt = !Zt && Math.hypot((Kt.x - 50) / 100 * this.viewport.width, (Kt.y - 50) / 100 * this.viewport.height) < Yt;
          if (this.showFlags(dt, it.marker, Zt, Xt), (0, Cr.c)(it.marker, Math.round(100 * Kt.x) / 100, Math.round(100 * Kt.y) / 100), "frozenFriend" === rt) {
            const rt = kt && !gt ? Math.hypot(kt[0] - Dt, kt[2] - nt) : 1 / 0,
              Bt = this.runThaw(dt, it, rt <= Nt, Ut, Mt, St);
            rt <= Nt && (Lt = Math.max(Lt, Bt)), this.drawRing(dt, tt, Dt, xt, nt, rt)
          }
        }
        this.showBar(Lt), this.turnArrow(tt.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.jK), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(tt, rt, Bt, kt, St, Nt) {
        let Lt = this.thaw.get(tt);
        Lt || (Lt = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(tt, Lt)), Bt && !Lt.inRange && (Lt.enteredAt = Nt);
        let Yt = 0;
        var Dt;
        (St && (Yt = kt + (Nt - this.store.markersAt) / gt * 100), Bt && (Yt = Math.max(Yt, (Nt - Lt.enteredAt) / gt * 100)), Yt = Bt || St ? Math.min(100, Math.max(Yt, Lt.shownPct)) : 0, Bt !== Lt.inRange && (Lt.inRange = Bt, rt.marker.classList.toggle("InRange", Bt)), Math.round(Yt) !== Math.round(Lt.shownPct)) && (null === (Dt = rt.meter) || void 0 === Dt || Dt.style.setProperty("stroke-dashoffset", String(100 - Math.round(Yt))));
        Lt.shownPct = Yt;
        const dt = Ar(Yt);
        return rt.seconds && dt !== Lt.seconds && (Lt.seconds = dt, rt.seconds.textContent = dt), Yt
      }
      showFlags(tt, rt, Bt, kt) {
        const St = (Bt ? 1 : 0) | (kt ? 2 : 0);
        this.shownFlags.get(tt) === St && this.shownMarkerEls.get(tt) === rt || (this.shownFlags.set(tt, St), this.shownMarkerEls.set(tt, rt), rt.classList.toggle("AtEdge", Bt), rt.classList.toggle("NearCentre", kt))
      }
      spreadOnScreen(tt) {
        const {
          width: rt,
          height: Bt
        } = this.viewport;
        for (let kt = 0; kt < 4; kt++) {
          const kt = this.screenPlaced.find((kt => Math.hypot((kt.x - tt.x) / 100 * rt, (kt.y - tt.y) / 100 * Bt) < 52));
          if (!kt) break;
          const St = tt.x >= kt.x ? 1 : -1;
          tt.x = Math.max(2, Math.min(98, kt.x + St * (60 / rt) * 100))
        }
        this.screenPlaced.push({
          x: tt.x,
          y: tt.y
        })
      }
      spreadOnEdge(tt) {
        const {
          width: rt,
          height: Bt
        } = this.viewport, kt = Math.abs(tt.x - 50) / 100 >= Math.abs(tt.y - 50) / 100 - .001 && (tt.x < 10 || tt.x > 90);
        for (let St = 0; St < 6; St++) {
          if (!this.edgePlaced.some((kt => Math.hypot((kt.x - tt.x) / 100 * rt, (kt.y - tt.y) / 100 * Bt) < 48))) break;
          kt ? tt.y = Math.min(90, tt.y + 48 / Bt * 100) : tt.x = Math.min(90, tt.x + 48 / rt * 100)
        }
        this.edgePlaced.push({
          x: tt.x,
          y: tt.y
        })
      }
      showBar(tt) {
        var rt;
        if (!this.bar) return;
        const Bt = Math.round(tt);
        if (Bt === this.barShownPct) return;
        const kt = Bt >= 0;
        if (kt !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", kt), this.barShownPct = Bt, Bt < 0) return;
        null === (rt = this.bar.fill) || void 0 === rt || rt.style.setProperty("transform", `scaleX(${Bt/100})`);
        const St = Ar(tt);
        this.bar.seconds && St !== this.barSeconds && (this.barSeconds = St, this.bar.seconds.textContent = St)
      }
      keepThawFor(tt) {
        tt !== this.shownCount && (this.shownCount = tt, this.thaw.clear())
      }
      drawRing(tt, rt, Bt, kt, St, gt) {
        var Lt;
        const Yt = this.rings.get(tt);
        if (!Yt) return;
        const Dt = gt <= Nt;
        Yt.group.classList.contains("InRange") !== Dt && Yt.group.classList.toggle("InRange", Dt);
        let dt = "";
        if (gt <= 24) {
          let tt = !1;
          for (let gt = 0; gt <= 40; gt++) {
            const Lt = gt / 40 * Math.PI * 2;
            this.target[0] = Bt + Math.cos(Lt) * Nt, this.target[1] = kt + .06, this.target[2] = St + Math.sin(Lt) * Nt;
            const Yt = rt.projectWorldPosToViewport(this.target);
            Yt ? (dt += `${tt?"L":"M"}${Yt.x.toFixed(2)} ${Yt.y.toFixed(2)}`, tt = !0) : tt = !1
          }
        }
        if ((null === (Lt = Yt.paths[0]) || void 0 === Lt ? void 0 : Lt.getAttribute("d")) !== dt)
          for (const Nt of Yt.paths) Nt.setAttribute("d", dt)
      }
      turnArrow(tt) {
        const [rt, Bt, kt] = this.store.frozenBy;
        if (!this.arrow || !rt || !this.api.checkValid(this.localPlayerId)) return;
        const St = this.api.wZ(this.localPlayerId),
          Nt = Math.round(180 * (Math.atan2(Bt - St[0], kt - St[2]) - tt) / Math.PI);
        Nt !== this.shownArrowDeg && (this.shownArrowDeg = Nt, this.arrow.style.transform = `rotate(${Nt}deg)`)
      }
    }
    const Jr = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Ar = tt => `${Math.max(0,(100-tt)/100*1.5).toFixed(1)}s`;
    Bt(931).h.clientTicksPerSecond;
    var qr = Bt(39300);
    const zr = "FortsHudActive";
    class lr {
      constructor(tt, rt, Bt) {
        this.api = tt, this.localPlayerId = rt, this.store = Bt, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = tt => {
          this.element = tt, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = tt => {
          let {
            duration: rt
          } = tt;
          if (!(rt >= 300) || !this.holdsLauncher()) return;
          const Bt = performance.now();
          this.firedAt = Bt, this.readyAt = Bt + rt, this.fireMs = rt
        }, this.onTouchEnd = tt => {
          const rt = tt.changedTouches[0];
          rt && tt.target instanceof HTMLCanvasElement && (this.tap = {
            x: rt.clientX,
            y: rt.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(zr), this.barToken = Xt.g.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const tt = this.element;
        if (!tt) return;
        const rt = performance.now(),
          Bt = this.store.self.frozenEndsAt > rt,
          kt = Math.max(0, this.readyAt - rt),
          St = Math.round(48 * (1 - Math.min(1, kt / this.fireMs))) / 48;
        St !== this.shownFill && (this.shownFill = St, tt.style.setProperty("--fortsReload", String(St)));
        const Nt = 0 === kt;
        Nt !== this.shownReady && (Nt && !1 === this.shownReady && !Bt && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Nt, tt.classList.toggle("Ready", Nt)), Bt !== this.shownFrozen && (this.shownFrozen = Bt, tt.classList.toggle("Frozen", Bt));
        const gt = (0, qr.d)();
        gt !== this.shownTapAim && (this.shownTapAim = gt, tt.classList.toggle("TapAim", gt)), Nt || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const Lt = gt && this.tapPlaced && rt < this.tapShownUntil;
        Lt !== this.shownTapVisible && (this.shownTapVisible = Lt, tt.classList.toggle("TapShown", Lt))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const tt = performance.now();
        if (!(this.store.self.frozenEndsAt > tt) && this.holdsLauncher()) {
          if ((0, qr.d)()) {
            if (tt - this.tap.at > 150) return;
            this.placeAtTap()
          }
          tt >= this.readyAt - 50 || tt - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const tt of this.timers.values()) window.clearTimeout(tt);
        Xt.g.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(zr), this.element = null
      }
      holdsLauncher() {
        var tt;
        return "Snowball Launcher" === (null === (tt = this.api.gJ(this.localPlayerId)) || void 0 === tt ? void 0 : tt.name)
      }
      placeAtTap() {
        const tt = this.element;
        tt && (this.tapPlaced = !0, tt.style.setProperty("--fortsTapX", `${this.tap.x}px`), tt.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(tt, rt) {
        const Bt = this.element;
        Bt && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + rt), Bt.classList.remove(tt), Bt.offsetWidth, Bt.classList.add(tt), window.clearTimeout(this.timers.get(tt)), this.timers.set(tt, window.setTimeout((() => {
          Bt.classList.remove(tt)
        }), rt)))
      }
    }
    class or {
      constructor(tt) {
        this.api = tt, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(tt, rt) {
        const Bt = document.createElement("div");
        Bt.className = "FortsSplat Froze", Bt.hidden = !0;
        for (let St = 0; St < 8; St++) {
          const tt = document.createElement("i");
          tt.style.rotate = 45 * St + "deg", Bt.append(tt)
        }
        const kt = document.createElement("b");
        kt.textContent = "FROZEN!", Bt.append(kt), this.root.append(Bt), this.splats.push({
          element: Bt,
          victimId: tt,
          feet: rt,
          until: performance.now() + 800
        })
      }
      frame(tt) {
        if (0 === this.splats.length) return;
        const rt = performance.now();
        this.splats = this.splats.filter((Bt => {
          var kt;
          if (rt >= Bt.until) return Bt.element.remove(), !1;
          const St = null !== (kt = this.api.getPositionView(Bt.victimId)) && void 0 !== kt ? kt : Bt.feet;
          this.target[0] = St[0], this.target[1] = St[1] + 1.1, this.target[2] = St[2];
          const Nt = tt.projectWorldPosToViewport(this.target);
          return (0, Cr.e)(Bt.element, !Nt), Nt && (0, Cr.c)(Bt.element, Nt.x, Nt.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const er = {
      ...xt.f,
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
    const Hr = function(tt, rt, Bt, kt) {
      let {
        localPlayerId: St
      } = kt;
      const Nt = new zt;
      let gt = null,
        Lt = null,
        xt = null,
        nt = null,
        Ut = null;
      return {
        onCreate: tt => {
          gt = new lr(tt, St, Nt), Lt = new ur(tt, St, Nt), xt = new or(tt), nt = new dt.e(tt, er), Ut = (0, Dt.R)((0, Yt.createElement)(cr, {
            store: Nt,
            reticle: gt,
            markers: Lt
          }))
        },
        onClose: () => {
          var tt, rt, Bt, kt, St;
          null === (tt = Ut) || void 0 === tt || tt(), null === (rt = gt) || void 0 === rt || rt.dispose(), gt = null, null === (Bt = Lt) || void 0 === Bt || Bt.dispose(), Lt = null, null === (kt = xt) || void 0 === kt || kt.dispose(), xt = null, null === (St = nt) || void 0 === St || St.dispose(), nt = null, Nt.dispose()
        },
        onAfterRender: (tt, rt) => {
          var Bt, kt, St, Yt;
          null === (Bt = gt) || void 0 === Bt || Bt.frame(), null === (kt = Lt) || void 0 === kt || kt.frame(rt), null === (St = xt) || void 0 === St || St.frame(rt), null === (Yt = nt) || void 0 === Yt || Yt.onAfterRender(rt.cameraPosition, function(tt) {
            const rt = tt.round.wire;
            return "round" !== rt[0] ? 0 : "blizzard" === rt[5] || "suddenDeath" === rt[5] ? 1 : .25
          }(Nt))
        },
        onPlayerClick: tt => {
          var rt;
          tt === St && (null === (rt = gt) || void 0 === rt || rt.clicked())
        },
        onReceivedMessageFromServer: (tt, rt) => {
          switch (tt) {
            case "fortsRound":
              Nt.receiveRound(rt);
              break;
            case "fortsSelf":
              Nt.receiveSelf(rt);
              break;
            case "fortsToast":
              Nt.receiveToast(rt);
              break;
            case "fortsIntro":
              Nt.receiveIntro(rt);
              break;
            case "fortsHit": {
              var Bt, kt;
              const [tt, St, Nt, Lt] = rt;
              null === (Bt = gt) || void 0 === Bt || Bt.hit(), null === (kt = xt) || void 0 === kt || kt.add(tt, [St, Nt, Lt]);
              break
            }
            case "fortsFrozenBy":
              Nt.receiveFrozenBy(rt);
              break;
            case "fortsMarkers":
              Nt.receiveMarkers(rt);
              break;
            case "fortsBoard":
              Nt.receiveBoard(rt);
              break;
            case "fortsItem":
              Nt.receiveItem(rt);
              break;
            case "fortsRoundEnd":
              Nt.receiveRoundEnd(rt)
          }
        }
      }
    }
  },
  65131: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      i: () => Lt,
      j: () => St
    });
    const kt = 1 / .6;

    function St(tt, rt, Bt) {
      return {
        at: tt,
        colours: [rt, Bt],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Nt = {
      kind: "smokePuff"
    };

    function gt(tt) {
      const [
        [rt, Bt, kt],
        [St, Nt, gt]
      ] = tt.colours, [Lt, Yt] = "number" === typeof tt.alpha ? [tt.alpha, tt.alpha] : tt.alpha, Dt = {
        minColor: [rt, Bt, kt, Lt],
        maxColor: [St, Nt, gt, Yt]
      }, dt = [{
        timeFraction: 0,
        ...Dt
      }];
      return tt.hold && dt.push({
        timeFraction: tt.hold,
        ...Dt
      }), dt.push({
        timeFraction: 1,
        minColor: [rt, Bt, kt, 0],
        maxColor: [St, Nt, gt, 0]
      }), dt
    }
    class Lt {
      constructor(tt, rt, Bt) {
        this.style = tt, this.capacity = rt, this.half = Bt, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(tt, rt, Bt) {
        var kt;
        let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Bt === this.lastFrame) return !1;
        if (this.lastFrame = Bt, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Nt = null !== (kt = this.particles) && void 0 !== kt ? kt : this.make(tt, rt, Bt);
        return Nt && (Nt.moveTo(rt, this.half), Nt.emit(St)), !0
      }
      make(tt, rt, Bt) {
        if (Bt - this.failedFrame < this.retryFrames && Bt >= this.failedFrame) return null;
        const St = tt.createParticles(function(tt, rt) {
          var Bt, St;
          return {
            texture: null !== (Bt = tt.texture) && void 0 !== Bt ? Bt : tt.soft ? Nt : "square_particle",
            capacity: rt,
            minLifeTime: tt.life[0] / kt,
            maxLifeTime: tt.life[1] / kt,
            minEmitPower: tt.power[0] * kt,
            maxEmitPower: tt.power[1] * kt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * kt * kt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: tt.ramp ? (St = tt.ramp, St.map((tt => {
              let {
                at: rt,
                colours: [
                  [Bt, kt, St],
                  [Nt, gt, Lt]
                ],
                alpha: Yt
              } = tt;
              return {
                timeFraction: rt,
                minColor: [Bt, kt, St, Yt],
                maxColor: [Nt, gt, Lt, Yt]
              }
            }))) : gt(tt),
            blendMode: tt.blendMode,
            shrinkFrom: tt.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: rt,
          half: this.half
        });
        return St.isLive() ? (this.retryFrames = 0, this.particles = St, St) : (St.dispose(), this.failedFrame = Bt, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65683: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(112);
    class St {
      constructor(tt, rt) {
        this.api = tt, this.style = rt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, kt.isMobile)() ? rt.touch : rt.desktop;
        const {
          half: Bt,
          low: St,
          high: Nt
        } = rt.box;
        this.boxHalfExtents = [Bt, (Nt - St) / 2, Bt]
      }
      onAfterRender(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Bt = performance.now(),
          kt = 0 === this.lastMs ? 0 : Math.min(Bt - this.lastMs, 250) / 1e3;
        this.lastMs = Bt;
        const {
          half: St,
          low: Nt,
          high: gt
        } = this.style.box, Lt = Math.hypot(tt[0] - this.last[0], tt[1] - this.last[1], tt[2] - this.last[2]) > St;
        if (this.last[0] = tt[0], this.last[1] = tt[1], this.last[2] = tt[2], Lt && this.dispose(), (Lt || Bt >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Bt + 250, this.roofed = this.hasRoof(tt)), !this.api.particlesEnabled()) return void this.dispose();
        const Yt = this.tier.perS * rt;
        if (this.roofed || Yt <= 0) return void(this.budget = 0);
        const Dt = this.at;
        let dt;
        Dt[0] = tt[0], Dt[1] = tt[1] + (Nt + gt) / 2, Dt[2] = tt[2], this.system ? (this.budget = Math.min(this.budget + Yt * kt, Yt / 4), dt = Math.floor(this.budget), this.budget -= dt) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Dt,
          half: this.boxHalfExtents
        }), dt = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), dt > 0 && (this.system.moveTo(Dt, this.boxHalfExtents), this.system.emit(dt))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var tt;
        null === (tt = this.system) || void 0 === tt || tt.dispose(), this.system = null
      }
      hasRoof(tt) {
        let [rt, Bt, kt] = tt;
        const St = Math.floor(rt),
          Nt = Math.floor(kt);
        let gt = 0;
        for (let Lt = Math.floor(Bt) + 1; Lt <= Math.floor(Bt) + this.style.box.high; Lt++)
          if (gt = this.api.isSolidToPlayerBlockId(this.api.getBlockId(St, Lt, Nt)) ? gt + 1 : 0, gt >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65685: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      f: () => Yt
    });
    var kt = Bt(3846),
      St = Bt(65131);

    function Nt(tt, rt, Bt, kt) {
      let [St, Nt, gt] = tt;
      return [{
        timeFraction: 0,
        minColor: [St, Nt, gt, 0]
      }, {
        timeFraction: Bt,
        minColor: [St, Nt, gt, rt]
      }, {
        timeFraction: kt,
        minColor: [St, Nt, gt, rt]
      }, {
        timeFraction: 1,
        minColor: [St, Nt, gt, 0]
      }]
    }
    const gt = [8, 12],
      Lt = .3,
      Yt = {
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
          minLifeTime: gt[0] / St.e,
          maxLifeTime: gt[1] / St.e,
          minEmitPower: 1.1 * St.e * .8,
          maxEmitPower: 1.1 * St.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Lt, -1, Lt],
          colorGradients: Nt([245, 250, 255], .9, .12, .85),
          blendMode: kt.b.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Dt = [.9, 1.2],
      dt = [.04, .1],
      xt = {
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
          minLifeTime: Dt[0] / St.e,
          maxLifeTime: Dt[1] / St.e,
          minEmitPower: 14 * St.e * .9,
          maxEmitPower: 14 * St.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [dt[0], -1, dt[0]],
          dir2: [dt[1], -1, dt[1]],
          colorGradients: Nt([190, 210, 235], .6, .08, .9),
          blendMode: kt.b.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  65358: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Nt
    });
    const kt = new WeakMap;

    function St(tt) {
      let rt = kt.get(tt);
      return rt || (rt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, kt.set(tt, rt)), rt
    }

    function Nt(tt, rt) {
      const Bt = St(tt);
      Bt.hidden !== rt && (Bt.hidden = rt, tt.hidden = rt)
    }

    function gt(tt, rt, Bt) {
      const kt = St(tt);
      kt.x === rt && kt.y === Bt || (kt.x = rt, kt.y = Bt, tt.style.translate = `${rt}vw ${Bt}vh`)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);