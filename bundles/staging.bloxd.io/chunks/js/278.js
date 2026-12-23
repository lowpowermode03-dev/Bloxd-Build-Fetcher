export const id = 278;
export const ids = [277, 278];
export const modules = {
  42021: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      GiftOpening: () => fG
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(21),
      yV = FV(1996),
      IV = FV(4554),
      dV = FV(7017),
      XV = FV(1979),
      MV = FV(1897),
      LV = FV(4260),
      jV = FV(4544),
      RV = FV(4254),
      eV = FV(1472),
      gV = FV(6095),
      YV = FV(1444);
    const wV = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function oV(VV) {
      let {
        wrap: GV,
        className: FV,
        rootRef: kV,
        bodyRef: iV,
        lidRef: fV,
        seamRef: KV
      } = VV;
      const yV = wV[GV];
      return (0, YV.jsxs)("div", {
        className: lV()("GiftBox", `GiftBoxWrap_${GV}`, FV),
        ref: kV,
        children: [(0, YV.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, YV.jsxs)("div", {
          className: "GiftBoxBody",
          ref: iV,
          children: [(0, YV.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, YV.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [yV && (0, YV.jsx)("span", {
                className: "GiftBoxPrint",
                children: yV
              }), "blocks" === GV && (0, YV.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, YV.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, YV.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, YV.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, YV.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, YV.jsxs)("div", {
              className: "GiftBoxLid",
              ref: fV,
              children: [(0, YV.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, YV.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, YV.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, YV.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, YV.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, YV.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, YV.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, YV.jsx)("div", {
            className: "GiftBoxSeam",
            ref: KV
          })]
        })]
      })
    }
    var OV = FV(6782),
      tV = FV(5099),
      qV = FV(4052);

    function AV(VV, GV) {
      const [FV] = GV.cosmeticPacks;
      return void 0 !== FV ? (0, qV.d)(FV) : GV.superDays > 0 ? VV("paymentHistory:superRankDays", {
        count: GV.superDays
      }) : GV.hyperDays > 0 ? VV("paymentHistory:hyperRankDays", {
        count: GV.hyperDays
      }) : void 0 !== GV.seasonPassLevel ? VV("paymentHistory:seasonPassLevel", {
        level: GV.seasonPassLevel
      }) : VV("paymentHistory:premiumCurrency", {
        count: GV.premiumCurrency
      })
    }

    function TV(VV) {
      var GV, FV;
      const {
        t: kV
      } = (0, fV.D)(), iV = (0, tV.h)(null !== (GV = VV.message) && void 0 !== GV ? GV : "");
      return null === iV ? null : kV(iV.key, {
        name: VV.recipientName,
        tier: null !== (FV = VV.tierLabel) && void 0 !== FV ? FV : ""
      })
    }

    function cV(VV) {
      let {
        gift: GV,
        shown: FV
      } = VV;
      const {
        t: kV
      } = (0, fV.D)(), iV = TV(GV);
      return (0, YV.jsxs)("div", {
        className: lV()("GiftOpeningCard", {
          GiftOpeningCardShown: FV
        }),
        children: [(0, YV.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: AV(kV, GV.items)
        }), null !== iV && (0, YV.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: iV
        }), (0, YV.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: GV.senderName
        })]
      })
    }

    function pV(VV) {
      let {
        gift: GV
      } = VV;
      const FV = TV(GV);
      return null === FV ? null : (0, YV.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${FV}"`
      })
    }

    function aV(VV) {
      let {
        gift: GV,
        preview: FV,
        analyticsValue: kV,
        onReplay: iV,
        onClose: lV
      } = VV;
      const {
        t: IV
      } = (0, fV.D)(), {
        gameState: dV
      } = (0, KV.l)(["gameState"]), LV = !FV && GV.items.cosmeticPacks.length > 0 && !(0, KV.f)(dV);
      return (0, YV.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [FV && (0, YV.jsxs)(XV.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: iV,
          children: [(0, YV.jsx)(MV.e, {
            name: "rotate-right"
          }), " ", IV("giftOpening:replay")]
        }), LV && (0, YV.jsx)(XV.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, yV.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: kV
            }), (0, qV.f)(), lV()
          },
          children: IV("general:customize")
        }), (0, YV.jsx)(XV.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !LV,
          touchPressOn: "pointerup",
          onClick: lV,
          children: IV(FV ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var BV = FV(38965);
    const mV = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      DV = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      CV = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function UV(VV, GV) {
      return "sting" === VV ? mV[GV] : DV[VV]
    }

    function JV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        BV.soundManager.play(UV(VV, GV), CV[VV]).rate(Math.pow(2, 2 * FV / 12))
      } catch (kV) {
        console.warn("[gift-opening] a sound failed to play", kV)
      }
    }
    const EV = "cubic-bezier(0.22, 1, 0.36, 1)";
    class uV {
      constructor(VV, GV) {
        this.parts = VV, this.options = GV, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(VV) {
        this.phase = VV, this.options.onPhase(VV)
      }
      at(VV, GV) {
        this.timers.push(setTimeout(GV, VV))
      }
      animate(VV, GV, FV) {
        this.animations.push(VV.animate(GV, {
          fill: "forwards",
          ...FV
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: VV,
          reducedMotion: GV
        } = this.options, FV = GV ? [{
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
        this.animate(this.parts.body, FV, {
          duration: GV ? 200 : VV.arriveMs,
          fill: "none"
        }), this.at(GV ? 200 : VV.arriveMs, (() => {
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
        }), JV("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: VV,
          tier: GV,
          fx: FV
        } = this.options;
        this.setPhase("charge");
        const kV = VV.wobbles,
          iV = VV.burstAt,
          lV = (VV.chargeMs - 80) / kV.length,
          fV = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / iV
          }];
        kV.forEach(((VV, FV) => {
          const kV = 80 + FV * lV;
          fV.push({
            transform: `rotate(${VV}deg) translateX(${.3*VV}px)`,
            offset: (kV + .3 * lV) / iV
          }), fV.push({
            transform: `rotate(${-VV}deg) translateX(${.3*-VV}px)`,
            offset: (kV + .75 * lV) / iV
          }), this.at(kV, (() => {
            JV("wobble", GV, FV)
          }))
        })), fV.push({
          transform: "rotate(0deg)",
          offset: VV.chargeMs / iV
        }), fV.push({
          transform: "scale(1.12, 0.84)",
          offset: (VV.chargeMs + 40) / iV
        }), fV.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, fV, {
          duration: iV
        });
        const KV = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        kV.forEach(((VV, GV) => {
          const FV = (GV + 1) / (kV.length + .5);
          KV.push({
            opacity: FV,
            transform: `translate(-50%, -50%) scale(${.7+.5*FV})`,
            offset: (80 + (GV + 1) * lV) / iV
          })
        })), KV.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, KV, {
          duration: iV,
          easing: "linear"
        });
        const yV = this.parts.box.querySelector(".GiftBoxCracks");
        yV && this.animate(yV, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: iV,
          easing: "steps(3, end)"
        });
        const {
          x: IV,
          y: dV
        } = this.boxCentre();
        null === FV || void 0 === FV || FV.charge(IV, dV, VV.chargeMs), this.at(iV, (() => {
          this.burst(iV)
        }))
      }
      boxCentre() {
        const VV = this.parts.box.getBoundingClientRect();
        return {
          x: VV.left + VV.width / 2,
          y: VV.top + .45 * VV.height,
          floorY: VV.bottom
        }
      }
      burst(VV) {
        const {
          timeline: GV,
          tier: FV,
          fx: kV
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const iV = GV => Math.max(0, GV - VV),
          lV = {
            duration: 620,
            easing: EV
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], lV);
        for (const IV of this.parts.lid.querySelectorAll(":scope > *")) this.animate(IV, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], lV);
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
            easing: EV
          }), GV.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: GV.flashAlpha,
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
            easing: EV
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
            easing: EV
          }), GV.kickPx > 0) {
          const VV = GV.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${VV}px, ${-VV}px)`
          }, {
            transform: `translate(${.7*-VV}px, ${.5*VV}px)`
          }, {
            transform: `translate(${.4*VV}px, ${.3*VV}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        JV("pop", FV), JV("sparkle", FV, 2);
        const {
          x: fV,
          y: KV,
          floorY: yV
        } = this.boxCentre();
        null === kV || void 0 === kV || kV.burst(fV, KV, GV.burstParticles, yV), this.at(iV(GV.revealAt), (() => {
          this.reveal()
        })), this.at(iV(GV.cardAt), (() => {
          this.setPhase("card")
        })), this.at(iV(GV.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: VV,
          tier: GV,
          fx: FV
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
          easing: EV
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
        }), JV("sting", GV), null === FV || void 0 === FV || FV.linger(this.boxCentre().x, VV.buttonsAt - VV.revealAt + 1500, VV.rain)
      }
      skip() {
        var VV;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (VV = this.options.fx) || void 0 === VV || VV.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const VV of this.animations) VV.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const VV of this.timers) clearTimeout(VV);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var rV = FV(5102);
    const ZV = {
      2: 500,
      3: 1200
    };
    const WV = {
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

    function vV(VV) {
      const GV = WV[VV];
      return {
        ...GV,
        burstAt: GV.chargeMs + GV.hitStopMs
      }
    }
    const SV = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function PV(VV, GV, FV) {
      const kV = document.createElement("canvas"),
        iV = Math.ceil(VV * GV);
      kV.width = iV, kV.height = iV;
      const lV = kV.getContext("2d");
      return lV && FV(lV, iV), {
        image: kV
      }
    }

    function HV(VV, GV) {
      return PV(16, GV, ((GV, FV) => {
        GV.fillStyle = VV, GV.fillRect(.3 * FV, 0, .4 * FV, FV)
      }))
    }

    function nV(VV, GV, FV) {
      return PV(14, FV, ((FV, kV) => {
        FV.fillStyle = GV, FV.fillRect(0, 0, kV, kV), FV.fillStyle = VV, FV.fillRect(0, 0, kV, .35 * kV)
      }))
    }

    function xV(VV, GV) {
      return PV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, GV, ((GV, FV) => {
        const kV = FV / 2;
        GV.fillStyle = VV, GV.beginPath();
        for (let VV = 0; VV < 10; VV++) {
          const FV = VV % 2 === 0 ? kV : .45 * kV,
            iV = -Math.PI / 2 + VV * Math.PI / 5;
          GV.lineTo(kV + Math.cos(iV) * FV, kV + Math.sin(iV) * FV)
        }
        GV.closePath(), GV.fill()
      }))
    }

    function sV(VV, GV) {
      return PV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, GV, ((GV, FV) => {
        const kV = GV.createRadialGradient(FV / 2, FV / 2, 0, FV / 2, FV / 2, FV / 2);
        kV.addColorStop(0, "rgba(255,255,255,1)"), kV.addColorStop(.25, VV), kV.addColorStop(1, "rgba(0,0,0,0)"), GV.fillStyle = kV, GV.fillRect(0, 0, FV, FV)
      }))
    }
    const NV = {
      classic: VV => [HV("#e63946", VV), HV("#ffffff", VV), HV("#ffd166", VV), HV("#2a9d8f", VV), xV("#ffd166", VV, 14)],
      blocks: VV => [nV("#6abe30", "#8a5a33", VV), nV("#8a5a33", "#6d4426", VV), nV("#9da3a6", "#7b8083", VV), nV("#7ff3f0", "#3fb7c0", VV)],
      sweater: VV => [sV("#ffffff", VV, 18), sV("#dff3ff", VV, 12), xV("#ffffff", VV, 12)],
      festive: VV => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((GV => function(VV, GV) {
        return PV(26, GV, ((GV, FV) => {
          GV.font = `${Math.round(.8*FV)}px sans-serif`, GV.textAlign = "center", GV.textBaseline = "middle", GV.fillText(VV, FV / 2, FV / 2 + .05 * FV)
        }))
      }(GV, VV)))
    };
    const zV = {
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

    function bV(VV) {
      let [GV, FV] = VV;
      return GV + Math.random() * (FV - GV)
    }

    function hV(VV) {
      return VV[Math.floor(Math.random() * VV.length)]
    }
    class QV {
      constructor(VV, GV) {
        var FV, kV, iV;
        this.canvas = VV, this.options = GV, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.PX = VV => {
          const GV = Math.min(VV - this.lastAt, 50);
          this.lastAt = VV, this.spawnLingering(GV), this.step(GV), this.draw();
          const FV = VV < this.embersUntil || VV < this.rainUntil;
          this.frame = this.particles.length > 0 || FV ? requestAnimationFrame(this.PX) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = VV.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, GV.phone ? 1.5 : 2), this.sprites = (FV = GV.wrap, kV = SV[GV.tier], iV = this.scale, {
          burst: NV[FV](iV),
          spark: sV(kV, iV),
          rain: [xV("#ffc83d", iV, 16), HV("#ffc83d", iV), HV("#fff1b8", iV)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: VV,
          clientHeight: GV
        } = this.canvas;
        this.canvas.width = Math.round(VV * this.scale), this.canvas.height = Math.round(GV * this.scale)
      }
      count(VV) {
        return Math.round(this.options.phone ? VV / 2 : VV)
      }
      add(VV) {
        this.particles.push({
          motion: "fall",
          hC: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: VV.x,
          fromY: VV.y,
          toX: VV.x,
          toY: VV.y,
          floorY: 1 / 0,
          additive: !1,
          ...VV,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(VV, GV, FV) {
        for (let kV = 0; kV < this.count(18 + 8 * this.options.tier); kV++) {
          const kV = Math.random() * Math.PI * 2,
            iV = bV([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: VV,
            y: GV,
            fromX: VV + Math.cos(kV) * iV,
            fromY: GV + Math.sin(kV) * iV,
            size: bV([.5, 1]),
            lifeMs: FV * bV([.55, 1]),
            additive: !0
          })
        }
      }
      burst(VV, GV, FV, kV) {
        const iV = zV[this.options.wrap];
        for (let lV = 0; lV < this.count(FV); lV++) {
          const FV = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            lV = bV(iV.speed);
          this.add({
            sprite: hV(this.sprites.burst),
            x: VV + 30 * (Math.random() - .5),
            y: GV,
            hC: Math.cos(FV) * lV,
            vy: Math.sin(FV) * lV,
            gravity: iV.gravity,
            drag: iV.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: iV.flutter ? bV([8, 16]) : 0,
            size: bV([.7, 1.15]),
            lifeMs: bV(iV.lifeMs),
            floorY: iV.bounce ? kV : 1 / 0
          })
        }
        for (let lV = 0; lV < this.count(16 + 8 * this.options.tier); lV++) {
          const FV = Math.random() * Math.PI * 2,
            kV = bV([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: VV,
            y: GV,
            hC: Math.cos(FV) * kV,
            vy: Math.sin(FV) * kV,
            gravity: 200,
            drag: .05,
            size: bV([.4, .9]),
            lifeMs: bV([350, 700]),
            additive: !0
          })
        }
      }
      linger(VV, GV, FV) {
        const kV = performance.now();
        this.embersX = VV, this.embersUntil = kV + GV, this.rainUntil = FV ? kV + Math.min(GV, 1800) : 0, this.wake()
      }
      spawnLingering(VV) {
        const {
          clientWidth: GV,
          clientHeight: FV
        } = this.canvas, kV = performance.now(), iV = (kV < this.embersUntil ? this.count(14) : 0) + (kV < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += iV * VV / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, kV < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: hV(this.sprites.rain),
          x: Math.random() * GV,
          y: -20,
          hC: 60 * (Math.random() - .5),
          vy: bV([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: bV([6, 12]),
          size: bV([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(GV, 420),
          y: FV * bV([.55, .8]),
          hC: 20 * (Math.random() - .5),
          vy: -bV([30, 70]),
          drag: .6,
          size: bV([.3, .6]),
          lifeMs: bV([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var VV;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (VV = this.context) || void 0 === VV || VV.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.PX), this.canvas.style.visibility = "visible")
      }
      step(VV) {
        const GV = VV / 1e3;
        let FV = 0;
        for (const kV of this.particles)
          if (kV.ageMs += VV, !(kV.ageMs >= kV.lifeMs)) {
            if ("converge" === kV.motion) {
              const VV = kV.ageMs / kV.lifeMs,
                GV = VV * VV * VV;
              kV.x = kV.fromX + (kV.toX - kV.fromX) * GV, kV.y = kV.fromY + (kV.toY - kV.fromY) * GV
            } else {
              const VV = Math.pow(1 - kV.drag, GV);
              kV.hC *= VV, kV.vy = kV.vy * VV + kV.gravity * GV, kV.x += kV.hC * GV, kV.y += kV.vy * GV, kV.y > kV.floorY && kV.vy > 0 && (kV.y = kV.floorY, kV.vy *= -.35, kV.hC *= .6, kV.floorY = 1 / 0)
            }
            kV.rotation += kV.spin * GV, kV.flutter += kV.flutterSpeed * GV, this.particles[FV++] = kV
          } this.particles.length = FV
      }
      draw() {
        const VV = this.context;
        if (VV) {
          VV.setTransform(1, 0, 0, 1, 0, 0), VV.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const GV of this.particles) {
            const FV = GV.ageMs / GV.lifeMs,
              kV = "converge" === GV.motion ? .35 + .65 * FV : Math.min(1, 4 * (1 - FV)),
              iV = GV.size,
              lV = Math.cos(GV.rotation) * iV,
              fV = Math.sin(GV.rotation) * iV,
              KV = 0 === GV.flutterSpeed ? 1 : Math.cos(GV.flutter);
            VV.globalAlpha = kV, VV.globalCompositeOperation = GV.additive ? "lighter" : "source-over", VV.setTransform(lV * KV, fV * KV, -fV, lV, GV.x * this.scale, GV.y * this.scale);
            const {
              image: yV
            } = GV.sprite;
            VV.drawImage(yV, -yV.width / 2, -yV.height / 2)
          }
          VV.globalAlpha = 1, VV.globalCompositeOperation = "source-over"
        }
      }
    }
    var VG = FV(4207),
      GG = FV(2091),
      FG = FV(2099),
      kG = FV(3309);
    var iG = FV(4576);
    const lG = 5e3;

    function fG(VV) {
      let {
        request: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)(), {
        userContext: iV
      } = (0, eV.e)(), {
        gift: wV,
        preview: tV
      } = GV, {
        isTouchScreen: qV
      } = (0, KV.l)(["isTouchScreen"]), AV = function(VV) {
        var GV;
        const FV = rV.i.find((GV => GV.id === VV));
        return null !== (GV = null === FV || void 0 === FV ? void 0 : FV.id) && void 0 !== GV ? GV : "classic"
      }(wV.wrap), TV = (mV = wV.gems) >= ZV[3] ? 3 : mV >= ZV[2] ? 2 : 1;
      var mV;
      const DV = `${AV}:t${TV}`,
        [CV] = (0, kV.useState)((() => function(VV, GV) {
          const [FV] = VV.cosmeticPacks;
          let kV = null;
          if ((0, VG.d)(VV) ? kV = "rank" : void 0 === FV && VV.premiumCurrency > 0 && (kV = "gems"), void 0 === FV) return {
            cosmetics: GV,
            badge: kV
          };
          const iV = (0, GG.c)(FV),
            lV = void 0 === iV ? void 0 : FG.b[iV];
          if (void 0 !== lV) return {
            cosmetics: lV.cosmetics,
            badge: kV
          };
          const fV = {
              ...GV
            },
            KV = new Set;
          for (const yV of (0, kG.k)(FV)) {
            const [VV, GV] = yV.split("|");
            KV.has(VV) || (KV.add(VV), fV[VV] = GV)
          }
          return {
            cosmetics: fV,
            badge: kV
          }
        }(wV.items, {
          ...iV.getPlayerCosmetics()
        }))),
        [JV, EV] = (0, kV.useState)("arrive"),
        [WV, PV] = (0, kV.useState)(0),
        [HV, nV] = (0, kV.useState)(!1),
        [xV, sV] = (0, kV.useState)(!1),
        [NV, zV] = (0, kV.useState)(!1),
        bV = (0, kV.useRef)(null),
        hV = (0, kV.useRef)(null),
        fG = {
          box: (0, kV.useRef)(null),
          body: (0, kV.useRef)(null),
          lid: (0, kV.useRef)(null),
          seam: (0, kV.useRef)(null),
          character: (0, kV.useRef)(null),
          ring: (0, kV.useRef)(null),
          beam: (0, kV.useRef)(null),
          flash: (0, kV.useRef)(null),
          shake: (0, kV.useRef)(null),
          canvas: (0, kV.useRef)(null)
        };
      (0, gV.e)("paused"), (0, kV.useEffect)((() => {
        const VV = setTimeout((() => {
          zV(!0)
        }), lG);
        return () => {
          clearTimeout(VV)
        }
      }), []), (0, kV.useEffect)((() => {
        const VV = (0, iG.e)(),
          FV = fG.canvas.current,
          kV = FV && !VV ? new QV(FV, {
            wrap: AV,
            tier: TV,
            phone: qV
          }) : null,
          iV = () => {
            null === kV || void 0 === kV || kV.resize()
          };
        window.addEventListener("resize", iV),
          function(VV) {
            for (const GV of ["wobble", "pop", "sparkle", "sting"]) BV.soundManager.preload(UV(GV, VV))
          }(TV), EV("arrive");
        const lV = new uV({
          box: fG.box.current,
          body: fG.body.current,
          lid: fG.lid.current,
          seam: fG.seam.current,
          character: fG.character.current,
          ring: fG.ring.current,
          beam: fG.beam.current,
          flash: fG.flash.current,
          shake: fG.shake.current
        }, {
          tier: TV,
          timeline: vV(TV),
          reducedMotion: VV,
          fx: kV,
          onPhase: EV,
          onOpened: () => {
            var VV;
            tV || ((0, yV.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: DV
            }), null === (VV = GV.onOpened) || void 0 === VV || VV.call(GV))
          }
        });
        return hV.current = lV, lV.arrive(), () => {
          window.removeEventListener("resize", iV), lV.dispose(), kV && (! function(VV) {
            if (VV.frameMs.length < 10) return;
            const GV = [...VV.frameMs].sort(((VV, GV) => VV - GV)),
              FV = {
                frames: GV.length,
                medianFps: Math.round(1e3 / Math.max(GV[Math.floor(GV.length / 2)], 1)),
                p95FrameMs: Math.round(GV[Math.floor(.95 * GV.length)])
              };
            window.giftOpeningFrames = FV, console.info("[gift-opening] frames", FV)
          }(kV), kV.stop())
        }
      }), [WV]);
      const KG = () => {
          (0, OV.e)(GV)
        },
        yG = () => {
          var VV;
          tV || (0, yV.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${DV}:${JV}`
          }), null === (VV = hV.current) || void 0 === VV || VV.skip()
        },
        IG = HV || NV,
        dG = "arrive" === JV || "wait" === JV || "charge" === JV,
        XG = "charge" === JV || "reveal" === JV || "card" === JV || "wait" === JV && IG,
        MG = {
          "--gift-tier": SV[TV]
        };
      return (0, YV.jsx)(dV.d, {
        className: "GiftOpeningScreen",
        close: "done" === JV ? KG : XG ? yG : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, YV.jsxs)("div", {
          className: lV()("GiftOpening", `GiftOpeningTier${TV}`, `GiftOpeningPhase_${JV}`),
          style: MG,
          ref: fG.shake,
          children: [(0, YV.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, YV.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, YV.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, YV.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: fG.beam
            }), (0, YV.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: fG.character,
              children: [(0, YV.jsx)(jV.b, {
                ref: bV,
                framing: "store",
                owner: "other",
                turntableFromYaw: dG ? null : IV.e.store.yaw,
                onReady: () => {
                  var VV, GV;
                  null === (VV = bV.current) || void 0 === VV || VV.resetCamera(), null === (GV = bV.current) || void 0 === GV || GV.setAllCosmetics(CV.cosmetics)
                },
                onDrawn: () => {
                  nV(!0)
                },
                onSetupFailed: () => {
                  sV(!0)
                }
              }), !dG && xV && (0, YV.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, YV.jsx)(RV.d, {
                  cosmetics: CV.cosmetics
                })
              }), CV.badge && (0, YV.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === CV.badge ? (0, YV.jsx)(LV.l, {}) : (0, YV.jsx)(MV.e, {
                  name: "bolt"
                })
              })]
            }), (0, YV.jsx)(oV, {
              wrap: AV,
              className: lV()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === JV
              }),
              rootRef: fG.box,
              bodyRef: fG.body,
              lidRef: fG.lid,
              seamRef: fG.seam
            }), (0, YV.jsx)("div", {
              className: "GiftOpeningRing",
              ref: fG.ring
            })]
          }), (0, YV.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: fG.canvas
          }), (0, YV.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: fG.flash
          }), dG && (0, YV.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, YV.jsx)("div", {
              className: "SmallTextBold",
              children: FV("giftOpening:sentYou", {
                name: wV.senderName
              })
            }), (0, YV.jsx)(pV, {
              gift: wV
            })]
          }), "wait" === JV && IG && (0, YV.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: FV("giftOpening:tapToOpen")
          }), (0, YV.jsx)(cV, {
            gift: wV,
            shown: "card" === JV || "done" === JV
          }), "done" !== JV && (0, YV.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": FV("giftOpening:tapToOpen"),
            onClick: () => {
              var VV;
              ("wait" !== JV || IG) && (null === (VV = hV.current) || void 0 === VV || VV.tap())
            }
          }), XG && (0, YV.jsxs)(XV.e, {
            className: "GiftOpeningSkip",
            onClick: yG,
            children: [FV("giftOpening:skip"), " ", (0, YV.jsx)(MV.e, {
              name: "arrow-right"
            })]
          }), "done" === JV && (0, YV.jsx)(aV, {
            gift: wV,
            preview: tV,
            analyticsValue: DV,
            onReplay: () => {
              PV(WV + 1)
            },
            onClose: KG
          })]
        })
      })
    }
  },
  38965: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      soundManager: () => gV,
      soundVolumes: () => RV
    });
    var kV = FV(13507),
      iV = FV(7941),
      lV = FV(13505),
      fV = FV(38968),
      KV = FV(39006),
      yV = FV(27),
      IV = FV(21),
      dV = FV(38974),
      XV = FV(38976),
      MV = FV(38978),
      LV = FV(38986),
      jV = FV(39001);
    const RV = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class eV {
      constructor(VV, GV) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
          src: [...(0, kV.v)(VV).src],
          pool: 15
        }), "sound")
      }
      play() {
        const VV = this._howl.play(lV.d);
        (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
        const GV = {
          stop: () => {
            var FV;
            return null === (FV = this.liveHowl()) || void 0 === FV || FV.stop(VV), GV
          },
          fade: (FV, kV, iV) => {
            var lV;
            return null === (lV = this.liveHowl()) || void 0 === lV || lV.fade(FV, kV, iV, VV), GV
          },
          rate: FV => {
            var kV;
            return null === (kV = this.liveHowl()) || void 0 === kV || kV.rate(FV, VV), GV
          },
          setRelativeVolume: FV => {
            if (FV > 1) throw new Error("Volume should be <= 1");
            const kV = IV.e.get("soundOnFromAd") ? FV : 0,
              iV = this.liveHowl();
            return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
          }
        };
        return GV
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, lV.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(VV) {
        this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
      }
    }
    const gV = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
          for (const GV of Object.values(this.stereoSounds)) GV.setGlobalVolume(VV)
        }))
      }
      play(VV, GV) {
        const FV = this.loadSound(this.stereoSounds, VV).play();
        return FV.setRelativeVolume(GV), FV
      }
      preload(VV) {
        const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
        if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
        for (const FV of GV) this.loadSound(this.stereoSounds, FV)
      }
      preloadAtIdle(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
        const FV = VV.filter((VV => !this.idlePreloads.has(VV)));
        for (const iV of FV) this.idlePreloads.add(iV);
        const kV = this.idlePreloadGeneration;
        (0, XV.b)(FV, {
          ...GV,
          uG: () => kV !== this.idlePreloadGeneration,
          fetchFile: VV => {
            this.idlePreloads.delete(VV);
            try {
              return this.preload(VV), Promise.resolve()
            } catch (GV) {
              return Promise.reject(GV)
            }
          }
        })
      }
      loadSound(VV, GV) {
        const FV = VV[GV];
        if (FV) return FV;
        const iV = this.makeSound(VV, GV);
        for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
          var lV;
          VV[fV] || this.makeSound(VV, fV)
        }
        return iV
      }
      makeSound(VV, GV) {
        (0, LV.e)(GV);
        const FV = new eV(GV, IV.e.get("soundVolume"));
        return VV[GV] = FV, FV
      }
      freeSoundsAfterGame() {
        (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);