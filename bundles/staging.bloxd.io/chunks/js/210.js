export const id = 210;
export const ids = [210];
export const modules = {
  41932: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => AE,
      g: () => oE,
      i: () => LE,
      k: () => TE,
      m: () => cE,
      q: () => JE,
      t: () => PE
    });
    var uE = XE(38813),
      OE = XE(4274),
      pE = XE(4277),
      lE = XE(12529),
      UE = XE(1979),
      DE = XE(6676),
      qE = XE(86),
      CE = XE(105),
      IE = XE(1412);

    function cE() {
      var EE;
      return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
        children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
      })
    }

    function LE(EE) {
      var mE;
      let {
        show: XE
      } = EE;
      (0, UE.f)(OE.g, (0, OE.C)());
      const DE = null === (mE = (0, OE.C)()) || void 0 === mE ? void 0 : mE.menu;
      return (0, qE.useEffect)((() => {
        var EE;
        XE || (null === DE || void 0 === DE || null === (EE = DE.onClose) || void 0 === EE || EE.call(DE), (0, pE.o)())
      }), [XE, DE]), (0, qE.useEffect)((() => XE ? (0, lE.h)(pE.v, pE.f) : void 0), [XE]), (0, IE.jsx)(uE.c, {
        showing: XE,
        globallyUniqueKey: "clientGameMenu",
        children: null === DE || void 0 === DE ? void 0 : DE.content
      })
    }
    const ME = new Map;

    function eE(EE) {
      let mE = ME.get(EE);
      return mE || (mE = new DE.b, ME.set(EE, mE)), mE
    }

    function AE(EE) {
      let {
        placement: mE = "bottom"
      } = EE;
      const XE = (0, qE.useRef)(null);
      return (0, qE.useLayoutEffect)((() => eE(mE).claim(XE.current)), [mE]), (0, IE.jsx)("div", {
        ref: XE,
        id: `clientGameHud-${mE}`,
        style: {
          display: "contents"
        }
      })
    }

    function PE(EE) {
      return (0, DE.d)(eE(EE))
    }

    function oE(EE) {
      let {
        children: mE,
        placement: XE = "bottom"
      } = EE;
      const uE = PE(XE);
      return uE ? (0, CE.createPortal)(mE, uE) : null
    }
    const JE = new DE.b;

    function TE() {
      const EE = (0, DE.d)(JE);
      return (0, IE.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === EE ? void 0 : {
          "--top-hud-floor": `${EE}px`
        },
        children: (0, IE.jsx)(AE, {
          placement: "topCentre"
        })
      })
    }
  },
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
  12529: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      h: () => OE
    });
    let uE = null;
    const OE = function(EE) {
        const mE = {
          cycle: EE,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return uE = mE, () => {
          uE === mE && (uE = null)
        }
      },
      pE = () => {
        var EE;
        return null !== (EE = uE) && void 0 !== EE && EE.canCycle() ? uE.cycle : null
      }
  },
  64422: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      d: () => lE,
      h: () => UE,
      i: () => qE,
      l: () => IE,
      p: () => cE,
      s: () => CE
    });
    const uE = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      OE = [0, 1, 2, 0, 2, 3],
      pE = [4, 5];

    function lE(EE, mE, XE, uE, OE) {
      for (let lE = 0; lE < 6; lE++) pE.includes(lE) === OE && LE(EE, mE, XE, uE, lE)
    }

    function UE(EE, mE, XE, uE) {
      for (let OE = 0; OE < 6; OE++) LE(EE, mE, XE, uE, OE)
    }

    function DE(EE, mE, XE, uE, OE) {
      for (let pE = 0; pE < 3; pE++) {
        const [lE, DE] = [(pE + 1) % 3, (pE + 2) % 3];
        for (const qE of [-1, 1])
          for (const CE of [-1, 1]) {
            const IE = [XE[0], XE[1], XE[2]];
            IE[lE] += qE * uE[lE] / 2, IE[DE] += CE * uE[DE] / 2;
            const cE = [OE, OE, OE];
            cE[pE] = uE[pE] + OE, UE(EE, mE, IE, cE)
          }
      }
    }

    function qE(EE, mE, XE, pE, lE) {
      for (let UE = 0; UE < 6; UE++)
        for (const DE of [0, 1]) {
          const [qE, CE, IE] = [DE + 2, DE + 1, (DE + 3) % 4], cE = EE.length / 3;
          for (const [mE, OE] of [
              [DE, CE],
              [qE, CE],
              [qE, IE],
              [DE, IE]
            ])
            for (let DE = 0; DE < 3; DE++) {
              const qE = uE[3 * (4 * UE + mE) + DE],
                CE = uE[3 * (4 * UE + OE) + DE];
              EE.push((qE + (CE - qE) * lE) * pE / 2 + XE[DE])
            }
          for (const EE of OE) mE.push(cE + EE)
        }
    }

    function CE(EE, mE, XE) {
      const uE = [mE[0] - EE[0], mE[1] - EE[1], mE[2] - EE[2]],
        OE = [(EE[0] + mE[0]) / 2, (EE[1] + mE[1]) / 2, (EE[2] + mE[2]) / 2],
        pE = [];
      for (let lE = 0; lE < 3; lE++) {
        const UE = (lE + 1) % 3,
          DE = (lE + 2) % 3;
        for (const qE of [EE[UE], mE[UE]])
          for (const CE of [EE[DE], mE[DE]]) {
            const EE = [0, 0, 0],
              mE = [XE, XE, XE];
            EE[lE] = OE[lE], mE[lE] = uE[lE] + XE, EE[UE] = qE, EE[DE] = CE, pE.push([EE, mE])
          }
      }
      return pE
    }

    function IE(EE, mE, XE) {
      const uE = mE[0][0],
        OE = [],
        pE = [];
      for (const [lE, DE] of mE) UE(OE, pE, [lE[0] - uE[0], lE[1] - uE[1], lE[2] - uE[2]], DE);
      return EE.createGameMesh({
        positions: OE,
        indices: pE
      }, XE, uE)
    }

    function cE(EE, mE, XE, uE) {
      const OE = [],
        pE = [];
      for (const [lE, DE, qE, CE, IE, cE] of mE) UE(OE, pE, [CE + .5, IE + .5, cE + .5], [lE, DE, qE]);
      return EE.createGameMesh({
        positions: OE,
        indices: pE
      }, XE, uE)
    }

    function LE(EE, mE, XE, pE, lE) {
      let [UE, DE, qE] = XE, [CE, IE, cE] = pE;
      const LE = EE.length / 3;
      for (let OE = 4 * lE; OE < 4 * lE + 4; OE++) EE.push(uE[3 * OE] * CE / 2 + UE, uE[3 * OE + 1] * IE / 2 + DE, uE[3 * OE + 2] * cE / 2 + qE);
      for (const uE of OE) mE.push(LE + uE)
    }
  },
  64604: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE
    });
    var uE = XE(64599);
    const OE = 5,
      pE = [0, 0, 0],
      lE = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function UE(EE, mE, XE, UE, DE, qE) {
      let [CE, IE, cE] = UE;
      const LE = (CE + .5 - XE[0]) ** 2 + (IE - XE[1]) ** 2 + (cE + .5 - XE[2]) ** 2;
      let ME = null;
      LE <= qE ** 2 && (pE[0] = CE + .5, pE[1] = IE + DE, pE[2] = cE + .5, ME = mE.projectWorldPosToViewport(pE));
      const eE = null !== ME && ME.x > -OE && ME.x < 100 + OE && ME.y > -OE && ME.y < 100 + OE;
      return (0, uE.h)(EE, !eE), eE ? (lE.x = ME.x, lE.y = ME.y, lE.distSq = LE, lE) : null
    }
  },
  64599: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => pE
    });
    const uE = new WeakMap;

    function OE(EE) {
      let mE = uE.get(EE);
      return mE || (mE = {
        hidden: EE.hidden,
        x: NaN,
        y: NaN
      }, uE.set(EE, mE)), mE
    }

    function pE(EE, mE) {
      const XE = OE(EE);
      XE.hidden !== mE && (XE.hidden = mE, EE.hidden = mE)
    }

    function lE(EE, mE, XE) {
      const uE = OE(EE);
      uE.x === mE && uE.y === XE || (uE.x = mE, uE.y = XE, EE.style.translate = `${mE}vw ${XE}vh`)
    }
  },
  64596: (EE, mE, XE) => {
    XE.d(mE, {
      C: () => cE,
      G: () => eE,
      H: () => PE,
      K: () => OE,
      e: () => CE,
      g: () => DE,
      i: () => JE,
      j: () => qE,
      k: () => UE,
      m: () => lE,
      n: () => pE,
      p: () => LE,
      r: () => bE,
      u: () => HE,
      w: () => yE,
      y: () => TE
    });
    var uE = XE(9784);

    function OE(EE) {
      return Math.floor(EE).toLocaleString("en-US")
    }
    const pE = 2e3,
      lE = .005,
      UE = .001,
      DE = 2,
      qE = "Fluid Tank",
      CE = "Coolant Mixer",
      IE = 144;

    function cE(EE) {
      const mE = EE.split("|")[0];
      return (0, uE.h)(mE) ? mE === uE.d ? "cryo" : "water" : null
    }
    const LE = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      ME = 63;

    function eE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const XE = mE ? function(EE, mE, XE) {
        const uE = LE.findIndex((uE => {
          let [OE, pE, lE] = uE;
          return OE === EE && pE === mE && lE === XE
        }));
        return uE < 0 ? 0 : 1 << uE
      }(mE[0], mE[1], mE[2]) : 0;
      return "maker" === EE ? {
        kind: EE,
        faces: XE
      } : "user" === EE ? {
        kind: EE,
        faces: ME & ~XE
      } : {
        kind: EE,
        faces: ME
      }
    }

    function AE(EE) {
      return "pipe" === EE || "tank" === EE || "maker" === EE
    }

    function PE(EE, mE, XE) {
      return 0 !== (EE.faces & 1 << XE) && 0 !== (mE.faces & 1 << (1 ^ XE)) && (AE(EE.kind) || AE(mE.kind))
    }
    const oE = (EE, mE, XE, uE) => ({
        input: EE,
        inputAmount: uE,
        output: mE,
        outputAmount: XE
      }),
      JE = {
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
          recipes: [oE("Uranium Grit", "Uranium Pellet", 1, 12), oE("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [oE("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: IE,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function TE(EE, mE) {
      return 1e3 * (null !== mE && void 0 !== mE ? mE : 0) / EE.opMs
    }

    function yE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const XE = TE(JE["Coolant Mixer"], IE) * mE;
      return EE <= 0 ? 0 : Math.ceil(EE / XE - 1e-9)
    }
    const bE = "baf2Water",
      HE = "baf2WaterRequest"
  },
  64631: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => jE,
      f: () => TE,
      g: () => JE
    });
    var uE = XE(9704),
      OE = XE(9721),
      pE = XE(9784),
      lE = XE(64596),
      UE = XE(9775);
    const DE = (0, lE.G)("pipe"),
      qE = (0, lE.G)("tank"),
      CE = (0, lE.G)("port"),
      IE = "Reactor Port";

    function cE(EE, mE, XE) {
      const uE = new Set([pE.f, pE.d, IE, ...mE, ...XE, ...EE ? [lE.j] : []]);
      return {
        makers: new Set(mE),
        roots: uE
      }
    }
    const LE = {
        water: cE(!0, ["Condenser"], ["Centrifuge", "Synthesizer", lE.e]),
        cryo: cE(!1, [lE.e], [])
      },
      ME = new Set([...LE.water.roots, ...LE.cryo.roots]),
      eE = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      AE = OE.c.map((EE => eE[EE])),
      PE = AE.map((EE => {
        let [mE, XE, uE] = EE;
        return lE.p.findIndex((EE => {
          let [OE, pE, lE] = EE;
          return OE === mE && pE === XE && lE === uE
        }))
      }));

    function oE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const XE = uE.f[EE],
        OE = null === XE || void 0 === XE ? void 0 : XE.meta.rootName,
        cE = LE[mE];
      if (!OE || !cE.roots.has(OE)) return null;
      if ((0, pE.h)(OE)) return (0, lE.C)(XE.name) === mE ? DE : null;
      if (OE === lE.j) return qE;
      if (OE === IE) return XE.name.endsWith("|Water") ? CE : null;
      const [ME, eE] = UE.e[(XE.meta.rot || 1) - 1];
      return (0, lE.G)(cE.makers.has(OE) ? "maker" : "user", [-ME, 0, -eE])
    }

    function JE(EE, mE, XE, OE) {
      let pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: UE
      } = LE[pE];
      return AE.some(((qE, CE) => {
        var IE, cE;
        let [LE, ME, eE] = qE;
        const AE = EE(mE + LE, XE + ME, OE + eE),
          JE = oE(AE, pE);
        return null !== JE && UE.has(null !== (IE = null === (cE = uE.f[AE]) || void 0 === cE ? void 0 : cE.meta.rootName) && void 0 !== IE ? IE : "") && !(0, lE.H)(DE, JE, PE[CE])
      }))
    }

    function TE(EE) {
      const mE = uE.f[EE];
      return mE ? (0, lE.C)(mE.name) : null
    }
    let yE = null;

    function bE(EE) {
      if (!yE) {
        yE = new Map;
        for (const EE of ["water", "cryo"])
          for (let mE = 0; mE < 64; mE++)
            for (const XE of [!1, !0]) yE.set((0, pE.k)(EE, mE, XE), {
              Oc: EE,
              mask: mE,
              full: XE
            })
      }
      return yE.get(EE)
    }
    const HE = new Map(Array.from({
      length: pE.g + 1
    }, ((EE, mE) => [(0, pE.o)(mE), mE])));

    function hE(EE, mE, XE, OE, pE, lE) {
      return AE.some(((UE, DE) => {
        var qE, CE, IE;
        let [cE, LE, ME] = UE;
        if (0 === (lE >> DE & 1)) return !1;
        const eE = null !== (qE = null === (CE = uE.f[EE(mE + cE, XE + LE, OE + ME)]) || void 0 === CE ? void 0 : CE.name) && void 0 !== qE ? qE : "",
          AE = bE(eE);
        return AE ? AE.Oc === pE && AE.full : (null !== (IE = function(EE) {
          var mE;
          return null !== (mE = HE.get(EE)) && void 0 !== mE ? mE : null
        }(eE)) && void 0 !== IE ? IE : 0) > 0
      }))
    }
    class jE {
      constructor() {
        this.reshapeOffsets = AE
      }
      handles(EE) {
        return null !== TE(EE)
      }
      affects(EE) {
        var mE, XE;
        return ME.has(null !== (mE = null === (XE = uE.f[EE]) || void 0 === XE ? void 0 : XE.meta.rootName) && void 0 !== mE ? mE : "")
      }
      placedBy(EE) {
        var mE;
        return (null === (mE = uE.f[EE]) || void 0 === mE ? void 0 : mE.meta.rootName) === pE.d ? pE.f : null
      }
      shape(EE, mE, XE, OE, UE, qE) {
        var CE, IE, cE;
        const LE = null !== (CE = null === (IE = uE.f[UE]) || void 0 === IE ? void 0 : IE.name) && void 0 !== CE ? CE : "",
          ME = qE || LE !== pE.f ? null !== (cE = (0, lE.C)(LE)) && void 0 !== cE ? cE : "water" : function(EE, mE, XE, uE) {
            return AE.some(((OE, pE) => {
              let [UE, qE, CE] = OE;
              const IE = oE(EE(mE + UE, XE + qE, uE + CE), "cryo");
              return null !== IE && "port" !== IE.kind && (0, lE.H)(DE, IE, PE[pE])
            })) ? "cryo" : "water"
          }(EE, mE, XE, OE),
          eE = function(EE, mE, XE, uE) {
            let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              pE = 0;
            return AE.forEach(((UE, qE) => {
              let [CE, IE, cE] = UE;
              const LE = oE(EE(mE + CE, XE + IE, uE + cE), OE);
              LE && (0, lE.H)(DE, LE, PE[qE]) && (pE |= 1 << qE)
            })), pE
          }(EE, mE, XE, OE, ME),
          JE = qE ? function(EE) {
            var mE;
            return !0 === (null === (mE = bE(EE)) || void 0 === mE ? void 0 : mE.full)
          }(LE) : hE(EE, mE, XE, OE, ME, eE);
        return (0, uE.j)((0, pE.k)(ME, eE, JE))
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);