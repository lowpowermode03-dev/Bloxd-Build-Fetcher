export const id = 283;
export const ids = [282, 283];
export const modules = {
  42671: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      GiftOpening: () => Od
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(14),
      Ww = xw(2073),
      Sw = xw(3805),
      Cw = xw(7621),
      Hw = xw(2053),
      bw = xw(1943),
      mw = xw(4943),
      Dw = xw(3793),
      Yw = xw(3765),
      tw = xw(1473),
      Mw = xw(6638),
      nw = xw(1446);
    const Vw = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Iw(ww) {
      let {
        wrap: dw,
        className: xw,
        rootRef: sw,
        bodyRef: Kw,
        lidRef: vw,
        seamRef: Ow
      } = ww;
      const Ww = Vw[dw];
      return (0, nw.jsxs)("div", {
        className: ow()("GiftBox", `GiftBoxWrap_${dw}`, xw),
        ref: sw,
        children: [(0, nw.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, nw.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Kw,
          children: [(0, nw.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, nw.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Ww && (0, nw.jsx)("span", {
                className: "GiftBoxPrint",
                children: Ww
              }), "blocks" === dw && (0, nw.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, nw.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, nw.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, nw.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, nw.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, nw.jsxs)("div", {
              className: "GiftBoxLid",
              ref: vw,
              children: [(0, nw.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, nw.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, nw.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, nw.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, nw.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, nw.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, nw.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, nw.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Ow
          })]
        })]
      })
    }
    var Nw = xw(7386),
      Pw = xw(5776),
      yw = xw(4855);

    function Ew(ww, dw) {
      const [xw] = dw.cosmeticPacks;
      return void 0 !== xw ? (0, yw.l)(xw) : dw.superDays > 0 ? ww("paymentHistory:superRankDays", {
        count: dw.superDays
      }) : dw.hyperDays > 0 ? ww("paymentHistory:hyperRankDays", {
        count: dw.hyperDays
      }) : void 0 !== dw.seasonPassLevel ? ww("paymentHistory:seasonPassLevel", {
        level: dw.seasonPassLevel
      }) : ww("paymentHistory:premiumCurrency", {
        count: dw.premiumCurrency
      })
    }

    function fw(ww) {
      var dw, xw;
      const {
        t: sw
      } = (0, vw.I)(), Kw = (0, Pw.g)(null !== (dw = ww.message) && void 0 !== dw ? dw : "");
      return null === Kw ? null : sw(Kw.key, {
        name: ww.recipientName,
        tier: null !== (xw = ww.tierLabel) && void 0 !== xw ? xw : ""
      })
    }

    function Jw(ww) {
      let {
        gift: dw,
        shown: xw
      } = ww;
      const {
        t: sw
      } = (0, vw.I)(), Kw = fw(dw);
      return (0, nw.jsxs)("div", {
        className: ow()("GiftOpeningCard", {
          GiftOpeningCardShown: xw
        }),
        children: [(0, nw.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Ew(sw, dw.items)
        }), null !== Kw && (0, nw.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Kw
        }), (0, nw.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: dw.senderName
        })]
      })
    }

    function pw(ww) {
      let {
        gift: dw
      } = ww;
      const xw = fw(dw);
      return null === xw ? null : (0, nw.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${xw}"`
      })
    }

    function Tw(ww) {
      let {
        gift: dw,
        preview: xw,
        analyticsValue: sw,
        onReplay: Kw,
        onClose: ow
      } = ww;
      const {
        t: Sw
      } = (0, vw.I)(), {
        gameState: Cw
      } = (0, Ow.o)(["gameState"]), mw = !xw && dw.items.cosmeticPacks.length > 0 && !(0, Ow.e)(Cw);
      return (0, nw.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [xw && (0, nw.jsxs)(Hw.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Kw,
          children: [(0, nw.jsx)(bw.b, {
            name: "rotate-right"
          }), " ", Sw("giftOpening:replay")]
        }), mw && (0, nw.jsx)(Hw.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Ww.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: sw
            }), (0, yw.u)(), ow()
          },
          children: Sw("general:customize")
        }), (0, nw.jsx)(Hw.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !mw,
          touchPressOn: "pointerup",
          onClick: ow,
          children: Sw(xw ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Uw = xw(39608);
    const iw = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      aw = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      Aw = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function jw(ww, dw) {
      return "sting" === ww ? iw[dw] : aw[ww]
    }

    function hw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Uw.soundManager.play(jw(ww, dw), Aw[ww]).rate(Math.pow(2, 2 * xw / 12))
      } catch (sw) {
        console.warn("[gift-opening] a sound failed to play", sw)
      }
    }
    const qw = "cubic-bezier(0.22, 1, 0.36, 1)";
    class uw {
      constructor(ww, dw) {
        this.parts = ww, this.options = dw, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ww) {
        this.phase = ww, this.options.onPhase(ww)
      }
      at(ww, dw) {
        this.timers.push(setTimeout(dw, ww))
      }
      animate(ww, dw, xw) {
        this.animations.push(ww.animate(dw, {
          fill: "forwards",
          ...xw
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ww,
          reducedMotion: dw
        } = this.options, xw = dw ? [{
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
        this.animate(this.parts.body, xw, {
          duration: dw ? 200 : ww.arriveMs,
          fill: "none"
        }), this.at(dw ? 200 : ww.arriveMs, (() => {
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
        }), hw("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ww,
          tier: dw,
          fx: xw
        } = this.options;
        this.setPhase("charge");
        const sw = ww.wobbles,
          Kw = ww.burstAt,
          ow = (ww.chargeMs - 80) / sw.length,
          vw = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Kw
          }];
        sw.forEach(((ww, xw) => {
          const sw = 80 + xw * ow;
          vw.push({
            transform: `rotate(${ww}deg) translateX(${.3*ww}px)`,
            offset: (sw + .3 * ow) / Kw
          }), vw.push({
            transform: `rotate(${-ww}deg) translateX(${.3*-ww}px)`,
            offset: (sw + .75 * ow) / Kw
          }), this.at(sw, (() => {
            hw("wobble", dw, xw)
          }))
        })), vw.push({
          transform: "rotate(0deg)",
          offset: ww.chargeMs / Kw
        }), vw.push({
          transform: "scale(1.12, 0.84)",
          offset: (ww.chargeMs + 40) / Kw
        }), vw.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, vw, {
          duration: Kw
        });
        const Ow = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        sw.forEach(((ww, dw) => {
          const xw = (dw + 1) / (sw.length + .5);
          Ow.push({
            opacity: xw,
            transform: `translate(-50%, -50%) scale(${.7+.5*xw})`,
            offset: (80 + (dw + 1) * ow) / Kw
          })
        })), Ow.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Ow, {
          duration: Kw,
          easing: "linear"
        });
        const Ww = this.parts.box.querySelector(".GiftBoxCracks");
        Ww && this.animate(Ww, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Kw,
          easing: "steps(3, end)"
        });
        const {
          x: Sw,
          y: Cw
        } = this.boxCentre();
        null === xw || void 0 === xw || xw.charge(Sw, Cw, ww.chargeMs), this.at(Kw, (() => {
          this.burst(Kw)
        }))
      }
      boxCentre() {
        const ww = this.parts.box.getBoundingClientRect();
        return {
          x: ww.left + ww.width / 2,
          y: ww.top + .45 * ww.height,
          floorY: ww.bottom
        }
      }
      burst(ww) {
        const {
          timeline: dw,
          tier: xw,
          fx: sw
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Kw = dw => Math.max(0, dw - ww),
          ow = {
            duration: 620,
            easing: qw
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], ow);
        for (const Sw of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Sw, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], ow);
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
            easing: qw
          }), dw.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: dw.flashAlpha,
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
            easing: qw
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
            easing: qw
          }), dw.kickPx > 0) {
          const ww = dw.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${ww}px, ${-ww}px)`
          }, {
            transform: `translate(${.7*-ww}px, ${.5*ww}px)`
          }, {
            transform: `translate(${.4*ww}px, ${.3*ww}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        hw("pop", xw), hw("sparkle", xw, 2);
        const {
          x: vw,
          y: Ow,
          floorY: Ww
        } = this.boxCentre();
        null === sw || void 0 === sw || sw.burst(vw, Ow, dw.burstParticles, Ww), this.at(Kw(dw.revealAt), (() => {
          this.reveal()
        })), this.at(Kw(dw.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Kw(dw.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ww,
          tier: dw,
          fx: xw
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
          easing: qw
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
        }), hw("sting", dw), null === xw || void 0 === xw || xw.linger(this.boxCentre().x, ww.buttonsAt - ww.revealAt + 1500, ww.rain)
      }
      skip() {
        var ww;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ww = this.options.fx) || void 0 === ww || ww.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const ww of this.animations) ww.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const ww of this.timers) clearTimeout(ww);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var rw = xw(5782);
    const lw = {
      2: 500,
      3: 1200
    };
    const kw = {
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

    function Qw(ww) {
      const dw = kw[ww];
      return {
        ...dw,
        burstAt: dw.chargeMs + dw.hitStopMs
      }
    }
    const Rw = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function zw(ww, dw, xw) {
      const sw = document.createElement("canvas"),
        Kw = Math.ceil(ww * dw);
      sw.width = Kw, sw.height = Kw;
      const ow = sw.getContext("2d");
      return ow && xw(ow, Kw), {
        image: sw
      }
    }

    function ew(ww, dw) {
      return zw(16, dw, ((dw, xw) => {
        dw.fillStyle = ww, dw.fillRect(.3 * xw, 0, .4 * xw, xw)
      }))
    }

    function Gw(ww, dw, xw) {
      return zw(14, xw, ((xw, sw) => {
        xw.fillStyle = dw, xw.fillRect(0, 0, sw, sw), xw.fillStyle = ww, xw.fillRect(0, 0, sw, .35 * sw)
      }))
    }

    function Fw(ww, dw) {
      return zw(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, dw, ((dw, xw) => {
        const sw = xw / 2;
        dw.fillStyle = ww, dw.beginPath();
        for (let ww = 0; ww < 10; ww++) {
          const xw = ww % 2 === 0 ? sw : .45 * sw,
            Kw = -Math.PI / 2 + ww * Math.PI / 5;
          dw.lineTo(sw + Math.cos(Kw) * xw, sw + Math.sin(Kw) * xw)
        }
        dw.closePath(), dw.fill()
      }))
    }

    function Zw(ww, dw) {
      return zw(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, dw, ((dw, xw) => {
        const sw = dw.createRadialGradient(xw / 2, xw / 2, 0, xw / 2, xw / 2, xw / 2);
        sw.addColorStop(0, "rgba(255,255,255,1)"), sw.addColorStop(.25, ww), sw.addColorStop(1, "rgba(0,0,0,0)"), dw.fillStyle = sw, dw.fillRect(0, 0, xw, xw)
      }))
    }
    const Xw = {
      classic: ww => [ew("#e63946", ww), ew("#ffffff", ww), ew("#ffd166", ww), ew("#2a9d8f", ww), Fw("#ffd166", ww, 14)],
      blocks: ww => [Gw("#6abe30", "#8a5a33", ww), Gw("#8a5a33", "#6d4426", ww), Gw("#9da3a6", "#7b8083", ww), Gw("#7ff3f0", "#3fb7c0", ww)],
      sweater: ww => [Zw("#ffffff", ww, 18), Zw("#dff3ff", ww, 12), Fw("#ffffff", ww, 12)],
      festive: ww => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((dw => function(ww, dw) {
        return zw(26, dw, ((dw, xw) => {
          dw.font = `${Math.round(.8*xw)}px sans-serif`, dw.textAlign = "center", dw.textBaseline = "middle", dw.fillText(ww, xw / 2, xw / 2 + .05 * xw)
        }))
      }(dw, ww)))
    };
    const Bw = {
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

    function Lw(ww) {
      let [dw, xw] = ww;
      return dw + Math.random() * (xw - dw)
    }

    function gw(ww) {
      return ww[Math.floor(Math.random() * ww.length)]
    }
    class wd {
      constructor(ww, dw) {
        var xw, sw, Kw;
        this.canvas = ww, this.options = dw, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.rb = ww => {
          const dw = Math.min(ww - this.lastAt, 50);
          this.lastAt = ww, this.spawnLingering(dw), this.step(dw), this.draw();
          const xw = ww < this.embersUntil || ww < this.rainUntil;
          this.frame = this.particles.length > 0 || xw ? requestAnimationFrame(this.rb) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ww.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, dw.phone ? 1.5 : 2), this.sprites = (xw = dw.wrap, sw = Rw[dw.tier], Kw = this.scale, {
          burst: Xw[xw](Kw),
          spark: Zw(sw, Kw),
          rain: [Fw("#ffc83d", Kw, 16), ew("#ffc83d", Kw), ew("#fff1b8", Kw)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ww,
          clientHeight: dw
        } = this.canvas;
        this.canvas.width = Math.round(ww * this.scale), this.canvas.height = Math.round(dw * this.scale)
      }
      count(ww) {
        return Math.round(this.options.phone ? ww / 2 : ww)
      }
      add(ww) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          Bp: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: ww.x,
          fromY: ww.y,
          toX: ww.x,
          toY: ww.y,
          floorY: 1 / 0,
          additive: !1,
          ...ww,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(ww, dw, xw) {
        for (let sw = 0; sw < this.count(18 + 8 * this.options.tier); sw++) {
          const sw = Math.random() * Math.PI * 2,
            Kw = Lw([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ww,
            y: dw,
            fromX: ww + Math.cos(sw) * Kw,
            fromY: dw + Math.sin(sw) * Kw,
            size: Lw([.5, 1]),
            lifeMs: xw * Lw([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ww, dw, xw, sw) {
        const Kw = Bw[this.options.wrap];
        for (let ow = 0; ow < this.count(xw); ow++) {
          const xw = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            ow = Lw(Kw.speed);
          this.add({
            sprite: gw(this.sprites.burst),
            x: ww + 30 * (Math.random() - .5),
            y: dw,
            vx: Math.cos(xw) * ow,
            Bp: Math.sin(xw) * ow,
            gravity: Kw.gravity,
            drag: Kw.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Kw.flutter ? Lw([8, 16]) : 0,
            size: Lw([.7, 1.15]),
            lifeMs: Lw(Kw.lifeMs),
            floorY: Kw.bounce ? sw : 1 / 0
          })
        }
        for (let ow = 0; ow < this.count(16 + 8 * this.options.tier); ow++) {
          const xw = Math.random() * Math.PI * 2,
            sw = Lw([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ww,
            y: dw,
            vx: Math.cos(xw) * sw,
            Bp: Math.sin(xw) * sw,
            gravity: 200,
            drag: .05,
            size: Lw([.4, .9]),
            lifeMs: Lw([350, 700]),
            additive: !0
          })
        }
      }
      linger(ww, dw, xw) {
        const sw = performance.now();
        this.embersX = ww, this.embersUntil = sw + dw, this.rainUntil = xw ? sw + Math.min(dw, 1800) : 0, this.wake()
      }
      spawnLingering(ww) {
        const {
          clientWidth: dw,
          clientHeight: xw
        } = this.canvas, sw = performance.now(), Kw = (sw < this.embersUntil ? this.count(14) : 0) + (sw < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Kw * ww / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, sw < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: gw(this.sprites.rain),
          x: Math.random() * dw,
          y: -20,
          vx: 60 * (Math.random() - .5),
          Bp: Lw([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Lw([6, 12]),
          size: Lw([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(dw, 420),
          y: xw * Lw([.55, .8]),
          vx: 20 * (Math.random() - .5),
          Bp: -Lw([30, 70]),
          drag: .6,
          size: Lw([.3, .6]),
          lifeMs: Lw([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var ww;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ww = this.context) || void 0 === ww || ww.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.rb), this.canvas.style.visibility = "visible")
      }
      step(ww) {
        const dw = ww / 1e3;
        let xw = 0;
        for (const sw of this.particles)
          if (sw.ageMs += ww, !(sw.ageMs >= sw.lifeMs)) {
            if ("converge" === sw.motion) {
              const ww = sw.ageMs / sw.lifeMs,
                dw = ww * ww * ww;
              sw.x = sw.fromX + (sw.toX - sw.fromX) * dw, sw.y = sw.fromY + (sw.toY - sw.fromY) * dw
            } else {
              const ww = Math.pow(1 - sw.drag, dw);
              sw.vx *= ww, sw.Bp = sw.Bp * ww + sw.gravity * dw, sw.x += sw.vx * dw, sw.y += sw.Bp * dw, sw.y > sw.floorY && sw.Bp > 0 && (sw.y = sw.floorY, sw.Bp *= -.35, sw.vx *= .6, sw.floorY = 1 / 0)
            }
            sw.rotation += sw.spin * dw, sw.flutter += sw.flutterSpeed * dw, this.particles[xw++] = sw
          } this.particles.length = xw
      }
      draw() {
        const ww = this.context;
        if (ww) {
          ww.setTransform(1, 0, 0, 1, 0, 0), ww.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const dw of this.particles) {
            const xw = dw.ageMs / dw.lifeMs,
              sw = "converge" === dw.motion ? .35 + .65 * xw : Math.min(1, 4 * (1 - xw)),
              Kw = dw.size,
              ow = Math.cos(dw.rotation) * Kw,
              vw = Math.sin(dw.rotation) * Kw,
              Ow = 0 === dw.flutterSpeed ? 1 : Math.cos(dw.flutter);
            ww.globalAlpha = sw, ww.globalCompositeOperation = dw.additive ? "lighter" : "source-over", ww.setTransform(ow * Ow, vw * Ow, -vw, ow, dw.x * this.scale, dw.y * this.scale);
            const {
              image: Ww
            } = dw.sprite;
            ww.drawImage(Ww, -Ww.width / 2, -Ww.height / 2)
          }
          ww.globalAlpha = 1, ww.globalCompositeOperation = "source-over"
        }
      }
    }
    var dd = xw(4905),
      xd = xw(2179),
      sd = xw(2185),
      Kd = xw(4119);
    var od = xw(3823);
    const vd = 5e3;

    function Od(ww) {
      let {
        request: dw
      } = ww;
      const {
        t: xw
      } = (0, vw.I)(), {
        userContext: Kw
      } = (0, tw.b)(), {
        gift: Vw,
        preview: Pw
      } = dw, {
        isTouchScreen: yw
      } = (0, Ow.o)(["isTouchScreen"]), Ew = function(ww) {
        var dw;
        const xw = rw.f.find((dw => dw.id === ww));
        return null !== (dw = null === xw || void 0 === xw ? void 0 : xw.id) && void 0 !== dw ? dw : "classic"
      }(Vw.wrap), fw = (iw = Vw.gems) >= lw[3] ? 3 : iw >= lw[2] ? 2 : 1;
      var iw;
      const aw = `${Ew}:t${fw}`,
        [Aw] = (0, sw.useState)((() => function(ww, dw) {
          const [xw] = ww.cosmeticPacks;
          let sw = null;
          if ((0, dd.h)(ww) ? sw = "rank" : void 0 === xw && ww.premiumCurrency > 0 && (sw = "gems"), void 0 === xw) return {
            cosmetics: dw,
            badge: sw
          };
          const Kw = (0, xd.e)(xw),
            ow = void 0 === Kw ? void 0 : sd.b[Kw];
          if (void 0 !== ow) return {
            cosmetics: ow.cosmetics,
            badge: sw
          };
          const vw = {
              ...dw
            },
            Ow = new Set;
          for (const Ww of (0, Kd.j)(xw)) {
            const [ww, dw] = Ww.split("|");
            Ow.has(ww) || (Ow.add(ww), vw[ww] = dw)
          }
          return {
            cosmetics: vw,
            badge: sw
          }
        }(Vw.items, {
          ...Kw.getPlayerCosmetics()
        }))),
        [hw, qw] = (0, sw.useState)("arrive"),
        [kw, zw] = (0, sw.useState)(0),
        [ew, Gw] = (0, sw.useState)(!1),
        [Fw, Zw] = (0, sw.useState)(!1),
        [Xw, Bw] = (0, sw.useState)(!1),
        Lw = (0, sw.useRef)(null),
        gw = (0, sw.useRef)(null),
        Od = {
          box: (0, sw.useRef)(null),
          body: (0, sw.useRef)(null),
          lid: (0, sw.useRef)(null),
          seam: (0, sw.useRef)(null),
          character: (0, sw.useRef)(null),
          ring: (0, sw.useRef)(null),
          beam: (0, sw.useRef)(null),
          flash: (0, sw.useRef)(null),
          shake: (0, sw.useRef)(null),
          canvas: (0, sw.useRef)(null)
        };
      (0, Mw.f)("paused"), (0, sw.useEffect)((() => {
        const ww = setTimeout((() => {
          Bw(!0)
        }), vd);
        return () => {
          clearTimeout(ww)
        }
      }), []), (0, sw.useEffect)((() => {
        const ww = (0, od.b)(),
          xw = Od.canvas.current,
          sw = xw && !ww ? new wd(xw, {
            wrap: Ew,
            tier: fw,
            phone: yw
          }) : null,
          Kw = () => {
            null === sw || void 0 === sw || sw.resize()
          };
        window.addEventListener("resize", Kw),
          function(ww) {
            for (const dw of ["wobble", "pop", "sparkle", "sting"]) Uw.soundManager.preload(jw(dw, ww))
          }(fw), qw("arrive");
        const ow = new uw({
          box: Od.box.current,
          body: Od.body.current,
          lid: Od.lid.current,
          seam: Od.seam.current,
          character: Od.character.current,
          ring: Od.ring.current,
          beam: Od.beam.current,
          flash: Od.flash.current,
          shake: Od.shake.current
        }, {
          tier: fw,
          timeline: Qw(fw),
          reducedMotion: ww,
          fx: sw,
          onPhase: qw,
          onOpened: () => {
            var ww;
            Pw || ((0, Ww.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: aw
            }), null === (ww = dw.onOpened) || void 0 === ww || ww.call(dw))
          }
        });
        return gw.current = ow, ow.arrive(), () => {
          window.removeEventListener("resize", Kw), ow.dispose(), sw && (! function(ww) {
            if (ww.frameMs.length < 10) return;
            const dw = [...ww.frameMs].sort(((ww, dw) => ww - dw)),
              xw = {
                frames: dw.length,
                medianFps: Math.round(1e3 / Math.max(dw[Math.floor(dw.length / 2)], 1)),
                p95FrameMs: Math.round(dw[Math.floor(.95 * dw.length)])
              };
            window.giftOpeningFrames = xw, console.info("[gift-opening] frames", xw)
          }(sw), sw.stop())
        }
      }), [kw]);
      const Wd = () => {
          (0, Nw.c)(dw)
        },
        Sd = () => {
          var ww;
          Pw || (0, Ww.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${aw}:${hw}`
          }), null === (ww = gw.current) || void 0 === ww || ww.skip()
        },
        Cd = ew || Xw,
        Hd = "arrive" === hw || "wait" === hw || "charge" === hw,
        bd = "charge" === hw || "reveal" === hw || "card" === hw || "wait" === hw && Cd,
        md = {
          "--gift-tier": Rw[fw]
        };
      return (0, nw.jsx)(Cw.d, {
        className: "GiftOpeningScreen",
        close: "done" === hw ? Wd : bd ? Sd : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, nw.jsxs)("div", {
          className: ow()("GiftOpening", `GiftOpeningTier${fw}`, `GiftOpeningPhase_${hw}`),
          style: md,
          ref: Od.shake,
          children: [(0, nw.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, nw.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, nw.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, nw.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Od.beam
            }), (0, nw.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Od.character,
              children: [(0, nw.jsx)(Dw.e, {
                ref: Lw,
                framing: "store",
                owner: "other",
                turntableFromYaw: Hd ? null : Sw.c.store.yaw,
                onReady: () => {
                  var ww, dw;
                  null === (ww = Lw.current) || void 0 === ww || ww.resetCamera(), null === (dw = Lw.current) || void 0 === dw || dw.setAllCosmetics(Aw.cosmetics)
                },
                onDrawn: () => {
                  Gw(!0)
                },
                onSetupFailed: () => {
                  Zw(!0)
                }
              }), !Hd && Fw && (0, nw.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, nw.jsx)(Yw.e, {
                  cosmetics: Aw.cosmetics
                })
              }), Aw.badge && (0, nw.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Aw.badge ? (0, nw.jsx)(mw.m, {}) : (0, nw.jsx)(bw.b, {
                  name: "bolt"
                })
              })]
            }), (0, nw.jsx)(Iw, {
              wrap: Ew,
              className: ow()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === hw
              }),
              rootRef: Od.box,
              bodyRef: Od.body,
              lidRef: Od.lid,
              seamRef: Od.seam
            }), (0, nw.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Od.ring
            })]
          }), (0, nw.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Od.canvas
          }), (0, nw.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Od.flash
          }), Hd && (0, nw.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, nw.jsx)("div", {
              className: "SmallTextBold",
              children: xw("giftOpening:sentYou", {
                name: Vw.senderName
              })
            }), (0, nw.jsx)(pw, {
              gift: Vw
            })]
          }), "wait" === hw && Cd && (0, nw.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: xw("giftOpening:tapToOpen")
          }), (0, nw.jsx)(Jw, {
            gift: Vw,
            shown: "card" === hw || "done" === hw
          }), "done" !== hw && (0, nw.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": xw("giftOpening:tapToOpen"),
            onClick: () => {
              var ww;
              ("wait" !== hw || Cd) && (null === (ww = gw.current) || void 0 === ww || ww.tap())
            }
          }), bd && (0, nw.jsxs)(Hw.h, {
            className: "GiftOpeningSkip",
            onClick: Sd,
            children: [xw("giftOpening:skip"), " ", (0, nw.jsx)(bw.b, {
              name: "arrow-right"
            })]
          }), "done" === hw && (0, nw.jsx)(Tw, {
            gift: Vw,
            preview: Pw,
            analyticsValue: aw,
            onReplay: () => {
              zw(kw + 1)
            },
            onClose: Wd
          })]
        })
      })
    }
  },
  39608: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      soundManager: () => Mw,
      soundVolumes: () => Yw
    });
    var sw = xw(14125),
      Kw = xw(8592),
      ow = xw(14115),
      vw = xw(39610),
      Ow = xw(39625),
      Ww = xw(17),
      Sw = xw(14),
      Cw = xw(39612),
      Hw = xw(14128),
      bw = xw(14136),
      mw = xw(14120),
      Dw = xw(39620);
    const Yw = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class tw {
      constructor(ww, dw) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Ow.f, this._volumeMultiplier.setMultiplierType("globalVolume", dw), this._howl = (0, vw.countDecodesAs)(new Kw.Howl({
          src: [...(0, sw.q)(ww).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ww = this._howl.play(ow.c);
        (0, ow.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ww);
        const dw = {
          stop: () => {
            var xw;
            return null === (xw = this.liveHowl()) || void 0 === xw || xw.stop(ww), dw
          },
          fade: (xw, sw, Kw) => {
            var ow;
            return null === (ow = this.liveHowl()) || void 0 === ow || ow.fade(xw, sw, Kw, ww), dw
          },
          rate: xw => {
            var sw;
            return null === (sw = this.liveHowl()) || void 0 === sw || sw.rate(xw, ww), dw
          },
          setRelativeVolume: xw => {
            if (xw > 1) throw new Error("Volume should be <= 1");
            const sw = Sw.c.get("soundOnFromAd") ? xw : 0,
              Kw = this.liveHowl();
            return Kw && (0, ow.d)(Kw, Math.min(1, sw * this._volumeMultiplier.getTotalMultipliedVal()), ww), dw
          }
        };
        return dw
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, ow.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ww) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
      }
    }
    const Mw = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ww.m.subscribe("appManagerUpdated|soundVolume", (ww => {
          for (const dw of Object.values(this.stereoSounds)) dw.setGlobalVolume(ww)
        }))
      }
      play(ww, dw) {
        const xw = this.loadSound(this.stereoSounds, ww).play();
        return xw.setRelativeVolume(dw), xw
      }
      preload(ww) {
        const dw = (0, sw.n)(ww) ? [ww] : (0, sw.r)(ww);
        if (0 === dw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
        for (const xw of dw) this.loadSound(this.stereoSounds, xw)
      }
      preloadAtIdle(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bw.f;
        const xw = ww.filter((ww => !this.idlePreloads.has(ww)));
        for (const Kw of xw) this.idlePreloads.add(Kw);
        const sw = this.idlePreloadGeneration;
        (0, Hw.d)(xw, {
          ...dw,
          Sw: () => sw !== this.idlePreloadGeneration,
          fetchFile: ww => {
            this.idlePreloads.delete(ww);
            try {
              return this.preload(ww), Promise.resolve()
            } catch (dw) {
              return Promise.reject(dw)
            }
          }
        })
      }
      loadSound(ww, dw) {
        const xw = ww[dw];
        if (xw) return xw;
        const Kw = this.makeSound(ww, dw);
        for (const vw of null !== (ow = (0, sw.o)(dw)) && void 0 !== ow ? ow : []) {
          var ow;
          ww[vw] || this.makeSound(ww, vw)
        }
        return Kw
      }
      makeSound(ww, dw) {
        (0, mw.g)(dw);
        const xw = new tw(dw, Sw.c.get("soundVolume"));
        return ww[dw] = xw, xw
      }
      freeSoundsAfterGame() {
        (0, Dw.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ww, dw] of Object.entries(this.stereoSounds)) !Cw.e.has((0, sw.k)(ww)) && dw.loaded() && (dw.unloadOnceIdle(), delete this.stereoSounds[ww])
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);