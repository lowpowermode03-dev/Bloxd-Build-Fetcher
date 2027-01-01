export const id = 34;
export const ids = [34];
export const modules = {
  40235: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(81);

    function wC(CC, FC) {
      (0, IC.useLayoutEffect)((() => {
        if (!FC) return;
        const zC = document.documentElement.classList;
        return zC.add(CC), () => {
          zC.remove(CC)
        }
      }), [CC, FC])
    }
  },
  66367: (CC, FC, zC) => {
    function IC(CC, FC, zC) {
      var IC;
      const {
        width: wC,
        height: cC
      } = zC, gC = null !== (IC = CC.text) && void 0 !== IC ? IC : CC, yC = (gC.x / 100 - .5) * wC, kC = (gC.y / 100 - .5) * cC, GC = wC / 2 - FC.x;
      if (null !== CC.text && Math.abs(yC) <= GC && kC >= FC.top - cC / 2 && kC <= cC / 2 - FC.bottom) return {
        x: gC.x,
        y: gC.y
      };
      const vC = Math.min(0 === yC ? 1 / 0 : GC / Math.abs(yC), kC > 0 ? (cC / 2 - FC.bottom) / kC : kC < 0 ? (FC.top - cC / 2) / kC : 1 / 0);
      return !Number.isFinite(vC) || vC < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + yC * vC / wC * 100,
        y: 50 + kC * vC / cC * 100
      }
    }
    zC.d(FC, {
      c: () => IC
    })
  },
  66697: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => Fz
    });
    let IC = function(CC) {
      return CC[CC.Info = 0] = "Info", CC[CC.Own = 1] = "Own", CC[CC.Present = 2] = "Present", CC[CC.Urgent = 3] = "Urgent", CC
    }({});
    const wC = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      cC = 2.5,
      gC = 1500,
      yC = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var kC = zC(81),
      GC = zC(5129),
      vC = zC(66452),
      pC = zC(66460),
      nC = zC(1420),
      MC = zC.n(nC),
      NC = zC(43102),
      iC = zC(1598),
      tC = zC(7477),
      JC = zC(1981),
      fC = zC(40235),
      UC = zC(43119),
      SC = zC(37),
      PC = zC(53),
      WC = zC(66023);
    const VC = 180,
      aC = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function HC(CC, FC, zC) {
      const [, , ...IC] = CC;
      return [FC, zC, ...IC]
    }

    function RC(CC, FC, zC, wC) {
      const cC = {
        wire: FC,
        key: zC,
        at: wC,
        until: wC + FC[3]
      };
      if ("big" === FC[0]) {
        if (FC[5] === IC.Urgent || wC - CC.lastBigAt >= 15e3) {
          const {
            big: FC
          } = CC;
          return bC({
            ...null !== FC && FC.until - wC > FC.wire[3] / 2 && FC.wire[5] !== IC.Urgent ? OC(CC, {
              ...FC,
              at: wC,
              wire: HC(FC.wire, "plate", FC.wire[1])
            }, wC) : CC,
            big: cC,
            lastBigAt: wC
          }, wC)
        }
        return bC(OC(CC, {
          ...cC,
          wire: HC(FC, "plate", FC[1])
        }, wC), wC)
      }
      return bC(OC(CC, cC, wC), wC)
    }

    function OC(CC, FC, zC) {
      const IC = JSON.stringify(FC.wire[1]),
        wC = CC.waiting.filter((CC => JSON.stringify(CC.wire[1]) !== IC)),
        cC = FC.wire[5],
        gC = wC.findIndex((CC => CC.wire[5] < cC)),
        yC = -1 === gC ? [...wC, FC] : [...wC.slice(0, gC), FC, ...wC.slice(gC)];
      if (yC.length > 4) {
        const CC = yC[yC.length - 1].wire[5];
        yC.splice(yC.findIndex((FC => FC.wire[5] === CC)), 1)
      }
      const {
        plate: kC
      } = CC, GC = null !== kC && kC.until > zC ? {
        ...kC,
        until: Math.max(zC, Math.min(kC.until, CC.plateShownAt + 1800))
      } : kC;
      return {
        ...CC,
        plate: GC,
        waiting: yC
      }
    }

    function bC(CC, FC) {
      let zC = CC;
      if (zC.big && FC >= zC.big.until + VC && (zC = {
          ...zC,
          big: null
        }), zC.plate && FC < zC.plate.until + VC) return zC;
      const IC = zC.waiting.filter((CC => FC - CC.at < 8e3));
      if (0 === IC.length) return null === zC.plate && 0 === zC.waiting.length ? zC : {
        ...zC,
        plate: null,
        waiting: []
      };
      const [wC, ...cC] = IC, gC = cC.length > 0 ? Math.min(wC.wire[3], 1800) : wC.wire[3];
      return {
        ...zC,
        plate: {
          ...wC,
          until: FC + gC
        },
        plateShownAt: FC,
        waiting: cC
      }
    }

    function xC(CC) {
      const FC = [CC.big, CC.plate].filter((CC => null !== CC)).map((CC => CC.until + VC));
      return FC.length > 0 ? Math.min(...FC) : null
    }
    const ZC = "fortsRoundChanged",
      EC = "fortsSelfChanged",
      QC = "fortsToastChanged",
      DC = "fortsMarkersChanged",
      uC = "fortsRoundEndChanged",
      qC = "fortsFrozenByChanged",
      dC = "fortsItemChanged",
      hC = "fortsBoardChanged",
      TC = "fortsIntroChanged",
      BC = ["", !1, 0, 0, [], null],
      XC = "snowballFortsHintsSeen";

    function mC() {
      var CC;
      return null !== (CC = PC.k.getItem(XC)) && void 0 !== CC ? CC : []
    }

    function LC(CC) {
      const FC = lC(CC),
        zC = mC();
      FC && !zC.includes(FC) && PC.k.setItem(XC, [...zC, FC])
    }

    function lC(CC) {
      var FC;
      const zC = CC[1][0];
      return null !== (FC = wC.find((CC => CC === zC))) && void 0 !== FC ? FC : null
    }
    class eC {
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
        }, this.toasts = aC, this.intro = {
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
          wire: BC,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(CC) {
        const FC = "round" === CC[0] && "starting" !== CC[5] ? (0, WC.e)(CC[4], this.round.endsAt) : 0;
        this.round = {
          wire: CC,
          endsAt: FC,
          move: this.lineMove(CC)
        }, "round" === CC[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === CC[0] && this.receiveBoard(BC), SC.k.sp(ZC, this.round, !0)
      }
      lineMove(CC) {
        const FC = this.round.wire;
        if ("round" !== CC[0] || "starting" === CC[5]) return null;
        if ("round" !== FC[0] || "starting" === FC[5] || FC[2] === CC[2]) return this.round.move;
        const zC = CC[2] - FC[2],
          IC = zC > 0 ? "Ice" : "Snow",
          wC = Math.abs(zC),
          cC = performance.now(),
          gC = this.round.move,
          yC = (null === gC || void 0 === gC ? void 0 : gC.gainer) === IC && cC - this.moveAt < 100;
        return this.moveAt = cC, {
          gainer: IC,
          rows: yC ? gC.rows + wC : wC,
          key: ++this.moveKey
        }
      }
      receiveSelf(CC) {
        let [, , FC, zC, IC] = CC;
        const wC = performance.now(),
          cC = this.self.frozenEndsAt > wC;
        this.self = {
          frozenEndsAt: FC > 0 ? wC + FC : 0,
          frozenMs: FC > 0 ? cC ? this.self.frozenMs : FC : 1,
          thawing: zC,
          protectedEndsAt: IC > 0 ? wC + IC : 0
        }, SC.k.sp(EC, this.self, !0)
      }
      receiveToast(CC) {
        const FC = this.unseenOnly(CC);
        FC && this.setToasts(RC(this.toasts, FC, ++this.toastKey, performance.now()))
      }
      receiveIntro(CC) {
        let [FC, zC, IC, wC] = CC;
        this.intro = {
          map: FC,
          isNew: zC,
          modifier: IC,
          key: this.intro.key + 1,
          until: performance.now() + wC
        }, SC.k.sp(TC, this.intro, !0)
      }
      receiveMarkers(CC) {
        this.markers = CC, this.markersAt = performance.now(), SC.k.sp(DC, this.markers, !0)
      }
      receiveRoundEnd(CC) {
        const FC = "roundEnd" === CC[0] ? performance.now() + CC[6] : 0;
        this.roundEnd = {
          wire: CC,
          key: this.roundEnd.key + 1,
          closesAt: FC
        }, SC.k.sp(uC, this.roundEnd, !0)
      }
      receiveItem(CC) {
        let [FC, zC, IC, wC] = CC;
        this.item = {
          item: FC,
          charges: zC,
          endsAt: performance.now() + IC,
          ms: Math.max(1, wC)
        }, SC.k.sp(dC, this.item, !0)
      }
      receiveBoard(CC) {
        this.board = {
          wire: CC,
          startsAt: (0, WC.e)(CC[2], this.board.startsAt)
        }, SC.k.sp(hC, this.board, !0)
      }
      receiveFrozenBy(CC) {
        this.frozenBy = CC, SC.k.sp(qC, this.frozenBy, !0)
      }
      unseenOnly(CC) {
        const FC = lC(CC);
        return FC && mC().includes(FC) ? "warmGot" === FC ? HC(CC, CC[0], ["warmReady"]) : null : CC
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(CC) {
        var FC;
        window.clearTimeout(this.toastTimer);
        const {
          plate: zC
        } = CC;
        zC && zC.key !== (null === (FC = this.toasts.plate) || void 0 === FC ? void 0 : FC.key) && LC(zC.wire), CC !== this.toasts && (this.toasts = CC, SC.k.sp(QC, this.toasts, !0));
        const IC = xC(CC);
        null !== IC && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(bC(this.toasts, performance.now()))
        }), Math.max(0, IC - performance.now())))
      }
    }
    const sC = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      jC = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      KC = {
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
      YC = {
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
      rC = {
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
      AC = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      oC = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function CF(CC) {
      return CC.length > 12 ? `${CC.slice(0,12)}\u2026` : CC
    }

    function FF(CC, FC) {
      switch (FC[0]) {
        case "countdown":
          return {
            title: String(FC[1]), detail: ""
          };
        case "momentSoon":
          return {
            title: CC(YC[FC[1]].title), detail: CC("snowballFortsHud:toastMomentSoon", {
              seconds: FC[2]
            })
          };
        case "moment":
          return {
            title: CC(YC[FC[1]].title), detail: CC(YC[FC[1]].detail)
          };
        case "modifier": {
          const zC = KC[FC[1]];
          return {
            title: CC("snowballFortsHud:toastModifier", {
              name: CC(zC.name)
            }),
            detail: CC(zC.detail)
          }
        }
        case "streakLost":
        case "streakStopped":
          return {
            title: CC("streakLost" === FC[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: CC("snowballFortsHud:toastStreakEnded", {
              by: CF(FC[1]),
              name: CF(FC[2]),
              rows: FC[3]
            })
          };
        case "streakYou":
          return {
            title: CC("snowballFortsHud:toastStreakYou", {
              count: FC[1]
            }), detail: CC("snowballFortsHud:toastStreakYouDetail")
          };
        case "crateDrop":
          return {
            title: FC[1] ? CC("snowballFortsHud:toastCrateFor", {
              team: CC(sC[FC[1]])
            }) : CC("snowballFortsHud:toastCrateDrop"), detail: CC(FC[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
          };
        case "alreadyHaveItem":
          return {
            title: CC("snowballFortsHud:toastAlreadyHaveItem", {
              item: CC(jC[FC[1]])
            }), detail: CC("snowballFortsHud:toastLeaveForTeammate")
          };
        case "itemRanOut":
        case "itemLost":
        case "itemEmpty":
          return {
            title: CC(AC[FC[0]], {
              item: CC(jC[FC[1]])
            }), detail: ""
          };
        case "enemyHasItem":
          return {
            title: CC("snowballFortsHud:toastEnemyHasItem", {
              name: CF(FC[1]),
              item: CC(jC[FC[2]])
            }), detail: CC("snowballFortsHud:toastFreezeBeforeUse")
          };
        case "mistletoeThawed":
          return {
            title: 1 === FC[1] ? CC("snowballFortsHud:toastMistletoeThawedOne") : CC("snowballFortsHud:toastMistletoeThawedMany", {
              count: FC[1]
            }), detail: CC("snowballFortsHud:toastTeamwork")
          };
        case "presentFor":
          return FC[2] ? {
            title: CC("snowballFortsHud:toastPresentForYou"),
            detail: CC("snowballFortsHud:toastPresentGrab", {
              rows: FC[3]
            })
          } : {
            title: CC("snowballFortsHud:toastPresentFor", {
              team: CC(sC[FC[1]])
            }),
            detail: CC("snowballFortsHud:toastPresentHeadStart")
          };
        case "gotPresent":
          return {
            title: CC("snowballFortsHud:toastGotPresent"), detail: CC("snowballFortsHud:toastPresentMoves", {
              rows: FC[1]
            })
          };
        case "almostThere":
          return {
            title: CC("snowballFortsHud:toastAlmostThere"), detail: CC("snowballFortsHud:toastPushInto", {
              team: CC(sC[FC[1]])
            })
          };
        case "thawedYou":
        case "warmThawedYou":
        case "mistletoeThawedYou":
        case "youThawed":
        case "yourWarmThawed": {
          const [zC, IC] = oC[FC[0]];
          return {
            title: CC(zC, {
              name: CF(FC[1])
            }),
            detail: CC(IC)
          }
        }
        default: {
          const [zC, IC] = rC[FC[0]];
          return {
            title: CC(zC),
            detail: IC ? CC(IC) : ""
          }
        }
      }
    }

    function zF(CC, FC) {
      let [, , zC, IC, wC, , , , , , cC] = FC;
      if (!zC) return "suddenDeathTime" === cC ? CC("snowballFortsHud:decidedLevel") : "";
      const gC = CC(sC[zC]),
        yC = CC(sC["Ice" === zC ? "Snow" : "Ice"]),
        kC = "Ice" === zC ? IC : wC - IC;
      switch (cC) {
        case "fort":
          return CC("snowballFortsHud:decidedFort", {
            team: gC,
            loser: yC
          });
        case "ground":
          return CC("snowballFortsHud:decidedGround", {
            team: gC,
            won: kC,
            lost: wC - kC
          });
        case "suddenDeath":
          return CC("snowballFortsHud:decidedSuddenDeath", {
            team: gC
          });
        case "suddenDeathTime":
          return CC("snowballFortsHud:decidedSuddenDeathTime", {
            team: gC
          });
        case "teamLeft":
          return CC("snowballFortsHud:decidedTeamLeft", {
            team: gC,
            loser: yC
          });
        default:
          return CC("snowballFortsHud:teamWins", {
            team: gC
          })
      }
    }
    var IF = zC(1449);

    function wF(CC) {
      let {
        className: FC
      } = CC;
      return (0, IF.jsx)("svg", {
        className: FC,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, IF.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((CC => (0, IF.jsxs)("g", {
            transform: `rotate(${CC})`,
            children: [(0, IF.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, IF.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, IF.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, CC)))
        })
      })
    }

    function cF(CC) {
      let {
        className: FC
      } = CC;
      return (0, IF.jsxs)("svg", {
        className: FC,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, IF.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, IF.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, IF.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, IF.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, IF.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, IF.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, IF.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function gF(CC) {
      let {
        className: FC
      } = CC;
      return (0, IF.jsxs)("svg", {
        className: FC,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, IF.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, IF.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, IF.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, IF.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function yF(CC) {
      let {
        className: FC
      } = CC;
      return (0, IF.jsx)("svg", {
        className: FC,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, IF.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const kF = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      GF = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      vF = (0, kC.memo)((function(CC) {
        let {
          store: FC
        } = CC;
        const {
          t: zC
        } = (0, iC.D)(), IC = (0, JC.g)(uC, FC.roundEnd), wC = Math.max(0, Math.ceil((0, UC.d)(IC.closesAt))), {
          wire: cC
        } = IC, gC = "roundEnd" === cC[0];
        if ((0, fC.b)("FortsStateRoundOver", gC), !gC) return null;
        const [, yC, kC, GC, vC, pC, , nC, NC, tC] = cC, SC = zF(zC, cC);
        return (0, IF.jsxs)("div", {
          className: MC()("FortsRoundEnd", `Result-${yC}`, kC && `Winner-${kC}`),
          children: [(0, IF.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, IF.jsx)("div", {
              className: "FortsRibbon",
              children: (0, IF.jsx)("span", {
                children: zC(kF[yC])
              })
            })
          }), SC && (0, IF.jsx)("div", {
            className: "FortsRoundEndSub",
            children: SC
          }), (0, IF.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, IF.jsx)(wF, {
              className: "FortsRoundEndCrest Ice"
            }), (0, IF.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, IF.jsx)("i", {
                style: {
                  width: GC / vC * 100 + "%"
                }
              }), (0, IF.jsx)("b", {
                style: {
                  left: GC / vC * 100 + "%"
                }
              })]
            }), (0, IF.jsx)(cF, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, IF.jsx)("div", {
            className: "FortsRoundEndYou",
            children: zC("snowballFortsHud:youStats", {
              freezes: NC,
              thaws: tC
            })
          }), pC.length > 0 && (0, IF.jsx)("div", {
            className: "FortsAwards",
            children: pC.map((CC => {
              let [FC, IC, wC, cC] = CC;
              return (0, IF.jsxs)("div", {
                className: MC()("FortsAward", `Team-${cC}`),
                children: [(0, IF.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: zC(GF[FC].title)
                }), (0, IF.jsx)("div", {
                  className: MC()("FortsAwardName", {
                    Long: IC.length > 14
                  }),
                  children: IC
                }), (0, IF.jsx)("div", {
                  className: "FortsAwardValue",
                  children: zC(GF[FC].count, {
                    count: wC
                  })
                })]
              }, FC)
            }))
          }), (0, IF.jsxs)("div", {
            className: "FortsNextRound",
            children: [zC("snowballFortsHud:toLobby", {
              seconds: wC
            }), nC && (0, IF.jsx)("b", {
              children: zC("snowballFortsHud:nextMap", {
                map: nC
              })
            })]
          })]
        }, IC.key)
      }));
    var pF = zC(29),
      nF = zC(1930);
    const MF = {
      gift: {
        Icon: gF,
        fill: "Gold"
      },
      crate: {
        Icon: function(CC) {
          let {
            className: FC
          } = CC;
          return (0, IF.jsxs)("svg", {
            className: FC,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, IF.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, IF.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, IF.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, IF.jsx)("rect", {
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
        Icon: function(CC) {
          let {
            className: FC
          } = CC;
          return (0, IF.jsxs)("svg", {
            className: FC,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, IF.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, IF.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, IF.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, IF.jsx)("path", {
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
        Icon: function(CC) {
          let {
            className: FC
          } = CC;
          return (0, IF.jsxs)("svg", {
            className: FC,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, IF.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, IF.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, IF.jsx)("path", {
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
        Icon: function(CC) {
          let {
            className: FC
          } = CC;
          return (0, IF.jsxs)("svg", {
            className: FC,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, IF.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, IF.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, IF.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, IF.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, IF.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, IF.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, IF.jsx)("circle", {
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
        Icon: function(CC) {
          let {
            className: FC
          } = CC;
          return (0, IF.jsxs)("svg", {
            className: FC,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, IF.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, IF.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, IF.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, IF.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, IF.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, IF.jsx)("circle", {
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
        Icon: function(CC) {
          let {
            className: FC
          } = CC;
          return (0, IF.jsxs)("svg", {
            className: FC,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, IF.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, IF.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: wF,
        fill: "Ice"
      },
      snowman: {
        Icon: cF,
        fill: "Ice"
      },
      star: {
        Icon: yF,
        fill: "Pine"
      },
      wall: {
        Icon: function(CC) {
          let {
            className: FC
          } = CC;
          return (0, IF.jsxs)("svg", {
            className: FC,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, IF.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, IF.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function NF(CC) {
      let {
        icon: FC,
        className: zC
      } = CC;
      if (!FC || !(FC in MF)) return null;
      const {
        Icon: IC,
        fill: wC
      } = MF[FC];
      return (0, IF.jsx)("div", {
        className: `FortsBadge Fill-${wC}${zC?` ${zC}`:""}`,
        children: (0, IF.jsx)(IC, {})
      })
    }
    const iF = "snowballFortsIntroShown";

    function tF(CC) {
      var FC;
      const zC = (0, JC.g)(TC, CC.intro),
        [IC, wC] = (0, kC.useState)(null);
      (0, kC.useEffect)((() => {
        var CC;
        const FC = performance.now();
        if (zC.until <= FC) return;
        const IC = null !== (CC = PC.k.getItem(iF)) && void 0 !== CC ? CC : 0;
        PC.k.setItem(iF, IC + 1);
        const cC = IC < 3;
        wC({
          view: zC,
          card: cC,
          until: cC ? FC + 11e3 : zC.until,
          closableAt: FC + 1e3
        })
      }), [zC]);
      return {
        shown: PF(null !== (FC = null === IC || void 0 === IC ? void 0 : IC.until) && void 0 !== FC ? FC : 0) ? IC : null,
        close: (0, kC.useCallback)((() => {
          wC(null)
        }), [])
      }
    }

    function JF(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC
      } = (0, iC.D)();
      return (0, IF.jsxs)(IF.Fragment, {
        children: [FC.map, FC.isNew && (0, IF.jsx)("span", {
          className: "FortsNewMap",
          children: zC("clientGameLobby:new")
        }), FC.modifier && `${FC.map?" \xb7 ":""}${zC(KC[FC.modifier].name)}`]
      })
    }

    function fF(CC) {
      var FC, zC;
      let {
        shown: IC,
        team: wC,
        close: cC
      } = CC;
      const {
        t: gC
      } = (0, iC.D)(), {
        isTouchScreen: yC
      } = (0, pF.q)(["isTouchScreen"]), GC = (0, nF.C)(), [vC, pC] = (0, kC.useState)(null), {
        top: nC
      } = (0, tC.cb)(vC), NC = null !== (FC = null === IC || void 0 === IC ? void 0 : IC.card) && void 0 !== FC && FC;
      (0, fC.b)("FortsStateIntro", NC);
      const JC = null !== (zC = null === IC || void 0 === IC ? void 0 : IC.closableAt) && void 0 !== zC ? zC : 0;
      if ((0, kC.useEffect)((() => {
          if (!NC) return;
          const CC = () => {
            performance.now() >= JC && cC()
          };
          return window.addEventListener("pointerdown", CC, !0), () => {
            window.removeEventListener("pointerdown", CC, !0)
          }
        }), [NC, JC, cC]), !NC || !IC) return null;
      const UC = Boolean(IC.view.map || IC.view.modifier);
      return (0, IF.jsxs)("div", {
        ref: pC,
        className: MC()("FortsIntro", `Team-${wC}`),
        style: null === nC ? void 0 : {
          top: `max(${nC}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [UC && (0, IF.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, IF.jsx)(JF, {
            view: IC.view
          })
        }), (0, IF.jsx)("div", {
          className: "FortsIntroLead",
          children: gC("snowballFortsHud:youreOn")
        }), (0, IF.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === wC ? (0, IF.jsx)(wF, {
            className: "FortsIntroCrest"
          }) : (0, IF.jsx)(cF, {
            className: "FortsIntroCrest"
          }), gC(sC[wC])]
        }), (0, IF.jsx)("div", {
          className: "FortsIntroGoal",
          children: gC("snowballFortsHud:introGoal")
        }), (0, IF.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, IF.jsx)(SF, {
            icon: "snowflake",
            text: gC("snowballFortsHud:stepThrow")
          }), (0, IF.jsx)(SF, {
            icon: "wall",
            text: gC("snowballFortsHud:stepBuild")
          }), (0, IF.jsx)(SF, {
            icon: "snowman",
            text: gC("snowballFortsHud:stepThaw")
          })]
        }), !GC && (0, IF.jsx)("div", {
          className: "FortsIntroClose",
          children: gC(yC ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, IC.view.key)
    }

    function UF(CC) {
      let {
        shown: FC,
        team: zC
      } = CC;
      const {
        t: IC
      } = (0, iC.D)();
      if (!FC || FC.card) return null;
      const wC = Boolean(FC.view.map || FC.view.modifier);
      return (0, IF.jsxs)("div", {
        className: MC()("FortsTeamChip", `Team-${zC}`),
        children: ["Ice" === zC ? (0, IF.jsx)(wF, {
          className: "FortsTeamChipCrest"
        }) : (0, IF.jsx)(cF, {
          className: "FortsTeamChipCrest"
        }), (0, IF.jsx)("b", {
          children: IC(sC[zC])
        }), wC && (0, IF.jsx)("span", {
          children: (0, IF.jsx)(JF, {
            view: FC.view
          })
        })]
      }, FC.view.key)
    }

    function SF(CC) {
      let {
        icon: FC,
        text: zC
      } = CC;
      return (0, IF.jsxs)("div", {
        className: "FortsStep",
        children: [(0, IF.jsx)(NF, {
          icon: FC,
          className: "FortsStepBadge"
        }), (0, IF.jsx)("span", {
          children: zC
        })]
      })
    }

    function PF(CC) {
      const [, FC] = (0, kC.useState)(0);
      return (0, kC.useEffect)((() => {
        const zC = CC - performance.now();
        if (zC <= 0) return;
        const IC = window.setTimeout((() => {
          FC((CC => CC + 1))
        }), zC);
        return () => {
          window.clearTimeout(IC)
        }
      }), [CC]), CC > performance.now()
    }
    var WF = zC(66025),
      VF = zC(66033);

    function aF(CC) {
      let {
        store: FC,
        roundOver: zC
      } = CC;
      const {
        t: IC
      } = (0, iC.D)(), {
        wire: wC,
        startsAt: cC
      } = (0, JC.g)(hC, FC.board), [gC, yC, , kC, , GC] = wC, vC = kC > 0;
      return !gC || zC && !vC ? null : (0, IF.jsx)(WF.d, {
        status: (0, IF.jsx)(VF.g, {
          waiting: vC,
          waitingFor: kC,
          startsAt: cC,
          lead: (0, IF.jsxs)(IF.Fragment, {
            children: [gC, yC && (0, IF.jsx)("span", {
              className: "FortsNewMap",
              children: IC("clientGameLobby:new")
            })]
          }),
          children: GC ? (0, IF.jsx)(RF, {
            prize: GC
          }) : void 0
        }),
        cards: null
      })
    }

    function HF(CC) {
      let {
        store: FC
      } = CC;
      const {
        t: zC
      } = (0, iC.D)(), IC = (0, JC.g)(hC, FC.board).wire[4];
      return 0 === IC.length ? null : (0, IF.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, IF.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, IF.jsx)(yF, {
            className: "FortsStarBoardIcon"
          }), zC("snowballFortsHud:starBoard")]
        }), IC.map(((CC, FC) => {
          let [zC, IC] = CC;
          return (0, IF.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, IF.jsx)("b", {
              children: FC + 1
            }), (0, IF.jsx)("span", {
              children: zC
            }), (0, IF.jsxs)("em", {
              children: ["\u2b50 ", IC]
            })]
          }, zC)
        })), (0, IF.jsx)("div", {
          className: "FortsStarBoardHint",
          children: zC("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function RF(CC) {
      let {
        prize: [FC, zC]
      } = CC;
      const {
        t: IC
      } = (0, iC.D)();
      return FC >= zC ? (0, IF.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, IF.jsx)(gF, {
          className: "FortsPrizeIcon"
        }), IC("snowballFortsHud:prizeEarned")]
      }) : (0, IF.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, IF.jsx)(gF, {
          className: "FortsPrizeIcon"
        }), (0, IF.jsx)("span", {
          children: IC("snowballFortsHud:prizeGoal", {
            target: zC
          })
        }), (0, IF.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, IF.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, IF.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: FC / zC * 100 + "%"
              }
            })
          }), (0, IF.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [FC, "/", zC]
          })]
        })]
      })
    }
    const OF = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function bF(CC) {
      let {
        store: FC
      } = CC;
      const {
        t: zC
      } = (0, iC.D)(), IC = (0, JC.g)(dC, FC.item), wC = (0, UC.d)(IC.endsAt);
      if (!IC.item || wC <= 0) return null;
      const cC = yC[IC.item];
      return (0, IF.jsxs)("div", {
        className: MC()("FortsItemChip", `Item-${IC.item}`),
        children: [(0, IF.jsx)(NF, {
          icon: IC.item,
          className: "FortsItemBadge"
        }), (0, IF.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, IF.jsxs)("div", {
            className: "FortsItemName",
            children: [zC(jC[IC.item]), cC > 0 && (0, IF.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: cC
              }, ((CC, FC) => (0, IF.jsx)("i", {
                className: MC()({
                  Spent: FC >= IC.charges
                })
              }, FC)))
            })]
          }), (0, IF.jsx)("div", {
            className: "FortsItemHint",
            children: zC(OF[IC.item])
          }), (0, IF.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, IF.jsx)("i", {
              style: {
                animationDuration: `${IC.ms}ms`,
                animationDelay: `${Math.round(1e3*wC-IC.ms)}ms`
              }
            })
          })]
        })]
      }, `${IC.item}${IC.endsAt}`)
    }
    const xF = (0, kC.forwardRef)((function(CC, FC) {
        let {
          item: zC
        } = CC;
        const {
          t: IC
        } = (0, iC.D)(), {
          Icon: wC,
          fill: cC
        } = MF[zC && zC in MF ? zC : "crate"];
        return (0, IF.jsxs)("div", {
          ref: FC,
          className: "FortsMarker Kind-crate",
          children: [(0, IF.jsx)("div", {
            className: `FortsCrateBadge Fill-${cC}`,
            children: (0, IF.jsx)(wC, {
              className: "FortsMarkerIcon"
            })
          }), (0, IF.jsx)("span", {
            children: IC(zC && zC in jC ? jC[zC] : "snowballFortsHud:grab")
          })]
        })
      })),
      ZF = "--fortsTopBarBottom",
      EF = 2 * Math.PI * 15;

    function QF(CC) {
      let {
        store: FC,
        reticle: zC,
        markers: IC
      } = CC;
      const wC = (0, JC.g)(ZC, FC.round),
        cC = (0, JC.g)(EC, FC.self),
        gC = (0, JC.g)(QC, FC.toasts),
        yC = (0, JC.g)(DC, FC.markers),
        kC = (0, JC.g)(qC, FC.frozenBy),
        GC = "roundEnd" === (0, JC.g)(uC, FC.roundEnd).wire[0],
        vC = "round" === wC.wire[0] ? wC.wire[1] : null,
        pC = tF(FC);
      return (0, IF.jsxs)(IF.Fragment, {
        children: [(0, IF.jsx)(TF, {
          wire: yC,
          markers: IC
        }), (0, IF.jsx)(hF, {
          self: cC,
          frozenByName: kC[0],
          markers: IC
        }), (0, IF.jsx)(dF, {
          reticle: zC
        }), vC && (0, IF.jsx)(fF, {
          shown: pC.shown,
          team: vC,
          close: pC.close
        }), (0, IF.jsx)(vF, {
          store: FC
        }), (0, IF.jsx)(BF, {
          toast: gC.big,
          className: "FortsBig"
        }), !GC && (0, IF.jsx)(DF, {
          round: wC,
          markers: IC,
          intro: pC.shown
        }), !vC && (0, IF.jsx)(aF, {
          store: FC,
          roundOver: GC
        }), !vC && !GC && (0, IF.jsx)(HF, {
          store: FC
        }), (0, IF.jsxs)(NC.e, {
          children: [(0, IF.jsx)(bF, {
            store: FC
          }), (0, IF.jsx)(BF, {
            toast: gC.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const DF = (0, kC.memo)((function(CC) {
      let {
        round: FC,
        markers: zC,
        intro: IC
      } = CC;
      const {
        t: wC
      } = (0, iC.D)(), [cC, gC] = (0, kC.useState)(null), {
        top: yC
      } = (0, tC.cb)(cC), GC = "round" === FC.wire[0] ? FC.wire[5] : null;
      if ((0, kC.useLayoutEffect)((() => {
          if (!cC) return;
          const CC = cC.querySelector(".FortsClock"),
            FC = () => {
              var FC, IC;
              const wC = (null !== CC && void 0 !== CC ? CC : cC).getBoundingClientRect().bottom;
              zC.setTopBarBottom(wC), zC.refreshRootFont();
              const gC = null !== (FC = null === (IC = cC.offsetParent) || void 0 === IC ? void 0 : IC.getBoundingClientRect().top) && void 0 !== FC ? FC : 0;
              document.documentElement.style.setProperty(ZF, `${Math.ceil(wC-gC)}px`)
            };
          FC();
          const IC = new ResizeObserver(FC);
          return IC.observe(cC), null === CC || void 0 === CC || CC.addEventListener("transitionend", FC), CC && IC.observe(CC), () => {
            IC.disconnect(), null === CC || void 0 === CC || CC.removeEventListener("transitionend", FC), zC.setTopBarBottom(0), document.documentElement.style.removeProperty(ZF)
          }
        }), [cC, yC, GC, zC]), "round" !== FC.wire[0]) return null;
      const [, vC, pC, nC, , NC] = FC.wire, JC = pC / nC * 100;
      return (0, IF.jsxs)("div", {
        ref: gC,
        className: MC()("FortsTopBar", `You-${vC}`, `Phase-${NC}`),
        style: null === yC ? void 0 : {
          top: yC
        },
        children: [(0, IF.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, IF.jsx)(wF, {
            className: "FortsCrestIcon"
          }), (0, IF.jsx)("span", {
            children: wC("snowballFortsHud:ice")
          }), "Ice" === vC && (0, IF.jsx)("em", {
            children: wC("snowballFortsHud:you")
          })]
        }), (0, IF.jsx)(uF, {
          team: "Ice",
          rows: pC,
          leading: 2 * pC > nC,
          move: FC.move
        }), (0, IF.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, IF.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${JC}%`
            }
          }), (0, IF.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${JC}%`
            }
          }, pC)]
        }), (0, IF.jsx)(uF, {
          team: "Snow",
          rows: nC - pC,
          leading: 2 * pC < nC,
          move: FC.move
        }), (0, IF.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, IF.jsx)(cF, {
            className: "FortsCrestIcon"
          }), (0, IF.jsx)("span", {
            children: wC("snowballFortsHud:snow")
          }), "Snow" === vC && (0, IF.jsx)("em", {
            children: wC("snowballFortsHud:you")
          })]
        }), (0, IF.jsx)(qF, {
          round: FC
        }), (0, IF.jsx)(UF, {
          shown: IC,
          team: vC
        })]
      })
    }));

    function uF(CC) {
      var FC, zC;
      let {
        team: IC,
        rows: wC,
        leading: cC,
        move: gC
      } = CC;
      const yC = (null === gC || void 0 === gC ? void 0 : gC.gainer) === IC ? gC : null,
        [GC, vC] = (0, kC.useState)(null !== (FC = null === yC || void 0 === yC ? void 0 : yC.key) && void 0 !== FC ? FC : 0),
        pC = null !== yC && yC.key !== GC;
      return (0, IF.jsxs)("div", {
        className: MC()("FortsRowsHeld", IC, {
          Leading: cC
        }),
        children: [(0, IF.jsx)("b", {
          className: MC()({
            Gained: pC
          }),
          children: wC
        }, `rows${null!==(zC=null===yC||void 0===yC?void 0:yC.key)&&void 0!==zC?zC:0}`), pC && (0, IF.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            vC(yC.key)
          },
          children: ["+", yC.rows]
        }, `gain${yC.key}`)]
      })
    }

    function qF(CC) {
      let {
        round: FC
      } = CC;
      const {
        t: zC
      } = (0, iC.D)(), IC = Math.max(0, Math.ceil((0, UC.d)(FC.endsAt)));
      if ("round" !== FC.wire[0]) return null;
      const wC = FC.wire[5],
        cC = "starting" === wC ? Math.ceil(FC.wire[4] / 1e3) : IC,
        gC = "starting" !== wC && IC <= 10;
      return (0, IF.jsxs)("div", {
        className: MC()("FortsClock", {
          Urgent: gC
        }),
        children: ["blizzard" === wC && (0, IF.jsx)("span", {
          className: "FortsClockTag",
          children: zC("snowballFortsHud:blizzard")
        }), "suddenDeath" === wC && (0, IF.jsx)("span", {
          className: "FortsClockTag",
          children: zC("snowballFortsHud:suddenDeath")
        }), (0, IF.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(cC / 60), ":", String(cC % 60).padStart(2, "0")]
        }, gC ? cC : "time")]
      })
    }
    const dF = (0, kC.memo)((function(CC) {
      let {
        reticle: FC
      } = CC;
      return (0, IF.jsxs)("div", {
        className: "FortsReticle",
        ref: FC.bindElement,
        children: [(0, IF.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, IF.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, IF.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: EF
            }
          }), (0, IF.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, IF.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, IF.jsx)(wF, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function hF(CC) {
      let {
        self: FC,
        frozenByName: zC,
        markers: IC
      } = CC;
      const {
        t: wC
      } = (0, iC.D)(), cC = (0, UC.d)(FC.frozenEndsAt), gC = 0 !== FC.frozenEndsAt && cC > 0, yC = (0, UC.d)(FC.protectedEndsAt) > 0 && 0 !== FC.protectedEndsAt;
      return (0, fC.b)("FortsStateFrozen", gC), gC ? (0, IF.jsxs)("div", {
        className: MC()("FortsFrozen", {
          Thawing: FC.thawing
        }),
        children: [(0, IF.jsx)("div", {
          className: "FortsFrost"
        }), (0, IF.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, IF.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, IF.jsx)(wF, {
              className: "FortsFrozenIcon"
            }), wC("snowballFortsHud:frozen")]
          }), zC && (0, IF.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, IF.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: IC.bindArrow,
              children: "\u25b2"
            }), wC("snowballFortsHud:frozenBy", {
              name: CF(zC)
            })]
          }), (0, IF.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, IF.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, IF.jsx)("i", {
                style: {
                  animationDuration: `${FC.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*cC-FC.frozenMs)}ms`
                }
              }, FC.frozenEndsAt)
            }), (0, IF.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(cC)
            })]
          }), (0, IF.jsx)("div", {
            className: "FortsFrozenHint",
            children: FC.thawing ? wC("snowballFortsHud:thawing") : wC("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : yC ? (0, IF.jsx)("div", {
        className: "FortsSafe",
        children: wC("snowballFortsHud:safe")
      }) : null
    }
    const TF = (0, kC.memo)((function(CC) {
      let {
        wire: FC,
        markers: zC
      } = CC;
      const {
        t: IC
      } = (0, iC.D)();
      return (0, IF.jsxs)("div", {
        ref: zC.bindRoot,
        className: "FortsMarkers",
        children: [(0, IF.jsxs)("div", {
          ref: zC.bindThawBar,
          className: "FortsThawBar",
          children: [(0, IF.jsx)("span", {
            children: IC("snowballFortsHud:thawingFriend")
          }), (0, IF.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, IF.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, IF.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, IF.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: FC.map(((CC, FC) => {
            let [IC] = CC;
            return "frozenFriend" === IC ? (0, IF.jsxs)("g", {
              ref: zC.bindRing(FC),
              children: [(0, IF.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, IF.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${IC}${FC}`) : null
          }))
        }), FC.map(((CC, FC) => {
          let [wC, , , , , , cC] = CC;
          return "crate" === wC ? (0, IF.jsx)(xF, {
            ref: zC.bindMarker(FC),
            item: null !== cC && void 0 !== cC ? cC : ""
          }, `${wC}${FC}`) : "present" === wC ? (0, IF.jsxs)("div", {
            ref: zC.bindMarker(FC),
            className: "FortsMarker Kind-present",
            children: [(0, IF.jsx)(gF, {
              className: "FortsMarkerIcon"
            }), (0, IF.jsx)("span", {
              children: IC("snowballFortsHud:grab")
            })]
          }, `${wC}${FC}`) : (0, IF.jsxs)("div", {
            ref: zC.bindMarker(FC),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, IF.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, IF.jsx)(wF, {
                className: "FortsMarkerIcon"
              }), (0, IF.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, IF.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, IF.jsx)("span", {
              className: "FortsThawOut",
              children: IC("snowballFortsHud:thaw")
            }), (0, IF.jsx)("span", {
              className: "FortsThawBlocked",
              children: IC("snowballFortsHud:thawBlocked")
            }), (0, IF.jsxs)("span", {
              className: "FortsThawIn",
              children: [IC("snowballFortsHud:thawStay"), " ", (0, IF.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${wC}${FC}`)
        }))]
      })
    }));

    function BF(CC) {
      let {
        toast: FC,
        className: zC
      } = CC;
      const {
        t: IC
      } = (0, iC.D)(), wC = XF(FC);
      if ("hidden" === wC || !FC) return null;
      const [, cC, gC, , yC] = FC.wire, {
        title: kC,
        detail: GC
      } = FF(IC, cC), vC = (0, IF.jsxs)("div", {
        className: MC()(zC, `Tone-${gC}`, {
          Leaving: "leaving" === wC,
          HasIcon: !!yC
        }),
        children: [(0, IF.jsx)(NF, {
          icon: yC,
          className: `${zC}Badge`
        }), (0, IF.jsxs)("div", {
          className: `${zC}Text`,
          children: [(0, IF.jsx)("div", {
            className: `${zC}Title`,
            children: kC
          }), GC && (0, IF.jsx)("div", {
            className: `${zC}Detail`,
            children: GC
          })]
        })]
      }, FC.key);
      return "FortsPlate" === zC ? (0, IF.jsx)("div", {
        className: MC()("FortsPlateWrap", {
          Leaving: "leaving" === wC
        }),
        children: vC
      }, FC.key) : vC
    }

    function XF(CC) {
      const [, FC] = (0, kC.useState)(0);
      (0, kC.useEffect)((() => {
        if (!CC) return;
        const zC = [CC.until, CC.until + VC].map((CC => window.setTimeout((() => {
          FC((CC => CC + 1))
        }), Math.max(0, CC - performance.now()))));
        return () => {
          for (const CC of zC) window.clearTimeout(CC)
        }
      }), [CC]);
      const zC = performance.now();
      return !CC || zC >= CC.until + VC ? "hidden" : zC >= CC.until ? "leaving" : "shown"
    }
    var mF = zC(66143),
      LF = zC(66367);
    const lF = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class eF {
      constructor(CC, FC, zC) {
        this.api = CC, this.localPlayerId = FC, this.store = zC, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = sF(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = CC => {
          this.bar = CC ? {
            root: CC,
            fill: CC.querySelector(".FortsThawBarFill"),
            seconds: CC.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = CC => {
          this.root = CC, this.shownSelfFrozen = !1
        }, this.bindArrow = CC => {
          this.arrow = CC, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.KU = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = sF()
        }, window.addEventListener("resize", this.KU)
      }
      bindMarker(CC) {
        let FC = this.refs.get(CC);
        return FC || (FC = FC => {
          this.shownFlags.delete(CC), this.shownEdgeDeg.delete(CC), FC ? this.markers.set(CC, {
            marker: FC,
            meter: FC.querySelector(".FortsThawMeterFill"),
            seconds: FC.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(CC)
        }, this.refs.set(CC, FC)), FC
      }
      bindRing(CC) {
        let FC = this.ringRefs.get(CC);
        return FC || (FC = FC => {
          FC ? this.rings.set(CC, {
            group: FC,
            paths: [...FC.querySelectorAll("path")]
          }) : this.rings.delete(CC)
        }, this.ringRefs.set(CC, FC)), FC
      }
      setTopBarBottom(CC) {
        this.topBarBottom = CC
      }
      refreshRootFont() {
        this.rootFontPx = sF()
      }
      frame(CC) {
        const FC = (50 - CC.screenBandPct.y) / 100 * this.viewport.height,
          zC = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + FC
          },
          IC = this.api.checkValid(this.localPlayerId) ? this.api.wW(this.localPlayerId) : null,
          wC = performance.now(),
          gC = this.store.self.frozenEndsAt > wC;
        this.root && gC !== this.shownSelfFrozen && (this.shownSelfFrozen = gC, this.root.classList.toggle("SelfFrozen", gC)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((CC => {
          let [FC] = CC;
          return "frozenFriend" === FC
        })).length));
        let yC = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const kC = (this.touch ? 3 : 2.5) * this.rootFontPx,
          GC = this.store.markers.map(((CC, FC) => FC)).sort(((CC, FC) => {
            var zC, IC;
            return (null !== (zC = lF[this.store.markers[CC][0]]) && void 0 !== zC ? zC : 9) - (null !== (IC = lF[this.store.markers[FC][0]]) && void 0 !== IC ? IC : 9)
          }));
        for (const vC of GC) {
          const [FC, GC, pC, nC, MC, NC] = this.store.markers[vC], iC = this.markers.get(vC);
          if (!iC) continue;
          this.target[0] = GC, this.target[1] = pC + 3.3, this.target[2] = nC;
          const tC = CC.projectWorldPosToViewport(this.target),
            JC = null !== tC && void 0 !== tC ? tC : CC.projectWorldPosToScreenPos(this.target),
            fC = (0, LF.c)({
              x: JC.x,
              y: JC.y,
              text: tC
            }, zC, this.viewport),
            UC = !tC || fC.x !== JC.x || fC.y !== JC.y;
          if (UC && this.touch && fC.y > 55 && (fC.x = Math.min(fC.x, 78)), UC) {
            this.spreadOnEdge(fC);
            const CC = Math.round(180 * Math.atan2((fC.y - 50) / 100 * this.viewport.height, (fC.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(vC) !== CC && (this.shownEdgeDeg.set(vC, CC), iC.marker.style.setProperty("--edgeDeg", 5 * CC + "deg"))
          }
          UC || this.spreadOnScreen(fC);
          const SC = !UC && Math.hypot((fC.x - 50) / 100 * this.viewport.width, (fC.y - 50) / 100 * this.viewport.height) < kC;
          if (this.showFlags(vC, iC.marker, UC, SC), (0, mF.b)(iC.marker, Math.round(100 * fC.x) / 100, Math.round(100 * fC.y) / 100), "frozenFriend" === FC) {
            const FC = IC && !gC ? Math.hypot(IC[0] - GC, IC[2] - nC) : 1 / 0,
              zC = this.runThaw(vC, iC, FC <= cC, MC, NC, wC);
            FC <= cC && (yC = Math.max(yC, zC)), this.drawRing(vC, CC, GC, pC, nC, FC)
          }
        }
        this.showBar(yC), this.turnArrow(CC.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.KU), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(CC, FC, zC, IC, wC, cC) {
        let yC = this.thaw.get(CC);
        yC || (yC = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(CC, yC)), zC && !yC.inRange && (yC.enteredAt = cC);
        let kC = 0;
        var GC;
        (wC && (kC = IC + (cC - this.store.markersAt) / gC * 100), zC && (kC = Math.max(kC, (cC - yC.enteredAt) / gC * 100)), kC = zC || wC ? Math.min(100, Math.max(kC, yC.shownPct)) : 0, zC !== yC.inRange && (yC.inRange = zC, FC.marker.classList.toggle("InRange", zC)), Math.round(kC) !== Math.round(yC.shownPct)) && (null === (GC = FC.meter) || void 0 === GC || GC.style.setProperty("stroke-dashoffset", String(100 - Math.round(kC))));
        yC.shownPct = kC;
        const vC = jF(kC);
        return FC.seconds && vC !== yC.seconds && (yC.seconds = vC, FC.seconds.textContent = vC), kC
      }
      showFlags(CC, FC, zC, IC) {
        const wC = (zC ? 1 : 0) | (IC ? 2 : 0);
        this.shownFlags.get(CC) === wC && this.shownMarkerEls.get(CC) === FC || (this.shownFlags.set(CC, wC), this.shownMarkerEls.set(CC, FC), FC.classList.toggle("AtEdge", zC), FC.classList.toggle("NearCentre", IC))
      }
      spreadOnScreen(CC) {
        const {
          width: FC,
          height: zC
        } = this.viewport;
        for (let IC = 0; IC < 4; IC++) {
          const IC = this.screenPlaced.find((IC => Math.hypot((IC.x - CC.x) / 100 * FC, (IC.y - CC.y) / 100 * zC) < 52));
          if (!IC) break;
          const wC = CC.x >= IC.x ? 1 : -1;
          CC.x = Math.max(2, Math.min(98, IC.x + wC * (60 / FC) * 100))
        }
        this.screenPlaced.push({
          x: CC.x,
          y: CC.y
        })
      }
      spreadOnEdge(CC) {
        const {
          width: FC,
          height: zC
        } = this.viewport, IC = Math.abs(CC.x - 50) / 100 >= Math.abs(CC.y - 50) / 100 - .001 && (CC.x < 10 || CC.x > 90);
        for (let wC = 0; wC < 6; wC++) {
          if (!this.edgePlaced.some((IC => Math.hypot((IC.x - CC.x) / 100 * FC, (IC.y - CC.y) / 100 * zC) < 48))) break;
          IC ? CC.y = Math.min(90, CC.y + 48 / zC * 100) : CC.x = Math.min(90, CC.x + 48 / FC * 100)
        }
        this.edgePlaced.push({
          x: CC.x,
          y: CC.y
        })
      }
      showBar(CC) {
        var FC;
        if (!this.bar) return;
        const zC = Math.round(CC);
        if (zC === this.barShownPct) return;
        const IC = zC >= 0;
        if (IC !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", IC), this.barShownPct = zC, zC < 0) return;
        null === (FC = this.bar.fill) || void 0 === FC || FC.style.setProperty("transform", `scaleX(${zC/100})`);
        const wC = jF(CC);
        this.bar.seconds && wC !== this.barSeconds && (this.barSeconds = wC, this.bar.seconds.textContent = wC)
      }
      keepThawFor(CC) {
        CC !== this.shownCount && (this.shownCount = CC, this.thaw.clear())
      }
      drawRing(CC, FC, zC, IC, wC, gC) {
        var yC;
        const kC = this.rings.get(CC);
        if (!kC) return;
        const GC = gC <= cC;
        kC.group.classList.contains("InRange") !== GC && kC.group.classList.toggle("InRange", GC);
        let vC = "";
        if (gC <= 24) {
          let CC = !1;
          for (let gC = 0; gC <= 40; gC++) {
            const yC = gC / 40 * Math.PI * 2;
            this.target[0] = zC + Math.cos(yC) * cC, this.target[1] = IC + .06, this.target[2] = wC + Math.sin(yC) * cC;
            const kC = FC.projectWorldPosToViewport(this.target);
            kC ? (vC += `${CC?"L":"M"}${kC.x.toFixed(2)} ${kC.y.toFixed(2)}`, CC = !0) : CC = !1
          }
        }
        if ((null === (yC = kC.paths[0]) || void 0 === yC ? void 0 : yC.getAttribute("d")) !== vC)
          for (const cC of kC.paths) cC.setAttribute("d", vC)
      }
      turnArrow(CC) {
        const [FC, zC, IC] = this.store.frozenBy;
        if (!this.arrow || !FC || !this.api.checkValid(this.localPlayerId)) return;
        const wC = this.api.wW(this.localPlayerId),
          cC = Math.round(180 * (Math.atan2(zC - wC[0], IC - wC[2]) - CC) / Math.PI);
        cC !== this.shownArrowDeg && (this.shownArrowDeg = cC, this.arrow.style.transform = `rotate(${cC}deg)`)
      }
    }
    const sF = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      jF = CC => `${Math.max(0,(100-CC)/100*1.5).toFixed(1)}s`;
    zC(990).j.clientTicksPerSecond;
    var KF = zC(39959);
    const YF = "FortsHudActive";
    class rF {
      constructor(CC, FC, zC) {
        this.api = CC, this.localPlayerId = FC, this.store = zC, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = CC => {
          this.element = CC, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = CC => {
          let {
            duration: FC
          } = CC;
          if (!(FC >= 300) || !this.holdsLauncher()) return;
          const zC = performance.now();
          this.firedAt = zC, this.readyAt = zC + FC, this.fireMs = FC
        }, this.onTouchEnd = CC => {
          const FC = CC.changedTouches[0];
          FC && CC.target instanceof HTMLCanvasElement && (this.tap = {
            x: FC.clientX,
            y: FC.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(YF), this.barToken = SC.k.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const CC = this.element;
        if (!CC) return;
        const FC = performance.now(),
          zC = this.store.self.frozenEndsAt > FC,
          IC = Math.max(0, this.readyAt - FC),
          wC = Math.round(48 * (1 - Math.min(1, IC / this.fireMs))) / 48;
        wC !== this.shownFill && (this.shownFill = wC, CC.style.setProperty("--fortsReload", String(wC)));
        const cC = 0 === IC;
        cC !== this.shownReady && (cC && !1 === this.shownReady && !zC && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = cC, CC.classList.toggle("Ready", cC)), zC !== this.shownFrozen && (this.shownFrozen = zC, CC.classList.toggle("Frozen", zC));
        const gC = (0, KF.c)();
        gC !== this.shownTapAim && (this.shownTapAim = gC, CC.classList.toggle("TapAim", gC)), cC || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const yC = gC && this.tapPlaced && FC < this.tapShownUntil;
        yC !== this.shownTapVisible && (this.shownTapVisible = yC, CC.classList.toggle("TapShown", yC))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const CC = performance.now();
        if (!(this.store.self.frozenEndsAt > CC) && this.holdsLauncher()) {
          if ((0, KF.c)()) {
            if (CC - this.tap.at > 150) return;
            this.placeAtTap()
          }
          CC >= this.readyAt - 50 || CC - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const CC of this.timers.values()) window.clearTimeout(CC);
        SC.k.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(YF), this.element = null
      }
      holdsLauncher() {
        var CC;
        return "Snowball Launcher" === (null === (CC = this.api.Zq(this.localPlayerId)) || void 0 === CC ? void 0 : CC.name)
      }
      placeAtTap() {
        const CC = this.element;
        CC && (this.tapPlaced = !0, CC.style.setProperty("--fortsTapX", `${this.tap.x}px`), CC.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(CC, FC) {
        const zC = this.element;
        zC && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + FC), zC.classList.remove(CC), zC.offsetWidth, zC.classList.add(CC), window.clearTimeout(this.timers.get(CC)), this.timers.set(CC, window.setTimeout((() => {
          zC.classList.remove(CC)
        }), FC)))
      }
    }
    class AF {
      constructor(CC) {
        this.api = CC, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(CC, FC) {
        const zC = document.createElement("div");
        zC.className = "FortsSplat Froze", zC.hidden = !0;
        for (let wC = 0; wC < 8; wC++) {
          const CC = document.createElement("i");
          CC.style.rotate = 45 * wC + "deg", zC.append(CC)
        }
        const IC = document.createElement("b");
        IC.textContent = "FROZEN!", zC.append(IC), this.root.append(zC), this.splats.push({
          element: zC,
          victimId: CC,
          feet: FC,
          until: performance.now() + 800
        })
      }
      frame(CC) {
        if (0 === this.splats.length) return;
        const FC = performance.now();
        this.splats = this.splats.filter((zC => {
          var IC;
          if (FC >= zC.until) return zC.element.remove(), !1;
          const wC = null !== (IC = this.api.getPositionView(zC.victimId)) && void 0 !== IC ? IC : zC.feet;
          this.target[0] = wC[0], this.target[1] = wC[1] + 1.1, this.target[2] = wC[2];
          const cC = CC.projectWorldPosToViewport(this.target);
          return (0, mF.c)(zC.element, !cC), cC && (0, mF.b)(zC.element, cC.x, cC.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const oF = {
      ...pC.d,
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

    function Cz(CC) {
      const FC = CC.round.wire;
      return "round" !== FC[0] ? 0 : "blizzard" === FC[5] || "suddenDeath" === FC[5] ? 1 : .25
    }
    const Fz = function(CC, FC, zC, IC) {
      let {
        localPlayerId: wC
      } = IC;
      const cC = new eC;
      let gC = null,
        yC = null,
        pC = null,
        nC = null,
        MC = null;
      return {
        onCreate: CC => {
          gC = new rF(CC, wC, cC), yC = new eF(CC, wC, cC), pC = new AF(CC), nC = new vC.c(CC, oF), MC = (0, GC.R)((0, kC.createElement)(QF, {
            store: cC,
            reticle: gC,
            markers: yC
          }))
        },
        onClose: () => {
          var CC, FC, zC, IC, wC;
          null === (CC = MC) || void 0 === CC || CC(), null === (FC = gC) || void 0 === FC || FC.dispose(), gC = null, null === (zC = yC) || void 0 === zC || zC.dispose(), yC = null, null === (IC = pC) || void 0 === IC || IC.dispose(), pC = null, null === (wC = nC) || void 0 === wC || wC.dispose(), nC = null, cC.dispose()
        },
        onAfterRender: (CC, FC) => {
          var zC, IC, wC, kC;
          null === (zC = gC) || void 0 === zC || zC.frame(), null === (IC = yC) || void 0 === IC || IC.frame(FC), null === (wC = pC) || void 0 === wC || wC.frame(FC), null === (kC = nC) || void 0 === kC || kC.onAfterRender(FC.cameraPosition, Cz(cC))
        },
        onPlayerClick: CC => {
          var FC;
          CC === wC && (null === (FC = gC) || void 0 === FC || FC.clicked())
        },
        onReceivedMessageFromServer: (CC, FC) => {
          switch (CC) {
            case "fortsRound":
              cC.receiveRound(FC);
              break;
            case "fortsSelf":
              cC.receiveSelf(FC);
              break;
            case "fortsToast":
              cC.receiveToast(FC);
              break;
            case "fortsIntro":
              cC.receiveIntro(FC);
              break;
            case "fortsHit": {
              var zC, IC;
              const [CC, wC, cC, yC] = FC;
              null === (zC = gC) || void 0 === zC || zC.hit(), null === (IC = pC) || void 0 === IC || IC.add(CC, [wC, cC, yC]);
              break
            }
            case "fortsFrozenBy":
              cC.receiveFrozenBy(FC);
              break;
            case "fortsMarkers":
              cC.receiveMarkers(FC);
              break;
            case "fortsBoard":
              cC.receiveBoard(FC);
              break;
            case "fortsItem":
              cC.receiveItem(FC);
              break;
            case "fortsRoundEnd":
              cC.receiveRoundEnd(FC)
          }
        }
      }
    }
  },
  65908: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      e: () => kC,
      g: () => wC
    });
    const IC = 1 / .6;

    function wC(CC, FC, zC) {
      return {
        at: CC,
        colours: [FC, zC],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const cC = {
      kind: "smokePuff"
    };

    function gC(CC, FC) {
      var zC, wC;
      return {
        texture: null !== (zC = CC.texture) && void 0 !== zC ? zC : CC.soft ? cC : "square_particle",
        capacity: FC,
        minLifeTime: CC.life[0] / IC,
        maxLifeTime: CC.life[1] / IC,
        minEmitPower: CC.power[0] * IC,
        maxEmitPower: CC.power[1] * IC,
        minSize: CC.size[0],
        maxSize: CC.size[1],
        emitRate: 0,
        gravity: [0, CC.lift * IC * IC, 0],
        dir1: [-CC.spread, 1, -CC.spread],
        dir2: [CC.spread, 1, CC.spread],
        colorGradients: CC.ramp ? (wC = CC.ramp, wC.map((CC => {
          let {
            at: FC,
            colours: [
              [zC, IC, wC],
              [cC, gC, yC]
            ],
            alpha: kC
          } = CC;
          return {
            timeFraction: FC,
            minColor: [zC, IC, wC, kC],
            maxColor: [cC, gC, yC, kC]
          }
        }))) : yC(CC),
        blendMode: CC.blendMode,
        shrinkFrom: CC.shrinkFrom
      }
    }

    function yC(CC) {
      const [
        [FC, zC, IC],
        [wC, cC, gC]
      ] = CC.colours, [yC, kC] = "number" === typeof CC.alpha ? [CC.alpha, CC.alpha] : CC.alpha, GC = {
        minColor: [FC, zC, IC, yC],
        maxColor: [wC, cC, gC, kC]
      }, vC = [{
        timeFraction: 0,
        ...GC
      }];
      return CC.hold && vC.push({
        timeFraction: CC.hold,
        ...GC
      }), vC.push({
        timeFraction: 1,
        minColor: [FC, zC, IC, 0],
        maxColor: [wC, cC, gC, 0]
      }), vC
    }
    class kC {
      constructor(CC, FC, zC) {
        this.style = CC, this.capacity = FC, this.half = zC, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(CC, FC, zC) {
        var IC;
        let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (zC === this.lastFrame) return !1;
        if (this.lastFrame = zC, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const cC = null !== (IC = this.particles) && void 0 !== IC ? IC : this.make(CC, FC, zC);
        return cC && (cC.moveTo(FC, this.half), cC.emit(wC)), !0
      }
      make(CC, FC, zC) {
        if (zC - this.failedFrame < this.retryFrames && zC >= this.failedFrame) return null;
        const IC = CC.createParticles(gC(this.style, this.capacity), {
          pos: FC,
          half: this.half
        });
        return IC.isLive() ? (this.retryFrames = 0, this.particles = IC, IC) : (IC.dispose(), this.failedFrame = zC, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66452: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(119);
    class wC {
      constructor(CC, FC) {
        this.api = CC, this.style = FC, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, IC.isMobile)() ? FC.touch : FC.desktop;
        const {
          half: zC,
          low: wC,
          high: cC
        } = FC.box;
        this.boxHalfExtents = [zC, (cC - wC) / 2, zC]
      }
      onAfterRender(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const zC = performance.now(),
          IC = 0 === this.lastMs ? 0 : Math.min(zC - this.lastMs, 250) / 1e3;
        this.lastMs = zC;
        const {
          half: wC,
          low: cC,
          high: gC
        } = this.style.box, yC = Math.hypot(CC[0] - this.last[0], CC[1] - this.last[1], CC[2] - this.last[2]) > wC;
        if (this.last[0] = CC[0], this.last[1] = CC[1], this.last[2] = CC[2], yC && this.dispose(), (yC || zC >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = zC + 250, this.roofed = this.hasRoof(CC)), !this.api.particlesEnabled()) return void this.dispose();
        const kC = this.tier.perS * FC;
        if (this.roofed || kC <= 0) return void(this.budget = 0);
        const GC = this.at;
        let vC;
        GC[0] = CC[0], GC[1] = CC[1] + (cC + gC) / 2, GC[2] = CC[2], this.system ? (this.budget = Math.min(this.budget + kC * IC, kC / 4), vC = Math.floor(this.budget), this.budget -= vC) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: GC,
          half: this.boxHalfExtents
        }), vC = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), vC > 0 && (this.system.moveTo(GC, this.boxHalfExtents), this.system.emit(vC))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var CC;
        null === (CC = this.system) || void 0 === CC || CC.dispose(), this.system = null
      }
      hasRoof(CC) {
        let [FC, zC, IC] = CC;
        const wC = Math.floor(FC),
          cC = Math.floor(IC);
        let gC = 0;
        for (let yC = Math.floor(zC) + 1; yC <= Math.floor(zC) + this.style.box.high; yC++)
          if (gC = this.api.isSolidToPlayerBlockId(this.api.getBlockId(wC, yC, cC)) ? gC + 1 : 0, gC >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66460: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC,
      d: () => kC
    });
    var IC = zC(4830),
      wC = zC(65908);

    function cC(CC, FC, zC, IC) {
      let [wC, cC, gC] = CC;
      return [{
        timeFraction: 0,
        minColor: [wC, cC, gC, 0]
      }, {
        timeFraction: zC,
        minColor: [wC, cC, gC, FC]
      }, {
        timeFraction: IC,
        minColor: [wC, cC, gC, FC]
      }, {
        timeFraction: 1,
        minColor: [wC, cC, gC, 0]
      }]
    }
    const gC = [8, 12],
      yC = .3,
      kC = {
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
          minLifeTime: gC[0] / wC.b,
          maxLifeTime: gC[1] / wC.b,
          minEmitPower: 1.1 * wC.b * .8,
          maxEmitPower: 1.1 * wC.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [yC, -1, yC],
          colorGradients: cC([245, 250, 255], .9, .12, .85),
          blendMode: IC.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      GC = [.9, 1.2],
      vC = [.04, .1],
      pC = {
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
          minLifeTime: GC[0] / wC.b,
          maxLifeTime: GC[1] / wC.b,
          minEmitPower: 14 * wC.b * .9,
          maxEmitPower: 14 * wC.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [vC[0], -1, vC[0]],
          dir2: [vC[1], -1, vC[1]],
          colorGradients: cC([190, 210, 235], .6, .08, .9),
          blendMode: IC.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66143: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => cC
    });
    const IC = new WeakMap;

    function wC(CC) {
      let FC = IC.get(CC);
      return FC || (FC = {
        hidden: CC.hidden,
        x: NaN,
        y: NaN
      }, IC.set(CC, FC)), FC
    }

    function cC(CC, FC) {
      const zC = wC(CC);
      zC.hidden !== FC && (zC.hidden = FC, CC.hidden = FC)
    }

    function gC(CC, FC, zC) {
      const IC = wC(CC);
      IC.x === FC && IC.y === zC || (IC.x = FC, IC.y = zC, CC.style.translate = `${FC}vw ${zC}vh`)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);