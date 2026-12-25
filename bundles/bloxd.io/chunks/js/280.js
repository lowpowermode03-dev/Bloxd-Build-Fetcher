export const id = 280;
export const ids = [279, 280];
export const modules = {
  42194: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      GiftOpening: () => Lr
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(13),
      Yt = Bt(1938),
      Dt = Bt(4675),
      dt = Bt(7135),
      xt = Bt(1902),
      nt = Bt(1815),
      Ut = Bt(4354),
      Mt = Bt(4670),
      it = Bt(4343),
      Wt = Bt(1366),
      ft = Bt(6239),
      Kt = Bt(1338);
    const Zt = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Xt(tt) {
      let {
        wrap: rt,
        className: Bt,
        rootRef: kt,
        bodyRef: St,
        lidRef: gt,
        seamRef: Lt
      } = tt;
      const Yt = Zt[rt];
      return (0, Kt.jsxs)("div", {
        className: Nt()("GiftBox", `GiftBoxWrap_${rt}`, Bt),
        ref: kt,
        children: [(0, Kt.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Kt.jsxs)("div", {
          className: "GiftBoxBody",
          ref: St,
          children: [(0, Kt.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Kt.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Yt && (0, Kt.jsx)("span", {
                className: "GiftBoxPrint",
                children: Yt
              }), "blocks" === rt && (0, Kt.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Kt.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Kt.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Kt.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Kt.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Kt.jsxs)("div", {
              className: "GiftBoxLid",
              ref: gt,
              children: [(0, Kt.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Kt.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Kt.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Kt.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Kt.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Kt.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Kt.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Kt.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Lt
          })]
        })]
      })
    }
    var Qt = Bt(6889),
      wt = Bt(5222),
      ht = Bt(3929);

    function Ot(tt, rt) {
      const [Bt] = rt.cosmeticPacks;
      return void 0 !== Bt ? (0, ht.h)(Bt) : rt.superDays > 0 ? tt("paymentHistory:superRankDays", {
        count: rt.superDays
      }) : rt.hyperDays > 0 ? tt("paymentHistory:hyperRankDays", {
        count: rt.hyperDays
      }) : void 0 !== rt.seasonPassLevel ? tt("paymentHistory:seasonPassLevel", {
        level: rt.seasonPassLevel
      }) : tt("paymentHistory:premiumCurrency", {
        count: rt.premiumCurrency
      })
    }

    function jt(tt) {
      var rt, Bt;
      const {
        t: kt
      } = (0, gt.B)(), St = (0, wt.g)(null !== (rt = tt.message) && void 0 !== rt ? rt : "");
      return null === St ? null : kt(St.key, {
        name: tt.recipientName,
        tier: null !== (Bt = tt.tierLabel) && void 0 !== Bt ? Bt : ""
      })
    }

    function Pt(tt) {
      let {
        gift: rt,
        shown: Bt
      } = tt;
      const {
        t: kt
      } = (0, gt.B)(), St = jt(rt);
      return (0, Kt.jsxs)("div", {
        className: Nt()("GiftOpeningCard", {
          GiftOpeningCardShown: Bt
        }),
        children: [(0, Kt.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Ot(kt, rt.items)
        }), null !== St && (0, Kt.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: St
        }), (0, Kt.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: rt.senderName
        })]
      })
    }

    function ct(tt) {
      let {
        gift: rt
      } = tt;
      const Bt = jt(rt);
      return null === Bt ? null : (0, Kt.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Bt}"`
      })
    }

    function bt(tt) {
      let {
        gift: rt,
        preview: Bt,
        analyticsValue: kt,
        onReplay: St,
        onClose: Nt
      } = tt;
      const {
        t: Dt
      } = (0, gt.B)(), {
        gameState: dt
      } = (0, Lt.j)(["gameState"]), Ut = !Bt && rt.items.cosmeticPacks.length > 0 && !(0, Lt.g)(dt);
      return (0, Kt.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Bt && (0, Kt.jsxs)(xt.g, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: St,
          children: [(0, Kt.jsx)(nt.b, {
            name: "rotate-right"
          }), " ", Dt("giftOpening:replay")]
        }), Ut && (0, Kt.jsx)(xt.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Yt.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: kt
            }), (0, ht.o)(), Nt()
          },
          children: Dt("general:customize")
        }), (0, Kt.jsx)(xt.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Ut,
          touchPressOn: "pointerup",
          onClick: Nt,
          children: Dt(Bt ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var mt = Bt(39058);
    const yt = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Ft = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      pt = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function st(tt, rt) {
      return "sting" === tt ? yt[rt] : Ft[tt]
    }

    function Ct(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        mt.soundManager.play(st(tt, rt), pt[tt]).rate(Math.pow(2, 2 * Bt / 12))
      } catch (kt) {
        console.warn("[gift-opening] a sound failed to play", kt)
      }
    }
    const Vt = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Tt {
      constructor(tt, rt) {
        this.parts = tt, this.options = rt, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(tt) {
        this.phase = tt, this.options.onPhase(tt)
      }
      at(tt, rt) {
        this.timers.push(setTimeout(rt, tt))
      }
      animate(tt, rt, Bt) {
        this.animations.push(tt.animate(rt, {
          fill: "forwards",
          ...Bt
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: tt,
          reducedMotion: rt
        } = this.options, Bt = rt ? [{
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
        this.animate(this.parts.body, Bt, {
          duration: rt ? 200 : tt.arriveMs,
          fill: "none"
        }), this.at(rt ? 200 : tt.arriveMs, (() => {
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
        }), Ct("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: tt,
          tier: rt,
          fx: Bt
        } = this.options;
        this.setPhase("charge");
        const kt = tt.wobbles,
          St = tt.burstAt,
          Nt = (tt.chargeMs - 80) / kt.length,
          gt = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / St
          }];
        kt.forEach(((tt, Bt) => {
          const kt = 80 + Bt * Nt;
          gt.push({
            transform: `rotate(${tt}deg) translateX(${.3*tt}px)`,
            offset: (kt + .3 * Nt) / St
          }), gt.push({
            transform: `rotate(${-tt}deg) translateX(${.3*-tt}px)`,
            offset: (kt + .75 * Nt) / St
          }), this.at(kt, (() => {
            Ct("wobble", rt, Bt)
          }))
        })), gt.push({
          transform: "rotate(0deg)",
          offset: tt.chargeMs / St
        }), gt.push({
          transform: "scale(1.12, 0.84)",
          offset: (tt.chargeMs + 40) / St
        }), gt.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, gt, {
          duration: St
        });
        const Lt = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        kt.forEach(((tt, rt) => {
          const Bt = (rt + 1) / (kt.length + .5);
          Lt.push({
            opacity: Bt,
            transform: `translate(-50%, -50%) scale(${.7+.5*Bt})`,
            offset: (80 + (rt + 1) * Nt) / St
          })
        })), Lt.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Lt, {
          duration: St,
          easing: "linear"
        });
        const Yt = this.parts.box.querySelector(".GiftBoxCracks");
        Yt && this.animate(Yt, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: St,
          easing: "steps(3, end)"
        });
        const {
          x: Dt,
          y: dt
        } = this.boxCentre();
        null === Bt || void 0 === Bt || Bt.charge(Dt, dt, tt.chargeMs), this.at(St, (() => {
          this.burst(St)
        }))
      }
      boxCentre() {
        const tt = this.parts.box.getBoundingClientRect();
        return {
          x: tt.left + tt.width / 2,
          y: tt.top + .45 * tt.height,
          floorY: tt.bottom
        }
      }
      burst(tt) {
        const {
          timeline: rt,
          tier: Bt,
          fx: kt
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const St = rt => Math.max(0, rt - tt),
          Nt = {
            duration: 620,
            easing: Vt
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Nt);
        for (const Dt of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Dt, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Nt);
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
            easing: Vt
          }), rt.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: rt.flashAlpha,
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
            easing: Vt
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
            easing: Vt
          }), rt.kickPx > 0) {
          const tt = rt.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${tt}px, ${-tt}px)`
          }, {
            transform: `translate(${.7*-tt}px, ${.5*tt}px)`
          }, {
            transform: `translate(${.4*tt}px, ${.3*tt}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Ct("pop", Bt), Ct("sparkle", Bt, 2);
        const {
          x: gt,
          y: Lt,
          floorY: Yt
        } = this.boxCentre();
        null === kt || void 0 === kt || kt.burst(gt, Lt, rt.burstParticles, Yt), this.at(St(rt.revealAt), (() => {
          this.reveal()
        })), this.at(St(rt.cardAt), (() => {
          this.setPhase("card")
        })), this.at(St(rt.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: tt,
          tier: rt,
          fx: Bt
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
          easing: Vt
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
        }), Ct("sting", rt), null === Bt || void 0 === Bt || Bt.linger(this.boxCentre().x, tt.buttonsAt - tt.revealAt + 1500, tt.rain)
      }
      skip() {
        var tt;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (tt = this.options.fx) || void 0 === tt || tt.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const tt of this.animations) tt.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const tt of this.timers) clearTimeout(tt);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var ut = Bt(5224);
    const Jt = {
      2: 500,
      3: 1200
    };
    const At = {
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

    function qt(tt) {
      const rt = At[tt];
      return {
        ...rt,
        burstAt: rt.chargeMs + rt.hitStopMs
      }
    }
    const zt = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function lt(tt, rt, Bt) {
      const kt = document.createElement("canvas"),
        St = Math.ceil(tt * rt);
      kt.width = St, kt.height = St;
      const Nt = kt.getContext("2d");
      return Nt && Bt(Nt, St), {
        image: kt
      }
    }

    function ot(tt, rt) {
      return lt(16, rt, ((rt, Bt) => {
        rt.fillStyle = tt, rt.fillRect(.3 * Bt, 0, .4 * Bt, Bt)
      }))
    }

    function et(tt, rt, Bt) {
      return lt(14, Bt, ((Bt, kt) => {
        Bt.fillStyle = rt, Bt.fillRect(0, 0, kt, kt), Bt.fillStyle = tt, Bt.fillRect(0, 0, kt, .35 * kt)
      }))
    }

    function Ht(tt, rt) {
      return lt(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, rt, ((rt, Bt) => {
        const kt = Bt / 2;
        rt.fillStyle = tt, rt.beginPath();
        for (let tt = 0; tt < 10; tt++) {
          const Bt = tt % 2 === 0 ? kt : .45 * kt,
            St = -Math.PI / 2 + tt * Math.PI / 5;
          rt.lineTo(kt + Math.cos(St) * Bt, kt + Math.sin(St) * Bt)
        }
        rt.closePath(), rt.fill()
      }))
    }

    function vt(tt, rt) {
      return lt(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, rt, ((rt, Bt) => {
        const kt = rt.createRadialGradient(Bt / 2, Bt / 2, 0, Bt / 2, Bt / 2, Bt / 2);
        kt.addColorStop(0, "rgba(255,255,255,1)"), kt.addColorStop(.25, tt), kt.addColorStop(1, "rgba(0,0,0,0)"), rt.fillStyle = kt, rt.fillRect(0, 0, Bt, Bt)
      }))
    }
    const It = {
      classic: tt => [ot("#e63946", tt), ot("#ffffff", tt), ot("#ffd166", tt), ot("#2a9d8f", tt), Ht("#ffd166", tt, 14)],
      blocks: tt => [et("#6abe30", "#8a5a33", tt), et("#8a5a33", "#6d4426", tt), et("#9da3a6", "#7b8083", tt), et("#7ff3f0", "#3fb7c0", tt)],
      sweater: tt => [vt("#ffffff", tt, 18), vt("#dff3ff", tt, 12), Ht("#ffffff", tt, 12)],
      festive: tt => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((rt => function(tt, rt) {
        return lt(26, rt, ((rt, Bt) => {
          rt.font = `${Math.round(.8*Bt)}px sans-serif`, rt.textAlign = "center", rt.textBaseline = "middle", rt.fillText(tt, Bt / 2, Bt / 2 + .05 * Bt)
        }))
      }(rt, tt)))
    };
    const Gt = {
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

    function Rt(tt) {
      let [rt, Bt] = tt;
      return rt + Math.random() * (Bt - rt)
    }

    function Et(tt) {
      return tt[Math.floor(Math.random() * tt.length)]
    }
    class tr {
      constructor(tt, rt) {
        var Bt, kt, St;
        this.canvas = tt, this.options = rt, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.kn = tt => {
          const rt = Math.min(tt - this.lastAt, 50);
          this.lastAt = tt, this.spawnLingering(rt), this.step(rt), this.draw();
          const Bt = tt < this.embersUntil || tt < this.rainUntil;
          this.frame = this.particles.length > 0 || Bt ? requestAnimationFrame(this.kn) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = tt.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, rt.phone ? 1.5 : 2), this.sprites = (Bt = rt.wrap, kt = zt[rt.tier], St = this.scale, {
          burst: It[Bt](St),
          spark: vt(kt, St),
          rain: [Ht("#ffc83d", St, 16), ot("#ffc83d", St), ot("#fff1b8", St)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: tt,
          clientHeight: rt
        } = this.canvas;
        this.canvas.width = Math.round(tt * this.scale), this.canvas.height = Math.round(rt * this.scale)
      }
      count(tt) {
        return Math.round(this.options.phone ? tt / 2 : tt)
      }
      add(tt) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          XM: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: tt.x,
          fromY: tt.y,
          toX: tt.x,
          toY: tt.y,
          floorY: 1 / 0,
          additive: !1,
          ...tt,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(tt, rt, Bt) {
        for (let kt = 0; kt < this.count(18 + 8 * this.options.tier); kt++) {
          const kt = Math.random() * Math.PI * 2,
            St = Rt([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: tt,
            y: rt,
            fromX: tt + Math.cos(kt) * St,
            fromY: rt + Math.sin(kt) * St,
            size: Rt([.5, 1]),
            lifeMs: Bt * Rt([.55, 1]),
            additive: !0
          })
        }
      }
      burst(tt, rt, Bt, kt) {
        const St = Gt[this.options.wrap];
        for (let Nt = 0; Nt < this.count(Bt); Nt++) {
          const Bt = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Nt = Rt(St.speed);
          this.add({
            sprite: Et(this.sprites.burst),
            x: tt + 30 * (Math.random() - .5),
            y: rt,
            vx: Math.cos(Bt) * Nt,
            XM: Math.sin(Bt) * Nt,
            gravity: St.gravity,
            drag: St.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: St.flutter ? Rt([8, 16]) : 0,
            size: Rt([.7, 1.15]),
            lifeMs: Rt(St.lifeMs),
            floorY: St.bounce ? kt : 1 / 0
          })
        }
        for (let Nt = 0; Nt < this.count(16 + 8 * this.options.tier); Nt++) {
          const Bt = Math.random() * Math.PI * 2,
            kt = Rt([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: tt,
            y: rt,
            vx: Math.cos(Bt) * kt,
            XM: Math.sin(Bt) * kt,
            gravity: 200,
            drag: .05,
            size: Rt([.4, .9]),
            lifeMs: Rt([350, 700]),
            additive: !0
          })
        }
      }
      linger(tt, rt, Bt) {
        const kt = performance.now();
        this.embersX = tt, this.embersUntil = kt + rt, this.rainUntil = Bt ? kt + Math.min(rt, 1800) : 0, this.wake()
      }
      spawnLingering(tt) {
        const {
          clientWidth: rt,
          clientHeight: Bt
        } = this.canvas, kt = performance.now(), St = (kt < this.embersUntil ? this.count(14) : 0) + (kt < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += St * tt / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, kt < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Et(this.sprites.rain),
          x: Math.random() * rt,
          y: -20,
          vx: 60 * (Math.random() - .5),
          XM: Rt([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Rt([6, 12]),
          size: Rt([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(rt, 420),
          y: Bt * Rt([.55, .8]),
          vx: 20 * (Math.random() - .5),
          XM: -Rt([30, 70]),
          drag: .6,
          size: Rt([.3, .6]),
          lifeMs: Rt([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var tt;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (tt = this.context) || void 0 === tt || tt.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.kn), this.canvas.style.visibility = "visible")
      }
      step(tt) {
        const rt = tt / 1e3;
        let Bt = 0;
        for (const kt of this.particles)
          if (kt.ageMs += tt, !(kt.ageMs >= kt.lifeMs)) {
            if ("converge" === kt.motion) {
              const tt = kt.ageMs / kt.lifeMs,
                rt = tt * tt * tt;
              kt.x = kt.fromX + (kt.toX - kt.fromX) * rt, kt.y = kt.fromY + (kt.toY - kt.fromY) * rt
            } else {
              const tt = Math.pow(1 - kt.drag, rt);
              kt.vx *= tt, kt.XM = kt.XM * tt + kt.gravity * rt, kt.x += kt.vx * rt, kt.y += kt.XM * rt, kt.y > kt.floorY && kt.XM > 0 && (kt.y = kt.floorY, kt.XM *= -.35, kt.vx *= .6, kt.floorY = 1 / 0)
            }
            kt.rotation += kt.spin * rt, kt.flutter += kt.flutterSpeed * rt, this.particles[Bt++] = kt
          } this.particles.length = Bt
      }
      draw() {
        const tt = this.context;
        if (tt) {
          tt.setTransform(1, 0, 0, 1, 0, 0), tt.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const rt of this.particles) {
            const Bt = rt.ageMs / rt.lifeMs,
              kt = "converge" === rt.motion ? .35 + .65 * Bt : Math.min(1, 4 * (1 - Bt)),
              St = rt.size,
              Nt = Math.cos(rt.rotation) * St,
              gt = Math.sin(rt.rotation) * St,
              Lt = 0 === rt.flutterSpeed ? 1 : Math.cos(rt.flutter);
            tt.globalAlpha = kt, tt.globalCompositeOperation = rt.additive ? "lighter" : "source-over", tt.setTransform(Nt * Lt, gt * Lt, -gt, Nt, rt.x * this.scale, rt.y * this.scale);
            const {
              image: Yt
            } = rt.sprite;
            tt.drawImage(Yt, -Yt.width / 2, -Yt.height / 2)
          }
          tt.globalAlpha = 1, tt.globalCompositeOperation = "source-over"
        }
      }
    }
    var rr = Bt(4298),
      Br = Bt(2016),
      kr = Bt(2018),
      Sr = Bt(3236);
    var Nr = Bt(4688);
    const gr = 5e3;

    function Lr(tt) {
      let {
        request: rt
      } = tt;
      const {
        t: Bt
      } = (0, gt.B)(), {
        userContext: St
      } = (0, Wt.e)(), {
        gift: Zt,
        preview: wt
      } = rt, {
        isTouchScreen: ht
      } = (0, Lt.j)(["isTouchScreen"]), Ot = function(tt) {
        var rt;
        const Bt = ut.f.find((rt => rt.id === tt));
        return null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.id) && void 0 !== rt ? rt : "classic"
      }(Zt.wrap), jt = (yt = Zt.gems) >= Jt[3] ? 3 : yt >= Jt[2] ? 2 : 1;
      var yt;
      const Ft = `${Ot}:t${jt}`,
        [pt] = (0, kt.useState)((() => function(tt, rt) {
          const [Bt] = tt.cosmeticPacks;
          let kt = null;
          if ((0, rr.f)(tt) ? kt = "rank" : void 0 === Bt && tt.premiumCurrency > 0 && (kt = "gems"), void 0 === Bt) return {
            cosmetics: rt,
            badge: kt
          };
          const St = (0, Br.f)(Bt),
            Nt = void 0 === St ? void 0 : kr.c[St];
          if (void 0 !== Nt) return {
            cosmetics: Nt.cosmetics,
            badge: kt
          };
          const gt = {
              ...rt
            },
            Lt = new Set;
          for (const Yt of (0, Sr.j)(Bt)) {
            const [tt, rt] = Yt.split("|");
            Lt.has(tt) || (Lt.add(tt), gt[tt] = rt)
          }
          return {
            cosmetics: gt,
            badge: kt
          }
        }(Zt.items, {
          ...St.getPlayerCosmetics()
        }))),
        [Ct, Vt] = (0, kt.useState)("arrive"),
        [At, lt] = (0, kt.useState)(0),
        [ot, et] = (0, kt.useState)(!1),
        [Ht, vt] = (0, kt.useState)(!1),
        [It, Gt] = (0, kt.useState)(!1),
        Rt = (0, kt.useRef)(null),
        Et = (0, kt.useRef)(null),
        Lr = {
          box: (0, kt.useRef)(null),
          body: (0, kt.useRef)(null),
          lid: (0, kt.useRef)(null),
          seam: (0, kt.useRef)(null),
          character: (0, kt.useRef)(null),
          ring: (0, kt.useRef)(null),
          beam: (0, kt.useRef)(null),
          flash: (0, kt.useRef)(null),
          shake: (0, kt.useRef)(null),
          canvas: (0, kt.useRef)(null)
        };
      (0, ft.e)("paused"), (0, kt.useEffect)((() => {
        const tt = setTimeout((() => {
          Gt(!0)
        }), gr);
        return () => {
          clearTimeout(tt)
        }
      }), []), (0, kt.useEffect)((() => {
        const tt = (0, Nr.d)(),
          Bt = Lr.canvas.current,
          kt = Bt && !tt ? new tr(Bt, {
            wrap: Ot,
            tier: jt,
            phone: ht
          }) : null,
          St = () => {
            null === kt || void 0 === kt || kt.resize()
          };
        window.addEventListener("resize", St),
          function(tt) {
            for (const rt of ["wobble", "pop", "sparkle", "sting"]) mt.soundManager.preload(st(rt, tt))
          }(jt), Vt("arrive");
        const Nt = new Tt({
          box: Lr.box.current,
          body: Lr.body.current,
          lid: Lr.lid.current,
          seam: Lr.seam.current,
          character: Lr.character.current,
          ring: Lr.ring.current,
          beam: Lr.beam.current,
          flash: Lr.flash.current,
          shake: Lr.shake.current
        }, {
          tier: jt,
          timeline: qt(jt),
          reducedMotion: tt,
          fx: kt,
          onPhase: Vt,
          onOpened: () => {
            var tt;
            wt || ((0, Yt.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Ft
            }), null === (tt = rt.onOpened) || void 0 === tt || tt.call(rt))
          }
        });
        return Et.current = Nt, Nt.arrive(), () => {
          window.removeEventListener("resize", St), Nt.dispose(), kt && (! function(tt) {
            if (tt.frameMs.length < 10) return;
            const rt = [...tt.frameMs].sort(((tt, rt) => tt - rt)),
              Bt = {
                frames: rt.length,
                medianFps: Math.round(1e3 / Math.max(rt[Math.floor(rt.length / 2)], 1)),
                p95FrameMs: Math.round(rt[Math.floor(.95 * rt.length)])
              };
            window.giftOpeningFrames = Bt, console.info("[gift-opening] frames", Bt)
          }(kt), kt.stop())
        }
      }), [At]);
      const Yr = () => {
          (0, Qt.b)(rt)
        },
        Dr = () => {
          var tt;
          wt || (0, Yt.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Ft}:${Ct}`
          }), null === (tt = Et.current) || void 0 === tt || tt.skip()
        },
        dr = ot || It,
        xr = "arrive" === Ct || "wait" === Ct || "charge" === Ct,
        nr = "charge" === Ct || "reveal" === Ct || "card" === Ct || "wait" === Ct && dr,
        Ur = {
          "--gift-tier": zt[jt]
        };
      return (0, Kt.jsx)(dt.d, {
        className: "GiftOpeningScreen",
        close: "done" === Ct ? Yr : nr ? Dr : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Kt.jsxs)("div", {
          className: Nt()("GiftOpening", `GiftOpeningTier${jt}`, `GiftOpeningPhase_${Ct}`),
          style: Ur,
          ref: Lr.shake,
          children: [(0, Kt.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Kt.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Kt.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Kt.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Lr.beam
            }), (0, Kt.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Lr.character,
              children: [(0, Kt.jsx)(Mt.e, {
                ref: Rt,
                framing: "store",
                owner: "other",
                turntableFromYaw: xr ? null : Dt.d.store.yaw,
                onReady: () => {
                  var tt, rt;
                  null === (tt = Rt.current) || void 0 === tt || tt.resetCamera(), null === (rt = Rt.current) || void 0 === rt || rt.setAllCosmetics(pt.cosmetics)
                },
                onDrawn: () => {
                  et(!0)
                },
                onSetupFailed: () => {
                  vt(!0)
                }
              }), !xr && Ht && (0, Kt.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Kt.jsx)(it.c, {
                  cosmetics: pt.cosmetics
                })
              }), pt.badge && (0, Kt.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === pt.badge ? (0, Kt.jsx)(Ut.i, {}) : (0, Kt.jsx)(nt.b, {
                  name: "bolt"
                })
              })]
            }), (0, Kt.jsx)(Xt, {
              wrap: Ot,
              className: Nt()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Ct
              }),
              rootRef: Lr.box,
              bodyRef: Lr.body,
              lidRef: Lr.lid,
              seamRef: Lr.seam
            }), (0, Kt.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Lr.ring
            })]
          }), (0, Kt.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Lr.canvas
          }), (0, Kt.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Lr.flash
          }), xr && (0, Kt.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Kt.jsx)("div", {
              className: "SmallTextBold",
              children: Bt("giftOpening:sentYou", {
                name: Zt.senderName
              })
            }), (0, Kt.jsx)(ct, {
              gift: Zt
            })]
          }), "wait" === Ct && dr && (0, Kt.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Bt("giftOpening:tapToOpen")
          }), (0, Kt.jsx)(Pt, {
            gift: Zt,
            shown: "card" === Ct || "done" === Ct
          }), "done" !== Ct && (0, Kt.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": Bt("giftOpening:tapToOpen"),
            onClick: () => {
              var tt;
              ("wait" !== Ct || dr) && (null === (tt = Et.current) || void 0 === tt || tt.tap())
            }
          }), nr && (0, Kt.jsxs)(xt.j, {
            className: "GiftOpeningSkip",
            onClick: Dr,
            children: [Bt("giftOpening:skip"), " ", (0, Kt.jsx)(nt.b, {
              name: "arrow-right"
            })]
          }), "done" === Ct && (0, Kt.jsx)(bt, {
            gift: Zt,
            preview: wt,
            analyticsValue: Ft,
            onReplay: () => {
              lt(At + 1)
            },
            onClose: Yr
          })]
        })
      })
    }
  },
  39058: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      soundManager: () => ft,
      soundVolumes: () => it
    });
    var kt = Bt(13672),
      St = Bt(8159),
      Nt = Bt(13665),
      gt = Bt(39064),
      Lt = Bt(39109),
      Yt = Bt(19),
      Dt = Bt(13),
      dt = Bt(39069),
      xt = Bt(39073),
      nt = Bt(39075),
      Ut = Bt(39091),
      Mt = Bt(39103);
    const it = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Wt {
      constructor(tt, rt) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Lt.e, this._volumeMultiplier.setMultiplierType("globalVolume", rt), this._howl = (0, gt.countDecodesAs)(new St.Howl({
          src: [...(0, kt.v)(tt).src],
          pool: 15
        }), "sound")
      }
      play() {
        const tt = this._howl.play(Nt.e);
        (0, Nt.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), tt);
        const rt = {
          stop: () => {
            var Bt;
            return null === (Bt = this.liveHowl()) || void 0 === Bt || Bt.stop(tt), rt
          },
          fade: (Bt, kt, St) => {
            var Nt;
            return null === (Nt = this.liveHowl()) || void 0 === Nt || Nt.fade(Bt, kt, St, tt), rt
          },
          rate: Bt => {
            var kt;
            return null === (kt = this.liveHowl()) || void 0 === kt || kt.rate(Bt, tt), rt
          },
          setRelativeVolume: Bt => {
            if (Bt > 1) throw new Error("Volume should be <= 1");
            const kt = Dt.e.get("soundOnFromAd") ? Bt : 0,
              St = this.liveHowl();
            return St && (0, Nt.f)(St, Math.min(1, kt * this._volumeMultiplier.getTotalMultipliedVal()), tt), rt
          }
        };
        return rt
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Nt.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(tt) {
        this._volumeMultiplier.setMultiplierType("globalVolume", tt), this._howl.volume(tt)
      }
    }
    const ft = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Yt.g.subscribe("appManagerUpdated|soundVolume", (tt => {
          for (const rt of Object.values(this.stereoSounds)) rt.setGlobalVolume(tt)
        }))
      }
      play(tt, rt) {
        const Bt = this.loadSound(this.stereoSounds, tt).play();
        return Bt.setRelativeVolume(rt), Bt
      }
      preload(tt) {
        const rt = (0, kt.q)(tt) ? [tt] : (0, kt.y)(tt);
        if (0 === rt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
        for (const Bt of rt) this.loadSound(this.stereoSounds, Bt)
      }
      preloadAtIdle(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.c;
        const Bt = tt.filter((tt => !this.idlePreloads.has(tt)));
        for (const St of Bt) this.idlePreloads.add(St);
        const kt = this.idlePreloadGeneration;
        (0, xt.c)(Bt, {
          ...rt,
          PB: () => kt !== this.idlePreloadGeneration,
          fetchFile: tt => {
            this.idlePreloads.delete(tt);
            try {
              return this.preload(tt), Promise.resolve()
            } catch (rt) {
              return Promise.reject(rt)
            }
          }
        })
      }
      loadSound(tt, rt) {
        const Bt = tt[rt];
        if (Bt) return Bt;
        const St = this.makeSound(tt, rt);
        for (const gt of null !== (Nt = (0, kt.t)(rt)) && void 0 !== Nt ? Nt : []) {
          var Nt;
          tt[gt] || this.makeSound(tt, gt)
        }
        return St
      }
      makeSound(tt, rt) {
        (0, Ut.c)(rt);
        const Bt = new Wt(rt, Dt.e.get("soundVolume"));
        return tt[rt] = Bt, Bt
      }
      freeSoundsAfterGame() {
        (0, Mt.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [tt, rt] of Object.entries(this.stereoSounds)) !dt.b.has((0, kt.k)(tt)) && rt.loaded() && (rt.unloadOnceIdle(), delete this.stereoSounds[tt])
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);