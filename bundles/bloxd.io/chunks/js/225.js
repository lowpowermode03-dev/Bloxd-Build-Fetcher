export const id = 225;
export const ids = [225];
export const modules = {
  42367: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      f: () => YV,
      i: () => LV,
      m: () => oV,
      o: () => MV,
      q: () => wV,
      t: () => gV
    });
    var kV = FV(39246),
      iV = FV(4327),
      lV = FV(4334),
      fV = FV(12809),
      KV = FV(1966),
      yV = FV(6679),
      IV = FV(76),
      dV = FV(89),
      XV = FV(1444);

    function MV() {
      var VV;
      return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
        children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function LV(VV) {
      var GV;
      let {
        show: FV
      } = VV;
      (0, KV.f)(iV.d, (0, iV.A)());
      const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
      return (0, IV.useEffect)((() => {
        var VV;
        FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
      }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
        showing: FV,
        globallyUniqueKey: "clientGameMenu",
        children: null === yV || void 0 === yV ? void 0 : yV.content
      })
    }
    const jV = new Map;

    function RV(VV) {
      let GV = jV.get(VV);
      return GV || (GV = new yV.b, jV.set(VV, GV)), GV
    }

    function eV(VV) {
      let {
        placement: GV = "bottom"
      } = VV;
      const FV = (0, IV.useRef)(null);
      return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
        ref: FV,
        id: `clientGameHud-${GV}`,
        style: {
          display: "contents"
        }
      })
    }

    function gV(VV) {
      return (0, yV.f)(RV(VV))
    }

    function YV(VV) {
      let {
        children: GV,
        placement: FV = "bottom"
      } = VV;
      const kV = gV(FV);
      return kV ? (0, dV.createPortal)(GV, kV) : null
    }
    const wV = new yV.b;

    function oV() {
      const VV = (0, yV.f)(wV);
      return (0, XV.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === VV ? void 0 : {
          "--top-hud-floor": `${VV}px`
        },
        children: (0, XV.jsx)(eV, {
          placement: "topCentre"
        })
      })
    }
  },
  39246: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV
    });
    var kV = FV(7025),
      iV = FV(7008);

    function lV(VV) {
      let {
        children: GV,
        showing: FV,
        globallyUniqueKey: lV,
        alwaysMountChildren: fV = !1,
        doGameplayStartStopOnShow: KV = !0,
        keepsMovement: yV = !1
      } = VV;
      return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
    }
  },
  12809: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      h: () => iV
    });
    let kV = null;
    const iV = function(VV) {
        const GV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kV = GV, () => {
          kV === GV && (kV = null)
        }
      },
      lV = () => {
        var VV;
        return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
      }
  },
  65217: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV,
      g: () => fV,
      j: () => KV,
      l: () => IV,
      m: () => XV,
      p: () => MV,
      r: () => dV
    });
    const kV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      iV = [0, 1, 2, 0, 2, 3],
      lV = [4, 5];

    function fV(VV, GV, FV, kV, iV) {
      for (let fV = 0; fV < 6; fV++) lV.includes(fV) === iV && LV(VV, GV, FV, kV, fV)
    }

    function KV(VV, GV, FV, kV) {
      for (let iV = 0; iV < 6; iV++) LV(VV, GV, FV, kV, iV)
    }

    function yV(VV, GV, FV, kV, iV) {
      for (let lV = 0; lV < 3; lV++) {
        const [fV, yV] = [(lV + 1) % 3, (lV + 2) % 3];
        for (const IV of [-1, 1])
          for (const dV of [-1, 1]) {
            const XV = [FV[0], FV[1], FV[2]];
            XV[fV] += IV * kV[fV] / 2, XV[yV] += dV * kV[yV] / 2;
            const MV = [iV, iV, iV];
            MV[lV] = kV[lV] + iV, KV(VV, GV, XV, MV)
          }
      }
    }

    function IV(VV, GV, FV, lV, fV) {
      for (let KV = 0; KV < 6; KV++)
        for (const yV of [0, 1]) {
          const [IV, dV, XV] = [yV + 2, yV + 1, (yV + 3) % 4], MV = VV.length / 3;
          for (const [GV, iV] of [
              [yV, dV],
              [IV, dV],
              [IV, XV],
              [yV, XV]
            ])
            for (let yV = 0; yV < 3; yV++) {
              const IV = kV[3 * (4 * KV + GV) + yV],
                dV = kV[3 * (4 * KV + iV) + yV];
              VV.push((IV + (dV - IV) * fV) * lV / 2 + FV[yV])
            }
          for (const VV of iV) GV.push(MV + VV)
        }
    }

    function dV(VV, GV, FV) {
      const kV = [GV[0] - VV[0], GV[1] - VV[1], GV[2] - VV[2]],
        iV = [(VV[0] + GV[0]) / 2, (VV[1] + GV[1]) / 2, (VV[2] + GV[2]) / 2],
        lV = [];
      for (let fV = 0; fV < 3; fV++) {
        const KV = (fV + 1) % 3,
          yV = (fV + 2) % 3;
        for (const IV of [VV[KV], GV[KV]])
          for (const dV of [VV[yV], GV[yV]]) {
            const VV = [0, 0, 0],
              GV = [FV, FV, FV];
            VV[fV] = iV[fV], GV[fV] = kV[fV] + FV, VV[KV] = IV, VV[yV] = dV, lV.push([VV, GV])
          }
      }
      return lV
    }

    function XV(VV, GV, FV) {
      const kV = GV[0][0],
        iV = [],
        lV = [];
      for (const [fV, yV] of GV) KV(iV, lV, [fV[0] - kV[0], fV[1] - kV[1], fV[2] - kV[2]], yV);
      return VV.createGameMesh({
        positions: iV,
        indices: lV
      }, FV, kV)
    }

    function MV(VV, GV, FV, kV) {
      const iV = [],
        lV = [];
      for (const [fV, yV, IV, dV, XV, MV] of GV) KV(iV, lV, [dV + .5, XV + .5, MV + .5], [fV, yV, IV]);
      return VV.createGameMesh({
        positions: iV,
        indices: lV
      }, FV, kV)
    }

    function LV(VV, GV, FV, lV, fV) {
      let [KV, yV, IV] = FV, [dV, XV, MV] = lV;
      const LV = VV.length / 3;
      for (let iV = 4 * fV; iV < 4 * fV + 4; iV++) VV.push(kV[3 * iV] * dV / 2 + KV, kV[3 * iV + 1] * XV / 2 + yV, kV[3 * iV + 2] * MV / 2 + IV);
      for (const kV of iV) GV.push(LV + kV)
    }
  },
  65376: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV
    });
    var kV = FV(65374);
    const iV = 5,
      lV = [0, 0, 0],
      fV = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function KV(VV, GV, FV, KV, yV, IV) {
      let [dV, XV, MV] = KV;
      const LV = (dV + .5 - FV[0]) ** 2 + (XV - FV[1]) ** 2 + (MV + .5 - FV[2]) ** 2;
      let jV = null;
      LV <= IV ** 2 && (lV[0] = dV + .5, lV[1] = XV + yV, lV[2] = MV + .5, jV = GV.projectWorldPosToViewport(lV));
      const RV = null !== jV && jV.x > -iV && jV.x < 100 + iV && jV.y > -iV && jV.y < 100 + iV;
      return (0, kV.f)(VV, !RV), RV ? (fV.x = jV.x, fV.y = jV.y, fV.distSq = LV, fV) : null
    }
  },
  65374: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      f: () => lV
    });
    const kV = new WeakMap;

    function iV(VV) {
      let GV = kV.get(VV);
      return GV || (GV = {
        hidden: VV.hidden,
        x: NaN,
        y: NaN
      }, kV.set(VV, GV)), GV
    }

    function lV(VV, GV) {
      const FV = iV(VV);
      FV.hidden !== GV && (FV.hidden = GV, VV.hidden = GV)
    }

    function fV(VV, GV, FV) {
      const kV = iV(VV);
      kV.x === GV && kV.y === FV || (kV.x = GV, kV.y = FV, VV.style.translate = `${GV}vw ${FV}vh`)
    }
  },
  65365: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => tV,
      B: () => qV,
      C: () => OV,
      D: () => oV,
      F: () => MV,
      I: () => RV,
      K: () => gV,
      M: () => iV,
      d: () => dV,
      h: () => yV,
      k: () => wV,
      o: () => IV,
      p: () => KV,
      q: () => fV,
      t: () => lV,
      x: () => LV
    });
    var kV = FV(9879);

    function iV(VV) {
      return Math.floor(VV).toLocaleString("en-US")
    }
    const lV = 2e3,
      fV = .005,
      KV = .001,
      yV = 2,
      IV = "Fluid Tank",
      dV = "Coolant Mixer",
      XV = 144;

    function MV(VV) {
      const GV = VV.split("|")[0];
      return (0, kV.g)(GV) ? GV === kV.b ? "cryo" : "water" : null
    }
    const LV = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      jV = 63;

    function RV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const FV = GV ? function(VV, GV, FV) {
        const kV = LV.findIndex((kV => {
          let [iV, lV, fV] = kV;
          return iV === VV && lV === GV && fV === FV
        }));
        return kV < 0 ? 0 : 1 << kV
      }(GV[0], GV[1], GV[2]) : 0;
      return "maker" === VV ? {
        kind: VV,
        faces: FV
      } : "user" === VV ? {
        kind: VV,
        faces: jV & ~FV
      } : {
        kind: VV,
        faces: jV
      }
    }

    function eV(VV) {
      return "pipe" === VV || "tank" === VV || "maker" === VV
    }

    function gV(VV, GV, FV) {
      return 0 !== (VV.faces & 1 << FV) && 0 !== (GV.faces & 1 << (1 ^ FV)) && (eV(VV.kind) || eV(GV.kind))
    }
    const YV = (VV, GV, FV, kV) => ({
        input: VV,
        inputAmount: kV,
        output: GV,
        outputAmount: FV
      }),
      wV = {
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
          recipes: [YV("Uranium Grit", "Uranium Pellet", 1, 12), YV("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [YV("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: XV,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function oV(VV, GV) {
      return 1e3 * (null !== GV && void 0 !== GV ? GV : 0) / VV.opMs
    }

    function OV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FV = oV(wV["Coolant Mixer"], XV) * GV;
      return VV <= 0 ? 0 : Math.ceil(VV / FV - 1e-9)
    }
    const tV = "baf2Water",
      qV = "baf2WaterRequest"
  },
  65395: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => TV,
      e: () => oV,
      h: () => wV
    });
    var kV = FV(9799),
      iV = FV(9826),
      lV = FV(9879),
      fV = FV(65365),
      KV = FV(9872);
    const yV = (0, fV.I)("pipe"),
      IV = (0, fV.I)("tank"),
      dV = (0, fV.I)("port"),
      XV = "Reactor Port";

    function MV(VV, GV, FV) {
      const kV = new Set([lV.d, lV.b, XV, ...GV, ...FV, ...VV ? [fV.o] : []]);
      return {
        makers: new Set(GV),
        roots: kV
      }
    }
    const LV = {
        water: MV(!0, ["Condenser"], ["Centrifuge", "Synthesizer", fV.d]),
        cryo: MV(!1, [fV.d], [])
      },
      jV = new Set([...LV.water.roots, ...LV.cryo.roots]),
      RV = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      eV = iV.e.map((VV => RV[VV])),
      gV = eV.map((VV => {
        let [GV, FV, kV] = VV;
        return fV.x.findIndex((VV => {
          let [iV, lV, fV] = VV;
          return iV === GV && lV === FV && fV === kV
        }))
      }));

    function YV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const FV = kV.l[VV],
        iV = null === FV || void 0 === FV ? void 0 : FV.meta.rootName,
        MV = LV[GV];
      if (!iV || !MV.roots.has(iV)) return null;
      if ((0, lV.g)(iV)) return (0, fV.F)(FV.name) === GV ? yV : null;
      if (iV === fV.o) return IV;
      if (iV === XV) return FV.name.endsWith("|Water") ? dV : null;
      const [jV, RV] = KV.g[(FV.meta.rot || 1) - 1];
      return (0, fV.I)(MV.makers.has(iV) ? "maker" : "user", [-jV, 0, -RV])
    }

    function wV(VV, GV, FV, iV) {
      let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: KV
      } = LV[lV];
      return eV.some(((IV, dV) => {
        var XV, MV;
        let [LV, jV, RV] = IV;
        const eV = VV(GV + LV, FV + jV, iV + RV),
          wV = YV(eV, lV);
        return null !== wV && KV.has(null !== (XV = null === (MV = kV.l[eV]) || void 0 === MV ? void 0 : MV.meta.rootName) && void 0 !== XV ? XV : "") && !(0, fV.K)(yV, wV, gV[dV])
      }))
    }

    function oV(VV) {
      const GV = kV.l[VV];
      return GV ? (0, fV.F)(GV.name) : null
    }
    let OV = null;

    function tV(VV) {
      if (!OV) {
        OV = new Map;
        for (const VV of ["water", "cryo"])
          for (let GV = 0; GV < 64; GV++)
            for (const FV of [!1, !0]) OV.set((0, lV.h)(VV, GV, FV), {
              gM: VV,
              mask: GV,
              full: FV
            })
      }
      return OV.get(VV)
    }
    const qV = new Map(Array.from({
      length: lV.f + 1
    }, ((VV, GV) => [(0, lV.k)(GV), GV])));

    function AV(VV, GV, FV, iV, lV, fV) {
      return eV.some(((KV, yV) => {
        var IV, dV, XV;
        let [MV, LV, jV] = KV;
        if (0 === (fV >> yV & 1)) return !1;
        const RV = null !== (IV = null === (dV = kV.l[VV(GV + MV, FV + LV, iV + jV)]) || void 0 === dV ? void 0 : dV.name) && void 0 !== IV ? IV : "",
          eV = tV(RV);
        return eV ? eV.gM === lV && eV.full : (null !== (XV = function(VV) {
          var GV;
          return null !== (GV = qV.get(VV)) && void 0 !== GV ? GV : null
        }(RV)) && void 0 !== XV ? XV : 0) > 0
      }))
    }
    class TV {
      constructor() {
        this.reshapeOffsets = eV
      }
      handles(VV) {
        return null !== oV(VV)
      }
      affects(VV) {
        var GV, FV;
        return jV.has(null !== (GV = null === (FV = kV.l[VV]) || void 0 === FV ? void 0 : FV.meta.rootName) && void 0 !== GV ? GV : "")
      }
      placedBy(VV) {
        var GV;
        return (null === (GV = kV.l[VV]) || void 0 === GV ? void 0 : GV.meta.rootName) === lV.b ? lV.d : null
      }
      shape(VV, GV, FV, iV, KV, IV) {
        var dV, XV, MV;
        const LV = null !== (dV = null === (XV = kV.l[KV]) || void 0 === XV ? void 0 : XV.name) && void 0 !== dV ? dV : "",
          jV = IV || LV !== lV.d ? null !== (MV = (0, fV.F)(LV)) && void 0 !== MV ? MV : "water" : function(VV, GV, FV, kV) {
            return eV.some(((iV, lV) => {
              let [KV, IV, dV] = iV;
              const XV = YV(VV(GV + KV, FV + IV, kV + dV), "cryo");
              return null !== XV && "port" !== XV.kind && (0, fV.K)(yV, XV, gV[lV])
            })) ? "cryo" : "water"
          }(VV, GV, FV, iV),
          RV = function(VV, GV, FV, kV) {
            let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              lV = 0;
            return eV.forEach(((KV, IV) => {
              let [dV, XV, MV] = KV;
              const LV = YV(VV(GV + dV, FV + XV, kV + MV), iV);
              LV && (0, fV.K)(yV, LV, gV[IV]) && (lV |= 1 << IV)
            })), lV
          }(VV, GV, FV, iV, jV),
          wV = IV ? function(VV) {
            var GV;
            return !0 === (null === (GV = tV(VV)) || void 0 === GV ? void 0 : GV.full)
          }(LV) : AV(VV, GV, FV, iV, jV, RV);
        return (0, kV.n)((0, lV.h)(jV, RV, wV))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);