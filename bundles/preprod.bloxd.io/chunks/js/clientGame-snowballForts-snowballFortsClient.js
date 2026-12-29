export const id = 34;
export const ids = [34];
export const modules = {
  39978: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    var xh = Bh(52);

    function Vh(hh, bh) {
      (0, xh.useLayoutEffect)((() => {
        if (!bh) return;
        const Bh = document.documentElement.classList;
        return Bh.add(hh), () => {
          Bh.remove(hh)
        }
      }), [hh, bh])
    }
  },
  66420: (hh, bh, Bh) => {
    function xh(hh, bh, Bh) {
      var xh;
      const {
        width: Vh,
        height: kh
      } = Bh, Oh = null !== (xh = hh.text) && void 0 !== xh ? xh : hh, vh = (Oh.x / 100 - .5) * Vh, Zh = (Oh.y / 100 - .5) * kh, Rh = Vh / 2 - bh.x;
      if (null !== hh.text && Math.abs(vh) <= Rh && Zh >= bh.top - kh / 2 && Zh <= kh / 2 - bh.bottom) return {
        x: Oh.x,
        y: Oh.y
      };
      const nh = Math.min(0 === vh ? 1 / 0 : Rh / Math.abs(vh), Zh > 0 ? (kh / 2 - bh.bottom) / Zh : Zh < 0 ? (bh.top - kh / 2) / Zh : 1 / 0);
      return !Number.isFinite(nh) || nh < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + vh * nh / Vh * 100,
        y: 50 + Zh * nh / kh * 100
      }
    }
    Bh.d(bh, {
      d: () => xh
    })
  },
  66767: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Pb
    });
    let xh = function(hh) {
      return hh[hh.Info = 0] = "Info", hh[hh.Own = 1] = "Own", hh[hh.Present = 2] = "Present", hh[hh.Urgent = 3] = "Urgent", hh
    }({});
    const Vh = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      kh = 2.5,
      Oh = 1500,
      vh = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Zh = Bh(52),
      Rh = Bh(4905),
      nh = Bh(66506),
      oh = Bh(66515),
      Wh = Bh(1326),
      Th = Bh.n(Wh),
      Hh = Bh(42840),
      th = Bh(1467),
      fh = Bh(7145),
      Xh = Bh(1910),
      Kh = Bh(39978),
      mh = Bh(42848),
      wh = Bh(23),
      lh = Bh(34),
      Ch = Bh(66090);
    const ih = 180,
      Yh = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function Qh(hh, bh, Bh) {
      const [, , ...xh] = hh;
      return [bh, Bh, ...xh]
    }

    function Lh(hh, bh, Bh) {
      const xh = JSON.stringify(bh.wire[1]),
        Vh = hh.waiting.filter((hh => JSON.stringify(hh.wire[1]) !== xh)),
        kh = bh.wire[5],
        Oh = Vh.findIndex((hh => hh.wire[5] < kh)),
        vh = -1 === Oh ? [...Vh, bh] : [...Vh.slice(0, Oh), bh, ...Vh.slice(Oh)];
      if (vh.length > 4) {
        const hh = vh[vh.length - 1].wire[5];
        vh.splice(vh.findIndex((bh => bh.wire[5] === hh)), 1)
      }
      const {
        plate: Zh
      } = hh, Rh = null !== Zh && Zh.until > Bh ? {
        ...Zh,
        until: Math.max(Bh, Math.min(Zh.until, hh.plateShownAt + 1800))
      } : Zh;
      return {
        ...hh,
        plate: Rh,
        waiting: vh
      }
    }

    function ph(hh, bh) {
      let Bh = hh;
      if (Bh.big && bh >= Bh.big.until + ih && (Bh = {
          ...Bh,
          big: null
        }), Bh.plate && bh < Bh.plate.until + ih) return Bh;
      const xh = Bh.waiting.filter((hh => bh - hh.at < 8e3));
      if (0 === xh.length) return null === Bh.plate && 0 === Bh.waiting.length ? Bh : {
        ...Bh,
        plate: null,
        waiting: []
      };
      const [Vh, ...kh] = xh, Oh = kh.length > 0 ? Math.min(Vh.wire[3], 1800) : Vh.wire[3];
      return {
        ...Bh,
        plate: {
          ...Vh,
          until: bh + Oh
        },
        plateShownAt: bh,
        waiting: kh
      }
    }
    const dh = "fortsRoundChanged",
      Ih = "fortsSelfChanged",
      Jh = "fortsToastChanged",
      Sh = "fortsMarkersChanged",
      ah = "fortsRoundEndChanged",
      Nh = "fortsFrozenByChanged",
      gh = "fortsItemChanged",
      Fh = "fortsBoardChanged",
      sh = "fortsIntroChanged",
      qh = ["", !1, 0, 0, [], null],
      zh = "snowballFortsHintsSeen";

    function ch() {
      var hh;
      return null !== (hh = lh.e.getItem(zh)) && void 0 !== hh ? hh : []
    }

    function Dh(hh) {
      var bh;
      const Bh = hh[1][0];
      return null !== (bh = Vh.find((hh => hh === Bh))) && void 0 !== bh ? bh : null
    }
    class jh {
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
        }, this.toasts = Yh, this.intro = {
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
          wire: qh,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(hh) {
        const bh = "round" === hh[0] && "starting" !== hh[5] ? (0, Ch.e)(hh[4], this.round.endsAt) : 0;
        this.round = {
          wire: hh,
          endsAt: bh,
          move: this.lineMove(hh)
        }, "round" === hh[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === hh[0] && this.receiveBoard(qh), wh.i.OW(dh, this.round, !0)
      }
      lineMove(hh) {
        const bh = this.round.wire;
        if ("round" !== hh[0] || "starting" === hh[5]) return null;
        if ("round" !== bh[0] || "starting" === bh[5] || bh[2] === hh[2]) return this.round.move;
        const Bh = hh[2] - bh[2],
          xh = Bh > 0 ? "Ice" : "Snow",
          Vh = Math.abs(Bh),
          kh = performance.now(),
          Oh = this.round.move,
          vh = (null === Oh || void 0 === Oh ? void 0 : Oh.gainer) === xh && kh - this.moveAt < 100;
        return this.moveAt = kh, {
          gainer: xh,
          rows: vh ? Oh.rows + Vh : Vh,
          key: ++this.moveKey
        }
      }
      receiveSelf(hh) {
        let [, , bh, Bh, xh] = hh;
        const Vh = performance.now(),
          kh = this.self.frozenEndsAt > Vh;
        this.self = {
          frozenEndsAt: bh > 0 ? Vh + bh : 0,
          frozenMs: bh > 0 ? kh ? this.self.frozenMs : bh : 1,
          thawing: Bh,
          protectedEndsAt: xh > 0 ? Vh + xh : 0
        }, wh.i.OW(Ih, this.self, !0)
      }
      receiveToast(hh) {
        const bh = this.unseenOnly(hh);
        bh && this.setToasts(function(hh, bh, Bh, Vh) {
          const kh = {
            wire: bh,
            key: Bh,
            at: Vh,
            until: Vh + bh[3]
          };
          if ("big" === bh[0]) {
            if (bh[5] === xh.Urgent || Vh - hh.lastBigAt >= 15e3) {
              const {
                big: bh
              } = hh;
              return ph({
                ...null !== bh && bh.until - Vh > bh.wire[3] / 2 && bh.wire[5] !== xh.Urgent ? Lh(hh, {
                  ...bh,
                  at: Vh,
                  wire: Qh(bh.wire, "plate", bh.wire[1])
                }, Vh) : hh,
                big: kh,
                lastBigAt: Vh
              }, Vh)
            }
            return ph(Lh(hh, {
              ...kh,
              wire: Qh(bh, "plate", bh[1])
            }, Vh), Vh)
          }
          return ph(Lh(hh, kh, Vh), Vh)
        }(this.toasts, bh, ++this.toastKey, performance.now()))
      }
      receiveIntro(hh) {
        let [bh, Bh, xh, Vh] = hh;
        this.intro = {
          map: bh,
          isNew: Bh,
          modifier: xh,
          key: this.intro.key + 1,
          until: performance.now() + Vh
        }, wh.i.OW(sh, this.intro, !0)
      }
      receiveMarkers(hh) {
        this.markers = hh, this.markersAt = performance.now(), wh.i.OW(Sh, this.markers, !0)
      }
      receiveRoundEnd(hh) {
        const bh = "roundEnd" === hh[0] ? performance.now() + hh[6] : 0;
        this.roundEnd = {
          wire: hh,
          key: this.roundEnd.key + 1,
          closesAt: bh
        }, wh.i.OW(ah, this.roundEnd, !0)
      }
      receiveItem(hh) {
        let [bh, Bh, xh, Vh] = hh;
        this.item = {
          item: bh,
          charges: Bh,
          endsAt: performance.now() + xh,
          ms: Math.max(1, Vh)
        }, wh.i.OW(gh, this.item, !0)
      }
      receiveBoard(hh) {
        this.board = {
          wire: hh,
          startsAt: (0, Ch.e)(hh[2], this.board.startsAt)
        }, wh.i.OW(Fh, this.board, !0)
      }
      receiveFrozenBy(hh) {
        this.frozenBy = hh, wh.i.OW(Nh, this.frozenBy, !0)
      }
      unseenOnly(hh) {
        const bh = Dh(hh);
        return bh && ch().includes(bh) ? "warmGot" === bh ? Qh(hh, hh[0], ["warmReady"]) : null : hh
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(hh) {
        var bh;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Bh
        } = hh;
        Bh && Bh.key !== (null === (bh = this.toasts.plate) || void 0 === bh ? void 0 : bh.key) && function(hh) {
          const bh = Dh(hh),
            Bh = ch();
          bh && !Bh.includes(bh) && lh.e.setItem(zh, [...Bh, bh])
        }(Bh.wire), hh !== this.toasts && (this.toasts = hh, wh.i.OW(Jh, this.toasts, !0));
        const xh = function(hh) {
          const bh = [hh.big, hh.plate].filter((hh => null !== hh)).map((hh => hh.until + ih));
          return bh.length > 0 ? Math.min(...bh) : null
        }(hh);
        null !== xh && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(ph(this.toasts, performance.now()))
        }), Math.max(0, xh - performance.now())))
      }
    }
    const eh = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Gh = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      yh = {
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
      Ph = {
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
      rh = {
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
      Uh = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Ah = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Mh(hh) {
      return hh.length > 12 ? `${hh.slice(0,12)}\u2026` : hh
    }
    var Eh = Bh(1364);

    function uh(hh) {
      let {
        className: bh
      } = hh;
      return (0, Eh.jsx)("svg", {
        className: bh,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Eh.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((hh => (0, Eh.jsxs)("g", {
            transform: `rotate(${hh})`,
            children: [(0, Eh.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Eh.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Eh.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, hh)))
        })
      })
    }

    function hb(hh) {
      let {
        className: bh
      } = hh;
      return (0, Eh.jsxs)("svg", {
        className: bh,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Eh.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Eh.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Eh.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Eh.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Eh.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Eh.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Eh.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function bb(hh) {
      let {
        className: bh
      } = hh;
      return (0, Eh.jsxs)("svg", {
        className: bh,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Eh.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Eh.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Eh.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Eh.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Bb(hh) {
      let {
        className: bh
      } = hh;
      return (0, Eh.jsx)("svg", {
        className: bh,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Eh.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const xb = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Vb = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      kb = (0, Zh.memo)((function(hh) {
        let {
          store: bh
        } = hh;
        const {
          t: Bh
        } = (0, th.D)(), xh = (0, Xh.i)(ah, bh.roundEnd), Vh = Math.max(0, Math.ceil((0, mh.h)(xh.closesAt))), {
          wire: kh
        } = xh, Oh = "roundEnd" === kh[0];
        if ((0, Kh.b)("FortsStateRoundOver", Oh), !Oh) return null;
        const [, vh, Zh, Rh, nh, oh, , Wh, Hh, fh] = kh, wh = function(hh, bh) {
          let [, , Bh, xh, Vh, , , , , , kh] = bh;
          if (!Bh) return "suddenDeathTime" === kh ? hh("snowballFortsHud:decidedLevel") : "";
          const Oh = hh(eh[Bh]),
            vh = hh(eh["Ice" === Bh ? "Snow" : "Ice"]),
            Zh = "Ice" === Bh ? xh : Vh - xh;
          switch (kh) {
            case "fort":
              return hh("snowballFortsHud:decidedFort", {
                team: Oh,
                loser: vh
              });
            case "ground":
              return hh("snowballFortsHud:decidedGround", {
                team: Oh,
                won: Zh,
                lost: Vh - Zh
              });
            case "suddenDeath":
              return hh("snowballFortsHud:decidedSuddenDeath", {
                team: Oh
              });
            case "suddenDeathTime":
              return hh("snowballFortsHud:decidedSuddenDeathTime", {
                team: Oh
              });
            case "teamLeft":
              return hh("snowballFortsHud:decidedTeamLeft", {
                team: Oh,
                loser: vh
              });
            default:
              return hh("snowballFortsHud:teamWins", {
                team: Oh
              })
          }
        }(Bh, kh);
        return (0, Eh.jsxs)("div", {
          className: Th()("FortsRoundEnd", `Result-${vh}`, Zh && `Winner-${Zh}`),
          children: [(0, Eh.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, Eh.jsx)("div", {
              className: "FortsRibbon",
              children: (0, Eh.jsx)("span", {
                children: Bh(xb[vh])
              })
            })
          }), wh && (0, Eh.jsx)("div", {
            className: "FortsRoundEndSub",
            children: wh
          }), (0, Eh.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, Eh.jsx)(uh, {
              className: "FortsRoundEndCrest Ice"
            }), (0, Eh.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, Eh.jsx)("i", {
                style: {
                  width: Rh / nh * 100 + "%"
                }
              }), (0, Eh.jsx)("b", {
                style: {
                  left: Rh / nh * 100 + "%"
                }
              })]
            }), (0, Eh.jsx)(hb, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, Eh.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Bh("snowballFortsHud:youStats", {
              freezes: Hh,
              thaws: fh
            })
          }), oh.length > 0 && (0, Eh.jsx)("div", {
            className: "FortsAwards",
            children: oh.map((hh => {
              let [bh, xh, Vh, kh] = hh;
              return (0, Eh.jsxs)("div", {
                className: Th()("FortsAward", `Team-${kh}`),
                children: [(0, Eh.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Bh(Vb[bh].title)
                }), (0, Eh.jsx)("div", {
                  className: Th()("FortsAwardName", {
                    Long: xh.length > 14
                  }),
                  children: xh
                }), (0, Eh.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Bh(Vb[bh].count, {
                    count: Vh
                  })
                })]
              }, bh)
            }))
          }), (0, Eh.jsxs)("div", {
            className: "FortsNextRound",
            children: [Bh("snowballFortsHud:toLobby", {
              seconds: Vh
            }), Wh && (0, Eh.jsx)("b", {
              children: Bh("snowballFortsHud:nextMap", {
                map: Wh
              })
            })]
          })]
        }, xh.key)
      }));
    var Ob = Bh(19),
      vb = Bh(1851);
    const Zb = {
      gift: {
        Icon: bb,
        fill: "Gold"
      },
      crate: {
        Icon: function(hh) {
          let {
            className: bh
          } = hh;
          return (0, Eh.jsxs)("svg", {
            className: bh,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Eh.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Eh.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Eh.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Eh.jsx)("rect", {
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
        Icon: function(hh) {
          let {
            className: bh
          } = hh;
          return (0, Eh.jsxs)("svg", {
            className: bh,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Eh.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Eh.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Eh.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Eh.jsx)("path", {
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
        Icon: function(hh) {
          let {
            className: bh
          } = hh;
          return (0, Eh.jsxs)("svg", {
            className: bh,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Eh.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Eh.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Eh.jsx)("path", {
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
        Icon: function(hh) {
          let {
            className: bh
          } = hh;
          return (0, Eh.jsxs)("svg", {
            className: bh,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Eh.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Eh.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Eh.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Eh.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Eh.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Eh.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Eh.jsx)("circle", {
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
        Icon: function(hh) {
          let {
            className: bh
          } = hh;
          return (0, Eh.jsxs)("svg", {
            className: bh,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Eh.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Eh.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Eh.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Eh.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Eh.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Eh.jsx)("circle", {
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
        Icon: function(hh) {
          let {
            className: bh
          } = hh;
          return (0, Eh.jsxs)("svg", {
            className: bh,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Eh.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Eh.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: uh,
        fill: "Ice"
      },
      snowman: {
        Icon: hb,
        fill: "Ice"
      },
      star: {
        Icon: Bb,
        fill: "Pine"
      },
      wall: {
        Icon: function(hh) {
          let {
            className: bh
          } = hh;
          return (0, Eh.jsxs)("svg", {
            className: bh,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Eh.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Eh.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Rb(hh) {
      let {
        icon: bh,
        className: Bh
      } = hh;
      if (!bh || !(bh in Zb)) return null;
      const {
        Icon: xh,
        fill: Vh
      } = Zb[bh];
      return (0, Eh.jsx)("div", {
        className: `FortsBadge Fill-${Vh}${Bh?` ${Bh}`:""}`,
        children: (0, Eh.jsx)(xh, {})
      })
    }
    const nb = "snowballFortsIntroShown";

    function ob(hh) {
      var bh;
      const Bh = (0, Xh.i)(sh, hh.intro),
        [xh, Vh] = (0, Zh.useState)(null);
      (0, Zh.useEffect)((() => {
        var hh;
        const bh = performance.now();
        if (Bh.until <= bh) return;
        const xh = null !== (hh = lh.e.getItem(nb)) && void 0 !== hh ? hh : 0;
        lh.e.setItem(nb, xh + 1);
        const kh = xh < 3;
        Vh({
          view: Bh,
          card: kh,
          until: kh ? bh + 11e3 : Bh.until,
          closableAt: bh + 1e3
        })
      }), [Bh]);
      return {
        shown: function(hh) {
          const [, bh] = (0, Zh.useState)(0);
          return (0, Zh.useEffect)((() => {
            const Bh = hh - performance.now();
            if (Bh <= 0) return;
            const xh = window.setTimeout((() => {
              bh((hh => hh + 1))
            }), Bh);
            return () => {
              window.clearTimeout(xh)
            }
          }), [hh]), hh > performance.now()
        }(null !== (bh = null === xh || void 0 === xh ? void 0 : xh.until) && void 0 !== bh ? bh : 0) ? xh : null,
        close: (0, Zh.useCallback)((() => {
          Vh(null)
        }), [])
      }
    }

    function Wb(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh
      } = (0, th.D)();
      return (0, Eh.jsxs)(Eh.Fragment, {
        children: [bh.map, bh.isNew && (0, Eh.jsx)("span", {
          className: "FortsNewMap",
          children: Bh("clientGameLobby:new")
        }), bh.modifier && `${bh.map?" \xb7 ":""}${Bh(yh[bh.modifier].name)}`]
      })
    }

    function Tb(hh) {
      var bh, Bh;
      let {
        shown: xh,
        team: Vh,
        close: kh
      } = hh;
      const {
        t: Oh
      } = (0, th.D)(), {
        isTouchScreen: vh
      } = (0, Ob.m)(["isTouchScreen"]), Rh = (0, vb.w)(), [nh, oh] = (0, Zh.useState)(null), {
        top: Wh
      } = (0, fh.Y)(nh), Hh = null !== (bh = null === xh || void 0 === xh ? void 0 : xh.card) && void 0 !== bh && bh;
      (0, Kh.b)("FortsStateIntro", Hh);
      const Xh = null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.closableAt) && void 0 !== Bh ? Bh : 0;
      if ((0, Zh.useEffect)((() => {
          if (!Hh) return;
          const hh = () => {
            performance.now() >= Xh && kh()
          };
          return window.addEventListener("pointerdown", hh, !0), () => {
            window.removeEventListener("pointerdown", hh, !0)
          }
        }), [Hh, Xh, kh]), !Hh || !xh) return null;
      const mh = Boolean(xh.view.map || xh.view.modifier);
      return (0, Eh.jsxs)("div", {
        ref: oh,
        className: Th()("FortsIntro", `Team-${Vh}`),
        style: null === Wh ? void 0 : {
          top: `max(${Wh}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [mh && (0, Eh.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, Eh.jsx)(Wb, {
            view: xh.view
          })
        }), (0, Eh.jsx)("div", {
          className: "FortsIntroLead",
          children: Oh("snowballFortsHud:youreOn")
        }), (0, Eh.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Vh ? (0, Eh.jsx)(uh, {
            className: "FortsIntroCrest"
          }) : (0, Eh.jsx)(hb, {
            className: "FortsIntroCrest"
          }), Oh(eh[Vh])]
        }), (0, Eh.jsx)("div", {
          className: "FortsIntroGoal",
          children: Oh("snowballFortsHud:introGoal")
        }), (0, Eh.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Eh.jsx)(tb, {
            icon: "snowflake",
            text: Oh("snowballFortsHud:stepThrow")
          }), (0, Eh.jsx)(tb, {
            icon: "wall",
            text: Oh("snowballFortsHud:stepBuild")
          }), (0, Eh.jsx)(tb, {
            icon: "snowman",
            text: Oh("snowballFortsHud:stepThaw")
          })]
        }), !Rh && (0, Eh.jsx)("div", {
          className: "FortsIntroClose",
          children: Oh(vh ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, xh.view.key)
    }

    function Hb(hh) {
      let {
        shown: bh,
        team: Bh
      } = hh;
      const {
        t: xh
      } = (0, th.D)();
      if (!bh || bh.card) return null;
      const Vh = Boolean(bh.view.map || bh.view.modifier);
      return (0, Eh.jsxs)("div", {
        className: Th()("FortsTeamChip", `Team-${Bh}`),
        children: ["Ice" === Bh ? (0, Eh.jsx)(uh, {
          className: "FortsTeamChipCrest"
        }) : (0, Eh.jsx)(hb, {
          className: "FortsTeamChipCrest"
        }), (0, Eh.jsx)("b", {
          children: xh(eh[Bh])
        }), Vh && (0, Eh.jsx)("span", {
          children: (0, Eh.jsx)(Wb, {
            view: bh.view
          })
        })]
      }, bh.view.key)
    }

    function tb(hh) {
      let {
        icon: bh,
        text: Bh
      } = hh;
      return (0, Eh.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Eh.jsx)(Rb, {
          icon: bh,
          className: "FortsStepBadge"
        }), (0, Eh.jsx)("span", {
          children: Bh
        })]
      })
    }
    var fb = Bh(66096),
      Xb = Bh(66100);

    function Kb(hh) {
      let {
        store: bh,
        roundOver: Bh
      } = hh;
      const {
        t: xh
      } = (0, th.D)(), {
        wire: Vh,
        startsAt: kh
      } = (0, Xh.i)(Fh, bh.board), [Oh, vh, , Zh, , Rh] = Vh, nh = Zh > 0;
      return !Oh || Bh && !nh ? null : (0, Eh.jsx)(fb.c, {
        status: (0, Eh.jsx)(Xb.d, {
          waiting: nh,
          waitingFor: Zh,
          startsAt: kh,
          lead: (0, Eh.jsxs)(Eh.Fragment, {
            children: [Oh, vh && (0, Eh.jsx)("span", {
              className: "FortsNewMap",
              children: xh("clientGameLobby:new")
            })]
          }),
          children: Rh ? (0, Eh.jsx)(wb, {
            prize: Rh
          }) : void 0
        }),
        cards: null
      })
    }

    function mb(hh) {
      let {
        store: bh
      } = hh;
      const {
        t: Bh
      } = (0, th.D)(), xh = (0, Xh.i)(Fh, bh.board).wire[4];
      return 0 === xh.length ? null : (0, Eh.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, Eh.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Eh.jsx)(Bb, {
            className: "FortsStarBoardIcon"
          }), Bh("snowballFortsHud:starBoard")]
        }), xh.map(((hh, bh) => {
          let [Bh, xh] = hh;
          return (0, Eh.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Eh.jsx)("b", {
              children: bh + 1
            }), (0, Eh.jsx)("span", {
              children: Bh
            }), (0, Eh.jsxs)("em", {
              children: ["\u2b50 ", xh]
            })]
          }, Bh)
        })), (0, Eh.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Bh("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function wb(hh) {
      let {
        prize: [bh, Bh]
      } = hh;
      const {
        t: xh
      } = (0, th.D)();
      return bh >= Bh ? (0, Eh.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, Eh.jsx)(bb, {
          className: "FortsPrizeIcon"
        }), xh("snowballFortsHud:prizeEarned")]
      }) : (0, Eh.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, Eh.jsx)(bb, {
          className: "FortsPrizeIcon"
        }), (0, Eh.jsx)("span", {
          children: xh("snowballFortsHud:prizeGoal", {
            target: Bh
          })
        }), (0, Eh.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, Eh.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, Eh.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: bh / Bh * 100 + "%"
              }
            })
          }), (0, Eh.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [bh, "/", Bh]
          })]
        })]
      })
    }
    const lb = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Cb(hh) {
      let {
        store: bh
      } = hh;
      const {
        t: Bh
      } = (0, th.D)(), xh = (0, Xh.i)(gh, bh.item), Vh = (0, mh.h)(xh.endsAt);
      if (!xh.item || Vh <= 0) return null;
      const kh = vh[xh.item];
      return (0, Eh.jsxs)("div", {
        className: Th()("FortsItemChip", `Item-${xh.item}`),
        children: [(0, Eh.jsx)(Rb, {
          icon: xh.item,
          className: "FortsItemBadge"
        }), (0, Eh.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Eh.jsxs)("div", {
            className: "FortsItemName",
            children: [Bh(Gh[xh.item]), kh > 0 && (0, Eh.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: kh
              }, ((hh, bh) => (0, Eh.jsx)("i", {
                className: Th()({
                  Spent: bh >= xh.charges
                })
              }, bh)))
            })]
          }), (0, Eh.jsx)("div", {
            className: "FortsItemHint",
            children: Bh(lb[xh.item])
          }), (0, Eh.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Eh.jsx)("i", {
              style: {
                animationDuration: `${xh.ms}ms`,
                animationDelay: `${Math.round(1e3*Vh-xh.ms)}ms`
              }
            })
          })]
        })]
      }, `${xh.item}${xh.endsAt}`)
    }
    const ib = (0, Zh.forwardRef)((function(hh, bh) {
        let {
          item: Bh
        } = hh;
        const {
          t: xh
        } = (0, th.D)(), {
          Icon: Vh,
          fill: kh
        } = Zb[Bh && Bh in Zb ? Bh : "crate"];
        return (0, Eh.jsxs)("div", {
          ref: bh,
          className: "FortsMarker Kind-crate",
          children: [(0, Eh.jsx)("div", {
            className: `FortsCrateBadge Fill-${kh}`,
            children: (0, Eh.jsx)(Vh, {
              className: "FortsMarkerIcon"
            })
          }), (0, Eh.jsx)("span", {
            children: xh(Bh && Bh in Gh ? Gh[Bh] : "snowballFortsHud:grab")
          })]
        })
      })),
      Yb = "--fortsTopBarBottom",
      Qb = 2 * Math.PI * 15;

    function Lb(hh) {
      let {
        store: bh,
        reticle: Bh,
        markers: xh
      } = hh;
      const Vh = (0, Xh.i)(dh, bh.round),
        kh = (0, Xh.i)(Ih, bh.self),
        Oh = (0, Xh.i)(Jh, bh.toasts),
        vh = (0, Xh.i)(Sh, bh.markers),
        Zh = (0, Xh.i)(Nh, bh.frozenBy),
        Rh = "roundEnd" === (0, Xh.i)(ah, bh.roundEnd).wire[0],
        nh = "round" === Vh.wire[0] ? Vh.wire[1] : null,
        oh = ob(bh);
      return (0, Eh.jsxs)(Eh.Fragment, {
        children: [(0, Eh.jsx)(ab, {
          wire: vh,
          markers: xh
        }), (0, Eh.jsx)(Sb, {
          self: kh,
          frozenByName: Zh[0],
          markers: xh
        }), (0, Eh.jsx)(Jb, {
          reticle: Bh
        }), nh && (0, Eh.jsx)(Tb, {
          shown: oh.shown,
          team: nh,
          close: oh.close
        }), (0, Eh.jsx)(kb, {
          store: bh
        }), (0, Eh.jsx)(Nb, {
          toast: Oh.big,
          className: "FortsBig"
        }), !Rh && (0, Eh.jsx)(pb, {
          round: Vh,
          markers: xh,
          intro: oh.shown
        }), !nh && (0, Eh.jsx)(Kb, {
          store: bh,
          roundOver: Rh
        }), !nh && !Rh && (0, Eh.jsx)(mb, {
          store: bh
        }), (0, Eh.jsxs)(Hh.g, {
          children: [(0, Eh.jsx)(Cb, {
            store: bh
          }), (0, Eh.jsx)(Nb, {
            toast: Oh.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const pb = (0, Zh.memo)((function(hh) {
      let {
        round: bh,
        markers: Bh,
        intro: xh
      } = hh;
      const {
        t: Vh
      } = (0, th.D)(), [kh, Oh] = (0, Zh.useState)(null), {
        top: vh
      } = (0, fh.Y)(kh), Rh = "round" === bh.wire[0] ? bh.wire[5] : null;
      if ((0, Zh.useLayoutEffect)((() => {
          if (!kh) return;
          const hh = kh.querySelector(".FortsClock"),
            bh = () => {
              var bh, xh;
              const Vh = (null !== hh && void 0 !== hh ? hh : kh).getBoundingClientRect().bottom;
              Bh.setTopBarBottom(Vh), Bh.refreshRootFont();
              const Oh = null !== (bh = null === (xh = kh.offsetParent) || void 0 === xh ? void 0 : xh.getBoundingClientRect().top) && void 0 !== bh ? bh : 0;
              document.documentElement.style.setProperty(Yb, `${Math.ceil(Vh-Oh)}px`)
            };
          bh();
          const xh = new ResizeObserver(bh);
          return xh.observe(kh), null === hh || void 0 === hh || hh.addEventListener("transitionend", bh), hh && xh.observe(hh), () => {
            xh.disconnect(), null === hh || void 0 === hh || hh.removeEventListener("transitionend", bh), Bh.setTopBarBottom(0), document.documentElement.style.removeProperty(Yb)
          }
        }), [kh, vh, Rh, Bh]), "round" !== bh.wire[0]) return null;
      const [, nh, oh, Wh, , Hh] = bh.wire, Xh = oh / Wh * 100;
      return (0, Eh.jsxs)("div", {
        ref: Oh,
        className: Th()("FortsTopBar", `You-${nh}`, `Phase-${Hh}`),
        style: null === vh ? void 0 : {
          top: vh
        },
        children: [(0, Eh.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Eh.jsx)(uh, {
            className: "FortsCrestIcon"
          }), (0, Eh.jsx)("span", {
            children: Vh("snowballFortsHud:ice")
          }), "Ice" === nh && (0, Eh.jsx)("em", {
            children: Vh("snowballFortsHud:you")
          })]
        }), (0, Eh.jsx)(db, {
          team: "Ice",
          rows: oh,
          leading: 2 * oh > Wh,
          move: bh.move
        }), (0, Eh.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Eh.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${Xh}%`
            }
          }), (0, Eh.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${Xh}%`
            }
          }, oh)]
        }), (0, Eh.jsx)(db, {
          team: "Snow",
          rows: Wh - oh,
          leading: 2 * oh < Wh,
          move: bh.move
        }), (0, Eh.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Eh.jsx)(hb, {
            className: "FortsCrestIcon"
          }), (0, Eh.jsx)("span", {
            children: Vh("snowballFortsHud:snow")
          }), "Snow" === nh && (0, Eh.jsx)("em", {
            children: Vh("snowballFortsHud:you")
          })]
        }), (0, Eh.jsx)(Ib, {
          round: bh
        }), (0, Eh.jsx)(Hb, {
          shown: xh,
          team: nh
        })]
      })
    }));

    function db(hh) {
      var bh, Bh;
      let {
        team: xh,
        rows: Vh,
        leading: kh,
        move: Oh
      } = hh;
      const vh = (null === Oh || void 0 === Oh ? void 0 : Oh.gainer) === xh ? Oh : null,
        [Rh, nh] = (0, Zh.useState)(null !== (bh = null === vh || void 0 === vh ? void 0 : vh.key) && void 0 !== bh ? bh : 0),
        oh = null !== vh && vh.key !== Rh;
      return (0, Eh.jsxs)("div", {
        className: Th()("FortsRowsHeld", xh, {
          Leading: kh
        }),
        children: [(0, Eh.jsx)("b", {
          className: Th()({
            Gained: oh
          }),
          children: Vh
        }, `rows${null!==(Bh=null===vh||void 0===vh?void 0:vh.key)&&void 0!==Bh?Bh:0}`), oh && (0, Eh.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            nh(vh.key)
          },
          children: ["+", vh.rows]
        }, `gain${vh.key}`)]
      })
    }

    function Ib(hh) {
      let {
        round: bh
      } = hh;
      const {
        t: Bh
      } = (0, th.D)(), xh = Math.max(0, Math.ceil((0, mh.h)(bh.endsAt)));
      if ("round" !== bh.wire[0]) return null;
      const Vh = bh.wire[5],
        kh = "starting" === Vh ? Math.ceil(bh.wire[4] / 1e3) : xh,
        Oh = "starting" !== Vh && xh <= 10;
      return (0, Eh.jsxs)("div", {
        className: Th()("FortsClock", {
          Urgent: Oh
        }),
        children: ["blizzard" === Vh && (0, Eh.jsx)("span", {
          className: "FortsClockTag",
          children: Bh("snowballFortsHud:blizzard")
        }), "suddenDeath" === Vh && (0, Eh.jsx)("span", {
          className: "FortsClockTag",
          children: Bh("snowballFortsHud:suddenDeath")
        }), (0, Eh.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(kh / 60), ":", String(kh % 60).padStart(2, "0")]
        }, Oh ? kh : "time")]
      })
    }
    const Jb = (0, Zh.memo)((function(hh) {
      let {
        reticle: bh
      } = hh;
      return (0, Eh.jsxs)("div", {
        className: "FortsReticle",
        ref: bh.bindElement,
        children: [(0, Eh.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Eh.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Eh.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Qb
            }
          }), (0, Eh.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Eh.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Eh.jsx)(uh, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function Sb(hh) {
      let {
        self: bh,
        frozenByName: Bh,
        markers: xh
      } = hh;
      const {
        t: Vh
      } = (0, th.D)(), kh = (0, mh.h)(bh.frozenEndsAt), Oh = 0 !== bh.frozenEndsAt && kh > 0, vh = (0, mh.h)(bh.protectedEndsAt) > 0 && 0 !== bh.protectedEndsAt;
      return (0, Kh.b)("FortsStateFrozen", Oh), Oh ? (0, Eh.jsxs)("div", {
        className: Th()("FortsFrozen", {
          Thawing: bh.thawing
        }),
        children: [(0, Eh.jsx)("div", {
          className: "FortsFrost"
        }), (0, Eh.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Eh.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Eh.jsx)(uh, {
              className: "FortsFrozenIcon"
            }), Vh("snowballFortsHud:frozen")]
          }), Bh && (0, Eh.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Eh.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: xh.bindArrow,
              children: "\u25b2"
            }), Vh("snowballFortsHud:frozenBy", {
              name: Mh(Bh)
            })]
          }), (0, Eh.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Eh.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Eh.jsx)("i", {
                style: {
                  animationDuration: `${bh.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*kh-bh.frozenMs)}ms`
                }
              }, bh.frozenEndsAt)
            }), (0, Eh.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(kh)
            })]
          }), (0, Eh.jsx)("div", {
            className: "FortsFrozenHint",
            children: bh.thawing ? Vh("snowballFortsHud:thawing") : Vh("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : vh ? (0, Eh.jsx)("div", {
        className: "FortsSafe",
        children: Vh("snowballFortsHud:safe")
      }) : null
    }
    const ab = (0, Zh.memo)((function(hh) {
      let {
        wire: bh,
        markers: Bh
      } = hh;
      const {
        t: xh
      } = (0, th.D)();
      return (0, Eh.jsxs)("div", {
        ref: Bh.bindRoot,
        className: "FortsMarkers",
        children: [(0, Eh.jsxs)("div", {
          ref: Bh.bindThawBar,
          className: "FortsThawBar",
          children: [(0, Eh.jsx)("span", {
            children: xh("snowballFortsHud:thawingFriend")
          }), (0, Eh.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, Eh.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, Eh.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, Eh.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: bh.map(((hh, bh) => {
            let [xh] = hh;
            return "frozenFriend" === xh ? (0, Eh.jsxs)("g", {
              ref: Bh.bindRing(bh),
              children: [(0, Eh.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, Eh.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${xh}${bh}`) : null
          }))
        }), bh.map(((hh, bh) => {
          let [Vh, , , , , , kh] = hh;
          return "crate" === Vh ? (0, Eh.jsx)(ib, {
            ref: Bh.bindMarker(bh),
            item: null !== kh && void 0 !== kh ? kh : ""
          }, `${Vh}${bh}`) : "present" === Vh ? (0, Eh.jsxs)("div", {
            ref: Bh.bindMarker(bh),
            className: "FortsMarker Kind-present",
            children: [(0, Eh.jsx)(bb, {
              className: "FortsMarkerIcon"
            }), (0, Eh.jsx)("span", {
              children: xh("snowballFortsHud:grab")
            })]
          }, `${Vh}${bh}`) : (0, Eh.jsxs)("div", {
            ref: Bh.bindMarker(bh),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, Eh.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, Eh.jsx)(uh, {
                className: "FortsMarkerIcon"
              }), (0, Eh.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, Eh.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, Eh.jsx)("span", {
              className: "FortsThawOut",
              children: xh("snowballFortsHud:thaw")
            }), (0, Eh.jsx)("span", {
              className: "FortsThawBlocked",
              children: xh("snowballFortsHud:thawBlocked")
            }), (0, Eh.jsxs)("span", {
              className: "FortsThawIn",
              children: [xh("snowballFortsHud:thawStay"), " ", (0, Eh.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${Vh}${bh}`)
        }))]
      })
    }));

    function Nb(hh) {
      let {
        toast: bh,
        className: Bh
      } = hh;
      const {
        t: xh
      } = (0, th.D)(), Vh = function(hh) {
        const [, bh] = (0, Zh.useState)(0);
        (0, Zh.useEffect)((() => {
          if (!hh) return;
          const Bh = [hh.until, hh.until + ih].map((hh => window.setTimeout((() => {
            bh((hh => hh + 1))
          }), Math.max(0, hh - performance.now()))));
          return () => {
            for (const hh of Bh) window.clearTimeout(hh)
          }
        }), [hh]);
        const Bh = performance.now();
        if (!hh || Bh >= hh.until + ih) return "hidden";
        return Bh >= hh.until ? "leaving" : "shown"
      }(bh);
      if ("hidden" === Vh || !bh) return null;
      const [, kh, Oh, , vh] = bh.wire, {
        title: Rh,
        detail: nh
      } = function(hh, bh) {
        switch (bh[0]) {
          case "countdown":
            return {
              title: String(bh[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: hh(Ph[bh[1]].title), detail: hh("snowballFortsHud:toastMomentSoon", {
                seconds: bh[2]
              })
            };
          case "moment":
            return {
              title: hh(Ph[bh[1]].title), detail: hh(Ph[bh[1]].detail)
            };
          case "modifier": {
            const Bh = yh[bh[1]];
            return {
              title: hh("snowballFortsHud:toastModifier", {
                name: hh(Bh.name)
              }),
              detail: hh(Bh.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: hh("streakLost" === bh[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: hh("snowballFortsHud:toastStreakEnded", {
                by: Mh(bh[1]),
                name: Mh(bh[2]),
                rows: bh[3]
              })
            };
          case "streakYou":
            return {
              title: hh("snowballFortsHud:toastStreakYou", {
                count: bh[1]
              }), detail: hh("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: bh[1] ? hh("snowballFortsHud:toastCrateFor", {
                team: hh(eh[bh[1]])
              }) : hh("snowballFortsHud:toastCrateDrop"), detail: hh(bh[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: hh("snowballFortsHud:toastAlreadyHaveItem", {
                item: hh(Gh[bh[1]])
              }), detail: hh("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: hh(Uh[bh[0]], {
                item: hh(Gh[bh[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: hh("snowballFortsHud:toastEnemyHasItem", {
                name: Mh(bh[1]),
                item: hh(Gh[bh[2]])
              }), detail: hh("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === bh[1] ? hh("snowballFortsHud:toastMistletoeThawedOne") : hh("snowballFortsHud:toastMistletoeThawedMany", {
                count: bh[1]
              }), detail: hh("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return bh[2] ? {
              title: hh("snowballFortsHud:toastPresentForYou"),
              detail: hh("snowballFortsHud:toastPresentGrab", {
                rows: bh[3]
              })
            } : {
              title: hh("snowballFortsHud:toastPresentFor", {
                team: hh(eh[bh[1]])
              }),
              detail: hh("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: hh("snowballFortsHud:toastGotPresent"), detail: hh("snowballFortsHud:toastPresentMoves", {
                rows: bh[1]
              })
            };
          case "almostThere":
            return {
              title: hh("snowballFortsHud:toastAlmostThere"), detail: hh("snowballFortsHud:toastPushInto", {
                team: hh(eh[bh[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Bh, xh] = Ah[bh[0]];
            return {
              title: hh(Bh, {
                name: Mh(bh[1])
              }),
              detail: hh(xh)
            }
          }
          default: {
            const [Bh, xh] = rh[bh[0]];
            return {
              title: hh(Bh),
              detail: xh ? hh(xh) : ""
            }
          }
        }
      }(xh, kh), oh = (0, Eh.jsxs)("div", {
        className: Th()(Bh, `Tone-${Oh}`, {
          Leaving: "leaving" === Vh,
          HasIcon: !!vh
        }),
        children: [(0, Eh.jsx)(Rb, {
          icon: vh,
          className: `${Bh}Badge`
        }), (0, Eh.jsxs)("div", {
          className: `${Bh}Text`,
          children: [(0, Eh.jsx)("div", {
            className: `${Bh}Title`,
            children: Rh
          }), nh && (0, Eh.jsx)("div", {
            className: `${Bh}Detail`,
            children: nh
          })]
        })]
      }, bh.key);
      return "FortsPlate" === Bh ? (0, Eh.jsx)("div", {
        className: Th()("FortsPlateWrap", {
          Leaving: "leaving" === Vh
        }),
        children: oh
      }, bh.key) : oh
    }
    var gb = Bh(66183),
      Fb = Bh(66420);
    const sb = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class qb {
      constructor(hh, bh, Bh) {
        this.api = hh, this.localPlayerId = bh, this.store = Bh, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = zb(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = hh => {
          this.bar = hh ? {
            root: hh,
            fill: hh.querySelector(".FortsThawBarFill"),
            seconds: hh.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = hh => {
          this.root = hh, this.shownSelfFrozen = !1
        }, this.bindArrow = hh => {
          this.arrow = hh, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.mw = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = zb()
        }, window.addEventListener("resize", this.mw)
      }
      bindMarker(hh) {
        let bh = this.refs.get(hh);
        return bh || (bh = bh => {
          this.shownFlags.delete(hh), this.shownEdgeDeg.delete(hh), bh ? this.markers.set(hh, {
            marker: bh,
            meter: bh.querySelector(".FortsThawMeterFill"),
            seconds: bh.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(hh)
        }, this.refs.set(hh, bh)), bh
      }
      bindRing(hh) {
        let bh = this.ringRefs.get(hh);
        return bh || (bh = bh => {
          bh ? this.rings.set(hh, {
            group: bh,
            paths: [...bh.querySelectorAll("path")]
          }) : this.rings.delete(hh)
        }, this.ringRefs.set(hh, bh)), bh
      }
      setTopBarBottom(hh) {
        this.topBarBottom = hh
      }
      refreshRootFont() {
        this.rootFontPx = zb()
      }
      frame(hh) {
        const bh = (50 - hh.screenBandPct.y) / 100 * this.viewport.height,
          Bh = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + bh
          },
          xh = this.api.checkValid(this.localPlayerId) ? this.api.mC(this.localPlayerId) : null,
          Vh = performance.now(),
          Oh = this.store.self.frozenEndsAt > Vh;
        this.root && Oh !== this.shownSelfFrozen && (this.shownSelfFrozen = Oh, this.root.classList.toggle("SelfFrozen", Oh)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((hh => {
          let [bh] = hh;
          return "frozenFriend" === bh
        })).length));
        let vh = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Zh = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Rh = this.store.markers.map(((hh, bh) => bh)).sort(((hh, bh) => {
            var Bh, xh;
            return (null !== (Bh = sb[this.store.markers[hh][0]]) && void 0 !== Bh ? Bh : 9) - (null !== (xh = sb[this.store.markers[bh][0]]) && void 0 !== xh ? xh : 9)
          }));
        for (const nh of Rh) {
          const [bh, Rh, oh, Wh, Th, Hh] = this.store.markers[nh], th = this.markers.get(nh);
          if (!th) continue;
          this.target[0] = Rh, this.target[1] = oh + 3.3, this.target[2] = Wh;
          const fh = hh.projectWorldPosToViewport(this.target),
            Xh = null !== fh && void 0 !== fh ? fh : hh.projectWorldPosToScreenPos(this.target),
            Kh = (0, Fb.d)({
              x: Xh.x,
              y: Xh.y,
              text: fh
            }, Bh, this.viewport),
            mh = !fh || Kh.x !== Xh.x || Kh.y !== Xh.y;
          if (mh && this.touch && Kh.y > 55 && (Kh.x = Math.min(Kh.x, 78)), mh) {
            this.spreadOnEdge(Kh);
            const hh = Math.round(180 * Math.atan2((Kh.y - 50) / 100 * this.viewport.height, (Kh.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(nh) !== hh && (this.shownEdgeDeg.set(nh, hh), th.marker.style.setProperty("--edgeDeg", 5 * hh + "deg"))
          }
          mh || this.spreadOnScreen(Kh);
          const wh = !mh && Math.hypot((Kh.x - 50) / 100 * this.viewport.width, (Kh.y - 50) / 100 * this.viewport.height) < Zh;
          if (this.showFlags(nh, th.marker, mh, wh), (0, gb.d)(th.marker, Math.round(100 * Kh.x) / 100, Math.round(100 * Kh.y) / 100), "frozenFriend" === bh) {
            const bh = xh && !Oh ? Math.hypot(xh[0] - Rh, xh[2] - Wh) : 1 / 0,
              Bh = this.runThaw(nh, th, bh <= kh, Th, Hh, Vh);
            bh <= kh && (vh = Math.max(vh, Bh)), this.drawRing(nh, hh, Rh, oh, Wh, bh)
          }
        }
        this.showBar(vh), this.turnArrow(hh.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.mw), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(hh, bh, Bh, xh, Vh, kh) {
        let vh = this.thaw.get(hh);
        vh || (vh = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(hh, vh)), Bh && !vh.inRange && (vh.enteredAt = kh);
        let Zh = 0;
        var Rh;
        (Vh && (Zh = xh + (kh - this.store.markersAt) / Oh * 100), Bh && (Zh = Math.max(Zh, (kh - vh.enteredAt) / Oh * 100)), Zh = Bh || Vh ? Math.min(100, Math.max(Zh, vh.shownPct)) : 0, Bh !== vh.inRange && (vh.inRange = Bh, bh.marker.classList.toggle("InRange", Bh)), Math.round(Zh) !== Math.round(vh.shownPct)) && (null === (Rh = bh.meter) || void 0 === Rh || Rh.style.setProperty("stroke-dashoffset", String(100 - Math.round(Zh))));
        vh.shownPct = Zh;
        const nh = cb(Zh);
        return bh.seconds && nh !== vh.seconds && (vh.seconds = nh, bh.seconds.textContent = nh), Zh
      }
      showFlags(hh, bh, Bh, xh) {
        const Vh = (Bh ? 1 : 0) | (xh ? 2 : 0);
        this.shownFlags.get(hh) === Vh && this.shownMarkerEls.get(hh) === bh || (this.shownFlags.set(hh, Vh), this.shownMarkerEls.set(hh, bh), bh.classList.toggle("AtEdge", Bh), bh.classList.toggle("NearCentre", xh))
      }
      spreadOnScreen(hh) {
        const {
          width: bh,
          height: Bh
        } = this.viewport;
        for (let xh = 0; xh < 4; xh++) {
          const xh = this.screenPlaced.find((xh => Math.hypot((xh.x - hh.x) / 100 * bh, (xh.y - hh.y) / 100 * Bh) < 52));
          if (!xh) break;
          const Vh = hh.x >= xh.x ? 1 : -1;
          hh.x = Math.max(2, Math.min(98, xh.x + Vh * (60 / bh) * 100))
        }
        this.screenPlaced.push({
          x: hh.x,
          y: hh.y
        })
      }
      spreadOnEdge(hh) {
        const {
          width: bh,
          height: Bh
        } = this.viewport, xh = Math.abs(hh.x - 50) / 100 >= Math.abs(hh.y - 50) / 100 - .001 && (hh.x < 10 || hh.x > 90);
        for (let Vh = 0; Vh < 6; Vh++) {
          if (!this.edgePlaced.some((xh => Math.hypot((xh.x - hh.x) / 100 * bh, (xh.y - hh.y) / 100 * Bh) < 48))) break;
          xh ? hh.y = Math.min(90, hh.y + 48 / Bh * 100) : hh.x = Math.min(90, hh.x + 48 / bh * 100)
        }
        this.edgePlaced.push({
          x: hh.x,
          y: hh.y
        })
      }
      showBar(hh) {
        var bh;
        if (!this.bar) return;
        const Bh = Math.round(hh);
        if (Bh === this.barShownPct) return;
        const xh = Bh >= 0;
        if (xh !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", xh), this.barShownPct = Bh, Bh < 0) return;
        null === (bh = this.bar.fill) || void 0 === bh || bh.style.setProperty("transform", `scaleX(${Bh/100})`);
        const Vh = cb(hh);
        this.bar.seconds && Vh !== this.barSeconds && (this.barSeconds = Vh, this.bar.seconds.textContent = Vh)
      }
      keepThawFor(hh) {
        hh !== this.shownCount && (this.shownCount = hh, this.thaw.clear())
      }
      drawRing(hh, bh, Bh, xh, Vh, Oh) {
        var vh;
        const Zh = this.rings.get(hh);
        if (!Zh) return;
        const Rh = Oh <= kh;
        Zh.group.classList.contains("InRange") !== Rh && Zh.group.classList.toggle("InRange", Rh);
        let nh = "";
        if (Oh <= 24) {
          let hh = !1;
          for (let Oh = 0; Oh <= 40; Oh++) {
            const vh = Oh / 40 * Math.PI * 2;
            this.target[0] = Bh + Math.cos(vh) * kh, this.target[1] = xh + .06, this.target[2] = Vh + Math.sin(vh) * kh;
            const Zh = bh.projectWorldPosToViewport(this.target);
            Zh ? (nh += `${hh?"L":"M"}${Zh.x.toFixed(2)} ${Zh.y.toFixed(2)}`, hh = !0) : hh = !1
          }
        }
        if ((null === (vh = Zh.paths[0]) || void 0 === vh ? void 0 : vh.getAttribute("d")) !== nh)
          for (const kh of Zh.paths) kh.setAttribute("d", nh)
      }
      turnArrow(hh) {
        const [bh, Bh, xh] = this.store.frozenBy;
        if (!this.arrow || !bh || !this.api.checkValid(this.localPlayerId)) return;
        const Vh = this.api.mC(this.localPlayerId),
          kh = Math.round(180 * (Math.atan2(Bh - Vh[0], xh - Vh[2]) - hh) / Math.PI);
        kh !== this.shownArrowDeg && (this.shownArrowDeg = kh, this.arrow.style.transform = `rotate(${kh}deg)`)
      }
    }
    const zb = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      cb = hh => `${Math.max(0,(100-hh)/100*1.5).toFixed(1)}s`;
    Bh(889).l.clientTicksPerSecond;
    var Db = Bh(39681);
    const jb = "FortsHudActive";
    class eb {
      constructor(hh, bh, Bh) {
        this.api = hh, this.localPlayerId = bh, this.store = Bh, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = hh => {
          this.element = hh, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = hh => {
          let {
            duration: bh
          } = hh;
          if (!(bh >= 300) || !this.holdsLauncher()) return;
          const Bh = performance.now();
          this.firedAt = Bh, this.readyAt = Bh + bh, this.fireMs = bh
        }, this.onTouchEnd = hh => {
          const bh = hh.changedTouches[0];
          bh && hh.target instanceof HTMLCanvasElement && (this.tap = {
            x: bh.clientX,
            y: bh.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(jb), this.barToken = wh.i.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const hh = this.element;
        if (!hh) return;
        const bh = performance.now(),
          Bh = this.store.self.frozenEndsAt > bh,
          xh = Math.max(0, this.readyAt - bh),
          Vh = Math.round(48 * (1 - Math.min(1, xh / this.fireMs))) / 48;
        Vh !== this.shownFill && (this.shownFill = Vh, hh.style.setProperty("--fortsReload", String(Vh)));
        const kh = 0 === xh;
        kh !== this.shownReady && (kh && !1 === this.shownReady && !Bh && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = kh, hh.classList.toggle("Ready", kh)), Bh !== this.shownFrozen && (this.shownFrozen = Bh, hh.classList.toggle("Frozen", Bh));
        const Oh = (0, Db.d)();
        Oh !== this.shownTapAim && (this.shownTapAim = Oh, hh.classList.toggle("TapAim", Oh)), kh || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const vh = Oh && this.tapPlaced && bh < this.tapShownUntil;
        vh !== this.shownTapVisible && (this.shownTapVisible = vh, hh.classList.toggle("TapShown", vh))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const hh = performance.now();
        if (!(this.store.self.frozenEndsAt > hh) && this.holdsLauncher()) {
          if ((0, Db.d)()) {
            if (hh - this.tap.at > 150) return;
            this.placeAtTap()
          }
          hh >= this.readyAt - 50 || hh - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const hh of this.timers.values()) window.clearTimeout(hh);
        wh.i.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(jb), this.element = null
      }
      holdsLauncher() {
        var hh;
        return "Snowball Launcher" === (null === (hh = this.api.eD(this.localPlayerId)) || void 0 === hh ? void 0 : hh.name)
      }
      placeAtTap() {
        const hh = this.element;
        hh && (this.tapPlaced = !0, hh.style.setProperty("--fortsTapX", `${this.tap.x}px`), hh.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(hh, bh) {
        const Bh = this.element;
        Bh && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + bh), Bh.classList.remove(hh), Bh.offsetWidth, Bh.classList.add(hh), window.clearTimeout(this.timers.get(hh)), this.timers.set(hh, window.setTimeout((() => {
          Bh.classList.remove(hh)
        }), bh)))
      }
    }
    class Gb {
      constructor(hh) {
        this.api = hh, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(hh, bh) {
        const Bh = document.createElement("div");
        Bh.className = "FortsSplat Froze", Bh.hidden = !0;
        for (let Vh = 0; Vh < 8; Vh++) {
          const hh = document.createElement("i");
          hh.style.rotate = 45 * Vh + "deg", Bh.append(hh)
        }
        const xh = document.createElement("b");
        xh.textContent = "FROZEN!", Bh.append(xh), this.root.append(Bh), this.splats.push({
          element: Bh,
          victimId: hh,
          feet: bh,
          until: performance.now() + 800
        })
      }
      frame(hh) {
        if (0 === this.splats.length) return;
        const bh = performance.now();
        this.splats = this.splats.filter((Bh => {
          var xh;
          if (bh >= Bh.until) return Bh.element.remove(), !1;
          const Vh = null !== (xh = this.api.getPositionView(Bh.victimId)) && void 0 !== xh ? xh : Bh.feet;
          this.target[0] = Vh[0], this.target[1] = Vh[1] + 1.1, this.target[2] = Vh[2];
          const kh = hh.projectWorldPosToViewport(this.target);
          return (0, gb.e)(Bh.element, !kh), kh && (0, gb.d)(Bh.element, kh.x, kh.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const yb = {
      ...oh.g,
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
    const Pb = function(hh, bh, Bh, xh) {
      let {
        localPlayerId: Vh
      } = xh;
      const kh = new jh;
      let Oh = null,
        vh = null,
        oh = null,
        Wh = null,
        Th = null;
      return {
        onCreate: hh => {
          Oh = new eb(hh, Vh, kh), vh = new qb(hh, Vh, kh), oh = new Gb(hh), Wh = new nh.c(hh, yb), Th = (0, Rh.U)((0, Zh.createElement)(Lb, {
            store: kh,
            reticle: Oh,
            markers: vh
          }))
        },
        onClose: () => {
          var hh, bh, Bh, xh, Vh;
          null === (hh = Th) || void 0 === hh || hh(), null === (bh = Oh) || void 0 === bh || bh.dispose(), Oh = null, null === (Bh = vh) || void 0 === Bh || Bh.dispose(), vh = null, null === (xh = oh) || void 0 === xh || xh.dispose(), oh = null, null === (Vh = Wh) || void 0 === Vh || Vh.dispose(), Wh = null, kh.dispose()
        },
        onAfterRender: (hh, bh) => {
          var Bh, xh, Vh, Zh;
          null === (Bh = Oh) || void 0 === Bh || Bh.frame(), null === (xh = vh) || void 0 === xh || xh.frame(bh), null === (Vh = oh) || void 0 === Vh || Vh.frame(bh), null === (Zh = Wh) || void 0 === Zh || Zh.onAfterRender(bh.cameraPosition, function(hh) {
            const bh = hh.round.wire;
            return "round" !== bh[0] ? 0 : "blizzard" === bh[5] || "suddenDeath" === bh[5] ? 1 : .25
          }(kh))
        },
        onPlayerClick: hh => {
          var bh;
          hh === Vh && (null === (bh = Oh) || void 0 === bh || bh.clicked())
        },
        onReceivedMessageFromServer: (hh, bh) => {
          switch (hh) {
            case "fortsRound":
              kh.receiveRound(bh);
              break;
            case "fortsSelf":
              kh.receiveSelf(bh);
              break;
            case "fortsToast":
              kh.receiveToast(bh);
              break;
            case "fortsIntro":
              kh.receiveIntro(bh);
              break;
            case "fortsHit": {
              var Bh, xh;
              const [hh, Vh, kh, vh] = bh;
              null === (Bh = Oh) || void 0 === Bh || Bh.hit(), null === (xh = oh) || void 0 === xh || xh.add(hh, [Vh, kh, vh]);
              break
            }
            case "fortsFrozenBy":
              kh.receiveFrozenBy(bh);
              break;
            case "fortsMarkers":
              kh.receiveMarkers(bh);
              break;
            case "fortsBoard":
              kh.receiveBoard(bh);
              break;
            case "fortsItem":
              kh.receiveItem(bh);
              break;
            case "fortsRoundEnd":
              kh.receiveRoundEnd(bh)
          }
        }
      }
    }
  },
  65985: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh,
      i: () => vh,
      k: () => Vh
    });
    const xh = 1 / .6;

    function Vh(hh, bh, Bh) {
      return {
        at: hh,
        colours: [bh, Bh],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const kh = {
      kind: "smokePuff"
    };

    function Oh(hh) {
      const [
        [bh, Bh, xh],
        [Vh, kh, Oh]
      ] = hh.colours, [vh, Zh] = "number" === typeof hh.alpha ? [hh.alpha, hh.alpha] : hh.alpha, Rh = {
        minColor: [bh, Bh, xh, vh],
        maxColor: [Vh, kh, Oh, Zh]
      }, nh = [{
        timeFraction: 0,
        ...Rh
      }];
      return hh.hold && nh.push({
        timeFraction: hh.hold,
        ...Rh
      }), nh.push({
        timeFraction: 1,
        minColor: [bh, Bh, xh, 0],
        maxColor: [Vh, kh, Oh, 0]
      }), nh
    }
    class vh {
      constructor(hh, bh, Bh) {
        this.style = hh, this.capacity = bh, this.half = Bh, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(hh, bh, Bh) {
        var xh;
        let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Bh === this.lastFrame) return !1;
        if (this.lastFrame = Bh, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const kh = null !== (xh = this.particles) && void 0 !== xh ? xh : this.make(hh, bh, Bh);
        return kh && (kh.moveTo(bh, this.half), kh.emit(Vh)), !0
      }
      make(hh, bh, Bh) {
        if (Bh - this.failedFrame < this.retryFrames && Bh >= this.failedFrame) return null;
        const Vh = hh.createParticles(function(hh, bh) {
          var Bh, Vh;
          return {
            texture: null !== (Bh = hh.texture) && void 0 !== Bh ? Bh : hh.soft ? kh : "square_particle",
            capacity: bh,
            minLifeTime: hh.life[0] / xh,
            maxLifeTime: hh.life[1] / xh,
            minEmitPower: hh.power[0] * xh,
            maxEmitPower: hh.power[1] * xh,
            minSize: hh.size[0],
            maxSize: hh.size[1],
            emitRate: 0,
            gravity: [0, hh.lift * xh * xh, 0],
            dir1: [-hh.spread, 1, -hh.spread],
            dir2: [hh.spread, 1, hh.spread],
            colorGradients: hh.ramp ? (Vh = hh.ramp, Vh.map((hh => {
              let {
                at: bh,
                colours: [
                  [Bh, xh, Vh],
                  [kh, Oh, vh]
                ],
                alpha: Zh
              } = hh;
              return {
                timeFraction: bh,
                minColor: [Bh, xh, Vh, Zh],
                maxColor: [kh, Oh, vh, Zh]
              }
            }))) : Oh(hh),
            blendMode: hh.blendMode,
            shrinkFrom: hh.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: bh,
          half: this.half
        });
        return Vh.isLive() ? (this.retryFrames = 0, this.particles = Vh, Vh) : (Vh.dispose(), this.failedFrame = Bh, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var hh;
        null === (hh = this.particles) || void 0 === hh || hh.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66506: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(87);
    class Vh {
      constructor(hh, bh) {
        this.api = hh, this.style = bh, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, xh.isMobile)() ? bh.touch : bh.desktop;
        const {
          half: Bh,
          low: Vh,
          high: kh
        } = bh.box;
        this.boxHalfExtents = [Bh, (kh - Vh) / 2, Bh]
      }
      onAfterRender(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Bh = performance.now(),
          xh = 0 === this.lastMs ? 0 : Math.min(Bh - this.lastMs, 250) / 1e3;
        this.lastMs = Bh;
        const {
          half: Vh,
          low: kh,
          high: Oh
        } = this.style.box, vh = Math.hypot(hh[0] - this.last[0], hh[1] - this.last[1], hh[2] - this.last[2]) > Vh;
        if (this.last[0] = hh[0], this.last[1] = hh[1], this.last[2] = hh[2], vh && this.dispose(), (vh || Bh >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Bh + 250, this.roofed = this.hasRoof(hh)), !this.api.particlesEnabled()) return void this.dispose();
        const Zh = this.tier.perS * bh;
        if (this.roofed || Zh <= 0) return void(this.budget = 0);
        const Rh = this.at;
        let nh;
        Rh[0] = hh[0], Rh[1] = hh[1] + (kh + Oh) / 2, Rh[2] = hh[2], this.system ? (this.budget = Math.min(this.budget + Zh * xh, Zh / 4), nh = Math.floor(this.budget), this.budget -= nh) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Rh,
          half: this.boxHalfExtents
        }), nh = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), nh > 0 && (this.system.moveTo(Rh, this.boxHalfExtents), this.system.emit(nh))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var hh;
        null === (hh = this.system) || void 0 === hh || hh.dispose(), this.system = null
      }
      hasRoof(hh) {
        let [bh, Bh, xh] = hh;
        const Vh = Math.floor(bh),
          kh = Math.floor(xh);
        let Oh = 0;
        for (let vh = Math.floor(Bh) + 1; vh <= Math.floor(Bh) + this.style.box.high; vh++)
          if (Oh = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Vh, vh, kh)) ? Oh + 1 : 0, Oh >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66515: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      g: () => Zh
    });
    var xh = Bh(4609),
      Vh = Bh(65985);

    function kh(hh, bh, Bh, xh) {
      let [Vh, kh, Oh] = hh;
      return [{
        timeFraction: 0,
        minColor: [Vh, kh, Oh, 0]
      }, {
        timeFraction: Bh,
        minColor: [Vh, kh, Oh, bh]
      }, {
        timeFraction: xh,
        minColor: [Vh, kh, Oh, bh]
      }, {
        timeFraction: 1,
        minColor: [Vh, kh, Oh, 0]
      }]
    }
    const Oh = [8, 12],
      vh = .3,
      Zh = {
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
          minLifeTime: Oh[0] / Vh.e,
          maxLifeTime: Oh[1] / Vh.e,
          minEmitPower: 1.1 * Vh.e * .8,
          maxEmitPower: 1.1 * Vh.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [vh, -1, vh],
          colorGradients: kh([245, 250, 255], .9, .12, .85),
          blendMode: xh.b.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Rh = [.9, 1.2],
      nh = [.04, .1],
      oh = {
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
          minLifeTime: Rh[0] / Vh.e,
          maxLifeTime: Rh[1] / Vh.e,
          minEmitPower: 14 * Vh.e * .9,
          maxEmitPower: 14 * Vh.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [nh[0], -1, nh[0]],
          dir2: [nh[1], -1, nh[1]],
          colorGradients: kh([190, 210, 235], .6, .08, .9),
          blendMode: xh.b.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66183: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      e: () => kh
    });
    const xh = new WeakMap;

    function Vh(hh) {
      let bh = xh.get(hh);
      return bh || (bh = {
        hidden: hh.hidden,
        x: NaN,
        y: NaN
      }, xh.set(hh, bh)), bh
    }

    function kh(hh, bh) {
      const Bh = Vh(hh);
      Bh.hidden !== bh && (Bh.hidden = bh, hh.hidden = bh)
    }

    function Oh(hh, bh, Bh) {
      const xh = Vh(hh);
      xh.x === bh && xh.y === Bh || (xh.x = bh, xh.y = Bh, hh.style.translate = `${bh}vw ${Bh}vh`)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);