export const id = 224;
export const ids = [224];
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
  65283: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF,
      f: () => ZF,
      j: () => pF,
      l: () => HF,
      m: () => rF,
      q: () => AF,
      r: () => NF
    });
    const EF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      VF = [0, 1, 2, 0, 2, 3],
      UF = [4, 5];

    function ZF(FF, LF, yF, EF, VF) {
      for (let ZF = 0; ZF < 6; ZF++) UF.includes(ZF) === VF && CF(FF, LF, yF, EF, ZF)
    }

    function pF(FF, LF, yF, EF) {
      for (let VF = 0; VF < 6; VF++) CF(FF, LF, yF, EF, VF)
    }

    function uF(FF, LF, yF, EF, VF) {
      for (let UF = 0; UF < 3; UF++) {
        const [ZF, uF] = [(UF + 1) % 3, (UF + 2) % 3];
        for (const HF of [-1, 1])
          for (const NF of [-1, 1]) {
            const rF = [yF[0], yF[1], yF[2]];
            rF[ZF] += HF * EF[ZF] / 2, rF[uF] += NF * EF[uF] / 2;
            const AF = [VF, VF, VF];
            AF[UF] = EF[UF] + VF, pF(FF, LF, rF, AF)
          }
      }
    }

    function HF(FF, LF, yF, UF, ZF) {
      for (let pF = 0; pF < 6; pF++)
        for (const uF of [0, 1]) {
          const [HF, NF, rF] = [uF + 2, uF + 1, (uF + 3) % 4], AF = FF.length / 3;
          for (const [LF, VF] of [
              [uF, NF],
              [HF, NF],
              [HF, rF],
              [uF, rF]
            ])
            for (let uF = 0; uF < 3; uF++) {
              const HF = EF[3 * (4 * pF + LF) + uF],
                NF = EF[3 * (4 * pF + VF) + uF];
              FF.push((HF + (NF - HF) * ZF) * UF / 2 + yF[uF])
            }
          for (const FF of VF) LF.push(AF + FF)
        }
    }

    function NF(FF, LF, yF) {
      const EF = [LF[0] - FF[0], LF[1] - FF[1], LF[2] - FF[2]],
        VF = [(FF[0] + LF[0]) / 2, (FF[1] + LF[1]) / 2, (FF[2] + LF[2]) / 2],
        UF = [];
      for (let ZF = 0; ZF < 3; ZF++) {
        const pF = (ZF + 1) % 3,
          uF = (ZF + 2) % 3;
        for (const HF of [FF[pF], LF[pF]])
          for (const NF of [FF[uF], LF[uF]]) {
            const FF = [0, 0, 0],
              LF = [yF, yF, yF];
            FF[ZF] = VF[ZF], LF[ZF] = EF[ZF] + yF, FF[pF] = HF, FF[uF] = NF, UF.push([FF, LF])
          }
      }
      return UF
    }

    function rF(FF, LF, yF) {
      const EF = LF[0][0],
        VF = [],
        UF = [];
      for (const [ZF, uF] of LF) pF(VF, UF, [ZF[0] - EF[0], ZF[1] - EF[1], ZF[2] - EF[2]], uF);
      return FF.createGameMesh({
        positions: VF,
        indices: UF
      }, yF, EF)
    }

    function AF(FF, LF, yF, EF) {
      const VF = [],
        UF = [];
      for (const [ZF, uF, HF, NF, rF, AF] of LF) pF(VF, UF, [NF + .5, rF + .5, AF + .5], [ZF, uF, HF]);
      return FF.createGameMesh({
        positions: VF,
        indices: UF
      }, yF, EF)
    }

    function CF(FF, LF, yF, UF, ZF) {
      let [pF, uF, HF] = yF, [NF, rF, AF] = UF;
      const CF = FF.length / 3;
      for (let VF = 4 * ZF; VF < 4 * ZF + 4; VF++) FF.push(EF[3 * VF] * NF / 2 + pF, EF[3 * VF + 1] * rF / 2 + uF, EF[3 * VF + 2] * AF / 2 + HF);
      for (const EF of VF) LF.push(CF + EF)
    }
  },
  65473: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF
    });
    var EF = yF(65466);
    const VF = 5,
      UF = [0, 0, 0],
      ZF = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function pF(FF, LF, yF, pF, uF, HF) {
      let [NF, rF, AF] = pF;
      const CF = (NF + .5 - yF[0]) ** 2 + (rF - yF[1]) ** 2 + (AF + .5 - yF[2]) ** 2;
      let JF = null;
      CF <= HF ** 2 && (UF[0] = NF + .5, UF[1] = rF + uF, UF[2] = AF + .5, JF = LF.projectWorldPosToViewport(UF));
      const GF = null !== JF && JF.x > -VF && JF.x < 100 + VF && JF.y > -VF && JF.y < 100 + VF;
      return (0, EF.d)(FF, !GF), GF ? (ZF.x = JF.x, ZF.y = JF.y, ZF.distSq = CF, ZF) : null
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
  65458: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => RF,
      B: () => wF,
      F: () => MF,
      H: () => AF,
      L: () => GF,
      N: () => bF,
      P: () => VF,
      e: () => NF,
      f: () => uF,
      i: () => QF,
      k: () => HF,
      o: () => pF,
      q: () => ZF,
      s: () => UF,
      v: () => CF,
      x: () => aF
    });
    var EF = yF(9778);

    function VF(FF) {
      return Math.floor(FF).toLocaleString("en-US")
    }
    const UF = 2e3,
      ZF = .005,
      pF = .001,
      uF = 2,
      HF = "Fluid Tank",
      NF = "Coolant Mixer",
      rF = 144;

    function AF(FF) {
      const LF = FF.split("|")[0];
      return (0, EF.k)(LF) ? LF === EF.c ? "cryo" : "water" : null
    }
    const CF = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      JF = 63;

    function GF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const yF = LF ? function(FF, LF, yF) {
        const EF = CF.findIndex((EF => {
          let [VF, UF, ZF] = EF;
          return VF === FF && UF === LF && ZF === yF
        }));
        return EF < 0 ? 0 : 1 << EF
      }(LF[0], LF[1], LF[2]) : 0;
      return "maker" === FF ? {
        kind: FF,
        faces: yF
      } : "user" === FF ? {
        kind: FF,
        faces: JF & ~yF
      } : {
        kind: FF,
        faces: JF
      }
    }

    function eF(FF) {
      return "pipe" === FF || "tank" === FF || "maker" === FF
    }

    function bF(FF, LF, yF) {
      return 0 !== (FF.faces & 1 << yF) && 0 !== (LF.faces & 1 << (1 ^ yF)) && (eF(FF.kind) || eF(LF.kind))
    }
    const vF = (FF, LF, yF, EF) => ({
        input: FF,
        inputAmount: EF,
        output: LF,
        outputAmount: yF
      }),
      QF = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [vF("Uranium Grit", "Uranium Pellet", 1, 12), vF("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [vF("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: rF,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function MF(FF, LF) {
      return 1e3 * (null !== LF && void 0 !== LF ? LF : 0) / FF.opMs
    }

    function wF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const yF = MF(QF["Coolant Mixer"], rF) * LF;
      return FF <= 0 ? 0 : Math.ceil(FF / yF - 1e-9)
    }
    const aF = "baf2Water",
      RF = "baf2WaterRequest"
  },
  65499: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => gF,
      h: () => MF,
      i: () => QF
    });
    var EF = yF(9693),
      VF = yF(9712),
      UF = yF(9778),
      ZF = yF(65458),
      pF = yF(9762);
    const uF = (0, ZF.L)("pipe"),
      HF = (0, ZF.L)("tank"),
      NF = (0, ZF.L)("port"),
      rF = "Reactor Port";

    function AF(FF, LF, yF) {
      const EF = new Set([UF.f, UF.c, rF, ...LF, ...yF, ...FF ? [ZF.k] : []]);
      return {
        makers: new Set(LF),
        roots: EF
      }
    }
    const CF = {
        water: AF(!0, ["Condenser"], ["Centrifuge", "Synthesizer", ZF.e]),
        cryo: AF(!1, [ZF.e], [])
      },
      JF = new Set([...CF.water.roots, ...CF.cryo.roots]),
      GF = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      eF = VF.h.map((FF => GF[FF])),
      bF = eF.map((FF => {
        let [LF, yF, EF] = FF;
        return ZF.v.findIndex((FF => {
          let [VF, UF, ZF] = FF;
          return VF === LF && UF === yF && ZF === EF
        }))
      }));

    function vF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const yF = EF.f[FF],
        VF = null === yF || void 0 === yF ? void 0 : yF.meta.rootName,
        AF = CF[LF];
      if (!VF || !AF.roots.has(VF)) return null;
      if ((0, UF.k)(VF)) return (0, ZF.H)(yF.name) === LF ? uF : null;
      if (VF === ZF.k) return HF;
      if (VF === rF) return yF.name.endsWith("|Water") ? NF : null;
      const [JF, GF] = pF.d[(yF.meta.rot || 1) - 1];
      return (0, ZF.L)(AF.makers.has(VF) ? "maker" : "user", [-JF, 0, -GF])
    }

    function QF(FF, LF, yF, VF) {
      let UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: pF
      } = CF[UF];
      return eF.some(((HF, NF) => {
        var rF, AF;
        let [CF, JF, GF] = HF;
        const eF = FF(LF + CF, yF + JF, VF + GF),
          QF = vF(eF, UF);
        return null !== QF && pF.has(null !== (rF = null === (AF = EF.f[eF]) || void 0 === AF ? void 0 : AF.meta.rootName) && void 0 !== rF ? rF : "") && !(0, ZF.N)(uF, QF, bF[NF])
      }))
    }

    function MF(FF) {
      const LF = EF.f[FF];
      return LF ? (0, ZF.H)(LF.name) : null
    }
    let wF = null;

    function aF(FF) {
      if (!wF) {
        wF = new Map;
        for (const FF of ["water", "cryo"])
          for (let LF = 0; LF < 64; LF++)
            for (const yF of [!1, !0]) wF.set((0, UF.n)(FF, LF, yF), {
              NA: FF,
              mask: LF,
              full: yF
            })
      }
      return wF.get(FF)
    }
    const RF = new Map(Array.from({
      length: UF.j + 1
    }, ((FF, LF) => [(0, UF.p)(LF), LF])));

    function qF(FF, LF, yF, VF, UF, ZF) {
      return eF.some(((pF, uF) => {
        var HF, NF, rF;
        let [AF, CF, JF] = pF;
        if (0 === (ZF >> uF & 1)) return !1;
        const GF = null !== (HF = null === (NF = EF.f[FF(LF + AF, yF + CF, VF + JF)]) || void 0 === NF ? void 0 : NF.name) && void 0 !== HF ? HF : "",
          eF = aF(GF);
        return eF ? eF.NA === UF && eF.full : (null !== (rF = function(FF) {
          var LF;
          return null !== (LF = RF.get(FF)) && void 0 !== LF ? LF : null
        }(GF)) && void 0 !== rF ? rF : 0) > 0
      }))
    }
    class gF {
      constructor() {
        this.reshapeOffsets = eF
      }
      handles(FF) {
        return null !== MF(FF)
      }
      affects(FF) {
        var LF, yF;
        return JF.has(null !== (LF = null === (yF = EF.f[FF]) || void 0 === yF ? void 0 : yF.meta.rootName) && void 0 !== LF ? LF : "")
      }
      placedBy(FF) {
        var LF;
        return (null === (LF = EF.f[FF]) || void 0 === LF ? void 0 : LF.meta.rootName) === UF.c ? UF.f : null
      }
      shape(FF, LF, yF, VF, pF, HF) {
        var NF, rF, AF;
        const CF = null !== (NF = null === (rF = EF.f[pF]) || void 0 === rF ? void 0 : rF.name) && void 0 !== NF ? NF : "",
          JF = HF || CF !== UF.f ? null !== (AF = (0, ZF.H)(CF)) && void 0 !== AF ? AF : "water" : function(FF, LF, yF, EF) {
            return eF.some(((VF, UF) => {
              let [pF, HF, NF] = VF;
              const rF = vF(FF(LF + pF, yF + HF, EF + NF), "cryo");
              return null !== rF && "port" !== rF.kind && (0, ZF.N)(uF, rF, bF[UF])
            })) ? "cryo" : "water"
          }(FF, LF, yF, VF),
          GF = function(FF, LF, yF, EF) {
            let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              UF = 0;
            return eF.forEach(((pF, HF) => {
              let [NF, rF, AF] = pF;
              const CF = vF(FF(LF + NF, yF + rF, EF + AF), VF);
              CF && (0, ZF.N)(uF, CF, bF[HF]) && (UF |= 1 << HF)
            })), UF
          }(FF, LF, yF, VF, JF),
          QF = HF ? function(FF) {
            var LF;
            return !0 === (null === (LF = aF(FF)) || void 0 === LF ? void 0 : LF.full)
          }(CF) : qF(FF, LF, yF, VF, JF, GF);
        return (0, EF.i)((0, UF.n)(JF, GF, QF))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);