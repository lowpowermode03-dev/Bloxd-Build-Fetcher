export const id = 276;
export const ids = [275, 276];
export const modules = {
  42131: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      GiftOpening: () => ZL
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(15),
      uF = yF(1965),
      HF = yF(4483),
      NF = yF(6983),
      rF = yF(1936),
      AF = yF(1824),
      CF = yF(4183),
      JF = yF(4469),
      GF = yF(4166),
      eF = yF(1374),
      bF = yF(6086),
      vF = yF(1343);
    const QF = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function MF(FF) {
      let {
        wrap: LF,
        className: yF,
        rootRef: EF,
        bodyRef: VF,
        lidRef: ZF,
        seamRef: pF
      } = FF;
      const uF = QF[LF];
      return (0, vF.jsxs)("div", {
        className: UF()("GiftBox", `GiftBoxWrap_${LF}`, yF),
        ref: EF,
        children: [(0, vF.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, vF.jsxs)("div", {
          className: "GiftBoxBody",
          ref: VF,
          children: [(0, vF.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, vF.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [uF && (0, vF.jsx)("span", {
                className: "GiftBoxPrint",
                children: uF
              }), "blocks" === LF && (0, vF.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, vF.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, vF.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, vF.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, vF.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, vF.jsxs)("div", {
              className: "GiftBoxLid",
              ref: ZF,
              children: [(0, vF.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, vF.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, vF.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, vF.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, vF.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, vF.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, vF.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, vF.jsx)("div", {
            className: "GiftBoxSeam",
            ref: pF
          })]
        })]
      })
    }
    var wF = yF(6727),
      aF = yF(5038),
      RF = yF(3960);

    function qF(FF, LF) {
      const [yF] = LF.cosmeticPacks;
      return void 0 !== yF ? (0, RF.i)(yF) : LF.superDays > 0 ? FF("paymentHistory:superRankDays", {
        count: LF.superDays
      }) : LF.hyperDays > 0 ? FF("paymentHistory:hyperRankDays", {
        count: LF.hyperDays
      }) : void 0 !== LF.seasonPassLevel ? FF("paymentHistory:seasonPassLevel", {
        level: LF.seasonPassLevel
      }) : FF("paymentHistory:premiumCurrency", {
        count: LF.premiumCurrency
      })
    }

    function gF(FF) {
      var LF, yF;
      const {
        t: EF
      } = (0, ZF.H)(), VF = (0, aF.h)(null !== (LF = FF.message) && void 0 !== LF ? LF : "");
      return null === VF ? null : EF(VF.key, {
        name: FF.recipientName,
        tier: null !== (yF = FF.tierLabel) && void 0 !== yF ? yF : ""
      })
    }

    function fF(FF) {
      let {
        gift: LF,
        shown: yF
      } = FF;
      const {
        t: EF
      } = (0, ZF.H)(), VF = gF(LF);
      return (0, vF.jsxs)("div", {
        className: UF()("GiftOpeningCard", {
          GiftOpeningCardShown: yF
        }),
        children: [(0, vF.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: qF(EF, LF.items)
        }), null !== VF && (0, vF.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: VF
        }), (0, vF.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: LF.senderName
        })]
      })
    }

    function tF(FF) {
      let {
        gift: LF
      } = FF;
      const yF = gF(LF);
      return null === yF ? null : (0, vF.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${yF}"`
      })
    }

    function XF(FF) {
      let {
        gift: LF,
        preview: yF,
        analyticsValue: EF,
        onReplay: VF,
        onClose: UF
      } = FF;
      const {
        t: HF
      } = (0, ZF.H)(), {
        gameState: NF
      } = (0, pF.k)(["gameState"]), CF = !yF && LF.items.cosmeticPacks.length > 0 && !(0, pF.e)(NF);
      return (0, vF.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [yF && (0, vF.jsxs)(rF.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: VF,
          children: [(0, vF.jsx)(AF.b, {
            name: "rotate-right"
          }), " ", HF("giftOpening:replay")]
        }), CF && (0, vF.jsx)(rF.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, uF.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: EF
            }), (0, RF.n)(), UF()
          },
          children: HF("general:customize")
        }), (0, vF.jsx)(rF.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !CF,
          touchPressOn: "pointerup",
          onClick: UF,
          children: HF(yF ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var kF = yF(38972);
    const PF = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      nF = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      IF = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function DF(FF, LF) {
      return "sting" === FF ? PF[LF] : nF[FF]
    }

    function WF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        kF.soundManager.play(DF(FF, LF), IF[FF]).rate(Math.pow(2, 2 * yF / 12))
      } catch (EF) {
        console.warn("[gift-opening] a sound failed to play", EF)
      }
    }
    const KF = "cubic-bezier(0.22, 1, 0.36, 1)";
    class cF {
      constructor(FF, LF) {
        this.parts = FF, this.options = LF, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(FF) {
        this.phase = FF, this.options.onPhase(FF)
      }
      at(FF, LF) {
        this.timers.push(setTimeout(LF, FF))
      }
      animate(FF, LF, yF) {
        this.animations.push(FF.animate(LF, {
          fill: "forwards",
          ...yF
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: FF,
          reducedMotion: LF
        } = this.options, yF = LF ? [{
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
        this.animate(this.parts.body, yF, {
          duration: LF ? 200 : FF.arriveMs,
          fill: "none"
        }), this.at(LF ? 200 : FF.arriveMs, (() => {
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
        }), WF("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: FF,
          tier: LF,
          fx: yF
        } = this.options;
        this.setPhase("charge");
        const EF = FF.wobbles,
          VF = FF.burstAt,
          UF = (FF.chargeMs - 80) / EF.length,
          ZF = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / VF
          }];
        EF.forEach(((FF, yF) => {
          const EF = 80 + yF * UF;
          ZF.push({
            transform: `rotate(${FF}deg) translateX(${.3*FF}px)`,
            offset: (EF + .3 * UF) / VF
          }), ZF.push({
            transform: `rotate(${-FF}deg) translateX(${.3*-FF}px)`,
            offset: (EF + .75 * UF) / VF
          }), this.at(EF, (() => {
            WF("wobble", LF, yF)
          }))
        })), ZF.push({
          transform: "rotate(0deg)",
          offset: FF.chargeMs / VF
        }), ZF.push({
          transform: "scale(1.12, 0.84)",
          offset: (FF.chargeMs + 40) / VF
        }), ZF.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, ZF, {
          duration: VF
        });
        const pF = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        EF.forEach(((FF, LF) => {
          const yF = (LF + 1) / (EF.length + .5);
          pF.push({
            opacity: yF,
            transform: `translate(-50%, -50%) scale(${.7+.5*yF})`,
            offset: (80 + (LF + 1) * UF) / VF
          })
        })), pF.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, pF, {
          duration: VF,
          easing: "linear"
        });
        const uF = this.parts.box.querySelector(".GiftBoxCracks");
        uF && this.animate(uF, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: VF,
          easing: "steps(3, end)"
        });
        const {
          x: HF,
          y: NF
        } = this.boxCentre();
        null === yF || void 0 === yF || yF.charge(HF, NF, FF.chargeMs), this.at(VF, (() => {
          this.burst(VF)
        }))
      }
      boxCentre() {
        const FF = this.parts.box.getBoundingClientRect();
        return {
          x: FF.left + FF.width / 2,
          y: FF.top + .45 * FF.height,
          floorY: FF.bottom
        }
      }
      burst(FF) {
        const {
          timeline: LF,
          tier: yF,
          fx: EF
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const VF = LF => Math.max(0, LF - FF),
          UF = {
            duration: 620,
            easing: KF
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], UF);
        for (const HF of this.parts.lid.querySelectorAll(":scope > *")) this.animate(HF, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], UF);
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
            easing: KF
          }), LF.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: LF.flashAlpha,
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
            easing: KF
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
            easing: KF
          }), LF.kickPx > 0) {
          const FF = LF.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${FF}px, ${-FF}px)`
          }, {
            transform: `translate(${.7*-FF}px, ${.5*FF}px)`
          }, {
            transform: `translate(${.4*FF}px, ${.3*FF}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        WF("pop", yF), WF("sparkle", yF, 2);
        const {
          x: ZF,
          y: pF,
          floorY: uF
        } = this.boxCentre();
        null === EF || void 0 === EF || EF.burst(ZF, pF, LF.burstParticles, uF), this.at(VF(LF.revealAt), (() => {
          this.reveal()
        })), this.at(VF(LF.cardAt), (() => {
          this.setPhase("card")
        })), this.at(VF(LF.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: FF,
          tier: LF,
          fx: yF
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
          easing: KF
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
        }), WF("sting", LF), null === yF || void 0 === yF || yF.linger(this.boxCentre().x, FF.buttonsAt - FF.revealAt + 1500, FF.rain)
      }
      skip() {
        var FF;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (FF = this.options.fx) || void 0 === FF || FF.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const FF of this.animations) FF.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const FF of this.timers) clearTimeout(FF);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var mF = yF(5046);
    const hF = {
      2: 500,
      3: 1200
    };
    const zF = {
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

    function BF(FF) {
      const LF = zF[FF];
      return {
        ...LF,
        burstAt: LF.chargeMs + LF.hitStopMs
      }
    }
    const oF = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function sF(FF, LF, yF) {
      const EF = document.createElement("canvas"),
        VF = Math.ceil(FF * LF);
      EF.width = VF, EF.height = VF;
      const UF = EF.getContext("2d");
      return UF && yF(UF, VF), {
        image: EF
      }
    }

    function SF(FF, LF) {
      return sF(16, LF, ((LF, yF) => {
        LF.fillStyle = FF, LF.fillRect(.3 * yF, 0, .4 * yF, yF)
      }))
    }

    function lF(FF, LF, yF) {
      return sF(14, yF, ((yF, EF) => {
        yF.fillStyle = LF, yF.fillRect(0, 0, EF, EF), yF.fillStyle = FF, yF.fillRect(0, 0, EF, .35 * EF)
      }))
    }

    function OF(FF, LF) {
      return sF(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, LF, ((LF, yF) => {
        const EF = yF / 2;
        LF.fillStyle = FF, LF.beginPath();
        for (let FF = 0; FF < 10; FF++) {
          const yF = FF % 2 === 0 ? EF : .45 * EF,
            VF = -Math.PI / 2 + FF * Math.PI / 5;
          LF.lineTo(EF + Math.cos(VF) * yF, EF + Math.sin(VF) * yF)
        }
        LF.closePath(), LF.fill()
      }))
    }

    function jF(FF, LF) {
      return sF(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, LF, ((LF, yF) => {
        const EF = LF.createRadialGradient(yF / 2, yF / 2, 0, yF / 2, yF / 2, yF / 2);
        EF.addColorStop(0, "rgba(255,255,255,1)"), EF.addColorStop(.25, FF), EF.addColorStop(1, "rgba(0,0,0,0)"), LF.fillStyle = EF, LF.fillRect(0, 0, yF, yF)
      }))
    }
    const YF = {
      classic: FF => [SF("#e63946", FF), SF("#ffffff", FF), SF("#ffd166", FF), SF("#2a9d8f", FF), OF("#ffd166", FF, 14)],
      blocks: FF => [lF("#6abe30", "#8a5a33", FF), lF("#8a5a33", "#6d4426", FF), lF("#9da3a6", "#7b8083", FF), lF("#7ff3f0", "#3fb7c0", FF)],
      sweater: FF => [jF("#ffffff", FF, 18), jF("#dff3ff", FF, 12), OF("#ffffff", FF, 12)],
      festive: FF => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((LF => function(FF, LF) {
        return sF(26, LF, ((LF, yF) => {
          LF.font = `${Math.round(.8*yF)}px sans-serif`, LF.textAlign = "center", LF.textBaseline = "middle", LF.fillText(FF, yF / 2, yF / 2 + .05 * yF)
        }))
      }(LF, FF)))
    };
    const xF = {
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

    function TF(FF) {
      let [LF, yF] = FF;
      return LF + Math.random() * (yF - LF)
    }

    function iF(FF) {
      return FF[Math.floor(Math.random() * FF.length)]
    }
    class dF {
      constructor(FF, LF) {
        var yF, EF, VF;
        this.canvas = FF, this.options = LF, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Kr = FF => {
          const LF = Math.min(FF - this.lastAt, 50);
          this.lastAt = FF, this.spawnLingering(LF), this.step(LF), this.draw();
          const yF = FF < this.embersUntil || FF < this.rainUntil;
          this.frame = this.particles.length > 0 || yF ? requestAnimationFrame(this.Kr) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = FF.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, LF.phone ? 1.5 : 2), this.sprites = (yF = LF.wrap, EF = oF[LF.tier], VF = this.scale, {
          burst: YF[yF](VF),
          spark: jF(EF, VF),
          rain: [OF("#ffc83d", VF, 16), SF("#ffc83d", VF), SF("#fff1b8", VF)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: FF,
          clientHeight: LF
        } = this.canvas;
        this.canvas.width = Math.round(FF * this.scale), this.canvas.height = Math.round(LF * this.scale)
      }
      count(FF) {
        return Math.round(this.options.phone ? FF / 2 : FF)
      }
      add(FF) {
        this.particles.push({
          motion: "fall",
          UW: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: FF.x,
          fromY: FF.y,
          toX: FF.x,
          toY: FF.y,
          floorY: 1 / 0,
          additive: !1,
          ...FF,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(FF, LF, yF) {
        for (let EF = 0; EF < this.count(18 + 8 * this.options.tier); EF++) {
          const EF = Math.random() * Math.PI * 2,
            VF = TF([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: FF,
            y: LF,
            fromX: FF + Math.cos(EF) * VF,
            fromY: LF + Math.sin(EF) * VF,
            size: TF([.5, 1]),
            lifeMs: yF * TF([.55, 1]),
            additive: !0
          })
        }
      }
      burst(FF, LF, yF, EF) {
        const VF = xF[this.options.wrap];
        for (let UF = 0; UF < this.count(yF); UF++) {
          const yF = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            UF = TF(VF.speed);
          this.add({
            sprite: iF(this.sprites.burst),
            x: FF + 30 * (Math.random() - .5),
            y: LF,
            UW: Math.cos(yF) * UF,
            vy: Math.sin(yF) * UF,
            gravity: VF.gravity,
            drag: VF.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: VF.flutter ? TF([8, 16]) : 0,
            size: TF([.7, 1.15]),
            lifeMs: TF(VF.lifeMs),
            floorY: VF.bounce ? EF : 1 / 0
          })
        }
        for (let UF = 0; UF < this.count(16 + 8 * this.options.tier); UF++) {
          const yF = Math.random() * Math.PI * 2,
            EF = TF([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: FF,
            y: LF,
            UW: Math.cos(yF) * EF,
            vy: Math.sin(yF) * EF,
            gravity: 200,
            drag: .05,
            size: TF([.4, .9]),
            lifeMs: TF([350, 700]),
            additive: !0
          })
        }
      }
      linger(FF, LF, yF) {
        const EF = performance.now();
        this.embersX = FF, this.embersUntil = EF + LF, this.rainUntil = yF ? EF + Math.min(LF, 1800) : 0, this.wake()
      }
      spawnLingering(FF) {
        const {
          clientWidth: LF,
          clientHeight: yF
        } = this.canvas, EF = performance.now(), VF = (EF < this.embersUntil ? this.count(14) : 0) + (EF < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += VF * FF / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, EF < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: iF(this.sprites.rain),
          x: Math.random() * LF,
          y: -20,
          UW: 60 * (Math.random() - .5),
          vy: TF([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: TF([6, 12]),
          size: TF([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(LF, 420),
          y: yF * TF([.55, .8]),
          UW: 20 * (Math.random() - .5),
          vy: -TF([30, 70]),
          drag: .6,
          size: TF([.3, .6]),
          lifeMs: TF([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var FF;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (FF = this.context) || void 0 === FF || FF.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Kr), this.canvas.style.visibility = "visible")
      }
      step(FF) {
        const LF = FF / 1e3;
        let yF = 0;
        for (const EF of this.particles)
          if (EF.ageMs += FF, !(EF.ageMs >= EF.lifeMs)) {
            if ("converge" === EF.motion) {
              const FF = EF.ageMs / EF.lifeMs,
                LF = FF * FF * FF;
              EF.x = EF.fromX + (EF.toX - EF.fromX) * LF, EF.y = EF.fromY + (EF.toY - EF.fromY) * LF
            } else {
              const FF = Math.pow(1 - EF.drag, LF);
              EF.UW *= FF, EF.vy = EF.vy * FF + EF.gravity * LF, EF.x += EF.UW * LF, EF.y += EF.vy * LF, EF.y > EF.floorY && EF.vy > 0 && (EF.y = EF.floorY, EF.vy *= -.35, EF.UW *= .6, EF.floorY = 1 / 0)
            }
            EF.rotation += EF.spin * LF, EF.flutter += EF.flutterSpeed * LF, this.particles[yF++] = EF
          } this.particles.length = yF
      }
      draw() {
        const FF = this.context;
        if (FF) {
          FF.setTransform(1, 0, 0, 1, 0, 0), FF.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const LF of this.particles) {
            const yF = LF.ageMs / LF.lifeMs,
              EF = "converge" === LF.motion ? .35 + .65 * yF : Math.min(1, 4 * (1 - yF)),
              VF = LF.size,
              UF = Math.cos(LF.rotation) * VF,
              ZF = Math.sin(LF.rotation) * VF,
              pF = 0 === LF.flutterSpeed ? 1 : Math.cos(LF.flutter);
            FF.globalAlpha = EF, FF.globalCompositeOperation = LF.additive ? "lighter" : "source-over", FF.setTransform(UF * pF, ZF * pF, -ZF, UF, LF.x * this.scale, LF.y * this.scale);
            const {
              image: uF
            } = LF.sprite;
            FF.drawImage(uF, -uF.width / 2, -uF.height / 2)
          }
          FF.globalAlpha = 1, FF.globalCompositeOperation = "source-over"
        }
      }
    }
    var FL = yF(4115),
      LL = yF(2055),
      yL = yF(2063),
      EL = yF(3298);
    var VL = yF(4492);
    const UL = 5e3;

    function ZL(FF) {
      let {
        request: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)(), {
        userContext: VF
      } = (0, eF.e)(), {
        gift: QF,
        preview: aF
      } = LF, {
        isTouchScreen: RF
      } = (0, pF.k)(["isTouchScreen"]), qF = function(FF) {
        var LF;
        const yF = mF.f.find((LF => LF.id === FF));
        return null !== (LF = null === yF || void 0 === yF ? void 0 : yF.id) && void 0 !== LF ? LF : "classic"
      }(QF.wrap), gF = (PF = QF.gems) >= hF[3] ? 3 : PF >= hF[2] ? 2 : 1;
      var PF;
      const nF = `${qF}:t${gF}`,
        [IF] = (0, EF.useState)((() => function(FF, LF) {
          const [yF] = FF.cosmeticPacks;
          let EF = null;
          if ((0, FL.f)(FF) ? EF = "rank" : void 0 === yF && FF.premiumCurrency > 0 && (EF = "gems"), void 0 === yF) return {
            cosmetics: LF,
            badge: EF
          };
          const VF = (0, LL.d)(yF),
            UF = void 0 === VF ? void 0 : yL.b[VF];
          if (void 0 !== UF) return {
            cosmetics: UF.cosmetics,
            badge: EF
          };
          const ZF = {
              ...LF
            },
            pF = new Set;
          for (const uF of (0, EL.m)(yF)) {
            const [FF, LF] = uF.split("|");
            pF.has(FF) || (pF.add(FF), ZF[FF] = LF)
          }
          return {
            cosmetics: ZF,
            badge: EF
          }
        }(QF.items, {
          ...VF.getPlayerCosmetics()
        }))),
        [WF, KF] = (0, EF.useState)("arrive"),
        [zF, sF] = (0, EF.useState)(0),
        [SF, lF] = (0, EF.useState)(!1),
        [OF, jF] = (0, EF.useState)(!1),
        [YF, xF] = (0, EF.useState)(!1),
        TF = (0, EF.useRef)(null),
        iF = (0, EF.useRef)(null),
        ZL = {
          box: (0, EF.useRef)(null),
          body: (0, EF.useRef)(null),
          lid: (0, EF.useRef)(null),
          seam: (0, EF.useRef)(null),
          character: (0, EF.useRef)(null),
          ring: (0, EF.useRef)(null),
          beam: (0, EF.useRef)(null),
          flash: (0, EF.useRef)(null),
          shake: (0, EF.useRef)(null),
          canvas: (0, EF.useRef)(null)
        };
      (0, bF.d)("paused"), (0, EF.useEffect)((() => {
        const FF = setTimeout((() => {
          xF(!0)
        }), UL);
        return () => {
          clearTimeout(FF)
        }
      }), []), (0, EF.useEffect)((() => {
        const FF = (0, VL.b)(),
          yF = ZL.canvas.current,
          EF = yF && !FF ? new dF(yF, {
            wrap: qF,
            tier: gF,
            phone: RF
          }) : null,
          VF = () => {
            null === EF || void 0 === EF || EF.resize()
          };
        window.addEventListener("resize", VF),
          function(FF) {
            for (const LF of ["wobble", "pop", "sparkle", "sting"]) kF.soundManager.preload(DF(LF, FF))
          }(gF), KF("arrive");
        const UF = new cF({
          box: ZL.box.current,
          body: ZL.body.current,
          lid: ZL.lid.current,
          seam: ZL.seam.current,
          character: ZL.character.current,
          ring: ZL.ring.current,
          beam: ZL.beam.current,
          flash: ZL.flash.current,
          shake: ZL.shake.current
        }, {
          tier: gF,
          timeline: BF(gF),
          reducedMotion: FF,
          fx: EF,
          onPhase: KF,
          onOpened: () => {
            var FF;
            aF || ((0, uF.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: nF
            }), null === (FF = LF.onOpened) || void 0 === FF || FF.call(LF))
          }
        });
        return iF.current = UF, UF.arrive(), () => {
          window.removeEventListener("resize", VF), UF.dispose(), EF && (! function(FF) {
            if (FF.frameMs.length < 10) return;
            const LF = [...FF.frameMs].sort(((FF, LF) => FF - LF)),
              yF = {
                frames: LF.length,
                medianFps: Math.round(1e3 / Math.max(LF[Math.floor(LF.length / 2)], 1)),
                p95FrameMs: Math.round(LF[Math.floor(.95 * LF.length)])
              };
            window.giftOpeningFrames = yF, console.info("[gift-opening] frames", yF)
          }(EF), EF.stop())
        }
      }), [zF]);
      const pL = () => {
          (0, wF.b)(LF)
        },
        uL = () => {
          var FF;
          aF || (0, uF.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${nF}:${WF}`
          }), null === (FF = iF.current) || void 0 === FF || FF.skip()
        },
        HL = SF || YF,
        NL = "arrive" === WF || "wait" === WF || "charge" === WF,
        rL = "charge" === WF || "reveal" === WF || "card" === WF || "wait" === WF && HL,
        AL = {
          "--gift-tier": oF[gF]
        };
      return (0, vF.jsx)(NF.c, {
        className: "GiftOpeningScreen",
        close: "done" === WF ? pL : rL ? uL : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, vF.jsxs)("div", {
          className: UF()("GiftOpening", `GiftOpeningTier${gF}`, `GiftOpeningPhase_${WF}`),
          style: AL,
          ref: ZL.shake,
          children: [(0, vF.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, vF.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, vF.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, vF.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: ZL.beam
            }), (0, vF.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: ZL.character,
              children: [(0, vF.jsx)(JF.b, {
                ref: TF,
                framing: "store",
                owner: "other",
                turntableFromYaw: NL ? null : HF.c.store.yaw,
                onReady: () => {
                  var FF, LF;
                  null === (FF = TF.current) || void 0 === FF || FF.resetCamera(), null === (LF = TF.current) || void 0 === LF || LF.setAllCosmetics(IF.cosmetics)
                },
                onDrawn: () => {
                  lF(!0)
                },
                onSetupFailed: () => {
                  jF(!0)
                }
              }), !NL && OF && (0, vF.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, vF.jsx)(GF.b, {
                  cosmetics: IF.cosmetics
                })
              }), IF.badge && (0, vF.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === IF.badge ? (0, vF.jsx)(CF.n, {}) : (0, vF.jsx)(AF.b, {
                  name: "bolt"
                })
              })]
            }), (0, vF.jsx)(MF, {
              wrap: qF,
              className: UF()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === WF
              }),
              rootRef: ZL.box,
              bodyRef: ZL.body,
              lidRef: ZL.lid,
              seamRef: ZL.seam
            }), (0, vF.jsx)("div", {
              className: "GiftOpeningRing",
              ref: ZL.ring
            })]
          }), (0, vF.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: ZL.canvas
          }), (0, vF.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: ZL.flash
          }), NL && (0, vF.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, vF.jsx)("div", {
              className: "SmallTextBold",
              children: yF("giftOpening:sentYou", {
                name: QF.senderName
              })
            }), (0, vF.jsx)(tF, {
              gift: QF
            })]
          }), "wait" === WF && HL && (0, vF.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: yF("giftOpening:tapToOpen")
          }), (0, vF.jsx)(fF, {
            gift: QF,
            shown: "card" === WF || "done" === WF
          }), "done" !== WF && (0, vF.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": yF("giftOpening:tapToOpen"),
            onClick: () => {
              var FF;
              ("wait" !== WF || HL) && (null === (FF = iF.current) || void 0 === FF || FF.tap())
            }
          }), rL && (0, vF.jsxs)(rF.e, {
            className: "GiftOpeningSkip",
            onClick: uL,
            children: [yF("giftOpening:skip"), " ", (0, vF.jsx)(AF.b, {
              name: "arrow-right"
            })]
          }), "done" === WF && (0, vF.jsx)(XF, {
            gift: QF,
            preview: aF,
            analyticsValue: nF,
            onReplay: () => {
              sF(zF + 1)
            },
            onClose: pL
          })]
        })
      })
    }
  },
  38972: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      soundManager: () => bF,
      soundVolumes: () => GF
    });
    var EF = yF(13462),
      VF = yF(7838),
      UF = yF(13456),
      ZF = yF(38974),
      pF = yF(39019),
      uF = yF(22),
      HF = yF(15),
      NF = yF(38979),
      rF = yF(38987),
      AF = yF(38995),
      CF = yF(39002),
      JF = yF(39011);
    const GF = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class eF {
      constructor(FF, LF) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new pF.e, this._volumeMultiplier.setMultiplierType("globalVolume", LF), this._howl = (0, ZF.countDecodesAs)(new VF.Howl({
          src: [...(0, EF.q)(FF).src],
          pool: 15
        }), "sound")
      }
      play() {
        const FF = this._howl.play(UF.c);
        (0, UF.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), FF);
        const LF = {
          stop: () => {
            var yF;
            return null === (yF = this.liveHowl()) || void 0 === yF || yF.stop(FF), LF
          },
          fade: (yF, EF, VF) => {
            var UF;
            return null === (UF = this.liveHowl()) || void 0 === UF || UF.fade(yF, EF, VF, FF), LF
          },
          rate: yF => {
            var EF;
            return null === (EF = this.liveHowl()) || void 0 === EF || EF.rate(yF, FF), LF
          },
          setRelativeVolume: yF => {
            if (yF > 1) throw new Error("Volume should be <= 1");
            const EF = HF.b.get("soundOnFromAd") ? yF : 0,
              VF = this.liveHowl();
            return VF && (0, UF.d)(VF, Math.min(1, EF * this._volumeMultiplier.getTotalMultipliedVal()), FF), LF
          }
        };
        return LF
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, UF.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(FF) {
        this._volumeMultiplier.setMultiplierType("globalVolume", FF), this._howl.volume(FF)
      }
    }
    const bF = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, uF.j.subscribe("appManagerUpdated|soundVolume", (FF => {
          for (const LF of Object.values(this.stereoSounds)) LF.setGlobalVolume(FF)
        }))
      }
      play(FF, LF) {
        const yF = this.loadSound(this.stereoSounds, FF).play();
        return yF.setRelativeVolume(LF), yF
      }
      preload(FF) {
        const LF = (0, EF.j)(FF) ? [FF] : (0, EF.u)(FF);
        if (0 === LF.length) throw new Error(`Invalid sound name ${FF} (no sound has it or starts with it)`);
        for (const yF of LF) this.loadSound(this.stereoSounds, yF)
      }
      preloadAtIdle(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF.g;
        const yF = FF.filter((FF => !this.idlePreloads.has(FF)));
        for (const VF of yF) this.idlePreloads.add(VF);
        const EF = this.idlePreloadGeneration;
        (0, rF.d)(yF, {
          ...LF,
          hL: () => EF !== this.idlePreloadGeneration,
          fetchFile: FF => {
            this.idlePreloads.delete(FF);
            try {
              return this.preload(FF), Promise.resolve()
            } catch (LF) {
              return Promise.reject(LF)
            }
          }
        })
      }
      loadSound(FF, LF) {
        const yF = FF[LF];
        if (yF) return yF;
        const VF = this.makeSound(FF, LF);
        for (const ZF of null !== (UF = (0, EF.m)(LF)) && void 0 !== UF ? UF : []) {
          var UF;
          FF[ZF] || this.makeSound(FF, ZF)
        }
        return VF
      }
      makeSound(FF, LF) {
        (0, CF.e)(LF);
        const yF = new eF(LF, HF.b.get("soundVolume"));
        return FF[LF] = yF, yF
      }
      freeSoundsAfterGame() {
        (0, JF.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [FF, LF] of Object.entries(this.stereoSounds)) !NF.d.has((0, EF.g)(FF)) && LF.loaded() && (LF.unloadOnceIdle(), delete this.stereoSounds[FF])
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);