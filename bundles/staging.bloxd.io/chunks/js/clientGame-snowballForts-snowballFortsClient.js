export const id = 34;
export const ids = [34];
export const modules = {
  40011: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(59);

    function aK(KK, wK) {
      (0, pK.useLayoutEffect)((() => {
        if (!wK) return;
        const iK = document.documentElement.classList;
        return iK.add(KK), () => {
          iK.remove(KK)
        }
      }), [KK, wK])
    }
  },
  66449: (KK, wK, iK) => {
    function pK(KK, wK, iK) {
      var pK;
      const {
        width: aK,
        height: AK
      } = iK, XK = null !== (pK = KK.text) && void 0 !== pK ? pK : KK, VK = (XK.x / 100 - .5) * aK, rK = (XK.y / 100 - .5) * AK, QK = aK / 2 - wK.x;
      if (null !== KK.text && Math.abs(VK) <= QK && rK >= wK.top - AK / 2 && rK <= AK / 2 - wK.bottom) return {
        x: XK.x,
        y: XK.y
      };
      const WK = Math.min(0 === VK ? 1 / 0 : QK / Math.abs(VK), rK > 0 ? (AK / 2 - wK.bottom) / rK : rK < 0 ? (wK.top - AK / 2) / rK : 1 / 0);
      return !Number.isFinite(WK) || WK < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + VK * WK / aK * 100,
        y: 50 + rK * WK / AK * 100
      }
    }
    iK.d(wK, {
      d: () => pK
    })
  },
  66802: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => Gw
    });
    let pK = function(KK) {
      return KK[KK.Info = 0] = "Info", KK[KK.Own = 1] = "Own", KK[KK.Present = 2] = "Present", KK[KK.Urgent = 3] = "Urgent", KK
    }({});
    const aK = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      AK = 2.5,
      XK = 1500,
      VK = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var rK = iK(59),
      QK = iK(5036),
      WK = iK(66537),
      UK = iK(66543),
      vK = iK(1340),
      sK = iK.n(vK),
      jK = iK(42830),
      tK = iK(1496),
      RK = iK(7335),
      cK = iK(1966),
      PK = iK(40011),
      uK = iK(42840),
      YK = iK(29),
      qK = iK(36),
      gK = iK(66111);
    const IK = 180,
      LK = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function HK(KK, wK, iK) {
      const [, , ...pK] = KK;
      return [wK, iK, ...pK]
    }

    function hK(KK, wK, iK) {
      const pK = JSON.stringify(wK.wire[1]),
        aK = KK.waiting.filter((KK => JSON.stringify(KK.wire[1]) !== pK)),
        AK = wK.wire[5],
        XK = aK.findIndex((KK => KK.wire[5] < AK)),
        VK = -1 === XK ? [...aK, wK] : [...aK.slice(0, XK), wK, ...aK.slice(XK)];
      if (VK.length > 4) {
        const KK = VK[VK.length - 1].wire[5];
        VK.splice(VK.findIndex((wK => wK.wire[5] === KK)), 1)
      }
      const {
        plate: rK
      } = KK, QK = null !== rK && rK.until > iK ? {
        ...rK,
        until: Math.max(iK, Math.min(rK.until, KK.plateShownAt + 1800))
      } : rK;
      return {
        ...KK,
        plate: QK,
        waiting: VK
      }
    }

    function NK(KK, wK) {
      let iK = KK;
      if (iK.big && wK >= iK.big.until + IK && (iK = {
          ...iK,
          big: null
        }), iK.plate && wK < iK.plate.until + IK) return iK;
      const pK = iK.waiting.filter((KK => wK - KK.at < 8e3));
      if (0 === pK.length) return null === iK.plate && 0 === iK.waiting.length ? iK : {
        ...iK,
        plate: null,
        waiting: []
      };
      const [aK, ...AK] = pK, XK = AK.length > 0 ? Math.min(aK.wire[3], 1800) : aK.wire[3];
      return {
        ...iK,
        plate: {
          ...aK,
          until: wK + XK
        },
        plateShownAt: wK,
        waiting: AK
      }
    }
    const bK = "fortsRoundChanged",
      CK = "fortsSelfChanged",
      DK = "fortsToastChanged",
      JK = "fortsMarkersChanged",
      MK = "fortsRoundEndChanged",
      OK = "fortsFrozenByChanged",
      dK = "fortsItemChanged",
      fK = "fortsBoardChanged",
      eK = "fortsIntroChanged",
      oK = ["", !1, 0, 0, [], null],
      FK = "snowballFortsHintsSeen";

    function ZK() {
      var KK;
      return null !== (KK = qK.f.getItem(FK)) && void 0 !== KK ? KK : []
    }

    function xK(KK) {
      var wK;
      const iK = KK[1][0];
      return null !== (wK = aK.find((KK => KK === iK))) && void 0 !== wK ? wK : null
    }
    class yK {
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
        }, this.toasts = LK, this.intro = {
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
          wire: oK,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(KK) {
        const wK = "round" === KK[0] && "starting" !== KK[5] ? (0, gK.e)(KK[4], this.round.endsAt) : 0;
        this.round = {
          wire: KK,
          endsAt: wK,
          move: this.lineMove(KK)
        }, "round" === KK[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === KK[0] && this.receiveBoard(oK), YK.m.OU(bK, this.round, !0)
      }
      lineMove(KK) {
        const wK = this.round.wire;
        if ("round" !== KK[0] || "starting" === KK[5]) return null;
        if ("round" !== wK[0] || "starting" === wK[5] || wK[2] === KK[2]) return this.round.move;
        const iK = KK[2] - wK[2],
          pK = iK > 0 ? "Ice" : "Snow",
          aK = Math.abs(iK),
          AK = performance.now(),
          XK = this.round.move,
          VK = (null === XK || void 0 === XK ? void 0 : XK.gainer) === pK && AK - this.moveAt < 100;
        return this.moveAt = AK, {
          gainer: pK,
          rows: VK ? XK.rows + aK : aK,
          key: ++this.moveKey
        }
      }
      receiveSelf(KK) {
        let [, , wK, iK, pK] = KK;
        const aK = performance.now(),
          AK = this.self.frozenEndsAt > aK;
        this.self = {
          frozenEndsAt: wK > 0 ? aK + wK : 0,
          frozenMs: wK > 0 ? AK ? this.self.frozenMs : wK : 1,
          thawing: iK,
          protectedEndsAt: pK > 0 ? aK + pK : 0
        }, YK.m.OU(CK, this.self, !0)
      }
      receiveToast(KK) {
        const wK = this.unseenOnly(KK);
        wK && this.setToasts(function(KK, wK, iK, aK) {
          const AK = {
            wire: wK,
            key: iK,
            at: aK,
            until: aK + wK[3]
          };
          if ("big" === wK[0]) {
            if (wK[5] === pK.Urgent || aK - KK.lastBigAt >= 15e3) {
              const {
                big: wK
              } = KK;
              return NK({
                ...null !== wK && wK.until - aK > wK.wire[3] / 2 && wK.wire[5] !== pK.Urgent ? hK(KK, {
                  ...wK,
                  at: aK,
                  wire: HK(wK.wire, "plate", wK.wire[1])
                }, aK) : KK,
                big: AK,
                lastBigAt: aK
              }, aK)
            }
            return NK(hK(KK, {
              ...AK,
              wire: HK(wK, "plate", wK[1])
            }, aK), aK)
          }
          return NK(hK(KK, AK, aK), aK)
        }(this.toasts, wK, ++this.toastKey, performance.now()))
      }
      receiveIntro(KK) {
        let [wK, iK, pK, aK] = KK;
        this.intro = {
          map: wK,
          isNew: iK,
          modifier: pK,
          key: this.intro.key + 1,
          until: performance.now() + aK
        }, YK.m.OU(eK, this.intro, !0)
      }
      receiveMarkers(KK) {
        this.markers = KK, this.markersAt = performance.now(), YK.m.OU(JK, this.markers, !0)
      }
      receiveRoundEnd(KK) {
        const wK = "roundEnd" === KK[0] ? performance.now() + KK[6] : 0;
        this.roundEnd = {
          wire: KK,
          key: this.roundEnd.key + 1,
          closesAt: wK
        }, YK.m.OU(MK, this.roundEnd, !0)
      }
      receiveItem(KK) {
        let [wK, iK, pK, aK] = KK;
        this.item = {
          item: wK,
          charges: iK,
          endsAt: performance.now() + pK,
          ms: Math.max(1, aK)
        }, YK.m.OU(dK, this.item, !0)
      }
      receiveBoard(KK) {
        this.board = {
          wire: KK,
          startsAt: (0, gK.e)(KK[2], this.board.startsAt)
        }, YK.m.OU(fK, this.board, !0)
      }
      receiveFrozenBy(KK) {
        this.frozenBy = KK, YK.m.OU(OK, this.frozenBy, !0)
      }
      unseenOnly(KK) {
        const wK = xK(KK);
        return wK && ZK().includes(wK) ? "warmGot" === wK ? HK(KK, KK[0], ["warmReady"]) : null : KK
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(KK) {
        var wK;
        window.clearTimeout(this.toastTimer);
        const {
          plate: iK
        } = KK;
        iK && iK.key !== (null === (wK = this.toasts.plate) || void 0 === wK ? void 0 : wK.key) && function(KK) {
          const wK = xK(KK),
            iK = ZK();
          wK && !iK.includes(wK) && qK.f.setItem(FK, [...iK, wK])
        }(iK.wire), KK !== this.toasts && (this.toasts = KK, YK.m.OU(DK, this.toasts, !0));
        const pK = function(KK) {
          const wK = [KK.big, KK.plate].filter((KK => null !== KK)).map((KK => KK.until + IK));
          return wK.length > 0 ? Math.min(...wK) : null
        }(KK);
        null !== pK && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(NK(this.toasts, performance.now()))
        }), Math.max(0, pK - performance.now())))
      }
    }
    const zK = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      SK = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      mK = {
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
      TK = {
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
      GK = {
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
      EK = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      kK = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function lK(KK) {
      return KK.length > 12 ? `${KK.slice(0,12)}\u2026` : KK
    }
    var nK = iK(1368);

    function BK(KK) {
      let {
        className: wK
      } = KK;
      return (0, nK.jsx)("svg", {
        className: wK,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, nK.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((KK => (0, nK.jsxs)("g", {
            transform: `rotate(${KK})`,
            children: [(0, nK.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, nK.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, nK.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, KK)))
        })
      })
    }

    function Kw(KK) {
      let {
        className: wK
      } = KK;
      return (0, nK.jsxs)("svg", {
        className: wK,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, nK.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, nK.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, nK.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, nK.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, nK.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, nK.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, nK.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function ww(KK) {
      let {
        className: wK
      } = KK;
      return (0, nK.jsxs)("svg", {
        className: wK,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, nK.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, nK.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, nK.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, nK.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function iw(KK) {
      let {
        className: wK
      } = KK;
      return (0, nK.jsx)("svg", {
        className: wK,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, nK.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const pw = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      aw = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      Aw = (0, rK.memo)((function(KK) {
        let {
          store: wK
        } = KK;
        const {
          t: iK
        } = (0, tK.C)(), pK = (0, cK.i)(MK, wK.roundEnd), aK = Math.max(0, Math.ceil((0, uK.h)(pK.closesAt))), {
          wire: AK
        } = pK, XK = "roundEnd" === AK[0];
        if ((0, PK.c)("FortsStateRoundOver", XK), !XK) return null;
        const [, VK, rK, QK, WK, UK, , vK, jK, RK] = AK, YK = function(KK, wK) {
          let [, , iK, pK, aK, , , , , , AK] = wK;
          if (!iK) return "suddenDeathTime" === AK ? KK("snowballFortsHud:decidedLevel") : "";
          const XK = KK(zK[iK]),
            VK = KK(zK["Ice" === iK ? "Snow" : "Ice"]),
            rK = "Ice" === iK ? pK : aK - pK;
          switch (AK) {
            case "fort":
              return KK("snowballFortsHud:decidedFort", {
                team: XK,
                loser: VK
              });
            case "ground":
              return KK("snowballFortsHud:decidedGround", {
                team: XK,
                won: rK,
                lost: aK - rK
              });
            case "suddenDeath":
              return KK("snowballFortsHud:decidedSuddenDeath", {
                team: XK
              });
            case "suddenDeathTime":
              return KK("snowballFortsHud:decidedSuddenDeathTime", {
                team: XK
              });
            case "teamLeft":
              return KK("snowballFortsHud:decidedTeamLeft", {
                team: XK,
                loser: VK
              });
            default:
              return KK("snowballFortsHud:teamWins", {
                team: XK
              })
          }
        }(iK, AK);
        return (0, nK.jsxs)("div", {
          className: sK()("FortsRoundEnd", `Result-${VK}`, rK && `Winner-${rK}`),
          children: [(0, nK.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, nK.jsx)("div", {
              className: "FortsRibbon",
              children: (0, nK.jsx)("span", {
                children: iK(pw[VK])
              })
            })
          }), YK && (0, nK.jsx)("div", {
            className: "FortsRoundEndSub",
            children: YK
          }), (0, nK.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, nK.jsx)(BK, {
              className: "FortsRoundEndCrest Ice"
            }), (0, nK.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, nK.jsx)("i", {
                style: {
                  width: QK / WK * 100 + "%"
                }
              }), (0, nK.jsx)("b", {
                style: {
                  left: QK / WK * 100 + "%"
                }
              })]
            }), (0, nK.jsx)(Kw, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, nK.jsx)("div", {
            className: "FortsRoundEndYou",
            children: iK("snowballFortsHud:youStats", {
              freezes: jK,
              thaws: RK
            })
          }), UK.length > 0 && (0, nK.jsx)("div", {
            className: "FortsAwards",
            children: UK.map((KK => {
              let [wK, pK, aK, AK] = KK;
              return (0, nK.jsxs)("div", {
                className: sK()("FortsAward", `Team-${AK}`),
                children: [(0, nK.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: iK(aw[wK].title)
                }), (0, nK.jsx)("div", {
                  className: sK()("FortsAwardName", {
                    Long: pK.length > 14
                  }),
                  children: pK
                }), (0, nK.jsx)("div", {
                  className: "FortsAwardValue",
                  children: iK(aw[wK].count, {
                    count: aK
                  })
                })]
              }, wK)
            }))
          }), (0, nK.jsxs)("div", {
            className: "FortsNextRound",
            children: [iK("snowballFortsHud:toLobby", {
              seconds: aK
            }), vK && (0, nK.jsx)("b", {
              children: iK("snowballFortsHud:nextMap", {
                map: vK
              })
            })]
          })]
        }, pK.key)
      }));
    var Xw = iK(26),
      Vw = iK(1904);
    const rw = {
      gift: {
        Icon: ww,
        fill: "Gold"
      },
      crate: {
        Icon: function(KK) {
          let {
            className: wK
          } = KK;
          return (0, nK.jsxs)("svg", {
            className: wK,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, nK.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, nK.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, nK.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, nK.jsx)("rect", {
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
        Icon: function(KK) {
          let {
            className: wK
          } = KK;
          return (0, nK.jsxs)("svg", {
            className: wK,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, nK.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, nK.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, nK.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, nK.jsx)("path", {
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
        Icon: function(KK) {
          let {
            className: wK
          } = KK;
          return (0, nK.jsxs)("svg", {
            className: wK,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, nK.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, nK.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, nK.jsx)("path", {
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
        Icon: function(KK) {
          let {
            className: wK
          } = KK;
          return (0, nK.jsxs)("svg", {
            className: wK,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, nK.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, nK.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, nK.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, nK.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, nK.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, nK.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, nK.jsx)("circle", {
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
        Icon: function(KK) {
          let {
            className: wK
          } = KK;
          return (0, nK.jsxs)("svg", {
            className: wK,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, nK.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, nK.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, nK.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, nK.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, nK.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, nK.jsx)("circle", {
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
        Icon: function(KK) {
          let {
            className: wK
          } = KK;
          return (0, nK.jsxs)("svg", {
            className: wK,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, nK.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, nK.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: BK,
        fill: "Ice"
      },
      snowman: {
        Icon: Kw,
        fill: "Ice"
      },
      star: {
        Icon: iw,
        fill: "Pine"
      },
      wall: {
        Icon: function(KK) {
          let {
            className: wK
          } = KK;
          return (0, nK.jsxs)("svg", {
            className: wK,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, nK.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, nK.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Qw(KK) {
      let {
        icon: wK,
        className: iK
      } = KK;
      if (!wK || !(wK in rw)) return null;
      const {
        Icon: pK,
        fill: aK
      } = rw[wK];
      return (0, nK.jsx)("div", {
        className: `FortsBadge Fill-${aK}${iK?` ${iK}`:""}`,
        children: (0, nK.jsx)(pK, {})
      })
    }
    const Ww = "snowballFortsIntroShown";

    function Uw(KK) {
      var wK;
      const iK = (0, cK.i)(eK, KK.intro),
        [pK, aK] = (0, rK.useState)(null);
      (0, rK.useEffect)((() => {
        var KK;
        const wK = performance.now();
        if (iK.until <= wK) return;
        const pK = null !== (KK = qK.f.getItem(Ww)) && void 0 !== KK ? KK : 0;
        qK.f.setItem(Ww, pK + 1);
        const AK = pK < 3;
        aK({
          view: iK,
          card: AK,
          until: AK ? wK + 11e3 : iK.until,
          closableAt: wK + 1e3
        })
      }), [iK]);
      return {
        shown: function(KK) {
          const [, wK] = (0, rK.useState)(0);
          return (0, rK.useEffect)((() => {
            const iK = KK - performance.now();
            if (iK <= 0) return;
            const pK = window.setTimeout((() => {
              wK((KK => KK + 1))
            }), iK);
            return () => {
              window.clearTimeout(pK)
            }
          }), [KK]), KK > performance.now()
        }(null !== (wK = null === pK || void 0 === pK ? void 0 : pK.until) && void 0 !== wK ? wK : 0) ? pK : null,
        close: (0, rK.useCallback)((() => {
          aK(null)
        }), [])
      }
    }

    function vw(KK) {
      let {
        view: wK
      } = KK;
      const {
        t: iK
      } = (0, tK.C)();
      return (0, nK.jsxs)(nK.Fragment, {
        children: [wK.map, wK.isNew && (0, nK.jsx)("span", {
          className: "FortsNewMap",
          children: iK("clientGameLobby:new")
        }), wK.modifier && `${wK.map?" \xb7 ":""}${iK(mK[wK.modifier].name)}`]
      })
    }

    function sw(KK) {
      var wK, iK;
      let {
        shown: pK,
        team: aK,
        close: AK
      } = KK;
      const {
        t: XK
      } = (0, tK.C)(), {
        isTouchScreen: VK
      } = (0, Xw.t)(["isTouchScreen"]), QK = (0, Vw.A)(), [WK, UK] = (0, rK.useState)(null), {
        top: vK
      } = (0, RK.ab)(WK), jK = null !== (wK = null === pK || void 0 === pK ? void 0 : pK.card) && void 0 !== wK && wK;
      (0, PK.c)("FortsStateIntro", jK);
      const cK = null !== (iK = null === pK || void 0 === pK ? void 0 : pK.closableAt) && void 0 !== iK ? iK : 0;
      if ((0, rK.useEffect)((() => {
          if (!jK) return;
          const KK = () => {
            performance.now() >= cK && AK()
          };
          return window.addEventListener("pointerdown", KK, !0), () => {
            window.removeEventListener("pointerdown", KK, !0)
          }
        }), [jK, cK, AK]), !jK || !pK) return null;
      const uK = Boolean(pK.view.map || pK.view.modifier);
      return (0, nK.jsxs)("div", {
        ref: UK,
        className: sK()("FortsIntro", `Team-${aK}`),
        style: null === vK ? void 0 : {
          top: `max(${vK}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [uK && (0, nK.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, nK.jsx)(vw, {
            view: pK.view
          })
        }), (0, nK.jsx)("div", {
          className: "FortsIntroLead",
          children: XK("snowballFortsHud:youreOn")
        }), (0, nK.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === aK ? (0, nK.jsx)(BK, {
            className: "FortsIntroCrest"
          }) : (0, nK.jsx)(Kw, {
            className: "FortsIntroCrest"
          }), XK(zK[aK])]
        }), (0, nK.jsx)("div", {
          className: "FortsIntroGoal",
          children: XK("snowballFortsHud:introGoal")
        }), (0, nK.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, nK.jsx)(tw, {
            icon: "snowflake",
            text: XK("snowballFortsHud:stepThrow")
          }), (0, nK.jsx)(tw, {
            icon: "wall",
            text: XK("snowballFortsHud:stepBuild")
          }), (0, nK.jsx)(tw, {
            icon: "snowman",
            text: XK("snowballFortsHud:stepThaw")
          })]
        }), !QK && (0, nK.jsx)("div", {
          className: "FortsIntroClose",
          children: XK(VK ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, pK.view.key)
    }

    function jw(KK) {
      let {
        shown: wK,
        team: iK
      } = KK;
      const {
        t: pK
      } = (0, tK.C)();
      if (!wK || wK.card) return null;
      const aK = Boolean(wK.view.map || wK.view.modifier);
      return (0, nK.jsxs)("div", {
        className: sK()("FortsTeamChip", `Team-${iK}`),
        children: ["Ice" === iK ? (0, nK.jsx)(BK, {
          className: "FortsTeamChipCrest"
        }) : (0, nK.jsx)(Kw, {
          className: "FortsTeamChipCrest"
        }), (0, nK.jsx)("b", {
          children: pK(zK[iK])
        }), aK && (0, nK.jsx)("span", {
          children: (0, nK.jsx)(vw, {
            view: wK.view
          })
        })]
      }, wK.view.key)
    }

    function tw(KK) {
      let {
        icon: wK,
        text: iK
      } = KK;
      return (0, nK.jsxs)("div", {
        className: "FortsStep",
        children: [(0, nK.jsx)(Qw, {
          icon: wK,
          className: "FortsStepBadge"
        }), (0, nK.jsx)("span", {
          children: iK
        })]
      })
    }
    var Rw = iK(66118),
      Pw = iK(66124);

    function uw(KK) {
      let {
        store: wK,
        roundOver: iK
      } = KK;
      const {
        t: pK
      } = (0, tK.C)(), {
        wire: aK,
        startsAt: AK
      } = (0, cK.i)(fK, wK.board), [XK, VK, , rK, , QK] = aK, WK = rK > 0;
      return !XK || iK && !WK ? null : (0, nK.jsx)(Rw.d, {
        status: (0, nK.jsx)(Pw.i, {
          waiting: WK,
          waitingFor: rK,
          startsAt: AK,
          lead: (0, nK.jsxs)(nK.Fragment, {
            children: [XK, VK && (0, nK.jsx)("span", {
              className: "FortsNewMap",
              children: pK("clientGameLobby:new")
            })]
          }),
          children: QK ? (0, nK.jsx)(qw, {
            prize: QK
          }) : void 0
        }),
        cards: null
      })
    }

    function Yw(KK) {
      let {
        store: wK
      } = KK;
      const {
        t: iK
      } = (0, tK.C)(), pK = (0, cK.i)(fK, wK.board).wire[4];
      return 0 === pK.length ? null : (0, nK.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, nK.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, nK.jsx)(iw, {
            className: "FortsStarBoardIcon"
          }), iK("snowballFortsHud:starBoard")]
        }), pK.map(((KK, wK) => {
          let [iK, pK] = KK;
          return (0, nK.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, nK.jsx)("b", {
              children: wK + 1
            }), (0, nK.jsx)("span", {
              children: iK
            }), (0, nK.jsxs)("em", {
              children: ["\u2b50 ", pK]
            })]
          }, iK)
        })), (0, nK.jsx)("div", {
          className: "FortsStarBoardHint",
          children: iK("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function qw(KK) {
      let {
        prize: [wK, iK]
      } = KK;
      const {
        t: pK
      } = (0, tK.C)();
      return wK >= iK ? (0, nK.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, nK.jsx)(ww, {
          className: "FortsPrizeIcon"
        }), pK("snowballFortsHud:prizeEarned")]
      }) : (0, nK.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, nK.jsx)(ww, {
          className: "FortsPrizeIcon"
        }), (0, nK.jsx)("span", {
          children: pK("snowballFortsHud:prizeGoal", {
            target: iK
          })
        }), (0, nK.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, nK.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, nK.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: wK / iK * 100 + "%"
              }
            })
          }), (0, nK.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [wK, "/", iK]
          })]
        })]
      })
    }
    const gw = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Iw(KK) {
      let {
        store: wK
      } = KK;
      const {
        t: iK
      } = (0, tK.C)(), pK = (0, cK.i)(dK, wK.item), aK = (0, uK.h)(pK.endsAt);
      if (!pK.item || aK <= 0) return null;
      const AK = VK[pK.item];
      return (0, nK.jsxs)("div", {
        className: sK()("FortsItemChip", `Item-${pK.item}`),
        children: [(0, nK.jsx)(Qw, {
          icon: pK.item,
          className: "FortsItemBadge"
        }), (0, nK.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, nK.jsxs)("div", {
            className: "FortsItemName",
            children: [iK(SK[pK.item]), AK > 0 && (0, nK.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: AK
              }, ((KK, wK) => (0, nK.jsx)("i", {
                className: sK()({
                  Spent: wK >= pK.charges
                })
              }, wK)))
            })]
          }), (0, nK.jsx)("div", {
            className: "FortsItemHint",
            children: iK(gw[pK.item])
          }), (0, nK.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, nK.jsx)("i", {
              style: {
                animationDuration: `${pK.ms}ms`,
                animationDelay: `${Math.round(1e3*aK-pK.ms)}ms`
              }
            })
          })]
        })]
      }, `${pK.item}${pK.endsAt}`)
    }
    const Lw = (0, rK.forwardRef)((function(KK, wK) {
        let {
          item: iK
        } = KK;
        const {
          t: pK
        } = (0, tK.C)(), {
          Icon: aK,
          fill: AK
        } = rw[iK && iK in rw ? iK : "crate"];
        return (0, nK.jsxs)("div", {
          ref: wK,
          className: "FortsMarker Kind-crate",
          children: [(0, nK.jsx)("div", {
            className: `FortsCrateBadge Fill-${AK}`,
            children: (0, nK.jsx)(aK, {
              className: "FortsMarkerIcon"
            })
          }), (0, nK.jsx)("span", {
            children: pK(iK && iK in SK ? SK[iK] : "snowballFortsHud:grab")
          })]
        })
      })),
      Hw = "--fortsTopBarBottom",
      hw = 2 * Math.PI * 15;

    function Nw(KK) {
      let {
        store: wK,
        reticle: iK,
        markers: pK
      } = KK;
      const aK = (0, cK.i)(bK, wK.round),
        AK = (0, cK.i)(CK, wK.self),
        XK = (0, cK.i)(DK, wK.toasts),
        VK = (0, cK.i)(JK, wK.markers),
        rK = (0, cK.i)(OK, wK.frozenBy),
        QK = "roundEnd" === (0, cK.i)(MK, wK.roundEnd).wire[0],
        WK = "round" === aK.wire[0] ? aK.wire[1] : null,
        UK = Uw(wK);
      return (0, nK.jsxs)(nK.Fragment, {
        children: [(0, nK.jsx)(Ow, {
          wire: VK,
          markers: pK
        }), (0, nK.jsx)(Mw, {
          self: AK,
          frozenByName: rK[0],
          markers: pK
        }), (0, nK.jsx)(Jw, {
          reticle: iK
        }), WK && (0, nK.jsx)(sw, {
          shown: UK.shown,
          team: WK,
          close: UK.close
        }), (0, nK.jsx)(Aw, {
          store: wK
        }), (0, nK.jsx)(dw, {
          toast: XK.big,
          className: "FortsBig"
        }), !QK && (0, nK.jsx)(bw, {
          round: aK,
          markers: pK,
          intro: UK.shown
        }), !WK && (0, nK.jsx)(uw, {
          store: wK,
          roundOver: QK
        }), !WK && !QK && (0, nK.jsx)(Yw, {
          store: wK
        }), (0, nK.jsxs)(jK.g, {
          children: [(0, nK.jsx)(Iw, {
            store: wK
          }), (0, nK.jsx)(dw, {
            toast: XK.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const bw = (0, rK.memo)((function(KK) {
      let {
        round: wK,
        markers: iK,
        intro: pK
      } = KK;
      const {
        t: aK
      } = (0, tK.C)(), [AK, XK] = (0, rK.useState)(null), {
        top: VK
      } = (0, RK.ab)(AK), QK = "round" === wK.wire[0] ? wK.wire[5] : null;
      if ((0, rK.useLayoutEffect)((() => {
          if (!AK) return;
          const KK = AK.querySelector(".FortsClock"),
            wK = () => {
              var wK, pK;
              const aK = (null !== KK && void 0 !== KK ? KK : AK).getBoundingClientRect().bottom;
              iK.setTopBarBottom(aK), iK.refreshRootFont();
              const XK = null !== (wK = null === (pK = AK.offsetParent) || void 0 === pK ? void 0 : pK.getBoundingClientRect().top) && void 0 !== wK ? wK : 0;
              document.documentElement.style.setProperty(Hw, `${Math.ceil(aK-XK)}px`)
            };
          wK();
          const pK = new ResizeObserver(wK);
          return pK.observe(AK), null === KK || void 0 === KK || KK.addEventListener("transitionend", wK), KK && pK.observe(KK), () => {
            pK.disconnect(), null === KK || void 0 === KK || KK.removeEventListener("transitionend", wK), iK.setTopBarBottom(0), document.documentElement.style.removeProperty(Hw)
          }
        }), [AK, VK, QK, iK]), "round" !== wK.wire[0]) return null;
      const [, WK, UK, vK, , jK] = wK.wire, cK = UK / vK * 100;
      return (0, nK.jsxs)("div", {
        ref: XK,
        className: sK()("FortsTopBar", `You-${WK}`, `Phase-${jK}`),
        style: null === VK ? void 0 : {
          top: VK
        },
        children: [(0, nK.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, nK.jsx)(BK, {
            className: "FortsCrestIcon"
          }), (0, nK.jsx)("span", {
            children: aK("snowballFortsHud:ice")
          }), "Ice" === WK && (0, nK.jsx)("em", {
            children: aK("snowballFortsHud:you")
          })]
        }), (0, nK.jsx)(Cw, {
          team: "Ice",
          rows: UK,
          leading: 2 * UK > vK,
          move: wK.move
        }), (0, nK.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, nK.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${cK}%`
            }
          }), (0, nK.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${cK}%`
            }
          }, UK)]
        }), (0, nK.jsx)(Cw, {
          team: "Snow",
          rows: vK - UK,
          leading: 2 * UK < vK,
          move: wK.move
        }), (0, nK.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, nK.jsx)(Kw, {
            className: "FortsCrestIcon"
          }), (0, nK.jsx)("span", {
            children: aK("snowballFortsHud:snow")
          }), "Snow" === WK && (0, nK.jsx)("em", {
            children: aK("snowballFortsHud:you")
          })]
        }), (0, nK.jsx)(Dw, {
          round: wK
        }), (0, nK.jsx)(jw, {
          shown: pK,
          team: WK
        })]
      })
    }));

    function Cw(KK) {
      var wK, iK;
      let {
        team: pK,
        rows: aK,
        leading: AK,
        move: XK
      } = KK;
      const VK = (null === XK || void 0 === XK ? void 0 : XK.gainer) === pK ? XK : null,
        [QK, WK] = (0, rK.useState)(null !== (wK = null === VK || void 0 === VK ? void 0 : VK.key) && void 0 !== wK ? wK : 0),
        UK = null !== VK && VK.key !== QK;
      return (0, nK.jsxs)("div", {
        className: sK()("FortsRowsHeld", pK, {
          Leading: AK
        }),
        children: [(0, nK.jsx)("b", {
          className: sK()({
            Gained: UK
          }),
          children: aK
        }, `rows${null!==(iK=null===VK||void 0===VK?void 0:VK.key)&&void 0!==iK?iK:0}`), UK && (0, nK.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            WK(VK.key)
          },
          children: ["+", VK.rows]
        }, `gain${VK.key}`)]
      })
    }

    function Dw(KK) {
      let {
        round: wK
      } = KK;
      const {
        t: iK
      } = (0, tK.C)(), pK = Math.max(0, Math.ceil((0, uK.h)(wK.endsAt)));
      if ("round" !== wK.wire[0]) return null;
      const aK = wK.wire[5],
        AK = "starting" === aK ? Math.ceil(wK.wire[4] / 1e3) : pK,
        XK = "starting" !== aK && pK <= 10;
      return (0, nK.jsxs)("div", {
        className: sK()("FortsClock", {
          Urgent: XK
        }),
        children: ["blizzard" === aK && (0, nK.jsx)("span", {
          className: "FortsClockTag",
          children: iK("snowballFortsHud:blizzard")
        }), "suddenDeath" === aK && (0, nK.jsx)("span", {
          className: "FortsClockTag",
          children: iK("snowballFortsHud:suddenDeath")
        }), (0, nK.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(AK / 60), ":", String(AK % 60).padStart(2, "0")]
        }, XK ? AK : "time")]
      })
    }
    const Jw = (0, rK.memo)((function(KK) {
      let {
        reticle: wK
      } = KK;
      return (0, nK.jsxs)("div", {
        className: "FortsReticle",
        ref: wK.bindElement,
        children: [(0, nK.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, nK.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, nK.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: hw
            }
          }), (0, nK.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, nK.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, nK.jsx)(BK, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function Mw(KK) {
      let {
        self: wK,
        frozenByName: iK,
        markers: pK
      } = KK;
      const {
        t: aK
      } = (0, tK.C)(), AK = (0, uK.h)(wK.frozenEndsAt), XK = 0 !== wK.frozenEndsAt && AK > 0, VK = (0, uK.h)(wK.protectedEndsAt) > 0 && 0 !== wK.protectedEndsAt;
      return (0, PK.c)("FortsStateFrozen", XK), XK ? (0, nK.jsxs)("div", {
        className: sK()("FortsFrozen", {
          Thawing: wK.thawing
        }),
        children: [(0, nK.jsx)("div", {
          className: "FortsFrost"
        }), (0, nK.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, nK.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, nK.jsx)(BK, {
              className: "FortsFrozenIcon"
            }), aK("snowballFortsHud:frozen")]
          }), iK && (0, nK.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, nK.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: pK.bindArrow,
              children: "\u25b2"
            }), aK("snowballFortsHud:frozenBy", {
              name: lK(iK)
            })]
          }), (0, nK.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, nK.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, nK.jsx)("i", {
                style: {
                  animationDuration: `${wK.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*AK-wK.frozenMs)}ms`
                }
              }, wK.frozenEndsAt)
            }), (0, nK.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(AK)
            })]
          }), (0, nK.jsx)("div", {
            className: "FortsFrozenHint",
            children: wK.thawing ? aK("snowballFortsHud:thawing") : aK("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : VK ? (0, nK.jsx)("div", {
        className: "FortsSafe",
        children: aK("snowballFortsHud:safe")
      }) : null
    }
    const Ow = (0, rK.memo)((function(KK) {
      let {
        wire: wK,
        markers: iK
      } = KK;
      const {
        t: pK
      } = (0, tK.C)();
      return (0, nK.jsxs)("div", {
        ref: iK.bindRoot,
        className: "FortsMarkers",
        children: [(0, nK.jsxs)("div", {
          ref: iK.bindThawBar,
          className: "FortsThawBar",
          children: [(0, nK.jsx)("span", {
            children: pK("snowballFortsHud:thawingFriend")
          }), (0, nK.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, nK.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, nK.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, nK.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: wK.map(((KK, wK) => {
            let [pK] = KK;
            return "frozenFriend" === pK ? (0, nK.jsxs)("g", {
              ref: iK.bindRing(wK),
              children: [(0, nK.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, nK.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${pK}${wK}`) : null
          }))
        }), wK.map(((KK, wK) => {
          let [aK, , , , , , AK] = KK;
          return "crate" === aK ? (0, nK.jsx)(Lw, {
            ref: iK.bindMarker(wK),
            item: null !== AK && void 0 !== AK ? AK : ""
          }, `${aK}${wK}`) : "present" === aK ? (0, nK.jsxs)("div", {
            ref: iK.bindMarker(wK),
            className: "FortsMarker Kind-present",
            children: [(0, nK.jsx)(ww, {
              className: "FortsMarkerIcon"
            }), (0, nK.jsx)("span", {
              children: pK("snowballFortsHud:grab")
            })]
          }, `${aK}${wK}`) : (0, nK.jsxs)("div", {
            ref: iK.bindMarker(wK),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, nK.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, nK.jsx)(BK, {
                className: "FortsMarkerIcon"
              }), (0, nK.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, nK.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, nK.jsx)("span", {
              className: "FortsThawOut",
              children: pK("snowballFortsHud:thaw")
            }), (0, nK.jsx)("span", {
              className: "FortsThawBlocked",
              children: pK("snowballFortsHud:thawBlocked")
            }), (0, nK.jsxs)("span", {
              className: "FortsThawIn",
              children: [pK("snowballFortsHud:thawStay"), " ", (0, nK.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${aK}${wK}`)
        }))]
      })
    }));

    function dw(KK) {
      let {
        toast: wK,
        className: iK
      } = KK;
      const {
        t: pK
      } = (0, tK.C)(), aK = function(KK) {
        const [, wK] = (0, rK.useState)(0);
        (0, rK.useEffect)((() => {
          if (!KK) return;
          const iK = [KK.until, KK.until + IK].map((KK => window.setTimeout((() => {
            wK((KK => KK + 1))
          }), Math.max(0, KK - performance.now()))));
          return () => {
            for (const KK of iK) window.clearTimeout(KK)
          }
        }), [KK]);
        const iK = performance.now();
        if (!KK || iK >= KK.until + IK) return "hidden";
        return iK >= KK.until ? "leaving" : "shown"
      }(wK);
      if ("hidden" === aK || !wK) return null;
      const [, AK, XK, , VK] = wK.wire, {
        title: QK,
        detail: WK
      } = function(KK, wK) {
        switch (wK[0]) {
          case "countdown":
            return {
              title: String(wK[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: KK(TK[wK[1]].title), detail: KK("snowballFortsHud:toastMomentSoon", {
                seconds: wK[2]
              })
            };
          case "moment":
            return {
              title: KK(TK[wK[1]].title), detail: KK(TK[wK[1]].detail)
            };
          case "modifier": {
            const iK = mK[wK[1]];
            return {
              title: KK("snowballFortsHud:toastModifier", {
                name: KK(iK.name)
              }),
              detail: KK(iK.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: KK("streakLost" === wK[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: KK("snowballFortsHud:toastStreakEnded", {
                by: lK(wK[1]),
                name: lK(wK[2]),
                rows: wK[3]
              })
            };
          case "streakYou":
            return {
              title: KK("snowballFortsHud:toastStreakYou", {
                count: wK[1]
              }), detail: KK("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: wK[1] ? KK("snowballFortsHud:toastCrateFor", {
                team: KK(zK[wK[1]])
              }) : KK("snowballFortsHud:toastCrateDrop"), detail: KK(wK[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: KK("snowballFortsHud:toastAlreadyHaveItem", {
                item: KK(SK[wK[1]])
              }), detail: KK("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: KK(EK[wK[0]], {
                item: KK(SK[wK[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: KK("snowballFortsHud:toastEnemyHasItem", {
                name: lK(wK[1]),
                item: KK(SK[wK[2]])
              }), detail: KK("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === wK[1] ? KK("snowballFortsHud:toastMistletoeThawedOne") : KK("snowballFortsHud:toastMistletoeThawedMany", {
                count: wK[1]
              }), detail: KK("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return wK[2] ? {
              title: KK("snowballFortsHud:toastPresentForYou"),
              detail: KK("snowballFortsHud:toastPresentGrab", {
                rows: wK[3]
              })
            } : {
              title: KK("snowballFortsHud:toastPresentFor", {
                team: KK(zK[wK[1]])
              }),
              detail: KK("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: KK("snowballFortsHud:toastGotPresent"), detail: KK("snowballFortsHud:toastPresentMoves", {
                rows: wK[1]
              })
            };
          case "almostThere":
            return {
              title: KK("snowballFortsHud:toastAlmostThere"), detail: KK("snowballFortsHud:toastPushInto", {
                team: KK(zK[wK[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [iK, pK] = kK[wK[0]];
            return {
              title: KK(iK, {
                name: lK(wK[1])
              }),
              detail: KK(pK)
            }
          }
          default: {
            const [iK, pK] = GK[wK[0]];
            return {
              title: KK(iK),
              detail: pK ? KK(pK) : ""
            }
          }
        }
      }(pK, AK), UK = (0, nK.jsxs)("div", {
        className: sK()(iK, `Tone-${XK}`, {
          Leaving: "leaving" === aK,
          HasIcon: !!VK
        }),
        children: [(0, nK.jsx)(Qw, {
          icon: VK,
          className: `${iK}Badge`
        }), (0, nK.jsxs)("div", {
          className: `${iK}Text`,
          children: [(0, nK.jsx)("div", {
            className: `${iK}Title`,
            children: QK
          }), WK && (0, nK.jsx)("div", {
            className: `${iK}Detail`,
            children: WK
          })]
        })]
      }, wK.key);
      return "FortsPlate" === iK ? (0, nK.jsx)("div", {
        className: sK()("FortsPlateWrap", {
          Leaving: "leaving" === aK
        }),
        children: UK
      }, wK.key) : UK
    }
    var fw = iK(66215),
      ew = iK(66449);
    const ow = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class Fw {
      constructor(KK, wK, iK) {
        this.api = KK, this.localPlayerId = wK, this.store = iK, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Zw(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = KK => {
          this.bar = KK ? {
            root: KK,
            fill: KK.querySelector(".FortsThawBarFill"),
            seconds: KK.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = KK => {
          this.root = KK, this.shownSelfFrozen = !1
        }, this.bindArrow = KK => {
          this.arrow = KK, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.Mq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Zw()
        }, window.addEventListener("resize", this.Mq)
      }
      bindMarker(KK) {
        let wK = this.refs.get(KK);
        return wK || (wK = wK => {
          this.shownFlags.delete(KK), this.shownEdgeDeg.delete(KK), wK ? this.markers.set(KK, {
            marker: wK,
            meter: wK.querySelector(".FortsThawMeterFill"),
            seconds: wK.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(KK)
        }, this.refs.set(KK, wK)), wK
      }
      bindRing(KK) {
        let wK = this.ringRefs.get(KK);
        return wK || (wK = wK => {
          wK ? this.rings.set(KK, {
            group: wK,
            paths: [...wK.querySelectorAll("path")]
          }) : this.rings.delete(KK)
        }, this.ringRefs.set(KK, wK)), wK
      }
      setTopBarBottom(KK) {
        this.topBarBottom = KK
      }
      refreshRootFont() {
        this.rootFontPx = Zw()
      }
      frame(KK) {
        const wK = (50 - KK.screenBandPct.y) / 100 * this.viewport.height,
          iK = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + wK
          },
          pK = this.api.checkValid(this.localPlayerId) ? this.api.yI(this.localPlayerId) : null,
          aK = performance.now(),
          XK = this.store.self.frozenEndsAt > aK;
        this.root && XK !== this.shownSelfFrozen && (this.shownSelfFrozen = XK, this.root.classList.toggle("SelfFrozen", XK)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((KK => {
          let [wK] = KK;
          return "frozenFriend" === wK
        })).length));
        let VK = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const rK = (this.touch ? 3 : 2.5) * this.rootFontPx,
          QK = this.store.markers.map(((KK, wK) => wK)).sort(((KK, wK) => {
            var iK, pK;
            return (null !== (iK = ow[this.store.markers[KK][0]]) && void 0 !== iK ? iK : 9) - (null !== (pK = ow[this.store.markers[wK][0]]) && void 0 !== pK ? pK : 9)
          }));
        for (const WK of QK) {
          const [wK, QK, UK, vK, sK, jK] = this.store.markers[WK], tK = this.markers.get(WK);
          if (!tK) continue;
          this.target[0] = QK, this.target[1] = UK + 3.3, this.target[2] = vK;
          const RK = KK.projectWorldPosToViewport(this.target),
            cK = null !== RK && void 0 !== RK ? RK : KK.projectWorldPosToScreenPos(this.target),
            PK = (0, ew.d)({
              x: cK.x,
              y: cK.y,
              text: RK
            }, iK, this.viewport),
            uK = !RK || PK.x !== cK.x || PK.y !== cK.y;
          if (uK && this.touch && PK.y > 55 && (PK.x = Math.min(PK.x, 78)), uK) {
            this.spreadOnEdge(PK);
            const KK = Math.round(180 * Math.atan2((PK.y - 50) / 100 * this.viewport.height, (PK.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(WK) !== KK && (this.shownEdgeDeg.set(WK, KK), tK.marker.style.setProperty("--edgeDeg", 5 * KK + "deg"))
          }
          uK || this.spreadOnScreen(PK);
          const YK = !uK && Math.hypot((PK.x - 50) / 100 * this.viewport.width, (PK.y - 50) / 100 * this.viewport.height) < rK;
          if (this.showFlags(WK, tK.marker, uK, YK), (0, fw.c)(tK.marker, Math.round(100 * PK.x) / 100, Math.round(100 * PK.y) / 100), "frozenFriend" === wK) {
            const wK = pK && !XK ? Math.hypot(pK[0] - QK, pK[2] - vK) : 1 / 0,
              iK = this.runThaw(WK, tK, wK <= AK, sK, jK, aK);
            wK <= AK && (VK = Math.max(VK, iK)), this.drawRing(WK, KK, QK, UK, vK, wK)
          }
        }
        this.showBar(VK), this.turnArrow(KK.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.Mq), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(KK, wK, iK, pK, aK, AK) {
        let VK = this.thaw.get(KK);
        VK || (VK = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(KK, VK)), iK && !VK.inRange && (VK.enteredAt = AK);
        let rK = 0;
        var QK;
        (aK && (rK = pK + (AK - this.store.markersAt) / XK * 100), iK && (rK = Math.max(rK, (AK - VK.enteredAt) / XK * 100)), rK = iK || aK ? Math.min(100, Math.max(rK, VK.shownPct)) : 0, iK !== VK.inRange && (VK.inRange = iK, wK.marker.classList.toggle("InRange", iK)), Math.round(rK) !== Math.round(VK.shownPct)) && (null === (QK = wK.meter) || void 0 === QK || QK.style.setProperty("stroke-dashoffset", String(100 - Math.round(rK))));
        VK.shownPct = rK;
        const WK = xw(rK);
        return wK.seconds && WK !== VK.seconds && (VK.seconds = WK, wK.seconds.textContent = WK), rK
      }
      showFlags(KK, wK, iK, pK) {
        const aK = (iK ? 1 : 0) | (pK ? 2 : 0);
        this.shownFlags.get(KK) === aK && this.shownMarkerEls.get(KK) === wK || (this.shownFlags.set(KK, aK), this.shownMarkerEls.set(KK, wK), wK.classList.toggle("AtEdge", iK), wK.classList.toggle("NearCentre", pK))
      }
      spreadOnScreen(KK) {
        const {
          width: wK,
          height: iK
        } = this.viewport;
        for (let pK = 0; pK < 4; pK++) {
          const pK = this.screenPlaced.find((pK => Math.hypot((pK.x - KK.x) / 100 * wK, (pK.y - KK.y) / 100 * iK) < 52));
          if (!pK) break;
          const aK = KK.x >= pK.x ? 1 : -1;
          KK.x = Math.max(2, Math.min(98, pK.x + aK * (60 / wK) * 100))
        }
        this.screenPlaced.push({
          x: KK.x,
          y: KK.y
        })
      }
      spreadOnEdge(KK) {
        const {
          width: wK,
          height: iK
        } = this.viewport, pK = Math.abs(KK.x - 50) / 100 >= Math.abs(KK.y - 50) / 100 - .001 && (KK.x < 10 || KK.x > 90);
        for (let aK = 0; aK < 6; aK++) {
          if (!this.edgePlaced.some((pK => Math.hypot((pK.x - KK.x) / 100 * wK, (pK.y - KK.y) / 100 * iK) < 48))) break;
          pK ? KK.y = Math.min(90, KK.y + 48 / iK * 100) : KK.x = Math.min(90, KK.x + 48 / wK * 100)
        }
        this.edgePlaced.push({
          x: KK.x,
          y: KK.y
        })
      }
      showBar(KK) {
        var wK;
        if (!this.bar) return;
        const iK = Math.round(KK);
        if (iK === this.barShownPct) return;
        const pK = iK >= 0;
        if (pK !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", pK), this.barShownPct = iK, iK < 0) return;
        null === (wK = this.bar.fill) || void 0 === wK || wK.style.setProperty("transform", `scaleX(${iK/100})`);
        const aK = xw(KK);
        this.bar.seconds && aK !== this.barSeconds && (this.barSeconds = aK, this.bar.seconds.textContent = aK)
      }
      keepThawFor(KK) {
        KK !== this.shownCount && (this.shownCount = KK, this.thaw.clear())
      }
      drawRing(KK, wK, iK, pK, aK, XK) {
        var VK;
        const rK = this.rings.get(KK);
        if (!rK) return;
        const QK = XK <= AK;
        rK.group.classList.contains("InRange") !== QK && rK.group.classList.toggle("InRange", QK);
        let WK = "";
        if (XK <= 24) {
          let KK = !1;
          for (let XK = 0; XK <= 40; XK++) {
            const VK = XK / 40 * Math.PI * 2;
            this.target[0] = iK + Math.cos(VK) * AK, this.target[1] = pK + .06, this.target[2] = aK + Math.sin(VK) * AK;
            const rK = wK.projectWorldPosToViewport(this.target);
            rK ? (WK += `${KK?"L":"M"}${rK.x.toFixed(2)} ${rK.y.toFixed(2)}`, KK = !0) : KK = !1
          }
        }
        if ((null === (VK = rK.paths[0]) || void 0 === VK ? void 0 : VK.getAttribute("d")) !== WK)
          for (const AK of rK.paths) AK.setAttribute("d", WK)
      }
      turnArrow(KK) {
        const [wK, iK, pK] = this.store.frozenBy;
        if (!this.arrow || !wK || !this.api.checkValid(this.localPlayerId)) return;
        const aK = this.api.yI(this.localPlayerId),
          AK = Math.round(180 * (Math.atan2(iK - aK[0], pK - aK[2]) - KK) / Math.PI);
        AK !== this.shownArrowDeg && (this.shownArrowDeg = AK, this.arrow.style.transform = `rotate(${AK}deg)`)
      }
    }
    const Zw = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      xw = KK => `${Math.max(0,(100-KK)/100*1.5).toFixed(1)}s`;
    iK(866).k.clientTicksPerSecond;
    var yw = iK(39716);
    const zw = "FortsHudActive";
    class Sw {
      constructor(KK, wK, iK) {
        this.api = KK, this.localPlayerId = wK, this.store = iK, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = KK => {
          this.element = KK, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = KK => {
          let {
            duration: wK
          } = KK;
          if (!(wK >= 300) || !this.holdsLauncher()) return;
          const iK = performance.now();
          this.firedAt = iK, this.readyAt = iK + wK, this.fireMs = wK
        }, this.onTouchEnd = KK => {
          const wK = KK.changedTouches[0];
          wK && KK.target instanceof HTMLCanvasElement && (this.tap = {
            x: wK.clientX,
            y: wK.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(zw), this.barToken = YK.m.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const KK = this.element;
        if (!KK) return;
        const wK = performance.now(),
          iK = this.store.self.frozenEndsAt > wK,
          pK = Math.max(0, this.readyAt - wK),
          aK = Math.round(48 * (1 - Math.min(1, pK / this.fireMs))) / 48;
        aK !== this.shownFill && (this.shownFill = aK, KK.style.setProperty("--fortsReload", String(aK)));
        const AK = 0 === pK;
        AK !== this.shownReady && (AK && !1 === this.shownReady && !iK && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = AK, KK.classList.toggle("Ready", AK)), iK !== this.shownFrozen && (this.shownFrozen = iK, KK.classList.toggle("Frozen", iK));
        const XK = (0, yw.d)();
        XK !== this.shownTapAim && (this.shownTapAim = XK, KK.classList.toggle("TapAim", XK)), AK || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const VK = XK && this.tapPlaced && wK < this.tapShownUntil;
        VK !== this.shownTapVisible && (this.shownTapVisible = VK, KK.classList.toggle("TapShown", VK))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const KK = performance.now();
        if (!(this.store.self.frozenEndsAt > KK) && this.holdsLauncher()) {
          if ((0, yw.d)()) {
            if (KK - this.tap.at > 150) return;
            this.placeAtTap()
          }
          KK >= this.readyAt - 50 || KK - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const KK of this.timers.values()) window.clearTimeout(KK);
        YK.m.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(zw), this.element = null
      }
      holdsLauncher() {
        var KK;
        return "Snowball Launcher" === (null === (KK = this.api.vy(this.localPlayerId)) || void 0 === KK ? void 0 : KK.name)
      }
      placeAtTap() {
        const KK = this.element;
        KK && (this.tapPlaced = !0, KK.style.setProperty("--fortsTapX", `${this.tap.x}px`), KK.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(KK, wK) {
        const iK = this.element;
        iK && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + wK), iK.classList.remove(KK), iK.offsetWidth, iK.classList.add(KK), window.clearTimeout(this.timers.get(KK)), this.timers.set(KK, window.setTimeout((() => {
          iK.classList.remove(KK)
        }), wK)))
      }
    }
    class mw {
      constructor(KK) {
        this.api = KK, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(KK, wK) {
        const iK = document.createElement("div");
        iK.className = "FortsSplat Froze", iK.hidden = !0;
        for (let aK = 0; aK < 8; aK++) {
          const KK = document.createElement("i");
          KK.style.rotate = 45 * aK + "deg", iK.append(KK)
        }
        const pK = document.createElement("b");
        pK.textContent = "FROZEN!", iK.append(pK), this.root.append(iK), this.splats.push({
          element: iK,
          victimId: KK,
          feet: wK,
          until: performance.now() + 800
        })
      }
      frame(KK) {
        if (0 === this.splats.length) return;
        const wK = performance.now();
        this.splats = this.splats.filter((iK => {
          var pK;
          if (wK >= iK.until) return iK.element.remove(), !1;
          const aK = null !== (pK = this.api.getPositionView(iK.victimId)) && void 0 !== pK ? pK : iK.feet;
          this.target[0] = aK[0], this.target[1] = aK[1] + 1.1, this.target[2] = aK[2];
          const AK = KK.projectWorldPosToViewport(this.target);
          return (0, fw.f)(iK.element, !AK), AK && (0, fw.c)(iK.element, AK.x, AK.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Tw = {
      ...UK.c,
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
    const Gw = function(KK, wK, iK, pK) {
      let {
        localPlayerId: aK
      } = pK;
      const AK = new yK;
      let XK = null,
        VK = null,
        UK = null,
        vK = null,
        sK = null;
      return {
        onCreate: KK => {
          XK = new Sw(KK, aK, AK), VK = new Fw(KK, aK, AK), UK = new mw(KK), vK = new WK.b(KK, Tw), sK = (0, QK.R)((0, rK.createElement)(Nw, {
            store: AK,
            reticle: XK,
            markers: VK
          }))
        },
        onClose: () => {
          var KK, wK, iK, pK, aK;
          null === (KK = sK) || void 0 === KK || KK(), null === (wK = XK) || void 0 === wK || wK.dispose(), XK = null, null === (iK = VK) || void 0 === iK || iK.dispose(), VK = null, null === (pK = UK) || void 0 === pK || pK.dispose(), UK = null, null === (aK = vK) || void 0 === aK || aK.dispose(), vK = null, AK.dispose()
        },
        onAfterRender: (KK, wK) => {
          var iK, pK, aK, rK;
          null === (iK = XK) || void 0 === iK || iK.frame(), null === (pK = VK) || void 0 === pK || pK.frame(wK), null === (aK = UK) || void 0 === aK || aK.frame(wK), null === (rK = vK) || void 0 === rK || rK.onAfterRender(wK.cameraPosition, function(KK) {
            const wK = KK.round.wire;
            return "round" !== wK[0] ? 0 : "blizzard" === wK[5] || "suddenDeath" === wK[5] ? 1 : .25
          }(AK))
        },
        onPlayerClick: KK => {
          var wK;
          KK === aK && (null === (wK = XK) || void 0 === wK || wK.clicked())
        },
        onReceivedMessageFromServer: (KK, wK) => {
          switch (KK) {
            case "fortsRound":
              AK.receiveRound(wK);
              break;
            case "fortsSelf":
              AK.receiveSelf(wK);
              break;
            case "fortsToast":
              AK.receiveToast(wK);
              break;
            case "fortsIntro":
              AK.receiveIntro(wK);
              break;
            case "fortsHit": {
              var iK, pK;
              const [KK, aK, AK, VK] = wK;
              null === (iK = XK) || void 0 === iK || iK.hit(), null === (pK = UK) || void 0 === pK || pK.add(KK, [aK, AK, VK]);
              break
            }
            case "fortsFrozenBy":
              AK.receiveFrozenBy(wK);
              break;
            case "fortsMarkers":
              AK.receiveMarkers(wK);
              break;
            case "fortsBoard":
              AK.receiveBoard(wK);
              break;
            case "fortsItem":
              AK.receiveItem(wK);
              break;
            case "fortsRoundEnd":
              AK.receiveRoundEnd(wK)
          }
        }
      }
    }
  },
  66010: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      f: () => VK,
      j: () => aK
    });
    const pK = 1 / .6;

    function aK(KK, wK, iK) {
      return {
        at: KK,
        colours: [wK, iK],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const AK = {
      kind: "smokePuff"
    };

    function XK(KK) {
      const [
        [wK, iK, pK],
        [aK, AK, XK]
      ] = KK.colours, [VK, rK] = "number" === typeof KK.alpha ? [KK.alpha, KK.alpha] : KK.alpha, QK = {
        minColor: [wK, iK, pK, VK],
        maxColor: [aK, AK, XK, rK]
      }, WK = [{
        timeFraction: 0,
        ...QK
      }];
      return KK.hold && WK.push({
        timeFraction: KK.hold,
        ...QK
      }), WK.push({
        timeFraction: 1,
        minColor: [wK, iK, pK, 0],
        maxColor: [aK, AK, XK, 0]
      }), WK
    }
    class VK {
      constructor(KK, wK, iK) {
        this.style = KK, this.capacity = wK, this.half = iK, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(KK, wK, iK) {
        var pK;
        let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (iK === this.lastFrame) return !1;
        if (this.lastFrame = iK, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const AK = null !== (pK = this.particles) && void 0 !== pK ? pK : this.make(KK, wK, iK);
        return AK && (AK.moveTo(wK, this.half), AK.emit(aK)), !0
      }
      make(KK, wK, iK) {
        if (iK - this.failedFrame < this.retryFrames && iK >= this.failedFrame) return null;
        const aK = KK.createParticles(function(KK, wK) {
          var iK, aK;
          return {
            texture: null !== (iK = KK.texture) && void 0 !== iK ? iK : KK.soft ? AK : "square_particle",
            capacity: wK,
            minLifeTime: KK.life[0] / pK,
            maxLifeTime: KK.life[1] / pK,
            minEmitPower: KK.power[0] * pK,
            maxEmitPower: KK.power[1] * pK,
            minSize: KK.size[0],
            maxSize: KK.size[1],
            emitRate: 0,
            gravity: [0, KK.lift * pK * pK, 0],
            dir1: [-KK.spread, 1, -KK.spread],
            dir2: [KK.spread, 1, KK.spread],
            colorGradients: KK.ramp ? (aK = KK.ramp, aK.map((KK => {
              let {
                at: wK,
                colours: [
                  [iK, pK, aK],
                  [AK, XK, VK]
                ],
                alpha: rK
              } = KK;
              return {
                timeFraction: wK,
                minColor: [iK, pK, aK, rK],
                maxColor: [AK, XK, VK, rK]
              }
            }))) : XK(KK),
            blendMode: KK.blendMode,
            shrinkFrom: KK.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: wK,
          half: this.half
        });
        return aK.isLive() ? (this.retryFrames = 0, this.particles = aK, aK) : (aK.dispose(), this.failedFrame = iK, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var KK;
        null === (KK = this.particles) || void 0 === KK || KK.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66537: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(96);
    class aK {
      constructor(KK, wK) {
        this.api = KK, this.style = wK, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, pK.isMobile)() ? wK.touch : wK.desktop;
        const {
          half: iK,
          low: aK,
          high: AK
        } = wK.box;
        this.boxHalfExtents = [iK, (AK - aK) / 2, iK]
      }
      onAfterRender(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const iK = performance.now(),
          pK = 0 === this.lastMs ? 0 : Math.min(iK - this.lastMs, 250) / 1e3;
        this.lastMs = iK;
        const {
          half: aK,
          low: AK,
          high: XK
        } = this.style.box, VK = Math.hypot(KK[0] - this.last[0], KK[1] - this.last[1], KK[2] - this.last[2]) > aK;
        if (this.last[0] = KK[0], this.last[1] = KK[1], this.last[2] = KK[2], VK && this.dispose(), (VK || iK >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = iK + 250, this.roofed = this.hasRoof(KK)), !this.api.particlesEnabled()) return void this.dispose();
        const rK = this.tier.perS * wK;
        if (this.roofed || rK <= 0) return void(this.budget = 0);
        const QK = this.at;
        let WK;
        QK[0] = KK[0], QK[1] = KK[1] + (AK + XK) / 2, QK[2] = KK[2], this.system ? (this.budget = Math.min(this.budget + rK * pK, rK / 4), WK = Math.floor(this.budget), this.budget -= WK) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: QK,
          half: this.boxHalfExtents
        }), WK = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), WK > 0 && (this.system.moveTo(QK, this.boxHalfExtents), this.system.emit(WK))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var KK;
        null === (KK = this.system) || void 0 === KK || KK.dispose(), this.system = null
      }
      hasRoof(KK) {
        let [wK, iK, pK] = KK;
        const aK = Math.floor(wK),
          AK = Math.floor(pK);
        let XK = 0;
        for (let VK = Math.floor(iK) + 1; VK <= Math.floor(iK) + this.style.box.high; VK++)
          if (XK = this.api.isSolidToPlayerBlockId(this.api.getBlockId(aK, VK, AK)) ? XK + 1 : 0, XK >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66543: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => rK
    });
    var pK = iK(4738),
      aK = iK(66010);

    function AK(KK, wK, iK, pK) {
      let [aK, AK, XK] = KK;
      return [{
        timeFraction: 0,
        minColor: [aK, AK, XK, 0]
      }, {
        timeFraction: iK,
        minColor: [aK, AK, XK, wK]
      }, {
        timeFraction: pK,
        minColor: [aK, AK, XK, wK]
      }, {
        timeFraction: 1,
        minColor: [aK, AK, XK, 0]
      }]
    }
    const XK = [8, 12],
      VK = .3,
      rK = {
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
          minLifeTime: XK[0] / aK.e,
          maxLifeTime: XK[1] / aK.e,
          minEmitPower: 1.1 * aK.e * .8,
          maxEmitPower: 1.1 * aK.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [VK, -1, VK],
          colorGradients: AK([245, 250, 255], .9, .12, .85),
          blendMode: pK.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      QK = [.9, 1.2],
      WK = [.04, .1],
      UK = {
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
          minLifeTime: QK[0] / aK.e,
          maxLifeTime: QK[1] / aK.e,
          minEmitPower: 14 * aK.e * .9,
          maxEmitPower: 14 * aK.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [WK[0], -1, WK[0]],
          dir2: [WK[1], -1, WK[1]],
          colorGradients: AK([190, 210, 235], .6, .08, .9),
          blendMode: pK.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66215: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      f: () => AK
    });
    const pK = new WeakMap;

    function aK(KK) {
      let wK = pK.get(KK);
      return wK || (wK = {
        hidden: KK.hidden,
        x: NaN,
        y: NaN
      }, pK.set(KK, wK)), wK
    }

    function AK(KK, wK) {
      const iK = aK(KK);
      iK.hidden !== wK && (iK.hidden = wK, KK.hidden = wK)
    }

    function XK(KK, wK, iK) {
      const pK = aK(KK);
      pK.x === wK && pK.y === iK || (pK.x = wK, pK.y = iK, KK.style.translate = `${wK}vw ${iK}vh`)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);