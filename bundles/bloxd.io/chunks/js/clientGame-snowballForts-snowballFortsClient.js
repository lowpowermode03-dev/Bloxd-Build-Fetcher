export const id = 34;
export const ids = [34];
export const modules = {
  40020: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    var aZ = QZ(74);

    function sZ(ZZ, fZ) {
      (0, aZ.useLayoutEffect)((() => {
        if (!fZ) return;
        const QZ = document.documentElement.classList;
        return QZ.add(ZZ), () => {
          QZ.remove(ZZ)
        }
      }), [ZZ, fZ])
    }
  },
  66455: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ, QZ) {
      var aZ;
      const {
        width: sZ,
        height: GZ
      } = QZ, pZ = null !== (aZ = ZZ.text) && void 0 !== aZ ? aZ : ZZ, yZ = (pZ.x / 100 - .5) * sZ, rZ = (pZ.y / 100 - .5) * GZ, NZ = sZ / 2 - fZ.x;
      if (null !== ZZ.text && Math.abs(yZ) <= NZ && rZ >= fZ.top - GZ / 2 && rZ <= GZ / 2 - fZ.bottom) return {
        x: pZ.x,
        y: pZ.y
      };
      const gZ = Math.min(0 === yZ ? 1 / 0 : NZ / Math.abs(yZ), rZ > 0 ? (GZ / 2 - fZ.bottom) / rZ : rZ < 0 ? (fZ.top - GZ / 2) / rZ : 1 / 0);
      return !Number.isFinite(gZ) || gZ < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + yZ * gZ / sZ * 100,
        y: 50 + rZ * gZ / GZ * 100
      }
    }
    QZ.d(fZ, {
      d: () => aZ
    })
  },
  66817: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => lf
    });
    let aZ = function(ZZ) {
      return ZZ[ZZ.Info = 0] = "Info", ZZ[ZZ.Own = 1] = "Own", ZZ[ZZ.Present = 2] = "Present", ZZ[ZZ.Urgent = 3] = "Urgent", ZZ
    }({});
    const sZ = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      GZ = 2.5,
      pZ = 1500,
      yZ = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var rZ = QZ(74),
      NZ = QZ(4607),
      gZ = QZ(66547),
      IZ = QZ(66555),
      CZ = QZ(1360),
      KZ = QZ.n(CZ),
      vZ = QZ(42900),
      uZ = QZ(1509),
      qZ = QZ(7076),
      zZ = QZ(1900),
      hZ = QZ(40020),
      oZ = QZ(42908),
      nZ = QZ(23),
      JZ = QZ(34),
      cZ = QZ(66083);
    const bZ = 180,
      AZ = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function WZ(ZZ, fZ, QZ) {
      const [, , ...aZ] = ZZ;
      return [fZ, QZ, ...aZ]
    }

    function SZ(ZZ, fZ, QZ) {
      const aZ = JSON.stringify(fZ.wire[1]),
        sZ = ZZ.waiting.filter((ZZ => JSON.stringify(ZZ.wire[1]) !== aZ)),
        GZ = fZ.wire[5],
        pZ = sZ.findIndex((ZZ => ZZ.wire[5] < GZ)),
        yZ = -1 === pZ ? [...sZ, fZ] : [...sZ.slice(0, pZ), fZ, ...sZ.slice(pZ)];
      if (yZ.length > 4) {
        const ZZ = yZ[yZ.length - 1].wire[5];
        yZ.splice(yZ.findIndex((fZ => fZ.wire[5] === ZZ)), 1)
      }
      const {
        plate: rZ
      } = ZZ, NZ = null !== rZ && rZ.until > QZ ? {
        ...rZ,
        until: Math.max(QZ, Math.min(rZ.until, ZZ.plateShownAt + 1800))
      } : rZ;
      return {
        ...ZZ,
        plate: NZ,
        waiting: yZ
      }
    }

    function LZ(ZZ, fZ) {
      let QZ = ZZ;
      if (QZ.big && fZ >= QZ.big.until + bZ && (QZ = {
          ...QZ,
          big: null
        }), QZ.plate && fZ < QZ.plate.until + bZ) return QZ;
      const aZ = QZ.waiting.filter((ZZ => fZ - ZZ.at < 8e3));
      if (0 === aZ.length) return null === QZ.plate && 0 === QZ.waiting.length ? QZ : {
        ...QZ,
        plate: null,
        waiting: []
      };
      const [sZ, ...GZ] = aZ, pZ = GZ.length > 0 ? Math.min(sZ.wire[3], 1800) : sZ.wire[3];
      return {
        ...QZ,
        plate: {
          ...sZ,
          until: fZ + pZ
        },
        plateShownAt: fZ,
        waiting: GZ
      }
    }
    const eZ = "fortsRoundChanged",
      MZ = "fortsSelfChanged",
      XZ = "fortsToastChanged",
      dZ = "fortsMarkersChanged",
      EZ = "fortsRoundEndChanged",
      tZ = "fortsFrozenByChanged",
      iZ = "fortsItemChanged",
      HZ = "fortsBoardChanged",
      PZ = "fortsIntroChanged",
      UZ = ["", !1, 0, 0, [], null],
      kZ = "snowballFortsHintsSeen";

    function VZ() {
      var ZZ;
      return null !== (ZZ = JZ.j.getItem(kZ)) && void 0 !== ZZ ? ZZ : []
    }

    function DZ(ZZ) {
      var fZ;
      const QZ = ZZ[1][0];
      return null !== (fZ = sZ.find((ZZ => ZZ === QZ))) && void 0 !== fZ ? fZ : null
    }
    class YZ {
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
        }, this.toasts = AZ, this.intro = {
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
          wire: UZ,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(ZZ) {
        const fZ = "round" === ZZ[0] && "starting" !== ZZ[5] ? (0, cZ.b)(ZZ[4], this.round.endsAt) : 0;
        this.round = {
          wire: ZZ,
          endsAt: fZ,
          move: this.lineMove(ZZ)
        }, "round" === ZZ[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === ZZ[0] && this.receiveBoard(UZ), nZ.l.jI(eZ, this.round, !0)
      }
      lineMove(ZZ) {
        const fZ = this.round.wire;
        if ("round" !== ZZ[0] || "starting" === ZZ[5]) return null;
        if ("round" !== fZ[0] || "starting" === fZ[5] || fZ[2] === ZZ[2]) return this.round.move;
        const QZ = ZZ[2] - fZ[2],
          aZ = QZ > 0 ? "Ice" : "Snow",
          sZ = Math.abs(QZ),
          GZ = performance.now(),
          pZ = this.round.move,
          yZ = (null === pZ || void 0 === pZ ? void 0 : pZ.gainer) === aZ && GZ - this.moveAt < 100;
        return this.moveAt = GZ, {
          gainer: aZ,
          rows: yZ ? pZ.rows + sZ : sZ,
          key: ++this.moveKey
        }
      }
      receiveSelf(ZZ) {
        let [, , fZ, QZ, aZ] = ZZ;
        const sZ = performance.now(),
          GZ = this.self.frozenEndsAt > sZ;
        this.self = {
          frozenEndsAt: fZ > 0 ? sZ + fZ : 0,
          frozenMs: fZ > 0 ? GZ ? this.self.frozenMs : fZ : 1,
          thawing: QZ,
          protectedEndsAt: aZ > 0 ? sZ + aZ : 0
        }, nZ.l.jI(MZ, this.self, !0)
      }
      receiveToast(ZZ) {
        const fZ = this.unseenOnly(ZZ);
        fZ && this.setToasts(function(ZZ, fZ, QZ, sZ) {
          const GZ = {
            wire: fZ,
            key: QZ,
            at: sZ,
            until: sZ + fZ[3]
          };
          if ("big" === fZ[0]) {
            if (fZ[5] === aZ.Urgent || sZ - ZZ.lastBigAt >= 15e3) {
              const {
                big: fZ
              } = ZZ;
              return LZ({
                ...null !== fZ && fZ.until - sZ > fZ.wire[3] / 2 && fZ.wire[5] !== aZ.Urgent ? SZ(ZZ, {
                  ...fZ,
                  at: sZ,
                  wire: WZ(fZ.wire, "plate", fZ.wire[1])
                }, sZ) : ZZ,
                big: GZ,
                lastBigAt: sZ
              }, sZ)
            }
            return LZ(SZ(ZZ, {
              ...GZ,
              wire: WZ(fZ, "plate", fZ[1])
            }, sZ), sZ)
          }
          return LZ(SZ(ZZ, GZ, sZ), sZ)
        }(this.toasts, fZ, ++this.toastKey, performance.now()))
      }
      receiveIntro(ZZ) {
        let [fZ, QZ, aZ, sZ] = ZZ;
        this.intro = {
          map: fZ,
          isNew: QZ,
          modifier: aZ,
          key: this.intro.key + 1,
          until: performance.now() + sZ
        }, nZ.l.jI(PZ, this.intro, !0)
      }
      receiveMarkers(ZZ) {
        this.markers = ZZ, this.markersAt = performance.now(), nZ.l.jI(dZ, this.markers, !0)
      }
      receiveRoundEnd(ZZ) {
        const fZ = "roundEnd" === ZZ[0] ? performance.now() + ZZ[6] : 0;
        this.roundEnd = {
          wire: ZZ,
          key: this.roundEnd.key + 1,
          closesAt: fZ
        }, nZ.l.jI(EZ, this.roundEnd, !0)
      }
      receiveItem(ZZ) {
        let [fZ, QZ, aZ, sZ] = ZZ;
        this.item = {
          item: fZ,
          charges: QZ,
          endsAt: performance.now() + aZ,
          ms: Math.max(1, sZ)
        }, nZ.l.jI(iZ, this.item, !0)
      }
      receiveBoard(ZZ) {
        this.board = {
          wire: ZZ,
          startsAt: (0, cZ.b)(ZZ[2], this.board.startsAt)
        }, nZ.l.jI(HZ, this.board, !0)
      }
      receiveFrozenBy(ZZ) {
        this.frozenBy = ZZ, nZ.l.jI(tZ, this.frozenBy, !0)
      }
      unseenOnly(ZZ) {
        const fZ = DZ(ZZ);
        return fZ && VZ().includes(fZ) ? "warmGot" === fZ ? WZ(ZZ, ZZ[0], ["warmReady"]) : null : ZZ
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(ZZ) {
        var fZ;
        window.clearTimeout(this.toastTimer);
        const {
          plate: QZ
        } = ZZ;
        QZ && QZ.key !== (null === (fZ = this.toasts.plate) || void 0 === fZ ? void 0 : fZ.key) && function(ZZ) {
          const fZ = DZ(ZZ),
            QZ = VZ();
          fZ && !QZ.includes(fZ) && JZ.j.setItem(kZ, [...QZ, fZ])
        }(QZ.wire), ZZ !== this.toasts && (this.toasts = ZZ, nZ.l.jI(XZ, this.toasts, !0));
        const aZ = function(ZZ) {
          const fZ = [ZZ.big, ZZ.plate].filter((ZZ => null !== ZZ)).map((ZZ => ZZ.until + bZ));
          return fZ.length > 0 ? Math.min(...fZ) : null
        }(ZZ);
        null !== aZ && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(LZ(this.toasts, performance.now()))
        }), Math.max(0, aZ - performance.now())))
      }
    }
    const OZ = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      FZ = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      TZ = {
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
      RZ = {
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
      mZ = {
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
      lZ = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      xZ = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function wZ(ZZ) {
      return ZZ.length > 12 ? `${ZZ.slice(0,12)}\u2026` : ZZ
    }
    var jZ = QZ(1395);

    function BZ(ZZ) {
      let {
        className: fZ
      } = ZZ;
      return (0, jZ.jsx)("svg", {
        className: fZ,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, jZ.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ZZ => (0, jZ.jsxs)("g", {
            transform: `rotate(${ZZ})`,
            children: [(0, jZ.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, jZ.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, jZ.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ZZ)))
        })
      })
    }

    function Zf(ZZ) {
      let {
        className: fZ
      } = ZZ;
      return (0, jZ.jsxs)("svg", {
        className: fZ,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, jZ.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, jZ.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, jZ.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, jZ.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, jZ.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, jZ.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, jZ.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function ff(ZZ) {
      let {
        className: fZ
      } = ZZ;
      return (0, jZ.jsxs)("svg", {
        className: fZ,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, jZ.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, jZ.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, jZ.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, jZ.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Qf(ZZ) {
      let {
        className: fZ
      } = ZZ;
      return (0, jZ.jsx)("svg", {
        className: fZ,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, jZ.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const af = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      sf = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      Gf = (0, rZ.memo)((function(ZZ) {
        let {
          store: fZ
        } = ZZ;
        const {
          t: QZ
        } = (0, uZ.J)(), aZ = (0, zZ.k)(EZ, fZ.roundEnd), sZ = Math.max(0, Math.ceil((0, oZ.f)(aZ.closesAt))), {
          wire: GZ
        } = aZ, pZ = "roundEnd" === GZ[0];
        if ((0, hZ.b)("FortsStateRoundOver", pZ), !pZ) return null;
        const [, yZ, rZ, NZ, gZ, IZ, , CZ, vZ, qZ] = GZ, nZ = function(ZZ, fZ) {
          let [, , QZ, aZ, sZ, , , , , , GZ] = fZ;
          if (!QZ) return "suddenDeathTime" === GZ ? ZZ("snowballFortsHud:decidedLevel") : "";
          const pZ = ZZ(OZ[QZ]),
            yZ = ZZ(OZ["Ice" === QZ ? "Snow" : "Ice"]),
            rZ = "Ice" === QZ ? aZ : sZ - aZ;
          switch (GZ) {
            case "fort":
              return ZZ("snowballFortsHud:decidedFort", {
                team: pZ,
                loser: yZ
              });
            case "ground":
              return ZZ("snowballFortsHud:decidedGround", {
                team: pZ,
                won: rZ,
                lost: sZ - rZ
              });
            case "suddenDeath":
              return ZZ("snowballFortsHud:decidedSuddenDeath", {
                team: pZ
              });
            case "suddenDeathTime":
              return ZZ("snowballFortsHud:decidedSuddenDeathTime", {
                team: pZ
              });
            case "teamLeft":
              return ZZ("snowballFortsHud:decidedTeamLeft", {
                team: pZ,
                loser: yZ
              });
            default:
              return ZZ("snowballFortsHud:teamWins", {
                team: pZ
              })
          }
        }(QZ, GZ);
        return (0, jZ.jsxs)("div", {
          className: KZ()("FortsRoundEnd", `Result-${yZ}`, rZ && `Winner-${rZ}`),
          children: [(0, jZ.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, jZ.jsx)("div", {
              className: "FortsRibbon",
              children: (0, jZ.jsx)("span", {
                children: QZ(af[yZ])
              })
            })
          }), nZ && (0, jZ.jsx)("div", {
            className: "FortsRoundEndSub",
            children: nZ
          }), (0, jZ.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, jZ.jsx)(BZ, {
              className: "FortsRoundEndCrest Ice"
            }), (0, jZ.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, jZ.jsx)("i", {
                style: {
                  width: NZ / gZ * 100 + "%"
                }
              }), (0, jZ.jsx)("b", {
                style: {
                  left: NZ / gZ * 100 + "%"
                }
              })]
            }), (0, jZ.jsx)(Zf, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, jZ.jsx)("div", {
            className: "FortsRoundEndYou",
            children: QZ("snowballFortsHud:youStats", {
              freezes: vZ,
              thaws: qZ
            })
          }), IZ.length > 0 && (0, jZ.jsx)("div", {
            className: "FortsAwards",
            children: IZ.map((ZZ => {
              let [fZ, aZ, sZ, GZ] = ZZ;
              return (0, jZ.jsxs)("div", {
                className: KZ()("FortsAward", `Team-${GZ}`),
                children: [(0, jZ.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: QZ(sf[fZ].title)
                }), (0, jZ.jsx)("div", {
                  className: KZ()("FortsAwardName", {
                    Long: aZ.length > 14
                  }),
                  children: aZ
                }), (0, jZ.jsx)("div", {
                  className: "FortsAwardValue",
                  children: QZ(sf[fZ].count, {
                    count: sZ
                  })
                })]
              }, fZ)
            }))
          }), (0, jZ.jsxs)("div", {
            className: "FortsNextRound",
            children: [QZ("snowballFortsHud:toLobby", {
              seconds: sZ
            }), CZ && (0, jZ.jsx)("b", {
              children: QZ("snowballFortsHud:nextMap", {
                map: CZ
              })
            })]
          })]
        }, aZ.key)
      }));
    var pf = QZ(20),
      yf = QZ(1845);
    const rf = {
      gift: {
        Icon: ff,
        fill: "Gold"
      },
      crate: {
        Icon: function(ZZ) {
          let {
            className: fZ
          } = ZZ;
          return (0, jZ.jsxs)("svg", {
            className: fZ,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, jZ.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, jZ.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, jZ.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, jZ.jsx)("rect", {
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
        Icon: function(ZZ) {
          let {
            className: fZ
          } = ZZ;
          return (0, jZ.jsxs)("svg", {
            className: fZ,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, jZ.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, jZ.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, jZ.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, jZ.jsx)("path", {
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
        Icon: function(ZZ) {
          let {
            className: fZ
          } = ZZ;
          return (0, jZ.jsxs)("svg", {
            className: fZ,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, jZ.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, jZ.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, jZ.jsx)("path", {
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
        Icon: function(ZZ) {
          let {
            className: fZ
          } = ZZ;
          return (0, jZ.jsxs)("svg", {
            className: fZ,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, jZ.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, jZ.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, jZ.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, jZ.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, jZ.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, jZ.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, jZ.jsx)("circle", {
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
        Icon: function(ZZ) {
          let {
            className: fZ
          } = ZZ;
          return (0, jZ.jsxs)("svg", {
            className: fZ,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, jZ.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, jZ.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, jZ.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, jZ.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, jZ.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, jZ.jsx)("circle", {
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
        Icon: function(ZZ) {
          let {
            className: fZ
          } = ZZ;
          return (0, jZ.jsxs)("svg", {
            className: fZ,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, jZ.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, jZ.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: BZ,
        fill: "Ice"
      },
      snowman: {
        Icon: Zf,
        fill: "Ice"
      },
      star: {
        Icon: Qf,
        fill: "Pine"
      },
      wall: {
        Icon: function(ZZ) {
          let {
            className: fZ
          } = ZZ;
          return (0, jZ.jsxs)("svg", {
            className: fZ,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, jZ.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, jZ.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Nf(ZZ) {
      let {
        icon: fZ,
        className: QZ
      } = ZZ;
      if (!fZ || !(fZ in rf)) return null;
      const {
        Icon: aZ,
        fill: sZ
      } = rf[fZ];
      return (0, jZ.jsx)("div", {
        className: `FortsBadge Fill-${sZ}${QZ?` ${QZ}`:""}`,
        children: (0, jZ.jsx)(aZ, {})
      })
    }
    const gf = "snowballFortsIntroShown";

    function If(ZZ) {
      var fZ;
      const QZ = (0, zZ.k)(PZ, ZZ.intro),
        [aZ, sZ] = (0, rZ.useState)(null);
      (0, rZ.useEffect)((() => {
        var ZZ;
        const fZ = performance.now();
        if (QZ.until <= fZ) return;
        const aZ = null !== (ZZ = JZ.j.getItem(gf)) && void 0 !== ZZ ? ZZ : 0;
        JZ.j.setItem(gf, aZ + 1);
        const GZ = aZ < 3;
        sZ({
          view: QZ,
          card: GZ,
          until: GZ ? fZ + 11e3 : QZ.until,
          closableAt: fZ + 1e3
        })
      }), [QZ]);
      return {
        shown: function(ZZ) {
          const [, fZ] = (0, rZ.useState)(0);
          return (0, rZ.useEffect)((() => {
            const QZ = ZZ - performance.now();
            if (QZ <= 0) return;
            const aZ = window.setTimeout((() => {
              fZ((ZZ => ZZ + 1))
            }), QZ);
            return () => {
              window.clearTimeout(aZ)
            }
          }), [ZZ]), ZZ > performance.now()
        }(null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.until) && void 0 !== fZ ? fZ : 0) ? aZ : null,
        close: (0, rZ.useCallback)((() => {
          sZ(null)
        }), [])
      }
    }

    function Cf(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, uZ.J)();
      return (0, jZ.jsxs)(jZ.Fragment, {
        children: [fZ.map, fZ.isNew && (0, jZ.jsx)("span", {
          className: "FortsNewMap",
          children: QZ("clientGameLobby:new")
        }), fZ.modifier && `${fZ.map?" \xb7 ":""}${QZ(TZ[fZ.modifier].name)}`]
      })
    }

    function Kf(ZZ) {
      var fZ, QZ;
      let {
        shown: aZ,
        team: sZ,
        close: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, uZ.J)(), {
        isTouchScreen: yZ
      } = (0, pf.p)(["isTouchScreen"]), NZ = (0, yf.w)(), [gZ, IZ] = (0, rZ.useState)(null), {
        top: CZ
      } = (0, qZ.$)(gZ), vZ = null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.card) && void 0 !== fZ && fZ;
      (0, hZ.b)("FortsStateIntro", vZ);
      const zZ = null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.closableAt) && void 0 !== QZ ? QZ : 0;
      if ((0, rZ.useEffect)((() => {
          if (!vZ) return;
          const ZZ = () => {
            performance.now() >= zZ && GZ()
          };
          return window.addEventListener("pointerdown", ZZ, !0), () => {
            window.removeEventListener("pointerdown", ZZ, !0)
          }
        }), [vZ, zZ, GZ]), !vZ || !aZ) return null;
      const oZ = Boolean(aZ.view.map || aZ.view.modifier);
      return (0, jZ.jsxs)("div", {
        ref: IZ,
        className: KZ()("FortsIntro", `Team-${sZ}`),
        style: null === CZ ? void 0 : {
          top: `max(${CZ}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [oZ && (0, jZ.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, jZ.jsx)(Cf, {
            view: aZ.view
          })
        }), (0, jZ.jsx)("div", {
          className: "FortsIntroLead",
          children: pZ("snowballFortsHud:youreOn")
        }), (0, jZ.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === sZ ? (0, jZ.jsx)(BZ, {
            className: "FortsIntroCrest"
          }) : (0, jZ.jsx)(Zf, {
            className: "FortsIntroCrest"
          }), pZ(OZ[sZ])]
        }), (0, jZ.jsx)("div", {
          className: "FortsIntroGoal",
          children: pZ("snowballFortsHud:introGoal")
        }), (0, jZ.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, jZ.jsx)(uf, {
            icon: "snowflake",
            text: pZ("snowballFortsHud:stepThrow")
          }), (0, jZ.jsx)(uf, {
            icon: "wall",
            text: pZ("snowballFortsHud:stepBuild")
          }), (0, jZ.jsx)(uf, {
            icon: "snowman",
            text: pZ("snowballFortsHud:stepThaw")
          })]
        }), !NZ && (0, jZ.jsx)("div", {
          className: "FortsIntroClose",
          children: pZ(yZ ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, aZ.view.key)
    }

    function vf(ZZ) {
      let {
        shown: fZ,
        team: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, uZ.J)();
      if (!fZ || fZ.card) return null;
      const sZ = Boolean(fZ.view.map || fZ.view.modifier);
      return (0, jZ.jsxs)("div", {
        className: KZ()("FortsTeamChip", `Team-${QZ}`),
        children: ["Ice" === QZ ? (0, jZ.jsx)(BZ, {
          className: "FortsTeamChipCrest"
        }) : (0, jZ.jsx)(Zf, {
          className: "FortsTeamChipCrest"
        }), (0, jZ.jsx)("b", {
          children: aZ(OZ[QZ])
        }), sZ && (0, jZ.jsx)("span", {
          children: (0, jZ.jsx)(Cf, {
            view: fZ.view
          })
        })]
      }, fZ.view.key)
    }

    function uf(ZZ) {
      let {
        icon: fZ,
        text: QZ
      } = ZZ;
      return (0, jZ.jsxs)("div", {
        className: "FortsStep",
        children: [(0, jZ.jsx)(Nf, {
          icon: fZ,
          className: "FortsStepBadge"
        }), (0, jZ.jsx)("span", {
          children: QZ
        })]
      })
    }
    var qf = QZ(66087),
      zf = QZ(66091);

    function hf(ZZ) {
      let {
        store: fZ,
        roundOver: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, uZ.J)(), {
        wire: sZ,
        startsAt: GZ
      } = (0, zZ.k)(HZ, fZ.board), [pZ, yZ, , rZ, , NZ] = sZ, gZ = rZ > 0;
      return !pZ || QZ && !gZ ? null : (0, jZ.jsx)(qf.d, {
        status: (0, jZ.jsx)(zf.i, {
          waiting: gZ,
          waitingFor: rZ,
          startsAt: GZ,
          lead: (0, jZ.jsxs)(jZ.Fragment, {
            children: [pZ, yZ && (0, jZ.jsx)("span", {
              className: "FortsNewMap",
              children: aZ("clientGameLobby:new")
            })]
          }),
          children: NZ ? (0, jZ.jsx)(nf, {
            prize: NZ
          }) : void 0
        }),
        cards: null
      })
    }

    function of(ZZ) {
      let {
        store: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, uZ.J)(), aZ = (0, zZ.k)(HZ, fZ.board).wire[4];
      return 0 === aZ.length ? null : (0, jZ.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, jZ.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, jZ.jsx)(Qf, {
            className: "FortsStarBoardIcon"
          }), QZ("snowballFortsHud:starBoard")]
        }), aZ.map(((ZZ, fZ) => {
          let [QZ, aZ] = ZZ;
          return (0, jZ.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, jZ.jsx)("b", {
              children: fZ + 1
            }), (0, jZ.jsx)("span", {
              children: QZ
            }), (0, jZ.jsxs)("em", {
              children: ["\u2b50 ", aZ]
            })]
          }, QZ)
        })), (0, jZ.jsx)("div", {
          className: "FortsStarBoardHint",
          children: QZ("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function nf(ZZ) {
      let {
        prize: [fZ, QZ]
      } = ZZ;
      const {
        t: aZ
      } = (0, uZ.J)();
      return fZ >= QZ ? (0, jZ.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, jZ.jsx)(ff, {
          className: "FortsPrizeIcon"
        }), aZ("snowballFortsHud:prizeEarned")]
      }) : (0, jZ.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, jZ.jsx)(ff, {
          className: "FortsPrizeIcon"
        }), (0, jZ.jsx)("span", {
          children: aZ("snowballFortsHud:prizeGoal", {
            target: QZ
          })
        }), (0, jZ.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, jZ.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, jZ.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: fZ / QZ * 100 + "%"
              }
            })
          }), (0, jZ.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [fZ, "/", QZ]
          })]
        })]
      })
    }
    const Jf = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function bf(ZZ) {
      let {
        store: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, uZ.J)(), aZ = (0, zZ.k)(iZ, fZ.item), sZ = (0, oZ.f)(aZ.endsAt);
      if (!aZ.item || sZ <= 0) return null;
      const GZ = yZ[aZ.item];
      return (0, jZ.jsxs)("div", {
        className: KZ()("FortsItemChip", `Item-${aZ.item}`),
        children: [(0, jZ.jsx)(Nf, {
          icon: aZ.item,
          className: "FortsItemBadge"
        }), (0, jZ.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, jZ.jsxs)("div", {
            className: "FortsItemName",
            children: [QZ(FZ[aZ.item]), GZ > 0 && (0, jZ.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: GZ
              }, ((ZZ, fZ) => (0, jZ.jsx)("i", {
                className: KZ()({
                  Spent: fZ >= aZ.charges
                })
              }, fZ)))
            })]
          }), (0, jZ.jsx)("div", {
            className: "FortsItemHint",
            children: QZ(Jf[aZ.item])
          }), (0, jZ.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, jZ.jsx)("i", {
              style: {
                animationDuration: `${aZ.ms}ms`,
                animationDelay: `${Math.round(1e3*sZ-aZ.ms)}ms`
              }
            })
          })]
        })]
      }, `${aZ.item}${aZ.endsAt}`)
    }
    const Af = (0, rZ.forwardRef)((function(ZZ, fZ) {
        let {
          item: QZ
        } = ZZ;
        const {
          t: aZ
        } = (0, uZ.J)(), {
          Icon: sZ,
          fill: GZ
        } = rf[QZ && QZ in rf ? QZ : "crate"];
        return (0, jZ.jsxs)("div", {
          ref: fZ,
          className: "FortsMarker Kind-crate",
          children: [(0, jZ.jsx)("div", {
            className: `FortsCrateBadge Fill-${GZ}`,
            children: (0, jZ.jsx)(sZ, {
              className: "FortsMarkerIcon"
            })
          }), (0, jZ.jsx)("span", {
            children: aZ(QZ && QZ in FZ ? FZ[QZ] : "snowballFortsHud:grab")
          })]
        })
      })),
      Wf = "--fortsTopBarBottom",
      Sf = 2 * Math.PI * 15;

    function Lf(ZZ) {
      let {
        store: fZ,
        reticle: QZ,
        markers: aZ
      } = ZZ;
      const sZ = (0, zZ.k)(eZ, fZ.round),
        GZ = (0, zZ.k)(MZ, fZ.self),
        pZ = (0, zZ.k)(XZ, fZ.toasts),
        yZ = (0, zZ.k)(dZ, fZ.markers),
        rZ = (0, zZ.k)(tZ, fZ.frozenBy),
        NZ = "roundEnd" === (0, zZ.k)(EZ, fZ.roundEnd).wire[0],
        gZ = "round" === sZ.wire[0] ? sZ.wire[1] : null,
        IZ = If(fZ);
      return (0, jZ.jsxs)(jZ.Fragment, {
        children: [(0, jZ.jsx)(tf, {
          wire: yZ,
          markers: aZ
        }), (0, jZ.jsx)(Ef, {
          self: GZ,
          frozenByName: rZ[0],
          markers: aZ
        }), (0, jZ.jsx)(df, {
          reticle: QZ
        }), gZ && (0, jZ.jsx)(Kf, {
          shown: IZ.shown,
          team: gZ,
          close: IZ.close
        }), (0, jZ.jsx)(Gf, {
          store: fZ
        }), (0, jZ.jsx)(Hf, {
          toast: pZ.big,
          className: "FortsBig"
        }), !NZ && (0, jZ.jsx)(ef, {
          round: sZ,
          markers: aZ,
          intro: IZ.shown
        }), !gZ && (0, jZ.jsx)(hf, {
          store: fZ,
          roundOver: NZ
        }), !gZ && !NZ && (0, jZ.jsx)(of, {
          store: fZ
        }), (0, jZ.jsxs)(vZ.e, {
          children: [(0, jZ.jsx)(bf, {
            store: fZ
          }), (0, jZ.jsx)(Hf, {
            toast: pZ.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const ef = (0, rZ.memo)((function(ZZ) {
      let {
        round: fZ,
        markers: QZ,
        intro: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, uZ.J)(), [GZ, pZ] = (0, rZ.useState)(null), {
        top: yZ
      } = (0, qZ.$)(GZ), NZ = "round" === fZ.wire[0] ? fZ.wire[5] : null;
      if ((0, rZ.useLayoutEffect)((() => {
          if (!GZ) return;
          const ZZ = GZ.querySelector(".FortsClock"),
            fZ = () => {
              var fZ, aZ;
              const sZ = (null !== ZZ && void 0 !== ZZ ? ZZ : GZ).getBoundingClientRect().bottom;
              QZ.setTopBarBottom(sZ), QZ.refreshRootFont();
              const pZ = null !== (fZ = null === (aZ = GZ.offsetParent) || void 0 === aZ ? void 0 : aZ.getBoundingClientRect().top) && void 0 !== fZ ? fZ : 0;
              document.documentElement.style.setProperty(Wf, `${Math.ceil(sZ-pZ)}px`)
            };
          fZ();
          const aZ = new ResizeObserver(fZ);
          return aZ.observe(GZ), null === ZZ || void 0 === ZZ || ZZ.addEventListener("transitionend", fZ), ZZ && aZ.observe(ZZ), () => {
            aZ.disconnect(), null === ZZ || void 0 === ZZ || ZZ.removeEventListener("transitionend", fZ), QZ.setTopBarBottom(0), document.documentElement.style.removeProperty(Wf)
          }
        }), [GZ, yZ, NZ, QZ]), "round" !== fZ.wire[0]) return null;
      const [, gZ, IZ, CZ, , vZ] = fZ.wire, zZ = IZ / CZ * 100;
      return (0, jZ.jsxs)("div", {
        ref: pZ,
        className: KZ()("FortsTopBar", `You-${gZ}`, `Phase-${vZ}`),
        style: null === yZ ? void 0 : {
          top: yZ
        },
        children: [(0, jZ.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, jZ.jsx)(BZ, {
            className: "FortsCrestIcon"
          }), (0, jZ.jsx)("span", {
            children: sZ("snowballFortsHud:ice")
          }), "Ice" === gZ && (0, jZ.jsx)("em", {
            children: sZ("snowballFortsHud:you")
          })]
        }), (0, jZ.jsx)(Mf, {
          team: "Ice",
          rows: IZ,
          leading: 2 * IZ > CZ,
          move: fZ.move
        }), (0, jZ.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, jZ.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${zZ}%`
            }
          }), (0, jZ.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${zZ}%`
            }
          }, IZ)]
        }), (0, jZ.jsx)(Mf, {
          team: "Snow",
          rows: CZ - IZ,
          leading: 2 * IZ < CZ,
          move: fZ.move
        }), (0, jZ.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, jZ.jsx)(Zf, {
            className: "FortsCrestIcon"
          }), (0, jZ.jsx)("span", {
            children: sZ("snowballFortsHud:snow")
          }), "Snow" === gZ && (0, jZ.jsx)("em", {
            children: sZ("snowballFortsHud:you")
          })]
        }), (0, jZ.jsx)(Xf, {
          round: fZ
        }), (0, jZ.jsx)(vf, {
          shown: aZ,
          team: gZ
        })]
      })
    }));

    function Mf(ZZ) {
      var fZ, QZ;
      let {
        team: aZ,
        rows: sZ,
        leading: GZ,
        move: pZ
      } = ZZ;
      const yZ = (null === pZ || void 0 === pZ ? void 0 : pZ.gainer) === aZ ? pZ : null,
        [NZ, gZ] = (0, rZ.useState)(null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ.key) && void 0 !== fZ ? fZ : 0),
        IZ = null !== yZ && yZ.key !== NZ;
      return (0, jZ.jsxs)("div", {
        className: KZ()("FortsRowsHeld", aZ, {
          Leading: GZ
        }),
        children: [(0, jZ.jsx)("b", {
          className: KZ()({
            Gained: IZ
          }),
          children: sZ
        }, `rows${null!==(QZ=null===yZ||void 0===yZ?void 0:yZ.key)&&void 0!==QZ?QZ:0}`), IZ && (0, jZ.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            gZ(yZ.key)
          },
          children: ["+", yZ.rows]
        }, `gain${yZ.key}`)]
      })
    }

    function Xf(ZZ) {
      let {
        round: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, uZ.J)(), aZ = Math.max(0, Math.ceil((0, oZ.f)(fZ.endsAt)));
      if ("round" !== fZ.wire[0]) return null;
      const sZ = fZ.wire[5],
        GZ = "starting" === sZ ? Math.ceil(fZ.wire[4] / 1e3) : aZ,
        pZ = "starting" !== sZ && aZ <= 10;
      return (0, jZ.jsxs)("div", {
        className: KZ()("FortsClock", {
          Urgent: pZ
        }),
        children: ["blizzard" === sZ && (0, jZ.jsx)("span", {
          className: "FortsClockTag",
          children: QZ("snowballFortsHud:blizzard")
        }), "suddenDeath" === sZ && (0, jZ.jsx)("span", {
          className: "FortsClockTag",
          children: QZ("snowballFortsHud:suddenDeath")
        }), (0, jZ.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(GZ / 60), ":", String(GZ % 60).padStart(2, "0")]
        }, pZ ? GZ : "time")]
      })
    }
    const df = (0, rZ.memo)((function(ZZ) {
      let {
        reticle: fZ
      } = ZZ;
      return (0, jZ.jsxs)("div", {
        className: "FortsReticle",
        ref: fZ.bindElement,
        children: [(0, jZ.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, jZ.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, jZ.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Sf
            }
          }), (0, jZ.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, jZ.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, jZ.jsx)(BZ, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function Ef(ZZ) {
      let {
        self: fZ,
        frozenByName: QZ,
        markers: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, uZ.J)(), GZ = (0, oZ.f)(fZ.frozenEndsAt), pZ = 0 !== fZ.frozenEndsAt && GZ > 0, yZ = (0, oZ.f)(fZ.protectedEndsAt) > 0 && 0 !== fZ.protectedEndsAt;
      return (0, hZ.b)("FortsStateFrozen", pZ), pZ ? (0, jZ.jsxs)("div", {
        className: KZ()("FortsFrozen", {
          Thawing: fZ.thawing
        }),
        children: [(0, jZ.jsx)("div", {
          className: "FortsFrost"
        }), (0, jZ.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, jZ.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, jZ.jsx)(BZ, {
              className: "FortsFrozenIcon"
            }), sZ("snowballFortsHud:frozen")]
          }), QZ && (0, jZ.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, jZ.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: aZ.bindArrow,
              children: "\u25b2"
            }), sZ("snowballFortsHud:frozenBy", {
              name: wZ(QZ)
            })]
          }), (0, jZ.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, jZ.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, jZ.jsx)("i", {
                style: {
                  animationDuration: `${fZ.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*GZ-fZ.frozenMs)}ms`
                }
              }, fZ.frozenEndsAt)
            }), (0, jZ.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(GZ)
            })]
          }), (0, jZ.jsx)("div", {
            className: "FortsFrozenHint",
            children: fZ.thawing ? sZ("snowballFortsHud:thawing") : sZ("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : yZ ? (0, jZ.jsx)("div", {
        className: "FortsSafe",
        children: sZ("snowballFortsHud:safe")
      }) : null
    }
    const tf = (0, rZ.memo)((function(ZZ) {
      let {
        wire: fZ,
        markers: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, uZ.J)();
      return (0, jZ.jsxs)("div", {
        ref: QZ.bindRoot,
        className: "FortsMarkers",
        children: [(0, jZ.jsxs)("div", {
          ref: QZ.bindThawBar,
          className: "FortsThawBar",
          children: [(0, jZ.jsx)("span", {
            children: aZ("snowballFortsHud:thawingFriend")
          }), (0, jZ.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, jZ.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, jZ.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, jZ.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: fZ.map(((ZZ, fZ) => {
            let [aZ] = ZZ;
            return "frozenFriend" === aZ ? (0, jZ.jsxs)("g", {
              ref: QZ.bindRing(fZ),
              children: [(0, jZ.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, jZ.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${aZ}${fZ}`) : null
          }))
        }), fZ.map(((ZZ, fZ) => {
          let [sZ, , , , , , GZ] = ZZ;
          return "crate" === sZ ? (0, jZ.jsx)(Af, {
            ref: QZ.bindMarker(fZ),
            item: null !== GZ && void 0 !== GZ ? GZ : ""
          }, `${sZ}${fZ}`) : "present" === sZ ? (0, jZ.jsxs)("div", {
            ref: QZ.bindMarker(fZ),
            className: "FortsMarker Kind-present",
            children: [(0, jZ.jsx)(ff, {
              className: "FortsMarkerIcon"
            }), (0, jZ.jsx)("span", {
              children: aZ("snowballFortsHud:grab")
            })]
          }, `${sZ}${fZ}`) : (0, jZ.jsxs)("div", {
            ref: QZ.bindMarker(fZ),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, jZ.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, jZ.jsx)(BZ, {
                className: "FortsMarkerIcon"
              }), (0, jZ.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, jZ.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, jZ.jsx)("span", {
              className: "FortsThawOut",
              children: aZ("snowballFortsHud:thaw")
            }), (0, jZ.jsx)("span", {
              className: "FortsThawBlocked",
              children: aZ("snowballFortsHud:thawBlocked")
            }), (0, jZ.jsxs)("span", {
              className: "FortsThawIn",
              children: [aZ("snowballFortsHud:thawStay"), " ", (0, jZ.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${sZ}${fZ}`)
        }))]
      })
    }));

    function Hf(ZZ) {
      let {
        toast: fZ,
        className: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, uZ.J)(), sZ = function(ZZ) {
        const [, fZ] = (0, rZ.useState)(0);
        (0, rZ.useEffect)((() => {
          if (!ZZ) return;
          const QZ = [ZZ.until, ZZ.until + bZ].map((ZZ => window.setTimeout((() => {
            fZ((ZZ => ZZ + 1))
          }), Math.max(0, ZZ - performance.now()))));
          return () => {
            for (const ZZ of QZ) window.clearTimeout(ZZ)
          }
        }), [ZZ]);
        const QZ = performance.now();
        if (!ZZ || QZ >= ZZ.until + bZ) return "hidden";
        return QZ >= ZZ.until ? "leaving" : "shown"
      }(fZ);
      if ("hidden" === sZ || !fZ) return null;
      const [, GZ, pZ, , yZ] = fZ.wire, {
        title: NZ,
        detail: gZ
      } = function(ZZ, fZ) {
        switch (fZ[0]) {
          case "countdown":
            return {
              title: String(fZ[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: ZZ(RZ[fZ[1]].title), detail: ZZ("snowballFortsHud:toastMomentSoon", {
                seconds: fZ[2]
              })
            };
          case "moment":
            return {
              title: ZZ(RZ[fZ[1]].title), detail: ZZ(RZ[fZ[1]].detail)
            };
          case "modifier": {
            const QZ = TZ[fZ[1]];
            return {
              title: ZZ("snowballFortsHud:toastModifier", {
                name: ZZ(QZ.name)
              }),
              detail: ZZ(QZ.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: ZZ("streakLost" === fZ[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: ZZ("snowballFortsHud:toastStreakEnded", {
                by: wZ(fZ[1]),
                name: wZ(fZ[2]),
                rows: fZ[3]
              })
            };
          case "streakYou":
            return {
              title: ZZ("snowballFortsHud:toastStreakYou", {
                count: fZ[1]
              }), detail: ZZ("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: fZ[1] ? ZZ("snowballFortsHud:toastCrateFor", {
                team: ZZ(OZ[fZ[1]])
              }) : ZZ("snowballFortsHud:toastCrateDrop"), detail: ZZ(fZ[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: ZZ("snowballFortsHud:toastAlreadyHaveItem", {
                item: ZZ(FZ[fZ[1]])
              }), detail: ZZ("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: ZZ(lZ[fZ[0]], {
                item: ZZ(FZ[fZ[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: ZZ("snowballFortsHud:toastEnemyHasItem", {
                name: wZ(fZ[1]),
                item: ZZ(FZ[fZ[2]])
              }), detail: ZZ("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === fZ[1] ? ZZ("snowballFortsHud:toastMistletoeThawedOne") : ZZ("snowballFortsHud:toastMistletoeThawedMany", {
                count: fZ[1]
              }), detail: ZZ("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return fZ[2] ? {
              title: ZZ("snowballFortsHud:toastPresentForYou"),
              detail: ZZ("snowballFortsHud:toastPresentGrab", {
                rows: fZ[3]
              })
            } : {
              title: ZZ("snowballFortsHud:toastPresentFor", {
                team: ZZ(OZ[fZ[1]])
              }),
              detail: ZZ("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: ZZ("snowballFortsHud:toastGotPresent"), detail: ZZ("snowballFortsHud:toastPresentMoves", {
                rows: fZ[1]
              })
            };
          case "almostThere":
            return {
              title: ZZ("snowballFortsHud:toastAlmostThere"), detail: ZZ("snowballFortsHud:toastPushInto", {
                team: ZZ(OZ[fZ[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [QZ, aZ] = xZ[fZ[0]];
            return {
              title: ZZ(QZ, {
                name: wZ(fZ[1])
              }),
              detail: ZZ(aZ)
            }
          }
          default: {
            const [QZ, aZ] = mZ[fZ[0]];
            return {
              title: ZZ(QZ),
              detail: aZ ? ZZ(aZ) : ""
            }
          }
        }
      }(aZ, GZ), IZ = (0, jZ.jsxs)("div", {
        className: KZ()(QZ, `Tone-${pZ}`, {
          Leaving: "leaving" === sZ,
          HasIcon: !!yZ
        }),
        children: [(0, jZ.jsx)(Nf, {
          icon: yZ,
          className: `${QZ}Badge`
        }), (0, jZ.jsxs)("div", {
          className: `${QZ}Text`,
          children: [(0, jZ.jsx)("div", {
            className: `${QZ}Title`,
            children: NZ
          }), gZ && (0, jZ.jsx)("div", {
            className: `${QZ}Detail`,
            children: gZ
          })]
        })]
      }, fZ.key);
      return "FortsPlate" === QZ ? (0, jZ.jsx)("div", {
        className: KZ()("FortsPlateWrap", {
          Leaving: "leaving" === sZ
        }),
        children: IZ
      }, fZ.key) : IZ
    }
    var Pf = QZ(66207),
      Uf = QZ(66455);
    const kf = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class Vf {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.store = QZ, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Df(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ZZ => {
          this.bar = ZZ ? {
            root: ZZ,
            fill: ZZ.querySelector(".FortsThawBarFill"),
            seconds: ZZ.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ZZ => {
          this.root = ZZ, this.shownSelfFrozen = !1
        }, this.bindArrow = ZZ => {
          this.arrow = ZZ, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.RJ = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Df()
        }, window.addEventListener("resize", this.RJ)
      }
      bindMarker(ZZ) {
        let fZ = this.refs.get(ZZ);
        return fZ || (fZ = fZ => {
          this.shownFlags.delete(ZZ), this.shownEdgeDeg.delete(ZZ), fZ ? this.markers.set(ZZ, {
            marker: fZ,
            meter: fZ.querySelector(".FortsThawMeterFill"),
            seconds: fZ.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ZZ)
        }, this.refs.set(ZZ, fZ)), fZ
      }
      bindRing(ZZ) {
        let fZ = this.ringRefs.get(ZZ);
        return fZ || (fZ = fZ => {
          fZ ? this.rings.set(ZZ, {
            group: fZ,
            paths: [...fZ.querySelectorAll("path")]
          }) : this.rings.delete(ZZ)
        }, this.ringRefs.set(ZZ, fZ)), fZ
      }
      setTopBarBottom(ZZ) {
        this.topBarBottom = ZZ
      }
      refreshRootFont() {
        this.rootFontPx = Df()
      }
      frame(ZZ) {
        const fZ = (50 - ZZ.screenBandPct.y) / 100 * this.viewport.height,
          QZ = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + fZ
          },
          aZ = this.api.checkValid(this.localPlayerId) ? this.api.eW(this.localPlayerId) : null,
          sZ = performance.now(),
          pZ = this.store.self.frozenEndsAt > sZ;
        this.root && pZ !== this.shownSelfFrozen && (this.shownSelfFrozen = pZ, this.root.classList.toggle("SelfFrozen", pZ)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ZZ => {
          let [fZ] = ZZ;
          return "frozenFriend" === fZ
        })).length));
        let yZ = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const rZ = (this.touch ? 3 : 2.5) * this.rootFontPx,
          NZ = this.store.markers.map(((ZZ, fZ) => fZ)).sort(((ZZ, fZ) => {
            var QZ, aZ;
            return (null !== (QZ = kf[this.store.markers[ZZ][0]]) && void 0 !== QZ ? QZ : 9) - (null !== (aZ = kf[this.store.markers[fZ][0]]) && void 0 !== aZ ? aZ : 9)
          }));
        for (const gZ of NZ) {
          const [fZ, NZ, IZ, CZ, KZ, vZ] = this.store.markers[gZ], uZ = this.markers.get(gZ);
          if (!uZ) continue;
          this.target[0] = NZ, this.target[1] = IZ + 3.3, this.target[2] = CZ;
          const qZ = ZZ.projectWorldPosToViewport(this.target),
            zZ = null !== qZ && void 0 !== qZ ? qZ : ZZ.projectWorldPosToScreenPos(this.target),
            hZ = (0, Uf.d)({
              x: zZ.x,
              y: zZ.y,
              text: qZ
            }, QZ, this.viewport),
            oZ = !qZ || hZ.x !== zZ.x || hZ.y !== zZ.y;
          if (oZ && this.touch && hZ.y > 55 && (hZ.x = Math.min(hZ.x, 78)), oZ) {
            this.spreadOnEdge(hZ);
            const ZZ = Math.round(180 * Math.atan2((hZ.y - 50) / 100 * this.viewport.height, (hZ.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(gZ) !== ZZ && (this.shownEdgeDeg.set(gZ, ZZ), uZ.marker.style.setProperty("--edgeDeg", 5 * ZZ + "deg"))
          }
          oZ || this.spreadOnScreen(hZ);
          const nZ = !oZ && Math.hypot((hZ.x - 50) / 100 * this.viewport.width, (hZ.y - 50) / 100 * this.viewport.height) < rZ;
          if (this.showFlags(gZ, uZ.marker, oZ, nZ), (0, Pf.c)(uZ.marker, Math.round(100 * hZ.x) / 100, Math.round(100 * hZ.y) / 100), "frozenFriend" === fZ) {
            const fZ = aZ && !pZ ? Math.hypot(aZ[0] - NZ, aZ[2] - CZ) : 1 / 0,
              QZ = this.runThaw(gZ, uZ, fZ <= GZ, KZ, vZ, sZ);
            fZ <= GZ && (yZ = Math.max(yZ, QZ)), this.drawRing(gZ, ZZ, NZ, IZ, CZ, fZ)
          }
        }
        this.showBar(yZ), this.turnArrow(ZZ.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.RJ), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ZZ, fZ, QZ, aZ, sZ, GZ) {
        let yZ = this.thaw.get(ZZ);
        yZ || (yZ = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ZZ, yZ)), QZ && !yZ.inRange && (yZ.enteredAt = GZ);
        let rZ = 0;
        var NZ;
        (sZ && (rZ = aZ + (GZ - this.store.markersAt) / pZ * 100), QZ && (rZ = Math.max(rZ, (GZ - yZ.enteredAt) / pZ * 100)), rZ = QZ || sZ ? Math.min(100, Math.max(rZ, yZ.shownPct)) : 0, QZ !== yZ.inRange && (yZ.inRange = QZ, fZ.marker.classList.toggle("InRange", QZ)), Math.round(rZ) !== Math.round(yZ.shownPct)) && (null === (NZ = fZ.meter) || void 0 === NZ || NZ.style.setProperty("stroke-dashoffset", String(100 - Math.round(rZ))));
        yZ.shownPct = rZ;
        const gZ = Yf(rZ);
        return fZ.seconds && gZ !== yZ.seconds && (yZ.seconds = gZ, fZ.seconds.textContent = gZ), rZ
      }
      showFlags(ZZ, fZ, QZ, aZ) {
        const sZ = (QZ ? 1 : 0) | (aZ ? 2 : 0);
        this.shownFlags.get(ZZ) === sZ && this.shownMarkerEls.get(ZZ) === fZ || (this.shownFlags.set(ZZ, sZ), this.shownMarkerEls.set(ZZ, fZ), fZ.classList.toggle("AtEdge", QZ), fZ.classList.toggle("NearCentre", aZ))
      }
      spreadOnScreen(ZZ) {
        const {
          width: fZ,
          height: QZ
        } = this.viewport;
        for (let aZ = 0; aZ < 4; aZ++) {
          const aZ = this.screenPlaced.find((aZ => Math.hypot((aZ.x - ZZ.x) / 100 * fZ, (aZ.y - ZZ.y) / 100 * QZ) < 52));
          if (!aZ) break;
          const sZ = ZZ.x >= aZ.x ? 1 : -1;
          ZZ.x = Math.max(2, Math.min(98, aZ.x + sZ * (60 / fZ) * 100))
        }
        this.screenPlaced.push({
          x: ZZ.x,
          y: ZZ.y
        })
      }
      spreadOnEdge(ZZ) {
        const {
          width: fZ,
          height: QZ
        } = this.viewport, aZ = Math.abs(ZZ.x - 50) / 100 >= Math.abs(ZZ.y - 50) / 100 - .001 && (ZZ.x < 10 || ZZ.x > 90);
        for (let sZ = 0; sZ < 6; sZ++) {
          if (!this.edgePlaced.some((aZ => Math.hypot((aZ.x - ZZ.x) / 100 * fZ, (aZ.y - ZZ.y) / 100 * QZ) < 48))) break;
          aZ ? ZZ.y = Math.min(90, ZZ.y + 48 / QZ * 100) : ZZ.x = Math.min(90, ZZ.x + 48 / fZ * 100)
        }
        this.edgePlaced.push({
          x: ZZ.x,
          y: ZZ.y
        })
      }
      showBar(ZZ) {
        var fZ;
        if (!this.bar) return;
        const QZ = Math.round(ZZ);
        if (QZ === this.barShownPct) return;
        const aZ = QZ >= 0;
        if (aZ !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", aZ), this.barShownPct = QZ, QZ < 0) return;
        null === (fZ = this.bar.fill) || void 0 === fZ || fZ.style.setProperty("transform", `scaleX(${QZ/100})`);
        const sZ = Yf(ZZ);
        this.bar.seconds && sZ !== this.barSeconds && (this.barSeconds = sZ, this.bar.seconds.textContent = sZ)
      }
      keepThawFor(ZZ) {
        ZZ !== this.shownCount && (this.shownCount = ZZ, this.thaw.clear())
      }
      drawRing(ZZ, fZ, QZ, aZ, sZ, pZ) {
        var yZ;
        const rZ = this.rings.get(ZZ);
        if (!rZ) return;
        const NZ = pZ <= GZ;
        rZ.group.classList.contains("InRange") !== NZ && rZ.group.classList.toggle("InRange", NZ);
        let gZ = "";
        if (pZ <= 24) {
          let ZZ = !1;
          for (let pZ = 0; pZ <= 40; pZ++) {
            const yZ = pZ / 40 * Math.PI * 2;
            this.target[0] = QZ + Math.cos(yZ) * GZ, this.target[1] = aZ + .06, this.target[2] = sZ + Math.sin(yZ) * GZ;
            const rZ = fZ.projectWorldPosToViewport(this.target);
            rZ ? (gZ += `${ZZ?"L":"M"}${rZ.x.toFixed(2)} ${rZ.y.toFixed(2)}`, ZZ = !0) : ZZ = !1
          }
        }
        if ((null === (yZ = rZ.paths[0]) || void 0 === yZ ? void 0 : yZ.getAttribute("d")) !== gZ)
          for (const GZ of rZ.paths) GZ.setAttribute("d", gZ)
      }
      turnArrow(ZZ) {
        const [fZ, QZ, aZ] = this.store.frozenBy;
        if (!this.arrow || !fZ || !this.api.checkValid(this.localPlayerId)) return;
        const sZ = this.api.eW(this.localPlayerId),
          GZ = Math.round(180 * (Math.atan2(QZ - sZ[0], aZ - sZ[2]) - ZZ) / Math.PI);
        GZ !== this.shownArrowDeg && (this.shownArrowDeg = GZ, this.arrow.style.transform = `rotate(${GZ}deg)`)
      }
    }
    const Df = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Yf = ZZ => `${Math.max(0,(100-ZZ)/100*1.5).toFixed(1)}s`;
    QZ(913).h.clientTicksPerSecond;
    var Of = QZ(39747);
    const Ff = "FortsHudActive";
    class Tf {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.store = QZ, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = ZZ => {
          this.element = ZZ, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = ZZ => {
          let {
            duration: fZ
          } = ZZ;
          if (!(fZ >= 300) || !this.holdsLauncher()) return;
          const QZ = performance.now();
          this.firedAt = QZ, this.readyAt = QZ + fZ, this.fireMs = fZ
        }, this.onTouchEnd = ZZ => {
          const fZ = ZZ.changedTouches[0];
          fZ && ZZ.target instanceof HTMLCanvasElement && (this.tap = {
            x: fZ.clientX,
            y: fZ.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(Ff), this.barToken = nZ.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const ZZ = this.element;
        if (!ZZ) return;
        const fZ = performance.now(),
          QZ = this.store.self.frozenEndsAt > fZ,
          aZ = Math.max(0, this.readyAt - fZ),
          sZ = Math.round(48 * (1 - Math.min(1, aZ / this.fireMs))) / 48;
        sZ !== this.shownFill && (this.shownFill = sZ, ZZ.style.setProperty("--fortsReload", String(sZ)));
        const GZ = 0 === aZ;
        GZ !== this.shownReady && (GZ && !1 === this.shownReady && !QZ && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = GZ, ZZ.classList.toggle("Ready", GZ)), QZ !== this.shownFrozen && (this.shownFrozen = QZ, ZZ.classList.toggle("Frozen", QZ));
        const pZ = (0, Of.c)();
        pZ !== this.shownTapAim && (this.shownTapAim = pZ, ZZ.classList.toggle("TapAim", pZ)), GZ || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const yZ = pZ && this.tapPlaced && fZ < this.tapShownUntil;
        yZ !== this.shownTapVisible && (this.shownTapVisible = yZ, ZZ.classList.toggle("TapShown", yZ))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const ZZ = performance.now();
        if (!(this.store.self.frozenEndsAt > ZZ) && this.holdsLauncher()) {
          if ((0, Of.c)()) {
            if (ZZ - this.tap.at > 150) return;
            this.placeAtTap()
          }
          ZZ >= this.readyAt - 50 || ZZ - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const ZZ of this.timers.values()) window.clearTimeout(ZZ);
        nZ.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(Ff), this.element = null
      }
      holdsLauncher() {
        var ZZ;
        return "Snowball Launcher" === (null === (ZZ = this.api.dD(this.localPlayerId)) || void 0 === ZZ ? void 0 : ZZ.name)
      }
      placeAtTap() {
        const ZZ = this.element;
        ZZ && (this.tapPlaced = !0, ZZ.style.setProperty("--fortsTapX", `${this.tap.x}px`), ZZ.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(ZZ, fZ) {
        const QZ = this.element;
        QZ && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + fZ), QZ.classList.remove(ZZ), QZ.offsetWidth, QZ.classList.add(ZZ), window.clearTimeout(this.timers.get(ZZ)), this.timers.set(ZZ, window.setTimeout((() => {
          QZ.classList.remove(ZZ)
        }), fZ)))
      }
    }
    class Rf {
      constructor(ZZ) {
        this.api = ZZ, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ZZ, fZ) {
        const QZ = document.createElement("div");
        QZ.className = "FortsSplat Froze", QZ.hidden = !0;
        for (let sZ = 0; sZ < 8; sZ++) {
          const ZZ = document.createElement("i");
          ZZ.style.rotate = 45 * sZ + "deg", QZ.append(ZZ)
        }
        const aZ = document.createElement("b");
        aZ.textContent = "FROZEN!", QZ.append(aZ), this.root.append(QZ), this.splats.push({
          element: QZ,
          victimId: ZZ,
          feet: fZ,
          until: performance.now() + 800
        })
      }
      frame(ZZ) {
        if (0 === this.splats.length) return;
        const fZ = performance.now();
        this.splats = this.splats.filter((QZ => {
          var aZ;
          if (fZ >= QZ.until) return QZ.element.remove(), !1;
          const sZ = null !== (aZ = this.api.getPositionView(QZ.victimId)) && void 0 !== aZ ? aZ : QZ.feet;
          this.target[0] = sZ[0], this.target[1] = sZ[1] + 1.1, this.target[2] = sZ[2];
          const GZ = ZZ.projectWorldPosToViewport(this.target);
          return (0, Pf.d)(QZ.element, !GZ), GZ && (0, Pf.c)(QZ.element, GZ.x, GZ.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const mf = {
      ...IZ.f,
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
    const lf = function(ZZ, fZ, QZ, aZ) {
      let {
        localPlayerId: sZ
      } = aZ;
      const GZ = new YZ;
      let pZ = null,
        yZ = null,
        IZ = null,
        CZ = null,
        KZ = null;
      return {
        onCreate: ZZ => {
          pZ = new Tf(ZZ, sZ, GZ), yZ = new Vf(ZZ, sZ, GZ), IZ = new Rf(ZZ), CZ = new gZ.c(ZZ, mf), KZ = (0, NZ.J)((0, rZ.createElement)(Lf, {
            store: GZ,
            reticle: pZ,
            markers: yZ
          }))
        },
        onClose: () => {
          var ZZ, fZ, QZ, aZ, sZ;
          null === (ZZ = KZ) || void 0 === ZZ || ZZ(), null === (fZ = pZ) || void 0 === fZ || fZ.dispose(), pZ = null, null === (QZ = yZ) || void 0 === QZ || QZ.dispose(), yZ = null, null === (aZ = IZ) || void 0 === aZ || aZ.dispose(), IZ = null, null === (sZ = CZ) || void 0 === sZ || sZ.dispose(), CZ = null, GZ.dispose()
        },
        onAfterRender: (ZZ, fZ) => {
          var QZ, aZ, sZ, rZ;
          null === (QZ = pZ) || void 0 === QZ || QZ.frame(), null === (aZ = yZ) || void 0 === aZ || aZ.frame(fZ), null === (sZ = IZ) || void 0 === sZ || sZ.frame(fZ), null === (rZ = CZ) || void 0 === rZ || rZ.onAfterRender(fZ.cameraPosition, function(ZZ) {
            const fZ = ZZ.round.wire;
            return "round" !== fZ[0] ? 0 : "blizzard" === fZ[5] || "suddenDeath" === fZ[5] ? 1 : .25
          }(GZ))
        },
        onPlayerClick: ZZ => {
          var fZ;
          ZZ === sZ && (null === (fZ = pZ) || void 0 === fZ || fZ.clicked())
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          switch (ZZ) {
            case "fortsRound":
              GZ.receiveRound(fZ);
              break;
            case "fortsSelf":
              GZ.receiveSelf(fZ);
              break;
            case "fortsToast":
              GZ.receiveToast(fZ);
              break;
            case "fortsIntro":
              GZ.receiveIntro(fZ);
              break;
            case "fortsHit": {
              var QZ, aZ;
              const [ZZ, sZ, GZ, yZ] = fZ;
              null === (QZ = pZ) || void 0 === QZ || QZ.hit(), null === (aZ = IZ) || void 0 === aZ || aZ.add(ZZ, [sZ, GZ, yZ]);
              break
            }
            case "fortsFrozenBy":
              GZ.receiveFrozenBy(fZ);
              break;
            case "fortsMarkers":
              GZ.receiveMarkers(fZ);
              break;
            case "fortsBoard":
              GZ.receiveBoard(fZ);
              break;
            case "fortsItem":
              GZ.receiveItem(fZ);
              break;
            case "fortsRoundEnd":
              GZ.receiveRoundEnd(fZ)
          }
        }
      }
    }
  },
  65973: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      i: () => yZ,
      k: () => sZ
    });
    const aZ = 1 / .6;

    function sZ(ZZ, fZ, QZ) {
      return {
        at: ZZ,
        colours: [fZ, QZ],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const GZ = {
      kind: "smokePuff"
    };

    function pZ(ZZ) {
      const [
        [fZ, QZ, aZ],
        [sZ, GZ, pZ]
      ] = ZZ.colours, [yZ, rZ] = "number" === typeof ZZ.alpha ? [ZZ.alpha, ZZ.alpha] : ZZ.alpha, NZ = {
        minColor: [fZ, QZ, aZ, yZ],
        maxColor: [sZ, GZ, pZ, rZ]
      }, gZ = [{
        timeFraction: 0,
        ...NZ
      }];
      return ZZ.hold && gZ.push({
        timeFraction: ZZ.hold,
        ...NZ
      }), gZ.push({
        timeFraction: 1,
        minColor: [fZ, QZ, aZ, 0],
        maxColor: [sZ, GZ, pZ, 0]
      }), gZ
    }
    class yZ {
      constructor(ZZ, fZ, QZ) {
        this.style = ZZ, this.capacity = fZ, this.half = QZ, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ZZ, fZ, QZ) {
        var aZ;
        let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (QZ === this.lastFrame) return !1;
        if (this.lastFrame = QZ, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const GZ = null !== (aZ = this.particles) && void 0 !== aZ ? aZ : this.make(ZZ, fZ, QZ);
        return GZ && (GZ.moveTo(fZ, this.half), GZ.emit(sZ)), !0
      }
      make(ZZ, fZ, QZ) {
        if (QZ - this.failedFrame < this.retryFrames && QZ >= this.failedFrame) return null;
        const sZ = ZZ.createParticles(function(ZZ, fZ) {
          var QZ, sZ;
          return {
            texture: null !== (QZ = ZZ.texture) && void 0 !== QZ ? QZ : ZZ.soft ? GZ : "square_particle",
            capacity: fZ,
            minLifeTime: ZZ.life[0] / aZ,
            maxLifeTime: ZZ.life[1] / aZ,
            minEmitPower: ZZ.power[0] * aZ,
            maxEmitPower: ZZ.power[1] * aZ,
            minSize: ZZ.size[0],
            maxSize: ZZ.size[1],
            emitRate: 0,
            gravity: [0, ZZ.lift * aZ * aZ, 0],
            dir1: [-ZZ.spread, 1, -ZZ.spread],
            dir2: [ZZ.spread, 1, ZZ.spread],
            colorGradients: ZZ.ramp ? (sZ = ZZ.ramp, sZ.map((ZZ => {
              let {
                at: fZ,
                colours: [
                  [QZ, aZ, sZ],
                  [GZ, pZ, yZ]
                ],
                alpha: rZ
              } = ZZ;
              return {
                timeFraction: fZ,
                minColor: [QZ, aZ, sZ, rZ],
                maxColor: [GZ, pZ, yZ, rZ]
              }
            }))) : pZ(ZZ),
            blendMode: ZZ.blendMode,
            shrinkFrom: ZZ.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: fZ,
          half: this.half
        });
        return sZ.isLive() ? (this.retryFrames = 0, this.particles = sZ, sZ) : (sZ.dispose(), this.failedFrame = QZ, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.particles) || void 0 === ZZ || ZZ.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66547: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(116);
    class sZ {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.style = fZ, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, aZ.isMobile)() ? fZ.touch : fZ.desktop;
        const {
          half: QZ,
          low: sZ,
          high: GZ
        } = fZ.box;
        this.boxHalfExtents = [QZ, (GZ - sZ) / 2, QZ]
      }
      onAfterRender(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const QZ = performance.now(),
          aZ = 0 === this.lastMs ? 0 : Math.min(QZ - this.lastMs, 250) / 1e3;
        this.lastMs = QZ;
        const {
          half: sZ,
          low: GZ,
          high: pZ
        } = this.style.box, yZ = Math.hypot(ZZ[0] - this.last[0], ZZ[1] - this.last[1], ZZ[2] - this.last[2]) > sZ;
        if (this.last[0] = ZZ[0], this.last[1] = ZZ[1], this.last[2] = ZZ[2], yZ && this.dispose(), (yZ || QZ >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = QZ + 250, this.roofed = this.hasRoof(ZZ)), !this.api.particlesEnabled()) return void this.dispose();
        const rZ = this.tier.perS * fZ;
        if (this.roofed || rZ <= 0) return void(this.budget = 0);
        const NZ = this.at;
        let gZ;
        NZ[0] = ZZ[0], NZ[1] = ZZ[1] + (GZ + pZ) / 2, NZ[2] = ZZ[2], this.system ? (this.budget = Math.min(this.budget + rZ * aZ, rZ / 4), gZ = Math.floor(this.budget), this.budget -= gZ) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: NZ,
          half: this.boxHalfExtents
        }), gZ = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), gZ > 0 && (this.system.moveTo(NZ, this.boxHalfExtents), this.system.emit(gZ))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.system) || void 0 === ZZ || ZZ.dispose(), this.system = null
      }
      hasRoof(ZZ) {
        let [fZ, QZ, aZ] = ZZ;
        const sZ = Math.floor(fZ),
          GZ = Math.floor(aZ);
        let pZ = 0;
        for (let yZ = Math.floor(QZ) + 1; yZ <= Math.floor(QZ) + this.style.box.high; yZ++)
          if (pZ = this.api.isSolidToPlayerBlockId(this.api.getBlockId(sZ, yZ, GZ)) ? pZ + 1 : 0, pZ >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66555: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      f: () => rZ
    });
    var aZ = QZ(3988),
      sZ = QZ(65973);

    function GZ(ZZ, fZ, QZ, aZ) {
      let [sZ, GZ, pZ] = ZZ;
      return [{
        timeFraction: 0,
        minColor: [sZ, GZ, pZ, 0]
      }, {
        timeFraction: QZ,
        minColor: [sZ, GZ, pZ, fZ]
      }, {
        timeFraction: aZ,
        minColor: [sZ, GZ, pZ, fZ]
      }, {
        timeFraction: 1,
        minColor: [sZ, GZ, pZ, 0]
      }]
    }
    const pZ = [8, 12],
      yZ = .3,
      rZ = {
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
          minLifeTime: pZ[0] / sZ.e,
          maxLifeTime: pZ[1] / sZ.e,
          minEmitPower: 1.1 * sZ.e * .8,
          maxEmitPower: 1.1 * sZ.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [yZ, -1, yZ],
          colorGradients: GZ([245, 250, 255], .9, .12, .85),
          blendMode: aZ.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      NZ = [.9, 1.2],
      gZ = [.04, .1],
      IZ = {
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
          minLifeTime: NZ[0] / sZ.e,
          maxLifeTime: NZ[1] / sZ.e,
          minEmitPower: 14 * sZ.e * .9,
          maxEmitPower: 14 * sZ.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [gZ[0], -1, gZ[0]],
          dir2: [gZ[1], -1, gZ[1]],
          colorGradients: GZ([190, 210, 235], .6, .08, .9),
          blendMode: aZ.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66207: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      d: () => GZ
    });
    const aZ = new WeakMap;

    function sZ(ZZ) {
      let fZ = aZ.get(ZZ);
      return fZ || (fZ = {
        hidden: ZZ.hidden,
        x: NaN,
        y: NaN
      }, aZ.set(ZZ, fZ)), fZ
    }

    function GZ(ZZ, fZ) {
      const QZ = sZ(ZZ);
      QZ.hidden !== fZ && (QZ.hidden = fZ, ZZ.hidden = fZ)
    }

    function pZ(ZZ, fZ, QZ) {
      const aZ = sZ(ZZ);
      aZ.x === fZ && aZ.y === QZ || (aZ.x = fZ, aZ.y = QZ, ZZ.style.translate = `${fZ}vw ${QZ}vh`)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);