export const id = 34;
export const ids = [34];
export const modules = {
  39506: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    var EF = yF(70);

    function VF(FF, LF) {
      (0, EF.useLayoutEffect)((() => {
        if (!LF) return;
        const yF = document.documentElement.classList;
        return yF.add(FF), () => {
          yF.remove(FF)
        }
      }), [FF, LF])
    }
  },
  65696: (FF, LF, yF) => {
    function EF(FF, LF, yF) {
      var EF;
      const {
        width: VF,
        height: UF
      } = yF, ZF = null !== (EF = FF.text) && void 0 !== EF ? EF : FF, pF = (ZF.x / 100 - .5) * VF, uF = (ZF.y / 100 - .5) * UF, HF = VF / 2 - LF.x;
      if (null !== FF.text && Math.abs(pF) <= HF && uF >= LF.top - UF / 2 && uF <= UF / 2 - LF.bottom) return {
        x: ZF.x,
        y: ZF.y
      };
      const NF = Math.min(0 === pF ? 1 / 0 : HF / Math.abs(pF), uF > 0 ? (UF / 2 - LF.bottom) / uF : uF < 0 ? (LF.top - UF / 2) / uF : 1 / 0);
      return !Number.isFinite(NF) || NF < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + pF * NF / VF * 100,
        y: 50 + uF * NF / UF * 100
      }
    }
    yF.d(LF, {
      d: () => EF
    })
  },
  65373: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    const EF = 1e3;

    function VF(FF, LF) {
      const yF = performance.now() + FF;
      return 0 !== LF && Math.abs(yF - LF) < EF ? LF : yF
    }
  },
  66039: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => OL
    });
    let EF = function(FF) {
      return FF[FF.Info = 0] = "Info", FF[FF.Own = 1] = "Own", FF[FF.Present = 2] = "Present", FF[FF.Urgent = 3] = "Urgent", FF
    }({});
    const VF = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      UF = 2.5,
      ZF = 1500,
      pF = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var uF = yF(70),
      HF = yF(4263),
      NF = yF(65801),
      rF = yF(65808),
      AF = yF(1302),
      CF = yF.n(AF),
      JF = yF(42453),
      GF = yF(1469),
      eF = yF(13025),
      bF = yF(1920),
      vF = yF(39506),
      QF = yF(42466),
      MF = yF(22),
      wF = yF(36),
      aF = yF(65373);
    const RF = 180,
      qF = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function gF(FF, LF, yF) {
      const [, , ...EF] = FF;
      return [LF, yF, ...EF]
    }

    function fF(FF, LF, yF) {
      const EF = JSON.stringify(LF.wire[1]),
        VF = FF.waiting.filter((FF => JSON.stringify(FF.wire[1]) !== EF)),
        UF = LF.wire[5],
        ZF = VF.findIndex((FF => FF.wire[5] < UF)),
        pF = -1 === ZF ? [...VF, LF] : [...VF.slice(0, ZF), LF, ...VF.slice(ZF)];
      if (pF.length > 4) {
        const FF = pF[pF.length - 1].wire[5];
        pF.splice(pF.findIndex((LF => LF.wire[5] === FF)), 1)
      }
      const {
        plate: uF
      } = FF, HF = null !== uF && uF.until > yF ? {
        ...uF,
        until: Math.max(yF, Math.min(uF.until, FF.plateShownAt + 1800))
      } : uF;
      return {
        ...FF,
        plate: HF,
        waiting: pF
      }
    }

    function tF(FF, LF) {
      let yF = FF;
      if (yF.big && LF >= yF.big.until + RF && (yF = {
          ...yF,
          big: null
        }), yF.plate && LF < yF.plate.until + RF) return yF;
      const EF = yF.waiting.filter((FF => LF - FF.at < 8e3));
      if (0 === EF.length) return null === yF.plate && 0 === yF.waiting.length ? yF : {
        ...yF,
        plate: null,
        waiting: []
      };
      const [VF, ...UF] = EF, ZF = UF.length > 0 ? Math.min(VF.wire[3], 1800) : VF.wire[3];
      return {
        ...yF,
        plate: {
          ...VF,
          until: LF + ZF
        },
        plateShownAt: LF,
        waiting: UF
      }
    }
    const XF = "fortsRoundChanged",
      kF = "fortsSelfChanged",
      PF = "fortsToastChanged",
      nF = "fortsMarkersChanged",
      IF = "fortsRoundEndChanged",
      DF = "fortsFrozenByChanged",
      WF = "fortsItemChanged",
      KF = "fortsBoardChanged",
      cF = "fortsIntroChanged",
      mF = ["", !1, 0, 0, [], null],
      hF = "snowballFortsHintsSeen";

    function zF() {
      var FF;
      return null !== (FF = wF.g.getItem(hF)) && void 0 !== FF ? FF : []
    }

    function BF(FF) {
      var LF;
      const yF = FF[1][0];
      return null !== (LF = VF.find((FF => FF === yF))) && void 0 !== LF ? LF : null
    }
    class oF {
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
        }, this.toasts = qF, this.intro = {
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
          wire: mF,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(FF) {
        const LF = "round" === FF[0] && "starting" !== FF[5] ? (0, aF.d)(FF[4], this.round.endsAt) : 0;
        this.round = {
          wire: FF,
          endsAt: LF,
          move: this.lineMove(FF)
        }, "round" === FF[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === FF[0] && this.receiveBoard(mF), MF.j.Hr(XF, this.round, !0)
      }
      lineMove(FF) {
        const LF = this.round.wire;
        if ("round" !== FF[0] || "starting" === FF[5]) return null;
        if ("round" !== LF[0] || "starting" === LF[5] || LF[2] === FF[2]) return this.round.move;
        const yF = FF[2] - LF[2],
          EF = yF > 0 ? "Ice" : "Snow",
          VF = Math.abs(yF),
          UF = performance.now(),
          ZF = this.round.move,
          pF = (null === ZF || void 0 === ZF ? void 0 : ZF.gainer) === EF && UF - this.moveAt < 100;
        return this.moveAt = UF, {
          gainer: EF,
          rows: pF ? ZF.rows + VF : VF,
          key: ++this.moveKey
        }
      }
      receiveSelf(FF) {
        let [, , LF, yF, EF] = FF;
        const VF = performance.now(),
          UF = this.self.frozenEndsAt > VF;
        this.self = {
          frozenEndsAt: LF > 0 ? VF + LF : 0,
          frozenMs: LF > 0 ? UF ? this.self.frozenMs : LF : 1,
          thawing: yF,
          protectedEndsAt: EF > 0 ? VF + EF : 0
        }, MF.j.Hr(kF, this.self, !0)
      }
      receiveToast(FF) {
        const LF = this.unseenOnly(FF);
        LF && this.setToasts(function(FF, LF, yF, VF) {
          const UF = {
            wire: LF,
            key: yF,
            at: VF,
            until: VF + LF[3]
          };
          if ("big" === LF[0]) {
            if (LF[5] === EF.Urgent || VF - FF.lastBigAt >= 15e3) {
              const {
                big: LF
              } = FF;
              return tF({
                ...null !== LF && LF.until - VF > LF.wire[3] / 2 && LF.wire[5] !== EF.Urgent ? fF(FF, {
                  ...LF,
                  at: VF,
                  wire: gF(LF.wire, "plate", LF.wire[1])
                }, VF) : FF,
                big: UF,
                lastBigAt: VF
              }, VF)
            }
            return tF(fF(FF, {
              ...UF,
              wire: gF(LF, "plate", LF[1])
            }, VF), VF)
          }
          return tF(fF(FF, UF, VF), VF)
        }(this.toasts, LF, ++this.toastKey, performance.now()))
      }
      receiveIntro(FF) {
        let [LF, yF, EF, VF] = FF;
        this.intro = {
          map: LF,
          isNew: yF,
          modifier: EF,
          key: this.intro.key + 1,
          until: performance.now() + VF
        }, MF.j.Hr(cF, this.intro, !0)
      }
      receiveMarkers(FF) {
        this.markers = FF, this.markersAt = performance.now(), MF.j.Hr(nF, this.markers, !0)
      }
      receiveRoundEnd(FF) {
        const LF = "roundEnd" === FF[0] ? performance.now() + FF[6] : 0;
        this.roundEnd = {
          wire: FF,
          key: this.roundEnd.key + 1,
          closesAt: LF
        }, MF.j.Hr(IF, this.roundEnd, !0)
      }
      receiveItem(FF) {
        let [LF, yF, EF, VF] = FF;
        this.item = {
          item: LF,
          charges: yF,
          endsAt: performance.now() + EF,
          ms: Math.max(1, VF)
        }, MF.j.Hr(WF, this.item, !0)
      }
      receiveBoard(FF) {
        this.board = {
          wire: FF,
          startsAt: (0, aF.d)(FF[2], this.board.startsAt)
        }, MF.j.Hr(KF, this.board, !0)
      }
      receiveFrozenBy(FF) {
        this.frozenBy = FF, MF.j.Hr(DF, this.frozenBy, !0)
      }
      unseenOnly(FF) {
        const LF = BF(FF);
        return LF && zF().includes(LF) ? "warmGot" === LF ? gF(FF, FF[0], ["warmReady"]) : null : FF
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(FF) {
        var LF;
        window.clearTimeout(this.toastTimer);
        const {
          plate: yF
        } = FF;
        yF && yF.key !== (null === (LF = this.toasts.plate) || void 0 === LF ? void 0 : LF.key) && function(FF) {
          const LF = BF(FF),
            yF = zF();
          LF && !yF.includes(LF) && wF.g.setItem(hF, [...yF, LF])
        }(yF.wire), FF !== this.toasts && (this.toasts = FF, MF.j.Hr(PF, this.toasts, !0));
        const EF = function(FF) {
          const LF = [FF.big, FF.plate].filter((FF => null !== FF)).map((FF => FF.until + RF));
          return LF.length > 0 ? Math.min(...LF) : null
        }(FF);
        null !== EF && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(tF(this.toasts, performance.now()))
        }), Math.max(0, EF - performance.now())))
      }
    }
    const sF = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      SF = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      lF = {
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
      OF = {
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
      jF = {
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
      YF = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      xF = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function TF(FF) {
      return FF.length > 12 ? `${FF.slice(0,12)}\u2026` : FF
    }
    var iF = yF(1343);

    function dF(FF) {
      let {
        className: LF
      } = FF;
      return (0, iF.jsx)("svg", {
        className: LF,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, iF.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((FF => (0, iF.jsxs)("g", {
            transform: `rotate(${FF})`,
            children: [(0, iF.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, iF.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, iF.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, FF)))
        })
      })
    }

    function FL(FF) {
      let {
        className: LF
      } = FF;
      return (0, iF.jsxs)("svg", {
        className: LF,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, iF.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, iF.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, iF.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, iF.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, iF.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, iF.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, iF.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function LL(FF) {
      let {
        className: LF
      } = FF;
      return (0, iF.jsxs)("svg", {
        className: LF,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, iF.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, iF.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, iF.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, iF.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function yL(FF) {
      let {
        className: LF
      } = FF;
      return (0, iF.jsx)("svg", {
        className: LF,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, iF.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const EL = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      VL = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      UL = (0, uF.memo)((function(FF) {
        let {
          store: LF
        } = FF;
        const {
          t: yF
        } = (0, GF.H)(), EF = (0, bF.g)(IF, LF.roundEnd), VF = Math.max(0, Math.ceil((0, QF.d)(EF.closesAt))), {
          wire: UF
        } = EF, ZF = "roundEnd" === UF[0];
        if ((0, vF.b)("FortsStateRoundOver", ZF), !ZF) return null;
        const [, pF, uF, HF, NF, rF, , AF, JF, eF] = UF, MF = function(FF, LF) {
          let [, , yF, EF, VF, , , , , , UF] = LF;
          if (!yF) return "suddenDeathTime" === UF ? FF("snowballFortsHud:decidedLevel") : "";
          const ZF = FF(sF[yF]),
            pF = FF(sF["Ice" === yF ? "Snow" : "Ice"]),
            uF = "Ice" === yF ? EF : VF - EF;
          switch (UF) {
            case "fort":
              return FF("snowballFortsHud:decidedFort", {
                team: ZF,
                loser: pF
              });
            case "ground":
              return FF("snowballFortsHud:decidedGround", {
                team: ZF,
                won: uF,
                lost: VF - uF
              });
            case "suddenDeath":
              return FF("snowballFortsHud:decidedSuddenDeath", {
                team: ZF
              });
            case "suddenDeathTime":
              return FF("snowballFortsHud:decidedSuddenDeathTime", {
                team: ZF
              });
            case "teamLeft":
              return FF("snowballFortsHud:decidedTeamLeft", {
                team: ZF,
                loser: pF
              });
            default:
              return FF("snowballFortsHud:teamWins", {
                team: ZF
              })
          }
        }(yF, UF);
        return (0, iF.jsxs)("div", {
          className: CF()("FortsRoundEnd", `Result-${pF}`, uF && `Winner-${uF}`),
          children: [(0, iF.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, iF.jsx)("div", {
              className: "FortsRibbon",
              children: (0, iF.jsx)("span", {
                children: yF(EL[pF])
              })
            })
          }), MF && (0, iF.jsx)("div", {
            className: "FortsRoundEndSub",
            children: MF
          }), (0, iF.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, iF.jsx)(dF, {
              className: "FortsRoundEndCrest Ice"
            }), (0, iF.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, iF.jsx)("i", {
                style: {
                  width: HF / NF * 100 + "%"
                }
              }), (0, iF.jsx)("b", {
                style: {
                  left: HF / NF * 100 + "%"
                }
              })]
            }), (0, iF.jsx)(FL, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, iF.jsx)("div", {
            className: "FortsRoundEndYou",
            children: yF("snowballFortsHud:youStats", {
              freezes: JF,
              thaws: eF
            })
          }), rF.length > 0 && (0, iF.jsx)("div", {
            className: "FortsAwards",
            children: rF.map((FF => {
              let [LF, EF, VF, UF] = FF;
              return (0, iF.jsxs)("div", {
                className: CF()("FortsAward", `Team-${UF}`),
                children: [(0, iF.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: yF(VL[LF].title)
                }), (0, iF.jsx)("div", {
                  className: CF()("FortsAwardName", {
                    Long: EF.length > 14
                  }),
                  children: EF
                }), (0, iF.jsx)("div", {
                  className: "FortsAwardValue",
                  children: yF(VL[LF].count, {
                    count: VF
                  })
                })]
              }, LF)
            }))
          }), (0, iF.jsxs)("div", {
            className: "FortsNextRound",
            children: [yF("snowballFortsHud:toLobby", {
              seconds: VF
            }), AF && (0, iF.jsx)("b", {
              children: yF("snowballFortsHud:nextMap", {
                map: AF
              })
            })]
          })]
        }, EF.key)
      }));
    var ZL = yF(15),
      pL = yF(1842);
    const uL = {
      gift: {
        Icon: LL,
        fill: "Gold"
      },
      crate: {
        Icon: function(FF) {
          let {
            className: LF
          } = FF;
          return (0, iF.jsxs)("svg", {
            className: LF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iF.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, iF.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, iF.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, iF.jsx)("rect", {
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
        Icon: function(FF) {
          let {
            className: LF
          } = FF;
          return (0, iF.jsxs)("svg", {
            className: LF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iF.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, iF.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, iF.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, iF.jsx)("path", {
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
        Icon: function(FF) {
          let {
            className: LF
          } = FF;
          return (0, iF.jsxs)("svg", {
            className: LF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iF.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, iF.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, iF.jsx)("path", {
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
        Icon: function(FF) {
          let {
            className: LF
          } = FF;
          return (0, iF.jsxs)("svg", {
            className: LF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iF.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, iF.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, iF.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, iF.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, iF.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, iF.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, iF.jsx)("circle", {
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
        Icon: function(FF) {
          let {
            className: LF
          } = FF;
          return (0, iF.jsxs)("svg", {
            className: LF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iF.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, iF.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, iF.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, iF.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, iF.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, iF.jsx)("circle", {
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
        Icon: function(FF) {
          let {
            className: LF
          } = FF;
          return (0, iF.jsxs)("svg", {
            className: LF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iF.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, iF.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: dF,
        fill: "Ice"
      },
      snowman: {
        Icon: FL,
        fill: "Ice"
      },
      star: {
        Icon: yL,
        fill: "Pine"
      },
      wall: {
        Icon: function(FF) {
          let {
            className: LF
          } = FF;
          return (0, iF.jsxs)("svg", {
            className: LF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, iF.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, iF.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function HL(FF) {
      let {
        icon: LF,
        className: yF
      } = FF;
      if (!LF || !(LF in uL)) return null;
      const {
        Icon: EF,
        fill: VF
      } = uL[LF];
      return (0, iF.jsx)("div", {
        className: `FortsBadge Fill-${VF}${yF?` ${yF}`:""}`,
        children: (0, iF.jsx)(EF, {})
      })
    }
    const NL = "snowballFortsIntroShown";

    function rL(FF) {
      var LF;
      const yF = (0, bF.g)(cF, FF.intro),
        [EF, VF] = (0, uF.useState)(null);
      (0, uF.useEffect)((() => {
        var FF;
        const LF = performance.now();
        if (yF.until <= LF) return;
        const EF = null !== (FF = wF.g.getItem(NL)) && void 0 !== FF ? FF : 0;
        wF.g.setItem(NL, EF + 1);
        const UF = EF < 3;
        VF({
          view: yF,
          card: UF,
          until: UF ? LF + 11e3 : yF.until,
          closableAt: LF + 1e3
        })
      }), [yF]);
      return {
        shown: function(FF) {
          const [, LF] = (0, uF.useState)(0);
          return (0, uF.useEffect)((() => {
            const yF = FF - performance.now();
            if (yF <= 0) return;
            const EF = window.setTimeout((() => {
              LF((FF => FF + 1))
            }), yF);
            return () => {
              window.clearTimeout(EF)
            }
          }), [FF]), FF > performance.now()
        }(null !== (LF = null === EF || void 0 === EF ? void 0 : EF.until) && void 0 !== LF ? LF : 0) ? EF : null,
        close: (0, uF.useCallback)((() => {
          VF(null)
        }), [])
      }
    }

    function AL(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF
      } = (0, GF.H)();
      return (0, iF.jsxs)(iF.Fragment, {
        children: [LF.map, LF.isNew && (0, iF.jsx)("span", {
          className: "FortsNewMap",
          children: yF("clientGameLobby:new")
        }), LF.modifier && `${LF.map?" \xb7 ":""}${yF(lF[LF.modifier].name)}`]
      })
    }

    function CL(FF) {
      var LF, yF;
      let {
        shown: EF,
        team: VF,
        close: UF
      } = FF;
      const {
        t: ZF
      } = (0, GF.H)(), {
        isTouchScreen: pF
      } = (0, ZL.k)(["isTouchScreen"]), HF = (0, pL.D)(), [NF, rF] = (0, uF.useState)(null), {
        top: AF
      } = (0, eF.O)(NF), JF = null !== (LF = null === EF || void 0 === EF ? void 0 : EF.card) && void 0 !== LF && LF;
      (0, vF.b)("FortsStateIntro", JF);
      const bF = null !== (yF = null === EF || void 0 === EF ? void 0 : EF.closableAt) && void 0 !== yF ? yF : 0;
      if ((0, uF.useEffect)((() => {
          if (!JF) return;
          const FF = () => {
            performance.now() >= bF && UF()
          };
          return window.addEventListener("pointerdown", FF, !0), () => {
            window.removeEventListener("pointerdown", FF, !0)
          }
        }), [JF, bF, UF]), !JF || !EF) return null;
      const QF = Boolean(EF.view.map || EF.view.modifier);
      return (0, iF.jsxs)("div", {
        ref: rF,
        className: CF()("FortsIntro", `Team-${VF}`),
        style: null === AF ? void 0 : {
          top: `max(${AF}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [QF && (0, iF.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, iF.jsx)(AL, {
            view: EF.view
          })
        }), (0, iF.jsx)("div", {
          className: "FortsIntroLead",
          children: ZF("snowballFortsHud:youreOn")
        }), (0, iF.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === VF ? (0, iF.jsx)(dF, {
            className: "FortsIntroCrest"
          }) : (0, iF.jsx)(FL, {
            className: "FortsIntroCrest"
          }), ZF(sF[VF])]
        }), (0, iF.jsx)("div", {
          className: "FortsIntroGoal",
          children: ZF("snowballFortsHud:introGoal")
        }), (0, iF.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, iF.jsx)(GL, {
            icon: "snowflake",
            text: ZF("snowballFortsHud:stepThrow")
          }), (0, iF.jsx)(GL, {
            icon: "wall",
            text: ZF("snowballFortsHud:stepBuild")
          }), (0, iF.jsx)(GL, {
            icon: "snowman",
            text: ZF("snowballFortsHud:stepThaw")
          })]
        }), !HF && (0, iF.jsx)("div", {
          className: "FortsIntroClose",
          children: ZF(pF ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, EF.view.key)
    }

    function JL(FF) {
      let {
        shown: LF,
        team: yF
      } = FF;
      const {
        t: EF
      } = (0, GF.H)();
      if (!LF || LF.card) return null;
      const VF = Boolean(LF.view.map || LF.view.modifier);
      return (0, iF.jsxs)("div", {
        className: CF()("FortsTeamChip", `Team-${yF}`),
        children: ["Ice" === yF ? (0, iF.jsx)(dF, {
          className: "FortsTeamChipCrest"
        }) : (0, iF.jsx)(FL, {
          className: "FortsTeamChipCrest"
        }), (0, iF.jsx)("b", {
          children: EF(sF[yF])
        }), VF && (0, iF.jsx)("span", {
          children: (0, iF.jsx)(AL, {
            view: LF.view
          })
        })]
      }, LF.view.key)
    }

    function GL(FF) {
      let {
        icon: LF,
        text: yF
      } = FF;
      return (0, iF.jsxs)("div", {
        className: "FortsStep",
        children: [(0, iF.jsx)(HL, {
          icon: LF,
          className: "FortsStepBadge"
        }), (0, iF.jsx)("span", {
          children: yF
        })]
      })
    }
    var eL = yF(65381),
      bL = yF(65383);

    function vL(FF) {
      let {
        store: LF,
        roundOver: yF
      } = FF;
      const {
        t: EF
      } = (0, GF.H)(), {
        wire: VF,
        startsAt: UF
      } = (0, bF.g)(KF, LF.board), [ZF, pF, , uF, , HF] = VF, NF = uF > 0;
      return !ZF || yF && !NF ? null : (0, iF.jsx)(eL.c, {
        status: (0, iF.jsx)(bL.h, {
          waiting: NF,
          waitingFor: uF,
          startsAt: UF,
          lead: (0, iF.jsxs)(iF.Fragment, {
            children: [ZF, pF && (0, iF.jsx)("span", {
              className: "FortsNewMap",
              children: EF("clientGameLobby:new")
            })]
          }),
          children: HF ? (0, iF.jsx)(ML, {
            prize: HF
          }) : void 0
        }),
        cards: null
      })
    }

    function QL(FF) {
      let {
        store: LF
      } = FF;
      const {
        t: yF
      } = (0, GF.H)(), EF = (0, bF.g)(KF, LF.board).wire[4];
      return 0 === EF.length ? null : (0, iF.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, iF.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, iF.jsx)(yL, {
            className: "FortsStarBoardIcon"
          }), yF("snowballFortsHud:starBoard")]
        }), EF.map(((FF, LF) => {
          let [yF, EF] = FF;
          return (0, iF.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, iF.jsx)("b", {
              children: LF + 1
            }), (0, iF.jsx)("span", {
              children: yF
            }), (0, iF.jsxs)("em", {
              children: ["\u2b50 ", EF]
            })]
          }, yF)
        })), (0, iF.jsx)("div", {
          className: "FortsStarBoardHint",
          children: yF("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function ML(FF) {
      let {
        prize: [LF, yF]
      } = FF;
      const {
        t: EF
      } = (0, GF.H)();
      return LF >= yF ? (0, iF.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, iF.jsx)(LL, {
          className: "FortsPrizeIcon"
        }), EF("snowballFortsHud:prizeEarned")]
      }) : (0, iF.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, iF.jsx)(LL, {
          className: "FortsPrizeIcon"
        }), (0, iF.jsx)("span", {
          children: EF("snowballFortsHud:prizeGoal", {
            target: yF
          })
        }), (0, iF.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, iF.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, iF.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: LF / yF * 100 + "%"
              }
            })
          }), (0, iF.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [LF, "/", yF]
          })]
        })]
      })
    }
    const wL = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function aL(FF) {
      let {
        store: LF
      } = FF;
      const {
        t: yF
      } = (0, GF.H)(), EF = (0, bF.g)(WF, LF.item), VF = (0, QF.d)(EF.endsAt);
      if (!EF.item || VF <= 0) return null;
      const UF = pF[EF.item];
      return (0, iF.jsxs)("div", {
        className: CF()("FortsItemChip", `Item-${EF.item}`),
        children: [(0, iF.jsx)(HL, {
          icon: EF.item,
          className: "FortsItemBadge"
        }), (0, iF.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, iF.jsxs)("div", {
            className: "FortsItemName",
            children: [yF(SF[EF.item]), UF > 0 && (0, iF.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: UF
              }, ((FF, LF) => (0, iF.jsx)("i", {
                className: CF()({
                  Spent: LF >= EF.charges
                })
              }, LF)))
            })]
          }), (0, iF.jsx)("div", {
            className: "FortsItemHint",
            children: yF(wL[EF.item])
          }), (0, iF.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, iF.jsx)("i", {
              style: {
                animationDuration: `${EF.ms}ms`,
                animationDelay: `${Math.round(1e3*VF-EF.ms)}ms`
              }
            })
          })]
        })]
      }, `${EF.item}${EF.endsAt}`)
    }
    const RL = (0, uF.forwardRef)((function(FF, LF) {
        let {
          item: yF
        } = FF;
        const {
          t: EF
        } = (0, GF.H)(), {
          Icon: VF,
          fill: UF
        } = uL[yF && yF in uL ? yF : "crate"];
        return (0, iF.jsxs)("div", {
          ref: LF,
          className: "FortsMarker Kind-crate",
          children: [(0, iF.jsx)("div", {
            className: `FortsCrateBadge Fill-${UF}`,
            children: (0, iF.jsx)(VF, {
              className: "FortsMarkerIcon"
            })
          }), (0, iF.jsx)("span", {
            children: EF(yF && yF in SF ? SF[yF] : "snowballFortsHud:grab")
          })]
        })
      })),
      qL = "--fortsTopBarBottom",
      gL = 2 * Math.PI * 15;

    function fL(FF) {
      let {
        store: LF,
        reticle: yF,
        markers: EF
      } = FF;
      const VF = (0, bF.g)(XF, LF.round),
        UF = (0, bF.g)(kF, LF.self),
        ZF = (0, bF.g)(PF, LF.toasts),
        pF = (0, bF.g)(nF, LF.markers),
        uF = (0, bF.g)(DF, LF.frozenBy),
        HF = "roundEnd" === (0, bF.g)(IF, LF.roundEnd).wire[0],
        NF = "round" === VF.wire[0] ? VF.wire[1] : null,
        rF = rL(LF);
      return (0, iF.jsxs)(iF.Fragment, {
        children: [(0, iF.jsx)(IL, {
          wire: pF,
          markers: EF
        }), (0, iF.jsx)(nL, {
          self: UF,
          frozenByName: uF[0],
          markers: EF
        }), (0, iF.jsx)(PL, {
          reticle: yF
        }), NF && (0, iF.jsx)(CL, {
          shown: rF.shown,
          team: NF,
          close: rF.close
        }), (0, iF.jsx)(UL, {
          store: LF
        }), (0, iF.jsx)(DL, {
          toast: ZF.big,
          className: "FortsBig"
        }), !HF && (0, iF.jsx)(tL, {
          round: VF,
          markers: EF,
          intro: rF.shown
        }), !NF && (0, iF.jsx)(vL, {
          store: LF,
          roundOver: HF
        }), !NF && !HF && (0, iF.jsx)(QL, {
          store: LF
        }), (0, iF.jsxs)(JF.f, {
          children: [(0, iF.jsx)(aL, {
            store: LF
          }), (0, iF.jsx)(DL, {
            toast: ZF.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const tL = (0, uF.memo)((function(FF) {
      let {
        round: LF,
        markers: yF,
        intro: EF
      } = FF;
      const {
        t: VF
      } = (0, GF.H)(), [UF, ZF] = (0, uF.useState)(null), {
        top: pF
      } = (0, eF.O)(UF), HF = "round" === LF.wire[0] ? LF.wire[5] : null;
      if ((0, uF.useLayoutEffect)((() => {
          if (!UF) return;
          const FF = UF.querySelector(".FortsClock"),
            LF = () => {
              var LF, EF;
              const VF = (null !== FF && void 0 !== FF ? FF : UF).getBoundingClientRect().bottom;
              yF.setTopBarBottom(VF), yF.refreshRootFont();
              const ZF = null !== (LF = null === (EF = UF.offsetParent) || void 0 === EF ? void 0 : EF.getBoundingClientRect().top) && void 0 !== LF ? LF : 0;
              document.documentElement.style.setProperty(qL, `${Math.ceil(VF-ZF)}px`)
            };
          LF();
          const EF = new ResizeObserver(LF);
          return EF.observe(UF), null === FF || void 0 === FF || FF.addEventListener("transitionend", LF), FF && EF.observe(FF), () => {
            EF.disconnect(), null === FF || void 0 === FF || FF.removeEventListener("transitionend", LF), yF.setTopBarBottom(0), document.documentElement.style.removeProperty(qL)
          }
        }), [UF, pF, HF, yF]), "round" !== LF.wire[0]) return null;
      const [, NF, rF, AF, , JF] = LF.wire, bF = rF / AF * 100;
      return (0, iF.jsxs)("div", {
        ref: ZF,
        className: CF()("FortsTopBar", `You-${NF}`, `Phase-${JF}`),
        style: null === pF ? void 0 : {
          top: pF
        },
        children: [(0, iF.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, iF.jsx)(dF, {
            className: "FortsCrestIcon"
          }), (0, iF.jsx)("span", {
            children: VF("snowballFortsHud:ice")
          }), "Ice" === NF && (0, iF.jsx)("em", {
            children: VF("snowballFortsHud:you")
          })]
        }), (0, iF.jsx)(XL, {
          team: "Ice",
          rows: rF,
          leading: 2 * rF > AF,
          move: LF.move
        }), (0, iF.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, iF.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${bF}%`
            }
          }), (0, iF.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${bF}%`
            }
          }, rF)]
        }), (0, iF.jsx)(XL, {
          team: "Snow",
          rows: AF - rF,
          leading: 2 * rF < AF,
          move: LF.move
        }), (0, iF.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, iF.jsx)(FL, {
            className: "FortsCrestIcon"
          }), (0, iF.jsx)("span", {
            children: VF("snowballFortsHud:snow")
          }), "Snow" === NF && (0, iF.jsx)("em", {
            children: VF("snowballFortsHud:you")
          })]
        }), (0, iF.jsx)(kL, {
          round: LF
        }), (0, iF.jsx)(JL, {
          shown: EF,
          team: NF
        })]
      })
    }));

    function XL(FF) {
      var LF, yF;
      let {
        team: EF,
        rows: VF,
        leading: UF,
        move: ZF
      } = FF;
      const pF = (null === ZF || void 0 === ZF ? void 0 : ZF.gainer) === EF ? ZF : null,
        [HF, NF] = (0, uF.useState)(null !== (LF = null === pF || void 0 === pF ? void 0 : pF.key) && void 0 !== LF ? LF : 0),
        rF = null !== pF && pF.key !== HF;
      return (0, iF.jsxs)("div", {
        className: CF()("FortsRowsHeld", EF, {
          Leading: UF
        }),
        children: [(0, iF.jsx)("b", {
          className: CF()({
            Gained: rF
          }),
          children: VF
        }, `rows${null!==(yF=null===pF||void 0===pF?void 0:pF.key)&&void 0!==yF?yF:0}`), rF && (0, iF.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            NF(pF.key)
          },
          children: ["+", pF.rows]
        }, `gain${pF.key}`)]
      })
    }

    function kL(FF) {
      let {
        round: LF
      } = FF;
      const {
        t: yF
      } = (0, GF.H)(), EF = Math.max(0, Math.ceil((0, QF.d)(LF.endsAt)));
      if ("round" !== LF.wire[0]) return null;
      const VF = LF.wire[5],
        UF = "starting" === VF ? Math.ceil(LF.wire[4] / 1e3) : EF,
        ZF = "starting" !== VF && EF <= 10;
      return (0, iF.jsxs)("div", {
        className: CF()("FortsClock", {
          Urgent: ZF
        }),
        children: ["blizzard" === VF && (0, iF.jsx)("span", {
          className: "FortsClockTag",
          children: yF("snowballFortsHud:blizzard")
        }), "suddenDeath" === VF && (0, iF.jsx)("span", {
          className: "FortsClockTag",
          children: yF("snowballFortsHud:suddenDeath")
        }), (0, iF.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(UF / 60), ":", String(UF % 60).padStart(2, "0")]
        }, ZF ? UF : "time")]
      })
    }
    const PL = (0, uF.memo)((function(FF) {
      let {
        reticle: LF
      } = FF;
      return (0, iF.jsxs)("div", {
        className: "FortsReticle",
        ref: LF.bindElement,
        children: [(0, iF.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, iF.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, iF.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: gL
            }
          }), (0, iF.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, iF.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, iF.jsx)(dF, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function nL(FF) {
      let {
        self: LF,
        frozenByName: yF,
        markers: EF
      } = FF;
      const {
        t: VF
      } = (0, GF.H)(), UF = (0, QF.d)(LF.frozenEndsAt), ZF = 0 !== LF.frozenEndsAt && UF > 0, pF = (0, QF.d)(LF.protectedEndsAt) > 0 && 0 !== LF.protectedEndsAt;
      return (0, vF.b)("FortsStateFrozen", ZF), ZF ? (0, iF.jsxs)("div", {
        className: CF()("FortsFrozen", {
          Thawing: LF.thawing
        }),
        children: [(0, iF.jsx)("div", {
          className: "FortsFrost"
        }), (0, iF.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, iF.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, iF.jsx)(dF, {
              className: "FortsFrozenIcon"
            }), VF("snowballFortsHud:frozen")]
          }), yF && (0, iF.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, iF.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: EF.bindArrow,
              children: "\u25b2"
            }), VF("snowballFortsHud:frozenBy", {
              name: TF(yF)
            })]
          }), (0, iF.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, iF.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, iF.jsx)("i", {
                style: {
                  animationDuration: `${LF.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*UF-LF.frozenMs)}ms`
                }
              }, LF.frozenEndsAt)
            }), (0, iF.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(UF)
            })]
          }), (0, iF.jsx)("div", {
            className: "FortsFrozenHint",
            children: LF.thawing ? VF("snowballFortsHud:thawing") : VF("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : pF ? (0, iF.jsx)("div", {
        className: "FortsSafe",
        children: VF("snowballFortsHud:safe")
      }) : null
    }
    const IL = (0, uF.memo)((function(FF) {
      let {
        wire: LF,
        markers: yF
      } = FF;
      const {
        t: EF
      } = (0, GF.H)();
      return (0, iF.jsxs)("div", {
        ref: yF.bindRoot,
        className: "FortsMarkers",
        children: [(0, iF.jsxs)("div", {
          ref: yF.bindThawBar,
          className: "FortsThawBar",
          children: [(0, iF.jsx)("span", {
            children: EF("snowballFortsHud:thawingFriend")
          }), (0, iF.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, iF.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, iF.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, iF.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: LF.map(((FF, LF) => {
            let [EF] = FF;
            return "frozenFriend" === EF ? (0, iF.jsxs)("g", {
              ref: yF.bindRing(LF),
              children: [(0, iF.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, iF.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${EF}${LF}`) : null
          }))
        }), LF.map(((FF, LF) => {
          let [VF, , , , , , UF] = FF;
          return "crate" === VF ? (0, iF.jsx)(RL, {
            ref: yF.bindMarker(LF),
            item: null !== UF && void 0 !== UF ? UF : ""
          }, `${VF}${LF}`) : "present" === VF ? (0, iF.jsxs)("div", {
            ref: yF.bindMarker(LF),
            className: "FortsMarker Kind-present",
            children: [(0, iF.jsx)(LL, {
              className: "FortsMarkerIcon"
            }), (0, iF.jsx)("span", {
              children: EF("snowballFortsHud:grab")
            })]
          }, `${VF}${LF}`) : (0, iF.jsxs)("div", {
            ref: yF.bindMarker(LF),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, iF.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, iF.jsx)(dF, {
                className: "FortsMarkerIcon"
              }), (0, iF.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, iF.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, iF.jsx)("span", {
              className: "FortsThawOut",
              children: EF("snowballFortsHud:thaw")
            }), (0, iF.jsx)("span", {
              className: "FortsThawBlocked",
              children: EF("snowballFortsHud:thawBlocked")
            }), (0, iF.jsxs)("span", {
              className: "FortsThawIn",
              children: [EF("snowballFortsHud:thawStay"), " ", (0, iF.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${VF}${LF}`)
        }))]
      })
    }));

    function DL(FF) {
      let {
        toast: LF,
        className: yF
      } = FF;
      const {
        t: EF
      } = (0, GF.H)(), VF = function(FF) {
        const [, LF] = (0, uF.useState)(0);
        (0, uF.useEffect)((() => {
          if (!FF) return;
          const yF = [FF.until, FF.until + RF].map((FF => window.setTimeout((() => {
            LF((FF => FF + 1))
          }), Math.max(0, FF - performance.now()))));
          return () => {
            for (const FF of yF) window.clearTimeout(FF)
          }
        }), [FF]);
        const yF = performance.now();
        if (!FF || yF >= FF.until + RF) return "hidden";
        return yF >= FF.until ? "leaving" : "shown"
      }(LF);
      if ("hidden" === VF || !LF) return null;
      const [, UF, ZF, , pF] = LF.wire, {
        title: HF,
        detail: NF
      } = function(FF, LF) {
        switch (LF[0]) {
          case "countdown":
            return {
              title: String(LF[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: FF(OF[LF[1]].title), detail: FF("snowballFortsHud:toastMomentSoon", {
                seconds: LF[2]
              })
            };
          case "moment":
            return {
              title: FF(OF[LF[1]].title), detail: FF(OF[LF[1]].detail)
            };
          case "modifier": {
            const yF = lF[LF[1]];
            return {
              title: FF("snowballFortsHud:toastModifier", {
                name: FF(yF.name)
              }),
              detail: FF(yF.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: FF("streakLost" === LF[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: FF("snowballFortsHud:toastStreakEnded", {
                by: TF(LF[1]),
                name: TF(LF[2]),
                rows: LF[3]
              })
            };
          case "streakYou":
            return {
              title: FF("snowballFortsHud:toastStreakYou", {
                count: LF[1]
              }), detail: FF("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: LF[1] ? FF("snowballFortsHud:toastCrateFor", {
                team: FF(sF[LF[1]])
              }) : FF("snowballFortsHud:toastCrateDrop"), detail: FF(LF[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: FF("snowballFortsHud:toastAlreadyHaveItem", {
                item: FF(SF[LF[1]])
              }), detail: FF("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: FF(YF[LF[0]], {
                item: FF(SF[LF[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: FF("snowballFortsHud:toastEnemyHasItem", {
                name: TF(LF[1]),
                item: FF(SF[LF[2]])
              }), detail: FF("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === LF[1] ? FF("snowballFortsHud:toastMistletoeThawedOne") : FF("snowballFortsHud:toastMistletoeThawedMany", {
                count: LF[1]
              }), detail: FF("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return LF[2] ? {
              title: FF("snowballFortsHud:toastPresentForYou"),
              detail: FF("snowballFortsHud:toastPresentGrab", {
                rows: LF[3]
              })
            } : {
              title: FF("snowballFortsHud:toastPresentFor", {
                team: FF(sF[LF[1]])
              }),
              detail: FF("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: FF("snowballFortsHud:toastGotPresent"), detail: FF("snowballFortsHud:toastPresentMoves", {
                rows: LF[1]
              })
            };
          case "almostThere":
            return {
              title: FF("snowballFortsHud:toastAlmostThere"), detail: FF("snowballFortsHud:toastPushInto", {
                team: FF(sF[LF[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [yF, EF] = xF[LF[0]];
            return {
              title: FF(yF, {
                name: TF(LF[1])
              }),
              detail: FF(EF)
            }
          }
          default: {
            const [yF, EF] = jF[LF[0]];
            return {
              title: FF(yF),
              detail: EF ? FF(EF) : ""
            }
          }
        }
      }(EF, UF), rF = (0, iF.jsxs)("div", {
        className: CF()(yF, `Tone-${ZF}`, {
          Leaving: "leaving" === VF,
          HasIcon: !!pF
        }),
        children: [(0, iF.jsx)(HL, {
          icon: pF,
          className: `${yF}Badge`
        }), (0, iF.jsxs)("div", {
          className: `${yF}Text`,
          children: [(0, iF.jsx)("div", {
            className: `${yF}Title`,
            children: HF
          }), NF && (0, iF.jsx)("div", {
            className: `${yF}Detail`,
            children: NF
          })]
        })]
      }, LF.key);
      return "FortsPlate" === yF ? (0, iF.jsx)("div", {
        className: CF()("FortsPlateWrap", {
          Leaving: "leaving" === VF
        }),
        children: rF
      }, LF.key) : rF
    }
    var WL = yF(65466),
      KL = yF(65696);
    const cL = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class mL {
      constructor(FF, LF, yF) {
        this.api = FF, this.localPlayerId = LF, this.store = yF, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = hL(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = FF => {
          this.bar = FF ? {
            root: FF,
            fill: FF.querySelector(".FortsThawBarFill"),
            seconds: FF.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = FF => {
          this.root = FF, this.shownSelfFrozen = !1
        }, this.bindArrow = FF => {
          this.arrow = FF, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.YG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = hL()
        }, window.addEventListener("resize", this.YG)
      }
      bindMarker(FF) {
        let LF = this.refs.get(FF);
        return LF || (LF = LF => {
          this.shownFlags.delete(FF), this.shownEdgeDeg.delete(FF), LF ? this.markers.set(FF, {
            marker: LF,
            meter: LF.querySelector(".FortsThawMeterFill"),
            seconds: LF.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(FF)
        }, this.refs.set(FF, LF)), LF
      }
      bindRing(FF) {
        let LF = this.ringRefs.get(FF);
        return LF || (LF = LF => {
          LF ? this.rings.set(FF, {
            group: LF,
            paths: [...LF.querySelectorAll("path")]
          }) : this.rings.delete(FF)
        }, this.ringRefs.set(FF, LF)), LF
      }
      setTopBarBottom(FF) {
        this.topBarBottom = FF
      }
      refreshRootFont() {
        this.rootFontPx = hL()
      }
      frame(FF) {
        const LF = (50 - FF.screenBandPct.y) / 100 * this.viewport.height,
          yF = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + LF
          },
          EF = this.api.checkValid(this.localPlayerId) ? this.api.YM(this.localPlayerId) : null,
          VF = performance.now(),
          ZF = this.store.self.frozenEndsAt > VF;
        this.root && ZF !== this.shownSelfFrozen && (this.shownSelfFrozen = ZF, this.root.classList.toggle("SelfFrozen", ZF)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((FF => {
          let [LF] = FF;
          return "frozenFriend" === LF
        })).length));
        let pF = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const uF = (this.touch ? 3 : 2.5) * this.rootFontPx,
          HF = this.store.markers.map(((FF, LF) => LF)).sort(((FF, LF) => {
            var yF, EF;
            return (null !== (yF = cL[this.store.markers[FF][0]]) && void 0 !== yF ? yF : 9) - (null !== (EF = cL[this.store.markers[LF][0]]) && void 0 !== EF ? EF : 9)
          }));
        for (const NF of HF) {
          const [LF, HF, rF, AF, CF, JF] = this.store.markers[NF], GF = this.markers.get(NF);
          if (!GF) continue;
          this.target[0] = HF, this.target[1] = rF + 3.3, this.target[2] = AF;
          const eF = FF.projectWorldPosToViewport(this.target),
            bF = null !== eF && void 0 !== eF ? eF : FF.projectWorldPosToScreenPos(this.target),
            vF = (0, KL.d)({
              x: bF.x,
              y: bF.y,
              text: eF
            }, yF, this.viewport),
            QF = !eF || vF.x !== bF.x || vF.y !== bF.y;
          if (QF && this.touch && vF.y > 55 && (vF.x = Math.min(vF.x, 78)), QF) {
            this.spreadOnEdge(vF);
            const FF = Math.round(180 * Math.atan2((vF.y - 50) / 100 * this.viewport.height, (vF.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(NF) !== FF && (this.shownEdgeDeg.set(NF, FF), GF.marker.style.setProperty("--edgeDeg", 5 * FF + "deg"))
          }
          QF || this.spreadOnScreen(vF);
          const MF = !QF && Math.hypot((vF.x - 50) / 100 * this.viewport.width, (vF.y - 50) / 100 * this.viewport.height) < uF;
          if (this.showFlags(NF, GF.marker, QF, MF), (0, WL.b)(GF.marker, Math.round(100 * vF.x) / 100, Math.round(100 * vF.y) / 100), "frozenFriend" === LF) {
            const LF = EF && !ZF ? Math.hypot(EF[0] - HF, EF[2] - AF) : 1 / 0,
              yF = this.runThaw(NF, GF, LF <= UF, CF, JF, VF);
            LF <= UF && (pF = Math.max(pF, yF)), this.drawRing(NF, FF, HF, rF, AF, LF)
          }
        }
        this.showBar(pF), this.turnArrow(FF.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.YG), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(FF, LF, yF, EF, VF, UF) {
        let pF = this.thaw.get(FF);
        pF || (pF = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(FF, pF)), yF && !pF.inRange && (pF.enteredAt = UF);
        let uF = 0;
        var HF;
        (VF && (uF = EF + (UF - this.store.markersAt) / ZF * 100), yF && (uF = Math.max(uF, (UF - pF.enteredAt) / ZF * 100)), uF = yF || VF ? Math.min(100, Math.max(uF, pF.shownPct)) : 0, yF !== pF.inRange && (pF.inRange = yF, LF.marker.classList.toggle("InRange", yF)), Math.round(uF) !== Math.round(pF.shownPct)) && (null === (HF = LF.meter) || void 0 === HF || HF.style.setProperty("stroke-dashoffset", String(100 - Math.round(uF))));
        pF.shownPct = uF;
        const NF = zL(uF);
        return LF.seconds && NF !== pF.seconds && (pF.seconds = NF, LF.seconds.textContent = NF), uF
      }
      showFlags(FF, LF, yF, EF) {
        const VF = (yF ? 1 : 0) | (EF ? 2 : 0);
        this.shownFlags.get(FF) === VF && this.shownMarkerEls.get(FF) === LF || (this.shownFlags.set(FF, VF), this.shownMarkerEls.set(FF, LF), LF.classList.toggle("AtEdge", yF), LF.classList.toggle("NearCentre", EF))
      }
      spreadOnScreen(FF) {
        const {
          width: LF,
          height: yF
        } = this.viewport;
        for (let EF = 0; EF < 4; EF++) {
          const EF = this.screenPlaced.find((EF => Math.hypot((EF.x - FF.x) / 100 * LF, (EF.y - FF.y) / 100 * yF) < 52));
          if (!EF) break;
          const VF = FF.x >= EF.x ? 1 : -1;
          FF.x = Math.max(2, Math.min(98, EF.x + VF * (60 / LF) * 100))
        }
        this.screenPlaced.push({
          x: FF.x,
          y: FF.y
        })
      }
      spreadOnEdge(FF) {
        const {
          width: LF,
          height: yF
        } = this.viewport, EF = Math.abs(FF.x - 50) / 100 >= Math.abs(FF.y - 50) / 100 - .001 && (FF.x < 10 || FF.x > 90);
        for (let VF = 0; VF < 6; VF++) {
          if (!this.edgePlaced.some((EF => Math.hypot((EF.x - FF.x) / 100 * LF, (EF.y - FF.y) / 100 * yF) < 48))) break;
          EF ? FF.y = Math.min(90, FF.y + 48 / yF * 100) : FF.x = Math.min(90, FF.x + 48 / LF * 100)
        }
        this.edgePlaced.push({
          x: FF.x,
          y: FF.y
        })
      }
      showBar(FF) {
        var LF;
        if (!this.bar) return;
        const yF = Math.round(FF);
        if (yF === this.barShownPct) return;
        const EF = yF >= 0;
        if (EF !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", EF), this.barShownPct = yF, yF < 0) return;
        null === (LF = this.bar.fill) || void 0 === LF || LF.style.setProperty("transform", `scaleX(${yF/100})`);
        const VF = zL(FF);
        this.bar.seconds && VF !== this.barSeconds && (this.barSeconds = VF, this.bar.seconds.textContent = VF)
      }
      keepThawFor(FF) {
        FF !== this.shownCount && (this.shownCount = FF, this.thaw.clear())
      }
      drawRing(FF, LF, yF, EF, VF, ZF) {
        var pF;
        const uF = this.rings.get(FF);
        if (!uF) return;
        const HF = ZF <= UF;
        uF.group.classList.contains("InRange") !== HF && uF.group.classList.toggle("InRange", HF);
        let NF = "";
        if (ZF <= 24) {
          let FF = !1;
          for (let ZF = 0; ZF <= 40; ZF++) {
            const pF = ZF / 40 * Math.PI * 2;
            this.target[0] = yF + Math.cos(pF) * UF, this.target[1] = EF + .06, this.target[2] = VF + Math.sin(pF) * UF;
            const uF = LF.projectWorldPosToViewport(this.target);
            uF ? (NF += `${FF?"L":"M"}${uF.x.toFixed(2)} ${uF.y.toFixed(2)}`, FF = !0) : FF = !1
          }
        }
        if ((null === (pF = uF.paths[0]) || void 0 === pF ? void 0 : pF.getAttribute("d")) !== NF)
          for (const UF of uF.paths) UF.setAttribute("d", NF)
      }
      turnArrow(FF) {
        const [LF, yF, EF] = this.store.frozenBy;
        if (!this.arrow || !LF || !this.api.checkValid(this.localPlayerId)) return;
        const VF = this.api.YM(this.localPlayerId),
          UF = Math.round(180 * (Math.atan2(yF - VF[0], EF - VF[2]) - FF) / Math.PI);
        UF !== this.shownArrowDeg && (this.shownArrowDeg = UF, this.arrow.style.transform = `rotate(${UF}deg)`)
      }
    }
    const hL = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      zL = FF => `${Math.max(0,(100-FF)/100*1.5).toFixed(1)}s`;
    yF(870).g.clientTicksPerSecond;
    var BL = yF(39218);
    const oL = "FortsHudActive";
    class sL {
      constructor(FF, LF, yF) {
        this.api = FF, this.localPlayerId = LF, this.store = yF, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = FF => {
          this.element = FF, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = FF => {
          let {
            duration: LF
          } = FF;
          if (!(LF >= 300) || !this.holdsLauncher()) return;
          const yF = performance.now();
          this.firedAt = yF, this.readyAt = yF + LF, this.fireMs = LF
        }, this.onTouchEnd = FF => {
          const LF = FF.changedTouches[0];
          LF && FF.target instanceof HTMLCanvasElement && (this.tap = {
            x: LF.clientX,
            y: LF.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(oL), this.barToken = MF.j.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const FF = this.element;
        if (!FF) return;
        const LF = performance.now(),
          yF = this.store.self.frozenEndsAt > LF,
          EF = Math.max(0, this.readyAt - LF),
          VF = Math.round(48 * (1 - Math.min(1, EF / this.fireMs))) / 48;
        VF !== this.shownFill && (this.shownFill = VF, FF.style.setProperty("--fortsReload", String(VF)));
        const UF = 0 === EF;
        UF !== this.shownReady && (UF && !1 === this.shownReady && !yF && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = UF, FF.classList.toggle("Ready", UF)), yF !== this.shownFrozen && (this.shownFrozen = yF, FF.classList.toggle("Frozen", yF));
        const ZF = (0, BL.e)();
        ZF !== this.shownTapAim && (this.shownTapAim = ZF, FF.classList.toggle("TapAim", ZF)), UF || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const pF = ZF && this.tapPlaced && LF < this.tapShownUntil;
        pF !== this.shownTapVisible && (this.shownTapVisible = pF, FF.classList.toggle("TapShown", pF))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const FF = performance.now();
        if (!(this.store.self.frozenEndsAt > FF) && this.holdsLauncher()) {
          if ((0, BL.e)()) {
            if (FF - this.tap.at > 150) return;
            this.placeAtTap()
          }
          FF >= this.readyAt - 50 || FF - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const FF of this.timers.values()) window.clearTimeout(FF);
        MF.j.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(oL), this.element = null
      }
      holdsLauncher() {
        var FF;
        return "Snowball Launcher" === (null === (FF = this.api.LO(this.localPlayerId)) || void 0 === FF ? void 0 : FF.name)
      }
      placeAtTap() {
        const FF = this.element;
        FF && (this.tapPlaced = !0, FF.style.setProperty("--fortsTapX", `${this.tap.x}px`), FF.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(FF, LF) {
        const yF = this.element;
        yF && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + LF), yF.classList.remove(FF), yF.offsetWidth, yF.classList.add(FF), window.clearTimeout(this.timers.get(FF)), this.timers.set(FF, window.setTimeout((() => {
          yF.classList.remove(FF)
        }), LF)))
      }
    }
    class SL {
      constructor(FF) {
        this.api = FF, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(FF, LF) {
        const yF = document.createElement("div");
        yF.className = "FortsSplat Froze", yF.hidden = !0;
        for (let VF = 0; VF < 8; VF++) {
          const FF = document.createElement("i");
          FF.style.rotate = 45 * VF + "deg", yF.append(FF)
        }
        const EF = document.createElement("b");
        EF.textContent = "FROZEN!", yF.append(EF), this.root.append(yF), this.splats.push({
          element: yF,
          victimId: FF,
          feet: LF,
          until: performance.now() + 800
        })
      }
      frame(FF) {
        if (0 === this.splats.length) return;
        const LF = performance.now();
        this.splats = this.splats.filter((yF => {
          var EF;
          if (LF >= yF.until) return yF.element.remove(), !1;
          const VF = null !== (EF = this.api.getPositionView(yF.victimId)) && void 0 !== EF ? EF : yF.feet;
          this.target[0] = VF[0], this.target[1] = VF[1] + 1.1, this.target[2] = VF[2];
          const UF = FF.projectWorldPosToViewport(this.target);
          return (0, WL.d)(yF.element, !UF), UF && (0, WL.b)(yF.element, UF.x, UF.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const lL = {
      ...rF.i,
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
    const OL = function(FF, LF, yF, EF) {
      let {
        localPlayerId: VF
      } = EF;
      const UF = new oF;
      let ZF = null,
        pF = null,
        rF = null,
        AF = null,
        CF = null;
      return {
        onCreate: FF => {
          ZF = new sL(FF, VF, UF), pF = new mL(FF, VF, UF), rF = new SL(FF), AF = new NF.c(FF, lL), CF = (0, HF.N)((0, uF.createElement)(fL, {
            store: UF,
            reticle: ZF,
            markers: pF
          }))
        },
        onClose: () => {
          var FF, LF, yF, EF, VF;
          null === (FF = CF) || void 0 === FF || FF(), null === (LF = ZF) || void 0 === LF || LF.dispose(), ZF = null, null === (yF = pF) || void 0 === yF || yF.dispose(), pF = null, null === (EF = rF) || void 0 === EF || EF.dispose(), rF = null, null === (VF = AF) || void 0 === VF || VF.dispose(), AF = null, UF.dispose()
        },
        onAfterRender: (FF, LF) => {
          var yF, EF, VF, uF;
          null === (yF = ZF) || void 0 === yF || yF.frame(), null === (EF = pF) || void 0 === EF || EF.frame(LF), null === (VF = rF) || void 0 === VF || VF.frame(LF), null === (uF = AF) || void 0 === uF || uF.onAfterRender(LF.cameraPosition, function(FF) {
            const LF = FF.round.wire;
            return "round" !== LF[0] ? 0 : "blizzard" === LF[5] || "suddenDeath" === LF[5] ? 1 : .25
          }(UF))
        },
        onPlayerClick: FF => {
          var LF;
          FF === VF && (null === (LF = ZF) || void 0 === LF || LF.clicked())
        },
        onReceivedMessageFromServer: (FF, LF) => {
          switch (FF) {
            case "fortsRound":
              UF.receiveRound(LF);
              break;
            case "fortsSelf":
              UF.receiveSelf(LF);
              break;
            case "fortsToast":
              UF.receiveToast(LF);
              break;
            case "fortsIntro":
              UF.receiveIntro(LF);
              break;
            case "fortsHit": {
              var yF, EF;
              const [FF, VF, UF, pF] = LF;
              null === (yF = ZF) || void 0 === yF || yF.hit(), null === (EF = rF) || void 0 === EF || EF.add(FF, [VF, UF, pF]);
              break
            }
            case "fortsFrozenBy":
              UF.receiveFrozenBy(LF);
              break;
            case "fortsMarkers":
              UF.receiveMarkers(LF);
              break;
            case "fortsBoard":
              UF.receiveBoard(LF);
              break;
            case "fortsItem":
              UF.receiveItem(LF);
              break;
            case "fortsRoundEnd":
              UF.receiveRoundEnd(LF)
          }
        }
      }
    }
  },
  65381: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(2687),
      VF = yF(65356),
      UF = yF(1343);

    function ZF(FF) {
      let {
        status: LF,
        cards: yF
      } = FF;
      const ZF = (0, EF.i)("localPlayerAlive");
      return (0, VF.p)() ? null : (0, UF.jsxs)(UF.Fragment, {
        children: [LF, ZF && yF]
      })
    }
  },
  65383: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => wF,
      f: () => RF,
      h: () => QF,
      i: () => aF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1824),
      pF = yF(1546),
      uF = yF(13025),
      HF = yF(1368),
      NF = yF(42466),
      rF = yF(1078),
      AF = yF(15),
      CF = yF(1469),
      JF = yF(22),
      GF = yF(65388),
      eF = yF(65399),
      bF = yF(1343);
    const vF = 10;

    function QF(FF) {
      let {
        waiting: LF,
        waitingFor: yF,
        startsAt: VF,
        lead: UF,
        children: ZF
      } = FF;
      const [NF, CF] = (0, EF.useState)(null), [vF, QF] = (0, EF.useState)(null), {
        isTouchScreen: wF
      } = (0, AF.k)(["isTouchScreen"]), aF = (0, rF.l)(HF.u) && wF, {
        top: RF,
        belowToasts: qF
      } = (0, uF.O)(NF, vF, !1, aF);
      (0, GF.d)(aF ? null : NF, RF);
      const gF = null === qF ? RF : Math.max(null !== RF && void 0 !== RF ? RF : 0, qF);
      return (0, EF.useLayoutEffect)((() => {
        JF.j.Hr(eF.b)
      }), [gF]), (0, bF.jsx)("div", {
        ref: QF,
        className: "LobbyStatusContainer",
        style: null === gF ? void 0 : {
          top: gF
        },
        children: (0, bF.jsxs)("div", {
          ref: CF,
          className: "LobbyStatus",
          children: [(0, bF.jsx)(MF, {
            waiting: LF,
            waitingFor: yF,
            startsAt: VF,
            lead: UF
          }), void 0 !== ZF && (0, bF.jsx)(pF.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: ZF
          })]
        })
      })
    }

    function MF(FF) {
      let {
        waiting: LF,
        waitingFor: yF,
        startsAt: EF,
        lead: VF
      } = FF;
      const {
        t: ZF
      } = (0, CF.H)(), uF = (0, NF.e)(LF ? 0 : EF);
      return (0, bF.jsxs)(pF.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== VF && (0, bF.jsx)("span", {
          className: "LobbyCountdownLead",
          children: VF
        }), LF && (0, bF.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === yF ? ZF("clientGameLobby:waiting") : ZF(1 === yF ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: yF
          })
        }), !LF && (0, bF.jsxs)(bF.Fragment, {
          children: [(0, bF.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: ZF("clientGameLobby:startingIn")
          }), (0, bF.jsx)("span", {
            className: UF()("LobbyCountdownTime", {
              Soon: uF < vF
            }),
            children: (0, NF.b)(uF)
          })]
        })]
      })
    }

    function wF(FF) {
      let {
        count: LF,
        cap: yF,
        mine: EF,
        style: VF,
        label: ZF,
        className: pF,
        title: uF
      } = FF;
      const {
        t: HF
      } = (0, CF.H)();
      return (0, bF.jsxs)("span", {
        className: UF()("LobbyPad", pF, {
          Mine: EF,
          Full: LF >= yF
        }),
        style: VF,
        title: uF,
        children: [ZF, (0, bF.jsx)("span", {
          className: "LobbyPadCount",
          children: HF("clientGameLobby:teamCount", {
            count: LF,
            cap: yF
          })
        })]
      })
    }

    function aF(FF) {
      let {
        onPad: LF
      } = FF;
      const {
        t: yF
      } = (0, CF.H)(), {
        isTouchScreen: EF
      } = (0, AF.k)(["isTouchScreen"]);
      return (0, bF.jsx)("span", {
        className: "LobbyTeamHint",
        children: yF(EF ? "clientGameLobby:teamHintTouch" : LF ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function RF(FF) {
      let {
        count: LF,
        max: yF
      } = FF;
      const {
        t: EF
      } = (0, CF.H)();
      return (0, bF.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, bF.jsx)(ZF.b, {
          name: "user-group"
        }), EF("clientGameLobby:players", {
          count: LF,
          max: yF
        })]
      })
    }
  },
  65399: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      d: () => bF
    });
    var EF = yF(70),
      VF = yF(4380),
      UF = yF(2801),
      ZF = yF(6391),
      pF = yF(1368),
      uF = yF(22);
    const HF = "lobbyStatusMoved",
      NF = 4,
      rF = 1e3,
      AF = [".LobbyStatus"],
      CF = [...AF, ".ChatIconWrapper", ".ChatInputWrapper"],
      JF = [...CF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      GF = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      eF = [...GF, ".HotBarContainer.Touch .TouchInventoryKey"];

    function bF(FF, LF) {
      const [yF, bF] = (0, EF.useState)(null);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const yF = () => {
          const yF = FF.getBoundingClientRect(),
            EF = FF => [...document.querySelectorAll(FF.join(","))].flatMap((FF => {
              const LF = FF.getBoundingClientRect(),
                EF = (LF.left + LF.right) / 2,
                VF = (0, UF.d)(FF) && !FF.closest(".HudPreviewStage");
              return LF.width > 0 && LF.height > 0 && EF > yF.left && EF < yF.right && VF ? [LF] : []
            })),
            VF = LF && matchMedia("(orientation: portrait)").matches,
            ZF = LF && ((0, pF.u)(window.innerWidth, window.innerHeight) || matchMedia(pF.e).matches);
          let uF = VF ? CF : AF;
          ZF && (uF = JF);
          let HF = 0;
          for (const FF of EF(uF)) HF = Math.max(HF, FF.bottom);
          let rF = VF && !ZF ? window.innerHeight / 2 : window.innerHeight;
          for (const FF of EF(ZF ? GF : eF)) rF = Math.min(rF, FF.top);
          const vF = {
            top: HF + NF,
            bottom: Math.max(HF + NF, rF - NF)
          };
          bF((FF => (null === FF || void 0 === FF ? void 0 : FF.top) === vF.top && FF.bottom === vF.bottom ? FF : vF))
        };
        let EF = 0;
        const vF = () => {
          cancelAnimationFrame(EF), EF = requestAnimationFrame(yF)
        };
        yF();
        const QF = setInterval(yF, rF);
        window.addEventListener("resize", vF);
        const MF = [(0, uF.l)(VF.f, vF), (0, uF.l)(ZF.c, vF), (0, uF.l)(HF, vF)];
        return () => {
          clearInterval(QF), cancelAnimationFrame(EF), window.removeEventListener("resize", vF);
          for (const FF of MF) FF()
        }
      }), [FF, LF]), yF
    }
  },
  65356: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF,
      g: () => eF,
      i: () => GF,
      l: () => CF,
      p: () => JF,
      q: () => rF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(2687),
      pF = yF(4166),
      uF = yF(1546),
      HF = yF(1527),
      NF = yF(1343);

    function rF() {
      const FF = (0, ZF.i)("hiddenPlayerNames");
      return (0, EF.useCallback)((LF => "" === LF ? "" : (0, HF.g)(LF, FF)), [FF])
    }

    function AF(FF) {
      var LF;
      let {
        playerId: yF
      } = FF;
      const EF = null === (LF = (0, ZF.i)("players").byId[yF]) || void 0 === LF ? void 0 : LF.cosmetics;
      return (0, NF.jsx)(pF.b, {
        cosmetics: null !== EF && void 0 !== EF ? EF : {}
      })
    }

    function CF() {
      return (0, ZF.f)("players", (FF => FF.localId))
    }

    function JF() {
      return (0, ZF.f)("connectedGame", (FF => FF.replay))
    }

    function GF(FF) {
      let {
        icon: LF,
        value: yF,
        label: EF,
        gold: VF = !1,
        surface: ZF
      } = FF;
      return (0, NF.jsxs)(uF.d, {
        level: 2,
        surface: ZF,
        className: "MatchStat",
        children: [(0, NF.jsxs)("b", {
          className: UF()("FullyFancyText", {
            Gold: VF
          }),
          children: [LF, yF]
        }), (0, NF.jsx)("span", {
          className: "SmallTextBold",
          children: EF
        })]
      })
    }

    function eF(FF) {
      let {
        children: LF
      } = FF;
      return (0, NF.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: LF
      })
    }
  },
  65390: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    var EF = yF(70),
      VF = yF(13025),
      UF = yF(22),
      ZF = yF(2378);

    function pF(FF, LF, yF, pF) {
      const uF = (0, EF.useRef)(pF);
      uF.current = pF, (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const {
          offsetVar: LF,
          gapRem: EF,
          find: pF,
          watch: HF
        } = yF, NF = FF => {
          const yF = null === FF ? "" : `${FF}px`;
          document.body.style.getPropertyValue(LF) !== yF && (document.body.style.setProperty(LF, yF), UF.j.Hr(VF.g))
        }, rF = new ResizeObserver((() => {
          CF()
        }));
        rF.observe(FF);
        let AF = [];
        const CF = () => {
          var LF;
          (() => {
            const FF = [VF.j, ...void 0 === HF ? [] : [HF]].map((FF => document.querySelector(FF))).filter((FF => null !== FF));
            AF = (0, VF.G)(rF, AF, FF)
          })();
          const yF = FF.getBoundingClientRect(),
            UF = pF(yF);
          if (null === (LF = uF.current) || void 0 === LF || LF.call(uF, UF ? {
              part: UF,
              rect: yF
            } : null), !UF) return void NF(null);
          const CF = EF * (0, ZF.getRemInPx)(),
            JF = UF.getBoundingClientRect().top - parseFloat(getComputedStyle(UF).marginTop);
          NF(Math.max(Math.ceil(CF), Math.ceil(yF.bottom + VF.s - JF)))
        };
        CF(), window.addEventListener("resize", CF);
        const JF = setInterval(CF, VF.d);
        return () => {
          var FF;
          clearInterval(JF), rF.disconnect(), window.removeEventListener("resize", CF), NF(null), null === (FF = uF.current) || void 0 === FF || FF.call(uF, null)
        }
      }), [FF, LF, yF])
    }
  },
  65388: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(13025),
      VF = yF(65390);
    const UF = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: FF => {
        const LF = document.querySelector(EF.k);
        return LF && (0, EF.J)(LF, FF) ? LF : null
      },
      watch: EF.k
    };

    function ZF(FF, LF, yF) {
      (0, VF.d)(FF, LF, UF, yF && (FF => {
        yF(null !== FF && (0, EF.K)(FF.part, FF.rect))
      }))
    }
  },
  65466: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      d: () => UF
    });
    const EF = new WeakMap;

    function VF(FF) {
      let LF = EF.get(FF);
      return LF || (LF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, EF.set(FF, LF)), LF
    }

    function UF(FF, LF) {
      const yF = VF(FF);
      yF.hidden !== LF && (yF.hidden = LF, FF.hidden = LF)
    }

    function ZF(FF, LF, yF) {
      const EF = VF(FF);
      EF.x === LF && EF.y === yF || (EF.x = LF, EF.y = yF, FF.style.translate = `${LF}vw ${yF}vh`)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);