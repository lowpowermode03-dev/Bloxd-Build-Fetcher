export const id = 223;
export const ids = [223];
export const modules = {
  42380: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      h: () => hI,
      k: () => HI,
      n: () => zI,
      o: () => TI,
      r: () => pI,
      v: () => BI
    });
    var AI = eI(39175),
      XI = eI(4155),
      aI = eI(4162),
      KI = eI(12583),
      SI = eI(1840),
      fI = eI(6488),
      GI = eI(73),
      uI = eI(97),
      yI = eI(1336);

    function TI() {
      var II;
      return (0, SI.m)(XI.g, (0, XI.w)()), (0, yI.jsx)(yI.Fragment, {
        children: null === (II = (0, XI.w)()) || void 0 === II ? void 0 : II.content
      })
    }

    function HI(II) {
      var LI;
      let {
        show: eI
      } = II;
      (0, SI.m)(XI.g, (0, XI.w)());
      const fI = null === (LI = (0, XI.w)()) || void 0 === LI ? void 0 : LI.menu;
      return (0, GI.useEffect)((() => {
        var II;
        eI || (null === fI || void 0 === fI || null === (II = fI.onClose) || void 0 === II || II.call(fI), (0, aI.p)())
      }), [eI, fI]), (0, GI.useEffect)((() => eI ? (0, KI.f)(aI.v, aI.e) : void 0), [eI]), (0, yI.jsx)(AI.e, {
        showing: eI,
        globallyUniqueKey: "clientGameMenu",
        children: null === fI || void 0 === fI ? void 0 : fI.content
      })
    }
    const vI = new Map;

    function cI(II) {
      let LI = vI.get(II);
      return LI || (LI = new fI.b, vI.set(II, LI)), LI
    }

    function JI(II) {
      let {
        placement: LI = "bottom"
      } = II;
      const eI = (0, GI.useRef)(null);
      return (0, GI.useLayoutEffect)((() => cI(LI).claim(eI.current)), [LI]), (0, yI.jsx)("div", {
        ref: eI,
        id: `clientGameHud-${LI}`,
        style: {
          display: "contents"
        }
      })
    }

    function BI(II) {
      return (0, fI.e)(cI(II))
    }

    function hI(II) {
      let {
        children: LI,
        placement: eI = "bottom"
      } = II;
      const AI = BI(eI);
      return AI ? (0, uI.createPortal)(LI, AI) : null
    }
    const pI = new fI.b;

    function zI() {
      const II = (0, fI.e)(pI);
      return (0, yI.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === II ? void 0 : {
          "--top-hud-floor": `${II}px`
        },
        children: (0, yI.jsx)(JI, {
          placement: "topCentre"
        })
      })
    }
  },
  39175: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(6834),
      XI = eI(6826);

    function aI(II) {
      let {
        children: LI,
        showing: eI,
        globallyUniqueKey: aI,
        alwaysMountChildren: KI = !1,
        doGameplayStartStopOnShow: SI = !0,
        keepsMovement: fI = !1
      } = II;
      return (0, XI.d)(!0, eI, aI, fI), (0, AI.c)(SI, eI), eI || KI ? LI : null
    }
  },
  12858: (II, LI, eI) => {
    eI.d(LI, {
      B: () => UI,
      C: () => JI,
      G: () => lI,
      I: () => vI,
      b: () => CI,
      c: () => dI,
      d: () => HI,
      f: () => pI,
      g: () => zI,
      i: () => uI,
      j: () => fI,
      n: () => GI,
      r: () => yI,
      s: () => TI,
      u: () => cI,
      y: () => wI,
      z: () => mI
    });
    var AI = eI(73),
      XI = eI(4910),
      aI = eI(4284),
      KI = eI(29),
      SI = eI(6466);
    const fI = 8,
      GI = "InGameHeaderContainer",
      uI = "TopLeftStack",
      yI = `.${GI}, .${uI}`,
      TI = "TopRightElements",
      HI = "--InGameHeaderRowsHeight";

    function vI(II, LI, eI) {
      const AI = new ResizeObserver((() => {
        const AI = `${II.offsetHeight}px`;
        LI.style.getPropertyValue(eI) !== AI && LI.style.setProperty(eI, AI)
      }));
      return AI.observe(II), () => {
        AI.disconnect(), LI.style.removeProperty(eI)
      }
    }
    const cI = "TopRightAlerts";

    function JI(II) {
      const [LI] = (0, XI.e)(), [eI, aI] = (0, AI.useState)(!1);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const LI = document.querySelector(yI),
          eI = document.querySelector(`.${TI}`),
          AI = () => {
            const AI = II.getBoundingClientRect(),
              XI = LI ? LI.getBoundingClientRect().right : 0,
              KI = eI ? eI.getBoundingClientRect().left : window.innerWidth,
              SI = AI.left < XI + fI,
              GI = AI.right > KI - fI;
            aI(SI || GI)
          };
        AI();
        const XI = new ResizeObserver(AI);
        return XI.observe(II), LI && XI.observe(LI), eI && XI.observe(eI), () => {
          XI.disconnect()
        }
      }), [II, LI]), eI
    }
    const BI = `.InGameUi .${GI}, .InGameUi .${uI}`,
      hI = [BI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      pI = `.InGameUi .${TI}`,
      zI = `${pI} .${SI.d}`,
      dI = "cornerPushed",
      CI = 1e3;

    function wI(II, LI, eI) {
      for (const AI of eI) LI.includes(AI) || II.observe(AI);
      for (const AI of LI) eI.includes(AI) || II.unobserve(AI);
      return eI
    }

    function mI(II, LI) {
      return sI(II).some((II => WI(II, LI)))
    }

    function UI(II, LI) {
      return sI(II).some((II => {
        var eI;
        return II.getBoundingClientRect().bottom > LI.top && 0 !== (null === (eI = II.closest(`.${SI.j}-exit`)) || void 0 === eI ? void 0 : eI.getBoundingClientRect().height) && WI(II, LI)
      }))
    }

    function sI(II) {
      return Array.from(II.querySelectorAll(`:scope > .${SI.j} .NotificationToast`))
    }

    function WI(II, LI) {
      const eI = II.getBoundingClientRect(),
        AI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
      return eI.width > 0 && LI.left < eI.right - AI + fI && LI.right > eI.left - AI - fI
    }
    const FI = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function lI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        XI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [SI, GI] = (0, AI.useState)(FI), uI = (0, AI.useRef)(null);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const AI = new ResizeObserver((() => {
          vI()
        }));
        AI.observe(II), LI && LI !== II && AI.observe(LI);
        let SI = [],
          yI = null;

        function TI(II, LI, eI) {
          GI((AI => AI.top === II && AI.bottom === LI && AI.belowToasts === eI ? AI : {
            top: II,
            bottom: LI,
            belowToasts: eI
          }))
        }

        function HI(II) {
          var eI, AI;
          const XI = null !== (eI = null === LI || void 0 === LI || null === (AI = LI.offsetParent) || void 0 === AI ? void 0 : AI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          return Math.ceil(II + fI / 2) - Math.round(XI)
        }

        function vI() {
          var LI;
          const aI = II.getBoundingClientRect(),
            KI = Math.ceil(aI.bottom),
            GI = function() {
              var II, LI;
              const eI = hI.map((II => document.querySelector(II))).filter((II => null !== II));
              yI = XI ? document.querySelector(zI) : null;
              const aI = null === (II = yI) || void 0 === II ? void 0 : II.closest(pI),
                KI = null === (LI = yI) || void 0 === LI ? void 0 : LI.closest(`.${cI}`);
              return SI = wI(AI, SI, yI && aI && KI ? [...eI, yI, aI, KI] : eI), eI
            }(),
            uI = function(II) {
              if (!yI) return null;
              const LI = yI.getBoundingClientRect();
              return LI.height <= 0 ? null : mI(yI, II) ? HI(LI.bottom) : null
            }(aI),
            vI = GI.filter((II => {
              const LI = II.getBoundingClientRect();
              return LI.width > 0 && LI.height > 0 && aI.left < LI.right + fI && aI.right > LI.left - fI
            }));
          if (0 === vI.length && !eI) return void TI(null, KI, uI);
          const JI = GI.find((II => II.matches(BI)));
          TI(HI(Math.max(null !== (LI = null === JI || void 0 === JI ? void 0 : JI.getBoundingClientRect().bottom) && void 0 !== LI ? LI : 0, ...vI.map((II => II.getBoundingClientRect().bottom)))), KI, uI)
        }
        uI.current = vI;
        const JI = setInterval(vI, CI);
        vI(), window.addEventListener("resize", vI);
        const dI = (0, KI.j)(aI.i, vI);
        return () => {
          uI.current = null, AI.disconnect(), clearInterval(JI), window.removeEventListener("resize", vI), dI()
        }
      }), [II, LI, eI, XI]), (0, AI.useLayoutEffect)((() => {
        var II;
        null === (II = uI.current) || void 0 === II || II.call(uI)
      }), [SI.top, SI.belowToasts]), SI
    }
  },
  42394: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      e: () => XI,
      i: () => aI
    });
    var AI = eI(73);

    function XI(II) {
      return SI(II, fI)
    }

    function aI(II) {
      return SI(II, GI)
    }

    function KI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function SI(II, LI) {
      const [, eI] = (0, AI.useState)(null);
      return (0, AI.useEffect)((() => {
        if (0 === II) return;
        const AI = window.setInterval((() => {
          const AI = LI(II);
          eI((LI => (null === LI || void 0 === LI ? void 0 : LI.endsAt) === II && LI.value === AI ? LI : {
            endsAt: II,
            value: AI
          }))
        }), 250);
        return () => {
          window.clearInterval(AI)
        }
      }), [II, LI]), LI(II)
    }

    function fI(II) {
      return (II - performance.now()) / 1e3
    }

    function GI(II) {
      return Math.max(0, Math.ceil(fI(II)))
    }
  },
  12583: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      f: () => XI
    });
    let AI = null;
    const XI = function(II) {
        const LI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AI = LI, () => {
          AI === LI && (AI = null)
        }
      },
      aI = () => {
        var II;
        return null !== (II = AI) && void 0 !== II && II.canCycle() ? AI.cycle : null
      }
  },
  65343: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      e: () => SI,
      h: () => XI
    });
    const AI = 1 / .6;

    function XI(II, LI, eI) {
      return {
        at: II,
        colours: [LI, eI],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const aI = {
      kind: "smokePuff"
    };

    function KI(II) {
      const [
        [LI, eI, AI],
        [XI, aI, KI]
      ] = II.colours, [SI, fI] = "number" === typeof II.alpha ? [II.alpha, II.alpha] : II.alpha, GI = {
        minColor: [LI, eI, AI, SI],
        maxColor: [XI, aI, KI, fI]
      }, uI = [{
        timeFraction: 0,
        ...GI
      }];
      return II.hold && uI.push({
        timeFraction: II.hold,
        ...GI
      }), uI.push({
        timeFraction: 1,
        minColor: [LI, eI, AI, 0],
        maxColor: [XI, aI, KI, 0]
      }), uI
    }
    class SI {
      constructor(II, LI, eI) {
        this.style = II, this.capacity = LI, this.half = eI, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(II, LI, eI) {
        var AI;
        let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eI === this.lastFrame) return !1;
        if (this.lastFrame = eI, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const aI = null !== (AI = this.particles) && void 0 !== AI ? AI : this.make(II, LI, eI);
        return aI && (aI.moveTo(LI, this.half), aI.emit(XI)), !0
      }
      make(II, LI, eI) {
        if (eI - this.failedFrame < this.retryFrames && eI >= this.failedFrame) return null;
        const XI = II.createParticles(function(II, LI) {
          var eI, XI;
          return {
            texture: null !== (eI = II.texture) && void 0 !== eI ? eI : II.soft ? aI : "square_particle",
            capacity: LI,
            minLifeTime: II.life[0] / AI,
            maxLifeTime: II.life[1] / AI,
            minEmitPower: II.power[0] * AI,
            maxEmitPower: II.power[1] * AI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * AI * AI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: II.ramp ? (XI = II.ramp, XI.map((II => {
              let {
                at: LI,
                colours: [
                  [eI, AI, XI],
                  [aI, KI, SI]
                ],
                alpha: fI
              } = II;
              return {
                timeFraction: LI,
                minColor: [eI, AI, XI, fI],
                maxColor: [aI, KI, SI, fI]
              }
            }))) : KI(II),
            blendMode: II.blendMode,
            shrinkFrom: II.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: LI,
          half: this.half
        });
        return XI.isLive() ? (this.retryFrames = 0, this.particles = XI, XI) : (XI.dispose(), this.failedFrame = eI, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65925: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI
    });
    var AI = eI(121);
    class XI {
      constructor(II, LI) {
        this.api = II, this.style = LI, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, AI.isMobile)() ? LI.touch : LI.desktop;
        const {
          half: eI,
          low: XI,
          high: aI
        } = LI.box;
        this.boxHalfExtents = [eI, (aI - XI) / 2, eI]
      }
      onAfterRender(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eI = performance.now(),
          AI = 0 === this.lastMs ? 0 : Math.min(eI - this.lastMs, 250) / 1e3;
        this.lastMs = eI;
        const {
          half: XI,
          low: aI,
          high: KI
        } = this.style.box, SI = Math.hypot(II[0] - this.last[0], II[1] - this.last[1], II[2] - this.last[2]) > XI;
        if (this.last[0] = II[0], this.last[1] = II[1], this.last[2] = II[2], SI && this.dispose(), (SI || eI >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = eI + 250, this.roofed = this.hasRoof(II)), !this.api.particlesEnabled()) return void this.dispose();
        const fI = this.tier.perS * LI;
        if (this.roofed || fI <= 0) return void(this.budget = 0);
        const GI = this.at;
        let uI;
        GI[0] = II[0], GI[1] = II[1] + (aI + KI) / 2, GI[2] = II[2], this.system ? (this.budget = Math.min(this.budget + fI * AI, fI / 4), uI = Math.floor(this.budget), this.budget -= uI) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: GI,
          half: this.boxHalfExtents
        }), uI = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), uI > 0 && (this.system.moveTo(GI, this.boxHalfExtents), this.system.emit(uI))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var II;
        null === (II = this.system) || void 0 === II || II.dispose(), this.system = null
      }
      hasRoof(II) {
        let [LI, eI, AI] = II;
        const XI = Math.floor(LI),
          aI = Math.floor(AI);
        let KI = 0;
        for (let SI = Math.floor(eI) + 1; SI <= Math.floor(eI) + this.style.box.high; SI++)
          if (KI = this.api.isSolidToPlayerBlockId(this.api.getBlockId(XI, SI, aI)) ? KI + 1 : 0, KI >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65933: (II, LI, eI) => {
    eI.d(LI, {
      d: () => yI,
      h: () => fI
    });
    var AI = eI(3831),
      XI = eI(65343);

    function aI(II, LI, eI, AI) {
      let [XI, aI, KI] = II;
      return [{
        timeFraction: 0,
        minColor: [XI, aI, KI, 0]
      }, {
        timeFraction: eI,
        minColor: [XI, aI, KI, LI]
      }, {
        timeFraction: AI,
        minColor: [XI, aI, KI, LI]
      }, {
        timeFraction: 1,
        minColor: [XI, aI, KI, 0]
      }]
    }
    const KI = [8, 12],
      SI = .3,
      fI = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: KI[0] / XI.d,
          maxLifeTime: KI[1] / XI.d,
          minEmitPower: 1.1 * XI.d * .8,
          maxEmitPower: 1.1 * XI.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [SI, -1, SI],
          colorGradients: aI([245, 250, 255], .9, .12, .85),
          blendMode: AI.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      GI = [.9, 1.2],
      uI = [.04, .1],
      yI = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: GI[0] / XI.d,
          maxLifeTime: GI[1] / XI.d,
          minEmitPower: 14 * XI.d * .9,
          maxEmitPower: 14 * XI.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [uI[0], -1, uI[0]],
          dir2: [uI[1], -1, uI[1]],
          colorGradients: aI([190, 210, 235], .6, .08, .9),
          blendMode: AI.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);