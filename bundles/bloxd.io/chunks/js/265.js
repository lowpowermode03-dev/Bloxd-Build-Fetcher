export const id = 265;
export const ids = [264, 265];
export const modules = {
  41609: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      GiftOpening: () => lm
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1530),
      UE = XE(25),
      DE = XE(2018),
      qE = XE(4493),
      CE = XE(7006),
      IE = XE(1991),
      cE = XE(1897),
      LE = XE(4216),
      ME = XE(4487),
      eE = XE(4206),
      AE = XE(1441),
      PE = XE(6131),
      oE = XE(1412);
    const JE = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function TE(EE) {
      let {
        wrap: mE,
        className: XE,
        rootRef: uE,
        bodyRef: OE,
        lidRef: lE,
        seamRef: UE
      } = EE;
      const DE = JE[mE];
      return (0, oE.jsxs)("div", {
        className: pE()("GiftBox", `GiftBoxWrap_${mE}`, XE),
        ref: uE,
        children: [(0, oE.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, oE.jsxs)("div", {
          className: "GiftBoxBody",
          ref: OE,
          children: [(0, oE.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, oE.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [DE && (0, oE.jsx)("span", {
                className: "GiftBoxPrint",
                children: DE
              }), "blocks" === mE && (0, oE.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, oE.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, oE.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, oE.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, oE.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, oE.jsxs)("div", {
              className: "GiftBoxLid",
              ref: lE,
              children: [(0, oE.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, oE.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, oE.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, oE.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, oE.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, oE.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, oE.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, oE.jsx)("div", {
            className: "GiftBoxSeam",
            ref: UE
          })]
        })]
      })
    }
    var yE = XE(6796),
      bE = XE(5057),
      HE = XE(4016);

    function hE(EE, mE) {
      const [XE] = mE.cosmeticPacks;
      return void 0 !== XE ? (0, HE.e)(XE) : mE.superDays > 0 ? EE("paymentHistory:superRankDays", {
        count: mE.superDays
      }) : mE.hyperDays > 0 ? EE("paymentHistory:hyperRankDays", {
        count: mE.hyperDays
      }) : void 0 !== mE.seasonPassLevel ? EE("paymentHistory:seasonPassLevel", {
        level: mE.seasonPassLevel
      }) : EE("paymentHistory:premiumCurrency", {
        count: mE.premiumCurrency
      })
    }

    function jE(EE) {
      var mE, XE;
      const {
        t: uE
      } = (0, lE.F)(), OE = (0, bE.h)(null !== (mE = EE.message) && void 0 !== mE ? mE : "");
      return null === OE ? null : uE(OE.key, {
        name: EE.recipientName,
        tier: null !== (XE = EE.tierLabel) && void 0 !== XE ? XE : ""
      })
    }

    function zE(EE) {
      let {
        gift: mE,
        shown: XE
      } = EE;
      const {
        t: uE
      } = (0, lE.F)(), OE = jE(mE);
      return (0, oE.jsxs)("div", {
        className: pE()("GiftOpeningCard", {
          GiftOpeningCardShown: XE
        }),
        children: [(0, oE.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: hE(uE, mE.items)
        }), null !== OE && (0, oE.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: OE
        }), (0, oE.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: mE.senderName
        })]
      })
    }

    function QE(EE) {
      let {
        gift: mE
      } = EE;
      const XE = jE(mE);
      return null === XE ? null : (0, oE.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${XE}"`
      })
    }

    function SE(EE) {
      let {
        gift: mE,
        preview: XE,
        analyticsValue: uE,
        onReplay: OE,
        onClose: pE
      } = EE;
      const {
        t: qE
      } = (0, lE.F)(), {
        gameState: CE
      } = (0, UE.m)(["gameState"]), LE = !XE && mE.items.cosmeticPacks.length > 0 && !(0, UE.h)(CE);
      return (0, oE.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [XE && (0, oE.jsxs)(IE.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: OE,
          children: [(0, oE.jsx)(cE.d, {
            name: "rotate-right"
          }), " ", qE("giftOpening:replay")]
        }), LE && (0, oE.jsx)(IE.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, DE.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: uE
            }), (0, HE.i)(), pE()
          },
          children: qE("general:customize")
        }), (0, oE.jsx)(IE.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !LE,
          touchPressOn: "pointerup",
          onClick: pE,
          children: qE(XE ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var iE = XE(38393);
    const sE = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      RE = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      BE = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function fE(EE, mE) {
      return "sting" === EE ? sE[mE] : RE[EE]
    }

    function KE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        iE.soundManager.play(fE(EE, mE), BE[EE]).rate(Math.pow(2, 2 * XE / 12))
      } catch (uE) {
        console.warn("[gift-opening] a sound failed to play", uE)
      }
    }
    const gE = "cubic-bezier(0.22, 1, 0.36, 1)";
    class WE {
      constructor(EE, mE) {
        this.parts = EE, this.options = mE, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(EE) {
        this.phase = EE, this.options.onPhase(EE)
      }
      at(EE, mE) {
        this.timers.push(setTimeout(mE, EE))
      }
      animate(EE, mE, XE) {
        this.animations.push(EE.animate(mE, {
          fill: "forwards",
          ...XE
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: EE,
          reducedMotion: mE
        } = this.options, XE = mE ? [{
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
        this.animate(this.parts.body, XE, {
          duration: mE ? 200 : EE.arriveMs,
          fill: "none"
        }), this.at(mE ? 200 : EE.arriveMs, (() => {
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
        }), KE("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: EE,
          tier: mE,
          fx: XE
        } = this.options;
        this.setPhase("charge");
        const uE = EE.wobbles,
          OE = EE.burstAt,
          pE = (EE.chargeMs - 80) / uE.length,
          lE = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / OE
          }];
        uE.forEach(((EE, XE) => {
          const uE = 80 + XE * pE;
          lE.push({
            transform: `rotate(${EE}deg) translateX(${.3*EE}px)`,
            offset: (uE + .3 * pE) / OE
          }), lE.push({
            transform: `rotate(${-EE}deg) translateX(${.3*-EE}px)`,
            offset: (uE + .75 * pE) / OE
          }), this.at(uE, (() => {
            KE("wobble", mE, XE)
          }))
        })), lE.push({
          transform: "rotate(0deg)",
          offset: EE.chargeMs / OE
        }), lE.push({
          transform: "scale(1.12, 0.84)",
          offset: (EE.chargeMs + 40) / OE
        }), lE.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, lE, {
          duration: OE
        });
        const UE = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        uE.forEach(((EE, mE) => {
          const XE = (mE + 1) / (uE.length + .5);
          UE.push({
            opacity: XE,
            transform: `translate(-50%, -50%) scale(${.7+.5*XE})`,
            offset: (80 + (mE + 1) * pE) / OE
          })
        })), UE.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, UE, {
          duration: OE,
          easing: "linear"
        });
        const DE = this.parts.box.querySelector(".GiftBoxCracks");
        DE && this.animate(DE, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: OE,
          easing: "steps(3, end)"
        });
        const {
          x: qE,
          y: CE
        } = this.boxCentre();
        null === XE || void 0 === XE || XE.charge(qE, CE, EE.chargeMs), this.at(OE, (() => {
          this.burst(OE)
        }))
      }
      boxCentre() {
        const EE = this.parts.box.getBoundingClientRect();
        return {
          x: EE.left + EE.width / 2,
          y: EE.top + .45 * EE.height,
          floorY: EE.bottom
        }
      }
      burst(EE) {
        const {
          timeline: mE,
          tier: XE,
          fx: uE
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const OE = mE => Math.max(0, mE - EE),
          pE = {
            duration: 620,
            easing: gE
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], pE);
        for (const qE of this.parts.lid.querySelectorAll(":scope > *")) this.animate(qE, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], pE);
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
            easing: gE
          }), mE.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: mE.flashAlpha,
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
            easing: gE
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
            easing: gE
          }), mE.kickPx > 0) {
          const EE = mE.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${EE}px, ${-EE}px)`
          }, {
            transform: `translate(${.7*-EE}px, ${.5*EE}px)`
          }, {
            transform: `translate(${.4*EE}px, ${.3*EE}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        KE("pop", XE), KE("sparkle", XE, 2);
        const {
          x: lE,
          y: UE,
          floorY: DE
        } = this.boxCentre();
        null === uE || void 0 === uE || uE.burst(lE, UE, mE.burstParticles, DE), this.at(OE(mE.revealAt), (() => {
          this.reveal()
        })), this.at(OE(mE.cardAt), (() => {
          this.setPhase("card")
        })), this.at(OE(mE.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: EE,
          tier: mE,
          fx: XE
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
          easing: gE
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
        }), KE("sting", mE), null === XE || void 0 === XE || XE.linger(this.boxCentre().x, EE.buttonsAt - EE.revealAt + 1500, EE.rain)
      }
      skip() {
        var EE;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (EE = this.options.fx) || void 0 === EE || EE.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const EE of this.animations) EE.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const EE of this.timers) clearTimeout(EE);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var xE = XE(5062);
    const NE = {
      2: 500,
      3: 1200
    };
    const FE = {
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

    function wE(EE) {
      const mE = FE[EE];
      return {
        ...mE,
        burstAt: mE.chargeMs + mE.hitStopMs
      }
    }
    const GE = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function vE(EE, mE, XE) {
      const uE = document.createElement("canvas"),
        OE = Math.ceil(EE * mE);
      uE.width = OE, uE.height = OE;
      const pE = uE.getContext("2d");
      return pE && XE(pE, OE), {
        image: uE
      }
    }

    function nE(EE, mE) {
      return vE(16, mE, ((mE, XE) => {
        mE.fillStyle = EE, mE.fillRect(.3 * XE, 0, .4 * XE, XE)
      }))
    }

    function VE(EE, mE, XE) {
      return vE(14, XE, ((XE, uE) => {
        XE.fillStyle = mE, XE.fillRect(0, 0, uE, uE), XE.fillStyle = EE, XE.fillRect(0, 0, uE, .35 * uE)
      }))
    }

    function YE(EE, mE) {
      return vE(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, mE, ((mE, XE) => {
        const uE = XE / 2;
        mE.fillStyle = EE, mE.beginPath();
        for (let EE = 0; EE < 10; EE++) {
          const XE = EE % 2 === 0 ? uE : .45 * uE,
            OE = -Math.PI / 2 + EE * Math.PI / 5;
          mE.lineTo(uE + Math.cos(OE) * XE, uE + Math.sin(OE) * XE)
        }
        mE.closePath(), mE.fill()
      }))
    }

    function kE(EE, mE) {
      return vE(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, mE, ((mE, XE) => {
        const uE = mE.createRadialGradient(XE / 2, XE / 2, 0, XE / 2, XE / 2, XE / 2);
        uE.addColorStop(0, "rgba(255,255,255,1)"), uE.addColorStop(.25, EE), uE.addColorStop(1, "rgba(0,0,0,0)"), mE.fillStyle = uE, mE.fillRect(0, 0, XE, XE)
      }))
    }
    const rE = {
      classic: EE => [nE("#e63946", EE), nE("#ffffff", EE), nE("#ffd166", EE), nE("#2a9d8f", EE), YE("#ffd166", EE, 14)],
      blocks: EE => [VE("#6abe30", "#8a5a33", EE), VE("#8a5a33", "#6d4426", EE), VE("#9da3a6", "#7b8083", EE), VE("#7ff3f0", "#3fb7c0", EE)],
      sweater: EE => [kE("#ffffff", EE, 18), kE("#dff3ff", EE, 12), YE("#ffffff", EE, 12)],
      festive: EE => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((mE => function(EE, mE) {
        return vE(26, mE, ((mE, XE) => {
          mE.font = `${Math.round(.8*XE)}px sans-serif`, mE.textAlign = "center", mE.textBaseline = "middle", mE.fillText(EE, XE / 2, XE / 2 + .05 * XE)
        }))
      }(mE, EE)))
    };
    const ZE = {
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

    function dE(EE) {
      let [mE, XE] = EE;
      return mE + Math.random() * (XE - mE)
    }

    function aE(EE) {
      return EE[Math.floor(Math.random() * EE.length)]
    }
    class tE {
      constructor(EE, mE) {
        var XE, uE, OE;
        this.canvas = EE, this.options = mE, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.KI = EE => {
          const mE = Math.min(EE - this.lastAt, 50);
          this.lastAt = EE, this.spawnLingering(mE), this.step(mE), this.draw();
          const XE = EE < this.embersUntil || EE < this.rainUntil;
          this.frame = this.particles.length > 0 || XE ? requestAnimationFrame(this.KI) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = EE.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, mE.phone ? 1.5 : 2), this.sprites = (XE = mE.wrap, uE = GE[mE.tier], OE = this.scale, {
          burst: rE[XE](OE),
          spark: kE(uE, OE),
          rain: [YE("#ffc83d", OE, 16), nE("#ffc83d", OE), nE("#fff1b8", OE)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: EE,
          clientHeight: mE
        } = this.canvas;
        this.canvas.width = Math.round(EE * this.scale), this.canvas.height = Math.round(mE * this.scale)
      }
      count(EE) {
        return Math.round(this.options.phone ? EE / 2 : EE)
      }
      add(EE) {
        this.particles.push({
          motion: "fall",
          SF: 0,
          jF: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: EE.x,
          fromY: EE.y,
          toX: EE.x,
          toY: EE.y,
          floorY: 1 / 0,
          additive: !1,
          ...EE,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(EE, mE, XE) {
        for (let uE = 0; uE < this.count(18 + 8 * this.options.tier); uE++) {
          const uE = Math.random() * Math.PI * 2,
            OE = dE([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: EE,
            y: mE,
            fromX: EE + Math.cos(uE) * OE,
            fromY: mE + Math.sin(uE) * OE,
            size: dE([.5, 1]),
            lifeMs: XE * dE([.55, 1]),
            additive: !0
          })
        }
      }
      burst(EE, mE, XE, uE) {
        const OE = ZE[this.options.wrap];
        for (let pE = 0; pE < this.count(XE); pE++) {
          const XE = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            pE = dE(OE.speed);
          this.add({
            sprite: aE(this.sprites.burst),
            x: EE + 30 * (Math.random() - .5),
            y: mE,
            SF: Math.cos(XE) * pE,
            jF: Math.sin(XE) * pE,
            gravity: OE.gravity,
            drag: OE.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: OE.flutter ? dE([8, 16]) : 0,
            size: dE([.7, 1.15]),
            lifeMs: dE(OE.lifeMs),
            floorY: OE.bounce ? uE : 1 / 0
          })
        }
        for (let pE = 0; pE < this.count(16 + 8 * this.options.tier); pE++) {
          const XE = Math.random() * Math.PI * 2,
            uE = dE([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: EE,
            y: mE,
            SF: Math.cos(XE) * uE,
            jF: Math.sin(XE) * uE,
            gravity: 200,
            drag: .05,
            size: dE([.4, .9]),
            lifeMs: dE([350, 700]),
            additive: !0
          })
        }
      }
      linger(EE, mE, XE) {
        const uE = performance.now();
        this.embersX = EE, this.embersUntil = uE + mE, this.rainUntil = XE ? uE + Math.min(mE, 1800) : 0, this.wake()
      }
      spawnLingering(EE) {
        const {
          clientWidth: mE,
          clientHeight: XE
        } = this.canvas, uE = performance.now(), OE = (uE < this.embersUntil ? this.count(14) : 0) + (uE < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += OE * EE / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, uE < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: aE(this.sprites.rain),
          x: Math.random() * mE,
          y: -20,
          SF: 60 * (Math.random() - .5),
          jF: dE([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: dE([6, 12]),
          size: dE([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(mE, 420),
          y: XE * dE([.55, .8]),
          SF: 20 * (Math.random() - .5),
          jF: -dE([30, 70]),
          drag: .6,
          size: dE([.3, .6]),
          lifeMs: dE([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var EE;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (EE = this.context) || void 0 === EE || EE.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.KI), this.canvas.style.visibility = "visible")
      }
      step(EE) {
        const mE = EE / 1e3;
        let XE = 0;
        for (const uE of this.particles)
          if (uE.ageMs += EE, !(uE.ageMs >= uE.lifeMs)) {
            if ("converge" === uE.motion) {
              const EE = uE.ageMs / uE.lifeMs,
                mE = EE * EE * EE;
              uE.x = uE.fromX + (uE.toX - uE.fromX) * mE, uE.y = uE.fromY + (uE.toY - uE.fromY) * mE
            } else {
              const EE = Math.pow(1 - uE.drag, mE);
              uE.SF *= EE, uE.jF = uE.jF * EE + uE.gravity * mE, uE.x += uE.SF * mE, uE.y += uE.jF * mE, uE.y > uE.floorY && uE.jF > 0 && (uE.y = uE.floorY, uE.jF *= -.35, uE.SF *= .6, uE.floorY = 1 / 0)
            }
            uE.rotation += uE.spin * mE, uE.flutter += uE.flutterSpeed * mE, this.particles[XE++] = uE
          } this.particles.length = XE
      }
      draw() {
        const EE = this.context;
        if (EE) {
          EE.setTransform(1, 0, 0, 1, 0, 0), EE.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const mE of this.particles) {
            const XE = mE.ageMs / mE.lifeMs,
              uE = "converge" === mE.motion ? .35 + .65 * XE : Math.min(1, 4 * (1 - XE)),
              OE = mE.size,
              pE = Math.cos(mE.rotation) * OE,
              lE = Math.sin(mE.rotation) * OE,
              UE = 0 === mE.flutterSpeed ? 1 : Math.cos(mE.flutter);
            EE.globalAlpha = uE, EE.globalCompositeOperation = mE.additive ? "lighter" : "source-over", EE.setTransform(pE * UE, lE * UE, -lE, pE, mE.x * this.scale, mE.y * this.scale);
            const {
              image: DE
            } = mE.sprite;
            EE.drawImage(DE, -DE.width / 2, -DE.height / 2)
          }
          EE.globalAlpha = 1, EE.globalCompositeOperation = "source-over"
        }
      }
    }
    var Em = XE(4160),
      mm = XE(2091),
      Xm = XE(2093),
      um = XE(3283);
    var Om = XE(4506);
    const pm = 5e3;

    function lm(EE) {
      let {
        request: mE
      } = EE;
      const {
        t: XE
      } = (0, lE.F)(), {
        userContext: OE
      } = (0, AE.d)(), {
        gift: JE,
        preview: bE
      } = mE, {
        isTouchScreen: HE
      } = (0, UE.m)(["isTouchScreen"]), hE = function(EE) {
        var mE;
        const XE = xE.i.find((mE => mE.id === EE));
        return null !== (mE = null === XE || void 0 === XE ? void 0 : XE.id) && void 0 !== mE ? mE : "classic"
      }(JE.wrap), jE = (sE = JE.gems) >= NE[3] ? 3 : sE >= NE[2] ? 2 : 1;
      var sE;
      const RE = `${hE}:t${jE}`,
        [BE] = (0, uE.useState)((() => function(EE, mE) {
          const [XE] = EE.cosmeticPacks;
          let uE = null;
          if ((0, Em.c)(EE) ? uE = "rank" : void 0 === XE && EE.premiumCurrency > 0 && (uE = "gems"), void 0 === XE) return {
            cosmetics: mE,
            badge: uE
          };
          const OE = (0, mm.e)(XE),
            pE = void 0 === OE ? void 0 : Xm.d[OE];
          if (void 0 !== pE) return {
            cosmetics: pE.cosmetics,
            badge: uE
          };
          const lE = {
              ...mE
            },
            UE = new Set;
          for (const DE of (0, um.h)(XE)) {
            const [EE, mE] = DE.split("|");
            UE.has(EE) || (UE.add(EE), lE[EE] = mE)
          }
          return {
            cosmetics: lE,
            badge: uE
          }
        }(JE.items, {
          ...OE.getPlayerCosmetics()
        }))),
        [KE, gE] = (0, uE.useState)("arrive"),
        [FE, vE] = (0, uE.useState)(0),
        [nE, VE] = (0, uE.useState)(!1),
        [YE, kE] = (0, uE.useState)(!1),
        [rE, ZE] = (0, uE.useState)(!1),
        dE = (0, uE.useRef)(null),
        aE = (0, uE.useRef)(null),
        lm = {
          box: (0, uE.useRef)(null),
          body: (0, uE.useRef)(null),
          lid: (0, uE.useRef)(null),
          seam: (0, uE.useRef)(null),
          character: (0, uE.useRef)(null),
          ring: (0, uE.useRef)(null),
          beam: (0, uE.useRef)(null),
          flash: (0, uE.useRef)(null),
          shake: (0, uE.useRef)(null),
          canvas: (0, uE.useRef)(null)
        };
      (0, PE.g)("paused"), (0, uE.useEffect)((() => {
        const EE = setTimeout((() => {
          ZE(!0)
        }), pm);
        return () => {
          clearTimeout(EE)
        }
      }), []), (0, uE.useEffect)((() => {
        const EE = (0, Om.c)(),
          XE = lm.canvas.current,
          uE = XE && !EE ? new tE(XE, {
            wrap: hE,
            tier: jE,
            phone: HE
          }) : null,
          OE = () => {
            null === uE || void 0 === uE || uE.resize()
          };
        window.addEventListener("resize", OE),
          function(EE) {
            for (const mE of ["wobble", "pop", "sparkle", "sting"]) iE.soundManager.preload(fE(mE, EE))
          }(jE), gE("arrive");
        const pE = new WE({
          box: lm.box.current,
          body: lm.body.current,
          lid: lm.lid.current,
          seam: lm.seam.current,
          character: lm.character.current,
          ring: lm.ring.current,
          beam: lm.beam.current,
          flash: lm.flash.current,
          shake: lm.shake.current
        }, {
          tier: jE,
          timeline: wE(jE),
          reducedMotion: EE,
          fx: uE,
          onPhase: gE,
          onOpened: () => {
            var EE;
            bE || ((0, DE.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: RE
            }), null === (EE = mE.onOpened) || void 0 === EE || EE.call(mE))
          }
        });
        return aE.current = pE, pE.arrive(), () => {
          window.removeEventListener("resize", OE), pE.dispose(), uE && (! function(EE) {
            if (EE.frameMs.length < 10) return;
            const mE = [...EE.frameMs].sort(((EE, mE) => EE - mE)),
              XE = {
                frames: mE.length,
                medianFps: Math.round(1e3 / Math.max(mE[Math.floor(mE.length / 2)], 1)),
                p95FrameMs: Math.round(mE[Math.floor(.95 * mE.length)])
              };
            window.giftOpeningFrames = XE, console.info("[gift-opening] frames", XE)
          }(uE), uE.stop())
        }
      }), [FE]);
      const Um = () => {
          (0, yE.b)(mE)
        },
        Dm = () => {
          var EE;
          bE || (0, DE.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${RE}:${KE}`
          }), null === (EE = aE.current) || void 0 === EE || EE.skip()
        },
        qm = nE || rE,
        Cm = "arrive" === KE || "wait" === KE || "charge" === KE,
        Im = "charge" === KE || "reveal" === KE || "card" === KE || "wait" === KE && qm,
        cm = {
          "--gift-tier": GE[jE]
        };
      return (0, oE.jsx)(CE.b, {
        className: "GiftOpeningScreen",
        close: "done" === KE ? Um : Im ? Dm : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, oE.jsxs)("div", {
          className: pE()("GiftOpening", `GiftOpeningTier${jE}`, `GiftOpeningPhase_${KE}`),
          style: cm,
          ref: lm.shake,
          children: [(0, oE.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, oE.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, oE.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, oE.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: lm.beam
            }), (0, oE.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: lm.character,
              children: [(0, oE.jsx)(ME.b, {
                ref: dE,
                framing: "store",
                owner: "other",
                turntableFromYaw: Cm ? null : qE.c.store.yaw,
                onReady: () => {
                  var EE, mE;
                  null === (EE = dE.current) || void 0 === EE || EE.resetCamera(), null === (mE = dE.current) || void 0 === mE || mE.setAllCosmetics(BE.cosmetics)
                },
                onDrawn: () => {
                  VE(!0)
                },
                onSetupFailed: () => {
                  kE(!0)
                }
              }), !Cm && YE && (0, oE.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, oE.jsx)(eE.e, {
                  cosmetics: BE.cosmetics
                })
              }), BE.badge && (0, oE.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === BE.badge ? (0, oE.jsx)(LE.g, {}) : (0, oE.jsx)(cE.d, {
                  name: "bolt"
                })
              })]
            }), (0, oE.jsx)(TE, {
              wrap: hE,
              className: pE()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === KE
              }),
              rootRef: lm.box,
              bodyRef: lm.body,
              lidRef: lm.lid,
              seamRef: lm.seam
            }), (0, oE.jsx)("div", {
              className: "GiftOpeningRing",
              ref: lm.ring
            })]
          }), (0, oE.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: lm.canvas
          }), (0, oE.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: lm.flash
          }), Cm && (0, oE.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, oE.jsx)("div", {
              className: "SmallTextBold",
              children: XE("giftOpening:sentYou", {
                name: JE.senderName
              })
            }), (0, oE.jsx)(QE, {
              gift: JE
            })]
          }), "wait" === KE && qm && (0, oE.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: XE("giftOpening:tapToOpen")
          }), (0, oE.jsx)(zE, {
            gift: JE,
            shown: "card" === KE || "done" === KE
          }), "done" !== KE && (0, oE.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": XE("giftOpening:tapToOpen"),
            onClick: () => {
              var EE;
              ("wait" !== KE || qm) && (null === (EE = aE.current) || void 0 === EE || EE.tap())
            }
          }), Im && (0, oE.jsxs)(IE.j, {
            className: "GiftOpeningSkip",
            onClick: Dm,
            children: [XE("giftOpening:skip"), " ", (0, oE.jsx)(cE.d, {
              name: "arrow-right"
            })]
          }), "done" === KE && (0, oE.jsx)(SE, {
            gift: JE,
            preview: bE,
            analyticsValue: RE,
            onReplay: () => {
              vE(FE + 1)
            },
            onClose: Um
          })]
        })
      })
    }
  },
  38393: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      soundManager: () => SE,
      soundVolumes: () => jE
    });
    var uE = XE(13259),
      OE = XE(939),
      pE = XE(7917),
      lE = XE(13256),
      UE = XE(38398),
      DE = XE(38456),
      qE = XE(3359);

    function CE(EE) {
      return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
    }
    var IE = XE(475),
      cE = XE.n(IE),
      LE = XE(38453),
      ME = XE(33),
      eE = XE(25),
      AE = XE(38407),
      PE = XE(38410),
      oE = XE(38414),
      JE = XE(38422),
      TE = XE(38427),
      yE = XE(38439),
      bE = XE(38446),
      HE = XE(38448);
    const hE = new Set(["note"]),
      jE = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const zE = {
      stop: () => zE,
      fade: () => zE,
      rate: () => zE,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => zE,
      setPannerAttr: () => zE,
      setPosition: () => zE,
      setMuffle: () => zE
    };
    class QE {
      constructor(EE, mE) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new DE.d, this._volumeMultiplier.setMultiplierType("globalVolume", mE), this._howl = (0, UE.countDecodesAs)(new pE.Howl({
          src: [...(0, uE.k)(EE).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const mE = this._howl.play(lE.b);
        EE && this._howl.loop(!0, mE);
        let XE = 1;
        (0, lE.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mE);
        const uE = {
          stop: () => {
            var EE;
            return null === (EE = this.liveHowl()) || void 0 === EE || EE.stop(mE), uE
          },
          fade: (EE, XE, OE) => {
            var pE;
            return null === (pE = this.liveHowl()) || void 0 === pE || pE.fade(EE, XE, OE, mE), uE
          },
          rate: EE => {
            var XE;
            return null === (XE = this.liveHowl()) || void 0 === XE || XE.rate(EE, mE), uE
          },
          stopsAtOnce: () => this._howl.playing(mE) && !this._howl._playLock,
          isAlive: () => {
            const EE = this._howl._soundById(mE);
            return !this._loadFailed && !!EE && !EE._ended
          },
          getDurationMs: () => this._howl._soundById(mE) ? 1e3 * this._howl.duration(mE) / this._howl.rate(mE) : 0,
          getVolume: () => XE * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => XE,
          setRelativeVolume: EE => {
            if (EE > 1) throw new Error("Volume should be <= 1");
            XE = eE.e.get("soundOnFromAd") ? EE : 0;
            const OE = this.liveHowl();
            return OE && (0, lE.f)(OE, Math.min(1, XE * this._volumeMultiplier.getTotalMultipliedVal()), mE), uE
          },
          setPannerAttr: EE => {
            let {
              coneInnerAngle: XE,
              coneOuterAngle: OE = 360,
              coneOuterGain: pE,
              distanceModel: lE,
              maxDistance: UE,
              panningModel: DE,
              refDistance: qE,
              rolloffFactor: CE
            } = EE;
            return this._setPannerAttr({
              id: mE,
              coneInnerAngle: XE,
              coneOuterAngle: OE,
              coneOuterGain: pE,
              distanceModel: lE,
              maxDistance: UE,
              panningModel: DE,
              refDistance: qE,
              rolloffFactor: CE
            }), uE
          },
          setPosition: EE => {
            var XE;
            return null === (XE = this.liveHowl()) || void 0 === XE || XE.pos(EE[2], EE[1], EE[0], mE), uE
          },
          setMuffle: EE => {
            const XE = this.liveHowl();
            return XE && (0, HE.c)(XE, mE, EE), uE
          }
        };
        return uE
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, lE.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(EE) {
        this._volumeMultiplier.setMultiplierType("globalVolume", EE), this._howl.volume(EE)
      }
      _setPannerAttr(EE) {
        let {
          id: mE,
          coneInnerAngle: XE = 360,
          coneOuterAngle: uE = 360,
          coneOuterGain: OE = 0,
          distanceModel: pE = "inverse",
          maxDistance: lE = 1e3,
          panningModel: UE = "HRTF",
          refDistance: DE = LE.f,
          rolloffFactor: qE = 1
        } = EE;
        const CE = this.liveHowl();
        if (null === CE) return;
        CE.pannerAttr({
          coneOuterAngle: uE
        }, mE);
        const IE = {
          coneInnerAngle: XE,
          coneOuterAngle: uE,
          coneOuterGain: OE,
          distanceModel: pE,
          maxDistance: lE,
          panningModel: UE,
          refDistance: DE,
          rolloffFactor: qE
        };
        CE.pannerAttr(IE, mE)
      }
    }
    const SE = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
          const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const XE of mE) XE.setGlobalVolume(EE)
        }))
      }
      play(EE, mE) {
        var XE;
        let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
          UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
          DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
          IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var ME;
        (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
        const eE = (0, uE.d)(EE),
          PE = this.loadSound(pE ? this.spatialSounds : this.stereoSounds, EE);
        if (!pE) {
          const EE = PE.play(IE);
          return EE.setRelativeVolume(mE), EE
        }
        const oE = (0, qE.h)(),
          JE = Array.isArray(lE) ? lE : oE.iW.Fy(lE),
          TE = oE.iW.Fy(oE.sG);
        if (!JE || cE().sqrDist(JE, TE) > UE * UE) return zE;
        let yE;
        if (!IE) {
          if (!this.spatialVoices.admit({
              group: hE.has(eE) ? null : (0, AE.j)(EE),
              loudness: (0, AE.f)(mE, cE().YD(JE, TE), DE),
              startMs: performance.now(),
              getDurationMs: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.getDurationMs()) && void 0 !== EE ? EE : 0
              },
              isAlive: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.isAlive()) && void 0 !== EE && EE
              },
              canStop: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.stopsAtOnce()) && void 0 !== EE && EE
              },
              stop: () => {
                var EE;
                null === (EE = yE) || void 0 === EE || EE.stop()
              }
            })) return zE
        }
        return yE = PE.play(IE), yE.setRelativeVolume(mE), yE.setPannerAttr({
          refDistance: DE
        }), yE.setPosition([JE[0], JE[1] + OE.f.QL * OE.f.playerEyeToHeightRatio, JE[2]]), !IE && (0, bE.i)() && (0, bE.h)(eE, EE, JE[0] - TE[0], JE[2] - TE[2]), yE
      }
      preload(EE) {
        const mE = (0, uE.g)(EE) ? [EE] : (0, uE.n)(EE);
        if (0 === mE.length) throw new Error(`Invalid sound name ${EE} (no sound has it or starts with it)`);
        for (const XE of mE) this.loadSound(this.stereoSounds, XE)
      }
      preloadAtIdle(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE.e;
        const XE = EE.filter((EE => !this.idlePreloads.has(EE)));
        for (const OE of XE) this.idlePreloads.add(OE);
        const uE = this.idlePreloadGeneration;
        (0, oE.e)(XE, {
          ...mE,
          zu: () => uE !== this.idlePreloadGeneration,
          fetchFile: EE => {
            this.idlePreloads.delete(EE);
            try {
              return this.preload(EE), Promise.resolve()
            } catch (mE) {
              return Promise.reject(mE)
            }
          }
        })
      }
      loadSound(EE, mE) {
        const XE = EE[mE];
        if (XE) return XE;
        const OE = this.makeSound(EE, mE);
        for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
          var pE;
          EE[lE] || this.makeSound(EE, lE)
        }
        return OE
      }
      makeSound(EE, mE) {
        (0, TE.d)(mE);
        const XE = new QE(mE, eE.e.get("soundVolume"));
        return EE[mE] = XE, XE
      }
      freeSoundsAfterGame() {
        (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const EE of [this.stereoSounds, this.spatialSounds])
          for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);