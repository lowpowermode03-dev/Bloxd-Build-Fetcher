export const id = 227;
export const ids = [227];
export const modules = {
  42352: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      g: () => Yi,
      i: () => Di,
      l: () => si,
      p: () => Pi,
      t: () => di,
      w: () => zi
    });
    var ei = Ui(39285),
      Ri = Ui(4573),
      Wi = Ui(4575),
      mi = Ui(13175),
      li = Ui(1928),
      Gi = Ui(6951),
      Ii = Ui(80),
      vi = Ui(96),
      Si = Ui(1366);

    function Pi() {
      var ii;
      return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
        children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
      })
    }

    function Di(ii) {
      var ui;
      let {
        show: Ui
      } = ii;
      (0, li.i)(Ri.e, (0, Ri.u)());
      const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
      return (0, Ii.useEffect)((() => {
        var ii;
        Ui || (null === Gi || void 0 === Gi || null === (ii = Gi.onClose) || void 0 === ii || ii.call(Gi), (0, Wi.p)())
      }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
        showing: Ui,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gi || void 0 === Gi ? void 0 : Gi.content
      })
    }
    const Zi = new Map;

    function Xi(ii) {
      let ui = Zi.get(ii);
      return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
    }

    function Qi(ii) {
      let {
        placement: ui = "bottom"
      } = ii;
      const Ui = (0, Ii.useRef)(null);
      return (0, Ii.useLayoutEffect)((() => Xi(ui).claim(Ui.current)), [ui]), (0, Si.jsx)("div", {
        ref: Ui,
        id: `clientGameHud-${ui}`,
        style: {
          display: "contents"
        }
      })
    }

    function zi(ii) {
      return (0, Gi.g)(Xi(ii))
    }

    function Yi(ii) {
      let {
        children: ui,
        placement: Ui = "bottom"
      } = ii;
      const ei = zi(Ui);
      return ei ? (0, vi.createPortal)(ui, ei) : null
    }
    const di = new Gi.c;

    function si() {
      const ii = (0, Gi.g)(di);
      return (0, Si.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ii ? void 0 : {
          "--top-hud-floor": `${ii}px`
        },
        children: (0, Si.jsx)(Qi, {
          placement: "topCentre"
        })
      })
    }
  },
  39285: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = Ui(7296),
      Ri = Ui(7288);

    function Wi(ii) {
      let {
        children: ui,
        showing: Ui,
        globallyUniqueKey: Wi,
        alwaysMountChildren: mi = !1,
        doGameplayStartStopOnShow: li = !0,
        keepsMovement: Gi = !1
      } = ii;
      return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
    }
  },
  13175: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      g: () => Ri
    });
    let ei = null;
    const Ri = function(ii) {
        const ui = {
          cycle: ii,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ei = ui, () => {
          ei === ui && (ei = null)
        }
      },
      Wi = () => {
        var ii;
        return null !== (ii = ei) && void 0 !== ii && ii.canCycle() ? ei.cycle : null
      }
  },
  65270: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      g: () => mi,
      h: () => li,
      k: () => Ii,
      m: () => Si,
      p: () => Pi,
      s: () => vi
    });
    const ei = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Ri = [0, 1, 2, 0, 2, 3],
      Wi = [4, 5];

    function mi(ii, ui, Ui, ei, Ri) {
      for (let mi = 0; mi < 6; mi++) Wi.includes(mi) === Ri && Di(ii, ui, Ui, ei, mi)
    }

    function li(ii, ui, Ui, ei) {
      for (let Ri = 0; Ri < 6; Ri++) Di(ii, ui, Ui, ei, Ri)
    }

    function Gi(ii, ui, Ui, ei, Ri) {
      for (let Wi = 0; Wi < 3; Wi++) {
        const [mi, Gi] = [(Wi + 1) % 3, (Wi + 2) % 3];
        for (const Ii of [-1, 1])
          for (const vi of [-1, 1]) {
            const Si = [Ui[0], Ui[1], Ui[2]];
            Si[mi] += Ii * ei[mi] / 2, Si[Gi] += vi * ei[Gi] / 2;
            const Pi = [Ri, Ri, Ri];
            Pi[Wi] = ei[Wi] + Ri, li(ii, ui, Si, Pi)
          }
      }
    }

    function Ii(ii, ui, Ui, Wi, mi) {
      for (let li = 0; li < 6; li++)
        for (const Gi of [0, 1]) {
          const [Ii, vi, Si] = [Gi + 2, Gi + 1, (Gi + 3) % 4], Pi = ii.length / 3;
          for (const [ui, Ri] of [
              [Gi, vi],
              [Ii, vi],
              [Ii, Si],
              [Gi, Si]
            ])
            for (let Gi = 0; Gi < 3; Gi++) {
              const Ii = ei[3 * (4 * li + ui) + Gi],
                vi = ei[3 * (4 * li + Ri) + Gi];
              ii.push((Ii + (vi - Ii) * mi) * Wi / 2 + Ui[Gi])
            }
          for (const ii of Ri) ui.push(Pi + ii)
        }
    }

    function vi(ii, ui, Ui) {
      const ei = [ui[0] - ii[0], ui[1] - ii[1], ui[2] - ii[2]],
        Ri = [(ii[0] + ui[0]) / 2, (ii[1] + ui[1]) / 2, (ii[2] + ui[2]) / 2],
        Wi = [];
      for (let mi = 0; mi < 3; mi++) {
        const li = (mi + 1) % 3,
          Gi = (mi + 2) % 3;
        for (const Ii of [ii[li], ui[li]])
          for (const vi of [ii[Gi], ui[Gi]]) {
            const ii = [0, 0, 0],
              ui = [Ui, Ui, Ui];
            ii[mi] = Ri[mi], ui[mi] = ei[mi] + Ui, ii[li] = Ii, ii[Gi] = vi, Wi.push([ii, ui])
          }
      }
      return Wi
    }

    function Si(ii, ui, Ui) {
      const ei = ui[0][0],
        Ri = [],
        Wi = [];
      for (const [mi, Gi] of ui) li(Ri, Wi, [mi[0] - ei[0], mi[1] - ei[1], mi[2] - ei[2]], Gi);
      return ii.createGameMesh({
        positions: Ri,
        indices: Wi
      }, Ui, ei)
    }

    function Pi(ii, ui, Ui, ei) {
      const Ri = [],
        Wi = [];
      for (const [mi, Gi, Ii, vi, Si, Pi] of ui) li(Ri, Wi, [vi + .5, Si + .5, Pi + .5], [mi, Gi, Ii]);
      return ii.createGameMesh({
        positions: Ri,
        indices: Wi
      }, Ui, ei)
    }

    function Di(ii, ui, Ui, Wi, mi) {
      let [li, Gi, Ii] = Ui, [vi, Si, Pi] = Wi;
      const Di = ii.length / 3;
      for (let Ri = 4 * mi; Ri < 4 * mi + 4; Ri++) ii.push(ei[3 * Ri] * vi / 2 + li, ei[3 * Ri + 1] * Si / 2 + Gi, ei[3 * Ri + 2] * Pi / 2 + Ii);
      for (const ei of Ri) ui.push(Di + ei)
    }
  },
  65484: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li
    });
    var ei = Ui(65478);
    const Ri = 5,
      Wi = [0, 0, 0],
      mi = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function li(ii, ui, Ui, li, Gi, Ii) {
      let [vi, Si, Pi] = li;
      const Di = (vi + .5 - Ui[0]) ** 2 + (Si - Ui[1]) ** 2 + (Pi + .5 - Ui[2]) ** 2;
      let Zi = null;
      Di <= Ii ** 2 && (Wi[0] = vi + .5, Wi[1] = Si + Gi, Wi[2] = Pi + .5, Zi = ui.projectWorldPosToViewport(Wi));
      const Xi = null !== Zi && Zi.x > -Ri && Zi.x < 100 + Ri && Zi.y > -Ri && Zi.y < 100 + Ri;
      return (0, ei.c)(ii, !Xi), Xi ? (mi.x = Zi.x, mi.y = Zi.y, mi.distSq = Di, mi) : null
    }
  },
  65478: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      c: () => Wi
    });
    const ei = new WeakMap;

    function Ri(ii) {
      let ui = ei.get(ii);
      return ui || (ui = {
        hidden: ii.hidden,
        x: NaN,
        y: NaN
      }, ei.set(ii, ui)), ui
    }

    function Wi(ii, ui) {
      const Ui = Ri(ii);
      Ui.hidden !== ui && (Ui.hidden = ui, ii.hidden = ui)
    }

    function mi(ii, ui, Ui) {
      const ei = Ri(ii);
      ei.x === ui && ei.y === Ui || (ei.x = ui, ei.y = Ui, ii.style.translate = `${ui}vw ${Ui}vh`)
    }
  },
  65471: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => si,
      B: () => Pi,
      F: () => Xi,
      G: () => zi,
      H: () => Ri,
      d: () => vi,
      e: () => Gi,
      f: () => di,
      g: () => Ii,
      k: () => li,
      l: () => mi,
      n: () => Wi,
      o: () => Di,
      r: () => ti,
      u: () => Ti,
      x: () => Oi
    });
    var ei = Ui(10088);

    function Ri(ii) {
      return Math.floor(ii).toLocaleString("en-US")
    }
    const Wi = 2e3,
      mi = .005,
      li = .001,
      Gi = 2,
      Ii = "Fluid Tank",
      vi = "Coolant Mixer",
      Si = 144;

    function Pi(ii) {
      const ui = ii.split("|")[0];
      return (0, ei.i)(ui) ? ui === ei.b ? "cryo" : "water" : null
    }
    const Di = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Zi = 63;

    function Xi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Ui = ui ? function(ii, ui, Ui) {
        const ei = Di.findIndex((ei => {
          let [Ri, Wi, mi] = ei;
          return Ri === ii && Wi === ui && mi === Ui
        }));
        return ei < 0 ? 0 : 1 << ei
      }(ui[0], ui[1], ui[2]) : 0;
      return "maker" === ii ? {
        kind: ii,
        faces: Ui
      } : "user" === ii ? {
        kind: ii,
        faces: Zi & ~Ui
      } : {
        kind: ii,
        faces: Zi
      }
    }

    function Qi(ii) {
      return "pipe" === ii || "tank" === ii || "maker" === ii
    }

    function zi(ii, ui, Ui) {
      return 0 !== (ii.faces & 1 << Ui) && 0 !== (ui.faces & 1 << (1 ^ Ui)) && (Qi(ii.kind) || Qi(ui.kind))
    }
    const Yi = (ii, ui, Ui, ei) => ({
        input: ii,
        inputAmount: ei,
        output: ui,
        outputAmount: Ui
      }),
      di = {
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
          recipes: [Yi("Uranium Grit", "Uranium Pellet", 1, 12), Yi("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Yi("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Si,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function si(ii, ui) {
      return 1e3 * (null !== ui && void 0 !== ui ? ui : 0) / ii.opMs
    }

    function Oi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ui = si(di["Coolant Mixer"], Si) * ui;
      return ii <= 0 ? 0 : Math.ceil(ii / Ui - 1e-9)
    }
    const ti = "baf2Water",
      Ti = "baf2WaterRequest"
  },
  65508: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => gi,
      f: () => si,
      g: () => di
    });
    var ei = Ui(10003),
      Ri = Ui(10024),
      Wi = Ui(10088),
      mi = Ui(65471),
      li = Ui(10080);
    const Gi = (0, mi.F)("pipe"),
      Ii = (0, mi.F)("tank"),
      vi = (0, mi.F)("port"),
      Si = "Reactor Port";

    function Pi(ii, ui, Ui) {
      const ei = new Set([Wi.e, Wi.b, Si, ...ui, ...Ui, ...ii ? [mi.g] : []]);
      return {
        makers: new Set(ui),
        roots: ei
      }
    }
    const Di = {
        water: Pi(!0, ["Condenser"], ["Centrifuge", "Synthesizer", mi.d]),
        cryo: Pi(!1, [mi.d], [])
      },
      Zi = new Set([...Di.water.roots, ...Di.cryo.roots]),
      Xi = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Qi = Ri.e.map((ii => Xi[ii])),
      zi = Qi.map((ii => {
        let [ui, Ui, ei] = ii;
        return mi.o.findIndex((ii => {
          let [Ri, Wi, mi] = ii;
          return Ri === ui && Wi === Ui && mi === ei
        }))
      }));

    function Yi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Ui = ei.n[ii],
        Ri = null === Ui || void 0 === Ui ? void 0 : Ui.meta.rootName,
        Pi = Di[ui];
      if (!Ri || !Pi.roots.has(Ri)) return null;
      if ((0, Wi.i)(Ri)) return (0, mi.B)(Ui.name) === ui ? Gi : null;
      if (Ri === mi.g) return Ii;
      if (Ri === Si) return Ui.name.endsWith("|Water") ? vi : null;
      const [Zi, Xi] = li.g[(Ui.meta.rot || 1) - 1];
      return (0, mi.F)(Pi.makers.has(Ri) ? "maker" : "user", [-Zi, 0, -Xi])
    }

    function di(ii, ui, Ui, Ri) {
      let Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: li
      } = Di[Wi];
      return Qi.some(((Ii, vi) => {
        var Si, Pi;
        let [Di, Zi, Xi] = Ii;
        const Qi = ii(ui + Di, Ui + Zi, Ri + Xi),
          di = Yi(Qi, Wi);
        return null !== di && li.has(null !== (Si = null === (Pi = ei.n[Qi]) || void 0 === Pi ? void 0 : Pi.meta.rootName) && void 0 !== Si ? Si : "") && !(0, mi.G)(Gi, di, zi[vi])
      }))
    }

    function si(ii) {
      const ui = ei.n[ii];
      return ui ? (0, mi.B)(ui.name) : null
    }
    let Oi = null;

    function ti(ii) {
      if (!Oi) {
        Oi = new Map;
        for (const ii of ["water", "cryo"])
          for (let ui = 0; ui < 64; ui++)
            for (const Ui of [!1, !0]) Oi.set((0, Wi.m)(ii, ui, Ui), {
              lP: ii,
              mask: ui,
              full: Ui
            })
      }
      return Oi.get(ii)
    }
    const Ti = new Map(Array.from({
      length: Wi.h + 1
    }, ((ii, ui) => [(0, Wi.q)(ui), ui])));

    function qi(ii, ui, Ui, Ri, Wi, mi) {
      return Qi.some(((li, Gi) => {
        var Ii, vi, Si;
        let [Pi, Di, Zi] = li;
        if (0 === (mi >> Gi & 1)) return !1;
        const Xi = null !== (Ii = null === (vi = ei.n[ii(ui + Pi, Ui + Di, Ri + Zi)]) || void 0 === vi ? void 0 : vi.name) && void 0 !== Ii ? Ii : "",
          Qi = ti(Xi);
        return Qi ? Qi.lP === Wi && Qi.full : (null !== (Si = function(ii) {
          var ui;
          return null !== (ui = Ti.get(ii)) && void 0 !== ui ? ui : null
        }(Xi)) && void 0 !== Si ? Si : 0) > 0
      }))
    }
    class gi {
      constructor() {
        this.reshapeOffsets = Qi
      }
      handles(ii) {
        return null !== si(ii)
      }
      affects(ii) {
        var ui, Ui;
        return Zi.has(null !== (ui = null === (Ui = ei.n[ii]) || void 0 === Ui ? void 0 : Ui.meta.rootName) && void 0 !== ui ? ui : "")
      }
      placedBy(ii) {
        var ui;
        return (null === (ui = ei.n[ii]) || void 0 === ui ? void 0 : ui.meta.rootName) === Wi.b ? Wi.e : null
      }
      shape(ii, ui, Ui, Ri, li, Ii) {
        var vi, Si, Pi;
        const Di = null !== (vi = null === (Si = ei.n[li]) || void 0 === Si ? void 0 : Si.name) && void 0 !== vi ? vi : "",
          Zi = Ii || Di !== Wi.e ? null !== (Pi = (0, mi.B)(Di)) && void 0 !== Pi ? Pi : "water" : function(ii, ui, Ui, ei) {
            return Qi.some(((Ri, Wi) => {
              let [li, Ii, vi] = Ri;
              const Si = Yi(ii(ui + li, Ui + Ii, ei + vi), "cryo");
              return null !== Si && "port" !== Si.kind && (0, mi.G)(Gi, Si, zi[Wi])
            })) ? "cryo" : "water"
          }(ii, ui, Ui, Ri),
          Xi = function(ii, ui, Ui, ei) {
            let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Wi = 0;
            return Qi.forEach(((li, Ii) => {
              let [vi, Si, Pi] = li;
              const Di = Yi(ii(ui + vi, Ui + Si, ei + Pi), Ri);
              Di && (0, mi.G)(Gi, Di, zi[Ii]) && (Wi |= 1 << Ii)
            })), Wi
          }(ii, ui, Ui, Ri, Zi),
          di = Ii ? function(ii) {
            var ui;
            return !0 === (null === (ui = ti(ii)) || void 0 === ui ? void 0 : ui.full)
          }(Di) : qi(ii, ui, Ui, Ri, Zi, Xi);
        return (0, ei.q)((0, Wi.m)(Zi, Xi, di))
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);