export const id = 283;
export const ids = [282, 283];
export const modules = {
  42586: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      GiftOpening: () => Xw
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(26),
      rK = iK(2004),
      QK = iK(3794),
      WK = iK(7700),
      UK = iK(1974),
      vK = iK(1884),
      sK = iK(4942),
      jK = iK(3778),
      tK = iK(3745),
      RK = iK(1397),
      cK = iK(6716),
      PK = iK(1368);
    const uK = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function YK(KK) {
      let {
        wrap: wK,
        className: iK,
        rootRef: pK,
        bodyRef: aK,
        lidRef: XK,
        seamRef: VK
      } = KK;
      const rK = uK[wK];
      return (0, PK.jsxs)("div", {
        className: AK()("GiftBox", `GiftBoxWrap_${wK}`, iK),
        ref: pK,
        children: [(0, PK.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, PK.jsxs)("div", {
          className: "GiftBoxBody",
          ref: aK,
          children: [(0, PK.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, PK.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [rK && (0, PK.jsx)("span", {
                className: "GiftBoxPrint",
                children: rK
              }), "blocks" === wK && (0, PK.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, PK.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, PK.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, PK.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, PK.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, PK.jsxs)("div", {
              className: "GiftBoxLid",
              ref: XK,
              children: [(0, PK.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, PK.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, PK.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, PK.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, PK.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, PK.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, PK.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, PK.jsx)("div", {
            className: "GiftBoxSeam",
            ref: VK
          })]
        })]
      })
    }
    var qK = iK(7450),
      gK = iK(5838),
      IK = iK(4844);

    function LK(KK, wK) {
      const [iK] = wK.cosmeticPacks;
      return void 0 !== iK ? (0, IK.k)(iK) : wK.superDays > 0 ? KK("paymentHistory:superRankDays", {
        count: wK.superDays
      }) : wK.hyperDays > 0 ? KK("paymentHistory:hyperRankDays", {
        count: wK.hyperDays
      }) : void 0 !== wK.seasonPassLevel ? KK("paymentHistory:seasonPassLevel", {
        level: wK.seasonPassLevel
      }) : KK("paymentHistory:premiumCurrency", {
        count: wK.premiumCurrency
      })
    }

    function HK(KK) {
      var wK, iK;
      const {
        t: pK
      } = (0, XK.C)(), aK = (0, gK.f)(null !== (wK = KK.message) && void 0 !== wK ? wK : "");
      return null === aK ? null : pK(aK.key, {
        name: KK.recipientName,
        tier: null !== (iK = KK.tierLabel) && void 0 !== iK ? iK : ""
      })
    }

    function hK(KK) {
      let {
        gift: wK,
        shown: iK
      } = KK;
      const {
        t: pK
      } = (0, XK.C)(), aK = HK(wK);
      return (0, PK.jsxs)("div", {
        className: AK()("GiftOpeningCard", {
          GiftOpeningCardShown: iK
        }),
        children: [(0, PK.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: LK(pK, wK.items)
        }), null !== aK && (0, PK.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: aK
        }), (0, PK.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: wK.senderName
        })]
      })
    }

    function NK(KK) {
      let {
        gift: wK
      } = KK;
      const iK = HK(wK);
      return null === iK ? null : (0, PK.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${iK}"`
      })
    }

    function bK(KK) {
      let {
        gift: wK,
        preview: iK,
        analyticsValue: pK,
        onReplay: aK,
        onClose: AK
      } = KK;
      const {
        t: QK
      } = (0, XK.C)(), {
        gameState: WK
      } = (0, VK.t)(["gameState"]), sK = !iK && wK.items.cosmeticPacks.length > 0 && !(0, VK.h)(WK);
      return (0, PK.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [iK && (0, PK.jsxs)(UK.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: aK,
          children: [(0, PK.jsx)(vK.b, {
            name: "rotate-right"
          }), " ", QK("giftOpening:replay")]
        }), sK && (0, PK.jsx)(UK.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, rK.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: pK
            }), (0, IK.w)(), AK()
          },
          children: QK("general:customize")
        }), (0, PK.jsx)(UK.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !sK,
          touchPressOn: "pointerup",
          onClick: AK,
          children: QK(iK ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var CK = iK(39513);
    const DK = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      JK = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      MK = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function OK(KK, wK) {
      return "sting" === KK ? DK[wK] : JK[KK]
    }

    function dK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        CK.soundManager.play(OK(KK, wK), MK[KK]).rate(Math.pow(2, 2 * iK / 12))
      } catch (pK) {
        console.warn("[gift-opening] a sound failed to play", pK)
      }
    }
    const fK = "cubic-bezier(0.22, 1, 0.36, 1)";
    class eK {
      constructor(KK, wK) {
        this.parts = KK, this.options = wK, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(KK) {
        this.phase = KK, this.options.onPhase(KK)
      }
      at(KK, wK) {
        this.timers.push(setTimeout(wK, KK))
      }
      animate(KK, wK, iK) {
        this.animations.push(KK.animate(wK, {
          fill: "forwards",
          ...iK
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: KK,
          reducedMotion: wK
        } = this.options, iK = wK ? [{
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
        this.animate(this.parts.body, iK, {
          duration: wK ? 200 : KK.arriveMs,
          fill: "none"
        }), this.at(wK ? 200 : KK.arriveMs, (() => {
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
        }), dK("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: KK,
          tier: wK,
          fx: iK
        } = this.options;
        this.setPhase("charge");
        const pK = KK.wobbles,
          aK = KK.burstAt,
          AK = (KK.chargeMs - 80) / pK.length,
          XK = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / aK
          }];
        pK.forEach(((KK, iK) => {
          const pK = 80 + iK * AK;
          XK.push({
            transform: `rotate(${KK}deg) translateX(${.3*KK}px)`,
            offset: (pK + .3 * AK) / aK
          }), XK.push({
            transform: `rotate(${-KK}deg) translateX(${.3*-KK}px)`,
            offset: (pK + .75 * AK) / aK
          }), this.at(pK, (() => {
            dK("wobble", wK, iK)
          }))
        })), XK.push({
          transform: "rotate(0deg)",
          offset: KK.chargeMs / aK
        }), XK.push({
          transform: "scale(1.12, 0.84)",
          offset: (KK.chargeMs + 40) / aK
        }), XK.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, XK, {
          duration: aK
        });
        const VK = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        pK.forEach(((KK, wK) => {
          const iK = (wK + 1) / (pK.length + .5);
          VK.push({
            opacity: iK,
            transform: `translate(-50%, -50%) scale(${.7+.5*iK})`,
            offset: (80 + (wK + 1) * AK) / aK
          })
        })), VK.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, VK, {
          duration: aK,
          easing: "linear"
        });
        const rK = this.parts.box.querySelector(".GiftBoxCracks");
        rK && this.animate(rK, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: aK,
          easing: "steps(3, end)"
        });
        const {
          x: QK,
          y: WK
        } = this.boxCentre();
        null === iK || void 0 === iK || iK.charge(QK, WK, KK.chargeMs), this.at(aK, (() => {
          this.burst(aK)
        }))
      }
      boxCentre() {
        const KK = this.parts.box.getBoundingClientRect();
        return {
          x: KK.left + KK.width / 2,
          y: KK.top + .45 * KK.height,
          floorY: KK.bottom
        }
      }
      burst(KK) {
        const {
          timeline: wK,
          tier: iK,
          fx: pK
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const aK = wK => Math.max(0, wK - KK),
          AK = {
            duration: 620,
            easing: fK
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], AK);
        for (const QK of this.parts.lid.querySelectorAll(":scope > *")) this.animate(QK, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], AK);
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
            easing: fK
          }), wK.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: wK.flashAlpha,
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
            easing: fK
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
            easing: fK
          }), wK.kickPx > 0) {
          const KK = wK.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${KK}px, ${-KK}px)`
          }, {
            transform: `translate(${.7*-KK}px, ${.5*KK}px)`
          }, {
            transform: `translate(${.4*KK}px, ${.3*KK}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        dK("pop", iK), dK("sparkle", iK, 2);
        const {
          x: XK,
          y: VK,
          floorY: rK
        } = this.boxCentre();
        null === pK || void 0 === pK || pK.burst(XK, VK, wK.burstParticles, rK), this.at(aK(wK.revealAt), (() => {
          this.reveal()
        })), this.at(aK(wK.cardAt), (() => {
          this.setPhase("card")
        })), this.at(aK(wK.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: KK,
          tier: wK,
          fx: iK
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
          easing: fK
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
        }), dK("sting", wK), null === iK || void 0 === iK || iK.linger(this.boxCentre().x, KK.buttonsAt - KK.revealAt + 1500, KK.rain)
      }
      skip() {
        var KK;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (KK = this.options.fx) || void 0 === KK || KK.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const KK of this.animations) KK.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const KK of this.timers) clearTimeout(KK);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var oK = iK(5845);
    const FK = {
      2: 500,
      3: 1200
    };
    const ZK = {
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

    function xK(KK) {
      const wK = ZK[KK];
      return {
        ...wK,
        burstAt: wK.chargeMs + wK.hitStopMs
      }
    }
    const yK = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function zK(KK, wK, iK) {
      const pK = document.createElement("canvas"),
        aK = Math.ceil(KK * wK);
      pK.width = aK, pK.height = aK;
      const AK = pK.getContext("2d");
      return AK && iK(AK, aK), {
        image: pK
      }
    }

    function SK(KK, wK) {
      return zK(16, wK, ((wK, iK) => {
        wK.fillStyle = KK, wK.fillRect(.3 * iK, 0, .4 * iK, iK)
      }))
    }

    function mK(KK, wK, iK) {
      return zK(14, iK, ((iK, pK) => {
        iK.fillStyle = wK, iK.fillRect(0, 0, pK, pK), iK.fillStyle = KK, iK.fillRect(0, 0, pK, .35 * pK)
      }))
    }

    function TK(KK, wK) {
      return zK(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, wK, ((wK, iK) => {
        const pK = iK / 2;
        wK.fillStyle = KK, wK.beginPath();
        for (let KK = 0; KK < 10; KK++) {
          const iK = KK % 2 === 0 ? pK : .45 * pK,
            aK = -Math.PI / 2 + KK * Math.PI / 5;
          wK.lineTo(pK + Math.cos(aK) * iK, pK + Math.sin(aK) * iK)
        }
        wK.closePath(), wK.fill()
      }))
    }

    function GK(KK, wK) {
      return zK(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, wK, ((wK, iK) => {
        const pK = wK.createRadialGradient(iK / 2, iK / 2, 0, iK / 2, iK / 2, iK / 2);
        pK.addColorStop(0, "rgba(255,255,255,1)"), pK.addColorStop(.25, KK), pK.addColorStop(1, "rgba(0,0,0,0)"), wK.fillStyle = pK, wK.fillRect(0, 0, iK, iK)
      }))
    }
    const EK = {
      classic: KK => [SK("#e63946", KK), SK("#ffffff", KK), SK("#ffd166", KK), SK("#2a9d8f", KK), TK("#ffd166", KK, 14)],
      blocks: KK => [mK("#6abe30", "#8a5a33", KK), mK("#8a5a33", "#6d4426", KK), mK("#9da3a6", "#7b8083", KK), mK("#7ff3f0", "#3fb7c0", KK)],
      sweater: KK => [GK("#ffffff", KK, 18), GK("#dff3ff", KK, 12), TK("#ffffff", KK, 12)],
      festive: KK => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((wK => function(KK, wK) {
        return zK(26, wK, ((wK, iK) => {
          wK.font = `${Math.round(.8*iK)}px sans-serif`, wK.textAlign = "center", wK.textBaseline = "middle", wK.fillText(KK, iK / 2, iK / 2 + .05 * iK)
        }))
      }(wK, KK)))
    };
    const kK = {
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

    function lK(KK) {
      let [wK, iK] = KK;
      return wK + Math.random() * (iK - wK)
    }

    function nK(KK) {
      return KK[Math.floor(Math.random() * KK.length)]
    }
    class BK {
      constructor(KK, wK) {
        var iK, pK, aK;
        this.canvas = KK, this.options = wK, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.wv = KK => {
          const wK = Math.min(KK - this.lastAt, 50);
          this.lastAt = KK, this.spawnLingering(wK), this.step(wK), this.draw();
          const iK = KK < this.embersUntil || KK < this.rainUntil;
          this.frame = this.particles.length > 0 || iK ? requestAnimationFrame(this.wv) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = KK.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, wK.phone ? 1.5 : 2), this.sprites = (iK = wK.wrap, pK = yK[wK.tier], aK = this.scale, {
          burst: EK[iK](aK),
          spark: GK(pK, aK),
          rain: [TK("#ffc83d", aK, 16), SK("#ffc83d", aK), SK("#fff1b8", aK)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: KK,
          clientHeight: wK
        } = this.canvas;
        this.canvas.width = Math.round(KK * this.scale), this.canvas.height = Math.round(wK * this.scale)
      }
      count(KK) {
        return Math.round(this.options.phone ? KK / 2 : KK)
      }
      add(KK) {
        this.particles.push({
          motion: "fall",
          nD: 0,
          iR: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: KK.x,
          fromY: KK.y,
          toX: KK.x,
          toY: KK.y,
          floorY: 1 / 0,
          additive: !1,
          ...KK,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(KK, wK, iK) {
        for (let pK = 0; pK < this.count(18 + 8 * this.options.tier); pK++) {
          const pK = Math.random() * Math.PI * 2,
            aK = lK([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: KK,
            y: wK,
            fromX: KK + Math.cos(pK) * aK,
            fromY: wK + Math.sin(pK) * aK,
            size: lK([.5, 1]),
            lifeMs: iK * lK([.55, 1]),
            additive: !0
          })
        }
      }
      burst(KK, wK, iK, pK) {
        const aK = kK[this.options.wrap];
        for (let AK = 0; AK < this.count(iK); AK++) {
          const iK = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            AK = lK(aK.speed);
          this.add({
            sprite: nK(this.sprites.burst),
            x: KK + 30 * (Math.random() - .5),
            y: wK,
            nD: Math.cos(iK) * AK,
            iR: Math.sin(iK) * AK,
            gravity: aK.gravity,
            drag: aK.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: aK.flutter ? lK([8, 16]) : 0,
            size: lK([.7, 1.15]),
            lifeMs: lK(aK.lifeMs),
            floorY: aK.bounce ? pK : 1 / 0
          })
        }
        for (let AK = 0; AK < this.count(16 + 8 * this.options.tier); AK++) {
          const iK = Math.random() * Math.PI * 2,
            pK = lK([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: KK,
            y: wK,
            nD: Math.cos(iK) * pK,
            iR: Math.sin(iK) * pK,
            gravity: 200,
            drag: .05,
            size: lK([.4, .9]),
            lifeMs: lK([350, 700]),
            additive: !0
          })
        }
      }
      linger(KK, wK, iK) {
        const pK = performance.now();
        this.embersX = KK, this.embersUntil = pK + wK, this.rainUntil = iK ? pK + Math.min(wK, 1800) : 0, this.wake()
      }
      spawnLingering(KK) {
        const {
          clientWidth: wK,
          clientHeight: iK
        } = this.canvas, pK = performance.now(), aK = (pK < this.embersUntil ? this.count(14) : 0) + (pK < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += aK * KK / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, pK < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: nK(this.sprites.rain),
          x: Math.random() * wK,
          y: -20,
          nD: 60 * (Math.random() - .5),
          iR: lK([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: lK([6, 12]),
          size: lK([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(wK, 420),
          y: iK * lK([.55, .8]),
          nD: 20 * (Math.random() - .5),
          iR: -lK([30, 70]),
          drag: .6,
          size: lK([.3, .6]),
          lifeMs: lK([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var KK;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (KK = this.context) || void 0 === KK || KK.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.wv), this.canvas.style.visibility = "visible")
      }
      step(KK) {
        const wK = KK / 1e3;
        let iK = 0;
        for (const pK of this.particles)
          if (pK.ageMs += KK, !(pK.ageMs >= pK.lifeMs)) {
            if ("converge" === pK.motion) {
              const KK = pK.ageMs / pK.lifeMs,
                wK = KK * KK * KK;
              pK.x = pK.fromX + (pK.toX - pK.fromX) * wK, pK.y = pK.fromY + (pK.toY - pK.fromY) * wK
            } else {
              const KK = Math.pow(1 - pK.drag, wK);
              pK.nD *= KK, pK.iR = pK.iR * KK + pK.gravity * wK, pK.x += pK.nD * wK, pK.y += pK.iR * wK, pK.y > pK.floorY && pK.iR > 0 && (pK.y = pK.floorY, pK.iR *= -.35, pK.nD *= .6, pK.floorY = 1 / 0)
            }
            pK.rotation += pK.spin * wK, pK.flutter += pK.flutterSpeed * wK, this.particles[iK++] = pK
          } this.particles.length = iK
      }
      draw() {
        const KK = this.context;
        if (KK) {
          KK.setTransform(1, 0, 0, 1, 0, 0), KK.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const wK of this.particles) {
            const iK = wK.ageMs / wK.lifeMs,
              pK = "converge" === wK.motion ? .35 + .65 * iK : Math.min(1, 4 * (1 - iK)),
              aK = wK.size,
              AK = Math.cos(wK.rotation) * aK,
              XK = Math.sin(wK.rotation) * aK,
              VK = 0 === wK.flutterSpeed ? 1 : Math.cos(wK.flutter);
            KK.globalAlpha = pK, KK.globalCompositeOperation = wK.additive ? "lighter" : "source-over", KK.setTransform(AK * VK, XK * VK, -XK, AK, wK.x * this.scale, wK.y * this.scale);
            const {
              image: rK
            } = wK.sprite;
            KK.drawImage(rK, -rK.width / 2, -rK.height / 2)
          }
          KK.globalAlpha = 1, KK.globalCompositeOperation = "source-over"
        }
      }
    }
    var Kw = iK(4901),
      ww = iK(2076),
      iw = iK(2083),
      pw = iK(4074);
    var aw = iK(3815);
    const Aw = 5e3;

    function Xw(KK) {
      let {
        request: wK
      } = KK;
      const {
        t: iK
      } = (0, XK.C)(), {
        userContext: aK
      } = (0, RK.c)(), {
        gift: uK,
        preview: gK
      } = wK, {
        isTouchScreen: IK
      } = (0, VK.t)(["isTouchScreen"]), LK = function(KK) {
        var wK;
        const iK = oK.h.find((wK => wK.id === KK));
        return null !== (wK = null === iK || void 0 === iK ? void 0 : iK.id) && void 0 !== wK ? wK : "classic"
      }(uK.wrap), HK = (DK = uK.gems) >= FK[3] ? 3 : DK >= FK[2] ? 2 : 1;
      var DK;
      const JK = `${LK}:t${HK}`,
        [MK] = (0, pK.useState)((() => function(KK, wK) {
          const [iK] = KK.cosmeticPacks;
          let pK = null;
          if ((0, Kw.f)(KK) ? pK = "rank" : void 0 === iK && KK.premiumCurrency > 0 && (pK = "gems"), void 0 === iK) return {
            cosmetics: wK,
            badge: pK
          };
          const aK = (0, ww.f)(iK),
            AK = void 0 === aK ? void 0 : iw.d[aK];
          if (void 0 !== AK) return {
            cosmetics: AK.cosmetics,
            badge: pK
          };
          const XK = {
              ...wK
            },
            VK = new Set;
          for (const rK of (0, pw.j)(iK)) {
            const [KK, wK] = rK.split("|");
            VK.has(KK) || (VK.add(KK), XK[KK] = wK)
          }
          return {
            cosmetics: XK,
            badge: pK
          }
        }(uK.items, {
          ...aK.getPlayerCosmetics()
        }))),
        [dK, fK] = (0, pK.useState)("arrive"),
        [ZK, zK] = (0, pK.useState)(0),
        [SK, mK] = (0, pK.useState)(!1),
        [TK, GK] = (0, pK.useState)(!1),
        [EK, kK] = (0, pK.useState)(!1),
        lK = (0, pK.useRef)(null),
        nK = (0, pK.useRef)(null),
        Xw = {
          box: (0, pK.useRef)(null),
          body: (0, pK.useRef)(null),
          lid: (0, pK.useRef)(null),
          seam: (0, pK.useRef)(null),
          character: (0, pK.useRef)(null),
          ring: (0, pK.useRef)(null),
          beam: (0, pK.useRef)(null),
          flash: (0, pK.useRef)(null),
          shake: (0, pK.useRef)(null),
          canvas: (0, pK.useRef)(null)
        };
      (0, cK.d)("paused"), (0, pK.useEffect)((() => {
        const KK = setTimeout((() => {
          kK(!0)
        }), Aw);
        return () => {
          clearTimeout(KK)
        }
      }), []), (0, pK.useEffect)((() => {
        const KK = (0, aw.b)(),
          iK = Xw.canvas.current,
          pK = iK && !KK ? new BK(iK, {
            wrap: LK,
            tier: HK,
            phone: IK
          }) : null,
          aK = () => {
            null === pK || void 0 === pK || pK.resize()
          };
        window.addEventListener("resize", aK),
          function(KK) {
            for (const wK of ["wobble", "pop", "sparkle", "sting"]) CK.soundManager.preload(OK(wK, KK))
          }(HK), fK("arrive");
        const AK = new eK({
          box: Xw.box.current,
          body: Xw.body.current,
          lid: Xw.lid.current,
          seam: Xw.seam.current,
          character: Xw.character.current,
          ring: Xw.ring.current,
          beam: Xw.beam.current,
          flash: Xw.flash.current,
          shake: Xw.shake.current
        }, {
          tier: HK,
          timeline: xK(HK),
          reducedMotion: KK,
          fx: pK,
          onPhase: fK,
          onOpened: () => {
            var KK;
            gK || ((0, rK.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: JK
            }), null === (KK = wK.onOpened) || void 0 === KK || KK.call(wK))
          }
        });
        return nK.current = AK, AK.arrive(), () => {
          window.removeEventListener("resize", aK), AK.dispose(), pK && (! function(KK) {
            if (KK.frameMs.length < 10) return;
            const wK = [...KK.frameMs].sort(((KK, wK) => KK - wK)),
              iK = {
                frames: wK.length,
                medianFps: Math.round(1e3 / Math.max(wK[Math.floor(wK.length / 2)], 1)),
                p95FrameMs: Math.round(wK[Math.floor(.95 * wK.length)])
              };
            window.giftOpeningFrames = iK, console.info("[gift-opening] frames", iK)
          }(pK), pK.stop())
        }
      }), [ZK]);
      const Vw = () => {
          (0, qK.e)(wK)
        },
        rw = () => {
          var KK;
          gK || (0, rK.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${JK}:${dK}`
          }), null === (KK = nK.current) || void 0 === KK || KK.skip()
        },
        Qw = SK || EK,
        Ww = "arrive" === dK || "wait" === dK || "charge" === dK,
        Uw = "charge" === dK || "reveal" === dK || "card" === dK || "wait" === dK && Qw,
        vw = {
          "--gift-tier": yK[HK]
        };
      return (0, PK.jsx)(WK.b, {
        className: "GiftOpeningScreen",
        close: "done" === dK ? Vw : Uw ? rw : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, PK.jsxs)("div", {
          className: AK()("GiftOpening", `GiftOpeningTier${HK}`, `GiftOpeningPhase_${dK}`),
          style: vw,
          ref: Xw.shake,
          children: [(0, PK.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, PK.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, PK.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, PK.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Xw.beam
            }), (0, PK.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Xw.character,
              children: [(0, PK.jsx)(jK.d, {
                ref: lK,
                framing: "store",
                owner: "other",
                turntableFromYaw: Ww ? null : QK.d.store.yaw,
                onReady: () => {
                  var KK, wK;
                  null === (KK = lK.current) || void 0 === KK || KK.resetCamera(), null === (wK = lK.current) || void 0 === wK || wK.setAllCosmetics(MK.cosmetics)
                },
                onDrawn: () => {
                  mK(!0)
                },
                onSetupFailed: () => {
                  GK(!0)
                }
              }), !Ww && TK && (0, PK.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, PK.jsx)(tK.b, {
                  cosmetics: MK.cosmetics
                })
              }), MK.badge && (0, PK.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === MK.badge ? (0, PK.jsx)(sK.n, {}) : (0, PK.jsx)(vK.b, {
                  name: "bolt"
                })
              })]
            }), (0, PK.jsx)(YK, {
              wrap: LK,
              className: AK()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === dK
              }),
              rootRef: Xw.box,
              bodyRef: Xw.body,
              lidRef: Xw.lid,
              seamRef: Xw.seam
            }), (0, PK.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Xw.ring
            })]
          }), (0, PK.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Xw.canvas
          }), (0, PK.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Xw.flash
          }), Ww && (0, PK.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, PK.jsx)("div", {
              className: "SmallTextBold",
              children: iK("giftOpening:sentYou", {
                name: uK.senderName
              })
            }), (0, PK.jsx)(NK, {
              gift: uK
            })]
          }), "wait" === dK && Qw && (0, PK.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: iK("giftOpening:tapToOpen")
          }), (0, PK.jsx)(hK, {
            gift: uK,
            shown: "card" === dK || "done" === dK
          }), "done" !== dK && (0, PK.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": iK("giftOpening:tapToOpen"),
            onClick: () => {
              var KK;
              ("wait" !== dK || Qw) && (null === (KK = nK.current) || void 0 === KK || KK.tap())
            }
          }), Uw && (0, PK.jsxs)(UK.h, {
            className: "GiftOpeningSkip",
            onClick: rw,
            children: [iK("giftOpening:skip"), " ", (0, PK.jsx)(vK.b, {
              name: "arrow-right"
            })]
          }), "done" === dK && (0, PK.jsx)(bK, {
            gift: uK,
            preview: gK,
            analyticsValue: JK,
            onReplay: () => {
              zK(ZK + 1)
            },
            onClose: Vw
          })]
        })
      })
    }
  },
  39513: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      soundManager: () => cK,
      soundVolumes: () => tK
    });
    var pK = iK(14391),
      aK = iK(8708),
      AK = iK(14377),
      XK = iK(39517),
      VK = iK(39542),
      rK = iK(29),
      QK = iK(26),
      WK = iK(39526),
      UK = iK(14398),
      vK = iK(14400),
      sK = iK(14385),
      jK = iK(39535);
    const tK = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class RK {
      constructor(KK, wK) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new VK.h, this._volumeMultiplier.setMultiplierType("globalVolume", wK), this._howl = (0, XK.countDecodesAs)(new aK.Howl({
          src: [...(0, pK.w)(KK).src],
          pool: 15
        }), "sound")
      }
      play() {
        const KK = this._howl.play(AK.b);
        (0, AK.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), KK);
        const wK = {
          stop: () => {
            var iK;
            return null === (iK = this.liveHowl()) || void 0 === iK || iK.stop(KK), wK
          },
          fade: (iK, pK, aK) => {
            var AK;
            return null === (AK = this.liveHowl()) || void 0 === AK || AK.fade(iK, pK, aK, KK), wK
          },
          rate: iK => {
            var pK;
            return null === (pK = this.liveHowl()) || void 0 === pK || pK.rate(iK, KK), wK
          },
          setRelativeVolume: iK => {
            if (iK > 1) throw new Error("Volume should be <= 1");
            const pK = QK.e.get("soundOnFromAd") ? iK : 0,
              aK = this.liveHowl();
            return aK && (0, AK.d)(aK, Math.min(1, pK * this._volumeMultiplier.getTotalMultipliedVal()), KK), wK
          }
        };
        return wK
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, AK.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(KK) {
        this._volumeMultiplier.setMultiplierType("globalVolume", KK), this._howl.volume(KK)
      }
    }
    const cK = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rK.m.subscribe("appManagerUpdated|soundVolume", (KK => {
          for (const wK of Object.values(this.stereoSounds)) wK.setGlobalVolume(KK)
        }))
      }
      play(KK, wK) {
        const iK = this.loadSound(this.stereoSounds, KK).play();
        return iK.setRelativeVolume(wK), iK
      }
      preload(KK) {
        const wK = (0, pK.o)(KK) ? [KK] : (0, pK.z)(KK);
        if (0 === wK.length) throw new Error(`Invalid sound name ${KK} (no sound has it or starts with it)`);
        for (const iK of wK) this.loadSound(this.stereoSounds, iK)
      }
      preloadAtIdle(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vK.g;
        const iK = KK.filter((KK => !this.idlePreloads.has(KK)));
        for (const aK of iK) this.idlePreloads.add(aK);
        const pK = this.idlePreloadGeneration;
        (0, UK.c)(iK, {
          ...wK,
          VK: () => pK !== this.idlePreloadGeneration,
          fetchFile: KK => {
            this.idlePreloads.delete(KK);
            try {
              return this.preload(KK), Promise.resolve()
            } catch (wK) {
              return Promise.reject(wK)
            }
          }
        })
      }
      loadSound(KK, wK) {
        const iK = KK[wK];
        if (iK) return iK;
        const aK = this.makeSound(KK, wK);
        for (const XK of null !== (AK = (0, pK.s)(wK)) && void 0 !== AK ? AK : []) {
          var AK;
          KK[XK] || this.makeSound(KK, XK)
        }
        return aK
      }
      makeSound(KK, wK) {
        (0, sK.f)(wK);
        const iK = new RK(wK, QK.e.get("soundVolume"));
        return KK[wK] = iK, iK
      }
      freeSoundsAfterGame() {
        (0, jK.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [KK, wK] of Object.entries(this.stereoSounds)) !WK.d.has((0, pK.j)(KK)) && wK.loaded() && (wK.unloadOnceIdle(), delete this.stereoSounds[KK])
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);