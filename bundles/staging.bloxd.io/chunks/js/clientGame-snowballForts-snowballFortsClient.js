export const id = 34;
export const ids = [34];
export const modules = {
  40253: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    var dm = Um(50);

    function xm(mm, Hm) {
      (0, dm.useLayoutEffect)((() => {
        if (!Hm) return;
        const Um = document.documentElement.classList;
        return Um.add(mm), () => {
          Um.remove(mm)
        }
      }), [mm, Hm])
    }
  },
  66454: (mm, Hm, Um) => {
    function dm(mm, Hm, Um) {
      var dm;
      const {
        width: xm,
        height: Am
      } = Um, Dm = null !== (dm = mm.text) && void 0 !== dm ? dm : mm, Bm = (Dm.x / 100 - .5) * xm, Pm = (Dm.y / 100 - .5) * Am, Lm = xm / 2 - Hm.x;
      if (null !== mm.text && Math.abs(Bm) <= Lm && Pm >= Hm.top - Am / 2 && Pm <= Am / 2 - Hm.bottom) return {
        x: Dm.x,
        y: Dm.y
      };
      const Fm = Math.min(0 === Bm ? 1 / 0 : Lm / Math.abs(Bm), Pm > 0 ? (Am / 2 - Hm.bottom) / Pm : Pm < 0 ? (Hm.top - Am / 2) / Pm : 1 / 0);
      return !Number.isFinite(Fm) || Fm < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Bm * Fm / xm * 100,
        y: 50 + Pm * Fm / Am * 100
      }
    }
    Um.d(Hm, {
      e: () => dm
    })
  },
  66759: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => OH
    });
    let dm = function(mm) {
      return mm[mm.Info = 0] = "Info", mm[mm.Own = 1] = "Own", mm[mm.Present = 2] = "Present", mm[mm.Urgent = 3] = "Urgent", mm
    }({});
    const xm = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      Am = 2.5,
      Dm = 1500,
      Bm = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Pm = Um(50),
      Lm = Um(5e3),
      Fm = Um(66518),
      hm = Um(66523),
      bm = Um(1319),
      am = Um.n(bm),
      km = Um(43162),
      Rm = Um(1471),
      lm = Um(7279),
      Im = Um(1934),
      Nm = Um(40253),
      sm = Um(43173),
      pm = Um(17),
      Mm = Um(25),
      Km = Um(66143);
    const Qm = 180,
      qm = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function cm(mm, Hm, Um) {
      const [, , ...dm] = mm;
      return [Hm, Um, ...dm]
    }

    function Xm(mm, Hm, Um) {
      const dm = JSON.stringify(Hm.wire[1]),
        xm = mm.waiting.filter((mm => JSON.stringify(mm.wire[1]) !== dm)),
        Am = Hm.wire[5],
        Dm = xm.findIndex((mm => mm.wire[5] < Am)),
        Bm = -1 === Dm ? [...xm, Hm] : [...xm.slice(0, Dm), Hm, ...xm.slice(Dm)];
      if (Bm.length > 4) {
        const mm = Bm[Bm.length - 1].wire[5];
        Bm.splice(Bm.findIndex((Hm => Hm.wire[5] === mm)), 1)
      }
      const {
        plate: Pm
      } = mm, Lm = null !== Pm && Pm.until > Um ? {
        ...Pm,
        until: Math.max(Um, Math.min(Pm.until, mm.plateShownAt + 1800))
      } : Pm;
      return {
        ...mm,
        plate: Lm,
        waiting: Bm
      }
    }

    function tm(mm, Hm) {
      let Um = mm;
      if (Um.big && Hm >= Um.big.until + Qm && (Um = {
          ...Um,
          big: null
        }), Um.plate && Hm < Um.plate.until + Qm) return Um;
      const dm = Um.waiting.filter((mm => Hm - mm.at < 8e3));
      if (0 === dm.length) return null === Um.plate && 0 === Um.waiting.length ? Um : {
        ...Um,
        plate: null,
        waiting: []
      };
      const [xm, ...Am] = dm, Dm = Am.length > 0 ? Math.min(xm.wire[3], 1800) : xm.wire[3];
      return {
        ...Um,
        plate: {
          ...xm,
          until: Hm + Dm
        },
        plateShownAt: Hm,
        waiting: Am
      }
    }
    const jm = "fortsRoundChanged",
      Zm = "fortsSelfChanged",
      Cm = "fortsToastChanged",
      nm = "fortsMarkersChanged",
      om = "fortsRoundEndChanged",
      zm = "fortsFrozenByChanged",
      Jm = "fortsItemChanged",
      um = "fortsBoardChanged",
      Tm = "fortsIntroChanged",
      em = ["", !1, 0, 0, [], null],
      Sm = "snowballFortsHintsSeen";

    function rm() {
      var mm;
      return null !== (mm = Mm.f.getItem(Sm)) && void 0 !== mm ? mm : []
    }

    function gm(mm) {
      var Hm;
      const Um = mm[1][0];
      return null !== (Hm = xm.find((mm => mm === Um))) && void 0 !== Hm ? Hm : null
    }
    class ym {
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
        }, this.toasts = qm, this.intro = {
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
          wire: em,
          startsAt: 0
        }, this.toastKey = 0, this.moveKey = 0, this.moveAt = 0, this.toastTimer = 0
      }
      receiveRound(mm) {
        const Hm = "round" === mm[0] && "starting" !== mm[5] ? (0, Km.d)(mm[4], this.round.endsAt) : 0;
        this.round = {
          wire: mm,
          endsAt: Hm,
          move: this.lineMove(mm)
        }, "round" === mm[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === mm[0] && this.receiveBoard(em), pm.l.Oh(jm, this.round, !0)
      }
      lineMove(mm) {
        const Hm = this.round.wire;
        if ("round" !== mm[0] || "starting" === mm[5]) return null;
        if ("round" !== Hm[0] || "starting" === Hm[5] || Hm[2] === mm[2]) return this.round.move;
        const Um = mm[2] - Hm[2],
          dm = Um > 0 ? "Ice" : "Snow",
          xm = Math.abs(Um),
          Am = performance.now(),
          Dm = this.round.move,
          Bm = (null === Dm || void 0 === Dm ? void 0 : Dm.gainer) === dm && Am - this.moveAt < 100;
        return this.moveAt = Am, {
          gainer: dm,
          rows: Bm ? Dm.rows + xm : xm,
          key: ++this.moveKey
        }
      }
      receiveSelf(mm) {
        let [, , Hm, Um, dm] = mm;
        const xm = performance.now(),
          Am = this.self.frozenEndsAt > xm;
        this.self = {
          frozenEndsAt: Hm > 0 ? xm + Hm : 0,
          frozenMs: Hm > 0 ? Am ? this.self.frozenMs : Hm : 1,
          thawing: Um,
          protectedEndsAt: dm > 0 ? xm + dm : 0
        }, pm.l.Oh(Zm, this.self, !0)
      }
      receiveToast(mm) {
        const Hm = this.unseenOnly(mm);
        Hm && this.setToasts(function(mm, Hm, Um, xm) {
          const Am = {
            wire: Hm,
            key: Um,
            at: xm,
            until: xm + Hm[3]
          };
          if ("big" === Hm[0]) {
            if (Hm[5] === dm.Urgent || xm - mm.lastBigAt >= 15e3) {
              const {
                big: Hm
              } = mm;
              return tm({
                ...null !== Hm && Hm.until - xm > Hm.wire[3] / 2 && Hm.wire[5] !== dm.Urgent ? Xm(mm, {
                  ...Hm,
                  at: xm,
                  wire: cm(Hm.wire, "plate", Hm.wire[1])
                }, xm) : mm,
                big: Am,
                lastBigAt: xm
              }, xm)
            }
            return tm(Xm(mm, {
              ...Am,
              wire: cm(Hm, "plate", Hm[1])
            }, xm), xm)
          }
          return tm(Xm(mm, Am, xm), xm)
        }(this.toasts, Hm, ++this.toastKey, performance.now()))
      }
      receiveIntro(mm) {
        let [Hm, Um, dm, xm] = mm;
        this.intro = {
          map: Hm,
          isNew: Um,
          modifier: dm,
          key: this.intro.key + 1,
          until: performance.now() + xm
        }, pm.l.Oh(Tm, this.intro, !0)
      }
      receiveMarkers(mm) {
        this.markers = mm, this.markersAt = performance.now(), pm.l.Oh(nm, this.markers, !0)
      }
      receiveRoundEnd(mm) {
        const Hm = "roundEnd" === mm[0] ? performance.now() + mm[6] : 0;
        this.roundEnd = {
          wire: mm,
          key: this.roundEnd.key + 1,
          closesAt: Hm
        }, pm.l.Oh(om, this.roundEnd, !0)
      }
      receiveItem(mm) {
        let [Hm, Um, dm, xm] = mm;
        this.item = {
          item: Hm,
          charges: Um,
          endsAt: performance.now() + dm,
          ms: Math.max(1, xm)
        }, pm.l.Oh(Jm, this.item, !0)
      }
      receiveBoard(mm) {
        this.board = {
          wire: mm,
          startsAt: (0, Km.d)(mm[2], this.board.startsAt)
        }, pm.l.Oh(um, this.board, !0)
      }
      receiveFrozenBy(mm) {
        this.frozenBy = mm, pm.l.Oh(zm, this.frozenBy, !0)
      }
      unseenOnly(mm) {
        const Hm = gm(mm);
        return Hm && rm().includes(Hm) ? "warmGot" === Hm ? cm(mm, mm[0], ["warmReady"]) : null : mm
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(mm) {
        var Hm;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Um
        } = mm;
        Um && Um.key !== (null === (Hm = this.toasts.plate) || void 0 === Hm ? void 0 : Hm.key) && function(mm) {
          const Hm = gm(mm),
            Um = rm();
          Hm && !Um.includes(Hm) && Mm.f.setItem(Sm, [...Um, Hm])
        }(Um.wire), mm !== this.toasts && (this.toasts = mm, pm.l.Oh(Cm, this.toasts, !0));
        const dm = function(mm) {
          const Hm = [mm.big, mm.plate].filter((mm => null !== mm)).map((mm => mm.until + Qm));
          return Hm.length > 0 ? Math.min(...Hm) : null
        }(mm);
        null !== dm && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(tm(this.toasts, performance.now()))
        }), Math.max(0, dm - performance.now())))
      }
    }
    const Em = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Vm = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Wm = {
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
      Om = {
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
      fm = {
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
      Gm = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      wm = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Ym(mm) {
      return mm.length > 12 ? `${mm.slice(0,12)}\u2026` : mm
    }
    var im = Um(1361);

    function mH(mm) {
      let {
        className: Hm
      } = mm;
      return (0, im.jsx)("svg", {
        className: Hm,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, im.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((mm => (0, im.jsxs)("g", {
            transform: `rotate(${mm})`,
            children: [(0, im.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, im.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, im.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, mm)))
        })
      })
    }

    function HH(mm) {
      let {
        className: Hm
      } = mm;
      return (0, im.jsxs)("svg", {
        className: Hm,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, im.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, im.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, im.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, im.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, im.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, im.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, im.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function UH(mm) {
      let {
        className: Hm
      } = mm;
      return (0, im.jsxs)("svg", {
        className: Hm,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, im.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, im.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, im.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, im.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function dH(mm) {
      let {
        className: Hm
      } = mm;
      return (0, im.jsx)("svg", {
        className: Hm,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, im.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const xH = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      AH = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      DH = (0, Pm.memo)((function(mm) {
        let {
          store: Hm
        } = mm;
        const {
          t: Um
        } = (0, Rm.I)(), dm = (0, Im.h)(om, Hm.roundEnd), xm = Math.max(0, Math.ceil((0, sm.g)(dm.closesAt))), {
          wire: Am
        } = dm, Dm = "roundEnd" === Am[0];
        if ((0, Nm.c)("FortsStateRoundOver", Dm), !Dm) return null;
        const [, Bm, Pm, Lm, Fm, hm, , bm, km, lm] = Am, pm = function(mm, Hm) {
          let [, , Um, dm, xm, , , , , , Am] = Hm;
          if (!Um) return "suddenDeathTime" === Am ? mm("snowballFortsHud:decidedLevel") : "";
          const Dm = mm(Em[Um]),
            Bm = mm(Em["Ice" === Um ? "Snow" : "Ice"]),
            Pm = "Ice" === Um ? dm : xm - dm;
          switch (Am) {
            case "fort":
              return mm("snowballFortsHud:decidedFort", {
                team: Dm,
                loser: Bm
              });
            case "ground":
              return mm("snowballFortsHud:decidedGround", {
                team: Dm,
                won: Pm,
                lost: xm - Pm
              });
            case "suddenDeath":
              return mm("snowballFortsHud:decidedSuddenDeath", {
                team: Dm
              });
            case "suddenDeathTime":
              return mm("snowballFortsHud:decidedSuddenDeathTime", {
                team: Dm
              });
            case "teamLeft":
              return mm("snowballFortsHud:decidedTeamLeft", {
                team: Dm,
                loser: Bm
              });
            default:
              return mm("snowballFortsHud:teamWins", {
                team: Dm
              })
          }
        }(Um, Am);
        return (0, im.jsxs)("div", {
          className: am()("FortsRoundEnd", `Result-${Bm}`, Pm && `Winner-${Pm}`),
          children: [(0, im.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, im.jsx)("div", {
              className: "FortsRibbon",
              children: (0, im.jsx)("span", {
                children: Um(xH[Bm])
              })
            })
          }), pm && (0, im.jsx)("div", {
            className: "FortsRoundEndSub",
            children: pm
          }), (0, im.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, im.jsx)(mH, {
              className: "FortsRoundEndCrest Ice"
            }), (0, im.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, im.jsx)("i", {
                style: {
                  width: Lm / Fm * 100 + "%"
                }
              }), (0, im.jsx)("b", {
                style: {
                  left: Lm / Fm * 100 + "%"
                }
              })]
            }), (0, im.jsx)(HH, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, im.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Um("snowballFortsHud:youStats", {
              freezes: km,
              thaws: lm
            })
          }), hm.length > 0 && (0, im.jsx)("div", {
            className: "FortsAwards",
            children: hm.map((mm => {
              let [Hm, dm, xm, Am] = mm;
              return (0, im.jsxs)("div", {
                className: am()("FortsAward", `Team-${Am}`),
                children: [(0, im.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Um(AH[Hm].title)
                }), (0, im.jsx)("div", {
                  className: am()("FortsAwardName", {
                    Long: dm.length > 14
                  }),
                  children: dm
                }), (0, im.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Um(AH[Hm].count, {
                    count: xm
                  })
                })]
              }, Hm)
            }))
          }), (0, im.jsxs)("div", {
            className: "FortsNextRound",
            children: [Um("snowballFortsHud:toLobby", {
              seconds: xm
            }), bm && (0, im.jsx)("b", {
              children: Um("snowballFortsHud:nextMap", {
                map: bm
              })
            })]
          })]
        }, dm.key)
      }));
    var BH = Um(14),
      PH = Um(1867);
    const LH = {
      gift: {
        Icon: UH,
        fill: "Gold"
      },
      crate: {
        Icon: function(mm) {
          let {
            className: Hm
          } = mm;
          return (0, im.jsxs)("svg", {
            className: Hm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, im.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, im.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, im.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, im.jsx)("rect", {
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
            className: Hm
          } = mm;
          return (0, im.jsxs)("svg", {
            className: Hm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, im.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, im.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, im.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, im.jsx)("path", {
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
            className: Hm
          } = mm;
          return (0, im.jsxs)("svg", {
            className: Hm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, im.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, im.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, im.jsx)("path", {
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
            className: Hm
          } = mm;
          return (0, im.jsxs)("svg", {
            className: Hm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, im.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, im.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, im.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, im.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, im.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, im.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, im.jsx)("circle", {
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
            className: Hm
          } = mm;
          return (0, im.jsxs)("svg", {
            className: Hm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, im.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, im.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, im.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, im.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, im.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, im.jsx)("circle", {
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
            className: Hm
          } = mm;
          return (0, im.jsxs)("svg", {
            className: Hm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, im.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, im.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: mH,
        fill: "Ice"
      },
      snowman: {
        Icon: HH,
        fill: "Ice"
      },
      star: {
        Icon: dH,
        fill: "Pine"
      },
      wall: {
        Icon: function(mm) {
          let {
            className: Hm
          } = mm;
          return (0, im.jsxs)("svg", {
            className: Hm,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, im.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, im.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function FH(mm) {
      let {
        icon: Hm,
        className: Um
      } = mm;
      if (!Hm || !(Hm in LH)) return null;
      const {
        Icon: dm,
        fill: xm
      } = LH[Hm];
      return (0, im.jsx)("div", {
        className: `FortsBadge Fill-${xm}${Um?` ${Um}`:""}`,
        children: (0, im.jsx)(dm, {})
      })
    }
    const hH = "snowballFortsIntroShown";

    function bH(mm) {
      var Hm;
      const Um = (0, Im.h)(Tm, mm.intro),
        [dm, xm] = (0, Pm.useState)(null);
      (0, Pm.useEffect)((() => {
        var mm;
        const Hm = performance.now();
        if (Um.until <= Hm) return;
        const dm = null !== (mm = Mm.f.getItem(hH)) && void 0 !== mm ? mm : 0;
        Mm.f.setItem(hH, dm + 1);
        const Am = dm < 3;
        xm({
          view: Um,
          card: Am,
          until: Am ? Hm + 11e3 : Um.until,
          closableAt: Hm + 1e3
        })
      }), [Um]);
      return {
        shown: function(mm) {
          const [, Hm] = (0, Pm.useState)(0);
          return (0, Pm.useEffect)((() => {
            const Um = mm - performance.now();
            if (Um <= 0) return;
            const dm = window.setTimeout((() => {
              Hm((mm => mm + 1))
            }), Um);
            return () => {
              window.clearTimeout(dm)
            }
          }), [mm]), mm > performance.now()
        }(null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.until) && void 0 !== Hm ? Hm : 0) ? dm : null,
        close: (0, Pm.useCallback)((() => {
          xm(null)
        }), [])
      }
    }

    function aH(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rm.I)();
      return (0, im.jsxs)(im.Fragment, {
        children: [Hm.map, Hm.isNew && (0, im.jsx)("span", {
          className: "FortsNewMap",
          children: Um("clientGameLobby:new")
        }), Hm.modifier && `${Hm.map?" \xb7 ":""}${Um(Wm[Hm.modifier].name)}`]
      })
    }

    function kH(mm) {
      var Hm, Um;
      let {
        shown: dm,
        team: xm,
        close: Am
      } = mm;
      const {
        t: Dm
      } = (0, Rm.I)(), {
        isTouchScreen: Bm
      } = (0, BH.l)(["isTouchScreen"]), Lm = (0, PH.x)(), [Fm, hm] = (0, Pm.useState)(null), {
        top: bm
      } = (0, lm.T)(Fm), km = null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.card) && void 0 !== Hm && Hm;
      (0, Nm.c)("FortsStateIntro", km);
      const Im = null !== (Um = null === dm || void 0 === dm ? void 0 : dm.closableAt) && void 0 !== Um ? Um : 0;
      if ((0, Pm.useEffect)((() => {
          if (!km) return;
          const mm = () => {
            performance.now() >= Im && Am()
          };
          return window.addEventListener("pointerdown", mm, !0), () => {
            window.removeEventListener("pointerdown", mm, !0)
          }
        }), [km, Im, Am]), !km || !dm) return null;
      const sm = Boolean(dm.view.map || dm.view.modifier);
      return (0, im.jsxs)("div", {
        ref: hm,
        className: am()("FortsIntro", `Team-${xm}`),
        style: null === bm ? void 0 : {
          top: `max(${bm}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [sm && (0, im.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, im.jsx)(aH, {
            view: dm.view
          })
        }), (0, im.jsx)("div", {
          className: "FortsIntroLead",
          children: Dm("snowballFortsHud:youreOn")
        }), (0, im.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === xm ? (0, im.jsx)(mH, {
            className: "FortsIntroCrest"
          }) : (0, im.jsx)(HH, {
            className: "FortsIntroCrest"
          }), Dm(Em[xm])]
        }), (0, im.jsx)("div", {
          className: "FortsIntroGoal",
          children: Dm("snowballFortsHud:introGoal")
        }), (0, im.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, im.jsx)(lH, {
            icon: "snowflake",
            text: Dm("snowballFortsHud:stepThrow")
          }), (0, im.jsx)(lH, {
            icon: "wall",
            text: Dm("snowballFortsHud:stepBuild")
          }), (0, im.jsx)(lH, {
            icon: "snowman",
            text: Dm("snowballFortsHud:stepThaw")
          })]
        }), !Lm && (0, im.jsx)("div", {
          className: "FortsIntroClose",
          children: Dm(Bm ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, dm.view.key)
    }

    function RH(mm) {
      let {
        shown: Hm,
        team: Um
      } = mm;
      const {
        t: dm
      } = (0, Rm.I)();
      if (!Hm || Hm.card) return null;
      const xm = Boolean(Hm.view.map || Hm.view.modifier);
      return (0, im.jsxs)("div", {
        className: am()("FortsTeamChip", `Team-${Um}`),
        children: ["Ice" === Um ? (0, im.jsx)(mH, {
          className: "FortsTeamChipCrest"
        }) : (0, im.jsx)(HH, {
          className: "FortsTeamChipCrest"
        }), (0, im.jsx)("b", {
          children: dm(Em[Um])
        }), xm && (0, im.jsx)("span", {
          children: (0, im.jsx)(aH, {
            view: Hm.view
          })
        })]
      }, Hm.view.key)
    }

    function lH(mm) {
      let {
        icon: Hm,
        text: Um
      } = mm;
      return (0, im.jsxs)("div", {
        className: "FortsStep",
        children: [(0, im.jsx)(FH, {
          icon: Hm,
          className: "FortsStepBadge"
        }), (0, im.jsx)("span", {
          children: Um
        })]
      })
    }
    var IH = Um(66149),
      NH = Um(66155);

    function sH(mm) {
      let {
        store: Hm,
        roundOver: Um
      } = mm;
      const {
        t: dm
      } = (0, Rm.I)(), {
        wire: xm,
        startsAt: Am
      } = (0, Im.h)(um, Hm.board), [Dm, Bm, , Pm, , Lm] = xm, Fm = Pm > 0;
      return !Dm || Um && !Fm ? null : (0, im.jsx)(IH.c, {
        status: (0, im.jsx)(NH.i, {
          waiting: Fm,
          waitingFor: Pm,
          startsAt: Am,
          lead: (0, im.jsxs)(im.Fragment, {
            children: [Dm, Bm && (0, im.jsx)("span", {
              className: "FortsNewMap",
              children: dm("clientGameLobby:new")
            })]
          }),
          children: Lm ? (0, im.jsx)(MH, {
            prize: Lm
          }) : void 0
        }),
        cards: null
      })
    }

    function pH(mm) {
      let {
        store: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rm.I)(), dm = (0, Im.h)(um, Hm.board).wire[4];
      return 0 === dm.length ? null : (0, im.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, im.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, im.jsx)(dH, {
            className: "FortsStarBoardIcon"
          }), Um("snowballFortsHud:starBoard")]
        }), dm.map(((mm, Hm) => {
          let [Um, dm] = mm;
          return (0, im.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, im.jsx)("b", {
              children: Hm + 1
            }), (0, im.jsx)("span", {
              children: Um
            }), (0, im.jsxs)("em", {
              children: ["\u2b50 ", dm]
            })]
          }, Um)
        })), (0, im.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Um("snowballFortsHud:starBoardHint")
        })]
      })
    }

    function MH(mm) {
      let {
        prize: [Hm, Um]
      } = mm;
      const {
        t: dm
      } = (0, Rm.I)();
      return Hm >= Um ? (0, im.jsxs)("span", {
        className: "FortsPrize FortsPrizeEarned",
        children: [(0, im.jsx)(UH, {
          className: "FortsPrizeIcon"
        }), dm("snowballFortsHud:prizeEarned")]
      }) : (0, im.jsxs)("span", {
        className: "FortsPrize",
        children: [(0, im.jsx)(UH, {
          className: "FortsPrizeIcon"
        }), (0, im.jsx)("span", {
          children: dm("snowballFortsHud:prizeGoal", {
            target: Um
          })
        }), (0, im.jsxs)("span", {
          className: "FortsPrizeProgress",
          children: [(0, im.jsx)("span", {
            className: "FortsPrizeBar",
            children: (0, im.jsx)("span", {
              className: "FortsPrizeFill",
              style: {
                width: Hm / Um * 100 + "%"
              }
            })
          }), (0, im.jsxs)("span", {
            className: "FortsPrizeCount",
            children: [Hm, "/", Um]
          })]
        })]
      })
    }
    const KH = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function QH(mm) {
      let {
        store: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rm.I)(), dm = (0, Im.h)(Jm, Hm.item), xm = (0, sm.g)(dm.endsAt);
      if (!dm.item || xm <= 0) return null;
      const Am = Bm[dm.item];
      return (0, im.jsxs)("div", {
        className: am()("FortsItemChip", `Item-${dm.item}`),
        children: [(0, im.jsx)(FH, {
          icon: dm.item,
          className: "FortsItemBadge"
        }), (0, im.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, im.jsxs)("div", {
            className: "FortsItemName",
            children: [Um(Vm[dm.item]), Am > 0 && (0, im.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Am
              }, ((mm, Hm) => (0, im.jsx)("i", {
                className: am()({
                  Spent: Hm >= dm.charges
                })
              }, Hm)))
            })]
          }), (0, im.jsx)("div", {
            className: "FortsItemHint",
            children: Um(KH[dm.item])
          }), (0, im.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, im.jsx)("i", {
              style: {
                animationDuration: `${dm.ms}ms`,
                animationDelay: `${Math.round(1e3*xm-dm.ms)}ms`
              }
            })
          })]
        })]
      }, `${dm.item}${dm.endsAt}`)
    }
    const qH = (0, Pm.forwardRef)((function(mm, Hm) {
        let {
          item: Um
        } = mm;
        const {
          t: dm
        } = (0, Rm.I)(), {
          Icon: xm,
          fill: Am
        } = LH[Um && Um in LH ? Um : "crate"];
        return (0, im.jsxs)("div", {
          ref: Hm,
          className: "FortsMarker Kind-crate",
          children: [(0, im.jsx)("div", {
            className: `FortsCrateBadge Fill-${Am}`,
            children: (0, im.jsx)(xm, {
              className: "FortsMarkerIcon"
            })
          }), (0, im.jsx)("span", {
            children: dm(Um && Um in Vm ? Vm[Um] : "snowballFortsHud:grab")
          })]
        })
      })),
      cH = "--fortsTopBarBottom",
      vH = 2 * Math.PI * 15;

    function XH(mm) {
      let {
        store: Hm,
        reticle: Um,
        markers: dm
      } = mm;
      const xm = (0, Im.h)(jm, Hm.round),
        Am = (0, Im.h)(Zm, Hm.self),
        Dm = (0, Im.h)(Cm, Hm.toasts),
        Bm = (0, Im.h)(nm, Hm.markers),
        Pm = (0, Im.h)(zm, Hm.frozenBy),
        Lm = "roundEnd" === (0, Im.h)(om, Hm.roundEnd).wire[0],
        Fm = "round" === xm.wire[0] ? xm.wire[1] : null,
        hm = bH(Hm);
      return (0, im.jsxs)(im.Fragment, {
        children: [(0, im.jsx)(oH, {
          wire: Bm,
          markers: dm
        }), (0, im.jsx)(nH, {
          self: Am,
          frozenByName: Pm[0],
          markers: dm
        }), (0, im.jsx)(CH, {
          reticle: Um
        }), Fm && (0, im.jsx)(kH, {
          shown: hm.shown,
          team: Fm,
          close: hm.close
        }), (0, im.jsx)(DH, {
          store: Hm
        }), (0, im.jsx)(zH, {
          toast: Dm.big,
          className: "FortsBig"
        }), !Lm && (0, im.jsx)(tH, {
          round: xm,
          markers: dm,
          intro: hm.shown
        }), !Fm && (0, im.jsx)(sH, {
          store: Hm,
          roundOver: Lm
        }), !Fm && !Lm && (0, im.jsx)(pH, {
          store: Hm
        }), (0, im.jsxs)(km.c, {
          children: [(0, im.jsx)(QH, {
            store: Hm
          }), (0, im.jsx)(zH, {
            toast: Dm.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const tH = (0, Pm.memo)((function(mm) {
      let {
        round: Hm,
        markers: Um,
        intro: dm
      } = mm;
      const {
        t: xm
      } = (0, Rm.I)(), [Am, Dm] = (0, Pm.useState)(null), {
        top: Bm
      } = (0, lm.T)(Am), Lm = "round" === Hm.wire[0] ? Hm.wire[5] : null;
      if ((0, Pm.useLayoutEffect)((() => {
          if (!Am) return;
          const mm = Am.querySelector(".FortsClock"),
            Hm = () => {
              var Hm, dm;
              const xm = (null !== mm && void 0 !== mm ? mm : Am).getBoundingClientRect().bottom;
              Um.setTopBarBottom(xm), Um.refreshRootFont();
              const Dm = null !== (Hm = null === (dm = Am.offsetParent) || void 0 === dm ? void 0 : dm.getBoundingClientRect().top) && void 0 !== Hm ? Hm : 0;
              document.documentElement.style.setProperty(cH, `${Math.ceil(xm-Dm)}px`)
            };
          Hm();
          const dm = new ResizeObserver(Hm);
          return dm.observe(Am), null === mm || void 0 === mm || mm.addEventListener("transitionend", Hm), mm && dm.observe(mm), () => {
            dm.disconnect(), null === mm || void 0 === mm || mm.removeEventListener("transitionend", Hm), Um.setTopBarBottom(0), document.documentElement.style.removeProperty(cH)
          }
        }), [Am, Bm, Lm, Um]), "round" !== Hm.wire[0]) return null;
      const [, Fm, hm, bm, , km] = Hm.wire, Im = hm / bm * 100;
      return (0, im.jsxs)("div", {
        ref: Dm,
        className: am()("FortsTopBar", `You-${Fm}`, `Phase-${km}`),
        style: null === Bm ? void 0 : {
          top: Bm
        },
        children: [(0, im.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, im.jsx)(mH, {
            className: "FortsCrestIcon"
          }), (0, im.jsx)("span", {
            children: xm("snowballFortsHud:ice")
          }), "Ice" === Fm && (0, im.jsx)("em", {
            children: xm("snowballFortsHud:you")
          })]
        }), (0, im.jsx)(jH, {
          team: "Ice",
          rows: hm,
          leading: 2 * hm > bm,
          move: Hm.move
        }), (0, im.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, im.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${Im}%`
            }
          }), (0, im.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${Im}%`
            }
          }, hm)]
        }), (0, im.jsx)(jH, {
          team: "Snow",
          rows: bm - hm,
          leading: 2 * hm < bm,
          move: Hm.move
        }), (0, im.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, im.jsx)(HH, {
            className: "FortsCrestIcon"
          }), (0, im.jsx)("span", {
            children: xm("snowballFortsHud:snow")
          }), "Snow" === Fm && (0, im.jsx)("em", {
            children: xm("snowballFortsHud:you")
          })]
        }), (0, im.jsx)(ZH, {
          round: Hm
        }), (0, im.jsx)(RH, {
          shown: dm,
          team: Fm
        })]
      })
    }));

    function jH(mm) {
      var Hm, Um;
      let {
        team: dm,
        rows: xm,
        leading: Am,
        move: Dm
      } = mm;
      const Bm = (null === Dm || void 0 === Dm ? void 0 : Dm.gainer) === dm ? Dm : null,
        [Lm, Fm] = (0, Pm.useState)(null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.key) && void 0 !== Hm ? Hm : 0),
        hm = null !== Bm && Bm.key !== Lm;
      return (0, im.jsxs)("div", {
        className: am()("FortsRowsHeld", dm, {
          Leading: Am
        }),
        children: [(0, im.jsx)("b", {
          className: am()({
            Gained: hm
          }),
          children: xm
        }, `rows${null!==(Um=null===Bm||void 0===Bm?void 0:Bm.key)&&void 0!==Um?Um:0}`), hm && (0, im.jsxs)("span", {
          className: "FortsRowsGain",
          onAnimationEnd: () => {
            Fm(Bm.key)
          },
          children: ["+", Bm.rows]
        }, `gain${Bm.key}`)]
      })
    }

    function ZH(mm) {
      let {
        round: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rm.I)(), dm = Math.max(0, Math.ceil((0, sm.g)(Hm.endsAt)));
      if ("round" !== Hm.wire[0]) return null;
      const xm = Hm.wire[5],
        Am = "starting" === xm ? Math.ceil(Hm.wire[4] / 1e3) : dm,
        Dm = "starting" !== xm && dm <= 10;
      return (0, im.jsxs)("div", {
        className: am()("FortsClock", {
          Urgent: Dm
        }),
        children: ["blizzard" === xm && (0, im.jsx)("span", {
          className: "FortsClockTag",
          children: Um("snowballFortsHud:blizzard")
        }), "suddenDeath" === xm && (0, im.jsx)("span", {
          className: "FortsClockTag",
          children: Um("snowballFortsHud:suddenDeath")
        }), (0, im.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Am / 60), ":", String(Am % 60).padStart(2, "0")]
        }, Dm ? Am : "time")]
      })
    }
    const CH = (0, Pm.memo)((function(mm) {
      let {
        reticle: Hm
      } = mm;
      return (0, im.jsxs)("div", {
        className: "FortsReticle",
        ref: Hm.bindElement,
        children: [(0, im.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, im.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, im.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: vH
            }
          }), (0, im.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, im.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, im.jsx)(mH, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function nH(mm) {
      let {
        self: Hm,
        frozenByName: Um,
        markers: dm
      } = mm;
      const {
        t: xm
      } = (0, Rm.I)(), Am = (0, sm.g)(Hm.frozenEndsAt), Dm = 0 !== Hm.frozenEndsAt && Am > 0, Bm = (0, sm.g)(Hm.protectedEndsAt) > 0 && 0 !== Hm.protectedEndsAt;
      return (0, Nm.c)("FortsStateFrozen", Dm), Dm ? (0, im.jsxs)("div", {
        className: am()("FortsFrozen", {
          Thawing: Hm.thawing
        }),
        children: [(0, im.jsx)("div", {
          className: "FortsFrost"
        }), (0, im.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, im.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, im.jsx)(mH, {
              className: "FortsFrozenIcon"
            }), xm("snowballFortsHud:frozen")]
          }), Um && (0, im.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, im.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: dm.bindArrow,
              children: "\u25b2"
            }), xm("snowballFortsHud:frozenBy", {
              name: Ym(Um)
            })]
          }), (0, im.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, im.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, im.jsx)("i", {
                style: {
                  animationDuration: `${Hm.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Am-Hm.frozenMs)}ms`
                }
              }, Hm.frozenEndsAt)
            }), (0, im.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Am)
            })]
          }), (0, im.jsx)("div", {
            className: "FortsFrozenHint",
            children: Hm.thawing ? xm("snowballFortsHud:thawing") : xm("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Bm ? (0, im.jsx)("div", {
        className: "FortsSafe",
        children: xm("snowballFortsHud:safe")
      }) : null
    }
    const oH = (0, Pm.memo)((function(mm) {
      let {
        wire: Hm,
        markers: Um
      } = mm;
      const {
        t: dm
      } = (0, Rm.I)();
      return (0, im.jsxs)("div", {
        ref: Um.bindRoot,
        className: "FortsMarkers",
        children: [(0, im.jsxs)("div", {
          ref: Um.bindThawBar,
          className: "FortsThawBar",
          children: [(0, im.jsx)("span", {
            children: dm("snowballFortsHud:thawingFriend")
          }), (0, im.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, im.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, im.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, im.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: Hm.map(((mm, Hm) => {
            let [dm] = mm;
            return "frozenFriend" === dm ? (0, im.jsxs)("g", {
              ref: Um.bindRing(Hm),
              children: [(0, im.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, im.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${dm}${Hm}`) : null
          }))
        }), Hm.map(((mm, Hm) => {
          let [xm, , , , , , Am] = mm;
          return "crate" === xm ? (0, im.jsx)(qH, {
            ref: Um.bindMarker(Hm),
            item: null !== Am && void 0 !== Am ? Am : ""
          }, `${xm}${Hm}`) : "present" === xm ? (0, im.jsxs)("div", {
            ref: Um.bindMarker(Hm),
            className: "FortsMarker Kind-present",
            children: [(0, im.jsx)(UH, {
              className: "FortsMarkerIcon"
            }), (0, im.jsx)("span", {
              children: dm("snowballFortsHud:grab")
            })]
          }, `${xm}${Hm}`) : (0, im.jsxs)("div", {
            ref: Um.bindMarker(Hm),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, im.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, im.jsx)(mH, {
                className: "FortsMarkerIcon"
              }), (0, im.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, im.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, im.jsx)("span", {
              className: "FortsThawOut",
              children: dm("snowballFortsHud:thaw")
            }), (0, im.jsx)("span", {
              className: "FortsThawBlocked",
              children: dm("snowballFortsHud:thawBlocked")
            }), (0, im.jsxs)("span", {
              className: "FortsThawIn",
              children: [dm("snowballFortsHud:thawStay"), " ", (0, im.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${xm}${Hm}`)
        }))]
      })
    }));

    function zH(mm) {
      let {
        toast: Hm,
        className: Um
      } = mm;
      const {
        t: dm
      } = (0, Rm.I)(), xm = function(mm) {
        const [, Hm] = (0, Pm.useState)(0);
        (0, Pm.useEffect)((() => {
          if (!mm) return;
          const Um = [mm.until, mm.until + Qm].map((mm => window.setTimeout((() => {
            Hm((mm => mm + 1))
          }), Math.max(0, mm - performance.now()))));
          return () => {
            for (const mm of Um) window.clearTimeout(mm)
          }
        }), [mm]);
        const Um = performance.now();
        if (!mm || Um >= mm.until + Qm) return "hidden";
        return Um >= mm.until ? "leaving" : "shown"
      }(Hm);
      if ("hidden" === xm || !Hm) return null;
      const [, Am, Dm, , Bm] = Hm.wire, {
        title: Lm,
        detail: Fm
      } = function(mm, Hm) {
        switch (Hm[0]) {
          case "countdown":
            return {
              title: String(Hm[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: mm(Om[Hm[1]].title), detail: mm("snowballFortsHud:toastMomentSoon", {
                seconds: Hm[2]
              })
            };
          case "moment":
            return {
              title: mm(Om[Hm[1]].title), detail: mm(Om[Hm[1]].detail)
            };
          case "modifier": {
            const Um = Wm[Hm[1]];
            return {
              title: mm("snowballFortsHud:toastModifier", {
                name: mm(Um.name)
              }),
              detail: mm(Um.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: mm("streakLost" === Hm[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: mm("snowballFortsHud:toastStreakEnded", {
                by: Ym(Hm[1]),
                name: Ym(Hm[2]),
                rows: Hm[3]
              })
            };
          case "streakYou":
            return {
              title: mm("snowballFortsHud:toastStreakYou", {
                count: Hm[1]
              }), detail: mm("snowballFortsHud:toastStreakYouDetail")
            };
          case "crateDrop":
            return {
              title: Hm[1] ? mm("snowballFortsHud:toastCrateFor", {
                team: mm(Em[Hm[1]])
              }) : mm("snowballFortsHud:toastCrateDrop"), detail: mm(Hm[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: mm("snowballFortsHud:toastAlreadyHaveItem", {
                item: mm(Vm[Hm[1]])
              }), detail: mm("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: mm(Gm[Hm[0]], {
                item: mm(Vm[Hm[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: mm("snowballFortsHud:toastEnemyHasItem", {
                name: Ym(Hm[1]),
                item: mm(Vm[Hm[2]])
              }), detail: mm("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === Hm[1] ? mm("snowballFortsHud:toastMistletoeThawedOne") : mm("snowballFortsHud:toastMistletoeThawedMany", {
                count: Hm[1]
              }), detail: mm("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return Hm[2] ? {
              title: mm("snowballFortsHud:toastPresentForYou"),
              detail: mm("snowballFortsHud:toastPresentGrab", {
                rows: Hm[3]
              })
            } : {
              title: mm("snowballFortsHud:toastPresentFor", {
                team: mm(Em[Hm[1]])
              }),
              detail: mm("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: mm("snowballFortsHud:toastGotPresent"), detail: mm("snowballFortsHud:toastPresentMoves", {
                rows: Hm[1]
              })
            };
          case "almostThere":
            return {
              title: mm("snowballFortsHud:toastAlmostThere"), detail: mm("snowballFortsHud:toastPushInto", {
                team: mm(Em[Hm[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Um, dm] = wm[Hm[0]];
            return {
              title: mm(Um, {
                name: Ym(Hm[1])
              }),
              detail: mm(dm)
            }
          }
          default: {
            const [Um, dm] = fm[Hm[0]];
            return {
              title: mm(Um),
              detail: dm ? mm(dm) : ""
            }
          }
        }
      }(dm, Am), hm = (0, im.jsxs)("div", {
        className: am()(Um, `Tone-${Dm}`, {
          Leaving: "leaving" === xm,
          HasIcon: !!Bm
        }),
        children: [(0, im.jsx)(FH, {
          icon: Bm,
          className: `${Um}Badge`
        }), (0, im.jsxs)("div", {
          className: `${Um}Text`,
          children: [(0, im.jsx)("div", {
            className: `${Um}Title`,
            children: Lm
          }), Fm && (0, im.jsx)("div", {
            className: `${Um}Detail`,
            children: Fm
          })]
        })]
      }, Hm.key);
      return "FortsPlate" === Um ? (0, im.jsx)("div", {
        className: am()("FortsPlateWrap", {
          Leaving: "leaving" === xm
        }),
        children: hm
      }, Hm.key) : hm
    }
    var JH = Um(66236),
      uH = Um(66454);
    const TH = {
      frozenFriend: 0,
      crate: 1,
      present: 2
    };
    class eH {
      constructor(mm, Hm, Um) {
        this.api = mm, this.localPlayerId = Hm, this.store = Um, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = SH(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = mm => {
          this.bar = mm ? {
            root: mm,
            fill: mm.querySelector(".FortsThawBarFill"),
            seconds: mm.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = mm => {
          this.root = mm, this.shownSelfFrozen = !1
        }, this.bindArrow = mm => {
          this.arrow = mm, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.dN = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = SH()
        }, window.addEventListener("resize", this.dN)
      }
      bindMarker(mm) {
        let Hm = this.refs.get(mm);
        return Hm || (Hm = Hm => {
          this.shownFlags.delete(mm), this.shownEdgeDeg.delete(mm), Hm ? this.markers.set(mm, {
            marker: Hm,
            meter: Hm.querySelector(".FortsThawMeterFill"),
            seconds: Hm.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(mm)
        }, this.refs.set(mm, Hm)), Hm
      }
      bindRing(mm) {
        let Hm = this.ringRefs.get(mm);
        return Hm || (Hm = Hm => {
          Hm ? this.rings.set(mm, {
            group: Hm,
            paths: [...Hm.querySelectorAll("path")]
          }) : this.rings.delete(mm)
        }, this.ringRefs.set(mm, Hm)), Hm
      }
      setTopBarBottom(mm) {
        this.topBarBottom = mm
      }
      refreshRootFont() {
        this.rootFontPx = SH()
      }
      frame(mm) {
        const Hm = (50 - mm.screenBandPct.y) / 100 * this.viewport.height,
          Um = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Hm
          },
          dm = this.api.checkValid(this.localPlayerId) ? this.api.zN(this.localPlayerId) : null,
          xm = performance.now(),
          Dm = this.store.self.frozenEndsAt > xm;
        this.root && Dm !== this.shownSelfFrozen && (this.shownSelfFrozen = Dm, this.root.classList.toggle("SelfFrozen", Dm)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((mm => {
          let [Hm] = mm;
          return "frozenFriend" === Hm
        })).length));
        let Bm = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Pm = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Lm = this.store.markers.map(((mm, Hm) => Hm)).sort(((mm, Hm) => {
            var Um, dm;
            return (null !== (Um = TH[this.store.markers[mm][0]]) && void 0 !== Um ? Um : 9) - (null !== (dm = TH[this.store.markers[Hm][0]]) && void 0 !== dm ? dm : 9)
          }));
        for (const Fm of Lm) {
          const [Hm, Lm, hm, bm, am, km] = this.store.markers[Fm], Rm = this.markers.get(Fm);
          if (!Rm) continue;
          this.target[0] = Lm, this.target[1] = hm + 3.3, this.target[2] = bm;
          const lm = mm.projectWorldPosToViewport(this.target),
            Im = null !== lm && void 0 !== lm ? lm : mm.projectWorldPosToScreenPos(this.target),
            Nm = (0, uH.e)({
              x: Im.x,
              y: Im.y,
              text: lm
            }, Um, this.viewport),
            sm = !lm || Nm.x !== Im.x || Nm.y !== Im.y;
          if (sm && this.touch && Nm.y > 55 && (Nm.x = Math.min(Nm.x, 78)), sm) {
            this.spreadOnEdge(Nm);
            const mm = Math.round(180 * Math.atan2((Nm.y - 50) / 100 * this.viewport.height, (Nm.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Fm) !== mm && (this.shownEdgeDeg.set(Fm, mm), Rm.marker.style.setProperty("--edgeDeg", 5 * mm + "deg"))
          }
          sm || this.spreadOnScreen(Nm);
          const pm = !sm && Math.hypot((Nm.x - 50) / 100 * this.viewport.width, (Nm.y - 50) / 100 * this.viewport.height) < Pm;
          if (this.showFlags(Fm, Rm.marker, sm, pm), (0, JH.b)(Rm.marker, Math.round(100 * Nm.x) / 100, Math.round(100 * Nm.y) / 100), "frozenFriend" === Hm) {
            const Hm = dm && !Dm ? Math.hypot(dm[0] - Lm, dm[2] - bm) : 1 / 0,
              Um = this.runThaw(Fm, Rm, Hm <= Am, am, km, xm);
            Hm <= Am && (Bm = Math.max(Bm, Um)), this.drawRing(Fm, mm, Lm, hm, bm, Hm)
          }
        }
        this.showBar(Bm), this.turnArrow(mm.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.dN), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(mm, Hm, Um, dm, xm, Am) {
        let Bm = this.thaw.get(mm);
        Bm || (Bm = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(mm, Bm)), Um && !Bm.inRange && (Bm.enteredAt = Am);
        let Pm = 0;
        var Lm;
        (xm && (Pm = dm + (Am - this.store.markersAt) / Dm * 100), Um && (Pm = Math.max(Pm, (Am - Bm.enteredAt) / Dm * 100)), Pm = Um || xm ? Math.min(100, Math.max(Pm, Bm.shownPct)) : 0, Um !== Bm.inRange && (Bm.inRange = Um, Hm.marker.classList.toggle("InRange", Um)), Math.round(Pm) !== Math.round(Bm.shownPct)) && (null === (Lm = Hm.meter) || void 0 === Lm || Lm.style.setProperty("stroke-dashoffset", String(100 - Math.round(Pm))));
        Bm.shownPct = Pm;
        const Fm = rH(Pm);
        return Hm.seconds && Fm !== Bm.seconds && (Bm.seconds = Fm, Hm.seconds.textContent = Fm), Pm
      }
      showFlags(mm, Hm, Um, dm) {
        const xm = (Um ? 1 : 0) | (dm ? 2 : 0);
        this.shownFlags.get(mm) === xm && this.shownMarkerEls.get(mm) === Hm || (this.shownFlags.set(mm, xm), this.shownMarkerEls.set(mm, Hm), Hm.classList.toggle("AtEdge", Um), Hm.classList.toggle("NearCentre", dm))
      }
      spreadOnScreen(mm) {
        const {
          width: Hm,
          height: Um
        } = this.viewport;
        for (let dm = 0; dm < 4; dm++) {
          const dm = this.screenPlaced.find((dm => Math.hypot((dm.x - mm.x) / 100 * Hm, (dm.y - mm.y) / 100 * Um) < 52));
          if (!dm) break;
          const xm = mm.x >= dm.x ? 1 : -1;
          mm.x = Math.max(2, Math.min(98, dm.x + xm * (60 / Hm) * 100))
        }
        this.screenPlaced.push({
          x: mm.x,
          y: mm.y
        })
      }
      spreadOnEdge(mm) {
        const {
          width: Hm,
          height: Um
        } = this.viewport, dm = Math.abs(mm.x - 50) / 100 >= Math.abs(mm.y - 50) / 100 - .001 && (mm.x < 10 || mm.x > 90);
        for (let xm = 0; xm < 6; xm++) {
          if (!this.edgePlaced.some((dm => Math.hypot((dm.x - mm.x) / 100 * Hm, (dm.y - mm.y) / 100 * Um) < 48))) break;
          dm ? mm.y = Math.min(90, mm.y + 48 / Um * 100) : mm.x = Math.min(90, mm.x + 48 / Hm * 100)
        }
        this.edgePlaced.push({
          x: mm.x,
          y: mm.y
        })
      }
      showBar(mm) {
        var Hm;
        if (!this.bar) return;
        const Um = Math.round(mm);
        if (Um === this.barShownPct) return;
        const dm = Um >= 0;
        if (dm !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", dm), this.barShownPct = Um, Um < 0) return;
        null === (Hm = this.bar.fill) || void 0 === Hm || Hm.style.setProperty("transform", `scaleX(${Um/100})`);
        const xm = rH(mm);
        this.bar.seconds && xm !== this.barSeconds && (this.barSeconds = xm, this.bar.seconds.textContent = xm)
      }
      keepThawFor(mm) {
        mm !== this.shownCount && (this.shownCount = mm, this.thaw.clear())
      }
      drawRing(mm, Hm, Um, dm, xm, Dm) {
        var Bm;
        const Pm = this.rings.get(mm);
        if (!Pm) return;
        const Lm = Dm <= Am;
        Pm.group.classList.contains("InRange") !== Lm && Pm.group.classList.toggle("InRange", Lm);
        let Fm = "";
        if (Dm <= 24) {
          let mm = !1;
          for (let Dm = 0; Dm <= 40; Dm++) {
            const Bm = Dm / 40 * Math.PI * 2;
            this.target[0] = Um + Math.cos(Bm) * Am, this.target[1] = dm + .06, this.target[2] = xm + Math.sin(Bm) * Am;
            const Pm = Hm.projectWorldPosToViewport(this.target);
            Pm ? (Fm += `${mm?"L":"M"}${Pm.x.toFixed(2)} ${Pm.y.toFixed(2)}`, mm = !0) : mm = !1
          }
        }
        if ((null === (Bm = Pm.paths[0]) || void 0 === Bm ? void 0 : Bm.getAttribute("d")) !== Fm)
          for (const Am of Pm.paths) Am.setAttribute("d", Fm)
      }
      turnArrow(mm) {
        const [Hm, Um, dm] = this.store.frozenBy;
        if (!this.arrow || !Hm || !this.api.checkValid(this.localPlayerId)) return;
        const xm = this.api.zN(this.localPlayerId),
          Am = Math.round(180 * (Math.atan2(Um - xm[0], dm - xm[2]) - mm) / Math.PI);
        Am !== this.shownArrowDeg && (this.shownArrowDeg = Am, this.arrow.style.transform = `rotate(${Am}deg)`)
      }
    }
    const SH = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      rH = mm => `${Math.max(0,(100-mm)/100*1.5).toFixed(1)}s`;
    Um(911).h.clientTicksPerSecond;
    var gH = Um(39951);
    const yH = "FortsHudActive";
    class EH {
      constructor(mm, Hm, Um) {
        this.api = mm, this.localPlayerId = Hm, this.store = Um, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = mm => {
          this.element = mm, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = mm => {
          let {
            duration: Hm
          } = mm;
          if (!(Hm >= 300) || !this.holdsLauncher()) return;
          const Um = performance.now();
          this.firedAt = Um, this.readyAt = Um + Hm, this.fireMs = Hm
        }, this.onTouchEnd = mm => {
          const Hm = mm.changedTouches[0];
          Hm && mm.target instanceof HTMLCanvasElement && (this.tap = {
            x: Hm.clientX,
            y: Hm.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(yH), this.barToken = pm.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const mm = this.element;
        if (!mm) return;
        const Hm = performance.now(),
          Um = this.store.self.frozenEndsAt > Hm,
          dm = Math.max(0, this.readyAt - Hm),
          xm = Math.round(48 * (1 - Math.min(1, dm / this.fireMs))) / 48;
        xm !== this.shownFill && (this.shownFill = xm, mm.style.setProperty("--fortsReload", String(xm)));
        const Am = 0 === dm;
        Am !== this.shownReady && (Am && !1 === this.shownReady && !Um && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Am, mm.classList.toggle("Ready", Am)), Um !== this.shownFrozen && (this.shownFrozen = Um, mm.classList.toggle("Frozen", Um));
        const Dm = (0, gH.c)();
        Dm !== this.shownTapAim && (this.shownTapAim = Dm, mm.classList.toggle("TapAim", Dm)), Am || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const Bm = Dm && this.tapPlaced && Hm < this.tapShownUntil;
        Bm !== this.shownTapVisible && (this.shownTapVisible = Bm, mm.classList.toggle("TapShown", Bm))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const mm = performance.now();
        if (!(this.store.self.frozenEndsAt > mm) && this.holdsLauncher()) {
          if ((0, gH.c)()) {
            if (mm - this.tap.at > 150) return;
            this.placeAtTap()
          }
          mm >= this.readyAt - 50 || mm - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const mm of this.timers.values()) window.clearTimeout(mm);
        pm.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(yH), this.element = null
      }
      holdsLauncher() {
        var mm;
        return "Snowball Launcher" === (null === (mm = this.api.uE(this.localPlayerId)) || void 0 === mm ? void 0 : mm.name)
      }
      placeAtTap() {
        const mm = this.element;
        mm && (this.tapPlaced = !0, mm.style.setProperty("--fortsTapX", `${this.tap.x}px`), mm.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(mm, Hm) {
        const Um = this.element;
        Um && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + Hm), Um.classList.remove(mm), Um.offsetWidth, Um.classList.add(mm), window.clearTimeout(this.timers.get(mm)), this.timers.set(mm, window.setTimeout((() => {
          Um.classList.remove(mm)
        }), Hm)))
      }
    }
    class VH {
      constructor(mm) {
        this.api = mm, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(mm, Hm) {
        const Um = document.createElement("div");
        Um.className = "FortsSplat Froze", Um.hidden = !0;
        for (let xm = 0; xm < 8; xm++) {
          const mm = document.createElement("i");
          mm.style.rotate = 45 * xm + "deg", Um.append(mm)
        }
        const dm = document.createElement("b");
        dm.textContent = "FROZEN!", Um.append(dm), this.root.append(Um), this.splats.push({
          element: Um,
          victimId: mm,
          feet: Hm,
          until: performance.now() + 800
        })
      }
      frame(mm) {
        if (0 === this.splats.length) return;
        const Hm = performance.now();
        this.splats = this.splats.filter((Um => {
          var dm;
          if (Hm >= Um.until) return Um.element.remove(), !1;
          const xm = null !== (dm = this.api.getPositionView(Um.victimId)) && void 0 !== dm ? dm : Um.feet;
          this.target[0] = xm[0], this.target[1] = xm[1] + 1.1, this.target[2] = xm[2];
          const Am = mm.projectWorldPosToViewport(this.target);
          return (0, JH.d)(Um.element, !Am), Am && (0, JH.b)(Um.element, Am.x, Am.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const WH = {
      ...hm.g,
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
    const OH = function(mm, Hm, Um, dm) {
      let {
        localPlayerId: xm
      } = dm;
      const Am = new ym;
      let Dm = null,
        Bm = null,
        hm = null,
        bm = null,
        am = null;
      return {
        onCreate: mm => {
          Dm = new EH(mm, xm, Am), Bm = new eH(mm, xm, Am), hm = new VH(mm), bm = new Fm.c(mm, WH), am = (0, Lm.R)((0, Pm.createElement)(XH, {
            store: Am,
            reticle: Dm,
            markers: Bm
          }))
        },
        onClose: () => {
          var mm, Hm, Um, dm, xm;
          null === (mm = am) || void 0 === mm || mm(), null === (Hm = Dm) || void 0 === Hm || Hm.dispose(), Dm = null, null === (Um = Bm) || void 0 === Um || Um.dispose(), Bm = null, null === (dm = hm) || void 0 === dm || dm.dispose(), hm = null, null === (xm = bm) || void 0 === xm || xm.dispose(), bm = null, Am.dispose()
        },
        onAfterRender: (mm, Hm) => {
          var Um, dm, xm, Pm;
          null === (Um = Dm) || void 0 === Um || Um.frame(), null === (dm = Bm) || void 0 === dm || dm.frame(Hm), null === (xm = hm) || void 0 === xm || xm.frame(Hm), null === (Pm = bm) || void 0 === Pm || Pm.onAfterRender(Hm.cameraPosition, function(mm) {
            const Hm = mm.round.wire;
            return "round" !== Hm[0] ? 0 : "blizzard" === Hm[5] || "suddenDeath" === Hm[5] ? 1 : .25
          }(Am))
        },
        onPlayerClick: mm => {
          var Hm;
          mm === xm && (null === (Hm = Dm) || void 0 === Hm || Hm.clicked())
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          switch (mm) {
            case "fortsRound":
              Am.receiveRound(Hm);
              break;
            case "fortsSelf":
              Am.receiveSelf(Hm);
              break;
            case "fortsToast":
              Am.receiveToast(Hm);
              break;
            case "fortsIntro":
              Am.receiveIntro(Hm);
              break;
            case "fortsHit": {
              var Um, dm;
              const [mm, xm, Am, Bm] = Hm;
              null === (Um = Dm) || void 0 === Um || Um.hit(), null === (dm = hm) || void 0 === dm || dm.add(mm, [xm, Am, Bm]);
              break
            }
            case "fortsFrozenBy":
              Am.receiveFrozenBy(Hm);
              break;
            case "fortsMarkers":
              Am.receiveMarkers(Hm);
              break;
            case "fortsBoard":
              Am.receiveBoard(Hm);
              break;
            case "fortsItem":
              Am.receiveItem(Hm);
              break;
            case "fortsRoundEnd":
              Am.receiveRoundEnd(Hm)
          }
        }
      }
    }
  },
  66039: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      h: () => Bm,
      l: () => xm
    });
    const dm = 1 / .6;

    function xm(mm, Hm, Um) {
      return {
        at: mm,
        colours: [Hm, Um],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Am = {
      kind: "smokePuff"
    };

    function Dm(mm) {
      const [
        [Hm, Um, dm],
        [xm, Am, Dm]
      ] = mm.colours, [Bm, Pm] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, Lm = {
        minColor: [Hm, Um, dm, Bm],
        maxColor: [xm, Am, Dm, Pm]
      }, Fm = [{
        timeFraction: 0,
        ...Lm
      }];
      return mm.hold && Fm.push({
        timeFraction: mm.hold,
        ...Lm
      }), Fm.push({
        timeFraction: 1,
        minColor: [Hm, Um, dm, 0],
        maxColor: [xm, Am, Dm, 0]
      }), Fm
    }
    class Bm {
      constructor(mm, Hm, Um) {
        this.style = mm, this.capacity = Hm, this.half = Um, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(mm, Hm, Um) {
        var dm;
        let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Um === this.lastFrame) return !1;
        if (this.lastFrame = Um, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Am = null !== (dm = this.particles) && void 0 !== dm ? dm : this.make(mm, Hm, Um);
        return Am && (Am.moveTo(Hm, this.half), Am.emit(xm)), !0
      }
      make(mm, Hm, Um) {
        if (Um - this.failedFrame < this.retryFrames && Um >= this.failedFrame) return null;
        const xm = mm.createParticles(function(mm, Hm) {
          var Um, xm;
          return {
            texture: null !== (Um = mm.texture) && void 0 !== Um ? Um : mm.soft ? Am : "square_particle",
            capacity: Hm,
            minLifeTime: mm.life[0] / dm,
            maxLifeTime: mm.life[1] / dm,
            minEmitPower: mm.power[0] * dm,
            maxEmitPower: mm.power[1] * dm,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            emitRate: 0,
            gravity: [0, mm.lift * dm * dm, 0],
            dir1: [-mm.spread, 1, -mm.spread],
            dir2: [mm.spread, 1, mm.spread],
            colorGradients: mm.ramp ? (xm = mm.ramp, xm.map((mm => {
              let {
                at: Hm,
                colours: [
                  [Um, dm, xm],
                  [Am, Dm, Bm]
                ],
                alpha: Pm
              } = mm;
              return {
                timeFraction: Hm,
                minColor: [Um, dm, xm, Pm],
                maxColor: [Am, Dm, Bm, Pm]
              }
            }))) : Dm(mm),
            blendMode: mm.blendMode,
            shrinkFrom: mm.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: Hm,
          half: this.half
        });
        return xm.isLive() ? (this.retryFrames = 0, this.particles = xm, xm) : (xm.dispose(), this.failedFrame = Um, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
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
  66518: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    var dm = Um(92);
    class xm {
      constructor(mm, Hm) {
        this.api = mm, this.style = Hm, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, dm.isMobile)() ? Hm.touch : Hm.desktop;
        const {
          half: Um,
          low: xm,
          high: Am
        } = Hm.box;
        this.boxHalfExtents = [Um, (Am - xm) / 2, Um]
      }
      onAfterRender(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Um = performance.now(),
          dm = 0 === this.lastMs ? 0 : Math.min(Um - this.lastMs, 250) / 1e3;
        this.lastMs = Um;
        const {
          half: xm,
          low: Am,
          high: Dm
        } = this.style.box, Bm = Math.hypot(mm[0] - this.last[0], mm[1] - this.last[1], mm[2] - this.last[2]) > xm;
        if (this.last[0] = mm[0], this.last[1] = mm[1], this.last[2] = mm[2], Bm && this.dispose(), (Bm || Um >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Um + 250, this.roofed = this.hasRoof(mm)), !this.api.particlesEnabled()) return void this.dispose();
        const Pm = this.tier.perS * Hm;
        if (this.roofed || Pm <= 0) return void(this.budget = 0);
        const Lm = this.at;
        let Fm;
        Lm[0] = mm[0], Lm[1] = mm[1] + (Am + Dm) / 2, Lm[2] = mm[2], this.system ? (this.budget = Math.min(this.budget + Pm * dm, Pm / 4), Fm = Math.floor(this.budget), this.budget -= Fm) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Lm,
          half: this.boxHalfExtents
        }), Fm = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Fm > 0 && (this.system.moveTo(Lm, this.boxHalfExtents), this.system.emit(Fm))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var mm;
        null === (mm = this.system) || void 0 === mm || mm.dispose(), this.system = null
      }
      hasRoof(mm) {
        let [Hm, Um, dm] = mm;
        const xm = Math.floor(Hm),
          Am = Math.floor(dm);
        let Dm = 0;
        for (let Bm = Math.floor(Um) + 1; Bm <= Math.floor(Um) + this.style.box.high; Bm++)
          if (Dm = this.api.isSolidToPlayerBlockId(this.api.getBlockId(xm, Bm, Am)) ? Dm + 1 : 0, Dm >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66523: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => hm,
      g: () => Pm
    });
    var dm = Um(4714),
      xm = Um(66039);

    function Am(mm, Hm, Um, dm) {
      let [xm, Am, Dm] = mm;
      return [{
        timeFraction: 0,
        minColor: [xm, Am, Dm, 0]
      }, {
        timeFraction: Um,
        minColor: [xm, Am, Dm, Hm]
      }, {
        timeFraction: dm,
        minColor: [xm, Am, Dm, Hm]
      }, {
        timeFraction: 1,
        minColor: [xm, Am, Dm, 0]
      }]
    }
    const Dm = [8, 12],
      Bm = .3,
      Pm = {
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
          minLifeTime: Dm[0] / xm.d,
          maxLifeTime: Dm[1] / xm.d,
          minEmitPower: 1.1 * xm.d * .8,
          maxEmitPower: 1.1 * xm.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Bm, -1, Bm],
          colorGradients: Am([245, 250, 255], .9, .12, .85),
          blendMode: dm.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Lm = [.9, 1.2],
      Fm = [.04, .1],
      hm = {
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
          minLifeTime: Lm[0] / xm.d,
          maxLifeTime: Lm[1] / xm.d,
          minEmitPower: 14 * xm.d * .9,
          maxEmitPower: 14 * xm.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Fm[0], -1, Fm[0]],
          dir2: [Fm[1], -1, Fm[1]],
          colorGradients: Am([190, 210, 235], .6, .08, .9),
          blendMode: dm.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66236: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      d: () => Am
    });
    const dm = new WeakMap;

    function xm(mm) {
      let Hm = dm.get(mm);
      return Hm || (Hm = {
        hidden: mm.hidden,
        x: NaN,
        y: NaN
      }, dm.set(mm, Hm)), Hm
    }

    function Am(mm, Hm) {
      const Um = xm(mm);
      Um.hidden !== Hm && (Um.hidden = Hm, mm.hidden = Hm)
    }

    function Dm(mm, Hm, Um) {
      const dm = xm(mm);
      dm.x === Hm && dm.y === Um || (dm.x = Hm, dm.y = Um, mm.style.translate = `${Hm}vw ${Um}vh`)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);