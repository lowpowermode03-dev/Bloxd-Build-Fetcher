export const id = 224;
export const ids = [224];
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
  65373: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI,
      g: () => KI,
      j: () => SI,
      l: () => GI,
      n: () => yI,
      p: () => TI,
      q: () => uI
    });
    const AI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      XI = [0, 1, 2, 0, 2, 3],
      aI = [4, 5];

    function KI(II, LI, eI, AI, XI) {
      for (let KI = 0; KI < 6; KI++) aI.includes(KI) === XI && HI(II, LI, eI, AI, KI)
    }

    function SI(II, LI, eI, AI) {
      for (let XI = 0; XI < 6; XI++) HI(II, LI, eI, AI, XI)
    }

    function fI(II, LI, eI, AI, XI) {
      for (let aI = 0; aI < 3; aI++) {
        const [KI, fI] = [(aI + 1) % 3, (aI + 2) % 3];
        for (const GI of [-1, 1])
          for (const uI of [-1, 1]) {
            const yI = [eI[0], eI[1], eI[2]];
            yI[KI] += GI * AI[KI] / 2, yI[fI] += uI * AI[fI] / 2;
            const TI = [XI, XI, XI];
            TI[aI] = AI[aI] + XI, SI(II, LI, yI, TI)
          }
      }
    }

    function GI(II, LI, eI, aI, KI) {
      for (let SI = 0; SI < 6; SI++)
        for (const fI of [0, 1]) {
          const [GI, uI, yI] = [fI + 2, fI + 1, (fI + 3) % 4], TI = II.length / 3;
          for (const [LI, XI] of [
              [fI, uI],
              [GI, uI],
              [GI, yI],
              [fI, yI]
            ])
            for (let fI = 0; fI < 3; fI++) {
              const GI = AI[3 * (4 * SI + LI) + fI],
                uI = AI[3 * (4 * SI + XI) + fI];
              II.push((GI + (uI - GI) * KI) * aI / 2 + eI[fI])
            }
          for (const II of XI) LI.push(TI + II)
        }
    }

    function uI(II, LI, eI) {
      const AI = [LI[0] - II[0], LI[1] - II[1], LI[2] - II[2]],
        XI = [(II[0] + LI[0]) / 2, (II[1] + LI[1]) / 2, (II[2] + LI[2]) / 2],
        aI = [];
      for (let KI = 0; KI < 3; KI++) {
        const SI = (KI + 1) % 3,
          fI = (KI + 2) % 3;
        for (const GI of [II[SI], LI[SI]])
          for (const uI of [II[fI], LI[fI]]) {
            const II = [0, 0, 0],
              LI = [eI, eI, eI];
            II[KI] = XI[KI], LI[KI] = AI[KI] + eI, II[SI] = GI, II[fI] = uI, aI.push([II, LI])
          }
      }
      return aI
    }

    function yI(II, LI, eI) {
      const AI = LI[0][0],
        XI = [],
        aI = [];
      for (const [KI, fI] of LI) SI(XI, aI, [KI[0] - AI[0], KI[1] - AI[1], KI[2] - AI[2]], fI);
      return II.createGameMesh({
        positions: XI,
        indices: aI
      }, eI, AI)
    }

    function TI(II, LI, eI, AI) {
      const XI = [],
        aI = [];
      for (const [KI, fI, GI, uI, yI, TI] of LI) SI(XI, aI, [uI + .5, yI + .5, TI + .5], [KI, fI, GI]);
      return II.createGameMesh({
        positions: XI,
        indices: aI
      }, eI, AI)
    }

    function HI(II, LI, eI, aI, KI) {
      let [SI, fI, GI] = eI, [uI, yI, TI] = aI;
      const HI = II.length / 3;
      for (let XI = 4 * KI; XI < 4 * KI + 4; XI++) II.push(AI[3 * XI] * uI / 2 + SI, AI[3 * XI + 1] * yI / 2 + fI, AI[3 * XI + 2] * TI / 2 + GI);
      for (const AI of XI) LI.push(HI + AI)
    }
  },
  65586: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(65578);
    const XI = 5,
      aI = [0, 0, 0],
      KI = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function SI(II, LI, eI, SI, fI, GI) {
      let [uI, yI, TI] = SI;
      const HI = (uI + .5 - eI[0]) ** 2 + (yI - eI[1]) ** 2 + (TI + .5 - eI[2]) ** 2;
      let vI = null;
      HI <= GI ** 2 && (aI[0] = uI + .5, aI[1] = yI + fI, aI[2] = TI + .5, vI = LI.projectWorldPosToViewport(aI));
      const cI = null !== vI && vI.x > -XI && vI.x < 100 + XI && vI.y > -XI && vI.y < 100 + XI;
      return (0, AI.d)(II, !cI), cI ? (KI.x = vI.x, KI.y = vI.y, KI.distSq = HI, KI) : null
    }
  },
  65578: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => aI
    });
    const AI = new WeakMap;

    function XI(II) {
      let LI = AI.get(II);
      return LI || (LI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, AI.set(II, LI)), LI
    }

    function aI(II, LI) {
      const eI = XI(II);
      eI.hidden !== LI && (eI.hidden = LI, II.hidden = LI)
    }

    function KI(II, LI, eI) {
      const AI = XI(II);
      AI.x === LI && AI.y === eI || (AI.x = LI, AI.y = eI, II.style.translate = `${LI}vw ${eI}vh`)
    }
  },
  65570: (II, LI, eI) => {
    eI.d(LI, {
      C: () => TI,
      E: () => cI,
      H: () => BI,
      J: () => XI,
      b: () => uI,
      f: () => fI,
      h: () => pI,
      i: () => GI,
      j: () => SI,
      l: () => KI,
      m: () => aI,
      q: () => HI,
      t: () => CI,
      u: () => wI,
      v: () => dI,
      y: () => zI
    });
    var AI = eI(9631);

    function XI(II) {
      return Math.floor(II).toLocaleString("en-US")
    }
    const aI = 2e3,
      KI = .005,
      SI = .001,
      fI = 2,
      GI = "Fluid Tank",
      uI = "Coolant Mixer",
      yI = 144;

    function TI(II) {
      const LI = II.split("|")[0];
      return (0, AI.l)(LI) ? LI === AI.c ? "cryo" : "water" : null
    }
    const HI = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      vI = 63;

    function cI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const eI = LI ? function(II, LI, eI) {
        const AI = HI.findIndex((AI => {
          let [XI, aI, KI] = AI;
          return XI === II && aI === LI && KI === eI
        }));
        return AI < 0 ? 0 : 1 << AI
      }(LI[0], LI[1], LI[2]) : 0;
      return "maker" === II ? {
        kind: II,
        faces: eI
      } : "user" === II ? {
        kind: II,
        faces: vI & ~eI
      } : {
        kind: II,
        faces: vI
      }
    }

    function JI(II) {
      return "pipe" === II || "tank" === II || "maker" === II
    }

    function BI(II, LI, eI) {
      return 0 !== (II.faces & 1 << eI) && 0 !== (LI.faces & 1 << (1 ^ eI)) && (JI(II.kind) || JI(LI.kind))
    }
    const hI = (II, LI, eI, AI) => ({
        input: II,
        inputAmount: AI,
        output: LI,
        outputAmount: eI
      }),
      pI = {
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
          recipes: [hI("Uranium Grit", "Uranium Pellet", 1, 12), hI("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [hI("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: yI,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function zI(II, LI) {
      return 1e3 * (null !== LI && void 0 !== LI ? LI : 0) / II.opMs
    }

    function dI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eI = zI(pI["Coolant Mixer"], yI) * LI;
      return II <= 0 ? 0 : Math.ceil(II / eI - 1e-9)
    }
    const CI = "baf2Water",
      wI = "baf2WaterRequest"
  },
  65616: (II, LI, eI) => {
    eI.d(LI, {
      b: () => UI,
      f: () => zI,
      i: () => pI
    });
    var AI = eI(9539),
      XI = eI(9563),
      aI = eI(9631),
      KI = eI(65570),
      SI = eI(9619);
    const fI = (0, KI.E)("pipe"),
      GI = (0, KI.E)("tank"),
      uI = (0, KI.E)("port"),
      yI = "Reactor Port";

    function TI(II, LI, eI) {
      const AI = new Set([aI.f, aI.c, yI, ...LI, ...eI, ...II ? [KI.i] : []]);
      return {
        makers: new Set(LI),
        roots: AI
      }
    }
    const HI = {
        water: TI(!0, ["Condenser"], ["Centrifuge", "Synthesizer", KI.b]),
        cryo: TI(!1, [KI.b], [])
      },
      vI = new Set([...HI.water.roots, ...HI.cryo.roots]),
      cI = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      JI = XI.e.map((II => cI[II])),
      BI = JI.map((II => {
        let [LI, eI, AI] = II;
        return KI.q.findIndex((II => {
          let [XI, aI, KI] = II;
          return XI === LI && aI === eI && KI === AI
        }))
      }));

    function hI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const eI = AI.j[II],
        XI = null === eI || void 0 === eI ? void 0 : eI.meta.rootName,
        TI = HI[LI];
      if (!XI || !TI.roots.has(XI)) return null;
      if ((0, aI.l)(XI)) return (0, KI.C)(eI.name) === LI ? fI : null;
      if (XI === KI.i) return GI;
      if (XI === yI) return eI.name.endsWith("|Water") ? uI : null;
      const [vI, cI] = SI.c[(eI.meta.rot || 1) - 1];
      return (0, KI.E)(TI.makers.has(XI) ? "maker" : "user", [-vI, 0, -cI])
    }

    function pI(II, LI, eI, XI) {
      let aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: SI
      } = HI[aI];
      return JI.some(((GI, uI) => {
        var yI, TI;
        let [HI, vI, cI] = GI;
        const JI = II(LI + HI, eI + vI, XI + cI),
          pI = hI(JI, aI);
        return null !== pI && SI.has(null !== (yI = null === (TI = AI.j[JI]) || void 0 === TI ? void 0 : TI.meta.rootName) && void 0 !== yI ? yI : "") && !(0, KI.H)(fI, pI, BI[uI])
      }))
    }

    function zI(II) {
      const LI = AI.j[II];
      return LI ? (0, KI.C)(LI.name) : null
    }
    let dI = null;

    function CI(II) {
      if (!dI) {
        dI = new Map;
        for (const II of ["water", "cryo"])
          for (let LI = 0; LI < 64; LI++)
            for (const eI of [!1, !0]) dI.set((0, aI.p)(II, LI, eI), {
              HT: II,
              mask: LI,
              full: eI
            })
      }
      return dI.get(II)
    }
    const wI = new Map(Array.from({
      length: aI.h + 1
    }, ((II, LI) => [(0, aI.s)(LI), LI])));

    function mI(II, LI, eI, XI, aI, KI) {
      return JI.some(((SI, fI) => {
        var GI, uI, yI;
        let [TI, HI, vI] = SI;
        if (0 === (KI >> fI & 1)) return !1;
        const cI = null !== (GI = null === (uI = AI.j[II(LI + TI, eI + HI, XI + vI)]) || void 0 === uI ? void 0 : uI.name) && void 0 !== GI ? GI : "",
          JI = CI(cI);
        return JI ? JI.HT === aI && JI.full : (null !== (yI = function(II) {
          var LI;
          return null !== (LI = wI.get(II)) && void 0 !== LI ? LI : null
        }(cI)) && void 0 !== yI ? yI : 0) > 0
      }))
    }
    class UI {
      constructor() {
        this.reshapeOffsets = JI
      }
      handles(II) {
        return null !== zI(II)
      }
      affects(II) {
        var LI, eI;
        return vI.has(null !== (LI = null === (eI = AI.j[II]) || void 0 === eI ? void 0 : eI.meta.rootName) && void 0 !== LI ? LI : "")
      }
      placedBy(II) {
        var LI;
        return (null === (LI = AI.j[II]) || void 0 === LI ? void 0 : LI.meta.rootName) === aI.c ? aI.f : null
      }
      shape(II, LI, eI, XI, SI, GI) {
        var uI, yI, TI;
        const HI = null !== (uI = null === (yI = AI.j[SI]) || void 0 === yI ? void 0 : yI.name) && void 0 !== uI ? uI : "",
          vI = GI || HI !== aI.f ? null !== (TI = (0, KI.C)(HI)) && void 0 !== TI ? TI : "water" : function(II, LI, eI, AI) {
            return JI.some(((XI, aI) => {
              let [SI, GI, uI] = XI;
              const yI = hI(II(LI + SI, eI + GI, AI + uI), "cryo");
              return null !== yI && "port" !== yI.kind && (0, KI.H)(fI, yI, BI[aI])
            })) ? "cryo" : "water"
          }(II, LI, eI, XI),
          cI = function(II, LI, eI, AI) {
            let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              aI = 0;
            return JI.forEach(((SI, GI) => {
              let [uI, yI, TI] = SI;
              const HI = hI(II(LI + uI, eI + yI, AI + TI), XI);
              HI && (0, KI.H)(fI, HI, BI[GI]) && (aI |= 1 << GI)
            })), aI
          }(II, LI, eI, XI, vI),
          pI = GI ? function(II) {
            var LI;
            return !0 === (null === (LI = CI(II)) || void 0 === LI ? void 0 : LI.full)
          }(HI) : mI(II, LI, eI, XI, vI, cI);
        return (0, AI.k)((0, aI.p)(vI, cI, pI))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);