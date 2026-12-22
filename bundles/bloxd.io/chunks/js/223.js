export const id = 223;
export const ids = [223];
export const modules = {
  42453: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => eF,
      f: () => vF,
      g: () => CF,
      j: () => MF,
      n: () => AF,
      q: () => QF,
      u: () => bF
    });
    var EF = yF(39270),
      VF = yF(4263),
      UF = yF(4271),
      ZF = yF(12743),
      pF = yF(1920),
      uF = yF(6615),
      HF = yF(70),
      NF = yF(87),
      rF = yF(1343);

    function AF() {
      var FF;
      return (0, pF.g)(VF.c, (0, VF.z)()), (0, rF.jsx)(rF.Fragment, {
        children: null === (FF = (0, VF.z)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function CF(FF) {
      var LF;
      let {
        show: yF
      } = FF;
      (0, pF.g)(VF.c, (0, VF.z)());
      const uF = null === (LF = (0, VF.z)()) || void 0 === LF ? void 0 : LF.menu;
      return (0, HF.useEffect)((() => {
        var FF;
        yF || (null === uF || void 0 === uF || null === (FF = uF.onClose) || void 0 === FF || FF.call(uF), (0, UF.k)())
      }), [yF, uF]), (0, HF.useEffect)((() => yF ? (0, ZF.e)(UF.r, UF.f) : void 0), [yF]), (0, rF.jsx)(EF.b, {
        showing: yF,
        globallyUniqueKey: "clientGameMenu",
        children: null === uF || void 0 === uF ? void 0 : uF.content
      })
    }
    const JF = new Map;

    function GF(FF) {
      let LF = JF.get(FF);
      return LF || (LF = new uF.c, JF.set(FF, LF)), LF
    }

    function eF(FF) {
      let {
        placement: LF = "bottom"
      } = FF;
      const yF = (0, HF.useRef)(null);
      return (0, HF.useLayoutEffect)((() => GF(LF).claim(yF.current)), [LF]), (0, rF.jsx)("div", {
        ref: yF,
        id: `clientGameHud-${LF}`,
        style: {
          display: "contents"
        }
      })
    }

    function bF(FF) {
      return (0, uF.e)(GF(FF))
    }

    function vF(FF) {
      let {
        children: LF,
        placement: yF = "bottom"
      } = FF;
      const EF = bF(yF);
      return EF ? (0, NF.createPortal)(LF, EF) : null
    }
    const QF = new uF.c;

    function MF() {
      const FF = (0, uF.e)(QF);
      return (0, rF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, rF.jsx)(eF, {
          placement: "topCentre"
        })
      })
    }
  },
  39270: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(6991),
      VF = yF(6981);

    function UF(FF) {
      let {
        children: LF,
        showing: yF,
        globallyUniqueKey: UF,
        alwaysMountChildren: ZF = !1,
        doGameplayStartStopOnShow: pF = !0,
        keepsMovement: uF = !1
      } = FF;
      return (0, VF.c)(!0, yF, UF, uF), (0, EF.e)(pF, yF), yF || ZF ? LF : null
    }
  },
  13025: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => AF,
      C: () => GF,
      G: () => RF,
      J: () => qF,
      K: () => gF,
      L: () => eF,
      O: () => kF,
      S: () => JF,
      d: () => aF,
      g: () => wF,
      h: () => CF,
      j: () => QF,
      k: () => MF,
      o: () => NF,
      s: () => uF,
      u: () => HF,
      w: () => rF
    });
    var EF = yF(70),
      VF = yF(4973),
      UF = yF(4380),
      ZF = yF(22),
      pF = yF(6592);
    const uF = 8,
      HF = "InGameHeaderContainer",
      NF = "TopLeftStack",
      rF = `.${HF}, .${NF}`,
      AF = "TopRightElements",
      CF = "--InGameHeaderRowsHeight";

    function JF(FF, LF, yF) {
      const EF = new ResizeObserver((() => {
        const EF = `${FF.offsetHeight}px`;
        LF.style.getPropertyValue(yF) !== EF && LF.style.setProperty(yF, EF)
      }));
      return EF.observe(FF), () => {
        EF.disconnect(), LF.style.removeProperty(yF)
      }
    }
    const GF = "TopRightAlerts";

    function eF(FF) {
      const [LF] = (0, VF.b)(), [yF, UF] = (0, EF.useState)(!1);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const LF = document.querySelector(rF),
          yF = document.querySelector(`.${AF}`),
          EF = () => {
            const EF = FF.getBoundingClientRect(),
              VF = LF ? LF.getBoundingClientRect().right : 0,
              ZF = yF ? yF.getBoundingClientRect().left : window.innerWidth,
              pF = EF.left < VF + uF,
              HF = EF.right > ZF - uF;
            UF(pF || HF)
          };
        EF();
        const VF = new ResizeObserver(EF);
        return VF.observe(FF), LF && VF.observe(LF), yF && VF.observe(yF), () => {
          VF.disconnect()
        }
      }), [FF, LF]), yF
    }
    const bF = `.InGameUi .${HF}, .InGameUi .${NF}`,
      vF = [bF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      QF = `.InGameUi .${AF}`,
      MF = `${QF} .${pF.b}`,
      wF = "cornerPushed",
      aF = 1e3;

    function RF(FF, LF, yF) {
      for (const EF of yF) LF.includes(EF) || FF.observe(EF);
      for (const EF of LF) yF.includes(EF) || FF.unobserve(EF);
      return yF
    }

    function qF(FF, LF) {
      return fF(FF).some((FF => tF(FF, LF)))
    }

    function gF(FF, LF) {
      return fF(FF).some((FF => {
        var yF;
        return FF.getBoundingClientRect().bottom > LF.top && 0 !== (null === (yF = FF.closest(`.${pF.g}-exit`)) || void 0 === yF ? void 0 : yF.getBoundingClientRect().height) && tF(FF, LF)
      }))
    }

    function fF(FF) {
      return Array.from(FF.querySelectorAll(`:scope > .${pF.g} .NotificationToast`))
    }

    function tF(FF, LF) {
      const yF = FF.getBoundingClientRect(),
        EF = new DOMMatrixReadOnly(getComputedStyle(FF).transform).m41;
      return yF.width > 0 && LF.left < yF.right - EF + uF && LF.right > yF.left - EF - uF
    }
    const XF = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function kF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        VF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pF, HF] = (0, EF.useState)(XF), NF = (0, EF.useRef)(null);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const EF = new ResizeObserver((() => {
          JF()
        }));
        EF.observe(FF), LF && LF !== FF && EF.observe(LF);
        let pF = [],
          rF = null;

        function AF(FF, LF, yF) {
          HF((EF => EF.top === FF && EF.bottom === LF && EF.belowToasts === yF ? EF : {
            top: FF,
            bottom: LF,
            belowToasts: yF
          }))
        }

        function CF(FF) {
          var yF, EF;
          const VF = null !== (yF = null === LF || void 0 === LF || null === (EF = LF.offsetParent) || void 0 === EF ? void 0 : EF.getBoundingClientRect().top) && void 0 !== yF ? yF : 0;
          return Math.ceil(FF + uF / 2) - Math.round(VF)
        }

        function JF() {
          var LF;
          const UF = FF.getBoundingClientRect(),
            ZF = Math.ceil(UF.bottom),
            HF = function() {
              var FF, LF;
              const yF = vF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              rF = VF ? document.querySelector(MF) : null;
              const UF = null === (FF = rF) || void 0 === FF ? void 0 : FF.closest(QF),
                ZF = null === (LF = rF) || void 0 === LF ? void 0 : LF.closest(`.${GF}`);
              return pF = RF(EF, pF, rF && UF && ZF ? [...yF, rF, UF, ZF] : yF), yF
            }(),
            NF = function(FF) {
              if (!rF) return null;
              const LF = rF.getBoundingClientRect();
              return LF.height <= 0 ? null : qF(rF, FF) ? CF(LF.bottom) : null
            }(UF),
            JF = HF.filter((FF => {
              const LF = FF.getBoundingClientRect();
              return LF.width > 0 && LF.height > 0 && UF.left < LF.right + uF && UF.right > LF.left - uF
            }));
          if (0 === JF.length && !yF) return void AF(null, ZF, NF);
          const eF = HF.find((FF => FF.matches(bF)));
          AF(CF(Math.max(null !== (LF = null === eF || void 0 === eF ? void 0 : eF.getBoundingClientRect().bottom) && void 0 !== LF ? LF : 0, ...JF.map((FF => FF.getBoundingClientRect().bottom)))), ZF, NF)
        }
        NF.current = JF;
        const eF = setInterval(JF, aF);
        JF(), window.addEventListener("resize", JF);
        const wF = (0, ZF.l)(UF.f, JF);
        return () => {
          NF.current = null, EF.disconnect(), clearInterval(eF), window.removeEventListener("resize", JF), wF()
        }
      }), [FF, LF, yF, VF]), (0, EF.useLayoutEffect)((() => {
        var FF;
        null === (FF = NF.current) || void 0 === FF || FF.call(NF)
      }), [pF.top, pF.belowToasts]), pF
    }
  },
  42466: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      d: () => VF,
      e: () => UF
    });
    var EF = yF(70);

    function VF(FF) {
      return pF(FF, uF)
    }

    function UF(FF) {
      return pF(FF, HF)
    }

    function ZF(FF) {
      return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
    }

    function pF(FF, LF) {
      const [, yF] = (0, EF.useState)(null);
      return (0, EF.useEffect)((() => {
        if (0 === FF) return;
        const EF = window.setInterval((() => {
          const EF = LF(FF);
          yF((LF => (null === LF || void 0 === LF ? void 0 : LF.endsAt) === FF && LF.value === EF ? LF : {
            endsAt: FF,
            value: EF
          }))
        }), 250);
        return () => {
          window.clearInterval(EF)
        }
      }), [FF, LF]), LF(FF)
    }

    function uF(FF) {
      return (FF - performance.now()) / 1e3
    }

    function HF(FF) {
      return Math.max(0, Math.ceil(uF(FF)))
    }
  },
  12743: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      e: () => VF
    });
    let EF = null;
    const VF = function(FF) {
        const LF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EF = LF, () => {
          EF === LF && (EF = null)
        }
      },
      UF = () => {
        var FF;
        return null !== (FF = EF) && void 0 !== FF && FF.canCycle() ? EF.cycle : null
      }
  },
  65258: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      f: () => pF,
      i: () => VF
    });
    const EF = 1 / .6;

    function VF(FF, LF, yF) {
      return {
        at: FF,
        colours: [LF, yF],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const UF = {
      kind: "smokePuff"
    };

    function ZF(FF) {
      const [
        [LF, yF, EF],
        [VF, UF, ZF]
      ] = FF.colours, [pF, uF] = "number" === typeof FF.alpha ? [FF.alpha, FF.alpha] : FF.alpha, HF = {
        minColor: [LF, yF, EF, pF],
        maxColor: [VF, UF, ZF, uF]
      }, NF = [{
        timeFraction: 0,
        ...HF
      }];
      return FF.hold && NF.push({
        timeFraction: FF.hold,
        ...HF
      }), NF.push({
        timeFraction: 1,
        minColor: [LF, yF, EF, 0],
        maxColor: [VF, UF, ZF, 0]
      }), NF
    }
    class pF {
      constructor(FF, LF, yF) {
        this.style = FF, this.capacity = LF, this.half = yF, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(FF, LF, yF) {
        var EF;
        let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (yF === this.lastFrame) return !1;
        if (this.lastFrame = yF, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const UF = null !== (EF = this.particles) && void 0 !== EF ? EF : this.make(FF, LF, yF);
        return UF && (UF.moveTo(LF, this.half), UF.emit(VF)), !0
      }
      make(FF, LF, yF) {
        if (yF - this.failedFrame < this.retryFrames && yF >= this.failedFrame) return null;
        const VF = FF.createParticles(function(FF, LF) {
          var yF, VF;
          return {
            texture: null !== (yF = FF.texture) && void 0 !== yF ? yF : FF.soft ? UF : "square_particle",
            capacity: LF,
            minLifeTime: FF.life[0] / EF,
            maxLifeTime: FF.life[1] / EF,
            minEmitPower: FF.power[0] * EF,
            maxEmitPower: FF.power[1] * EF,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            emitRate: 0,
            gravity: [0, FF.lift * EF * EF, 0],
            dir1: [-FF.spread, 1, -FF.spread],
            dir2: [FF.spread, 1, FF.spread],
            colorGradients: FF.ramp ? (VF = FF.ramp, VF.map((FF => {
              let {
                at: LF,
                colours: [
                  [yF, EF, VF],
                  [UF, ZF, pF]
                ],
                alpha: uF
              } = FF;
              return {
                timeFraction: LF,
                minColor: [yF, EF, VF, uF],
                maxColor: [UF, ZF, pF, uF]
              }
            }))) : ZF(FF),
            blendMode: FF.blendMode,
            shrinkFrom: FF.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: LF,
          half: this.half
        });
        return VF.isLive() ? (this.retryFrames = 0, this.particles = VF, VF) : (VF.dispose(), this.failedFrame = yF, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65801: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    var EF = yF(104);
    class VF {
      constructor(FF, LF) {
        this.api = FF, this.style = LF, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, EF.isMobile)() ? LF.touch : LF.desktop;
        const {
          half: yF,
          low: VF,
          high: UF
        } = LF.box;
        this.boxHalfExtents = [yF, (UF - VF) / 2, yF]
      }
      onAfterRender(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const yF = performance.now(),
          EF = 0 === this.lastMs ? 0 : Math.min(yF - this.lastMs, 250) / 1e3;
        this.lastMs = yF;
        const {
          half: VF,
          low: UF,
          high: ZF
        } = this.style.box, pF = Math.hypot(FF[0] - this.last[0], FF[1] - this.last[1], FF[2] - this.last[2]) > VF;
        if (this.last[0] = FF[0], this.last[1] = FF[1], this.last[2] = FF[2], pF && this.dispose(), (pF || yF >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = yF + 250, this.roofed = this.hasRoof(FF)), !this.api.particlesEnabled()) return void this.dispose();
        const uF = this.tier.perS * LF;
        if (this.roofed || uF <= 0) return void(this.budget = 0);
        const HF = this.at;
        let NF;
        HF[0] = FF[0], HF[1] = FF[1] + (UF + ZF) / 2, HF[2] = FF[2], this.system ? (this.budget = Math.min(this.budget + uF * EF, uF / 4), NF = Math.floor(this.budget), this.budget -= NF) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: HF,
          half: this.boxHalfExtents
        }), NF = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), NF > 0 && (this.system.moveTo(HF, this.boxHalfExtents), this.system.emit(NF))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var FF;
        null === (FF = this.system) || void 0 === FF || FF.dispose(), this.system = null
      }
      hasRoof(FF) {
        let [LF, yF, EF] = FF;
        const VF = Math.floor(LF),
          UF = Math.floor(EF);
        let ZF = 0;
        for (let pF = Math.floor(yF) + 1; pF <= Math.floor(yF) + this.style.box.high; pF++)
          if (ZF = this.api.isSolidToPlayerBlockId(this.api.getBlockId(VF, pF, UF)) ? ZF + 1 : 0, ZF >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65808: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => rF,
      i: () => uF
    });
    var EF = yF(3889),
      VF = yF(65258);

    function UF(FF, LF, yF, EF) {
      let [VF, UF, ZF] = FF;
      return [{
        timeFraction: 0,
        minColor: [VF, UF, ZF, 0]
      }, {
        timeFraction: yF,
        minColor: [VF, UF, ZF, LF]
      }, {
        timeFraction: EF,
        minColor: [VF, UF, ZF, LF]
      }, {
        timeFraction: 1,
        minColor: [VF, UF, ZF, 0]
      }]
    }
    const ZF = [8, 12],
      pF = .3,
      uF = {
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
          minLifeTime: ZF[0] / VF.d,
          maxLifeTime: ZF[1] / VF.d,
          minEmitPower: 1.1 * VF.d * .8,
          maxEmitPower: 1.1 * VF.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [pF, -1, pF],
          colorGradients: UF([245, 250, 255], .9, .12, .85),
          blendMode: EF.c.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      HF = [.9, 1.2],
      NF = [.04, .1],
      rF = {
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
          minLifeTime: HF[0] / VF.d,
          maxLifeTime: HF[1] / VF.d,
          minEmitPower: 14 * VF.d * .9,
          maxEmitPower: 14 * VF.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [NF[0], -1, NF[0]],
          dir2: [NF[1], -1, NF[1]],
          colorGradients: UF([190, 210, 235], .6, .08, .9),
          blendMode: EF.c.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);