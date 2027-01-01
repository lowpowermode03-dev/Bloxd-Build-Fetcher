export const id = 286;
export const ids = [285, 286];
export const modules = {
  42881: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      GiftOpening: () => pF
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(29),
      kC = zC(2028),
      GC = zC(3857),
      vC = zC(7836),
      pC = zC(1992),
      nC = zC(1918),
      MC = zC(5043),
      NC = zC(3846),
      iC = zC(3819),
      tC = zC(1473),
      JC = zC(4870),
      fC = zC(1449);
    const UC = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function SC(CC) {
      let {
        wrap: FC,
        className: zC,
        rootRef: IC,
        bodyRef: wC,
        lidRef: gC,
        seamRef: yC
      } = CC;
      const kC = UC[FC];
      return (0, fC.jsxs)("div", {
        className: cC()("GiftBox", `GiftBoxWrap_${FC}`, zC),
        ref: IC,
        children: [(0, fC.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, fC.jsxs)("div", {
          className: "GiftBoxBody",
          ref: wC,
          children: [(0, fC.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, fC.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [kC && (0, fC.jsx)("span", {
                className: "GiftBoxPrint",
                children: kC
              }), "blocks" === FC && (0, fC.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, fC.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, fC.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, fC.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, fC.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, fC.jsxs)("div", {
              className: "GiftBoxLid",
              ref: gC,
              children: [(0, fC.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, fC.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, fC.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, fC.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, fC.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, fC.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, fC.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, fC.jsx)("div", {
            className: "GiftBoxSeam",
            ref: yC
          })]
        })]
      })
    }
    var PC = zC(7604),
      WC = zC(5972),
      VC = zC(4947);

    function aC(CC, FC) {
      const [zC] = FC.cosmeticPacks;
      return void 0 !== zC ? (0, VC.j)(zC) : FC.superDays > 0 ? CC("paymentHistory:superRankDays", {
        count: FC.superDays
      }) : FC.hyperDays > 0 ? CC("paymentHistory:hyperRankDays", {
        count: FC.hyperDays
      }) : void 0 !== FC.seasonPassLevel ? CC("paymentHistory:seasonPassLevel", {
        level: FC.seasonPassLevel
      }) : CC("paymentHistory:premiumCurrency", {
        count: FC.premiumCurrency
      })
    }

    function HC(CC) {
      var FC, zC;
      const {
        t: IC
      } = (0, gC.D)(), wC = (0, WC.c)(null !== (FC = CC.message) && void 0 !== FC ? FC : "");
      return null === wC ? null : IC(wC.key, {
        name: CC.recipientName,
        tier: null !== (zC = CC.tierLabel) && void 0 !== zC ? zC : ""
      })
    }

    function RC(CC) {
      let {
        gift: FC,
        shown: zC
      } = CC;
      const {
        t: IC
      } = (0, gC.D)(), wC = HC(FC);
      return (0, fC.jsxs)("div", {
        className: cC()("GiftOpeningCard", {
          GiftOpeningCardShown: zC
        }),
        children: [(0, fC.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: aC(IC, FC.items)
        }), null !== wC && (0, fC.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: wC
        }), (0, fC.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: FC.senderName
        })]
      })
    }

    function OC(CC) {
      let {
        gift: FC
      } = CC;
      const zC = HC(FC);
      return null === zC ? null : (0, fC.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${zC}"`
      })
    }

    function bC(CC) {
      let {
        gift: FC,
        preview: zC,
        analyticsValue: IC,
        onReplay: wC,
        onClose: cC
      } = CC;
      const {
        t: GC
      } = (0, gC.D)(), {
        gameState: vC
      } = (0, yC.q)(["gameState"]), MC = !zC && FC.items.cosmeticPacks.length > 0 && !(0, yC.f)(vC);
      return (0, fC.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [zC && (0, fC.jsxs)(pC.h, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: wC,
          children: [(0, fC.jsx)(nC.d, {
            name: "rotate-right"
          }), " ", GC("giftOpening:replay")]
        }), MC && (0, fC.jsx)(pC.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, kC.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: IC
            }), (0, VC.t)(), cC()
          },
          children: GC("general:customize")
        }), (0, fC.jsx)(pC.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !MC,
          touchPressOn: "pointerup",
          onClick: cC,
          children: GC(zC ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var xC = zC(39734);
    const ZC = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      EC = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      QC = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function DC(CC, FC) {
      return "sting" === CC ? ZC[FC] : EC[CC]
    }

    function uC(CC) {
      for (const FC of ["wobble", "pop", "sparkle", "sting"]) xC.soundManager.preload(DC(FC, CC))
    }

    function qC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        xC.soundManager.play(DC(CC, FC), QC[CC]).rate(Math.pow(2, 2 * zC / 12))
      } catch (IC) {
        console.warn("[gift-opening] a sound failed to play", IC)
      }
    }
    const dC = "cubic-bezier(0.22, 1, 0.36, 1)";
    class hC {
      constructor(CC, FC) {
        this.parts = CC, this.options = FC, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(CC) {
        this.phase = CC, this.options.onPhase(CC)
      }
      at(CC, FC) {
        this.timers.push(setTimeout(FC, CC))
      }
      animate(CC, FC, zC) {
        this.animations.push(CC.animate(FC, {
          fill: "forwards",
          ...zC
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: CC,
          reducedMotion: FC
        } = this.options, zC = FC ? [{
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
        this.animate(this.parts.body, zC, {
          duration: FC ? 200 : CC.arriveMs,
          fill: "none"
        }), this.at(FC ? 200 : CC.arriveMs, (() => {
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
        }), qC("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: CC,
          tier: FC,
          fx: zC
        } = this.options;
        this.setPhase("charge");
        const IC = CC.wobbles,
          wC = CC.burstAt,
          cC = (CC.chargeMs - 80) / IC.length,
          gC = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / wC
          }];
        IC.forEach(((CC, zC) => {
          const IC = 80 + zC * cC;
          gC.push({
            transform: `rotate(${CC}deg) translateX(${.3*CC}px)`,
            offset: (IC + .3 * cC) / wC
          }), gC.push({
            transform: `rotate(${-CC}deg) translateX(${.3*-CC}px)`,
            offset: (IC + .75 * cC) / wC
          }), this.at(IC, (() => {
            qC("wobble", FC, zC)
          }))
        })), gC.push({
          transform: "rotate(0deg)",
          offset: CC.chargeMs / wC
        }), gC.push({
          transform: "scale(1.12, 0.84)",
          offset: (CC.chargeMs + 40) / wC
        }), gC.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, gC, {
          duration: wC
        });
        const yC = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        IC.forEach(((CC, FC) => {
          const zC = (FC + 1) / (IC.length + .5);
          yC.push({
            opacity: zC,
            transform: `translate(-50%, -50%) scale(${.7+.5*zC})`,
            offset: (80 + (FC + 1) * cC) / wC
          })
        })), yC.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, yC, {
          duration: wC,
          easing: "linear"
        });
        const kC = this.parts.box.querySelector(".GiftBoxCracks");
        kC && this.animate(kC, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: wC,
          easing: "steps(3, end)"
        });
        const {
          x: GC,
          y: vC
        } = this.boxCentre();
        null === zC || void 0 === zC || zC.charge(GC, vC, CC.chargeMs), this.at(wC, (() => {
          this.burst(wC)
        }))
      }
      boxCentre() {
        const CC = this.parts.box.getBoundingClientRect();
        return {
          x: CC.left + CC.width / 2,
          y: CC.top + .45 * CC.height,
          floorY: CC.bottom
        }
      }
      burst(CC) {
        const {
          timeline: FC,
          tier: zC,
          fx: IC
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const wC = FC => Math.max(0, FC - CC),
          cC = {
            duration: 620,
            easing: dC
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], cC);
        for (const GC of this.parts.lid.querySelectorAll(":scope > *")) this.animate(GC, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], cC);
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
            easing: dC
          }), FC.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: FC.flashAlpha,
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
            easing: dC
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
            easing: dC
          }), FC.kickPx > 0) {
          const CC = FC.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${CC}px, ${-CC}px)`
          }, {
            transform: `translate(${.7*-CC}px, ${.5*CC}px)`
          }, {
            transform: `translate(${.4*CC}px, ${.3*CC}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        qC("pop", zC), qC("sparkle", zC, 2);
        const {
          x: gC,
          y: yC,
          floorY: kC
        } = this.boxCentre();
        null === IC || void 0 === IC || IC.burst(gC, yC, FC.burstParticles, kC), this.at(wC(FC.revealAt), (() => {
          this.reveal()
        })), this.at(wC(FC.cardAt), (() => {
          this.setPhase("card")
        })), this.at(wC(FC.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: CC,
          tier: FC,
          fx: zC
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
          easing: dC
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
        }), qC("sting", FC), null === zC || void 0 === zC || zC.linger(this.boxCentre().x, CC.buttonsAt - CC.revealAt + 1500, CC.rain)
      }
      skip() {
        var CC;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (CC = this.options.fx) || void 0 === CC || CC.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const CC of this.animations) CC.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const CC of this.timers) clearTimeout(CC);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var TC = zC(5979);
    const BC = {
      2: 500,
      3: 1200
    };
    const XC = {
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

    function mC(CC) {
      const FC = XC[CC];
      return {
        ...FC,
        burstAt: FC.chargeMs + FC.hitStopMs
      }
    }
    const LC = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function lC(CC) {
      var FC;
      const zC = TC.k.find((FC => FC.id === CC));
      return null !== (FC = null === zC || void 0 === zC ? void 0 : zC.id) && void 0 !== FC ? FC : "classic"
    }

    function eC(CC, FC, zC) {
      const IC = document.createElement("canvas"),
        wC = Math.ceil(CC * FC);
      IC.width = wC, IC.height = wC;
      const cC = IC.getContext("2d");
      return cC && zC(cC, wC), {
        image: IC
      }
    }

    function sC(CC, FC) {
      return eC(16, FC, ((FC, zC) => {
        FC.fillStyle = CC, FC.fillRect(.3 * zC, 0, .4 * zC, zC)
      }))
    }

    function jC(CC, FC, zC) {
      return eC(14, zC, ((zC, IC) => {
        zC.fillStyle = FC, zC.fillRect(0, 0, IC, IC), zC.fillStyle = CC, zC.fillRect(0, 0, IC, .35 * IC)
      }))
    }

    function KC(CC, FC) {
      return eC(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, FC, ((FC, zC) => {
        const IC = zC / 2;
        FC.fillStyle = CC, FC.beginPath();
        for (let CC = 0; CC < 10; CC++) {
          const zC = CC % 2 === 0 ? IC : .45 * IC,
            wC = -Math.PI / 2 + CC * Math.PI / 5;
          FC.lineTo(IC + Math.cos(wC) * zC, IC + Math.sin(wC) * zC)
        }
        FC.closePath(), FC.fill()
      }))
    }

    function YC(CC, FC) {
      return eC(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, FC, ((FC, zC) => {
        const IC = FC.createRadialGradient(zC / 2, zC / 2, 0, zC / 2, zC / 2, zC / 2);
        IC.addColorStop(0, "rgba(255,255,255,1)"), IC.addColorStop(.25, CC), IC.addColorStop(1, "rgba(0,0,0,0)"), FC.fillStyle = IC, FC.fillRect(0, 0, zC, zC)
      }))
    }

    function rC(CC, FC) {
      return eC(26, FC, ((FC, zC) => {
        FC.font = `${Math.round(.8*zC)}px sans-serif`, FC.textAlign = "center", FC.textBaseline = "middle", FC.fillText(CC, zC / 2, zC / 2 + .05 * zC)
      }))
    }
    const AC = {
      classic: CC => [sC("#e63946", CC), sC("#ffffff", CC), sC("#ffd166", CC), sC("#2a9d8f", CC), KC("#ffd166", CC, 14)],
      blocks: CC => [jC("#6abe30", "#8a5a33", CC), jC("#8a5a33", "#6d4426", CC), jC("#9da3a6", "#7b8083", CC), jC("#7ff3f0", "#3fb7c0", CC)],
      sweater: CC => [YC("#ffffff", CC, 18), YC("#dff3ff", CC, 12), KC("#ffffff", CC, 12)],
      festive: CC => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((FC => rC(FC, CC)))
    };
    const oC = {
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

    function CF(CC) {
      let [FC, zC] = CC;
      return FC + Math.random() * (zC - FC)
    }

    function FF(CC) {
      return CC[Math.floor(Math.random() * CC.length)]
    }
    class zF {
      constructor(CC, FC) {
        var zC, IC, wC;
        this.canvas = CC, this.options = FC, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.tn = CC => {
          const FC = Math.min(CC - this.lastAt, 50);
          this.lastAt = CC, this.spawnLingering(FC), this.step(FC), this.draw();
          const zC = CC < this.embersUntil || CC < this.rainUntil;
          this.frame = this.particles.length > 0 || zC ? requestAnimationFrame(this.tn) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = CC.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, FC.phone ? 1.5 : 2), this.sprites = (zC = FC.wrap, IC = LC[FC.tier], wC = this.scale, {
          burst: AC[zC](wC),
          spark: YC(IC, wC),
          rain: [KC("#ffc83d", wC, 16), sC("#ffc83d", wC), sC("#fff1b8", wC)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: CC,
          clientHeight: FC
        } = this.canvas;
        this.canvas.width = Math.round(CC * this.scale), this.canvas.height = Math.round(FC * this.scale)
      }
      count(CC) {
        return Math.round(this.options.phone ? CC / 2 : CC)
      }
      add(CC) {
        this.particles.push({
          motion: "fall",
          gJ: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: CC.x,
          fromY: CC.y,
          toX: CC.x,
          toY: CC.y,
          floorY: 1 / 0,
          additive: !1,
          ...CC,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(CC, FC, zC) {
        for (let IC = 0; IC < this.count(18 + 8 * this.options.tier); IC++) {
          const IC = Math.random() * Math.PI * 2,
            wC = CF([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: CC,
            y: FC,
            fromX: CC + Math.cos(IC) * wC,
            fromY: FC + Math.sin(IC) * wC,
            size: CF([.5, 1]),
            lifeMs: zC * CF([.55, 1]),
            additive: !0
          })
        }
      }
      burst(CC, FC, zC, IC) {
        const wC = oC[this.options.wrap];
        for (let cC = 0; cC < this.count(zC); cC++) {
          const zC = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            cC = CF(wC.speed);
          this.add({
            sprite: FF(this.sprites.burst),
            x: CC + 30 * (Math.random() - .5),
            y: FC,
            gJ: Math.cos(zC) * cC,
            vy: Math.sin(zC) * cC,
            gravity: wC.gravity,
            drag: wC.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: wC.flutter ? CF([8, 16]) : 0,
            size: CF([.7, 1.15]),
            lifeMs: CF(wC.lifeMs),
            floorY: wC.bounce ? IC : 1 / 0
          })
        }
        for (let cC = 0; cC < this.count(16 + 8 * this.options.tier); cC++) {
          const zC = Math.random() * Math.PI * 2,
            IC = CF([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: CC,
            y: FC,
            gJ: Math.cos(zC) * IC,
            vy: Math.sin(zC) * IC,
            gravity: 200,
            drag: .05,
            size: CF([.4, .9]),
            lifeMs: CF([350, 700]),
            additive: !0
          })
        }
      }
      linger(CC, FC, zC) {
        const IC = performance.now();
        this.embersX = CC, this.embersUntil = IC + FC, this.rainUntil = zC ? IC + Math.min(FC, 1800) : 0, this.wake()
      }
      spawnLingering(CC) {
        const {
          clientWidth: FC,
          clientHeight: zC
        } = this.canvas, IC = performance.now(), wC = (IC < this.embersUntil ? this.count(14) : 0) + (IC < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += wC * CC / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, IC < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: FF(this.sprites.rain),
          x: Math.random() * FC,
          y: -20,
          gJ: 60 * (Math.random() - .5),
          vy: CF([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: CF([6, 12]),
          size: CF([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(FC, 420),
          y: zC * CF([.55, .8]),
          gJ: 20 * (Math.random() - .5),
          vy: -CF([30, 70]),
          drag: .6,
          size: CF([.3, .6]),
          lifeMs: CF([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var CC;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (CC = this.context) || void 0 === CC || CC.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.tn), this.canvas.style.visibility = "visible")
      }
      step(CC) {
        const FC = CC / 1e3;
        let zC = 0;
        for (const IC of this.particles)
          if (IC.ageMs += CC, !(IC.ageMs >= IC.lifeMs)) {
            if ("converge" === IC.motion) {
              const CC = IC.ageMs / IC.lifeMs,
                FC = CC * CC * CC;
              IC.x = IC.fromX + (IC.toX - IC.fromX) * FC, IC.y = IC.fromY + (IC.toY - IC.fromY) * FC
            } else {
              const CC = Math.pow(1 - IC.drag, FC);
              IC.gJ *= CC, IC.vy = IC.vy * CC + IC.gravity * FC, IC.x += IC.gJ * FC, IC.y += IC.vy * FC, IC.y > IC.floorY && IC.vy > 0 && (IC.y = IC.floorY, IC.vy *= -.35, IC.gJ *= .6, IC.floorY = 1 / 0)
            }
            IC.rotation += IC.spin * FC, IC.flutter += IC.flutterSpeed * FC, this.particles[zC++] = IC
          } this.particles.length = zC
      }
      draw() {
        const CC = this.context;
        if (CC) {
          CC.setTransform(1, 0, 0, 1, 0, 0), CC.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const FC of this.particles) {
            const zC = FC.ageMs / FC.lifeMs,
              IC = "converge" === FC.motion ? .35 + .65 * zC : Math.min(1, 4 * (1 - zC)),
              wC = FC.size,
              cC = Math.cos(FC.rotation) * wC,
              gC = Math.sin(FC.rotation) * wC,
              yC = 0 === FC.flutterSpeed ? 1 : Math.cos(FC.flutter);
            CC.globalAlpha = IC, CC.globalCompositeOperation = FC.additive ? "lighter" : "source-over", CC.setTransform(cC * yC, gC * yC, -gC, cC, FC.x * this.scale, FC.y * this.scale);
            const {
              image: kC
            } = FC.sprite;
            CC.drawImage(kC, -kC.width / 2, -kC.height / 2)
          }
          CC.globalAlpha = 1, CC.globalCompositeOperation = "source-over"
        }
      }
    }
    var IF = zC(5003),
      wF = zC(2121),
      cF = zC(2124),
      gF = zC(4177);

    function yF(CC, FC) {
      const [zC] = CC.cosmeticPacks;
      let IC = null;
      if ((0, IF.c)(CC) ? IC = "rank" : void 0 === zC && CC.premiumCurrency > 0 && (IC = "gems"), void 0 === zC) return {
        cosmetics: FC,
        badge: IC
      };
      const wC = (0, wF.f)(zC),
        cC = void 0 === wC ? void 0 : cF.c[wC];
      if (void 0 !== cC) return {
        cosmetics: cC.cosmetics,
        badge: IC
      };
      const gC = {
          ...FC
        },
        yC = new Set;
      for (const kC of (0, gF.i)(zC)) {
        const [CC, FC] = kC.split("|");
        yC.has(CC) || (yC.add(CC), gC[CC] = FC)
      }
      return {
        cosmetics: gC,
        badge: IC
      }
    }
    var kF = zC(3872);
    const GF = 5e3;

    function vF(CC) {
      if (CC.frameMs.length < 10) return;
      const FC = [...CC.frameMs].sort(((CC, FC) => CC - FC)),
        zC = {
          frames: FC.length,
          medianFps: Math.round(1e3 / Math.max(FC[Math.floor(FC.length / 2)], 1)),
          p95FrameMs: Math.round(FC[Math.floor(.95 * FC.length)])
        };
      window.giftOpeningFrames = zC, console.info("[gift-opening] frames", zC)
    }

    function pF(CC) {
      let {
        request: FC
      } = CC;
      const {
        t: zC
      } = (0, gC.D)(), {
        userContext: wC
      } = (0, tC.d)(), {
        gift: UC,
        preview: WC
      } = FC, {
        isTouchScreen: VC
      } = (0, yC.q)(["isTouchScreen"]), aC = lC(UC.wrap), HC = (xC = UC.gems) >= BC[3] ? 3 : xC >= BC[2] ? 2 : 1;
      var xC;
      const ZC = `${aC}:t${HC}`,
        [EC] = (0, IC.useState)((() => yF(UC.items, {
          ...wC.getPlayerCosmetics()
        }))),
        [QC, DC] = (0, IC.useState)("arrive"),
        [qC, dC] = (0, IC.useState)(0),
        [TC, XC] = (0, IC.useState)(!1),
        [eC, sC] = (0, IC.useState)(!1),
        [jC, KC] = (0, IC.useState)(!1),
        YC = (0, IC.useRef)(null),
        rC = (0, IC.useRef)(null),
        AC = {
          box: (0, IC.useRef)(null),
          body: (0, IC.useRef)(null),
          lid: (0, IC.useRef)(null),
          seam: (0, IC.useRef)(null),
          character: (0, IC.useRef)(null),
          ring: (0, IC.useRef)(null),
          beam: (0, IC.useRef)(null),
          flash: (0, IC.useRef)(null),
          shake: (0, IC.useRef)(null),
          canvas: (0, IC.useRef)(null)
        };
      (0, JC.l)("paused"), (0, IC.useEffect)((() => {
        const CC = setTimeout((() => {
          KC(!0)
        }), GF);
        return () => {
          clearTimeout(CC)
        }
      }), []), (0, IC.useEffect)((() => {
        const CC = (0, kF.b)(),
          zC = AC.canvas.current,
          IC = zC && !CC ? new zF(zC, {
            wrap: aC,
            tier: HC,
            phone: VC
          }) : null,
          wC = () => {
            null === IC || void 0 === IC || IC.resize()
          };
        window.addEventListener("resize", wC), uC(HC), DC("arrive");
        const cC = new hC({
          box: AC.box.current,
          body: AC.body.current,
          lid: AC.lid.current,
          seam: AC.seam.current,
          character: AC.character.current,
          ring: AC.ring.current,
          beam: AC.beam.current,
          flash: AC.flash.current,
          shake: AC.shake.current
        }, {
          tier: HC,
          timeline: mC(HC),
          reducedMotion: CC,
          fx: IC,
          onPhase: DC,
          onOpened: () => {
            var CC;
            WC || ((0, kC.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: ZC
            }), null === (CC = FC.onOpened) || void 0 === CC || CC.call(FC))
          }
        });
        return rC.current = cC, cC.arrive(), () => {
          window.removeEventListener("resize", wC), cC.dispose(), IC && (vF(IC), IC.stop())
        }
      }), [qC]);
      const oC = () => {
          (0, PC.d)(FC)
        },
        CF = () => {
          var CC;
          WC || (0, kC.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${ZC}:${QC}`
          }), null === (CC = rC.current) || void 0 === CC || CC.skip()
        },
        FF = TC || jC,
        IF = "arrive" === QC || "wait" === QC || "charge" === QC,
        wF = "charge" === QC || "reveal" === QC || "card" === QC || "wait" === QC && FF,
        cF = {
          "--gift-tier": LC[HC]
        };
      return (0, fC.jsx)(vC.e, {
        className: "GiftOpeningScreen",
        close: "done" === QC ? oC : wF ? CF : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, fC.jsxs)("div", {
          className: cC()("GiftOpening", `GiftOpeningTier${HC}`, `GiftOpeningPhase_${QC}`),
          style: cF,
          ref: AC.shake,
          children: [(0, fC.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, fC.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, fC.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, fC.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: AC.beam
            }), (0, fC.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: AC.character,
              children: [(0, fC.jsx)(NC.e, {
                ref: YC,
                framing: "store",
                owner: "other",
                turntableFromYaw: IF ? null : GC.c.store.yaw,
                onReady: () => {
                  var CC, FC;
                  null === (CC = YC.current) || void 0 === CC || CC.resetCamera(), null === (FC = YC.current) || void 0 === FC || FC.setAllCosmetics(EC.cosmetics)
                },
                onDrawn: () => {
                  XC(!0)
                },
                onSetupFailed: () => {
                  sC(!0)
                }
              }), !IF && eC && (0, fC.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, fC.jsx)(iC.c, {
                  cosmetics: EC.cosmetics
                })
              }), EC.badge && (0, fC.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === EC.badge ? (0, fC.jsx)(MC.h, {}) : (0, fC.jsx)(nC.d, {
                  name: "bolt"
                })
              })]
            }), (0, fC.jsx)(SC, {
              wrap: aC,
              className: cC()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === QC
              }),
              rootRef: AC.box,
              bodyRef: AC.body,
              lidRef: AC.lid,
              seamRef: AC.seam
            }), (0, fC.jsx)("div", {
              className: "GiftOpeningRing",
              ref: AC.ring
            })]
          }), (0, fC.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: AC.canvas
          }), (0, fC.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: AC.flash
          }), IF && (0, fC.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, fC.jsx)("div", {
              className: "SmallTextBold",
              children: zC("giftOpening:sentYou", {
                name: UC.senderName
              })
            }), (0, fC.jsx)(OC, {
              gift: UC
            })]
          }), "wait" === QC && FF && (0, fC.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: zC("giftOpening:tapToOpen")
          }), (0, fC.jsx)(RC, {
            gift: UC,
            shown: "card" === QC || "done" === QC
          }), "done" !== QC && (0, fC.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": zC("giftOpening:tapToOpen"),
            onClick: () => {
              var CC;
              ("wait" !== QC || FF) && (null === (CC = rC.current) || void 0 === CC || CC.tap())
            }
          }), wF && (0, fC.jsxs)(pC.k, {
            className: "GiftOpeningSkip",
            onClick: CF,
            children: [zC("giftOpening:skip"), " ", (0, fC.jsx)(nC.d, {
              name: "arrow-right"
            })]
          }), "done" === QC && (0, fC.jsx)(bC, {
            gift: UC,
            preview: WC,
            analyticsValue: ZC,
            onReplay: () => {
              dC(qC + 1)
            },
            onClose: oC
          })]
        })
      })
    }
  },
  39734: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      soundManager: () => JC,
      soundVolumes: () => iC
    });
    var IC = zC(14459),
      wC = zC(8789),
      cC = zC(14448),
      gC = zC(39736),
      yC = zC(39748),
      kC = zC(37),
      GC = zC(29),
      vC = zC(39738),
      pC = zC(14467),
      nC = zC(14475),
      MC = zC(14455),
      NC = zC(39740);
    const iC = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class tC {
      constructor(CC, FC) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yC.h, this._volumeMultiplier.setMultiplierType("globalVolume", FC), this._howl = (0, gC.countDecodesAs)(new wC.Howl({
          src: [...(0, IC.l)(CC).src],
          pool: 15
        }), "sound")
      }
      play(CC) {
        if (CC > 1) throw new Error("Volume should be <= 1");
        const FC = GC.b.get("soundOnFromAd") ? CC : 0,
          zC = (0, cC.e)(this._howl, Math.min(1, FC * this._volumeMultiplier.getTotalMultipliedVal())),
          IC = {
            stop: () => {
              var CC;
              return null === (CC = this.liveHowl()) || void 0 === CC || CC.stop(zC), IC
            },
            fade: (CC, FC, wC) => {
              var cC;
              return null === (cC = this.liveHowl()) || void 0 === cC || cC.fade(CC, FC, wC, zC), IC
            },
            rate: CC => {
              var FC;
              return null === (FC = this.liveHowl()) || void 0 === FC || FC.rate(CC, zC), IC
            }
          };
        return IC
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, cC.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(CC) {
        this._volumeMultiplier.setMultiplierType("globalVolume", CC), this._howl.volume(CC)
      }
    }
    const JC = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, kC.k.subscribe("appManagerUpdated|soundVolume", (CC => {
          for (const FC of Object.values(this.stereoSounds)) FC.setGlobalVolume(CC)
        }))
      }
      play(CC, FC) {
        return this.loadSound(this.stereoSounds, CC).play(FC)
      }
      preload(CC) {
        const FC = (0, IC.i)(CC) ? [CC] : (0, IC.p)(CC);
        if (0 === FC.length) throw new Error(`Invalid sound name ${CC} (no sound has it or starts with it)`);
        for (const zC of FC) this.loadSound(this.stereoSounds, zC)
      }
      preloadAtIdle(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nC.g;
        const zC = CC.filter((CC => !this.idlePreloads.has(CC)));
        for (const wC of zC) this.idlePreloads.add(wC);
        const IC = this.idlePreloadGeneration;
        (0, pC.b)(zC, {
          ...FC,
          EF: () => IC !== this.idlePreloadGeneration,
          fetchFile: CC => {
            this.idlePreloads.delete(CC);
            try {
              return this.preload(CC), Promise.resolve()
            } catch (FC) {
              return Promise.reject(FC)
            }
          }
        })
      }
      loadSound(CC, FC) {
        const zC = CC[FC];
        if (zC) return zC;
        const wC = this.makeSound(CC, FC);
        for (const gC of null !== (cC = (0, IC.j)(FC)) && void 0 !== cC ? cC : []) {
          var cC;
          CC[gC] || this.makeSound(CC, gC)
        }
        return wC
      }
      makeSound(CC, FC) {
        (0, MC.h)(FC);
        const zC = new tC(FC, GC.b.get("soundVolume"));
        return CC[FC] = zC, zC
      }
      freeSoundsAfterGame() {
        (0, NC.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [CC, FC] of Object.entries(this.stereoSounds)) !vC.e.has((0, IC.d)(CC)) && FC.loaded() && (FC.unloadOnceIdle(), delete this.stereoSounds[CC])
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);