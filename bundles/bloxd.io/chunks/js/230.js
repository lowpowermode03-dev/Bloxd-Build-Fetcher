export const id = 230;
export const ids = [230];
export const modules = {
  43162: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      c: () => Nm,
      d: () => am,
      f: () => pm,
      j: () => bm,
      m: () => sm,
      p: () => Im
    });
    var dm = Um(40010),
      xm = Um(5e3),
      Am = Um(5002),
      Dm = Um(13587),
      Bm = Um(1934),
      Pm = Um(7287),
      Lm = Um(50),
      Fm = Um(65),
      hm = Um(1361);

    function bm() {
      var mm;
      return (0, Bm.h)(xm.c, (0, xm.D)()), (0, hm.jsx)(hm.Fragment, {
        children: null === (mm = (0, xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function am(mm) {
      var Hm;
      let {
        show: Um
      } = mm;
      (0, Bm.h)(xm.c, (0, xm.D)());
      const Pm = null === (Hm = (0, xm.D)()) || void 0 === Hm ? void 0 : Hm.menu;
      return (0, Lm.useEffect)((() => {
        var mm;
        Um || (null === Pm || void 0 === Pm || null === (mm = Pm.onClose) || void 0 === mm || mm.call(Pm), (0, Am.s)())
      }), [Um, Pm]), (0, Lm.useEffect)((() => Um ? (0, Dm.f)(Am.A, Am.g) : void 0), [Um]), (0, hm.jsx)(dm.b, {
        showing: Um,
        globallyUniqueKey: "clientGameMenu",
        children: null === Pm || void 0 === Pm ? void 0 : Pm.content
      })
    }
    const km = new Map;

    function Rm(mm) {
      let Hm = km.get(mm);
      return Hm || (Hm = new Pm.c, km.set(mm, Hm)), Hm
    }

    function lm(mm) {
      let {
        placement: Hm = "bottom"
      } = mm;
      const Um = (0, Lm.useRef)(null);
      return (0, Lm.useLayoutEffect)((() => Rm(Hm).claim(Um.current)), [Hm]), (0, hm.jsx)("div", {
        ref: Um,
        id: `clientGameHud-${Hm}`,
        style: {
          display: "contents"
        }
      })
    }

    function Im(mm) {
      return (0, Pm.d)(Rm(mm))
    }

    function Nm(mm) {
      let {
        children: Hm,
        placement: Um = "bottom"
      } = mm;
      const dm = Im(Um);
      return dm ? (0, Fm.createPortal)(Hm, dm) : null
    }
    const sm = new Pm.c;

    function pm() {
      const mm = (0, Pm.d)(sm);
      return (0, hm.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, hm.jsx)(lm, {
          placement: "topCentre"
        })
      })
    }
  },
  40010: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(7644),
      xm = Um(7636);

    function Am(mm) {
      let {
        children: Hm,
        showing: Um,
        globallyUniqueKey: Am,
        alwaysMountChildren: Dm = !1,
        doGameplayStartStopOnShow: Bm = !0,
        keepsMovement: Pm = !1
      } = mm;
      return (0, xm.c)(!0, Um, Am, Pm), (0, dm.e)(Bm, Um), Um || Dm ? Hm : null
    }
  },
  13587: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => xm
    });
    let dm = null;
    const xm = function(mm) {
        const Hm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dm = Hm, () => {
          dm === Hm && (dm = null)
        }
      },
      Am = () => {
        var mm;
        return null !== (mm = dm) && void 0 !== mm && mm.canCycle() ? dm.cycle : null
      }
  },
  66069: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm,
      h: () => Dm,
      i: () => Bm,
      j: () => Lm,
      k: () => hm,
      l: () => bm,
      m: () => Fm
    });
    const dm = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      xm = [0, 1, 2, 0, 2, 3],
      Am = [4, 5];

    function Dm(mm, Hm, Um, dm, xm) {
      for (let Dm = 0; Dm < 6; Dm++) Am.includes(Dm) === xm && am(mm, Hm, Um, dm, Dm)
    }

    function Bm(mm, Hm, Um, dm) {
      for (let xm = 0; xm < 6; xm++) am(mm, Hm, Um, dm, xm)
    }

    function Pm(mm, Hm, Um, dm, xm) {
      for (let Am = 0; Am < 3; Am++) {
        const [Dm, Pm] = [(Am + 1) % 3, (Am + 2) % 3];
        for (const Lm of [-1, 1])
          for (const Fm of [-1, 1]) {
            const hm = [Um[0], Um[1], Um[2]];
            hm[Dm] += Lm * dm[Dm] / 2, hm[Pm] += Fm * dm[Pm] / 2;
            const bm = [xm, xm, xm];
            bm[Am] = dm[Am] + xm, Bm(mm, Hm, hm, bm)
          }
      }
    }

    function Lm(mm, Hm, Um, Am, Dm) {
      for (let Bm = 0; Bm < 6; Bm++)
        for (const Pm of [0, 1]) {
          const [Lm, Fm, hm] = [Pm + 2, Pm + 1, (Pm + 3) % 4], bm = mm.length / 3;
          for (const [Hm, xm] of [
              [Pm, Fm],
              [Lm, Fm],
              [Lm, hm],
              [Pm, hm]
            ])
            for (let Pm = 0; Pm < 3; Pm++) {
              const Lm = dm[3 * (4 * Bm + Hm) + Pm],
                Fm = dm[3 * (4 * Bm + xm) + Pm];
              mm.push((Lm + (Fm - Lm) * Dm) * Am / 2 + Um[Pm])
            }
          for (const mm of xm) Hm.push(bm + mm)
        }
    }

    function Fm(mm, Hm, Um) {
      const dm = [Hm[0] - mm[0], Hm[1] - mm[1], Hm[2] - mm[2]],
        xm = [(mm[0] + Hm[0]) / 2, (mm[1] + Hm[1]) / 2, (mm[2] + Hm[2]) / 2],
        Am = [];
      for (let Dm = 0; Dm < 3; Dm++) {
        const Bm = (Dm + 1) % 3,
          Pm = (Dm + 2) % 3;
        for (const Lm of [mm[Bm], Hm[Bm]])
          for (const Fm of [mm[Pm], Hm[Pm]]) {
            const mm = [0, 0, 0],
              Hm = [Um, Um, Um];
            mm[Dm] = xm[Dm], Hm[Dm] = dm[Dm] + Um, mm[Bm] = Lm, mm[Pm] = Fm, Am.push([mm, Hm])
          }
      }
      return Am
    }

    function hm(mm, Hm, Um) {
      const dm = Hm[0][0],
        xm = [],
        Am = [];
      for (const [Dm, Pm] of Hm) Bm(xm, Am, [Dm[0] - dm[0], Dm[1] - dm[1], Dm[2] - dm[2]], Pm);
      return mm.createGameMesh({
        positions: xm,
        indices: Am
      }, Um, dm)
    }

    function bm(mm, Hm, Um, dm) {
      const xm = [],
        Am = [];
      for (const [Dm, Pm, Lm, Fm, hm, bm] of Hm) Bm(xm, Am, [Fm + .5, hm + .5, bm + .5], [Dm, Pm, Lm]);
      return mm.createGameMesh({
        positions: xm,
        indices: Am
      }, Um, dm)
    }

    function am(mm, Hm, Um, Am, Dm) {
      let [Bm, Pm, Lm] = Um, [Fm, hm, bm] = Am;
      const am = mm.length / 3;
      for (let xm = 4 * Dm; xm < 4 * Dm + 4; xm++) mm.push(dm[3 * xm] * Fm / 2 + Bm, dm[3 * xm + 1] * hm / 2 + Pm, dm[3 * xm + 2] * bm / 2 + Lm);
      for (const dm of xm) Hm.push(am + dm)
    }
  },
  66243: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm
    });
    var dm = Um(66236);
    const xm = 5,
      Am = [0, 0, 0],
      Dm = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Bm(mm, Hm, Um, Bm, Pm, Lm) {
      let [Fm, hm, bm] = Bm;
      const am = (Fm + .5 - Um[0]) ** 2 + (hm - Um[1]) ** 2 + (bm + .5 - Um[2]) ** 2;
      let km = null;
      am <= Lm ** 2 && (Am[0] = Fm + .5, Am[1] = hm + Pm, Am[2] = bm + .5, km = Hm.projectWorldPosToViewport(Am));
      const Rm = null !== km && km.x > -xm && km.x < 100 + xm && km.y > -xm && km.y < 100 + xm;
      return (0, dm.d)(mm, !Rm), Rm ? (Dm.x = km.x, Dm.y = km.y, Dm.distSq = am, Dm) : null
    }
  },
  66236: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      d: () => Am
    });
    const dm = new WeakMap;

    function xm(mm) {
      let Hm = dm.get(mm);
      return Hm || (Hm = {
        hidden: mm.hidden,
        x: NaN,
        y: NaN
      }, dm.set(mm, Hm)), Hm
    }

    function Am(mm, Hm) {
      const Um = xm(mm);
      Um.hidden !== Hm && (Um.hidden = Hm, mm.hidden = Hm)
    }

    function Dm(mm, Hm, Um) {
      const dm = xm(mm);
      dm.x === Hm && dm.y === Um || (dm.x = Hm, dm.y = Um, mm.style.translate = `${Hm}vw ${Um}vh`)
    }
  },
  66234: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Qm,
      E: () => Mm,
      I: () => pm,
      L: () => bm,
      O: () => Rm,
      R: () => Im,
      S: () => xm,
      d: () => Fm,
      h: () => Pm,
      l: () => sm,
      m: () => Lm,
      o: () => Bm,
      r: () => Dm,
      s: () => Am,
      w: () => am,
      y: () => Km
    });
    var dm = Um(10557);

    function xm(mm) {
      return Math.floor(mm).toLocaleString("en-US")
    }
    const Am = 2e3,
      Dm = .005,
      Bm = .001,
      Pm = 2,
      Lm = "Fluid Tank",
      Fm = "Coolant Mixer",
      hm = 144;

    function bm(mm) {
      const Hm = mm.split("|")[0];
      return (0, dm.i)(Hm) ? Hm === dm.b ? "cryo" : "water" : null
    }
    const am = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      km = 63;

    function Rm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Um = Hm ? function(mm, Hm, Um) {
        const dm = am.findIndex((dm => {
          let [xm, Am, Dm] = dm;
          return xm === mm && Am === Hm && Dm === Um
        }));
        return dm < 0 ? 0 : 1 << dm
      }(Hm[0], Hm[1], Hm[2]) : 0;
      return "maker" === mm ? {
        kind: mm,
        faces: Um
      } : "user" === mm ? {
        kind: mm,
        faces: km & ~Um
      } : {
        kind: mm,
        faces: km
      }
    }

    function lm(mm) {
      return "pipe" === mm || "tank" === mm || "maker" === mm
    }

    function Im(mm, Hm, Um) {
      return 0 !== (mm.faces & 1 << Um) && 0 !== (Hm.faces & 1 << (1 ^ Um)) && (lm(mm.kind) || lm(Hm.kind))
    }
    const Nm = (mm, Hm, Um, dm) => ({
        input: mm,
        inputAmount: dm,
        output: Hm,
        outputAmount: Um
      }),
      sm = {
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
          recipes: [Nm("Uranium Grit", "Uranium Pellet", 1, 12), Nm("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Nm("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: hm,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function pm(mm, Hm) {
      return 1e3 * (null !== Hm && void 0 !== Hm ? Hm : 0) / mm.opMs
    }

    function Mm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Um = pm(sm["Coolant Mixer"], hm) * Hm;
      return mm <= 0 ? 0 : Math.ceil(mm / Um - 1e-9)
    }
    const Km = "baf2Water",
      Qm = "baf2WaterRequest"
  },
  66259: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => cm,
      c: () => pm,
      g: () => sm
    });
    var dm = Um(10466),
      xm = Um(10487),
      Am = Um(10557),
      Dm = Um(66234),
      Bm = Um(10545);
    const Pm = (0, Dm.O)("pipe"),
      Lm = (0, Dm.O)("tank"),
      Fm = (0, Dm.O)("port"),
      hm = "Reactor Port";

    function bm(mm, Hm, Um) {
      const dm = new Set([Am.d, Am.b, hm, ...Hm, ...Um, ...mm ? [Dm.m] : []]);
      return {
        makers: new Set(Hm),
        roots: dm
      }
    }
    const am = {
        water: bm(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Dm.d]),
        cryo: bm(!1, [Dm.d], [])
      },
      km = new Set([...am.water.roots, ...am.cryo.roots]),
      Rm = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      lm = xm.c.map((mm => Rm[mm])),
      Im = lm.map((mm => {
        let [Hm, Um, dm] = mm;
        return Dm.w.findIndex((mm => {
          let [xm, Am, Dm] = mm;
          return xm === Hm && Am === Um && Dm === dm
        }))
      }));

    function Nm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Um = dm.k[mm],
        xm = null === Um || void 0 === Um ? void 0 : Um.meta.rootName,
        bm = am[Hm];
      if (!xm || !bm.roots.has(xm)) return null;
      if ((0, Am.i)(xm)) return (0, Dm.L)(Um.name) === Hm ? Pm : null;
      if (xm === Dm.m) return Lm;
      if (xm === hm) return Um.name.endsWith("|Water") ? Fm : null;
      const [km, Rm] = Bm.c[(Um.meta.rot || 1) - 1];
      return (0, Dm.O)(bm.makers.has(xm) ? "maker" : "user", [-km, 0, -Rm])
    }

    function sm(mm, Hm, Um, xm) {
      let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Bm
      } = am[Am];
      return lm.some(((Lm, Fm) => {
        var hm, bm;
        let [am, km, Rm] = Lm;
        const lm = mm(Hm + am, Um + km, xm + Rm),
          sm = Nm(lm, Am);
        return null !== sm && Bm.has(null !== (hm = null === (bm = dm.k[lm]) || void 0 === bm ? void 0 : bm.meta.rootName) && void 0 !== hm ? hm : "") && !(0, Dm.R)(Pm, sm, Im[Fm])
      }))
    }

    function pm(mm) {
      const Hm = dm.k[mm];
      return Hm ? (0, Dm.L)(Hm.name) : null
    }
    let Mm = null;

    function Km(mm) {
      if (!Mm) {
        Mm = new Map;
        for (const mm of ["water", "cryo"])
          for (let Hm = 0; Hm < 64; Hm++)
            for (const Um of [!1, !0]) Mm.set((0, Am.j)(mm, Hm, Um), {
              zb: mm,
              mask: Hm,
              full: Um
            })
      }
      return Mm.get(mm)
    }
    const Qm = new Map(Array.from({
      length: Am.e + 1
    }, ((mm, Hm) => [(0, Am.l)(Hm), Hm])));

    function qm(mm, Hm, Um, xm, Am, Dm) {
      return lm.some(((Bm, Pm) => {
        var Lm, Fm, hm;
        let [bm, am, km] = Bm;
        if (0 === (Dm >> Pm & 1)) return !1;
        const Rm = null !== (Lm = null === (Fm = dm.k[mm(Hm + bm, Um + am, xm + km)]) || void 0 === Fm ? void 0 : Fm.name) && void 0 !== Lm ? Lm : "",
          lm = Km(Rm);
        return lm ? lm.zb === Am && lm.full : (null !== (hm = function(mm) {
          var Hm;
          return null !== (Hm = Qm.get(mm)) && void 0 !== Hm ? Hm : null
        }(Rm)) && void 0 !== hm ? hm : 0) > 0
      }))
    }
    class cm {
      constructor() {
        this.reshapeOffsets = lm
      }
      handles(mm) {
        return null !== pm(mm)
      }
      affects(mm) {
        var Hm, Um;
        return km.has(null !== (Hm = null === (Um = dm.k[mm]) || void 0 === Um ? void 0 : Um.meta.rootName) && void 0 !== Hm ? Hm : "")
      }
      placedBy(mm) {
        var Hm;
        return (null === (Hm = dm.k[mm]) || void 0 === Hm ? void 0 : Hm.meta.rootName) === Am.b ? Am.d : null
      }
      shape(mm, Hm, Um, xm, Bm, Lm) {
        var Fm, hm, bm;
        const am = null !== (Fm = null === (hm = dm.k[Bm]) || void 0 === hm ? void 0 : hm.name) && void 0 !== Fm ? Fm : "",
          km = Lm || am !== Am.d ? null !== (bm = (0, Dm.L)(am)) && void 0 !== bm ? bm : "water" : function(mm, Hm, Um, dm) {
            return lm.some(((xm, Am) => {
              let [Bm, Lm, Fm] = xm;
              const hm = Nm(mm(Hm + Bm, Um + Lm, dm + Fm), "cryo");
              return null !== hm && "port" !== hm.kind && (0, Dm.R)(Pm, hm, Im[Am])
            })) ? "cryo" : "water"
          }(mm, Hm, Um, xm),
          Rm = function(mm, Hm, Um, dm) {
            let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Am = 0;
            return lm.forEach(((Bm, Lm) => {
              let [Fm, hm, bm] = Bm;
              const am = Nm(mm(Hm + Fm, Um + hm, dm + bm), xm);
              am && (0, Dm.R)(Pm, am, Im[Lm]) && (Am |= 1 << Lm)
            })), Am
          }(mm, Hm, Um, xm, km),
          sm = Lm ? function(mm) {
            var Hm;
            return !0 === (null === (Hm = Km(mm)) || void 0 === Hm ? void 0 : Hm.full)
          }(am) : qm(mm, Hm, Um, xm, km, Rm);
        return (0, dm.m)((0, Am.j)(km, Rm, sm))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);