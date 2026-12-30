export const id = 231;
export const ids = [231];
export const modules = {
  43128: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      e: () => eD,
      f: () => SD,
      i: () => WD,
      k: () => yD,
      o: () => bD,
      q: () => VD
    });
    var cD = aD(40062),
      mD = aD(4997),
      kD = aD(5e3),
      TD = aD(13602),
      vD = aD(2e3),
      nD = aD(7410),
      sD = aD(70),
      ID = aD(85),
      uD = aD(1435);

    function yD() {
      var DD;
      return (0, vD.i)(mD.g, (0, mD.D)()), (0, uD.jsx)(uD.Fragment, {
        children: null === (DD = (0, mD.D)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function SD(DD) {
      var ED;
      let {
        show: aD
      } = DD;
      (0, vD.i)(mD.g, (0, mD.D)());
      const nD = null === (ED = (0, mD.D)()) || void 0 === ED ? void 0 : ED.menu;
      return (0, sD.useEffect)((() => {
        var DD;
        aD || (null === nD || void 0 === nD || null === (DD = nD.onClose) || void 0 === DD || DD.call(nD), (0, kD.q)())
      }), [aD, nD]), (0, sD.useEffect)((() => aD ? (0, TD.f)(kD.w, kD.e) : void 0), [aD]), (0, uD.jsx)(cD.e, {
        showing: aD,
        globallyUniqueKey: "clientGameMenu",
        children: null === nD || void 0 === nD ? void 0 : nD.content
      })
    }
    const CD = new Map;

    function FD(DD) {
      let ED = CD.get(DD);
      return ED || (ED = new nD.d, CD.set(DD, ED)), ED
    }

    function jD(DD) {
      let {
        placement: ED = "bottom"
      } = DD;
      const aD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => FD(ED).claim(aD.current)), [ED]), (0, uD.jsx)("div", {
        ref: aD,
        id: `clientGameHud-${ED}`,
        style: {
          display: "contents"
        }
      })
    }

    function VD(DD) {
      return (0, nD.h)(FD(DD))
    }

    function eD(DD) {
      let {
        children: ED,
        placement: aD = "bottom"
      } = DD;
      const cD = VD(aD);
      return cD ? (0, ID.createPortal)(ED, cD) : null
    }
    const bD = new nD.d;

    function WD() {
      const DD = (0, nD.h)(bD);
      return (0, uD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, uD.jsx)(jD, {
          placement: "topCentre"
        })
      })
    }
  },
  40062: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(7705),
      mD = aD(7689);

    function kD(DD) {
      let {
        children: ED,
        showing: aD,
        globallyUniqueKey: kD,
        alwaysMountChildren: TD = !1,
        doGameplayStartStopOnShow: vD = !0,
        keepsMovement: nD = !1
      } = DD;
      return (0, mD.c)(!0, aD, kD, nD), (0, cD.d)(vD, aD), aD || TD ? ED : null
    }
  },
  13602: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => mD
    });
    let cD = null;
    const mD = function(DD) {
        const ED = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return cD = ED, () => {
          cD === ED && (cD = null)
        }
      },
      kD = () => {
        var DD;
        return null !== (DD = cD) && void 0 !== DD && DD.canCycle() ? cD.cycle : null
      }
  },
  66229: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      g: () => TD,
      h: () => vD,
      j: () => sD,
      m: () => uD,
      q: () => yD,
      s: () => ID
    });
    const cD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      mD = [0, 1, 2, 0, 2, 3],
      kD = [4, 5];

    function TD(DD, ED, aD, cD, mD) {
      for (let TD = 0; TD < 6; TD++) kD.includes(TD) === mD && SD(DD, ED, aD, cD, TD)
    }

    function vD(DD, ED, aD, cD) {
      for (let mD = 0; mD < 6; mD++) SD(DD, ED, aD, cD, mD)
    }

    function nD(DD, ED, aD, cD, mD) {
      for (let kD = 0; kD < 3; kD++) {
        const [TD, nD] = [(kD + 1) % 3, (kD + 2) % 3];
        for (const sD of [-1, 1])
          for (const ID of [-1, 1]) {
            const uD = [aD[0], aD[1], aD[2]];
            uD[TD] += sD * cD[TD] / 2, uD[nD] += ID * cD[nD] / 2;
            const yD = [mD, mD, mD];
            yD[kD] = cD[kD] + mD, vD(DD, ED, uD, yD)
          }
      }
    }

    function sD(DD, ED, aD, kD, TD) {
      for (let vD = 0; vD < 6; vD++)
        for (const nD of [0, 1]) {
          const [sD, ID, uD] = [nD + 2, nD + 1, (nD + 3) % 4], yD = DD.length / 3;
          for (const [ED, mD] of [
              [nD, ID],
              [sD, ID],
              [sD, uD],
              [nD, uD]
            ])
            for (let nD = 0; nD < 3; nD++) {
              const sD = cD[3 * (4 * vD + ED) + nD],
                ID = cD[3 * (4 * vD + mD) + nD];
              DD.push((sD + (ID - sD) * TD) * kD / 2 + aD[nD])
            }
          for (const DD of mD) ED.push(yD + DD)
        }
    }

    function ID(DD, ED, aD) {
      const cD = [ED[0] - DD[0], ED[1] - DD[1], ED[2] - DD[2]],
        mD = [(DD[0] + ED[0]) / 2, (DD[1] + ED[1]) / 2, (DD[2] + ED[2]) / 2],
        kD = [];
      for (let TD = 0; TD < 3; TD++) {
        const vD = (TD + 1) % 3,
          nD = (TD + 2) % 3;
        for (const sD of [DD[vD], ED[vD]])
          for (const ID of [DD[nD], ED[nD]]) {
            const DD = [0, 0, 0],
              ED = [aD, aD, aD];
            DD[TD] = mD[TD], ED[TD] = cD[TD] + aD, DD[vD] = sD, DD[nD] = ID, kD.push([DD, ED])
          }
      }
      return kD
    }

    function uD(DD, ED, aD) {
      const cD = ED[0][0],
        mD = [],
        kD = [];
      for (const [TD, nD] of ED) vD(mD, kD, [TD[0] - cD[0], TD[1] - cD[1], TD[2] - cD[2]], nD);
      return DD.createGameMesh({
        positions: mD,
        indices: kD
      }, aD, cD)
    }

    function yD(DD, ED, aD, cD) {
      const mD = [],
        kD = [];
      for (const [TD, nD, sD, ID, uD, yD] of ED) vD(mD, kD, [ID + .5, uD + .5, yD + .5], [TD, nD, sD]);
      return DD.createGameMesh({
        positions: mD,
        indices: kD
      }, aD, cD)
    }

    function SD(DD, ED, aD, kD, TD) {
      let [vD, nD, sD] = aD, [ID, uD, yD] = kD;
      const SD = DD.length / 3;
      for (let mD = 4 * TD; mD < 4 * TD + 4; mD++) DD.push(cD[3 * mD] * ID / 2 + vD, cD[3 * mD + 1] * uD / 2 + nD, cD[3 * mD + 2] * yD / 2 + sD);
      for (const cD of mD) ED.push(SD + cD)
    }
  },
  66407: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD
    });
    var cD = aD(66401);
    const mD = 5,
      kD = [0, 0, 0],
      TD = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function vD(DD, ED, aD, vD, nD, sD) {
      let [ID, uD, yD] = vD;
      const SD = (ID + .5 - aD[0]) ** 2 + (uD - aD[1]) ** 2 + (yD + .5 - aD[2]) ** 2;
      let CD = null;
      SD <= sD ** 2 && (kD[0] = ID + .5, kD[1] = uD + nD, kD[2] = yD + .5, CD = ED.projectWorldPosToViewport(kD));
      const FD = null !== CD && CD.x > -mD && CD.x < 100 + mD && CD.y > -mD && CD.y < 100 + mD;
      return (0, cD.d)(DD, !FD), FD ? (TD.x = CD.x, TD.y = CD.y, TD.distSq = SD, TD) : null
    }
  },
  66401: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => kD
    });
    const cD = new WeakMap;

    function mD(DD) {
      let ED = cD.get(DD);
      return ED || (ED = {
        hidden: DD.hidden,
        x: NaN,
        y: NaN
      }, cD.set(DD, ED)), ED
    }

    function kD(DD, ED) {
      const aD = mD(DD);
      aD.hidden !== ED && (aD.hidden = ED, DD.hidden = ED)
    }

    function TD(DD, ED, aD) {
      const cD = mD(DD);
      cD.x === ED && cD.y === aD || (cD.x = ED, cD.y = aD, DD.style.translate = `${ED}vw ${aD}vh`)
    }
  },
  66394: (DD, ED, aD) => {
    aD.d(ED, {
      C: () => AD,
      G: () => wD,
      H: () => WD,
      I: () => yD,
      J: () => FD,
      L: () => VD,
      M: () => mD,
      e: () => ID,
      f: () => nD,
      i: () => bD,
      m: () => sD,
      n: () => vD,
      q: () => TD,
      u: () => kD,
      v: () => SD,
      z: () => MD
    });
    var cD = aD(10595);

    function mD(DD) {
      return Math.floor(DD).toLocaleString("en-US")
    }
    const kD = 2e3,
      TD = .005,
      vD = .001,
      nD = 2,
      sD = "Fluid Tank",
      ID = "Coolant Mixer",
      uD = 144;

    function yD(DD) {
      const ED = DD.split("|")[0];
      return (0, cD.i)(ED) ? ED === cD.b ? "cryo" : "water" : null
    }
    const SD = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      CD = 63;

    function FD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aD = ED ? function(DD, ED, aD) {
        const cD = SD.findIndex((cD => {
          let [mD, kD, TD] = cD;
          return mD === DD && kD === ED && TD === aD
        }));
        return cD < 0 ? 0 : 1 << cD
      }(ED[0], ED[1], ED[2]) : 0;
      return "maker" === DD ? {
        kind: DD,
        faces: aD
      } : "user" === DD ? {
        kind: DD,
        faces: CD & ~aD
      } : {
        kind: DD,
        faces: CD
      }
    }

    function jD(DD) {
      return "pipe" === DD || "tank" === DD || "maker" === DD
    }

    function VD(DD, ED, aD) {
      return 0 !== (DD.faces & 1 << aD) && 0 !== (ED.faces & 1 << (1 ^ aD)) && (jD(DD.kind) || jD(ED.kind))
    }
    const eD = (DD, ED, aD, cD) => ({
        input: DD,
        inputAmount: cD,
        output: ED,
        outputAmount: aD
      }),
      bD = {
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
          recipes: [eD("Uranium Grit", "Uranium Pellet", 1, 12), eD("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [eD("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: uD,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function WD(DD, ED) {
      return 1e3 * (null !== ED && void 0 !== ED ? ED : 0) / DD.opMs
    }

    function wD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const aD = WD(bD["Coolant Mixer"], uD) * ED;
      return DD <= 0 ? 0 : Math.ceil(DD / aD - 1e-9)
    }
    const MD = "baf2Water",
      AD = "baf2WaterRequest"
  },
  66434: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ND,
      e: () => WD,
      g: () => bD
    });
    var cD = aD(10504),
      mD = aD(10531),
      kD = aD(10595),
      TD = aD(66394),
      vD = aD(10585);
    const nD = (0, TD.J)("pipe"),
      sD = (0, TD.J)("tank"),
      ID = (0, TD.J)("port"),
      uD = "Reactor Port";

    function yD(DD, ED, aD) {
      const cD = new Set([kD.e, kD.b, uD, ...ED, ...aD, ...DD ? [TD.m] : []]);
      return {
        makers: new Set(ED),
        roots: cD
      }
    }
    const SD = {
        water: yD(!0, ["Condenser"], ["Centrifuge", "Synthesizer", TD.e]),
        cryo: yD(!1, [TD.e], [])
      },
      CD = new Set([...SD.water.roots, ...SD.cryo.roots]),
      FD = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      jD = mD.d.map((DD => FD[DD])),
      VD = jD.map((DD => {
        let [ED, aD, cD] = DD;
        return TD.v.findIndex((DD => {
          let [mD, kD, TD] = DD;
          return mD === ED && kD === aD && TD === cD
        }))
      }));

    function eD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const aD = cD.m[DD],
        mD = null === aD || void 0 === aD ? void 0 : aD.meta.rootName,
        yD = SD[ED];
      if (!mD || !yD.roots.has(mD)) return null;
      if ((0, kD.i)(mD)) return (0, TD.I)(aD.name) === ED ? nD : null;
      if (mD === TD.m) return sD;
      if (mD === uD) return aD.name.endsWith("|Water") ? ID : null;
      const [CD, FD] = vD.e[(aD.meta.rot || 1) - 1];
      return (0, TD.J)(yD.makers.has(mD) ? "maker" : "user", [-CD, 0, -FD])
    }

    function bD(DD, ED, aD, mD) {
      let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: vD
      } = SD[kD];
      return jD.some(((sD, ID) => {
        var uD, yD;
        let [SD, CD, FD] = sD;
        const jD = DD(ED + SD, aD + CD, mD + FD),
          bD = eD(jD, kD);
        return null !== bD && vD.has(null !== (uD = null === (yD = cD.m[jD]) || void 0 === yD ? void 0 : yD.meta.rootName) && void 0 !== uD ? uD : "") && !(0, TD.L)(nD, bD, VD[ID])
      }))
    }

    function WD(DD) {
      const ED = cD.m[DD];
      return ED ? (0, TD.I)(ED.name) : null
    }
    let wD = null;

    function MD(DD) {
      if (!wD) {
        wD = new Map;
        for (const DD of ["water", "cryo"])
          for (let ED = 0; ED < 64; ED++)
            for (const aD of [!1, !0]) wD.set((0, kD.j)(DD, ED, aD), {
              xy: DD,
              mask: ED,
              full: aD
            })
      }
      return wD.get(DD)
    }
    const AD = new Map(Array.from({
      length: kD.f + 1
    }, ((DD, ED) => [(0, kD.m)(ED), ED])));

    function PD(DD, ED, aD, mD, kD, TD) {
      return jD.some(((vD, nD) => {
        var sD, ID, uD;
        let [yD, SD, CD] = vD;
        if (0 === (TD >> nD & 1)) return !1;
        const FD = null !== (sD = null === (ID = cD.m[DD(ED + yD, aD + SD, mD + CD)]) || void 0 === ID ? void 0 : ID.name) && void 0 !== sD ? sD : "",
          jD = MD(FD);
        return jD ? jD.xy === kD && jD.full : (null !== (uD = function(DD) {
          var ED;
          return null !== (ED = AD.get(DD)) && void 0 !== ED ? ED : null
        }(FD)) && void 0 !== uD ? uD : 0) > 0
      }))
    }
    class ND {
      constructor() {
        this.reshapeOffsets = jD
      }
      handles(DD) {
        return null !== WD(DD)
      }
      affects(DD) {
        var ED, aD;
        return CD.has(null !== (ED = null === (aD = cD.m[DD]) || void 0 === aD ? void 0 : aD.meta.rootName) && void 0 !== ED ? ED : "")
      }
      placedBy(DD) {
        var ED;
        return (null === (ED = cD.m[DD]) || void 0 === ED ? void 0 : ED.meta.rootName) === kD.b ? kD.e : null
      }
      shape(DD, ED, aD, mD, vD, sD) {
        var ID, uD, yD;
        const SD = null !== (ID = null === (uD = cD.m[vD]) || void 0 === uD ? void 0 : uD.name) && void 0 !== ID ? ID : "",
          CD = sD || SD !== kD.e ? null !== (yD = (0, TD.I)(SD)) && void 0 !== yD ? yD : "water" : function(DD, ED, aD, cD) {
            return jD.some(((mD, kD) => {
              let [vD, sD, ID] = mD;
              const uD = eD(DD(ED + vD, aD + sD, cD + ID), "cryo");
              return null !== uD && "port" !== uD.kind && (0, TD.L)(nD, uD, VD[kD])
            })) ? "cryo" : "water"
          }(DD, ED, aD, mD),
          FD = function(DD, ED, aD, cD) {
            let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              kD = 0;
            return jD.forEach(((vD, sD) => {
              let [ID, uD, yD] = vD;
              const SD = eD(DD(ED + ID, aD + uD, cD + yD), mD);
              SD && (0, TD.L)(nD, SD, VD[sD]) && (kD |= 1 << sD)
            })), kD
          }(DD, ED, aD, mD, CD),
          bD = sD ? function(DD) {
            var ED;
            return !0 === (null === (ED = MD(DD)) || void 0 === ED ? void 0 : ED.full)
          }(SD) : PD(DD, ED, aD, mD, CD, FD);
        return (0, cD.q)((0, kD.j)(CD, FD, bD))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);