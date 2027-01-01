export const id = 232;
export const ids = [232];
export const modules = {
  43102: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tC,
      e: () => fC,
      g: () => MC,
      i: () => SC,
      m: () => nC,
      o: () => UC,
      q: () => JC
    });
    var IC = zC(40037),
      wC = zC(5129),
      cC = zC(5138),
      gC = zC(13789),
      yC = zC(1981),
      kC = zC(3981),
      GC = zC(81),
      vC = zC(98),
      pC = zC(1449);

    function nC() {
      var CC;
      return (0, yC.g)(wC.f, (0, wC.C)()), (0, pC.jsx)(pC.Fragment, {
        children: null === (CC = (0, wC.C)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function MC(CC) {
      var FC;
      let {
        show: zC
      } = CC;
      (0, yC.g)(wC.f, (0, wC.C)());
      const kC = null === (FC = (0, wC.C)()) || void 0 === FC ? void 0 : FC.menu;
      return (0, GC.useEffect)((() => {
        var CC;
        zC || (null === kC || void 0 === kC || null === (CC = kC.onClose) || void 0 === CC || CC.call(kC), (0, cC.m)())
      }), [zC, kC]), (0, GC.useEffect)((() => zC ? (0, gC.g)(cC.q, cC.d) : void 0), [zC]), (0, pC.jsx)(IC.e, {
        showing: zC,
        globallyUniqueKey: "clientGameMenu",
        children: null === kC || void 0 === kC ? void 0 : kC.content
      })
    }
    const NC = new Map;

    function iC(CC) {
      let FC = NC.get(CC);
      return FC || (FC = new kC.e, NC.set(CC, FC)), FC
    }

    function tC(CC) {
      let {
        placement: FC = "bottom"
      } = CC;
      const zC = (0, GC.useRef)(null);
      return (0, GC.useLayoutEffect)((() => iC(FC).claim(zC.current)), [FC]), (0, pC.jsx)("div", {
        ref: zC,
        id: `clientGameHud-${FC}`,
        style: {
          display: "contents"
        }
      })
    }

    function JC(CC) {
      return (0, kC.f)(iC(CC))
    }

    function fC(CC) {
      let {
        children: FC,
        placement: zC = "bottom"
      } = CC;
      const IC = JC(zC);
      return IC ? (0, vC.createPortal)(FC, IC) : null
    }
    const UC = new kC.e;

    function SC() {
      const CC = (0, kC.f)(UC);
      return (0, pC.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === CC ? void 0 : {
          "--top-hud-floor": `${CC}px`
        },
        children: (0, pC.jsx)(tC, {
          placement: "topCentre"
        })
      })
    }
  },
  40037: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC = zC(7843),
      wC = zC(7833);

    function cC(CC) {
      let {
        children: FC,
        showing: zC,
        globallyUniqueKey: cC,
        alwaysMountChildren: gC = !1,
        doGameplayStartStopOnShow: yC = !0,
        keepsMovement: kC = !1
      } = CC;
      return (0, wC.b)(!0, zC, cC, kC), (0, IC.d)(yC, zC), zC || gC ? FC : null
    }
  },
  13789: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => wC
    });
    let IC = null;
    const wC = function(CC) {
        const FC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return IC = FC, () => {
          IC === FC && (IC = null)
        }
      },
      cC = () => {
        var CC;
        return null !== (CC = IC) && void 0 !== CC && CC.canCycle() ? IC.cycle : null
      }
  },
  65940: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => gC,
      h: () => yC,
      l: () => GC,
      o: () => pC,
      s: () => nC,
      u: () => vC
    });
    const IC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      wC = [0, 1, 2, 0, 2, 3],
      cC = [4, 5];

    function gC(CC, FC, zC, IC, wC) {
      for (let gC = 0; gC < 6; gC++) cC.includes(gC) === wC && MC(CC, FC, zC, IC, gC)
    }

    function yC(CC, FC, zC, IC) {
      for (let wC = 0; wC < 6; wC++) MC(CC, FC, zC, IC, wC)
    }

    function kC(CC, FC, zC, IC, wC) {
      for (let cC = 0; cC < 3; cC++) {
        const [gC, kC] = [(cC + 1) % 3, (cC + 2) % 3];
        for (const GC of [-1, 1])
          for (const vC of [-1, 1]) {
            const pC = [zC[0], zC[1], zC[2]];
            pC[gC] += GC * IC[gC] / 2, pC[kC] += vC * IC[kC] / 2;
            const nC = [wC, wC, wC];
            nC[cC] = IC[cC] + wC, yC(CC, FC, pC, nC)
          }
      }
    }

    function GC(CC, FC, zC, cC, gC) {
      for (let yC = 0; yC < 6; yC++)
        for (const kC of [0, 1]) {
          const [GC, vC, pC] = [kC + 2, kC + 1, (kC + 3) % 4], nC = CC.length / 3;
          for (const [FC, wC] of [
              [kC, vC],
              [GC, vC],
              [GC, pC],
              [kC, pC]
            ])
            for (let kC = 0; kC < 3; kC++) {
              const GC = IC[3 * (4 * yC + FC) + kC],
                vC = IC[3 * (4 * yC + wC) + kC];
              CC.push((GC + (vC - GC) * gC) * cC / 2 + zC[kC])
            }
          for (const CC of wC) FC.push(nC + CC)
        }
    }

    function vC(CC, FC, zC) {
      const IC = [FC[0] - CC[0], FC[1] - CC[1], FC[2] - CC[2]],
        wC = [(CC[0] + FC[0]) / 2, (CC[1] + FC[1]) / 2, (CC[2] + FC[2]) / 2],
        cC = [];
      for (let gC = 0; gC < 3; gC++) {
        const yC = (gC + 1) % 3,
          kC = (gC + 2) % 3;
        for (const GC of [CC[yC], FC[yC]])
          for (const vC of [CC[kC], FC[kC]]) {
            const CC = [0, 0, 0],
              FC = [zC, zC, zC];
            CC[gC] = wC[gC], FC[gC] = IC[gC] + zC, CC[yC] = GC, CC[kC] = vC, cC.push([CC, FC])
          }
      }
      return cC
    }

    function pC(CC, FC, zC) {
      const IC = FC[0][0],
        wC = [],
        cC = [];
      for (const [gC, kC] of FC) yC(wC, cC, [gC[0] - IC[0], gC[1] - IC[1], gC[2] - IC[2]], kC);
      return CC.createGameMesh({
        positions: wC,
        indices: cC
      }, zC, IC)
    }

    function nC(CC, FC, zC, IC) {
      const wC = [],
        cC = [];
      for (const [gC, kC, GC, vC, pC, nC] of FC) yC(wC, cC, [vC + .5, pC + .5, nC + .5], [gC, kC, GC]);
      return CC.createGameMesh({
        positions: wC,
        indices: cC
      }, zC, IC)
    }

    function MC(CC, FC, zC, cC, gC) {
      let [yC, kC, GC] = zC, [vC, pC, nC] = cC;
      const MC = CC.length / 3;
      for (let wC = 4 * gC; wC < 4 * gC + 4; wC++) CC.push(IC[3 * wC] * vC / 2 + yC, IC[3 * wC + 1] * pC / 2 + kC, IC[3 * wC + 2] * nC / 2 + GC);
      for (const IC of wC) FC.push(MC + IC)
    }
  },
  66149: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => yC
    });
    var IC = zC(66143);
    const wC = 5,
      cC = [0, 0, 0],
      gC = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function yC(CC, FC, zC, yC, kC, GC) {
      let [vC, pC, nC] = yC;
      const MC = (vC + .5 - zC[0]) ** 2 + (pC - zC[1]) ** 2 + (nC + .5 - zC[2]) ** 2;
      let NC = null;
      MC <= GC ** 2 && (cC[0] = vC + .5, cC[1] = pC + kC, cC[2] = nC + .5, NC = FC.projectWorldPosToViewport(cC));
      const iC = null !== NC && NC.x > -wC && NC.x < 100 + wC && NC.y > -wC && NC.y < 100 + wC;
      return (0, IC.c)(CC, !iC), iC ? (gC.x = NC.x, gC.y = NC.y, gC.distSq = MC, gC) : null
    }
  },
  66143: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => cC
    });
    const IC = new WeakMap;

    function wC(CC) {
      let FC = IC.get(CC);
      return FC || (FC = {
        hidden: CC.hidden,
        x: NaN,
        y: NaN
      }, IC.set(CC, FC)), FC
    }

    function cC(CC, FC) {
      const zC = wC(CC);
      zC.hidden !== FC && (zC.hidden = FC, CC.hidden = FC)
    }

    function gC(CC, FC, zC) {
      const IC = wC(CC);
      IC.x === FC && IC.y === zC || (IC.x = FC, IC.y = zC, CC.style.translate = `${FC}vw ${zC}vh`)
    }
  },
  66139: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => VC,
      B: () => aC,
      E: () => WC,
      G: () => PC,
      J: () => nC,
      M: () => tC,
      Q: () => fC,
      T: () => wC,
      d: () => vC,
      h: () => kC,
      l: () => SC,
      m: () => GC,
      p: () => yC,
      r: () => gC,
      t: () => cC,
      x: () => MC
    });
    var IC = zC(10784);

    function wC(CC) {
      return Math.floor(CC).toLocaleString("en-US")
    }
    const cC = 2e3,
      gC = .005,
      yC = .001,
      kC = 2,
      GC = "Fluid Tank",
      vC = "Coolant Mixer",
      pC = 144;

    function nC(CC) {
      const FC = CC.split("|")[0];
      return (0, IC.l)(FC) ? FC === IC.c ? "cryo" : "water" : null
    }
    const MC = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      NC = 63;

    function iC(CC, FC, zC) {
      const IC = MC.findIndex((IC => {
        let [wC, cC, gC] = IC;
        return wC === CC && cC === FC && gC === zC
      }));
      return IC < 0 ? 0 : 1 << IC
    }

    function tC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const zC = FC ? iC(FC[0], FC[1], FC[2]) : 0;
      return "maker" === CC ? {
        kind: CC,
        faces: zC
      } : "user" === CC ? {
        kind: CC,
        faces: NC & ~zC
      } : {
        kind: CC,
        faces: NC
      }
    }

    function JC(CC) {
      return "pipe" === CC || "tank" === CC || "maker" === CC
    }

    function fC(CC, FC, zC) {
      return 0 !== (CC.faces & 1 << zC) && 0 !== (FC.faces & 1 << (1 ^ zC)) && (JC(CC.kind) || JC(FC.kind))
    }
    const UC = (CC, FC, zC, IC) => ({
        input: CC,
        inputAmount: IC,
        output: FC,
        outputAmount: zC
      }),
      SC = {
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
          recipes: [UC("Uranium Grit", "Uranium Pellet", 1, 12), UC("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [UC("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: pC,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function PC(CC, FC) {
      return 1e3 * (null !== FC && void 0 !== FC ? FC : 0) / CC.opMs
    }

    function WC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const zC = PC(SC["Coolant Mixer"], pC) * FC;
      return CC <= 0 ? 0 : Math.ceil(CC / zC - 1e-9)
    }
    const VC = "baf2Water",
      aC = "baf2WaterRequest"
  },
  66169: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => xC,
      h: () => PC,
      i: () => SC
    });
    var IC = zC(10683),
      wC = zC(10704),
      cC = zC(10784),
      gC = zC(66139),
      yC = zC(10768);
    const kC = (0, gC.M)("pipe"),
      GC = (0, gC.M)("tank"),
      vC = (0, gC.M)("port"),
      pC = "Reactor Port";

    function nC(CC, FC, zC) {
      const IC = new Set([cC.f, cC.c, pC, ...FC, ...zC, ...CC ? [gC.m] : []]);
      return {
        makers: new Set(FC),
        roots: IC
      }
    }
    const MC = {
        water: nC(!0, ["Condenser"], ["Centrifuge", "Synthesizer", gC.d]),
        cryo: nC(!1, [gC.d], [])
      },
      NC = new Set([...MC.water.roots, ...MC.cryo.roots]),
      iC = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      tC = wC.f.map((CC => iC[CC])),
      JC = tC.map((CC => {
        let [FC, zC, IC] = CC;
        return gC.x.findIndex((CC => {
          let [wC, cC, gC] = CC;
          return wC === FC && cC === zC && gC === IC
        }))
      }));

    function fC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const zC = IC.h[CC],
        wC = null === zC || void 0 === zC ? void 0 : zC.meta.rootName,
        nC = MC[FC];
      if (!wC || !nC.roots.has(wC)) return null;
      if ((0, cC.l)(wC)) return (0, gC.J)(zC.name) === FC ? kC : null;
      if (wC === gC.m) return GC;
      if (wC === pC) return zC.name.endsWith("|Water") ? vC : null;
      const [NC, iC] = yC.c[(zC.meta.rot || 1) - 1];
      return (0, gC.M)(nC.makers.has(wC) ? "maker" : "user", [-NC, 0, -iC])
    }

    function UC(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
        cC = 0;
      return tC.forEach(((yC, GC) => {
        let [vC, pC, nC] = yC;
        const MC = fC(CC(FC + vC, zC + pC, IC + nC), wC);
        MC && (0, gC.Q)(kC, MC, JC[GC]) && (cC |= 1 << GC)
      })), cC
    }

    function SC(CC, FC, zC, wC) {
      let cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: yC
      } = MC[cC];
      return tC.some(((GC, vC) => {
        var pC, nC;
        let [MC, NC, iC] = GC;
        const tC = CC(FC + MC, zC + NC, wC + iC),
          UC = fC(tC, cC);
        return null !== UC && yC.has(null !== (pC = null === (nC = IC.h[tC]) || void 0 === nC ? void 0 : nC.meta.rootName) && void 0 !== pC ? pC : "") && !(0, gC.Q)(kC, UC, JC[vC])
      }))
    }

    function PC(CC) {
      const FC = IC.h[CC];
      return FC ? (0, gC.J)(FC.name) : null
    }

    function WC(CC, FC, zC, IC) {
      return tC.some(((wC, cC) => {
        let [yC, GC, vC] = wC;
        const pC = fC(CC(FC + yC, zC + GC, IC + vC), "cryo");
        return null !== pC && "port" !== pC.kind && (0, gC.Q)(kC, pC, JC[cC])
      })) ? "cryo" : "water"
    }
    let VC = null;

    function aC(CC) {
      if (!VC) {
        VC = new Map;
        for (const CC of ["water", "cryo"])
          for (let FC = 0; FC < 64; FC++)
            for (const zC of [!1, !0]) VC.set((0, cC.o)(CC, FC, zC), {
              dn: CC,
              mask: FC,
              full: zC
            })
      }
      return VC.get(CC)
    }

    function HC(CC) {
      var FC;
      return !0 === (null === (FC = aC(CC)) || void 0 === FC ? void 0 : FC.full)
    }
    const RC = new Map(Array.from({
      length: cC.h + 1
    }, ((CC, FC) => [(0, cC.r)(FC), FC])));

    function OC(CC) {
      var FC;
      return null !== (FC = RC.get(CC)) && void 0 !== FC ? FC : null
    }

    function bC(CC, FC, zC, wC, cC, gC) {
      return tC.some(((yC, kC) => {
        var GC, vC, pC;
        let [nC, MC, NC] = yC;
        if (0 === (gC >> kC & 1)) return !1;
        const iC = null !== (GC = null === (vC = IC.h[CC(FC + nC, zC + MC, wC + NC)]) || void 0 === vC ? void 0 : vC.name) && void 0 !== GC ? GC : "",
          tC = aC(iC);
        return tC ? tC.dn === cC && tC.full : (null !== (pC = OC(iC)) && void 0 !== pC ? pC : 0) > 0
      }))
    }
    class xC {
      constructor() {
        this.reshapeOffsets = tC
      }
      handles(CC) {
        return null !== PC(CC)
      }
      affects(CC) {
        var FC, zC;
        return NC.has(null !== (FC = null === (zC = IC.h[CC]) || void 0 === zC ? void 0 : zC.meta.rootName) && void 0 !== FC ? FC : "")
      }
      placedBy(CC) {
        var FC;
        return (null === (FC = IC.h[CC]) || void 0 === FC ? void 0 : FC.meta.rootName) === cC.c ? cC.f : null
      }
      shape(CC, FC, zC, wC, yC, kC) {
        var GC, vC, pC;
        const nC = null !== (GC = null === (vC = IC.h[yC]) || void 0 === vC ? void 0 : vC.name) && void 0 !== GC ? GC : "",
          MC = kC || nC !== cC.f ? null !== (pC = (0, gC.J)(nC)) && void 0 !== pC ? pC : "water" : WC(CC, FC, zC, wC),
          NC = UC(CC, FC, zC, wC, MC),
          iC = kC ? HC(nC) : bC(CC, FC, zC, wC, MC, NC);
        return (0, IC.j)((0, cC.o)(MC, NC, iC))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);