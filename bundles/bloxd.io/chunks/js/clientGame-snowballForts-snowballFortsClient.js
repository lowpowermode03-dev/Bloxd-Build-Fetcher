export const id = 34;
export const ids = [34];
export const modules = {
  39955: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = Qm(54);

    function Xm(mm, xm) {
      (0, am.useLayoutEffect)((() => {
        if (!xm) return;
        const Qm = document.documentElement.classList;
        return Qm.add(mm), () => {
          Qm.remove(mm)
        }
      }), [mm, xm])
    }
  },
  66203: (mm, xm, Qm) => {
    function am(mm, xm, Qm) {
      var am;
      const {
        width: Xm,
        height: Om
      } = Qm, nm = null !== (am = mm.text) && void 0 !== am ? am : mm, gm = (nm.x / 100 - .5) * Xm, Ym = (nm.y / 100 - .5) * Om, cm = Xm / 2 - xm.x;
      if (null !== mm.text && Math.abs(gm) <= cm && Ym >= xm.top - Om / 2 && Ym <= Om / 2 - xm.bottom) return {
        x: nm.x,
        y: nm.y
      };
      const Km = Math.min(0 === gm ? 1 / 0 : cm / Math.abs(gm), Ym > 0 ? (Om / 2 - xm.bottom) / Ym : Ym < 0 ? (xm.top - Om / 2) / Ym : 1 / 0);
      return !Number.isFinite(Km) || Km < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + gm * Km / Xm * 100,
        y: 50 + Ym * Km / Om * 100
      }
    }
    Qm.d(xm, {
      c: () => am
    })
  },
  66514: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => qx
    });
    let am = function(mm) {
      return mm[mm.Info = 0] = "Info", mm[mm.Own = 1] = "Own", mm[mm.Present = 2] = "Present", mm[mm.Urgent = 3] = "Urgent", mm
    }({});
    const Xm = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      Om = 2.5,
      nm = 1500,
      gm = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Ym = Qm(54),
      cm = Qm(5094),
      Km = Qm(66289),
      ym = Qm(66293),
      em = Qm(1349),
      Fm = Qm.n(em),
      bm = Qm(42764),
      Vm = Qm(1469),
      Dm = Qm(7309),
      um = Qm(1920),
      Pm = Qm(39955),
      tm = Qm(42781),
      Jm = Qm(23),
      Am = Qm(32),
      Zm = Qm(65866);
    const km = 180,
      om = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function Sm(mm, xm, Qm) {
      const [, , ...am] = mm;
      return [xm, Qm, ...am]
    }

    function Tm(mm, xm, Qm) {
      const am = JSON.stringify(xm.wire[1]),
        Xm = mm.waiting.filter((mm => JSON.stringify(mm.wire[1]) !== am)),
        Om = xm.wire[5],
        nm = Xm.findIndex((mm => mm.wire[5] < Om)),
        gm = -1 === nm ? [...Xm, xm] : [...Xm.slice(0, nm), xm, ...Xm.slice(nm)];
      if (gm.length > 4) {
        const mm = gm[gm.length - 1].wire[5];
        gm.splice(gm.findIndex((xm => xm.wire[5] === mm)), 1)
      }
      const {
        plate: Ym
      } = mm, cm = null !== Ym && Ym.until > Qm ? {
        ...Ym,
        until: Math.max(Qm, Math.min(Ym.until, mm.plateShownAt + 1800))
      } : Ym;
      return {
        ...mm,
        plate: cm,
        waiting: gm
      }
    }

    function rm(mm, xm) {
      let Qm = mm;
      if (Qm.big && xm >= Qm.big.until + km && (Qm = {
          ...Qm,
          big: null
        }), Qm.plate && xm < Qm.plate.until + km) return Qm;
      const am = Qm.waiting.filter((mm => xm - mm.at < 8e3));
      if (0 === am.length) return null === Qm.plate && 0 === Qm.waiting.length ? Qm : {
        ...Qm,
        plate: null,
        waiting: []
      };
      const [Xm, ...Om] = am, nm = Om.length > 0 ? Math.min(Xm.wire[3], 1800) : Xm.wire[3];
      return {
        ...Qm,
        plate: {
          ...Xm,
          until: xm + nm
        },
        plateShownAt: xm,
        waiting: Om
      }
    }
    const dm = "fortsRoundChanged",
      sm = "fortsSelfChanged",
      Gm = "fortsToastChanged",
      fm = "fortsMarkersChanged",
      hm = "fortsRoundEndChanged",
      Um = "fortsFrozenByChanged",
      Nm = "fortsItemChanged",
      wm = "fortsBoardChanged",
      Im = "fortsIntroChanged",
      Em = ["", !1, 0, 0, [], null],
      Bm = "snowballFortsHintsSeen";

    function pm() {
      var mm;
      return null !== (mm = Am.f.getItem(Bm)) && void 0 !== mm ? mm : []
    }

    function lm(mm) {
      var xm;
      const Qm = mm[1][0];
      return null !== (xm = Xm.find((mm => mm === Qm))) && void 0 !== xm ? xm : null
    }
    class Mm {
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
        }, this.toasts = om, this.intro = {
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
          wire: Em,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(mm) {
        const xm = "round" === mm[0] && "starting" !== mm[5] ? (0, Zm.e)(mm[4], this.round.endsAt) : 0;
        this.round = {
          wire: mm,
          endsAt: xm,
          move: this.lineMove(mm)
        }, "round" === mm[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === mm[0] && this.receiveBoard(Em), Jm.k.LK(dm, this.round, !0)
      }
      lineMove(mm) {
        const xm = this.round.wire;
        if ("round" !== mm[0] || "starting" === mm[5]) return null;
        if ("round" !== xm[0] || "starting" === xm[5] || xm[2] === mm[2]) return this.round.move;
        const Qm = mm[2] - xm[2],
          am = Qm > 0 ? "Ice" : "Snow",
          Xm = Math.abs(Qm),
          Om = performance.now(),
          nm = this.round.move,
          gm = (null === nm || void 0 === nm ? void 0 : nm.gainer) === am && Om - this.moveAt < 100;
        return this.moveAt = Om, {
          gainer: am,
          rows: gm ? nm.rows + Xm : Xm,
          key: ++this.moveKey
        }
      }
      receiveSelf(mm) {
        let [, , xm, Qm, am] = mm;
        const Xm = performance.now(),
          Om = this.self.frozenEndsAt > Xm;
        this.self = {
          frozenEndsAt: xm > 0 ? Xm + xm : 0,
          frozenMs: xm > 0 ? Om ? this.self.frozenMs : xm : 1,
          thawing: Qm,
          protectedEndsAt: am > 0 ? Xm + am : 0
        }, Jm.k.LK(sm, this.self, !0)
      }
      receiveToast(mm) {
        const xm = this.unseenOnly(mm);
        xm && this.setToasts(function(mm, xm, Qm, Xm) {
          const Om = {
            wire: xm,
            key: Qm,
            at: Xm,
            until: Xm + xm[3]
          };
          if ("big" === xm[0]) {
            if (xm[5] === am.Urgent || Xm - mm.lastBigAt >= 15e3) {
              const {
                big: xm
              } = mm;
              return rm({
                ...null !== xm && xm.until - Xm > xm.wire[3] / 2 && xm.wire[5] !== am.Urgent ? Tm(mm, {
                  ...xm,
                  at: Xm,
                  wire: Sm(xm.wire, "plate", xm.wire[1])
                }, Xm) : mm,
                big: Om,
                lastBigAt: Xm
              }, Xm)
            }
            return rm(Tm(mm, {
              ...Om,
              wire: Sm(xm, "plate", xm[1])
            }, Xm), Xm)
          }
          return rm(Tm(mm, Om, Xm), Xm)
        }(this.toasts, xm, ++this.toastKey, performance.now()))
      }
      receiveIntro(mm) {
        let [xm, Qm, am, Xm] = mm;
        this.intro = {
          map: xm,
          isNew: Qm,
          modifier: am,
          key: this.intro.key + 1,
          until: performance.now() + Xm
        }, Jm.k.LK(Im, this.intro, !0)
      }
      receiveMarkers(mm) {
        this.markers = mm, this.markersAt = performance.now(), Jm.k.LK(fm, this.markers, !0)
      }
      receiveRoundEnd(mm) {
        const xm = "roundEnd" === mm[0] ? performance.now() + mm[6] : 0;
        this.roundEnd = {
          wire: mm,
          key: this.roundEnd.key + 1,
          closesAt: xm
        }, Jm.k.LK(hm, this.roundEnd, !0)
      }
      receiveItem(mm) {
        let [xm, Qm, am, Xm] = mm;
        this.item = {
          item: xm,
          charges: Qm,
          endsAt: performance.now() + am,
          ms: Math.max(1, Xm)
        }, Jm.k.LK(Nm, this.item, !0)
      }
      receiveBoard(mm) {
        this.board = {
          wire: mm,
          startsAt: (0, Zm.e)(mm[2], this.board.startsAt)
        }, Jm.k.LK(wm, this.board, !0)
      }
      receiveFrozenBy(mm) {
        this.frozenBy = mm, Jm.k.LK(Um, this.frozenBy, !0)
      }
      unseenOnly(mm) {
        const xm = lm(mm);
        return xm && pm().includes(xm) ? "warmGot" === xm ? Sm(mm, mm[0], ["warmReady"]) : null : mm
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(mm) {
        var xm;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Qm
        } = mm;
        Qm && Qm.key !== (null === (xm = this.toasts.plate) || void 0 === xm ? void 0 : xm.key) && function(mm) {
          const xm = lm(mm),
            Qm = pm();
          xm && !Qm.includes(xm) && Am.f.setItem(Bm, [...Qm, xm])
        }(Qm.wire), mm !== this.toasts && (this.toasts = mm, Jm.k.LK(Gm, this.toasts, !0));
        const am = function(mm) {
          const xm = [mm.big, mm.plate].filter((mm => null !== mm)).map((mm => mm.until + km));
          return xm.length > 0 ? Math.min(...xm) : null
        }(mm);
        null !== am && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(rm(this.toasts, performance.now()))
        }), Math.max(0, am - performance.now())))
      }
    }
    const im = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Wm = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      jm = {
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
      qm = {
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
      zm = {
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
      Lm = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Cm = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Rm(mm) {
      return mm.length > 12 ? `${mm.slice(0,12)}\u2026` : mm
    }
    var Hm = Qm(1375);

    function mx(mm) {
      let {
        className: xm
      } = mm;
      return (0, Hm.jsx)("svg", {
        className: xm,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Hm.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((mm => (0, Hm.jsxs)("g", {
            transform: `rotate(${mm})`,
            children: [(0, Hm.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Hm.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Hm.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, mm)))
        })
      })
    }

    function xx(mm) {
      let {
        className: xm
      } = mm;
      return (0, Hm.jsxs)("svg", {
        className: xm,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Hm.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Hm.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Hm.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Hm.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Hm.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Hm.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Hm.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function Qx(mm) {
      let {
        className: xm
      } = mm;
      return (0, Hm.jsxs)("svg", {
        className: xm,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Hm.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Hm.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Hm.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Hm.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function ax(mm) {
      let {
        className: xm
      } = mm;
      return (0, Hm.jsx)("svg", {
        className: xm,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Hm.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Xx = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Ox = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      nx = (0, Ym.memo)((function(mm) {
        let {
          store: xm
        } = mm;
        const {
          t: Qm
        } = (0, Vm.A)(), am = (0, um.h)(hm, xm.roundEnd), Xm = Math.max(0, Math.ceil((0, tm.c)(am.closesAt))), {
          wire: Om
        } = am, nm = "roundEnd" === Om[0];
        if ((0, Pm.b)("FortsStateRoundOver", nm), !nm) return null;
        const [, gm, Ym, cm, Km, ym, , em, bm, Dm] = Om, Jm = function(mm, xm) {
          let [, , Qm, am, Xm, , , , , , Om] = xm;
          if (!Qm) return "suddenDeathTime" === Om ? mm("snowballFortsHud:decidedLevel") : "";
          const nm = mm(im[Qm]),
            gm = mm(im["Ice" === Qm ? "Snow" : "Ice"]),
            Ym = "Ice" === Qm ? am : Xm - am;
          switch (Om) {
            case "fort":
              return mm("snowballFortsHud:decidedFort", {
                team: nm,
                loser: gm
              });
            case "ground":
              return mm("snowballFortsHud:decidedGround", {
                team: nm,
                won: Ym,
                lost: Xm - Ym
              });
            case "suddenDeath":
              return mm("snowballFortsHud:decidedSuddenDeath", {
                team: nm
              });
            case "suddenDeathTime":
              return mm("snowballFortsHud:decidedSuddenDeathTime", {
                team: nm
              });
            case "teamLeft":
              return mm("snowballFortsHud:decidedTeamLeft", {
                team: nm,
                loser: gm
              });
            default:
              return mm("snowballFortsHud:teamWins", {
                team: nm
              })
          }
        }(Qm, Om);
        return (0, Hm.jsxs)("div", {
          className: Fm()("FortsRoundEnd", `Result-${gm}`, Ym && `Winner-${Ym}`),
          children: [(0, Hm.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, Hm.jsx)("div", {
              className: "FortsRibbon",
              children: (0, Hm.jsx)("span", {
                children: Qm(Xx[gm])
              })
            })
          }), Jm && (0, Hm.jsx)("div", {
            className: "FortsRoundEndSub",
            children: Jm
          }), (0, Hm.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, Hm.jsx)(mx, {
              className: "FortsRoundEndCrest Ice"
            }), (0, Hm.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, Hm.jsx)("i", {
                style: {
                  width: cm / Km * 100 + "%"
                }
              }), (0, Hm.jsx)("b", {
                style: {
                  left: cm / Km * 100 + "%"
                }
              })]
            }), (0, Hm.jsx)(xx, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, Hm.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Qm("snowballFortsHud:youStats", {
              freezes: bm,
              thaws: Dm
            })
          }), ym.length > 0 && (0, Hm.jsx)("div", {
            className: "FortsAwards",
            children: ym.map((mm => {
              let [xm, am, Xm, Om] = mm;
              return (0, Hm.jsxs)("div", {
                className: Fm()("FortsAward", `Team-${Om}`),
                children: [(0, Hm.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Qm(Ox[xm].title)
                }), (0, Hm.jsx)("div", {
                  className: Fm()("FortsAwardName", {
                    Long: am.length > 14
                  }),
                  children: am
                }), (0, Hm.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Qm(Ox[xm].count, {
                    count: Xm
                  })
                })]
              }, xm)
            }))
          }), (0, Hm.jsxs)("div", {
            className: "FortsNextRound",
            children: [Qm("snowballFortsHud:toLobby", {
              seconds: Xm
            }), em && (0, Hm.jsx)("b", {
              children: Qm("snowballFortsHud:nextMap", {
                map: em
              })
            })]
          })]
        }, am.key)
      }));
    var gx = Qm(16),
      Yx = Qm(1851);
    const vx = {
      gift: {
        Icon: Qx,
        fill: "Gold"
      },
      crate: {
        Icon: function(mm) {
          let {
            className: xm
          } = mm;
          return (0, Hm.jsxs)("svg", {
            className: xm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Hm.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Hm.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Hm.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Hm.jsx)("rect", {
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
        Icon: function(mm) {
          let {
            className: xm
          } = mm;
          return (0, Hm.jsxs)("svg", {
            className: xm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Hm.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Hm.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Hm.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Hm.jsx)("path", {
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
        Icon: function(mm) {
          let {
            className: xm
          } = mm;
          return (0, Hm.jsxs)("svg", {
            className: xm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Hm.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Hm.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Hm.jsx)("path", {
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
        Icon: function(mm) {
          let {
            className: xm
          } = mm;
          return (0, Hm.jsxs)("svg", {
            className: xm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Hm.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Hm.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Hm.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Hm.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Hm.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Hm.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Hm.jsx)("circle", {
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
        Icon: function(mm) {
          let {
            className: xm
          } = mm;
          return (0, Hm.jsxs)("svg", {
            className: xm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Hm.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Hm.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Hm.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Hm.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Hm.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Hm.jsx)("circle", {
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
        Icon: function(mm) {
          let {
            className: xm
          } = mm;
          return (0, Hm.jsxs)("svg", {
            className: xm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Hm.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Hm.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: mx,
        fill: "Ice"
      },
      snowman: {
        Icon: xx,
        fill: "Ice"
      },
      star: {
        Icon: ax,
        fill: "Pine"
      },
      wall: {
        Icon: function(mm) {
          let {
            className: xm
          } = mm;
          return (0, Hm.jsxs)("svg", {
            className: xm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Hm.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Hm.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function cx(mm) {
      let {
        icon: xm,
        className: Qm
      } = mm;
      if (!xm || !(xm in vx)) return null;
      const {
        Icon: am,
        fill: Xm
      } = vx[xm];
      return (0, Hm.jsx)("div", {
        className: `FortsBadge Fill-${Xm}${Qm?` ${Qm}`:""}`,
        children: (0, Hm.jsx)(am, {})
      })
    }
    const Kx = "snowballFortsIntroShown";

    function yx(mm) {
      var xm;
      const Qm = (0, um.h)(Im, mm.intro),
        [am, Xm] = (0, Ym.useState)(null);
      (0, Ym.useEffect)((() => {
        var mm;
        const xm = performance.now();
        if (Qm.until <= xm) return;
        const am = null !== (mm = Am.f.getItem(Kx)) && void 0 !== mm ? mm : 0;
        Am.f.setItem(Kx, am + 1);
        const Om = am < 3;
        Xm({
          view: Qm,
          card: Om,
          until: Om ? xm + 11e3 : Qm.until,
          closableAt: xm + 1e3
        })
      }), [Qm]);
      return {
        shown: function(mm) {
          const [, xm] = (0, Ym.useState)(0);
          return (0, Ym.useEffect)((() => {
            const Qm = mm - performance.now();
            if (Qm <= 0) return;
            const am = window.setTimeout((() => {
              xm((mm => mm + 1))
            }), Qm);
            return () => {
              window.clearTimeout(am)
            }
          }), [mm]), mm > performance.now()
        }(null !== (xm = null === am || void 0 === am ? void 0 : am.until) && void 0 !== xm ? xm : 0) ? am : null,
        close: (0, Ym.useCallback)((() => {
          Xm(null)
        }), [])
      }
    }

    function ex(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm
      } = (0, Vm.A)();
      return (0, Hm.jsxs)(Hm.Fragment, {
        children: [xm.map, xm.isNew && (0, Hm.jsx)("span", {
          className: "FortsNewMap",
          children: Qm("clientGameLobby:new")
        }), xm.modifier && `${xm.map?" \xb7 ":""}${Qm(jm[xm.modifier].name)}`]
      })
    }

    function Fx(mm) {
      var xm, Qm;
      let {
        shown: am,
        team: Xm,
        close: Om
      } = mm;
      const {
        t: nm
      } = (0, Vm.A)(), {
        isTouchScreen: gm
      } = (0, gx.s)(["isTouchScreen"]), cm = (0, Yx.x)(), [Km, ym] = (0, Ym.useState)(null), {
        top: em
      } = (0, Dm.N)(Km), bm = null !== (xm = null === am || void 0 === am ? void 0 : am.card) && void 0 !== xm && xm;
      (0, Pm.b)("FortsStateIntro", bm);
      const um = null !== (Qm = null === am || void 0 === am ? void 0 : am.closableAt) && void 0 !== Qm ? Qm : 0;
      if ((0, Ym.useEffect)((() => {
          if (!bm) return;
          const mm = () => {
            performance.now() >= um && Om()
          };
          return window.addEventListener("pointerdown", mm, !0), () => {
            window.removeEventListener("pointerdown", mm, !0)
          }
        }), [bm, um, Om]), !bm || !am) return null;
      const tm = Boolean(am.view.map || am.view.modifier);
      return (0, Hm.jsxs)("div", {
        ref: ym,
        className: Fm()("FortsIntro", `Team-${Xm}`),
        style: null === em ? void 0 : {
          top: `max(${em}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [tm && (0, Hm.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, Hm.jsx)(ex, {
            view: am.view
          })
        }), (0, Hm.jsx)("div", {
          className: "FortsIntroLead",
          children: nm("snowballFortsHud:youreOn")
        }), (0, Hm.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Xm ? (0, Hm.jsx)(mx, {
            className: "FortsIntroCrest"
          }) : (0, Hm.jsx)(xx, {
            className: "FortsIntroCrest"
          }), nm(im[Xm])]
        }), (0, Hm.jsx)("div", {
          className: "FortsIntroGoal",
          children: nm("snowballFortsHud:introGoal")
        }), (0, Hm.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Hm.jsx)(Vx, {
            icon: "snowflake",
            text: nm("snowballFortsHud:stepThrow")
          }), (0, Hm.jsx)(Vx, {
            icon: "wall",
            text: nm("snowballFortsHud:stepBuild")
          }), (0, Hm.jsx)(Vx, {
            icon: "snowman",
            text: nm("snowballFortsHud:stepThaw")
          })]
        }), !cm && (0, Hm.jsx)("div", {
          className: "FortsIntroClose",
          children: nm(gm ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, am.view.key)
    }

    function bx(mm) {
      let {
        shown: xm,
        team: Qm
      } = mm;
      const {
        t: am
      } = (0, Vm.A)();
      if (!xm || xm.card) return null;
      const Xm = Boolean(xm.view.map || xm.view.modifier);
      return (0, Hm.jsxs)("div", {
        className: Fm()("FortsTeamChip", `Team-${Qm}`),
        children: ["Ice" === Qm ? (0, Hm.jsx)(mx, {
          className: "FortsTeamChipCrest"
        }) : (0, Hm.jsx)(xx, {
          className: "FortsTeamChipCrest"
        }), (0, Hm.jsx)("b", {
          children: am(im[Qm])
        }), Xm && (0, Hm.jsx)("span", {
          children: (0, Hm.jsx)(ex, {
            view: xm.view
          })
        })]
      }, xm.view.key)
    }

    function Vx(mm) {
      let {
        icon: xm,
        text: Qm
      } = mm;
      return (0, Hm.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Hm.jsx)(cx, {
          icon: xm,
          className: "FortsStepBadge"
        }), (0, Hm.jsx)("span", {
          children: Qm
        })]
      })
    }
    var Dx = Qm(65873),
      ux = Qm(65875);

    function Px(mm) {
      let {
        store: xm,
        roundOver: Qm
      } = mm;
      const {
        t: am
      } = (0, Vm.A)(), {
        wire: Xm,
        startsAt: Om
      } = (0, um.h)(wm, xm.board), [nm, gm, , Ym, , cm] = Xm, Km = Ym > 0;
      return !nm || Qm && !Km ? null : (0, Hm.jsx)(Dx.b, {
        status: (0, Hm.jsx)(ux.e, {
          waiting: Km,
          waitingFor: Ym,
          startsAt: Om,
          lead: (0, Hm.jsxs)(Hm.Fragment, {
            children: [nm, gm && (0, Hm.jsx)("span", {
              className: "FortsNewMap",
              children: am("clientGameLobby:new")
            })]
          }),
          children: cm ? (0, Hm.jsx)(Jx, {
            prize: cm
          }) : void 0
        }),
        cards: null
      })
    }

    function tx(mm) {
      let {
        store: xm
      } = mm;
      const {
        t: Qm
      } = (0, Vm.A)(), am = (0, um.h)(wm, xm.board).wire[4];
      return 0 === am.length ? null : (0, Hm.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, Hm.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Hm.jsx)(ax, {
            className: "FortsStarBoardIcon"
          }), Qm("snowballFortsHud:starBoard")]
        }), am.map(((mm, xm) => {
          let [Qm, am] = mm;
          return (0, Hm.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Hm.jsx)("b", {
              children: xm + 1
            }), (0, Hm.jsx)("span", {
              children: Qm
            }), (0, Hm.jsxs)("em", {
              children: ["\u2b50 ", am]
            })]
          }, Qm)
        })), (0, Hm.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Qm("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function Jx(mm) {
      let {
        prize: [xm, Qm]
      } = mm;
      const {
        t: am
      } = (0, Vm.A)();
      return xm >= Qm ? (0, Hm.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, Hm.jsx)(Qx, {
          className: "FortsPrizeIcon"
        }), am("snowballFortsHud:prizeEarned")]
      }) : (0, Hm.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, Hm.jsx)(Qx, {
          className: "FortsPrizeIcon"
        }), (0, Hm.jsx)("span", {
          children: am("snowballFortsHud:prizeGoal", {
            target: Qm
          })
        }), (0, Hm.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, Hm.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, Hm.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: xm / Qm * 100 + "%"
              }
            })
          }), (0, Hm.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [xm, "/", Qm]
          })]
        })]
      })
    }
    const Ax = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Zx(mm) {
      let {
        store: xm
      } = mm;
      const {
        t: Qm
      } = (0, Vm.A)(), am = (0, um.h)(Nm, xm.item), Xm = (0, tm.c)(am.endsAt);
      if (!am.item || Xm <= 0) return null;
      const Om = gm[am.item];
      return (0, Hm.jsxs)("div", {
        className: Fm()("FortsItemChip", `Item-${am.item}`),
        children: [(0, Hm.jsx)(cx, {
          icon: am.item,
          className: "FortsItemBadge"
        }), (0, Hm.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Hm.jsxs)("div", {
            className: "FortsItemName",
            children: [Qm(Wm[am.item]), Om > 0 && (0, Hm.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Om
              }, ((mm, xm) => (0, Hm.jsx)("i", {
                className: Fm()({
                  Spent: xm >= am.charges
                })
              }, xm)))
            })]
          }), (0, Hm.jsx)("div", {
            className: "FortsItemHint",
            children: Qm(Ax[am.item])
          }), (0, Hm.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Hm.jsx)("i", {
              style: {
                animationDuration: `${am.ms}ms`,
                animationDelay: `${Math.round(1e3*Xm-am.ms)}ms`
              }
            })
          })]
        })]
      }, `${am.item}${am.endsAt}`)
    }
    const kx = (0, Ym.forwardRef)((function(mm, xm) {
        let {
          item: Qm
        } = mm;
        const {
          t: am
        } = (0, Vm.A)(), {
          Icon: Xm,
          fill: Om
        } = vx[Qm && Qm in vx ? Qm : "crate"];
        return (0, Hm.jsxs)("div", {
          ref: xm,
          className: "FortsMarker Kind-crate",
          children: [(0, Hm.jsx)("div", {
            className: `FortsCrateBadge Fill-${Om}`,
            children: (0, Hm.jsx)(Xm, {
              className: "FortsMarkerIcon"
            })
          }), (0, Hm.jsx)("span", {
            children: am(Qm && Qm in Wm ? Wm[Qm] : "snowballFortsHud:grab")
          })]
        })
      })),
      ox = "--fortsTopBarBottom",
      Sx = 2 * Math.PI * 15;

    function Tx(mm) {
      let {
        store: xm,
        reticle: Qm,
        markers: am
      } = mm;
      const Xm = (0, um.h)(dm, xm.round),
        Om = (0, um.h)(sm, xm.self),
        nm = (0, um.h)(Gm, xm.toasts),
        gm = (0, um.h)(fm, xm.markers),
        Ym = (0, um.h)(Um, xm.frozenBy),
        cm = "roundEnd" === (0, um.h)(hm, xm.roundEnd).wire[0],
        Km = "round" === Xm.wire[0] ? Xm.wire[1] : null,
        ym = yx(xm);
      return (0, Hm.jsxs)(Hm.Fragment, {
        children: [(0, Hm.jsx)(hx, {
          wire: gm,
          markers: am
        }), (0, Hm.jsx)(fx, {
          self: Om,
          frozenByName: Ym[0],
          markers: am
        }), (0, Hm.jsx)(Gx, {
          reticle: Qm
        }), Km && (0, Hm.jsx)(Fx, {
          shown: ym.shown,
          team: Km,
          close: ym.close
        }), (0, Hm.jsx)(nx, {
          store: xm
        }), (0, Hm.jsx)(Ux, {
          toast: nm.big,
          className: "FortsBig"
        }), !cm && (0, Hm.jsx)(rx, {
          round: Xm,
          markers: am,
          intro: ym.shown
        }), !Km && (0, Hm.jsx)(Px, {
          store: xm,
          roundOver: cm
        }), !Km && !cm && (0, Hm.jsx)(tx, {
          store: xm
        }), (0, Hm.jsxs)(bm.c, {
          children: [(0, Hm.jsx)(Zx, {
            store: xm
          }), (0, Hm.jsx)(Ux, {
            toast: nm.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const rx = (0, Ym.memo)((function(mm) {
      let {
        round: xm,
        markers: Qm,
        intro: am
      } = mm;
      const {
        t: Xm
      } = (0, Vm.A)(), [Om, nm] = (0, Ym.useState)(null), {
        top: gm
      } = (0, Dm.N)(Om), cm = "round" === xm.wire[0] ? xm.wire[5] : null;
      if ((0, Ym.useLayoutEffect)((() => {
          if (!Om) return;
          const mm = Om.querySelector(".FortsClock"),
            xm = () => {
              var xm, am;
              const Xm = (null !== mm && void 0 !== mm ? mm : Om).getBoundingClientRect().bottom;
              Qm.setTopBarBottom(Xm), Qm.refreshRootFont();
              const nm = null !== (xm = null === (am = Om.offsetParent) || void 0 === am ? void 0 : am.getBoundingClientRect().top) && void 0 !== xm ? xm : 0;
              document.documentElement.style.setProperty(ox, `${Math.ceil(Xm-nm)}px`)
            };
          xm();
          const am = new ResizeObserver(xm);
          return am.observe(Om), null === mm || void 0 === mm || mm.addEventListener("transitionend", xm), mm && am.observe(mm), () => {
            am.disconnect(), null === mm || void 0 === mm || mm.removeEventListener("transitionend", xm), Qm.setTopBarBottom(0), document.documentElement.style.removeProperty(ox)
          }
        }), [Om, gm, cm, Qm]), "round" !== xm.wire[0]) return null;
      const [, Km, ym, em, , bm] = xm.wire, um = ym / em * 100;
      return (0, Hm.jsxs)("div", {
        ref: nm,
        className: Fm()("FortsTopBar", `You-${Km}`, `Phase-${bm}`),
        style: null === gm ? void 0 : {
          top: gm
        },
        children: [(0, Hm.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Hm.jsx)(mx, {
            className: "FortsCrestIcon"
          }), (0, Hm.jsx)("span", {
            children: Xm("snowballFortsHud:ice")
          }), "Ice" === Km && (0, Hm.jsx)("em", {
            children: Xm("snowballFortsHud:you")
          })]
        }), (0, Hm.jsx)(dx, {
          team: "Ice",
          rows: ym,
          leading: 2 * ym > em,
          move: xm.move
        }), (0, Hm.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Hm.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${um}%`
            }
          }), (0, Hm.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${um}%`
            }
          }, ym)]
        }), (0, Hm.jsx)(dx, {
          team: "Snow",
          rows: em - ym,
          leading: 2 * ym < em,
          move: xm.move
        }), (0, Hm.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Hm.jsx)(xx, {
            className: "FortsCrestIcon"
          }), (0, Hm.jsx)("span", {
            children: Xm("snowballFortsHud:snow")
          }), "Snow" === Km && (0, Hm.jsx)("em", {
            children: Xm("snowballFortsHud:you")
          })]
        }), (0, Hm.jsx)(sx, {
          round: xm
        }), (0, Hm.jsx)(bx, {
          shown: am,
          team: Km
        })]
      })
    }));

    function dx(mm) {
      var xm, Qm;
      let {
        team: am,
        rows: Xm,
        leading: Om,
        move: nm
      } = mm;
      const gm = (null === nm || void 0 === nm ? void 0 : nm.gainer) === am ? nm : null,
        [cm, Km] = (0, Ym.useState)(null !== (xm = null === gm || void 0 === gm ? void 0 : gm.key) && void 0 !== xm ? xm : 0),
        ym = null !== gm && gm.key !== cm;
      return (0, Hm.jsxs)("div", {
        className: Fm()("FortsRowsHeld", am, {
          Leading: Om
        }),
        children: [(0, Hm.jsx)("b", {
          className: Fm()({
            Gained: ym
          }),
          children: Xm
        }, `rows${null!==(Qm=null===gm||void 0===gm?void 0:gm.key)&&void 0!==Qm?Qm:0}`), ym && (0, Hm.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            Km(gm.key)
          },
          children: ["+", gm.rows]
        }, `gain${gm.key}`)]
      })
    }

    function sx(mm) {
      let {
        round: xm
      } = mm;
      const {
        t: Qm
      } = (0, Vm.A)(), am = Math.max(0, Math.ceil((0, tm.c)(xm.endsAt)));
      if ("round" !== xm.wire[0]) return null;
      const Xm = xm.wire[5],
        Om = "starting" === Xm ? Math.ceil(xm.wire[4] / 1e3) : am,
        nm = "starting" !== Xm && am <= 10;
      return (0, Hm.jsxs)("div", {
        className: Fm()("FortsClock", {
          Urgent: nm
        }),
        children: ["blizzard" === Xm && (0, Hm.jsx)("span", {
          className: "FortsClockTag",
          children: Qm("snowballFortsHud:blizzard")
        }), "suddenDeath" === Xm && (0, Hm.jsx)("span", {
          className: "FortsClockTag",
          children: Qm("snowballFortsHud:suddenDeath")
        }), (0, Hm.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Om / 60), ":", String(Om % 60).padStart(2, "0")]
        }, nm ? Om : "time")]
      })
    }
    const Gx = (0, Ym.memo)((function(mm) {
      let {
        reticle: xm
      } = mm;
      return (0, Hm.jsxs)("div", {
        className: "FortsReticle",
        ref: xm.bindElement,
        children: [(0, Hm.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Hm.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Hm.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Sx
            }
          }), (0, Hm.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Hm.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Hm.jsx)(mx, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function fx(mm) {
      let {
        self: xm,
        frozenByName: Qm,
        markers: am
      } = mm;
      const {
        t: Xm
      } = (0, Vm.A)(), Om = (0, tm.c)(xm.frozenEndsAt), nm = 0 !== xm.frozenEndsAt && Om > 0, gm = (0, tm.c)(xm.protectedEndsAt) > 0 && 0 !== xm.protectedEndsAt;
      return (0, Pm.b)("FortsStateFrozen", nm), nm ? (0, Hm.jsxs)("div", {
        className: Fm()("FortsFrozen", {
          Thawing: xm.thawing
        }),
        children: [(0, Hm.jsx)("div", {
          className: "FortsFrost"
        }), (0, Hm.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Hm.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Hm.jsx)(mx, {
              className: "FortsFrozenIcon"
            }), Xm("snowballFortsHud:frozen")]
          }), Qm && (0, Hm.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Hm.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: am.bindArrow,
              children: "\u25b2"
            }), Xm("snowballFortsHud:frozenBy", {
              name: Rm(Qm)
            })]
          }), (0, Hm.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Hm.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Hm.jsx)("i", {
                style: {
                  animationDuration: `${xm.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Om-xm.frozenMs)}ms`
                }
              }, xm.frozenEndsAt)
            }), (0, Hm.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Om)
            })]
          }), (0, Hm.jsx)("div", {
            className: "FortsFrozenHint",
            children: xm.thawing ? Xm("snowballFortsHud:thawing") : Xm("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : gm ? (0, Hm.jsx)("div", {
        className: "FortsSafe",
        children: Xm("snowballFortsHud:safe")
      }) : null
    }
    const hx = (0, Ym.memo)((function(mm) {
      let {
        wire: xm,
        markers: Qm
      } = mm;
      const {
        t: am
      } = (0, Vm.A)();
      return (0, Hm.jsxs)("div", {
        ref: Qm.bindRoot,
        className: "FortsMarkers",
        children: [(0, Hm.jsxs)("div", {
          ref: Qm.bindThawBar,
          className: "FortsThawBar",
          children: [(0, Hm.jsx)("span", {
            children: am("snowballFortsHud:thawingFriend")
          }), (0, Hm.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, Hm.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, Hm.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, Hm.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: xm.map(((mm, xm) => {
            let [am] = mm;
            return "frozenFriend" === am ? (0, Hm.jsxs)("g", {
              ref: Qm.bindRing(xm),
              children: [(0, Hm.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, Hm.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${am}${xm}`) : null
          }))
        }), xm.map(((mm, xm) => {
          let [Xm, , , , , , Om] = mm;
          return "crate" === Xm ? (0, Hm.jsx)(kx, {
            ref: Qm.bindMarker(xm),
            item: null !== Om && void 0 !== Om ? Om : ""
          }, `${Xm}${xm}`) : "present" === Xm ? (0, Hm.jsxs)("div", {
            ref: Qm.bindMarker(xm),
            className: "FortsMarker Kind-present",
            children: [(0, Hm.jsx)(Qx, {
              className: "FortsMarkerIcon"
            }), (0, Hm.jsx)("span", {
              children: am("snowballFortsHud:grab")
            })]
          }, `${Xm}${xm}`) : (0, Hm.jsxs)("div", {
            ref: Qm.bindMarker(xm),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, Hm.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, Hm.jsx)(mx, {
                className: "FortsMarkerIcon"
              }), (0, Hm.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, Hm.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, Hm.jsx)("span", {
              className: "FortsThawOut",
              children: am("snowballFortsHud:thaw")
            }), (0, Hm.jsx)("span", {
              className: "FortsThawBlocked",
              children: am("snowballFortsHud:thawBlocked")
            }), (0, Hm.jsxs)("span", {
              className: "FortsThawIn",
              children: [am("snowballFortsHud:thawStay"), " ", (0, Hm.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${Xm}${xm}`)
        }))]
      })
    }));

    function Ux(mm) {
      let {
        toast: xm,
        className: Qm
      } = mm;
      const {
        t: am
      } = (0, Vm.A)(), Xm = function(mm) {
        const [, xm] = (0, Ym.useState)(0);
        (0, Ym.useEffect)((() => {
          if (!mm) return;
          const Qm = [mm.until, mm.until + km].map((mm => window.setTimeout((() => {
            xm((mm => mm + 1))
          }), Math.max(0, mm - performance.now()))));
          return () => {
            for (const mm of Qm) window.clearTimeout(mm)
          }
        }), [mm]);
        const Qm = performance.now();
        if (!mm || Qm >= mm.until + km) return "hidden";
        return Qm >= mm.until ? "leaving" : "shown"
      }(xm);
      if ("hidden" === Xm || !xm) return null;
      const [, Om, nm, , gm] = xm.wire, {
        title: cm,
        detail: Km
      } = function(mm, xm) {
        switch (xm[0]) {
          case "countdown":
            return {
              title: String(xm[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: mm(qm[xm[1]].title), detail: mm("snowballFortsHud:toastMomentSoon", {
                seconds: xm[2]
              })
            };
          case "moment":
            return {
              title: mm(qm[xm[1]].title), detail: mm(qm[xm[1]].detail)
            };
          case "modifier": {
            const Qm = jm[xm[1]];
            return {
              title: mm("snowballFortsHud:toastModifier", {
                name: mm(Qm.name)
              }),
              detail: mm(Qm.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: mm("streakLost" === xm[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: mm("snowballFortsHud:toastStreakEnded", {
                by: Rm(xm[1]),
                name: Rm(xm[2]),
                rows: xm[3]
              })
            };
          case "streakYou":
            return {
              title: mm("snowballFortsHud:toastStreakYou", {
                count: xm[1]
              }), detail: mm("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: xm[1] ? mm("snowballFortsHud:toastCrateFor", {
                team: mm(im[xm[1]])
              }) : mm("snowballFortsHud:toastCrateDrop"), detail: mm(xm[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: mm("snowballFortsHud:toastAlreadyHaveItem", {
                item: mm(Wm[xm[1]])
              }), detail: mm("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: mm(Lm[xm[0]], {
                item: mm(Wm[xm[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: mm("snowballFortsHud:toastEnemyHasItem", {
                name: Rm(xm[1]),
                item: mm(Wm[xm[2]])
              }), detail: mm("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === xm[1] ? mm("snowballFortsHud:toastMistletoeThawedOne") : mm("snowballFortsHud:toastMistletoeThawedMany", {
                count: xm[1]
              }), detail: mm("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return xm[2] ? {
              title: mm("snowballFortsHud:toastPresentForYou"),
              detail: mm("snowballFortsHud:toastPresentGrab", {
                rows: xm[3]
              })
            } : {
              title: mm("snowballFortsHud:toastPresentFor", {
                team: mm(im[xm[1]])
              }),
              detail: mm("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: mm("snowballFortsHud:toastGotPresent"), detail: mm("snowballFortsHud:toastPresentMoves", {
                rows: xm[1]
              })
            };
          case "almostThere":
            return {
              title: mm("snowballFortsHud:toastAlmostThere"), detail: mm("snowballFortsHud:toastPushInto", {
                team: mm(im[xm[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Qm, am] = Cm[xm[0]];
            return {
              title: mm(Qm, {
                name: Rm(xm[1])
              }),
              detail: mm(am)
            }
          }
          default: {
            const [Qm, am] = zm[xm[0]];
            return {
              title: mm(Qm),
              detail: am ? mm(am) : ""
            }
          }
        }
      }(am, Om), ym = (0, Hm.jsxs)("div", {
        className: Fm()(Qm, `Tone-${nm}`, {
          Leaving: "leaving" === Xm,
          HasIcon: !!gm
        }),
        children: [(0, Hm.jsx)(cx, {
          icon: gm,
          className: `${Qm}Badge`
        }), (0, Hm.jsxs)("div", {
          className: `${Qm}Text`,
          children: [(0, Hm.jsx)("div", {
            className: `${Qm}Title`,
            children: cm
          }), Km && (0, Hm.jsx)("div", {
            className: `${Qm}Detail`,
            children: Km
          })]
        })]
      }, xm.key);
      return "FortsPlate" === Qm ? (0, Hm.jsx)("div", {
        className: Fm()("FortsPlateWrap", {
          Leaving: "leaving" === Xm
        }),
        children: ym
      }, xm.key) : ym
    }
    var Nx = Qm(65959),
      wx = Qm(66203);
    const Ix = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class Ex {
      constructor(mm, xm, Qm) {
        this.api = mm, this.localPlayerId = xm, this.store = Qm, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Bx(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = mm => {
          this.bar = mm ? {
            root: mm,
            fill: mm.querySelector(".FortsThawBarFill"),
            seconds: mm.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = mm => {
          this.root = mm, this.shownSelfFrozen = !1
        }, this.bindArrow = mm => {
          this.arrow = mm, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.lD = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Bx()
        }, window.addEventListener("resize", this.lD)
      }
      bindMarker(mm) {
        let xm = this.refs.get(mm);
        return xm || (xm = xm => {
          this.shownFlags.delete(mm), this.shownEdgeDeg.delete(mm), xm ? this.markers.set(mm, {
            marker: xm,
            meter: xm.querySelector(".FortsThawMeterFill"),
            seconds: xm.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(mm)
        }, this.refs.set(mm, xm)), xm
      }
      bindRing(mm) {
        let xm = this.ringRefs.get(mm);
        return xm || (xm = xm => {
          xm ? this.rings.set(mm, {
            group: xm,
            paths: [...xm.querySelectorAll("path")]
          }) : this.rings.delete(mm)
        }, this.ringRefs.set(mm, xm)), xm
      }
      setTopBarBottom(mm) {
        this.topBarBottom = mm
      }
      refreshRootFont() {
        this.rootFontPx = Bx()
      }
      frame(mm) {
        const xm = (50 - mm.screenBandPct.y) / 100 * this.viewport.height,
          Qm = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + xm
          },
          am = this.api.checkValid(this.localPlayerId) ? this.api.gJ(this.localPlayerId) : null,
          Xm = performance.now(),
          nm = this.store.self.frozenEndsAt > Xm;
        this.root && nm !== this.shownSelfFrozen && (this.shownSelfFrozen = nm, this.root.classList.toggle("SelfFrozen", nm)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((mm => {
          let [xm] = mm;
          return "frozenFriend" === xm
        })).length));
        let gm = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Ym = (this.touch ? 3 : 2.5) * this.rootFontPx,
          cm = this.store.markers.map(((mm, xm) => xm)).sort(((mm, xm) => {
            var Qm, am;
            return (null !== (Qm = Ix[this.store.markers[mm][0]]) && void 0 !== Qm ? Qm : 9) - (null !== (am = Ix[this.store.markers[xm][0]]) && void 0 !== am ? am : 9)
          }));
        for (const Km of cm) {
          const [xm, cm, ym, em, Fm, bm] = this.store.markers[Km], Vm = this.markers.get(Km);
          if (!Vm) continue;
          this.target[0] = cm, this.target[1] = ym + 3.3, this.target[2] = em;
          const Dm = mm.projectWorldPosToViewport(this.target),
            um = null !== Dm && void 0 !== Dm ? Dm : mm.projectWorldPosToScreenPos(this.target),
            Pm = (0, wx.c)({
              x: um.x,
              y: um.y,
              text: Dm
            }, Qm, this.viewport),
            tm = !Dm || Pm.x !== um.x || Pm.y !== um.y;
          if (tm && this.touch && Pm.y > 55 && (Pm.x = Math.min(Pm.x, 78)), tm) {
            this.spreadOnEdge(Pm);
            const mm = Math.round(180 * Math.atan2((Pm.y - 50) / 100 * this.viewport.height, (Pm.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Km) !== mm && (this.shownEdgeDeg.set(Km, mm), Vm.marker.style.setProperty("--edgeDeg", 5 * mm + "deg"))
          }
          tm || this.spreadOnScreen(Pm);
          const Jm = !tm && Math.hypot((Pm.x - 50) / 100 * this.viewport.width, (Pm.y - 50) / 100 * this.viewport.height) < Ym;
          if (this.showFlags(Km, Vm.marker, tm, Jm), (0, Nx.d)(Vm.marker, Math.round(100 * Pm.x) / 100, Math.round(100 * Pm.y) / 100), "frozenFriend" === xm) {
            const xm = am && !nm ? Math.hypot(am[0] - cm, am[2] - em) : 1 / 0,
              Qm = this.runThaw(Km, Vm, xm <= Om, Fm, bm, Xm);
            xm <= Om && (gm = Math.max(gm, Qm)), this.drawRing(Km, mm, cm, ym, em, xm)
          }
        }
        this.showBar(gm), this.turnArrow(mm.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.lD), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(mm, xm, Qm, am, Xm, Om) {
        let gm = this.thaw.get(mm);
        gm || (gm = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(mm, gm)), Qm && !gm.inRange && (gm.enteredAt = Om);
        let Ym = 0;
        var cm;
        (Xm && (Ym = am + (Om - this.store.markersAt) / nm * 100), Qm && (Ym = Math.max(Ym, (Om - gm.enteredAt) / nm * 100)), Ym = Qm || Xm ? Math.min(100, Math.max(Ym, gm.shownPct)) : 0, Qm !== gm.inRange && (gm.inRange = Qm, xm.marker.classList.toggle("InRange", Qm)), Math.round(Ym) !== Math.round(gm.shownPct)) && (null === (cm = xm.meter) || void 0 === cm || cm.style.setProperty("stroke-dashoffset", String(100 - Math.round(Ym))));
        gm.shownPct = Ym;
        const Km = px(Ym);
        return xm.seconds && Km !== gm.seconds && (gm.seconds = Km, xm.seconds.textContent = Km), Ym
      }
      showFlags(mm, xm, Qm, am) {
        const Xm = (Qm ? 1 : 0) | (am ? 2 : 0);
        this.shownFlags.get(mm) === Xm && this.shownMarkerEls.get(mm) === xm || (this.shownFlags.set(mm, Xm), this.shownMarkerEls.set(mm, xm), xm.classList.toggle("AtEdge", Qm), xm.classList.toggle("NearCentre", am))
      }
      spreadOnScreen(mm) {
        const {
          width: xm,
          height: Qm
        } = this.viewport;
        for (let am = 0; am < 4; am++) {
          const am = this.screenPlaced.find((am => Math.hypot((am.x - mm.x) / 100 * xm, (am.y - mm.y) / 100 * Qm) < 52));
          if (!am) break;
          const Xm = mm.x >= am.x ? 1 : -1;
          mm.x = Math.max(2, Math.min(98, am.x + Xm * (60 / xm) * 100))
        }
        this.screenPlaced.push({
          x: mm.x,
          y: mm.y
        })
      }
      spreadOnEdge(mm) {
        const {
          width: xm,
          height: Qm
        } = this.viewport, am = Math.abs(mm.x - 50) / 100 >= Math.abs(mm.y - 50) / 100 - .001 && (mm.x < 10 || mm.x > 90);
        for (let Xm = 0; Xm < 6; Xm++) {
          if (!this.edgePlaced.some((am => Math.hypot((am.x - mm.x) / 100 * xm, (am.y - mm.y) / 100 * Qm) < 48))) break;
          am ? mm.y = Math.min(90, mm.y + 48 / Qm * 100) : mm.x = Math.min(90, mm.x + 48 / xm * 100)
        }
        this.edgePlaced.push({
          x: mm.x,
          y: mm.y
        })
      }
      showBar(mm) {
        var xm;
        if (!this.bar) return;
        const Qm = Math.round(mm);
        if (Qm === this.barShownPct) return;
        const am = Qm >= 0;
        if (am !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", am), this.barShownPct = Qm, Qm < 0) return;
        null === (xm = this.bar.fill) || void 0 === xm || xm.style.setProperty("transform", `scaleX(${Qm/100})`);
        const Xm = px(mm);
        this.bar.seconds && Xm !== this.barSeconds && (this.barSeconds = Xm, this.bar.seconds.textContent = Xm)
      }
      keepThawFor(mm) {
        mm !== this.shownCount && (this.shownCount = mm, this.thaw.clear())
      }
      drawRing(mm, xm, Qm, am, Xm, nm) {
        var gm;
        const Ym = this.rings.get(mm);
        if (!Ym) return;
        const cm = nm <= Om;
        Ym.group.classList.contains("InRange") !== cm && Ym.group.classList.toggle("InRange", cm);
        let Km = "";
        if (nm <= 24) {
          let mm = !1;
          for (let nm = 0; nm <= 40; nm++) {
            const gm = nm / 40 * Math.PI * 2;
            this.target[0] = Qm + Math.cos(gm) * Om, this.target[1] = am + .06, this.target[2] = Xm + Math.sin(gm) * Om;
            const Ym = xm.projectWorldPosToViewport(this.target);
            Ym ? (Km += `${mm?"L":"M"}${Ym.x.toFixed(2)} ${Ym.y.toFixed(2)}`, mm = !0) : mm = !1
          }
        }
        if ((null === (gm = Ym.paths[0]) || void 0 === gm ? void 0 : gm.getAttribute("d")) !== Km)
          for (const Om of Ym.paths) Om.setAttribute("d", Km)
      }
      turnArrow(mm) {
        const [xm, Qm, am] = this.store.frozenBy;
        if (!this.arrow || !xm || !this.api.checkValid(this.localPlayerId)) return;
        const Xm = this.api.gJ(this.localPlayerId),
          Om = Math.round(180 * (Math.atan2(Qm - Xm[0], am - Xm[2]) - mm) / Math.PI);
        Om !== this.shownArrowDeg && (this.shownArrowDeg = Om, this.arrow.style.transform = `rotate(${Om}deg)`)
      }
    }
    const Bx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      px = mm => `${Math.max(0,(100-mm)/100*1.5).toFixed(1)}s`;
    Qm(898).g.clientTicksPerSecond;
    var lx = Qm(39661);
    const Mx = "FortsHudActive";
    class ix {
      constructor(mm, xm, Qm) {
        this.api = mm, this.localPlayerId = xm, this.store = Qm, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = mm => {
          this.element = mm, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = mm => {
          let {
            duration: xm
          } = mm;
          if (!(xm >= 300) || !this.holdsLauncher()) return;
          const Qm = performance.now();
          this.firedAt = Qm, this.readyAt = Qm + xm, this.fireMs = xm
        }, this.onTouchEnd = mm => {
          const xm = mm.changedTouches[0];
          xm && mm.target instanceof HTMLCanvasElement && (this.tap = {
            x: xm.clientX,
            y: xm.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(Mx), this.barToken = Jm.k.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const mm = this.element;
        if (!mm) return;
        const xm = performance.now(),
          Qm = this.store.self.frozenEndsAt > xm,
          am = Math.max(0, this.readyAt - xm),
          Xm = Math.round(48 * (1 - Math.min(1, am / this.fireMs))) / 48;
        Xm !== this.shownFill && (this.shownFill = Xm, mm.style.setProperty("--fortsReload", String(Xm)));
        const Om = 0 === am;
        Om !== this.shownReady && (Om && !1 === this.shownReady && !Qm && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Om, mm.classList.toggle("Ready", Om)), Qm !== this.shownFrozen && (this.shownFrozen = Qm, mm.classList.toggle("Frozen", Qm));
        const nm = (0, lx.b)();
        nm !== this.shownTapAim && (this.shownTapAim = nm, mm.classList.toggle("TapAim", nm)), Om || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const gm = nm && this.tapPlaced && xm < this.tapShownUntil;
        gm !== this.shownTapVisible && (this.shownTapVisible = gm, mm.classList.toggle("TapShown", gm))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const mm = performance.now();
        if (!(this.store.self.frozenEndsAt > mm) && this.holdsLauncher()) {
          if ((0, lx.b)()) {
            if (mm - this.tap.at > 150) return;
            this.placeAtTap()
          }
          mm >= this.readyAt - 50 || mm - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const mm of this.timers.values()) window.clearTimeout(mm);
        Jm.k.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(Mx), this.element = null
      }
      holdsLauncher() {
        var mm;
        return "Snowball Launcher" === (null === (mm = this.api.yI(this.localPlayerId)) || void 0 === mm ? void 0 : mm.name)
      }
      placeAtTap() {
        const mm = this.element;
        mm && (this.tapPlaced = !0, mm.style.setProperty("--fortsTapX", `${this.tap.x}px`), mm.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(mm, xm) {
        const Qm = this.element;
        Qm && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + xm), Qm.classList.remove(mm), Qm.offsetWidth, Qm.classList.add(mm), window.clearTimeout(this.timers.get(mm)), this.timers.set(mm, window.setTimeout((() => {
          Qm.classList.remove(mm)
        }), xm)))
      }
    }
    class Wx {
      constructor(mm) {
        this.api = mm, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(mm, xm) {
        const Qm = document.createElement("div");
        Qm.className = "FortsSplat Froze", Qm.hidden = !0;
        for (let Xm = 0; Xm < 8; Xm++) {
          const mm = document.createElement("i");
          mm.style.rotate = 45 * Xm + "deg", Qm.append(mm)
        }
        const am = document.createElement("b");
        am.textContent = "FROZEN!", Qm.append(am), this.root.append(Qm), this.splats.push({
          element: Qm,
          victimId: mm,
          feet: xm,
          until: performance.now() + 800
        })
      }
      frame(mm) {
        if (0 === this.splats.length) return;
        const xm = performance.now();
        this.splats = this.splats.filter((Qm => {
          var am;
          if (xm >= Qm.until) return Qm.element.remove(), !1;
          const Xm = null !== (am = this.api.getPositionView(Qm.victimId)) && void 0 !== am ? am : Qm.feet;
          this.target[0] = Xm[0], this.target[1] = Xm[1] + 1.1, this.target[2] = Xm[2];
          const Om = mm.projectWorldPosToViewport(this.target);
          return (0, Nx.g)(Qm.element, !Om), Om && (0, Nx.d)(Qm.element, Om.x, Om.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const jx = {
      ...ym.h,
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
    const qx = function(mm, xm, Qm, am) {
      let {
        localPlayerId: Xm
      } = am;
      const Om = new Mm;
      let nm = null,
        gm = null,
        ym = null,
        em = null,
        Fm = null;
      return {
        onCreate: mm => {
          nm = new ix(mm, Xm, Om), gm = new Ex(mm, Xm, Om), ym = new Wx(mm), em = new Km.d(mm, jx), Fm = (0, cm.P)((0, Ym.createElement)(Tx, {
            store: Om,
            reticle: nm,
            markers: gm
          }))
        },
        onClose: () => {
          var mm, xm, Qm, am, Xm;
          null === (mm = Fm) || void 0 === mm || mm(), null === (xm = nm) || void 0 === xm || xm.dispose(), nm = null, null === (Qm = gm) || void 0 === Qm || Qm.dispose(), gm = null, null === (am = ym) || void 0 === am || am.dispose(), ym = null, null === (Xm = em) || void 0 === Xm || Xm.dispose(), em = null, Om.dispose()
        },
        onAfterRender: (mm, xm) => {
          var Qm, am, Xm, Ym;
          null === (Qm = nm) || void 0 === Qm || Qm.frame(), null === (am = gm) || void 0 === am || am.frame(xm), null === (Xm = ym) || void 0 === Xm || Xm.frame(xm), null === (Ym = em) || void 0 === Ym || Ym.onAfterRender(xm.cameraPosition, function(mm) {
            const xm = mm.round.wire;
            return "round" !== xm[0] ? 0 : "blizzard" === xm[5] || "suddenDeath" === xm[5] ? 1 : .25
          }(Om))
        },
        onPlayerClick: mm => {
          var xm;
          mm === Xm && (null === (xm = nm) || void 0 === xm || xm.clicked())
        },
        onReceivedMessageFromServer: (mm, xm) => {
          switch (mm) {
            case "fortsRound":
              Om.receiveRound(xm);
              break;
            case "fortsSelf":
              Om.receiveSelf(xm);
              break;
            case "fortsToast":
              Om.receiveToast(xm);
              break;
            case "fortsIntro":
              Om.receiveIntro(xm);
              break;
            case "fortsHit": {
              var Qm, am;
              const [mm, Xm, Om, gm] = xm;
              null === (Qm = nm) || void 0 === Qm || Qm.hit(), null === (am = ym) || void 0 === am || am.add(mm, [Xm, Om, gm]);
              break
            }
            case "fortsFrozenBy":
              Om.receiveFrozenBy(xm);
              break;
            case "fortsMarkers":
              Om.receiveMarkers(xm);
              break;
            case "fortsBoard":
              Om.receiveBoard(xm);
              break;
            case "fortsItem":
              Om.receiveItem(xm);
              break;
            case "fortsRoundEnd":
              Om.receiveRoundEnd(xm)
          }
        }
      }
    }
  },
  65747: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      g: () => gm,
      h: () => Xm
    });
    const am = 1 / .6;

    function Xm(mm, xm, Qm) {
      return {
        at: mm,
        colours: [xm, Qm],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Om = {
      kind: "smokePuff"
    };

    function nm(mm) {
      const [
        [xm, Qm, am],
        [Xm, Om, nm]
      ] = mm.colours, [gm, Ym] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, cm = {
        minColor: [xm, Qm, am, gm],
        maxColor: [Xm, Om, nm, Ym]
      }, Km = [{
        timeFraction: 0,
        ...cm
      }];
      return mm.hold && Km.push({
        timeFraction: mm.hold,
        ...cm
      }), Km.push({
        timeFraction: 1,
        minColor: [xm, Qm, am, 0],
        maxColor: [Xm, Om, nm, 0]
      }), Km
    }
    class gm {
      constructor(mm, xm, Qm) {
        this.style = mm, this.capacity = xm, this.half = Qm, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(mm, xm, Qm) {
        var am;
        let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Qm === this.lastFrame) return !1;
        if (this.lastFrame = Qm, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Om = null !== (am = this.particles) && void 0 !== am ? am : this.make(mm, xm, Qm);
        return Om && (Om.moveTo(xm, this.half), Om.emit(Xm)), !0
      }
      make(mm, xm, Qm) {
        if (Qm - this.failedFrame < this.retryFrames && Qm >= this.failedFrame) return null;
        const Xm = mm.createParticles(function(mm, xm) {
          var Qm, Xm;
          return {
            texture: null !== (Qm = mm.texture) && void 0 !== Qm ? Qm : mm.soft ? Om : "square_particle",
            capacity: xm,
            minLifeTime: mm.life[0] / am,
            maxLifeTime: mm.life[1] / am,
            minEmitPower: mm.power[0] * am,
            maxEmitPower: mm.power[1] * am,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            emitRate: 0,
            gravity: [0, mm.lift * am * am, 0],
            dir1: [-mm.spread, 1, -mm.spread],
            dir2: [mm.spread, 1, mm.spread],
            colorGradients: mm.ramp ? (Xm = mm.ramp, Xm.map((mm => {
              let {
                at: xm,
                colours: [
                  [Qm, am, Xm],
                  [Om, nm, gm]
                ],
                alpha: Ym
              } = mm;
              return {
                timeFraction: xm,
                minColor: [Qm, am, Xm, Ym],
                maxColor: [Om, nm, gm, Ym]
              }
            }))) : nm(mm),
            blendMode: mm.blendMode,
            shrinkFrom: mm.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: xm,
          half: this.half
        });
        return Xm.isLive() ? (this.retryFrames = 0, this.particles = Xm, Xm) : (Xm.dispose(), this.failedFrame = Qm, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66289: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(89);
    class Xm {
      constructor(mm, xm) {
        this.api = mm, this.style = xm, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, am.isMobile)() ? xm.touch : xm.desktop;
        const {
          half: Qm,
          low: Xm,
          high: Om
        } = xm.box;
        this.boxHalfExtents = [Qm, (Om - Xm) / 2, Qm]
      }
      onAfterRender(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Qm = performance.now(),
          am = 0 === this.lastMs ? 0 : Math.min(Qm - this.lastMs, 250) / 1e3;
        this.lastMs = Qm;
        const {
          half: Xm,
          low: Om,
          high: nm
        } = this.style.box, gm = Math.hypot(mm[0] - this.last[0], mm[1] - this.last[1], mm[2] - this.last[2]) > Xm;
        if (this.last[0] = mm[0], this.last[1] = mm[1], this.last[2] = mm[2], gm && this.dispose(), (gm || Qm >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Qm + 250, this.roofed = this.hasRoof(mm)), !this.api.particlesEnabled()) return void this.dispose();
        const Ym = this.tier.perS * xm;
        if (this.roofed || Ym <= 0) return void(this.budget = 0);
        const cm = this.at;
        let Km;
        cm[0] = mm[0], cm[1] = mm[1] + (Om + nm) / 2, cm[2] = mm[2], this.system ? (this.budget = Math.min(this.budget + Ym * am, Ym / 4), Km = Math.floor(this.budget), this.budget -= Km) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: cm,
          half: this.boxHalfExtents
        }), Km = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Km > 0 && (this.system.moveTo(cm, this.boxHalfExtents), this.system.emit(Km))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var mm;
        null === (mm = this.system) || void 0 === mm || mm.dispose(), this.system = null
      }
      hasRoof(mm) {
        let [xm, Qm, am] = mm;
        const Xm = Math.floor(xm),
          Om = Math.floor(am);
        let nm = 0;
        for (let gm = Math.floor(Qm) + 1; gm <= Math.floor(Qm) + this.style.box.high; gm++)
          if (nm = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Xm, gm, Om)) ? nm + 1 : 0, nm >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66293: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym,
      h: () => Ym
    });
    var am = Qm(4797),
      Xm = Qm(65747);

    function Om(mm, xm, Qm, am) {
      let [Xm, Om, nm] = mm;
      return [{
        timeFraction: 0,
        minColor: [Xm, Om, nm, 0]
      }, {
        timeFraction: Qm,
        minColor: [Xm, Om, nm, xm]
      }, {
        timeFraction: am,
        minColor: [Xm, Om, nm, xm]
      }, {
        timeFraction: 1,
        minColor: [Xm, Om, nm, 0]
      }]
    }
    const nm = [8, 12],
      gm = .3,
      Ym = {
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
          minLifeTime: nm[0] / Xm.c,
          maxLifeTime: nm[1] / Xm.c,
          minEmitPower: 1.1 * Xm.c * .8,
          maxEmitPower: 1.1 * Xm.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [gm, -1, gm],
          colorGradients: Om([245, 250, 255], .9, .12, .85),
          blendMode: am.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      cm = [.9, 1.2],
      Km = [.04, .1],
      ym = {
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
          minLifeTime: cm[0] / Xm.c,
          maxLifeTime: cm[1] / Xm.c,
          minEmitPower: 14 * Xm.c * .9,
          maxEmitPower: 14 * Xm.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Km[0], -1, Km[0]],
          dir2: [Km[1], -1, Km[1]],
          colorGradients: Om([190, 210, 235], .6, .08, .9),
          blendMode: am.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  65959: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      g: () => Om
    });
    const am = new WeakMap;

    function Xm(mm) {
      let xm = am.get(mm);
      return xm || (xm = {
        hidden: mm.hidden,
        x: NaN,
        y: NaN
      }, am.set(mm, xm)), xm
    }

    function Om(mm, xm) {
      const Qm = Xm(mm);
      Qm.hidden !== xm && (Qm.hidden = xm, mm.hidden = xm)
    }

    function nm(mm, xm, Qm) {
      const am = Xm(mm);
      am.x === xm && am.y === Qm || (am.x = xm, am.y = Qm, mm.style.translate = `${xm}vw ${Qm}vh`)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);