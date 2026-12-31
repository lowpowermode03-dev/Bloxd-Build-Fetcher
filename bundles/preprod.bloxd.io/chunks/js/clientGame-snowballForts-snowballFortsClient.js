export const id = 34;
export const ids = [34];
export const modules = {
  40545: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(76);

    function cU(UU, pU) {
      (0, EU.useLayoutEffect)((() => {
        if (!pU) return;
        const aU = document.documentElement.classList;
        return aU.add(UU), () => {
          aU.remove(UU)
        }
      }), [UU, pU])
    }
  },
  67066: (UU, pU, aU) => {
    function EU(UU, pU, aU) {
      var EU;
      const {
        width: cU,
        height: XU
      } = aU, dU = null !== (EU = UU.text) && void 0 !== EU ? EU : UU, HU = (dU.x / 100 - .5) * cU, sU = (dU.y / 100 - .5) * XU, hU = cU / 2 - pU.x;
      if (null !== UU.text && Math.abs(HU) <= hU && sU >= pU.top - XU / 2 && sU <= XU / 2 - pU.bottom) return {
        x: dU.x,
        y: dU.y
      };
      const DU = Math.min(0 === HU ? 1 / 0 : hU / Math.abs(HU), sU > 0 ? (XU / 2 - pU.bottom) / sU : sU < 0 ? (pU.top - XU / 2) / sU : 1 / 0);
      return !Number.isFinite(DU) || DU < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + HU * DU / cU * 100,
        y: 50 + sU * DU / XU * 100
      }
    }
    aU.d(pU, {
      d: () => EU
    })
  },
  67412: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => aa
    });
    let EU = function(UU) {
      return UU[UU.Info = 0] = "Info", UU[UU.Own = 1] = "Own", UU[UU.Present = 2] = "Present", UU[UU.Urgent = 3] = "Urgent", UU
    }({});
    const cU = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      XU = 2.5,
      dU = 1500,
      HU = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var sU = aU(76),
      hU = aU(5128),
      DU = aU(67172),
      vU = aU(67180),
      AU = aU(1423),
      nU = aU.n(AU),
      MU = aU(43370),
      KU = aU(1609),
      VU = aU(7462),
      bU = aU(2010),
      CU = aU(40545),
      rU = aU(43388),
      TU = aU(31),
      fU = aU(43),
      WU = aU(66706);
    const qU = 180,
      lU = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function RU(UU, pU, aU) {
      const [, , ...EU] = UU;
      return [pU, aU, ...EU]
    }

    function FU(UU, pU, aU, cU) {
      const XU = {
        wire: pU,
        key: aU,
        at: cU,
        until: cU + pU[3]
      };
      if ("big" === pU[0]) {
        if (pU[5] === EU.Urgent || cU - UU.lastBigAt >= 15e3) {
          const {
            big: pU
          } = UU;
          return IU({
            ...null !== pU && pU.until - cU > pU.wire[3] / 2 && pU.wire[5] !== EU.Urgent ? PU(UU, {
              ...pU,
              at: cU,
              wire: RU(pU.wire, "plate", pU.wire[1])
            }, cU) : UU,
            big: XU,
            lastBigAt: cU
          }, cU)
        }
        return IU(PU(UU, {
          ...XU,
          wire: RU(pU, "plate", pU[1])
        }, cU), cU)
      }
      return IU(PU(UU, XU, cU), cU)
    }

    function PU(UU, pU, aU) {
      const EU = JSON.stringify(pU.wire[1]),
        cU = UU.waiting.filter((UU => JSON.stringify(UU.wire[1]) !== EU)),
        XU = pU.wire[5],
        dU = cU.findIndex((UU => UU.wire[5] < XU)),
        HU = -1 === dU ? [...cU, pU] : [...cU.slice(0, dU), pU, ...cU.slice(dU)];
      if (HU.length > 4) {
        const UU = HU[HU.length - 1].wire[5];
        HU.splice(HU.findIndex((pU => pU.wire[5] === UU)), 1)
      }
      const {
        plate: sU
      } = UU, hU = null !== sU && sU.until > aU ? {
        ...sU,
        until: Math.max(aU, Math.min(sU.until, UU.plateShownAt + 1800))
      } : sU;
      return {
        ...UU,
        plate: hU,
        waiting: HU
      }
    }

    function IU(UU, pU) {
      let aU = UU;
      if (aU.big && pU >= aU.big.until + qU && (aU = {
          ...aU,
          big: null
        }), aU.plate && pU < aU.plate.until + qU) return aU;
      const EU = aU.waiting.filter((UU => pU - UU.at < 8e3));
      if (0 === EU.length) return null === aU.plate && 0 === aU.waiting.length ? aU : {
        ...aU,
        plate: null,
        waiting: []
      };
      const [cU, ...XU] = EU, dU = XU.length > 0 ? Math.min(cU.wire[3], 1800) : cU.wire[3];
      return {
        ...aU,
        plate: {
          ...cU,
          until: pU + dU
        },
        plateShownAt: pU,
        waiting: XU
      }
    }

    function ZU(UU) {
      const pU = [UU.big, UU.plate].filter((UU => null !== UU)).map((UU => UU.until + qU));
      return pU.length > 0 ? Math.min(...pU) : null
    }
    const xU = "fortsRoundChanged",
      zU = "fortsSelfChanged",
      BU = "fortsToastChanged",
      uU = "fortsMarkersChanged",
      YU = "fortsRoundEndChanged",
      NU = "fortsFrozenByChanged",
      LU = "fortsItemChanged",
      GU = "fortsBoardChanged",
      SU = "fortsIntroChanged",
      iU = ["", !1, 0, 0, [], null],
      jU = "snowballFortsHintsSeen";

    function eU() {
      var UU;
      return null !== (UU = fU.g.getItem(jU)) && void 0 !== UU ? UU : []
    }

    function QU(UU) {
      const pU = tU(UU),
        aU = eU();
      pU && !aU.includes(pU) && fU.g.setItem(jU, [...aU, pU])
    }

    function tU(UU) {
      var pU;
      const aU = UU[1][0];
      return null !== (pU = cU.find((UU => UU === aU))) && void 0 !== pU ? pU : null
    }
    class JU {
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
        }, this.toasts = lU, this.intro = {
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
          wire: iU,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(UU) {
        const pU = "round" === UU[0] && "starting" !== UU[5] ? (0, WU.e)(UU[4], this.round.endsAt) : 0;
        this.round = {
          wire: UU,
          endsAt: pU,
          move: this.lineMove(UU)
        }, "round" === UU[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === UU[0] && this.receiveBoard(iU), TU.n.Ov(xU, this.round, !0)
      }
      lineMove(UU) {
        const pU = this.round.wire;
        if ("round" !== UU[0] || "starting" === UU[5]) return null;
        if ("round" !== pU[0] || "starting" === pU[5] || pU[2] === UU[2]) return this.round.move;
        const aU = UU[2] - pU[2],
          EU = aU > 0 ? "Ice" : "Snow",
          cU = Math.abs(aU),
          XU = performance.now(),
          dU = this.round.move,
          HU = (null === dU || void 0 === dU ? void 0 : dU.gainer) === EU && XU - this.moveAt < 100;
        return this.moveAt = XU, {
          gainer: EU,
          rows: HU ? dU.rows + cU : cU,
          key: ++this.moveKey
        }
      }
      receiveSelf(UU) {
        let [, , pU, aU, EU] = UU;
        const cU = performance.now(),
          XU = this.self.frozenEndsAt > cU;
        this.self = {
          frozenEndsAt: pU > 0 ? cU + pU : 0,
          frozenMs: pU > 0 ? XU ? this.self.frozenMs : pU : 1,
          thawing: aU,
          protectedEndsAt: EU > 0 ? cU + EU : 0
        }, TU.n.Ov(zU, this.self, !0)
      }
      receiveToast(UU) {
        const pU = this.unseenOnly(UU);
        pU && this.setToasts(FU(this.toasts, pU, ++this.toastKey, performance.now()))
      }
      receiveIntro(UU) {
        let [pU, aU, EU, cU] = UU;
        this.intro = {
          map: pU,
          isNew: aU,
          modifier: EU,
          key: this.intro.key + 1,
          until: performance.now() + cU
        }, TU.n.Ov(SU, this.intro, !0)
      }
      receiveMarkers(UU) {
        this.markers = UU, this.markersAt = performance.now(), TU.n.Ov(uU, this.markers, !0)
      }
      receiveRoundEnd(UU) {
        const pU = "roundEnd" === UU[0] ? performance.now() + UU[6] : 0;
        this.roundEnd = {
          wire: UU,
          key: this.roundEnd.key + 1,
          closesAt: pU
        }, TU.n.Ov(YU, this.roundEnd, !0)
      }
      receiveItem(UU) {
        let [pU, aU, EU, cU] = UU;
        this.item = {
          item: pU,
          charges: aU,
          endsAt: performance.now() + EU,
          ms: Math.max(1, cU)
        }, TU.n.Ov(LU, this.item, !0)
      }
      receiveBoard(UU) {
        this.board = {
          wire: UU,
          startsAt: (0, WU.e)(UU[2], this.board.startsAt)
        }, TU.n.Ov(GU, this.board, !0)
      }
      receiveFrozenBy(UU) {
        this.frozenBy = UU, TU.n.Ov(NU, this.frozenBy, !0)
      }
      unseenOnly(UU) {
        const pU = tU(UU);
        return pU && eU().includes(pU) ? "warmGot" === pU ? RU(UU, UU[0], ["warmReady"]) : null : UU
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(UU) {
        var pU;
        window.clearTimeout(this.toastTimer);
        const {
          plate: aU
        } = UU;
        aU && aU.key !== (null === (pU = this.toasts.plate) || void 0 === pU ? void 0 : pU.key) && QU(aU.wire), UU !== this.toasts && (this.toasts = UU, TU.n.Ov(BU, this.toasts, !0));
        const EU = ZU(UU);
        null !== EU && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(IU(this.toasts, performance.now()))
        }), Math.max(0, EU - performance.now())))
      }
    }
    const yU = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      kU = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      oU = {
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
      gU = {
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
      mU = {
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
      wU = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      OU = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Up(UU) {
      return UU.length > 12 ? `${UU.slice(0,12)}\u2026` : UU
    }

    function pp(UU, pU) {
      switch (pU[0]) {
        case "countdown":
          return {
            title: String(pU[1]), detail: ""
          };
        case "momentSoon":
          return {
            title: UU(gU[pU[1]].title), detail: UU("snowballFortsHud:toastMomentSoon", {
              seconds: pU[2]
            })
          };
        case "moment":
          return {
            title: UU(gU[pU[1]].title), detail: UU(gU[pU[1]].detail)
          };
        case "modifier": {
          const aU = oU[pU[1]];
          return {
            title: UU("snowballFortsHud:toastModifier", {
              name: UU(aU.name)
            }),
            detail: UU(aU.detail)
          }
        }
        case "streakLost":
        case "streakStopped":
          return {
            title: UU("streakLost" === pU[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: UU("snowballFortsHud:toastStreakEnded", {
              by: Up(pU[1]),
              name: Up(pU[2]),
              rows: pU[3]
            })
          };
        case "streakYou":
          return {
            title: UU("snowballFortsHud:toastStreakYou", {
              count: pU[1]
            }), detail: UU("snowballFortsHud:toastStreakYouDetail")
          };
        case "crateDrop":
          return {
            title: pU[1] ? UU("snowballFortsHud:toastCrateFor", {
              team: UU(yU[pU[1]])
            }) : UU("snowballFortsHud:toastCrateDrop"), detail: UU(pU[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
          };
        case "alreadyHaveItem":
          return {
            title: UU("snowballFortsHud:toastAlreadyHaveItem", {
              item: UU(kU[pU[1]])
            }), detail: UU("snowballFortsHud:toastLeaveForTeammate")
          };
        case "itemRanOut":
        case "itemLost":
        case "itemEmpty":
          return {
            title: UU(wU[pU[0]], {
              item: UU(kU[pU[1]])
            }), detail: ""
          };
        case "enemyHasItem":
          return {
            title: UU("snowballFortsHud:toastEnemyHasItem", {
              name: Up(pU[1]),
              item: UU(kU[pU[2]])
            }), detail: UU("snowballFortsHud:toastFreezeBeforeUse")
          };
        case "mistletoeThawed":
          return {
            title: 1 === pU[1] ? UU("snowballFortsHud:toastMistletoeThawedOne") : UU("snowballFortsHud:toastMistletoeThawedMany", {
              count: pU[1]
            }), detail: UU("snowballFortsHud:toastTeamwork")
          };
        case "presentFor":
          return pU[2] ? {
            title: UU("snowballFortsHud:toastPresentForYou"),
            detail: UU("snowballFortsHud:toastPresentGrab", {
              rows: pU[3]
            })
          } : {
            title: UU("snowballFortsHud:toastPresentFor", {
              team: UU(yU[pU[1]])
            }),
            detail: UU("snowballFortsHud:toastPresentHeadStart")
          };
        case "gotPresent":
          return {
            title: UU("snowballFortsHud:toastGotPresent"), detail: UU("snowballFortsHud:toastPresentMoves", {
              rows: pU[1]
            })
          };
        case "almostThere":
          return {
            title: UU("snowballFortsHud:toastAlmostThere"), detail: UU("snowballFortsHud:toastPushInto", {
              team: UU(yU[pU[1]])
            })
          };
        case "thawedYou":
        case "warmThawedYou":
        case "mistletoeThawedYou":
        case "youThawed":
        case "yourWarmThawed": {
          const [aU, EU] = OU[pU[0]];
          return {
            title: UU(aU, {
              name: Up(pU[1])
            }),
            detail: UU(EU)
          }
        }
        default: {
          const [aU, EU] = mU[pU[0]];
          return {
            title: UU(aU),
            detail: EU ? UU(EU) : ""
          }
        }
      }
    }

    function ap(UU, pU) {
      let [, , aU, EU, cU, , , , , , XU] = pU;
      if (!aU) return "suddenDeathTime" === XU ? UU("snowballFortsHud:decidedLevel") : "";
      const dU = UU(yU[aU]),
        HU = UU(yU["Ice" === aU ? "Snow" : "Ice"]),
        sU = "Ice" === aU ? EU : cU - EU;
      switch (XU) {
        case "fort":
          return UU("snowballFortsHud:decidedFort", {
            team: dU,
            loser: HU
          });
        case "ground":
          return UU("snowballFortsHud:decidedGround", {
            team: dU,
            won: sU,
            lost: cU - sU
          });
        case "suddenDeath":
          return UU("snowballFortsHud:decidedSuddenDeath", {
            team: dU
          });
        case "suddenDeathTime":
          return UU("snowballFortsHud:decidedSuddenDeathTime", {
            team: dU
          });
        case "teamLeft":
          return UU("snowballFortsHud:decidedTeamLeft", {
            team: dU,
            loser: HU
          });
        default:
          return UU("snowballFortsHud:teamWins", {
            team: dU
          })
      }
    }
    var Ep = aU(1455);

    function cp(UU) {
      let {
        className: pU
      } = UU;
      return (0, Ep.jsx)("svg", {
        className: pU,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Ep.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((UU => (0, Ep.jsxs)("g", {
            transform: `rotate(${UU})`,
            children: [(0, Ep.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Ep.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Ep.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, UU)))
        })
      })
    }

    function Xp(UU) {
      let {
        className: pU
      } = UU;
      return (0, Ep.jsxs)("svg", {
        className: pU,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Ep.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Ep.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Ep.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Ep.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Ep.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Ep.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Ep.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function dp(UU) {
      let {
        className: pU
      } = UU;
      return (0, Ep.jsxs)("svg", {
        className: pU,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Ep.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Ep.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Ep.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Ep.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Hp(UU) {
      let {
        className: pU
      } = UU;
      return (0, Ep.jsx)("svg", {
        className: pU,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Ep.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const sp = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      hp = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      Dp = (0, sU.memo)((function(UU) {
        let {
          store: pU
        } = UU;
        const {
          t: aU
        } = (0, KU.J)(), EU = (0, bU.e)(YU, pU.roundEnd), cU = Math.max(0, Math.ceil((0, rU.d)(EU.closesAt))), {
          wire: XU
        } = EU, dU = "roundEnd" === XU[0];
        if ((0, CU.b)("FortsStateRoundOver", dU), !dU) return null;
        const [, HU, sU, hU, DU, vU, , AU, MU, VU] = XU, TU = ap(aU, XU);
        return (0, Ep.jsxs)("div", {
          className: nU()("FortsRoundEnd", `Result-${HU}`, sU && `Winner-${sU}`),
          children: [(0, Ep.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, Ep.jsx)("div", {
              className: "FortsRibbon",
              children: (0, Ep.jsx)("span", {
                children: aU(sp[HU])
              })
            })
          }), TU && (0, Ep.jsx)("div", {
            className: "FortsRoundEndSub",
            children: TU
          }), (0, Ep.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, Ep.jsx)(cp, {
              className: "FortsRoundEndCrest Ice"
            }), (0, Ep.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, Ep.jsx)("i", {
                style: {
                  width: hU / DU * 100 + "%"
                }
              }), (0, Ep.jsx)("b", {
                style: {
                  left: hU / DU * 100 + "%"
                }
              })]
            }), (0, Ep.jsx)(Xp, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, Ep.jsx)("div", {
            className: "FortsRoundEndYou",
            children: aU("snowballFortsHud:youStats", {
              freezes: MU,
              thaws: VU
            })
          }), vU.length > 0 && (0, Ep.jsx)("div", {
            className: "FortsAwards",
            children: vU.map((UU => {
              let [pU, EU, cU, XU] = UU;
              return (0, Ep.jsxs)("div", {
                className: nU()("FortsAward", `Team-${XU}`),
                children: [(0, Ep.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: aU(hp[pU].title)
                }), (0, Ep.jsx)("div", {
                  className: nU()("FortsAwardName", {
                    Long: EU.length > 14
                  }),
                  children: EU
                }), (0, Ep.jsx)("div", {
                  className: "FortsAwardValue",
                  children: aU(hp[pU].count, {
                    count: cU
                  })
                })]
              }, pU)
            }))
          }), (0, Ep.jsxs)("div", {
            className: "FortsNextRound",
            children: [aU("snowballFortsHud:toLobby", {
              seconds: cU
            }), AU && (0, Ep.jsx)("b", {
              children: aU("snowballFortsHud:nextMap", {
                map: AU
              })
            })]
          })]
        }, EU.key)
      }));
    var vp = aU(28),
      Ap = aU(1944);
    const np = {
      gift: {
        Icon: dp,
        fill: "Gold"
      },
      crate: {
        Icon: function(UU) {
          let {
            className: pU
          } = UU;
          return (0, Ep.jsxs)("svg", {
            className: pU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Ep.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Ep.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Ep.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Ep.jsx)("rect", {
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
        Icon: function(UU) {
          let {
            className: pU
          } = UU;
          return (0, Ep.jsxs)("svg", {
            className: pU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Ep.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Ep.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Ep.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Ep.jsx)("path", {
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
        Icon: function(UU) {
          let {
            className: pU
          } = UU;
          return (0, Ep.jsxs)("svg", {
            className: pU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Ep.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Ep.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Ep.jsx)("path", {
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
        Icon: function(UU) {
          let {
            className: pU
          } = UU;
          return (0, Ep.jsxs)("svg", {
            className: pU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Ep.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Ep.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Ep.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Ep.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Ep.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Ep.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Ep.jsx)("circle", {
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
        Icon: function(UU) {
          let {
            className: pU
          } = UU;
          return (0, Ep.jsxs)("svg", {
            className: pU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Ep.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Ep.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Ep.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Ep.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Ep.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Ep.jsx)("circle", {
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
        Icon: function(UU) {
          let {
            className: pU
          } = UU;
          return (0, Ep.jsxs)("svg", {
            className: pU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Ep.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Ep.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: cp,
        fill: "Ice"
      },
      snowman: {
        Icon: Xp,
        fill: "Ice"
      },
      star: {
        Icon: Hp,
        fill: "Pine"
      },
      wall: {
        Icon: function(UU) {
          let {
            className: pU
          } = UU;
          return (0, Ep.jsxs)("svg", {
            className: pU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Ep.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Ep.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Mp(UU) {
      let {
        icon: pU,
        className: aU
      } = UU;
      if (!pU || !(pU in np)) return null;
      const {
        Icon: EU,
        fill: cU
      } = np[pU];
      return (0, Ep.jsx)("div", {
        className: `FortsBadge Fill-${cU}${aU?` ${aU}`:""}`,
        children: (0, Ep.jsx)(EU, {})
      })
    }
    const Kp = "snowballFortsIntroShown";

    function Vp(UU) {
      var pU;
      const aU = (0, bU.e)(SU, UU.intro),
        [EU, cU] = (0, sU.useState)(null);
      (0, sU.useEffect)((() => {
        var UU;
        const pU = performance.now();
        if (aU.until <= pU) return;
        const EU = null !== (UU = fU.g.getItem(Kp)) && void 0 !== UU ? UU : 0;
        fU.g.setItem(Kp, EU + 1);
        const XU = EU < 3;
        cU({
          view: aU,
          card: XU,
          until: XU ? pU + 11e3 : aU.until,
          closableAt: pU + 1e3
        })
      }), [aU]);
      return {
        shown: fp(null !== (pU = null === EU || void 0 === EU ? void 0 : EU.until) && void 0 !== pU ? pU : 0) ? EU : null,
        close: (0, sU.useCallback)((() => {
          cU(null)
        }), [])
      }
    }

    function bp(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU
      } = (0, KU.J)();
      return (0, Ep.jsxs)(Ep.Fragment, {
        children: [pU.map, pU.isNew && (0, Ep.jsx)("span", {
          className: "FortsNewMap",
          children: aU("clientGameLobby:new")
        }), pU.modifier && `${pU.map?" \xb7 ":""}${aU(oU[pU.modifier].name)}`]
      })
    }

    function Cp(UU) {
      var pU, aU;
      let {
        shown: EU,
        team: cU,
        close: XU
      } = UU;
      const {
        t: dU
      } = (0, KU.J)(), {
        isTouchScreen: HU
      } = (0, vp.o)(["isTouchScreen"]), hU = (0, Ap.z)(), [DU, vU] = (0, sU.useState)(null), {
        top: AU
      } = (0, VU.N)(DU), MU = null !== (pU = null === EU || void 0 === EU ? void 0 : EU.card) && void 0 !== pU && pU;
      (0, CU.b)("FortsStateIntro", MU);
      const bU = null !== (aU = null === EU || void 0 === EU ? void 0 : EU.closableAt) && void 0 !== aU ? aU : 0;
      if ((0, sU.useEffect)((() => {
          if (!MU) return;
          const UU = () => {
            performance.now() >= bU && XU()
          };
          return window.addEventListener("pointerdown", UU, !0), () => {
            window.removeEventListener("pointerdown", UU, !0)
          }
        }), [MU, bU, XU]), !MU || !EU) return null;
      const rU = Boolean(EU.view.map || EU.view.modifier);
      return (0, Ep.jsxs)("div", {
        ref: vU,
        className: nU()("FortsIntro", `Team-${cU}`),
        style: null === AU ? void 0 : {
          top: `max(${AU}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [rU && (0, Ep.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, Ep.jsx)(bp, {
            view: EU.view
          })
        }), (0, Ep.jsx)("div", {
          className: "FortsIntroLead",
          children: dU("snowballFortsHud:youreOn")
        }), (0, Ep.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === cU ? (0, Ep.jsx)(cp, {
            className: "FortsIntroCrest"
          }) : (0, Ep.jsx)(Xp, {
            className: "FortsIntroCrest"
          }), dU(yU[cU])]
        }), (0, Ep.jsx)("div", {
          className: "FortsIntroGoal",
          children: dU("snowballFortsHud:introGoal")
        }), (0, Ep.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Ep.jsx)(Tp, {
            icon: "snowflake",
            text: dU("snowballFortsHud:stepThrow")
          }), (0, Ep.jsx)(Tp, {
            icon: "wall",
            text: dU("snowballFortsHud:stepBuild")
          }), (0, Ep.jsx)(Tp, {
            icon: "snowman",
            text: dU("snowballFortsHud:stepThaw")
          })]
        }), !hU && (0, Ep.jsx)("div", {
          className: "FortsIntroClose",
          children: dU(HU ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, EU.view.key)
    }

    function rp(UU) {
      let {
        shown: pU,
        team: aU
      } = UU;
      const {
        t: EU
      } = (0, KU.J)();
      if (!pU || pU.card) return null;
      const cU = Boolean(pU.view.map || pU.view.modifier);
      return (0, Ep.jsxs)("div", {
        className: nU()("FortsTeamChip", `Team-${aU}`),
        children: ["Ice" === aU ? (0, Ep.jsx)(cp, {
          className: "FortsTeamChipCrest"
        }) : (0, Ep.jsx)(Xp, {
          className: "FortsTeamChipCrest"
        }), (0, Ep.jsx)("b", {
          children: EU(yU[aU])
        }), cU && (0, Ep.jsx)("span", {
          children: (0, Ep.jsx)(bp, {
            view: pU.view
          })
        })]
      }, pU.view.key)
    }

    function Tp(UU) {
      let {
        icon: pU,
        text: aU
      } = UU;
      return (0, Ep.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Ep.jsx)(Mp, {
          icon: pU,
          className: "FortsStepBadge"
        }), (0, Ep.jsx)("span", {
          children: aU
        })]
      })
    }

    function fp(UU) {
      const [, pU] = (0, sU.useState)(0);
      return (0, sU.useEffect)((() => {
        const aU = UU - performance.now();
        if (aU <= 0) return;
        const EU = window.setTimeout((() => {
          pU((UU => UU + 1))
        }), aU);
        return () => {
          window.clearTimeout(EU)
        }
      }), [UU]), UU > performance.now()
    }
    var Wp = aU(66714),
      qp = aU(66717);

    function lp(UU) {
      let {
        store: pU,
        roundOver: aU
      } = UU;
      const {
        t: EU
      } = (0, KU.J)(), {
        wire: cU,
        startsAt: XU
      } = (0, bU.e)(GU, pU.board), [dU, HU, , sU, , hU] = cU, DU = sU > 0;
      return !dU || aU && !DU ? null : (0, Ep.jsx)(Wp.b, {
        status: (0, Ep.jsx)(qp.j, {
          waiting: DU,
          waitingFor: sU,
          startsAt: XU,
          lead: (0, Ep.jsxs)(Ep.Fragment, {
            children: [dU, HU && (0, Ep.jsx)("span", {
              className: "FortsNewMap",
              children: EU("clientGameLobby:new")
            })]
          }),
          children: hU ? (0, Ep.jsx)(Fp, {
            prize: hU
          }) : void 0
        }),
        cards: null
      })
    }

    function Rp(UU) {
      let {
        store: pU
      } = UU;
      const {
        t: aU
      } = (0, KU.J)(), EU = (0, bU.e)(GU, pU.board).wire[4];
      return 0 === EU.length ? null : (0, Ep.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, Ep.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Ep.jsx)(Hp, {
            className: "FortsStarBoardIcon"
          }), aU("snowballFortsHud:starBoard")]
        }), EU.map(((UU, pU) => {
          let [aU, EU] = UU;
          return (0, Ep.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Ep.jsx)("b", {
              children: pU + 1
            }), (0, Ep.jsx)("span", {
              children: aU
            }), (0, Ep.jsxs)("em", {
              children: ["\u2b50 ", EU]
            })]
          }, aU)
        })), (0, Ep.jsx)("div", {
          className: "FortsStarBoardHint",
          children: aU("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function Fp(UU) {
      let {
        prize: [pU, aU]
      } = UU;
      const {
        t: EU
      } = (0, KU.J)();
      return pU >= aU ? (0, Ep.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, Ep.jsx)(dp, {
          className: "FortsPrizeIcon"
        }), EU("snowballFortsHud:prizeEarned")]
      }) : (0, Ep.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, Ep.jsx)(dp, {
          className: "FortsPrizeIcon"
        }), (0, Ep.jsx)("span", {
          children: EU("snowballFortsHud:prizeGoal", {
            target: aU
          })
        }), (0, Ep.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, Ep.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, Ep.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: pU / aU * 100 + "%"
              }
            })
          }), (0, Ep.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [pU, "/", aU]
          })]
        })]
      })
    }
    const Pp = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Ip(UU) {
      let {
        store: pU
      } = UU;
      const {
        t: aU
      } = (0, KU.J)(), EU = (0, bU.e)(LU, pU.item), cU = (0, rU.d)(EU.endsAt);
      if (!EU.item || cU <= 0) return null;
      const XU = HU[EU.item];
      return (0, Ep.jsxs)("div", {
        className: nU()("FortsItemChip", `Item-${EU.item}`),
        children: [(0, Ep.jsx)(Mp, {
          icon: EU.item,
          className: "FortsItemBadge"
        }), (0, Ep.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Ep.jsxs)("div", {
            className: "FortsItemName",
            children: [aU(kU[EU.item]), XU > 0 && (0, Ep.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: XU
              }, ((UU, pU) => (0, Ep.jsx)("i", {
                className: nU()({
                  Spent: pU >= EU.charges
                })
              }, pU)))
            })]
          }), (0, Ep.jsx)("div", {
            className: "FortsItemHint",
            children: aU(Pp[EU.item])
          }), (0, Ep.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Ep.jsx)("i", {
              style: {
                animationDuration: `${EU.ms}ms`,
                animationDelay: `${Math.round(1e3*cU-EU.ms)}ms`
              }
            })
          })]
        })]
      }, `${EU.item}${EU.endsAt}`)
    }
    const Zp = (0, sU.forwardRef)((function(UU, pU) {
        let {
          item: aU
        } = UU;
        const {
          t: EU
        } = (0, KU.J)(), {
          Icon: cU,
          fill: XU
        } = np[aU && aU in np ? aU : "crate"];
        return (0, Ep.jsxs)("div", {
          ref: pU,
          className: "FortsMarker Kind-crate",
          children: [(0, Ep.jsx)("div", {
            className: `FortsCrateBadge Fill-${XU}`,
            children: (0, Ep.jsx)(cU, {
              className: "FortsMarkerIcon"
            })
          }), (0, Ep.jsx)("span", {
            children: EU(aU && aU in kU ? kU[aU] : "snowballFortsHud:grab")
          })]
        })
      })),
      xp = "--fortsTopBarBottom",
      zp = 2 * Math.PI * 15;

    function Bp(UU) {
      let {
        store: pU,
        reticle: aU,
        markers: EU
      } = UU;
      const cU = (0, bU.e)(xU, pU.round),
        XU = (0, bU.e)(zU, pU.self),
        dU = (0, bU.e)(BU, pU.toasts),
        HU = (0, bU.e)(uU, pU.markers),
        sU = (0, bU.e)(NU, pU.frozenBy),
        hU = "roundEnd" === (0, bU.e)(YU, pU.roundEnd).wire[0],
        DU = "round" === cU.wire[0] ? cU.wire[1] : null,
        vU = Vp(pU);
      return (0, Ep.jsxs)(Ep.Fragment, {
        children: [(0, Ep.jsx)(ip, {
          wire: HU,
          markers: EU
        }), (0, Ep.jsx)(Sp, {
          self: XU,
          frozenByName: sU[0],
          markers: EU
        }), (0, Ep.jsx)(Gp, {
          reticle: aU
        }), DU && (0, Ep.jsx)(Cp, {
          shown: vU.shown,
          team: DU,
          close: vU.close
        }), (0, Ep.jsx)(Dp, {
          store: pU
        }), (0, Ep.jsx)(jp, {
          toast: dU.big,
          className: "FortsBig"
        }), !hU && (0, Ep.jsx)(Yp, {
          round: cU,
          markers: EU,
          intro: vU.shown
        }), !DU && (0, Ep.jsx)(lp, {
          store: pU,
          roundOver: hU
        }), !DU && !hU && (0, Ep.jsx)(Rp, {
          store: pU
        }), (0, Ep.jsxs)(MU.d, {
          children: [(0, Ep.jsx)(Ip, {
            store: pU
          }), (0, Ep.jsx)(jp, {
            toast: dU.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Yp = (0, sU.memo)((function(UU) {
      let {
        round: pU,
        markers: aU,
        intro: EU
      } = UU;
      const {
        t: cU
      } = (0, KU.J)(), [XU, dU] = (0, sU.useState)(null), {
        top: HU
      } = (0, VU.N)(XU), hU = "round" === pU.wire[0] ? pU.wire[5] : null;
      if ((0, sU.useLayoutEffect)((() => {
          if (!XU) return;
          const UU = XU.querySelector(".FortsClock"),
            pU = () => {
              var pU, EU;
              const cU = (null !== UU && void 0 !== UU ? UU : XU).getBoundingClientRect().bottom;
              aU.setTopBarBottom(cU), aU.refreshRootFont();
              const dU = null !== (pU = null === (EU = XU.offsetParent) || void 0 === EU ? void 0 : EU.getBoundingClientRect().top) && void 0 !== pU ? pU : 0;
              document.documentElement.style.setProperty(xp, `${Math.ceil(cU-dU)}px`)
            };
          pU();
          const EU = new ResizeObserver(pU);
          return EU.observe(XU), null === UU || void 0 === UU || UU.addEventListener("transitionend", pU), UU && EU.observe(UU), () => {
            EU.disconnect(), null === UU || void 0 === UU || UU.removeEventListener("transitionend", pU), aU.setTopBarBottom(0), document.documentElement.style.removeProperty(xp)
          }
        }), [XU, HU, hU, aU]), "round" !== pU.wire[0]) return null;
      const [, DU, vU, AU, , MU] = pU.wire, bU = vU / AU * 100;
      return (0, Ep.jsxs)("div", {
        ref: dU,
        className: nU()("FortsTopBar", `You-${DU}`, `Phase-${MU}`),
        style: null === HU ? void 0 : {
          top: HU
        },
        children: [(0, Ep.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Ep.jsx)(cp, {
            className: "FortsCrestIcon"
          }), (0, Ep.jsx)("span", {
            children: cU("snowballFortsHud:ice")
          }), "Ice" === DU && (0, Ep.jsx)("em", {
            children: cU("snowballFortsHud:you")
          })]
        }), (0, Ep.jsx)(Np, {
          team: "Ice",
          rows: vU,
          leading: 2 * vU > AU,
          move: pU.move
        }), (0, Ep.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Ep.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${bU}%`
            }
          }), (0, Ep.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${bU}%`
            }
          }, vU)]
        }), (0, Ep.jsx)(Np, {
          team: "Snow",
          rows: AU - vU,
          leading: 2 * vU < AU,
          move: pU.move
        }), (0, Ep.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Ep.jsx)(Xp, {
            className: "FortsCrestIcon"
          }), (0, Ep.jsx)("span", {
            children: cU("snowballFortsHud:snow")
          }), "Snow" === DU && (0, Ep.jsx)("em", {
            children: cU("snowballFortsHud:you")
          })]
        }), (0, Ep.jsx)(Lp, {
          round: pU
        }), (0, Ep.jsx)(rp, {
          shown: EU,
          team: DU
        })]
      })
    }));

    function Np(UU) {
      var pU, aU;
      let {
        team: EU,
        rows: cU,
        leading: XU,
        move: dU
      } = UU;
      const HU = (null === dU || void 0 === dU ? void 0 : dU.gainer) === EU ? dU : null,
        [hU, DU] = (0, sU.useState)(null !== (pU = null === HU || void 0 === HU ? void 0 : HU.key) && void 0 !== pU ? pU : 0),
        vU = null !== HU && HU.key !== hU;
      return (0, Ep.jsxs)("div", {
        className: nU()("FortsRowsHeld", EU, {
          Leading: XU
        }),
        children: [(0, Ep.jsx)("b", {
          className: nU()({
            Gained: vU
          }),
          children: cU
        }, `rows${null!==(aU=null===HU||void 0===HU?void 0:HU.key)&&void 0!==aU?aU:0}`), vU && (0, Ep.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            DU(HU.key)
          },
          children: ["+", HU.rows]
        }, `gain${HU.key}`)]
      })
    }

    function Lp(UU) {
      let {
        round: pU
      } = UU;
      const {
        t: aU
      } = (0, KU.J)(), EU = Math.max(0, Math.ceil((0, rU.d)(pU.endsAt)));
      if ("round" !== pU.wire[0]) return null;
      const cU = pU.wire[5],
        XU = "starting" === cU ? Math.ceil(pU.wire[4] / 1e3) : EU,
        dU = "starting" !== cU && EU <= 10;
      return (0, Ep.jsxs)("div", {
        className: nU()("FortsClock", {
          Urgent: dU
        }),
        children: ["blizzard" === cU && (0, Ep.jsx)("span", {
          className: "FortsClockTag",
          children: aU("snowballFortsHud:blizzard")
        }), "suddenDeath" === cU && (0, Ep.jsx)("span", {
          className: "FortsClockTag",
          children: aU("snowballFortsHud:suddenDeath")
        }), (0, Ep.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(XU / 60), ":", String(XU % 60).padStart(2, "0")]
        }, dU ? XU : "time")]
      })
    }
    const Gp = (0, sU.memo)((function(UU) {
      let {
        reticle: pU
      } = UU;
      return (0, Ep.jsxs)("div", {
        className: "FortsReticle",
        ref: pU.bindElement,
        children: [(0, Ep.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Ep.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Ep.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: zp
            }
          }), (0, Ep.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Ep.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Ep.jsx)(cp, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function Sp(UU) {
      let {
        self: pU,
        frozenByName: aU,
        markers: EU
      } = UU;
      const {
        t: cU
      } = (0, KU.J)(), XU = (0, rU.d)(pU.frozenEndsAt), dU = 0 !== pU.frozenEndsAt && XU > 0, HU = (0, rU.d)(pU.protectedEndsAt) > 0 && 0 !== pU.protectedEndsAt;
      return (0, CU.b)("FortsStateFrozen", dU), dU ? (0, Ep.jsxs)("div", {
        className: nU()("FortsFrozen", {
          Thawing: pU.thawing
        }),
        children: [(0, Ep.jsx)("div", {
          className: "FortsFrost"
        }), (0, Ep.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Ep.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Ep.jsx)(cp, {
              className: "FortsFrozenIcon"
            }), cU("snowballFortsHud:frozen")]
          }), aU && (0, Ep.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Ep.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: EU.bindArrow,
              children: "\u25b2"
            }), cU("snowballFortsHud:frozenBy", {
              name: Up(aU)
            })]
          }), (0, Ep.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Ep.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Ep.jsx)("i", {
                style: {
                  animationDuration: `${pU.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*XU-pU.frozenMs)}ms`
                }
              }, pU.frozenEndsAt)
            }), (0, Ep.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(XU)
            })]
          }), (0, Ep.jsx)("div", {
            className: "FortsFrozenHint",
            children: pU.thawing ? cU("snowballFortsHud:thawing") : cU("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : HU ? (0, Ep.jsx)("div", {
        className: "FortsSafe",
        children: cU("snowballFortsHud:safe")
      }) : null
    }
    const ip = (0, sU.memo)((function(UU) {
      let {
        wire: pU,
        markers: aU
      } = UU;
      const {
        t: EU
      } = (0, KU.J)();
      return (0, Ep.jsxs)("div", {
        ref: aU.bindRoot,
        className: "FortsMarkers",
        children: [(0, Ep.jsxs)("div", {
          ref: aU.bindThawBar,
          className: "FortsThawBar",
          children: [(0, Ep.jsx)("span", {
            children: EU("snowballFortsHud:thawingFriend")
          }), (0, Ep.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, Ep.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, Ep.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, Ep.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: pU.map(((UU, pU) => {
            let [EU] = UU;
            return "frozenFriend" === EU ? (0, Ep.jsxs)("g", {
              ref: aU.bindRing(pU),
              children: [(0, Ep.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, Ep.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${EU}${pU}`) : null
          }))
        }), pU.map(((UU, pU) => {
          let [cU, , , , , , XU] = UU;
          return "crate" === cU ? (0, Ep.jsx)(Zp, {
            ref: aU.bindMarker(pU),
            item: null !== XU && void 0 !== XU ? XU : ""
          }, `${cU}${pU}`) : "present" === cU ? (0, Ep.jsxs)("div", {
            ref: aU.bindMarker(pU),
            className: "FortsMarker Kind-present",
            children: [(0, Ep.jsx)(dp, {
              className: "FortsMarkerIcon"
            }), (0, Ep.jsx)("span", {
              children: EU("snowballFortsHud:grab")
            })]
          }, `${cU}${pU}`) : (0, Ep.jsxs)("div", {
            ref: aU.bindMarker(pU),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, Ep.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, Ep.jsx)(cp, {
                className: "FortsMarkerIcon"
              }), (0, Ep.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, Ep.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, Ep.jsx)("span", {
              className: "FortsThawOut",
              children: EU("snowballFortsHud:thaw")
            }), (0, Ep.jsx)("span", {
              className: "FortsThawBlocked",
              children: EU("snowballFortsHud:thawBlocked")
            }), (0, Ep.jsxs)("span", {
              className: "FortsThawIn",
              children: [EU("snowballFortsHud:thawStay"), " ", (0, Ep.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${cU}${pU}`)
        }))]
      })
    }));

    function jp(UU) {
      let {
        toast: pU,
        className: aU
      } = UU;
      const {
        t: EU
      } = (0, KU.J)(), cU = ep(pU);
      if ("hidden" === cU || !pU) return null;
      const [, XU, dU, , HU] = pU.wire, {
        title: sU,
        detail: hU
      } = pp(EU, XU), DU = (0, Ep.jsxs)("div", {
        className: nU()(aU, `Tone-${dU}`, {
          Leaving: "leaving" === cU,
          HasIcon: !!HU
        }),
        children: [(0, Ep.jsx)(Mp, {
          icon: HU,
          className: `${aU}Badge`
        }), (0, Ep.jsxs)("div", {
          className: `${aU}Text`,
          children: [(0, Ep.jsx)("div", {
            className: `${aU}Title`,
            children: sU
          }), hU && (0, Ep.jsx)("div", {
            className: `${aU}Detail`,
            children: hU
          })]
        })]
      }, pU.key);
      return "FortsPlate" === aU ? (0, Ep.jsx)("div", {
        className: nU()("FortsPlateWrap", {
          Leaving: "leaving" === cU
        }),
        children: DU
      }, pU.key) : DU
    }

    function ep(UU) {
      const [, pU] = (0, sU.useState)(0);
      (0, sU.useEffect)((() => {
        if (!UU) return;
        const aU = [UU.until, UU.until + qU].map((UU => window.setTimeout((() => {
          pU((UU => UU + 1))
        }), Math.max(0, UU - performance.now()))));
        return () => {
          for (const UU of aU) window.clearTimeout(UU)
        }
      }), [UU]);
      const aU = performance.now();
      return !UU || aU >= UU.until + qU ? "hidden" : aU >= UU.until ? "leaving" : "shown"
    }
    var Qp = aU(66812),
      tp = aU(67066);
    const Jp = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class yp {
      constructor(UU, pU, aU) {
        this.api = UU, this.localPlayerId = pU, this.store = aU, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = kp(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = UU => {
          this.bar = UU ? {
            root: UU,
            fill: UU.querySelector(".FortsThawBarFill"),
            seconds: UU.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = UU => {
          this.root = UU, this.shownSelfFrozen = !1
        }, this.bindArrow = UU => {
          this.arrow = UU, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.mV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = kp()
        }, window.addEventListener("resize", this.mV)
      }
      bindMarker(UU) {
        let pU = this.refs.get(UU);
        return pU || (pU = pU => {
          this.shownFlags.delete(UU), this.shownEdgeDeg.delete(UU), pU ? this.markers.set(UU, {
            marker: pU,
            meter: pU.querySelector(".FortsThawMeterFill"),
            seconds: pU.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(UU)
        }, this.refs.set(UU, pU)), pU
      }
      bindRing(UU) {
        let pU = this.ringRefs.get(UU);
        return pU || (pU = pU => {
          pU ? this.rings.set(UU, {
            group: pU,
            paths: [...pU.querySelectorAll("path")]
          }) : this.rings.delete(UU)
        }, this.ringRefs.set(UU, pU)), pU
      }
      setTopBarBottom(UU) {
        this.topBarBottom = UU
      }
      refreshRootFont() {
        this.rootFontPx = kp()
      }
      frame(UU) {
        const pU = (50 - UU.screenBandPct.y) / 100 * this.viewport.height,
          aU = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + pU
          },
          EU = this.api.checkValid(this.localPlayerId) ? this.api.uC(this.localPlayerId) : null,
          cU = performance.now(),
          dU = this.store.self.frozenEndsAt > cU;
        this.root && dU !== this.shownSelfFrozen && (this.shownSelfFrozen = dU, this.root.classList.toggle("SelfFrozen", dU)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((UU => {
          let [pU] = UU;
          return "frozenFriend" === pU
        })).length));
        let HU = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const sU = (this.touch ? 3 : 2.5) * this.rootFontPx,
          hU = this.store.markers.map(((UU, pU) => pU)).sort(((UU, pU) => {
            var aU, EU;
            return (null !== (aU = Jp[this.store.markers[UU][0]]) && void 0 !== aU ? aU : 9) - (null !== (EU = Jp[this.store.markers[pU][0]]) && void 0 !== EU ? EU : 9)
          }));
        for (const DU of hU) {
          const [pU, hU, vU, AU, nU, MU] = this.store.markers[DU], KU = this.markers.get(DU);
          if (!KU) continue;
          this.target[0] = hU, this.target[1] = vU + 3.3, this.target[2] = AU;
          const VU = UU.projectWorldPosToViewport(this.target),
            bU = null !== VU && void 0 !== VU ? VU : UU.projectWorldPosToScreenPos(this.target),
            CU = (0, tp.d)({
              x: bU.x,
              y: bU.y,
              text: VU
            }, aU, this.viewport),
            rU = !VU || CU.x !== bU.x || CU.y !== bU.y;
          if (rU && this.touch && CU.y > 55 && (CU.x = Math.min(CU.x, 78)), rU) {
            this.spreadOnEdge(CU);
            const UU = Math.round(180 * Math.atan2((CU.y - 50) / 100 * this.viewport.height, (CU.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(DU) !== UU && (this.shownEdgeDeg.set(DU, UU), KU.marker.style.setProperty("--edgeDeg", 5 * UU + "deg"))
          }
          rU || this.spreadOnScreen(CU);
          const TU = !rU && Math.hypot((CU.x - 50) / 100 * this.viewport.width, (CU.y - 50) / 100 * this.viewport.height) < sU;
          if (this.showFlags(DU, KU.marker, rU, TU), (0, Qp.d)(KU.marker, Math.round(100 * CU.x) / 100, Math.round(100 * CU.y) / 100), "frozenFriend" === pU) {
            const pU = EU && !dU ? Math.hypot(EU[0] - hU, EU[2] - AU) : 1 / 0,
              aU = this.runThaw(DU, KU, pU <= XU, nU, MU, cU);
            pU <= XU && (HU = Math.max(HU, aU)), this.drawRing(DU, UU, hU, vU, AU, pU)
          }
        }
        this.showBar(HU), this.turnArrow(UU.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.mV), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(UU, pU, aU, EU, cU, XU) {
        let HU = this.thaw.get(UU);
        HU || (HU = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(UU, HU)), aU && !HU.inRange && (HU.enteredAt = XU);
        let sU = 0;
        var hU;
        (cU && (sU = EU + (XU - this.store.markersAt) / dU * 100), aU && (sU = Math.max(sU, (XU - HU.enteredAt) / dU * 100)), sU = aU || cU ? Math.min(100, Math.max(sU, HU.shownPct)) : 0, aU !== HU.inRange && (HU.inRange = aU, pU.marker.classList.toggle("InRange", aU)), Math.round(sU) !== Math.round(HU.shownPct)) && (null === (hU = pU.meter) || void 0 === hU || hU.style.setProperty("stroke-dashoffset", String(100 - Math.round(sU))));
        HU.shownPct = sU;
        const DU = op(sU);
        return pU.seconds && DU !== HU.seconds && (HU.seconds = DU, pU.seconds.textContent = DU), sU
      }
      showFlags(UU, pU, aU, EU) {
        const cU = (aU ? 1 : 0) | (EU ? 2 : 0);
        this.shownFlags.get(UU) === cU && this.shownMarkerEls.get(UU) === pU || (this.shownFlags.set(UU, cU), this.shownMarkerEls.set(UU, pU), pU.classList.toggle("AtEdge", aU), pU.classList.toggle("NearCentre", EU))
      }
      spreadOnScreen(UU) {
        const {
          width: pU,
          height: aU
        } = this.viewport;
        for (let EU = 0; EU < 4; EU++) {
          const EU = this.screenPlaced.find((EU => Math.hypot((EU.x - UU.x) / 100 * pU, (EU.y - UU.y) / 100 * aU) < 52));
          if (!EU) break;
          const cU = UU.x >= EU.x ? 1 : -1;
          UU.x = Math.max(2, Math.min(98, EU.x + cU * (60 / pU) * 100))
        }
        this.screenPlaced.push({
          x: UU.x,
          y: UU.y
        })
      }
      spreadOnEdge(UU) {
        const {
          width: pU,
          height: aU
        } = this.viewport, EU = Math.abs(UU.x - 50) / 100 >= Math.abs(UU.y - 50) / 100 - .001 && (UU.x < 10 || UU.x > 90);
        for (let cU = 0; cU < 6; cU++) {
          if (!this.edgePlaced.some((EU => Math.hypot((EU.x - UU.x) / 100 * pU, (EU.y - UU.y) / 100 * aU) < 48))) break;
          EU ? UU.y = Math.min(90, UU.y + 48 / aU * 100) : UU.x = Math.min(90, UU.x + 48 / pU * 100)
        }
        this.edgePlaced.push({
          x: UU.x,
          y: UU.y
        })
      }
      showBar(UU) {
        var pU;
        if (!this.bar) return;
        const aU = Math.round(UU);
        if (aU === this.barShownPct) return;
        const EU = aU >= 0;
        if (EU !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", EU), this.barShownPct = aU, aU < 0) return;
        null === (pU = this.bar.fill) || void 0 === pU || pU.style.setProperty("transform", `scaleX(${aU/100})`);
        const cU = op(UU);
        this.bar.seconds && cU !== this.barSeconds && (this.barSeconds = cU, this.bar.seconds.textContent = cU)
      }
      keepThawFor(UU) {
        UU !== this.shownCount && (this.shownCount = UU, this.thaw.clear())
      }
      drawRing(UU, pU, aU, EU, cU, dU) {
        var HU;
        const sU = this.rings.get(UU);
        if (!sU) return;
        const hU = dU <= XU;
        sU.group.classList.contains("InRange") !== hU && sU.group.classList.toggle("InRange", hU);
        let DU = "";
        if (dU <= 24) {
          let UU = !1;
          for (let dU = 0; dU <= 40; dU++) {
            const HU = dU / 40 * Math.PI * 2;
            this.target[0] = aU + Math.cos(HU) * XU, this.target[1] = EU + .06, this.target[2] = cU + Math.sin(HU) * XU;
            const sU = pU.projectWorldPosToViewport(this.target);
            sU ? (DU += `${UU?"L":"M"}${sU.x.toFixed(2)} ${sU.y.toFixed(2)}`, UU = !0) : UU = !1
          }
        }
        if ((null === (HU = sU.paths[0]) || void 0 === HU ? void 0 : HU.getAttribute("d")) !== DU)
          for (const XU of sU.paths) XU.setAttribute("d", DU)
      }
      turnArrow(UU) {
        const [pU, aU, EU] = this.store.frozenBy;
        if (!this.arrow || !pU || !this.api.checkValid(this.localPlayerId)) return;
        const cU = this.api.uC(this.localPlayerId),
          XU = Math.round(180 * (Math.atan2(aU - cU[0], EU - cU[2]) - UU) / Math.PI);
        XU !== this.shownArrowDeg && (this.shownArrowDeg = XU, this.arrow.style.transform = `rotate(${XU}deg)`)
      }
    }
    const kp = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      op = UU => `${Math.max(0,(100-UU)/100*1.5).toFixed(1)}s`;
    aU(951).f.clientTicksPerSecond;
    var gp = aU(40258);
    const mp = "FortsHudActive";
    class wp {
      constructor(UU, pU, aU) {
        this.api = UU, this.localPlayerId = pU, this.store = aU, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = UU => {
          this.element = UU, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = UU => {
          let {
            duration: pU
          } = UU;
          if (!(pU >= 300) || !this.holdsLauncher()) return;
          const aU = performance.now();
          this.firedAt = aU, this.readyAt = aU + pU, this.fireMs = pU
        }, this.onTouchEnd = UU => {
          const pU = UU.changedTouches[0];
          pU && UU.target instanceof HTMLCanvasElement && (this.tap = {
            x: pU.clientX,
            y: pU.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(mp), this.barToken = TU.n.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const UU = this.element;
        if (!UU) return;
        const pU = performance.now(),
          aU = this.store.self.frozenEndsAt > pU,
          EU = Math.max(0, this.readyAt - pU),
          cU = Math.round(48 * (1 - Math.min(1, EU / this.fireMs))) / 48;
        cU !== this.shownFill && (this.shownFill = cU, UU.style.setProperty("--fortsReload", String(cU)));
        const XU = 0 === EU;
        XU !== this.shownReady && (XU && !1 === this.shownReady && !aU && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = XU, UU.classList.toggle("Ready", XU)), aU !== this.shownFrozen && (this.shownFrozen = aU, UU.classList.toggle("Frozen", aU));
        const dU = (0, gp.d)();
        dU !== this.shownTapAim && (this.shownTapAim = dU, UU.classList.toggle("TapAim", dU)), XU || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const HU = dU && this.tapPlaced && pU < this.tapShownUntil;
        HU !== this.shownTapVisible && (this.shownTapVisible = HU, UU.classList.toggle("TapShown", HU))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const UU = performance.now();
        if (!(this.store.self.frozenEndsAt > UU) && this.holdsLauncher()) {
          if ((0, gp.d)()) {
            if (UU - this.tap.at > 150) return;
            this.placeAtTap()
          }
          UU >= this.readyAt - 50 || UU - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const UU of this.timers.values()) window.clearTimeout(UU);
        TU.n.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(mp), this.element = null
      }
      holdsLauncher() {
        var UU;
        return "Snowball Launcher" === (null === (UU = this.api.rY(this.localPlayerId)) || void 0 === UU ? void 0 : UU.name)
      }
      placeAtTap() {
        const UU = this.element;
        UU && (this.tapPlaced = !0, UU.style.setProperty("--fortsTapX", `${this.tap.x}px`), UU.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(UU, pU) {
        const aU = this.element;
        aU && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + pU), aU.classList.remove(UU), aU.offsetWidth, aU.classList.add(UU), window.clearTimeout(this.timers.get(UU)), this.timers.set(UU, window.setTimeout((() => {
          aU.classList.remove(UU)
        }), pU)))
      }
    }
    class Op {
      constructor(UU) {
        this.api = UU, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(UU, pU) {
        const aU = document.createElement("div");
        aU.className = "FortsSplat Froze", aU.hidden = !0;
        for (let cU = 0; cU < 8; cU++) {
          const UU = document.createElement("i");
          UU.style.rotate = 45 * cU + "deg", aU.append(UU)
        }
        const EU = document.createElement("b");
        EU.textContent = "FROZEN!", aU.append(EU), this.root.append(aU), this.splats.push({
          element: aU,
          victimId: UU,
          feet: pU,
          until: performance.now() + 800
        })
      }
      frame(UU) {
        if (0 === this.splats.length) return;
        const pU = performance.now();
        this.splats = this.splats.filter((aU => {
          var EU;
          if (pU >= aU.until) return aU.element.remove(), !1;
          const cU = null !== (EU = this.api.getPositionView(aU.victimId)) && void 0 !== EU ? EU : aU.feet;
          this.target[0] = cU[0], this.target[1] = cU[1] + 1.1, this.target[2] = cU[2];
          const XU = UU.projectWorldPosToViewport(this.target);
          return (0, Qp.f)(aU.element, !XU), XU && (0, Qp.d)(aU.element, XU.x, XU.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Ua = {
      ...vU.f,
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

    function pa(UU) {
      const pU = UU.round.wire;
      return "round" !== pU[0] ? 0 : "blizzard" === pU[5] || "suddenDeath" === pU[5] ? 1 : .25
    }
    const aa = function(UU, pU, aU, EU) {
      let {
        localPlayerId: cU
      } = EU;
      const XU = new JU;
      let dU = null,
        HU = null,
        vU = null,
        AU = null,
        nU = null;
      return {
        onCreate: UU => {
          dU = new wp(UU, cU, XU), HU = new yp(UU, cU, XU), vU = new Op(UU), AU = new DU.b(UU, Ua), nU = (0, hU.R)((0, sU.createElement)(Bp, {
            store: XU,
            reticle: dU,
            markers: HU
          }))
        },
        onClose: () => {
          var UU, pU, aU, EU, cU;
          null === (UU = nU) || void 0 === UU || UU(), null === (pU = dU) || void 0 === pU || pU.dispose(), dU = null, null === (aU = HU) || void 0 === aU || aU.dispose(), HU = null, null === (EU = vU) || void 0 === EU || EU.dispose(), vU = null, null === (cU = AU) || void 0 === cU || cU.dispose(), AU = null, XU.dispose()
        },
        onAfterRender: (UU, pU) => {
          var aU, EU, cU, sU;
          null === (aU = dU) || void 0 === aU || aU.frame(), null === (EU = HU) || void 0 === EU || EU.frame(pU), null === (cU = vU) || void 0 === cU || cU.frame(pU), null === (sU = AU) || void 0 === sU || sU.onAfterRender(pU.cameraPosition, pa(XU))
        },
        onPlayerClick: UU => {
          var pU;
          UU === cU && (null === (pU = dU) || void 0 === pU || pU.clicked())
        },
        onReceivedMessageFromServer: (UU, pU) => {
          switch (UU) {
            case "fortsRound":
              XU.receiveRound(pU);
              break;
            case "fortsSelf":
              XU.receiveSelf(pU);
              break;
            case "fortsToast":
              XU.receiveToast(pU);
              break;
            case "fortsIntro":
              XU.receiveIntro(pU);
              break;
            case "fortsHit": {
              var aU, EU;
              const [UU, cU, XU, HU] = pU;
              null === (aU = dU) || void 0 === aU || aU.hit(), null === (EU = vU) || void 0 === EU || EU.add(UU, [cU, XU, HU]);
              break
            }
            case "fortsFrozenBy":
              XU.receiveFrozenBy(pU);
              break;
            case "fortsMarkers":
              XU.receiveMarkers(pU);
              break;
            case "fortsBoard":
              XU.receiveBoard(pU);
              break;
            case "fortsItem":
              XU.receiveItem(pU);
              break;
            case "fortsRoundEnd":
              XU.receiveRoundEnd(pU)
          }
        }
      }
    }
  },
  66559: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => sU,
      h: () => cU
    });
    const EU = 1 / .6;

    function cU(UU, pU, aU) {
      return {
        at: UU,
        colours: [pU, aU],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const XU = {
      kind: "smokePuff"
    };

    function dU(UU, pU) {
      var aU, cU;
      return {
        texture: null !== (aU = UU.texture) && void 0 !== aU ? aU : UU.soft ? XU : "square_particle",
        capacity: pU,
        minLifeTime: UU.life[0] / EU,
        maxLifeTime: UU.life[1] / EU,
        minEmitPower: UU.power[0] * EU,
        maxEmitPower: UU.power[1] * EU,
        minSize: UU.size[0],
        maxSize: UU.size[1],
        emitRate: 0,
        gravity: [0, UU.lift * EU * EU, 0],
        dir1: [-UU.spread, 1, -UU.spread],
        dir2: [UU.spread, 1, UU.spread],
        colorGradients: UU.ramp ? (cU = UU.ramp, cU.map((UU => {
          let {
            at: pU,
            colours: [
              [aU, EU, cU],
              [XU, dU, HU]
            ],
            alpha: sU
          } = UU;
          return {
            timeFraction: pU,
            minColor: [aU, EU, cU, sU],
            maxColor: [XU, dU, HU, sU]
          }
        }))) : HU(UU),
        blendMode: UU.blendMode,
        shrinkFrom: UU.shrinkFrom
      }
    }

    function HU(UU) {
      const [
        [pU, aU, EU],
        [cU, XU, dU]
      ] = UU.colours, [HU, sU] = "number" === typeof UU.alpha ? [UU.alpha, UU.alpha] : UU.alpha, hU = {
        minColor: [pU, aU, EU, HU],
        maxColor: [cU, XU, dU, sU]
      }, DU = [{
        timeFraction: 0,
        ...hU
      }];
      return UU.hold && DU.push({
        timeFraction: UU.hold,
        ...hU
      }), DU.push({
        timeFraction: 1,
        minColor: [pU, aU, EU, 0],
        maxColor: [cU, XU, dU, 0]
      }), DU
    }
    class sU {
      constructor(UU, pU, aU) {
        this.style = UU, this.capacity = pU, this.half = aU, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(UU, pU, aU) {
        var EU;
        let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (aU === this.lastFrame) return !1;
        if (this.lastFrame = aU, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const XU = null !== (EU = this.particles) && void 0 !== EU ? EU : this.make(UU, pU, aU);
        return XU && (XU.moveTo(pU, this.half), XU.emit(cU)), !0
      }
      make(UU, pU, aU) {
        if (aU - this.failedFrame < this.retryFrames && aU >= this.failedFrame) return null;
        const EU = UU.createParticles(dU(this.style, this.capacity), {
          pos: pU,
          half: this.half
        });
        return EU.isLive() ? (this.retryFrames = 0, this.particles = EU, EU) : (EU.dispose(), this.failedFrame = aU, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  67172: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(106);
    class cU {
      constructor(UU, pU) {
        this.api = UU, this.style = pU, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, EU.isMobile)() ? pU.touch : pU.desktop;
        const {
          half: aU,
          low: cU,
          high: XU
        } = pU.box;
        this.boxHalfExtents = [aU, (XU - cU) / 2, aU]
      }
      onAfterRender(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const aU = performance.now(),
          EU = 0 === this.lastMs ? 0 : Math.min(aU - this.lastMs, 250) / 1e3;
        this.lastMs = aU;
        const {
          half: cU,
          low: XU,
          high: dU
        } = this.style.box, HU = Math.hypot(UU[0] - this.last[0], UU[1] - this.last[1], UU[2] - this.last[2]) > cU;
        if (this.last[0] = UU[0], this.last[1] = UU[1], this.last[2] = UU[2], HU && this.dispose(), (HU || aU >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = aU + 250, this.roofed = this.hasRoof(UU)), !this.api.particlesEnabled()) return void this.dispose();
        const sU = this.tier.perS * pU;
        if (this.roofed || sU <= 0) return void(this.budget = 0);
        const hU = this.at;
        let DU;
        hU[0] = UU[0], hU[1] = UU[1] + (XU + dU) / 2, hU[2] = UU[2], this.system ? (this.budget = Math.min(this.budget + sU * EU, sU / 4), DU = Math.floor(this.budget), this.budget -= DU) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: hU,
          half: this.boxHalfExtents
        }), DU = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), DU > 0 && (this.system.moveTo(hU, this.boxHalfExtents), this.system.emit(DU))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var UU;
        null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
      }
      hasRoof(UU) {
        let [pU, aU, EU] = UU;
        const cU = Math.floor(pU),
          XU = Math.floor(EU);
        let dU = 0;
        for (let HU = Math.floor(aU) + 1; HU <= Math.floor(aU) + this.style.box.high; HU++)
          if (dU = this.api.isSolidToPlayerBlockId(this.api.getBlockId(cU, HU, XU)) ? dU + 1 : 0, dU >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  67180: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      f: () => sU
    });
    var EU = aU(4816),
      cU = aU(66559);

    function XU(UU, pU, aU, EU) {
      let [cU, XU, dU] = UU;
      return [{
        timeFraction: 0,
        minColor: [cU, XU, dU, 0]
      }, {
        timeFraction: aU,
        minColor: [cU, XU, dU, pU]
      }, {
        timeFraction: EU,
        minColor: [cU, XU, dU, pU]
      }, {
        timeFraction: 1,
        minColor: [cU, XU, dU, 0]
      }]
    }
    const dU = [8, 12],
      HU = .3,
      sU = {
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
          minLifeTime: dU[0] / cU.c,
          maxLifeTime: dU[1] / cU.c,
          minEmitPower: 1.1 * cU.c * .8,
          maxEmitPower: 1.1 * cU.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [HU, -1, HU],
          colorGradients: XU([245, 250, 255], .9, .12, .85),
          blendMode: EU.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      hU = [.9, 1.2],
      DU = [.04, .1],
      vU = {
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
          minLifeTime: hU[0] / cU.c,
          maxLifeTime: hU[1] / cU.c,
          minEmitPower: 14 * cU.c * .9,
          maxEmitPower: 14 * cU.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [DU[0], -1, DU[0]],
          dir2: [DU[1], -1, DU[1]],
          colorGradients: XU([190, 210, 235], .6, .08, .9),
          blendMode: EU.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66812: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      f: () => XU
    });
    const EU = new WeakMap;

    function cU(UU) {
      let pU = EU.get(UU);
      return pU || (pU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, EU.set(UU, pU)), pU
    }

    function XU(UU, pU) {
      const aU = cU(UU);
      aU.hidden !== pU && (aU.hidden = pU, UU.hidden = pU)
    }

    function dU(UU, pU, aU) {
      const EU = cU(UU);
      EU.x === pU && EU.y === aU || (EU.x = pU, EU.y = aU, UU.style.translate = `${pU}vw ${aU}vh`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);