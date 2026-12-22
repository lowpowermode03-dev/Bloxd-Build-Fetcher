export const id = 34;
export const ids = [34];
export const modules = {
  39338: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk
    });
    var Qk = Gk(68);

    function hk(kk, mk) {
      (0, Qk.useLayoutEffect)((() => {
        if (!mk) return;
        const Gk = document.documentElement.classList;
        return Gk.add(kk), () => {
          Gk.remove(kk)
        }
      }), [kk, mk])
    }
  },
  65756: (kk, mk, Gk) => {
    function Qk(kk, mk, Gk) {
      var Qk;
      const {
        width: hk,
        height: ck
      } = Gk, xk = null !== (Qk = kk.text) && void 0 !== Qk ? Qk : kk, Hk = (xk.x / 100 - .5) * hk, Jk = (xk.y / 100 - .5) * ck, dk = hk / 2 - mk.x;
      if (null !== kk.text && Math.abs(Hk) <= dk && Jk >= mk.top - ck / 2 && Jk <= ck / 2 - mk.bottom) return {
        x: xk.x,
        y: xk.y
      };
      const Zk = Math.min(0 === Hk ? 1 / 0 : dk / Math.abs(Hk), Jk > 0 ? (ck / 2 - mk.bottom) / Jk : Jk < 0 ? (mk.top - ck / 2) / Jk : 1 / 0);
      return !Number.isFinite(Zk) || Zk < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Hk * Zk / hk * 100,
        y: 50 + Jk * Zk / ck * 100
      }
    }
    Gk.d(mk, {
      e: () => Qk
    })
  },
  65416: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    const Qk = 1e3;

    function hk(kk, mk) {
      const Gk = performance.now() + kk;
      return 0 !== mk && Math.abs(Gk - mk) < Qk ? mk : Gk
    }
  },
  66073: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => ym
    });
    let Qk = function(kk) {
      return kk[kk.Info = 0] = "Info", kk[kk.Own = 1] = "Own", kk[kk.Present = 2] = "Present", kk[kk.Urgent = 3] = "Urgent", kk
    }({});
    const hk = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      ck = 2.5,
      xk = 1500,
      Hk = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Jk = Gk(68),
      dk = Gk(4287),
      Zk = Gk(65842),
      jk = Gk(65848),
      Mk = Gk(1291),
      nk = Gk.n(Mk),
      ek = Gk(42350),
      Xk = Gk(1424),
      Uk = Gk(13034),
      gk = Gk(1905),
      lk = Gk(39338),
      pk = Gk(42359),
      qk = Gk(27),
      Ck = Gk(39),
      Rk = Gk(65416);
    const Pk = 180,
      Lk = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function ik(kk, mk, Gk) {
      const [, , ...Qk] = kk;
      return [mk, Gk, ...Qk]
    }

    function Ik(kk, mk, Gk) {
      const Qk = JSON.stringify(mk.wire[1]),
        hk = kk.waiting.filter((kk => JSON.stringify(kk.wire[1]) !== Qk)),
        ck = mk.wire[5],
        xk = hk.findIndex((kk => kk.wire[5] < ck)),
        Hk = -1 === xk ? [...hk, mk] : [...hk.slice(0, xk), mk, ...hk.slice(xk)];
      if (Hk.length > 4) {
        const kk = Hk[Hk.length - 1].wire[5];
        Hk.splice(Hk.findIndex((mk => mk.wire[5] === kk)), 1)
      }
      const {
        plate: Jk
      } = kk, dk = null !== Jk && Jk.until > Gk ? {
        ...Jk,
        until: Math.max(Gk, Math.min(Jk.until, kk.plateShownAt + 1800))
      } : Jk;
      return {
        ...kk,
        plate: dk,
        waiting: Hk
      }
    }

    function Tk(kk, mk) {
      let Gk = kk;
      if (Gk.big && mk >= Gk.big.until + Pk && (Gk = {
          ...Gk,
          big: null
        }), Gk.plate && mk < Gk.plate.until + Pk) return Gk;
      const Qk = Gk.waiting.filter((kk => mk - kk.at < 8e3));
      if (0 === Qk.length) return null === Gk.plate && 0 === Gk.waiting.length ? Gk : {
        ...Gk,
        plate: null,
        waiting: []
      };
      const [hk, ...ck] = Qk, xk = ck.length > 0 ? Math.min(hk.wire[3], 1800) : hk.wire[3];
      return {
        ...Gk,
        plate: {
          ...hk,
          until: mk + xk
        },
        plateShownAt: mk,
        waiting: ck
      }
    }
    const vk = "fortsRoundChanged",
      Sk = "fortsSelfChanged",
      uk = "fortsToastChanged",
      Dk = "fortsMarkersChanged",
      ak = "fortsRoundEndChanged",
      wk = "fortsFrozenByChanged",
      Ek = "fortsItemChanged",
      Yk = "fortsBoardChanged",
      Ok = "fortsIntroChanged",
      Kk = ["", !1, 0, 0, [], null],
      bk = "snowballFortsHintsSeen";

    function tk() {
      var kk;
      return null !== (kk = Ck.j.getItem(bk)) && void 0 !== kk ? kk : []
    }

    function Bk(kk) {
      var mk;
      const Gk = kk[1][0];
      return null !== (mk = hk.find((kk => kk === Gk))) && void 0 !== mk ? mk : null
    }
    class Nk {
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
        }, this.toasts = Lk, this.intro = {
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
          wire: Kk,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(kk) {
        const mk = "round" === kk[0] && "starting" !== kk[5] ? (0, Rk.d)(kk[4], this.round.endsAt) : 0;
        this.round = {
          wire: kk,
          endsAt: mk,
          move: this.lineMove(kk)
        }, "round" === kk[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === kk[0] && this.receiveBoard(Kk), qk.l.Ij(vk, this.round, !0)
      }
      lineMove(kk) {
        const mk = this.round.wire;
        if ("round" !== kk[0] || "starting" === kk[5]) return null;
        if ("round" !== mk[0] || "starting" === mk[5] || mk[2] === kk[2]) return this.round.move;
        const Gk = kk[2] - mk[2],
          Qk = Gk > 0 ? "Ice" : "Snow",
          hk = Math.abs(Gk),
          ck = performance.now(),
          xk = this.round.move,
          Hk = (null === xk || void 0 === xk ? void 0 : xk.gainer) === Qk && ck - this.moveAt < 100;
        return this.moveAt = ck, {
          gainer: Qk,
          rows: Hk ? xk.rows + hk : hk,
          key: ++this.moveKey
        }
      }
      receiveSelf(kk) {
        let [, , mk, Gk, Qk] = kk;
        const hk = performance.now(),
          ck = this.self.frozenEndsAt > hk;
        this.self = {
          frozenEndsAt: mk > 0 ? hk + mk : 0,
          frozenMs: mk > 0 ? ck ? this.self.frozenMs : mk : 1,
          thawing: Gk,
          protectedEndsAt: Qk > 0 ? hk + Qk : 0
        }, qk.l.Ij(Sk, this.self, !0)
      }
      receiveToast(kk) {
        const mk = this.unseenOnly(kk);
        mk && this.setToasts(function(kk, mk, Gk, hk) {
          const ck = {
            wire: mk,
            key: Gk,
            at: hk,
            until: hk + mk[3]
          };
          if ("big" === mk[0]) {
            if (mk[5] === Qk.Urgent || hk - kk.lastBigAt >= 15e3) {
              const {
                big: mk
              } = kk;
              return Tk({
                ...null !== mk && mk.until - hk > mk.wire[3] / 2 && mk.wire[5] !== Qk.Urgent ? Ik(kk, {
                  ...mk,
                  at: hk,
                  wire: ik(mk.wire, "plate", mk.wire[1])
                }, hk) : kk,
                big: ck,
                lastBigAt: hk
              }, hk)
            }
            return Tk(Ik(kk, {
              ...ck,
              wire: ik(mk, "plate", mk[1])
            }, hk), hk)
          }
          return Tk(Ik(kk, ck, hk), hk)
        }(this.toasts, mk, ++this.toastKey, performance.now()))
      }
      receiveIntro(kk) {
        let [mk, Gk, Qk, hk] = kk;
        this.intro = {
          map: mk,
          isNew: Gk,
          modifier: Qk,
          key: this.intro.key + 1,
          until: performance.now() + hk
        }, qk.l.Ij(Ok, this.intro, !0)
      }
      receiveMarkers(kk) {
        this.markers = kk, this.markersAt = performance.now(), qk.l.Ij(Dk, this.markers, !0)
      }
      receiveRoundEnd(kk) {
        const mk = "roundEnd" === kk[0] ? performance.now() + kk[6] : 0;
        this.roundEnd = {
          wire: kk,
          key: this.roundEnd.key + 1,
          closesAt: mk
        }, qk.l.Ij(ak, this.roundEnd, !0)
      }
      receiveItem(kk) {
        let [mk, Gk, Qk, hk] = kk;
        this.item = {
          item: mk,
          charges: Gk,
          endsAt: performance.now() + Qk,
          ms: Math.max(1, hk)
        }, qk.l.Ij(Ek, this.item, !0)
      }
      receiveBoard(kk) {
        this.board = {
          wire: kk,
          startsAt: (0, Rk.d)(kk[2], this.board.startsAt)
        }, qk.l.Ij(Yk, this.board, !0)
      }
      receiveFrozenBy(kk) {
        this.frozenBy = kk, qk.l.Ij(wk, this.frozenBy, !0)
      }
      unseenOnly(kk) {
        const mk = Bk(kk);
        return mk && tk().includes(mk) ? "warmGot" === mk ? ik(kk, kk[0], ["warmReady"]) : null : kk
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(kk) {
        var mk;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Gk
        } = kk;
        Gk && Gk.key !== (null === (mk = this.toasts.plate) || void 0 === mk ? void 0 : mk.key) && function(kk) {
          const mk = Bk(kk),
            Gk = tk();
          mk && !Gk.includes(mk) && Ck.j.setItem(bk, [...Gk, mk])
        }(Gk.wire), kk !== this.toasts && (this.toasts = kk, qk.l.Ij(uk, this.toasts, !0));
        const Qk = function(kk) {
          const mk = [kk.big, kk.plate].filter((kk => null !== kk)).map((kk => kk.until + Pk));
          return mk.length > 0 ? Math.min(...mk) : null
        }(kk);
        null !== Qk && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(Tk(this.toasts, performance.now()))
        }), Math.max(0, Qk - performance.now())))
      }
    }
    const Wk = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Vk = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      zk = {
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
      Ak = {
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
      yk = {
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
      Fk = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      fk = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function rk(kk) {
      return kk.length > 12 ? `${kk.slice(0,12)}\u2026` : kk
    }
    var sk = Gk(1322);

    function km(kk) {
      let {
        className: mk
      } = kk;
      return (0, sk.jsx)("svg", {
        className: mk,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, sk.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((kk => (0, sk.jsxs)("g", {
            transform: `rotate(${kk})`,
            children: [(0, sk.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, sk.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, sk.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, kk)))
        })
      })
    }

    function mm(kk) {
      let {
        className: mk
      } = kk;
      return (0, sk.jsxs)("svg", {
        className: mk,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, sk.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, sk.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, sk.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, sk.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, sk.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, sk.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, sk.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function Gm(kk) {
      let {
        className: mk
      } = kk;
      return (0, sk.jsxs)("svg", {
        className: mk,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, sk.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, sk.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, sk.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, sk.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Qm(kk) {
      let {
        className: mk
      } = kk;
      return (0, sk.jsx)("svg", {
        className: mk,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, sk.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const hm = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      cm = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      xm = (0, Jk.memo)((function(kk) {
        let {
          store: mk
        } = kk;
        const {
          t: Gk
        } = (0, Xk.F)(), Qk = (0, gk.k)(ak, mk.roundEnd), hk = Math.max(0, Math.ceil((0, pk.d)(Qk.closesAt))), {
          wire: ck
        } = Qk, xk = "roundEnd" === ck[0];
        if ((0, lk.e)("FortsStateRoundOver", xk), !xk) return null;
        const [, Hk, Jk, dk, Zk, jk, , Mk, ek, Uk] = ck, qk = function(kk, mk) {
          let [, , Gk, Qk, hk, , , , , , ck] = mk;
          if (!Gk) return "suddenDeathTime" === ck ? kk("snowballFortsHud:decidedLevel") : "";
          const xk = kk(Wk[Gk]),
            Hk = kk(Wk["Ice" === Gk ? "Snow" : "Ice"]),
            Jk = "Ice" === Gk ? Qk : hk - Qk;
          switch (ck) {
            case "fort":
              return kk("snowballFortsHud:decidedFort", {
                team: xk,
                loser: Hk
              });
            case "ground":
              return kk("snowballFortsHud:decidedGround", {
                team: xk,
                won: Jk,
                lost: hk - Jk
              });
            case "suddenDeath":
              return kk("snowballFortsHud:decidedSuddenDeath", {
                team: xk
              });
            case "suddenDeathTime":
              return kk("snowballFortsHud:decidedSuddenDeathTime", {
                team: xk
              });
            case "teamLeft":
              return kk("snowballFortsHud:decidedTeamLeft", {
                team: xk,
                loser: Hk
              });
            default:
              return kk("snowballFortsHud:teamWins", {
                team: xk
              })
          }
        }(Gk, ck);
        return (0, sk.jsxs)("div", {
          className: nk()("FortsRoundEnd", `Result-${Hk}`, Jk && `Winner-${Jk}`),
          children: [(0, sk.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, sk.jsx)("div", {
              className: "FortsRibbon",
              children: (0, sk.jsx)("span", {
                children: Gk(hm[Hk])
              })
            })
          }), qk && (0, sk.jsx)("div", {
            className: "FortsRoundEndSub",
            children: qk
          }), (0, sk.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, sk.jsx)(km, {
              className: "FortsRoundEndCrest Ice"
            }), (0, sk.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, sk.jsx)("i", {
                style: {
                  width: dk / Zk * 100 + "%"
                }
              }), (0, sk.jsx)("b", {
                style: {
                  left: dk / Zk * 100 + "%"
                }
              })]
            }), (0, sk.jsx)(mm, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, sk.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Gk("snowballFortsHud:youStats", {
              freezes: ek,
              thaws: Uk
            })
          }), jk.length > 0 && (0, sk.jsx)("div", {
            className: "FortsAwards",
            children: jk.map((kk => {
              let [mk, Qk, hk, ck] = kk;
              return (0, sk.jsxs)("div", {
                className: nk()("FortsAward", `Team-${ck}`),
                children: [(0, sk.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Gk(cm[mk].title)
                }), (0, sk.jsx)("div", {
                  className: nk()("FortsAwardName", {
                    Long: Qk.length > 14
                  }),
                  children: Qk
                }), (0, sk.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Gk(cm[mk].count, {
                    count: hk
                  })
                })]
              }, mk)
            }))
          }), (0, sk.jsxs)("div", {
            className: "FortsNextRound",
            children: [Gk("snowballFortsHud:toLobby", {
              seconds: hk
            }), Mk && (0, sk.jsx)("b", {
              children: Gk("snowballFortsHud:nextMap", {
                map: Mk
              })
            })]
          })]
        }, Qk.key)
      }));
    var Hm = Gk(19),
      Jm = Gk(1830);
    const dm = {
      gift: {
        Icon: Gm,
        fill: "Gold"
      },
      crate: {
        Icon: function(kk) {
          let {
            className: mk
          } = kk;
          return (0, sk.jsxs)("svg", {
            className: mk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sk.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, sk.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, sk.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, sk.jsx)("rect", {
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
        Icon: function(kk) {
          let {
            className: mk
          } = kk;
          return (0, sk.jsxs)("svg", {
            className: mk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sk.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, sk.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, sk.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, sk.jsx)("path", {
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
        Icon: function(kk) {
          let {
            className: mk
          } = kk;
          return (0, sk.jsxs)("svg", {
            className: mk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sk.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, sk.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, sk.jsx)("path", {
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
        Icon: function(kk) {
          let {
            className: mk
          } = kk;
          return (0, sk.jsxs)("svg", {
            className: mk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sk.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, sk.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, sk.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, sk.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, sk.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, sk.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, sk.jsx)("circle", {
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
        Icon: function(kk) {
          let {
            className: mk
          } = kk;
          return (0, sk.jsxs)("svg", {
            className: mk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sk.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, sk.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, sk.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, sk.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, sk.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, sk.jsx)("circle", {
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
        Icon: function(kk) {
          let {
            className: mk
          } = kk;
          return (0, sk.jsxs)("svg", {
            className: mk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sk.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, sk.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: km,
        fill: "Ice"
      },
      snowman: {
        Icon: mm,
        fill: "Ice"
      },
      star: {
        Icon: Qm,
        fill: "Pine"
      },
      wall: {
        Icon: function(kk) {
          let {
            className: mk
          } = kk;
          return (0, sk.jsxs)("svg", {
            className: mk,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sk.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, sk.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Zm(kk) {
      let {
        icon: mk,
        className: Gk
      } = kk;
      if (!mk || !(mk in dm)) return null;
      const {
        Icon: Qk,
        fill: hk
      } = dm[mk];
      return (0, sk.jsx)("div", {
        className: `FortsBadge Fill-${hk}${Gk?` ${Gk}`:""}`,
        children: (0, sk.jsx)(Qk, {})
      })
    }
    const jm = "snowballFortsIntroShown";

    function Mm(kk) {
      var mk;
      const Gk = (0, gk.k)(Ok, kk.intro),
        [Qk, hk] = (0, Jk.useState)(null);
      (0, Jk.useEffect)((() => {
        var kk;
        const mk = performance.now();
        if (Gk.until <= mk) return;
        const Qk = null !== (kk = Ck.j.getItem(jm)) && void 0 !== kk ? kk : 0;
        Ck.j.setItem(jm, Qk + 1);
        const ck = Qk < 3;
        hk({
          view: Gk,
          card: ck,
          until: ck ? mk + 11e3 : Gk.until,
          closableAt: mk + 1e3
        })
      }), [Gk]);
      return {
        shown: function(kk) {
          const [, mk] = (0, Jk.useState)(0);
          return (0, Jk.useEffect)((() => {
            const Gk = kk - performance.now();
            if (Gk <= 0) return;
            const Qk = window.setTimeout((() => {
              mk((kk => kk + 1))
            }), Gk);
            return () => {
              window.clearTimeout(Qk)
            }
          }), [kk]), kk > performance.now()
        }(null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.until) && void 0 !== mk ? mk : 0) ? Qk : null,
        close: (0, Jk.useCallback)((() => {
          hk(null)
        }), [])
      }
    }

    function nm(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xk.F)();
      return (0, sk.jsxs)(sk.Fragment, {
        children: [mk.map, mk.isNew && (0, sk.jsx)("span", {
          className: "FortsNewMap",
          children: Gk("clientGameLobby:new")
        }), mk.modifier && `${mk.map?" \xb7 ":""}${Gk(zk[mk.modifier].name)}`]
      })
    }

    function em(kk) {
      var mk, Gk;
      let {
        shown: Qk,
        team: hk,
        close: ck
      } = kk;
      const {
        t: xk
      } = (0, Xk.F)(), {
        isTouchScreen: Hk
      } = (0, Hm.o)(["isTouchScreen"]), dk = (0, Jm.s)(), [Zk, jk] = (0, Jk.useState)(null), {
        top: Mk
      } = (0, Uk.O)(Zk), ek = null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.card) && void 0 !== mk && mk;
      (0, lk.e)("FortsStateIntro", ek);
      const gk = null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.closableAt) && void 0 !== Gk ? Gk : 0;
      if ((0, Jk.useEffect)((() => {
          if (!ek) return;
          const kk = () => {
            performance.now() >= gk && ck()
          };
          return window.addEventListener("pointerdown", kk, !0), () => {
            window.removeEventListener("pointerdown", kk, !0)
          }
        }), [ek, gk, ck]), !ek || !Qk) return null;
      const pk = Boolean(Qk.view.map || Qk.view.modifier);
      return (0, sk.jsxs)("div", {
        ref: jk,
        className: nk()("FortsIntro", `Team-${hk}`),
        style: null === Mk ? void 0 : {
          top: `max(${Mk}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [pk && (0, sk.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, sk.jsx)(nm, {
            view: Qk.view
          })
        }), (0, sk.jsx)("div", {
          className: "FortsIntroLead",
          children: xk("snowballFortsHud:youreOn")
        }), (0, sk.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === hk ? (0, sk.jsx)(km, {
            className: "FortsIntroCrest"
          }) : (0, sk.jsx)(mm, {
            className: "FortsIntroCrest"
          }), xk(Wk[hk])]
        }), (0, sk.jsx)("div", {
          className: "FortsIntroGoal",
          children: xk("snowballFortsHud:introGoal")
        }), (0, sk.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, sk.jsx)(Um, {
            icon: "snowflake",
            text: xk("snowballFortsHud:stepThrow")
          }), (0, sk.jsx)(Um, {
            icon: "wall",
            text: xk("snowballFortsHud:stepBuild")
          }), (0, sk.jsx)(Um, {
            icon: "snowman",
            text: xk("snowballFortsHud:stepThaw")
          })]
        }), !dk && (0, sk.jsx)("div", {
          className: "FortsIntroClose",
          children: xk(Hk ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, Qk.view.key)
    }

    function Xm(kk) {
      let {
        shown: mk,
        team: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xk.F)();
      if (!mk || mk.card) return null;
      const hk = Boolean(mk.view.map || mk.view.modifier);
      return (0, sk.jsxs)("div", {
        className: nk()("FortsTeamChip", `Team-${Gk}`),
        children: ["Ice" === Gk ? (0, sk.jsx)(km, {
          className: "FortsTeamChipCrest"
        }) : (0, sk.jsx)(mm, {
          className: "FortsTeamChipCrest"
        }), (0, sk.jsx)("b", {
          children: Qk(Wk[Gk])
        }), hk && (0, sk.jsx)("span", {
          children: (0, sk.jsx)(nm, {
            view: mk.view
          })
        })]
      }, mk.view.key)
    }

    function Um(kk) {
      let {
        icon: mk,
        text: Gk
      } = kk;
      return (0, sk.jsxs)("div", {
        className: "FortsStep",
        children: [(0, sk.jsx)(Zm, {
          icon: mk,
          className: "FortsStepBadge"
        }), (0, sk.jsx)("span", {
          children: Gk
        })]
      })
    }
    var gm = Gk(65419),
      lm = Gk(65425);

    function pm(kk) {
      let {
        store: mk,
        roundOver: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xk.F)(), {
        wire: hk,
        startsAt: ck
      } = (0, gk.k)(Yk, mk.board), [xk, Hk, , Jk, , dk] = hk, Zk = Jk > 0;
      return !xk || Gk && !Zk ? null : (0, sk.jsx)(gm.e, {
        status: (0, sk.jsx)(lm.f, {
          waiting: Zk,
          waitingFor: Jk,
          startsAt: ck,
          lead: (0, sk.jsxs)(sk.Fragment, {
            children: [xk, Hk && (0, sk.jsx)("span", {
              className: "FortsNewMap",
              children: Qk("clientGameLobby:new")
            })]
          }),
          children: dk ? (0, sk.jsx)(Cm, {
            prize: dk
          }) : void 0
        }),
        cards: null
      })
    }

    function qm(kk) {
      let {
        store: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xk.F)(), Qk = (0, gk.k)(Yk, mk.board).wire[4];
      return 0 === Qk.length ? null : (0, sk.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, sk.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, sk.jsx)(Qm, {
            className: "FortsStarBoardIcon"
          }), Gk("snowballFortsHud:starBoard")]
        }), Qk.map(((kk, mk) => {
          let [Gk, Qk] = kk;
          return (0, sk.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, sk.jsx)("b", {
              children: mk + 1
            }), (0, sk.jsx)("span", {
              children: Gk
            }), (0, sk.jsxs)("em", {
              children: ["\u2b50 ", Qk]
            })]
          }, Gk)
        })), (0, sk.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Gk("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function Cm(kk) {
      let {
        prize: [mk, Gk]
      } = kk;
      const {
        t: Qk
      } = (0, Xk.F)();
      return mk >= Gk ? (0, sk.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, sk.jsx)(Gm, {
          className: "FortsPrizeIcon"
        }), Qk("snowballFortsHud:prizeEarned")]
      }) : (0, sk.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, sk.jsx)(Gm, {
          className: "FortsPrizeIcon"
        }), (0, sk.jsx)("span", {
          children: Qk("snowballFortsHud:prizeGoal", {
            target: Gk
          })
        }), (0, sk.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, sk.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, sk.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: mk / Gk * 100 + "%"
              }
            })
          }), (0, sk.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [mk, "/", Gk]
          })]
        })]
      })
    }
    const om = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Rm(kk) {
      let {
        store: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xk.F)(), Qk = (0, gk.k)(Ek, mk.item), hk = (0, pk.d)(Qk.endsAt);
      if (!Qk.item || hk <= 0) return null;
      const ck = Hk[Qk.item];
      return (0, sk.jsxs)("div", {
        className: nk()("FortsItemChip", `Item-${Qk.item}`),
        children: [(0, sk.jsx)(Zm, {
          icon: Qk.item,
          className: "FortsItemBadge"
        }), (0, sk.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, sk.jsxs)("div", {
            className: "FortsItemName",
            children: [Gk(Vk[Qk.item]), ck > 0 && (0, sk.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: ck
              }, ((kk, mk) => (0, sk.jsx)("i", {
                className: nk()({
                  Spent: mk >= Qk.charges
                })
              }, mk)))
            })]
          }), (0, sk.jsx)("div", {
            className: "FortsItemHint",
            children: Gk(om[Qk.item])
          }), (0, sk.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, sk.jsx)("i", {
              style: {
                animationDuration: `${Qk.ms}ms`,
                animationDelay: `${Math.round(1e3*hk-Qk.ms)}ms`
              }
            })
          })]
        })]
      }, `${Qk.item}${Qk.endsAt}`)
    }
    const Pm = (0, Jk.forwardRef)((function(kk, mk) {
        let {
          item: Gk
        } = kk;
        const {
          t: Qk
        } = (0, Xk.F)(), {
          Icon: hk,
          fill: ck
        } = dm[Gk && Gk in dm ? Gk : "crate"];
        return (0, sk.jsxs)("div", {
          ref: mk,
          className: "FortsMarker Kind-crate",
          children: [(0, sk.jsx)("div", {
            className: `FortsCrateBadge Fill-${ck}`,
            children: (0, sk.jsx)(hk, {
              className: "FortsMarkerIcon"
            })
          }), (0, sk.jsx)("span", {
            children: Qk(Gk && Gk in Vk ? Vk[Gk] : "snowballFortsHud:grab")
          })]
        })
      })),
      Lm = "--fortsTopBarBottom",
      im = 2 * Math.PI * 15;

    function Im(kk) {
      let {
        store: mk,
        reticle: Gk,
        markers: Qk
      } = kk;
      const hk = (0, gk.k)(vk, mk.round),
        ck = (0, gk.k)(Sk, mk.self),
        xk = (0, gk.k)(uk, mk.toasts),
        Hk = (0, gk.k)(Dk, mk.markers),
        Jk = (0, gk.k)(wk, mk.frozenBy),
        dk = "roundEnd" === (0, gk.k)(ak, mk.roundEnd).wire[0],
        Zk = "round" === hk.wire[0] ? hk.wire[1] : null,
        jk = Mm(mk);
      return (0, sk.jsxs)(sk.Fragment, {
        children: [(0, sk.jsx)(wm, {
          wire: Hk,
          markers: Qk
        }), (0, sk.jsx)(am, {
          self: ck,
          frozenByName: Jk[0],
          markers: Qk
        }), (0, sk.jsx)(Dm, {
          reticle: Gk
        }), Zk && (0, sk.jsx)(em, {
          shown: jk.shown,
          team: Zk,
          close: jk.close
        }), (0, sk.jsx)(xm, {
          store: mk
        }), (0, sk.jsx)(Em, {
          toast: xk.big,
          className: "FortsBig"
        }), !dk && (0, sk.jsx)(Tm, {
          round: hk,
          markers: Qk,
          intro: jk.shown
        }), !Zk && (0, sk.jsx)(pm, {
          store: mk,
          roundOver: dk
        }), !Zk && !dk && (0, sk.jsx)(qm, {
          store: mk
        }), (0, sk.jsxs)(ek.g, {
          children: [(0, sk.jsx)(Rm, {
            store: mk
          }), (0, sk.jsx)(Em, {
            toast: xk.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Tm = (0, Jk.memo)((function(kk) {
      let {
        round: mk,
        markers: Gk,
        intro: Qk
      } = kk;
      const {
        t: hk
      } = (0, Xk.F)(), [ck, xk] = (0, Jk.useState)(null), {
        top: Hk
      } = (0, Uk.O)(ck), dk = "round" === mk.wire[0] ? mk.wire[5] : null;
      if ((0, Jk.useLayoutEffect)((() => {
          if (!ck) return;
          const kk = ck.querySelector(".FortsClock"),
            mk = () => {
              var mk, Qk;
              const hk = (null !== kk && void 0 !== kk ? kk : ck).getBoundingClientRect().bottom;
              Gk.setTopBarBottom(hk), Gk.refreshRootFont();
              const xk = null !== (mk = null === (Qk = ck.offsetParent) || void 0 === Qk ? void 0 : Qk.getBoundingClientRect().top) && void 0 !== mk ? mk : 0;
              document.documentElement.style.setProperty(Lm, `${Math.ceil(hk-xk)}px`)
            };
          mk();
          const Qk = new ResizeObserver(mk);
          return Qk.observe(ck), null === kk || void 0 === kk || kk.addEventListener("transitionend", mk), kk && Qk.observe(kk), () => {
            Qk.disconnect(), null === kk || void 0 === kk || kk.removeEventListener("transitionend", mk), Gk.setTopBarBottom(0), document.documentElement.style.removeProperty(Lm)
          }
        }), [ck, Hk, dk, Gk]), "round" !== mk.wire[0]) return null;
      const [, Zk, jk, Mk, , ek] = mk.wire, gk = jk / Mk * 100;
      return (0, sk.jsxs)("div", {
        ref: xk,
        className: nk()("FortsTopBar", `You-${Zk}`, `Phase-${ek}`),
        style: null === Hk ? void 0 : {
          top: Hk
        },
        children: [(0, sk.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, sk.jsx)(km, {
            className: "FortsCrestIcon"
          }), (0, sk.jsx)("span", {
            children: hk("snowballFortsHud:ice")
          }), "Ice" === Zk && (0, sk.jsx)("em", {
            children: hk("snowballFortsHud:you")
          })]
        }), (0, sk.jsx)(Sm, {
          team: "Ice",
          rows: jk,
          leading: 2 * jk > Mk,
          move: mk.move
        }), (0, sk.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, sk.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${gk}%`
            }
          }), (0, sk.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${gk}%`
            }
          }, jk)]
        }), (0, sk.jsx)(Sm, {
          team: "Snow",
          rows: Mk - jk,
          leading: 2 * jk < Mk,
          move: mk.move
        }), (0, sk.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, sk.jsx)(mm, {
            className: "FortsCrestIcon"
          }), (0, sk.jsx)("span", {
            children: hk("snowballFortsHud:snow")
          }), "Snow" === Zk && (0, sk.jsx)("em", {
            children: hk("snowballFortsHud:you")
          })]
        }), (0, sk.jsx)(um, {
          round: mk
        }), (0, sk.jsx)(Xm, {
          shown: Qk,
          team: Zk
        })]
      })
    }));

    function Sm(kk) {
      var mk, Gk;
      let {
        team: Qk,
        rows: hk,
        leading: ck,
        move: xk
      } = kk;
      const Hk = (null === xk || void 0 === xk ? void 0 : xk.gainer) === Qk ? xk : null,
        [dk, Zk] = (0, Jk.useState)(null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.key) && void 0 !== mk ? mk : 0),
        jk = null !== Hk && Hk.key !== dk;
      return (0, sk.jsxs)("div", {
        className: nk()("FortsRowsHeld", Qk, {
          Leading: ck
        }),
        children: [(0, sk.jsx)("b", {
          className: nk()({
            Gained: jk
          }),
          children: hk
        }, `rows${null!==(Gk=null===Hk||void 0===Hk?void 0:Hk.key)&&void 0!==Gk?Gk:0}`), jk && (0, sk.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            Zk(Hk.key)
          },
          children: ["+", Hk.rows]
        }, `gain${Hk.key}`)]
      })
    }

    function um(kk) {
      let {
        round: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xk.F)(), Qk = Math.max(0, Math.ceil((0, pk.d)(mk.endsAt)));
      if ("round" !== mk.wire[0]) return null;
      const hk = mk.wire[5],
        ck = "starting" === hk ? Math.ceil(mk.wire[4] / 1e3) : Qk,
        xk = "starting" !== hk && Qk <= 10;
      return (0, sk.jsxs)("div", {
        className: nk()("FortsClock", {
          Urgent: xk
        }),
        children: ["blizzard" === hk && (0, sk.jsx)("span", {
          className: "FortsClockTag",
          children: Gk("snowballFortsHud:blizzard")
        }), "suddenDeath" === hk && (0, sk.jsx)("span", {
          className: "FortsClockTag",
          children: Gk("snowballFortsHud:suddenDeath")
        }), (0, sk.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(ck / 60), ":", String(ck % 60).padStart(2, "0")]
        }, xk ? ck : "time")]
      })
    }
    const Dm = (0, Jk.memo)((function(kk) {
      let {
        reticle: mk
      } = kk;
      return (0, sk.jsxs)("div", {
        className: "FortsReticle",
        ref: mk.bindElement,
        children: [(0, sk.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, sk.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, sk.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: im
            }
          }), (0, sk.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, sk.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, sk.jsx)(km, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function am(kk) {
      let {
        self: mk,
        frozenByName: Gk,
        markers: Qk
      } = kk;
      const {
        t: hk
      } = (0, Xk.F)(), ck = (0, pk.d)(mk.frozenEndsAt), xk = 0 !== mk.frozenEndsAt && ck > 0, Hk = (0, pk.d)(mk.protectedEndsAt) > 0 && 0 !== mk.protectedEndsAt;
      return (0, lk.e)("FortsStateFrozen", xk), xk ? (0, sk.jsxs)("div", {
        className: nk()("FortsFrozen", {
          Thawing: mk.thawing
        }),
        children: [(0, sk.jsx)("div", {
          className: "FortsFrost"
        }), (0, sk.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, sk.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, sk.jsx)(km, {
              className: "FortsFrozenIcon"
            }), hk("snowballFortsHud:frozen")]
          }), Gk && (0, sk.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, sk.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Qk.bindArrow,
              children: "\u25b2"
            }), hk("snowballFortsHud:frozenBy", {
              name: rk(Gk)
            })]
          }), (0, sk.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, sk.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, sk.jsx)("i", {
                style: {
                  animationDuration: `${mk.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*ck-mk.frozenMs)}ms`
                }
              }, mk.frozenEndsAt)
            }), (0, sk.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(ck)
            })]
          }), (0, sk.jsx)("div", {
            className: "FortsFrozenHint",
            children: mk.thawing ? hk("snowballFortsHud:thawing") : hk("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Hk ? (0, sk.jsx)("div", {
        className: "FortsSafe",
        children: hk("snowballFortsHud:safe")
      }) : null
    }
    const wm = (0, Jk.memo)((function(kk) {
      let {
        wire: mk,
        markers: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xk.F)();
      return (0, sk.jsxs)("div", {
        ref: Gk.bindRoot,
        className: "FortsMarkers",
        children: [(0, sk.jsxs)("div", {
          ref: Gk.bindThawBar,
          className: "FortsThawBar",
          children: [(0, sk.jsx)("span", {
            children: Qk("snowballFortsHud:thawingFriend")
          }), (0, sk.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, sk.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, sk.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, sk.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: mk.map(((kk, mk) => {
            let [Qk] = kk;
            return "frozenFriend" === Qk ? (0, sk.jsxs)("g", {
              ref: Gk.bindRing(mk),
              children: [(0, sk.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, sk.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${Qk}${mk}`) : null
          }))
        }), mk.map(((kk, mk) => {
          let [hk, , , , , , ck] = kk;
          return "crate" === hk ? (0, sk.jsx)(Pm, {
            ref: Gk.bindMarker(mk),
            item: null !== ck && void 0 !== ck ? ck : ""
          }, `${hk}${mk}`) : "present" === hk ? (0, sk.jsxs)("div", {
            ref: Gk.bindMarker(mk),
            className: "FortsMarker Kind-present",
            children: [(0, sk.jsx)(Gm, {
              className: "FortsMarkerIcon"
            }), (0, sk.jsx)("span", {
              children: Qk("snowballFortsHud:grab")
            })]
          }, `${hk}${mk}`) : (0, sk.jsxs)("div", {
            ref: Gk.bindMarker(mk),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, sk.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, sk.jsx)(km, {
                className: "FortsMarkerIcon"
              }), (0, sk.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, sk.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, sk.jsx)("span", {
              className: "FortsThawOut",
              children: Qk("snowballFortsHud:thaw")
            }), (0, sk.jsx)("span", {
              className: "FortsThawBlocked",
              children: Qk("snowballFortsHud:thawBlocked")
            }), (0, sk.jsxs)("span", {
              className: "FortsThawIn",
              children: [Qk("snowballFortsHud:thawStay"), " ", (0, sk.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${hk}${mk}`)
        }))]
      })
    }));

    function Em(kk) {
      let {
        toast: mk,
        className: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xk.F)(), hk = function(kk) {
        const [, mk] = (0, Jk.useState)(0);
        (0, Jk.useEffect)((() => {
          if (!kk) return;
          const Gk = [kk.until, kk.until + Pk].map((kk => window.setTimeout((() => {
            mk((kk => kk + 1))
          }), Math.max(0, kk - performance.now()))));
          return () => {
            for (const kk of Gk) window.clearTimeout(kk)
          }
        }), [kk]);
        const Gk = performance.now();
        if (!kk || Gk >= kk.until + Pk) return "hidden";
        return Gk >= kk.until ? "leaving" : "shown"
      }(mk);
      if ("hidden" === hk || !mk) return null;
      const [, ck, xk, , Hk] = mk.wire, {
        title: dk,
        detail: Zk
      } = function(kk, mk) {
        switch (mk[0]) {
          case "countdown":
            return {
              title: String(mk[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: kk(Ak[mk[1]].title), detail: kk("snowballFortsHud:toastMomentSoon", {
                seconds: mk[2]
              })
            };
          case "moment":
            return {
              title: kk(Ak[mk[1]].title), detail: kk(Ak[mk[1]].detail)
            };
          case "modifier": {
            const Gk = zk[mk[1]];
            return {
              title: kk("snowballFortsHud:toastModifier", {
                name: kk(Gk.name)
              }),
              detail: kk(Gk.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: kk("streakLost" === mk[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: kk("snowballFortsHud:toastStreakEnded", {
                by: rk(mk[1]),
                name: rk(mk[2]),
                rows: mk[3]
              })
            };
          case "streakYou":
            return {
              title: kk("snowballFortsHud:toastStreakYou", {
                count: mk[1]
              }), detail: kk("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: mk[1] ? kk("snowballFortsHud:toastCrateFor", {
                team: kk(Wk[mk[1]])
              }) : kk("snowballFortsHud:toastCrateDrop"), detail: kk(mk[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: kk("snowballFortsHud:toastAlreadyHaveItem", {
                item: kk(Vk[mk[1]])
              }), detail: kk("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: kk(Fk[mk[0]], {
                item: kk(Vk[mk[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: kk("snowballFortsHud:toastEnemyHasItem", {
                name: rk(mk[1]),
                item: kk(Vk[mk[2]])
              }), detail: kk("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === mk[1] ? kk("snowballFortsHud:toastMistletoeThawedOne") : kk("snowballFortsHud:toastMistletoeThawedMany", {
                count: mk[1]
              }), detail: kk("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return mk[2] ? {
              title: kk("snowballFortsHud:toastPresentForYou"),
              detail: kk("snowballFortsHud:toastPresentGrab", {
                rows: mk[3]
              })
            } : {
              title: kk("snowballFortsHud:toastPresentFor", {
                team: kk(Wk[mk[1]])
              }),
              detail: kk("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: kk("snowballFortsHud:toastGotPresent"), detail: kk("snowballFortsHud:toastPresentMoves", {
                rows: mk[1]
              })
            };
          case "almostThere":
            return {
              title: kk("snowballFortsHud:toastAlmostThere"), detail: kk("snowballFortsHud:toastPushInto", {
                team: kk(Wk[mk[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Gk, Qk] = fk[mk[0]];
            return {
              title: kk(Gk, {
                name: rk(mk[1])
              }),
              detail: kk(Qk)
            }
          }
          default: {
            const [Gk, Qk] = yk[mk[0]];
            return {
              title: kk(Gk),
              detail: Qk ? kk(Qk) : ""
            }
          }
        }
      }(Qk, ck), jk = (0, sk.jsxs)("div", {
        className: nk()(Gk, `Tone-${xk}`, {
          Leaving: "leaving" === hk,
          HasIcon: !!Hk
        }),
        children: [(0, sk.jsx)(Zm, {
          icon: Hk,
          className: `${Gk}Badge`
        }), (0, sk.jsxs)("div", {
          className: `${Gk}Text`,
          children: [(0, sk.jsx)("div", {
            className: `${Gk}Title`,
            children: dk
          }), Zk && (0, sk.jsx)("div", {
            className: `${Gk}Detail`,
            children: Zk
          })]
        })]
      }, mk.key);
      return "FortsPlate" === Gk ? (0, sk.jsx)("div", {
        className: nk()("FortsPlateWrap", {
          Leaving: "leaving" === hk
        }),
        children: jk
      }, mk.key) : jk
    }
    var Ym = Gk(65519),
      Om = Gk(65756);
    const Km = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class bm {
      constructor(kk, mk, Gk) {
        this.api = kk, this.localPlayerId = mk, this.store = Gk, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = tm(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = kk => {
          this.bar = kk ? {
            root: kk,
            fill: kk.querySelector(".FortsThawBarFill"),
            seconds: kk.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = kk => {
          this.root = kk, this.shownSelfFrozen = !1
        }, this.bindArrow = kk => {
          this.arrow = kk, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.Aq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = tm()
        }, window.addEventListener("resize", this.Aq)
      }
      bindMarker(kk) {
        let mk = this.refs.get(kk);
        return mk || (mk = mk => {
          this.shownFlags.delete(kk), this.shownEdgeDeg.delete(kk), mk ? this.markers.set(kk, {
            marker: mk,
            meter: mk.querySelector(".FortsThawMeterFill"),
            seconds: mk.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(kk)
        }, this.refs.set(kk, mk)), mk
      }
      bindRing(kk) {
        let mk = this.ringRefs.get(kk);
        return mk || (mk = mk => {
          mk ? this.rings.set(kk, {
            group: mk,
            paths: [...mk.querySelectorAll("path")]
          }) : this.rings.delete(kk)
        }, this.ringRefs.set(kk, mk)), mk
      }
      setTopBarBottom(kk) {
        this.topBarBottom = kk
      }
      refreshRootFont() {
        this.rootFontPx = tm()
      }
      frame(kk) {
        const mk = (50 - kk.screenBandPct.y) / 100 * this.viewport.height,
          Gk = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + mk
          },
          Qk = this.api.checkValid(this.localPlayerId) ? this.api.zC(this.localPlayerId) : null,
          hk = performance.now(),
          xk = this.store.self.frozenEndsAt > hk;
        this.root && xk !== this.shownSelfFrozen && (this.shownSelfFrozen = xk, this.root.classList.toggle("SelfFrozen", xk)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((kk => {
          let [mk] = kk;
          return "frozenFriend" === mk
        })).length));
        let Hk = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Jk = (this.touch ? 3 : 2.5) * this.rootFontPx,
          dk = this.store.markers.map(((kk, mk) => mk)).sort(((kk, mk) => {
            var Gk, Qk;
            return (null !== (Gk = Km[this.store.markers[kk][0]]) && void 0 !== Gk ? Gk : 9) - (null !== (Qk = Km[this.store.markers[mk][0]]) && void 0 !== Qk ? Qk : 9)
          }));
        for (const Zk of dk) {
          const [mk, dk, jk, Mk, nk, ek] = this.store.markers[Zk], Xk = this.markers.get(Zk);
          if (!Xk) continue;
          this.target[0] = dk, this.target[1] = jk + 3.3, this.target[2] = Mk;
          const Uk = kk.projectWorldPosToViewport(this.target),
            gk = null !== Uk && void 0 !== Uk ? Uk : kk.projectWorldPosToScreenPos(this.target),
            lk = (0, Om.e)({
              x: gk.x,
              y: gk.y,
              text: Uk
            }, Gk, this.viewport),
            pk = !Uk || lk.x !== gk.x || lk.y !== gk.y;
          if (pk && this.touch && lk.y > 55 && (lk.x = Math.min(lk.x, 78)), pk) {
            this.spreadOnEdge(lk);
            const kk = Math.round(180 * Math.atan2((lk.y - 50) / 100 * this.viewport.height, (lk.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Zk) !== kk && (this.shownEdgeDeg.set(Zk, kk), Xk.marker.style.setProperty("--edgeDeg", 5 * kk + "deg"))
          }
          pk || this.spreadOnScreen(lk);
          const qk = !pk && Math.hypot((lk.x - 50) / 100 * this.viewport.width, (lk.y - 50) / 100 * this.viewport.height) < Jk;
          if (this.showFlags(Zk, Xk.marker, pk, qk), (0, Ym.d)(Xk.marker, Math.round(100 * lk.x) / 100, Math.round(100 * lk.y) / 100), "frozenFriend" === mk) {
            const mk = Qk && !xk ? Math.hypot(Qk[0] - dk, Qk[2] - Mk) : 1 / 0,
              Gk = this.runThaw(Zk, Xk, mk <= ck, nk, ek, hk);
            mk <= ck && (Hk = Math.max(Hk, Gk)), this.drawRing(Zk, kk, dk, jk, Mk, mk)
          }
        }
        this.showBar(Hk), this.turnArrow(kk.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.Aq), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(kk, mk, Gk, Qk, hk, ck) {
        let Hk = this.thaw.get(kk);
        Hk || (Hk = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(kk, Hk)), Gk && !Hk.inRange && (Hk.enteredAt = ck);
        let Jk = 0;
        var dk;
        (hk && (Jk = Qk + (ck - this.store.markersAt) / xk * 100), Gk && (Jk = Math.max(Jk, (ck - Hk.enteredAt) / xk * 100)), Jk = Gk || hk ? Math.min(100, Math.max(Jk, Hk.shownPct)) : 0, Gk !== Hk.inRange && (Hk.inRange = Gk, mk.marker.classList.toggle("InRange", Gk)), Math.round(Jk) !== Math.round(Hk.shownPct)) && (null === (dk = mk.meter) || void 0 === dk || dk.style.setProperty("stroke-dashoffset", String(100 - Math.round(Jk))));
        Hk.shownPct = Jk;
        const Zk = Bm(Jk);
        return mk.seconds && Zk !== Hk.seconds && (Hk.seconds = Zk, mk.seconds.textContent = Zk), Jk
      }
      showFlags(kk, mk, Gk, Qk) {
        const hk = (Gk ? 1 : 0) | (Qk ? 2 : 0);
        this.shownFlags.get(kk) === hk && this.shownMarkerEls.get(kk) === mk || (this.shownFlags.set(kk, hk), this.shownMarkerEls.set(kk, mk), mk.classList.toggle("AtEdge", Gk), mk.classList.toggle("NearCentre", Qk))
      }
      spreadOnScreen(kk) {
        const {
          width: mk,
          height: Gk
        } = this.viewport;
        for (let Qk = 0; Qk < 4; Qk++) {
          const Qk = this.screenPlaced.find((Qk => Math.hypot((Qk.x - kk.x) / 100 * mk, (Qk.y - kk.y) / 100 * Gk) < 52));
          if (!Qk) break;
          const hk = kk.x >= Qk.x ? 1 : -1;
          kk.x = Math.max(2, Math.min(98, Qk.x + hk * (60 / mk) * 100))
        }
        this.screenPlaced.push({
          x: kk.x,
          y: kk.y
        })
      }
      spreadOnEdge(kk) {
        const {
          width: mk,
          height: Gk
        } = this.viewport, Qk = Math.abs(kk.x - 50) / 100 >= Math.abs(kk.y - 50) / 100 - .001 && (kk.x < 10 || kk.x > 90);
        for (let hk = 0; hk < 6; hk++) {
          if (!this.edgePlaced.some((Qk => Math.hypot((Qk.x - kk.x) / 100 * mk, (Qk.y - kk.y) / 100 * Gk) < 48))) break;
          Qk ? kk.y = Math.min(90, kk.y + 48 / Gk * 100) : kk.x = Math.min(90, kk.x + 48 / mk * 100)
        }
        this.edgePlaced.push({
          x: kk.x,
          y: kk.y
        })
      }
      showBar(kk) {
        var mk;
        if (!this.bar) return;
        const Gk = Math.round(kk);
        if (Gk === this.barShownPct) return;
        const Qk = Gk >= 0;
        if (Qk !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Qk), this.barShownPct = Gk, Gk < 0) return;
        null === (mk = this.bar.fill) || void 0 === mk || mk.style.setProperty("transform", `scaleX(${Gk/100})`);
        const hk = Bm(kk);
        this.bar.seconds && hk !== this.barSeconds && (this.barSeconds = hk, this.bar.seconds.textContent = hk)
      }
      keepThawFor(kk) {
        kk !== this.shownCount && (this.shownCount = kk, this.thaw.clear())
      }
      drawRing(kk, mk, Gk, Qk, hk, xk) {
        var Hk;
        const Jk = this.rings.get(kk);
        if (!Jk) return;
        const dk = xk <= ck;
        Jk.group.classList.contains("InRange") !== dk && Jk.group.classList.toggle("InRange", dk);
        let Zk = "";
        if (xk <= 24) {
          let kk = !1;
          for (let xk = 0; xk <= 40; xk++) {
            const Hk = xk / 40 * Math.PI * 2;
            this.target[0] = Gk + Math.cos(Hk) * ck, this.target[1] = Qk + .06, this.target[2] = hk + Math.sin(Hk) * ck;
            const Jk = mk.projectWorldPosToViewport(this.target);
            Jk ? (Zk += `${kk?"L":"M"}${Jk.x.toFixed(2)} ${Jk.y.toFixed(2)}`, kk = !0) : kk = !1
          }
        }
        if ((null === (Hk = Jk.paths[0]) || void 0 === Hk ? void 0 : Hk.getAttribute("d")) !== Zk)
          for (const ck of Jk.paths) ck.setAttribute("d", Zk)
      }
      turnArrow(kk) {
        const [mk, Gk, Qk] = this.store.frozenBy;
        if (!this.arrow || !mk || !this.api.checkValid(this.localPlayerId)) return;
        const hk = this.api.zC(this.localPlayerId),
          ck = Math.round(180 * (Math.atan2(Gk - hk[0], Qk - hk[2]) - kk) / Math.PI);
        ck !== this.shownArrowDeg && (this.shownArrowDeg = ck, this.arrow.style.transform = `rotate(${ck}deg)`)
      }
    }
    const tm = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Bm = kk => `${Math.max(0,(100-kk)/100*1.5).toFixed(1)}s`;
    Gk(906).f.clientTicksPerSecond;
    var Nm = Gk(39059);
    const Wm = "FortsHudActive";
    class Vm {
      constructor(kk, mk, Gk) {
        this.api = kk, this.localPlayerId = mk, this.store = Gk, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = kk => {
          this.element = kk, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = kk => {
          let {
            duration: mk
          } = kk;
          if (!(mk >= 300) || !this.holdsLauncher()) return;
          const Gk = performance.now();
          this.firedAt = Gk, this.readyAt = Gk + mk, this.fireMs = mk
        }, this.onTouchEnd = kk => {
          const mk = kk.changedTouches[0];
          mk && kk.target instanceof HTMLCanvasElement && (this.tap = {
            x: mk.clientX,
            y: mk.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(Wm), this.barToken = qk.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const kk = this.element;
        if (!kk) return;
        const mk = performance.now(),
          Gk = this.store.self.frozenEndsAt > mk,
          Qk = Math.max(0, this.readyAt - mk),
          hk = Math.round(48 * (1 - Math.min(1, Qk / this.fireMs))) / 48;
        hk !== this.shownFill && (this.shownFill = hk, kk.style.setProperty("--fortsReload", String(hk)));
        const ck = 0 === Qk;
        ck !== this.shownReady && (ck && !1 === this.shownReady && !Gk && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = ck, kk.classList.toggle("Ready", ck)), Gk !== this.shownFrozen && (this.shownFrozen = Gk, kk.classList.toggle("Frozen", Gk));
        const xk = (0, Nm.e)();
        xk !== this.shownTapAim && (this.shownTapAim = xk, kk.classList.toggle("TapAim", xk)), ck || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const Hk = xk && this.tapPlaced && mk < this.tapShownUntil;
        Hk !== this.shownTapVisible && (this.shownTapVisible = Hk, kk.classList.toggle("TapShown", Hk))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const kk = performance.now();
        if (!(this.store.self.frozenEndsAt > kk) && this.holdsLauncher()) {
          if ((0, Nm.e)()) {
            if (kk - this.tap.at > 150) return;
            this.placeAtTap()
          }
          kk >= this.readyAt - 50 || kk - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const kk of this.timers.values()) window.clearTimeout(kk);
        qk.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(Wm), this.element = null
      }
      holdsLauncher() {
        var kk;
        return "Snowball Launcher" === (null === (kk = this.api.zK(this.localPlayerId)) || void 0 === kk ? void 0 : kk.name)
      }
      placeAtTap() {
        const kk = this.element;
        kk && (this.tapPlaced = !0, kk.style.setProperty("--fortsTapX", `${this.tap.x}px`), kk.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(kk, mk) {
        const Gk = this.element;
        Gk && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + mk), Gk.classList.remove(kk), Gk.offsetWidth, Gk.classList.add(kk), window.clearTimeout(this.timers.get(kk)), this.timers.set(kk, window.setTimeout((() => {
          Gk.classList.remove(kk)
        }), mk)))
      }
    }
    class zm {
      constructor(kk) {
        this.api = kk, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(kk, mk) {
        const Gk = document.createElement("div");
        Gk.className = "FortsSplat Froze", Gk.hidden = !0;
        for (let hk = 0; hk < 8; hk++) {
          const kk = document.createElement("i");
          kk.style.rotate = 45 * hk + "deg", Gk.append(kk)
        }
        const Qk = document.createElement("b");
        Qk.textContent = "FROZEN!", Gk.append(Qk), this.root.append(Gk), this.splats.push({
          element: Gk,
          victimId: kk,
          feet: mk,
          until: performance.now() + 800
        })
      }
      frame(kk) {
        if (0 === this.splats.length) return;
        const mk = performance.now();
        this.splats = this.splats.filter((Gk => {
          var Qk;
          if (mk >= Gk.until) return Gk.element.remove(), !1;
          const hk = null !== (Qk = this.api.getPositionView(Gk.victimId)) && void 0 !== Qk ? Qk : Gk.feet;
          this.target[0] = hk[0], this.target[1] = hk[1] + 1.1, this.target[2] = hk[2];
          const ck = kk.projectWorldPosToViewport(this.target);
          return (0, Ym.g)(Gk.element, !ck), ck && (0, Ym.d)(Gk.element, ck.x, ck.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Am = {
      ...jk.h,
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
    const ym = function(kk, mk, Gk, Qk) {
      let {
        localPlayerId: hk
      } = Qk;
      const ck = new Nk;
      let xk = null,
        Hk = null,
        jk = null,
        Mk = null,
        nk = null;
      return {
        onCreate: kk => {
          xk = new Vm(kk, hk, ck), Hk = new bm(kk, hk, ck), jk = new zm(kk), Mk = new Zk.b(kk, Am), nk = (0, dk.S)((0, Jk.createElement)(Im, {
            store: ck,
            reticle: xk,
            markers: Hk
          }))
        },
        onClose: () => {
          var kk, mk, Gk, Qk, hk;
          null === (kk = nk) || void 0 === kk || kk(), null === (mk = xk) || void 0 === mk || mk.dispose(), xk = null, null === (Gk = Hk) || void 0 === Gk || Gk.dispose(), Hk = null, null === (Qk = jk) || void 0 === Qk || Qk.dispose(), jk = null, null === (hk = Mk) || void 0 === hk || hk.dispose(), Mk = null, ck.dispose()
        },
        onAfterRender: (kk, mk) => {
          var Gk, Qk, hk, Jk;
          null === (Gk = xk) || void 0 === Gk || Gk.frame(), null === (Qk = Hk) || void 0 === Qk || Qk.frame(mk), null === (hk = jk) || void 0 === hk || hk.frame(mk), null === (Jk = Mk) || void 0 === Jk || Jk.onAfterRender(mk.cameraPosition, function(kk) {
            const mk = kk.round.wire;
            return "round" !== mk[0] ? 0 : "blizzard" === mk[5] || "suddenDeath" === mk[5] ? 1 : .25
          }(ck))
        },
        onPlayerClick: kk => {
          var mk;
          kk === hk && (null === (mk = xk) || void 0 === mk || mk.clicked())
        },
        onReceivedMessageFromServer: (kk, mk) => {
          switch (kk) {
            case "fortsRound":
              ck.receiveRound(mk);
              break;
            case "fortsSelf":
              ck.receiveSelf(mk);
              break;
            case "fortsToast":
              ck.receiveToast(mk);
              break;
            case "fortsIntro":
              ck.receiveIntro(mk);
              break;
            case "fortsHit": {
              var Gk, Qk;
              const [kk, hk, ck, Hk] = mk;
              null === (Gk = xk) || void 0 === Gk || Gk.hit(), null === (Qk = jk) || void 0 === Qk || Qk.add(kk, [hk, ck, Hk]);
              break
            }
            case "fortsFrozenBy":
              ck.receiveFrozenBy(mk);
              break;
            case "fortsMarkers":
              ck.receiveMarkers(mk);
              break;
            case "fortsBoard":
              ck.receiveBoard(mk);
              break;
            case "fortsItem":
              ck.receiveItem(mk);
              break;
            case "fortsRoundEnd":
              ck.receiveRoundEnd(mk)
          }
        }
      }
    }
  },
  65419: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk
    });
    var Qk = Gk(2629),
      hk = Gk(65400),
      ck = Gk(1322);

    function xk(kk) {
      let {
        status: mk,
        cards: Gk
      } = kk;
      const xk = (0, Qk.l)("localPlayerAlive");
      return (0, hk.m)() ? null : (0, ck.jsxs)(ck.Fragment, {
        children: [mk, xk && Gk]
      })
    }
  },
  65425: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Ck,
      e: () => Pk,
      f: () => pk,
      i: () => Rk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1807),
      Hk = Gk(1500),
      Jk = Gk(13034),
      dk = Gk(1347),
      Zk = Gk(42359),
      jk = Gk(1111),
      Mk = Gk(19),
      nk = Gk(1424),
      ek = Gk(27),
      Xk = Gk(65431),
      Uk = Gk(65441),
      gk = Gk(1322);
    const lk = 10;

    function pk(kk) {
      let {
        waiting: mk,
        waitingFor: Gk,
        startsAt: hk,
        lead: ck,
        children: xk
      } = kk;
      const [Zk, nk] = (0, Qk.useState)(null), [lk, pk] = (0, Qk.useState)(null), {
        isTouchScreen: Ck
      } = (0, Mk.o)(["isTouchScreen"]), Rk = (0, jk.i)(dk.s) && Ck, {
        top: Pk,
        belowToasts: Lk
      } = (0, Jk.O)(Zk, lk, !1, Rk);
      (0, Xk.b)(Rk ? null : Zk, Pk);
      const ik = null === Lk ? Pk : Math.max(null !== Pk && void 0 !== Pk ? Pk : 0, Lk);
      return (0, Qk.useLayoutEffect)((() => {
        ek.l.Ij(Uk.b)
      }), [ik]), (0, gk.jsx)("div", {
        ref: pk,
        className: "LobbyStatusContainer",
        style: null === ik ? void 0 : {
          top: ik
        },
        children: (0, gk.jsxs)("div", {
          ref: nk,
          className: "LobbyStatus",
          children: [(0, gk.jsx)(qk, {
            waiting: mk,
            waitingFor: Gk,
            startsAt: hk,
            lead: ck
          }), void 0 !== xk && (0, gk.jsx)(Hk.c, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: xk
          })]
        })
      })
    }

    function qk(kk) {
      let {
        waiting: mk,
        waitingFor: Gk,
        startsAt: Qk,
        lead: hk
      } = kk;
      const {
        t: xk
      } = (0, nk.F)(), Jk = (0, Zk.g)(mk ? 0 : Qk);
      return (0, gk.jsxs)(Hk.c, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== hk && (0, gk.jsx)("span", {
          className: "LobbyCountdownLead",
          children: hk
        }), mk && (0, gk.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Gk ? xk("clientGameLobby:waiting") : xk(1 === Gk ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Gk
          })
        }), !mk && (0, gk.jsxs)(gk.Fragment, {
          children: [(0, gk.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: xk("clientGameLobby:startingIn")
          }), (0, gk.jsx)("span", {
            className: ck()("LobbyCountdownTime", {
              Soon: Jk < lk
            }),
            children: (0, Zk.c)(Jk)
          })]
        })]
      })
    }

    function Ck(kk) {
      let {
        count: mk,
        cap: Gk,
        mine: Qk,
        style: hk,
        label: xk,
        className: Hk,
        title: Jk
      } = kk;
      const {
        t: dk
      } = (0, nk.F)();
      return (0, gk.jsxs)("span", {
        className: ck()("LobbyPad", Hk, {
          Mine: Qk,
          Full: mk >= Gk
        }),
        style: hk,
        title: Jk,
        children: [xk, (0, gk.jsx)("span", {
          className: "LobbyPadCount",
          children: dk("clientGameLobby:teamCount", {
            count: mk,
            cap: Gk
          })
        })]
      })
    }

    function Rk(kk) {
      let {
        onPad: mk
      } = kk;
      const {
        t: Gk
      } = (0, nk.F)(), {
        isTouchScreen: Qk
      } = (0, Mk.o)(["isTouchScreen"]);
      return (0, gk.jsx)("span", {
        className: "LobbyTeamHint",
        children: Gk(Qk ? "clientGameLobby:teamHintTouch" : mk ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Pk(kk) {
      let {
        count: mk,
        max: Gk
      } = kk;
      const {
        t: Qk
      } = (0, nk.F)();
      return (0, gk.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, gk.jsx)(xk.c, {
          name: "user-group"
        }), Qk("clientGameLobby:players", {
          count: mk,
          max: Gk
        })]
      })
    }
  },
  65441: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      e: () => gk
    });
    var Qk = Gk(68),
      hk = Gk(4408),
      ck = Gk(2770),
      xk = Gk(6400),
      Hk = Gk(1347),
      Jk = Gk(27);
    const dk = "lobbyStatusMoved",
      Zk = 4,
      jk = 1e3,
      Mk = [".LobbyStatus"],
      nk = [...Mk, ".ChatIconWrapper", ".ChatInputWrapper"],
      ek = [...nk, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Xk = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Uk = [...Xk, ".HotBarContainer.Touch .TouchInventoryKey"];

    function gk(kk, mk) {
      const [Gk, gk] = (0, Qk.useState)(null);
      return (0, Qk.useLayoutEffect)((() => {
        if (!kk) return;
        const Gk = () => {
          const Gk = kk.getBoundingClientRect(),
            Qk = kk => [...document.querySelectorAll(kk.join(","))].flatMap((kk => {
              const mk = kk.getBoundingClientRect(),
                Qk = (mk.left + mk.right) / 2,
                hk = (0, ck.c)(kk) && !kk.closest(".HudPreviewStage");
              return mk.width > 0 && mk.height > 0 && Qk > Gk.left && Qk < Gk.right && hk ? [mk] : []
            })),
            hk = mk && matchMedia("(orientation: portrait)").matches,
            xk = mk && ((0, Hk.s)(window.innerWidth, window.innerHeight) || matchMedia(Hk.b).matches);
          let Jk = hk ? nk : Mk;
          xk && (Jk = ek);
          let dk = 0;
          for (const kk of Qk(Jk)) dk = Math.max(dk, kk.bottom);
          let jk = hk && !xk ? window.innerHeight / 2 : window.innerHeight;
          for (const kk of Qk(xk ? Xk : Uk)) jk = Math.min(jk, kk.top);
          const lk = {
            top: dk + Zk,
            bottom: Math.max(dk + Zk, jk - Zk)
          };
          gk((kk => (null === kk || void 0 === kk ? void 0 : kk.top) === lk.top && kk.bottom === lk.bottom ? kk : lk))
        };
        let Qk = 0;
        const lk = () => {
          cancelAnimationFrame(Qk), Qk = requestAnimationFrame(Gk)
        };
        Gk();
        const pk = setInterval(Gk, jk);
        window.addEventListener("resize", lk);
        const qk = [(0, Jk.n)(hk.d, lk), (0, Jk.n)(xk.e, lk), (0, Jk.n)(dk, lk)];
        return () => {
          clearInterval(pk), cancelAnimationFrame(Qk), window.removeEventListener("resize", lk);
          for (const kk of qk) kk()
        }
      }), [kk, mk]), Gk
    }
  },
  65400: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Mk,
      f: () => Uk,
      h: () => Xk,
      l: () => nk,
      m: () => ek,
      o: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(2629),
      Hk = Gk(4191),
      Jk = Gk(1500),
      dk = Gk(1486),
      Zk = Gk(1322);

    function jk() {
      const kk = (0, xk.l)("hiddenPlayerNames");
      return (0, Qk.useCallback)((mk => "" === mk ? "" : (0, dk.f)(mk, kk)), [kk])
    }

    function Mk(kk) {
      var mk;
      let {
        playerId: Gk
      } = kk;
      const Qk = null === (mk = (0, xk.l)("players").byId[Gk]) || void 0 === mk ? void 0 : mk.cosmetics;
      return (0, Zk.jsx)(Hk.c, {
        cosmetics: null !== Qk && void 0 !== Qk ? Qk : {}
      })
    }

    function nk() {
      return (0, xk.j)("players", (kk => kk.localId))
    }

    function ek() {
      return (0, xk.j)("connectedGame", (kk => kk.replay))
    }

    function Xk(kk) {
      let {
        icon: mk,
        value: Gk,
        label: Qk,
        gold: hk = !1,
        surface: xk
      } = kk;
      return (0, Zk.jsxs)(Jk.c, {
        level: 2,
        surface: xk,
        className: "MatchStat",
        children: [(0, Zk.jsxs)("b", {
          className: ck()("FullyFancyText", {
            Gold: hk
          }),
          children: [mk, Gk]
        }), (0, Zk.jsx)("span", {
          className: "SmallTextBold",
          children: Qk
        })]
      })
    }

    function Uk(kk) {
      let {
        children: mk
      } = kk;
      return (0, Zk.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: mk
      })
    }
  },
  65433: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(13034),
      ck = Gk(27),
      xk = Gk(2300);

    function Hk(kk, mk, Gk, Hk) {
      const Jk = (0, Qk.useRef)(Hk);
      Jk.current = Hk, (0, Qk.useLayoutEffect)((() => {
        if (!kk) return;
        const {
          offsetVar: mk,
          gapRem: Qk,
          find: Hk,
          watch: dk
        } = Gk, Zk = kk => {
          const Gk = null === kk ? "" : `${kk}px`;
          document.body.style.getPropertyValue(mk) !== Gk && (document.body.style.setProperty(mk, Gk), ck.l.Ij(hk.f))
        }, jk = new ResizeObserver((() => {
          nk()
        }));
        jk.observe(kk);
        let Mk = [];
        const nk = () => {
          var mk;
          (() => {
            const kk = [hk.l, ...void 0 === dk ? [] : [dk]].map((kk => document.querySelector(kk))).filter((kk => null !== kk));
            Mk = (0, hk.E)(jk, Mk, kk)
          })();
          const Gk = kk.getBoundingClientRect(),
            ck = Hk(Gk);
          if (null === (mk = Jk.current) || void 0 === mk || mk.call(Jk, ck ? {
              part: ck,
              rect: Gk
            } : null), !ck) return void Zk(null);
          const nk = Qk * (0, xk.getRemInPx)(),
            ek = ck.getBoundingClientRect().top - parseFloat(getComputedStyle(ck).marginTop);
          Zk(Math.max(Math.ceil(nk), Math.ceil(Gk.bottom + hk.t - ek)))
        };
        nk(), window.addEventListener("resize", nk);
        const ek = setInterval(nk, hk.e);
        return () => {
          var kk;
          clearInterval(ek), jk.disconnect(), window.removeEventListener("resize", nk), Zk(null), null === (kk = Jk.current) || void 0 === kk || kk.call(Jk, null)
        }
      }), [kk, mk, Gk])
    }
  },
  65431: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk
    });
    var Qk = Gk(13034),
      hk = Gk(65433);
    const ck = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: kk => {
        const mk = document.querySelector(Qk.o);
        return mk && (0, Qk.I)(mk, kk) ? mk : null
      },
      watch: Qk.o
    };

    function xk(kk, mk, Gk) {
      (0, hk.b)(kk, mk, ck, Gk && (kk => {
        Gk(null !== kk && (0, Qk.K)(kk.part, kk.rect))
      }))
    }
  },
  65519: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => ck
    });
    const Qk = new WeakMap;

    function hk(kk) {
      let mk = Qk.get(kk);
      return mk || (mk = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, Qk.set(kk, mk)), mk
    }

    function ck(kk, mk) {
      const Gk = hk(kk);
      Gk.hidden !== mk && (Gk.hidden = mk, kk.hidden = mk)
    }

    function xk(kk, mk, Gk) {
      const Qk = hk(kk);
      Qk.x === mk && Qk.y === Gk || (Qk.x = mk, Qk.y = Gk, kk.style.translate = `${mk}vw ${Gk}vh`)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);