export const id = 281;
export const ids = [280, 281];
export const modules = {
  42649: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      GiftOpening: () => pf
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(20),
      rZ = QZ(1937),
      NZ = QZ(4822),
      gZ = QZ(7453),
      IZ = QZ(1909),
      CZ = QZ(1829),
      KZ = QZ(4513),
      vZ = QZ(4811),
      uZ = QZ(4500),
      qZ = QZ(1422),
      zZ = QZ(6494),
      hZ = QZ(1395);
    const oZ = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function nZ(ZZ) {
      let {
        wrap: fZ,
        className: QZ,
        rootRef: aZ,
        bodyRef: sZ,
        lidRef: pZ,
        seamRef: yZ
      } = ZZ;
      const rZ = oZ[fZ];
      return (0, hZ.jsxs)("div", {
        className: GZ()("GiftBox", `GiftBoxWrap_${fZ}`, QZ),
        ref: aZ,
        children: [(0, hZ.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, hZ.jsxs)("div", {
          className: "GiftBoxBody",
          ref: sZ,
          children: [(0, hZ.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, hZ.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [rZ && (0, hZ.jsx)("span", {
                className: "GiftBoxPrint",
                children: rZ
              }), "blocks" === fZ && (0, hZ.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, hZ.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, hZ.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, hZ.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, hZ.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, hZ.jsxs)("div", {
              className: "GiftBoxLid",
              ref: pZ,
              children: [(0, hZ.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, hZ.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, hZ.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, hZ.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, hZ.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, hZ.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, hZ.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, hZ.jsx)("div", {
            className: "GiftBoxSeam",
            ref: yZ
          })]
        })]
      })
    }
    var JZ = QZ(7220),
      cZ = QZ(5492),
      bZ = QZ(4066);

    function AZ(ZZ, fZ) {
      const [QZ] = fZ.cosmeticPacks;
      return void 0 !== QZ ? (0, bZ.i)(QZ) : fZ.superDays > 0 ? ZZ("paymentHistory:superRankDays", {
        count: fZ.superDays
      }) : fZ.hyperDays > 0 ? ZZ("paymentHistory:hyperRankDays", {
        count: fZ.hyperDays
      }) : void 0 !== fZ.seasonPassLevel ? ZZ("paymentHistory:seasonPassLevel", {
        level: fZ.seasonPassLevel
      }) : ZZ("paymentHistory:premiumCurrency", {
        count: fZ.premiumCurrency
      })
    }

    function WZ(ZZ) {
      var fZ, QZ;
      const {
        t: aZ
      } = (0, pZ.J)(), sZ = (0, cZ.h)(null !== (fZ = ZZ.message) && void 0 !== fZ ? fZ : "");
      return null === sZ ? null : aZ(sZ.key, {
        name: ZZ.recipientName,
        tier: null !== (QZ = ZZ.tierLabel) && void 0 !== QZ ? QZ : ""
      })
    }

    function SZ(ZZ) {
      let {
        gift: fZ,
        shown: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, pZ.J)(), sZ = WZ(fZ);
      return (0, hZ.jsxs)("div", {
        className: GZ()("GiftOpeningCard", {
          GiftOpeningCardShown: QZ
        }),
        children: [(0, hZ.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: AZ(aZ, fZ.items)
        }), null !== sZ && (0, hZ.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: sZ
        }), (0, hZ.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: fZ.senderName
        })]
      })
    }

    function LZ(ZZ) {
      let {
        gift: fZ
      } = ZZ;
      const QZ = WZ(fZ);
      return null === QZ ? null : (0, hZ.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${QZ}"`
      })
    }

    function eZ(ZZ) {
      let {
        gift: fZ,
        preview: QZ,
        analyticsValue: aZ,
        onReplay: sZ,
        onClose: GZ
      } = ZZ;
      const {
        t: NZ
      } = (0, pZ.J)(), {
        gameState: gZ
      } = (0, yZ.p)(["gameState"]), KZ = !QZ && fZ.items.cosmeticPacks.length > 0 && !(0, yZ.h)(gZ);
      return (0, hZ.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [QZ && (0, hZ.jsxs)(IZ.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: sZ,
          children: [(0, hZ.jsx)(CZ.d, {
            name: "rotate-right"
          }), " ", NZ("giftOpening:replay")]
        }), KZ && (0, hZ.jsx)(IZ.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, rZ.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: aZ
            }), (0, bZ.x)(), GZ()
          },
          children: NZ("general:customize")
        }), (0, hZ.jsx)(IZ.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !KZ,
          touchPressOn: "pointerup",
          onClick: GZ,
          children: NZ(QZ ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var MZ = QZ(39528);
    const XZ = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      dZ = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      EZ = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function tZ(ZZ, fZ) {
      return "sting" === ZZ ? XZ[fZ] : dZ[ZZ]
    }

    function iZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        MZ.soundManager.play(tZ(ZZ, fZ), EZ[ZZ]).rate(Math.pow(2, 2 * QZ / 12))
      } catch (aZ) {
        console.warn("[gift-opening] a sound failed to play", aZ)
      }
    }
    const HZ = "cubic-bezier(0.22, 1, 0.36, 1)";
    class PZ {
      constructor(ZZ, fZ) {
        this.parts = ZZ, this.options = fZ, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ZZ) {
        this.phase = ZZ, this.options.onPhase(ZZ)
      }
      at(ZZ, fZ) {
        this.timers.push(setTimeout(fZ, ZZ))
      }
      animate(ZZ, fZ, QZ) {
        this.animations.push(ZZ.animate(fZ, {
          fill: "forwards",
          ...QZ
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ZZ,
          reducedMotion: fZ
        } = this.options, QZ = fZ ? [{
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
        this.animate(this.parts.body, QZ, {
          duration: fZ ? 200 : ZZ.arriveMs,
          fill: "none"
        }), this.at(fZ ? 200 : ZZ.arriveMs, (() => {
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
        }), iZ("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ZZ,
          tier: fZ,
          fx: QZ
        } = this.options;
        this.setPhase("charge");
        const aZ = ZZ.wobbles,
          sZ = ZZ.burstAt,
          GZ = (ZZ.chargeMs - 80) / aZ.length,
          pZ = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / sZ
          }];
        aZ.forEach(((ZZ, QZ) => {
          const aZ = 80 + QZ * GZ;
          pZ.push({
            transform: `rotate(${ZZ}deg) translateX(${.3*ZZ}px)`,
            offset: (aZ + .3 * GZ) / sZ
          }), pZ.push({
            transform: `rotate(${-ZZ}deg) translateX(${.3*-ZZ}px)`,
            offset: (aZ + .75 * GZ) / sZ
          }), this.at(aZ, (() => {
            iZ("wobble", fZ, QZ)
          }))
        })), pZ.push({
          transform: "rotate(0deg)",
          offset: ZZ.chargeMs / sZ
        }), pZ.push({
          transform: "scale(1.12, 0.84)",
          offset: (ZZ.chargeMs + 40) / sZ
        }), pZ.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, pZ, {
          duration: sZ
        });
        const yZ = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        aZ.forEach(((ZZ, fZ) => {
          const QZ = (fZ + 1) / (aZ.length + .5);
          yZ.push({
            opacity: QZ,
            transform: `translate(-50%, -50%) scale(${.7+.5*QZ})`,
            offset: (80 + (fZ + 1) * GZ) / sZ
          })
        })), yZ.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, yZ, {
          duration: sZ,
          easing: "linear"
        });
        const rZ = this.parts.box.querySelector(".GiftBoxCracks");
        rZ && this.animate(rZ, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: sZ,
          easing: "steps(3, end)"
        });
        const {
          x: NZ,
          y: gZ
        } = this.boxCentre();
        null === QZ || void 0 === QZ || QZ.charge(NZ, gZ, ZZ.chargeMs), this.at(sZ, (() => {
          this.burst(sZ)
        }))
      }
      boxCentre() {
        const ZZ = this.parts.box.getBoundingClientRect();
        return {
          x: ZZ.left + ZZ.width / 2,
          y: ZZ.top + .45 * ZZ.height,
          floorY: ZZ.bottom
        }
      }
      burst(ZZ) {
        const {
          timeline: fZ,
          tier: QZ,
          fx: aZ
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const sZ = fZ => Math.max(0, fZ - ZZ),
          GZ = {
            duration: 620,
            easing: HZ
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], GZ);
        for (const NZ of this.parts.lid.querySelectorAll(":scope > *")) this.animate(NZ, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], GZ);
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
            easing: HZ
          }), fZ.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: fZ.flashAlpha,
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
            easing: HZ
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
            easing: HZ
          }), fZ.kickPx > 0) {
          const ZZ = fZ.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${ZZ}px, ${-ZZ}px)`
          }, {
            transform: `translate(${.7*-ZZ}px, ${.5*ZZ}px)`
          }, {
            transform: `translate(${.4*ZZ}px, ${.3*ZZ}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        iZ("pop", QZ), iZ("sparkle", QZ, 2);
        const {
          x: pZ,
          y: yZ,
          floorY: rZ
        } = this.boxCentre();
        null === aZ || void 0 === aZ || aZ.burst(pZ, yZ, fZ.burstParticles, rZ), this.at(sZ(fZ.revealAt), (() => {
          this.reveal()
        })), this.at(sZ(fZ.cardAt), (() => {
          this.setPhase("card")
        })), this.at(sZ(fZ.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ZZ,
          tier: fZ,
          fx: QZ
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
          easing: HZ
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
        }), iZ("sting", fZ), null === QZ || void 0 === QZ || QZ.linger(this.boxCentre().x, ZZ.buttonsAt - ZZ.revealAt + 1500, ZZ.rain)
      }
      skip() {
        var ZZ;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ZZ = this.options.fx) || void 0 === ZZ || ZZ.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const ZZ of this.animations) ZZ.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const ZZ of this.timers) clearTimeout(ZZ);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var UZ = QZ(5494);
    const kZ = {
      2: 500,
      3: 1200
    };
    const VZ = {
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

    function DZ(ZZ) {
      const fZ = VZ[ZZ];
      return {
        ...fZ,
        burstAt: fZ.chargeMs + fZ.hitStopMs
      }
    }
    const YZ = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function OZ(ZZ, fZ, QZ) {
      const aZ = document.createElement("canvas"),
        sZ = Math.ceil(ZZ * fZ);
      aZ.width = sZ, aZ.height = sZ;
      const GZ = aZ.getContext("2d");
      return GZ && QZ(GZ, sZ), {
        image: aZ
      }
    }

    function FZ(ZZ, fZ) {
      return OZ(16, fZ, ((fZ, QZ) => {
        fZ.fillStyle = ZZ, fZ.fillRect(.3 * QZ, 0, .4 * QZ, QZ)
      }))
    }

    function TZ(ZZ, fZ, QZ) {
      return OZ(14, QZ, ((QZ, aZ) => {
        QZ.fillStyle = fZ, QZ.fillRect(0, 0, aZ, aZ), QZ.fillStyle = ZZ, QZ.fillRect(0, 0, aZ, .35 * aZ)
      }))
    }

    function RZ(ZZ, fZ) {
      return OZ(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, fZ, ((fZ, QZ) => {
        const aZ = QZ / 2;
        fZ.fillStyle = ZZ, fZ.beginPath();
        for (let ZZ = 0; ZZ < 10; ZZ++) {
          const QZ = ZZ % 2 === 0 ? aZ : .45 * aZ,
            sZ = -Math.PI / 2 + ZZ * Math.PI / 5;
          fZ.lineTo(aZ + Math.cos(sZ) * QZ, aZ + Math.sin(sZ) * QZ)
        }
        fZ.closePath(), fZ.fill()
      }))
    }

    function mZ(ZZ, fZ) {
      return OZ(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, fZ, ((fZ, QZ) => {
        const aZ = fZ.createRadialGradient(QZ / 2, QZ / 2, 0, QZ / 2, QZ / 2, QZ / 2);
        aZ.addColorStop(0, "rgba(255,255,255,1)"), aZ.addColorStop(.25, ZZ), aZ.addColorStop(1, "rgba(0,0,0,0)"), fZ.fillStyle = aZ, fZ.fillRect(0, 0, QZ, QZ)
      }))
    }
    const lZ = {
      classic: ZZ => [FZ("#e63946", ZZ), FZ("#ffffff", ZZ), FZ("#ffd166", ZZ), FZ("#2a9d8f", ZZ), RZ("#ffd166", ZZ, 14)],
      blocks: ZZ => [TZ("#6abe30", "#8a5a33", ZZ), TZ("#8a5a33", "#6d4426", ZZ), TZ("#9da3a6", "#7b8083", ZZ), TZ("#7ff3f0", "#3fb7c0", ZZ)],
      sweater: ZZ => [mZ("#ffffff", ZZ, 18), mZ("#dff3ff", ZZ, 12), RZ("#ffffff", ZZ, 12)],
      festive: ZZ => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((fZ => function(ZZ, fZ) {
        return OZ(26, fZ, ((fZ, QZ) => {
          fZ.font = `${Math.round(.8*QZ)}px sans-serif`, fZ.textAlign = "center", fZ.textBaseline = "middle", fZ.fillText(ZZ, QZ / 2, QZ / 2 + .05 * QZ)
        }))
      }(fZ, ZZ)))
    };
    const xZ = {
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

    function wZ(ZZ) {
      let [fZ, QZ] = ZZ;
      return fZ + Math.random() * (QZ - fZ)
    }

    function jZ(ZZ) {
      return ZZ[Math.floor(Math.random() * ZZ.length)]
    }
    class BZ {
      constructor(ZZ, fZ) {
        var QZ, aZ, sZ;
        this.canvas = ZZ, this.options = fZ, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.oC = ZZ => {
          const fZ = Math.min(ZZ - this.lastAt, 50);
          this.lastAt = ZZ, this.spawnLingering(fZ), this.step(fZ), this.draw();
          const QZ = ZZ < this.embersUntil || ZZ < this.rainUntil;
          this.frame = this.particles.length > 0 || QZ ? requestAnimationFrame(this.oC) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ZZ.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, fZ.phone ? 1.5 : 2), this.sprites = (QZ = fZ.wrap, aZ = YZ[fZ.tier], sZ = this.scale, {
          burst: lZ[QZ](sZ),
          spark: mZ(aZ, sZ),
          rain: [RZ("#ffc83d", sZ, 16), FZ("#ffc83d", sZ), FZ("#fff1b8", sZ)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ZZ,
          clientHeight: fZ
        } = this.canvas;
        this.canvas.width = Math.round(ZZ * this.scale), this.canvas.height = Math.round(fZ * this.scale)
      }
      count(ZZ) {
        return Math.round(this.options.phone ? ZZ / 2 : ZZ)
      }
      add(ZZ) {
        this.particles.push({
          motion: "fall",
          Zq: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: ZZ.x,
          fromY: ZZ.y,
          toX: ZZ.x,
          toY: ZZ.y,
          floorY: 1 / 0,
          additive: !1,
          ...ZZ,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(ZZ, fZ, QZ) {
        for (let aZ = 0; aZ < this.count(18 + 8 * this.options.tier); aZ++) {
          const aZ = Math.random() * Math.PI * 2,
            sZ = wZ([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ZZ,
            y: fZ,
            fromX: ZZ + Math.cos(aZ) * sZ,
            fromY: fZ + Math.sin(aZ) * sZ,
            size: wZ([.5, 1]),
            lifeMs: QZ * wZ([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ZZ, fZ, QZ, aZ) {
        const sZ = xZ[this.options.wrap];
        for (let GZ = 0; GZ < this.count(QZ); GZ++) {
          const QZ = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            GZ = wZ(sZ.speed);
          this.add({
            sprite: jZ(this.sprites.burst),
            x: ZZ + 30 * (Math.random() - .5),
            y: fZ,
            Zq: Math.cos(QZ) * GZ,
            vy: Math.sin(QZ) * GZ,
            gravity: sZ.gravity,
            drag: sZ.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: sZ.flutter ? wZ([8, 16]) : 0,
            size: wZ([.7, 1.15]),
            lifeMs: wZ(sZ.lifeMs),
            floorY: sZ.bounce ? aZ : 1 / 0
          })
        }
        for (let GZ = 0; GZ < this.count(16 + 8 * this.options.tier); GZ++) {
          const QZ = Math.random() * Math.PI * 2,
            aZ = wZ([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ZZ,
            y: fZ,
            Zq: Math.cos(QZ) * aZ,
            vy: Math.sin(QZ) * aZ,
            gravity: 200,
            drag: .05,
            size: wZ([.4, .9]),
            lifeMs: wZ([350, 700]),
            additive: !0
          })
        }
      }
      linger(ZZ, fZ, QZ) {
        const aZ = performance.now();
        this.embersX = ZZ, this.embersUntil = aZ + fZ, this.rainUntil = QZ ? aZ + Math.min(fZ, 1800) : 0, this.wake()
      }
      spawnLingering(ZZ) {
        const {
          clientWidth: fZ,
          clientHeight: QZ
        } = this.canvas, aZ = performance.now(), sZ = (aZ < this.embersUntil ? this.count(14) : 0) + (aZ < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += sZ * ZZ / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, aZ < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: jZ(this.sprites.rain),
          x: Math.random() * fZ,
          y: -20,
          Zq: 60 * (Math.random() - .5),
          vy: wZ([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: wZ([6, 12]),
          size: wZ([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(fZ, 420),
          y: QZ * wZ([.55, .8]),
          Zq: 20 * (Math.random() - .5),
          vy: -wZ([30, 70]),
          drag: .6,
          size: wZ([.3, .6]),
          lifeMs: wZ([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var ZZ;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ZZ = this.context) || void 0 === ZZ || ZZ.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.oC), this.canvas.style.visibility = "visible")
      }
      step(ZZ) {
        const fZ = ZZ / 1e3;
        let QZ = 0;
        for (const aZ of this.particles)
          if (aZ.ageMs += ZZ, !(aZ.ageMs >= aZ.lifeMs)) {
            if ("converge" === aZ.motion) {
              const ZZ = aZ.ageMs / aZ.lifeMs,
                fZ = ZZ * ZZ * ZZ;
              aZ.x = aZ.fromX + (aZ.toX - aZ.fromX) * fZ, aZ.y = aZ.fromY + (aZ.toY - aZ.fromY) * fZ
            } else {
              const ZZ = Math.pow(1 - aZ.drag, fZ);
              aZ.Zq *= ZZ, aZ.vy = aZ.vy * ZZ + aZ.gravity * fZ, aZ.x += aZ.Zq * fZ, aZ.y += aZ.vy * fZ, aZ.y > aZ.floorY && aZ.vy > 0 && (aZ.y = aZ.floorY, aZ.vy *= -.35, aZ.Zq *= .6, aZ.floorY = 1 / 0)
            }
            aZ.rotation += aZ.spin * fZ, aZ.flutter += aZ.flutterSpeed * fZ, this.particles[QZ++] = aZ
          } this.particles.length = QZ
      }
      draw() {
        const ZZ = this.context;
        if (ZZ) {
          ZZ.setTransform(1, 0, 0, 1, 0, 0), ZZ.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const fZ of this.particles) {
            const QZ = fZ.ageMs / fZ.lifeMs,
              aZ = "converge" === fZ.motion ? .35 + .65 * QZ : Math.min(1, 4 * (1 - QZ)),
              sZ = fZ.size,
              GZ = Math.cos(fZ.rotation) * sZ,
              pZ = Math.sin(fZ.rotation) * sZ,
              yZ = 0 === fZ.flutterSpeed ? 1 : Math.cos(fZ.flutter);
            ZZ.globalAlpha = aZ, ZZ.globalCompositeOperation = fZ.additive ? "lighter" : "source-over", ZZ.setTransform(GZ * yZ, pZ * yZ, -pZ, GZ, fZ.x * this.scale, fZ.y * this.scale);
            const {
              image: rZ
            } = fZ.sprite;
            ZZ.drawImage(rZ, -rZ.width / 2, -rZ.height / 2)
          }
          ZZ.globalAlpha = 1, ZZ.globalCompositeOperation = "source-over"
        }
      }
    }
    var Zf = QZ(4446),
      ff = QZ(2010),
      Qf = QZ(2017),
      af = QZ(3344);
    var sf = QZ(4844);
    const Gf = 5e3;

    function pf(ZZ) {
      let {
        request: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, pZ.J)(), {
        userContext: sZ
      } = (0, qZ.d)(), {
        gift: oZ,
        preview: cZ
      } = fZ, {
        isTouchScreen: bZ
      } = (0, yZ.p)(["isTouchScreen"]), AZ = function(ZZ) {
        var fZ;
        const QZ = UZ.g.find((fZ => fZ.id === ZZ));
        return null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : "classic"
      }(oZ.wrap), WZ = (XZ = oZ.gems) >= kZ[3] ? 3 : XZ >= kZ[2] ? 2 : 1;
      var XZ;
      const dZ = `${AZ}:t${WZ}`,
        [EZ] = (0, aZ.useState)((() => function(ZZ, fZ) {
          const [QZ] = ZZ.cosmeticPacks;
          let aZ = null;
          if ((0, Zf.g)(ZZ) ? aZ = "rank" : void 0 === QZ && ZZ.premiumCurrency > 0 && (aZ = "gems"), void 0 === QZ) return {
            cosmetics: fZ,
            badge: aZ
          };
          const sZ = (0, ff.f)(QZ),
            GZ = void 0 === sZ ? void 0 : Qf.e[sZ];
          if (void 0 !== GZ) return {
            cosmetics: GZ.cosmetics,
            badge: aZ
          };
          const pZ = {
              ...fZ
            },
            yZ = new Set;
          for (const rZ of (0, af.j)(QZ)) {
            const [ZZ, fZ] = rZ.split("|");
            yZ.has(ZZ) || (yZ.add(ZZ), pZ[ZZ] = fZ)
          }
          return {
            cosmetics: pZ,
            badge: aZ
          }
        }(oZ.items, {
          ...sZ.getPlayerCosmetics()
        }))),
        [iZ, HZ] = (0, aZ.useState)("arrive"),
        [VZ, OZ] = (0, aZ.useState)(0),
        [FZ, TZ] = (0, aZ.useState)(!1),
        [RZ, mZ] = (0, aZ.useState)(!1),
        [lZ, xZ] = (0, aZ.useState)(!1),
        wZ = (0, aZ.useRef)(null),
        jZ = (0, aZ.useRef)(null),
        pf = {
          box: (0, aZ.useRef)(null),
          body: (0, aZ.useRef)(null),
          lid: (0, aZ.useRef)(null),
          seam: (0, aZ.useRef)(null),
          character: (0, aZ.useRef)(null),
          ring: (0, aZ.useRef)(null),
          beam: (0, aZ.useRef)(null),
          flash: (0, aZ.useRef)(null),
          shake: (0, aZ.useRef)(null),
          canvas: (0, aZ.useRef)(null)
        };
      (0, zZ.e)("paused"), (0, aZ.useEffect)((() => {
        const ZZ = setTimeout((() => {
          xZ(!0)
        }), Gf);
        return () => {
          clearTimeout(ZZ)
        }
      }), []), (0, aZ.useEffect)((() => {
        const ZZ = (0, sf.b)(),
          QZ = pf.canvas.current,
          aZ = QZ && !ZZ ? new BZ(QZ, {
            wrap: AZ,
            tier: WZ,
            phone: bZ
          }) : null,
          sZ = () => {
            null === aZ || void 0 === aZ || aZ.resize()
          };
        window.addEventListener("resize", sZ),
          function(ZZ) {
            for (const fZ of ["wobble", "pop", "sparkle", "sting"]) MZ.soundManager.preload(tZ(fZ, ZZ))
          }(WZ), HZ("arrive");
        const GZ = new PZ({
          box: pf.box.current,
          body: pf.body.current,
          lid: pf.lid.current,
          seam: pf.seam.current,
          character: pf.character.current,
          ring: pf.ring.current,
          beam: pf.beam.current,
          flash: pf.flash.current,
          shake: pf.shake.current
        }, {
          tier: WZ,
          timeline: DZ(WZ),
          reducedMotion: ZZ,
          fx: aZ,
          onPhase: HZ,
          onOpened: () => {
            var ZZ;
            cZ || ((0, rZ.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: dZ
            }), null === (ZZ = fZ.onOpened) || void 0 === ZZ || ZZ.call(fZ))
          }
        });
        return jZ.current = GZ, GZ.arrive(), () => {
          window.removeEventListener("resize", sZ), GZ.dispose(), aZ && (! function(ZZ) {
            if (ZZ.frameMs.length < 10) return;
            const fZ = [...ZZ.frameMs].sort(((ZZ, fZ) => ZZ - fZ)),
              QZ = {
                frames: fZ.length,
                medianFps: Math.round(1e3 / Math.max(fZ[Math.floor(fZ.length / 2)], 1)),
                p95FrameMs: Math.round(fZ[Math.floor(.95 * fZ.length)])
              };
            window.giftOpeningFrames = QZ, console.info("[gift-opening] frames", QZ)
          }(aZ), aZ.stop())
        }
      }), [VZ]);
      const yf = () => {
          (0, JZ.b)(fZ)
        },
        rf = () => {
          var ZZ;
          cZ || (0, rZ.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${dZ}:${iZ}`
          }), null === (ZZ = jZ.current) || void 0 === ZZ || ZZ.skip()
        },
        Nf = FZ || lZ,
        gf = "arrive" === iZ || "wait" === iZ || "charge" === iZ,
        If = "charge" === iZ || "reveal" === iZ || "card" === iZ || "wait" === iZ && Nf,
        Cf = {
          "--gift-tier": YZ[WZ]
        };
      return (0, hZ.jsx)(gZ.e, {
        className: "GiftOpeningScreen",
        close: "done" === iZ ? yf : If ? rf : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, hZ.jsxs)("div", {
          className: GZ()("GiftOpening", `GiftOpeningTier${WZ}`, `GiftOpeningPhase_${iZ}`),
          style: Cf,
          ref: pf.shake,
          children: [(0, hZ.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, hZ.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, hZ.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, hZ.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: pf.beam
            }), (0, hZ.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: pf.character,
              children: [(0, hZ.jsx)(vZ.b, {
                ref: wZ,
                framing: "store",
                owner: "other",
                turntableFromYaw: gf ? null : NZ.c.store.yaw,
                onReady: () => {
                  var ZZ, fZ;
                  null === (ZZ = wZ.current) || void 0 === ZZ || ZZ.resetCamera(), null === (fZ = wZ.current) || void 0 === fZ || fZ.setAllCosmetics(EZ.cosmetics)
                },
                onDrawn: () => {
                  TZ(!0)
                },
                onSetupFailed: () => {
                  mZ(!0)
                }
              }), !gf && RZ && (0, hZ.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, hZ.jsx)(uZ.d, {
                  cosmetics: EZ.cosmetics
                })
              }), EZ.badge && (0, hZ.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === EZ.badge ? (0, hZ.jsx)(KZ.g, {}) : (0, hZ.jsx)(CZ.d, {
                  name: "bolt"
                })
              })]
            }), (0, hZ.jsx)(nZ, {
              wrap: AZ,
              className: GZ()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === iZ
              }),
              rootRef: pf.box,
              bodyRef: pf.body,
              lidRef: pf.lid,
              seamRef: pf.seam
            }), (0, hZ.jsx)("div", {
              className: "GiftOpeningRing",
              ref: pf.ring
            })]
          }), (0, hZ.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: pf.canvas
          }), (0, hZ.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: pf.flash
          }), gf && (0, hZ.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, hZ.jsx)("div", {
              className: "SmallTextBold",
              children: QZ("giftOpening:sentYou", {
                name: oZ.senderName
              })
            }), (0, hZ.jsx)(LZ, {
              gift: oZ
            })]
          }), "wait" === iZ && Nf && (0, hZ.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: QZ("giftOpening:tapToOpen")
          }), (0, hZ.jsx)(SZ, {
            gift: oZ,
            shown: "card" === iZ || "done" === iZ
          }), "done" !== iZ && (0, hZ.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": QZ("giftOpening:tapToOpen"),
            onClick: () => {
              var ZZ;
              ("wait" !== iZ || Nf) && (null === (ZZ = jZ.current) || void 0 === ZZ || ZZ.tap())
            }
          }), If && (0, hZ.jsxs)(IZ.g, {
            className: "GiftOpeningSkip",
            onClick: rf,
            children: [QZ("giftOpening:skip"), " ", (0, hZ.jsx)(CZ.d, {
              name: "arrow-right"
            })]
          }), "done" === iZ && (0, hZ.jsx)(eZ, {
            gift: oZ,
            preview: cZ,
            analyticsValue: dZ,
            onReplay: () => {
              OZ(VZ + 1)
            },
            onClose: yf
          })]
        })
      })
    }
  },
  39528: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      soundManager: () => zZ,
      soundVolumes: () => uZ
    });
    var aZ = QZ(13968),
      sZ = QZ(8451),
      GZ = QZ(13962),
      pZ = QZ(39533),
      yZ = QZ(39577),
      rZ = QZ(23),
      NZ = QZ(20),
      gZ = QZ(39538),
      IZ = QZ(39545),
      CZ = QZ(39554),
      KZ = QZ(39564),
      vZ = QZ(39569);
    const uZ = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class qZ {
      constructor(ZZ, fZ) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yZ.e, this._volumeMultiplier.setMultiplierType("globalVolume", fZ), this._howl = (0, pZ.countDecodesAs)(new sZ.Howl({
          src: [...(0, aZ.q)(ZZ).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ZZ = this._howl.play(GZ.b);
        (0, GZ.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ZZ);
        const fZ = {
          stop: () => {
            var QZ;
            return null === (QZ = this.liveHowl()) || void 0 === QZ || QZ.stop(ZZ), fZ
          },
          fade: (QZ, aZ, sZ) => {
            var GZ;
            return null === (GZ = this.liveHowl()) || void 0 === GZ || GZ.fade(QZ, aZ, sZ, ZZ), fZ
          },
          rate: QZ => {
            var aZ;
            return null === (aZ = this.liveHowl()) || void 0 === aZ || aZ.rate(QZ, ZZ), fZ
          },
          setRelativeVolume: QZ => {
            if (QZ > 1) throw new Error("Volume should be <= 1");
            const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
              sZ = this.liveHowl();
            return sZ && (0, GZ.f)(sZ, Math.min(1, aZ * this._volumeMultiplier.getTotalMultipliedVal()), ZZ), fZ
          }
        };
        return fZ
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, GZ.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ZZ) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ZZ), this._howl.volume(ZZ)
      }
    }
    const zZ = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
          for (const fZ of Object.values(this.stereoSounds)) fZ.setGlobalVolume(ZZ)
        }))
      }
      play(ZZ, fZ) {
        const QZ = this.loadSound(this.stereoSounds, ZZ).play();
        return QZ.setRelativeVolume(fZ), QZ
      }
      preload(ZZ) {
        const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
        if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
        for (const QZ of fZ) this.loadSound(this.stereoSounds, QZ)
      }
      preloadAtIdle(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
        const QZ = ZZ.filter((ZZ => !this.idlePreloads.has(ZZ)));
        for (const sZ of QZ) this.idlePreloads.add(sZ);
        const aZ = this.idlePreloadGeneration;
        (0, IZ.b)(QZ, {
          ...fZ,
          GZ: () => aZ !== this.idlePreloadGeneration,
          fetchFile: ZZ => {
            this.idlePreloads.delete(ZZ);
            try {
              return this.preload(ZZ), Promise.resolve()
            } catch (fZ) {
              return Promise.reject(fZ)
            }
          }
        })
      }
      loadSound(ZZ, fZ) {
        const QZ = ZZ[fZ];
        if (QZ) return QZ;
        const sZ = this.makeSound(ZZ, fZ);
        for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
          var GZ;
          ZZ[pZ] || this.makeSound(ZZ, pZ)
        }
        return sZ
      }
      makeSound(ZZ, fZ) {
        (0, KZ.c)(fZ);
        const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
        return ZZ[fZ] = QZ, QZ
      }
      freeSoundsAfterGame() {
        (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);