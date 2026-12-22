export const id = 34;
export const ids = [34];
export const modules = {
  39380: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(73);

    function XI(II, LI) {
      (0, AI.useLayoutEffect)((() => {
        if (!LI) return;
        const eI = document.documentElement.classList;
        return eI.add(II), () => {
          eI.remove(II)
        }
      }), [II, LI])
    }
  },
  65836: (II, LI, eI) => {
    function AI(II, LI, eI) {
      var AI;
      const {
        width: XI,
        height: aI
      } = eI, KI = null !== (AI = II.text) && void 0 !== AI ? AI : II, SI = (KI.x / 100 - .5) * XI, fI = (KI.y / 100 - .5) * aI, GI = XI / 2 - LI.x;
      if (null !== II.text && Math.abs(SI) <= GI && fI >= LI.top - aI / 2 && fI <= aI / 2 - LI.bottom) return {
        x: KI.x,
        y: KI.y
      };
      const uI = Math.min(0 === SI ? 1 / 0 : GI / Math.abs(SI), fI > 0 ? (aI / 2 - LI.bottom) / fI : fI < 0 ? (LI.top - aI / 2) / fI : 1 / 0);
      return !Number.isFinite(uI) || uI < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + SI * uI / XI * 100,
        y: 50 + fI * uI / aI * 100
      }
    }
    eI.d(LI, {
      c: () => AI
    })
  },
  65460: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    const AI = 1e3;

    function XI(II, LI) {
      const eI = performance.now() + II;
      return 0 !== LI && Math.abs(eI - LI) < AI ? LI : eI
    }
  },
  66154: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => qL
    });
    let AI = function(II) {
      return II[II.Info = 0] = "Info", II[II.Own = 1] = "Own", II[II.Present = 2] = "Present", II[II.Urgent = 3] = "Urgent", II
    }({});
    const XI = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      aI = 2.5,
      KI = 1500,
      SI = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var fI = eI(73),
      GI = eI(4155),
      uI = eI(65925),
      yI = eI(65933),
      TI = eI(1309),
      HI = eI.n(TI),
      vI = eI(42380),
      cI = eI(1438),
      JI = eI(12858),
      BI = eI(1840),
      hI = eI(39380),
      pI = eI(42394),
      zI = eI(29),
      dI = eI(42),
      CI = eI(65460);
    const wI = 180,
      mI = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function UI(II, LI, eI) {
      const [, , ...AI] = II;
      return [LI, eI, ...AI]
    }

    function sI(II, LI, eI) {
      const AI = JSON.stringify(LI.wire[1]),
        XI = II.waiting.filter((II => JSON.stringify(II.wire[1]) !== AI)),
        aI = LI.wire[5],
        KI = XI.findIndex((II => II.wire[5] < aI)),
        SI = -1 === KI ? [...XI, LI] : [...XI.slice(0, KI), LI, ...XI.slice(KI)];
      if (SI.length > 4) {
        const II = SI[SI.length - 1].wire[5];
        SI.splice(SI.findIndex((LI => LI.wire[5] === II)), 1)
      }
      const {
        plate: fI
      } = II, GI = null !== fI && fI.until > eI ? {
        ...fI,
        until: Math.max(eI, Math.min(fI.until, II.plateShownAt + 1800))
      } : fI;
      return {
        ...II,
        plate: GI,
        waiting: SI
      }
    }

    function WI(II, LI) {
      let eI = II;
      if (eI.big && LI >= eI.big.until + wI && (eI = {
          ...eI,
          big: null
        }), eI.plate && LI < eI.plate.until + wI) return eI;
      const AI = eI.waiting.filter((II => LI - II.at < 8e3));
      if (0 === AI.length) return null === eI.plate && 0 === eI.waiting.length ? eI : {
        ...eI,
        plate: null,
        waiting: []
      };
      const [XI, ...aI] = AI, KI = aI.length > 0 ? Math.min(XI.wire[3], 1800) : XI.wire[3];
      return {
        ...eI,
        plate: {
          ...XI,
          until: LI + KI
        },
        plateShownAt: LI,
        waiting: aI
      }
    }
    const FI = "fortsRoundChanged",
      lI = "fortsSelfChanged",
      nI = "fortsToastChanged",
      DI = "fortsMarkersChanged",
      OI = "fortsRoundEndChanged",
      MI = "fortsFrozenByChanged",
      NI = "fortsItemChanged",
      ZI = "fortsBoardChanged",
      jI = "fortsIntroChanged",
      QI = ["", !1, 0, 0, [], null],
      iI = "snowballFortsHintsSeen";

    function VI() {
      var II;
      return null !== (II = dI.g.getItem(iI)) && void 0 !== II ? II : []
    }

    function EI(II) {
      var LI;
      const eI = II[1][0];
      return null !== (LI = XI.find((II => II === eI))) && void 0 !== LI ? LI : null
    }
    class xI {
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
        }, this.toasts = mI, this.intro = {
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
          wire: QI,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(II) {
        const LI = "round" === II[0] && "starting" !== II[5] ? (0, CI.d)(II[4], this.round.endsAt) : 0;
        this.round = {
          wire: II,
          endsAt: LI,
          move: this.lineMove(II)
        }, "round" === II[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === II[0] && this.receiveBoard(QI), zI.i.zy(FI, this.round, !0)
      }
      lineMove(II) {
        const LI = this.round.wire;
        if ("round" !== II[0] || "starting" === II[5]) return null;
        if ("round" !== LI[0] || "starting" === LI[5] || LI[2] === II[2]) return this.round.move;
        const eI = II[2] - LI[2],
          AI = eI > 0 ? "Ice" : "Snow",
          XI = Math.abs(eI),
          aI = performance.now(),
          KI = this.round.move,
          SI = (null === KI || void 0 === KI ? void 0 : KI.gainer) === AI && aI - this.moveAt < 100;
        return this.moveAt = aI, {
          gainer: AI,
          rows: SI ? KI.rows + XI : XI,
          key: ++this.moveKey
        }
      }
      receiveSelf(II) {
        let [, , LI, eI, AI] = II;
        const XI = performance.now(),
          aI = this.self.frozenEndsAt > XI;
        this.self = {
          frozenEndsAt: LI > 0 ? XI + LI : 0,
          frozenMs: LI > 0 ? aI ? this.self.frozenMs : LI : 1,
          thawing: eI,
          protectedEndsAt: AI > 0 ? XI + AI : 0
        }, zI.i.zy(lI, this.self, !0)
      }
      receiveToast(II) {
        const LI = this.unseenOnly(II);
        LI && this.setToasts(function(II, LI, eI, XI) {
          const aI = {
            wire: LI,
            key: eI,
            at: XI,
            until: XI + LI[3]
          };
          if ("big" === LI[0]) {
            if (LI[5] === AI.Urgent || XI - II.lastBigAt >= 15e3) {
              const {
                big: LI
              } = II;
              return WI({
                ...null !== LI && LI.until - XI > LI.wire[3] / 2 && LI.wire[5] !== AI.Urgent ? sI(II, {
                  ...LI,
                  at: XI,
                  wire: UI(LI.wire, "plate", LI.wire[1])
                }, XI) : II,
                big: aI,
                lastBigAt: XI
              }, XI)
            }
            return WI(sI(II, {
              ...aI,
              wire: UI(LI, "plate", LI[1])
            }, XI), XI)
          }
          return WI(sI(II, aI, XI), XI)
        }(this.toasts, LI, ++this.toastKey, performance.now()))
      }
      receiveIntro(II) {
        let [LI, eI, AI, XI] = II;
        this.intro = {
          map: LI,
          isNew: eI,
          modifier: AI,
          key: this.intro.key + 1,
          until: performance.now() + XI
        }, zI.i.zy(jI, this.intro, !0)
      }
      receiveMarkers(II) {
        this.markers = II, this.markersAt = performance.now(), zI.i.zy(DI, this.markers, !0)
      }
      receiveRoundEnd(II) {
        const LI = "roundEnd" === II[0] ? performance.now() + II[6] : 0;
        this.roundEnd = {
          wire: II,
          key: this.roundEnd.key + 1,
          closesAt: LI
        }, zI.i.zy(OI, this.roundEnd, !0)
      }
      receiveItem(II) {
        let [LI, eI, AI, XI] = II;
        this.item = {
          item: LI,
          charges: eI,
          endsAt: performance.now() + AI,
          ms: Math.max(1, XI)
        }, zI.i.zy(NI, this.item, !0)
      }
      receiveBoard(II) {
        this.board = {
          wire: II,
          startsAt: (0, CI.d)(II[2], this.board.startsAt)
        }, zI.i.zy(ZI, this.board, !0)
      }
      receiveFrozenBy(II) {
        this.frozenBy = II, zI.i.zy(MI, this.frozenBy, !0)
      }
      unseenOnly(II) {
        const LI = EI(II);
        return LI && VI().includes(LI) ? "warmGot" === LI ? UI(II, II[0], ["warmReady"]) : null : II
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(II) {
        var LI;
        window.clearTimeout(this.toastTimer);
        const {
          plate: eI
        } = II;
        eI && eI.key !== (null === (LI = this.toasts.plate) || void 0 === LI ? void 0 : LI.key) && function(II) {
          const LI = EI(II),
            eI = VI();
          LI && !eI.includes(LI) && dI.g.setItem(iI, [...eI, LI])
        }(eI.wire), II !== this.toasts && (this.toasts = II, zI.i.zy(nI, this.toasts, !0));
        const AI = function(II) {
          const LI = [II.big, II.plate].filter((II => null !== II)).map((II => II.until + wI));
          return LI.length > 0 ? Math.min(...LI) : null
        }(II);
        null !== AI && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(WI(this.toasts, performance.now()))
        }), Math.max(0, AI - performance.now())))
      }
    }
    const YI = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      rI = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      RI = {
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
      qI = {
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
      tI = {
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
      gI = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      PI = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function bI(II) {
      return II.length > 12 ? `${II.slice(0,12)}\u2026` : II
    }
    var kI = eI(1336);

    function oI(II) {
      let {
        className: LI
      } = II;
      return (0, kI.jsx)("svg", {
        className: LI,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, kI.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((II => (0, kI.jsxs)("g", {
            transform: `rotate(${II})`,
            children: [(0, kI.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, kI.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, kI.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, II)))
        })
      })
    }

    function IL(II) {
      let {
        className: LI
      } = II;
      return (0, kI.jsxs)("svg", {
        className: LI,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, kI.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, kI.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, kI.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, kI.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, kI.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, kI.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, kI.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function LL(II) {
      let {
        className: LI
      } = II;
      return (0, kI.jsxs)("svg", {
        className: LI,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, kI.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, kI.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, kI.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, kI.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function eL(II) {
      let {
        className: LI
      } = II;
      return (0, kI.jsx)("svg", {
        className: LI,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, kI.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const AL = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      XL = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      aL = (0, fI.memo)((function(II) {
        let {
          store: LI
        } = II;
        const {
          t: eI
        } = (0, cI.C)(), AI = (0, BI.m)(OI, LI.roundEnd), XI = Math.max(0, Math.ceil((0, pI.e)(AI.closesAt))), {
          wire: aI
        } = AI, KI = "roundEnd" === aI[0];
        if ((0, hI.b)("FortsStateRoundOver", KI), !KI) return null;
        const [, SI, fI, GI, uI, yI, , TI, vI, JI] = aI, zI = function(II, LI) {
          let [, , eI, AI, XI, , , , , , aI] = LI;
          if (!eI) return "suddenDeathTime" === aI ? II("snowballFortsHud:decidedLevel") : "";
          const KI = II(YI[eI]),
            SI = II(YI["Ice" === eI ? "Snow" : "Ice"]),
            fI = "Ice" === eI ? AI : XI - AI;
          switch (aI) {
            case "fort":
              return II("snowballFortsHud:decidedFort", {
                team: KI,
                loser: SI
              });
            case "ground":
              return II("snowballFortsHud:decidedGround", {
                team: KI,
                won: fI,
                lost: XI - fI
              });
            case "suddenDeath":
              return II("snowballFortsHud:decidedSuddenDeath", {
                team: KI
              });
            case "suddenDeathTime":
              return II("snowballFortsHud:decidedSuddenDeathTime", {
                team: KI
              });
            case "teamLeft":
              return II("snowballFortsHud:decidedTeamLeft", {
                team: KI,
                loser: SI
              });
            default:
              return II("snowballFortsHud:teamWins", {
                team: KI
              })
          }
        }(eI, aI);
        return (0, kI.jsxs)("div", {
          className: HI()("FortsRoundEnd", `Result-${SI}`, fI && `Winner-${fI}`),
          children: [(0, kI.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, kI.jsx)("div", {
              className: "FortsRibbon",
              children: (0, kI.jsx)("span", {
                children: eI(AL[SI])
              })
            })
          }), zI && (0, kI.jsx)("div", {
            className: "FortsRoundEndSub",
            children: zI
          }), (0, kI.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, kI.jsx)(oI, {
              className: "FortsRoundEndCrest Ice"
            }), (0, kI.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, kI.jsx)("i", {
                style: {
                  width: GI / uI * 100 + "%"
                }
              }), (0, kI.jsx)("b", {
                style: {
                  left: GI / uI * 100 + "%"
                }
              })]
            }), (0, kI.jsx)(IL, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, kI.jsx)("div", {
            className: "FortsRoundEndYou",
            children: eI("snowballFortsHud:youStats", {
              freezes: vI,
              thaws: JI
            })
          }), yI.length > 0 && (0, kI.jsx)("div", {
            className: "FortsAwards",
            children: yI.map((II => {
              let [LI, AI, XI, aI] = II;
              return (0, kI.jsxs)("div", {
                className: HI()("FortsAward", `Team-${aI}`),
                children: [(0, kI.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: eI(XL[LI].title)
                }), (0, kI.jsx)("div", {
                  className: HI()("FortsAwardName", {
                    Long: AI.length > 14
                  }),
                  children: AI
                }), (0, kI.jsx)("div", {
                  className: "FortsAwardValue",
                  children: eI(XL[LI].count, {
                    count: XI
                  })
                })]
              }, LI)
            }))
          }), (0, kI.jsxs)("div", {
            className: "FortsNextRound",
            children: [eI("snowballFortsHud:toLobby", {
              seconds: XI
            }), TI && (0, kI.jsx)("b", {
              children: eI("snowballFortsHud:nextMap", {
                map: TI
              })
            })]
          })]
        }, AI.key)
      }));
    var KL = eI(26),
      SL = eI(1784);
    const fL = {
      gift: {
        Icon: LL,
        fill: "Gold"
      },
      crate: {
        Icon: function(II) {
          let {
            className: LI
          } = II;
          return (0, kI.jsxs)("svg", {
            className: LI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, kI.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, kI.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, kI.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, kI.jsx)("rect", {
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
        Icon: function(II) {
          let {
            className: LI
          } = II;
          return (0, kI.jsxs)("svg", {
            className: LI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, kI.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, kI.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, kI.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, kI.jsx)("path", {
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
        Icon: function(II) {
          let {
            className: LI
          } = II;
          return (0, kI.jsxs)("svg", {
            className: LI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, kI.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, kI.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, kI.jsx)("path", {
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
        Icon: function(II) {
          let {
            className: LI
          } = II;
          return (0, kI.jsxs)("svg", {
            className: LI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, kI.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, kI.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, kI.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, kI.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, kI.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, kI.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, kI.jsx)("circle", {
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
        Icon: function(II) {
          let {
            className: LI
          } = II;
          return (0, kI.jsxs)("svg", {
            className: LI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, kI.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, kI.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, kI.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, kI.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, kI.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, kI.jsx)("circle", {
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
        Icon: function(II) {
          let {
            className: LI
          } = II;
          return (0, kI.jsxs)("svg", {
            className: LI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, kI.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, kI.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: oI,
        fill: "Ice"
      },
      snowman: {
        Icon: IL,
        fill: "Ice"
      },
      star: {
        Icon: eL,
        fill: "Pine"
      },
      wall: {
        Icon: function(II) {
          let {
            className: LI
          } = II;
          return (0, kI.jsxs)("svg", {
            className: LI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, kI.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, kI.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function GL(II) {
      let {
        icon: LI,
        className: eI
      } = II;
      if (!LI || !(LI in fL)) return null;
      const {
        Icon: AI,
        fill: XI
      } = fL[LI];
      return (0, kI.jsx)("div", {
        className: `FortsBadge Fill-${XI}${eI?` ${eI}`:""}`,
        children: (0, kI.jsx)(AI, {})
      })
    }
    const uL = "snowballFortsIntroShown";

    function yL(II) {
      var LI;
      const eI = (0, BI.m)(jI, II.intro),
        [AI, XI] = (0, fI.useState)(null);
      (0, fI.useEffect)((() => {
        var II;
        const LI = performance.now();
        if (eI.until <= LI) return;
        const AI = null !== (II = dI.g.getItem(uL)) && void 0 !== II ? II : 0;
        dI.g.setItem(uL, AI + 1);
        const aI = AI < 3;
        XI({
          view: eI,
          card: aI,
          until: aI ? LI + 11e3 : eI.until,
          closableAt: LI + 1e3
        })
      }), [eI]);
      return {
        shown: function(II) {
          const [, LI] = (0, fI.useState)(0);
          return (0, fI.useEffect)((() => {
            const eI = II - performance.now();
            if (eI <= 0) return;
            const AI = window.setTimeout((() => {
              LI((II => II + 1))
            }), eI);
            return () => {
              window.clearTimeout(AI)
            }
          }), [II]), II > performance.now()
        }(null !== (LI = null === AI || void 0 === AI ? void 0 : AI.until) && void 0 !== LI ? LI : 0) ? AI : null,
        close: (0, fI.useCallback)((() => {
          XI(null)
        }), [])
      }
    }

    function TL(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI
      } = (0, cI.C)();
      return (0, kI.jsxs)(kI.Fragment, {
        children: [LI.map, LI.isNew && (0, kI.jsx)("span", {
          className: "FortsNewMap",
          children: eI("clientGameLobby:new")
        }), LI.modifier && `${LI.map?" \xb7 ":""}${eI(RI[LI.modifier].name)}`]
      })
    }

    function HL(II) {
      var LI, eI;
      let {
        shown: AI,
        team: XI,
        close: aI
      } = II;
      const {
        t: KI
      } = (0, cI.C)(), {
        isTouchScreen: SI
      } = (0, KL.n)(["isTouchScreen"]), GI = (0, SL.w)(), [uI, yI] = (0, fI.useState)(null), {
        top: TI
      } = (0, JI.G)(uI), vI = null !== (LI = null === AI || void 0 === AI ? void 0 : AI.card) && void 0 !== LI && LI;
      (0, hI.b)("FortsStateIntro", vI);
      const BI = null !== (eI = null === AI || void 0 === AI ? void 0 : AI.closableAt) && void 0 !== eI ? eI : 0;
      if ((0, fI.useEffect)((() => {
          if (!vI) return;
          const II = () => {
            performance.now() >= BI && aI()
          };
          return window.addEventListener("pointerdown", II, !0), () => {
            window.removeEventListener("pointerdown", II, !0)
          }
        }), [vI, BI, aI]), !vI || !AI) return null;
      const pI = Boolean(AI.view.map || AI.view.modifier);
      return (0, kI.jsxs)("div", {
        ref: yI,
        className: HI()("FortsIntro", `Team-${XI}`),
        style: null === TI ? void 0 : {
          top: `max(${TI}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [pI && (0, kI.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, kI.jsx)(TL, {
            view: AI.view
          })
        }), (0, kI.jsx)("div", {
          className: "FortsIntroLead",
          children: KI("snowballFortsHud:youreOn")
        }), (0, kI.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === XI ? (0, kI.jsx)(oI, {
            className: "FortsIntroCrest"
          }) : (0, kI.jsx)(IL, {
            className: "FortsIntroCrest"
          }), KI(YI[XI])]
        }), (0, kI.jsx)("div", {
          className: "FortsIntroGoal",
          children: KI("snowballFortsHud:introGoal")
        }), (0, kI.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, kI.jsx)(cL, {
            icon: "snowflake",
            text: KI("snowballFortsHud:stepThrow")
          }), (0, kI.jsx)(cL, {
            icon: "wall",
            text: KI("snowballFortsHud:stepBuild")
          }), (0, kI.jsx)(cL, {
            icon: "snowman",
            text: KI("snowballFortsHud:stepThaw")
          })]
        }), !GI && (0, kI.jsx)("div", {
          className: "FortsIntroClose",
          children: KI(SI ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, AI.view.key)
    }

    function vL(II) {
      let {
        shown: LI,
        team: eI
      } = II;
      const {
        t: AI
      } = (0, cI.C)();
      if (!LI || LI.card) return null;
      const XI = Boolean(LI.view.map || LI.view.modifier);
      return (0, kI.jsxs)("div", {
        className: HI()("FortsTeamChip", `Team-${eI}`),
        children: ["Ice" === eI ? (0, kI.jsx)(oI, {
          className: "FortsTeamChipCrest"
        }) : (0, kI.jsx)(IL, {
          className: "FortsTeamChipCrest"
        }), (0, kI.jsx)("b", {
          children: AI(YI[eI])
        }), XI && (0, kI.jsx)("span", {
          children: (0, kI.jsx)(TL, {
            view: LI.view
          })
        })]
      }, LI.view.key)
    }

    function cL(II) {
      let {
        icon: LI,
        text: eI
      } = II;
      return (0, kI.jsxs)("div", {
        className: "FortsStep",
        children: [(0, kI.jsx)(GL, {
          icon: LI,
          className: "FortsStepBadge"
        }), (0, kI.jsx)("span", {
          children: eI
        })]
      })
    }
    var JL = eI(65467),
      BL = eI(65474);

    function hL(II) {
      let {
        store: LI,
        roundOver: eI
      } = II;
      const {
        t: AI
      } = (0, cI.C)(), {
        wire: XI,
        startsAt: aI
      } = (0, BI.m)(ZI, LI.board), [KI, SI, , fI, , GI] = XI, uI = fI > 0;
      return !KI || eI && !uI ? null : (0, kI.jsx)(JL.d, {
        status: (0, kI.jsx)(BL.g, {
          waiting: uI,
          waitingFor: fI,
          startsAt: aI,
          lead: (0, kI.jsxs)(kI.Fragment, {
            children: [KI, SI && (0, kI.jsx)("span", {
              className: "FortsNewMap",
              children: AI("clientGameLobby:new")
            })]
          }),
          children: GI ? (0, kI.jsx)(zL, {
            prize: GI
          }) : void 0
        }),
        cards: null
      })
    }

    function pL(II) {
      let {
        store: LI
      } = II;
      const {
        t: eI
      } = (0, cI.C)(), AI = (0, BI.m)(ZI, LI.board).wire[4];
      return 0 === AI.length ? null : (0, kI.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, kI.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, kI.jsx)(eL, {
            className: "FortsStarBoardIcon"
          }), eI("snowballFortsHud:starBoard")]
        }), AI.map(((II, LI) => {
          let [eI, AI] = II;
          return (0, kI.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, kI.jsx)("b", {
              children: LI + 1
            }), (0, kI.jsx)("span", {
              children: eI
            }), (0, kI.jsxs)("em", {
              children: ["\u2b50 ", AI]
            })]
          }, eI)
        })), (0, kI.jsx)("div", {
          className: "FortsStarBoardHint",
          children: eI("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function zL(II) {
      let {
        prize: [LI, eI]
      } = II;
      const {
        t: AI
      } = (0, cI.C)();
      return LI >= eI ? (0, kI.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, kI.jsx)(LL, {
          className: "FortsPrizeIcon"
        }), AI("snowballFortsHud:prizeEarned")]
      }) : (0, kI.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, kI.jsx)(LL, {
          className: "FortsPrizeIcon"
        }), (0, kI.jsx)("span", {
          children: AI("snowballFortsHud:prizeGoal", {
            target: eI
          })
        }), (0, kI.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, kI.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, kI.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: LI / eI * 100 + "%"
              }
            })
          }), (0, kI.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [LI, "/", eI]
          })]
        })]
      })
    }
    const dL = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function CL(II) {
      let {
        store: LI
      } = II;
      const {
        t: eI
      } = (0, cI.C)(), AI = (0, BI.m)(NI, LI.item), XI = (0, pI.e)(AI.endsAt);
      if (!AI.item || XI <= 0) return null;
      const aI = SI[AI.item];
      return (0, kI.jsxs)("div", {
        className: HI()("FortsItemChip", `Item-${AI.item}`),
        children: [(0, kI.jsx)(GL, {
          icon: AI.item,
          className: "FortsItemBadge"
        }), (0, kI.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, kI.jsxs)("div", {
            className: "FortsItemName",
            children: [eI(rI[AI.item]), aI > 0 && (0, kI.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: aI
              }, ((II, LI) => (0, kI.jsx)("i", {
                className: HI()({
                  Spent: LI >= AI.charges
                })
              }, LI)))
            })]
          }), (0, kI.jsx)("div", {
            className: "FortsItemHint",
            children: eI(dL[AI.item])
          }), (0, kI.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, kI.jsx)("i", {
              style: {
                animationDuration: `${AI.ms}ms`,
                animationDelay: `${Math.round(1e3*XI-AI.ms)}ms`
              }
            })
          })]
        })]
      }, `${AI.item}${AI.endsAt}`)
    }
    const wL = (0, fI.forwardRef)((function(II, LI) {
        let {
          item: eI
        } = II;
        const {
          t: AI
        } = (0, cI.C)(), {
          Icon: XI,
          fill: aI
        } = fL[eI && eI in fL ? eI : "crate"];
        return (0, kI.jsxs)("div", {
          ref: LI,
          className: "FortsMarker Kind-crate",
          children: [(0, kI.jsx)("div", {
            className: `FortsCrateBadge Fill-${aI}`,
            children: (0, kI.jsx)(XI, {
              className: "FortsMarkerIcon"
            })
          }), (0, kI.jsx)("span", {
            children: AI(eI && eI in rI ? rI[eI] : "snowballFortsHud:grab")
          })]
        })
      })),
      mL = "--fortsTopBarBottom",
      UL = 2 * Math.PI * 15;

    function sL(II) {
      let {
        store: LI,
        reticle: eI,
        markers: AI
      } = II;
      const XI = (0, BI.m)(FI, LI.round),
        aI = (0, BI.m)(lI, LI.self),
        KI = (0, BI.m)(nI, LI.toasts),
        SI = (0, BI.m)(DI, LI.markers),
        fI = (0, BI.m)(MI, LI.frozenBy),
        GI = "roundEnd" === (0, BI.m)(OI, LI.roundEnd).wire[0],
        uI = "round" === XI.wire[0] ? XI.wire[1] : null,
        yI = yL(LI);
      return (0, kI.jsxs)(kI.Fragment, {
        children: [(0, kI.jsx)(OL, {
          wire: SI,
          markers: AI
        }), (0, kI.jsx)(DL, {
          self: aI,
          frozenByName: fI[0],
          markers: AI
        }), (0, kI.jsx)(nL, {
          reticle: eI
        }), uI && (0, kI.jsx)(HL, {
          shown: yI.shown,
          team: uI,
          close: yI.close
        }), (0, kI.jsx)(aL, {
          store: LI
        }), (0, kI.jsx)(ML, {
          toast: KI.big,
          className: "FortsBig"
        }), !GI && (0, kI.jsx)(WL, {
          round: XI,
          markers: AI,
          intro: yI.shown
        }), !uI && (0, kI.jsx)(hL, {
          store: LI,
          roundOver: GI
        }), !uI && !GI && (0, kI.jsx)(pL, {
          store: LI
        }), (0, kI.jsxs)(vI.h, {
          children: [(0, kI.jsx)(CL, {
            store: LI
          }), (0, kI.jsx)(ML, {
            toast: KI.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const WL = (0, fI.memo)((function(II) {
      let {
        round: LI,
        markers: eI,
        intro: AI
      } = II;
      const {
        t: XI
      } = (0, cI.C)(), [aI, KI] = (0, fI.useState)(null), {
        top: SI
      } = (0, JI.G)(aI), GI = "round" === LI.wire[0] ? LI.wire[5] : null;
      if ((0, fI.useLayoutEffect)((() => {
          if (!aI) return;
          const II = aI.querySelector(".FortsClock"),
            LI = () => {
              var LI, AI;
              const XI = (null !== II && void 0 !== II ? II : aI).getBoundingClientRect().bottom;
              eI.setTopBarBottom(XI), eI.refreshRootFont();
              const KI = null !== (LI = null === (AI = aI.offsetParent) || void 0 === AI ? void 0 : AI.getBoundingClientRect().top) && void 0 !== LI ? LI : 0;
              document.documentElement.style.setProperty(mL, `${Math.ceil(XI-KI)}px`)
            };
          LI();
          const AI = new ResizeObserver(LI);
          return AI.observe(aI), null === II || void 0 === II || II.addEventListener("transitionend", LI), II && AI.observe(II), () => {
            AI.disconnect(), null === II || void 0 === II || II.removeEventListener("transitionend", LI), eI.setTopBarBottom(0), document.documentElement.style.removeProperty(mL)
          }
        }), [aI, SI, GI, eI]), "round" !== LI.wire[0]) return null;
      const [, uI, yI, TI, , vI] = LI.wire, BI = yI / TI * 100;
      return (0, kI.jsxs)("div", {
        ref: KI,
        className: HI()("FortsTopBar", `You-${uI}`, `Phase-${vI}`),
        style: null === SI ? void 0 : {
          top: SI
        },
        children: [(0, kI.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, kI.jsx)(oI, {
            className: "FortsCrestIcon"
          }), (0, kI.jsx)("span", {
            children: XI("snowballFortsHud:ice")
          }), "Ice" === uI && (0, kI.jsx)("em", {
            children: XI("snowballFortsHud:you")
          })]
        }), (0, kI.jsx)(FL, {
          team: "Ice",
          rows: yI,
          leading: 2 * yI > TI,
          move: LI.move
        }), (0, kI.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, kI.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${BI}%`
            }
          }), (0, kI.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${BI}%`
            }
          }, yI)]
        }), (0, kI.jsx)(FL, {
          team: "Snow",
          rows: TI - yI,
          leading: 2 * yI < TI,
          move: LI.move
        }), (0, kI.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, kI.jsx)(IL, {
            className: "FortsCrestIcon"
          }), (0, kI.jsx)("span", {
            children: XI("snowballFortsHud:snow")
          }), "Snow" === uI && (0, kI.jsx)("em", {
            children: XI("snowballFortsHud:you")
          })]
        }), (0, kI.jsx)(lL, {
          round: LI
        }), (0, kI.jsx)(vL, {
          shown: AI,
          team: uI
        })]
      })
    }));

    function FL(II) {
      var LI, eI;
      let {
        team: AI,
        rows: XI,
        leading: aI,
        move: KI
      } = II;
      const SI = (null === KI || void 0 === KI ? void 0 : KI.gainer) === AI ? KI : null,
        [GI, uI] = (0, fI.useState)(null !== (LI = null === SI || void 0 === SI ? void 0 : SI.key) && void 0 !== LI ? LI : 0),
        yI = null !== SI && SI.key !== GI;
      return (0, kI.jsxs)("div", {
        className: HI()("FortsRowsHeld", AI, {
          Leading: aI
        }),
        children: [(0, kI.jsx)("b", {
          className: HI()({
            Gained: yI
          }),
          children: XI
        }, `rows${null!==(eI=null===SI||void 0===SI?void 0:SI.key)&&void 0!==eI?eI:0}`), yI && (0, kI.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            uI(SI.key)
          },
          children: ["+", SI.rows]
        }, `gain${SI.key}`)]
      })
    }

    function lL(II) {
      let {
        round: LI
      } = II;
      const {
        t: eI
      } = (0, cI.C)(), AI = Math.max(0, Math.ceil((0, pI.e)(LI.endsAt)));
      if ("round" !== LI.wire[0]) return null;
      const XI = LI.wire[5],
        aI = "starting" === XI ? Math.ceil(LI.wire[4] / 1e3) : AI,
        KI = "starting" !== XI && AI <= 10;
      return (0, kI.jsxs)("div", {
        className: HI()("FortsClock", {
          Urgent: KI
        }),
        children: ["blizzard" === XI && (0, kI.jsx)("span", {
          className: "FortsClockTag",
          children: eI("snowballFortsHud:blizzard")
        }), "suddenDeath" === XI && (0, kI.jsx)("span", {
          className: "FortsClockTag",
          children: eI("snowballFortsHud:suddenDeath")
        }), (0, kI.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(aI / 60), ":", String(aI % 60).padStart(2, "0")]
        }, KI ? aI : "time")]
      })
    }
    const nL = (0, fI.memo)((function(II) {
      let {
        reticle: LI
      } = II;
      return (0, kI.jsxs)("div", {
        className: "FortsReticle",
        ref: LI.bindElement,
        children: [(0, kI.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, kI.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, kI.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: UL
            }
          }), (0, kI.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, kI.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, kI.jsx)(oI, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function DL(II) {
      let {
        self: LI,
        frozenByName: eI,
        markers: AI
      } = II;
      const {
        t: XI
      } = (0, cI.C)(), aI = (0, pI.e)(LI.frozenEndsAt), KI = 0 !== LI.frozenEndsAt && aI > 0, SI = (0, pI.e)(LI.protectedEndsAt) > 0 && 0 !== LI.protectedEndsAt;
      return (0, hI.b)("FortsStateFrozen", KI), KI ? (0, kI.jsxs)("div", {
        className: HI()("FortsFrozen", {
          Thawing: LI.thawing
        }),
        children: [(0, kI.jsx)("div", {
          className: "FortsFrost"
        }), (0, kI.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, kI.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, kI.jsx)(oI, {
              className: "FortsFrozenIcon"
            }), XI("snowballFortsHud:frozen")]
          }), eI && (0, kI.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, kI.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: AI.bindArrow,
              children: "\u25b2"
            }), XI("snowballFortsHud:frozenBy", {
              name: bI(eI)
            })]
          }), (0, kI.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, kI.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, kI.jsx)("i", {
                style: {
                  animationDuration: `${LI.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*aI-LI.frozenMs)}ms`
                }
              }, LI.frozenEndsAt)
            }), (0, kI.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(aI)
            })]
          }), (0, kI.jsx)("div", {
            className: "FortsFrozenHint",
            children: LI.thawing ? XI("snowballFortsHud:thawing") : XI("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : SI ? (0, kI.jsx)("div", {
        className: "FortsSafe",
        children: XI("snowballFortsHud:safe")
      }) : null
    }
    const OL = (0, fI.memo)((function(II) {
      let {
        wire: LI,
        markers: eI
      } = II;
      const {
        t: AI
      } = (0, cI.C)();
      return (0, kI.jsxs)("div", {
        ref: eI.bindRoot,
        className: "FortsMarkers",
        children: [(0, kI.jsxs)("div", {
          ref: eI.bindThawBar,
          className: "FortsThawBar",
          children: [(0, kI.jsx)("span", {
            children: AI("snowballFortsHud:thawingFriend")
          }), (0, kI.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, kI.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, kI.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, kI.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: LI.map(((II, LI) => {
            let [AI] = II;
            return "frozenFriend" === AI ? (0, kI.jsxs)("g", {
              ref: eI.bindRing(LI),
              children: [(0, kI.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, kI.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${AI}${LI}`) : null
          }))
        }), LI.map(((II, LI) => {
          let [XI, , , , , , aI] = II;
          return "crate" === XI ? (0, kI.jsx)(wL, {
            ref: eI.bindMarker(LI),
            item: null !== aI && void 0 !== aI ? aI : ""
          }, `${XI}${LI}`) : "present" === XI ? (0, kI.jsxs)("div", {
            ref: eI.bindMarker(LI),
            className: "FortsMarker Kind-present",
            children: [(0, kI.jsx)(LL, {
              className: "FortsMarkerIcon"
            }), (0, kI.jsx)("span", {
              children: AI("snowballFortsHud:grab")
            })]
          }, `${XI}${LI}`) : (0, kI.jsxs)("div", {
            ref: eI.bindMarker(LI),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, kI.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, kI.jsx)(oI, {
                className: "FortsMarkerIcon"
              }), (0, kI.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, kI.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, kI.jsx)("span", {
              className: "FortsThawOut",
              children: AI("snowballFortsHud:thaw")
            }), (0, kI.jsx)("span", {
              className: "FortsThawBlocked",
              children: AI("snowballFortsHud:thawBlocked")
            }), (0, kI.jsxs)("span", {
              className: "FortsThawIn",
              children: [AI("snowballFortsHud:thawStay"), " ", (0, kI.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${XI}${LI}`)
        }))]
      })
    }));

    function ML(II) {
      let {
        toast: LI,
        className: eI
      } = II;
      const {
        t: AI
      } = (0, cI.C)(), XI = function(II) {
        const [, LI] = (0, fI.useState)(0);
        (0, fI.useEffect)((() => {
          if (!II) return;
          const eI = [II.until, II.until + wI].map((II => window.setTimeout((() => {
            LI((II => II + 1))
          }), Math.max(0, II - performance.now()))));
          return () => {
            for (const II of eI) window.clearTimeout(II)
          }
        }), [II]);
        const eI = performance.now();
        if (!II || eI >= II.until + wI) return "hidden";
        return eI >= II.until ? "leaving" : "shown"
      }(LI);
      if ("hidden" === XI || !LI) return null;
      const [, aI, KI, , SI] = LI.wire, {
        title: GI,
        detail: uI
      } = function(II, LI) {
        switch (LI[0]) {
          case "countdown":
            return {
              title: String(LI[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: II(qI[LI[1]].title), detail: II("snowballFortsHud:toastMomentSoon", {
                seconds: LI[2]
              })
            };
          case "moment":
            return {
              title: II(qI[LI[1]].title), detail: II(qI[LI[1]].detail)
            };
          case "modifier": {
            const eI = RI[LI[1]];
            return {
              title: II("snowballFortsHud:toastModifier", {
                name: II(eI.name)
              }),
              detail: II(eI.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: II("streakLost" === LI[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: II("snowballFortsHud:toastStreakEnded", {
                by: bI(LI[1]),
                name: bI(LI[2]),
                rows: LI[3]
              })
            };
          case "streakYou":
            return {
              title: II("snowballFortsHud:toastStreakYou", {
                count: LI[1]
              }), detail: II("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: LI[1] ? II("snowballFortsHud:toastCrateFor", {
                team: II(YI[LI[1]])
              }) : II("snowballFortsHud:toastCrateDrop"), detail: II(LI[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: II("snowballFortsHud:toastAlreadyHaveItem", {
                item: II(rI[LI[1]])
              }), detail: II("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: II(gI[LI[0]], {
                item: II(rI[LI[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: II("snowballFortsHud:toastEnemyHasItem", {
                name: bI(LI[1]),
                item: II(rI[LI[2]])
              }), detail: II("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === LI[1] ? II("snowballFortsHud:toastMistletoeThawedOne") : II("snowballFortsHud:toastMistletoeThawedMany", {
                count: LI[1]
              }), detail: II("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return LI[2] ? {
              title: II("snowballFortsHud:toastPresentForYou"),
              detail: II("snowballFortsHud:toastPresentGrab", {
                rows: LI[3]
              })
            } : {
              title: II("snowballFortsHud:toastPresentFor", {
                team: II(YI[LI[1]])
              }),
              detail: II("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: II("snowballFortsHud:toastGotPresent"), detail: II("snowballFortsHud:toastPresentMoves", {
                rows: LI[1]
              })
            };
          case "almostThere":
            return {
              title: II("snowballFortsHud:toastAlmostThere"), detail: II("snowballFortsHud:toastPushInto", {
                team: II(YI[LI[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [eI, AI] = PI[LI[0]];
            return {
              title: II(eI, {
                name: bI(LI[1])
              }),
              detail: II(AI)
            }
          }
          default: {
            const [eI, AI] = tI[LI[0]];
            return {
              title: II(eI),
              detail: AI ? II(AI) : ""
            }
          }
        }
      }(AI, aI), yI = (0, kI.jsxs)("div", {
        className: HI()(eI, `Tone-${KI}`, {
          Leaving: "leaving" === XI,
          HasIcon: !!SI
        }),
        children: [(0, kI.jsx)(GL, {
          icon: SI,
          className: `${eI}Badge`
        }), (0, kI.jsxs)("div", {
          className: `${eI}Text`,
          children: [(0, kI.jsx)("div", {
            className: `${eI}Title`,
            children: GI
          }), uI && (0, kI.jsx)("div", {
            className: `${eI}Detail`,
            children: uI
          })]
        })]
      }, LI.key);
      return "FortsPlate" === eI ? (0, kI.jsx)("div", {
        className: HI()("FortsPlateWrap", {
          Leaving: "leaving" === XI
        }),
        children: yI
      }, LI.key) : yI
    }
    var NL = eI(65578),
      ZL = eI(65836);
    const jL = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class QL {
      constructor(II, LI, eI) {
        this.api = II, this.localPlayerId = LI, this.store = eI, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = iL(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = II => {
          this.bar = II ? {
            root: II,
            fill: II.querySelector(".FortsThawBarFill"),
            seconds: II.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = II => {
          this.root = II, this.shownSelfFrozen = !1
        }, this.bindArrow = II => {
          this.arrow = II, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.Xp = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = iL()
        }, window.addEventListener("resize", this.Xp)
      }
      bindMarker(II) {
        let LI = this.refs.get(II);
        return LI || (LI = LI => {
          this.shownFlags.delete(II), this.shownEdgeDeg.delete(II), LI ? this.markers.set(II, {
            marker: LI,
            meter: LI.querySelector(".FortsThawMeterFill"),
            seconds: LI.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(II)
        }, this.refs.set(II, LI)), LI
      }
      bindRing(II) {
        let LI = this.ringRefs.get(II);
        return LI || (LI = LI => {
          LI ? this.rings.set(II, {
            group: LI,
            paths: [...LI.querySelectorAll("path")]
          }) : this.rings.delete(II)
        }, this.ringRefs.set(II, LI)), LI
      }
      setTopBarBottom(II) {
        this.topBarBottom = II
      }
      refreshRootFont() {
        this.rootFontPx = iL()
      }
      frame(II) {
        const LI = (50 - II.screenBandPct.y) / 100 * this.viewport.height,
          eI = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + LI
          },
          AI = this.api.checkValid(this.localPlayerId) ? this.api.uC(this.localPlayerId) : null,
          XI = performance.now(),
          KI = this.store.self.frozenEndsAt > XI;
        this.root && KI !== this.shownSelfFrozen && (this.shownSelfFrozen = KI, this.root.classList.toggle("SelfFrozen", KI)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((II => {
          let [LI] = II;
          return "frozenFriend" === LI
        })).length));
        let SI = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const fI = (this.touch ? 3 : 2.5) * this.rootFontPx,
          GI = this.store.markers.map(((II, LI) => LI)).sort(((II, LI) => {
            var eI, AI;
            return (null !== (eI = jL[this.store.markers[II][0]]) && void 0 !== eI ? eI : 9) - (null !== (AI = jL[this.store.markers[LI][0]]) && void 0 !== AI ? AI : 9)
          }));
        for (const uI of GI) {
          const [LI, GI, yI, TI, HI, vI] = this.store.markers[uI], cI = this.markers.get(uI);
          if (!cI) continue;
          this.target[0] = GI, this.target[1] = yI + 3.3, this.target[2] = TI;
          const JI = II.projectWorldPosToViewport(this.target),
            BI = null !== JI && void 0 !== JI ? JI : II.projectWorldPosToScreenPos(this.target),
            hI = (0, ZL.c)({
              x: BI.x,
              y: BI.y,
              text: JI
            }, eI, this.viewport),
            pI = !JI || hI.x !== BI.x || hI.y !== BI.y;
          if (pI && this.touch && hI.y > 55 && (hI.x = Math.min(hI.x, 78)), pI) {
            this.spreadOnEdge(hI);
            const II = Math.round(180 * Math.atan2((hI.y - 50) / 100 * this.viewport.height, (hI.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(uI) !== II && (this.shownEdgeDeg.set(uI, II), cI.marker.style.setProperty("--edgeDeg", 5 * II + "deg"))
          }
          pI || this.spreadOnScreen(hI);
          const zI = !pI && Math.hypot((hI.x - 50) / 100 * this.viewport.width, (hI.y - 50) / 100 * this.viewport.height) < fI;
          if (this.showFlags(uI, cI.marker, pI, zI), (0, NL.b)(cI.marker, Math.round(100 * hI.x) / 100, Math.round(100 * hI.y) / 100), "frozenFriend" === LI) {
            const LI = AI && !KI ? Math.hypot(AI[0] - GI, AI[2] - TI) : 1 / 0,
              eI = this.runThaw(uI, cI, LI <= aI, HI, vI, XI);
            LI <= aI && (SI = Math.max(SI, eI)), this.drawRing(uI, II, GI, yI, TI, LI)
          }
        }
        this.showBar(SI), this.turnArrow(II.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.Xp), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(II, LI, eI, AI, XI, aI) {
        let SI = this.thaw.get(II);
        SI || (SI = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(II, SI)), eI && !SI.inRange && (SI.enteredAt = aI);
        let fI = 0;
        var GI;
        (XI && (fI = AI + (aI - this.store.markersAt) / KI * 100), eI && (fI = Math.max(fI, (aI - SI.enteredAt) / KI * 100)), fI = eI || XI ? Math.min(100, Math.max(fI, SI.shownPct)) : 0, eI !== SI.inRange && (SI.inRange = eI, LI.marker.classList.toggle("InRange", eI)), Math.round(fI) !== Math.round(SI.shownPct)) && (null === (GI = LI.meter) || void 0 === GI || GI.style.setProperty("stroke-dashoffset", String(100 - Math.round(fI))));
        SI.shownPct = fI;
        const uI = VL(fI);
        return LI.seconds && uI !== SI.seconds && (SI.seconds = uI, LI.seconds.textContent = uI), fI
      }
      showFlags(II, LI, eI, AI) {
        const XI = (eI ? 1 : 0) | (AI ? 2 : 0);
        this.shownFlags.get(II) === XI && this.shownMarkerEls.get(II) === LI || (this.shownFlags.set(II, XI), this.shownMarkerEls.set(II, LI), LI.classList.toggle("AtEdge", eI), LI.classList.toggle("NearCentre", AI))
      }
      spreadOnScreen(II) {
        const {
          width: LI,
          height: eI
        } = this.viewport;
        for (let AI = 0; AI < 4; AI++) {
          const AI = this.screenPlaced.find((AI => Math.hypot((AI.x - II.x) / 100 * LI, (AI.y - II.y) / 100 * eI) < 52));
          if (!AI) break;
          const XI = II.x >= AI.x ? 1 : -1;
          II.x = Math.max(2, Math.min(98, AI.x + XI * (60 / LI) * 100))
        }
        this.screenPlaced.push({
          x: II.x,
          y: II.y
        })
      }
      spreadOnEdge(II) {
        const {
          width: LI,
          height: eI
        } = this.viewport, AI = Math.abs(II.x - 50) / 100 >= Math.abs(II.y - 50) / 100 - .001 && (II.x < 10 || II.x > 90);
        for (let XI = 0; XI < 6; XI++) {
          if (!this.edgePlaced.some((AI => Math.hypot((AI.x - II.x) / 100 * LI, (AI.y - II.y) / 100 * eI) < 48))) break;
          AI ? II.y = Math.min(90, II.y + 48 / eI * 100) : II.x = Math.min(90, II.x + 48 / LI * 100)
        }
        this.edgePlaced.push({
          x: II.x,
          y: II.y
        })
      }
      showBar(II) {
        var LI;
        if (!this.bar) return;
        const eI = Math.round(II);
        if (eI === this.barShownPct) return;
        const AI = eI >= 0;
        if (AI !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", AI), this.barShownPct = eI, eI < 0) return;
        null === (LI = this.bar.fill) || void 0 === LI || LI.style.setProperty("transform", `scaleX(${eI/100})`);
        const XI = VL(II);
        this.bar.seconds && XI !== this.barSeconds && (this.barSeconds = XI, this.bar.seconds.textContent = XI)
      }
      keepThawFor(II) {
        II !== this.shownCount && (this.shownCount = II, this.thaw.clear())
      }
      drawRing(II, LI, eI, AI, XI, KI) {
        var SI;
        const fI = this.rings.get(II);
        if (!fI) return;
        const GI = KI <= aI;
        fI.group.classList.contains("InRange") !== GI && fI.group.classList.toggle("InRange", GI);
        let uI = "";
        if (KI <= 24) {
          let II = !1;
          for (let KI = 0; KI <= 40; KI++) {
            const SI = KI / 40 * Math.PI * 2;
            this.target[0] = eI + Math.cos(SI) * aI, this.target[1] = AI + .06, this.target[2] = XI + Math.sin(SI) * aI;
            const fI = LI.projectWorldPosToViewport(this.target);
            fI ? (uI += `${II?"L":"M"}${fI.x.toFixed(2)} ${fI.y.toFixed(2)}`, II = !0) : II = !1
          }
        }
        if ((null === (SI = fI.paths[0]) || void 0 === SI ? void 0 : SI.getAttribute("d")) !== uI)
          for (const aI of fI.paths) aI.setAttribute("d", uI)
      }
      turnArrow(II) {
        const [LI, eI, AI] = this.store.frozenBy;
        if (!this.arrow || !LI || !this.api.checkValid(this.localPlayerId)) return;
        const XI = this.api.uC(this.localPlayerId),
          aI = Math.round(180 * (Math.atan2(eI - XI[0], AI - XI[2]) - II) / Math.PI);
        aI !== this.shownArrowDeg && (this.shownArrowDeg = aI, this.arrow.style.transform = `rotate(${aI}deg)`)
      }
    }
    const iL = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      VL = II => `${Math.max(0,(100-II)/100*1.5).toFixed(1)}s`;
    eI(896).i.clientTicksPerSecond;
    var EL = eI(39131);
    const xL = "FortsHudActive";
    class YL {
      constructor(II, LI, eI) {
        this.api = II, this.localPlayerId = LI, this.store = eI, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = II => {
          this.element = II, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = II => {
          let {
            duration: LI
          } = II;
          if (!(LI >= 300) || !this.holdsLauncher()) return;
          const eI = performance.now();
          this.firedAt = eI, this.readyAt = eI + LI, this.fireMs = LI
        }, this.onTouchEnd = II => {
          const LI = II.changedTouches[0];
          LI && II.target instanceof HTMLCanvasElement && (this.tap = {
            x: LI.clientX,
            y: LI.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(xL), this.barToken = zI.i.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const II = this.element;
        if (!II) return;
        const LI = performance.now(),
          eI = this.store.self.frozenEndsAt > LI,
          AI = Math.max(0, this.readyAt - LI),
          XI = Math.round(48 * (1 - Math.min(1, AI / this.fireMs))) / 48;
        XI !== this.shownFill && (this.shownFill = XI, II.style.setProperty("--fortsReload", String(XI)));
        const aI = 0 === AI;
        aI !== this.shownReady && (aI && !1 === this.shownReady && !eI && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = aI, II.classList.toggle("Ready", aI)), eI !== this.shownFrozen && (this.shownFrozen = eI, II.classList.toggle("Frozen", eI));
        const KI = (0, EL.d)();
        KI !== this.shownTapAim && (this.shownTapAim = KI, II.classList.toggle("TapAim", KI)), aI || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const SI = KI && this.tapPlaced && LI < this.tapShownUntil;
        SI !== this.shownTapVisible && (this.shownTapVisible = SI, II.classList.toggle("TapShown", SI))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const II = performance.now();
        if (!(this.store.self.frozenEndsAt > II) && this.holdsLauncher()) {
          if ((0, EL.d)()) {
            if (II - this.tap.at > 150) return;
            this.placeAtTap()
          }
          II >= this.readyAt - 50 || II - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const II of this.timers.values()) window.clearTimeout(II);
        zI.i.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(xL), this.element = null
      }
      holdsLauncher() {
        var II;
        return "Snowball Launcher" === (null === (II = this.api.tV(this.localPlayerId)) || void 0 === II ? void 0 : II.name)
      }
      placeAtTap() {
        const II = this.element;
        II && (this.tapPlaced = !0, II.style.setProperty("--fortsTapX", `${this.tap.x}px`), II.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(II, LI) {
        const eI = this.element;
        eI && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + LI), eI.classList.remove(II), eI.offsetWidth, eI.classList.add(II), window.clearTimeout(this.timers.get(II)), this.timers.set(II, window.setTimeout((() => {
          eI.classList.remove(II)
        }), LI)))
      }
    }
    class rL {
      constructor(II) {
        this.api = II, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(II, LI) {
        const eI = document.createElement("div");
        eI.className = "FortsSplat Froze", eI.hidden = !0;
        for (let XI = 0; XI < 8; XI++) {
          const II = document.createElement("i");
          II.style.rotate = 45 * XI + "deg", eI.append(II)
        }
        const AI = document.createElement("b");
        AI.textContent = "FROZEN!", eI.append(AI), this.root.append(eI), this.splats.push({
          element: eI,
          victimId: II,
          feet: LI,
          until: performance.now() + 800
        })
      }
      frame(II) {
        if (0 === this.splats.length) return;
        const LI = performance.now();
        this.splats = this.splats.filter((eI => {
          var AI;
          if (LI >= eI.until) return eI.element.remove(), !1;
          const XI = null !== (AI = this.api.getPositionView(eI.victimId)) && void 0 !== AI ? AI : eI.feet;
          this.target[0] = XI[0], this.target[1] = XI[1] + 1.1, this.target[2] = XI[2];
          const aI = II.projectWorldPosToViewport(this.target);
          return (0, NL.d)(eI.element, !aI), aI && (0, NL.b)(eI.element, aI.x, aI.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const RL = {
      ...yI.h,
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
    const qL = function(II, LI, eI, AI) {
      let {
        localPlayerId: XI
      } = AI;
      const aI = new xI;
      let KI = null,
        SI = null,
        yI = null,
        TI = null,
        HI = null;
      return {
        onCreate: II => {
          KI = new YL(II, XI, aI), SI = new QL(II, XI, aI), yI = new rL(II), TI = new uI.e(II, RL), HI = (0, GI.I)((0, fI.createElement)(sL, {
            store: aI,
            reticle: KI,
            markers: SI
          }))
        },
        onClose: () => {
          var II, LI, eI, AI, XI;
          null === (II = HI) || void 0 === II || II(), null === (LI = KI) || void 0 === LI || LI.dispose(), KI = null, null === (eI = SI) || void 0 === eI || eI.dispose(), SI = null, null === (AI = yI) || void 0 === AI || AI.dispose(), yI = null, null === (XI = TI) || void 0 === XI || XI.dispose(), TI = null, aI.dispose()
        },
        onAfterRender: (II, LI) => {
          var eI, AI, XI, fI;
          null === (eI = KI) || void 0 === eI || eI.frame(), null === (AI = SI) || void 0 === AI || AI.frame(LI), null === (XI = yI) || void 0 === XI || XI.frame(LI), null === (fI = TI) || void 0 === fI || fI.onAfterRender(LI.cameraPosition, function(II) {
            const LI = II.round.wire;
            return "round" !== LI[0] ? 0 : "blizzard" === LI[5] || "suddenDeath" === LI[5] ? 1 : .25
          }(aI))
        },
        onPlayerClick: II => {
          var LI;
          II === XI && (null === (LI = KI) || void 0 === LI || LI.clicked())
        },
        onReceivedMessageFromServer: (II, LI) => {
          switch (II) {
            case "fortsRound":
              aI.receiveRound(LI);
              break;
            case "fortsSelf":
              aI.receiveSelf(LI);
              break;
            case "fortsToast":
              aI.receiveToast(LI);
              break;
            case "fortsIntro":
              aI.receiveIntro(LI);
              break;
            case "fortsHit": {
              var eI, AI;
              const [II, XI, aI, SI] = LI;
              null === (eI = KI) || void 0 === eI || eI.hit(), null === (AI = yI) || void 0 === AI || AI.add(II, [XI, aI, SI]);
              break
            }
            case "fortsFrozenBy":
              aI.receiveFrozenBy(LI);
              break;
            case "fortsMarkers":
              aI.receiveMarkers(LI);
              break;
            case "fortsBoard":
              aI.receiveBoard(LI);
              break;
            case "fortsItem":
              aI.receiveItem(LI);
              break;
            case "fortsRoundEnd":
              aI.receiveRoundEnd(LI)
          }
        }
      }
    }
  },
  65467: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(2593),
      XI = eI(65453),
      aI = eI(1336);

    function KI(II) {
      let {
        status: LI,
        cards: eI
      } = II;
      const KI = (0, AI.m)("localPlayerAlive");
      return (0, XI.p)() ? null : (0, aI.jsxs)(aI.Fragment, {
        children: [LI, KI && eI]
      })
    }
  },
  65474: (II, LI, eI) => {
    eI.d(LI, {
      e: () => dI,
      f: () => wI,
      g: () => pI,
      h: () => CI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1771),
      SI = eI(1533),
      fI = eI(12858),
      GI = eI(1360),
      uI = eI(42394),
      yI = eI(1114),
      TI = eI(26),
      HI = eI(1438),
      vI = eI(29),
      cI = eI(65479),
      JI = eI(65491),
      BI = eI(1336);
    const hI = 10;

    function pI(II) {
      let {
        waiting: LI,
        waitingFor: eI,
        startsAt: XI,
        lead: aI,
        children: KI
      } = II;
      const [uI, HI] = (0, AI.useState)(null), [hI, pI] = (0, AI.useState)(null), {
        isTouchScreen: dI
      } = (0, TI.n)(["isTouchScreen"]), CI = (0, yI.m)(GI.q) && dI, {
        top: wI,
        belowToasts: mI
      } = (0, fI.G)(uI, hI, !1, CI);
      (0, cI.b)(CI ? null : uI, wI);
      const UI = null === mI ? wI : Math.max(null !== wI && void 0 !== wI ? wI : 0, mI);
      return (0, AI.useLayoutEffect)((() => {
        vI.i.zy(JI.b)
      }), [UI]), (0, BI.jsx)("div", {
        ref: pI,
        className: "LobbyStatusContainer",
        style: null === UI ? void 0 : {
          top: UI
        },
        children: (0, BI.jsxs)("div", {
          ref: HI,
          className: "LobbyStatus",
          children: [(0, BI.jsx)(zI, {
            waiting: LI,
            waitingFor: eI,
            startsAt: XI,
            lead: aI
          }), void 0 !== KI && (0, BI.jsx)(SI.b, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: KI
          })]
        })
      })
    }

    function zI(II) {
      let {
        waiting: LI,
        waitingFor: eI,
        startsAt: AI,
        lead: XI
      } = II;
      const {
        t: KI
      } = (0, HI.C)(), fI = (0, uI.i)(LI ? 0 : AI);
      return (0, BI.jsxs)(SI.b, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== XI && (0, BI.jsx)("span", {
          className: "LobbyCountdownLead",
          children: XI
        }), LI && (0, BI.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === eI ? KI("clientGameLobby:waiting") : KI(1 === eI ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: eI
          })
        }), !LI && (0, BI.jsxs)(BI.Fragment, {
          children: [(0, BI.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: KI("clientGameLobby:startingIn")
          }), (0, BI.jsx)("span", {
            className: aI()("LobbyCountdownTime", {
              Soon: fI < hI
            }),
            children: (0, uI.c)(fI)
          })]
        })]
      })
    }

    function dI(II) {
      let {
        count: LI,
        cap: eI,
        mine: AI,
        style: XI,
        label: KI,
        className: SI,
        title: fI
      } = II;
      const {
        t: GI
      } = (0, HI.C)();
      return (0, BI.jsxs)("span", {
        className: aI()("LobbyPad", SI, {
          Mine: AI,
          Full: LI >= eI
        }),
        style: XI,
        title: fI,
        children: [KI, (0, BI.jsx)("span", {
          className: "LobbyPadCount",
          children: GI("clientGameLobby:teamCount", {
            count: LI,
            cap: eI
          })
        })]
      })
    }

    function CI(II) {
      let {
        onPad: LI
      } = II;
      const {
        t: eI
      } = (0, HI.C)(), {
        isTouchScreen: AI
      } = (0, TI.n)(["isTouchScreen"]);
      return (0, BI.jsx)("span", {
        className: "LobbyTeamHint",
        children: eI(AI ? "clientGameLobby:teamHintTouch" : LI ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function wI(II) {
      let {
        count: LI,
        max: eI
      } = II;
      const {
        t: AI
      } = (0, HI.C)();
      return (0, BI.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, BI.jsx)(KI.d, {
          name: "user-group"
        }), AI("clientGameLobby:players", {
          count: LI,
          max: eI
        })]
      })
    }
  },
  65491: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI,
      f: () => BI
    });
    var AI = eI(73),
      XI = eI(4284),
      aI = eI(2726),
      KI = eI(6254),
      SI = eI(1360),
      fI = eI(29);
    const GI = "lobbyStatusMoved",
      uI = 4,
      yI = 1e3,
      TI = [".LobbyStatus"],
      HI = [...TI, ".ChatIconWrapper", ".ChatInputWrapper"],
      vI = [...HI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      cI = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      JI = [...cI, ".HotBarContainer.Touch .TouchInventoryKey"];

    function BI(II, LI) {
      const [eI, BI] = (0, AI.useState)(null);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const eI = () => {
          const eI = II.getBoundingClientRect(),
            AI = II => [...document.querySelectorAll(II.join(","))].flatMap((II => {
              const LI = II.getBoundingClientRect(),
                AI = (LI.left + LI.right) / 2,
                XI = (0, aI.c)(II) && !II.closest(".HudPreviewStage");
              return LI.width > 0 && LI.height > 0 && AI > eI.left && AI < eI.right && XI ? [LI] : []
            })),
            XI = LI && matchMedia("(orientation: portrait)").matches,
            KI = LI && ((0, SI.q)(window.innerWidth, window.innerHeight) || matchMedia(SI.d).matches);
          let fI = XI ? HI : TI;
          KI && (fI = vI);
          let GI = 0;
          for (const II of AI(fI)) GI = Math.max(GI, II.bottom);
          let yI = XI && !KI ? window.innerHeight / 2 : window.innerHeight;
          for (const II of AI(KI ? cI : JI)) yI = Math.min(yI, II.top);
          const hI = {
            top: GI + uI,
            bottom: Math.max(GI + uI, yI - uI)
          };
          BI((II => (null === II || void 0 === II ? void 0 : II.top) === hI.top && II.bottom === hI.bottom ? II : hI))
        };
        let AI = 0;
        const hI = () => {
          cancelAnimationFrame(AI), AI = requestAnimationFrame(eI)
        };
        eI();
        const pI = setInterval(eI, yI);
        window.addEventListener("resize", hI);
        const zI = [(0, fI.j)(XI.i, hI), (0, fI.j)(KI.b, hI), (0, fI.j)(GI, hI)];
        return () => {
          clearInterval(pI), cancelAnimationFrame(AI), window.removeEventListener("resize", hI);
          for (const II of zI) II()
        }
      }), [II, LI]), eI
    }
  },
  65453: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI,
      e: () => JI,
      i: () => cI,
      l: () => HI,
      p: () => vI,
      q: () => yI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(2593),
      SI = eI(4081),
      fI = eI(1533),
      GI = eI(1509),
      uI = eI(1336);

    function yI() {
      const II = (0, KI.m)("hiddenPlayerNames");
      return (0, AI.useCallback)((LI => "" === LI ? "" : (0, GI.e)(LI, II)), [II])
    }

    function TI(II) {
      var LI;
      let {
        playerId: eI
      } = II;
      const AI = null === (LI = (0, KI.m)("players").byId[eI]) || void 0 === LI ? void 0 : LI.cosmetics;
      return (0, uI.jsx)(SI.c, {
        cosmetics: null !== AI && void 0 !== AI ? AI : {}
      })
    }

    function HI() {
      return (0, KI.i)("players", (II => II.localId))
    }

    function vI() {
      return (0, KI.i)("connectedGame", (II => II.replay))
    }

    function cI(II) {
      let {
        icon: LI,
        value: eI,
        label: AI,
        gold: XI = !1,
        surface: KI
      } = II;
      return (0, uI.jsxs)(fI.b, {
        level: 2,
        surface: KI,
        className: "MatchStat",
        children: [(0, uI.jsxs)("b", {
          className: aI()("FullyFancyText", {
            Gold: XI
          }),
          children: [LI, eI]
        }), (0, uI.jsx)("span", {
          className: "SmallTextBold",
          children: AI
        })]
      })
    }

    function JI(II) {
      let {
        children: LI
      } = II;
      return (0, uI.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: LI
      })
    }
  },
  65482: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(73),
      XI = eI(12858),
      aI = eI(29),
      KI = eI(2294);

    function SI(II, LI, eI, SI) {
      const fI = (0, AI.useRef)(SI);
      fI.current = SI, (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const {
          offsetVar: LI,
          gapRem: AI,
          find: SI,
          watch: GI
        } = eI, uI = II => {
          const eI = null === II ? "" : `${II}px`;
          document.body.style.getPropertyValue(LI) !== eI && (document.body.style.setProperty(LI, eI), aI.i.zy(XI.c))
        }, yI = new ResizeObserver((() => {
          HI()
        }));
        yI.observe(II);
        let TI = [];
        const HI = () => {
          var LI;
          (() => {
            const II = [XI.f, ...void 0 === GI ? [] : [GI]].map((II => document.querySelector(II))).filter((II => null !== II));
            TI = (0, XI.y)(yI, TI, II)
          })();
          const eI = II.getBoundingClientRect(),
            aI = SI(eI);
          if (null === (LI = fI.current) || void 0 === LI || LI.call(fI, aI ? {
              part: aI,
              rect: eI
            } : null), !aI) return void uI(null);
          const HI = AI * (0, KI.getRemInPx)(),
            vI = aI.getBoundingClientRect().top - parseFloat(getComputedStyle(aI).marginTop);
          uI(Math.max(Math.ceil(HI), Math.ceil(eI.bottom + XI.j - vI)))
        };
        HI(), window.addEventListener("resize", HI);
        const vI = setInterval(HI, XI.b);
        return () => {
          var II;
          clearInterval(vI), yI.disconnect(), window.removeEventListener("resize", HI), uI(null), null === (II = fI.current) || void 0 === II || II.call(fI, null)
        }
      }), [II, LI, eI])
    }
  },
  65479: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(12858),
      XI = eI(65482);
    const aI = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: II => {
        const LI = document.querySelector(AI.g);
        return LI && (0, AI.z)(LI, II) ? LI : null
      },
      watch: AI.g
    };

    function KI(II, LI, eI) {
      (0, XI.b)(II, LI, aI, eI && (II => {
        eI(null !== II && (0, AI.B)(II.part, II.rect))
      }))
    }
  },
  65578: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => aI
    });
    const AI = new WeakMap;

    function XI(II) {
      let LI = AI.get(II);
      return LI || (LI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, AI.set(II, LI)), LI
    }

    function aI(II, LI) {
      const eI = XI(II);
      eI.hidden !== LI && (eI.hidden = LI, II.hidden = LI)
    }

    function KI(II, LI, eI) {
      const AI = XI(II);
      AI.x === LI && AI.y === eI || (AI.x = LI, AI.y = eI, II.style.translate = `${LI}vw ${eI}vh`)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);