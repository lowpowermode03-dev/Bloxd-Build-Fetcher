export const id = 228;
export const ids = [228];
export const modules = {
  42900: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => qZ,
      e: () => hZ,
      g: () => KZ,
      i: () => nZ,
      l: () => CZ,
      o: () => oZ,
      q: () => zZ
    });
    var aZ = QZ(39794),
      sZ = QZ(4607),
      GZ = QZ(4610),
      pZ = QZ(13327),
      yZ = QZ(1900),
      rZ = QZ(7099),
      NZ = QZ(74),
      gZ = QZ(92),
      IZ = QZ(1395);

    function CZ() {
      var ZZ;
      return (0, yZ.k)(sZ.d, (0, sZ.u)()), (0, IZ.jsx)(IZ.Fragment, {
        children: null === (ZZ = (0, sZ.u)()) || void 0 === ZZ ? void 0 : ZZ.content
      })
    }

    function KZ(ZZ) {
      var fZ;
      let {
        show: QZ
      } = ZZ;
      (0, yZ.k)(sZ.d, (0, sZ.u)());
      const rZ = null === (fZ = (0, sZ.u)()) || void 0 === fZ ? void 0 : fZ.menu;
      return (0, NZ.useEffect)((() => {
        var ZZ;
        QZ || (null === rZ || void 0 === rZ || null === (ZZ = rZ.onClose) || void 0 === ZZ || ZZ.call(rZ), (0, GZ.o)())
      }), [QZ, rZ]), (0, NZ.useEffect)((() => QZ ? (0, pZ.e)(GZ.v, GZ.e) : void 0), [QZ]), (0, IZ.jsx)(aZ.b, {
        showing: QZ,
        globallyUniqueKey: "clientGameMenu",
        children: null === rZ || void 0 === rZ ? void 0 : rZ.content
      })
    }
    const vZ = new Map;

    function uZ(ZZ) {
      let fZ = vZ.get(ZZ);
      return fZ || (fZ = new rZ.c, vZ.set(ZZ, fZ)), fZ
    }

    function qZ(ZZ) {
      let {
        placement: fZ = "bottom"
      } = ZZ;
      const QZ = (0, NZ.useRef)(null);
      return (0, NZ.useLayoutEffect)((() => uZ(fZ).claim(QZ.current)), [fZ]), (0, IZ.jsx)("div", {
        ref: QZ,
        id: `clientGameHud-${fZ}`,
        style: {
          display: "contents"
        }
      })
    }

    function zZ(ZZ) {
      return (0, rZ.d)(uZ(ZZ))
    }

    function hZ(ZZ) {
      let {
        children: fZ,
        placement: QZ = "bottom"
      } = ZZ;
      const aZ = zZ(QZ);
      return aZ ? (0, gZ.createPortal)(fZ, aZ) : null
    }
    const oZ = new rZ.c;

    function nZ() {
      const ZZ = (0, rZ.d)(oZ);
      return (0, IZ.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ZZ ? void 0 : {
          "--top-hud-floor": `${ZZ}px`
        },
        children: (0, IZ.jsx)(qZ, {
          placement: "topCentre"
        })
      })
    }
  },
  39794: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ
    });
    var aZ = QZ(7458),
      sZ = QZ(7450);

    function GZ(ZZ) {
      let {
        children: fZ,
        showing: QZ,
        globallyUniqueKey: GZ,
        alwaysMountChildren: pZ = !1,
        doGameplayStartStopOnShow: yZ = !0,
        keepsMovement: rZ = !1
      } = ZZ;
      return (0, sZ.b)(!0, QZ, GZ, rZ), (0, aZ.c)(yZ, QZ), QZ || pZ ? fZ : null
    }
  },
  13327: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      e: () => sZ
    });
    let aZ = null;
    const sZ = function(ZZ) {
        const fZ = {
          cycle: ZZ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return aZ = fZ, () => {
          aZ === fZ && (aZ = null)
        }
      },
      GZ = () => {
        var ZZ;
        return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
      }
  },
  66001: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      f: () => pZ,
      h: () => yZ,
      l: () => NZ,
      p: () => IZ,
      s: () => CZ,
      u: () => gZ
    });
    const aZ = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sZ = [0, 1, 2, 0, 2, 3],
      GZ = [4, 5];

    function pZ(ZZ, fZ, QZ, aZ, sZ) {
      for (let pZ = 0; pZ < 6; pZ++) GZ.includes(pZ) === sZ && KZ(ZZ, fZ, QZ, aZ, pZ)
    }

    function yZ(ZZ, fZ, QZ, aZ) {
      for (let sZ = 0; sZ < 6; sZ++) KZ(ZZ, fZ, QZ, aZ, sZ)
    }

    function rZ(ZZ, fZ, QZ, aZ, sZ) {
      for (let GZ = 0; GZ < 3; GZ++) {
        const [pZ, rZ] = [(GZ + 1) % 3, (GZ + 2) % 3];
        for (const NZ of [-1, 1])
          for (const gZ of [-1, 1]) {
            const IZ = [QZ[0], QZ[1], QZ[2]];
            IZ[pZ] += NZ * aZ[pZ] / 2, IZ[rZ] += gZ * aZ[rZ] / 2;
            const CZ = [sZ, sZ, sZ];
            CZ[GZ] = aZ[GZ] + sZ, yZ(ZZ, fZ, IZ, CZ)
          }
      }
    }

    function NZ(ZZ, fZ, QZ, GZ, pZ) {
      for (let yZ = 0; yZ < 6; yZ++)
        for (const rZ of [0, 1]) {
          const [NZ, gZ, IZ] = [rZ + 2, rZ + 1, (rZ + 3) % 4], CZ = ZZ.length / 3;
          for (const [fZ, sZ] of [
              [rZ, gZ],
              [NZ, gZ],
              [NZ, IZ],
              [rZ, IZ]
            ])
            for (let rZ = 0; rZ < 3; rZ++) {
              const NZ = aZ[3 * (4 * yZ + fZ) + rZ],
                gZ = aZ[3 * (4 * yZ + sZ) + rZ];
              ZZ.push((NZ + (gZ - NZ) * pZ) * GZ / 2 + QZ[rZ])
            }
          for (const ZZ of sZ) fZ.push(CZ + ZZ)
        }
    }

    function gZ(ZZ, fZ, QZ) {
      const aZ = [fZ[0] - ZZ[0], fZ[1] - ZZ[1], fZ[2] - ZZ[2]],
        sZ = [(ZZ[0] + fZ[0]) / 2, (ZZ[1] + fZ[1]) / 2, (ZZ[2] + fZ[2]) / 2],
        GZ = [];
      for (let pZ = 0; pZ < 3; pZ++) {
        const yZ = (pZ + 1) % 3,
          rZ = (pZ + 2) % 3;
        for (const NZ of [ZZ[yZ], fZ[yZ]])
          for (const gZ of [ZZ[rZ], fZ[rZ]]) {
            const ZZ = [0, 0, 0],
              fZ = [QZ, QZ, QZ];
            ZZ[pZ] = sZ[pZ], fZ[pZ] = aZ[pZ] + QZ, ZZ[yZ] = NZ, ZZ[rZ] = gZ, GZ.push([ZZ, fZ])
          }
      }
      return GZ
    }

    function IZ(ZZ, fZ, QZ) {
      const aZ = fZ[0][0],
        sZ = [],
        GZ = [];
      for (const [pZ, rZ] of fZ) yZ(sZ, GZ, [pZ[0] - aZ[0], pZ[1] - aZ[1], pZ[2] - aZ[2]], rZ);
      return ZZ.createGameMesh({
        positions: sZ,
        indices: GZ
      }, QZ, aZ)
    }

    function CZ(ZZ, fZ, QZ, aZ) {
      const sZ = [],
        GZ = [];
      for (const [pZ, rZ, NZ, gZ, IZ, CZ] of fZ) yZ(sZ, GZ, [gZ + .5, IZ + .5, CZ + .5], [pZ, rZ, NZ]);
      return ZZ.createGameMesh({
        positions: sZ,
        indices: GZ
      }, QZ, aZ)
    }

    function KZ(ZZ, fZ, QZ, GZ, pZ) {
      let [yZ, rZ, NZ] = QZ, [gZ, IZ, CZ] = GZ;
      const KZ = ZZ.length / 3;
      for (let sZ = 4 * pZ; sZ < 4 * pZ + 4; sZ++) ZZ.push(aZ[3 * sZ] * gZ / 2 + yZ, aZ[3 * sZ + 1] * IZ / 2 + rZ, aZ[3 * sZ + 2] * CZ / 2 + NZ);
      for (const aZ of sZ) fZ.push(KZ + aZ)
    }
  },
  66216: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ
    });
    var aZ = QZ(66207);
    const sZ = 5,
      GZ = [0, 0, 0],
      pZ = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function yZ(ZZ, fZ, QZ, yZ, rZ, NZ) {
      let [gZ, IZ, CZ] = yZ;
      const KZ = (gZ + .5 - QZ[0]) ** 2 + (IZ - QZ[1]) ** 2 + (CZ + .5 - QZ[2]) ** 2;
      let vZ = null;
      KZ <= NZ ** 2 && (GZ[0] = gZ + .5, GZ[1] = IZ + rZ, GZ[2] = CZ + .5, vZ = fZ.projectWorldPosToViewport(GZ));
      const uZ = null !== vZ && vZ.x > -sZ && vZ.x < 100 + sZ && vZ.y > -sZ && vZ.y < 100 + sZ;
      return (0, aZ.d)(ZZ, !uZ), uZ ? (pZ.x = vZ.x, pZ.y = vZ.y, pZ.distSq = KZ, pZ) : null
    }
  },
  66207: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      d: () => GZ
    });
    const aZ = new WeakMap;

    function sZ(ZZ) {
      let fZ = aZ.get(ZZ);
      return fZ || (fZ = {
        hidden: ZZ.hidden,
        x: NaN,
        y: NaN
      }, aZ.set(ZZ, fZ)), fZ
    }

    function GZ(ZZ, fZ) {
      const QZ = sZ(ZZ);
      QZ.hidden !== fZ && (QZ.hidden = fZ, ZZ.hidden = fZ)
    }

    function pZ(ZZ, fZ, QZ) {
      const aZ = sZ(ZZ);
      aZ.x === fZ && aZ.y === QZ || (aZ.x = fZ, aZ.y = QZ, ZZ.style.translate = `${fZ}vw ${QZ}vh`)
    }
  },
  66198: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => bZ,
      E: () => JZ,
      F: () => nZ,
      H: () => CZ,
      I: () => uZ,
      L: () => zZ,
      M: () => sZ,
      b: () => gZ,
      f: () => rZ,
      j: () => oZ,
      n: () => NZ,
      p: () => yZ,
      r: () => pZ,
      t: () => GZ,
      v: () => KZ,
      z: () => cZ
    });
    var aZ = QZ(10341);

    function sZ(ZZ) {
      return Math.floor(ZZ).toLocaleString("en-US")
    }
    const GZ = 2e3,
      pZ = .005,
      yZ = .001,
      rZ = 2,
      NZ = "Fluid Tank",
      gZ = "Coolant Mixer",
      IZ = 144;

    function CZ(ZZ) {
      const fZ = ZZ.split("|")[0];
      return (0, aZ.n)(fZ) ? fZ === aZ.c ? "cryo" : "water" : null
    }
    const KZ = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      vZ = 63;

    function uZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const QZ = fZ ? function(ZZ, fZ, QZ) {
        const aZ = KZ.findIndex((aZ => {
          let [sZ, GZ, pZ] = aZ;
          return sZ === ZZ && GZ === fZ && pZ === QZ
        }));
        return aZ < 0 ? 0 : 1 << aZ
      }(fZ[0], fZ[1], fZ[2]) : 0;
      return "maker" === ZZ ? {
        kind: ZZ,
        faces: QZ
      } : "user" === ZZ ? {
        kind: ZZ,
        faces: vZ & ~QZ
      } : {
        kind: ZZ,
        faces: vZ
      }
    }

    function qZ(ZZ) {
      return "pipe" === ZZ || "tank" === ZZ || "maker" === ZZ
    }

    function zZ(ZZ, fZ, QZ) {
      return 0 !== (ZZ.faces & 1 << QZ) && 0 !== (fZ.faces & 1 << (1 ^ QZ)) && (qZ(ZZ.kind) || qZ(fZ.kind))
    }
    const hZ = (ZZ, fZ, QZ, aZ) => ({
        input: ZZ,
        inputAmount: aZ,
        output: fZ,
        outputAmount: QZ
      }),
      oZ = {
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
          recipes: [hZ("Uranium Grit", "Uranium Pellet", 1, 12), hZ("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [hZ("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: IZ,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function nZ(ZZ, fZ) {
      return 1e3 * (null !== fZ && void 0 !== fZ ? fZ : 0) / ZZ.opMs
    }

    function JZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const QZ = nZ(oZ["Coolant Mixer"], IZ) * fZ;
      return ZZ <= 0 ? 0 : Math.ceil(ZZ / QZ - 1e-9)
    }
    const cZ = "baf2Water",
      bZ = "baf2WaterRequest"
  },
  66237: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => WZ,
      h: () => nZ,
      k: () => oZ
    });
    var aZ = QZ(10264),
      sZ = QZ(10285),
      GZ = QZ(10341),
      pZ = QZ(66198),
      yZ = QZ(10334);
    const rZ = (0, pZ.I)("pipe"),
      NZ = (0, pZ.I)("tank"),
      gZ = (0, pZ.I)("port"),
      IZ = "Reactor Port";

    function CZ(ZZ, fZ, QZ) {
      const aZ = new Set([GZ.f, GZ.c, IZ, ...fZ, ...QZ, ...ZZ ? [pZ.n] : []]);
      return {
        makers: new Set(fZ),
        roots: aZ
      }
    }
    const KZ = {
        water: CZ(!0, ["Condenser"], ["Centrifuge", "Synthesizer", pZ.b]),
        cryo: CZ(!1, [pZ.b], [])
      },
      vZ = new Set([...KZ.water.roots, ...KZ.cryo.roots]),
      uZ = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      qZ = sZ.f.map((ZZ => uZ[ZZ])),
      zZ = qZ.map((ZZ => {
        let [fZ, QZ, aZ] = ZZ;
        return pZ.v.findIndex((ZZ => {
          let [sZ, GZ, pZ] = ZZ;
          return sZ === fZ && GZ === QZ && pZ === aZ
        }))
      }));

    function hZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const QZ = aZ.j[ZZ],
        sZ = null === QZ || void 0 === QZ ? void 0 : QZ.meta.rootName,
        CZ = KZ[fZ];
      if (!sZ || !CZ.roots.has(sZ)) return null;
      if ((0, GZ.n)(sZ)) return (0, pZ.H)(QZ.name) === fZ ? rZ : null;
      if (sZ === pZ.n) return NZ;
      if (sZ === IZ) return QZ.name.endsWith("|Water") ? gZ : null;
      const [vZ, uZ] = yZ.e[(QZ.meta.rot || 1) - 1];
      return (0, pZ.I)(CZ.makers.has(sZ) ? "maker" : "user", [-vZ, 0, -uZ])
    }

    function oZ(ZZ, fZ, QZ, sZ) {
      let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: yZ
      } = KZ[GZ];
      return qZ.some(((NZ, gZ) => {
        var IZ, CZ;
        let [KZ, vZ, uZ] = NZ;
        const qZ = ZZ(fZ + KZ, QZ + vZ, sZ + uZ),
          oZ = hZ(qZ, GZ);
        return null !== oZ && yZ.has(null !== (IZ = null === (CZ = aZ.j[qZ]) || void 0 === CZ ? void 0 : CZ.meta.rootName) && void 0 !== IZ ? IZ : "") && !(0, pZ.L)(rZ, oZ, zZ[gZ])
      }))
    }

    function nZ(ZZ) {
      const fZ = aZ.j[ZZ];
      return fZ ? (0, pZ.H)(fZ.name) : null
    }
    let JZ = null;

    function cZ(ZZ) {
      if (!JZ) {
        JZ = new Map;
        for (const ZZ of ["water", "cryo"])
          for (let fZ = 0; fZ < 64; fZ++)
            for (const QZ of [!1, !0]) JZ.set((0, GZ.r)(ZZ, fZ, QZ), {
              iC: ZZ,
              mask: fZ,
              full: QZ
            })
      }
      return JZ.get(ZZ)
    }
    const bZ = new Map(Array.from({
      length: GZ.j + 1
    }, ((ZZ, fZ) => [(0, GZ.s)(fZ), fZ])));

    function AZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
      return qZ.some(((yZ, rZ) => {
        var NZ, gZ, IZ;
        let [CZ, KZ, vZ] = yZ;
        if (0 === (pZ >> rZ & 1)) return !1;
        const uZ = null !== (NZ = null === (gZ = aZ.j[ZZ(fZ + CZ, QZ + KZ, sZ + vZ)]) || void 0 === gZ ? void 0 : gZ.name) && void 0 !== NZ ? NZ : "",
          qZ = cZ(uZ);
        return qZ ? qZ.iC === GZ && qZ.full : (null !== (IZ = function(ZZ) {
          var fZ;
          return null !== (fZ = bZ.get(ZZ)) && void 0 !== fZ ? fZ : null
        }(uZ)) && void 0 !== IZ ? IZ : 0) > 0
      }))
    }
    class WZ {
      constructor() {
        this.reshapeOffsets = qZ
      }
      handles(ZZ) {
        return null !== nZ(ZZ)
      }
      affects(ZZ) {
        var fZ, QZ;
        return vZ.has(null !== (fZ = null === (QZ = aZ.j[ZZ]) || void 0 === QZ ? void 0 : QZ.meta.rootName) && void 0 !== fZ ? fZ : "")
      }
      placedBy(ZZ) {
        var fZ;
        return (null === (fZ = aZ.j[ZZ]) || void 0 === fZ ? void 0 : fZ.meta.rootName) === GZ.c ? GZ.f : null
      }
      shape(ZZ, fZ, QZ, sZ, yZ, NZ) {
        var gZ, IZ, CZ;
        const KZ = null !== (gZ = null === (IZ = aZ.j[yZ]) || void 0 === IZ ? void 0 : IZ.name) && void 0 !== gZ ? gZ : "",
          vZ = NZ || KZ !== GZ.f ? null !== (CZ = (0, pZ.H)(KZ)) && void 0 !== CZ ? CZ : "water" : function(ZZ, fZ, QZ, aZ) {
            return qZ.some(((sZ, GZ) => {
              let [yZ, NZ, gZ] = sZ;
              const IZ = hZ(ZZ(fZ + yZ, QZ + NZ, aZ + gZ), "cryo");
              return null !== IZ && "port" !== IZ.kind && (0, pZ.L)(rZ, IZ, zZ[GZ])
            })) ? "cryo" : "water"
          }(ZZ, fZ, QZ, sZ),
          uZ = function(ZZ, fZ, QZ, aZ) {
            let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              GZ = 0;
            return qZ.forEach(((yZ, NZ) => {
              let [gZ, IZ, CZ] = yZ;
              const KZ = hZ(ZZ(fZ + gZ, QZ + IZ, aZ + CZ), sZ);
              KZ && (0, pZ.L)(rZ, KZ, zZ[NZ]) && (GZ |= 1 << NZ)
            })), GZ
          }(ZZ, fZ, QZ, sZ, vZ),
          oZ = NZ ? function(ZZ) {
            var fZ;
            return !0 === (null === (fZ = cZ(ZZ)) || void 0 === fZ ? void 0 : fZ.full)
          }(KZ) : AZ(ZZ, fZ, QZ, sZ, vZ, uZ);
        return (0, aZ.k)((0, GZ.r)(vZ, uZ, oZ))
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);