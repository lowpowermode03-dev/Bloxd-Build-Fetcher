export const id = 20;
export const ids = [20];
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
  42498: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    const EF = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function VF(FF, LF, yF) {
      const VF = Math.abs(FF - LF),
        UF = Date.now() - yF;
      for (const ZF of EF)
        if (FF < ZF.maxDist) return VF >= ZF.hardUpdateDist || UF > ZF.timeBetweenSoftChecks && VF >= ZF.softUpdateDist;
      return !1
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
  65696: (FF, LF, yF) => {
    function EF(FF, LF, yF) {
      var EF;
      const {
        width: VF,
        height: UF
      } = yF, ZF = null !== (EF = FF.text) && void 0 !== EF ? EF : FF, pF = (ZF.x / 100 - .5) * VF, uF = (ZF.y / 100 - .5) * UF, HF = VF / 2 - LF.x;
      if (null !== FF.text && Math.abs(pF) <= HF && uF >= LF.top - UF / 2 && uF <= UF / 2 - LF.bottom) return {
        x: ZF.x,
        y: ZF.y
      };
      const NF = Math.min(0 === pF ? 1 / 0 : HF / Math.abs(pF), uF > 0 ? (UF / 2 - LF.bottom) / uF : uF < 0 ? (LF.top - UF / 2) / uF : 1 / 0);
      return !Number.isFinite(NF) || NF < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + pF * NF / VF * 100,
        y: 50 + uF * NF / UF * 100
      }
    }
    yF.d(LF, {
      d: () => EF
    })
  },
  65373: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    const EF = 1e3;

    function VF(FF, LF) {
      const yF = performance.now() + FF;
      return 0 !== LF && Math.abs(yF - LF) < EF ? LF : yF
    }
  },
  65687: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF
    });
    var EF = yF(42498),
      VF = yF(1469),
      UF = yF(1516),
      ZF = yF(65466),
      pF = yF(65696);
    class uF {
      constructor(FF, LF) {
        var yF;
        this.classes = FF, this.distanceKey = LF, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.yJ = !1, this.YG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.YG), null === (yF = window.visualViewport) || void 0 === yF || yF.addEventListener("resize", this.YG)
      }
      bindMarker(FF) {
        const LF = this.refs.get(FF);
        if (LF) return LF;
        const yF = LF => {
          var EF;
          null === (EF = this.markers.get(FF)) || void 0 === EF || EF.stopObserving(), this.markers.delete(FF), LF && !this.yJ ? (this.markers.set(FF, this.mount(LF)), this.refs.set(FF, yF)) : this.refs.delete(FF)
        };
        return this.refs.set(FF, yF), yF
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(FF) {
        this.render = FF
      }
      update(FF, LF, yF, EF, VF) {
        const UF = this.markers.get(FF);
        UF && (UF.target ??= [0, 0, 0], UF.target[0] = LF, UF.target[1] = yF, UF.target[2] = EF, this.place(UF), this.qE(UF, VF && Math.hypot(LF - VF[0], yF - VF[1], EF - VF[2])))
      }
      toggleClass(FF, LF, yF) {
        var EF;
        null === (EF = this.markers.get(FF)) || void 0 === EF || EF.root.classList.toggle(LF, yF)
      }
      dispose() {
        var FF;
        this.yJ = !0, window.removeEventListener("resize", this.YG), null === (FF = window.visualViewport) || void 0 === FF || FF.removeEventListener("resize", this.YG);
        for (const LF of this.markers.values()) LF.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(FF) {
        const {
          render: LF,
          viewport: yF
        } = this;
        if (!LF || !FF.target) return;
        const EF = (50 - LF.screenBandPct.y) / 100 * yF.height,
          VF = {
            x: FF.halfSize.width + 8,
            top: FF.halfSize.height + 8,
            bottom: FF.halfSize.height + FF.labelsBelow + EF
          },
          UF = LF.projectWorldPosToViewport(FF.target),
          uF = null !== UF && void 0 !== UF ? UF : LF.projectWorldPosToScreenPos(FF.target),
          HF = (0, pF.d)({
            x: uF.x,
            y: uF.y,
            text: UF
          }, VF, yF);
        (0, ZF.b)(FF.root, Math.round(100 * HF.x) / 100, Math.round(100 * HF.y) / 100)
      }
      qE(FF, LF) {
        if (null === LF) return void(null !== FF.metres && (FF.metres = null, FF.distance.textContent = ""));
        const yF = Date.now();
        (null === FF.metres || (0, EF.c)(LF, FF.metres, FF.metresShownAt)) && (FF.metres = Math.round(LF), FF.metresShownAt = yF, FF.distance.textContent = (0, VF.A)(UF.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(FF.metres)
        }))
      }
      mount(FF) {
        const LF = {
            root: FF,
            distance: FF.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          yF = FF.querySelector(`.${this.classes.labels}`),
          EF = new ResizeObserver((() => {
            LF.halfSize = {
              width: Math.max(FF.offsetWidth, yF.offsetWidth) / 2,
              height: FF.offsetHeight / 2
            }, LF.labelsBelow = yF.offsetTop + yF.offsetHeight - FF.offsetHeight, this.place(LF)
          }));
        return EF.observe(FF, {
          box: "border-box"
        }), EF.observe(yF, {
          box: "border-box"
        }), LF.stopObserving = () => {
          EF.disconnect()
        }, LF
      }
    }
  },
  65677: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => HL
    });
    const EF = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var VF = yF(70),
      UF = yF(4263),
      ZF = yF(65679),
      pF = yF(9686),
      uF = yF(42474),
      HF = yF(2378),
      NF = yF(22);
    const rF = {
      M1911: "pistol",
      Deagle: "pistol",
      "Block-19": "pistol",
      "AK-47": "rifle",
      M16: "rifle",
      "TAR-21": "rifle",
      SKAR: "rifle",
      FMR: "rifle",
      MP40: "smg",
      "Mini Izu": "smg",
      "Double Barrel": "shotgun",
      "Striker-12": "shotgun",
      DMR: "marksman",
      VSR: "marksman",
      GPMG: "machineGun",
      Minigun: "machineGun",
      RPG: "launcher",
      "Moonstone Dagger": "melee",
      "Moonstone Boomerang": "melee",
      "Frag Grenade": "throwable",
      "Smoke Grenade": "throwable",
      "Mining Grenade": "throwable",
      "Splash Instant Healing Potion": "throwable",
      Snowdash: "throwable"
    };
    const AF = 32;

    function CF(FF, LF, yF, EF) {
      return {
        tag: "line",
        attrs: {
          x1: FF,
          y1: LF,
          x2: yF,
          y2: EF,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function JF(FF) {
      return {
        tag: "circle",
        attrs: {
          cx: AF,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF,
          r: FF,
          class: "Fill"
        }
      }
    }

    function GF(FF, LF) {
      return {
        tag: "path",
        attrs: {
          d: FF,
          "stroke-width": LF
        }
      }
    }

    function eF(FF, LF, yF) {
      return {
        tag: "circle",
        attrs: {
          cx: AF,
          cy: AF,
          r: FF,
          "stroke-width": LF,
          class: yF
        }
      }
    }

    function bF(FF, LF, yF) {
      return {
        tag: "text",
        attrs: {
          x: FF,
          y: LF,
          class: "Fill Label"
        },
        text: yF
      }
    }
    const vF = {
      pistol: FF => [CF(AF, AF - FF - 5, AF, AF - FF), CF(AF - FF - 5, AF, AF - FF, AF), CF(AF + FF, AF, AF + FF + 5, AF), JF(1.4)],
      rifle: FF => [CF(AF, AF - FF - 8, AF, AF - FF), CF(AF, AF + FF, AF, AF + FF + 8), CF(AF - FF - 8, AF, AF - FF, AF), CF(AF + FF, AF, AF + FF + 8, AF), JF(1)],
      smg: FF => {
        const LF = Math.PI / 2,
          yF = [];
        for (let ZF = 0; ZF < 4; ZF++) yF.push((VF = ZF * LF + .35, UF = (ZF + 1) * LF - .35, GF(`M${AF+(EF=6+FF)*Math.cos(VF)} ${AF+EF*Math.sin(VF)} A${EF} ${EF} 0 0 1 ${AF+EF*Math.cos(UF)} ${AF+EF*Math.sin(UF)}`, 2)));
        var EF, VF, UF;
        return [...yF, JF(1.4)]
      },
      shotgun: FF => [eF(FF, 3, "Ring Outline"), eF(FF, 1.5, "Ring")],
      marksman: FF => [GF(`M${26-FF/2} ${39+FF/2} L32 33 L${38+FF/2} ${39+FF/2}`, 2), CF(14 - FF, AF, 24 - FF, AF, 1.5), CF(40 + FF, AF, 50 + FF, AF, 1.5), CF(14 - FF, 30, 14 - FF, 34, 1.5), CF(50 + FF, 30, 50 + FF, 34, 1.5)],
      machineGun: FF => {
        const LF = 10 + FF,
          yF = [];
        for (const [EF, VF] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) yF.push(GF(`M${AF+EF*LF} ${AF+VF*(LF-5)} L${AF+EF*LF} ${AF+VF*LF} L${AF+EF*(LF-5)} ${AF+VF*LF}`, 2));
        return [...yF, CF(AF, 28, AF, 36, 1.5), CF(28, AF, 36, AF, 1.5)]
      },
      launcher: () => [CF(14, 30, 50, 30, 1.5), CF(AF, 24, AF, 52, 1.5), CF(28, 38, 36, 38, 1.5), CF(29, 44, 35, 44, 1.5), CF(30, 50, 34, 50, 1.5), bF(38, 40, "100"), bF(37, 46, "200"), JF(1.4, 30)],
      melee: () => [GF("M32 26 L38 32 L32 38 L26 32 Z", 1.5), JF(1.2)],
      throwable: () => [JF(1.6)]
    };

    function QF(FF) {
      let {
        tag: LF,
        attrs: yF,
        text: EF
      } = FF, VF = `<${LF}`;
      for (const [UF, ZF] of Object.entries(yF)) VF += ` ${UF}="${ZF}"`;
      return void 0 === EF ? `${VF}/>` : `${VF}>${EF}</${LF}>`
    }
    class MF {
      constructor(FF, LF) {
        this.api = FF, this.localPlayerId = LF, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = FF => {
          this.element = FF, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, FF && !this.enabled && (FF.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, HF.getRemInPx)()))
        }, this.tokens = [NF.j.subscribe("aimingOverlay", (FF => {
          this.sniperOverlay = "sniper" === FF
        })), NF.j.subscribe("mouseState", (FF => {
          let {
            isDown: LF
          } = FF;
          this.mouseDown = LF
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      Xk(FF) {
        FF !== this.enabled && (this.enabled = FF, this.drawnVisible = null, FF || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(FF, LF) {
        var yF, EF;
        if (!this.enabled) return;
        const {
          api: VF
        } = this, UF = VF.isAlive(this.localPlayerId) && null !== (yF = null === (EF = VF.LO(this.localPlayerId)) || void 0 === EF ? void 0 : EF.name) && void 0 !== yF ? yF : null, ZF = (pF = UF) && rF[pF] || null;
        var pF;
        if (this.setOwnsCrosshair(null !== ZF), !this.element) return;
        const uF = VF.getHeldGunInaccuracy(),
          HF = null !== uF,
          NF = null !== ZF && !this.sniperOverlay && VF.isCrosshairShown();
        if (NF !== this.drawnVisible && (this.drawnVisible = NF, this.element.style.display = NF ? "block" : "none"), !NF) return;
        const AF = HF ? function(FF) {
            return "launcher" === FF || "melee" === FF || "throwable" === FF ? "none" : "shotgun" === FF ? "cone" : "offset"
          }(ZF) : "none",
          CF = null !== uF && void 0 !== uF ? uF : 0;
        "cone" === AF ? this.drawCone(ZF, this.coneRadiusVh(CF, LF) * this.gapPerVh, FF) : (this.coneDrawn = !1, this.draw(ZF, "none" === AF ? 2 : this.offsetGap(CF)));
        const JF = !HF && this.mouseDown;
        JF !== this.drawnPressed && (this.drawnPressed = JF, this.element.classList.toggle("Pressed", JF))
      }
      dispose() {
        for (const FF of this.tokens) NF.j.unsubscribe(FF);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(FF, LF) {
        var yF, EF;
        FF !== this.drawnFamily ? (this.drawnFamily = FF, this.drawnGap = LF, this.element.innerHTML = function(FF, LF) {
          return `<svg viewBox="0 0 64 64">${vF[FF](LF).map(QF).join("")}</svg>`
        }(FF, LF), this.shapes = Array.from(null !== (yF = null === (EF = this.element.firstElementChild) || void 0 === EF ? void 0 : EF.children) && void 0 !== yF ? yF : [])) : LF !== this.drawnGap && (this.drawnGap = LF, function(FF, LF, yF) {
          const EF = vF[LF](yF);
          for (let VF = 0; VF < EF.length; VF++)
            for (const [LF, yF] of Object.entries(EF[VF].attrs)) {
              const EF = String(yF);
              FF[VF].getAttribute(LF) !== EF && FF[VF].setAttribute(LF, EF)
            }
        }(this.shapes, FF, LF))
      }
      drawCone(FF, LF, yF) {
        FF === this.drawnFamily && this.coneDrawn ? this.shownRadius += (LF - this.shownRadius) * (1 - Math.exp(-yF / 80)) : this.shownRadius = LF, this.coneDrawn = !0, this.draw(FF, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(FF, LF) {
        if (!(LF > 0)) return 1;
        const yF = FF * pF.c / 2;
        return Math.max(50 * Math.tan(yF) / LF, 1)
      }
      offsetGap(FF) {
        const LF = 2 + ((0, uF.e)(FF) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * LF) / 2)
      }
      setOwnsCrosshair(FF) {
        FF !== this.ownsCrosshair && (this.ownsCrosshair = FF, document.body.classList.toggle("FrontlineCustomCrosshair", FF))
      }
    }
    var wF = yF(1302),
      aF = yF.n(wF),
      RF = yF(42453),
      qF = yF(13025),
      gF = yF(1469),
      fF = yF(1920),
      tF = yF(42466),
      XF = yF(65683),
      kF = yF(65373);
    const PF = "frontlineHudChanged",
      nF = "frontlineScoreboardChanged";
    class IF {
      constructor() {
        this.wire = ["none"], this.scoreboard = {
          wire: ["none"],
          endsAt: 0
        }
      }
      getWire() {
        return this.wire
      }
      getScoreboard() {
        return this.scoreboard
      }
      Ir(FF) {
        this.wire = FF, NF.j.Hr(PF, FF, !0)
      }
      receiveScoreboard(FF) {
        const LF = "scoreboard" === FF[0] ? (0, kF.d)(FF[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: FF,
          endsAt: LF
        }, NF.j.Hr(nF, this.scoreboard, !0)
      }
    }
    var DF = yF(1343);
    const WF = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function KF(FF) {
      let {
        className: LF,
        point: yF
      } = FF;
      const [EF, VF, UF, ZF, pF, uF] = yF;
      return (0, DF.jsxs)("div", {
        className: aF()(LF, `Owner-${VF||"None"}`, `Leader-${ZF||"None"}`, {
          Contested: pF,
          Here: uF
        }),
        children: [(0, DF.jsx)("span", {
          className: "FrontlinePointLetter",
          children: EF
        }), (0, DF.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${UF}%`
          }
        })]
      })
    }
    const cF = (0, VF.memo)((function(FF) {
        let {
          points: LF,
          markers: yF
        } = FF;
        const {
          t: EF
        } = (0, gF.H)();
        return LF ? (0, DF.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: LF.map((FF => {
            const [LF, , , , , , , VF] = FF;
            return (0, DF.jsxs)("div", {
              ref: yF.points.bindMarker(LF),
              className: "FrontlinePointMarker",
              children: [(0, DF.jsx)(KF, {
                className: "FrontlinePointMarkerTile",
                point: FF
              }), (0, DF.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [VF && (0, DF.jsx)("span", {
                  className: aF()("FrontlinePointMarkerHomeTurf", `Team-${VF}`),
                  children: EF("frontlineHud:homeTurf", {
                    team: EF(WF[VF])
                  })
                }), (0, DF.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, LF)
          }))
        }) : null
      })),
      mF = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      hF = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function zF(FF) {
      let {
        hud: LF,
        crosshair: yF,
        damage: EF,
        markers: VF
      } = FF;
      const UF = (0, fF.g)(PF, LF.getWire()),
        ZF = (0, fF.g)(nF, LF.getScoreboard());
      return (0, DF.jsxs)(DF.Fragment, {
        children: [(0, DF.jsx)(XF.b, {
          controller: EF
        }), (0, DF.jsx)(cF, {
          points: "scoreboard" === ZF.wire[0] ? ZF.wire[6] : null,
          markers: VF
        }), (0, DF.jsx)(oF, {
          view: ZF
        }), (0, DF.jsx)("div", {
          className: "FrontlineReticle",
          ref: yF.bindElement
        }), (0, DF.jsx)(RF.f, {
          children: (0, DF.jsx)(BF, {
            wire: UF
          })
        })]
      })
    }
    const BF = (0, VF.memo)((function(FF) {
        let {
          wire: LF
        } = FF;
        const {
          t: yF
        } = (0, gF.H)();
        if ("capture" === LF[0]) {
          const [, FF, EF, VF, UF, ZF, pF] = LF, uF = Math.round(VF / 100 * 24);
          return (0, DF.jsxs)("div", {
            className: aF()("FrontlinePlate", `Status-${EF}`, `Leader-${UF||"None"}`),
            children: [(0, DF.jsx)(OF, {}), (0, DF.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, DF.jsx)("span", {
                className: "FrontlineObjective",
                children: FF
              }), (0, DF.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, DF.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: yF("frontlineHud:objective", {
                    point: FF,
                    friendly: ZF,
                    enemy: pF
                  })
                }), (0, DF.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: yF(mF[EF])
                })]
              }), (0, DF.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(VF).padStart(3, "0"), (0, DF.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, DF.jsx)(SF, {
              segments: 24,
              lit: uF
            })]
          })
        }
        if ("alert" === LF[0]) {
          const [, FF, EF, VF] = LF;
          return (0, DF.jsxs)("div", {
            className: aF()("FrontlinePlate", "FrontlineAlert", `Tone-${VF}`),
            children: [(0, DF.jsx)(OF, {}), (0, DF.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: yF(hF[FF])
            }), (0, DF.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: EF
            })]
          })
        }
        return null
      })),
      oF = (0, VF.memo)((function(FF) {
        let {
          view: LF
        } = FF;
        const {
          t: yF
        } = (0, gF.H)(), EF = (0, VF.useRef)(null), UF = function(FF, LF) {
          const [yF, EF] = (0, VF.useState)(!1);
          return (0, VF.useLayoutEffect)((() => {
            const LF = FF.current;
            if (!LF) return;
            const yF = document.querySelector(qF.w),
              VF = document.querySelector(`.${qF.A}`),
              UF = () => {
                var FF;
                const UF = LF.querySelector(".FrontlineTeamTrack"),
                  ZF = (0, HF.getRemInPx)(),
                  pF = LF.getBoundingClientRect().width - 2 * (null !== (FF = null === UF || void 0 === UF ? void 0 : UF.getBoundingClientRect().width) && void 0 !== FF ? FF : 0),
                  uF = window.innerWidth / 2,
                  NF = yF ? yF.getBoundingClientRect().right : 0,
                  rF = VF ? VF.getBoundingClientRect().left : window.innerWidth,
                  AF = Math.min(uF - NF, rF - uF) - qF.s - pF / 2,
                  CF = AF < 6 * ZF,
                  JF = CF ? (window.innerWidth - pF) / 2 - qF.s : AF;
                LF.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(JF,14*ZF)))}px`), EF(CF)
              };
            UF();
            const ZF = new ResizeObserver(UF);
            for (const FF of [LF, yF, VF]) FF && ZF.observe(FF);
            return window.addEventListener("resize", UF), () => {
              ZF.disconnect(), window.removeEventListener("resize", UF)
            }
          }), [FF, LF]), yF
        }(EF, "scoreboard" === LF.wire[0]);
        if ("scoreboard" !== LF.wire[0]) return null;
        const [, ZF, pF, uF, NF, , rF] = LF.wire, AF = "Red" === ZF ? "Blue" : "Red";
        return (0, DF.jsxs)("div", {
          className: aF()("FrontlineScoreboardContainer", {
            Below: UF
          }),
          children: [(0, DF.jsxs)("div", {
            ref: EF,
            className: "FrontlineScoreboard",
            children: [(0, DF.jsx)(OF, {}), (0, DF.jsx)(sF, {
              team: ZF,
              tickets: pF,
              goal: NF,
              side: "Friendly"
            }), (0, DF.jsx)("div", {
              className: "FrontlinePoints",
              children: rF.map((FF => (0, DF.jsx)(KF, {
                className: "FrontlinePoint",
                point: FF
              }, FF[0])))
            }), (0, DF.jsx)(sF, {
              team: AF,
              tickets: uF,
              goal: NF,
              side: "Enemy"
            })]
          }), (0, DF.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, DF.jsx)(lF, {
              endsAt: LF.endsAt
            }), (0, DF.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: yF("frontlineHud:ticketGoal", {
                goal: NF
              })
            })]
          })]
        })
      }));

    function sF(FF) {
      let {
        team: LF,
        tickets: yF,
        goal: EF,
        side: VF
      } = FF;
      const {
        t: UF
      } = (0, gF.H)(), ZF = String(yF).padStart(3, "0"), pF = ZF.search(/[1-9]/), uF = -1 === pF ? ZF : ZF.slice(0, pF), HF = Math.min(20, Math.floor(yF / EF * 20));
      return (0, DF.jsxs)("div", {
        className: aF()("FrontlineTeamScore", VF, `Team-${LF}`),
        children: [(0, DF.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, DF.jsx)("span", {
            className: "Lead",
            children: uF
          }), -1 !== pF && ZF.slice(pF)]
        }), (0, DF.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, DF.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: UF(WF[LF])
          }), (0, DF.jsx)(SF, {
            segments: 20,
            lit: HF
          })]
        })]
      })
    }

    function SF(FF) {
      let {
        segments: LF,
        lit: yF
      } = FF;
      return (0, DF.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: LF
        }, ((FF, LF) => (0, DF.jsx)("i", {
          className: aF()({
            Lit: LF < yF
          })
        }, LF)))
      })
    }

    function lF(FF) {
      let {
        endsAt: LF
      } = FF;
      const yF = (0, tF.e)(LF);
      return (0, DF.jsx)("div", {
        className: aF()("FrontlineClock", {
          Urgent: yF <= 60
        }),
        children: (0, tF.b)(yF)
      })
    }

    function OF() {
      return (0, DF.jsxs)(DF.Fragment, {
        children: [(0, DF.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, DF.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var jF = yF(65687);
    class YF {
      constructor(FF) {
        this.hud = FF, this.points = new jF.d({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(FF, LF) {
        this.points.setRender(FF);
        const yF = this.hud.getScoreboard().wire;
        if ("scoreboard" === yF[0] && this.points.hasMarkers())
          for (const [EF, , , , , , VF] of yF[6]) VF && this.points.update(EF, VF[0], VF[1] + 2.5, VF[2], LF)
      }
    }
    var xF = yF(9460),
      TF = yF(4504);
    const iF = "frontlineRoundEndChanged";
    class dF {
      constructor() {
        this.view = {
          wire: ["none"],
          key: 0,
          endsAt: 0
        }
      }
      getView() {
        return this.view
      }
      Ir(FF) {
        const LF = "roundEnd" === FF[0] ? performance.now() + FF[5] : 0;
        this.view = {
          wire: FF,
          key: this.view.key + 1,
          endsAt: LF
        }, NF.j.Hr(iF, this.view, !0)
      }
    }
    var FL = yF(3940);
    const LL = (0, VF.lazy)((() => (0, TF.b)(Promise.all([yF.e(321), yF.e(290)]).then((() => yF(68018))), (FF => FF.FrontlineMvpLineup)))),
      yL = [4800, 4e3, 3200],
      EL = [1, 0, 2],
      VL = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      UL = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function ZL(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, fF.g)(iF, LF.getView()),
        EF = (0, tF.d)(yF.endsAt);
      return "roundEnd" !== yF.wire[0] || 1e3 * EF < -2e3 ? null : (0, DF.jsx)(pL, {
        wire: yF.wire,
        secondsLeft: Math.max(0, Math.ceil(EF))
      }, yF.key)
    }
    const pL = (0, VF.memo)((function(FF) {
      let {
        wire: LF,
        secondsLeft: yF
      } = FF;
      const {
        t: UF
      } = (0, gF.H)();
      (0, VF.useEffect)((() => (0, FL.g)()), []);
      const [, ZF, pF, uF, HF, , NF, rF] = LF, AF = (0, VF.useMemo)((() => EL.filter((FF => FF < rF.length))), [rF]), CF = (0, VF.useMemo)((() => AF.map((FF => {
        const [, , , , , LF, yF] = rF[FF];
        return {
          cosmetics: EF.map(((FF, yF) => [FF, LF[yF]])),
          size: 0 === FF ? 1.15 : .85,
          heldGun: {
            name: yF,
            aimed: 0 === FF
          },
          showAfterMs: yL[FF]
        }
      }))), [rF, AF]);
      return (0, DF.jsxs)("div", {
        className: aF()("FrontlineRoundEnd", `Result-${ZF}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, DF.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, DF.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, DF.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, DF.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, DF.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (JF = UF(VL[ZF]), /\p{Script=Arabic}/u.test(JF) ? [JF] : (0, xF.b)(JF)).map(((FF, LF) => (0, DF.jsx)("span", {
              style: {
                "--letter": LF
              },
              children: FF
            }, LF)))]
          }), (0, DF.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [pF && "victory" === ZF && (0, DF.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: UF("frontlineRoundEnd:comeback")
            }), (0, DF.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, DF.jsx)("b", {
                className: "Friendly",
                children: uF
              }), " \u2013 ", (0, DF.jsx)("b", {
                className: "Enemy",
                children: HF
              })]
            })]
          })]
        }), AF.length > 0 && (0, DF.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": AF.length
          },
          children: [(0, DF.jsx)(VF.Suspense, {
            fallback: null,
            children: (0, DF.jsx)(LL, {
              className: "FrontlineRoundEndLineup",
              players: CF
            })
          }), AF.map((FF => (0, DF.jsx)(uL, {
            mvp: rF[FF],
            place: FF
          }, FF)))]
        }), (0, DF.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: UF("frontlineRoundEnd:nextFront", {
            map: NF,
            seconds: String(yF)
          })
        })]
      });
      var JF
    }));

    function uL(FF) {
      let {
        mvp: LF,
        place: yF
      } = FF;
      const {
        t: EF
      } = (0, gF.H)(), [VF, UF, ZF, pF, uF] = LF, [HF, NF] = EF(function(FF, LF) {
        return 1 === LF && "damage" !== FF ? `frontlineRoundEnd:${FF}One` : `frontlineRoundEnd:${FF}`
      }(ZF, pF), {
        name: "\0",
        count: pF.toLocaleString()
      }).split("\0");
      return (0, DF.jsxs)("div", {
        className: aF()("FrontlineMvpCard", `Place-${yF+1}`, `Team-${UF}`),
        style: {
          "--revealMs": `${yL[yF]}ms`
        },
        children: [(0, DF.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, DF.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, DF.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: EF(UL[yF])
        }), (0, DF.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [HF, (0, DF.jsx)("span", {
            className: "FrontlineMvpName",
            children: VF
          }), NF]
        }), (0, DF.jsx)("div", {
          className: "FrontlineMvpKit",
          children: uF
        })]
      })
    }
    const HL = function(FF, LF, yF, EF) {
      let {
        localPlayerId: pF
      } = EF;
      const uF = new IF,
        HF = new dF;
      let NF = null,
        rF = null,
        AF = null,
        CF = null,
        JF = null,
        GF = [!1, !1];
      const eF = () => {
        var FF, LF;
        const [yF, EF] = GF;
        null === (FF = rF) || void 0 === FF || FF.Xk(!yF), null === (LF = AF) || void 0 === LF || LF.Xk(!EF)
      };
      return {
        onCreate: FF => {
          NF = FF, rF = new MF(FF, pF), AF = new ZF.d(FF, pF), CF = new YF(uF), eF(), JF = (0, UF.N)((0, VF.createElement)(VF.Fragment, null, (0, VF.createElement)(zF, {
            hud: uF,
            crosshair: rF,
            damage: AF,
            markers: CF
          }), (0, VF.createElement)(ZL, {
            controller: HF
          })))
        },
        onClose: () => {
          var FF, LF, yF, EF;
          null === (FF = JF) || void 0 === FF || FF(), null === (LF = rF) || void 0 === LF || LF.dispose(), rF = null, null === (yF = AF) || void 0 === yF || yF.dispose(), AF = null, null === (EF = CF) || void 0 === EF || EF.points.dispose(), CF = null, NF = null
        },
        onAfterRender: (FF, LF) => {
          var yF, EF, VF, UF, ZF;
          null === (yF = rF) || void 0 === yF || yF.frame(FF, LF.tanHalfFovY), null === (EF = AF) || void 0 === EF || EF.frame(LF.cameraHeading), null === (VF = CF) || void 0 === VF || VF.frame(LF, null !== (UF = null === (ZF = NF) || void 0 === ZF ? void 0 : ZF.getPositionView(pF)) && void 0 !== UF ? UF : null)
        },
        onReceivedMessageFromServer: (FF, LF) => {
          "frontlineHud" === FF ? uF.Ir(LF) : "frontlineScoreboard" === FF ? uF.receiveScoreboard(LF) : "frontlineRoundEnd" === FF ? HF.Ir(LF) : "frontlinePrefs" === FF && (GF = LF, eF())
        }
      }
    }
  },
  65683: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(70),
      VF = yF(1343);
    const UF = (0, EF.memo)((function(FF) {
      let {
        controller: LF
      } = FF;
      return (0, VF.jsxs)("div", {
        className: "DamageFeedback",
        ref: LF.bindElement,
        children: [(0, VF.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, VF.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, VF.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65679: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => HF
    });
    var EF = yF(4238),
      VF = yF(22);
    const UF = "DamageFeedbackArcsShown",
      ZF = "DamageFeedbackLowShown",
      pF = .45,
      uF = .2;
    class HF {
      constructor(FF, LF) {
        let {
          arcs: yF = !0,
          edgeGlow: EF = !0,
          lowHealthShade: UF = !0,
          enabled: ZF = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = FF, this.localPlayerId = LF, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.KE = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = FF => {
          var LF, yF;
          this.clearHits(), this.root = FF, this.lowLayer = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackLow")) && void 0 !== LF ? LF : null, this.arcLayer = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackArcs")) && void 0 !== yF ? yF : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: yF,
          edgeGlow: EF,
          lowHealthShade: UF
        }, this.enabled = ZF, this.token = VF.j.subscribe("damagedByOtherPlayer", (FF => {
          let {
            direction: LF,
            DE: yF
          } = FF;
          this.onHurt(LF, yF)
        })), this.syncHealth(), this.showBodyClasses()
      }
      Xk(FF) {
        FF !== this.enabled && (this.enabled = FF, this.showBodyClasses(), FF || this.clearHits(), this.showRoot())
      }
      frame(FF) {
        this.syncHealth(), this.cameraHeading = FF;
        for (const LF of this.arcs) this.drawArcAngle(LF)
      }
      dispose() {
        VF.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(UF, ZF)
      }
      showBodyClasses() {
        document.body.classList.toggle(UF, this.enabled && this.parts.arcs), document.body.classList.toggle(ZF, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var FF;
        const LF = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          yF = null !== (FF = null === LF || void 0 === LF ? void 0 : LF.watchingId) && void 0 !== FF ? FF : null;
        yF !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = yF);
        const VF = (0, EF.d)(LF, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          UF = (0, EF.d)(LF, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          ZF = (0, EF.d)(LF, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(VF, this.readHealth) && Object.is(UF, this.readShield) && Object.is(ZF, this.readMaxHealth)) return;
        if (this.readHealth = VF, this.readShield = UF, this.readMaxHealth = ZF, null === VF || void 0 === VF || !ZF) return this.lastHealthPool = null, this.maxHealth = null, this.KE = 1, this.dead = !1, void this.drawLow();
        const pF = VF + (null !== UF && void 0 !== UF ? UF : 0);
        if (null !== this.lastHealthPool && pF < this.lastHealthPool) {
          const FF = performance.now(),
            LF = (this.lastHealthPool - pF) / ZF;
          this.lastDrop = FF - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + LF,
            at: this.lastDrop.at
          } : {
            frac: LF,
            at: FF
          }
        }
        this.dead = VF <= 0, this.dead && this.clearHits(), this.lastHealthPool = pF, this.maxHealth = ZF, this.KE = VF > 0 ? VF / ZF : 1, this.drawLow()
      }
      onHurt(FF, LF) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const yF = Math.min(1, this.takeDamageFrac(LF) / .3);
        null !== FF && this.parts.arcs && this.showArc(FF, yF), this.parts.edgeGlow && this.flashEdge(null === FF ? null : FF - this.cameraHeading, .4 + .6 * yF)
      }
      takeDamageFrac(FF) {
        if (void 0 !== FF && this.maxHealth) return FF / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: LF
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, LF
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const FF = rF((pF - this.KE) / .25),
          LF = rF((uF - this.KE) / .15000000000000002),
          yF = this.KE < pF;
        this.lowLayer.classList.toggle("Active", yF), this.lowLayer.classList.toggle("Critical", this.KE < uF), this.lowLayer.style.opacity = String(yF ? .55 + .3 * FF + .15 * LF : 0)
      }
      showArc(FF, LF) {
        var yF, EF;
        if (!this.arcLayer) return;
        let VF = this.arcs.find((LF => NF(LF.direction, FF) < .6));
        if (!VF) {
          const LF = document.createElement("div");
          LF.className = "DamageFeedbackArc", LF.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(LF), VF = {
            element: LF,
            direction: FF,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(VF)
        }
        VF.direction = FF, this.drawArcAngle(VF);
        const UF = VF.fade ? Number(getComputedStyle(VF.element).opacity) : 0;
        null === (yF = VF.fade) || void 0 === yF || yF.cancel(), null === (EF = VF.pop) || void 0 === EF || EF.cancel(), VF.element.style.opacity = "1";
        const ZF = VF.element.animate([{
          opacity: UF
        }, {
          opacity: 1
        }], 144);
        VF.fade = ZF, VF.pop = VF.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * LF
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const pF = VF;
        ZF.onfinish = () => {
          if (pF.fade !== ZF) return;
          const FF = pF.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          FF.startTime = ZF.startTime, pF.fade = FF, FF.onfinish = () => {
            pF.fade === FF && (pF.element.remove(), AF(this.arcs, pF))
          }
        }
      }
      drawArcAngle(FF) {
        const LF = FF.direction - this.cameraHeading;
        (null === FF.drawnAngle || Math.abs(LF - FF.drawnAngle) > .005) && (FF.drawnAngle = LF, FF.element.style.rotate = `${LF}rad`)
      }
      flashEdge(FF, LF) {
        var yF, EF, VF;
        if (!this.root) return;
        let UF = this.flashes.find((LF => null === LF.angle || null === FF ? LF.angle === FF : NF(LF.angle, FF) < .5));
        if (!UF) {
          const LF = document.createElement("div");
          LF.className = "DamageFeedbackFlash";
          const yF = LF.appendChild(document.createElement("div"));
          yF.className = "DamageFeedbackFlashGlow", this.root.insertBefore(LF, this.arcLayer), UF = {
            element: LF,
            glow: yF,
            angle: FF,
            level: 0,
            animation: null
          }, this.flashes.push(UF)
        }
        const ZF = null === (yF = UF.animation) || void 0 === yF || null === (EF = yF.effect) || void 0 === EF ? void 0 : EF.getComputedTiming().progress,
          pF = null === ZF || void 0 === ZF ? 0 : UF.level * (1 - ZF);
        UF.level = Math.min(1, Math.max(LF, pF + .6 * LF)), UF.angle = FF;
        const {
          x: uF,
          y: HF,
          rx: rF,
          ry: CF
        } = function(FF, LF) {
          const yF = window.innerWidth,
            EF = window.innerHeight;
          if (null === FF) return {
            x: yF / 2,
            y: EF / 2,
            rx: 0,
            ry: 0
          };
          const VF = Math.sin(FF),
            UF = -Math.cos(FF),
            ZF = yF / 2 / Math.max(1e-6, Math.abs(VF)),
            pF = EF / 2 / Math.max(1e-6, Math.abs(UF)),
            uF = Math.min(ZF, pF),
            HF = Math.round(yF / 2 + VF * uF),
            NF = Math.round(EF / 2 + UF * uF),
            rF = EF / 100 * (.85 + .25 * LF),
            AF = ZF <= pF,
            CF = Math.round((AF ? 30 : 74) * rF),
            JF = Math.round((AF ? 58 : 26) * rF);
          return {
            x: HF,
            y: NF,
            rx: CF,
            ry: JF
          }
        }(FF, UF.level), {
          style: JF
        } = UF.glow;
        UF.glow.classList.toggle("Everywhere", null === FF), JF.setProperty("--glowX", `${uF}px`), JF.setProperty("--glowY", `${HF}px`), JF.setProperty("--glowRx", `${rF}px`), JF.setProperty("--glowRy", `${CF}px`), UF.element.style.transformOrigin = `${uF}px ${HF}px`, null === (VF = UF.animation) || void 0 === VF || VF.cancel();
        const GF = UF.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: UF.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * UF.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * UF.level
        });
        UF.animation = GF;
        const eF = UF;
        GF.onfinish = () => {
          eF.animation === GF && (eF.element.remove(), AF(this.flashes, eF))
        }
      }
      clearHits() {
        for (const EF of this.arcs) {
          var FF, LF;
          null === (FF = EF.fade) || void 0 === FF || FF.cancel(), EF.fade = null, null === (LF = EF.pop) || void 0 === LF || LF.cancel(), EF.element.remove()
        }
        this.arcs.length = 0;
        for (const EF of this.flashes) {
          var yF;
          null === (yF = EF.animation) || void 0 === yF || yF.cancel(), EF.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function NF(FF, LF) {
      return Math.abs(Math.atan2(Math.sin(FF - LF), Math.cos(FF - LF)))
    }

    function rF(FF) {
      return Math.max(0, Math.min(1, FF))
    }

    function AF(FF, LF) {
      const yF = FF.indexOf(LF); - 1 !== yF && FF.splice(yF, 1)
    }
  },
  9460: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    const EF = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function VF(FF) {
      return null === EF ? Array.from(FF) : Array.from(EF.segment(FF), (FF => {
        let {
          segment: LF
        } = FF;
        return LF
      }))
    }
  },
  65466: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      d: () => UF
    });
    const EF = new WeakMap;

    function VF(FF) {
      let LF = EF.get(FF);
      return LF || (LF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, EF.set(FF, LF)), LF
    }

    function UF(FF, LF) {
      const yF = VF(FF);
      yF.hidden !== LF && (yF.hidden = LF, FF.hidden = LF)
    }

    function ZF(FF, LF, yF) {
      const EF = VF(FF);
      EF.x === LF && EF.y === yF || (EF.x = LF, EF.y = yF, FF.style.translate = `${LF}vw ${yF}vh`)
    }
  },
  9838: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);