export const id = 283;
export const ids = [282, 283];
export const modules = {
  42938: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      GiftOpening: () => BH
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(14),
      Pm = Um(1972),
      Lm = Um(3784),
      Fm = Um(7639),
      hm = Um(1946),
      bm = Um(1844),
      am = Um(4911),
      km = Um(3772),
      Rm = Um(3734),
      lm = Um(1376),
      Im = Um(6696),
      Nm = Um(1361);
    const sm = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function pm(mm) {
      let {
        wrap: Hm,
        className: Um,
        rootRef: dm,
        bodyRef: xm,
        lidRef: Dm,
        seamRef: Bm
      } = mm;
      const Pm = sm[Hm];
      return (0, Nm.jsxs)("div", {
        className: Am()("GiftBox", `GiftBoxWrap_${Hm}`, Um),
        ref: dm,
        children: [(0, Nm.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Nm.jsxs)("div", {
          className: "GiftBoxBody",
          ref: xm,
          children: [(0, Nm.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Nm.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Pm && (0, Nm.jsx)("span", {
                className: "GiftBoxPrint",
                children: Pm
              }), "blocks" === Hm && (0, Nm.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Nm.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Nm.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Nm.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Nm.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Nm.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Dm,
              children: [(0, Nm.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Nm.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Nm.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Nm.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Nm.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Nm.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Nm.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Nm.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Bm
          })]
        })]
      })
    }
    var Mm = Um(7398),
      Km = Um(5773),
      Qm = Um(4815);

    function qm(mm, Hm) {
      const [Um] = Hm.cosmeticPacks;
      return void 0 !== Um ? (0, Qm.i)(Um) : Hm.superDays > 0 ? mm("paymentHistory:superRankDays", {
        count: Hm.superDays
      }) : Hm.hyperDays > 0 ? mm("paymentHistory:hyperRankDays", {
        count: Hm.hyperDays
      }) : void 0 !== Hm.seasonPassLevel ? mm("paymentHistory:seasonPassLevel", {
        level: Hm.seasonPassLevel
      }) : mm("paymentHistory:premiumCurrency", {
        count: Hm.premiumCurrency
      })
    }

    function cm(mm) {
      var Hm, Um;
      const {
        t: dm
      } = (0, Dm.I)(), xm = (0, Km.e)(null !== (Hm = mm.message) && void 0 !== Hm ? Hm : "");
      return null === xm ? null : dm(xm.key, {
        name: mm.recipientName,
        tier: null !== (Um = mm.tierLabel) && void 0 !== Um ? Um : ""
      })
    }

    function Xm(mm) {
      let {
        gift: Hm,
        shown: Um
      } = mm;
      const {
        t: dm
      } = (0, Dm.I)(), xm = cm(Hm);
      return (0, Nm.jsxs)("div", {
        className: Am()("GiftOpeningCard", {
          GiftOpeningCardShown: Um
        }),
        children: [(0, Nm.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: qm(dm, Hm.items)
        }), null !== xm && (0, Nm.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: xm
        }), (0, Nm.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: Hm.senderName
        })]
      })
    }

    function tm(mm) {
      let {
        gift: Hm
      } = mm;
      const Um = cm(Hm);
      return null === Um ? null : (0, Nm.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Um}"`
      })
    }

    function jm(mm) {
      let {
        gift: Hm,
        preview: Um,
        analyticsValue: dm,
        onReplay: xm,
        onClose: Am
      } = mm;
      const {
        t: Lm
      } = (0, Dm.I)(), {
        gameState: Fm
      } = (0, Bm.l)(["gameState"]), am = !Um && Hm.items.cosmeticPacks.length > 0 && !(0, Bm.e)(Fm);
      return (0, Nm.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Um && (0, Nm.jsxs)(hm.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: xm,
          children: [(0, Nm.jsx)(bm.d, {
            name: "rotate-right"
          }), " ", Lm("giftOpening:replay")]
        }), am && (0, Nm.jsx)(hm.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Pm.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: dm
            }), (0, Qm.u)(), Am()
          },
          children: Lm("general:customize")
        }), (0, Nm.jsx)(hm.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !am,
          touchPressOn: "pointerup",
          onClick: Am,
          children: Lm(Um ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Zm = Um(39760);
    const Cm = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      nm = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      om = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function zm(mm, Hm) {
      return "sting" === mm ? Cm[Hm] : nm[mm]
    }

    function Jm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Zm.soundManager.play(zm(mm, Hm), om[mm]).rate(Math.pow(2, 2 * Um / 12))
      } catch (dm) {
        console.warn("[gift-opening] a sound failed to play", dm)
      }
    }
    const um = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Tm {
      constructor(mm, Hm) {
        this.parts = mm, this.options = Hm, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(mm) {
        this.phase = mm, this.options.onPhase(mm)
      }
      at(mm, Hm) {
        this.timers.push(setTimeout(Hm, mm))
      }
      animate(mm, Hm, Um) {
        this.animations.push(mm.animate(Hm, {
          fill: "forwards",
          ...Um
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: mm,
          reducedMotion: Hm
        } = this.options, Um = Hm ? [{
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
        this.animate(this.parts.body, Um, {
          duration: Hm ? 200 : mm.arriveMs,
          fill: "none"
        }), this.at(Hm ? 200 : mm.arriveMs, (() => {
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
        }), Jm("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: mm,
          tier: Hm,
          fx: Um
        } = this.options;
        this.setPhase("charge");
        const dm = mm.wobbles,
          xm = mm.burstAt,
          Am = (mm.chargeMs - 80) / dm.length,
          Dm = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / xm
          }];
        dm.forEach(((mm, Um) => {
          const dm = 80 + Um * Am;
          Dm.push({
            transform: `rotate(${mm}deg) translateX(${.3*mm}px)`,
            offset: (dm + .3 * Am) / xm
          }), Dm.push({
            transform: `rotate(${-mm}deg) translateX(${.3*-mm}px)`,
            offset: (dm + .75 * Am) / xm
          }), this.at(dm, (() => {
            Jm("wobble", Hm, Um)
          }))
        })), Dm.push({
          transform: "rotate(0deg)",
          offset: mm.chargeMs / xm
        }), Dm.push({
          transform: "scale(1.12, 0.84)",
          offset: (mm.chargeMs + 40) / xm
        }), Dm.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Dm, {
          duration: xm
        });
        const Bm = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        dm.forEach(((mm, Hm) => {
          const Um = (Hm + 1) / (dm.length + .5);
          Bm.push({
            opacity: Um,
            transform: `translate(-50%, -50%) scale(${.7+.5*Um})`,
            offset: (80 + (Hm + 1) * Am) / xm
          })
        })), Bm.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Bm, {
          duration: xm,
          easing: "linear"
        });
        const Pm = this.parts.box.querySelector(".GiftBoxCracks");
        Pm && this.animate(Pm, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: xm,
          easing: "steps(3, end)"
        });
        const {
          x: Lm,
          y: Fm
        } = this.boxCentre();
        null === Um || void 0 === Um || Um.charge(Lm, Fm, mm.chargeMs), this.at(xm, (() => {
          this.burst(xm)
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
          timeline: Hm,
          tier: Um,
          fx: dm
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const xm = Hm => Math.max(0, Hm - mm),
          Am = {
            duration: 620,
            easing: um
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Am);
        for (const Lm of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Lm, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Am);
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
            easing: um
          }), Hm.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Hm.flashAlpha,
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
            easing: um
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
            easing: um
          }), Hm.kickPx > 0) {
          const mm = Hm.kickPx;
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
        Jm("pop", Um), Jm("sparkle", Um, 2);
        const {
          x: Dm,
          y: Bm,
          floorY: Pm
        } = this.boxCentre();
        null === dm || void 0 === dm || dm.burst(Dm, Bm, Hm.burstParticles, Pm), this.at(xm(Hm.revealAt), (() => {
          this.reveal()
        })), this.at(xm(Hm.cardAt), (() => {
          this.setPhase("card")
        })), this.at(xm(Hm.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: mm,
          tier: Hm,
          fx: Um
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
          easing: um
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
        }), Jm("sting", Hm), null === Um || void 0 === Um || Um.linger(this.boxCentre().x, mm.buttonsAt - mm.revealAt + 1500, mm.rain)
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
    var em = Um(5779);
    const Sm = {
      2: 500,
      3: 1200
    };
    const rm = {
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

    function gm(mm) {
      const Hm = rm[mm];
      return {
        ...Hm,
        burstAt: Hm.chargeMs + Hm.hitStopMs
      }
    }
    const ym = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Em(mm, Hm, Um) {
      const dm = document.createElement("canvas"),
        xm = Math.ceil(mm * Hm);
      dm.width = xm, dm.height = xm;
      const Am = dm.getContext("2d");
      return Am && Um(Am, xm), {
        image: dm
      }
    }

    function Vm(mm, Hm) {
      return Em(16, Hm, ((Hm, Um) => {
        Hm.fillStyle = mm, Hm.fillRect(.3 * Um, 0, .4 * Um, Um)
      }))
    }

    function Wm(mm, Hm, Um) {
      return Em(14, Um, ((Um, dm) => {
        Um.fillStyle = Hm, Um.fillRect(0, 0, dm, dm), Um.fillStyle = mm, Um.fillRect(0, 0, dm, .35 * dm)
      }))
    }

    function Om(mm, Hm) {
      return Em(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Hm, ((Hm, Um) => {
        const dm = Um / 2;
        Hm.fillStyle = mm, Hm.beginPath();
        for (let mm = 0; mm < 10; mm++) {
          const Um = mm % 2 === 0 ? dm : .45 * dm,
            xm = -Math.PI / 2 + mm * Math.PI / 5;
          Hm.lineTo(dm + Math.cos(xm) * Um, dm + Math.sin(xm) * Um)
        }
        Hm.closePath(), Hm.fill()
      }))
    }

    function fm(mm, Hm) {
      return Em(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Hm, ((Hm, Um) => {
        const dm = Hm.createRadialGradient(Um / 2, Um / 2, 0, Um / 2, Um / 2, Um / 2);
        dm.addColorStop(0, "rgba(255,255,255,1)"), dm.addColorStop(.25, mm), dm.addColorStop(1, "rgba(0,0,0,0)"), Hm.fillStyle = dm, Hm.fillRect(0, 0, Um, Um)
      }))
    }
    const Gm = {
      classic: mm => [Vm("#e63946", mm), Vm("#ffffff", mm), Vm("#ffd166", mm), Vm("#2a9d8f", mm), Om("#ffd166", mm, 14)],
      blocks: mm => [Wm("#6abe30", "#8a5a33", mm), Wm("#8a5a33", "#6d4426", mm), Wm("#9da3a6", "#7b8083", mm), Wm("#7ff3f0", "#3fb7c0", mm)],
      sweater: mm => [fm("#ffffff", mm, 18), fm("#dff3ff", mm, 12), Om("#ffffff", mm, 12)],
      festive: mm => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Hm => function(mm, Hm) {
        return Em(26, Hm, ((Hm, Um) => {
          Hm.font = `${Math.round(.8*Um)}px sans-serif`, Hm.textAlign = "center", Hm.textBaseline = "middle", Hm.fillText(mm, Um / 2, Um / 2 + .05 * Um)
        }))
      }(Hm, mm)))
    };
    const wm = {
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

    function Ym(mm) {
      let [Hm, Um] = mm;
      return Hm + Math.random() * (Um - Hm)
    }

    function im(mm) {
      return mm[Math.floor(Math.random() * mm.length)]
    }
    class mH {
      constructor(mm, Hm) {
        var Um, dm, xm;
        this.canvas = mm, this.options = Hm, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Rb = mm => {
          const Hm = Math.min(mm - this.lastAt, 50);
          this.lastAt = mm, this.spawnLingering(Hm), this.step(Hm), this.draw();
          const Um = mm < this.embersUntil || mm < this.rainUntil;
          this.frame = this.particles.length > 0 || Um ? requestAnimationFrame(this.Rb) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = mm.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Hm.phone ? 1.5 : 2), this.sprites = (Um = Hm.wrap, dm = ym[Hm.tier], xm = this.scale, {
          burst: Gm[Um](xm),
          spark: fm(dm, xm),
          rain: [Om("#ffc83d", xm, 16), Vm("#ffc83d", xm), Vm("#fff1b8", xm)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: mm,
          clientHeight: Hm
        } = this.canvas;
        this.canvas.width = Math.round(mm * this.scale), this.canvas.height = Math.round(Hm * this.scale)
      }
      count(mm) {
        return Math.round(this.options.phone ? mm / 2 : mm)
      }
      add(mm) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          fC: 0,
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
      charge(mm, Hm, Um) {
        for (let dm = 0; dm < this.count(18 + 8 * this.options.tier); dm++) {
          const dm = Math.random() * Math.PI * 2,
            xm = Ym([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: mm,
            y: Hm,
            fromX: mm + Math.cos(dm) * xm,
            fromY: Hm + Math.sin(dm) * xm,
            size: Ym([.5, 1]),
            lifeMs: Um * Ym([.55, 1]),
            additive: !0
          })
        }
      }
      burst(mm, Hm, Um, dm) {
        const xm = wm[this.options.wrap];
        for (let Am = 0; Am < this.count(Um); Am++) {
          const Um = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Am = Ym(xm.speed);
          this.add({
            sprite: im(this.sprites.burst),
            x: mm + 30 * (Math.random() - .5),
            y: Hm,
            vx: Math.cos(Um) * Am,
            fC: Math.sin(Um) * Am,
            gravity: xm.gravity,
            drag: xm.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: xm.flutter ? Ym([8, 16]) : 0,
            size: Ym([.7, 1.15]),
            lifeMs: Ym(xm.lifeMs),
            floorY: xm.bounce ? dm : 1 / 0
          })
        }
        for (let Am = 0; Am < this.count(16 + 8 * this.options.tier); Am++) {
          const Um = Math.random() * Math.PI * 2,
            dm = Ym([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: mm,
            y: Hm,
            vx: Math.cos(Um) * dm,
            fC: Math.sin(Um) * dm,
            gravity: 200,
            drag: .05,
            size: Ym([.4, .9]),
            lifeMs: Ym([350, 700]),
            additive: !0
          })
        }
      }
      linger(mm, Hm, Um) {
        const dm = performance.now();
        this.embersX = mm, this.embersUntil = dm + Hm, this.rainUntil = Um ? dm + Math.min(Hm, 1800) : 0, this.wake()
      }
      spawnLingering(mm) {
        const {
          clientWidth: Hm,
          clientHeight: Um
        } = this.canvas, dm = performance.now(), xm = (dm < this.embersUntil ? this.count(14) : 0) + (dm < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += xm * mm / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, dm < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: im(this.sprites.rain),
          x: Math.random() * Hm,
          y: -20,
          vx: 60 * (Math.random() - .5),
          fC: Ym([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Ym([6, 12]),
          size: Ym([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Hm, 420),
          y: Um * Ym([.55, .8]),
          vx: 20 * (Math.random() - .5),
          fC: -Ym([30, 70]),
          drag: .6,
          size: Ym([.3, .6]),
          lifeMs: Ym([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Rb), this.canvas.style.visibility = "visible")
      }
      step(mm) {
        const Hm = mm / 1e3;
        let Um = 0;
        for (const dm of this.particles)
          if (dm.ageMs += mm, !(dm.ageMs >= dm.lifeMs)) {
            if ("converge" === dm.motion) {
              const mm = dm.ageMs / dm.lifeMs,
                Hm = mm * mm * mm;
              dm.x = dm.fromX + (dm.toX - dm.fromX) * Hm, dm.y = dm.fromY + (dm.toY - dm.fromY) * Hm
            } else {
              const mm = Math.pow(1 - dm.drag, Hm);
              dm.vx *= mm, dm.fC = dm.fC * mm + dm.gravity * Hm, dm.x += dm.vx * Hm, dm.y += dm.fC * Hm, dm.y > dm.floorY && dm.fC > 0 && (dm.y = dm.floorY, dm.fC *= -.35, dm.vx *= .6, dm.floorY = 1 / 0)
            }
            dm.rotation += dm.spin * Hm, dm.flutter += dm.flutterSpeed * Hm, this.particles[Um++] = dm
          } this.particles.length = Um
      }
      draw() {
        const mm = this.context;
        if (mm) {
          mm.setTransform(1, 0, 0, 1, 0, 0), mm.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Hm of this.particles) {
            const Um = Hm.ageMs / Hm.lifeMs,
              dm = "converge" === Hm.motion ? .35 + .65 * Um : Math.min(1, 4 * (1 - Um)),
              xm = Hm.size,
              Am = Math.cos(Hm.rotation) * xm,
              Dm = Math.sin(Hm.rotation) * xm,
              Bm = 0 === Hm.flutterSpeed ? 1 : Math.cos(Hm.flutter);
            mm.globalAlpha = dm, mm.globalCompositeOperation = Hm.additive ? "lighter" : "source-over", mm.setTransform(Am * Bm, Dm * Bm, -Dm, Am, Hm.x * this.scale, Hm.y * this.scale);
            const {
              image: Pm
            } = Hm.sprite;
            mm.drawImage(Pm, -Pm.width / 2, -Pm.height / 2)
          }
          mm.globalAlpha = 1, mm.globalCompositeOperation = "source-over"
        }
      }
    }
    var HH = Um(4865),
      UH = Um(2052),
      dH = Um(2061),
      xH = Um(4105);
    var AH = Um(3805);
    const DH = 5e3;

    function BH(mm) {
      let {
        request: Hm
      } = mm;
      const {
        t: Um
      } = (0, Dm.I)(), {
        userContext: xm
      } = (0, lm.e)(), {
        gift: sm,
        preview: Km
      } = Hm, {
        isTouchScreen: Qm
      } = (0, Bm.l)(["isTouchScreen"]), qm = function(mm) {
        var Hm;
        const Um = em.i.find((Hm => Hm.id === mm));
        return null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.id) && void 0 !== Hm ? Hm : "classic"
      }(sm.wrap), cm = (Cm = sm.gems) >= Sm[3] ? 3 : Cm >= Sm[2] ? 2 : 1;
      var Cm;
      const nm = `${qm}:t${cm}`,
        [om] = (0, dm.useState)((() => function(mm, Hm) {
          const [Um] = mm.cosmeticPacks;
          let dm = null;
          if ((0, HH.d)(mm) ? dm = "rank" : void 0 === Um && mm.premiumCurrency > 0 && (dm = "gems"), void 0 === Um) return {
            cosmetics: Hm,
            badge: dm
          };
          const xm = (0, UH.f)(Um),
            Am = void 0 === xm ? void 0 : dH.c[xm];
          if (void 0 !== Am) return {
            cosmetics: Am.cosmetics,
            badge: dm
          };
          const Dm = {
              ...Hm
            },
            Bm = new Set;
          for (const Pm of (0, xH.h)(Um)) {
            const [mm, Hm] = Pm.split("|");
            Bm.has(mm) || (Bm.add(mm), Dm[mm] = Hm)
          }
          return {
            cosmetics: Dm,
            badge: dm
          }
        }(sm.items, {
          ...xm.getPlayerCosmetics()
        }))),
        [Jm, um] = (0, dm.useState)("arrive"),
        [rm, Em] = (0, dm.useState)(0),
        [Vm, Wm] = (0, dm.useState)(!1),
        [Om, fm] = (0, dm.useState)(!1),
        [Gm, wm] = (0, dm.useState)(!1),
        Ym = (0, dm.useRef)(null),
        im = (0, dm.useRef)(null),
        BH = {
          box: (0, dm.useRef)(null),
          body: (0, dm.useRef)(null),
          lid: (0, dm.useRef)(null),
          seam: (0, dm.useRef)(null),
          character: (0, dm.useRef)(null),
          ring: (0, dm.useRef)(null),
          beam: (0, dm.useRef)(null),
          flash: (0, dm.useRef)(null),
          shake: (0, dm.useRef)(null),
          canvas: (0, dm.useRef)(null)
        };
      (0, Im.g)("paused"), (0, dm.useEffect)((() => {
        const mm = setTimeout((() => {
          wm(!0)
        }), DH);
        return () => {
          clearTimeout(mm)
        }
      }), []), (0, dm.useEffect)((() => {
        const mm = (0, AH.c)(),
          Um = BH.canvas.current,
          dm = Um && !mm ? new mH(Um, {
            wrap: qm,
            tier: cm,
            phone: Qm
          }) : null,
          xm = () => {
            null === dm || void 0 === dm || dm.resize()
          };
        window.addEventListener("resize", xm),
          function(mm) {
            for (const Hm of ["wobble", "pop", "sparkle", "sting"]) Zm.soundManager.preload(zm(Hm, mm))
          }(cm), um("arrive");
        const Am = new Tm({
          box: BH.box.current,
          body: BH.body.current,
          lid: BH.lid.current,
          seam: BH.seam.current,
          character: BH.character.current,
          ring: BH.ring.current,
          beam: BH.beam.current,
          flash: BH.flash.current,
          shake: BH.shake.current
        }, {
          tier: cm,
          timeline: gm(cm),
          reducedMotion: mm,
          fx: dm,
          onPhase: um,
          onOpened: () => {
            var mm;
            Km || ((0, Pm.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: nm
            }), null === (mm = Hm.onOpened) || void 0 === mm || mm.call(Hm))
          }
        });
        return im.current = Am, Am.arrive(), () => {
          window.removeEventListener("resize", xm), Am.dispose(), dm && (! function(mm) {
            if (mm.frameMs.length < 10) return;
            const Hm = [...mm.frameMs].sort(((mm, Hm) => mm - Hm)),
              Um = {
                frames: Hm.length,
                medianFps: Math.round(1e3 / Math.max(Hm[Math.floor(Hm.length / 2)], 1)),
                p95FrameMs: Math.round(Hm[Math.floor(.95 * Hm.length)])
              };
            window.giftOpeningFrames = Um, console.info("[gift-opening] frames", Um)
          }(dm), dm.stop())
        }
      }), [rm]);
      const PH = () => {
          (0, Mm.d)(Hm)
        },
        LH = () => {
          var mm;
          Km || (0, Pm.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${nm}:${Jm}`
          }), null === (mm = im.current) || void 0 === mm || mm.skip()
        },
        FH = Vm || Gm,
        hH = "arrive" === Jm || "wait" === Jm || "charge" === Jm,
        bH = "charge" === Jm || "reveal" === Jm || "card" === Jm || "wait" === Jm && FH,
        aH = {
          "--gift-tier": ym[cm]
        };
      return (0, Nm.jsx)(Fm.d, {
        className: "GiftOpeningScreen",
        close: "done" === Jm ? PH : bH ? LH : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Nm.jsxs)("div", {
          className: Am()("GiftOpening", `GiftOpeningTier${cm}`, `GiftOpeningPhase_${Jm}`),
          style: aH,
          ref: BH.shake,
          children: [(0, Nm.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Nm.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Nm.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Nm.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: BH.beam
            }), (0, Nm.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: BH.character,
              children: [(0, Nm.jsx)(km.e, {
                ref: Ym,
                framing: "store",
                owner: "other",
                turntableFromYaw: hH ? null : Lm.c.store.yaw,
                onReady: () => {
                  var mm, Hm;
                  null === (mm = Ym.current) || void 0 === mm || mm.resetCamera(), null === (Hm = Ym.current) || void 0 === Hm || Hm.setAllCosmetics(om.cosmetics)
                },
                onDrawn: () => {
                  Wm(!0)
                },
                onSetupFailed: () => {
                  fm(!0)
                }
              }), !hH && Om && (0, Nm.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Nm.jsx)(Rm.c, {
                  cosmetics: om.cosmetics
                })
              }), om.badge && (0, Nm.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === om.badge ? (0, Nm.jsx)(am.g, {}) : (0, Nm.jsx)(bm.d, {
                  name: "bolt"
                })
              })]
            }), (0, Nm.jsx)(pm, {
              wrap: qm,
              className: Am()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Jm
              }),
              rootRef: BH.box,
              bodyRef: BH.body,
              lidRef: BH.lid,
              seamRef: BH.seam
            }), (0, Nm.jsx)("div", {
              className: "GiftOpeningRing",
              ref: BH.ring
            })]
          }), (0, Nm.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: BH.canvas
          }), (0, Nm.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: BH.flash
          }), hH && (0, Nm.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Nm.jsx)("div", {
              className: "SmallTextBold",
              children: Um("giftOpening:sentYou", {
                name: sm.senderName
              })
            }), (0, Nm.jsx)(tm, {
              gift: sm
            })]
          }), "wait" === Jm && FH && (0, Nm.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Um("giftOpening:tapToOpen")
          }), (0, Nm.jsx)(Xm, {
            gift: sm,
            shown: "card" === Jm || "done" === Jm
          }), "done" !== Jm && (0, Nm.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": Um("giftOpening:tapToOpen"),
            onClick: () => {
              var mm;
              ("wait" !== Jm || FH) && (null === (mm = im.current) || void 0 === mm || mm.tap())
            }
          }), bH && (0, Nm.jsxs)(hm.e, {
            className: "GiftOpeningSkip",
            onClick: LH,
            children: [Um("giftOpening:skip"), " ", (0, Nm.jsx)(bm.d, {
              name: "arrow-right"
            })]
          }), "done" === Jm && (0, Nm.jsx)(jm, {
            gift: sm,
            preview: Km,
            analyticsValue: nm,
            onReplay: () => {
              Em(rm + 1)
            },
            onClose: PH
          })]
        })
      })
    }
  },
  39760: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      soundManager: () => Im,
      soundVolumes: () => Rm
    });
    var dm = Um(14223),
      xm = Um(8652),
      Am = Um(14212),
      Dm = Um(39766),
      Bm = Um(39786),
      Pm = Um(17),
      Lm = Um(14),
      Fm = Um(39775),
      hm = Um(14225),
      bm = Um(14233),
      am = Um(14215),
      km = Um(39778);
    const Rm = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class lm {
      constructor(mm, Hm) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
          src: [...(0, dm.u)(mm).src],
          pool: 15
        }), "sound")
      }
      play() {
        const mm = this._howl.play(Am.e);
        (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
        const Hm = {
          stop: () => {
            var Um;
            return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
          },
          fade: (Um, dm, xm) => {
            var Am;
            return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
          },
          rate: Um => {
            var dm;
            return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
          },
          setRelativeVolume: Um => {
            if (Um > 1) throw new Error("Volume should be <= 1");
            const dm = Lm.d.get("soundOnFromAd") ? Um : 0,
              xm = this.liveHowl();
            return xm && (0, Am.i)(xm, Math.min(1, dm * this._volumeMultiplier.getTotalMultipliedVal()), mm), Hm
          }
        };
        return Hm
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Am.k)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(mm) {
        this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
      }
    }
    const Im = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
          for (const Hm of Object.values(this.stereoSounds)) Hm.setGlobalVolume(mm)
        }))
      }
      play(mm, Hm) {
        const Um = this.loadSound(this.stereoSounds, mm).play();
        return Um.setRelativeVolume(Hm), Um
      }
      preload(mm) {
        const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
        if (0 === Hm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
        for (const Um of Hm) this.loadSound(this.stereoSounds, Um)
      }
      preloadAtIdle(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
        const Um = mm.filter((mm => !this.idlePreloads.has(mm)));
        for (const xm of Um) this.idlePreloads.add(xm);
        const dm = this.idlePreloadGeneration;
        (0, hm.e)(Um, {
          ...Hm,
          Pm: () => dm !== this.idlePreloadGeneration,
          fetchFile: mm => {
            this.idlePreloads.delete(mm);
            try {
              return this.preload(mm), Promise.resolve()
            } catch (Hm) {
              return Promise.reject(Hm)
            }
          }
        })
      }
      loadSound(mm, Hm) {
        const Um = mm[Hm];
        if (Um) return Um;
        const xm = this.makeSound(mm, Hm);
        for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
          var Am;
          mm[Dm] || this.makeSound(mm, Dm)
        }
        return xm
      }
      makeSound(mm, Hm) {
        (0, am.i)(Hm);
        const Um = new lm(Hm, Lm.d.get("soundVolume"));
        return mm[Hm] = Um, Um
      }
      freeSoundsAfterGame() {
        (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);