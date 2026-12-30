export const id = 231;
export const ids = [231];
export const modules = {
  42764: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Dm,
      c: () => Pm,
      f: () => Fm,
      h: () => Jm,
      i: () => em,
      l: () => tm,
      o: () => um
    });
    var am = Qm(39728),
      Xm = Qm(5094),
      Om = Qm(5102),
      nm = Qm(13482),
      gm = Qm(1920),
      Ym = Qm(7331),
      cm = Qm(54),
      Km = Qm(63),
      ym = Qm(1375);

    function em() {
      var mm;
      return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
        children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function Fm(mm) {
      var xm;
      let {
        show: Qm
      } = mm;
      (0, gm.h)(Xm.f, (0, Xm.D)());
      const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
      return (0, cm.useEffect)((() => {
        var mm;
        Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
      }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
        showing: Qm,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ym || void 0 === Ym ? void 0 : Ym.content
      })
    }
    const bm = new Map;

    function Vm(mm) {
      let xm = bm.get(mm);
      return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
    }

    function Dm(mm) {
      let {
        placement: xm = "bottom"
      } = mm;
      const Qm = (0, cm.useRef)(null);
      return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
        ref: Qm,
        id: `clientGameHud-${xm}`,
        style: {
          display: "contents"
        }
      })
    }

    function um(mm) {
      return (0, Ym.d)(Vm(mm))
    }

    function Pm(mm) {
      let {
        children: xm,
        placement: Qm = "bottom"
      } = mm;
      const am = um(Qm);
      return am ? (0, Km.createPortal)(xm, am) : null
    }
    const tm = new Ym.b;

    function Jm() {
      const mm = (0, Ym.d)(tm);
      return (0, ym.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, ym.jsx)(Dm, {
          placement: "topCentre"
        })
      })
    }
  },
  39728: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om
    });
    var am = Qm(7666),
      Xm = Qm(7656);

    function Om(mm) {
      let {
        children: xm,
        showing: Qm,
        globallyUniqueKey: Om,
        alwaysMountChildren: nm = !1,
        doGameplayStartStopOnShow: gm = !0,
        keepsMovement: Ym = !1
      } = mm;
      return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
    }
  },
  13482: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => Xm
    });
    let am = null;
    const Xm = function(mm) {
        const xm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return am = xm, () => {
          am === xm && (am = null)
        }
      },
      Om = () => {
        var mm;
        return null !== (mm = am) && void 0 !== mm && mm.canCycle() ? am.cycle : null
      }
  },
  65784: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      i: () => nm,
      k: () => gm,
      o: () => cm,
      r: () => ym,
      s: () => em,
      u: () => Km
    });
    const am = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Xm = [0, 1, 2, 0, 2, 3],
      Om = [4, 5];

    function nm(mm, xm, Qm, am, Xm) {
      for (let nm = 0; nm < 6; nm++) Om.includes(nm) === Xm && Fm(mm, xm, Qm, am, nm)
    }

    function gm(mm, xm, Qm, am) {
      for (let Xm = 0; Xm < 6; Xm++) Fm(mm, xm, Qm, am, Xm)
    }

    function Ym(mm, xm, Qm, am, Xm) {
      for (let Om = 0; Om < 3; Om++) {
        const [nm, Ym] = [(Om + 1) % 3, (Om + 2) % 3];
        for (const cm of [-1, 1])
          for (const Km of [-1, 1]) {
            const ym = [Qm[0], Qm[1], Qm[2]];
            ym[nm] += cm * am[nm] / 2, ym[Ym] += Km * am[Ym] / 2;
            const em = [Xm, Xm, Xm];
            em[Om] = am[Om] + Xm, gm(mm, xm, ym, em)
          }
      }
    }

    function cm(mm, xm, Qm, Om, nm) {
      for (let gm = 0; gm < 6; gm++)
        for (const Ym of [0, 1]) {
          const [cm, Km, ym] = [Ym + 2, Ym + 1, (Ym + 3) % 4], em = mm.length / 3;
          for (const [xm, Xm] of [
              [Ym, Km],
              [cm, Km],
              [cm, ym],
              [Ym, ym]
            ])
            for (let Ym = 0; Ym < 3; Ym++) {
              const cm = am[3 * (4 * gm + xm) + Ym],
                Km = am[3 * (4 * gm + Xm) + Ym];
              mm.push((cm + (Km - cm) * nm) * Om / 2 + Qm[Ym])
            }
          for (const mm of Xm) xm.push(em + mm)
        }
    }

    function Km(mm, xm, Qm) {
      const am = [xm[0] - mm[0], xm[1] - mm[1], xm[2] - mm[2]],
        Xm = [(mm[0] + xm[0]) / 2, (mm[1] + xm[1]) / 2, (mm[2] + xm[2]) / 2],
        Om = [];
      for (let nm = 0; nm < 3; nm++) {
        const gm = (nm + 1) % 3,
          Ym = (nm + 2) % 3;
        for (const cm of [mm[gm], xm[gm]])
          for (const Km of [mm[Ym], xm[Ym]]) {
            const mm = [0, 0, 0],
              xm = [Qm, Qm, Qm];
            mm[nm] = Xm[nm], xm[nm] = am[nm] + Qm, mm[gm] = cm, mm[Ym] = Km, Om.push([mm, xm])
          }
      }
      return Om
    }

    function ym(mm, xm, Qm) {
      const am = xm[0][0],
        Xm = [],
        Om = [];
      for (const [nm, Ym] of xm) gm(Xm, Om, [nm[0] - am[0], nm[1] - am[1], nm[2] - am[2]], Ym);
      return mm.createGameMesh({
        positions: Xm,
        indices: Om
      }, Qm, am)
    }

    function em(mm, xm, Qm, am) {
      const Xm = [],
        Om = [];
      for (const [nm, Ym, cm, Km, ym, em] of xm) gm(Xm, Om, [Km + .5, ym + .5, em + .5], [nm, Ym, cm]);
      return mm.createGameMesh({
        positions: Xm,
        indices: Om
      }, Qm, am)
    }

    function Fm(mm, xm, Qm, Om, nm) {
      let [gm, Ym, cm] = Qm, [Km, ym, em] = Om;
      const Fm = mm.length / 3;
      for (let Xm = 4 * nm; Xm < 4 * nm + 4; Xm++) mm.push(am[3 * Xm] * Km / 2 + gm, am[3 * Xm + 1] * ym / 2 + Ym, am[3 * Xm + 2] * em / 2 + cm);
      for (const am of Xm) xm.push(Fm + am)
    }
  },
  65968: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm
    });
    var am = Qm(65959);
    const Xm = 5,
      Om = [0, 0, 0],
      nm = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function gm(mm, xm, Qm, gm, Ym, cm) {
      let [Km, ym, em] = gm;
      const Fm = (Km + .5 - Qm[0]) ** 2 + (ym - Qm[1]) ** 2 + (em + .5 - Qm[2]) ** 2;
      let bm = null;
      Fm <= cm ** 2 && (Om[0] = Km + .5, Om[1] = ym + Ym, Om[2] = em + .5, bm = xm.projectWorldPosToViewport(Om));
      const Vm = null !== bm && bm.x > -Xm && bm.x < 100 + Xm && bm.y > -Xm && bm.y < 100 + Xm;
      return (0, am.g)(mm, !Vm), Vm ? (nm.x = bm.x, nm.y = bm.y, nm.distSq = Fm, nm) : null
    }
  },
  65959: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      g: () => Om
    });
    const am = new WeakMap;

    function Xm(mm) {
      let xm = am.get(mm);
      return xm || (xm = {
        hidden: mm.hidden,
        x: NaN,
        y: NaN
      }, am.set(mm, xm)), xm
    }

    function Om(mm, xm) {
      const Qm = Xm(mm);
      Qm.hidden !== xm && (Qm.hidden = xm, mm.hidden = xm)
    }

    function nm(mm, xm, Qm) {
      const am = Xm(mm);
      am.x === xm && am.y === Qm || (am.x = xm, am.y = Qm, mm.style.translate = `${xm}vw ${Qm}vh`)
    }
  },
  65951: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => km,
      D: () => Am,
      G: () => Jm,
      H: () => em,
      K: () => Vm,
      N: () => um,
      Q: () => Xm,
      b: () => Km,
      f: () => Ym,
      h: () => tm,
      j: () => cm,
      m: () => gm,
      p: () => nm,
      s: () => Om,
      u: () => Fm,
      x: () => Zm
    });
    var am = Qm(10532);

    function Xm(mm) {
      return Math.floor(mm).toLocaleString("en-US")
    }
    const Om = 2e3,
      nm = .005,
      gm = .001,
      Ym = 2,
      cm = "Fluid Tank",
      Km = "Coolant Mixer",
      ym = 144;

    function em(mm) {
      const xm = mm.split("|")[0];
      return (0, am.q)(xm) ? xm === am.e ? "cryo" : "water" : null
    }
    const Fm = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      bm = 63;

    function Vm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Qm = xm ? function(mm, xm, Qm) {
        const am = Fm.findIndex((am => {
          let [Xm, Om, nm] = am;
          return Xm === mm && Om === xm && nm === Qm
        }));
        return am < 0 ? 0 : 1 << am
      }(xm[0], xm[1], xm[2]) : 0;
      return "maker" === mm ? {
        kind: mm,
        faces: Qm
      } : "user" === mm ? {
        kind: mm,
        faces: bm & ~Qm
      } : {
        kind: mm,
        faces: bm
      }
    }

    function Dm(mm) {
      return "pipe" === mm || "tank" === mm || "maker" === mm
    }

    function um(mm, xm, Qm) {
      return 0 !== (mm.faces & 1 << Qm) && 0 !== (xm.faces & 1 << (1 ^ Qm)) && (Dm(mm.kind) || Dm(xm.kind))
    }
    const Pm = (mm, xm, Qm, am) => ({
        input: mm,
        inputAmount: am,
        output: xm,
        outputAmount: Qm
      }),
      tm = {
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
          recipes: [Pm("Uranium Grit", "Uranium Pellet", 1, 12), Pm("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Pm("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: ym,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Jm(mm, xm) {
      return 1e3 * (null !== xm && void 0 !== xm ? xm : 0) / mm.opMs
    }

    function Am(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Qm = Jm(tm["Coolant Mixer"], ym) * xm;
      return mm <= 0 ? 0 : Math.ceil(mm / Qm - 1e-9)
    }
    const Zm = "baf2Water",
      km = "baf2WaterRequest"
  },
  65984: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Sm,
      f: () => Jm,
      h: () => tm
    });
    var am = Qm(10442),
      Xm = Qm(10460),
      Om = Qm(10532),
      nm = Qm(65951),
      gm = Qm(10515);
    const Ym = (0, nm.K)("pipe"),
      cm = (0, nm.K)("tank"),
      Km = (0, nm.K)("port"),
      ym = "Reactor Port";

    function em(mm, xm, Qm) {
      const am = new Set([Om.i, Om.e, ym, ...xm, ...Qm, ...mm ? [nm.j] : []]);
      return {
        makers: new Set(xm),
        roots: am
      }
    }
    const Fm = {
        water: em(!0, ["Condenser"], ["Centrifuge", "Synthesizer", nm.b]),
        cryo: em(!1, [nm.b], [])
      },
      bm = new Set([...Fm.water.roots, ...Fm.cryo.roots]),
      Vm = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Dm = Xm.f.map((mm => Vm[mm])),
      um = Dm.map((mm => {
        let [xm, Qm, am] = mm;
        return nm.u.findIndex((mm => {
          let [Xm, Om, nm] = mm;
          return Xm === xm && Om === Qm && nm === am
        }))
      }));

    function Pm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Qm = am.k[mm],
        Xm = null === Qm || void 0 === Qm ? void 0 : Qm.meta.rootName,
        em = Fm[xm];
      if (!Xm || !em.roots.has(Xm)) return null;
      if ((0, Om.q)(Xm)) return (0, nm.H)(Qm.name) === xm ? Ym : null;
      if (Xm === nm.j) return cm;
      if (Xm === ym) return Qm.name.endsWith("|Water") ? Km : null;
      const [bm, Vm] = gm.g[(Qm.meta.rot || 1) - 1];
      return (0, nm.K)(em.makers.has(Xm) ? "maker" : "user", [-bm, 0, -Vm])
    }

    function tm(mm, xm, Qm, Xm) {
      let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: gm
      } = Fm[Om];
      return Dm.some(((cm, Km) => {
        var ym, em;
        let [Fm, bm, Vm] = cm;
        const Dm = mm(xm + Fm, Qm + bm, Xm + Vm),
          tm = Pm(Dm, Om);
        return null !== tm && gm.has(null !== (ym = null === (em = am.k[Dm]) || void 0 === em ? void 0 : em.meta.rootName) && void 0 !== ym ? ym : "") && !(0, nm.N)(Ym, tm, um[Km])
      }))
    }

    function Jm(mm) {
      const xm = am.k[mm];
      return xm ? (0, nm.H)(xm.name) : null
    }
    let Am = null;

    function Zm(mm) {
      if (!Am) {
        Am = new Map;
        for (const mm of ["water", "cryo"])
          for (let xm = 0; xm < 64; xm++)
            for (const Qm of [!1, !0]) Am.set((0, Om.s)(mm, xm, Qm), {
              ly: mm,
              mask: xm,
              full: Qm
            })
      }
      return Am.get(mm)
    }
    const km = new Map(Array.from({
      length: Om.m + 1
    }, ((mm, xm) => [(0, Om.u)(xm), xm])));

    function om(mm, xm, Qm, Xm, Om, nm) {
      return Dm.some(((gm, Ym) => {
        var cm, Km, ym;
        let [em, Fm, bm] = gm;
        if (0 === (nm >> Ym & 1)) return !1;
        const Vm = null !== (cm = null === (Km = am.k[mm(xm + em, Qm + Fm, Xm + bm)]) || void 0 === Km ? void 0 : Km.name) && void 0 !== cm ? cm : "",
          Dm = Zm(Vm);
        return Dm ? Dm.ly === Om && Dm.full : (null !== (ym = function(mm) {
          var xm;
          return null !== (xm = km.get(mm)) && void 0 !== xm ? xm : null
        }(Vm)) && void 0 !== ym ? ym : 0) > 0
      }))
    }
    class Sm {
      constructor() {
        this.reshapeOffsets = Dm
      }
      handles(mm) {
        return null !== Jm(mm)
      }
      affects(mm) {
        var xm, Qm;
        return bm.has(null !== (xm = null === (Qm = am.k[mm]) || void 0 === Qm ? void 0 : Qm.meta.rootName) && void 0 !== xm ? xm : "")
      }
      placedBy(mm) {
        var xm;
        return (null === (xm = am.k[mm]) || void 0 === xm ? void 0 : xm.meta.rootName) === Om.e ? Om.i : null
      }
      shape(mm, xm, Qm, Xm, gm, cm) {
        var Km, ym, em;
        const Fm = null !== (Km = null === (ym = am.k[gm]) || void 0 === ym ? void 0 : ym.name) && void 0 !== Km ? Km : "",
          bm = cm || Fm !== Om.i ? null !== (em = (0, nm.H)(Fm)) && void 0 !== em ? em : "water" : function(mm, xm, Qm, am) {
            return Dm.some(((Xm, Om) => {
              let [gm, cm, Km] = Xm;
              const ym = Pm(mm(xm + gm, Qm + cm, am + Km), "cryo");
              return null !== ym && "port" !== ym.kind && (0, nm.N)(Ym, ym, um[Om])
            })) ? "cryo" : "water"
          }(mm, xm, Qm, Xm),
          Vm = function(mm, xm, Qm, am) {
            let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Om = 0;
            return Dm.forEach(((gm, cm) => {
              let [Km, ym, em] = gm;
              const Fm = Pm(mm(xm + Km, Qm + ym, am + em), Xm);
              Fm && (0, nm.N)(Ym, Fm, um[cm]) && (Om |= 1 << cm)
            })), Om
          }(mm, xm, Qm, Xm, bm),
          tm = cm ? function(mm) {
            var xm;
            return !0 === (null === (xm = Zm(mm)) || void 0 === xm ? void 0 : xm.full)
          }(Fm) : om(mm, xm, Qm, Xm, bm, Vm);
        return (0, am.l)((0, Om.s)(bm, Vm, tm))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);