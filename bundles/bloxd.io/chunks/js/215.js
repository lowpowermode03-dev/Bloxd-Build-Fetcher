export const id = 215;
export const ids = [215];
export const modules = {
  38813: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE
    });
    var uE = XE(7013),
      OE = XE(7001);

    function pE(EE) {
      let {
        children: mE,
        showing: XE,
        globallyUniqueKey: pE,
        alwaysMountChildren: lE = !1,
        doGameplayStartStopOnShow: UE = !0,
        keepsMovement: DE = !1
      } = EE;
      return (0, OE.c)(!0, XE, pE, DE), (0, uE.e)(UE, XE), XE || lE ? mE : null
    }
  },
  12805: (EE, mE, XE) => {
    XE.d(mE, {
      C: () => HE,
      E: () => hE,
      F: () => jE,
      I: () => AE,
      M: () => iE,
      P: () => ME,
      c: () => bE,
      g: () => yE,
      j: () => LE,
      m: () => JE,
      o: () => TE,
      p: () => CE,
      r: () => DE,
      s: () => qE,
      v: () => IE,
      x: () => cE,
      z: () => eE
    });
    var uE = XE(86),
      OE = XE(4989),
      pE = XE(4396),
      lE = XE(33),
      UE = XE(6663);
    const DE = 8,
      qE = "InGameHeaderContainer",
      CE = "TopLeftStack",
      IE = `.${qE}, .${CE}`,
      cE = "TopRightElements",
      LE = "--InGameHeaderRowsHeight";

    function ME(EE, mE, XE) {
      const uE = new ResizeObserver((() => {
        const uE = `${EE.offsetHeight}px`;
        mE.style.getPropertyValue(XE) !== uE && mE.style.setProperty(XE, uE)
      }));
      return uE.observe(EE), () => {
        uE.disconnect(), mE.style.removeProperty(XE)
      }
    }
    const eE = "TopRightAlerts";

    function AE(EE) {
      const [mE] = (0, OE.b)(), [XE, pE] = (0, uE.useState)(!1);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const mE = document.querySelector(IE),
          XE = document.querySelector(`.${cE}`),
          uE = () => {
            const uE = EE.getBoundingClientRect(),
              OE = mE ? mE.getBoundingClientRect().right : 0,
              lE = XE ? XE.getBoundingClientRect().left : window.innerWidth,
              UE = uE.left < OE + DE,
              qE = uE.right > lE - DE;
            pE(UE || qE)
          };
        uE();
        const OE = new ResizeObserver(uE);
        return OE.observe(EE), mE && OE.observe(mE), XE && OE.observe(XE), () => {
          OE.disconnect()
        }
      }), [EE, mE]), XE
    }
    const PE = `.InGameUi .${qE}, .InGameUi .${CE}`,
      oE = [PE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      JE = `.InGameUi .${cE}`,
      TE = `${JE} .${UE.b}`,
      yE = "cornerPushed",
      bE = 1e3;

    function HE(EE, mE, XE) {
      for (const uE of XE) mE.includes(uE) || EE.observe(uE);
      for (const uE of mE) XE.includes(uE) || EE.unobserve(uE);
      return XE
    }

    function hE(EE, mE) {
      return zE(EE).some((EE => QE(EE, mE)))
    }

    function jE(EE, mE) {
      return zE(EE).some((EE => {
        var XE;
        return EE.getBoundingClientRect().bottom > mE.top && 0 !== (null === (XE = EE.closest(`.${UE.i}-exit`)) || void 0 === XE ? void 0 : XE.getBoundingClientRect().height) && QE(EE, mE)
      }))
    }

    function zE(EE) {
      return Array.from(EE.querySelectorAll(`:scope > .${UE.i} .NotificationToast`))
    }

    function QE(EE, mE) {
      const XE = EE.getBoundingClientRect(),
        uE = new DOMMatrixReadOnly(getComputedStyle(EE).transform).m41;
      return XE.width > 0 && mE.left < XE.right - uE + DE && mE.right > XE.left - uE - DE
    }
    const SE = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function iE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE,
        XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [UE, qE] = (0, uE.useState)(SE), CE = (0, uE.useRef)(null);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const uE = new ResizeObserver((() => {
          ME()
        }));
        uE.observe(EE), mE && mE !== EE && uE.observe(mE);
        let UE = [],
          IE = null;

        function cE(EE, mE, XE) {
          qE((uE => uE.top === EE && uE.bottom === mE && uE.belowToasts === XE ? uE : {
            top: EE,
            bottom: mE,
            belowToasts: XE
          }))
        }

        function LE(EE) {
          var XE, uE;
          const OE = null !== (XE = null === mE || void 0 === mE || null === (uE = mE.offsetParent) || void 0 === uE ? void 0 : uE.getBoundingClientRect().top) && void 0 !== XE ? XE : 0;
          return Math.ceil(EE + DE / 2) - Math.round(OE)
        }

        function ME() {
          var mE;
          const pE = EE.getBoundingClientRect(),
            lE = Math.ceil(pE.bottom),
            qE = function() {
              var EE, mE;
              const XE = oE.map((EE => document.querySelector(EE))).filter((EE => null !== EE));
              IE = OE ? document.querySelector(TE) : null;
              const pE = null === (EE = IE) || void 0 === EE ? void 0 : EE.closest(JE),
                lE = null === (mE = IE) || void 0 === mE ? void 0 : mE.closest(`.${eE}`);
              return UE = HE(uE, UE, IE && pE && lE ? [...XE, IE, pE, lE] : XE), XE
            }(),
            CE = function(EE) {
              if (!IE) return null;
              const mE = IE.getBoundingClientRect();
              return mE.height <= 0 ? null : hE(IE, EE) ? LE(mE.bottom) : null
            }(pE),
            ME = qE.filter((EE => {
              const mE = EE.getBoundingClientRect();
              return mE.width > 0 && mE.height > 0 && pE.left < mE.right + DE && pE.right > mE.left - DE
            }));
          if (0 === ME.length && !XE) return void cE(null, lE, CE);
          const AE = qE.find((EE => EE.matches(PE)));
          cE(LE(Math.max(null !== (mE = null === AE || void 0 === AE ? void 0 : AE.getBoundingClientRect().bottom) && void 0 !== mE ? mE : 0, ...ME.map((EE => EE.getBoundingClientRect().bottom)))), lE, CE)
        }
        CE.current = ME;
        const AE = setInterval(ME, bE);
        ME(), window.addEventListener("resize", ME);
        const yE = (0, lE.q)(pE.d, ME);
        return () => {
          CE.current = null, uE.disconnect(), clearInterval(AE), window.removeEventListener("resize", ME), yE()
        }
      }), [EE, mE, XE, OE]), (0, uE.useLayoutEffect)((() => {
        var EE;
        null === (EE = CE.current) || void 0 === EE || EE.call(CE)
      }), [UE.top, UE.belowToasts]), UE
    }
  },
  64394: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE,
      e: () => UE,
      f: () => OE
    });
    const uE = 1 / .6;

    function OE(EE, mE, XE) {
      return {
        at: EE,
        colours: [mE, XE],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const pE = {
      kind: "smokePuff"
    };

    function lE(EE) {
      const [
        [mE, XE, uE],
        [OE, pE, lE]
      ] = EE.colours, [UE, DE] = "number" === typeof EE.alpha ? [EE.alpha, EE.alpha] : EE.alpha, qE = {
        minColor: [mE, XE, uE, UE],
        maxColor: [OE, pE, lE, DE]
      }, CE = [{
        timeFraction: 0,
        ...qE
      }];
      return EE.hold && CE.push({
        timeFraction: EE.hold,
        ...qE
      }), CE.push({
        timeFraction: 1,
        minColor: [mE, XE, uE, 0],
        maxColor: [OE, pE, lE, 0]
      }), CE
    }
    class UE {
      constructor(EE, mE, XE) {
        this.style = EE, this.capacity = mE, this.half = XE, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(EE, mE, XE) {
        var uE;
        let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (XE === this.lastFrame) return !1;
        if (this.lastFrame = XE, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const pE = null !== (uE = this.particles) && void 0 !== uE ? uE : this.make(EE, mE, XE);
        return pE && (pE.moveTo(mE, this.half), pE.emit(OE)), !0
      }
      make(EE, mE, XE) {
        if (XE - this.failedFrame < this.retryFrames && XE >= this.failedFrame) return null;
        const OE = EE.createParticles(function(EE, mE) {
          var XE, OE;
          return {
            texture: null !== (XE = EE.texture) && void 0 !== XE ? XE : EE.soft ? pE : "square_particle",
            capacity: mE,
            minLifeTime: EE.life[0] / uE,
            maxLifeTime: EE.life[1] / uE,
            minEmitPower: EE.power[0] * uE,
            maxEmitPower: EE.power[1] * uE,
            minSize: EE.size[0],
            maxSize: EE.size[1],
            emitRate: 0,
            gravity: [0, EE.lift * uE * uE, 0],
            dir1: [-EE.spread, 1, -EE.spread],
            dir2: [EE.spread, 1, EE.spread],
            colorGradients: EE.ramp ? (OE = EE.ramp, OE.map((EE => {
              let {
                at: mE,
                colours: [
                  [XE, uE, OE],
                  [pE, lE, UE]
                ],
                alpha: DE
              } = EE;
              return {
                timeFraction: mE,
                minColor: [XE, uE, OE, DE],
                maxColor: [pE, lE, UE, DE]
              }
            }))) : lE(EE),
            blendMode: EE.blendMode,
            shrinkFrom: EE.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: mE,
          half: this.half
        });
        return OE.isLive() ? (this.retryFrames = 0, this.particles = OE, OE) : (OE.dispose(), this.failedFrame = XE, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var EE;
        null === (EE = this.particles) || void 0 === EE || EE.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  64945: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    var uE = XE(129);
    class OE {
      constructor(EE, mE) {
        this.api = EE, this.style = mE, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, uE.isMobile)() ? mE.touch : mE.desktop;
        const {
          half: XE,
          low: OE,
          high: pE
        } = mE.box;
        this.boxHalfExtents = [XE, (pE - OE) / 2, XE]
      }
      onAfterRender(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const XE = performance.now(),
          uE = 0 === this.lastMs ? 0 : Math.min(XE - this.lastMs, 250) / 1e3;
        this.lastMs = XE;
        const {
          half: OE,
          low: pE,
          high: lE
        } = this.style.box, UE = Math.hypot(EE[0] - this.last[0], EE[1] - this.last[1], EE[2] - this.last[2]) > OE;
        if (this.last[0] = EE[0], this.last[1] = EE[1], this.last[2] = EE[2], UE && this.dispose(), (UE || XE >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = XE + 250, this.roofed = this.hasRoof(EE)), !this.api.particlesEnabled()) return void this.dispose();
        const DE = this.tier.perS * mE;
        if (this.roofed || DE <= 0) return void(this.budget = 0);
        const qE = this.at;
        let CE;
        qE[0] = EE[0], qE[1] = EE[1] + (pE + lE) / 2, qE[2] = EE[2], this.system ? (this.budget = Math.min(this.budget + DE * uE, DE / 4), CE = Math.floor(this.budget), this.budget -= CE) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: qE,
          half: this.boxHalfExtents
        }), CE = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), CE > 0 && (this.system.moveTo(qE, this.boxHalfExtents), this.system.emit(CE))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var EE;
        null === (EE = this.system) || void 0 === EE || EE.dispose(), this.system = null
      }
      hasRoof(EE) {
        let [mE, XE, uE] = EE;
        const OE = Math.floor(mE),
          pE = Math.floor(uE);
        let lE = 0;
        for (let UE = Math.floor(XE) + 1; UE <= Math.floor(XE) + this.style.box.high; UE++)
          if (lE = this.api.isSolidToPlayerBlockId(this.api.getBlockId(OE, UE, pE)) ? lE + 1 : 0, lE >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  64951: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => IE,
      h: () => DE
    });
    var uE = XE(3930),
      OE = XE(64394);

    function pE(EE, mE, XE, uE) {
      let [OE, pE, lE] = EE;
      return [{
        timeFraction: 0,
        minColor: [OE, pE, lE, 0]
      }, {
        timeFraction: XE,
        minColor: [OE, pE, lE, mE]
      }, {
        timeFraction: uE,
        minColor: [OE, pE, lE, mE]
      }, {
        timeFraction: 1,
        minColor: [OE, pE, lE, 0]
      }]
    }
    const lE = [8, 12],
      UE = .3,
      DE = {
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
          minLifeTime: lE[0] / OE.d,
          maxLifeTime: lE[1] / OE.d,
          minEmitPower: 1.1 * OE.d * .8,
          maxEmitPower: 1.1 * OE.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [UE, -1, UE],
          colorGradients: pE([245, 250, 255], .9, .12, .85),
          blendMode: uE.c.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      qE = [.9, 1.2],
      CE = [.04, .1],
      IE = {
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
          minLifeTime: qE[0] / OE.d,
          maxLifeTime: qE[1] / OE.d,
          minEmitPower: 14 * OE.d * .9,
          maxEmitPower: 14 * OE.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [CE[0], -1, CE[0]],
          dir2: [CE[1], -1, CE[1]],
          colorGradients: pE([190, 210, 235], .6, .08, .9),
          blendMode: uE.c.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);