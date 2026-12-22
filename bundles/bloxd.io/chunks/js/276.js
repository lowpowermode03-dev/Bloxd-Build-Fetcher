export const id = 276;
export const ids = [275, 276];
export const modules = {
  41995: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      GiftOpening: () => Hm
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(19),
      Jk = Gk(1935),
      dk = Gk(4504),
      Zk = Gk(6948),
      jk = Gk(1913),
      Mk = Gk(1807),
      nk = Gk(4204),
      ek = Gk(4493),
      Xk = Gk(4191),
      Uk = Gk(1355),
      gk = Gk(6090),
      lk = Gk(1322);
    const pk = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function qk(kk) {
      let {
        wrap: mk,
        className: Gk,
        rootRef: Qk,
        bodyRef: hk,
        lidRef: xk,
        seamRef: Hk
      } = kk;
      const Jk = pk[mk];
      return (0, lk.jsxs)("div", {
        className: ck()("GiftBox", `GiftBoxWrap_${mk}`, Gk),
        ref: Qk,
        children: [(0, lk.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, lk.jsxs)("div", {
          className: "GiftBoxBody",
          ref: hk,
          children: [(0, lk.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, lk.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Jk && (0, lk.jsx)("span", {
                className: "GiftBoxPrint",
                children: Jk
              }), "blocks" === mk && (0, lk.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, lk.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, lk.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, lk.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, lk.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, lk.jsxs)("div", {
              className: "GiftBoxLid",
              ref: xk,
              children: [(0, lk.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, lk.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, lk.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, lk.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, lk.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, lk.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, lk.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, lk.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Hk
          })]
        })]
      })
    }
    var Ck = Gk(6743),
      Rk = Gk(5082),
      Pk = Gk(3999);

    function Lk(kk, mk) {
      const [Gk] = mk.cosmeticPacks;
      return void 0 !== Gk ? (0, Pk.h)(Gk) : mk.superDays > 0 ? kk("paymentHistory:superRankDays", {
        count: mk.superDays
      }) : mk.hyperDays > 0 ? kk("paymentHistory:hyperRankDays", {
        count: mk.hyperDays
      }) : void 0 !== mk.seasonPassLevel ? kk("paymentHistory:seasonPassLevel", {
        level: mk.seasonPassLevel
      }) : kk("paymentHistory:premiumCurrency", {
        count: mk.premiumCurrency
      })
    }

    function ik(kk) {
      var mk, Gk;
      const {
        t: Qk
      } = (0, xk.F)(), hk = (0, Rk.g)(null !== (mk = kk.message) && void 0 !== mk ? mk : "");
      return null === hk ? null : Qk(hk.key, {
        name: kk.recipientName,
        tier: null !== (Gk = kk.tierLabel) && void 0 !== Gk ? Gk : ""
      })
    }

    function Ik(kk) {
      let {
        gift: mk,
        shown: Gk
      } = kk;
      const {
        t: Qk
      } = (0, xk.F)(), hk = ik(mk);
      return (0, lk.jsxs)("div", {
        className: ck()("GiftOpeningCard", {
          GiftOpeningCardShown: Gk
        }),
        children: [(0, lk.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Lk(Qk, mk.items)
        }), null !== hk && (0, lk.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: hk
        }), (0, lk.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: mk.senderName
        })]
      })
    }

    function Tk(kk) {
      let {
        gift: mk
      } = kk;
      const Gk = ik(mk);
      return null === Gk ? null : (0, lk.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Gk}"`
      })
    }

    function vk(kk) {
      let {
        gift: mk,
        preview: Gk,
        analyticsValue: Qk,
        onReplay: hk,
        onClose: ck
      } = kk;
      const {
        t: dk
      } = (0, xk.F)(), {
        gameState: Zk
      } = (0, Hk.o)(["gameState"]), nk = !Gk && mk.items.cosmeticPacks.length > 0 && !(0, Hk.e)(Zk);
      return (0, lk.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Gk && (0, lk.jsxs)(jk.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: hk,
          children: [(0, lk.jsx)(Mk.c, {
            name: "rotate-right"
          }), " ", dk("giftOpening:replay")]
        }), nk && (0, lk.jsx)(jk.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Jk.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Qk
            }), (0, Pk.n)(), ck()
          },
          children: dk("general:customize")
        }), (0, lk.jsx)(jk.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !nk,
          touchPressOn: "pointerup",
          onClick: ck,
          children: dk(Gk ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Sk = Gk(38836);
    const uk = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Dk = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      ak = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function wk(kk, mk) {
      return "sting" === kk ? uk[mk] : Dk[kk]
    }

    function Ek(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Sk.soundManager.play(wk(kk, mk), ak[kk]).rate(Math.pow(2, 2 * Gk / 12))
      } catch (Qk) {
        console.warn("[gift-opening] a sound failed to play", Qk)
      }
    }
    const Yk = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Ok {
      constructor(kk, mk) {
        this.parts = kk, this.options = mk, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(kk) {
        this.phase = kk, this.options.onPhase(kk)
      }
      at(kk, mk) {
        this.timers.push(setTimeout(mk, kk))
      }
      animate(kk, mk, Gk) {
        this.animations.push(kk.animate(mk, {
          fill: "forwards",
          ...Gk
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: kk,
          reducedMotion: mk
        } = this.options, Gk = mk ? [{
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
        this.animate(this.parts.body, Gk, {
          duration: mk ? 200 : kk.arriveMs,
          fill: "none"
        }), this.at(mk ? 200 : kk.arriveMs, (() => {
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
        }), Ek("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: kk,
          tier: mk,
          fx: Gk
        } = this.options;
        this.setPhase("charge");
        const Qk = kk.wobbles,
          hk = kk.burstAt,
          ck = (kk.chargeMs - 80) / Qk.length,
          xk = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / hk
          }];
        Qk.forEach(((kk, Gk) => {
          const Qk = 80 + Gk * ck;
          xk.push({
            transform: `rotate(${kk}deg) translateX(${.3*kk}px)`,
            offset: (Qk + .3 * ck) / hk
          }), xk.push({
            transform: `rotate(${-kk}deg) translateX(${.3*-kk}px)`,
            offset: (Qk + .75 * ck) / hk
          }), this.at(Qk, (() => {
            Ek("wobble", mk, Gk)
          }))
        })), xk.push({
          transform: "rotate(0deg)",
          offset: kk.chargeMs / hk
        }), xk.push({
          transform: "scale(1.12, 0.84)",
          offset: (kk.chargeMs + 40) / hk
        }), xk.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, xk, {
          duration: hk
        });
        const Hk = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Qk.forEach(((kk, mk) => {
          const Gk = (mk + 1) / (Qk.length + .5);
          Hk.push({
            opacity: Gk,
            transform: `translate(-50%, -50%) scale(${.7+.5*Gk})`,
            offset: (80 + (mk + 1) * ck) / hk
          })
        })), Hk.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Hk, {
          duration: hk,
          easing: "linear"
        });
        const Jk = this.parts.box.querySelector(".GiftBoxCracks");
        Jk && this.animate(Jk, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: hk,
          easing: "steps(3, end)"
        });
        const {
          x: dk,
          y: Zk
        } = this.boxCentre();
        null === Gk || void 0 === Gk || Gk.charge(dk, Zk, kk.chargeMs), this.at(hk, (() => {
          this.burst(hk)
        }))
      }
      boxCentre() {
        const kk = this.parts.box.getBoundingClientRect();
        return {
          x: kk.left + kk.width / 2,
          y: kk.top + .45 * kk.height,
          floorY: kk.bottom
        }
      }
      burst(kk) {
        const {
          timeline: mk,
          tier: Gk,
          fx: Qk
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const hk = mk => Math.max(0, mk - kk),
          ck = {
            duration: 620,
            easing: Yk
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], ck);
        for (const dk of this.parts.lid.querySelectorAll(":scope > *")) this.animate(dk, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], ck);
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
            easing: Yk
          }), mk.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: mk.flashAlpha,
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
            easing: Yk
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
            easing: Yk
          }), mk.kickPx > 0) {
          const kk = mk.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${kk}px, ${-kk}px)`
          }, {
            transform: `translate(${.7*-kk}px, ${.5*kk}px)`
          }, {
            transform: `translate(${.4*kk}px, ${.3*kk}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Ek("pop", Gk), Ek("sparkle", Gk, 2);
        const {
          x: xk,
          y: Hk,
          floorY: Jk
        } = this.boxCentre();
        null === Qk || void 0 === Qk || Qk.burst(xk, Hk, mk.burstParticles, Jk), this.at(hk(mk.revealAt), (() => {
          this.reveal()
        })), this.at(hk(mk.cardAt), (() => {
          this.setPhase("card")
        })), this.at(hk(mk.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: kk,
          tier: mk,
          fx: Gk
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
          easing: Yk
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
        }), Ek("sting", mk), null === Gk || void 0 === Gk || Gk.linger(this.boxCentre().x, kk.buttonsAt - kk.revealAt + 1500, kk.rain)
      }
      skip() {
        var kk;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (kk = this.options.fx) || void 0 === kk || kk.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const kk of this.animations) kk.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const kk of this.timers) clearTimeout(kk);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var Kk = Gk(5090);
    const bk = {
      2: 500,
      3: 1200
    };
    const tk = {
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

    function Bk(kk) {
      const mk = tk[kk];
      return {
        ...mk,
        burstAt: mk.chargeMs + mk.hitStopMs
      }
    }
    const Nk = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Wk(kk, mk, Gk) {
      const Qk = document.createElement("canvas"),
        hk = Math.ceil(kk * mk);
      Qk.width = hk, Qk.height = hk;
      const ck = Qk.getContext("2d");
      return ck && Gk(ck, hk), {
        image: Qk
      }
    }

    function Vk(kk, mk) {
      return Wk(16, mk, ((mk, Gk) => {
        mk.fillStyle = kk, mk.fillRect(.3 * Gk, 0, .4 * Gk, Gk)
      }))
    }

    function zk(kk, mk, Gk) {
      return Wk(14, Gk, ((Gk, Qk) => {
        Gk.fillStyle = mk, Gk.fillRect(0, 0, Qk, Qk), Gk.fillStyle = kk, Gk.fillRect(0, 0, Qk, .35 * Qk)
      }))
    }

    function Ak(kk, mk) {
      return Wk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, mk, ((mk, Gk) => {
        const Qk = Gk / 2;
        mk.fillStyle = kk, mk.beginPath();
        for (let kk = 0; kk < 10; kk++) {
          const Gk = kk % 2 === 0 ? Qk : .45 * Qk,
            hk = -Math.PI / 2 + kk * Math.PI / 5;
          mk.lineTo(Qk + Math.cos(hk) * Gk, Qk + Math.sin(hk) * Gk)
        }
        mk.closePath(), mk.fill()
      }))
    }

    function yk(kk, mk) {
      return Wk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, mk, ((mk, Gk) => {
        const Qk = mk.createRadialGradient(Gk / 2, Gk / 2, 0, Gk / 2, Gk / 2, Gk / 2);
        Qk.addColorStop(0, "rgba(255,255,255,1)"), Qk.addColorStop(.25, kk), Qk.addColorStop(1, "rgba(0,0,0,0)"), mk.fillStyle = Qk, mk.fillRect(0, 0, Gk, Gk)
      }))
    }
    const Fk = {
      classic: kk => [Vk("#e63946", kk), Vk("#ffffff", kk), Vk("#ffd166", kk), Vk("#2a9d8f", kk), Ak("#ffd166", kk, 14)],
      blocks: kk => [zk("#6abe30", "#8a5a33", kk), zk("#8a5a33", "#6d4426", kk), zk("#9da3a6", "#7b8083", kk), zk("#7ff3f0", "#3fb7c0", kk)],
      sweater: kk => [yk("#ffffff", kk, 18), yk("#dff3ff", kk, 12), Ak("#ffffff", kk, 12)],
      festive: kk => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((mk => function(kk, mk) {
        return Wk(26, mk, ((mk, Gk) => {
          mk.font = `${Math.round(.8*Gk)}px sans-serif`, mk.textAlign = "center", mk.textBaseline = "middle", mk.fillText(kk, Gk / 2, Gk / 2 + .05 * Gk)
        }))
      }(mk, kk)))
    };
    const fk = {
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

    function rk(kk) {
      let [mk, Gk] = kk;
      return mk + Math.random() * (Gk - mk)
    }

    function sk(kk) {
      return kk[Math.floor(Math.random() * kk.length)]
    }
    class km {
      constructor(kk, mk) {
        var Gk, Qk, hk;
        this.canvas = kk, this.options = mk, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.kM = kk => {
          const mk = Math.min(kk - this.lastAt, 50);
          this.lastAt = kk, this.spawnLingering(mk), this.step(mk), this.draw();
          const Gk = kk < this.embersUntil || kk < this.rainUntil;
          this.frame = this.particles.length > 0 || Gk ? requestAnimationFrame(this.kM) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = kk.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, mk.phone ? 1.5 : 2), this.sprites = (Gk = mk.wrap, Qk = Nk[mk.tier], hk = this.scale, {
          burst: Fk[Gk](hk),
          spark: yk(Qk, hk),
          rain: [Ak("#ffc83d", hk, 16), Vk("#ffc83d", hk), Vk("#fff1b8", hk)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: kk,
          clientHeight: mk
        } = this.canvas;
        this.canvas.width = Math.round(kk * this.scale), this.canvas.height = Math.round(mk * this.scale)
      }
      count(kk) {
        return Math.round(this.options.phone ? kk / 2 : kk)
      }
      add(kk) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          lX: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: kk.x,
          fromY: kk.y,
          toX: kk.x,
          toY: kk.y,
          floorY: 1 / 0,
          additive: !1,
          ...kk,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(kk, mk, Gk) {
        for (let Qk = 0; Qk < this.count(18 + 8 * this.options.tier); Qk++) {
          const Qk = Math.random() * Math.PI * 2,
            hk = rk([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: kk,
            y: mk,
            fromX: kk + Math.cos(Qk) * hk,
            fromY: mk + Math.sin(Qk) * hk,
            size: rk([.5, 1]),
            lifeMs: Gk * rk([.55, 1]),
            additive: !0
          })
        }
      }
      burst(kk, mk, Gk, Qk) {
        const hk = fk[this.options.wrap];
        for (let ck = 0; ck < this.count(Gk); ck++) {
          const Gk = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            ck = rk(hk.speed);
          this.add({
            sprite: sk(this.sprites.burst),
            x: kk + 30 * (Math.random() - .5),
            y: mk,
            vx: Math.cos(Gk) * ck,
            lX: Math.sin(Gk) * ck,
            gravity: hk.gravity,
            drag: hk.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: hk.flutter ? rk([8, 16]) : 0,
            size: rk([.7, 1.15]),
            lifeMs: rk(hk.lifeMs),
            floorY: hk.bounce ? Qk : 1 / 0
          })
        }
        for (let ck = 0; ck < this.count(16 + 8 * this.options.tier); ck++) {
          const Gk = Math.random() * Math.PI * 2,
            Qk = rk([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: kk,
            y: mk,
            vx: Math.cos(Gk) * Qk,
            lX: Math.sin(Gk) * Qk,
            gravity: 200,
            drag: .05,
            size: rk([.4, .9]),
            lifeMs: rk([350, 700]),
            additive: !0
          })
        }
      }
      linger(kk, mk, Gk) {
        const Qk = performance.now();
        this.embersX = kk, this.embersUntil = Qk + mk, this.rainUntil = Gk ? Qk + Math.min(mk, 1800) : 0, this.wake()
      }
      spawnLingering(kk) {
        const {
          clientWidth: mk,
          clientHeight: Gk
        } = this.canvas, Qk = performance.now(), hk = (Qk < this.embersUntil ? this.count(14) : 0) + (Qk < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += hk * kk / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Qk < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: sk(this.sprites.rain),
          x: Math.random() * mk,
          y: -20,
          vx: 60 * (Math.random() - .5),
          lX: rk([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: rk([6, 12]),
          size: rk([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(mk, 420),
          y: Gk * rk([.55, .8]),
          vx: 20 * (Math.random() - .5),
          lX: -rk([30, 70]),
          drag: .6,
          size: rk([.3, .6]),
          lifeMs: rk([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var kk;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (kk = this.context) || void 0 === kk || kk.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.kM), this.canvas.style.visibility = "visible")
      }
      step(kk) {
        const mk = kk / 1e3;
        let Gk = 0;
        for (const Qk of this.particles)
          if (Qk.ageMs += kk, !(Qk.ageMs >= Qk.lifeMs)) {
            if ("converge" === Qk.motion) {
              const kk = Qk.ageMs / Qk.lifeMs,
                mk = kk * kk * kk;
              Qk.x = Qk.fromX + (Qk.toX - Qk.fromX) * mk, Qk.y = Qk.fromY + (Qk.toY - Qk.fromY) * mk
            } else {
              const kk = Math.pow(1 - Qk.drag, mk);
              Qk.vx *= kk, Qk.lX = Qk.lX * kk + Qk.gravity * mk, Qk.x += Qk.vx * mk, Qk.y += Qk.lX * mk, Qk.y > Qk.floorY && Qk.lX > 0 && (Qk.y = Qk.floorY, Qk.lX *= -.35, Qk.vx *= .6, Qk.floorY = 1 / 0)
            }
            Qk.rotation += Qk.spin * mk, Qk.flutter += Qk.flutterSpeed * mk, this.particles[Gk++] = Qk
          } this.particles.length = Gk
      }
      draw() {
        const kk = this.context;
        if (kk) {
          kk.setTransform(1, 0, 0, 1, 0, 0), kk.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const mk of this.particles) {
            const Gk = mk.ageMs / mk.lifeMs,
              Qk = "converge" === mk.motion ? .35 + .65 * Gk : Math.min(1, 4 * (1 - Gk)),
              hk = mk.size,
              ck = Math.cos(mk.rotation) * hk,
              xk = Math.sin(mk.rotation) * hk,
              Hk = 0 === mk.flutterSpeed ? 1 : Math.cos(mk.flutter);
            kk.globalAlpha = Qk, kk.globalCompositeOperation = mk.additive ? "lighter" : "source-over", kk.setTransform(ck * Hk, xk * Hk, -xk, ck, mk.x * this.scale, mk.y * this.scale);
            const {
              image: Jk
            } = mk.sprite;
            kk.drawImage(Jk, -Jk.width / 2, -Jk.height / 2)
          }
          kk.globalAlpha = 1, kk.globalCompositeOperation = "source-over"
        }
      }
    }
    var mm = Gk(4149),
      Gm = Gk(2019),
      Qm = Gk(2024),
      hm = Gk(3300);
    var cm = Gk(4513);
    const xm = 5e3;

    function Hm(kk) {
      let {
        request: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)(), {
        userContext: hk
      } = (0, Uk.b)(), {
        gift: pk,
        preview: Rk
      } = mk, {
        isTouchScreen: Pk
      } = (0, Hk.o)(["isTouchScreen"]), Lk = function(kk) {
        var mk;
        const Gk = Kk.j.find((mk => mk.id === kk));
        return null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.id) && void 0 !== mk ? mk : "classic"
      }(pk.wrap), ik = (uk = pk.gems) >= bk[3] ? 3 : uk >= bk[2] ? 2 : 1;
      var uk;
      const Dk = `${Lk}:t${ik}`,
        [ak] = (0, Qk.useState)((() => function(kk, mk) {
          const [Gk] = kk.cosmeticPacks;
          let Qk = null;
          if ((0, mm.f)(kk) ? Qk = "rank" : void 0 === Gk && kk.premiumCurrency > 0 && (Qk = "gems"), void 0 === Gk) return {
            cosmetics: mk,
            badge: Qk
          };
          const hk = (0, Gm.c)(Gk),
            ck = void 0 === hk ? void 0 : Qm.c[hk];
          if (void 0 !== ck) return {
            cosmetics: ck.cosmetics,
            badge: Qk
          };
          const xk = {
              ...mk
            },
            Hk = new Set;
          for (const Jk of (0, hm.g)(Gk)) {
            const [kk, mk] = Jk.split("|");
            Hk.has(kk) || (Hk.add(kk), xk[kk] = mk)
          }
          return {
            cosmetics: xk,
            badge: Qk
          }
        }(pk.items, {
          ...hk.getPlayerCosmetics()
        }))),
        [Ek, Yk] = (0, Qk.useState)("arrive"),
        [tk, Wk] = (0, Qk.useState)(0),
        [Vk, zk] = (0, Qk.useState)(!1),
        [Ak, yk] = (0, Qk.useState)(!1),
        [Fk, fk] = (0, Qk.useState)(!1),
        rk = (0, Qk.useRef)(null),
        sk = (0, Qk.useRef)(null),
        Hm = {
          box: (0, Qk.useRef)(null),
          body: (0, Qk.useRef)(null),
          lid: (0, Qk.useRef)(null),
          seam: (0, Qk.useRef)(null),
          character: (0, Qk.useRef)(null),
          ring: (0, Qk.useRef)(null),
          beam: (0, Qk.useRef)(null),
          flash: (0, Qk.useRef)(null),
          shake: (0, Qk.useRef)(null),
          canvas: (0, Qk.useRef)(null)
        };
      (0, gk.h)("paused"), (0, Qk.useEffect)((() => {
        const kk = setTimeout((() => {
          fk(!0)
        }), xm);
        return () => {
          clearTimeout(kk)
        }
      }), []), (0, Qk.useEffect)((() => {
        const kk = (0, cm.c)(),
          Gk = Hm.canvas.current,
          Qk = Gk && !kk ? new km(Gk, {
            wrap: Lk,
            tier: ik,
            phone: Pk
          }) : null,
          hk = () => {
            null === Qk || void 0 === Qk || Qk.resize()
          };
        window.addEventListener("resize", hk),
          function(kk) {
            for (const mk of ["wobble", "pop", "sparkle", "sting"]) Sk.soundManager.preload(wk(mk, kk))
          }(ik), Yk("arrive");
        const ck = new Ok({
          box: Hm.box.current,
          body: Hm.body.current,
          lid: Hm.lid.current,
          seam: Hm.seam.current,
          character: Hm.character.current,
          ring: Hm.ring.current,
          beam: Hm.beam.current,
          flash: Hm.flash.current,
          shake: Hm.shake.current
        }, {
          tier: ik,
          timeline: Bk(ik),
          reducedMotion: kk,
          fx: Qk,
          onPhase: Yk,
          onOpened: () => {
            var kk;
            Rk || ((0, Jk.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Dk
            }), null === (kk = mk.onOpened) || void 0 === kk || kk.call(mk))
          }
        });
        return sk.current = ck, ck.arrive(), () => {
          window.removeEventListener("resize", hk), ck.dispose(), Qk && (! function(kk) {
            if (kk.frameMs.length < 10) return;
            const mk = [...kk.frameMs].sort(((kk, mk) => kk - mk)),
              Gk = {
                frames: mk.length,
                medianFps: Math.round(1e3 / Math.max(mk[Math.floor(mk.length / 2)], 1)),
                p95FrameMs: Math.round(mk[Math.floor(.95 * mk.length)])
              };
            window.giftOpeningFrames = Gk, console.info("[gift-opening] frames", Gk)
          }(Qk), Qk.stop())
        }
      }), [tk]);
      const Jm = () => {
          (0, Ck.b)(mk)
        },
        dm = () => {
          var kk;
          Rk || (0, Jk.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Dk}:${Ek}`
          }), null === (kk = sk.current) || void 0 === kk || kk.skip()
        },
        Zm = Vk || Fk,
        jm = "arrive" === Ek || "wait" === Ek || "charge" === Ek,
        Mm = "charge" === Ek || "reveal" === Ek || "card" === Ek || "wait" === Ek && Zm,
        nm = {
          "--gift-tier": Nk[ik]
        };
      return (0, lk.jsx)(Zk.b, {
        className: "GiftOpeningScreen",
        close: "done" === Ek ? Jm : Mm ? dm : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, lk.jsxs)("div", {
          className: ck()("GiftOpening", `GiftOpeningTier${ik}`, `GiftOpeningPhase_${Ek}`),
          style: nm,
          ref: Hm.shake,
          children: [(0, lk.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, lk.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, lk.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, lk.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Hm.beam
            }), (0, lk.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Hm.character,
              children: [(0, lk.jsx)(ek.b, {
                ref: rk,
                framing: "store",
                owner: "other",
                turntableFromYaw: jm ? null : dk.e.store.yaw,
                onReady: () => {
                  var kk, mk;
                  null === (kk = rk.current) || void 0 === kk || kk.resetCamera(), null === (mk = rk.current) || void 0 === mk || mk.setAllCosmetics(ak.cosmetics)
                },
                onDrawn: () => {
                  zk(!0)
                },
                onSetupFailed: () => {
                  yk(!0)
                }
              }), !jm && Ak && (0, lk.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, lk.jsx)(Xk.c, {
                  cosmetics: ak.cosmetics
                })
              }), ak.badge && (0, lk.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === ak.badge ? (0, lk.jsx)(nk.g, {}) : (0, lk.jsx)(Mk.c, {
                  name: "bolt"
                })
              })]
            }), (0, lk.jsx)(qk, {
              wrap: Lk,
              className: ck()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Ek
              }),
              rootRef: Hm.box,
              bodyRef: Hm.body,
              lidRef: Hm.lid,
              seamRef: Hm.seam
            }), (0, lk.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Hm.ring
            })]
          }), (0, lk.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Hm.canvas
          }), (0, lk.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Hm.flash
          }), jm && (0, lk.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, lk.jsx)("div", {
              className: "SmallTextBold",
              children: Gk("giftOpening:sentYou", {
                name: pk.senderName
              })
            }), (0, lk.jsx)(Tk, {
              gift: pk
            })]
          }), "wait" === Ek && Zm && (0, lk.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Gk("giftOpening:tapToOpen")
          }), (0, lk.jsx)(Ik, {
            gift: pk,
            shown: "card" === Ek || "done" === Ek
          }), "done" !== Ek && (0, lk.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": Gk("giftOpening:tapToOpen"),
            onClick: () => {
              var kk;
              ("wait" !== Ek || Zm) && (null === (kk = sk.current) || void 0 === kk || kk.tap())
            }
          }), Mm && (0, lk.jsxs)(jk.f, {
            className: "GiftOpeningSkip",
            onClick: dm,
            children: [Gk("giftOpening:skip"), " ", (0, lk.jsx)(Mk.c, {
              name: "arrow-right"
            })]
          }), "done" === Ek && (0, lk.jsx)(vk, {
            gift: pk,
            preview: Rk,
            analyticsValue: Dk,
            onReplay: () => {
              Wk(tk + 1)
            },
            onClose: Jm
          })]
        })
      })
    }
  },
  38836: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      soundManager: () => gk,
      soundVolumes: () => Xk
    });
    var Qk = Gk(13480),
      hk = Gk(7847),
      ck = Gk(13473),
      xk = Gk(38839),
      Hk = Gk(38873),
      Jk = Gk(27),
      dk = Gk(19),
      Zk = Gk(38841),
      jk = Gk(38843),
      Mk = Gk(38849),
      nk = Gk(38858),
      ek = Gk(38871);
    const Xk = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Uk {
      constructor(kk, mk) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
          src: [...(0, Qk.q)(kk).src],
          pool: 15
        }), "sound")
      }
      play() {
        const kk = this._howl.play(ck.c);
        (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
        const mk = {
          stop: () => {
            var Gk;
            return null === (Gk = this.liveHowl()) || void 0 === Gk || Gk.stop(kk), mk
          },
          fade: (Gk, Qk, hk) => {
            var ck;
            return null === (ck = this.liveHowl()) || void 0 === ck || ck.fade(Gk, Qk, hk, kk), mk
          },
          rate: Gk => {
            var Qk;
            return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.rate(Gk, kk), mk
          },
          setRelativeVolume: Gk => {
            if (Gk > 1) throw new Error("Volume should be <= 1");
            const Qk = dk.b.get("soundOnFromAd") ? Gk : 0,
              hk = this.liveHowl();
            return hk && (0, ck.e)(hk, Math.min(1, Qk * this._volumeMultiplier.getTotalMultipliedVal()), kk), mk
          }
        };
        return mk
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, ck.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
    }
    const gk = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
          for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
        }))
      }
      play(kk, mk) {
        const Gk = this.loadSound(this.stereoSounds, kk).play();
        return Gk.setRelativeVolume(mk), Gk
      }
      preload(kk) {
        const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
        if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
      }
      preloadAtIdle(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
        const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const hk of Gk) this.idlePreloads.add(hk);
        const Qk = this.idlePreloadGeneration;
        (0, jk.d)(Gk, {
          ...mk,
          Nm: () => Qk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (mk) {
              return Promise.reject(mk)
            }
          }
        })
      }
      loadSound(kk, mk) {
        const Gk = kk[mk];
        if (Gk) return Gk;
        const hk = this.makeSound(kk, mk);
        for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
          var ck;
          kk[xk] || this.makeSound(kk, xk)
        }
        return hk
      }
      makeSound(kk, mk) {
        (0, nk.e)(mk);
        const Gk = new Uk(mk, dk.b.get("soundVolume"));
        return kk[mk] = Gk, Gk
      }
      freeSoundsAfterGame() {
        (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [kk, mk] of Object.entries(this.stereoSounds)) !Zk.b.has((0, Qk.h)(kk)) && mk.loaded() && (mk.unloadOnceIdle(), delete this.stereoSounds[kk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);