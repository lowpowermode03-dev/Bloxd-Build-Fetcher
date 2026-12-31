export const id = 232;
export const ids = [232];
export const modules = {
  43370: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => CU,
      e: () => nU,
      g: () => TU,
      j: () => AU,
      k: () => rU,
      l: () => bU
    });
    var EU = aU(40325),
      cU = aU(5128),
      XU = aU(5131),
      dU = aU(13782),
      HU = aU(2010),
      sU = aU(3955),
      hU = aU(76),
      DU = aU(89),
      vU = aU(1455);

    function AU() {
      var UU;
      return (0, HU.e)(cU.h, (0, cU.B)()), (0, vU.jsx)(vU.Fragment, {
        children: null === (UU = (0, cU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function nU(UU) {
      var pU;
      let {
        show: aU
      } = UU;
      (0, HU.e)(cU.h, (0, cU.B)());
      const sU = null === (pU = (0, cU.B)()) || void 0 === pU ? void 0 : pU.menu;
      return (0, hU.useEffect)((() => {
        var UU;
        aU || (null === sU || void 0 === sU || null === (UU = sU.onClose) || void 0 === UU || UU.call(sU), (0, XU.o)())
      }), [aU, sU]), (0, hU.useEffect)((() => aU ? (0, dU.f)(XU.u, XU.h) : void 0), [aU]), (0, vU.jsx)(EU.c, {
        showing: aU,
        globallyUniqueKey: "clientGameMenu",
        children: null === sU || void 0 === sU ? void 0 : sU.content
      })
    }
    const MU = new Map;

    function KU(UU) {
      let pU = MU.get(UU);
      return pU || (pU = new sU.b, MU.set(UU, pU)), pU
    }

    function VU(UU) {
      let {
        placement: pU = "bottom"
      } = UU;
      const aU = (0, hU.useRef)(null);
      return (0, hU.useLayoutEffect)((() => KU(pU).claim(aU.current)), [pU]), (0, vU.jsx)("div", {
        ref: aU,
        id: `clientGameHud-${pU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      return (0, sU.d)(KU(UU))
    }

    function CU(UU) {
      let {
        children: pU,
        placement: aU = "bottom"
      } = UU;
      const EU = bU(aU);
      return EU ? (0, DU.createPortal)(pU, EU) : null
    }
    const rU = new sU.b;

    function TU() {
      const UU = (0, sU.d)(rU);
      return (0, vU.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === UU ? void 0 : {
          "--top-hud-floor": `${UU}px`
        },
        children: (0, vU.jsx)(VU, {
          placement: "topCentre"
        })
      })
    }
  },
  40325: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(7820),
      cU = aU(7807);

    function XU(UU) {
      let {
        children: pU,
        showing: aU,
        globallyUniqueKey: XU,
        alwaysMountChildren: dU = !1,
        doGameplayStartStopOnShow: HU = !0,
        keepsMovement: sU = !1
      } = UU;
      return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
    }
  },
  13782: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => cU
    });
    let EU = null;
    const cU = function(UU) {
        const pU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EU = pU, () => {
          EU === pU && (EU = null)
        }
      },
      XU = () => {
        var UU;
        return null !== (UU = EU) && void 0 !== UU && UU.canCycle() ? EU.cycle : null
      }
  },
  66608: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      e: () => dU,
      f: () => HU,
      g: () => hU,
      i: () => vU,
      j: () => AU,
      l: () => DU
    });
    const EU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      cU = [0, 1, 2, 0, 2, 3],
      XU = [4, 5];

    function dU(UU, pU, aU, EU, cU) {
      for (let dU = 0; dU < 6; dU++) XU.includes(dU) === cU && nU(UU, pU, aU, EU, dU)
    }

    function HU(UU, pU, aU, EU) {
      for (let cU = 0; cU < 6; cU++) nU(UU, pU, aU, EU, cU)
    }

    function sU(UU, pU, aU, EU, cU) {
      for (let XU = 0; XU < 3; XU++) {
        const [dU, sU] = [(XU + 1) % 3, (XU + 2) % 3];
        for (const hU of [-1, 1])
          for (const DU of [-1, 1]) {
            const vU = [aU[0], aU[1], aU[2]];
            vU[dU] += hU * EU[dU] / 2, vU[sU] += DU * EU[sU] / 2;
            const AU = [cU, cU, cU];
            AU[XU] = EU[XU] + cU, HU(UU, pU, vU, AU)
          }
      }
    }

    function hU(UU, pU, aU, XU, dU) {
      for (let HU = 0; HU < 6; HU++)
        for (const sU of [0, 1]) {
          const [hU, DU, vU] = [sU + 2, sU + 1, (sU + 3) % 4], AU = UU.length / 3;
          for (const [pU, cU] of [
              [sU, DU],
              [hU, DU],
              [hU, vU],
              [sU, vU]
            ])
            for (let sU = 0; sU < 3; sU++) {
              const hU = EU[3 * (4 * HU + pU) + sU],
                DU = EU[3 * (4 * HU + cU) + sU];
              UU.push((hU + (DU - hU) * dU) * XU / 2 + aU[sU])
            }
          for (const UU of cU) pU.push(AU + UU)
        }
    }

    function DU(UU, pU, aU) {
      const EU = [pU[0] - UU[0], pU[1] - UU[1], pU[2] - UU[2]],
        cU = [(UU[0] + pU[0]) / 2, (UU[1] + pU[1]) / 2, (UU[2] + pU[2]) / 2],
        XU = [];
      for (let dU = 0; dU < 3; dU++) {
        const HU = (dU + 1) % 3,
          sU = (dU + 2) % 3;
        for (const hU of [UU[HU], pU[HU]])
          for (const DU of [UU[sU], pU[sU]]) {
            const UU = [0, 0, 0],
              pU = [aU, aU, aU];
            UU[dU] = cU[dU], pU[dU] = EU[dU] + aU, UU[HU] = hU, UU[sU] = DU, XU.push([UU, pU])
          }
      }
      return XU
    }

    function vU(UU, pU, aU) {
      const EU = pU[0][0],
        cU = [],
        XU = [];
      for (const [dU, sU] of pU) HU(cU, XU, [dU[0] - EU[0], dU[1] - EU[1], dU[2] - EU[2]], sU);
      return UU.createGameMesh({
        positions: cU,
        indices: XU
      }, aU, EU)
    }

    function AU(UU, pU, aU, EU) {
      const cU = [],
        XU = [];
      for (const [dU, sU, hU, DU, vU, AU] of pU) HU(cU, XU, [DU + .5, vU + .5, AU + .5], [dU, sU, hU]);
      return UU.createGameMesh({
        positions: cU,
        indices: XU
      }, aU, EU)
    }

    function nU(UU, pU, aU, XU, dU) {
      let [HU, sU, hU] = aU, [DU, vU, AU] = XU;
      const nU = UU.length / 3;
      for (let cU = 4 * dU; cU < 4 * dU + 4; cU++) UU.push(EU[3 * cU] * DU / 2 + HU, EU[3 * cU + 1] * vU / 2 + sU, EU[3 * cU + 2] * AU / 2 + hU);
      for (const EU of cU) pU.push(nU + EU)
    }
  },
  66816: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU
    });
    var EU = aU(66812);
    const cU = 5,
      XU = [0, 0, 0],
      dU = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function HU(UU, pU, aU, HU, sU, hU) {
      let [DU, vU, AU] = HU;
      const nU = (DU + .5 - aU[0]) ** 2 + (vU - aU[1]) ** 2 + (AU + .5 - aU[2]) ** 2;
      let MU = null;
      nU <= hU ** 2 && (XU[0] = DU + .5, XU[1] = vU + sU, XU[2] = AU + .5, MU = pU.projectWorldPosToViewport(XU));
      const KU = null !== MU && MU.x > -cU && MU.x < 100 + cU && MU.y > -cU && MU.y < 100 + cU;
      return (0, EU.f)(UU, !KU), KU ? (dU.x = MU.x, dU.y = MU.y, dU.distSq = nU, dU) : null
    }
  },
  66812: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      f: () => XU
    });
    const EU = new WeakMap;

    function cU(UU) {
      let pU = EU.get(UU);
      return pU || (pU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, EU.set(UU, pU)), pU
    }

    function XU(UU, pU) {
      const aU = cU(UU);
      aU.hidden !== pU && (aU.hidden = pU, UU.hidden = pU)
    }

    function dU(UU, pU, aU) {
      const EU = cU(UU);
      EU.x === pU && EU.y === aU || (EU.x = pU, EU.y = aU, UU.style.translate = `${pU}vw ${aU}vh`)
    }
  },
  66810: (UU, pU, aU) => {
    aU.d(pU, {
      C: () => qU,
      D: () => lU,
      E: () => WU,
      H: () => fU,
      L: () => AU,
      M: () => VU,
      P: () => CU,
      Q: () => cU,
      b: () => DU,
      f: () => sU,
      j: () => TU,
      m: () => hU,
      q: () => HU,
      r: () => dU,
      u: () => XU,
      y: () => nU
    });
    var EU = aU(10699);

    function cU(UU) {
      return Math.floor(UU).toLocaleString("en-US")
    }
    const XU = 2e3,
      dU = .005,
      HU = .001,
      sU = 2,
      hU = "Fluid Tank",
      DU = "Coolant Mixer",
      vU = 144;

    function AU(UU) {
      const pU = UU.split("|")[0];
      return (0, EU.m)(pU) ? pU === EU.d ? "cryo" : "water" : null
    }
    const nU = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      MU = 63;

    function KU(UU, pU, aU) {
      const EU = nU.findIndex((EU => {
        let [cU, XU, dU] = EU;
        return cU === UU && XU === pU && dU === aU
      }));
      return EU < 0 ? 0 : 1 << EU
    }

    function VU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aU = pU ? KU(pU[0], pU[1], pU[2]) : 0;
      return "maker" === UU ? {
        kind: UU,
        faces: aU
      } : "user" === UU ? {
        kind: UU,
        faces: MU & ~aU
      } : {
        kind: UU,
        faces: MU
      }
    }

    function bU(UU) {
      return "pipe" === UU || "tank" === UU || "maker" === UU
    }

    function CU(UU, pU, aU) {
      return 0 !== (UU.faces & 1 << aU) && 0 !== (pU.faces & 1 << (1 ^ aU)) && (bU(UU.kind) || bU(pU.kind))
    }
    const rU = (UU, pU, aU, EU) => ({
        input: UU,
        inputAmount: EU,
        output: pU,
        outputAmount: aU
      }),
      TU = {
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
          recipes: [rU("Uranium Grit", "Uranium Pellet", 1, 12), rU("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [rU("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: vU,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function fU(UU, pU) {
      return 1e3 * (null !== pU && void 0 !== pU ? pU : 0) / UU.opMs
    }

    function WU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const aU = fU(TU["Coolant Mixer"], vU) * pU;
      return UU <= 0 ? 0 : Math.ceil(UU / aU - 1e-9)
    }
    const qU = "baf2Water",
      lU = "baf2WaterRequest"
  },
  66834: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => ZU,
      g: () => fU,
      j: () => TU
    });
    var EU = aU(10610),
      cU = aU(10635),
      XU = aU(10699),
      dU = aU(66810),
      HU = aU(10689);
    const sU = (0, dU.M)("pipe"),
      hU = (0, dU.M)("tank"),
      DU = (0, dU.M)("port"),
      vU = "Reactor Port";

    function AU(UU, pU, aU) {
      const EU = new Set([XU.h, XU.d, vU, ...pU, ...aU, ...UU ? [dU.m] : []]);
      return {
        makers: new Set(pU),
        roots: EU
      }
    }
    const nU = {
        water: AU(!0, ["Condenser"], ["Centrifuge", "Synthesizer", dU.b]),
        cryo: AU(!1, [dU.b], [])
      },
      MU = new Set([...nU.water.roots, ...nU.cryo.roots]),
      KU = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      VU = cU.i.map((UU => KU[UU])),
      bU = VU.map((UU => {
        let [pU, aU, EU] = UU;
        return dU.y.findIndex((UU => {
          let [cU, XU, dU] = UU;
          return cU === pU && XU === aU && dU === EU
        }))
      }));

    function CU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const aU = EU.l[UU],
        cU = null === aU || void 0 === aU ? void 0 : aU.meta.rootName,
        AU = nU[pU];
      if (!cU || !AU.roots.has(cU)) return null;
      if ((0, XU.m)(cU)) return (0, dU.L)(aU.name) === pU ? sU : null;
      if (cU === dU.m) return hU;
      if (cU === vU) return aU.name.endsWith("|Water") ? DU : null;
      const [MU, KU] = HU.d[(aU.meta.rot || 1) - 1];
      return (0, dU.M)(AU.makers.has(cU) ? "maker" : "user", [-MU, 0, -KU])
    }

    function rU(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
        XU = 0;
      return VU.forEach(((HU, hU) => {
        let [DU, vU, AU] = HU;
        const nU = CU(UU(pU + DU, aU + vU, EU + AU), cU);
        nU && (0, dU.P)(sU, nU, bU[hU]) && (XU |= 1 << hU)
      })), XU
    }

    function TU(UU, pU, aU, cU) {
      let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: HU
      } = nU[XU];
      return VU.some(((hU, DU) => {
        var vU, AU;
        let [nU, MU, KU] = hU;
        const VU = UU(pU + nU, aU + MU, cU + KU),
          rU = CU(VU, XU);
        return null !== rU && HU.has(null !== (vU = null === (AU = EU.l[VU]) || void 0 === AU ? void 0 : AU.meta.rootName) && void 0 !== vU ? vU : "") && !(0, dU.P)(sU, rU, bU[DU])
      }))
    }

    function fU(UU) {
      const pU = EU.l[UU];
      return pU ? (0, dU.L)(pU.name) : null
    }

    function WU(UU, pU, aU, EU) {
      return VU.some(((cU, XU) => {
        let [HU, hU, DU] = cU;
        const vU = CU(UU(pU + HU, aU + hU, EU + DU), "cryo");
        return null !== vU && "port" !== vU.kind && (0, dU.P)(sU, vU, bU[XU])
      })) ? "cryo" : "water"
    }
    let qU = null;

    function lU(UU) {
      if (!qU) {
        qU = new Map;
        for (const UU of ["water", "cryo"])
          for (let pU = 0; pU < 64; pU++)
            for (const aU of [!1, !0]) qU.set((0, XU.n)(UU, pU, aU), {
              YA: UU,
              mask: pU,
              full: aU
            })
      }
      return qU.get(UU)
    }

    function RU(UU) {
      var pU;
      return !0 === (null === (pU = lU(UU)) || void 0 === pU ? void 0 : pU.full)
    }
    const FU = new Map(Array.from({
      length: XU.l + 1
    }, ((UU, pU) => [(0, XU.p)(pU), pU])));

    function PU(UU) {
      var pU;
      return null !== (pU = FU.get(UU)) && void 0 !== pU ? pU : null
    }

    function IU(UU, pU, aU, cU, XU, dU) {
      return VU.some(((HU, sU) => {
        var hU, DU, vU;
        let [AU, nU, MU] = HU;
        if (0 === (dU >> sU & 1)) return !1;
        const KU = null !== (hU = null === (DU = EU.l[UU(pU + AU, aU + nU, cU + MU)]) || void 0 === DU ? void 0 : DU.name) && void 0 !== hU ? hU : "",
          VU = lU(KU);
        return VU ? VU.YA === XU && VU.full : (null !== (vU = PU(KU)) && void 0 !== vU ? vU : 0) > 0
      }))
    }
    class ZU {
      constructor() {
        this.reshapeOffsets = VU
      }
      handles(UU) {
        return null !== fU(UU)
      }
      affects(UU) {
        var pU, aU;
        return MU.has(null !== (pU = null === (aU = EU.l[UU]) || void 0 === aU ? void 0 : aU.meta.rootName) && void 0 !== pU ? pU : "")
      }
      placedBy(UU) {
        var pU;
        return (null === (pU = EU.l[UU]) || void 0 === pU ? void 0 : pU.meta.rootName) === XU.d ? XU.h : null
      }
      shape(UU, pU, aU, cU, HU, sU) {
        var hU, DU, vU;
        const AU = null !== (hU = null === (DU = EU.l[HU]) || void 0 === DU ? void 0 : DU.name) && void 0 !== hU ? hU : "",
          nU = sU || AU !== XU.h ? null !== (vU = (0, dU.L)(AU)) && void 0 !== vU ? vU : "water" : WU(UU, pU, aU, cU),
          MU = rU(UU, pU, aU, cU, nU),
          KU = sU ? RU(AU) : IU(UU, pU, aU, cU, nU, MU);
        return (0, EU.n)((0, XU.n)(nU, MU, KU))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);