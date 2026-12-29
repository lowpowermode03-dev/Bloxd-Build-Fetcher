export const id = 283;
export const ids = [282, 283];
export const modules = {
  42616: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      GiftOpening: () => Ob
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(19),
      Zh = Bh(1950),
      Rh = Bh(3675),
      nh = Bh(7498),
      oh = Bh(1924),
      Wh = Bh(1835),
      Th = Bh(4803),
      Hh = Bh(3662),
      th = Bh(3636),
      fh = Bh(1388),
      Xh = Bh(6593),
      Kh = Bh(1364);
    const mh = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function wh(hh) {
      let {
        wrap: bh,
        className: Bh,
        rootRef: xh,
        bodyRef: Vh,
        lidRef: Oh,
        seamRef: vh
      } = hh;
      const Zh = mh[bh];
      return (0, Kh.jsxs)("div", {
        className: kh()("GiftBox", `GiftBoxWrap_${bh}`, Bh),
        ref: xh,
        children: [(0, Kh.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Kh.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Vh,
          children: [(0, Kh.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Kh.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Zh && (0, Kh.jsx)("span", {
                className: "GiftBoxPrint",
                children: Zh
              }), "blocks" === bh && (0, Kh.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Kh.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Kh.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Kh.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Kh.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Kh.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Oh,
              children: [(0, Kh.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Kh.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Kh.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Kh.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Kh.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Kh.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Kh.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Kh.jsx)("div", {
            className: "GiftBoxSeam",
            ref: vh
          })]
        })]
      })
    }
    var lh = Bh(7264),
      Ch = Bh(5677),
      ih = Bh(4715);

    function Yh(hh, bh) {
      const [Bh] = bh.cosmeticPacks;
      return void 0 !== Bh ? (0, ih.f)(Bh) : bh.superDays > 0 ? hh("paymentHistory:superRankDays", {
        count: bh.superDays
      }) : bh.hyperDays > 0 ? hh("paymentHistory:hyperRankDays", {
        count: bh.hyperDays
      }) : void 0 !== bh.seasonPassLevel ? hh("paymentHistory:seasonPassLevel", {
        level: bh.seasonPassLevel
      }) : hh("paymentHistory:premiumCurrency", {
        count: bh.premiumCurrency
      })
    }

    function Qh(hh) {
      var bh, Bh;
      const {
        t: xh
      } = (0, Oh.D)(), Vh = (0, Ch.c)(null !== (bh = hh.message) && void 0 !== bh ? bh : "");
      return null === Vh ? null : xh(Vh.key, {
        name: hh.recipientName,
        tier: null !== (Bh = hh.tierLabel) && void 0 !== Bh ? Bh : ""
      })
    }

    function Lh(hh) {
      let {
        gift: bh,
        shown: Bh
      } = hh;
      const {
        t: xh
      } = (0, Oh.D)(), Vh = Qh(bh);
      return (0, Kh.jsxs)("div", {
        className: kh()("GiftOpeningCard", {
          GiftOpeningCardShown: Bh
        }),
        children: [(0, Kh.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Yh(xh, bh.items)
        }), null !== Vh && (0, Kh.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Vh
        }), (0, Kh.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: bh.senderName
        })]
      })
    }

    function ph(hh) {
      let {
        gift: bh
      } = hh;
      const Bh = Qh(bh);
      return null === Bh ? null : (0, Kh.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Bh}"`
      })
    }

    function dh(hh) {
      let {
        gift: bh,
        preview: Bh,
        analyticsValue: xh,
        onReplay: Vh,
        onClose: kh
      } = hh;
      const {
        t: Rh
      } = (0, Oh.D)(), {
        gameState: nh
      } = (0, vh.m)(["gameState"]), Th = !Bh && bh.items.cosmeticPacks.length > 0 && !(0, vh.f)(nh);
      return (0, Kh.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Bh && (0, Kh.jsxs)(oh.c, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Vh,
          children: [(0, Kh.jsx)(Wh.b, {
            name: "rotate-right"
          }), " ", Rh("giftOpening:replay")]
        }), Th && (0, Kh.jsx)(oh.c, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Zh.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: xh
            }), (0, ih.q)(), kh()
          },
          children: Rh("general:customize")
        }), (0, Kh.jsx)(oh.c, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Th,
          touchPressOn: "pointerup",
          onClick: kh,
          children: Rh(Bh ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Ih = Bh(39489);
    const Jh = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Sh = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      ah = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Nh(hh, bh) {
      return "sting" === hh ? Jh[bh] : Sh[hh]
    }

    function gh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Ih.soundManager.play(Nh(hh, bh), ah[hh]).rate(Math.pow(2, 2 * Bh / 12))
      } catch (xh) {
        console.warn("[gift-opening] a sound failed to play", xh)
      }
    }
    const Fh = "cubic-bezier(0.22, 1, 0.36, 1)";
    class sh {
      constructor(hh, bh) {
        this.parts = hh, this.options = bh, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(hh) {
        this.phase = hh, this.options.onPhase(hh)
      }
      at(hh, bh) {
        this.timers.push(setTimeout(bh, hh))
      }
      animate(hh, bh, Bh) {
        this.animations.push(hh.animate(bh, {
          fill: "forwards",
          ...Bh
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: hh,
          reducedMotion: bh
        } = this.options, Bh = bh ? [{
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
        this.animate(this.parts.body, Bh, {
          duration: bh ? 200 : hh.arriveMs,
          fill: "none"
        }), this.at(bh ? 200 : hh.arriveMs, (() => {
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
        }), gh("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: hh,
          tier: bh,
          fx: Bh
        } = this.options;
        this.setPhase("charge");
        const xh = hh.wobbles,
          Vh = hh.burstAt,
          kh = (hh.chargeMs - 80) / xh.length,
          Oh = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Vh
          }];
        xh.forEach(((hh, Bh) => {
          const xh = 80 + Bh * kh;
          Oh.push({
            transform: `rotate(${hh}deg) translateX(${.3*hh}px)`,
            offset: (xh + .3 * kh) / Vh
          }), Oh.push({
            transform: `rotate(${-hh}deg) translateX(${.3*-hh}px)`,
            offset: (xh + .75 * kh) / Vh
          }), this.at(xh, (() => {
            gh("wobble", bh, Bh)
          }))
        })), Oh.push({
          transform: "rotate(0deg)",
          offset: hh.chargeMs / Vh
        }), Oh.push({
          transform: "scale(1.12, 0.84)",
          offset: (hh.chargeMs + 40) / Vh
        }), Oh.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Oh, {
          duration: Vh
        });
        const vh = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        xh.forEach(((hh, bh) => {
          const Bh = (bh + 1) / (xh.length + .5);
          vh.push({
            opacity: Bh,
            transform: `translate(-50%, -50%) scale(${.7+.5*Bh})`,
            offset: (80 + (bh + 1) * kh) / Vh
          })
        })), vh.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, vh, {
          duration: Vh,
          easing: "linear"
        });
        const Zh = this.parts.box.querySelector(".GiftBoxCracks");
        Zh && this.animate(Zh, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Vh,
          easing: "steps(3, end)"
        });
        const {
          x: Rh,
          y: nh
        } = this.boxCentre();
        null === Bh || void 0 === Bh || Bh.charge(Rh, nh, hh.chargeMs), this.at(Vh, (() => {
          this.burst(Vh)
        }))
      }
      boxCentre() {
        const hh = this.parts.box.getBoundingClientRect();
        return {
          x: hh.left + hh.width / 2,
          y: hh.top + .45 * hh.height,
          floorY: hh.bottom
        }
      }
      burst(hh) {
        const {
          timeline: bh,
          tier: Bh,
          fx: xh
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Vh = bh => Math.max(0, bh - hh),
          kh = {
            duration: 620,
            easing: Fh
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], kh);
        for (const Rh of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Rh, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], kh);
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
            easing: Fh
          }), bh.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: bh.flashAlpha,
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
            easing: Fh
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
            easing: Fh
          }), bh.kickPx > 0) {
          const hh = bh.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${hh}px, ${-hh}px)`
          }, {
            transform: `translate(${.7*-hh}px, ${.5*hh}px)`
          }, {
            transform: `translate(${.4*hh}px, ${.3*hh}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        gh("pop", Bh), gh("sparkle", Bh, 2);
        const {
          x: Oh,
          y: vh,
          floorY: Zh
        } = this.boxCentre();
        null === xh || void 0 === xh || xh.burst(Oh, vh, bh.burstParticles, Zh), this.at(Vh(bh.revealAt), (() => {
          this.reveal()
        })), this.at(Vh(bh.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Vh(bh.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: hh,
          tier: bh,
          fx: Bh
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
          easing: Fh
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
        }), gh("sting", bh), null === Bh || void 0 === Bh || Bh.linger(this.boxCentre().x, hh.buttonsAt - hh.revealAt + 1500, hh.rain)
      }
      skip() {
        var hh;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (hh = this.options.fx) || void 0 === hh || hh.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const hh of this.animations) hh.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const hh of this.timers) clearTimeout(hh);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var qh = Bh(5680);
    const zh = {
      2: 500,
      3: 1200
    };
    const ch = {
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

    function Dh(hh) {
      const bh = ch[hh];
      return {
        ...bh,
        burstAt: bh.chargeMs + bh.hitStopMs
      }
    }
    const jh = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function eh(hh, bh, Bh) {
      const xh = document.createElement("canvas"),
        Vh = Math.ceil(hh * bh);
      xh.width = Vh, xh.height = Vh;
      const kh = xh.getContext("2d");
      return kh && Bh(kh, Vh), {
        image: xh
      }
    }

    function Gh(hh, bh) {
      return eh(16, bh, ((bh, Bh) => {
        bh.fillStyle = hh, bh.fillRect(.3 * Bh, 0, .4 * Bh, Bh)
      }))
    }

    function yh(hh, bh, Bh) {
      return eh(14, Bh, ((Bh, xh) => {
        Bh.fillStyle = bh, Bh.fillRect(0, 0, xh, xh), Bh.fillStyle = hh, Bh.fillRect(0, 0, xh, .35 * xh)
      }))
    }

    function Ph(hh, bh) {
      return eh(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, bh, ((bh, Bh) => {
        const xh = Bh / 2;
        bh.fillStyle = hh, bh.beginPath();
        for (let hh = 0; hh < 10; hh++) {
          const Bh = hh % 2 === 0 ? xh : .45 * xh,
            Vh = -Math.PI / 2 + hh * Math.PI / 5;
          bh.lineTo(xh + Math.cos(Vh) * Bh, xh + Math.sin(Vh) * Bh)
        }
        bh.closePath(), bh.fill()
      }))
    }

    function rh(hh, bh) {
      return eh(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, bh, ((bh, Bh) => {
        const xh = bh.createRadialGradient(Bh / 2, Bh / 2, 0, Bh / 2, Bh / 2, Bh / 2);
        xh.addColorStop(0, "rgba(255,255,255,1)"), xh.addColorStop(.25, hh), xh.addColorStop(1, "rgba(0,0,0,0)"), bh.fillStyle = xh, bh.fillRect(0, 0, Bh, Bh)
      }))
    }
    const Uh = {
      classic: hh => [Gh("#e63946", hh), Gh("#ffffff", hh), Gh("#ffd166", hh), Gh("#2a9d8f", hh), Ph("#ffd166", hh, 14)],
      blocks: hh => [yh("#6abe30", "#8a5a33", hh), yh("#8a5a33", "#6d4426", hh), yh("#9da3a6", "#7b8083", hh), yh("#7ff3f0", "#3fb7c0", hh)],
      sweater: hh => [rh("#ffffff", hh, 18), rh("#dff3ff", hh, 12), Ph("#ffffff", hh, 12)],
      festive: hh => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((bh => function(hh, bh) {
        return eh(26, bh, ((bh, Bh) => {
          bh.font = `${Math.round(.8*Bh)}px sans-serif`, bh.textAlign = "center", bh.textBaseline = "middle", bh.fillText(hh, Bh / 2, Bh / 2 + .05 * Bh)
        }))
      }(bh, hh)))
    };
    const Ah = {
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

    function Mh(hh) {
      let [bh, Bh] = hh;
      return bh + Math.random() * (Bh - bh)
    }

    function Eh(hh) {
      return hh[Math.floor(Math.random() * hh.length)]
    }
    class uh {
      constructor(hh, bh) {
        var Bh, xh, Vh;
        this.canvas = hh, this.options = bh, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.pW = hh => {
          const bh = Math.min(hh - this.lastAt, 50);
          this.lastAt = hh, this.spawnLingering(bh), this.step(bh), this.draw();
          const Bh = hh < this.embersUntil || hh < this.rainUntil;
          this.frame = this.particles.length > 0 || Bh ? requestAnimationFrame(this.pW) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = hh.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, bh.phone ? 1.5 : 2), this.sprites = (Bh = bh.wrap, xh = jh[bh.tier], Vh = this.scale, {
          burst: Uh[Bh](Vh),
          spark: rh(xh, Vh),
          rain: [Ph("#ffc83d", Vh, 16), Gh("#ffc83d", Vh), Gh("#fff1b8", Vh)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: hh,
          clientHeight: bh
        } = this.canvas;
        this.canvas.width = Math.round(hh * this.scale), this.canvas.height = Math.round(bh * this.scale)
      }
      count(hh) {
        return Math.round(this.options.phone ? hh / 2 : hh)
      }
      add(hh) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          iN: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: hh.x,
          fromY: hh.y,
          toX: hh.x,
          toY: hh.y,
          floorY: 1 / 0,
          additive: !1,
          ...hh,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(hh, bh, Bh) {
        for (let xh = 0; xh < this.count(18 + 8 * this.options.tier); xh++) {
          const xh = Math.random() * Math.PI * 2,
            Vh = Mh([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: hh,
            y: bh,
            fromX: hh + Math.cos(xh) * Vh,
            fromY: bh + Math.sin(xh) * Vh,
            size: Mh([.5, 1]),
            lifeMs: Bh * Mh([.55, 1]),
            additive: !0
          })
        }
      }
      burst(hh, bh, Bh, xh) {
        const Vh = Ah[this.options.wrap];
        for (let kh = 0; kh < this.count(Bh); kh++) {
          const Bh = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            kh = Mh(Vh.speed);
          this.add({
            sprite: Eh(this.sprites.burst),
            x: hh + 30 * (Math.random() - .5),
            y: bh,
            vx: Math.cos(Bh) * kh,
            iN: Math.sin(Bh) * kh,
            gravity: Vh.gravity,
            drag: Vh.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Vh.flutter ? Mh([8, 16]) : 0,
            size: Mh([.7, 1.15]),
            lifeMs: Mh(Vh.lifeMs),
            floorY: Vh.bounce ? xh : 1 / 0
          })
        }
        for (let kh = 0; kh < this.count(16 + 8 * this.options.tier); kh++) {
          const Bh = Math.random() * Math.PI * 2,
            xh = Mh([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: hh,
            y: bh,
            vx: Math.cos(Bh) * xh,
            iN: Math.sin(Bh) * xh,
            gravity: 200,
            drag: .05,
            size: Mh([.4, .9]),
            lifeMs: Mh([350, 700]),
            additive: !0
          })
        }
      }
      linger(hh, bh, Bh) {
        const xh = performance.now();
        this.embersX = hh, this.embersUntil = xh + bh, this.rainUntil = Bh ? xh + Math.min(bh, 1800) : 0, this.wake()
      }
      spawnLingering(hh) {
        const {
          clientWidth: bh,
          clientHeight: Bh
        } = this.canvas, xh = performance.now(), Vh = (xh < this.embersUntil ? this.count(14) : 0) + (xh < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Vh * hh / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, xh < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Eh(this.sprites.rain),
          x: Math.random() * bh,
          y: -20,
          vx: 60 * (Math.random() - .5),
          iN: Mh([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Mh([6, 12]),
          size: Mh([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(bh, 420),
          y: Bh * Mh([.55, .8]),
          vx: 20 * (Math.random() - .5),
          iN: -Mh([30, 70]),
          drag: .6,
          size: Mh([.3, .6]),
          lifeMs: Mh([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var hh;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (hh = this.context) || void 0 === hh || hh.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.pW), this.canvas.style.visibility = "visible")
      }
      step(hh) {
        const bh = hh / 1e3;
        let Bh = 0;
        for (const xh of this.particles)
          if (xh.ageMs += hh, !(xh.ageMs >= xh.lifeMs)) {
            if ("converge" === xh.motion) {
              const hh = xh.ageMs / xh.lifeMs,
                bh = hh * hh * hh;
              xh.x = xh.fromX + (xh.toX - xh.fromX) * bh, xh.y = xh.fromY + (xh.toY - xh.fromY) * bh
            } else {
              const hh = Math.pow(1 - xh.drag, bh);
              xh.vx *= hh, xh.iN = xh.iN * hh + xh.gravity * bh, xh.x += xh.vx * bh, xh.y += xh.iN * bh, xh.y > xh.floorY && xh.iN > 0 && (xh.y = xh.floorY, xh.iN *= -.35, xh.vx *= .6, xh.floorY = 1 / 0)
            }
            xh.rotation += xh.spin * bh, xh.flutter += xh.flutterSpeed * bh, this.particles[Bh++] = xh
          } this.particles.length = Bh
      }
      draw() {
        const hh = this.context;
        if (hh) {
          hh.setTransform(1, 0, 0, 1, 0, 0), hh.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const bh of this.particles) {
            const Bh = bh.ageMs / bh.lifeMs,
              xh = "converge" === bh.motion ? .35 + .65 * Bh : Math.min(1, 4 * (1 - Bh)),
              Vh = bh.size,
              kh = Math.cos(bh.rotation) * Vh,
              Oh = Math.sin(bh.rotation) * Vh,
              vh = 0 === bh.flutterSpeed ? 1 : Math.cos(bh.flutter);
            hh.globalAlpha = xh, hh.globalCompositeOperation = bh.additive ? "lighter" : "source-over", hh.setTransform(kh * vh, Oh * vh, -Oh, kh, bh.x * this.scale, bh.y * this.scale);
            const {
              image: Zh
            } = bh.sprite;
            hh.drawImage(Zh, -Zh.width / 2, -Zh.height / 2)
          }
          hh.globalAlpha = 1, hh.globalCompositeOperation = "source-over"
        }
      }
    }
    var hb = Bh(4772),
      bb = Bh(2017),
      Bb = Bh(2022),
      xb = Bh(3977);
    var Vb = Bh(3689);
    const kb = 5e3;

    function Ob(hh) {
      let {
        request: bh
      } = hh;
      const {
        t: Bh
      } = (0, Oh.D)(), {
        userContext: Vh
      } = (0, fh.e)(), {
        gift: mh,
        preview: Ch
      } = bh, {
        isTouchScreen: ih
      } = (0, vh.m)(["isTouchScreen"]), Yh = function(hh) {
        var bh;
        const Bh = qh.g.find((bh => bh.id === hh));
        return null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : "classic"
      }(mh.wrap), Qh = (Jh = mh.gems) >= zh[3] ? 3 : Jh >= zh[2] ? 2 : 1;
      var Jh;
      const Sh = `${Yh}:t${Qh}`,
        [ah] = (0, xh.useState)((() => function(hh, bh) {
          const [Bh] = hh.cosmeticPacks;
          let xh = null;
          if ((0, hb.f)(hh) ? xh = "rank" : void 0 === Bh && hh.premiumCurrency > 0 && (xh = "gems"), void 0 === Bh) return {
            cosmetics: bh,
            badge: xh
          };
          const Vh = (0, bb.f)(Bh),
            kh = void 0 === Vh ? void 0 : Bb.d[Vh];
          if (void 0 !== kh) return {
            cosmetics: kh.cosmetics,
            badge: xh
          };
          const Oh = {
              ...bh
            },
            vh = new Set;
          for (const Zh of (0, xb.k)(Bh)) {
            const [hh, bh] = Zh.split("|");
            vh.has(hh) || (vh.add(hh), Oh[hh] = bh)
          }
          return {
            cosmetics: Oh,
            badge: xh
          }
        }(mh.items, {
          ...Vh.getPlayerCosmetics()
        }))),
        [gh, Fh] = (0, xh.useState)("arrive"),
        [ch, eh] = (0, xh.useState)(0),
        [Gh, yh] = (0, xh.useState)(!1),
        [Ph, rh] = (0, xh.useState)(!1),
        [Uh, Ah] = (0, xh.useState)(!1),
        Mh = (0, xh.useRef)(null),
        Eh = (0, xh.useRef)(null),
        Ob = {
          box: (0, xh.useRef)(null),
          body: (0, xh.useRef)(null),
          lid: (0, xh.useRef)(null),
          seam: (0, xh.useRef)(null),
          character: (0, xh.useRef)(null),
          ring: (0, xh.useRef)(null),
          beam: (0, xh.useRef)(null),
          flash: (0, xh.useRef)(null),
          shake: (0, xh.useRef)(null),
          canvas: (0, xh.useRef)(null)
        };
      (0, Xh.d)("paused"), (0, xh.useEffect)((() => {
        const hh = setTimeout((() => {
          Ah(!0)
        }), kb);
        return () => {
          clearTimeout(hh)
        }
      }), []), (0, xh.useEffect)((() => {
        const hh = (0, Vb.d)(),
          Bh = Ob.canvas.current,
          xh = Bh && !hh ? new uh(Bh, {
            wrap: Yh,
            tier: Qh,
            phone: ih
          }) : null,
          Vh = () => {
            null === xh || void 0 === xh || xh.resize()
          };
        window.addEventListener("resize", Vh),
          function(hh) {
            for (const bh of ["wobble", "pop", "sparkle", "sting"]) Ih.soundManager.preload(Nh(bh, hh))
          }(Qh), Fh("arrive");
        const kh = new sh({
          box: Ob.box.current,
          body: Ob.body.current,
          lid: Ob.lid.current,
          seam: Ob.seam.current,
          character: Ob.character.current,
          ring: Ob.ring.current,
          beam: Ob.beam.current,
          flash: Ob.flash.current,
          shake: Ob.shake.current
        }, {
          tier: Qh,
          timeline: Dh(Qh),
          reducedMotion: hh,
          fx: xh,
          onPhase: Fh,
          onOpened: () => {
            var hh;
            Ch || ((0, Zh.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Sh
            }), null === (hh = bh.onOpened) || void 0 === hh || hh.call(bh))
          }
        });
        return Eh.current = kh, kh.arrive(), () => {
          window.removeEventListener("resize", Vh), kh.dispose(), xh && (! function(hh) {
            if (hh.frameMs.length < 10) return;
            const bh = [...hh.frameMs].sort(((hh, bh) => hh - bh)),
              Bh = {
                frames: bh.length,
                medianFps: Math.round(1e3 / Math.max(bh[Math.floor(bh.length / 2)], 1)),
                p95FrameMs: Math.round(bh[Math.floor(.95 * bh.length)])
              };
            window.giftOpeningFrames = Bh, console.info("[gift-opening] frames", Bh)
          }(xh), xh.stop())
        }
      }), [ch]);
      const vb = () => {
          (0, lh.d)(bh)
        },
        Zb = () => {
          var hh;
          Ch || (0, Zh.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Sh}:${gh}`
          }), null === (hh = Eh.current) || void 0 === hh || hh.skip()
        },
        Rb = Gh || Uh,
        nb = "arrive" === gh || "wait" === gh || "charge" === gh,
        ob = "charge" === gh || "reveal" === gh || "card" === gh || "wait" === gh && Rb,
        Wb = {
          "--gift-tier": jh[Qh]
        };
      return (0, Kh.jsx)(nh.c, {
        className: "GiftOpeningScreen",
        close: "done" === gh ? vb : ob ? Zb : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Kh.jsxs)("div", {
          className: kh()("GiftOpening", `GiftOpeningTier${Qh}`, `GiftOpeningPhase_${gh}`),
          style: Wb,
          ref: Ob.shake,
          children: [(0, Kh.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Kh.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Kh.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Kh.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Ob.beam
            }), (0, Kh.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Ob.character,
              children: [(0, Kh.jsx)(Hh.d, {
                ref: Mh,
                framing: "store",
                owner: "other",
                turntableFromYaw: nb ? null : Rh.e.store.yaw,
                onReady: () => {
                  var hh, bh;
                  null === (hh = Mh.current) || void 0 === hh || hh.resetCamera(), null === (bh = Mh.current) || void 0 === bh || bh.setAllCosmetics(ah.cosmetics)
                },
                onDrawn: () => {
                  yh(!0)
                },
                onSetupFailed: () => {
                  rh(!0)
                }
              }), !nb && Ph && (0, Kh.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Kh.jsx)(th.e, {
                  cosmetics: ah.cosmetics
                })
              }), ah.badge && (0, Kh.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === ah.badge ? (0, Kh.jsx)(Th.n, {}) : (0, Kh.jsx)(Wh.b, {
                  name: "bolt"
                })
              })]
            }), (0, Kh.jsx)(wh, {
              wrap: Yh,
              className: kh()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === gh
              }),
              rootRef: Ob.box,
              bodyRef: Ob.body,
              lidRef: Ob.lid,
              seamRef: Ob.seam
            }), (0, Kh.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Ob.ring
            })]
          }), (0, Kh.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Ob.canvas
          }), (0, Kh.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Ob.flash
          }), nb && (0, Kh.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Kh.jsx)("div", {
              className: "SmallTextBold",
              children: Bh("giftOpening:sentYou", {
                name: mh.senderName
              })
            }), (0, Kh.jsx)(ph, {
              gift: mh
            })]
          }), "wait" === gh && Rb && (0, Kh.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Bh("giftOpening:tapToOpen")
          }), (0, Kh.jsx)(Lh, {
            gift: mh,
            shown: "card" === gh || "done" === gh
          }), "done" !== gh && (0, Kh.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": Bh("giftOpening:tapToOpen"),
            onClick: () => {
              var hh;
              ("wait" !== gh || Rb) && (null === (hh = Eh.current) || void 0 === hh || hh.tap())
            }
          }), ob && (0, Kh.jsxs)(oh.f, {
            className: "GiftOpeningSkip",
            onClick: Zb,
            children: [Bh("giftOpening:skip"), " ", (0, Kh.jsx)(Wh.b, {
              name: "arrow-right"
            })]
          }), "done" === gh && (0, Kh.jsx)(dh, {
            gift: mh,
            preview: Ch,
            analyticsValue: Sh,
            onReplay: () => {
              eh(ch + 1)
            },
            onClose: vb
          })]
        })
      })
    }
  },
  39489: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      soundManager: () => Xh,
      soundVolumes: () => th
    });
    var xh = Bh(14148),
      Vh = Bh(8465),
      kh = Bh(14134),
      Oh = Bh(39497),
      vh = Bh(39514),
      Zh = Bh(23),
      Rh = Bh(19),
      nh = Bh(39501),
      oh = Bh(14156),
      Wh = Bh(14162),
      Th = Bh(14142),
      Hh = Bh(39509);
    const th = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class fh {
      constructor(hh, bh) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vh.i, this._volumeMultiplier.setMultiplierType("globalVolume", bh), this._howl = (0, Oh.countDecodesAs)(new Vh.Howl({
          src: [...(0, xh.r)(hh).src],
          pool: 15
        }), "sound")
      }
      play() {
        const hh = this._howl.play(kh.c);
        (0, kh.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), hh);
        const bh = {
          stop: () => {
            var Bh;
            return null === (Bh = this.liveHowl()) || void 0 === Bh || Bh.stop(hh), bh
          },
          fade: (Bh, xh, Vh) => {
            var kh;
            return null === (kh = this.liveHowl()) || void 0 === kh || kh.fade(Bh, xh, Vh, hh), bh
          },
          rate: Bh => {
            var xh;
            return null === (xh = this.liveHowl()) || void 0 === xh || xh.rate(Bh, hh), bh
          },
          setRelativeVolume: Bh => {
            if (Bh > 1) throw new Error("Volume should be <= 1");
            const xh = Rh.d.get("soundOnFromAd") ? Bh : 0,
              Vh = this.liveHowl();
            return Vh && (0, kh.f)(Vh, Math.min(1, xh * this._volumeMultiplier.getTotalMultipliedVal()), hh), bh
          }
        };
        return bh
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, kh.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(hh) {
        this._volumeMultiplier.setMultiplierType("globalVolume", hh), this._howl.volume(hh)
      }
    }
    const Xh = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
          for (const bh of Object.values(this.stereoSounds)) bh.setGlobalVolume(hh)
        }))
      }
      play(hh, bh) {
        const Bh = this.loadSound(this.stereoSounds, hh).play();
        return Bh.setRelativeVolume(bh), Bh
      }
      preload(hh) {
        const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
        if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
        for (const Bh of bh) this.loadSound(this.stereoSounds, Bh)
      }
      preloadAtIdle(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
        const Bh = hh.filter((hh => !this.idlePreloads.has(hh)));
        for (const Vh of Bh) this.idlePreloads.add(Vh);
        const xh = this.idlePreloadGeneration;
        (0, oh.e)(Bh, {
          ...bh,
          Zh: () => xh !== this.idlePreloadGeneration,
          fetchFile: hh => {
            this.idlePreloads.delete(hh);
            try {
              return this.preload(hh), Promise.resolve()
            } catch (bh) {
              return Promise.reject(bh)
            }
          }
        })
      }
      loadSound(hh, bh) {
        const Bh = hh[bh];
        if (Bh) return Bh;
        const Vh = this.makeSound(hh, bh);
        for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
          var kh;
          hh[Oh] || this.makeSound(hh, Oh)
        }
        return Vh
      }
      makeSound(hh, bh) {
        (0, Th.e)(bh);
        const Bh = new fh(bh, Rh.d.get("soundVolume"));
        return hh[bh] = Bh, Bh
      }
      freeSoundsAfterGame() {
        (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);