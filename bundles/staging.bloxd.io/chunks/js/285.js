export const id = 285;
export const ids = [284, 285];
export const modules = {
  42895: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      GiftOpening: () => TE
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(25),
      nD = aD(2040),
      sD = aD(3814),
      ID = aD(7696),
      uD = aD(2012),
      yD = aD(1911),
      SD = aD(4904),
      CD = aD(3798),
      FD = aD(3769),
      jD = aD(1454),
      VD = aD(6767),
      eD = aD(1435);
    const bD = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function WD(DD) {
      let {
        wrap: ED,
        className: aD,
        rootRef: cD,
        bodyRef: mD,
        lidRef: TD,
        seamRef: vD
      } = DD;
      const nD = bD[ED];
      return (0, eD.jsxs)("div", {
        className: kD()("GiftBox", `GiftBoxWrap_${ED}`, aD),
        ref: cD,
        children: [(0, eD.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, eD.jsxs)("div", {
          className: "GiftBoxBody",
          ref: mD,
          children: [(0, eD.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, eD.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [nD && (0, eD.jsx)("span", {
                className: "GiftBoxPrint",
                children: nD
              }), "blocks" === ED && (0, eD.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, eD.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, eD.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, eD.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, eD.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, eD.jsxs)("div", {
              className: "GiftBoxLid",
              ref: TD,
              children: [(0, eD.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, eD.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, eD.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, eD.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, eD.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, eD.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, eD.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, eD.jsx)("div", {
            className: "GiftBoxSeam",
            ref: vD
          })]
        })]
      })
    }
    var wD = aD(7513),
      MD = aD(5888),
      AD = aD(4800);

    function PD(DD, ED) {
      const [aD] = ED.cosmeticPacks;
      return void 0 !== aD ? (0, AD.k)(aD) : ED.superDays > 0 ? DD("paymentHistory:superRankDays", {
        count: ED.superDays
      }) : ED.hyperDays > 0 ? DD("paymentHistory:hyperRankDays", {
        count: ED.hyperDays
      }) : void 0 !== ED.seasonPassLevel ? DD("paymentHistory:seasonPassLevel", {
        level: ED.seasonPassLevel
      }) : DD("paymentHistory:premiumCurrency", {
        count: ED.premiumCurrency
      })
    }

    function ND(DD) {
      var ED, aD;
      const {
        t: cD
      } = (0, TD.H)(), mD = (0, MD.i)(null !== (ED = DD.message) && void 0 !== ED ? ED : "");
      return null === mD ? null : cD(mD.key, {
        name: DD.recipientName,
        tier: null !== (aD = DD.tierLabel) && void 0 !== aD ? aD : ""
      })
    }

    function GD(DD) {
      let {
        gift: ED,
        shown: aD
      } = DD;
      const {
        t: cD
      } = (0, TD.H)(), mD = ND(ED);
      return (0, eD.jsxs)("div", {
        className: kD()("GiftOpeningCard", {
          GiftOpeningCardShown: aD
        }),
        children: [(0, eD.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: PD(cD, ED.items)
        }), null !== mD && (0, eD.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: mD
        }), (0, eD.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: ED.senderName
        })]
      })
    }

    function tD(DD) {
      let {
        gift: ED
      } = DD;
      const aD = ND(ED);
      return null === aD ? null : (0, eD.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${aD}"`
      })
    }

    function KD(DD) {
      let {
        gift: ED,
        preview: aD,
        analyticsValue: cD,
        onReplay: mD,
        onClose: kD
      } = DD;
      const {
        t: sD
      } = (0, TD.H)(), {
        gameState: ID
      } = (0, vD.n)(["gameState"]), SD = !aD && ED.items.cosmeticPacks.length > 0 && !(0, vD.g)(ID);
      return (0, eD.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [aD && (0, eD.jsxs)(uD.h, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: mD,
          children: [(0, eD.jsx)(yD.e, {
            name: "rotate-right"
          }), " ", sD("giftOpening:replay")]
        }), SD && (0, eD.jsx)(uD.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, nD.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: cD
            }), (0, AD.u)(), kD()
          },
          children: sD("general:customize")
        }), (0, eD.jsx)(uD.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !SD,
          touchPressOn: "pointerup",
          onClick: kD,
          children: sD(aD ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var HD = aD(39774);
    const QD = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      rD = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      qD = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function BD(DD, ED) {
      return "sting" === DD ? QD[ED] : rD[DD]
    }

    function JD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        HD.soundManager.play(BD(DD, ED), qD[DD]).rate(Math.pow(2, 2 * aD / 12))
      } catch (cD) {
        console.warn("[gift-opening] a sound failed to play", cD)
      }
    }
    const RD = "cubic-bezier(0.22, 1, 0.36, 1)";
    class XD {
      constructor(DD, ED) {
        this.parts = DD, this.options = ED, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(DD) {
        this.phase = DD, this.options.onPhase(DD)
      }
      at(DD, ED) {
        this.timers.push(setTimeout(ED, DD))
      }
      animate(DD, ED, aD) {
        this.animations.push(DD.animate(ED, {
          fill: "forwards",
          ...aD
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: DD,
          reducedMotion: ED
        } = this.options, aD = ED ? [{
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
        this.animate(this.parts.body, aD, {
          duration: ED ? 200 : DD.arriveMs,
          fill: "none"
        }), this.at(ED ? 200 : DD.arriveMs, (() => {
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
        }), JD("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: DD,
          tier: ED,
          fx: aD
        } = this.options;
        this.setPhase("charge");
        const cD = DD.wobbles,
          mD = DD.burstAt,
          kD = (DD.chargeMs - 80) / cD.length,
          TD = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / mD
          }];
        cD.forEach(((DD, aD) => {
          const cD = 80 + aD * kD;
          TD.push({
            transform: `rotate(${DD}deg) translateX(${.3*DD}px)`,
            offset: (cD + .3 * kD) / mD
          }), TD.push({
            transform: `rotate(${-DD}deg) translateX(${.3*-DD}px)`,
            offset: (cD + .75 * kD) / mD
          }), this.at(cD, (() => {
            JD("wobble", ED, aD)
          }))
        })), TD.push({
          transform: "rotate(0deg)",
          offset: DD.chargeMs / mD
        }), TD.push({
          transform: "scale(1.12, 0.84)",
          offset: (DD.chargeMs + 40) / mD
        }), TD.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, TD, {
          duration: mD
        });
        const vD = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        cD.forEach(((DD, ED) => {
          const aD = (ED + 1) / (cD.length + .5);
          vD.push({
            opacity: aD,
            transform: `translate(-50%, -50%) scale(${.7+.5*aD})`,
            offset: (80 + (ED + 1) * kD) / mD
          })
        })), vD.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, vD, {
          duration: mD,
          easing: "linear"
        });
        const nD = this.parts.box.querySelector(".GiftBoxCracks");
        nD && this.animate(nD, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: mD,
          easing: "steps(3, end)"
        });
        const {
          x: sD,
          y: ID
        } = this.boxCentre();
        null === aD || void 0 === aD || aD.charge(sD, ID, DD.chargeMs), this.at(mD, (() => {
          this.burst(mD)
        }))
      }
      boxCentre() {
        const DD = this.parts.box.getBoundingClientRect();
        return {
          x: DD.left + DD.width / 2,
          y: DD.top + .45 * DD.height,
          floorY: DD.bottom
        }
      }
      burst(DD) {
        const {
          timeline: ED,
          tier: aD,
          fx: cD
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const mD = ED => Math.max(0, ED - DD),
          kD = {
            duration: 620,
            easing: RD
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], kD);
        for (const sD of this.parts.lid.querySelectorAll(":scope > *")) this.animate(sD, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], kD);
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
            easing: RD
          }), ED.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: ED.flashAlpha,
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
            easing: RD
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
            easing: RD
          }), ED.kickPx > 0) {
          const DD = ED.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${DD}px, ${-DD}px)`
          }, {
            transform: `translate(${.7*-DD}px, ${.5*DD}px)`
          }, {
            transform: `translate(${.4*DD}px, ${.3*DD}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        JD("pop", aD), JD("sparkle", aD, 2);
        const {
          x: TD,
          y: vD,
          floorY: nD
        } = this.boxCentre();
        null === cD || void 0 === cD || cD.burst(TD, vD, ED.burstParticles, nD), this.at(mD(ED.revealAt), (() => {
          this.reveal()
        })), this.at(mD(ED.cardAt), (() => {
          this.setPhase("card")
        })), this.at(mD(ED.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: DD,
          tier: ED,
          fx: aD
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
          easing: RD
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
        }), JD("sting", ED), null === aD || void 0 === aD || aD.linger(this.boxCentre().x, DD.buttonsAt - DD.revealAt + 1500, DD.rain)
      }
      skip() {
        var DD;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (DD = this.options.fx) || void 0 === DD || DD.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const DD of this.animations) DD.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const DD of this.timers) clearTimeout(DD);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var oD = aD(5896);
    const LD = {
      2: 500,
      3: 1200
    };
    const xD = {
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

    function iD(DD) {
      const ED = xD[DD];
      return {
        ...ED,
        burstAt: ED.chargeMs + ED.hitStopMs
      }
    }
    const zD = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function fD(DD, ED, aD) {
      const cD = document.createElement("canvas"),
        mD = Math.ceil(DD * ED);
      cD.width = mD, cD.height = mD;
      const kD = cD.getContext("2d");
      return kD && aD(kD, mD), {
        image: cD
      }
    }

    function lD(DD, ED) {
      return fD(16, ED, ((ED, aD) => {
        ED.fillStyle = DD, ED.fillRect(.3 * aD, 0, .4 * aD, aD)
      }))
    }

    function hD(DD, ED, aD) {
      return fD(14, aD, ((aD, cD) => {
        aD.fillStyle = ED, aD.fillRect(0, 0, cD, cD), aD.fillStyle = DD, aD.fillRect(0, 0, cD, .35 * cD)
      }))
    }

    function YD(DD, ED) {
      return fD(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, ED, ((ED, aD) => {
        const cD = aD / 2;
        ED.fillStyle = DD, ED.beginPath();
        for (let DD = 0; DD < 10; DD++) {
          const aD = DD % 2 === 0 ? cD : .45 * cD,
            mD = -Math.PI / 2 + DD * Math.PI / 5;
          ED.lineTo(cD + Math.cos(mD) * aD, cD + Math.sin(mD) * aD)
        }
        ED.closePath(), ED.fill()
      }))
    }

    function UD(DD, ED) {
      return fD(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, ED, ((ED, aD) => {
        const cD = ED.createRadialGradient(aD / 2, aD / 2, 0, aD / 2, aD / 2, aD / 2);
        cD.addColorStop(0, "rgba(255,255,255,1)"), cD.addColorStop(.25, DD), cD.addColorStop(1, "rgba(0,0,0,0)"), ED.fillStyle = cD, ED.fillRect(0, 0, aD, aD)
      }))
    }
    const pD = {
      classic: DD => [lD("#e63946", DD), lD("#ffffff", DD), lD("#ffd166", DD), lD("#2a9d8f", DD), YD("#ffd166", DD, 14)],
      blocks: DD => [hD("#6abe30", "#8a5a33", DD), hD("#8a5a33", "#6d4426", DD), hD("#9da3a6", "#7b8083", DD), hD("#7ff3f0", "#3fb7c0", DD)],
      sweater: DD => [UD("#ffffff", DD, 18), UD("#dff3ff", DD, 12), YD("#ffffff", DD, 12)],
      festive: DD => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((ED => function(DD, ED) {
        return fD(26, ED, ((ED, aD) => {
          ED.font = `${Math.round(.8*aD)}px sans-serif`, ED.textAlign = "center", ED.textBaseline = "middle", ED.fillText(DD, aD / 2, aD / 2 + .05 * aD)
        }))
      }(ED, DD)))
    };
    const gD = {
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

    function ZD(DD) {
      let [ED, aD] = DD;
      return ED + Math.random() * (aD - ED)
    }

    function OD(DD) {
      return DD[Math.floor(Math.random() * DD.length)]
    }
    class dD {
      constructor(DD, ED) {
        var aD, cD, mD;
        this.canvas = DD, this.options = ED, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.My = DD => {
          const ED = Math.min(DD - this.lastAt, 50);
          this.lastAt = DD, this.spawnLingering(ED), this.step(ED), this.draw();
          const aD = DD < this.embersUntil || DD < this.rainUntil;
          this.frame = this.particles.length > 0 || aD ? requestAnimationFrame(this.My) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = DD.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, ED.phone ? 1.5 : 2), this.sprites = (aD = ED.wrap, cD = zD[ED.tier], mD = this.scale, {
          burst: pD[aD](mD),
          spark: UD(cD, mD),
          rain: [YD("#ffc83d", mD, 16), lD("#ffc83d", mD), lD("#fff1b8", mD)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: DD,
          clientHeight: ED
        } = this.canvas;
        this.canvas.width = Math.round(DD * this.scale), this.canvas.height = Math.round(ED * this.scale)
      }
      count(DD) {
        return Math.round(this.options.phone ? DD / 2 : DD)
      }
      add(DD) {
        this.particles.push({
          motion: "fall",
          mF: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: DD.x,
          fromY: DD.y,
          toX: DD.x,
          toY: DD.y,
          floorY: 1 / 0,
          additive: !1,
          ...DD,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(DD, ED, aD) {
        for (let cD = 0; cD < this.count(18 + 8 * this.options.tier); cD++) {
          const cD = Math.random() * Math.PI * 2,
            mD = ZD([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: DD,
            y: ED,
            fromX: DD + Math.cos(cD) * mD,
            fromY: ED + Math.sin(cD) * mD,
            size: ZD([.5, 1]),
            lifeMs: aD * ZD([.55, 1]),
            additive: !0
          })
        }
      }
      burst(DD, ED, aD, cD) {
        const mD = gD[this.options.wrap];
        for (let kD = 0; kD < this.count(aD); kD++) {
          const aD = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            kD = ZD(mD.speed);
          this.add({
            sprite: OD(this.sprites.burst),
            x: DD + 30 * (Math.random() - .5),
            y: ED,
            mF: Math.cos(aD) * kD,
            vy: Math.sin(aD) * kD,
            gravity: mD.gravity,
            drag: mD.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: mD.flutter ? ZD([8, 16]) : 0,
            size: ZD([.7, 1.15]),
            lifeMs: ZD(mD.lifeMs),
            floorY: mD.bounce ? cD : 1 / 0
          })
        }
        for (let kD = 0; kD < this.count(16 + 8 * this.options.tier); kD++) {
          const aD = Math.random() * Math.PI * 2,
            cD = ZD([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: DD,
            y: ED,
            mF: Math.cos(aD) * cD,
            vy: Math.sin(aD) * cD,
            gravity: 200,
            drag: .05,
            size: ZD([.4, .9]),
            lifeMs: ZD([350, 700]),
            additive: !0
          })
        }
      }
      linger(DD, ED, aD) {
        const cD = performance.now();
        this.embersX = DD, this.embersUntil = cD + ED, this.rainUntil = aD ? cD + Math.min(ED, 1800) : 0, this.wake()
      }
      spawnLingering(DD) {
        const {
          clientWidth: ED,
          clientHeight: aD
        } = this.canvas, cD = performance.now(), mD = (cD < this.embersUntil ? this.count(14) : 0) + (cD < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += mD * DD / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, cD < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: OD(this.sprites.rain),
          x: Math.random() * ED,
          y: -20,
          mF: 60 * (Math.random() - .5),
          vy: ZD([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: ZD([6, 12]),
          size: ZD([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(ED, 420),
          y: aD * ZD([.55, .8]),
          mF: 20 * (Math.random() - .5),
          vy: -ZD([30, 70]),
          drag: .6,
          size: ZD([.3, .6]),
          lifeMs: ZD([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var DD;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (DD = this.context) || void 0 === DD || DD.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.My), this.canvas.style.visibility = "visible")
      }
      step(DD) {
        const ED = DD / 1e3;
        let aD = 0;
        for (const cD of this.particles)
          if (cD.ageMs += DD, !(cD.ageMs >= cD.lifeMs)) {
            if ("converge" === cD.motion) {
              const DD = cD.ageMs / cD.lifeMs,
                ED = DD * DD * DD;
              cD.x = cD.fromX + (cD.toX - cD.fromX) * ED, cD.y = cD.fromY + (cD.toY - cD.fromY) * ED
            } else {
              const DD = Math.pow(1 - cD.drag, ED);
              cD.mF *= DD, cD.vy = cD.vy * DD + cD.gravity * ED, cD.x += cD.mF * ED, cD.y += cD.vy * ED, cD.y > cD.floorY && cD.vy > 0 && (cD.y = cD.floorY, cD.vy *= -.35, cD.mF *= .6, cD.floorY = 1 / 0)
            }
            cD.rotation += cD.spin * ED, cD.flutter += cD.flutterSpeed * ED, this.particles[aD++] = cD
          } this.particles.length = aD
      }
      draw() {
        const DD = this.context;
        if (DD) {
          DD.setTransform(1, 0, 0, 1, 0, 0), DD.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const ED of this.particles) {
            const aD = ED.ageMs / ED.lifeMs,
              cD = "converge" === ED.motion ? .35 + .65 * aD : Math.min(1, 4 * (1 - aD)),
              mD = ED.size,
              kD = Math.cos(ED.rotation) * mD,
              TD = Math.sin(ED.rotation) * mD,
              vD = 0 === ED.flutterSpeed ? 1 : Math.cos(ED.flutter);
            DD.globalAlpha = cD, DD.globalCompositeOperation = ED.additive ? "lighter" : "source-over", DD.setTransform(kD * vD, TD * vD, -TD, kD, ED.x * this.scale, ED.y * this.scale);
            const {
              image: nD
            } = ED.sprite;
            DD.drawImage(nD, -nD.width / 2, -nD.height / 2)
          }
          DD.globalAlpha = 1, DD.globalCompositeOperation = "source-over"
        }
      }
    }
    var DE = aD(4854),
      EE = aD(2132),
      aE = aD(2134),
      cE = aD(4111);
    var mE = aD(3836);
    const kE = 5e3;

    function TE(DD) {
      let {
        request: ED
      } = DD;
      const {
        t: aD
      } = (0, TD.H)(), {
        userContext: mD
      } = (0, jD.d)(), {
        gift: bD,
        preview: MD
      } = ED, {
        isTouchScreen: AD
      } = (0, vD.n)(["isTouchScreen"]), PD = function(DD) {
        var ED;
        const aD = oD.g.find((ED => ED.id === DD));
        return null !== (ED = null === aD || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : "classic"
      }(bD.wrap), ND = (QD = bD.gems) >= LD[3] ? 3 : QD >= LD[2] ? 2 : 1;
      var QD;
      const rD = `${PD}:t${ND}`,
        [qD] = (0, cD.useState)((() => function(DD, ED) {
          const [aD] = DD.cosmeticPacks;
          let cD = null;
          if ((0, DE.i)(DD) ? cD = "rank" : void 0 === aD && DD.premiumCurrency > 0 && (cD = "gems"), void 0 === aD) return {
            cosmetics: ED,
            badge: cD
          };
          const mD = (0, EE.f)(aD),
            kD = void 0 === mD ? void 0 : aE.d[mD];
          if (void 0 !== kD) return {
            cosmetics: kD.cosmetics,
            badge: cD
          };
          const TD = {
              ...ED
            },
            vD = new Set;
          for (const nD of (0, cE.j)(aD)) {
            const [DD, ED] = nD.split("|");
            vD.has(DD) || (vD.add(DD), TD[DD] = ED)
          }
          return {
            cosmetics: TD,
            badge: cD
          }
        }(bD.items, {
          ...mD.getPlayerCosmetics()
        }))),
        [JD, RD] = (0, cD.useState)("arrive"),
        [xD, fD] = (0, cD.useState)(0),
        [lD, hD] = (0, cD.useState)(!1),
        [YD, UD] = (0, cD.useState)(!1),
        [pD, gD] = (0, cD.useState)(!1),
        ZD = (0, cD.useRef)(null),
        OD = (0, cD.useRef)(null),
        TE = {
          box: (0, cD.useRef)(null),
          body: (0, cD.useRef)(null),
          lid: (0, cD.useRef)(null),
          seam: (0, cD.useRef)(null),
          character: (0, cD.useRef)(null),
          ring: (0, cD.useRef)(null),
          beam: (0, cD.useRef)(null),
          flash: (0, cD.useRef)(null),
          shake: (0, cD.useRef)(null),
          canvas: (0, cD.useRef)(null)
        };
      (0, VD.d)("paused"), (0, cD.useEffect)((() => {
        const DD = setTimeout((() => {
          gD(!0)
        }), kE);
        return () => {
          clearTimeout(DD)
        }
      }), []), (0, cD.useEffect)((() => {
        const DD = (0, mE.e)(),
          aD = TE.canvas.current,
          cD = aD && !DD ? new dD(aD, {
            wrap: PD,
            tier: ND,
            phone: AD
          }) : null,
          mD = () => {
            null === cD || void 0 === cD || cD.resize()
          };
        window.addEventListener("resize", mD),
          function(DD) {
            for (const ED of ["wobble", "pop", "sparkle", "sting"]) HD.soundManager.preload(BD(ED, DD))
          }(ND), RD("arrive");
        const kD = new XD({
          box: TE.box.current,
          body: TE.body.current,
          lid: TE.lid.current,
          seam: TE.seam.current,
          character: TE.character.current,
          ring: TE.ring.current,
          beam: TE.beam.current,
          flash: TE.flash.current,
          shake: TE.shake.current
        }, {
          tier: ND,
          timeline: iD(ND),
          reducedMotion: DD,
          fx: cD,
          onPhase: RD,
          onOpened: () => {
            var DD;
            MD || ((0, nD.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: rD
            }), null === (DD = ED.onOpened) || void 0 === DD || DD.call(ED))
          }
        });
        return OD.current = kD, kD.arrive(), () => {
          window.removeEventListener("resize", mD), kD.dispose(), cD && (! function(DD) {
            if (DD.frameMs.length < 10) return;
            const ED = [...DD.frameMs].sort(((DD, ED) => DD - ED)),
              aD = {
                frames: ED.length,
                medianFps: Math.round(1e3 / Math.max(ED[Math.floor(ED.length / 2)], 1)),
                p95FrameMs: Math.round(ED[Math.floor(.95 * ED.length)])
              };
            window.giftOpeningFrames = aD, console.info("[gift-opening] frames", aD)
          }(cD), cD.stop())
        }
      }), [xD]);
      const vE = () => {
          (0, wD.e)(ED)
        },
        nE = () => {
          var DD;
          MD || (0, nD.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${rD}:${JD}`
          }), null === (DD = OD.current) || void 0 === DD || DD.skip()
        },
        sE = lD || pD,
        IE = "arrive" === JD || "wait" === JD || "charge" === JD,
        uE = "charge" === JD || "reveal" === JD || "card" === JD || "wait" === JD && sE,
        yE = {
          "--gift-tier": zD[ND]
        };
      return (0, eD.jsx)(ID.c, {
        className: "GiftOpeningScreen",
        close: "done" === JD ? vE : uE ? nE : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, eD.jsxs)("div", {
          className: kD()("GiftOpening", `GiftOpeningTier${ND}`, `GiftOpeningPhase_${JD}`),
          style: yE,
          ref: TE.shake,
          children: [(0, eD.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, eD.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, eD.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, eD.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: TE.beam
            }), (0, eD.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: TE.character,
              children: [(0, eD.jsx)(CD.d, {
                ref: ZD,
                framing: "store",
                owner: "other",
                turntableFromYaw: IE ? null : sD.d.store.yaw,
                onReady: () => {
                  var DD, ED;
                  null === (DD = ZD.current) || void 0 === DD || DD.resetCamera(), null === (ED = ZD.current) || void 0 === ED || ED.setAllCosmetics(qD.cosmetics)
                },
                onDrawn: () => {
                  hD(!0)
                },
                onSetupFailed: () => {
                  UD(!0)
                }
              }), !IE && YD && (0, eD.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, eD.jsx)(FD.e, {
                  cosmetics: qD.cosmetics
                })
              }), qD.badge && (0, eD.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === qD.badge ? (0, eD.jsx)(SD.g, {}) : (0, eD.jsx)(yD.e, {
                  name: "bolt"
                })
              })]
            }), (0, eD.jsx)(WD, {
              wrap: PD,
              className: kD()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === JD
              }),
              rootRef: TE.box,
              bodyRef: TE.body,
              lidRef: TE.lid,
              seamRef: TE.seam
            }), (0, eD.jsx)("div", {
              className: "GiftOpeningRing",
              ref: TE.ring
            })]
          }), (0, eD.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: TE.canvas
          }), (0, eD.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: TE.flash
          }), IE && (0, eD.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, eD.jsx)("div", {
              className: "SmallTextBold",
              children: aD("giftOpening:sentYou", {
                name: bD.senderName
              })
            }), (0, eD.jsx)(tD, {
              gift: bD
            })]
          }), "wait" === JD && sE && (0, eD.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: aD("giftOpening:tapToOpen")
          }), (0, eD.jsx)(GD, {
            gift: bD,
            shown: "card" === JD || "done" === JD
          }), "done" !== JD && (0, eD.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": aD("giftOpening:tapToOpen"),
            onClick: () => {
              var DD;
              ("wait" !== JD || sE) && (null === (DD = OD.current) || void 0 === DD || DD.tap())
            }
          }), uE && (0, eD.jsxs)(uD.i, {
            className: "GiftOpeningSkip",
            onClick: nE,
            children: [aD("giftOpening:skip"), " ", (0, eD.jsx)(yD.e, {
              name: "arrow-right"
            })]
          }), "done" === JD && (0, eD.jsx)(KD, {
            gift: bD,
            preview: MD,
            analyticsValue: rD,
            onReplay: () => {
              fD(xD + 1)
            },
            onClose: vE
          })]
        })
      })
    }
  },
  39774: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      soundManager: () => VD,
      soundVolumes: () => FD
    });
    var cD = aD(14255),
      mD = aD(8652),
      kD = aD(14245),
      TD = aD(39778),
      vD = aD(39803),
      nD = aD(28),
      sD = aD(25),
      ID = aD(39785),
      uD = aD(14260),
      yD = aD(14264),
      SD = aD(14253),
      CD = aD(39794);
    const FD = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class jD {
      constructor(DD, ED) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vD.e, this._volumeMultiplier.setMultiplierType("globalVolume", ED), this._howl = (0, TD.countDecodesAs)(new mD.Howl({
          src: [...(0, cD.s)(DD).src],
          pool: 15
        }), "sound")
      }
      play(DD) {
        if (DD > 1) throw new Error("Volume should be <= 1");
        const ED = sD.d.get("soundOnFromAd") ? DD : 0,
          aD = (0, kD.c)(this._howl, Math.min(1, ED * this._volumeMultiplier.getTotalMultipliedVal())),
          cD = {
            stop: () => {
              var DD;
              return null === (DD = this.liveHowl()) || void 0 === DD || DD.stop(aD), cD
            },
            fade: (DD, ED, mD) => {
              var kD;
              return null === (kD = this.liveHowl()) || void 0 === kD || kD.fade(DD, ED, mD, aD), cD
            },
            rate: DD => {
              var ED;
              return null === (ED = this.liveHowl()) || void 0 === ED || ED.rate(DD, aD), cD
            }
          };
        return cD
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, kD.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(DD) {
        this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
      }
    }
    const VD = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, nD.l.subscribe("appManagerUpdated|soundVolume", (DD => {
          for (const ED of Object.values(this.stereoSounds)) ED.setGlobalVolume(DD)
        }))
      }
      play(DD, ED) {
        return this.loadSound(this.stereoSounds, DD).play(ED)
      }
      preload(DD) {
        const ED = (0, cD.p)(DD) ? [DD] : (0, cD.u)(DD);
        if (0 === ED.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
        for (const aD of ED) this.loadSound(this.stereoSounds, aD)
      }
      preloadAtIdle(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD.g;
        const aD = DD.filter((DD => !this.idlePreloads.has(DD)));
        for (const mD of aD) this.idlePreloads.add(mD);
        const cD = this.idlePreloadGeneration;
        (0, uD.d)(aD, {
          ...ED,
          ka: () => cD !== this.idlePreloadGeneration,
          fetchFile: DD => {
            this.idlePreloads.delete(DD);
            try {
              return this.preload(DD), Promise.resolve()
            } catch (ED) {
              return Promise.reject(ED)
            }
          }
        })
      }
      loadSound(DD, ED) {
        const aD = DD[ED];
        if (aD) return aD;
        const mD = this.makeSound(DD, ED);
        for (const TD of null !== (kD = (0, cD.r)(ED)) && void 0 !== kD ? kD : []) {
          var kD;
          DD[TD] || this.makeSound(DD, TD)
        }
        return mD
      }
      makeSound(DD, ED) {
        (0, SD.e)(ED);
        const aD = new jD(ED, sD.d.get("soundVolume"));
        return DD[ED] = aD, aD
      }
      freeSoundsAfterGame() {
        (0, CD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [DD, ED] of Object.entries(this.stereoSounds)) !ID.e.has((0, cD.l)(DD)) && ED.loaded() && (ED.unloadOnceIdle(), delete this.stereoSounds[DD])
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);