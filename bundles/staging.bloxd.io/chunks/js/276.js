export const id = 276;
export const ids = [275, 276];
export const modules = {
  42009: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      GiftOpening: () => KL
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(26),
      fI = eI(1887),
      GI = eI(4388),
      uI = eI(6828),
      yI = eI(1853),
      TI = eI(1771),
      HI = eI(4089),
      vI = eI(4380),
      cI = eI(4081),
      JI = eI(1367),
      BI = eI(5932),
      hI = eI(1336);
    const pI = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function zI(II) {
      let {
        wrap: LI,
        className: eI,
        rootRef: AI,
        bodyRef: XI,
        lidRef: KI,
        seamRef: SI
      } = II;
      const fI = pI[LI];
      return (0, hI.jsxs)("div", {
        className: aI()("GiftBox", `GiftBoxWrap_${LI}`, eI),
        ref: AI,
        children: [(0, hI.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, hI.jsxs)("div", {
          className: "GiftBoxBody",
          ref: XI,
          children: [(0, hI.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, hI.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [fI && (0, hI.jsx)("span", {
                className: "GiftBoxPrint",
                children: fI
              }), "blocks" === LI && (0, hI.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, hI.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, hI.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, hI.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, hI.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, hI.jsxs)("div", {
              className: "GiftBoxLid",
              ref: KI,
              children: [(0, hI.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, hI.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, hI.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, hI.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, hI.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, hI.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, hI.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, hI.jsx)("div", {
            className: "GiftBoxSeam",
            ref: SI
          })]
        })]
      })
    }
    var dI = eI(6611),
      CI = eI(4962),
      wI = eI(3917);

    function mI(II, LI) {
      const [eI] = LI.cosmeticPacks;
      return void 0 !== eI ? (0, wI.g)(eI) : LI.superDays > 0 ? II("paymentHistory:superRankDays", {
        count: LI.superDays
      }) : LI.hyperDays > 0 ? II("paymentHistory:hyperRankDays", {
        count: LI.hyperDays
      }) : void 0 !== LI.seasonPassLevel ? II("paymentHistory:seasonPassLevel", {
        level: LI.seasonPassLevel
      }) : II("paymentHistory:premiumCurrency", {
        count: LI.premiumCurrency
      })
    }

    function UI(II) {
      var LI, eI;
      const {
        t: AI
      } = (0, KI.C)(), XI = (0, CI.g)(null !== (LI = II.message) && void 0 !== LI ? LI : "");
      return null === XI ? null : AI(XI.key, {
        name: II.recipientName,
        tier: null !== (eI = II.tierLabel) && void 0 !== eI ? eI : ""
      })
    }

    function sI(II) {
      let {
        gift: LI,
        shown: eI
      } = II;
      const {
        t: AI
      } = (0, KI.C)(), XI = UI(LI);
      return (0, hI.jsxs)("div", {
        className: aI()("GiftOpeningCard", {
          GiftOpeningCardShown: eI
        }),
        children: [(0, hI.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: mI(AI, LI.items)
        }), null !== XI && (0, hI.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: XI
        }), (0, hI.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: LI.senderName
        })]
      })
    }

    function WI(II) {
      let {
        gift: LI
      } = II;
      const eI = UI(LI);
      return null === eI ? null : (0, hI.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${eI}"`
      })
    }

    function FI(II) {
      let {
        gift: LI,
        preview: eI,
        analyticsValue: AI,
        onReplay: XI,
        onClose: aI
      } = II;
      const {
        t: GI
      } = (0, KI.C)(), {
        gameState: uI
      } = (0, SI.n)(["gameState"]), HI = !eI && LI.items.cosmeticPacks.length > 0 && !(0, SI.i)(uI);
      return (0, hI.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [eI && (0, hI.jsxs)(yI.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: XI,
          children: [(0, hI.jsx)(TI.d, {
            name: "rotate-right"
          }), " ", GI("giftOpening:replay")]
        }), HI && (0, hI.jsx)(yI.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, fI.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: AI
            }), (0, wI.l)(), aI()
          },
          children: GI("general:customize")
        }), (0, hI.jsx)(yI.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !HI,
          touchPressOn: "pointerup",
          onClick: aI,
          children: GI(eI ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var lI = eI(38881);
    const nI = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      DI = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      OI = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function MI(II, LI) {
      return "sting" === II ? nI[LI] : DI[II]
    }

    function NI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        lI.soundManager.play(MI(II, LI), OI[II]).rate(Math.pow(2, 2 * eI / 12))
      } catch (AI) {
        console.warn("[gift-opening] a sound failed to play", AI)
      }
    }
    const ZI = "cubic-bezier(0.22, 1, 0.36, 1)";
    class jI {
      constructor(II, LI) {
        this.parts = II, this.options = LI, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(II) {
        this.phase = II, this.options.onPhase(II)
      }
      at(II, LI) {
        this.timers.push(setTimeout(LI, II))
      }
      animate(II, LI, eI) {
        this.animations.push(II.animate(LI, {
          fill: "forwards",
          ...eI
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: II,
          reducedMotion: LI
        } = this.options, eI = LI ? [{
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
        this.animate(this.parts.body, eI, {
          duration: LI ? 200 : II.arriveMs,
          fill: "none"
        }), this.at(LI ? 200 : II.arriveMs, (() => {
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
        }), NI("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: II,
          tier: LI,
          fx: eI
        } = this.options;
        this.setPhase("charge");
        const AI = II.wobbles,
          XI = II.burstAt,
          aI = (II.chargeMs - 80) / AI.length,
          KI = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / XI
          }];
        AI.forEach(((II, eI) => {
          const AI = 80 + eI * aI;
          KI.push({
            transform: `rotate(${II}deg) translateX(${.3*II}px)`,
            offset: (AI + .3 * aI) / XI
          }), KI.push({
            transform: `rotate(${-II}deg) translateX(${.3*-II}px)`,
            offset: (AI + .75 * aI) / XI
          }), this.at(AI, (() => {
            NI("wobble", LI, eI)
          }))
        })), KI.push({
          transform: "rotate(0deg)",
          offset: II.chargeMs / XI
        }), KI.push({
          transform: "scale(1.12, 0.84)",
          offset: (II.chargeMs + 40) / XI
        }), KI.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, KI, {
          duration: XI
        });
        const SI = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        AI.forEach(((II, LI) => {
          const eI = (LI + 1) / (AI.length + .5);
          SI.push({
            opacity: eI,
            transform: `translate(-50%, -50%) scale(${.7+.5*eI})`,
            offset: (80 + (LI + 1) * aI) / XI
          })
        })), SI.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, SI, {
          duration: XI,
          easing: "linear"
        });
        const fI = this.parts.box.querySelector(".GiftBoxCracks");
        fI && this.animate(fI, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: XI,
          easing: "steps(3, end)"
        });
        const {
          x: GI,
          y: uI
        } = this.boxCentre();
        null === eI || void 0 === eI || eI.charge(GI, uI, II.chargeMs), this.at(XI, (() => {
          this.burst(XI)
        }))
      }
      boxCentre() {
        const II = this.parts.box.getBoundingClientRect();
        return {
          x: II.left + II.width / 2,
          y: II.top + .45 * II.height,
          floorY: II.bottom
        }
      }
      burst(II) {
        const {
          timeline: LI,
          tier: eI,
          fx: AI
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const XI = LI => Math.max(0, LI - II),
          aI = {
            duration: 620,
            easing: ZI
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], aI);
        for (const GI of this.parts.lid.querySelectorAll(":scope > *")) this.animate(GI, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], aI);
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
            easing: ZI
          }), LI.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: LI.flashAlpha,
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
            easing: ZI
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
            easing: ZI
          }), LI.kickPx > 0) {
          const II = LI.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${II}px, ${-II}px)`
          }, {
            transform: `translate(${.7*-II}px, ${.5*II}px)`
          }, {
            transform: `translate(${.4*II}px, ${.3*II}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        NI("pop", eI), NI("sparkle", eI, 2);
        const {
          x: KI,
          y: SI,
          floorY: fI
        } = this.boxCentre();
        null === AI || void 0 === AI || AI.burst(KI, SI, LI.burstParticles, fI), this.at(XI(LI.revealAt), (() => {
          this.reveal()
        })), this.at(XI(LI.cardAt), (() => {
          this.setPhase("card")
        })), this.at(XI(LI.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: II,
          tier: LI,
          fx: eI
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
          easing: ZI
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
        }), NI("sting", LI), null === eI || void 0 === eI || eI.linger(this.boxCentre().x, II.buttonsAt - II.revealAt + 1500, II.rain)
      }
      skip() {
        var II;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (II = this.options.fx) || void 0 === II || II.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const II of this.animations) II.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const II of this.timers) clearTimeout(II);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var QI = eI(4971);
    const iI = {
      2: 500,
      3: 1200
    };
    const VI = {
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

    function EI(II) {
      const LI = VI[II];
      return {
        ...LI,
        burstAt: LI.chargeMs + LI.hitStopMs
      }
    }
    const xI = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function YI(II, LI, eI) {
      const AI = document.createElement("canvas"),
        XI = Math.ceil(II * LI);
      AI.width = XI, AI.height = XI;
      const aI = AI.getContext("2d");
      return aI && eI(aI, XI), {
        image: AI
      }
    }

    function rI(II, LI) {
      return YI(16, LI, ((LI, eI) => {
        LI.fillStyle = II, LI.fillRect(.3 * eI, 0, .4 * eI, eI)
      }))
    }

    function RI(II, LI, eI) {
      return YI(14, eI, ((eI, AI) => {
        eI.fillStyle = LI, eI.fillRect(0, 0, AI, AI), eI.fillStyle = II, eI.fillRect(0, 0, AI, .35 * AI)
      }))
    }

    function qI(II, LI) {
      return YI(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, LI, ((LI, eI) => {
        const AI = eI / 2;
        LI.fillStyle = II, LI.beginPath();
        for (let II = 0; II < 10; II++) {
          const eI = II % 2 === 0 ? AI : .45 * AI,
            XI = -Math.PI / 2 + II * Math.PI / 5;
          LI.lineTo(AI + Math.cos(XI) * eI, AI + Math.sin(XI) * eI)
        }
        LI.closePath(), LI.fill()
      }))
    }

    function tI(II, LI) {
      return YI(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, LI, ((LI, eI) => {
        const AI = LI.createRadialGradient(eI / 2, eI / 2, 0, eI / 2, eI / 2, eI / 2);
        AI.addColorStop(0, "rgba(255,255,255,1)"), AI.addColorStop(.25, II), AI.addColorStop(1, "rgba(0,0,0,0)"), LI.fillStyle = AI, LI.fillRect(0, 0, eI, eI)
      }))
    }
    const gI = {
      classic: II => [rI("#e63946", II), rI("#ffffff", II), rI("#ffd166", II), rI("#2a9d8f", II), qI("#ffd166", II, 14)],
      blocks: II => [RI("#6abe30", "#8a5a33", II), RI("#8a5a33", "#6d4426", II), RI("#9da3a6", "#7b8083", II), RI("#7ff3f0", "#3fb7c0", II)],
      sweater: II => [tI("#ffffff", II, 18), tI("#dff3ff", II, 12), qI("#ffffff", II, 12)],
      festive: II => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((LI => function(II, LI) {
        return YI(26, LI, ((LI, eI) => {
          LI.font = `${Math.round(.8*eI)}px sans-serif`, LI.textAlign = "center", LI.textBaseline = "middle", LI.fillText(II, eI / 2, eI / 2 + .05 * eI)
        }))
      }(LI, II)))
    };
    const PI = {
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

    function bI(II) {
      let [LI, eI] = II;
      return LI + Math.random() * (eI - LI)
    }

    function kI(II) {
      return II[Math.floor(Math.random() * II.length)]
    }
    class oI {
      constructor(II, LI) {
        var eI, AI, XI;
        this.canvas = II, this.options = LI, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.gy = II => {
          const LI = Math.min(II - this.lastAt, 50);
          this.lastAt = II, this.spawnLingering(LI), this.step(LI), this.draw();
          const eI = II < this.embersUntil || II < this.rainUntil;
          this.frame = this.particles.length > 0 || eI ? requestAnimationFrame(this.gy) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = II.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, LI.phone ? 1.5 : 2), this.sprites = (eI = LI.wrap, AI = xI[LI.tier], XI = this.scale, {
          burst: gI[eI](XI),
          spark: tI(AI, XI),
          rain: [qI("#ffc83d", XI, 16), rI("#ffc83d", XI), rI("#fff1b8", XI)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: II,
          clientHeight: LI
        } = this.canvas;
        this.canvas.width = Math.round(II * this.scale), this.canvas.height = Math.round(LI * this.scale)
      }
      count(II) {
        return Math.round(this.options.phone ? II / 2 : II)
      }
      add(II) {
        this.particles.push({
          motion: "fall",
          lD: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: II.x,
          fromY: II.y,
          toX: II.x,
          toY: II.y,
          floorY: 1 / 0,
          additive: !1,
          ...II,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(II, LI, eI) {
        for (let AI = 0; AI < this.count(18 + 8 * this.options.tier); AI++) {
          const AI = Math.random() * Math.PI * 2,
            XI = bI([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: II,
            y: LI,
            fromX: II + Math.cos(AI) * XI,
            fromY: LI + Math.sin(AI) * XI,
            size: bI([.5, 1]),
            lifeMs: eI * bI([.55, 1]),
            additive: !0
          })
        }
      }
      burst(II, LI, eI, AI) {
        const XI = PI[this.options.wrap];
        for (let aI = 0; aI < this.count(eI); aI++) {
          const eI = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            aI = bI(XI.speed);
          this.add({
            sprite: kI(this.sprites.burst),
            x: II + 30 * (Math.random() - .5),
            y: LI,
            lD: Math.cos(eI) * aI,
            vy: Math.sin(eI) * aI,
            gravity: XI.gravity,
            drag: XI.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: XI.flutter ? bI([8, 16]) : 0,
            size: bI([.7, 1.15]),
            lifeMs: bI(XI.lifeMs),
            floorY: XI.bounce ? AI : 1 / 0
          })
        }
        for (let aI = 0; aI < this.count(16 + 8 * this.options.tier); aI++) {
          const eI = Math.random() * Math.PI * 2,
            AI = bI([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: II,
            y: LI,
            lD: Math.cos(eI) * AI,
            vy: Math.sin(eI) * AI,
            gravity: 200,
            drag: .05,
            size: bI([.4, .9]),
            lifeMs: bI([350, 700]),
            additive: !0
          })
        }
      }
      linger(II, LI, eI) {
        const AI = performance.now();
        this.embersX = II, this.embersUntil = AI + LI, this.rainUntil = eI ? AI + Math.min(LI, 1800) : 0, this.wake()
      }
      spawnLingering(II) {
        const {
          clientWidth: LI,
          clientHeight: eI
        } = this.canvas, AI = performance.now(), XI = (AI < this.embersUntil ? this.count(14) : 0) + (AI < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += XI * II / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, AI < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: kI(this.sprites.rain),
          x: Math.random() * LI,
          y: -20,
          lD: 60 * (Math.random() - .5),
          vy: bI([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: bI([6, 12]),
          size: bI([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(LI, 420),
          y: eI * bI([.55, .8]),
          lD: 20 * (Math.random() - .5),
          vy: -bI([30, 70]),
          drag: .6,
          size: bI([.3, .6]),
          lifeMs: bI([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var II;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (II = this.context) || void 0 === II || II.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.gy), this.canvas.style.visibility = "visible")
      }
      step(II) {
        const LI = II / 1e3;
        let eI = 0;
        for (const AI of this.particles)
          if (AI.ageMs += II, !(AI.ageMs >= AI.lifeMs)) {
            if ("converge" === AI.motion) {
              const II = AI.ageMs / AI.lifeMs,
                LI = II * II * II;
              AI.x = AI.fromX + (AI.toX - AI.fromX) * LI, AI.y = AI.fromY + (AI.toY - AI.fromY) * LI
            } else {
              const II = Math.pow(1 - AI.drag, LI);
              AI.lD *= II, AI.vy = AI.vy * II + AI.gravity * LI, AI.x += AI.lD * LI, AI.y += AI.vy * LI, AI.y > AI.floorY && AI.vy > 0 && (AI.y = AI.floorY, AI.vy *= -.35, AI.lD *= .6, AI.floorY = 1 / 0)
            }
            AI.rotation += AI.spin * LI, AI.flutter += AI.flutterSpeed * LI, this.particles[eI++] = AI
          } this.particles.length = eI
      }
      draw() {
        const II = this.context;
        if (II) {
          II.setTransform(1, 0, 0, 1, 0, 0), II.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const LI of this.particles) {
            const eI = LI.ageMs / LI.lifeMs,
              AI = "converge" === LI.motion ? .35 + .65 * eI : Math.min(1, 4 * (1 - eI)),
              XI = LI.size,
              aI = Math.cos(LI.rotation) * XI,
              KI = Math.sin(LI.rotation) * XI,
              SI = 0 === LI.flutterSpeed ? 1 : Math.cos(LI.flutter);
            II.globalAlpha = AI, II.globalCompositeOperation = LI.additive ? "lighter" : "source-over", II.setTransform(aI * SI, KI * SI, -KI, aI, LI.x * this.scale, LI.y * this.scale);
            const {
              image: fI
            } = LI.sprite;
            II.drawImage(fI, -fI.width / 2, -fI.height / 2)
          }
          II.globalAlpha = 1, II.globalCompositeOperation = "source-over"
        }
      }
    }
    var IL = eI(4040),
      LL = eI(1968),
      eL = eI(1977),
      AL = eI(3197);
    var XL = eI(4409);
    const aL = 5e3;

    function KL(II) {
      let {
        request: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)(), {
        userContext: XI
      } = (0, JI.d)(), {
        gift: pI,
        preview: CI
      } = LI, {
        isTouchScreen: wI
      } = (0, SI.n)(["isTouchScreen"]), mI = function(II) {
        var LI;
        const eI = QI.h.find((LI => LI.id === II));
        return null !== (LI = null === eI || void 0 === eI ? void 0 : eI.id) && void 0 !== LI ? LI : "classic"
      }(pI.wrap), UI = (nI = pI.gems) >= iI[3] ? 3 : nI >= iI[2] ? 2 : 1;
      var nI;
      const DI = `${mI}:t${UI}`,
        [OI] = (0, AI.useState)((() => function(II, LI) {
          const [eI] = II.cosmeticPacks;
          let AI = null;
          if ((0, IL.f)(II) ? AI = "rank" : void 0 === eI && II.premiumCurrency > 0 && (AI = "gems"), void 0 === eI) return {
            cosmetics: LI,
            badge: AI
          };
          const XI = (0, LL.f)(eI),
            aI = void 0 === XI ? void 0 : eL.c[XI];
          if (void 0 !== aI) return {
            cosmetics: aI.cosmetics,
            badge: AI
          };
          const KI = {
              ...LI
            },
            SI = new Set;
          for (const fI of (0, AL.j)(eI)) {
            const [II, LI] = fI.split("|");
            SI.has(II) || (SI.add(II), KI[II] = LI)
          }
          return {
            cosmetics: KI,
            badge: AI
          }
        }(pI.items, {
          ...XI.getPlayerCosmetics()
        }))),
        [NI, ZI] = (0, AI.useState)("arrive"),
        [VI, YI] = (0, AI.useState)(0),
        [rI, RI] = (0, AI.useState)(!1),
        [qI, tI] = (0, AI.useState)(!1),
        [gI, PI] = (0, AI.useState)(!1),
        bI = (0, AI.useRef)(null),
        kI = (0, AI.useRef)(null),
        KL = {
          box: (0, AI.useRef)(null),
          body: (0, AI.useRef)(null),
          lid: (0, AI.useRef)(null),
          seam: (0, AI.useRef)(null),
          character: (0, AI.useRef)(null),
          ring: (0, AI.useRef)(null),
          beam: (0, AI.useRef)(null),
          flash: (0, AI.useRef)(null),
          shake: (0, AI.useRef)(null),
          canvas: (0, AI.useRef)(null)
        };
      (0, BI.f)("paused"), (0, AI.useEffect)((() => {
        const II = setTimeout((() => {
          PI(!0)
        }), aL);
        return () => {
          clearTimeout(II)
        }
      }), []), (0, AI.useEffect)((() => {
        const II = (0, XL.e)(),
          eI = KL.canvas.current,
          AI = eI && !II ? new oI(eI, {
            wrap: mI,
            tier: UI,
            phone: wI
          }) : null,
          XI = () => {
            null === AI || void 0 === AI || AI.resize()
          };
        window.addEventListener("resize", XI),
          function(II) {
            for (const LI of ["wobble", "pop", "sparkle", "sting"]) lI.soundManager.preload(MI(LI, II))
          }(UI), ZI("arrive");
        const aI = new jI({
          box: KL.box.current,
          body: KL.body.current,
          lid: KL.lid.current,
          seam: KL.seam.current,
          character: KL.character.current,
          ring: KL.ring.current,
          beam: KL.beam.current,
          flash: KL.flash.current,
          shake: KL.shake.current
        }, {
          tier: UI,
          timeline: EI(UI),
          reducedMotion: II,
          fx: AI,
          onPhase: ZI,
          onOpened: () => {
            var II;
            CI || ((0, fI.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: DI
            }), null === (II = LI.onOpened) || void 0 === II || II.call(LI))
          }
        });
        return kI.current = aI, aI.arrive(), () => {
          window.removeEventListener("resize", XI), aI.dispose(), AI && (! function(II) {
            if (II.frameMs.length < 10) return;
            const LI = [...II.frameMs].sort(((II, LI) => II - LI)),
              eI = {
                frames: LI.length,
                medianFps: Math.round(1e3 / Math.max(LI[Math.floor(LI.length / 2)], 1)),
                p95FrameMs: Math.round(LI[Math.floor(.95 * LI.length)])
              };
            window.giftOpeningFrames = eI, console.info("[gift-opening] frames", eI)
          }(AI), AI.stop())
        }
      }), [VI]);
      const SL = () => {
          (0, dI.e)(LI)
        },
        fL = () => {
          var II;
          CI || (0, fI.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${DI}:${NI}`
          }), null === (II = kI.current) || void 0 === II || II.skip()
        },
        GL = rI || gI,
        uL = "arrive" === NI || "wait" === NI || "charge" === NI,
        yL = "charge" === NI || "reveal" === NI || "card" === NI || "wait" === NI && GL,
        TL = {
          "--gift-tier": xI[UI]
        };
      return (0, hI.jsx)(uI.b, {
        className: "GiftOpeningScreen",
        close: "done" === NI ? SL : yL ? fL : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, hI.jsxs)("div", {
          className: aI()("GiftOpening", `GiftOpeningTier${UI}`, `GiftOpeningPhase_${NI}`),
          style: TL,
          ref: KL.shake,
          children: [(0, hI.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, hI.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, hI.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, hI.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: KL.beam
            }), (0, hI.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: KL.character,
              children: [(0, hI.jsx)(vI.c, {
                ref: bI,
                framing: "store",
                owner: "other",
                turntableFromYaw: uL ? null : GI.b.store.yaw,
                onReady: () => {
                  var II, LI;
                  null === (II = bI.current) || void 0 === II || II.resetCamera(), null === (LI = bI.current) || void 0 === LI || LI.setAllCosmetics(OI.cosmetics)
                },
                onDrawn: () => {
                  RI(!0)
                },
                onSetupFailed: () => {
                  tI(!0)
                }
              }), !uL && qI && (0, hI.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, hI.jsx)(cI.c, {
                  cosmetics: OI.cosmetics
                })
              }), OI.badge && (0, hI.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === OI.badge ? (0, hI.jsx)(HI.l, {}) : (0, hI.jsx)(TI.d, {
                  name: "bolt"
                })
              })]
            }), (0, hI.jsx)(zI, {
              wrap: mI,
              className: aI()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === NI
              }),
              rootRef: KL.box,
              bodyRef: KL.body,
              lidRef: KL.lid,
              seamRef: KL.seam
            }), (0, hI.jsx)("div", {
              className: "GiftOpeningRing",
              ref: KL.ring
            })]
          }), (0, hI.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: KL.canvas
          }), (0, hI.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: KL.flash
          }), uL && (0, hI.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, hI.jsx)("div", {
              className: "SmallTextBold",
              children: eI("giftOpening:sentYou", {
                name: pI.senderName
              })
            }), (0, hI.jsx)(WI, {
              gift: pI
            })]
          }), "wait" === NI && GL && (0, hI.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: eI("giftOpening:tapToOpen")
          }), (0, hI.jsx)(sI, {
            gift: pI,
            shown: "card" === NI || "done" === NI
          }), "done" !== NI && (0, hI.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": eI("giftOpening:tapToOpen"),
            onClick: () => {
              var II;
              ("wait" !== NI || GL) && (null === (II = kI.current) || void 0 === II || II.tap())
            }
          }), yL && (0, hI.jsxs)(yI.g, {
            className: "GiftOpeningSkip",
            onClick: fL,
            children: [eI("giftOpening:skip"), " ", (0, hI.jsx)(TI.d, {
              name: "arrow-right"
            })]
          }), "done" === NI && (0, hI.jsx)(FI, {
            gift: pI,
            preview: CI,
            analyticsValue: DI,
            onReplay: () => {
              YI(VI + 1)
            },
            onClose: SL
          })]
        })
      })
    }
  },
  38881: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      soundManager: () => BI,
      soundVolumes: () => cI
    });
    var AI = eI(13280),
      XI = eI(7735),
      aI = eI(13274),
      KI = eI(38887),
      SI = eI(38941),
      fI = eI(29),
      GI = eI(26),
      uI = eI(38895),
      yI = eI(38901),
      TI = eI(38909),
      HI = eI(38925),
      vI = eI(38933);
    const cI = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class JI {
      constructor(II, LI) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new SI.g, this._volumeMultiplier.setMultiplierType("globalVolume", LI), this._howl = (0, KI.countDecodesAs)(new XI.Howl({
          src: [...(0, AI.u)(II).src],
          pool: 15
        }), "sound")
      }
      play() {
        const II = this._howl.play(aI.c);
        (0, aI.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), II);
        const LI = {
          stop: () => {
            var eI;
            return null === (eI = this.liveHowl()) || void 0 === eI || eI.stop(II), LI
          },
          fade: (eI, AI, XI) => {
            var aI;
            return null === (aI = this.liveHowl()) || void 0 === aI || aI.fade(eI, AI, XI, II), LI
          },
          rate: eI => {
            var AI;
            return null === (AI = this.liveHowl()) || void 0 === AI || AI.rate(eI, II), LI
          },
          setRelativeVolume: eI => {
            if (eI > 1) throw new Error("Volume should be <= 1");
            const AI = GI.e.get("soundOnFromAd") ? eI : 0,
              XI = this.liveHowl();
            return XI && (0, aI.d)(XI, Math.min(1, AI * this._volumeMultiplier.getTotalMultipliedVal()), II), LI
          }
        };
        return LI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, aI.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
    }
    const BI = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, fI.i.subscribe("appManagerUpdated|soundVolume", (II => {
          for (const LI of Object.values(this.stereoSounds)) LI.setGlobalVolume(II)
        }))
      }
      play(II, LI) {
        const eI = this.loadSound(this.stereoSounds, II).play();
        return eI.setRelativeVolume(LI), eI
      }
      preload(II) {
        const LI = (0, AI.o)(II) ? [II] : (0, AI.v)(II);
        if (0 === LI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const eI of LI) this.loadSound(this.stereoSounds, eI)
      }
      preloadAtIdle(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.g;
        const eI = II.filter((II => !this.idlePreloads.has(II)));
        for (const XI of eI) this.idlePreloads.add(XI);
        const AI = this.idlePreloadGeneration;
        (0, yI.b)(eI, {
          ...LI,
          VL: () => AI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (LI) {
              return Promise.reject(LI)
            }
          }
        })
      }
      loadSound(II, LI) {
        const eI = II[LI];
        if (eI) return eI;
        const XI = this.makeSound(II, LI);
        for (const KI of null !== (aI = (0, AI.r)(LI)) && void 0 !== aI ? aI : []) {
          var aI;
          II[KI] || this.makeSound(II, KI)
        }
        return XI
      }
      makeSound(II, LI) {
        (0, HI.e)(LI);
        const eI = new JI(LI, GI.e.get("soundVolume"));
        return II[LI] = eI, eI
      }
      freeSoundsAfterGame() {
        (0, vI.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [II, LI] of Object.entries(this.stereoSounds)) !uI.d.has((0, AI.i)(II)) && LI.loaded() && (LI.unloadOnceIdle(), delete this.stereoSounds[II])
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);