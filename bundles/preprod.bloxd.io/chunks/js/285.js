export const id = 285;
export const ids = [284, 285];
export const modules = {
  42516: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      GiftOpening: () => gx
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(16),
      Ym = Qm(1969),
      cm = Qm(3804),
      Km = Qm(7663),
      ym = Qm(1934),
      em = Qm(1835),
      Fm = Qm(4998),
      bm = Qm(3791),
      Vm = Qm(3758),
      Dm = Qm(1394),
      um = Qm(6747),
      Pm = Qm(1375);
    const tm = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Jm(mm) {
      let {
        wrap: xm,
        className: Qm,
        rootRef: am,
        bodyRef: Xm,
        lidRef: nm,
        seamRef: gm
      } = mm;
      const Ym = tm[xm];
      return (0, Pm.jsxs)("div", {
        className: Om()("GiftBox", `GiftBoxWrap_${xm}`, Qm),
        ref: am,
        children: [(0, Pm.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Pm.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Xm,
          children: [(0, Pm.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Pm.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Ym && (0, Pm.jsx)("span", {
                className: "GiftBoxPrint",
                children: Ym
              }), "blocks" === xm && (0, Pm.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Pm.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Pm.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Pm.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Pm.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Pm.jsxs)("div", {
              className: "GiftBoxLid",
              ref: nm,
              children: [(0, Pm.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Pm.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Pm.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Pm.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Pm.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Pm.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Pm.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Pm.jsx)("div", {
            className: "GiftBoxSeam",
            ref: gm
          })]
        })]
      })
    }
    var Am = Qm(7432),
      Zm = Qm(5929),
      km = Qm(4893);

    function om(mm, xm) {
      const [Qm] = xm.cosmeticPacks;
      return void 0 !== Qm ? (0, km.k)(Qm) : xm.superDays > 0 ? mm("paymentHistory:superRankDays", {
        count: xm.superDays
      }) : xm.hyperDays > 0 ? mm("paymentHistory:hyperRankDays", {
        count: xm.hyperDays
      }) : void 0 !== xm.seasonPassLevel ? mm("paymentHistory:seasonPassLevel", {
        level: xm.seasonPassLevel
      }) : mm("paymentHistory:premiumCurrency", {
        count: xm.premiumCurrency
      })
    }

    function Sm(mm) {
      var xm, Qm;
      const {
        t: am
      } = (0, nm.A)(), Xm = (0, Zm.h)(null !== (xm = mm.message) && void 0 !== xm ? xm : "");
      return null === Xm ? null : am(Xm.key, {
        name: mm.recipientName,
        tier: null !== (Qm = mm.tierLabel) && void 0 !== Qm ? Qm : ""
      })
    }

    function Tm(mm) {
      let {
        gift: xm,
        shown: Qm
      } = mm;
      const {
        t: am
      } = (0, nm.A)(), Xm = Sm(xm);
      return (0, Pm.jsxs)("div", {
        className: Om()("GiftOpeningCard", {
          GiftOpeningCardShown: Qm
        }),
        children: [(0, Pm.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: om(am, xm.items)
        }), null !== Xm && (0, Pm.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Xm
        }), (0, Pm.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: xm.senderName
        })]
      })
    }

    function rm(mm) {
      let {
        gift: xm
      } = mm;
      const Qm = Sm(xm);
      return null === Qm ? null : (0, Pm.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Qm}"`
      })
    }

    function dm(mm) {
      let {
        gift: xm,
        preview: Qm,
        analyticsValue: am,
        onReplay: Xm,
        onClose: Om
      } = mm;
      const {
        t: cm
      } = (0, nm.A)(), {
        gameState: Km
      } = (0, gm.s)(["gameState"]), Fm = !Qm && xm.items.cosmeticPacks.length > 0 && !(0, gm.i)(Km);
      return (0, Pm.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Qm && (0, Pm.jsxs)(ym.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Xm,
          children: [(0, Pm.jsx)(em.d, {
            name: "rotate-right"
          }), " ", cm("giftOpening:replay")]
        }), Fm && (0, Pm.jsx)(ym.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Ym.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: am
            }), (0, km.w)(), Om()
          },
          children: cm("general:customize")
        }), (0, Pm.jsx)(ym.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Fm,
          touchPressOn: "pointerup",
          onClick: Om,
          children: cm(Qm ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var sm = Qm(39467);
    const Gm = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      fm = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      hm = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Um(mm, xm) {
      return "sting" === mm ? Gm[xm] : fm[mm]
    }

    function Nm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        sm.soundManager.play(Um(mm, xm), hm[mm]).rate(Math.pow(2, 2 * Qm / 12))
      } catch (am) {
        console.warn("[gift-opening] a sound failed to play", am)
      }
    }
    const wm = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Im {
      constructor(mm, xm) {
        this.parts = mm, this.options = xm, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(mm) {
        this.phase = mm, this.options.onPhase(mm)
      }
      at(mm, xm) {
        this.timers.push(setTimeout(xm, mm))
      }
      animate(mm, xm, Qm) {
        this.animations.push(mm.animate(xm, {
          fill: "forwards",
          ...Qm
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: mm,
          reducedMotion: xm
        } = this.options, Qm = xm ? [{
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
        this.animate(this.parts.body, Qm, {
          duration: xm ? 200 : mm.arriveMs,
          fill: "none"
        }), this.at(xm ? 200 : mm.arriveMs, (() => {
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
        }), Nm("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: mm,
          tier: xm,
          fx: Qm
        } = this.options;
        this.setPhase("charge");
        const am = mm.wobbles,
          Xm = mm.burstAt,
          Om = (mm.chargeMs - 80) / am.length,
          nm = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Xm
          }];
        am.forEach(((mm, Qm) => {
          const am = 80 + Qm * Om;
          nm.push({
            transform: `rotate(${mm}deg) translateX(${.3*mm}px)`,
            offset: (am + .3 * Om) / Xm
          }), nm.push({
            transform: `rotate(${-mm}deg) translateX(${.3*-mm}px)`,
            offset: (am + .75 * Om) / Xm
          }), this.at(am, (() => {
            Nm("wobble", xm, Qm)
          }))
        })), nm.push({
          transform: "rotate(0deg)",
          offset: mm.chargeMs / Xm
        }), nm.push({
          transform: "scale(1.12, 0.84)",
          offset: (mm.chargeMs + 40) / Xm
        }), nm.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, nm, {
          duration: Xm
        });
        const gm = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        am.forEach(((mm, xm) => {
          const Qm = (xm + 1) / (am.length + .5);
          gm.push({
            opacity: Qm,
            transform: `translate(-50%, -50%) scale(${.7+.5*Qm})`,
            offset: (80 + (xm + 1) * Om) / Xm
          })
        })), gm.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, gm, {
          duration: Xm,
          easing: "linear"
        });
        const Ym = this.parts.box.querySelector(".GiftBoxCracks");
        Ym && this.animate(Ym, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Xm,
          easing: "steps(3, end)"
        });
        const {
          x: cm,
          y: Km
        } = this.boxCentre();
        null === Qm || void 0 === Qm || Qm.charge(cm, Km, mm.chargeMs), this.at(Xm, (() => {
          this.burst(Xm)
        }))
      }
      boxCentre() {
        const mm = this.parts.box.getBoundingClientRect();
        return {
          x: mm.left + mm.width / 2,
          y: mm.top + .45 * mm.height,
          floorY: mm.bottom
        }
      }
      burst(mm) {
        const {
          timeline: xm,
          tier: Qm,
          fx: am
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Xm = xm => Math.max(0, xm - mm),
          Om = {
            duration: 620,
            easing: wm
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Om);
        for (const cm of this.parts.lid.querySelectorAll(":scope > *")) this.animate(cm, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Om);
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
            easing: wm
          }), xm.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: xm.flashAlpha,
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
            easing: wm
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
            easing: wm
          }), xm.kickPx > 0) {
          const mm = xm.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${mm}px, ${-mm}px)`
          }, {
            transform: `translate(${.7*-mm}px, ${.5*mm}px)`
          }, {
            transform: `translate(${.4*mm}px, ${.3*mm}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Nm("pop", Qm), Nm("sparkle", Qm, 2);
        const {
          x: nm,
          y: gm,
          floorY: Ym
        } = this.boxCentre();
        null === am || void 0 === am || am.burst(nm, gm, xm.burstParticles, Ym), this.at(Xm(xm.revealAt), (() => {
          this.reveal()
        })), this.at(Xm(xm.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Xm(xm.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: mm,
          tier: xm,
          fx: Qm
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
          easing: wm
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
        }), Nm("sting", xm), null === Qm || void 0 === Qm || Qm.linger(this.boxCentre().x, mm.buttonsAt - mm.revealAt + 1500, mm.rain)
      }
      skip() {
        var mm;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (mm = this.options.fx) || void 0 === mm || mm.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const mm of this.animations) mm.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const mm of this.timers) clearTimeout(mm);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var Em = Qm(5932);
    const Bm = {
      2: 500,
      3: 1200
    };
    const pm = {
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

    function lm(mm) {
      const xm = pm[mm];
      return {
        ...xm,
        burstAt: xm.chargeMs + xm.hitStopMs
      }
    }
    const Mm = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function im(mm, xm, Qm) {
      const am = document.createElement("canvas"),
        Xm = Math.ceil(mm * xm);
      am.width = Xm, am.height = Xm;
      const Om = am.getContext("2d");
      return Om && Qm(Om, Xm), {
        image: am
      }
    }

    function Wm(mm, xm) {
      return im(16, xm, ((xm, Qm) => {
        xm.fillStyle = mm, xm.fillRect(.3 * Qm, 0, .4 * Qm, Qm)
      }))
    }

    function jm(mm, xm, Qm) {
      return im(14, Qm, ((Qm, am) => {
        Qm.fillStyle = xm, Qm.fillRect(0, 0, am, am), Qm.fillStyle = mm, Qm.fillRect(0, 0, am, .35 * am)
      }))
    }

    function qm(mm, xm) {
      return im(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, xm, ((xm, Qm) => {
        const am = Qm / 2;
        xm.fillStyle = mm, xm.beginPath();
        for (let mm = 0; mm < 10; mm++) {
          const Qm = mm % 2 === 0 ? am : .45 * am,
            Xm = -Math.PI / 2 + mm * Math.PI / 5;
          xm.lineTo(am + Math.cos(Xm) * Qm, am + Math.sin(Xm) * Qm)
        }
        xm.closePath(), xm.fill()
      }))
    }

    function zm(mm, xm) {
      return im(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, xm, ((xm, Qm) => {
        const am = xm.createRadialGradient(Qm / 2, Qm / 2, 0, Qm / 2, Qm / 2, Qm / 2);
        am.addColorStop(0, "rgba(255,255,255,1)"), am.addColorStop(.25, mm), am.addColorStop(1, "rgba(0,0,0,0)"), xm.fillStyle = am, xm.fillRect(0, 0, Qm, Qm)
      }))
    }
    const Lm = {
      classic: mm => [Wm("#e63946", mm), Wm("#ffffff", mm), Wm("#ffd166", mm), Wm("#2a9d8f", mm), qm("#ffd166", mm, 14)],
      blocks: mm => [jm("#6abe30", "#8a5a33", mm), jm("#8a5a33", "#6d4426", mm), jm("#9da3a6", "#7b8083", mm), jm("#7ff3f0", "#3fb7c0", mm)],
      sweater: mm => [zm("#ffffff", mm, 18), zm("#dff3ff", mm, 12), qm("#ffffff", mm, 12)],
      festive: mm => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((xm => function(mm, xm) {
        return im(26, xm, ((xm, Qm) => {
          xm.font = `${Math.round(.8*Qm)}px sans-serif`, xm.textAlign = "center", xm.textBaseline = "middle", xm.fillText(mm, Qm / 2, Qm / 2 + .05 * Qm)
        }))
      }(xm, mm)))
    };
    const Cm = {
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

    function Rm(mm) {
      let [xm, Qm] = mm;
      return xm + Math.random() * (Qm - xm)
    }

    function Hm(mm) {
      return mm[Math.floor(Math.random() * mm.length)]
    }
    class mx {
      constructor(mm, xm) {
        var Qm, am, Xm;
        this.canvas = mm, this.options = xm, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Py = mm => {
          const xm = Math.min(mm - this.lastAt, 50);
          this.lastAt = mm, this.spawnLingering(xm), this.step(xm), this.draw();
          const Qm = mm < this.embersUntil || mm < this.rainUntil;
          this.frame = this.particles.length > 0 || Qm ? requestAnimationFrame(this.Py) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = mm.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, xm.phone ? 1.5 : 2), this.sprites = (Qm = xm.wrap, am = Mm[xm.tier], Xm = this.scale, {
          burst: Lm[Qm](Xm),
          spark: zm(am, Xm),
          rain: [qm("#ffc83d", Xm, 16), Wm("#ffc83d", Xm), Wm("#fff1b8", Xm)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: mm,
          clientHeight: xm
        } = this.canvas;
        this.canvas.width = Math.round(mm * this.scale), this.canvas.height = Math.round(xm * this.scale)
      }
      count(mm) {
        return Math.round(this.options.phone ? mm / 2 : mm)
      }
      add(mm) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: mm.x,
          fromY: mm.y,
          toX: mm.x,
          toY: mm.y,
          floorY: 1 / 0,
          additive: !1,
          ...mm,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(mm, xm, Qm) {
        for (let am = 0; am < this.count(18 + 8 * this.options.tier); am++) {
          const am = Math.random() * Math.PI * 2,
            Xm = Rm([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: mm,
            y: xm,
            fromX: mm + Math.cos(am) * Xm,
            fromY: xm + Math.sin(am) * Xm,
            size: Rm([.5, 1]),
            lifeMs: Qm * Rm([.55, 1]),
            additive: !0
          })
        }
      }
      burst(mm, xm, Qm, am) {
        const Xm = Cm[this.options.wrap];
        for (let Om = 0; Om < this.count(Qm); Om++) {
          const Qm = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Om = Rm(Xm.speed);
          this.add({
            sprite: Hm(this.sprites.burst),
            x: mm + 30 * (Math.random() - .5),
            y: xm,
            vx: Math.cos(Qm) * Om,
            vy: Math.sin(Qm) * Om,
            gravity: Xm.gravity,
            drag: Xm.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Xm.flutter ? Rm([8, 16]) : 0,
            size: Rm([.7, 1.15]),
            lifeMs: Rm(Xm.lifeMs),
            floorY: Xm.bounce ? am : 1 / 0
          })
        }
        for (let Om = 0; Om < this.count(16 + 8 * this.options.tier); Om++) {
          const Qm = Math.random() * Math.PI * 2,
            am = Rm([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: mm,
            y: xm,
            vx: Math.cos(Qm) * am,
            vy: Math.sin(Qm) * am,
            gravity: 200,
            drag: .05,
            size: Rm([.4, .9]),
            lifeMs: Rm([350, 700]),
            additive: !0
          })
        }
      }
      linger(mm, xm, Qm) {
        const am = performance.now();
        this.embersX = mm, this.embersUntil = am + xm, this.rainUntil = Qm ? am + Math.min(xm, 1800) : 0, this.wake()
      }
      spawnLingering(mm) {
        const {
          clientWidth: xm,
          clientHeight: Qm
        } = this.canvas, am = performance.now(), Xm = (am < this.embersUntil ? this.count(14) : 0) + (am < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Xm * mm / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, am < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Hm(this.sprites.rain),
          x: Math.random() * xm,
          y: -20,
          vx: 60 * (Math.random() - .5),
          vy: Rm([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Rm([6, 12]),
          size: Rm([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(xm, 420),
          y: Qm * Rm([.55, .8]),
          vx: 20 * (Math.random() - .5),
          vy: -Rm([30, 70]),
          drag: .6,
          size: Rm([.3, .6]),
          lifeMs: Rm([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var mm;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (mm = this.context) || void 0 === mm || mm.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Py), this.canvas.style.visibility = "visible")
      }
      step(mm) {
        const xm = mm / 1e3;
        let Qm = 0;
        for (const am of this.particles)
          if (am.ageMs += mm, !(am.ageMs >= am.lifeMs)) {
            if ("converge" === am.motion) {
              const mm = am.ageMs / am.lifeMs,
                xm = mm * mm * mm;
              am.x = am.fromX + (am.toX - am.fromX) * xm, am.y = am.fromY + (am.toY - am.fromY) * xm
            } else {
              const mm = Math.pow(1 - am.drag, xm);
              am.vx *= mm, am.vy = am.vy * mm + am.gravity * xm, am.x += am.vx * xm, am.y += am.vy * xm, am.y > am.floorY && am.vy > 0 && (am.y = am.floorY, am.vy *= -.35, am.vx *= .6, am.floorY = 1 / 0)
            }
            am.rotation += am.spin * xm, am.flutter += am.flutterSpeed * xm, this.particles[Qm++] = am
          } this.particles.length = Qm
      }
      draw() {
        const mm = this.context;
        if (mm) {
          mm.setTransform(1, 0, 0, 1, 0, 0), mm.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const xm of this.particles) {
            const Qm = xm.ageMs / xm.lifeMs,
              am = "converge" === xm.motion ? .35 + .65 * Qm : Math.min(1, 4 * (1 - Qm)),
              Xm = xm.size,
              Om = Math.cos(xm.rotation) * Xm,
              nm = Math.sin(xm.rotation) * Xm,
              gm = 0 === xm.flutterSpeed ? 1 : Math.cos(xm.flutter);
            mm.globalAlpha = am, mm.globalCompositeOperation = xm.additive ? "lighter" : "source-over", mm.setTransform(Om * gm, nm * gm, -nm, Om, xm.x * this.scale, xm.y * this.scale);
            const {
              image: Ym
            } = xm.sprite;
            mm.drawImage(Ym, -Ym.width / 2, -Ym.height / 2)
          }
          mm.globalAlpha = 1, mm.globalCompositeOperation = "source-over"
        }
      }
    }
    var xx = Qm(4960),
      Qx = Qm(2052),
      ax = Qm(2059),
      Xx = Qm(4121);
    var Ox = Qm(3821);
    const nx = 5e3;

    function gx(mm) {
      let {
        request: xm
      } = mm;
      const {
        t: Qm
      } = (0, nm.A)(), {
        userContext: Xm
      } = (0, Dm.d)(), {
        gift: tm,
        preview: Zm
      } = xm, {
        isTouchScreen: km
      } = (0, gm.s)(["isTouchScreen"]), om = function(mm) {
        var xm;
        const Qm = Em.h.find((xm => xm.id === mm));
        return null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : "classic"
      }(tm.wrap), Sm = (Gm = tm.gems) >= Bm[3] ? 3 : Gm >= Bm[2] ? 2 : 1;
      var Gm;
      const fm = `${om}:t${Sm}`,
        [hm] = (0, am.useState)((() => function(mm, xm) {
          const [Qm] = mm.cosmeticPacks;
          let am = null;
          if ((0, xx.i)(mm) ? am = "rank" : void 0 === Qm && mm.premiumCurrency > 0 && (am = "gems"), void 0 === Qm) return {
            cosmetics: xm,
            badge: am
          };
          const Xm = (0, Qx.f)(Qm),
            Om = void 0 === Xm ? void 0 : ax.d[Xm];
          if (void 0 !== Om) return {
            cosmetics: Om.cosmetics,
            badge: am
          };
          const nm = {
              ...xm
            },
            gm = new Set;
          for (const Ym of (0, Xx.e)(Qm)) {
            const [mm, xm] = Ym.split("|");
            gm.has(mm) || (gm.add(mm), nm[mm] = xm)
          }
          return {
            cosmetics: nm,
            badge: am
          }
        }(tm.items, {
          ...Xm.getPlayerCosmetics()
        }))),
        [Nm, wm] = (0, am.useState)("arrive"),
        [pm, im] = (0, am.useState)(0),
        [Wm, jm] = (0, am.useState)(!1),
        [qm, zm] = (0, am.useState)(!1),
        [Lm, Cm] = (0, am.useState)(!1),
        Rm = (0, am.useRef)(null),
        Hm = (0, am.useRef)(null),
        gx = {
          box: (0, am.useRef)(null),
          body: (0, am.useRef)(null),
          lid: (0, am.useRef)(null),
          seam: (0, am.useRef)(null),
          character: (0, am.useRef)(null),
          ring: (0, am.useRef)(null),
          beam: (0, am.useRef)(null),
          flash: (0, am.useRef)(null),
          shake: (0, am.useRef)(null),
          canvas: (0, am.useRef)(null)
        };
      (0, um.e)("paused"), (0, am.useEffect)((() => {
        const mm = setTimeout((() => {
          Cm(!0)
        }), nx);
        return () => {
          clearTimeout(mm)
        }
      }), []), (0, am.useEffect)((() => {
        const mm = (0, Ox.d)(),
          Qm = gx.canvas.current,
          am = Qm && !mm ? new mx(Qm, {
            wrap: om,
            tier: Sm,
            phone: km
          }) : null,
          Xm = () => {
            null === am || void 0 === am || am.resize()
          };
        window.addEventListener("resize", Xm),
          function(mm) {
            for (const xm of ["wobble", "pop", "sparkle", "sting"]) sm.soundManager.preload(Um(xm, mm))
          }(Sm), wm("arrive");
        const Om = new Im({
          box: gx.box.current,
          body: gx.body.current,
          lid: gx.lid.current,
          seam: gx.seam.current,
          character: gx.character.current,
          ring: gx.ring.current,
          beam: gx.beam.current,
          flash: gx.flash.current,
          shake: gx.shake.current
        }, {
          tier: Sm,
          timeline: lm(Sm),
          reducedMotion: mm,
          fx: am,
          onPhase: wm,
          onOpened: () => {
            var mm;
            Zm || ((0, Ym.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: fm
            }), null === (mm = xm.onOpened) || void 0 === mm || mm.call(xm))
          }
        });
        return Hm.current = Om, Om.arrive(), () => {
          window.removeEventListener("resize", Xm), Om.dispose(), am && (! function(mm) {
            if (mm.frameMs.length < 10) return;
            const xm = [...mm.frameMs].sort(((mm, xm) => mm - xm)),
              Qm = {
                frames: xm.length,
                medianFps: Math.round(1e3 / Math.max(xm[Math.floor(xm.length / 2)], 1)),
                p95FrameMs: Math.round(xm[Math.floor(.95 * xm.length)])
              };
            window.giftOpeningFrames = Qm, console.info("[gift-opening] frames", Qm)
          }(am), am.stop())
        }
      }), [pm]);
      const Yx = () => {
          (0, Am.b)(xm)
        },
        vx = () => {
          var mm;
          Zm || (0, Ym.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${fm}:${Nm}`
          }), null === (mm = Hm.current) || void 0 === mm || mm.skip()
        },
        cx = Wm || Lm,
        Kx = "arrive" === Nm || "wait" === Nm || "charge" === Nm,
        yx = "charge" === Nm || "reveal" === Nm || "card" === Nm || "wait" === Nm && cx,
        ex = {
          "--gift-tier": Mm[Sm]
        };
      return (0, Pm.jsx)(Km.e, {
        className: "GiftOpeningScreen",
        close: "done" === Nm ? Yx : yx ? vx : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Pm.jsxs)("div", {
          className: Om()("GiftOpening", `GiftOpeningTier${Sm}`, `GiftOpeningPhase_${Nm}`),
          style: ex,
          ref: gx.shake,
          children: [(0, Pm.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Pm.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Pm.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Pm.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: gx.beam
            }), (0, Pm.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: gx.character,
              children: [(0, Pm.jsx)(bm.b, {
                ref: Rm,
                framing: "store",
                owner: "other",
                turntableFromYaw: Kx ? null : cm.c.store.yaw,
                onReady: () => {
                  var mm, xm;
                  null === (mm = Rm.current) || void 0 === mm || mm.resetCamera(), null === (xm = Rm.current) || void 0 === xm || xm.setAllCosmetics(hm.cosmetics)
                },
                onDrawn: () => {
                  jm(!0)
                },
                onSetupFailed: () => {
                  zm(!0)
                }
              }), !Kx && qm && (0, Pm.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Pm.jsx)(Vm.d, {
                  cosmetics: hm.cosmetics
                })
              }), hm.badge && (0, Pm.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === hm.badge ? (0, Pm.jsx)(Fm.l, {}) : (0, Pm.jsx)(em.d, {
                  name: "bolt"
                })
              })]
            }), (0, Pm.jsx)(Jm, {
              wrap: om,
              className: Om()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Nm
              }),
              rootRef: gx.box,
              bodyRef: gx.body,
              lidRef: gx.lid,
              seamRef: gx.seam
            }), (0, Pm.jsx)("div", {
              className: "GiftOpeningRing",
              ref: gx.ring
            })]
          }), (0, Pm.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: gx.canvas
          }), (0, Pm.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: gx.flash
          }), Kx && (0, Pm.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Pm.jsx)("div", {
              className: "SmallTextBold",
              children: Qm("giftOpening:sentYou", {
                name: tm.senderName
              })
            }), (0, Pm.jsx)(rm, {
              gift: tm
            })]
          }), "wait" === Nm && cx && (0, Pm.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Qm("giftOpening:tapToOpen")
          }), (0, Pm.jsx)(Tm, {
            gift: tm,
            shown: "card" === Nm || "done" === Nm
          }), "done" !== Nm && (0, Pm.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": Qm("giftOpening:tapToOpen"),
            onClick: () => {
              var mm;
              ("wait" !== Nm || cx) && (null === (mm = Hm.current) || void 0 === mm || mm.tap())
            }
          }), yx && (0, Pm.jsxs)(ym.g, {
            className: "GiftOpeningSkip",
            onClick: vx,
            children: [Qm("giftOpening:skip"), " ", (0, Pm.jsx)(em.d, {
              name: "arrow-right"
            })]
          }), "done" === Nm && (0, Pm.jsx)(dm, {
            gift: tm,
            preview: Zm,
            analyticsValue: fm,
            onReplay: () => {
              im(pm + 1)
            },
            onClose: Yx
          })]
        })
      })
    }
  },
  39467: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      soundManager: () => um,
      soundVolumes: () => Vm
    });
    var am = Qm(14117),
      Xm = Qm(8598),
      Om = Qm(14109),
      nm = Qm(39471),
      gm = Qm(39491),
      Ym = Qm(23),
      cm = Qm(16),
      Km = Qm(39477),
      ym = Qm(14123),
      em = Qm(14127),
      Fm = Qm(14111),
      bm = Qm(39485);
    const Vm = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Dm {
      constructor(mm, xm) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
          src: [...(0, am.s)(mm).src],
          pool: 15
        }), "sound")
      }
      play(mm) {
        if (mm > 1) throw new Error("Volume should be <= 1");
        const xm = cm.e.get("soundOnFromAd") ? mm : 0,
          Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
          am = {
            stop: () => {
              var mm;
              return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
            },
            fade: (mm, xm, Xm) => {
              var Om;
              return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
            },
            rate: mm => {
              var xm;
              return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
            }
          };
        return am
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Om.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(mm) {
        this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
      }
    }
    const um = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
          for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
        }))
      }
      play(mm, xm) {
        return this.loadSound(this.stereoSounds, mm).play(xm)
      }
      preload(mm) {
        const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
        if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
        for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
      }
      preloadAtIdle(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
        const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
        for (const Xm of Qm) this.idlePreloads.add(Xm);
        const am = this.idlePreloadGeneration;
        (0, ym.d)(Qm, {
          ...xm,
          bQ: () => am !== this.idlePreloadGeneration,
          fetchFile: mm => {
            this.idlePreloads.delete(mm);
            try {
              return this.preload(mm), Promise.resolve()
            } catch (xm) {
              return Promise.reject(xm)
            }
          }
        })
      }
      loadSound(mm, xm) {
        const Qm = mm[xm];
        if (Qm) return Qm;
        const Xm = this.makeSound(mm, xm);
        for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
          var Om;
          mm[nm] || this.makeSound(mm, nm)
        }
        return Xm
      }
      makeSound(mm, xm) {
        (0, Fm.e)(xm);
        const Qm = new Dm(xm, cm.e.get("soundVolume"));
        return mm[xm] = Qm, Qm
      }
      freeSoundsAfterGame() {
        (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);