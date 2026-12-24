export const id = 280;
export const ids = [279, 280];
export const modules = {
  42105: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      GiftOpening: () => Gu
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(22),
      Gi = Ui(1970),
      Ii = Ui(4785),
      vi = Ui(7291),
      Si = Ui(1939),
      Pi = Ui(1845),
      Di = Ui(4469),
      Zi = Ui(4776),
      Xi = Ui(4460),
      Qi = Ui(1397),
      zi = Ui(6420),
      Yi = Ui(1366);
    const di = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function si(ii) {
      let {
        wrap: ui,
        className: Ui,
        rootRef: ei,
        bodyRef: Ri,
        lidRef: mi,
        seamRef: li
      } = ii;
      const Gi = di[ui];
      return (0, Yi.jsxs)("div", {
        className: Wi()("GiftBox", `GiftBoxWrap_${ui}`, Ui),
        ref: ei,
        children: [(0, Yi.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Yi.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Ri,
          children: [(0, Yi.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Yi.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Gi && (0, Yi.jsx)("span", {
                className: "GiftBoxPrint",
                children: Gi
              }), "blocks" === ui && (0, Yi.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Yi.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Yi.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Yi.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Yi.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Yi.jsxs)("div", {
              className: "GiftBoxLid",
              ref: mi,
              children: [(0, Yi.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Yi.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Yi.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Yi.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Yi.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Yi.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Yi.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Yi.jsx)("div", {
            className: "GiftBoxSeam",
            ref: li
          })]
        })]
      })
    }
    var Oi = Ui(7078),
      ti = Ui(5342),
      Ti = Ui(4054);

    function qi(ii, ui) {
      const [Ui] = ui.cosmeticPacks;
      return void 0 !== Ui ? (0, Ti.k)(Ui) : ui.superDays > 0 ? ii("paymentHistory:superRankDays", {
        count: ui.superDays
      }) : ui.hyperDays > 0 ? ii("paymentHistory:hyperRankDays", {
        count: ui.hyperDays
      }) : void 0 !== ui.seasonPassLevel ? ii("paymentHistory:seasonPassLevel", {
        level: ui.seasonPassLevel
      }) : ii("paymentHistory:premiumCurrency", {
        count: ui.premiumCurrency
      })
    }

    function gi(ii) {
      var ui, Ui;
      const {
        t: ei
      } = (0, mi.H)(), Ri = (0, ti.g)(null !== (ui = ii.message) && void 0 !== ui ? ui : "");
      return null === Ri ? null : ei(Ri.key, {
        name: ii.recipientName,
        tier: null !== (Ui = ii.tierLabel) && void 0 !== Ui ? Ui : ""
      })
    }

    function ri(ii) {
      let {
        gift: ui,
        shown: Ui
      } = ii;
      const {
        t: ei
      } = (0, mi.H)(), Ri = gi(ui);
      return (0, Yi.jsxs)("div", {
        className: Wi()("GiftOpeningCard", {
          GiftOpeningCardShown: Ui
        }),
        children: [(0, Yi.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: qi(ei, ui.items)
        }), null !== Ri && (0, Yi.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Ri
        }), (0, Yi.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: ui.senderName
        })]
      })
    }

    function ki(ii) {
      let {
        gift: ui
      } = ii;
      const Ui = gi(ui);
      return null === Ui ? null : (0, Yi.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Ui}"`
      })
    }

    function ji(ii) {
      let {
        gift: ui,
        preview: Ui,
        analyticsValue: ei,
        onReplay: Ri,
        onClose: Wi
      } = ii;
      const {
        t: Ii
      } = (0, mi.H)(), {
        gameState: vi
      } = (0, li.j)(["gameState"]), Di = !Ui && ui.items.cosmeticPacks.length > 0 && !(0, li.e)(vi);
      return (0, Yi.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Ui && (0, Yi.jsxs)(Si.e, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Ri,
          children: [(0, Yi.jsx)(Pi.e, {
            name: "rotate-right"
          }), " ", Ii("giftOpening:replay")]
        }), Di && (0, Yi.jsx)(Si.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Gi.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: ei
            }), (0, Ti.q)(), Wi()
          },
          children: Ii("general:customize")
        }), (0, Yi.jsx)(Si.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Di,
          touchPressOn: "pointerup",
          onClick: Wi,
          children: Ii(Ui ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var ni = Ui(39004);
    const Vi = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Hi = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      Ei = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function fi(ii, ui) {
      return "sting" === ii ? Vi[ui] : Hi[ii]
    }

    function Ni(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        ni.soundManager.play(fi(ii, ui), Ei[ii]).rate(Math.pow(2, 2 * Ui / 12))
      } catch (ei) {
        console.warn("[gift-opening] a sound failed to play", ei)
      }
    }
    const yi = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Ki {
      constructor(ii, ui) {
        this.parts = ii, this.options = ui, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ii) {
        this.phase = ii, this.options.onPhase(ii)
      }
      at(ii, ui) {
        this.timers.push(setTimeout(ui, ii))
      }
      animate(ii, ui, Ui) {
        this.animations.push(ii.animate(ui, {
          fill: "forwards",
          ...Ui
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ii,
          reducedMotion: ui
        } = this.options, Ui = ui ? [{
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
        this.animate(this.parts.body, Ui, {
          duration: ui ? 200 : ii.arriveMs,
          fill: "none"
        }), this.at(ui ? 200 : ii.arriveMs, (() => {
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
        }), Ni("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ii,
          tier: ui,
          fx: Ui
        } = this.options;
        this.setPhase("charge");
        const ei = ii.wobbles,
          Ri = ii.burstAt,
          Wi = (ii.chargeMs - 80) / ei.length,
          mi = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Ri
          }];
        ei.forEach(((ii, Ui) => {
          const ei = 80 + Ui * Wi;
          mi.push({
            transform: `rotate(${ii}deg) translateX(${.3*ii}px)`,
            offset: (ei + .3 * Wi) / Ri
          }), mi.push({
            transform: `rotate(${-ii}deg) translateX(${.3*-ii}px)`,
            offset: (ei + .75 * Wi) / Ri
          }), this.at(ei, (() => {
            Ni("wobble", ui, Ui)
          }))
        })), mi.push({
          transform: "rotate(0deg)",
          offset: ii.chargeMs / Ri
        }), mi.push({
          transform: "scale(1.12, 0.84)",
          offset: (ii.chargeMs + 40) / Ri
        }), mi.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, mi, {
          duration: Ri
        });
        const li = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        ei.forEach(((ii, ui) => {
          const Ui = (ui + 1) / (ei.length + .5);
          li.push({
            opacity: Ui,
            transform: `translate(-50%, -50%) scale(${.7+.5*Ui})`,
            offset: (80 + (ui + 1) * Wi) / Ri
          })
        })), li.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, li, {
          duration: Ri,
          easing: "linear"
        });
        const Gi = this.parts.box.querySelector(".GiftBoxCracks");
        Gi && this.animate(Gi, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Ri,
          easing: "steps(3, end)"
        });
        const {
          x: Ii,
          y: vi
        } = this.boxCentre();
        null === Ui || void 0 === Ui || Ui.charge(Ii, vi, ii.chargeMs), this.at(Ri, (() => {
          this.burst(Ri)
        }))
      }
      boxCentre() {
        const ii = this.parts.box.getBoundingClientRect();
        return {
          x: ii.left + ii.width / 2,
          y: ii.top + .45 * ii.height,
          floorY: ii.bottom
        }
      }
      burst(ii) {
        const {
          timeline: ui,
          tier: Ui,
          fx: ei
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Ri = ui => Math.max(0, ui - ii),
          Wi = {
            duration: 620,
            easing: yi
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Wi);
        for (const Ii of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Ii, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Wi);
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
            easing: yi
          }), ui.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: ui.flashAlpha,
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
            easing: yi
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
            easing: yi
          }), ui.kickPx > 0) {
          const ii = ui.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${ii}px, ${-ii}px)`
          }, {
            transform: `translate(${.7*-ii}px, ${.5*ii}px)`
          }, {
            transform: `translate(${.4*ii}px, ${.3*ii}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Ni("pop", Ui), Ni("sparkle", Ui, 2);
        const {
          x: mi,
          y: li,
          floorY: Gi
        } = this.boxCentre();
        null === ei || void 0 === ei || ei.burst(mi, li, ui.burstParticles, Gi), this.at(Ri(ui.revealAt), (() => {
          this.reveal()
        })), this.at(Ri(ui.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Ri(ui.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ii,
          tier: ui,
          fx: Ui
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
          easing: yi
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
        }), Ni("sting", ui), null === Ui || void 0 === Ui || Ui.linger(this.boxCentre().x, ii.buttonsAt - ii.revealAt + 1500, ii.rain)
      }
      skip() {
        var ii;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ii = this.options.fx) || void 0 === ii || ii.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const ii of this.animations) ii.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const ii of this.timers) clearTimeout(ii);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var ci = Ui(5350);
    const oi = {
      2: 500,
      3: 1200
    };
    const Fi = {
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

    function xi(ii) {
      const ui = Fi[ii];
      return {
        ...ui,
        burstAt: ui.chargeMs + ui.hitStopMs
      }
    }
    const ai = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Ai(ii, ui, Ui) {
      const ei = document.createElement("canvas"),
        Ri = Math.ceil(ii * ui);
      ei.width = Ri, ei.height = Ri;
      const Wi = ei.getContext("2d");
      return Wi && Ui(Wi, Ri), {
        image: ei
      }
    }

    function Mi(ii, ui) {
      return Ai(16, ui, ((ui, Ui) => {
        ui.fillStyle = ii, ui.fillRect(.3 * Ui, 0, .4 * Ui, Ui)
      }))
    }

    function bi(ii, ui, Ui) {
      return Ai(14, Ui, ((Ui, ei) => {
        Ui.fillStyle = ui, Ui.fillRect(0, 0, ei, ei), Ui.fillStyle = ii, Ui.fillRect(0, 0, ei, .35 * ei)
      }))
    }

    function Ji(ii, ui) {
      return Ai(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, ui, ((ui, Ui) => {
        const ei = Ui / 2;
        ui.fillStyle = ii, ui.beginPath();
        for (let ii = 0; ii < 10; ii++) {
          const Ui = ii % 2 === 0 ? ei : .45 * ei,
            Ri = -Math.PI / 2 + ii * Math.PI / 5;
          ui.lineTo(ei + Math.cos(Ri) * Ui, ei + Math.sin(Ri) * Ui)
        }
        ui.closePath(), ui.fill()
      }))
    }

    function wi(ii, ui) {
      return Ai(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, ui, ((ui, Ui) => {
        const ei = ui.createRadialGradient(Ui / 2, Ui / 2, 0, Ui / 2, Ui / 2, Ui / 2);
        ei.addColorStop(0, "rgba(255,255,255,1)"), ei.addColorStop(.25, ii), ei.addColorStop(1, "rgba(0,0,0,0)"), ui.fillStyle = ei, ui.fillRect(0, 0, Ui, Ui)
      }))
    }
    const Bi = {
      classic: ii => [Mi("#e63946", ii), Mi("#ffffff", ii), Mi("#ffd166", ii), Mi("#2a9d8f", ii), Ji("#ffd166", ii, 14)],
      blocks: ii => [bi("#6abe30", "#8a5a33", ii), bi("#8a5a33", "#6d4426", ii), bi("#9da3a6", "#7b8083", ii), bi("#7ff3f0", "#3fb7c0", ii)],
      sweater: ii => [wi("#ffffff", ii, 18), wi("#dff3ff", ii, 12), Ji("#ffffff", ii, 12)],
      festive: ii => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((ui => function(ii, ui) {
        return Ai(26, ui, ((ui, Ui) => {
          ui.font = `${Math.round(.8*Ui)}px sans-serif`, ui.textAlign = "center", ui.textBaseline = "middle", ui.fillText(ii, Ui / 2, Ui / 2 + .05 * Ui)
        }))
      }(ui, ii)))
    };
    const Li = {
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

    function Ci(ii) {
      let [ui, Ui] = ii;
      return ui + Math.random() * (Ui - ui)
    }

    function iu(ii) {
      return ii[Math.floor(Math.random() * ii.length)]
    }
    class uu {
      constructor(ii, ui) {
        var Ui, ei, Ri;
        this.canvas = ii, this.options = ui, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.xS = ii => {
          const ui = Math.min(ii - this.lastAt, 50);
          this.lastAt = ii, this.spawnLingering(ui), this.step(ui), this.draw();
          const Ui = ii < this.embersUntil || ii < this.rainUntil;
          this.frame = this.particles.length > 0 || Ui ? requestAnimationFrame(this.xS) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ii.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, ui.phone ? 1.5 : 2), this.sprites = (Ui = ui.wrap, ei = ai[ui.tier], Ri = this.scale, {
          burst: Bi[Ui](Ri),
          spark: wi(ei, Ri),
          rain: [Ji("#ffc83d", Ri, 16), Mi("#ffc83d", Ri), Mi("#fff1b8", Ri)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ii,
          clientHeight: ui
        } = this.canvas;
        this.canvas.width = Math.round(ii * this.scale), this.canvas.height = Math.round(ui * this.scale)
      }
      count(ii) {
        return Math.round(this.options.phone ? ii / 2 : ii)
      }
      add(ii) {
        this.particles.push({
          motion: "fall",
          lN: 0,
          mN: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: ii.x,
          fromY: ii.y,
          toX: ii.x,
          toY: ii.y,
          floorY: 1 / 0,
          additive: !1,
          ...ii,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(ii, ui, Ui) {
        for (let ei = 0; ei < this.count(18 + 8 * this.options.tier); ei++) {
          const ei = Math.random() * Math.PI * 2,
            Ri = Ci([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ii,
            y: ui,
            fromX: ii + Math.cos(ei) * Ri,
            fromY: ui + Math.sin(ei) * Ri,
            size: Ci([.5, 1]),
            lifeMs: Ui * Ci([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ii, ui, Ui, ei) {
        const Ri = Li[this.options.wrap];
        for (let Wi = 0; Wi < this.count(Ui); Wi++) {
          const Ui = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Wi = Ci(Ri.speed);
          this.add({
            sprite: iu(this.sprites.burst),
            x: ii + 30 * (Math.random() - .5),
            y: ui,
            lN: Math.cos(Ui) * Wi,
            mN: Math.sin(Ui) * Wi,
            gravity: Ri.gravity,
            drag: Ri.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Ri.flutter ? Ci([8, 16]) : 0,
            size: Ci([.7, 1.15]),
            lifeMs: Ci(Ri.lifeMs),
            floorY: Ri.bounce ? ei : 1 / 0
          })
        }
        for (let Wi = 0; Wi < this.count(16 + 8 * this.options.tier); Wi++) {
          const Ui = Math.random() * Math.PI * 2,
            ei = Ci([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ii,
            y: ui,
            lN: Math.cos(Ui) * ei,
            mN: Math.sin(Ui) * ei,
            gravity: 200,
            drag: .05,
            size: Ci([.4, .9]),
            lifeMs: Ci([350, 700]),
            additive: !0
          })
        }
      }
      linger(ii, ui, Ui) {
        const ei = performance.now();
        this.embersX = ii, this.embersUntil = ei + ui, this.rainUntil = Ui ? ei + Math.min(ui, 1800) : 0, this.wake()
      }
      spawnLingering(ii) {
        const {
          clientWidth: ui,
          clientHeight: Ui
        } = this.canvas, ei = performance.now(), Ri = (ei < this.embersUntil ? this.count(14) : 0) + (ei < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Ri * ii / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, ei < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: iu(this.sprites.rain),
          x: Math.random() * ui,
          y: -20,
          lN: 60 * (Math.random() - .5),
          mN: Ci([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Ci([6, 12]),
          size: Ci([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(ui, 420),
          y: Ui * Ci([.55, .8]),
          lN: 20 * (Math.random() - .5),
          mN: -Ci([30, 70]),
          drag: .6,
          size: Ci([.3, .6]),
          lifeMs: Ci([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var ii;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ii = this.context) || void 0 === ii || ii.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.xS), this.canvas.style.visibility = "visible")
      }
      step(ii) {
        const ui = ii / 1e3;
        let Ui = 0;
        for (const ei of this.particles)
          if (ei.ageMs += ii, !(ei.ageMs >= ei.lifeMs)) {
            if ("converge" === ei.motion) {
              const ii = ei.ageMs / ei.lifeMs,
                ui = ii * ii * ii;
              ei.x = ei.fromX + (ei.toX - ei.fromX) * ui, ei.y = ei.fromY + (ei.toY - ei.fromY) * ui
            } else {
              const ii = Math.pow(1 - ei.drag, ui);
              ei.lN *= ii, ei.mN = ei.mN * ii + ei.gravity * ui, ei.x += ei.lN * ui, ei.y += ei.mN * ui, ei.y > ei.floorY && ei.mN > 0 && (ei.y = ei.floorY, ei.mN *= -.35, ei.lN *= .6, ei.floorY = 1 / 0)
            }
            ei.rotation += ei.spin * ui, ei.flutter += ei.flutterSpeed * ui, this.particles[Ui++] = ei
          } this.particles.length = Ui
      }
      draw() {
        const ii = this.context;
        if (ii) {
          ii.setTransform(1, 0, 0, 1, 0, 0), ii.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const ui of this.particles) {
            const Ui = ui.ageMs / ui.lifeMs,
              ei = "converge" === ui.motion ? .35 + .65 * Ui : Math.min(1, 4 * (1 - Ui)),
              Ri = ui.size,
              Wi = Math.cos(ui.rotation) * Ri,
              mi = Math.sin(ui.rotation) * Ri,
              li = 0 === ui.flutterSpeed ? 1 : Math.cos(ui.flutter);
            ii.globalAlpha = ei, ii.globalCompositeOperation = ui.additive ? "lighter" : "source-over", ii.setTransform(Wi * li, mi * li, -mi, Wi, ui.x * this.scale, ui.y * this.scale);
            const {
              image: Gi
            } = ui.sprite;
            ii.drawImage(Gi, -Gi.width / 2, -Gi.height / 2)
          }
          ii.globalAlpha = 1, ii.globalCompositeOperation = "source-over"
        }
      }
    }
    var Uu = Ui(4404),
      eu = Ui(2059),
      Ru = Ui(2067),
      Wu = Ui(3302);
    var mu = Ui(4800);
    const lu = 5e3;

    function Gu(ii) {
      let {
        request: ui
      } = ii;
      const {
        t: Ui
      } = (0, mi.H)(), {
        userContext: Ri
      } = (0, Qi.d)(), {
        gift: di,
        preview: ti
      } = ui, {
        isTouchScreen: Ti
      } = (0, li.j)(["isTouchScreen"]), qi = function(ii) {
        var ui;
        const Ui = ci.f.find((ui => ui.id === ii));
        return null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : "classic"
      }(di.wrap), gi = (Vi = di.gems) >= oi[3] ? 3 : Vi >= oi[2] ? 2 : 1;
      var Vi;
      const Hi = `${qi}:t${gi}`,
        [Ei] = (0, ei.useState)((() => function(ii, ui) {
          const [Ui] = ii.cosmeticPacks;
          let ei = null;
          if ((0, Uu.e)(ii) ? ei = "rank" : void 0 === Ui && ii.premiumCurrency > 0 && (ei = "gems"), void 0 === Ui) return {
            cosmetics: ui,
            badge: ei
          };
          const Ri = (0, eu.h)(Ui),
            Wi = void 0 === Ri ? void 0 : Ru.b[Ri];
          if (void 0 !== Wi) return {
            cosmetics: Wi.cosmetics,
            badge: ei
          };
          const mi = {
              ...ui
            },
            li = new Set;
          for (const Gi of (0, Wu.d)(Ui)) {
            const [ii, ui] = Gi.split("|");
            li.has(ii) || (li.add(ii), mi[ii] = ui)
          }
          return {
            cosmetics: mi,
            badge: ei
          }
        }(di.items, {
          ...Ri.getPlayerCosmetics()
        }))),
        [Ni, yi] = (0, ei.useState)("arrive"),
        [Fi, Ai] = (0, ei.useState)(0),
        [Mi, bi] = (0, ei.useState)(!1),
        [Ji, wi] = (0, ei.useState)(!1),
        [Bi, Li] = (0, ei.useState)(!1),
        Ci = (0, ei.useRef)(null),
        iu = (0, ei.useRef)(null),
        Gu = {
          box: (0, ei.useRef)(null),
          body: (0, ei.useRef)(null),
          lid: (0, ei.useRef)(null),
          seam: (0, ei.useRef)(null),
          character: (0, ei.useRef)(null),
          ring: (0, ei.useRef)(null),
          beam: (0, ei.useRef)(null),
          flash: (0, ei.useRef)(null),
          shake: (0, ei.useRef)(null),
          canvas: (0, ei.useRef)(null)
        };
      (0, zi.g)("paused"), (0, ei.useEffect)((() => {
        const ii = setTimeout((() => {
          Li(!0)
        }), lu);
        return () => {
          clearTimeout(ii)
        }
      }), []), (0, ei.useEffect)((() => {
        const ii = (0, mu.e)(),
          Ui = Gu.canvas.current,
          ei = Ui && !ii ? new uu(Ui, {
            wrap: qi,
            tier: gi,
            phone: Ti
          }) : null,
          Ri = () => {
            null === ei || void 0 === ei || ei.resize()
          };
        window.addEventListener("resize", Ri),
          function(ii) {
            for (const ui of ["wobble", "pop", "sparkle", "sting"]) ni.soundManager.preload(fi(ui, ii))
          }(gi), yi("arrive");
        const Wi = new Ki({
          box: Gu.box.current,
          body: Gu.body.current,
          lid: Gu.lid.current,
          seam: Gu.seam.current,
          character: Gu.character.current,
          ring: Gu.ring.current,
          beam: Gu.beam.current,
          flash: Gu.flash.current,
          shake: Gu.shake.current
        }, {
          tier: gi,
          timeline: xi(gi),
          reducedMotion: ii,
          fx: ei,
          onPhase: yi,
          onOpened: () => {
            var ii;
            ti || ((0, Gi.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Hi
            }), null === (ii = ui.onOpened) || void 0 === ii || ii.call(ui))
          }
        });
        return iu.current = Wi, Wi.arrive(), () => {
          window.removeEventListener("resize", Ri), Wi.dispose(), ei && (! function(ii) {
            if (ii.frameMs.length < 10) return;
            const ui = [...ii.frameMs].sort(((ii, ui) => ii - ui)),
              Ui = {
                frames: ui.length,
                medianFps: Math.round(1e3 / Math.max(ui[Math.floor(ui.length / 2)], 1)),
                p95FrameMs: Math.round(ui[Math.floor(.95 * ui.length)])
              };
            window.giftOpeningFrames = Ui, console.info("[gift-opening] frames", Ui)
          }(ei), ei.stop())
        }
      }), [Fi]);
      const Iu = () => {
          (0, Oi.e)(ui)
        },
        vu = () => {
          var ii;
          ti || (0, Gi.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Hi}:${Ni}`
          }), null === (ii = iu.current) || void 0 === ii || ii.skip()
        },
        Su = Mi || Bi,
        Pu = "arrive" === Ni || "wait" === Ni || "charge" === Ni,
        Du = "charge" === Ni || "reveal" === Ni || "card" === Ni || "wait" === Ni && Su,
        Zu = {
          "--gift-tier": ai[gi]
        };
      return (0, Yi.jsx)(vi.d, {
        className: "GiftOpeningScreen",
        close: "done" === Ni ? Iu : Du ? vu : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Yi.jsxs)("div", {
          className: Wi()("GiftOpening", `GiftOpeningTier${gi}`, `GiftOpeningPhase_${Ni}`),
          style: Zu,
          ref: Gu.shake,
          children: [(0, Yi.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Yi.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Yi.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Yi.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Gu.beam
            }), (0, Yi.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Gu.character,
              children: [(0, Yi.jsx)(Zi.b, {
                ref: Ci,
                framing: "store",
                owner: "other",
                turntableFromYaw: Pu ? null : Ii.e.store.yaw,
                onReady: () => {
                  var ii, ui;
                  null === (ii = Ci.current) || void 0 === ii || ii.resetCamera(), null === (ui = Ci.current) || void 0 === ui || ui.setAllCosmetics(Ei.cosmetics)
                },
                onDrawn: () => {
                  bi(!0)
                },
                onSetupFailed: () => {
                  wi(!0)
                }
              }), !Pu && Ji && (0, Yi.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Yi.jsx)(Xi.b, {
                  cosmetics: Ei.cosmetics
                })
              }), Ei.badge && (0, Yi.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Ei.badge ? (0, Yi.jsx)(Di.k, {}) : (0, Yi.jsx)(Pi.e, {
                  name: "bolt"
                })
              })]
            }), (0, Yi.jsx)(si, {
              wrap: qi,
              className: Wi()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Ni
              }),
              rootRef: Gu.box,
              bodyRef: Gu.body,
              lidRef: Gu.lid,
              seamRef: Gu.seam
            }), (0, Yi.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Gu.ring
            })]
          }), (0, Yi.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Gu.canvas
          }), (0, Yi.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Gu.flash
          }), Pu && (0, Yi.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Yi.jsx)("div", {
              className: "SmallTextBold",
              children: Ui("giftOpening:sentYou", {
                name: di.senderName
              })
            }), (0, Yi.jsx)(ki, {
              gift: di
            })]
          }), "wait" === Ni && Su && (0, Yi.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Ui("giftOpening:tapToOpen")
          }), (0, Yi.jsx)(ri, {
            gift: di,
            shown: "card" === Ni || "done" === Ni
          }), "done" !== Ni && (0, Yi.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": Ui("giftOpening:tapToOpen"),
            onClick: () => {
              var ii;
              ("wait" !== Ni || Su) && (null === (ii = iu.current) || void 0 === ii || ii.tap())
            }
          }), Du && (0, Yi.jsxs)(Si.f, {
            className: "GiftOpeningSkip",
            onClick: vu,
            children: [Ui("giftOpening:skip"), " ", (0, Yi.jsx)(Pi.e, {
              name: "arrow-right"
            })]
          }), "done" === Ni && (0, Yi.jsx)(ji, {
            gift: di,
            preview: ti,
            analyticsValue: Hi,
            onReplay: () => {
              Ai(Fi + 1)
            },
            onClose: Iu
          })]
        })
      })
    }
  },
  39004: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      soundManager: () => zi,
      soundVolumes: () => Xi
    });
    var ei = Ui(13801),
      Ri = Ui(8195),
      Wi = Ui(13794),
      mi = Ui(39007),
      li = Ui(39046),
      Gi = Ui(31),
      Ii = Ui(22),
      vi = Ui(39015),
      Si = Ui(39018),
      Pi = Ui(39022),
      Di = Ui(39034),
      Zi = Ui(39041);
    const Xi = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Qi {
      constructor(ii, ui) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new li.d, this._volumeMultiplier.setMultiplierType("globalVolume", ui), this._howl = (0, mi.countDecodesAs)(new Ri.Howl({
          src: [...(0, ei.n)(ii).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ii = this._howl.play(Wi.b);
        (0, Wi.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ii);
        const ui = {
          stop: () => {
            var Ui;
            return null === (Ui = this.liveHowl()) || void 0 === Ui || Ui.stop(ii), ui
          },
          fade: (Ui, ei, Ri) => {
            var Wi;
            return null === (Wi = this.liveHowl()) || void 0 === Wi || Wi.fade(Ui, ei, Ri, ii), ui
          },
          rate: Ui => {
            var ei;
            return null === (ei = this.liveHowl()) || void 0 === ei || ei.rate(Ui, ii), ui
          },
          setRelativeVolume: Ui => {
            if (Ui > 1) throw new Error("Volume should be <= 1");
            const ei = Ii.c.get("soundOnFromAd") ? Ui : 0,
              Ri = this.liveHowl();
            return Ri && (0, Wi.c)(Ri, Math.min(1, ei * this._volumeMultiplier.getTotalMultipliedVal()), ii), ui
          }
        };
        return ui
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Wi.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ii) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ii), this._howl.volume(ii)
      }
    }
    const zi = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
          for (const ui of Object.values(this.stereoSounds)) ui.setGlobalVolume(ii)
        }))
      }
      play(ii, ui) {
        const Ui = this.loadSound(this.stereoSounds, ii).play();
        return Ui.setRelativeVolume(ui), Ui
      }
      preload(ii) {
        const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
        if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
        for (const Ui of ui) this.loadSound(this.stereoSounds, Ui)
      }
      preloadAtIdle(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
        const Ui = ii.filter((ii => !this.idlePreloads.has(ii)));
        for (const Ri of Ui) this.idlePreloads.add(Ri);
        const ei = this.idlePreloadGeneration;
        (0, Si.b)(Ui, {
          ...ui,
          YU: () => ei !== this.idlePreloadGeneration,
          fetchFile: ii => {
            this.idlePreloads.delete(ii);
            try {
              return this.preload(ii), Promise.resolve()
            } catch (ui) {
              return Promise.reject(ui)
            }
          }
        })
      }
      loadSound(ii, ui) {
        const Ui = ii[ui];
        if (Ui) return Ui;
        const Ri = this.makeSound(ii, ui);
        for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
          var Wi;
          ii[mi] || this.makeSound(ii, mi)
        }
        return Ri
      }
      makeSound(ii, ui) {
        (0, Di.b)(ui);
        const Ui = new Qi(ui, Ii.c.get("soundVolume"));
        return ii[ui] = Ui, Ui
      }
      freeSoundsAfterGame() {
        (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);