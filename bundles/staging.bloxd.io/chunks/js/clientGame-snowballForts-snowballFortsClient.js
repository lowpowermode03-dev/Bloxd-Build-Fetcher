export const id = 34;
export const ids = [34];
export const modules = {
  40280: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(70);

    function mD(DD, ED) {
      (0, cD.useLayoutEffect)((() => {
        if (!ED) return;
        const aD = document.documentElement.classList;
        return aD.add(DD), () => {
          aD.remove(DD)
        }
      }), [DD, ED])
    }
  },
  66619: (DD, ED, aD) => {
    function cD(DD, ED, aD) {
      var cD;
      const {
        width: mD,
        height: kD
      } = aD, TD = null !== (cD = DD.text) && void 0 !== cD ? cD : DD, vD = (TD.x / 100 - .5) * mD, nD = (TD.y / 100 - .5) * kD, sD = mD / 2 - ED.x;
      if (null !== DD.text && Math.abs(vD) <= sD && nD >= ED.top - kD / 2 && nD <= kD / 2 - ED.bottom) return {
        x: TD.x,
        y: TD.y
      };
      const ID = Math.min(0 === vD ? 1 / 0 : sD / Math.abs(vD), nD > 0 ? (kD / 2 - ED.bottom) / nD : nD < 0 ? (ED.top - kD / 2) / nD : 1 / 0);
      return !Number.isFinite(ID) || ID < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + vD * ID / mD * 100,
        y: 50 + nD * ID / kD * 100
      }
    }
    aD.d(ED, {
      c: () => cD
    })
  },
  66974: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => YE
    });
    let cD = function(DD) {
      return DD[DD.Info = 0] = "Info", DD[DD.Own = 1] = "Own", DD[DD.Present = 2] = "Present", DD[DD.Urgent = 3] = "Urgent", DD
    }({});
    const mD = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      kD = 2.5,
      TD = 1500,
      vD = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var nD = aD(70),
      sD = aD(4997),
      ID = aD(66717),
      uD = aD(66724),
      yD = aD(1399),
      SD = aD.n(yD),
      CD = aD(43128),
      FD = aD(1522),
      jD = aD(7400),
      VD = aD(2e3),
      eD = aD(40280),
      bD = aD(43139),
      WD = aD(28),
      wD = aD(44),
      MD = aD(66301);
    const AD = 180,
      PD = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function ND(DD, ED, aD) {
      const [, , ...cD] = DD;
      return [ED, aD, ...cD]
    }

    function GD(DD, ED, aD) {
      const cD = JSON.stringify(ED.wire[1]),
        mD = DD.waiting.filter((DD => JSON.stringify(DD.wire[1]) !== cD)),
        kD = ED.wire[5],
        TD = mD.findIndex((DD => DD.wire[5] < kD)),
        vD = -1 === TD ? [...mD, ED] : [...mD.slice(0, TD), ED, ...mD.slice(TD)];
      if (vD.length > 4) {
        const DD = vD[vD.length - 1].wire[5];
        vD.splice(vD.findIndex((ED => ED.wire[5] === DD)), 1)
      }
      const {
        plate: nD
      } = DD, sD = null !== nD && nD.until > aD ? {
        ...nD,
        until: Math.max(aD, Math.min(nD.until, DD.plateShownAt + 1800))
      } : nD;
      return {
        ...DD,
        plate: sD,
        waiting: vD
      }
    }

    function tD(DD, ED) {
      let aD = DD;
      if (aD.big && ED >= aD.big.until + AD && (aD = {
          ...aD,
          big: null
        }), aD.plate && ED < aD.plate.until + AD) return aD;
      const cD = aD.waiting.filter((DD => ED - DD.at < 8e3));
      if (0 === cD.length) return null === aD.plate && 0 === aD.waiting.length ? aD : {
        ...aD,
        plate: null,
        waiting: []
      };
      const [mD, ...kD] = cD, TD = kD.length > 0 ? Math.min(mD.wire[3], 1800) : mD.wire[3];
      return {
        ...aD,
        plate: {
          ...mD,
          until: ED + TD
        },
        plateShownAt: ED,
        waiting: kD
      }
    }
    const KD = "fortsRoundChanged",
      HD = "fortsSelfChanged",
      QD = "fortsToastChanged",
      rD = "fortsMarkersChanged",
      qD = "fortsRoundEndChanged",
      BD = "fortsFrozenByChanged",
      JD = "fortsItemChanged",
      RD = "fortsBoardChanged",
      XD = "fortsIntroChanged",
      oD = ["", !1, 0, 0, [], null],
      LD = "snowballFortsHintsSeen";

    function xD() {
      var DD;
      return null !== (DD = wD.h.getItem(LD)) && void 0 !== DD ? DD : []
    }

    function iD(DD) {
      var ED;
      const aD = DD[1][0];
      return null !== (ED = mD.find((DD => DD === aD))) && void 0 !== ED ? ED : null
    }
    class zD {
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
        }, this.toasts = PD, this.intro = {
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
          wire: oD,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(DD) {
        const ED = "round" === DD[0] && "starting" !== DD[5] ? (0, MD.b)(DD[4], this.round.endsAt) : 0;
        this.round = {
          wire: DD,
          endsAt: ED,
          move: this.lineMove(DD)
        }, "round" === DD[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === DD[0] && this.receiveBoard(oD), WD.l.Ou(KD, this.round, !0)
      }
      lineMove(DD) {
        const ED = this.round.wire;
        if ("round" !== DD[0] || "starting" === DD[5]) return null;
        if ("round" !== ED[0] || "starting" === ED[5] || ED[2] === DD[2]) return this.round.move;
        const aD = DD[2] - ED[2],
          cD = aD > 0 ? "Ice" : "Snow",
          mD = Math.abs(aD),
          kD = performance.now(),
          TD = this.round.move,
          vD = (null === TD || void 0 === TD ? void 0 : TD.gainer) === cD && kD - this.moveAt < 100;
        return this.moveAt = kD, {
          gainer: cD,
          rows: vD ? TD.rows + mD : mD,
          key: ++this.moveKey
        }
      }
      receiveSelf(DD) {
        let [, , ED, aD, cD] = DD;
        const mD = performance.now(),
          kD = this.self.frozenEndsAt > mD;
        this.self = {
          frozenEndsAt: ED > 0 ? mD + ED : 0,
          frozenMs: ED > 0 ? kD ? this.self.frozenMs : ED : 1,
          thawing: aD,
          protectedEndsAt: cD > 0 ? mD + cD : 0
        }, WD.l.Ou(HD, this.self, !0)
      }
      receiveToast(DD) {
        const ED = this.unseenOnly(DD);
        ED && this.setToasts(function(DD, ED, aD, mD) {
          const kD = {
            wire: ED,
            key: aD,
            at: mD,
            until: mD + ED[3]
          };
          if ("big" === ED[0]) {
            if (ED[5] === cD.Urgent || mD - DD.lastBigAt >= 15e3) {
              const {
                big: ED
              } = DD;
              return tD({
                ...null !== ED && ED.until - mD > ED.wire[3] / 2 && ED.wire[5] !== cD.Urgent ? GD(DD, {
                  ...ED,
                  at: mD,
                  wire: ND(ED.wire, "plate", ED.wire[1])
                }, mD) : DD,
                big: kD,
                lastBigAt: mD
              }, mD)
            }
            return tD(GD(DD, {
              ...kD,
              wire: ND(ED, "plate", ED[1])
            }, mD), mD)
          }
          return tD(GD(DD, kD, mD), mD)
        }(this.toasts, ED, ++this.toastKey, performance.now()))
      }
      receiveIntro(DD) {
        let [ED, aD, cD, mD] = DD;
        this.intro = {
          map: ED,
          isNew: aD,
          modifier: cD,
          key: this.intro.key + 1,
          until: performance.now() + mD
        }, WD.l.Ou(XD, this.intro, !0)
      }
      receiveMarkers(DD) {
        this.markers = DD, this.markersAt = performance.now(), WD.l.Ou(rD, this.markers, !0)
      }
      receiveRoundEnd(DD) {
        const ED = "roundEnd" === DD[0] ? performance.now() + DD[6] : 0;
        this.roundEnd = {
          wire: DD,
          key: this.roundEnd.key + 1,
          closesAt: ED
        }, WD.l.Ou(qD, this.roundEnd, !0)
      }
      receiveItem(DD) {
        let [ED, aD, cD, mD] = DD;
        this.item = {
          item: ED,
          charges: aD,
          endsAt: performance.now() + cD,
          ms: Math.max(1, mD)
        }, WD.l.Ou(JD, this.item, !0)
      }
      receiveBoard(DD) {
        this.board = {
          wire: DD,
          startsAt: (0, MD.b)(DD[2], this.board.startsAt)
        }, WD.l.Ou(RD, this.board, !0)
      }
      receiveFrozenBy(DD) {
        this.frozenBy = DD, WD.l.Ou(BD, this.frozenBy, !0)
      }
      unseenOnly(DD) {
        const ED = iD(DD);
        return ED && xD().includes(ED) ? "warmGot" === ED ? ND(DD, DD[0], ["warmReady"]) : null : DD
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(DD) {
        var ED;
        window.clearTimeout(this.toastTimer);
        const {
          plate: aD
        } = DD;
        aD && aD.key !== (null === (ED = this.toasts.plate) || void 0 === ED ? void 0 : ED.key) && function(DD) {
          const ED = iD(DD),
            aD = xD();
          ED && !aD.includes(ED) && wD.h.setItem(LD, [...aD, ED])
        }(aD.wire), DD !== this.toasts && (this.toasts = DD, WD.l.Ou(QD, this.toasts, !0));
        const cD = function(DD) {
          const ED = [DD.big, DD.plate].filter((DD => null !== DD)).map((DD => DD.until + AD));
          return ED.length > 0 ? Math.min(...ED) : null
        }(DD);
        null !== cD && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(tD(this.toasts, performance.now()))
        }), Math.max(0, cD - performance.now())))
      }
    }
    const fD = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      lD = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      hD = {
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
      YD = {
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
      UD = {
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
      pD = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      gD = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function ZD(DD) {
      return DD.length > 12 ? `${DD.slice(0,12)}\u2026` : DD
    }
    var OD = aD(1435);

    function dD(DD) {
      let {
        className: ED
      } = DD;
      return (0, OD.jsx)("svg", {
        className: ED,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, OD.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((DD => (0, OD.jsxs)("g", {
            transform: `rotate(${DD})`,
            children: [(0, OD.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, OD.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, OD.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, DD)))
        })
      })
    }

    function DE(DD) {
      let {
        className: ED
      } = DD;
      return (0, OD.jsxs)("svg", {
        className: ED,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, OD.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, OD.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, OD.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, OD.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, OD.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, OD.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, OD.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function EE(DD) {
      let {
        className: ED
      } = DD;
      return (0, OD.jsxs)("svg", {
        className: ED,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, OD.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, OD.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, OD.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, OD.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function aE(DD) {
      let {
        className: ED
      } = DD;
      return (0, OD.jsx)("svg", {
        className: ED,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, OD.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const cE = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      mE = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      kE = (0, nD.memo)((function(DD) {
        let {
          store: ED
        } = DD;
        const {
          t: aD
        } = (0, FD.H)(), cD = (0, VD.i)(qD, ED.roundEnd), mD = Math.max(0, Math.ceil((0, bD.e)(cD.closesAt))), {
          wire: kD
        } = cD, TD = "roundEnd" === kD[0];
        if ((0, eD.d)("FortsStateRoundOver", TD), !TD) return null;
        const [, vD, nD, sD, ID, uD, , yD, CD, jD] = kD, WD = function(DD, ED) {
          let [, , aD, cD, mD, , , , , , kD] = ED;
          if (!aD) return "suddenDeathTime" === kD ? DD("snowballFortsHud:decidedLevel") : "";
          const TD = DD(fD[aD]),
            vD = DD(fD["Ice" === aD ? "Snow" : "Ice"]),
            nD = "Ice" === aD ? cD : mD - cD;
          switch (kD) {
            case "fort":
              return DD("snowballFortsHud:decidedFort", {
                team: TD,
                loser: vD
              });
            case "ground":
              return DD("snowballFortsHud:decidedGround", {
                team: TD,
                won: nD,
                lost: mD - nD
              });
            case "suddenDeath":
              return DD("snowballFortsHud:decidedSuddenDeath", {
                team: TD
              });
            case "suddenDeathTime":
              return DD("snowballFortsHud:decidedSuddenDeathTime", {
                team: TD
              });
            case "teamLeft":
              return DD("snowballFortsHud:decidedTeamLeft", {
                team: TD,
                loser: vD
              });
            default:
              return DD("snowballFortsHud:teamWins", {
                team: TD
              })
          }
        }(aD, kD);
        return (0, OD.jsxs)("div", {
          className: SD()("FortsRoundEnd", `Result-${vD}`, nD && `Winner-${nD}`),
          children: [(0, OD.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, OD.jsx)("div", {
              className: "FortsRibbon",
              children: (0, OD.jsx)("span", {
                children: aD(cE[vD])
              })
            })
          }), WD && (0, OD.jsx)("div", {
            className: "FortsRoundEndSub",
            children: WD
          }), (0, OD.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, OD.jsx)(dD, {
              className: "FortsRoundEndCrest Ice"
            }), (0, OD.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, OD.jsx)("i", {
                style: {
                  width: sD / ID * 100 + "%"
                }
              }), (0, OD.jsx)("b", {
                style: {
                  left: sD / ID * 100 + "%"
                }
              })]
            }), (0, OD.jsx)(DE, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, OD.jsx)("div", {
            className: "FortsRoundEndYou",
            children: aD("snowballFortsHud:youStats", {
              freezes: CD,
              thaws: jD
            })
          }), uD.length > 0 && (0, OD.jsx)("div", {
            className: "FortsAwards",
            children: uD.map((DD => {
              let [ED, cD, mD, kD] = DD;
              return (0, OD.jsxs)("div", {
                className: SD()("FortsAward", `Team-${kD}`),
                children: [(0, OD.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: aD(mE[ED].title)
                }), (0, OD.jsx)("div", {
                  className: SD()("FortsAwardName", {
                    Long: cD.length > 14
                  }),
                  children: cD
                }), (0, OD.jsx)("div", {
                  className: "FortsAwardValue",
                  children: aD(mE[ED].count, {
                    count: mD
                  })
                })]
              }, ED)
            }))
          }), (0, OD.jsxs)("div", {
            className: "FortsNextRound",
            children: [aD("snowballFortsHud:toLobby", {
              seconds: mD
            }), yD && (0, OD.jsx)("b", {
              children: aD("snowballFortsHud:nextMap", {
                map: yD
              })
            })]
          })]
        }, cD.key)
      }));
    var TE = aD(25),
      vE = aD(1934);
    const nE = {
      gift: {
        Icon: EE,
        fill: "Gold"
      },
      crate: {
        Icon: function(DD) {
          let {
            className: ED
          } = DD;
          return (0, OD.jsxs)("svg", {
            className: ED,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OD.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, OD.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, OD.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, OD.jsx)("rect", {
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
        Icon: function(DD) {
          let {
            className: ED
          } = DD;
          return (0, OD.jsxs)("svg", {
            className: ED,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OD.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, OD.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, OD.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, OD.jsx)("path", {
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
        Icon: function(DD) {
          let {
            className: ED
          } = DD;
          return (0, OD.jsxs)("svg", {
            className: ED,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OD.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, OD.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, OD.jsx)("path", {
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
        Icon: function(DD) {
          let {
            className: ED
          } = DD;
          return (0, OD.jsxs)("svg", {
            className: ED,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OD.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, OD.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, OD.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, OD.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, OD.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, OD.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, OD.jsx)("circle", {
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
        Icon: function(DD) {
          let {
            className: ED
          } = DD;
          return (0, OD.jsxs)("svg", {
            className: ED,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OD.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, OD.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, OD.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, OD.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, OD.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, OD.jsx)("circle", {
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
        Icon: function(DD) {
          let {
            className: ED
          } = DD;
          return (0, OD.jsxs)("svg", {
            className: ED,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OD.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, OD.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: dD,
        fill: "Ice"
      },
      snowman: {
        Icon: DE,
        fill: "Ice"
      },
      star: {
        Icon: aE,
        fill: "Pine"
      },
      wall: {
        Icon: function(DD) {
          let {
            className: ED
          } = DD;
          return (0, OD.jsxs)("svg", {
            className: ED,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OD.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, OD.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function sE(DD) {
      let {
        icon: ED,
        className: aD
      } = DD;
      if (!ED || !(ED in nE)) return null;
      const {
        Icon: cD,
        fill: mD
      } = nE[ED];
      return (0, OD.jsx)("div", {
        className: `FortsBadge Fill-${mD}${aD?` ${aD}`:""}`,
        children: (0, OD.jsx)(cD, {})
      })
    }
    const IE = "snowballFortsIntroShown";

    function uE(DD) {
      var ED;
      const aD = (0, VD.i)(XD, DD.intro),
        [cD, mD] = (0, nD.useState)(null);
      (0, nD.useEffect)((() => {
        var DD;
        const ED = performance.now();
        if (aD.until <= ED) return;
        const cD = null !== (DD = wD.h.getItem(IE)) && void 0 !== DD ? DD : 0;
        wD.h.setItem(IE, cD + 1);
        const kD = cD < 3;
        mD({
          view: aD,
          card: kD,
          until: kD ? ED + 11e3 : aD.until,
          closableAt: ED + 1e3
        })
      }), [aD]);
      return {
        shown: function(DD) {
          const [, ED] = (0, nD.useState)(0);
          return (0, nD.useEffect)((() => {
            const aD = DD - performance.now();
            if (aD <= 0) return;
            const cD = window.setTimeout((() => {
              ED((DD => DD + 1))
            }), aD);
            return () => {
              window.clearTimeout(cD)
            }
          }), [DD]), DD > performance.now()
        }(null !== (ED = null === cD || void 0 === cD ? void 0 : cD.until) && void 0 !== ED ? ED : 0) ? cD : null,
        close: (0, nD.useCallback)((() => {
          mD(null)
        }), [])
      }
    }

    function yE(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD
      } = (0, FD.H)();
      return (0, OD.jsxs)(OD.Fragment, {
        children: [ED.map, ED.isNew && (0, OD.jsx)("span", {
          className: "FortsNewMap",
          children: aD("clientGameLobby:new")
        }), ED.modifier && `${ED.map?" \xb7 ":""}${aD(hD[ED.modifier].name)}`]
      })
    }

    function SE(DD) {
      var ED, aD;
      let {
        shown: cD,
        team: mD,
        close: kD
      } = DD;
      const {
        t: TD
      } = (0, FD.H)(), {
        isTouchScreen: vD
      } = (0, TE.n)(["isTouchScreen"]), sD = (0, vE.v)(), [ID, uD] = (0, nD.useState)(null), {
        top: yD
      } = (0, jD.Q)(ID), CD = null !== (ED = null === cD || void 0 === cD ? void 0 : cD.card) && void 0 !== ED && ED;
      (0, eD.d)("FortsStateIntro", CD);
      const VD = null !== (aD = null === cD || void 0 === cD ? void 0 : cD.closableAt) && void 0 !== aD ? aD : 0;
      if ((0, nD.useEffect)((() => {
          if (!CD) return;
          const DD = () => {
            performance.now() >= VD && kD()
          };
          return window.addEventListener("pointerdown", DD, !0), () => {
            window.removeEventListener("pointerdown", DD, !0)
          }
        }), [CD, VD, kD]), !CD || !cD) return null;
      const bD = Boolean(cD.view.map || cD.view.modifier);
      return (0, OD.jsxs)("div", {
        ref: uD,
        className: SD()("FortsIntro", `Team-${mD}`),
        style: null === yD ? void 0 : {
          top: `max(${yD}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [bD && (0, OD.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, OD.jsx)(yE, {
            view: cD.view
          })
        }), (0, OD.jsx)("div", {
          className: "FortsIntroLead",
          children: TD("snowballFortsHud:youreOn")
        }), (0, OD.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === mD ? (0, OD.jsx)(dD, {
            className: "FortsIntroCrest"
          }) : (0, OD.jsx)(DE, {
            className: "FortsIntroCrest"
          }), TD(fD[mD])]
        }), (0, OD.jsx)("div", {
          className: "FortsIntroGoal",
          children: TD("snowballFortsHud:introGoal")
        }), (0, OD.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, OD.jsx)(FE, {
            icon: "snowflake",
            text: TD("snowballFortsHud:stepThrow")
          }), (0, OD.jsx)(FE, {
            icon: "wall",
            text: TD("snowballFortsHud:stepBuild")
          }), (0, OD.jsx)(FE, {
            icon: "snowman",
            text: TD("snowballFortsHud:stepThaw")
          })]
        }), !sD && (0, OD.jsx)("div", {
          className: "FortsIntroClose",
          children: TD(vD ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, cD.view.key)
    }

    function CE(DD) {
      let {
        shown: ED,
        team: aD
      } = DD;
      const {
        t: cD
      } = (0, FD.H)();
      if (!ED || ED.card) return null;
      const mD = Boolean(ED.view.map || ED.view.modifier);
      return (0, OD.jsxs)("div", {
        className: SD()("FortsTeamChip", `Team-${aD}`),
        children: ["Ice" === aD ? (0, OD.jsx)(dD, {
          className: "FortsTeamChipCrest"
        }) : (0, OD.jsx)(DE, {
          className: "FortsTeamChipCrest"
        }), (0, OD.jsx)("b", {
          children: cD(fD[aD])
        }), mD && (0, OD.jsx)("span", {
          children: (0, OD.jsx)(yE, {
            view: ED.view
          })
        })]
      }, ED.view.key)
    }

    function FE(DD) {
      let {
        icon: ED,
        text: aD
      } = DD;
      return (0, OD.jsxs)("div", {
        className: "FortsStep",
        children: [(0, OD.jsx)(sE, {
          icon: ED,
          className: "FortsStepBadge"
        }), (0, OD.jsx)("span", {
          children: aD
        })]
      })
    }
    var jE = aD(66306),
      VE = aD(66312);

    function eE(DD) {
      let {
        store: ED,
        roundOver: aD
      } = DD;
      const {
        t: cD
      } = (0, FD.H)(), {
        wire: mD,
        startsAt: kD
      } = (0, VD.i)(RD, ED.board), [TD, vD, , nD, , sD] = mD, ID = nD > 0;
      return !TD || aD && !ID ? null : (0, OD.jsx)(jE.e, {
        status: (0, OD.jsx)(VE.g, {
          waiting: ID,
          waitingFor: nD,
          startsAt: kD,
          lead: (0, OD.jsxs)(OD.Fragment, {
            children: [TD, vD && (0, OD.jsx)("span", {
              className: "FortsNewMap",
              children: cD("clientGameLobby:new")
            })]
          }),
          children: sD ? (0, OD.jsx)(WE, {
            prize: sD
          }) : void 0
        }),
        cards: null
      })
    }

    function bE(DD) {
      let {
        store: ED
      } = DD;
      const {
        t: aD
      } = (0, FD.H)(), cD = (0, VD.i)(RD, ED.board).wire[4];
      return 0 === cD.length ? null : (0, OD.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, OD.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, OD.jsx)(aE, {
            className: "FortsStarBoardIcon"
          }), aD("snowballFortsHud:starBoard")]
        }), cD.map(((DD, ED) => {
          let [aD, cD] = DD;
          return (0, OD.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, OD.jsx)("b", {
              children: ED + 1
            }), (0, OD.jsx)("span", {
              children: aD
            }), (0, OD.jsxs)("em", {
              children: ["\u2b50 ", cD]
            })]
          }, aD)
        })), (0, OD.jsx)("div", {
          className: "FortsStarBoardHint",
          children: aD("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function WE(DD) {
      let {
        prize: [ED, aD]
      } = DD;
      const {
        t: cD
      } = (0, FD.H)();
      return ED >= aD ? (0, OD.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, OD.jsx)(EE, {
          className: "FortsPrizeIcon"
        }), cD("snowballFortsHud:prizeEarned")]
      }) : (0, OD.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, OD.jsx)(EE, {
          className: "FortsPrizeIcon"
        }), (0, OD.jsx)("span", {
          children: cD("snowballFortsHud:prizeGoal", {
            target: aD
          })
        }), (0, OD.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, OD.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, OD.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: ED / aD * 100 + "%"
              }
            })
          }), (0, OD.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [ED, "/", aD]
          })]
        })]
      })
    }
    const wE = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function ME(DD) {
      let {
        store: ED
      } = DD;
      const {
        t: aD
      } = (0, FD.H)(), cD = (0, VD.i)(JD, ED.item), mD = (0, bD.e)(cD.endsAt);
      if (!cD.item || mD <= 0) return null;
      const kD = vD[cD.item];
      return (0, OD.jsxs)("div", {
        className: SD()("FortsItemChip", `Item-${cD.item}`),
        children: [(0, OD.jsx)(sE, {
          icon: cD.item,
          className: "FortsItemBadge"
        }), (0, OD.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, OD.jsxs)("div", {
            className: "FortsItemName",
            children: [aD(lD[cD.item]), kD > 0 && (0, OD.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: kD
              }, ((DD, ED) => (0, OD.jsx)("i", {
                className: SD()({
                  Spent: ED >= cD.charges
                })
              }, ED)))
            })]
          }), (0, OD.jsx)("div", {
            className: "FortsItemHint",
            children: aD(wE[cD.item])
          }), (0, OD.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, OD.jsx)("i", {
              style: {
                animationDuration: `${cD.ms}ms`,
                animationDelay: `${Math.round(1e3*mD-cD.ms)}ms`
              }
            })
          })]
        })]
      }, `${cD.item}${cD.endsAt}`)
    }
    const AE = (0, nD.forwardRef)((function(DD, ED) {
        let {
          item: aD
        } = DD;
        const {
          t: cD
        } = (0, FD.H)(), {
          Icon: mD,
          fill: kD
        } = nE[aD && aD in nE ? aD : "crate"];
        return (0, OD.jsxs)("div", {
          ref: ED,
          className: "FortsMarker Kind-crate",
          children: [(0, OD.jsx)("div", {
            className: `FortsCrateBadge Fill-${kD}`,
            children: (0, OD.jsx)(mD, {
              className: "FortsMarkerIcon"
            })
          }), (0, OD.jsx)("span", {
            children: cD(aD && aD in lD ? lD[aD] : "snowballFortsHud:grab")
          })]
        })
      })),
      PE = "--fortsTopBarBottom",
      NE = 2 * Math.PI * 15;

    function GE(DD) {
      let {
        store: ED,
        reticle: aD,
        markers: cD
      } = DD;
      const mD = (0, VD.i)(KD, ED.round),
        kD = (0, VD.i)(HD, ED.self),
        TD = (0, VD.i)(QD, ED.toasts),
        vD = (0, VD.i)(rD, ED.markers),
        nD = (0, VD.i)(BD, ED.frozenBy),
        sD = "roundEnd" === (0, VD.i)(qD, ED.roundEnd).wire[0],
        ID = "round" === mD.wire[0] ? mD.wire[1] : null,
        uD = uE(ED);
      return (0, OD.jsxs)(OD.Fragment, {
        children: [(0, OD.jsx)(qE, {
          wire: vD,
          markers: cD
        }), (0, OD.jsx)(rE, {
          self: kD,
          frozenByName: nD[0],
          markers: cD
        }), (0, OD.jsx)(QE, {
          reticle: aD
        }), ID && (0, OD.jsx)(SE, {
          shown: uD.shown,
          team: ID,
          close: uD.close
        }), (0, OD.jsx)(kE, {
          store: ED
        }), (0, OD.jsx)(BE, {
          toast: TD.big,
          className: "FortsBig"
        }), !sD && (0, OD.jsx)(tE, {
          round: mD,
          markers: cD,
          intro: uD.shown
        }), !ID && (0, OD.jsx)(eE, {
          store: ED,
          roundOver: sD
        }), !ID && !sD && (0, OD.jsx)(bE, {
          store: ED
        }), (0, OD.jsxs)(CD.e, {
          children: [(0, OD.jsx)(ME, {
            store: ED
          }), (0, OD.jsx)(BE, {
            toast: TD.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const tE = (0, nD.memo)((function(DD) {
      let {
        round: ED,
        markers: aD,
        intro: cD
      } = DD;
      const {
        t: mD
      } = (0, FD.H)(), [kD, TD] = (0, nD.useState)(null), {
        top: vD
      } = (0, jD.Q)(kD), sD = "round" === ED.wire[0] ? ED.wire[5] : null;
      if ((0, nD.useLayoutEffect)((() => {
          if (!kD) return;
          const DD = kD.querySelector(".FortsClock"),
            ED = () => {
              var ED, cD;
              const mD = (null !== DD && void 0 !== DD ? DD : kD).getBoundingClientRect().bottom;
              aD.setTopBarBottom(mD), aD.refreshRootFont();
              const TD = null !== (ED = null === (cD = kD.offsetParent) || void 0 === cD ? void 0 : cD.getBoundingClientRect().top) && void 0 !== ED ? ED : 0;
              document.documentElement.style.setProperty(PE, `${Math.ceil(mD-TD)}px`)
            };
          ED();
          const cD = new ResizeObserver(ED);
          return cD.observe(kD), null === DD || void 0 === DD || DD.addEventListener("transitionend", ED), DD && cD.observe(DD), () => {
            cD.disconnect(), null === DD || void 0 === DD || DD.removeEventListener("transitionend", ED), aD.setTopBarBottom(0), document.documentElement.style.removeProperty(PE)
          }
        }), [kD, vD, sD, aD]), "round" !== ED.wire[0]) return null;
      const [, ID, uD, yD, , CD] = ED.wire, VD = uD / yD * 100;
      return (0, OD.jsxs)("div", {
        ref: TD,
        className: SD()("FortsTopBar", `You-${ID}`, `Phase-${CD}`),
        style: null === vD ? void 0 : {
          top: vD
        },
        children: [(0, OD.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, OD.jsx)(dD, {
            className: "FortsCrestIcon"
          }), (0, OD.jsx)("span", {
            children: mD("snowballFortsHud:ice")
          }), "Ice" === ID && (0, OD.jsx)("em", {
            children: mD("snowballFortsHud:you")
          })]
        }), (0, OD.jsx)(KE, {
          team: "Ice",
          rows: uD,
          leading: 2 * uD > yD,
          move: ED.move
        }), (0, OD.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, OD.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${VD}%`
            }
          }), (0, OD.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${VD}%`
            }
          }, uD)]
        }), (0, OD.jsx)(KE, {
          team: "Snow",
          rows: yD - uD,
          leading: 2 * uD < yD,
          move: ED.move
        }), (0, OD.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, OD.jsx)(DE, {
            className: "FortsCrestIcon"
          }), (0, OD.jsx)("span", {
            children: mD("snowballFortsHud:snow")
          }), "Snow" === ID && (0, OD.jsx)("em", {
            children: mD("snowballFortsHud:you")
          })]
        }), (0, OD.jsx)(HE, {
          round: ED
        }), (0, OD.jsx)(CE, {
          shown: cD,
          team: ID
        })]
      })
    }));

    function KE(DD) {
      var ED, aD;
      let {
        team: cD,
        rows: mD,
        leading: kD,
        move: TD
      } = DD;
      const vD = (null === TD || void 0 === TD ? void 0 : TD.gainer) === cD ? TD : null,
        [sD, ID] = (0, nD.useState)(null !== (ED = null === vD || void 0 === vD ? void 0 : vD.key) && void 0 !== ED ? ED : 0),
        uD = null !== vD && vD.key !== sD;
      return (0, OD.jsxs)("div", {
        className: SD()("FortsRowsHeld", cD, {
          Leading: kD
        }),
        children: [(0, OD.jsx)("b", {
          className: SD()({
            Gained: uD
          }),
          children: mD
        }, `rows${null!==(aD=null===vD||void 0===vD?void 0:vD.key)&&void 0!==aD?aD:0}`), uD && (0, OD.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            ID(vD.key)
          },
          children: ["+", vD.rows]
        }, `gain${vD.key}`)]
      })
    }

    function HE(DD) {
      let {
        round: ED
      } = DD;
      const {
        t: aD
      } = (0, FD.H)(), cD = Math.max(0, Math.ceil((0, bD.e)(ED.endsAt)));
      if ("round" !== ED.wire[0]) return null;
      const mD = ED.wire[5],
        kD = "starting" === mD ? Math.ceil(ED.wire[4] / 1e3) : cD,
        TD = "starting" !== mD && cD <= 10;
      return (0, OD.jsxs)("div", {
        className: SD()("FortsClock", {
          Urgent: TD
        }),
        children: ["blizzard" === mD && (0, OD.jsx)("span", {
          className: "FortsClockTag",
          children: aD("snowballFortsHud:blizzard")
        }), "suddenDeath" === mD && (0, OD.jsx)("span", {
          className: "FortsClockTag",
          children: aD("snowballFortsHud:suddenDeath")
        }), (0, OD.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(kD / 60), ":", String(kD % 60).padStart(2, "0")]
        }, TD ? kD : "time")]
      })
    }
    const QE = (0, nD.memo)((function(DD) {
      let {
        reticle: ED
      } = DD;
      return (0, OD.jsxs)("div", {
        className: "FortsReticle",
        ref: ED.bindElement,
        children: [(0, OD.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, OD.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, OD.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: NE
            }
          }), (0, OD.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, OD.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, OD.jsx)(dD, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function rE(DD) {
      let {
        self: ED,
        frozenByName: aD,
        markers: cD
      } = DD;
      const {
        t: mD
      } = (0, FD.H)(), kD = (0, bD.e)(ED.frozenEndsAt), TD = 0 !== ED.frozenEndsAt && kD > 0, vD = (0, bD.e)(ED.protectedEndsAt) > 0 && 0 !== ED.protectedEndsAt;
      return (0, eD.d)("FortsStateFrozen", TD), TD ? (0, OD.jsxs)("div", {
        className: SD()("FortsFrozen", {
          Thawing: ED.thawing
        }),
        children: [(0, OD.jsx)("div", {
          className: "FortsFrost"
        }), (0, OD.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, OD.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, OD.jsx)(dD, {
              className: "FortsFrozenIcon"
            }), mD("snowballFortsHud:frozen")]
          }), aD && (0, OD.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, OD.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: cD.bindArrow,
              children: "\u25b2"
            }), mD("snowballFortsHud:frozenBy", {
              name: ZD(aD)
            })]
          }), (0, OD.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, OD.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, OD.jsx)("i", {
                style: {
                  animationDuration: `${ED.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*kD-ED.frozenMs)}ms`
                }
              }, ED.frozenEndsAt)
            }), (0, OD.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(kD)
            })]
          }), (0, OD.jsx)("div", {
            className: "FortsFrozenHint",
            children: ED.thawing ? mD("snowballFortsHud:thawing") : mD("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : vD ? (0, OD.jsx)("div", {
        className: "FortsSafe",
        children: mD("snowballFortsHud:safe")
      }) : null
    }
    const qE = (0, nD.memo)((function(DD) {
      let {
        wire: ED,
        markers: aD
      } = DD;
      const {
        t: cD
      } = (0, FD.H)();
      return (0, OD.jsxs)("div", {
        ref: aD.bindRoot,
        className: "FortsMarkers",
        children: [(0, OD.jsxs)("div", {
          ref: aD.bindThawBar,
          className: "FortsThawBar",
          children: [(0, OD.jsx)("span", {
            children: cD("snowballFortsHud:thawingFriend")
          }), (0, OD.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, OD.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, OD.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, OD.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: ED.map(((DD, ED) => {
            let [cD] = DD;
            return "frozenFriend" === cD ? (0, OD.jsxs)("g", {
              ref: aD.bindRing(ED),
              children: [(0, OD.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, OD.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${cD}${ED}`) : null
          }))
        }), ED.map(((DD, ED) => {
          let [mD, , , , , , kD] = DD;
          return "crate" === mD ? (0, OD.jsx)(AE, {
            ref: aD.bindMarker(ED),
            item: null !== kD && void 0 !== kD ? kD : ""
          }, `${mD}${ED}`) : "present" === mD ? (0, OD.jsxs)("div", {
            ref: aD.bindMarker(ED),
            className: "FortsMarker Kind-present",
            children: [(0, OD.jsx)(EE, {
              className: "FortsMarkerIcon"
            }), (0, OD.jsx)("span", {
              children: cD("snowballFortsHud:grab")
            })]
          }, `${mD}${ED}`) : (0, OD.jsxs)("div", {
            ref: aD.bindMarker(ED),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, OD.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, OD.jsx)(dD, {
                className: "FortsMarkerIcon"
              }), (0, OD.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, OD.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, OD.jsx)("span", {
              className: "FortsThawOut",
              children: cD("snowballFortsHud:thaw")
            }), (0, OD.jsx)("span", {
              className: "FortsThawBlocked",
              children: cD("snowballFortsHud:thawBlocked")
            }), (0, OD.jsxs)("span", {
              className: "FortsThawIn",
              children: [cD("snowballFortsHud:thawStay"), " ", (0, OD.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${mD}${ED}`)
        }))]
      })
    }));

    function BE(DD) {
      let {
        toast: ED,
        className: aD
      } = DD;
      const {
        t: cD
      } = (0, FD.H)(), mD = function(DD) {
        const [, ED] = (0, nD.useState)(0);
        (0, nD.useEffect)((() => {
          if (!DD) return;
          const aD = [DD.until, DD.until + AD].map((DD => window.setTimeout((() => {
            ED((DD => DD + 1))
          }), Math.max(0, DD - performance.now()))));
          return () => {
            for (const DD of aD) window.clearTimeout(DD)
          }
        }), [DD]);
        const aD = performance.now();
        if (!DD || aD >= DD.until + AD) return "hidden";
        return aD >= DD.until ? "leaving" : "shown"
      }(ED);
      if ("hidden" === mD || !ED) return null;
      const [, kD, TD, , vD] = ED.wire, {
        title: sD,
        detail: ID
      } = function(DD, ED) {
        switch (ED[0]) {
          case "countdown":
            return {
              title: String(ED[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: DD(YD[ED[1]].title), detail: DD("snowballFortsHud:toastMomentSoon", {
                seconds: ED[2]
              })
            };
          case "moment":
            return {
              title: DD(YD[ED[1]].title), detail: DD(YD[ED[1]].detail)
            };
          case "modifier": {
            const aD = hD[ED[1]];
            return {
              title: DD("snowballFortsHud:toastModifier", {
                name: DD(aD.name)
              }),
              detail: DD(aD.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: DD("streakLost" === ED[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: DD("snowballFortsHud:toastStreakEnded", {
                by: ZD(ED[1]),
                name: ZD(ED[2]),
                rows: ED[3]
              })
            };
          case "streakYou":
            return {
              title: DD("snowballFortsHud:toastStreakYou", {
                count: ED[1]
              }), detail: DD("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: ED[1] ? DD("snowballFortsHud:toastCrateFor", {
                team: DD(fD[ED[1]])
              }) : DD("snowballFortsHud:toastCrateDrop"), detail: DD(ED[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: DD("snowballFortsHud:toastAlreadyHaveItem", {
                item: DD(lD[ED[1]])
              }), detail: DD("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: DD(pD[ED[0]], {
                item: DD(lD[ED[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: DD("snowballFortsHud:toastEnemyHasItem", {
                name: ZD(ED[1]),
                item: DD(lD[ED[2]])
              }), detail: DD("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === ED[1] ? DD("snowballFortsHud:toastMistletoeThawedOne") : DD("snowballFortsHud:toastMistletoeThawedMany", {
                count: ED[1]
              }), detail: DD("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return ED[2] ? {
              title: DD("snowballFortsHud:toastPresentForYou"),
              detail: DD("snowballFortsHud:toastPresentGrab", {
                rows: ED[3]
              })
            } : {
              title: DD("snowballFortsHud:toastPresentFor", {
                team: DD(fD[ED[1]])
              }),
              detail: DD("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: DD("snowballFortsHud:toastGotPresent"), detail: DD("snowballFortsHud:toastPresentMoves", {
                rows: ED[1]
              })
            };
          case "almostThere":
            return {
              title: DD("snowballFortsHud:toastAlmostThere"), detail: DD("snowballFortsHud:toastPushInto", {
                team: DD(fD[ED[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [aD, cD] = gD[ED[0]];
            return {
              title: DD(aD, {
                name: ZD(ED[1])
              }),
              detail: DD(cD)
            }
          }
          default: {
            const [aD, cD] = UD[ED[0]];
            return {
              title: DD(aD),
              detail: cD ? DD(cD) : ""
            }
          }
        }
      }(cD, kD), uD = (0, OD.jsxs)("div", {
        className: SD()(aD, `Tone-${TD}`, {
          Leaving: "leaving" === mD,
          HasIcon: !!vD
        }),
        children: [(0, OD.jsx)(sE, {
          icon: vD,
          className: `${aD}Badge`
        }), (0, OD.jsxs)("div", {
          className: `${aD}Text`,
          children: [(0, OD.jsx)("div", {
            className: `${aD}Title`,
            children: sD
          }), ID && (0, OD.jsx)("div", {
            className: `${aD}Detail`,
            children: ID
          })]
        })]
      }, ED.key);
      return "FortsPlate" === aD ? (0, OD.jsx)("div", {
        className: SD()("FortsPlateWrap", {
          Leaving: "leaving" === mD
        }),
        children: uD
      }, ED.key) : uD
    }
    var JE = aD(66401),
      RE = aD(66619);
    const XE = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class oE {
      constructor(DD, ED, aD) {
        this.api = DD, this.localPlayerId = ED, this.store = aD, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = LE(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = DD => {
          this.bar = DD ? {
            root: DD,
            fill: DD.querySelector(".FortsThawBarFill"),
            seconds: DD.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = DD => {
          this.root = DD, this.shownSelfFrozen = !1
        }, this.bindArrow = DD => {
          this.arrow = DD, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.cW = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = LE()
        }, window.addEventListener("resize", this.cW)
      }
      bindMarker(DD) {
        let ED = this.refs.get(DD);
        return ED || (ED = ED => {
          this.shownFlags.delete(DD), this.shownEdgeDeg.delete(DD), ED ? this.markers.set(DD, {
            marker: ED,
            meter: ED.querySelector(".FortsThawMeterFill"),
            seconds: ED.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(DD)
        }, this.refs.set(DD, ED)), ED
      }
      bindRing(DD) {
        let ED = this.ringRefs.get(DD);
        return ED || (ED = ED => {
          ED ? this.rings.set(DD, {
            group: ED,
            paths: [...ED.querySelectorAll("path")]
          }) : this.rings.delete(DD)
        }, this.ringRefs.set(DD, ED)), ED
      }
      setTopBarBottom(DD) {
        this.topBarBottom = DD
      }
      refreshRootFont() {
        this.rootFontPx = LE()
      }
      frame(DD) {
        const ED = (50 - DD.screenBandPct.y) / 100 * this.viewport.height,
          aD = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + ED
          },
          cD = this.api.checkValid(this.localPlayerId) ? this.api.xW(this.localPlayerId) : null,
          mD = performance.now(),
          TD = this.store.self.frozenEndsAt > mD;
        this.root && TD !== this.shownSelfFrozen && (this.shownSelfFrozen = TD, this.root.classList.toggle("SelfFrozen", TD)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((DD => {
          let [ED] = DD;
          return "frozenFriend" === ED
        })).length));
        let vD = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const nD = (this.touch ? 3 : 2.5) * this.rootFontPx,
          sD = this.store.markers.map(((DD, ED) => ED)).sort(((DD, ED) => {
            var aD, cD;
            return (null !== (aD = XE[this.store.markers[DD][0]]) && void 0 !== aD ? aD : 9) - (null !== (cD = XE[this.store.markers[ED][0]]) && void 0 !== cD ? cD : 9)
          }));
        for (const ID of sD) {
          const [ED, sD, uD, yD, SD, CD] = this.store.markers[ID], FD = this.markers.get(ID);
          if (!FD) continue;
          this.target[0] = sD, this.target[1] = uD + 3.3, this.target[2] = yD;
          const jD = DD.projectWorldPosToViewport(this.target),
            VD = null !== jD && void 0 !== jD ? jD : DD.projectWorldPosToScreenPos(this.target),
            eD = (0, RE.c)({
              x: VD.x,
              y: VD.y,
              text: jD
            }, aD, this.viewport),
            bD = !jD || eD.x !== VD.x || eD.y !== VD.y;
          if (bD && this.touch && eD.y > 55 && (eD.x = Math.min(eD.x, 78)), bD) {
            this.spreadOnEdge(eD);
            const DD = Math.round(180 * Math.atan2((eD.y - 50) / 100 * this.viewport.height, (eD.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(ID) !== DD && (this.shownEdgeDeg.set(ID, DD), FD.marker.style.setProperty("--edgeDeg", 5 * DD + "deg"))
          }
          bD || this.spreadOnScreen(eD);
          const WD = !bD && Math.hypot((eD.x - 50) / 100 * this.viewport.width, (eD.y - 50) / 100 * this.viewport.height) < nD;
          if (this.showFlags(ID, FD.marker, bD, WD), (0, JE.c)(FD.marker, Math.round(100 * eD.x) / 100, Math.round(100 * eD.y) / 100), "frozenFriend" === ED) {
            const ED = cD && !TD ? Math.hypot(cD[0] - sD, cD[2] - yD) : 1 / 0,
              aD = this.runThaw(ID, FD, ED <= kD, SD, CD, mD);
            ED <= kD && (vD = Math.max(vD, aD)), this.drawRing(ID, DD, sD, uD, yD, ED)
          }
        }
        this.showBar(vD), this.turnArrow(DD.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.cW), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(DD, ED, aD, cD, mD, kD) {
        let vD = this.thaw.get(DD);
        vD || (vD = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(DD, vD)), aD && !vD.inRange && (vD.enteredAt = kD);
        let nD = 0;
        var sD;
        (mD && (nD = cD + (kD - this.store.markersAt) / TD * 100), aD && (nD = Math.max(nD, (kD - vD.enteredAt) / TD * 100)), nD = aD || mD ? Math.min(100, Math.max(nD, vD.shownPct)) : 0, aD !== vD.inRange && (vD.inRange = aD, ED.marker.classList.toggle("InRange", aD)), Math.round(nD) !== Math.round(vD.shownPct)) && (null === (sD = ED.meter) || void 0 === sD || sD.style.setProperty("stroke-dashoffset", String(100 - Math.round(nD))));
        vD.shownPct = nD;
        const ID = xE(nD);
        return ED.seconds && ID !== vD.seconds && (vD.seconds = ID, ED.seconds.textContent = ID), nD
      }
      showFlags(DD, ED, aD, cD) {
        const mD = (aD ? 1 : 0) | (cD ? 2 : 0);
        this.shownFlags.get(DD) === mD && this.shownMarkerEls.get(DD) === ED || (this.shownFlags.set(DD, mD), this.shownMarkerEls.set(DD, ED), ED.classList.toggle("AtEdge", aD), ED.classList.toggle("NearCentre", cD))
      }
      spreadOnScreen(DD) {
        const {
          width: ED,
          height: aD
        } = this.viewport;
        for (let cD = 0; cD < 4; cD++) {
          const cD = this.screenPlaced.find((cD => Math.hypot((cD.x - DD.x) / 100 * ED, (cD.y - DD.y) / 100 * aD) < 52));
          if (!cD) break;
          const mD = DD.x >= cD.x ? 1 : -1;
          DD.x = Math.max(2, Math.min(98, cD.x + mD * (60 / ED) * 100))
        }
        this.screenPlaced.push({
          x: DD.x,
          y: DD.y
        })
      }
      spreadOnEdge(DD) {
        const {
          width: ED,
          height: aD
        } = this.viewport, cD = Math.abs(DD.x - 50) / 100 >= Math.abs(DD.y - 50) / 100 - .001 && (DD.x < 10 || DD.x > 90);
        for (let mD = 0; mD < 6; mD++) {
          if (!this.edgePlaced.some((cD => Math.hypot((cD.x - DD.x) / 100 * ED, (cD.y - DD.y) / 100 * aD) < 48))) break;
          cD ? DD.y = Math.min(90, DD.y + 48 / aD * 100) : DD.x = Math.min(90, DD.x + 48 / ED * 100)
        }
        this.edgePlaced.push({
          x: DD.x,
          y: DD.y
        })
      }
      showBar(DD) {
        var ED;
        if (!this.bar) return;
        const aD = Math.round(DD);
        if (aD === this.barShownPct) return;
        const cD = aD >= 0;
        if (cD !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", cD), this.barShownPct = aD, aD < 0) return;
        null === (ED = this.bar.fill) || void 0 === ED || ED.style.setProperty("transform", `scaleX(${aD/100})`);
        const mD = xE(DD);
        this.bar.seconds && mD !== this.barSeconds && (this.barSeconds = mD, this.bar.seconds.textContent = mD)
      }
      keepThawFor(DD) {
        DD !== this.shownCount && (this.shownCount = DD, this.thaw.clear())
      }
      drawRing(DD, ED, aD, cD, mD, TD) {
        var vD;
        const nD = this.rings.get(DD);
        if (!nD) return;
        const sD = TD <= kD;
        nD.group.classList.contains("InRange") !== sD && nD.group.classList.toggle("InRange", sD);
        let ID = "";
        if (TD <= 24) {
          let DD = !1;
          for (let TD = 0; TD <= 40; TD++) {
            const vD = TD / 40 * Math.PI * 2;
            this.target[0] = aD + Math.cos(vD) * kD, this.target[1] = cD + .06, this.target[2] = mD + Math.sin(vD) * kD;
            const nD = ED.projectWorldPosToViewport(this.target);
            nD ? (ID += `${DD?"L":"M"}${nD.x.toFixed(2)} ${nD.y.toFixed(2)}`, DD = !0) : DD = !1
          }
        }
        if ((null === (vD = nD.paths[0]) || void 0 === vD ? void 0 : vD.getAttribute("d")) !== ID)
          for (const kD of nD.paths) kD.setAttribute("d", ID)
      }
      turnArrow(DD) {
        const [ED, aD, cD] = this.store.frozenBy;
        if (!this.arrow || !ED || !this.api.checkValid(this.localPlayerId)) return;
        const mD = this.api.xW(this.localPlayerId),
          kD = Math.round(180 * (Math.atan2(aD - mD[0], cD - mD[2]) - DD) / Math.PI);
        kD !== this.shownArrowDeg && (this.shownArrowDeg = kD, this.arrow.style.transform = `rotate(${kD}deg)`)
      }
    }
    const LE = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      xE = DD => `${Math.max(0,(100-DD)/100*1.5).toFixed(1)}s`;
    aD(879).f.clientTicksPerSecond;
    var iE = aD(39991);
    const zE = "FortsHudActive";
    class fE {
      constructor(DD, ED, aD) {
        this.api = DD, this.localPlayerId = ED, this.store = aD, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = DD => {
          this.element = DD, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = DD => {
          let {
            duration: ED
          } = DD;
          if (!(ED >= 300) || !this.holdsLauncher()) return;
          const aD = performance.now();
          this.firedAt = aD, this.readyAt = aD + ED, this.fireMs = ED
        }, this.onTouchEnd = DD => {
          const ED = DD.changedTouches[0];
          ED && DD.target instanceof HTMLCanvasElement && (this.tap = {
            x: ED.clientX,
            y: ED.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(zE), this.barToken = WD.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const DD = this.element;
        if (!DD) return;
        const ED = performance.now(),
          aD = this.store.self.frozenEndsAt > ED,
          cD = Math.max(0, this.readyAt - ED),
          mD = Math.round(48 * (1 - Math.min(1, cD / this.fireMs))) / 48;
        mD !== this.shownFill && (this.shownFill = mD, DD.style.setProperty("--fortsReload", String(mD)));
        const kD = 0 === cD;
        kD !== this.shownReady && (kD && !1 === this.shownReady && !aD && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = kD, DD.classList.toggle("Ready", kD)), aD !== this.shownFrozen && (this.shownFrozen = aD, DD.classList.toggle("Frozen", aD));
        const TD = (0, iE.b)();
        TD !== this.shownTapAim && (this.shownTapAim = TD, DD.classList.toggle("TapAim", TD)), kD || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const vD = TD && this.tapPlaced && ED < this.tapShownUntil;
        vD !== this.shownTapVisible && (this.shownTapVisible = vD, DD.classList.toggle("TapShown", vD))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const DD = performance.now();
        if (!(this.store.self.frozenEndsAt > DD) && this.holdsLauncher()) {
          if ((0, iE.b)()) {
            if (DD - this.tap.at > 150) return;
            this.placeAtTap()
          }
          DD >= this.readyAt - 50 || DD - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const DD of this.timers.values()) window.clearTimeout(DD);
        WD.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(zE), this.element = null
      }
      holdsLauncher() {
        var DD;
        return "Snowball Launcher" === (null === (DD = this.api.gJ(this.localPlayerId)) || void 0 === DD ? void 0 : DD.name)
      }
      placeAtTap() {
        const DD = this.element;
        DD && (this.tapPlaced = !0, DD.style.setProperty("--fortsTapX", `${this.tap.x}px`), DD.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(DD, ED) {
        const aD = this.element;
        aD && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + ED), aD.classList.remove(DD), aD.offsetWidth, aD.classList.add(DD), window.clearTimeout(this.timers.get(DD)), this.timers.set(DD, window.setTimeout((() => {
          aD.classList.remove(DD)
        }), ED)))
      }
    }
    class lE {
      constructor(DD) {
        this.api = DD, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(DD, ED) {
        const aD = document.createElement("div");
        aD.className = "FortsSplat Froze", aD.hidden = !0;
        for (let mD = 0; mD < 8; mD++) {
          const DD = document.createElement("i");
          DD.style.rotate = 45 * mD + "deg", aD.append(DD)
        }
        const cD = document.createElement("b");
        cD.textContent = "FROZEN!", aD.append(cD), this.root.append(aD), this.splats.push({
          element: aD,
          victimId: DD,
          feet: ED,
          until: performance.now() + 800
        })
      }
      frame(DD) {
        if (0 === this.splats.length) return;
        const ED = performance.now();
        this.splats = this.splats.filter((aD => {
          var cD;
          if (ED >= aD.until) return aD.element.remove(), !1;
          const mD = null !== (cD = this.api.getPositionView(aD.victimId)) && void 0 !== cD ? cD : aD.feet;
          this.target[0] = mD[0], this.target[1] = mD[1] + 1.1, this.target[2] = mD[2];
          const kD = DD.projectWorldPosToViewport(this.target);
          return (0, JE.d)(aD.element, !kD), kD && (0, JE.c)(aD.element, kD.x, kD.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const hE = {
      ...uD.h,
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
    const YE = function(DD, ED, aD, cD) {
      let {
        localPlayerId: mD
      } = cD;
      const kD = new zD;
      let TD = null,
        vD = null,
        uD = null,
        yD = null,
        SD = null;
      return {
        onCreate: DD => {
          TD = new fE(DD, mD, kD), vD = new oE(DD, mD, kD), uD = new lE(DD), yD = new ID.c(DD, hE), SD = (0, sD.S)((0, nD.createElement)(GE, {
            store: kD,
            reticle: TD,
            markers: vD
          }))
        },
        onClose: () => {
          var DD, ED, aD, cD, mD;
          null === (DD = SD) || void 0 === DD || DD(), null === (ED = TD) || void 0 === ED || ED.dispose(), TD = null, null === (aD = vD) || void 0 === aD || aD.dispose(), vD = null, null === (cD = uD) || void 0 === cD || cD.dispose(), uD = null, null === (mD = yD) || void 0 === mD || mD.dispose(), yD = null, kD.dispose()
        },
        onAfterRender: (DD, ED) => {
          var aD, cD, mD, nD;
          null === (aD = TD) || void 0 === aD || aD.frame(), null === (cD = vD) || void 0 === cD || cD.frame(ED), null === (mD = uD) || void 0 === mD || mD.frame(ED), null === (nD = yD) || void 0 === nD || nD.onAfterRender(ED.cameraPosition, function(DD) {
            const ED = DD.round.wire;
            return "round" !== ED[0] ? 0 : "blizzard" === ED[5] || "suddenDeath" === ED[5] ? 1 : .25
          }(kD))
        },
        onPlayerClick: DD => {
          var ED;
          DD === mD && (null === (ED = TD) || void 0 === ED || ED.clicked())
        },
        onReceivedMessageFromServer: (DD, ED) => {
          switch (DD) {
            case "fortsRound":
              kD.receiveRound(ED);
              break;
            case "fortsSelf":
              kD.receiveSelf(ED);
              break;
            case "fortsToast":
              kD.receiveToast(ED);
              break;
            case "fortsIntro":
              kD.receiveIntro(ED);
              break;
            case "fortsHit": {
              var aD, cD;
              const [DD, mD, kD, vD] = ED;
              null === (aD = TD) || void 0 === aD || aD.hit(), null === (cD = uD) || void 0 === cD || cD.add(DD, [mD, kD, vD]);
              break
            }
            case "fortsFrozenBy":
              kD.receiveFrozenBy(ED);
              break;
            case "fortsMarkers":
              kD.receiveMarkers(ED);
              break;
            case "fortsBoard":
              kD.receiveBoard(ED);
              break;
            case "fortsItem":
              kD.receiveItem(ED);
              break;
            case "fortsRoundEnd":
              kD.receiveRoundEnd(ED)
          }
        }
      }
    }
  },
  66197: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      h: () => vD,
      l: () => mD
    });
    const cD = 1 / .6;

    function mD(DD, ED, aD) {
      return {
        at: DD,
        colours: [ED, aD],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const kD = {
      kind: "smokePuff"
    };

    function TD(DD) {
      const [
        [ED, aD, cD],
        [mD, kD, TD]
      ] = DD.colours, [vD, nD] = "number" === typeof DD.alpha ? [DD.alpha, DD.alpha] : DD.alpha, sD = {
        minColor: [ED, aD, cD, vD],
        maxColor: [mD, kD, TD, nD]
      }, ID = [{
        timeFraction: 0,
        ...sD
      }];
      return DD.hold && ID.push({
        timeFraction: DD.hold,
        ...sD
      }), ID.push({
        timeFraction: 1,
        minColor: [ED, aD, cD, 0],
        maxColor: [mD, kD, TD, 0]
      }), ID
    }
    class vD {
      constructor(DD, ED, aD) {
        this.style = DD, this.capacity = ED, this.half = aD, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(DD, ED, aD) {
        var cD;
        let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (aD === this.lastFrame) return !1;
        if (this.lastFrame = aD, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const kD = null !== (cD = this.particles) && void 0 !== cD ? cD : this.make(DD, ED, aD);
        return kD && (kD.moveTo(ED, this.half), kD.emit(mD)), !0
      }
      make(DD, ED, aD) {
        if (aD - this.failedFrame < this.retryFrames && aD >= this.failedFrame) return null;
        const mD = DD.createParticles(function(DD, ED) {
          var aD, mD;
          return {
            texture: null !== (aD = DD.texture) && void 0 !== aD ? aD : DD.soft ? kD : "square_particle",
            capacity: ED,
            minLifeTime: DD.life[0] / cD,
            maxLifeTime: DD.life[1] / cD,
            minEmitPower: DD.power[0] * cD,
            maxEmitPower: DD.power[1] * cD,
            minSize: DD.size[0],
            maxSize: DD.size[1],
            emitRate: 0,
            gravity: [0, DD.lift * cD * cD, 0],
            dir1: [-DD.spread, 1, -DD.spread],
            dir2: [DD.spread, 1, DD.spread],
            colorGradients: DD.ramp ? (mD = DD.ramp, mD.map((DD => {
              let {
                at: ED,
                colours: [
                  [aD, cD, mD],
                  [kD, TD, vD]
                ],
                alpha: nD
              } = DD;
              return {
                timeFraction: ED,
                minColor: [aD, cD, mD, nD],
                maxColor: [kD, TD, vD, nD]
              }
            }))) : TD(DD),
            blendMode: DD.blendMode,
            shrinkFrom: DD.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ED,
          half: this.half
        });
        return mD.isLive() ? (this.retryFrames = 0, this.particles = mD, mD) : (mD.dispose(), this.failedFrame = aD, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66717: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    var cD = aD(104);
    class mD {
      constructor(DD, ED) {
        this.api = DD, this.style = ED, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, cD.isMobile)() ? ED.touch : ED.desktop;
        const {
          half: aD,
          low: mD,
          high: kD
        } = ED.box;
        this.boxHalfExtents = [aD, (kD - mD) / 2, aD]
      }
      onAfterRender(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const aD = performance.now(),
          cD = 0 === this.lastMs ? 0 : Math.min(aD - this.lastMs, 250) / 1e3;
        this.lastMs = aD;
        const {
          half: mD,
          low: kD,
          high: TD
        } = this.style.box, vD = Math.hypot(DD[0] - this.last[0], DD[1] - this.last[1], DD[2] - this.last[2]) > mD;
        if (this.last[0] = DD[0], this.last[1] = DD[1], this.last[2] = DD[2], vD && this.dispose(), (vD || aD >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = aD + 250, this.roofed = this.hasRoof(DD)), !this.api.particlesEnabled()) return void this.dispose();
        const nD = this.tier.perS * ED;
        if (this.roofed || nD <= 0) return void(this.budget = 0);
        const sD = this.at;
        let ID;
        sD[0] = DD[0], sD[1] = DD[1] + (kD + TD) / 2, sD[2] = DD[2], this.system ? (this.budget = Math.min(this.budget + nD * cD, nD / 4), ID = Math.floor(this.budget), this.budget -= ID) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: sD,
          half: this.boxHalfExtents
        }), ID = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), ID > 0 && (this.system.moveTo(sD, this.boxHalfExtents), this.system.emit(ID))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var DD;
        null === (DD = this.system) || void 0 === DD || DD.dispose(), this.system = null
      }
      hasRoof(DD) {
        let [ED, aD, cD] = DD;
        const mD = Math.floor(ED),
          kD = Math.floor(cD);
        let TD = 0;
        for (let vD = Math.floor(aD) + 1; vD <= Math.floor(aD) + this.style.box.high; vD++)
          if (TD = this.api.isSolidToPlayerBlockId(this.api.getBlockId(mD, vD, kD)) ? TD + 1 : 0, TD >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66724: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => uD,
      h: () => nD
    });
    var cD = aD(4700),
      mD = aD(66197);

    function kD(DD, ED, aD, cD) {
      let [mD, kD, TD] = DD;
      return [{
        timeFraction: 0,
        minColor: [mD, kD, TD, 0]
      }, {
        timeFraction: aD,
        minColor: [mD, kD, TD, ED]
      }, {
        timeFraction: cD,
        minColor: [mD, kD, TD, ED]
      }, {
        timeFraction: 1,
        minColor: [mD, kD, TD, 0]
      }]
    }
    const TD = [8, 12],
      vD = .3,
      nD = {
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
          minLifeTime: TD[0] / mD.e,
          maxLifeTime: TD[1] / mD.e,
          minEmitPower: 1.1 * mD.e * .8,
          maxEmitPower: 1.1 * mD.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [vD, -1, vD],
          colorGradients: kD([245, 250, 255], .9, .12, .85),
          blendMode: cD.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      sD = [.9, 1.2],
      ID = [.04, .1],
      uD = {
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
          minLifeTime: sD[0] / mD.e,
          maxLifeTime: sD[1] / mD.e,
          minEmitPower: 14 * mD.e * .9,
          maxEmitPower: 14 * mD.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [ID[0], -1, ID[0]],
          dir2: [ID[1], -1, ID[1]],
          colorGradients: kD([190, 210, 235], .6, .08, .9),
          blendMode: cD.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66401: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => kD
    });
    const cD = new WeakMap;

    function mD(DD) {
      let ED = cD.get(DD);
      return ED || (ED = {
        hidden: DD.hidden,
        x: NaN,
        y: NaN
      }, cD.set(DD, ED)), ED
    }

    function kD(DD, ED) {
      const aD = mD(DD);
      aD.hidden !== ED && (aD.hidden = ED, DD.hidden = ED)
    }

    function TD(DD, ED, aD) {
      const cD = mD(DD);
      cD.x === ED && cD.y === aD || (cD.x = ED, cD.y = aD, DD.style.translate = `${ED}vw ${aD}vh`)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);