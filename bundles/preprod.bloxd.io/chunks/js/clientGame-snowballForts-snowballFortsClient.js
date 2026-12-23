export const id = 34;
export const ids = [34];
export const modules = {
  39486: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    var kV = FV(76);

    function iV(VV, GV) {
      (0, kV.useLayoutEffect)((() => {
        if (!GV) return;
        const FV = document.documentElement.classList;
        return FV.add(VV), () => {
          FV.remove(VV)
        }
      }), [VV, GV])
    }
  },
  65628: (VV, GV, FV) => {
    function kV(VV, GV, FV) {
      var kV;
      const {
        width: iV,
        height: lV
      } = FV, fV = null !== (kV = VV.text) && void 0 !== kV ? kV : VV, KV = (fV.x / 100 - .5) * iV, yV = (fV.y / 100 - .5) * lV, IV = iV / 2 - GV.x;
      if (null !== VV.text && Math.abs(KV) <= IV && yV >= GV.top - lV / 2 && yV <= lV / 2 - GV.bottom) return {
        x: fV.x,
        y: fV.y
      };
      const dV = Math.min(0 === KV ? 1 / 0 : IV / Math.abs(KV), yV > 0 ? (lV / 2 - GV.bottom) / yV : yV < 0 ? (GV.top - lV / 2) / yV : 1 / 0);
      return !Number.isFinite(dV) || dV < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + KV * dV / iV * 100,
        y: 50 + yV * dV / lV * 100
      }
    }
    FV.d(GV, {
      c: () => kV
    })
  },
  65956: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => xG
    });
    let kV = function(VV) {
      return VV[VV.Info = 0] = "Info", VV[VV.Own = 1] = "Own", VV[VV.Present = 2] = "Present", VV[VV.Urgent = 3] = "Urgent", VV
    }({});
    const iV = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      lV = 2.5,
      fV = 1500,
      KV = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var yV = FV(76),
      IV = FV(4327),
      dV = FV(65721),
      XV = FV(65727),
      MV = FV(1414),
      LV = FV.n(MV),
      jV = FV(42367),
      RV = FV(1565),
      eV = FV(6669),
      gV = FV(1966),
      YV = FV(39486),
      wV = FV(42374),
      oV = FV(27),
      OV = FV(36),
      tV = FV(65278);
    const qV = 180,
      AV = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function TV(VV, GV, FV) {
      const [, , ...kV] = VV;
      return [GV, FV, ...kV]
    }

    function cV(VV, GV, FV) {
      const kV = JSON.stringify(GV.wire[1]),
        iV = VV.waiting.filter((VV => JSON.stringify(VV.wire[1]) !== kV)),
        lV = GV.wire[5],
        fV = iV.findIndex((VV => VV.wire[5] < lV)),
        KV = -1 === fV ? [...iV, GV] : [...iV.slice(0, fV), GV, ...iV.slice(fV)];
      if (KV.length > 4) {
        const VV = KV[KV.length - 1].wire[5];
        KV.splice(KV.findIndex((GV => GV.wire[5] === VV)), 1)
      }
      const {
        plate: yV
      } = VV, IV = null !== yV && yV.until > FV ? {
        ...yV,
        until: Math.max(FV, Math.min(yV.until, VV.plateShownAt + 1800))
      } : yV;
      return {
        ...VV,
        plate: IV,
        waiting: KV
      }
    }

    function pV(VV, GV) {
      let FV = VV;
      if (FV.big && GV >= FV.big.until + qV && (FV = {
          ...FV,
          big: null
        }), FV.plate && GV < FV.plate.until + qV) return FV;
      const kV = FV.waiting.filter((VV => GV - VV.at < 8e3));
      if (0 === kV.length) return null === FV.plate && 0 === FV.waiting.length ? FV : {
        ...FV,
        plate: null,
        waiting: []
      };
      const [iV, ...lV] = kV, fV = lV.length > 0 ? Math.min(iV.wire[3], 1800) : iV.wire[3];
      return {
        ...FV,
        plate: {
          ...iV,
          until: GV + fV
        },
        plateShownAt: GV,
        waiting: lV
      }
    }
    const aV = "fortsRoundChanged",
      BV = "fortsSelfChanged",
      mV = "fortsToastChanged",
      DV = "fortsMarkersChanged",
      CV = "fortsRoundEndChanged",
      UV = "fortsFrozenByChanged",
      JV = "fortsItemChanged",
      EV = "fortsBoardChanged",
      uV = "fortsIntroChanged",
      rV = ["", !1, 0, 0, [], null],
      ZV = "snowballFortsHintsSeen";

    function WV() {
      var VV;
      return null !== (VV = OV.j.getItem(ZV)) && void 0 !== VV ? VV : []
    }

    function vV(VV) {
      var GV;
      const FV = VV[1][0];
      return null !== (GV = iV.find((VV => VV === FV))) && void 0 !== GV ? GV : null
    }
    class SV {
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
        }, this.toasts = AV, this.intro = {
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
          wire: rV,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(VV) {
        const GV = "round" === VV[0] && "starting" !== VV[5] ? (0, tV.e)(VV[4], this.round.endsAt) : 0;
        this.round = {
          wire: VV,
          endsAt: GV,
          move: this.lineMove(VV)
        }, "round" === VV[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === VV[0] && this.receiveBoard(rV), oV.i.wX(aV, this.round, !0)
      }
      lineMove(VV) {
        const GV = this.round.wire;
        if ("round" !== VV[0] || "starting" === VV[5]) return null;
        if ("round" !== GV[0] || "starting" === GV[5] || GV[2] === VV[2]) return this.round.move;
        const FV = VV[2] - GV[2],
          kV = FV > 0 ? "Ice" : "Snow",
          iV = Math.abs(FV),
          lV = performance.now(),
          fV = this.round.move,
          KV = (null === fV || void 0 === fV ? void 0 : fV.gainer) === kV && lV - this.moveAt < 100;
        return this.moveAt = lV, {
          gainer: kV,
          rows: KV ? fV.rows + iV : iV,
          key: ++this.moveKey
        }
      }
      receiveSelf(VV) {
        let [, , GV, FV, kV] = VV;
        const iV = performance.now(),
          lV = this.self.frozenEndsAt > iV;
        this.self = {
          frozenEndsAt: GV > 0 ? iV + GV : 0,
          frozenMs: GV > 0 ? lV ? this.self.frozenMs : GV : 1,
          thawing: FV,
          protectedEndsAt: kV > 0 ? iV + kV : 0
        }, oV.i.wX(BV, this.self, !0)
      }
      receiveToast(VV) {
        const GV = this.unseenOnly(VV);
        GV && this.setToasts(function(VV, GV, FV, iV) {
          const lV = {
            wire: GV,
            key: FV,
            at: iV,
            until: iV + GV[3]
          };
          if ("big" === GV[0]) {
            if (GV[5] === kV.Urgent || iV - VV.lastBigAt >= 15e3) {
              const {
                big: GV
              } = VV;
              return pV({
                ...null !== GV && GV.until - iV > GV.wire[3] / 2 && GV.wire[5] !== kV.Urgent ? cV(VV, {
                  ...GV,
                  at: iV,
                  wire: TV(GV.wire, "plate", GV.wire[1])
                }, iV) : VV,
                big: lV,
                lastBigAt: iV
              }, iV)
            }
            return pV(cV(VV, {
              ...lV,
              wire: TV(GV, "plate", GV[1])
            }, iV), iV)
          }
          return pV(cV(VV, lV, iV), iV)
        }(this.toasts, GV, ++this.toastKey, performance.now()))
      }
      receiveIntro(VV) {
        let [GV, FV, kV, iV] = VV;
        this.intro = {
          map: GV,
          isNew: FV,
          modifier: kV,
          key: this.intro.key + 1,
          until: performance.now() + iV
        }, oV.i.wX(uV, this.intro, !0)
      }
      receiveMarkers(VV) {
        this.markers = VV, this.markersAt = performance.now(), oV.i.wX(DV, this.markers, !0)
      }
      receiveRoundEnd(VV) {
        const GV = "roundEnd" === VV[0] ? performance.now() + VV[6] : 0;
        this.roundEnd = {
          wire: VV,
          key: this.roundEnd.key + 1,
          closesAt: GV
        }, oV.i.wX(CV, this.roundEnd, !0)
      }
      receiveItem(VV) {
        let [GV, FV, kV, iV] = VV;
        this.item = {
          item: GV,
          charges: FV,
          endsAt: performance.now() + kV,
          ms: Math.max(1, iV)
        }, oV.i.wX(JV, this.item, !0)
      }
      receiveBoard(VV) {
        this.board = {
          wire: VV,
          startsAt: (0, tV.e)(VV[2], this.board.startsAt)
        }, oV.i.wX(EV, this.board, !0)
      }
      receiveFrozenBy(VV) {
        this.frozenBy = VV, oV.i.wX(UV, this.frozenBy, !0)
      }
      unseenOnly(VV) {
        const GV = vV(VV);
        return GV && WV().includes(GV) ? "warmGot" === GV ? TV(VV, VV[0], ["warmReady"]) : null : VV
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(VV) {
        var GV;
        window.clearTimeout(this.toastTimer);
        const {
          plate: FV
        } = VV;
        FV && FV.key !== (null === (GV = this.toasts.plate) || void 0 === GV ? void 0 : GV.key) && function(VV) {
          const GV = vV(VV),
            FV = WV();
          GV && !FV.includes(GV) && OV.j.setItem(ZV, [...FV, GV])
        }(FV.wire), VV !== this.toasts && (this.toasts = VV, oV.i.wX(mV, this.toasts, !0));
        const kV = function(VV) {
          const GV = [VV.big, VV.plate].filter((VV => null !== VV)).map((VV => VV.until + qV));
          return GV.length > 0 ? Math.min(...GV) : null
        }(VV);
        null !== kV && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(pV(this.toasts, performance.now()))
        }), Math.max(0, kV - performance.now())))
      }
    }
    const PV = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      HV = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      nV = {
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
      xV = {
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
      sV = {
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
      NV = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      zV = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function bV(VV) {
      return VV.length > 12 ? `${VV.slice(0,12)}\u2026` : VV
    }
    var hV = FV(1444);

    function QV(VV) {
      let {
        className: GV
      } = VV;
      return (0, hV.jsx)("svg", {
        className: GV,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, hV.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((VV => (0, hV.jsxs)("g", {
            transform: `rotate(${VV})`,
            children: [(0, hV.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, hV.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, hV.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, VV)))
        })
      })
    }

    function VG(VV) {
      let {
        className: GV
      } = VV;
      return (0, hV.jsxs)("svg", {
        className: GV,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, hV.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, hV.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, hV.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, hV.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, hV.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, hV.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, hV.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function GG(VV) {
      let {
        className: GV
      } = VV;
      return (0, hV.jsxs)("svg", {
        className: GV,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, hV.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, hV.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, hV.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, hV.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function FG(VV) {
      let {
        className: GV
      } = VV;
      return (0, hV.jsx)("svg", {
        className: GV,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, hV.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const kG = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      iG = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      lG = (0, yV.memo)((function(VV) {
        let {
          store: GV
        } = VV;
        const {
          t: FV
        } = (0, RV.D)(), kV = (0, gV.f)(CV, GV.roundEnd), iV = Math.max(0, Math.ceil((0, wV.f)(kV.closesAt))), {
          wire: lV
        } = kV, fV = "roundEnd" === lV[0];
        if ((0, YV.b)("FortsStateRoundOver", fV), !fV) return null;
        const [, KV, yV, IV, dV, XV, , MV, jV, eV] = lV, oV = function(VV, GV) {
          let [, , FV, kV, iV, , , , , , lV] = GV;
          if (!FV) return "suddenDeathTime" === lV ? VV("snowballFortsHud:decidedLevel") : "";
          const fV = VV(PV[FV]),
            KV = VV(PV["Ice" === FV ? "Snow" : "Ice"]),
            yV = "Ice" === FV ? kV : iV - kV;
          switch (lV) {
            case "fort":
              return VV("snowballFortsHud:decidedFort", {
                team: fV,
                loser: KV
              });
            case "ground":
              return VV("snowballFortsHud:decidedGround", {
                team: fV,
                won: yV,
                lost: iV - yV
              });
            case "suddenDeath":
              return VV("snowballFortsHud:decidedSuddenDeath", {
                team: fV
              });
            case "suddenDeathTime":
              return VV("snowballFortsHud:decidedSuddenDeathTime", {
                team: fV
              });
            case "teamLeft":
              return VV("snowballFortsHud:decidedTeamLeft", {
                team: fV,
                loser: KV
              });
            default:
              return VV("snowballFortsHud:teamWins", {
                team: fV
              })
          }
        }(FV, lV);
        return (0, hV.jsxs)("div", {
          className: LV()("FortsRoundEnd", `Result-${KV}`, yV && `Winner-${yV}`),
          children: [(0, hV.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, hV.jsx)("div", {
              className: "FortsRibbon",
              children: (0, hV.jsx)("span", {
                children: FV(kG[KV])
              })
            })
          }), oV && (0, hV.jsx)("div", {
            className: "FortsRoundEndSub",
            children: oV
          }), (0, hV.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, hV.jsx)(QV, {
              className: "FortsRoundEndCrest Ice"
            }), (0, hV.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, hV.jsx)("i", {
                style: {
                  width: IV / dV * 100 + "%"
                }
              }), (0, hV.jsx)("b", {
                style: {
                  left: IV / dV * 100 + "%"
                }
              })]
            }), (0, hV.jsx)(VG, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, hV.jsx)("div", {
            className: "FortsRoundEndYou",
            children: FV("snowballFortsHud:youStats", {
              freezes: jV,
              thaws: eV
            })
          }), XV.length > 0 && (0, hV.jsx)("div", {
            className: "FortsAwards",
            children: XV.map((VV => {
              let [GV, kV, iV, lV] = VV;
              return (0, hV.jsxs)("div", {
                className: LV()("FortsAward", `Team-${lV}`),
                children: [(0, hV.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: FV(iG[GV].title)
                }), (0, hV.jsx)("div", {
                  className: LV()("FortsAwardName", {
                    Long: kV.length > 14
                  }),
                  children: kV
                }), (0, hV.jsx)("div", {
                  className: "FortsAwardValue",
                  children: FV(iG[GV].count, {
                    count: iV
                  })
                })]
              }, GV)
            }))
          }), (0, hV.jsxs)("div", {
            className: "FortsNextRound",
            children: [FV("snowballFortsHud:toLobby", {
              seconds: iV
            }), MV && (0, hV.jsx)("b", {
              children: FV("snowballFortsHud:nextMap", {
                map: MV
              })
            })]
          })]
        }, kV.key)
      }));
    var fG = FV(21),
      KG = FV(1909);
    const yG = {
      gift: {
        Icon: GG,
        fill: "Gold"
      },
      crate: {
        Icon: function(VV) {
          let {
            className: GV
          } = VV;
          return (0, hV.jsxs)("svg", {
            className: GV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hV.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, hV.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, hV.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, hV.jsx)("rect", {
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
        Icon: function(VV) {
          let {
            className: GV
          } = VV;
          return (0, hV.jsxs)("svg", {
            className: GV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hV.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, hV.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, hV.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, hV.jsx)("path", {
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
        Icon: function(VV) {
          let {
            className: GV
          } = VV;
          return (0, hV.jsxs)("svg", {
            className: GV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hV.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, hV.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, hV.jsx)("path", {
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
        Icon: function(VV) {
          let {
            className: GV
          } = VV;
          return (0, hV.jsxs)("svg", {
            className: GV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hV.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, hV.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, hV.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, hV.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, hV.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, hV.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, hV.jsx)("circle", {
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
        Icon: function(VV) {
          let {
            className: GV
          } = VV;
          return (0, hV.jsxs)("svg", {
            className: GV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hV.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, hV.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, hV.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, hV.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, hV.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, hV.jsx)("circle", {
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
        Icon: function(VV) {
          let {
            className: GV
          } = VV;
          return (0, hV.jsxs)("svg", {
            className: GV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hV.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, hV.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: QV,
        fill: "Ice"
      },
      snowman: {
        Icon: VG,
        fill: "Ice"
      },
      star: {
        Icon: FG,
        fill: "Pine"
      },
      wall: {
        Icon: function(VV) {
          let {
            className: GV
          } = VV;
          return (0, hV.jsxs)("svg", {
            className: GV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hV.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, hV.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function IG(VV) {
      let {
        icon: GV,
        className: FV
      } = VV;
      if (!GV || !(GV in yG)) return null;
      const {
        Icon: kV,
        fill: iV
      } = yG[GV];
      return (0, hV.jsx)("div", {
        className: `FortsBadge Fill-${iV}${FV?` ${FV}`:""}`,
        children: (0, hV.jsx)(kV, {})
      })
    }
    const dG = "snowballFortsIntroShown";

    function XG(VV) {
      var GV;
      const FV = (0, gV.f)(uV, VV.intro),
        [kV, iV] = (0, yV.useState)(null);
      (0, yV.useEffect)((() => {
        var VV;
        const GV = performance.now();
        if (FV.until <= GV) return;
        const kV = null !== (VV = OV.j.getItem(dG)) && void 0 !== VV ? VV : 0;
        OV.j.setItem(dG, kV + 1);
        const lV = kV < 3;
        iV({
          view: FV,
          card: lV,
          until: lV ? GV + 11e3 : FV.until,
          closableAt: GV + 1e3
        })
      }), [FV]);
      return {
        shown: function(VV) {
          const [, GV] = (0, yV.useState)(0);
          return (0, yV.useEffect)((() => {
            const FV = VV - performance.now();
            if (FV <= 0) return;
            const kV = window.setTimeout((() => {
              GV((VV => VV + 1))
            }), FV);
            return () => {
              window.clearTimeout(kV)
            }
          }), [VV]), VV > performance.now()
        }(null !== (GV = null === kV || void 0 === kV ? void 0 : kV.until) && void 0 !== GV ? GV : 0) ? kV : null,
        close: (0, yV.useCallback)((() => {
          iV(null)
        }), [])
      }
    }

    function MG(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV
      } = (0, RV.D)();
      return (0, hV.jsxs)(hV.Fragment, {
        children: [GV.map, GV.isNew && (0, hV.jsx)("span", {
          className: "FortsNewMap",
          children: FV("clientGameLobby:new")
        }), GV.modifier && `${GV.map?" \xb7 ":""}${FV(nV[GV.modifier].name)}`]
      })
    }

    function LG(VV) {
      var GV, FV;
      let {
        shown: kV,
        team: iV,
        close: lV
      } = VV;
      const {
        t: fV
      } = (0, RV.D)(), {
        isTouchScreen: KV
      } = (0, fG.l)(["isTouchScreen"]), IV = (0, KG.x)(), [dV, XV] = (0, yV.useState)(null), {
        top: MV
      } = (0, eV.J)(dV), jV = null !== (GV = null === kV || void 0 === kV ? void 0 : kV.card) && void 0 !== GV && GV;
      (0, YV.b)("FortsStateIntro", jV);
      const gV = null !== (FV = null === kV || void 0 === kV ? void 0 : kV.closableAt) && void 0 !== FV ? FV : 0;
      if ((0, yV.useEffect)((() => {
          if (!jV) return;
          const VV = () => {
            performance.now() >= gV && lV()
          };
          return window.addEventListener("pointerdown", VV, !0), () => {
            window.removeEventListener("pointerdown", VV, !0)
          }
        }), [jV, gV, lV]), !jV || !kV) return null;
      const wV = Boolean(kV.view.map || kV.view.modifier);
      return (0, hV.jsxs)("div", {
        ref: XV,
        className: LV()("FortsIntro", `Team-${iV}`),
        style: null === MV ? void 0 : {
          top: `max(${MV}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [wV && (0, hV.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, hV.jsx)(MG, {
            view: kV.view
          })
        }), (0, hV.jsx)("div", {
          className: "FortsIntroLead",
          children: fV("snowballFortsHud:youreOn")
        }), (0, hV.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === iV ? (0, hV.jsx)(QV, {
            className: "FortsIntroCrest"
          }) : (0, hV.jsx)(VG, {
            className: "FortsIntroCrest"
          }), fV(PV[iV])]
        }), (0, hV.jsx)("div", {
          className: "FortsIntroGoal",
          children: fV("snowballFortsHud:introGoal")
        }), (0, hV.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, hV.jsx)(RG, {
            icon: "snowflake",
            text: fV("snowballFortsHud:stepThrow")
          }), (0, hV.jsx)(RG, {
            icon: "wall",
            text: fV("snowballFortsHud:stepBuild")
          }), (0, hV.jsx)(RG, {
            icon: "snowman",
            text: fV("snowballFortsHud:stepThaw")
          })]
        }), !IV && (0, hV.jsx)("div", {
          className: "FortsIntroClose",
          children: fV(KV ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, kV.view.key)
    }

    function jG(VV) {
      let {
        shown: GV,
        team: FV
      } = VV;
      const {
        t: kV
      } = (0, RV.D)();
      if (!GV || GV.card) return null;
      const iV = Boolean(GV.view.map || GV.view.modifier);
      return (0, hV.jsxs)("div", {
        className: LV()("FortsTeamChip", `Team-${FV}`),
        children: ["Ice" === FV ? (0, hV.jsx)(QV, {
          className: "FortsTeamChipCrest"
        }) : (0, hV.jsx)(VG, {
          className: "FortsTeamChipCrest"
        }), (0, hV.jsx)("b", {
          children: kV(PV[FV])
        }), iV && (0, hV.jsx)("span", {
          children: (0, hV.jsx)(MG, {
            view: GV.view
          })
        })]
      }, GV.view.key)
    }

    function RG(VV) {
      let {
        icon: GV,
        text: FV
      } = VV;
      return (0, hV.jsxs)("div", {
        className: "FortsStep",
        children: [(0, hV.jsx)(IG, {
          icon: GV,
          className: "FortsStepBadge"
        }), (0, hV.jsx)("span", {
          children: FV
        })]
      })
    }
    var eG = FV(65282),
      gG = FV(65290);

    function YG(VV) {
      let {
        store: GV,
        roundOver: FV
      } = VV;
      const {
        t: kV
      } = (0, RV.D)(), {
        wire: iV,
        startsAt: lV
      } = (0, gV.f)(EV, GV.board), [fV, KV, , yV, , IV] = iV, dV = yV > 0;
      return !fV || FV && !dV ? null : (0, hV.jsx)(eG.c, {
        status: (0, hV.jsx)(gG.j, {
          waiting: dV,
          waitingFor: yV,
          startsAt: lV,
          lead: (0, hV.jsxs)(hV.Fragment, {
            children: [fV, KV && (0, hV.jsx)("span", {
              className: "FortsNewMap",
              children: kV("clientGameLobby:new")
            })]
          }),
          children: IV ? (0, hV.jsx)(oG, {
            prize: IV
          }) : void 0
        }),
        cards: null
      })
    }

    function wG(VV) {
      let {
        store: GV
      } = VV;
      const {
        t: FV
      } = (0, RV.D)(), kV = (0, gV.f)(EV, GV.board).wire[4];
      return 0 === kV.length ? null : (0, hV.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, hV.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, hV.jsx)(FG, {
            className: "FortsStarBoardIcon"
          }), FV("snowballFortsHud:starBoard")]
        }), kV.map(((VV, GV) => {
          let [FV, kV] = VV;
          return (0, hV.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, hV.jsx)("b", {
              children: GV + 1
            }), (0, hV.jsx)("span", {
              children: FV
            }), (0, hV.jsxs)("em", {
              children: ["\u2b50 ", kV]
            })]
          }, FV)
        })), (0, hV.jsx)("div", {
          className: "FortsStarBoardHint",
          children: FV("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function oG(VV) {
      let {
        prize: [GV, FV]
      } = VV;
      const {
        t: kV
      } = (0, RV.D)();
      return GV >= FV ? (0, hV.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, hV.jsx)(GG, {
          className: "FortsPrizeIcon"
        }), kV("snowballFortsHud:prizeEarned")]
      }) : (0, hV.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, hV.jsx)(GG, {
          className: "FortsPrizeIcon"
        }), (0, hV.jsx)("span", {
          children: kV("snowballFortsHud:prizeGoal", {
            target: FV
          })
        }), (0, hV.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, hV.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, hV.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: GV / FV * 100 + "%"
              }
            })
          }), (0, hV.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [GV, "/", FV]
          })]
        })]
      })
    }
    const OG = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function tG(VV) {
      let {
        store: GV
      } = VV;
      const {
        t: FV
      } = (0, RV.D)(), kV = (0, gV.f)(JV, GV.item), iV = (0, wV.f)(kV.endsAt);
      if (!kV.item || iV <= 0) return null;
      const lV = KV[kV.item];
      return (0, hV.jsxs)("div", {
        className: LV()("FortsItemChip", `Item-${kV.item}`),
        children: [(0, hV.jsx)(IG, {
          icon: kV.item,
          className: "FortsItemBadge"
        }), (0, hV.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, hV.jsxs)("div", {
            className: "FortsItemName",
            children: [FV(HV[kV.item]), lV > 0 && (0, hV.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: lV
              }, ((VV, GV) => (0, hV.jsx)("i", {
                className: LV()({
                  Spent: GV >= kV.charges
                })
              }, GV)))
            })]
          }), (0, hV.jsx)("div", {
            className: "FortsItemHint",
            children: FV(OG[kV.item])
          }), (0, hV.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, hV.jsx)("i", {
              style: {
                animationDuration: `${kV.ms}ms`,
                animationDelay: `${Math.round(1e3*iV-kV.ms)}ms`
              }
            })
          })]
        })]
      }, `${kV.item}${kV.endsAt}`)
    }
    const qG = (0, yV.forwardRef)((function(VV, GV) {
        let {
          item: FV
        } = VV;
        const {
          t: kV
        } = (0, RV.D)(), {
          Icon: iV,
          fill: lV
        } = yG[FV && FV in yG ? FV : "crate"];
        return (0, hV.jsxs)("div", {
          ref: GV,
          className: "FortsMarker Kind-crate",
          children: [(0, hV.jsx)("div", {
            className: `FortsCrateBadge Fill-${lV}`,
            children: (0, hV.jsx)(iV, {
              className: "FortsMarkerIcon"
            })
          }), (0, hV.jsx)("span", {
            children: kV(FV && FV in HV ? HV[FV] : "snowballFortsHud:grab")
          })]
        })
      })),
      AG = "--fortsTopBarBottom",
      TG = 2 * Math.PI * 15;

    function cG(VV) {
      let {
        store: GV,
        reticle: FV,
        markers: kV
      } = VV;
      const iV = (0, gV.f)(aV, GV.round),
        lV = (0, gV.f)(BV, GV.self),
        fV = (0, gV.f)(mV, GV.toasts),
        KV = (0, gV.f)(DV, GV.markers),
        yV = (0, gV.f)(UV, GV.frozenBy),
        IV = "roundEnd" === (0, gV.f)(CV, GV.roundEnd).wire[0],
        dV = "round" === iV.wire[0] ? iV.wire[1] : null,
        XV = XG(GV);
      return (0, hV.jsxs)(hV.Fragment, {
        children: [(0, hV.jsx)(CG, {
          wire: KV,
          markers: kV
        }), (0, hV.jsx)(DG, {
          self: lV,
          frozenByName: yV[0],
          markers: kV
        }), (0, hV.jsx)(mG, {
          reticle: FV
        }), dV && (0, hV.jsx)(LG, {
          shown: XV.shown,
          team: dV,
          close: XV.close
        }), (0, hV.jsx)(lG, {
          store: GV
        }), (0, hV.jsx)(UG, {
          toast: fV.big,
          className: "FortsBig"
        }), !IV && (0, hV.jsx)(pG, {
          round: iV,
          markers: kV,
          intro: XV.shown
        }), !dV && (0, hV.jsx)(YG, {
          store: GV,
          roundOver: IV
        }), !dV && !IV && (0, hV.jsx)(wG, {
          store: GV
        }), (0, hV.jsxs)(jV.f, {
          children: [(0, hV.jsx)(tG, {
            store: GV
          }), (0, hV.jsx)(UG, {
            toast: fV.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const pG = (0, yV.memo)((function(VV) {
      let {
        round: GV,
        markers: FV,
        intro: kV
      } = VV;
      const {
        t: iV
      } = (0, RV.D)(), [lV, fV] = (0, yV.useState)(null), {
        top: KV
      } = (0, eV.J)(lV), IV = "round" === GV.wire[0] ? GV.wire[5] : null;
      if ((0, yV.useLayoutEffect)((() => {
          if (!lV) return;
          const VV = lV.querySelector(".FortsClock"),
            GV = () => {
              var GV, kV;
              const iV = (null !== VV && void 0 !== VV ? VV : lV).getBoundingClientRect().bottom;
              FV.setTopBarBottom(iV), FV.refreshRootFont();
              const fV = null !== (GV = null === (kV = lV.offsetParent) || void 0 === kV ? void 0 : kV.getBoundingClientRect().top) && void 0 !== GV ? GV : 0;
              document.documentElement.style.setProperty(AG, `${Math.ceil(iV-fV)}px`)
            };
          GV();
          const kV = new ResizeObserver(GV);
          return kV.observe(lV), null === VV || void 0 === VV || VV.addEventListener("transitionend", GV), VV && kV.observe(VV), () => {
            kV.disconnect(), null === VV || void 0 === VV || VV.removeEventListener("transitionend", GV), FV.setTopBarBottom(0), document.documentElement.style.removeProperty(AG)
          }
        }), [lV, KV, IV, FV]), "round" !== GV.wire[0]) return null;
      const [, dV, XV, MV, , jV] = GV.wire, gV = XV / MV * 100;
      return (0, hV.jsxs)("div", {
        ref: fV,
        className: LV()("FortsTopBar", `You-${dV}`, `Phase-${jV}`),
        style: null === KV ? void 0 : {
          top: KV
        },
        children: [(0, hV.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, hV.jsx)(QV, {
            className: "FortsCrestIcon"
          }), (0, hV.jsx)("span", {
            children: iV("snowballFortsHud:ice")
          }), "Ice" === dV && (0, hV.jsx)("em", {
            children: iV("snowballFortsHud:you")
          })]
        }), (0, hV.jsx)(aG, {
          team: "Ice",
          rows: XV,
          leading: 2 * XV > MV,
          move: GV.move
        }), (0, hV.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, hV.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${gV}%`
            }
          }), (0, hV.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${gV}%`
            }
          }, XV)]
        }), (0, hV.jsx)(aG, {
          team: "Snow",
          rows: MV - XV,
          leading: 2 * XV < MV,
          move: GV.move
        }), (0, hV.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, hV.jsx)(VG, {
            className: "FortsCrestIcon"
          }), (0, hV.jsx)("span", {
            children: iV("snowballFortsHud:snow")
          }), "Snow" === dV && (0, hV.jsx)("em", {
            children: iV("snowballFortsHud:you")
          })]
        }), (0, hV.jsx)(BG, {
          round: GV
        }), (0, hV.jsx)(jG, {
          shown: kV,
          team: dV
        })]
      })
    }));

    function aG(VV) {
      var GV, FV;
      let {
        team: kV,
        rows: iV,
        leading: lV,
        move: fV
      } = VV;
      const KV = (null === fV || void 0 === fV ? void 0 : fV.gainer) === kV ? fV : null,
        [IV, dV] = (0, yV.useState)(null !== (GV = null === KV || void 0 === KV ? void 0 : KV.key) && void 0 !== GV ? GV : 0),
        XV = null !== KV && KV.key !== IV;
      return (0, hV.jsxs)("div", {
        className: LV()("FortsRowsHeld", kV, {
          Leading: lV
        }),
        children: [(0, hV.jsx)("b", {
          className: LV()({
            Gained: XV
          }),
          children: iV
        }, `rows${null!==(FV=null===KV||void 0===KV?void 0:KV.key)&&void 0!==FV?FV:0}`), XV && (0, hV.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            dV(KV.key)
          },
          children: ["+", KV.rows]
        }, `gain${KV.key}`)]
      })
    }

    function BG(VV) {
      let {
        round: GV
      } = VV;
      const {
        t: FV
      } = (0, RV.D)(), kV = Math.max(0, Math.ceil((0, wV.f)(GV.endsAt)));
      if ("round" !== GV.wire[0]) return null;
      const iV = GV.wire[5],
        lV = "starting" === iV ? Math.ceil(GV.wire[4] / 1e3) : kV,
        fV = "starting" !== iV && kV <= 10;
      return (0, hV.jsxs)("div", {
        className: LV()("FortsClock", {
          Urgent: fV
        }),
        children: ["blizzard" === iV && (0, hV.jsx)("span", {
          className: "FortsClockTag",
          children: FV("snowballFortsHud:blizzard")
        }), "suddenDeath" === iV && (0, hV.jsx)("span", {
          className: "FortsClockTag",
          children: FV("snowballFortsHud:suddenDeath")
        }), (0, hV.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(lV / 60), ":", String(lV % 60).padStart(2, "0")]
        }, fV ? lV : "time")]
      })
    }
    const mG = (0, yV.memo)((function(VV) {
      let {
        reticle: GV
      } = VV;
      return (0, hV.jsxs)("div", {
        className: "FortsReticle",
        ref: GV.bindElement,
        children: [(0, hV.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, hV.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, hV.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: TG
            }
          }), (0, hV.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, hV.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, hV.jsx)(QV, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function DG(VV) {
      let {
        self: GV,
        frozenByName: FV,
        markers: kV
      } = VV;
      const {
        t: iV
      } = (0, RV.D)(), lV = (0, wV.f)(GV.frozenEndsAt), fV = 0 !== GV.frozenEndsAt && lV > 0, KV = (0, wV.f)(GV.protectedEndsAt) > 0 && 0 !== GV.protectedEndsAt;
      return (0, YV.b)("FortsStateFrozen", fV), fV ? (0, hV.jsxs)("div", {
        className: LV()("FortsFrozen", {
          Thawing: GV.thawing
        }),
        children: [(0, hV.jsx)("div", {
          className: "FortsFrost"
        }), (0, hV.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, hV.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, hV.jsx)(QV, {
              className: "FortsFrozenIcon"
            }), iV("snowballFortsHud:frozen")]
          }), FV && (0, hV.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, hV.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: kV.bindArrow,
              children: "\u25b2"
            }), iV("snowballFortsHud:frozenBy", {
              name: bV(FV)
            })]
          }), (0, hV.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, hV.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, hV.jsx)("i", {
                style: {
                  animationDuration: `${GV.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*lV-GV.frozenMs)}ms`
                }
              }, GV.frozenEndsAt)
            }), (0, hV.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(lV)
            })]
          }), (0, hV.jsx)("div", {
            className: "FortsFrozenHint",
            children: GV.thawing ? iV("snowballFortsHud:thawing") : iV("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : KV ? (0, hV.jsx)("div", {
        className: "FortsSafe",
        children: iV("snowballFortsHud:safe")
      }) : null
    }
    const CG = (0, yV.memo)((function(VV) {
      let {
        wire: GV,
        markers: FV
      } = VV;
      const {
        t: kV
      } = (0, RV.D)();
      return (0, hV.jsxs)("div", {
        ref: FV.bindRoot,
        className: "FortsMarkers",
        children: [(0, hV.jsxs)("div", {
          ref: FV.bindThawBar,
          className: "FortsThawBar",
          children: [(0, hV.jsx)("span", {
            children: kV("snowballFortsHud:thawingFriend")
          }), (0, hV.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, hV.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, hV.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, hV.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: GV.map(((VV, GV) => {
            let [kV] = VV;
            return "frozenFriend" === kV ? (0, hV.jsxs)("g", {
              ref: FV.bindRing(GV),
              children: [(0, hV.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, hV.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${kV}${GV}`) : null
          }))
        }), GV.map(((VV, GV) => {
          let [iV, , , , , , lV] = VV;
          return "crate" === iV ? (0, hV.jsx)(qG, {
            ref: FV.bindMarker(GV),
            item: null !== lV && void 0 !== lV ? lV : ""
          }, `${iV}${GV}`) : "present" === iV ? (0, hV.jsxs)("div", {
            ref: FV.bindMarker(GV),
            className: "FortsMarker Kind-present",
            children: [(0, hV.jsx)(GG, {
              className: "FortsMarkerIcon"
            }), (0, hV.jsx)("span", {
              children: kV("snowballFortsHud:grab")
            })]
          }, `${iV}${GV}`) : (0, hV.jsxs)("div", {
            ref: FV.bindMarker(GV),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, hV.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, hV.jsx)(QV, {
                className: "FortsMarkerIcon"
              }), (0, hV.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, hV.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, hV.jsx)("span", {
              className: "FortsThawOut",
              children: kV("snowballFortsHud:thaw")
            }), (0, hV.jsx)("span", {
              className: "FortsThawBlocked",
              children: kV("snowballFortsHud:thawBlocked")
            }), (0, hV.jsxs)("span", {
              className: "FortsThawIn",
              children: [kV("snowballFortsHud:thawStay"), " ", (0, hV.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${iV}${GV}`)
        }))]
      })
    }));

    function UG(VV) {
      let {
        toast: GV,
        className: FV
      } = VV;
      const {
        t: kV
      } = (0, RV.D)(), iV = function(VV) {
        const [, GV] = (0, yV.useState)(0);
        (0, yV.useEffect)((() => {
          if (!VV) return;
          const FV = [VV.until, VV.until + qV].map((VV => window.setTimeout((() => {
            GV((VV => VV + 1))
          }), Math.max(0, VV - performance.now()))));
          return () => {
            for (const VV of FV) window.clearTimeout(VV)
          }
        }), [VV]);
        const FV = performance.now();
        if (!VV || FV >= VV.until + qV) return "hidden";
        return FV >= VV.until ? "leaving" : "shown"
      }(GV);
      if ("hidden" === iV || !GV) return null;
      const [, lV, fV, , KV] = GV.wire, {
        title: IV,
        detail: dV
      } = function(VV, GV) {
        switch (GV[0]) {
          case "countdown":
            return {
              title: String(GV[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: VV(xV[GV[1]].title), detail: VV("snowballFortsHud:toastMomentSoon", {
                seconds: GV[2]
              })
            };
          case "moment":
            return {
              title: VV(xV[GV[1]].title), detail: VV(xV[GV[1]].detail)
            };
          case "modifier": {
            const FV = nV[GV[1]];
            return {
              title: VV("snowballFortsHud:toastModifier", {
                name: VV(FV.name)
              }),
              detail: VV(FV.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: VV("streakLost" === GV[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: VV("snowballFortsHud:toastStreakEnded", {
                by: bV(GV[1]),
                name: bV(GV[2]),
                rows: GV[3]
              })
            };
          case "streakYou":
            return {
              title: VV("snowballFortsHud:toastStreakYou", {
                count: GV[1]
              }), detail: VV("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: GV[1] ? VV("snowballFortsHud:toastCrateFor", {
                team: VV(PV[GV[1]])
              }) : VV("snowballFortsHud:toastCrateDrop"), detail: VV(GV[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: VV("snowballFortsHud:toastAlreadyHaveItem", {
                item: VV(HV[GV[1]])
              }), detail: VV("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: VV(NV[GV[0]], {
                item: VV(HV[GV[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: VV("snowballFortsHud:toastEnemyHasItem", {
                name: bV(GV[1]),
                item: VV(HV[GV[2]])
              }), detail: VV("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === GV[1] ? VV("snowballFortsHud:toastMistletoeThawedOne") : VV("snowballFortsHud:toastMistletoeThawedMany", {
                count: GV[1]
              }), detail: VV("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return GV[2] ? {
              title: VV("snowballFortsHud:toastPresentForYou"),
              detail: VV("snowballFortsHud:toastPresentGrab", {
                rows: GV[3]
              })
            } : {
              title: VV("snowballFortsHud:toastPresentFor", {
                team: VV(PV[GV[1]])
              }),
              detail: VV("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: VV("snowballFortsHud:toastGotPresent"), detail: VV("snowballFortsHud:toastPresentMoves", {
                rows: GV[1]
              })
            };
          case "almostThere":
            return {
              title: VV("snowballFortsHud:toastAlmostThere"), detail: VV("snowballFortsHud:toastPushInto", {
                team: VV(PV[GV[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [FV, kV] = zV[GV[0]];
            return {
              title: VV(FV, {
                name: bV(GV[1])
              }),
              detail: VV(kV)
            }
          }
          default: {
            const [FV, kV] = sV[GV[0]];
            return {
              title: VV(FV),
              detail: kV ? VV(kV) : ""
            }
          }
        }
      }(kV, lV), XV = (0, hV.jsxs)("div", {
        className: LV()(FV, `Tone-${fV}`, {
          Leaving: "leaving" === iV,
          HasIcon: !!KV
        }),
        children: [(0, hV.jsx)(IG, {
          icon: KV,
          className: `${FV}Badge`
        }), (0, hV.jsxs)("div", {
          className: `${FV}Text`,
          children: [(0, hV.jsx)("div", {
            className: `${FV}Title`,
            children: IV
          }), dV && (0, hV.jsx)("div", {
            className: `${FV}Detail`,
            children: dV
          })]
        })]
      }, GV.key);
      return "FortsPlate" === FV ? (0, hV.jsx)("div", {
        className: LV()("FortsPlateWrap", {
          Leaving: "leaving" === iV
        }),
        children: XV
      }, GV.key) : XV
    }
    var JG = FV(65374),
      EG = FV(65628);
    const uG = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class rG {
      constructor(VV, GV, FV) {
        this.api = VV, this.localPlayerId = GV, this.store = FV, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = ZG(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = VV => {
          this.bar = VV ? {
            root: VV,
            fill: VV.querySelector(".FortsThawBarFill"),
            seconds: VV.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = VV => {
          this.root = VV, this.shownSelfFrozen = !1
        }, this.bindArrow = VV => {
          this.arrow = VV, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.vY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = ZG()
        }, window.addEventListener("resize", this.vY)
      }
      bindMarker(VV) {
        let GV = this.refs.get(VV);
        return GV || (GV = GV => {
          this.shownFlags.delete(VV), this.shownEdgeDeg.delete(VV), GV ? this.markers.set(VV, {
            marker: GV,
            meter: GV.querySelector(".FortsThawMeterFill"),
            seconds: GV.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(VV)
        }, this.refs.set(VV, GV)), GV
      }
      bindRing(VV) {
        let GV = this.ringRefs.get(VV);
        return GV || (GV = GV => {
          GV ? this.rings.set(VV, {
            group: GV,
            paths: [...GV.querySelectorAll("path")]
          }) : this.rings.delete(VV)
        }, this.ringRefs.set(VV, GV)), GV
      }
      setTopBarBottom(VV) {
        this.topBarBottom = VV
      }
      refreshRootFont() {
        this.rootFontPx = ZG()
      }
      frame(VV) {
        const GV = (50 - VV.screenBandPct.y) / 100 * this.viewport.height,
          FV = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + GV
          },
          kV = this.api.checkValid(this.localPlayerId) ? this.api.Yq(this.localPlayerId) : null,
          iV = performance.now(),
          fV = this.store.self.frozenEndsAt > iV;
        this.root && fV !== this.shownSelfFrozen && (this.shownSelfFrozen = fV, this.root.classList.toggle("SelfFrozen", fV)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((VV => {
          let [GV] = VV;
          return "frozenFriend" === GV
        })).length));
        let KV = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const yV = (this.touch ? 3 : 2.5) * this.rootFontPx,
          IV = this.store.markers.map(((VV, GV) => GV)).sort(((VV, GV) => {
            var FV, kV;
            return (null !== (FV = uG[this.store.markers[VV][0]]) && void 0 !== FV ? FV : 9) - (null !== (kV = uG[this.store.markers[GV][0]]) && void 0 !== kV ? kV : 9)
          }));
        for (const dV of IV) {
          const [GV, IV, XV, MV, LV, jV] = this.store.markers[dV], RV = this.markers.get(dV);
          if (!RV) continue;
          this.target[0] = IV, this.target[1] = XV + 3.3, this.target[2] = MV;
          const eV = VV.projectWorldPosToViewport(this.target),
            gV = null !== eV && void 0 !== eV ? eV : VV.projectWorldPosToScreenPos(this.target),
            YV = (0, EG.c)({
              x: gV.x,
              y: gV.y,
              text: eV
            }, FV, this.viewport),
            wV = !eV || YV.x !== gV.x || YV.y !== gV.y;
          if (wV && this.touch && YV.y > 55 && (YV.x = Math.min(YV.x, 78)), wV) {
            this.spreadOnEdge(YV);
            const VV = Math.round(180 * Math.atan2((YV.y - 50) / 100 * this.viewport.height, (YV.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(dV) !== VV && (this.shownEdgeDeg.set(dV, VV), RV.marker.style.setProperty("--edgeDeg", 5 * VV + "deg"))
          }
          wV || this.spreadOnScreen(YV);
          const oV = !wV && Math.hypot((YV.x - 50) / 100 * this.viewport.width, (YV.y - 50) / 100 * this.viewport.height) < yV;
          if (this.showFlags(dV, RV.marker, wV, oV), (0, JG.e)(RV.marker, Math.round(100 * YV.x) / 100, Math.round(100 * YV.y) / 100), "frozenFriend" === GV) {
            const GV = kV && !fV ? Math.hypot(kV[0] - IV, kV[2] - MV) : 1 / 0,
              FV = this.runThaw(dV, RV, GV <= lV, LV, jV, iV);
            GV <= lV && (KV = Math.max(KV, FV)), this.drawRing(dV, VV, IV, XV, MV, GV)
          }
        }
        this.showBar(KV), this.turnArrow(VV.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.vY), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(VV, GV, FV, kV, iV, lV) {
        let KV = this.thaw.get(VV);
        KV || (KV = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(VV, KV)), FV && !KV.inRange && (KV.enteredAt = lV);
        let yV = 0;
        var IV;
        (iV && (yV = kV + (lV - this.store.markersAt) / fV * 100), FV && (yV = Math.max(yV, (lV - KV.enteredAt) / fV * 100)), yV = FV || iV ? Math.min(100, Math.max(yV, KV.shownPct)) : 0, FV !== KV.inRange && (KV.inRange = FV, GV.marker.classList.toggle("InRange", FV)), Math.round(yV) !== Math.round(KV.shownPct)) && (null === (IV = GV.meter) || void 0 === IV || IV.style.setProperty("stroke-dashoffset", String(100 - Math.round(yV))));
        KV.shownPct = yV;
        const dV = WG(yV);
        return GV.seconds && dV !== KV.seconds && (KV.seconds = dV, GV.seconds.textContent = dV), yV
      }
      showFlags(VV, GV, FV, kV) {
        const iV = (FV ? 1 : 0) | (kV ? 2 : 0);
        this.shownFlags.get(VV) === iV && this.shownMarkerEls.get(VV) === GV || (this.shownFlags.set(VV, iV), this.shownMarkerEls.set(VV, GV), GV.classList.toggle("AtEdge", FV), GV.classList.toggle("NearCentre", kV))
      }
      spreadOnScreen(VV) {
        const {
          width: GV,
          height: FV
        } = this.viewport;
        for (let kV = 0; kV < 4; kV++) {
          const kV = this.screenPlaced.find((kV => Math.hypot((kV.x - VV.x) / 100 * GV, (kV.y - VV.y) / 100 * FV) < 52));
          if (!kV) break;
          const iV = VV.x >= kV.x ? 1 : -1;
          VV.x = Math.max(2, Math.min(98, kV.x + iV * (60 / GV) * 100))
        }
        this.screenPlaced.push({
          x: VV.x,
          y: VV.y
        })
      }
      spreadOnEdge(VV) {
        const {
          width: GV,
          height: FV
        } = this.viewport, kV = Math.abs(VV.x - 50) / 100 >= Math.abs(VV.y - 50) / 100 - .001 && (VV.x < 10 || VV.x > 90);
        for (let iV = 0; iV < 6; iV++) {
          if (!this.edgePlaced.some((kV => Math.hypot((kV.x - VV.x) / 100 * GV, (kV.y - VV.y) / 100 * FV) < 48))) break;
          kV ? VV.y = Math.min(90, VV.y + 48 / FV * 100) : VV.x = Math.min(90, VV.x + 48 / GV * 100)
        }
        this.edgePlaced.push({
          x: VV.x,
          y: VV.y
        })
      }
      showBar(VV) {
        var GV;
        if (!this.bar) return;
        const FV = Math.round(VV);
        if (FV === this.barShownPct) return;
        const kV = FV >= 0;
        if (kV !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", kV), this.barShownPct = FV, FV < 0) return;
        null === (GV = this.bar.fill) || void 0 === GV || GV.style.setProperty("transform", `scaleX(${FV/100})`);
        const iV = WG(VV);
        this.bar.seconds && iV !== this.barSeconds && (this.barSeconds = iV, this.bar.seconds.textContent = iV)
      }
      keepThawFor(VV) {
        VV !== this.shownCount && (this.shownCount = VV, this.thaw.clear())
      }
      drawRing(VV, GV, FV, kV, iV, fV) {
        var KV;
        const yV = this.rings.get(VV);
        if (!yV) return;
        const IV = fV <= lV;
        yV.group.classList.contains("InRange") !== IV && yV.group.classList.toggle("InRange", IV);
        let dV = "";
        if (fV <= 24) {
          let VV = !1;
          for (let fV = 0; fV <= 40; fV++) {
            const KV = fV / 40 * Math.PI * 2;
            this.target[0] = FV + Math.cos(KV) * lV, this.target[1] = kV + .06, this.target[2] = iV + Math.sin(KV) * lV;
            const yV = GV.projectWorldPosToViewport(this.target);
            yV ? (dV += `${VV?"L":"M"}${yV.x.toFixed(2)} ${yV.y.toFixed(2)}`, VV = !0) : VV = !1
          }
        }
        if ((null === (KV = yV.paths[0]) || void 0 === KV ? void 0 : KV.getAttribute("d")) !== dV)
          for (const lV of yV.paths) lV.setAttribute("d", dV)
      }
      turnArrow(VV) {
        const [GV, FV, kV] = this.store.frozenBy;
        if (!this.arrow || !GV || !this.api.checkValid(this.localPlayerId)) return;
        const iV = this.api.Yq(this.localPlayerId),
          lV = Math.round(180 * (Math.atan2(FV - iV[0], kV - iV[2]) - VV) / Math.PI);
        lV !== this.shownArrowDeg && (this.shownArrowDeg = lV, this.arrow.style.transform = `rotate(${lV}deg)`)
      }
    }
    const ZG = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      WG = VV => `${Math.max(0,(100-VV)/100*1.5).toFixed(1)}s`;
    FV(948).h.clientTicksPerSecond;
    var vG = FV(39198);
    const SG = "FortsHudActive";
    class PG {
      constructor(VV, GV, FV) {
        this.api = VV, this.localPlayerId = GV, this.store = FV, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = VV => {
          this.element = VV, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = VV => {
          let {
            duration: GV
          } = VV;
          if (!(GV >= 300) || !this.holdsLauncher()) return;
          const FV = performance.now();
          this.firedAt = FV, this.readyAt = FV + GV, this.fireMs = GV
        }, this.onTouchEnd = VV => {
          const GV = VV.changedTouches[0];
          GV && VV.target instanceof HTMLCanvasElement && (this.tap = {
            x: GV.clientX,
            y: GV.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(SG), this.barToken = oV.i.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const VV = this.element;
        if (!VV) return;
        const GV = performance.now(),
          FV = this.store.self.frozenEndsAt > GV,
          kV = Math.max(0, this.readyAt - GV),
          iV = Math.round(48 * (1 - Math.min(1, kV / this.fireMs))) / 48;
        iV !== this.shownFill && (this.shownFill = iV, VV.style.setProperty("--fortsReload", String(iV)));
        const lV = 0 === kV;
        lV !== this.shownReady && (lV && !1 === this.shownReady && !FV && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = lV, VV.classList.toggle("Ready", lV)), FV !== this.shownFrozen && (this.shownFrozen = FV, VV.classList.toggle("Frozen", FV));
        const fV = (0, vG.c)();
        fV !== this.shownTapAim && (this.shownTapAim = fV, VV.classList.toggle("TapAim", fV)), lV || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const KV = fV && this.tapPlaced && GV < this.tapShownUntil;
        KV !== this.shownTapVisible && (this.shownTapVisible = KV, VV.classList.toggle("TapShown", KV))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const VV = performance.now();
        if (!(this.store.self.frozenEndsAt > VV) && this.holdsLauncher()) {
          if ((0, vG.c)()) {
            if (VV - this.tap.at > 150) return;
            this.placeAtTap()
          }
          VV >= this.readyAt - 50 || VV - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const VV of this.timers.values()) window.clearTimeout(VV);
        oV.i.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(SG), this.element = null
      }
      holdsLauncher() {
        var VV;
        return "Snowball Launcher" === (null === (VV = this.api.uE(this.localPlayerId)) || void 0 === VV ? void 0 : VV.name)
      }
      placeAtTap() {
        const VV = this.element;
        VV && (this.tapPlaced = !0, VV.style.setProperty("--fortsTapX", `${this.tap.x}px`), VV.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(VV, GV) {
        const FV = this.element;
        FV && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + GV), FV.classList.remove(VV), FV.offsetWidth, FV.classList.add(VV), window.clearTimeout(this.timers.get(VV)), this.timers.set(VV, window.setTimeout((() => {
          FV.classList.remove(VV)
        }), GV)))
      }
    }
    class HG {
      constructor(VV) {
        this.api = VV, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(VV, GV) {
        const FV = document.createElement("div");
        FV.className = "FortsSplat Froze", FV.hidden = !0;
        for (let iV = 0; iV < 8; iV++) {
          const VV = document.createElement("i");
          VV.style.rotate = 45 * iV + "deg", FV.append(VV)
        }
        const kV = document.createElement("b");
        kV.textContent = "FROZEN!", FV.append(kV), this.root.append(FV), this.splats.push({
          element: FV,
          victimId: VV,
          feet: GV,
          until: performance.now() + 800
        })
      }
      frame(VV) {
        if (0 === this.splats.length) return;
        const GV = performance.now();
        this.splats = this.splats.filter((FV => {
          var kV;
          if (GV >= FV.until) return FV.element.remove(), !1;
          const iV = null !== (kV = this.api.getPositionView(FV.victimId)) && void 0 !== kV ? kV : FV.feet;
          this.target[0] = iV[0], this.target[1] = iV[1] + 1.1, this.target[2] = iV[2];
          const lV = VV.projectWorldPosToViewport(this.target);
          return (0, JG.f)(FV.element, !lV), lV && (0, JG.e)(FV.element, lV.x, lV.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const nG = {
      ...XV.f,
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
    const xG = function(VV, GV, FV, kV) {
      let {
        localPlayerId: iV
      } = kV;
      const lV = new SV;
      let fV = null,
        KV = null,
        XV = null,
        MV = null,
        LV = null;
      return {
        onCreate: VV => {
          fV = new PG(VV, iV, lV), KV = new rG(VV, iV, lV), XV = new HG(VV), MV = new dV.c(VV, nG), LV = (0, IV.Q)((0, yV.createElement)(cG, {
            store: lV,
            reticle: fV,
            markers: KV
          }))
        },
        onClose: () => {
          var VV, GV, FV, kV, iV;
          null === (VV = LV) || void 0 === VV || VV(), null === (GV = fV) || void 0 === GV || GV.dispose(), fV = null, null === (FV = KV) || void 0 === FV || FV.dispose(), KV = null, null === (kV = XV) || void 0 === kV || kV.dispose(), XV = null, null === (iV = MV) || void 0 === iV || iV.dispose(), MV = null, lV.dispose()
        },
        onAfterRender: (VV, GV) => {
          var FV, kV, iV, yV;
          null === (FV = fV) || void 0 === FV || FV.frame(), null === (kV = KV) || void 0 === kV || kV.frame(GV), null === (iV = XV) || void 0 === iV || iV.frame(GV), null === (yV = MV) || void 0 === yV || yV.onAfterRender(GV.cameraPosition, function(VV) {
            const GV = VV.round.wire;
            return "round" !== GV[0] ? 0 : "blizzard" === GV[5] || "suddenDeath" === GV[5] ? 1 : .25
          }(lV))
        },
        onPlayerClick: VV => {
          var GV;
          VV === iV && (null === (GV = fV) || void 0 === GV || GV.clicked())
        },
        onReceivedMessageFromServer: (VV, GV) => {
          switch (VV) {
            case "fortsRound":
              lV.receiveRound(GV);
              break;
            case "fortsSelf":
              lV.receiveSelf(GV);
              break;
            case "fortsToast":
              lV.receiveToast(GV);
              break;
            case "fortsIntro":
              lV.receiveIntro(GV);
              break;
            case "fortsHit": {
              var FV, kV;
              const [VV, iV, lV, KV] = GV;
              null === (FV = fV) || void 0 === FV || FV.hit(), null === (kV = XV) || void 0 === kV || kV.add(VV, [iV, lV, KV]);
              break
            }
            case "fortsFrozenBy":
              lV.receiveFrozenBy(GV);
              break;
            case "fortsMarkers":
              lV.receiveMarkers(GV);
              break;
            case "fortsBoard":
              lV.receiveBoard(GV);
              break;
            case "fortsItem":
              lV.receiveItem(GV);
              break;
            case "fortsRoundEnd":
              lV.receiveRoundEnd(GV)
          }
        }
      }
    }
  },
  65188: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => KV,
      j: () => iV
    });
    const kV = 1 / .6;

    function iV(VV, GV, FV) {
      return {
        at: VV,
        colours: [GV, FV],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const lV = {
      kind: "smokePuff"
    };

    function fV(VV) {
      const [
        [GV, FV, kV],
        [iV, lV, fV]
      ] = VV.colours, [KV, yV] = "number" === typeof VV.alpha ? [VV.alpha, VV.alpha] : VV.alpha, IV = {
        minColor: [GV, FV, kV, KV],
        maxColor: [iV, lV, fV, yV]
      }, dV = [{
        timeFraction: 0,
        ...IV
      }];
      return VV.hold && dV.push({
        timeFraction: VV.hold,
        ...IV
      }), dV.push({
        timeFraction: 1,
        minColor: [GV, FV, kV, 0],
        maxColor: [iV, lV, fV, 0]
      }), dV
    }
    class KV {
      constructor(VV, GV, FV) {
        this.style = VV, this.capacity = GV, this.half = FV, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(VV, GV, FV) {
        var kV;
        let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (FV === this.lastFrame) return !1;
        if (this.lastFrame = FV, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const lV = null !== (kV = this.particles) && void 0 !== kV ? kV : this.make(VV, GV, FV);
        return lV && (lV.moveTo(GV, this.half), lV.emit(iV)), !0
      }
      make(VV, GV, FV) {
        if (FV - this.failedFrame < this.retryFrames && FV >= this.failedFrame) return null;
        const iV = VV.createParticles(function(VV, GV) {
          var FV, iV;
          return {
            texture: null !== (FV = VV.texture) && void 0 !== FV ? FV : VV.soft ? lV : "square_particle",
            capacity: GV,
            minLifeTime: VV.life[0] / kV,
            maxLifeTime: VV.life[1] / kV,
            minEmitPower: VV.power[0] * kV,
            maxEmitPower: VV.power[1] * kV,
            minSize: VV.size[0],
            maxSize: VV.size[1],
            emitRate: 0,
            gravity: [0, VV.lift * kV * kV, 0],
            dir1: [-VV.spread, 1, -VV.spread],
            dir2: [VV.spread, 1, VV.spread],
            colorGradients: VV.ramp ? (iV = VV.ramp, iV.map((VV => {
              let {
                at: GV,
                colours: [
                  [FV, kV, iV],
                  [lV, fV, KV]
                ],
                alpha: yV
              } = VV;
              return {
                timeFraction: GV,
                minColor: [FV, kV, iV, yV],
                maxColor: [lV, fV, KV, yV]
              }
            }))) : fV(VV),
            blendMode: VV.blendMode,
            shrinkFrom: VV.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: GV,
          half: this.half
        });
        return iV.isLive() ? (this.retryFrames = 0, this.particles = iV, iV) : (iV.dispose(), this.failedFrame = FV, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65721: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(116);
    class iV {
      constructor(VV, GV) {
        this.api = VV, this.style = GV, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, kV.isMobile)() ? GV.touch : GV.desktop;
        const {
          half: FV,
          low: iV,
          high: lV
        } = GV.box;
        this.boxHalfExtents = [FV, (lV - iV) / 2, FV]
      }
      onAfterRender(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const FV = performance.now(),
          kV = 0 === this.lastMs ? 0 : Math.min(FV - this.lastMs, 250) / 1e3;
        this.lastMs = FV;
        const {
          half: iV,
          low: lV,
          high: fV
        } = this.style.box, KV = Math.hypot(VV[0] - this.last[0], VV[1] - this.last[1], VV[2] - this.last[2]) > iV;
        if (this.last[0] = VV[0], this.last[1] = VV[1], this.last[2] = VV[2], KV && this.dispose(), (KV || FV >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = FV + 250, this.roofed = this.hasRoof(VV)), !this.api.particlesEnabled()) return void this.dispose();
        const yV = this.tier.perS * GV;
        if (this.roofed || yV <= 0) return void(this.budget = 0);
        const IV = this.at;
        let dV;
        IV[0] = VV[0], IV[1] = VV[1] + (lV + fV) / 2, IV[2] = VV[2], this.system ? (this.budget = Math.min(this.budget + yV * kV, yV / 4), dV = Math.floor(this.budget), this.budget -= dV) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: IV,
          half: this.boxHalfExtents
        }), dV = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), dV > 0 && (this.system.moveTo(IV, this.boxHalfExtents), this.system.emit(dV))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var VV;
        null === (VV = this.system) || void 0 === VV || VV.dispose(), this.system = null
      }
      hasRoof(VV) {
        let [GV, FV, kV] = VV;
        const iV = Math.floor(GV),
          lV = Math.floor(kV);
        let fV = 0;
        for (let KV = Math.floor(FV) + 1; KV <= Math.floor(FV) + this.style.box.high; KV++)
          if (fV = this.api.isSolidToPlayerBlockId(this.api.getBlockId(iV, KV, lV)) ? fV + 1 : 0, fV >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65727: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV,
      f: () => yV
    });
    var kV = FV(3972),
      iV = FV(65188);

    function lV(VV, GV, FV, kV) {
      let [iV, lV, fV] = VV;
      return [{
        timeFraction: 0,
        minColor: [iV, lV, fV, 0]
      }, {
        timeFraction: FV,
        minColor: [iV, lV, fV, GV]
      }, {
        timeFraction: kV,
        minColor: [iV, lV, fV, GV]
      }, {
        timeFraction: 1,
        minColor: [iV, lV, fV, 0]
      }]
    }
    const fV = [8, 12],
      KV = .3,
      yV = {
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
          minLifeTime: fV[0] / iV.d,
          maxLifeTime: fV[1] / iV.d,
          minEmitPower: 1.1 * iV.d * .8,
          maxEmitPower: 1.1 * iV.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [KV, -1, KV],
          colorGradients: lV([245, 250, 255], .9, .12, .85),
          blendMode: kV.b.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      IV = [.9, 1.2],
      dV = [.04, .1],
      XV = {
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
          minLifeTime: IV[0] / iV.d,
          maxLifeTime: IV[1] / iV.d,
          minEmitPower: 14 * iV.d * .9,
          maxEmitPower: 14 * iV.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [dV[0], -1, dV[0]],
          dir2: [dV[1], -1, dV[1]],
          colorGradients: lV([190, 210, 235], .6, .08, .9),
          blendMode: kV.b.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  65374: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      f: () => lV
    });
    const kV = new WeakMap;

    function iV(VV) {
      let GV = kV.get(VV);
      return GV || (GV = {
        hidden: VV.hidden,
        x: NaN,
        y: NaN
      }, kV.set(VV, GV)), GV
    }

    function lV(VV, GV) {
      const FV = iV(VV);
      FV.hidden !== GV && (FV.hidden = GV, VV.hidden = GV)
    }

    function fV(VV, GV, FV) {
      const kV = iV(VV);
      kV.x === GV && kV.y === FV || (kV.x = GV, kV.y = FV, VV.style.translate = `${GV}vw ${FV}vh`)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);