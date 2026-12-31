export const id = 286;
export const ids = [285, 286];
export const modules = {
  43141: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      GiftOpening: () => vp
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(28),
      sU = aU(2038),
      hU = aU(3828),
      DU = aU(7812),
      vU = aU(2018),
      AU = aU(1932),
      nU = aU(5038),
      MU = aU(3817),
      KU = aU(3787),
      VU = aU(1482),
      bU = aU(4855),
      CU = aU(1455);
    const rU = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function TU(UU) {
      let {
        wrap: pU,
        className: aU,
        rootRef: EU,
        bodyRef: cU,
        lidRef: dU,
        seamRef: HU
      } = UU;
      const sU = rU[pU];
      return (0, CU.jsxs)("div", {
        className: XU()("GiftBox", `GiftBoxWrap_${pU}`, aU),
        ref: EU,
        children: [(0, CU.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, CU.jsxs)("div", {
          className: "GiftBoxBody",
          ref: cU,
          children: [(0, CU.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, CU.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [sU && (0, CU.jsx)("span", {
                className: "GiftBoxPrint",
                children: sU
              }), "blocks" === pU && (0, CU.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, CU.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, CU.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, CU.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, CU.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, CU.jsxs)("div", {
              className: "GiftBoxLid",
              ref: dU,
              children: [(0, CU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, CU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, CU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, CU.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, CU.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, CU.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, CU.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, CU.jsx)("div", {
            className: "GiftBoxSeam",
            ref: HU
          })]
        })]
      })
    }
    var fU = aU(7581),
      WU = aU(5997),
      qU = aU(4937);

    function lU(UU, pU) {
      const [aU] = pU.cosmeticPacks;
      return void 0 !== aU ? (0, qU.h)(aU) : pU.superDays > 0 ? UU("paymentHistory:superRankDays", {
        count: pU.superDays
      }) : pU.hyperDays > 0 ? UU("paymentHistory:hyperRankDays", {
        count: pU.hyperDays
      }) : void 0 !== pU.seasonPassLevel ? UU("paymentHistory:seasonPassLevel", {
        level: pU.seasonPassLevel
      }) : UU("paymentHistory:premiumCurrency", {
        count: pU.premiumCurrency
      })
    }

    function RU(UU) {
      var pU, aU;
      const {
        t: EU
      } = (0, dU.J)(), cU = (0, WU.g)(null !== (pU = UU.message) && void 0 !== pU ? pU : "");
      return null === cU ? null : EU(cU.key, {
        name: UU.recipientName,
        tier: null !== (aU = UU.tierLabel) && void 0 !== aU ? aU : ""
      })
    }

    function FU(UU) {
      let {
        gift: pU,
        shown: aU
      } = UU;
      const {
        t: EU
      } = (0, dU.J)(), cU = RU(pU);
      return (0, CU.jsxs)("div", {
        className: XU()("GiftOpeningCard", {
          GiftOpeningCardShown: aU
        }),
        children: [(0, CU.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: lU(EU, pU.items)
        }), null !== cU && (0, CU.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: cU
        }), (0, CU.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: pU.senderName
        })]
      })
    }

    function PU(UU) {
      let {
        gift: pU
      } = UU;
      const aU = RU(pU);
      return null === aU ? null : (0, CU.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${aU}"`
      })
    }

    function IU(UU) {
      let {
        gift: pU,
        preview: aU,
        analyticsValue: EU,
        onReplay: cU,
        onClose: XU
      } = UU;
      const {
        t: hU
      } = (0, dU.J)(), {
        gameState: DU
      } = (0, HU.o)(["gameState"]), nU = !aU && pU.items.cosmeticPacks.length > 0 && !(0, HU.h)(DU);
      return (0, CU.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [aU && (0, CU.jsxs)(vU.c, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: cU,
          children: [(0, CU.jsx)(AU.d, {
            name: "rotate-right"
          }), " ", hU("giftOpening:replay")]
        }), nU && (0, CU.jsx)(vU.c, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, sU.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: EU
            }), (0, qU.q)(), XU()
          },
          children: hU("general:customize")
        }), (0, CU.jsx)(vU.c, {
          className: "GiftOpeningButton",
          padDefaultFocus: !nU,
          touchPressOn: "pointerup",
          onClick: XU,
          children: hU(aU ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var ZU = aU(40041);
    const xU = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      zU = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      BU = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function uU(UU, pU) {
      return "sting" === UU ? xU[pU] : zU[UU]
    }

    function YU(UU) {
      for (const pU of ["wobble", "pop", "sparkle", "sting"]) ZU.soundManager.preload(uU(pU, UU))
    }

    function NU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        ZU.soundManager.play(uU(UU, pU), BU[UU]).rate(Math.pow(2, 2 * aU / 12))
      } catch (EU) {
        console.warn("[gift-opening] a sound failed to play", EU)
      }
    }
    const LU = "cubic-bezier(0.22, 1, 0.36, 1)";
    class GU {
      constructor(UU, pU) {
        this.parts = UU, this.options = pU, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(UU) {
        this.phase = UU, this.options.onPhase(UU)
      }
      at(UU, pU) {
        this.timers.push(setTimeout(pU, UU))
      }
      animate(UU, pU, aU) {
        this.animations.push(UU.animate(pU, {
          fill: "forwards",
          ...aU
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: UU,
          reducedMotion: pU
        } = this.options, aU = pU ? [{
          opacity: 0
        }, {
          opacity: 1
        }] : [{
          transform: "translateY(-140%) scale(0.9)",
          opacity: 0,
          easing: "cubic-bezier(0.55, 0, 1, 0.45)"
        }, {
          transform: "translateY(0) scale(1.14, 0.86)",
          opacity: 1,
          offset: .68
        }, {
          transform: "scale(0.95, 1.07)",
          offset: .84
        }, {
          transform: "none"
        }];
        this.animate(this.parts.body, aU, {
          duration: pU ? 200 : UU.arriveMs,
          fill: "none"
        }), this.at(pU ? 200 : UU.arriveMs, (() => {
          this.setPhase("wait")
        }))
      }
      tap() {
        switch (this.phase) {
          case "wait":
            return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
          case "charge":
            return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
          case "reveal":
          case "card":
            return void this.skip()
        }
      }
      openQuietly() {
        this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
          opacity: 1
        }, {
          opacity: 0
        }], {
          duration: 300
        }), this.animate(this.parts.character, [{
          opacity: 0,
          transform: "scale(0.95)"
        }, {
          opacity: 1,
          transform: "none"
        }], {
          duration: 300
        }), NU("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: UU,
          tier: pU,
          fx: aU
        } = this.options;
        this.setPhase("charge");
        const EU = UU.wobbles,
          cU = UU.burstAt,
          XU = (UU.chargeMs - 80) / EU.length,
          dU = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / cU
          }];
        EU.forEach(((UU, aU) => {
          const EU = 80 + aU * XU;
          dU.push({
            transform: `rotate(${UU}deg) translateX(${.3*UU}px)`,
            offset: (EU + .3 * XU) / cU
          }), dU.push({
            transform: `rotate(${-UU}deg) translateX(${.3*-UU}px)`,
            offset: (EU + .75 * XU) / cU
          }), this.at(EU, (() => {
            NU("wobble", pU, aU)
          }))
        })), dU.push({
          transform: "rotate(0deg)",
          offset: UU.chargeMs / cU
        }), dU.push({
          transform: "scale(1.12, 0.84)",
          offset: (UU.chargeMs + 40) / cU
        }), dU.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, dU, {
          duration: cU
        });
        const HU = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        EU.forEach(((UU, pU) => {
          const aU = (pU + 1) / (EU.length + .5);
          HU.push({
            opacity: aU,
            transform: `translate(-50%, -50%) scale(${.7+.5*aU})`,
            offset: (80 + (pU + 1) * XU) / cU
          })
        })), HU.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, HU, {
          duration: cU,
          easing: "linear"
        });
        const sU = this.parts.box.querySelector(".GiftBoxCracks");
        sU && this.animate(sU, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: cU,
          easing: "steps(3, end)"
        });
        const {
          x: hU,
          y: DU
        } = this.boxCentre();
        null === aU || void 0 === aU || aU.charge(hU, DU, UU.chargeMs), this.at(cU, (() => {
          this.burst(cU)
        }))
      }
      boxCentre() {
        const UU = this.parts.box.getBoundingClientRect();
        return {
          x: UU.left + UU.width / 2,
          y: UU.top + .45 * UU.height,
          floorY: UU.bottom
        }
      }
      burst(UU) {
        const {
          timeline: pU,
          tier: aU,
          fx: EU
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const cU = pU => Math.max(0, pU - UU),
          XU = {
            duration: 620,
            easing: LU
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], XU);
        for (const hU of this.parts.lid.querySelectorAll(":scope > *")) this.animate(hU, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], XU);
        if (this.animate(this.parts.body, [{
            transform: "scale(1.12, 0.84)"
          }, {
            transform: "scale(0.94, 1.1)",
            offset: .35
          }, {
            transform: "none"
          }], {
            duration: 260,
            easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
          }), this.animate(this.parts.seam, [{
            opacity: 1,
            transform: "translate(-50%, -50%) scale(1.3)"
          }, {
            opacity: 0,
            transform: "translate(-50%, -50%) scale(3)"
          }], {
            duration: 380,
            easing: LU
          }), pU.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: pU.flashAlpha,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 320,
            easing: "ease-out"
          }), this.animate(this.parts.ring, [{
            opacity: .9,
            transform: "translate(-50%, -50%) scale(0.2)"
          }, {
            opacity: 0,
            transform: "translate(-50%, -50%) scale(3.6)"
          }], {
            duration: 520,
            easing: LU
          }), this.animate(this.parts.beam, [{
            opacity: 0,
            transform: "translateX(-50%) scaleY(0)"
          }, {
            opacity: 1,
            transform: "translateX(-50%) scaleY(1)",
            offset: .25
          }, {
            opacity: 0,
            transform: "translateX(-50%) scaleY(1) scaleX(0.3)"
          }], {
            duration: 900,
            easing: LU
          }), pU.kickPx > 0) {
          const UU = pU.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${UU}px, ${-UU}px)`
          }, {
            transform: `translate(${.7*-UU}px, ${.5*UU}px)`
          }, {
            transform: `translate(${.4*UU}px, ${.3*UU}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        NU("pop", aU), NU("sparkle", aU, 2);
        const {
          x: dU,
          y: HU,
          floorY: sU
        } = this.boxCentre();
        null === EU || void 0 === EU || EU.burst(dU, HU, pU.burstParticles, sU), this.at(cU(pU.revealAt), (() => {
          this.reveal()
        })), this.at(cU(pU.cardAt), (() => {
          this.setPhase("card")
        })), this.at(cU(pU.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: UU,
          tier: pU,
          fx: aU
        } = this.options;
        this.setPhase("reveal"), this.animate(this.parts.character, [{
          opacity: 0,
          transform: "translateY(30%) scale(0.5)"
        }, {
          opacity: 1,
          transform: "translateY(-4%) scale(1.08)",
          offset: .6
        }, {
          opacity: 1,
          transform: "none"
        }], {
          duration: 520,
          easing: LU
        }), this.animate(this.parts.body, [{
          opacity: 1,
          transform: "none"
        }, {
          opacity: 0,
          transform: "translateY(25%) scale(0.85)"
        }], {
          duration: 420,
          delay: 120,
          easing: "ease-in"
        }), NU("sting", pU), null === aU || void 0 === aU || aU.linger(this.boxCentre().x, UU.buttonsAt - UU.revealAt + 1500, UU.rain)
      }
      skip() {
        var UU;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (UU = this.options.fx) || void 0 === UU || UU.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const UU of this.animations) UU.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const UU of this.timers) clearTimeout(UU);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var SU = aU(6004);
    const iU = {
      2: 500,
      3: 1200
    };
    const jU = {
      1: {
        arriveMs: 450,
        wobbles: [5, 9],
        chargeMs: 500,
        hitStopMs: 80,
        revealAt: 700,
        cardAt: 1050,
        buttonsAt: 2400,
        burstParticles: 50,
        flashAlpha: .25,
        kickPx: 0,
        rain: !1
      },
      2: {
        arriveMs: 450,
        wobbles: [4, 7, 11],
        chargeMs: 720,
        hitStopMs: 100,
        revealAt: 950,
        cardAt: 1300,
        buttonsAt: 3e3,
        burstParticles: 90,
        flashAlpha: .35,
        kickPx: 0,
        rain: !1
      },
      3: {
        arriveMs: 450,
        wobbles: [4, 8, 13],
        chargeMs: 780,
        hitStopMs: 140,
        revealAt: 1050,
        cardAt: 1450,
        buttonsAt: 3400,
        burstParticles: 140,
        flashAlpha: .4,
        kickPx: 4,
        rain: !0
      }
    };

    function eU(UU) {
      const pU = jU[UU];
      return {
        ...pU,
        burstAt: pU.chargeMs + pU.hitStopMs
      }
    }
    const QU = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function tU(UU) {
      var pU;
      const aU = SU.f.find((pU => pU.id === UU));
      return null !== (pU = null === aU || void 0 === aU ? void 0 : aU.id) && void 0 !== pU ? pU : "classic"
    }

    function JU(UU, pU, aU) {
      const EU = document.createElement("canvas"),
        cU = Math.ceil(UU * pU);
      EU.width = cU, EU.height = cU;
      const XU = EU.getContext("2d");
      return XU && aU(XU, cU), {
        image: EU
      }
    }

    function yU(UU, pU) {
      return JU(16, pU, ((pU, aU) => {
        pU.fillStyle = UU, pU.fillRect(.3 * aU, 0, .4 * aU, aU)
      }))
    }

    function kU(UU, pU, aU) {
      return JU(14, aU, ((aU, EU) => {
        aU.fillStyle = pU, aU.fillRect(0, 0, EU, EU), aU.fillStyle = UU, aU.fillRect(0, 0, EU, .35 * EU)
      }))
    }

    function oU(UU, pU) {
      return JU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, pU, ((pU, aU) => {
        const EU = aU / 2;
        pU.fillStyle = UU, pU.beginPath();
        for (let UU = 0; UU < 10; UU++) {
          const aU = UU % 2 === 0 ? EU : .45 * EU,
            cU = -Math.PI / 2 + UU * Math.PI / 5;
          pU.lineTo(EU + Math.cos(cU) * aU, EU + Math.sin(cU) * aU)
        }
        pU.closePath(), pU.fill()
      }))
    }

    function gU(UU, pU) {
      return JU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, pU, ((pU, aU) => {
        const EU = pU.createRadialGradient(aU / 2, aU / 2, 0, aU / 2, aU / 2, aU / 2);
        EU.addColorStop(0, "rgba(255,255,255,1)"), EU.addColorStop(.25, UU), EU.addColorStop(1, "rgba(0,0,0,0)"), pU.fillStyle = EU, pU.fillRect(0, 0, aU, aU)
      }))
    }

    function mU(UU, pU) {
      return JU(26, pU, ((pU, aU) => {
        pU.font = `${Math.round(.8*aU)}px sans-serif`, pU.textAlign = "center", pU.textBaseline = "middle", pU.fillText(UU, aU / 2, aU / 2 + .05 * aU)
      }))
    }
    const wU = {
      classic: UU => [yU("#e63946", UU), yU("#ffffff", UU), yU("#ffd166", UU), yU("#2a9d8f", UU), oU("#ffd166", UU, 14)],
      blocks: UU => [kU("#6abe30", "#8a5a33", UU), kU("#8a5a33", "#6d4426", UU), kU("#9da3a6", "#7b8083", UU), kU("#7ff3f0", "#3fb7c0", UU)],
      sweater: UU => [gU("#ffffff", UU, 18), gU("#dff3ff", UU, 12), oU("#ffffff", UU, 12)],
      festive: UU => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((pU => mU(pU, UU)))
    };
    const OU = {
      classic: {
        gravity: 1e3,
        speed: [380, 760],
        lifeMs: [1e3, 1500],
        drag: .35,
        bounce: !1,
        flutter: !0
      },
      blocks: {
        gravity: 1500,
        speed: [320, 700],
        lifeMs: [1100, 1500],
        drag: .6,
        bounce: !0,
        flutter: !1
      },
      sweater: {
        gravity: 260,
        speed: [200, 480],
        lifeMs: [1600, 2200],
        drag: .2,
        bounce: !1,
        flutter: !1
      },
      festive: {
        gravity: 900,
        speed: [360, 700],
        lifeMs: [1100, 1500],
        drag: .35,
        bounce: !1,
        flutter: !1
      }
    };

    function Up(UU) {
      let [pU, aU] = UU;
      return pU + Math.random() * (aU - pU)
    }

    function pp(UU) {
      return UU[Math.floor(Math.random() * UU.length)]
    }
    class ap {
      constructor(UU, pU) {
        var aU, EU, cU;
        this.canvas = UU, this.options = pU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.rA = UU => {
          const pU = Math.min(UU - this.lastAt, 50);
          this.lastAt = UU, this.spawnLingering(pU), this.step(pU), this.draw();
          const aU = UU < this.embersUntil || UU < this.rainUntil;
          this.frame = this.particles.length > 0 || aU ? requestAnimationFrame(this.rA) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = UU.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, pU.phone ? 1.5 : 2), this.sprites = (aU = pU.wrap, EU = QU[pU.tier], cU = this.scale, {
          burst: wU[aU](cU),
          spark: gU(EU, cU),
          rain: [oU("#ffc83d", cU, 16), yU("#ffc83d", cU), yU("#fff1b8", cU)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: UU,
          clientHeight: pU
        } = this.canvas;
        this.canvas.width = Math.round(UU * this.scale), this.canvas.height = Math.round(pU * this.scale)
      }
      count(UU) {
        return Math.round(this.options.phone ? UU / 2 : UU)
      }
      add(UU) {
        this.particles.push({
          motion: "fall",
          qP: 0,
          mF: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: UU.x,
          fromY: UU.y,
          toX: UU.x,
          toY: UU.y,
          floorY: 1 / 0,
          additive: !1,
          ...UU,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(UU, pU, aU) {
        for (let EU = 0; EU < this.count(18 + 8 * this.options.tier); EU++) {
          const EU = Math.random() * Math.PI * 2,
            cU = Up([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: UU,
            y: pU,
            fromX: UU + Math.cos(EU) * cU,
            fromY: pU + Math.sin(EU) * cU,
            size: Up([.5, 1]),
            lifeMs: aU * Up([.55, 1]),
            additive: !0
          })
        }
      }
      burst(UU, pU, aU, EU) {
        const cU = OU[this.options.wrap];
        for (let XU = 0; XU < this.count(aU); XU++) {
          const aU = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            XU = Up(cU.speed);
          this.add({
            sprite: pp(this.sprites.burst),
            x: UU + 30 * (Math.random() - .5),
            y: pU,
            qP: Math.cos(aU) * XU,
            mF: Math.sin(aU) * XU,
            gravity: cU.gravity,
            drag: cU.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: cU.flutter ? Up([8, 16]) : 0,
            size: Up([.7, 1.15]),
            lifeMs: Up(cU.lifeMs),
            floorY: cU.bounce ? EU : 1 / 0
          })
        }
        for (let XU = 0; XU < this.count(16 + 8 * this.options.tier); XU++) {
          const aU = Math.random() * Math.PI * 2,
            EU = Up([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: UU,
            y: pU,
            qP: Math.cos(aU) * EU,
            mF: Math.sin(aU) * EU,
            gravity: 200,
            drag: .05,
            size: Up([.4, .9]),
            lifeMs: Up([350, 700]),
            additive: !0
          })
        }
      }
      linger(UU, pU, aU) {
        const EU = performance.now();
        this.embersX = UU, this.embersUntil = EU + pU, this.rainUntil = aU ? EU + Math.min(pU, 1800) : 0, this.wake()
      }
      spawnLingering(UU) {
        const {
          clientWidth: pU,
          clientHeight: aU
        } = this.canvas, EU = performance.now(), cU = (EU < this.embersUntil ? this.count(14) : 0) + (EU < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += cU * UU / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, EU < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: pp(this.sprites.rain),
          x: Math.random() * pU,
          y: -20,
          qP: 60 * (Math.random() - .5),
          mF: Up([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Up([6, 12]),
          size: Up([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(pU, 420),
          y: aU * Up([.55, .8]),
          qP: 20 * (Math.random() - .5),
          mF: -Up([30, 70]),
          drag: .6,
          size: Up([.3, .6]),
          lifeMs: Up([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var UU;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (UU = this.context) || void 0 === UU || UU.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.rA), this.canvas.style.visibility = "visible")
      }
      step(UU) {
        const pU = UU / 1e3;
        let aU = 0;
        for (const EU of this.particles)
          if (EU.ageMs += UU, !(EU.ageMs >= EU.lifeMs)) {
            if ("converge" === EU.motion) {
              const UU = EU.ageMs / EU.lifeMs,
                pU = UU * UU * UU;
              EU.x = EU.fromX + (EU.toX - EU.fromX) * pU, EU.y = EU.fromY + (EU.toY - EU.fromY) * pU
            } else {
              const UU = Math.pow(1 - EU.drag, pU);
              EU.qP *= UU, EU.mF = EU.mF * UU + EU.gravity * pU, EU.x += EU.qP * pU, EU.y += EU.mF * pU, EU.y > EU.floorY && EU.mF > 0 && (EU.y = EU.floorY, EU.mF *= -.35, EU.qP *= .6, EU.floorY = 1 / 0)
            }
            EU.rotation += EU.spin * pU, EU.flutter += EU.flutterSpeed * pU, this.particles[aU++] = EU
          } this.particles.length = aU
      }
      draw() {
        const UU = this.context;
        if (UU) {
          UU.setTransform(1, 0, 0, 1, 0, 0), UU.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const pU of this.particles) {
            const aU = pU.ageMs / pU.lifeMs,
              EU = "converge" === pU.motion ? .35 + .65 * aU : Math.min(1, 4 * (1 - aU)),
              cU = pU.size,
              XU = Math.cos(pU.rotation) * cU,
              dU = Math.sin(pU.rotation) * cU,
              HU = 0 === pU.flutterSpeed ? 1 : Math.cos(pU.flutter);
            UU.globalAlpha = EU, UU.globalCompositeOperation = pU.additive ? "lighter" : "source-over", UU.setTransform(XU * HU, dU * HU, -dU, XU, pU.x * this.scale, pU.y * this.scale);
            const {
              image: sU
            } = pU.sprite;
            UU.drawImage(sU, -sU.width / 2, -sU.height / 2)
          }
          UU.globalAlpha = 1, UU.globalCompositeOperation = "source-over"
        }
      }
    }
    var Ep = aU(4997),
      cp = aU(2116),
      Xp = aU(2125),
      dp = aU(4186);

    function Hp(UU, pU) {
      const [aU] = UU.cosmeticPacks;
      let EU = null;
      if ((0, Ep.f)(UU) ? EU = "rank" : void 0 === aU && UU.premiumCurrency > 0 && (EU = "gems"), void 0 === aU) return {
        cosmetics: pU,
        badge: EU
      };
      const cU = (0, cp.e)(aU),
        XU = void 0 === cU ? void 0 : Xp.c[cU];
      if (void 0 !== XU) return {
        cosmetics: XU.cosmetics,
        badge: EU
      };
      const dU = {
          ...pU
        },
        HU = new Set;
      for (const sU of (0, dp.j)(aU)) {
        const [UU, pU] = sU.split("|");
        HU.has(UU) || (HU.add(UU), dU[UU] = pU)
      }
      return {
        cosmetics: dU,
        badge: EU
      }
    }
    var sp = aU(3847);
    const hp = 5e3;

    function Dp(UU) {
      if (UU.frameMs.length < 10) return;
      const pU = [...UU.frameMs].sort(((UU, pU) => UU - pU)),
        aU = {
          frames: pU.length,
          medianFps: Math.round(1e3 / Math.max(pU[Math.floor(pU.length / 2)], 1)),
          p95FrameMs: Math.round(pU[Math.floor(.95 * pU.length)])
        };
      window.giftOpeningFrames = aU, console.info("[gift-opening] frames", aU)
    }

    function vp(UU) {
      let {
        request: pU
      } = UU;
      const {
        t: aU
      } = (0, dU.J)(), {
        userContext: cU
      } = (0, VU.d)(), {
        gift: rU,
        preview: WU
      } = pU, {
        isTouchScreen: qU
      } = (0, HU.o)(["isTouchScreen"]), lU = tU(rU.wrap), RU = (ZU = rU.gems) >= iU[3] ? 3 : ZU >= iU[2] ? 2 : 1;
      var ZU;
      const xU = `${lU}:t${RU}`,
        [zU] = (0, EU.useState)((() => Hp(rU.items, {
          ...cU.getPlayerCosmetics()
        }))),
        [BU, uU] = (0, EU.useState)("arrive"),
        [NU, LU] = (0, EU.useState)(0),
        [SU, jU] = (0, EU.useState)(!1),
        [JU, yU] = (0, EU.useState)(!1),
        [kU, oU] = (0, EU.useState)(!1),
        gU = (0, EU.useRef)(null),
        mU = (0, EU.useRef)(null),
        wU = {
          box: (0, EU.useRef)(null),
          body: (0, EU.useRef)(null),
          lid: (0, EU.useRef)(null),
          seam: (0, EU.useRef)(null),
          character: (0, EU.useRef)(null),
          ring: (0, EU.useRef)(null),
          beam: (0, EU.useRef)(null),
          flash: (0, EU.useRef)(null),
          shake: (0, EU.useRef)(null),
          canvas: (0, EU.useRef)(null)
        };
      (0, bU.i)("paused"), (0, EU.useEffect)((() => {
        const UU = setTimeout((() => {
          oU(!0)
        }), hp);
        return () => {
          clearTimeout(UU)
        }
      }), []), (0, EU.useEffect)((() => {
        const UU = (0, sp.b)(),
          aU = wU.canvas.current,
          EU = aU && !UU ? new ap(aU, {
            wrap: lU,
            tier: RU,
            phone: qU
          }) : null,
          cU = () => {
            null === EU || void 0 === EU || EU.resize()
          };
        window.addEventListener("resize", cU), YU(RU), uU("arrive");
        const XU = new GU({
          box: wU.box.current,
          body: wU.body.current,
          lid: wU.lid.current,
          seam: wU.seam.current,
          character: wU.character.current,
          ring: wU.ring.current,
          beam: wU.beam.current,
          flash: wU.flash.current,
          shake: wU.shake.current
        }, {
          tier: RU,
          timeline: eU(RU),
          reducedMotion: UU,
          fx: EU,
          onPhase: uU,
          onOpened: () => {
            var UU;
            WU || ((0, sU.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: xU
            }), null === (UU = pU.onOpened) || void 0 === UU || UU.call(pU))
          }
        });
        return mU.current = XU, XU.arrive(), () => {
          window.removeEventListener("resize", cU), XU.dispose(), EU && (Dp(EU), EU.stop())
        }
      }), [NU]);
      const OU = () => {
          (0, fU.e)(pU)
        },
        Up = () => {
          var UU;
          WU || (0, sU.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${xU}:${BU}`
          }), null === (UU = mU.current) || void 0 === UU || UU.skip()
        },
        pp = SU || kU,
        Ep = "arrive" === BU || "wait" === BU || "charge" === BU,
        cp = "charge" === BU || "reveal" === BU || "card" === BU || "wait" === BU && pp,
        Xp = {
          "--gift-tier": QU[RU]
        };
      return (0, CU.jsx)(DU.e, {
        className: "GiftOpeningScreen",
        close: "done" === BU ? OU : cp ? Up : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, CU.jsxs)("div", {
          className: XU()("GiftOpening", `GiftOpeningTier${RU}`, `GiftOpeningPhase_${BU}`),
          style: Xp,
          ref: wU.shake,
          children: [(0, CU.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, CU.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, CU.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, CU.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: wU.beam
            }), (0, CU.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: wU.character,
              children: [(0, CU.jsx)(MU.c, {
                ref: gU,
                framing: "store",
                owner: "other",
                turntableFromYaw: Ep ? null : hU.b.store.yaw,
                onReady: () => {
                  var UU, pU;
                  null === (UU = gU.current) || void 0 === UU || UU.resetCamera(), null === (pU = gU.current) || void 0 === pU || pU.setAllCosmetics(zU.cosmetics)
                },
                onDrawn: () => {
                  jU(!0)
                },
                onSetupFailed: () => {
                  yU(!0)
                }
              }), !Ep && JU && (0, CU.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, CU.jsx)(KU.e, {
                  cosmetics: zU.cosmetics
                })
              }), zU.badge && (0, CU.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === zU.badge ? (0, CU.jsx)(nU.n, {}) : (0, CU.jsx)(AU.d, {
                  name: "bolt"
                })
              })]
            }), (0, CU.jsx)(TU, {
              wrap: lU,
              className: XU()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === BU
              }),
              rootRef: wU.box,
              bodyRef: wU.body,
              lidRef: wU.lid,
              seamRef: wU.seam
            }), (0, CU.jsx)("div", {
              className: "GiftOpeningRing",
              ref: wU.ring
            })]
          }), (0, CU.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: wU.canvas
          }), (0, CU.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: wU.flash
          }), Ep && (0, CU.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, CU.jsx)("div", {
              className: "SmallTextBold",
              children: aU("giftOpening:sentYou", {
                name: rU.senderName
              })
            }), (0, CU.jsx)(PU, {
              gift: rU
            })]
          }), "wait" === BU && pp && (0, CU.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: aU("giftOpening:tapToOpen")
          }), (0, CU.jsx)(FU, {
            gift: rU,
            shown: "card" === BU || "done" === BU
          }), "done" !== BU && (0, CU.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": aU("giftOpening:tapToOpen"),
            onClick: () => {
              var UU;
              ("wait" !== BU || pp) && (null === (UU = mU.current) || void 0 === UU || UU.tap())
            }
          }), cp && (0, CU.jsxs)(vU.e, {
            className: "GiftOpeningSkip",
            onClick: Up,
            children: [aU("giftOpening:skip"), " ", (0, CU.jsx)(AU.d, {
              name: "arrow-right"
            })]
          }), "done" === BU && (0, CU.jsx)(IU, {
            gift: rU,
            preview: WU,
            analyticsValue: xU,
            onReplay: () => {
              LU(NU + 1)
            },
            onClose: OU
          })]
        })
      })
    }
  },
  40041: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      soundManager: () => bU,
      soundVolumes: () => KU
    });
    var EU = aU(14390),
      cU = aU(8734),
      XU = aU(14382),
      dU = aU(40043),
      HU = aU(40056),
      sU = aU(31),
      hU = aU(28),
      DU = aU(40048),
      vU = aU(14398),
      AU = aU(14401),
      nU = aU(14385),
      MU = aU(40052);
    const KU = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class VU {
      constructor(UU, pU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new HU.i, this._volumeMultiplier.setMultiplierType("globalVolume", pU), this._howl = (0, dU.countDecodesAs)(new cU.Howl({
          src: [...(0, EU.u)(UU).src],
          pool: 15
        }), "sound")
      }
      play(UU) {
        if (UU > 1) throw new Error("Volume should be <= 1");
        const pU = hU.e.get("soundOnFromAd") ? UU : 0,
          aU = (0, XU.b)(this._howl, Math.min(1, pU * this._volumeMultiplier.getTotalMultipliedVal())),
          EU = {
            stop: () => {
              var UU;
              return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(aU), EU
            },
            fade: (UU, pU, cU) => {
              var XU;
              return null === (XU = this.liveHowl()) || void 0 === XU || XU.fade(UU, pU, cU, aU), EU
            },
            rate: UU => {
              var pU;
              return null === (pU = this.liveHowl()) || void 0 === pU || pU.rate(UU, aU), EU
            }
          };
        return EU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, XU.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
    }
    const bU = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, sU.n.subscribe("appManagerUpdated|soundVolume", (UU => {
          for (const pU of Object.values(this.stereoSounds)) pU.setGlobalVolume(UU)
        }))
      }
      play(UU, pU) {
        return this.loadSound(this.stereoSounds, UU).play(pU)
      }
      preload(UU) {
        const pU = (0, EU.p)(UU) ? [UU] : (0, EU.x)(UU);
        if (0 === pU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const aU of pU) this.loadSound(this.stereoSounds, aU)
      }
      preloadAtIdle(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AU.f;
        const aU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const cU of aU) this.idlePreloads.add(cU);
        const EU = this.idlePreloadGeneration;
        (0, vU.c)(aU, {
          ...pU,
          Fp: () => EU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (pU) {
              return Promise.reject(pU)
            }
          }
        })
      }
      loadSound(UU, pU) {
        const aU = UU[pU];
        if (aU) return aU;
        const cU = this.makeSound(UU, pU);
        for (const dU of null !== (XU = (0, EU.r)(pU)) && void 0 !== XU ? XU : []) {
          var XU;
          UU[dU] || this.makeSound(UU, dU)
        }
        return cU
      }
      makeSound(UU, pU) {
        (0, nU.h)(pU);
        const aU = new VU(pU, hU.e.get("soundVolume"));
        return UU[pU] = aU, aU
      }
      freeSoundsAfterGame() {
        (0, MU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [UU, pU] of Object.entries(this.stereoSounds)) !DU.d.has((0, EU.h)(UU)) && pU.loaded() && (pU.unloadOnceIdle(), delete this.stereoSounds[UU])
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);