export const id = 34;
export const ids = [34];
export const modules = {
  39014: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE
    });
    var uE = XE(86);

    function OE(EE, mE) {
      (0, uE.useLayoutEffect)((() => {
        if (!mE) return;
        const XE = document.documentElement.classList;
        return XE.add(EE), () => {
          XE.remove(EE)
        }
      }), [EE, mE])
    }
  },
  64854: (EE, mE, XE) => {
    function uE(EE, mE, XE) {
      var uE;
      const {
        width: OE,
        height: pE
      } = XE, lE = null !== (uE = EE.text) && void 0 !== uE ? uE : EE, UE = (lE.x / 100 - .5) * OE, DE = (lE.y / 100 - .5) * pE, qE = OE / 2 - mE.x;
      if (null !== EE.text && Math.abs(UE) <= qE && DE >= mE.top - pE / 2 && DE <= pE / 2 - mE.bottom) return {
        x: lE.x,
        y: lE.y
      };
      const CE = Math.min(0 === UE ? 1 / 0 : qE / Math.abs(UE), DE > 0 ? (pE / 2 - mE.bottom) / DE : DE < 0 ? (mE.top - pE / 2) / DE : 1 / 0);
      return !Number.isFinite(CE) || CE < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + UE * CE / OE * 100,
        y: 50 + DE * CE / pE * 100
      }
    }
    XE.d(mE, {
      d: () => uE
    })
  },
  65175: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => km
    });
    let uE = function(EE) {
      return EE[EE.Info = 0] = "Info", EE[EE.Own = 1] = "Own", EE[EE.Present = 2] = "Present", EE[EE.Urgent = 3] = "Urgent", EE
    }({});
    const OE = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      pE = 2.5,
      lE = 1500,
      UE = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var DE = XE(86),
      qE = XE(4274),
      CE = XE(64945),
      IE = XE(64951),
      cE = XE(1392),
      LE = XE.n(cE),
      ME = XE(41932),
      eE = XE(1530),
      AE = XE(12805),
      PE = XE(1979),
      oE = XE(39014),
      JE = XE(41962),
      TE = XE(33),
      yE = XE(51),
      bE = XE(64500);
    const HE = 180,
      hE = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function jE(EE, mE, XE) {
      const [, , ...uE] = EE;
      return [mE, XE, ...uE]
    }

    function zE(EE, mE, XE) {
      const uE = JSON.stringify(mE.wire[1]),
        OE = EE.waiting.filter((EE => JSON.stringify(EE.wire[1]) !== uE)),
        pE = mE.wire[5],
        lE = OE.findIndex((EE => EE.wire[5] < pE)),
        UE = -1 === lE ? [...OE, mE] : [...OE.slice(0, lE), mE, ...OE.slice(lE)];
      if (UE.length > 4) {
        const EE = UE[UE.length - 1].wire[5];
        UE.splice(UE.findIndex((mE => mE.wire[5] === EE)), 1)
      }
      const {
        plate: DE
      } = EE, qE = null !== DE && DE.until > XE ? {
        ...DE,
        until: Math.max(XE, Math.min(DE.until, EE.plateShownAt + 1800))
      } : DE;
      return {
        ...EE,
        plate: qE,
        waiting: UE
      }
    }

    function QE(EE, mE) {
      let XE = EE;
      if (XE.big && mE >= XE.big.until + HE && (XE = {
          ...XE,
          big: null
        }), XE.plate && mE < XE.plate.until + HE) return XE;
      const uE = XE.waiting.filter((EE => mE - EE.at < 8e3));
      if (0 === uE.length) return null === XE.plate && 0 === XE.waiting.length ? XE : {
        ...XE,
        plate: null,
        waiting: []
      };
      const [OE, ...pE] = uE, lE = pE.length > 0 ? Math.min(OE.wire[3], 1800) : OE.wire[3];
      return {
        ...XE,
        plate: {
          ...OE,
          until: mE + lE
        },
        plateShownAt: mE,
        waiting: pE
      }
    }
    const SE = "fortsRoundChanged",
      iE = "fortsSelfChanged",
      sE = "fortsToastChanged",
      RE = "fortsMarkersChanged",
      BE = "fortsRoundEndChanged",
      fE = "fortsFrozenByChanged",
      KE = "fortsItemChanged",
      gE = "fortsBoardChanged",
      WE = "fortsIntroChanged",
      xE = ["", !1, 0, 0, [], null],
      NE = "snowballFortsHintsSeen";

    function FE() {
      var EE;
      return null !== (EE = yE.f.getItem(NE)) && void 0 !== EE ? EE : []
    }

    function wE(EE) {
      var mE;
      const XE = EE[1][0];
      return null !== (mE = OE.find((EE => EE === XE))) && void 0 !== mE ? mE : null
    }
    class GE {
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
        }, this.toasts = hE, this.intro = {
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
          wire: xE,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(EE) {
        const mE = "round" === EE[0] && "starting" !== EE[5] ? (0, bE.b)(EE[4], this.round.endsAt) : 0;
        this.round = {
          wire: EE,
          endsAt: mE,
          move: this.lineMove(EE)
        }, "round" === EE[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === EE[0] && this.receiveBoard(xE), TE.n.DI(SE, this.round, !0)
      }
      lineMove(EE) {
        const mE = this.round.wire;
        if ("round" !== EE[0] || "starting" === EE[5]) return null;
        if ("round" !== mE[0] || "starting" === mE[5] || mE[2] === EE[2]) return this.round.move;
        const XE = EE[2] - mE[2],
          uE = XE > 0 ? "Ice" : "Snow",
          OE = Math.abs(XE),
          pE = performance.now(),
          lE = this.round.move,
          UE = (null === lE || void 0 === lE ? void 0 : lE.gainer) === uE && pE - this.moveAt < 100;
        return this.moveAt = pE, {
          gainer: uE,
          rows: UE ? lE.rows + OE : OE,
          key: ++this.moveKey
        }
      }
      receiveSelf(EE) {
        let [, , mE, XE, uE] = EE;
        const OE = performance.now(),
          pE = this.self.frozenEndsAt > OE;
        this.self = {
          frozenEndsAt: mE > 0 ? OE + mE : 0,
          frozenMs: mE > 0 ? pE ? this.self.frozenMs : mE : 1,
          thawing: XE,
          protectedEndsAt: uE > 0 ? OE + uE : 0
        }, TE.n.DI(iE, this.self, !0)
      }
      receiveToast(EE) {
        const mE = this.unseenOnly(EE);
        mE && this.setToasts(function(EE, mE, XE, OE) {
          const pE = {
            wire: mE,
            key: XE,
            at: OE,
            until: OE + mE[3]
          };
          if ("big" === mE[0]) {
            if (mE[5] === uE.Urgent || OE - EE.lastBigAt >= 15e3) {
              const {
                big: mE
              } = EE;
              return QE({
                ...null !== mE && mE.until - OE > mE.wire[3] / 2 && mE.wire[5] !== uE.Urgent ? zE(EE, {
                  ...mE,
                  at: OE,
                  wire: jE(mE.wire, "plate", mE.wire[1])
                }, OE) : EE,
                big: pE,
                lastBigAt: OE
              }, OE)
            }
            return QE(zE(EE, {
              ...pE,
              wire: jE(mE, "plate", mE[1])
            }, OE), OE)
          }
          return QE(zE(EE, pE, OE), OE)
        }(this.toasts, mE, ++this.toastKey, performance.now()))
      }
      receiveIntro(EE) {
        let [mE, XE, uE, OE] = EE;
        this.intro = {
          map: mE,
          isNew: XE,
          modifier: uE,
          key: this.intro.key + 1,
          until: performance.now() + OE
        }, TE.n.DI(WE, this.intro, !0)
      }
      receiveMarkers(EE) {
        this.markers = EE, this.markersAt = performance.now(), TE.n.DI(RE, this.markers, !0)
      }
      receiveRoundEnd(EE) {
        const mE = "roundEnd" === EE[0] ? performance.now() + EE[6] : 0;
        this.roundEnd = {
          wire: EE,
          key: this.roundEnd.key + 1,
          closesAt: mE
        }, TE.n.DI(BE, this.roundEnd, !0)
      }
      receiveItem(EE) {
        let [mE, XE, uE, OE] = EE;
        this.item = {
          item: mE,
          charges: XE,
          endsAt: performance.now() + uE,
          ms: Math.max(1, OE)
        }, TE.n.DI(KE, this.item, !0)
      }
      receiveBoard(EE) {
        this.board = {
          wire: EE,
          startsAt: (0, bE.b)(EE[2], this.board.startsAt)
        }, TE.n.DI(gE, this.board, !0)
      }
      receiveFrozenBy(EE) {
        this.frozenBy = EE, TE.n.DI(fE, this.frozenBy, !0)
      }
      unseenOnly(EE) {
        const mE = wE(EE);
        return mE && FE().includes(mE) ? "warmGot" === mE ? jE(EE, EE[0], ["warmReady"]) : null : EE
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(EE) {
        var mE;
        window.clearTimeout(this.toastTimer);
        const {
          plate: XE
        } = EE;
        XE && XE.key !== (null === (mE = this.toasts.plate) || void 0 === mE ? void 0 : mE.key) && function(EE) {
          const mE = wE(EE),
            XE = FE();
          mE && !XE.includes(mE) && yE.f.setItem(NE, [...XE, mE])
        }(XE.wire), EE !== this.toasts && (this.toasts = EE, TE.n.DI(sE, this.toasts, !0));
        const uE = function(EE) {
          const mE = [EE.big, EE.plate].filter((EE => null !== EE)).map((EE => EE.until + HE));
          return mE.length > 0 ? Math.min(...mE) : null
        }(EE);
        null !== uE && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(QE(this.toasts, performance.now()))
        }), Math.max(0, uE - performance.now())))
      }
    }
    const vE = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      nE = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      VE = {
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
      YE = {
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
      kE = {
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
      rE = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      ZE = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function dE(EE) {
      return EE.length > 12 ? `${EE.slice(0,12)}\u2026` : EE
    }
    var aE = XE(1412);

    function tE(EE) {
      let {
        className: mE
      } = EE;
      return (0, aE.jsx)("svg", {
        className: mE,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, aE.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((EE => (0, aE.jsxs)("g", {
            transform: `rotate(${EE})`,
            children: [(0, aE.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, aE.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, aE.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, EE)))
        })
      })
    }

    function Em(EE) {
      let {
        className: mE
      } = EE;
      return (0, aE.jsxs)("svg", {
        className: mE,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, aE.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, aE.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, aE.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, aE.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, aE.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, aE.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, aE.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function mm(EE) {
      let {
        className: mE
      } = EE;
      return (0, aE.jsxs)("svg", {
        className: mE,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, aE.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, aE.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, aE.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, aE.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Xm(EE) {
      let {
        className: mE
      } = EE;
      return (0, aE.jsx)("svg", {
        className: mE,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, aE.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const um = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Om = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      pm = (0, DE.memo)((function(EE) {
        let {
          store: mE
        } = EE;
        const {
          t: XE
        } = (0, eE.F)(), uE = (0, PE.f)(BE, mE.roundEnd), OE = Math.max(0, Math.ceil((0, JE.e)(uE.closesAt))), {
          wire: pE
        } = uE, lE = "roundEnd" === pE[0];
        if ((0, oE.b)("FortsStateRoundOver", lE), !lE) return null;
        const [, UE, DE, qE, CE, IE, , cE, ME, AE] = pE, TE = function(EE, mE) {
          let [, , XE, uE, OE, , , , , , pE] = mE;
          if (!XE) return "suddenDeathTime" === pE ? EE("snowballFortsHud:decidedLevel") : "";
          const lE = EE(vE[XE]),
            UE = EE(vE["Ice" === XE ? "Snow" : "Ice"]),
            DE = "Ice" === XE ? uE : OE - uE;
          switch (pE) {
            case "fort":
              return EE("snowballFortsHud:decidedFort", {
                team: lE,
                loser: UE
              });
            case "ground":
              return EE("snowballFortsHud:decidedGround", {
                team: lE,
                won: DE,
                lost: OE - DE
              });
            case "suddenDeath":
              return EE("snowballFortsHud:decidedSuddenDeath", {
                team: lE
              });
            case "suddenDeathTime":
              return EE("snowballFortsHud:decidedSuddenDeathTime", {
                team: lE
              });
            case "teamLeft":
              return EE("snowballFortsHud:decidedTeamLeft", {
                team: lE,
                loser: UE
              });
            default:
              return EE("snowballFortsHud:teamWins", {
                team: lE
              })
          }
        }(XE, pE);
        return (0, aE.jsxs)("div", {
          className: LE()("FortsRoundEnd", `Result-${UE}`, DE && `Winner-${DE}`),
          children: [(0, aE.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, aE.jsx)("div", {
              className: "FortsRibbon",
              children: (0, aE.jsx)("span", {
                children: XE(um[UE])
              })
            })
          }), TE && (0, aE.jsx)("div", {
            className: "FortsRoundEndSub",
            children: TE
          }), (0, aE.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, aE.jsx)(tE, {
              className: "FortsRoundEndCrest Ice"
            }), (0, aE.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, aE.jsx)("i", {
                style: {
                  width: qE / CE * 100 + "%"
                }
              }), (0, aE.jsx)("b", {
                style: {
                  left: qE / CE * 100 + "%"
                }
              })]
            }), (0, aE.jsx)(Em, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, aE.jsx)("div", {
            className: "FortsRoundEndYou",
            children: XE("snowballFortsHud:youStats", {
              freezes: ME,
              thaws: AE
            })
          }), IE.length > 0 && (0, aE.jsx)("div", {
            className: "FortsAwards",
            children: IE.map((EE => {
              let [mE, uE, OE, pE] = EE;
              return (0, aE.jsxs)("div", {
                className: LE()("FortsAward", `Team-${pE}`),
                children: [(0, aE.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: XE(Om[mE].title)
                }), (0, aE.jsx)("div", {
                  className: LE()("FortsAwardName", {
                    Long: uE.length > 14
                  }),
                  children: uE
                }), (0, aE.jsx)("div", {
                  className: "FortsAwardValue",
                  children: XE(Om[mE].count, {
                    count: OE
                  })
                })]
              }, mE)
            }))
          }), (0, aE.jsxs)("div", {
            className: "FortsNextRound",
            children: [XE("snowballFortsHud:toLobby", {
              seconds: OE
            }), cE && (0, aE.jsx)("b", {
              children: XE("snowballFortsHud:nextMap", {
                map: cE
              })
            })]
          })]
        }, uE.key)
      }));
    var lm = XE(25),
      Um = XE(1912);
    const Dm = {
      gift: {
        Icon: mm,
        fill: "Gold"
      },
      crate: {
        Icon: function(EE) {
          let {
            className: mE
          } = EE;
          return (0, aE.jsxs)("svg", {
            className: mE,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aE.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, aE.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, aE.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, aE.jsx)("rect", {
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
        Icon: function(EE) {
          let {
            className: mE
          } = EE;
          return (0, aE.jsxs)("svg", {
            className: mE,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aE.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, aE.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, aE.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, aE.jsx)("path", {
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
        Icon: function(EE) {
          let {
            className: mE
          } = EE;
          return (0, aE.jsxs)("svg", {
            className: mE,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aE.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, aE.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, aE.jsx)("path", {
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
        Icon: function(EE) {
          let {
            className: mE
          } = EE;
          return (0, aE.jsxs)("svg", {
            className: mE,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aE.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, aE.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, aE.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, aE.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, aE.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, aE.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, aE.jsx)("circle", {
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
        Icon: function(EE) {
          let {
            className: mE
          } = EE;
          return (0, aE.jsxs)("svg", {
            className: mE,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aE.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, aE.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, aE.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, aE.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, aE.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, aE.jsx)("circle", {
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
        Icon: function(EE) {
          let {
            className: mE
          } = EE;
          return (0, aE.jsxs)("svg", {
            className: mE,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aE.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, aE.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: tE,
        fill: "Ice"
      },
      snowman: {
        Icon: Em,
        fill: "Ice"
      },
      star: {
        Icon: Xm,
        fill: "Pine"
      },
      wall: {
        Icon: function(EE) {
          let {
            className: mE
          } = EE;
          return (0, aE.jsxs)("svg", {
            className: mE,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aE.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, aE.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function qm(EE) {
      let {
        icon: mE,
        className: XE
      } = EE;
      if (!mE || !(mE in Dm)) return null;
      const {
        Icon: uE,
        fill: OE
      } = Dm[mE];
      return (0, aE.jsx)("div", {
        className: `FortsBadge Fill-${OE}${XE?` ${XE}`:""}`,
        children: (0, aE.jsx)(uE, {})
      })
    }
    const Cm = "snowballFortsIntroShown";

    function Im(EE) {
      var mE;
      const XE = (0, PE.f)(WE, EE.intro),
        [uE, OE] = (0, DE.useState)(null);
      (0, DE.useEffect)((() => {
        var EE;
        const mE = performance.now();
        if (XE.until <= mE) return;
        const uE = null !== (EE = yE.f.getItem(Cm)) && void 0 !== EE ? EE : 0;
        yE.f.setItem(Cm, uE + 1);
        const pE = uE < 3;
        OE({
          view: XE,
          card: pE,
          until: pE ? mE + 11e3 : XE.until,
          closableAt: mE + 1e3
        })
      }), [XE]);
      return {
        shown: function(EE) {
          const [, mE] = (0, DE.useState)(0);
          return (0, DE.useEffect)((() => {
            const XE = EE - performance.now();
            if (XE <= 0) return;
            const uE = window.setTimeout((() => {
              mE((EE => EE + 1))
            }), XE);
            return () => {
              window.clearTimeout(uE)
            }
          }), [EE]), EE > performance.now()
        }(null !== (mE = null === uE || void 0 === uE ? void 0 : uE.until) && void 0 !== mE ? mE : 0) ? uE : null,
        close: (0, DE.useCallback)((() => {
          OE(null)
        }), [])
      }
    }

    function cm(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE
      } = (0, eE.F)();
      return (0, aE.jsxs)(aE.Fragment, {
        children: [mE.map, mE.isNew && (0, aE.jsx)("span", {
          className: "FortsNewMap",
          children: XE("clientGameLobby:new")
        }), mE.modifier && `${mE.map?" \xb7 ":""}${XE(VE[mE.modifier].name)}`]
      })
    }

    function Lm(EE) {
      var mE, XE;
      let {
        shown: uE,
        team: OE,
        close: pE
      } = EE;
      const {
        t: lE
      } = (0, eE.F)(), {
        isTouchScreen: UE
      } = (0, lm.m)(["isTouchScreen"]), qE = (0, Um.w)(), [CE, IE] = (0, DE.useState)(null), {
        top: cE
      } = (0, AE.M)(CE), ME = null !== (mE = null === uE || void 0 === uE ? void 0 : uE.card) && void 0 !== mE && mE;
      (0, oE.b)("FortsStateIntro", ME);
      const PE = null !== (XE = null === uE || void 0 === uE ? void 0 : uE.closableAt) && void 0 !== XE ? XE : 0;
      if ((0, DE.useEffect)((() => {
          if (!ME) return;
          const EE = () => {
            performance.now() >= PE && pE()
          };
          return window.addEventListener("pointerdown", EE, !0), () => {
            window.removeEventListener("pointerdown", EE, !0)
          }
        }), [ME, PE, pE]), !ME || !uE) return null;
      const JE = Boolean(uE.view.map || uE.view.modifier);
      return (0, aE.jsxs)("div", {
        ref: IE,
        className: LE()("FortsIntro", `Team-${OE}`),
        style: null === cE ? void 0 : {
          top: `max(${cE}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [JE && (0, aE.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, aE.jsx)(cm, {
            view: uE.view
          })
        }), (0, aE.jsx)("div", {
          className: "FortsIntroLead",
          children: lE("snowballFortsHud:youreOn")
        }), (0, aE.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === OE ? (0, aE.jsx)(tE, {
            className: "FortsIntroCrest"
          }) : (0, aE.jsx)(Em, {
            className: "FortsIntroCrest"
          }), lE(vE[OE])]
        }), (0, aE.jsx)("div", {
          className: "FortsIntroGoal",
          children: lE("snowballFortsHud:introGoal")
        }), (0, aE.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, aE.jsx)(em, {
            icon: "snowflake",
            text: lE("snowballFortsHud:stepThrow")
          }), (0, aE.jsx)(em, {
            icon: "wall",
            text: lE("snowballFortsHud:stepBuild")
          }), (0, aE.jsx)(em, {
            icon: "snowman",
            text: lE("snowballFortsHud:stepThaw")
          })]
        }), !qE && (0, aE.jsx)("div", {
          className: "FortsIntroClose",
          children: lE(UE ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, uE.view.key)
    }

    function Mm(EE) {
      let {
        shown: mE,
        team: XE
      } = EE;
      const {
        t: uE
      } = (0, eE.F)();
      if (!mE || mE.card) return null;
      const OE = Boolean(mE.view.map || mE.view.modifier);
      return (0, aE.jsxs)("div", {
        className: LE()("FortsTeamChip", `Team-${XE}`),
        children: ["Ice" === XE ? (0, aE.jsx)(tE, {
          className: "FortsTeamChipCrest"
        }) : (0, aE.jsx)(Em, {
          className: "FortsTeamChipCrest"
        }), (0, aE.jsx)("b", {
          children: uE(vE[XE])
        }), OE && (0, aE.jsx)("span", {
          children: (0, aE.jsx)(cm, {
            view: mE.view
          })
        })]
      }, mE.view.key)
    }

    function em(EE) {
      let {
        icon: mE,
        text: XE
      } = EE;
      return (0, aE.jsxs)("div", {
        className: "FortsStep",
        children: [(0, aE.jsx)(qm, {
          icon: mE,
          className: "FortsStepBadge"
        }), (0, aE.jsx)("span", {
          children: XE
        })]
      })
    }
    var Am = XE(64507),
      Pm = XE(64512);

    function om(EE) {
      let {
        store: mE,
        roundOver: XE
      } = EE;
      const {
        t: uE
      } = (0, eE.F)(), {
        wire: OE,
        startsAt: pE
      } = (0, PE.f)(gE, mE.board), [lE, UE, , DE, , qE] = OE, CE = DE > 0;
      return !lE || XE && !CE ? null : (0, aE.jsx)(Am.e, {
        status: (0, aE.jsx)(Pm.e, {
          waiting: CE,
          waitingFor: DE,
          startsAt: pE,
          lead: (0, aE.jsxs)(aE.Fragment, {
            children: [lE, UE && (0, aE.jsx)("span", {
              className: "FortsNewMap",
              children: uE("clientGameLobby:new")
            })]
          }),
          children: qE ? (0, aE.jsx)(Tm, {
            prize: qE
          }) : void 0
        }),
        cards: null
      })
    }

    function Jm(EE) {
      let {
        store: mE
      } = EE;
      const {
        t: XE
      } = (0, eE.F)(), uE = (0, PE.f)(gE, mE.board).wire[4];
      return 0 === uE.length ? null : (0, aE.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, aE.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, aE.jsx)(Xm, {
            className: "FortsStarBoardIcon"
          }), XE("snowballFortsHud:starBoard")]
        }), uE.map(((EE, mE) => {
          let [XE, uE] = EE;
          return (0, aE.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, aE.jsx)("b", {
              children: mE + 1
            }), (0, aE.jsx)("span", {
              children: XE
            }), (0, aE.jsxs)("em", {
              children: ["\u2b50 ", uE]
            })]
          }, XE)
        })), (0, aE.jsx)("div", {
          className: "FortsStarBoardHint",
          children: XE("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function Tm(EE) {
      let {
        prize: [mE, XE]
      } = EE;
      const {
        t: uE
      } = (0, eE.F)();
      return mE >= XE ? (0, aE.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, aE.jsx)(mm, {
          className: "FortsPrizeIcon"
        }), uE("snowballFortsHud:prizeEarned")]
      }) : (0, aE.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, aE.jsx)(mm, {
          className: "FortsPrizeIcon"
        }), (0, aE.jsx)("span", {
          children: uE("snowballFortsHud:prizeGoal", {
            target: XE
          })
        }), (0, aE.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, aE.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, aE.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: mE / XE * 100 + "%"
              }
            })
          }), (0, aE.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [mE, "/", XE]
          })]
        })]
      })
    }
    const ym = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function bm(EE) {
      let {
        store: mE
      } = EE;
      const {
        t: XE
      } = (0, eE.F)(), uE = (0, PE.f)(KE, mE.item), OE = (0, JE.e)(uE.endsAt);
      if (!uE.item || OE <= 0) return null;
      const pE = UE[uE.item];
      return (0, aE.jsxs)("div", {
        className: LE()("FortsItemChip", `Item-${uE.item}`),
        children: [(0, aE.jsx)(qm, {
          icon: uE.item,
          className: "FortsItemBadge"
        }), (0, aE.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, aE.jsxs)("div", {
            className: "FortsItemName",
            children: [XE(nE[uE.item]), pE > 0 && (0, aE.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: pE
              }, ((EE, mE) => (0, aE.jsx)("i", {
                className: LE()({
                  Spent: mE >= uE.charges
                })
              }, mE)))
            })]
          }), (0, aE.jsx)("div", {
            className: "FortsItemHint",
            children: XE(ym[uE.item])
          }), (0, aE.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, aE.jsx)("i", {
              style: {
                animationDuration: `${uE.ms}ms`,
                animationDelay: `${Math.round(1e3*OE-uE.ms)}ms`
              }
            })
          })]
        })]
      }, `${uE.item}${uE.endsAt}`)
    }
    const Hm = (0, DE.forwardRef)((function(EE, mE) {
        let {
          item: XE
        } = EE;
        const {
          t: uE
        } = (0, eE.F)(), {
          Icon: OE,
          fill: pE
        } = Dm[XE && XE in Dm ? XE : "crate"];
        return (0, aE.jsxs)("div", {
          ref: mE,
          className: "FortsMarker Kind-crate",
          children: [(0, aE.jsx)("div", {
            className: `FortsCrateBadge Fill-${pE}`,
            children: (0, aE.jsx)(OE, {
              className: "FortsMarkerIcon"
            })
          }), (0, aE.jsx)("span", {
            children: uE(XE && XE in nE ? nE[XE] : "snowballFortsHud:grab")
          })]
        })
      })),
      hm = "--fortsTopBarBottom",
      jm = 2 * Math.PI * 15;

    function zm(EE) {
      let {
        store: mE,
        reticle: XE,
        markers: uE
      } = EE;
      const OE = (0, PE.f)(SE, mE.round),
        pE = (0, PE.f)(iE, mE.self),
        lE = (0, PE.f)(sE, mE.toasts),
        UE = (0, PE.f)(RE, mE.markers),
        DE = (0, PE.f)(fE, mE.frozenBy),
        qE = "roundEnd" === (0, PE.f)(BE, mE.roundEnd).wire[0],
        CE = "round" === OE.wire[0] ? OE.wire[1] : null,
        IE = Im(mE);
      return (0, aE.jsxs)(aE.Fragment, {
        children: [(0, aE.jsx)(Bm, {
          wire: UE,
          markers: uE
        }), (0, aE.jsx)(Rm, {
          self: pE,
          frozenByName: DE[0],
          markers: uE
        }), (0, aE.jsx)(sm, {
          reticle: XE
        }), CE && (0, aE.jsx)(Lm, {
          shown: IE.shown,
          team: CE,
          close: IE.close
        }), (0, aE.jsx)(pm, {
          store: mE
        }), (0, aE.jsx)(fm, {
          toast: lE.big,
          className: "FortsBig"
        }), !qE && (0, aE.jsx)(Qm, {
          round: OE,
          markers: uE,
          intro: IE.shown
        }), !CE && (0, aE.jsx)(om, {
          store: mE,
          roundOver: qE
        }), !CE && !qE && (0, aE.jsx)(Jm, {
          store: mE
        }), (0, aE.jsxs)(ME.g, {
          children: [(0, aE.jsx)(bm, {
            store: mE
          }), (0, aE.jsx)(fm, {
            toast: lE.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Qm = (0, DE.memo)((function(EE) {
      let {
        round: mE,
        markers: XE,
        intro: uE
      } = EE;
      const {
        t: OE
      } = (0, eE.F)(), [pE, lE] = (0, DE.useState)(null), {
        top: UE
      } = (0, AE.M)(pE), qE = "round" === mE.wire[0] ? mE.wire[5] : null;
      if ((0, DE.useLayoutEffect)((() => {
          if (!pE) return;
          const EE = pE.querySelector(".FortsClock"),
            mE = () => {
              var mE, uE;
              const OE = (null !== EE && void 0 !== EE ? EE : pE).getBoundingClientRect().bottom;
              XE.setTopBarBottom(OE), XE.refreshRootFont();
              const lE = null !== (mE = null === (uE = pE.offsetParent) || void 0 === uE ? void 0 : uE.getBoundingClientRect().top) && void 0 !== mE ? mE : 0;
              document.documentElement.style.setProperty(hm, `${Math.ceil(OE-lE)}px`)
            };
          mE();
          const uE = new ResizeObserver(mE);
          return uE.observe(pE), null === EE || void 0 === EE || EE.addEventListener("transitionend", mE), EE && uE.observe(EE), () => {
            uE.disconnect(), null === EE || void 0 === EE || EE.removeEventListener("transitionend", mE), XE.setTopBarBottom(0), document.documentElement.style.removeProperty(hm)
          }
        }), [pE, UE, qE, XE]), "round" !== mE.wire[0]) return null;
      const [, CE, IE, cE, , ME] = mE.wire, PE = IE / cE * 100;
      return (0, aE.jsxs)("div", {
        ref: lE,
        className: LE()("FortsTopBar", `You-${CE}`, `Phase-${ME}`),
        style: null === UE ? void 0 : {
          top: UE
        },
        children: [(0, aE.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, aE.jsx)(tE, {
            className: "FortsCrestIcon"
          }), (0, aE.jsx)("span", {
            children: OE("snowballFortsHud:ice")
          }), "Ice" === CE && (0, aE.jsx)("em", {
            children: OE("snowballFortsHud:you")
          })]
        }), (0, aE.jsx)(Sm, {
          team: "Ice",
          rows: IE,
          leading: 2 * IE > cE,
          move: mE.move
        }), (0, aE.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, aE.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${PE}%`
            }
          }), (0, aE.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${PE}%`
            }
          }, IE)]
        }), (0, aE.jsx)(Sm, {
          team: "Snow",
          rows: cE - IE,
          leading: 2 * IE < cE,
          move: mE.move
        }), (0, aE.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, aE.jsx)(Em, {
            className: "FortsCrestIcon"
          }), (0, aE.jsx)("span", {
            children: OE("snowballFortsHud:snow")
          }), "Snow" === CE && (0, aE.jsx)("em", {
            children: OE("snowballFortsHud:you")
          })]
        }), (0, aE.jsx)(im, {
          round: mE
        }), (0, aE.jsx)(Mm, {
          shown: uE,
          team: CE
        })]
      })
    }));

    function Sm(EE) {
      var mE, XE;
      let {
        team: uE,
        rows: OE,
        leading: pE,
        move: lE
      } = EE;
      const UE = (null === lE || void 0 === lE ? void 0 : lE.gainer) === uE ? lE : null,
        [qE, CE] = (0, DE.useState)(null !== (mE = null === UE || void 0 === UE ? void 0 : UE.key) && void 0 !== mE ? mE : 0),
        IE = null !== UE && UE.key !== qE;
      return (0, aE.jsxs)("div", {
        className: LE()("FortsRowsHeld", uE, {
          Leading: pE
        }),
        children: [(0, aE.jsx)("b", {
          className: LE()({
            Gained: IE
          }),
          children: OE
        }, `rows${null!==(XE=null===UE||void 0===UE?void 0:UE.key)&&void 0!==XE?XE:0}`), IE && (0, aE.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            CE(UE.key)
          },
          children: ["+", UE.rows]
        }, `gain${UE.key}`)]
      })
    }

    function im(EE) {
      let {
        round: mE
      } = EE;
      const {
        t: XE
      } = (0, eE.F)(), uE = Math.max(0, Math.ceil((0, JE.e)(mE.endsAt)));
      if ("round" !== mE.wire[0]) return null;
      const OE = mE.wire[5],
        pE = "starting" === OE ? Math.ceil(mE.wire[4] / 1e3) : uE,
        lE = "starting" !== OE && uE <= 10;
      return (0, aE.jsxs)("div", {
        className: LE()("FortsClock", {
          Urgent: lE
        }),
        children: ["blizzard" === OE && (0, aE.jsx)("span", {
          className: "FortsClockTag",
          children: XE("snowballFortsHud:blizzard")
        }), "suddenDeath" === OE && (0, aE.jsx)("span", {
          className: "FortsClockTag",
          children: XE("snowballFortsHud:suddenDeath")
        }), (0, aE.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(pE / 60), ":", String(pE % 60).padStart(2, "0")]
        }, lE ? pE : "time")]
      })
    }
    const sm = (0, DE.memo)((function(EE) {
      let {
        reticle: mE
      } = EE;
      return (0, aE.jsxs)("div", {
        className: "FortsReticle",
        ref: mE.bindElement,
        children: [(0, aE.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, aE.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, aE.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: jm
            }
          }), (0, aE.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, aE.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, aE.jsx)(tE, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function Rm(EE) {
      let {
        self: mE,
        frozenByName: XE,
        markers: uE
      } = EE;
      const {
        t: OE
      } = (0, eE.F)(), pE = (0, JE.e)(mE.frozenEndsAt), lE = 0 !== mE.frozenEndsAt && pE > 0, UE = (0, JE.e)(mE.protectedEndsAt) > 0 && 0 !== mE.protectedEndsAt;
      return (0, oE.b)("FortsStateFrozen", lE), lE ? (0, aE.jsxs)("div", {
        className: LE()("FortsFrozen", {
          Thawing: mE.thawing
        }),
        children: [(0, aE.jsx)("div", {
          className: "FortsFrost"
        }), (0, aE.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, aE.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, aE.jsx)(tE, {
              className: "FortsFrozenIcon"
            }), OE("snowballFortsHud:frozen")]
          }), XE && (0, aE.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, aE.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: uE.bindArrow,
              children: "\u25b2"
            }), OE("snowballFortsHud:frozenBy", {
              name: dE(XE)
            })]
          }), (0, aE.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, aE.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, aE.jsx)("i", {
                style: {
                  animationDuration: `${mE.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*pE-mE.frozenMs)}ms`
                }
              }, mE.frozenEndsAt)
            }), (0, aE.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(pE)
            })]
          }), (0, aE.jsx)("div", {
            className: "FortsFrozenHint",
            children: mE.thawing ? OE("snowballFortsHud:thawing") : OE("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : UE ? (0, aE.jsx)("div", {
        className: "FortsSafe",
        children: OE("snowballFortsHud:safe")
      }) : null
    }
    const Bm = (0, DE.memo)((function(EE) {
      let {
        wire: mE,
        markers: XE
      } = EE;
      const {
        t: uE
      } = (0, eE.F)();
      return (0, aE.jsxs)("div", {
        ref: XE.bindRoot,
        className: "FortsMarkers",
        children: [(0, aE.jsxs)("div", {
          ref: XE.bindThawBar,
          className: "FortsThawBar",
          children: [(0, aE.jsx)("span", {
            children: uE("snowballFortsHud:thawingFriend")
          }), (0, aE.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, aE.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, aE.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, aE.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: mE.map(((EE, mE) => {
            let [uE] = EE;
            return "frozenFriend" === uE ? (0, aE.jsxs)("g", {
              ref: XE.bindRing(mE),
              children: [(0, aE.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, aE.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${uE}${mE}`) : null
          }))
        }), mE.map(((EE, mE) => {
          let [OE, , , , , , pE] = EE;
          return "crate" === OE ? (0, aE.jsx)(Hm, {
            ref: XE.bindMarker(mE),
            item: null !== pE && void 0 !== pE ? pE : ""
          }, `${OE}${mE}`) : "present" === OE ? (0, aE.jsxs)("div", {
            ref: XE.bindMarker(mE),
            className: "FortsMarker Kind-present",
            children: [(0, aE.jsx)(mm, {
              className: "FortsMarkerIcon"
            }), (0, aE.jsx)("span", {
              children: uE("snowballFortsHud:grab")
            })]
          }, `${OE}${mE}`) : (0, aE.jsxs)("div", {
            ref: XE.bindMarker(mE),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, aE.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, aE.jsx)(tE, {
                className: "FortsMarkerIcon"
              }), (0, aE.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, aE.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, aE.jsx)("span", {
              className: "FortsThawOut",
              children: uE("snowballFortsHud:thaw")
            }), (0, aE.jsx)("span", {
              className: "FortsThawBlocked",
              children: uE("snowballFortsHud:thawBlocked")
            }), (0, aE.jsxs)("span", {
              className: "FortsThawIn",
              children: [uE("snowballFortsHud:thawStay"), " ", (0, aE.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${OE}${mE}`)
        }))]
      })
    }));

    function fm(EE) {
      let {
        toast: mE,
        className: XE
      } = EE;
      const {
        t: uE
      } = (0, eE.F)(), OE = function(EE) {
        const [, mE] = (0, DE.useState)(0);
        (0, DE.useEffect)((() => {
          if (!EE) return;
          const XE = [EE.until, EE.until + HE].map((EE => window.setTimeout((() => {
            mE((EE => EE + 1))
          }), Math.max(0, EE - performance.now()))));
          return () => {
            for (const EE of XE) window.clearTimeout(EE)
          }
        }), [EE]);
        const XE = performance.now();
        if (!EE || XE >= EE.until + HE) return "hidden";
        return XE >= EE.until ? "leaving" : "shown"
      }(mE);
      if ("hidden" === OE || !mE) return null;
      const [, pE, lE, , UE] = mE.wire, {
        title: qE,
        detail: CE
      } = function(EE, mE) {
        switch (mE[0]) {
          case "countdown":
            return {
              title: String(mE[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: EE(YE[mE[1]].title), detail: EE("snowballFortsHud:toastMomentSoon", {
                seconds: mE[2]
              })
            };
          case "moment":
            return {
              title: EE(YE[mE[1]].title), detail: EE(YE[mE[1]].detail)
            };
          case "modifier": {
            const XE = VE[mE[1]];
            return {
              title: EE("snowballFortsHud:toastModifier", {
                name: EE(XE.name)
              }),
              detail: EE(XE.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: EE("streakLost" === mE[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: EE("snowballFortsHud:toastStreakEnded", {
                by: dE(mE[1]),
                name: dE(mE[2]),
                rows: mE[3]
              })
            };
          case "streakYou":
            return {
              title: EE("snowballFortsHud:toastStreakYou", {
                count: mE[1]
              }), detail: EE("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: mE[1] ? EE("snowballFortsHud:toastCrateFor", {
                team: EE(vE[mE[1]])
              }) : EE("snowballFortsHud:toastCrateDrop"), detail: EE(mE[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: EE("snowballFortsHud:toastAlreadyHaveItem", {
                item: EE(nE[mE[1]])
              }), detail: EE("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: EE(rE[mE[0]], {
                item: EE(nE[mE[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: EE("snowballFortsHud:toastEnemyHasItem", {
                name: dE(mE[1]),
                item: EE(nE[mE[2]])
              }), detail: EE("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === mE[1] ? EE("snowballFortsHud:toastMistletoeThawedOne") : EE("snowballFortsHud:toastMistletoeThawedMany", {
                count: mE[1]
              }), detail: EE("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return mE[2] ? {
              title: EE("snowballFortsHud:toastPresentForYou"),
              detail: EE("snowballFortsHud:toastPresentGrab", {
                rows: mE[3]
              })
            } : {
              title: EE("snowballFortsHud:toastPresentFor", {
                team: EE(vE[mE[1]])
              }),
              detail: EE("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: EE("snowballFortsHud:toastGotPresent"), detail: EE("snowballFortsHud:toastPresentMoves", {
                rows: mE[1]
              })
            };
          case "almostThere":
            return {
              title: EE("snowballFortsHud:toastAlmostThere"), detail: EE("snowballFortsHud:toastPushInto", {
                team: EE(vE[mE[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [XE, uE] = ZE[mE[0]];
            return {
              title: EE(XE, {
                name: dE(mE[1])
              }),
              detail: EE(uE)
            }
          }
          default: {
            const [XE, uE] = kE[mE[0]];
            return {
              title: EE(XE),
              detail: uE ? EE(uE) : ""
            }
          }
        }
      }(uE, pE), IE = (0, aE.jsxs)("div", {
        className: LE()(XE, `Tone-${lE}`, {
          Leaving: "leaving" === OE,
          HasIcon: !!UE
        }),
        children: [(0, aE.jsx)(qm, {
          icon: UE,
          className: `${XE}Badge`
        }), (0, aE.jsxs)("div", {
          className: `${XE}Text`,
          children: [(0, aE.jsx)("div", {
            className: `${XE}Title`,
            children: qE
          }), CE && (0, aE.jsx)("div", {
            className: `${XE}Detail`,
            children: CE
          })]
        })]
      }, mE.key);
      return "FortsPlate" === XE ? (0, aE.jsx)("div", {
        className: LE()("FortsPlateWrap", {
          Leaving: "leaving" === OE
        }),
        children: IE
      }, mE.key) : IE
    }
    var Km = XE(64599),
      gm = XE(64854);
    const Wm = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class xm {
      constructor(EE, mE, XE) {
        this.api = EE, this.localPlayerId = mE, this.store = XE, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Nm(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = EE => {
          this.bar = EE ? {
            root: EE,
            fill: EE.querySelector(".FortsThawBarFill"),
            seconds: EE.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = EE => {
          this.root = EE, this.shownSelfFrozen = !1
        }, this.bindArrow = EE => {
          this.arrow = EE, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.aT = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Nm()
        }, window.addEventListener("resize", this.aT)
      }
      bindMarker(EE) {
        let mE = this.refs.get(EE);
        return mE || (mE = mE => {
          this.shownFlags.delete(EE), this.shownEdgeDeg.delete(EE), mE ? this.markers.set(EE, {
            marker: mE,
            meter: mE.querySelector(".FortsThawMeterFill"),
            seconds: mE.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(EE)
        }, this.refs.set(EE, mE)), mE
      }
      bindRing(EE) {
        let mE = this.ringRefs.get(EE);
        return mE || (mE = mE => {
          mE ? this.rings.set(EE, {
            group: mE,
            paths: [...mE.querySelectorAll("path")]
          }) : this.rings.delete(EE)
        }, this.ringRefs.set(EE, mE)), mE
      }
      setTopBarBottom(EE) {
        this.topBarBottom = EE
      }
      refreshRootFont() {
        this.rootFontPx = Nm()
      }
      frame(EE) {
        const mE = (50 - EE.screenBandPct.y) / 100 * this.viewport.height,
          XE = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + mE
          },
          uE = this.api.checkValid(this.localPlayerId) ? this.api.Fy(this.localPlayerId) : null,
          OE = performance.now(),
          lE = this.store.self.frozenEndsAt > OE;
        this.root && lE !== this.shownSelfFrozen && (this.shownSelfFrozen = lE, this.root.classList.toggle("SelfFrozen", lE)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((EE => {
          let [mE] = EE;
          return "frozenFriend" === mE
        })).length));
        let UE = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const DE = (this.touch ? 3 : 2.5) * this.rootFontPx,
          qE = this.store.markers.map(((EE, mE) => mE)).sort(((EE, mE) => {
            var XE, uE;
            return (null !== (XE = Wm[this.store.markers[EE][0]]) && void 0 !== XE ? XE : 9) - (null !== (uE = Wm[this.store.markers[mE][0]]) && void 0 !== uE ? uE : 9)
          }));
        for (const CE of qE) {
          const [mE, qE, IE, cE, LE, ME] = this.store.markers[CE], eE = this.markers.get(CE);
          if (!eE) continue;
          this.target[0] = qE, this.target[1] = IE + 3.3, this.target[2] = cE;
          const AE = EE.projectWorldPosToViewport(this.target),
            PE = null !== AE && void 0 !== AE ? AE : EE.projectWorldPosToScreenPos(this.target),
            oE = (0, gm.d)({
              x: PE.x,
              y: PE.y,
              text: AE
            }, XE, this.viewport),
            JE = !AE || oE.x !== PE.x || oE.y !== PE.y;
          if (JE && this.touch && oE.y > 55 && (oE.x = Math.min(oE.x, 78)), JE) {
            this.spreadOnEdge(oE);
            const EE = Math.round(180 * Math.atan2((oE.y - 50) / 100 * this.viewport.height, (oE.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(CE) !== EE && (this.shownEdgeDeg.set(CE, EE), eE.marker.style.setProperty("--edgeDeg", 5 * EE + "deg"))
          }
          JE || this.spreadOnScreen(oE);
          const TE = !JE && Math.hypot((oE.x - 50) / 100 * this.viewport.width, (oE.y - 50) / 100 * this.viewport.height) < DE;
          if (this.showFlags(CE, eE.marker, JE, TE), (0, Km.e)(eE.marker, Math.round(100 * oE.x) / 100, Math.round(100 * oE.y) / 100), "frozenFriend" === mE) {
            const mE = uE && !lE ? Math.hypot(uE[0] - qE, uE[2] - cE) : 1 / 0,
              XE = this.runThaw(CE, eE, mE <= pE, LE, ME, OE);
            mE <= pE && (UE = Math.max(UE, XE)), this.drawRing(CE, EE, qE, IE, cE, mE)
          }
        }
        this.showBar(UE), this.turnArrow(EE.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.aT), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(EE, mE, XE, uE, OE, pE) {
        let UE = this.thaw.get(EE);
        UE || (UE = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(EE, UE)), XE && !UE.inRange && (UE.enteredAt = pE);
        let DE = 0;
        var qE;
        (OE && (DE = uE + (pE - this.store.markersAt) / lE * 100), XE && (DE = Math.max(DE, (pE - UE.enteredAt) / lE * 100)), DE = XE || OE ? Math.min(100, Math.max(DE, UE.shownPct)) : 0, XE !== UE.inRange && (UE.inRange = XE, mE.marker.classList.toggle("InRange", XE)), Math.round(DE) !== Math.round(UE.shownPct)) && (null === (qE = mE.meter) || void 0 === qE || qE.style.setProperty("stroke-dashoffset", String(100 - Math.round(DE))));
        UE.shownPct = DE;
        const CE = Fm(DE);
        return mE.seconds && CE !== UE.seconds && (UE.seconds = CE, mE.seconds.textContent = CE), DE
      }
      showFlags(EE, mE, XE, uE) {
        const OE = (XE ? 1 : 0) | (uE ? 2 : 0);
        this.shownFlags.get(EE) === OE && this.shownMarkerEls.get(EE) === mE || (this.shownFlags.set(EE, OE), this.shownMarkerEls.set(EE, mE), mE.classList.toggle("AtEdge", XE), mE.classList.toggle("NearCentre", uE))
      }
      spreadOnScreen(EE) {
        const {
          width: mE,
          height: XE
        } = this.viewport;
        for (let uE = 0; uE < 4; uE++) {
          const uE = this.screenPlaced.find((uE => Math.hypot((uE.x - EE.x) / 100 * mE, (uE.y - EE.y) / 100 * XE) < 52));
          if (!uE) break;
          const OE = EE.x >= uE.x ? 1 : -1;
          EE.x = Math.max(2, Math.min(98, uE.x + OE * (60 / mE) * 100))
        }
        this.screenPlaced.push({
          x: EE.x,
          y: EE.y
        })
      }
      spreadOnEdge(EE) {
        const {
          width: mE,
          height: XE
        } = this.viewport, uE = Math.abs(EE.x - 50) / 100 >= Math.abs(EE.y - 50) / 100 - .001 && (EE.x < 10 || EE.x > 90);
        for (let OE = 0; OE < 6; OE++) {
          if (!this.edgePlaced.some((uE => Math.hypot((uE.x - EE.x) / 100 * mE, (uE.y - EE.y) / 100 * XE) < 48))) break;
          uE ? EE.y = Math.min(90, EE.y + 48 / XE * 100) : EE.x = Math.min(90, EE.x + 48 / mE * 100)
        }
        this.edgePlaced.push({
          x: EE.x,
          y: EE.y
        })
      }
      showBar(EE) {
        var mE;
        if (!this.bar) return;
        const XE = Math.round(EE);
        if (XE === this.barShownPct) return;
        const uE = XE >= 0;
        if (uE !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", uE), this.barShownPct = XE, XE < 0) return;
        null === (mE = this.bar.fill) || void 0 === mE || mE.style.setProperty("transform", `scaleX(${XE/100})`);
        const OE = Fm(EE);
        this.bar.seconds && OE !== this.barSeconds && (this.barSeconds = OE, this.bar.seconds.textContent = OE)
      }
      keepThawFor(EE) {
        EE !== this.shownCount && (this.shownCount = EE, this.thaw.clear())
      }
      drawRing(EE, mE, XE, uE, OE, lE) {
        var UE;
        const DE = this.rings.get(EE);
        if (!DE) return;
        const qE = lE <= pE;
        DE.group.classList.contains("InRange") !== qE && DE.group.classList.toggle("InRange", qE);
        let CE = "";
        if (lE <= 24) {
          let EE = !1;
          for (let lE = 0; lE <= 40; lE++) {
            const UE = lE / 40 * Math.PI * 2;
            this.target[0] = XE + Math.cos(UE) * pE, this.target[1] = uE + .06, this.target[2] = OE + Math.sin(UE) * pE;
            const DE = mE.projectWorldPosToViewport(this.target);
            DE ? (CE += `${EE?"L":"M"}${DE.x.toFixed(2)} ${DE.y.toFixed(2)}`, EE = !0) : EE = !1
          }
        }
        if ((null === (UE = DE.paths[0]) || void 0 === UE ? void 0 : UE.getAttribute("d")) !== CE)
          for (const pE of DE.paths) pE.setAttribute("d", CE)
      }
      turnArrow(EE) {
        const [mE, XE, uE] = this.store.frozenBy;
        if (!this.arrow || !mE || !this.api.checkValid(this.localPlayerId)) return;
        const OE = this.api.Fy(this.localPlayerId),
          pE = Math.round(180 * (Math.atan2(XE - OE[0], uE - OE[2]) - EE) / Math.PI);
        pE !== this.shownArrowDeg && (this.shownArrowDeg = pE, this.arrow.style.transform = `rotate(${pE}deg)`)
      }
    }
    const Nm = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Fm = EE => `${Math.max(0,(100-EE)/100*1.5).toFixed(1)}s`;
    XE(939).f.clientTicksPerSecond;
    var wm = XE(38760);
    const Gm = "FortsHudActive";
    class nm {
      constructor(EE, mE, XE) {
        this.api = EE, this.localPlayerId = mE, this.store = XE, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = EE => {
          this.element = EE, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = EE => {
          let {
            duration: mE
          } = EE;
          if (!(mE >= 300) || !this.holdsLauncher()) return;
          const XE = performance.now();
          this.firedAt = XE, this.readyAt = XE + mE, this.fireMs = mE
        }, this.onTouchEnd = EE => {
          const mE = EE.changedTouches[0];
          mE && EE.target instanceof HTMLCanvasElement && (this.tap = {
            x: mE.clientX,
            y: mE.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(Gm), this.barToken = TE.n.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const EE = this.element;
        if (!EE) return;
        const mE = performance.now(),
          XE = this.store.self.frozenEndsAt > mE,
          uE = Math.max(0, this.readyAt - mE),
          OE = Math.round(48 * (1 - Math.min(1, uE / this.fireMs))) / 48;
        OE !== this.shownFill && (this.shownFill = OE, EE.style.setProperty("--fortsReload", String(OE)));
        const pE = 0 === uE;
        pE !== this.shownReady && (pE && !1 === this.shownReady && !XE && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = pE, EE.classList.toggle("Ready", pE)), XE !== this.shownFrozen && (this.shownFrozen = XE, EE.classList.toggle("Frozen", XE));
        const lE = (0, wm.c)();
        lE !== this.shownTapAim && (this.shownTapAim = lE, EE.classList.toggle("TapAim", lE)), pE || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const UE = lE && this.tapPlaced && mE < this.tapShownUntil;
        UE !== this.shownTapVisible && (this.shownTapVisible = UE, EE.classList.toggle("TapShown", UE))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const EE = performance.now();
        if (!(this.store.self.frozenEndsAt > EE) && this.holdsLauncher()) {
          if ((0, wm.c)()) {
            if (EE - this.tap.at > 150) return;
            this.placeAtTap()
          }
          EE >= this.readyAt - 50 || EE - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const EE of this.timers.values()) window.clearTimeout(EE);
        TE.n.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(Gm), this.element = null
      }
      holdsLauncher() {
        var EE;
        return "Snowball Launcher" === (null === (EE = this.api.GV(this.localPlayerId)) || void 0 === EE ? void 0 : EE.name)
      }
      placeAtTap() {
        const EE = this.element;
        EE && (this.tapPlaced = !0, EE.style.setProperty("--fortsTapX", `${this.tap.x}px`), EE.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(EE, mE) {
        const XE = this.element;
        XE && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + mE), XE.classList.remove(EE), XE.offsetWidth, XE.classList.add(EE), window.clearTimeout(this.timers.get(EE)), this.timers.set(EE, window.setTimeout((() => {
          XE.classList.remove(EE)
        }), mE)))
      }
    }
    class Vm {
      constructor(EE) {
        this.api = EE, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(EE, mE) {
        const XE = document.createElement("div");
        XE.className = "FortsSplat Froze", XE.hidden = !0;
        for (let OE = 0; OE < 8; OE++) {
          const EE = document.createElement("i");
          EE.style.rotate = 45 * OE + "deg", XE.append(EE)
        }
        const uE = document.createElement("b");
        uE.textContent = "FROZEN!", XE.append(uE), this.root.append(XE), this.splats.push({
          element: XE,
          victimId: EE,
          feet: mE,
          until: performance.now() + 800
        })
      }
      frame(EE) {
        if (0 === this.splats.length) return;
        const mE = performance.now();
        this.splats = this.splats.filter((XE => {
          var uE;
          if (mE >= XE.until) return XE.element.remove(), !1;
          const OE = null !== (uE = this.api.getPositionView(XE.victimId)) && void 0 !== uE ? uE : XE.feet;
          this.target[0] = OE[0], this.target[1] = OE[1] + 1.1, this.target[2] = OE[2];
          const pE = EE.projectWorldPosToViewport(this.target);
          return (0, Km.h)(XE.element, !pE), pE && (0, Km.e)(XE.element, pE.x, pE.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Ym = {
      ...IE.h,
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
    const km = function(EE, mE, XE, uE) {
      let {
        localPlayerId: OE
      } = uE;
      const pE = new GE;
      let lE = null,
        UE = null,
        IE = null,
        cE = null,
        LE = null;
      return {
        onCreate: EE => {
          lE = new nm(EE, OE, pE), UE = new xm(EE, OE, pE), IE = new Vm(EE), cE = new CE.c(EE, Ym), LE = (0, qE.P)((0, DE.createElement)(zm, {
            store: pE,
            reticle: lE,
            markers: UE
          }))
        },
        onClose: () => {
          var EE, mE, XE, uE, OE;
          null === (EE = LE) || void 0 === EE || EE(), null === (mE = lE) || void 0 === mE || mE.dispose(), lE = null, null === (XE = UE) || void 0 === XE || XE.dispose(), UE = null, null === (uE = IE) || void 0 === uE || uE.dispose(), IE = null, null === (OE = cE) || void 0 === OE || OE.dispose(), cE = null, pE.dispose()
        },
        onAfterRender: (EE, mE) => {
          var XE, uE, OE, DE;
          null === (XE = lE) || void 0 === XE || XE.frame(), null === (uE = UE) || void 0 === uE || uE.frame(mE), null === (OE = IE) || void 0 === OE || OE.frame(mE), null === (DE = cE) || void 0 === DE || DE.onAfterRender(mE.cameraPosition, function(EE) {
            const mE = EE.round.wire;
            return "round" !== mE[0] ? 0 : "blizzard" === mE[5] || "suddenDeath" === mE[5] ? 1 : .25
          }(pE))
        },
        onPlayerClick: EE => {
          var mE;
          EE === OE && (null === (mE = lE) || void 0 === mE || mE.clicked())
        },
        onReceivedMessageFromServer: (EE, mE) => {
          switch (EE) {
            case "fortsRound":
              pE.receiveRound(mE);
              break;
            case "fortsSelf":
              pE.receiveSelf(mE);
              break;
            case "fortsToast":
              pE.receiveToast(mE);
              break;
            case "fortsIntro":
              pE.receiveIntro(mE);
              break;
            case "fortsHit": {
              var XE, uE;
              const [EE, OE, pE, UE] = mE;
              null === (XE = lE) || void 0 === XE || XE.hit(), null === (uE = IE) || void 0 === uE || uE.add(EE, [OE, pE, UE]);
              break
            }
            case "fortsFrozenBy":
              pE.receiveFrozenBy(mE);
              break;
            case "fortsMarkers":
              pE.receiveMarkers(mE);
              break;
            case "fortsBoard":
              pE.receiveBoard(mE);
              break;
            case "fortsItem":
              pE.receiveItem(mE);
              break;
            case "fortsRoundEnd":
              pE.receiveRoundEnd(mE)
          }
        }
      }
    }
  },
  64599: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => pE
    });
    const uE = new WeakMap;

    function OE(EE) {
      let mE = uE.get(EE);
      return mE || (mE = {
        hidden: EE.hidden,
        x: NaN,
        y: NaN
      }, uE.set(EE, mE)), mE
    }

    function pE(EE, mE) {
      const XE = OE(EE);
      XE.hidden !== mE && (XE.hidden = mE, EE.hidden = mE)
    }

    function lE(EE, mE, XE) {
      const uE = OE(EE);
      uE.x === mE && uE.y === XE || (uE.x = mE, uE.y = XE, EE.style.translate = `${mE}vw ${XE}vh`)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);