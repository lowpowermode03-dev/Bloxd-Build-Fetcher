export const id = 230;
export const ids = [230];
export const modules = {
  42888: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      h: () => nw,
      j: () => mw,
      m: () => Iw,
      q: () => bw,
      t: () => Vw,
      v: () => Mw
    });
    var sw = xw(39867),
      Kw = xw(5027),
      ow = xw(5035),
      vw = xw(13466),
      Ow = xw(2038),
      Ww = xw(7286),
      Sw = xw(66),
      Cw = xw(77),
      Hw = xw(1446);

    function bw() {
      var ww;
      return (0, Ow.j)(Kw.e, (0, Kw.z)()), (0, Hw.jsx)(Hw.Fragment, {
        children: null === (ww = (0, Kw.z)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function mw(ww) {
      var dw;
      let {
        show: xw
      } = ww;
      (0, Ow.j)(Kw.e, (0, Kw.z)());
      const Ww = null === (dw = (0, Kw.z)()) || void 0 === dw ? void 0 : dw.menu;
      return (0, Sw.useEffect)((() => {
        var ww;
        xw || (null === Ww || void 0 === Ww || null === (ww = Ww.onClose) || void 0 === ww || ww.call(Ww), (0, ow.o)())
      }), [xw, Ww]), (0, Sw.useEffect)((() => xw ? (0, vw.f)(ow.t, ow.e) : void 0), [xw]), (0, Hw.jsx)(sw.c, {
        showing: xw,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ww || void 0 === Ww ? void 0 : Ww.content
      })
    }
    const Dw = new Map;

    function Yw(ww) {
      let dw = Dw.get(ww);
      return dw || (dw = new Ww.e, Dw.set(ww, dw)), dw
    }

    function tw(ww) {
      let {
        placement: dw = "bottom"
      } = ww;
      const xw = (0, Sw.useRef)(null);
      return (0, Sw.useLayoutEffect)((() => Yw(dw).claim(xw.current)), [dw]), (0, Hw.jsx)("div", {
        ref: xw,
        id: `clientGameHud-${dw}`,
        style: {
          display: "contents"
        }
      })
    }

    function Mw(ww) {
      return (0, Ww.f)(Yw(ww))
    }

    function nw(ww) {
      let {
        children: dw,
        placement: xw = "bottom"
      } = ww;
      const sw = Mw(xw);
      return sw ? (0, Cw.createPortal)(dw, sw) : null
    }
    const Vw = new Ww.e;

    function Iw() {
      const ww = (0, Ww.f)(Vw);
      return (0, Hw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, Hw.jsx)(tw, {
          placement: "topCentre"
        })
      })
    }
  },
  39867: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(7630),
      Kw = xw(7617);

    function ow(ww) {
      let {
        children: dw,
        showing: xw,
        globallyUniqueKey: ow,
        alwaysMountChildren: vw = !1,
        doGameplayStartStopOnShow: Ow = !0,
        keepsMovement: Ww = !1
      } = ww;
      return (0, Kw.c)(!0, xw, ow, Ww), (0, sw.b)(Ow, xw), xw || vw ? dw : null
    }
  },
  13466: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      f: () => Kw
    });
    let sw = null;
    const Kw = function(ww) {
        const dw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return sw = dw, () => {
          sw === dw && (sw = null)
        }
      },
      ow = () => {
        var ww;
        return null !== (ww = sw) && void 0 !== ww && ww.canCycle() ? sw.cycle : null
      }
  },
  65617: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      e: () => vw,
      i: () => Ow,
      l: () => Sw,
      n: () => Hw,
      q: () => bw,
      s: () => Cw
    });
    const sw = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Kw = [0, 1, 2, 0, 2, 3],
      ow = [4, 5];

    function vw(ww, dw, xw, sw, Kw) {
      for (let vw = 0; vw < 6; vw++) ow.includes(vw) === Kw && mw(ww, dw, xw, sw, vw)
    }

    function Ow(ww, dw, xw, sw) {
      for (let Kw = 0; Kw < 6; Kw++) mw(ww, dw, xw, sw, Kw)
    }

    function Ww(ww, dw, xw, sw, Kw) {
      for (let ow = 0; ow < 3; ow++) {
        const [vw, Ww] = [(ow + 1) % 3, (ow + 2) % 3];
        for (const Sw of [-1, 1])
          for (const Cw of [-1, 1]) {
            const Hw = [xw[0], xw[1], xw[2]];
            Hw[vw] += Sw * sw[vw] / 2, Hw[Ww] += Cw * sw[Ww] / 2;
            const bw = [Kw, Kw, Kw];
            bw[ow] = sw[ow] + Kw, Ow(ww, dw, Hw, bw)
          }
      }
    }

    function Sw(ww, dw, xw, ow, vw) {
      for (let Ow = 0; Ow < 6; Ow++)
        for (const Ww of [0, 1]) {
          const [Sw, Cw, Hw] = [Ww + 2, Ww + 1, (Ww + 3) % 4], bw = ww.length / 3;
          for (const [dw, Kw] of [
              [Ww, Cw],
              [Sw, Cw],
              [Sw, Hw],
              [Ww, Hw]
            ])
            for (let Ww = 0; Ww < 3; Ww++) {
              const Sw = sw[3 * (4 * Ow + dw) + Ww],
                Cw = sw[3 * (4 * Ow + Kw) + Ww];
              ww.push((Sw + (Cw - Sw) * vw) * ow / 2 + xw[Ww])
            }
          for (const ww of Kw) dw.push(bw + ww)
        }
    }

    function Cw(ww, dw, xw) {
      const sw = [dw[0] - ww[0], dw[1] - ww[1], dw[2] - ww[2]],
        Kw = [(ww[0] + dw[0]) / 2, (ww[1] + dw[1]) / 2, (ww[2] + dw[2]) / 2],
        ow = [];
      for (let vw = 0; vw < 3; vw++) {
        const Ow = (vw + 1) % 3,
          Ww = (vw + 2) % 3;
        for (const Sw of [ww[Ow], dw[Ow]])
          for (const Cw of [ww[Ww], dw[Ww]]) {
            const ww = [0, 0, 0],
              dw = [xw, xw, xw];
            ww[vw] = Kw[vw], dw[vw] = sw[vw] + xw, ww[Ow] = Sw, ww[Ww] = Cw, ow.push([ww, dw])
          }
      }
      return ow
    }

    function Hw(ww, dw, xw) {
      const sw = dw[0][0],
        Kw = [],
        ow = [];
      for (const [vw, Ww] of dw) Ow(Kw, ow, [vw[0] - sw[0], vw[1] - sw[1], vw[2] - sw[2]], Ww);
      return ww.createGameMesh({
        positions: Kw,
        indices: ow
      }, xw, sw)
    }

    function bw(ww, dw, xw, sw) {
      const Kw = [],
        ow = [];
      for (const [vw, Ww, Sw, Cw, Hw, bw] of dw) Ow(Kw, ow, [Cw + .5, Hw + .5, bw + .5], [vw, Ww, Sw]);
      return ww.createGameMesh({
        positions: Kw,
        indices: ow
      }, xw, sw)
    }

    function mw(ww, dw, xw, ow, vw) {
      let [Ow, Ww, Sw] = xw, [Cw, Hw, bw] = ow;
      const mw = ww.length / 3;
      for (let Kw = 4 * vw; Kw < 4 * vw + 4; Kw++) ww.push(sw[3 * Kw] * Cw / 2 + Ow, sw[3 * Kw + 1] * Hw / 2 + Ww, sw[3 * Kw + 2] * bw / 2 + Sw);
      for (const sw of Kw) dw.push(mw + sw)
    }
  },
  65799: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow
    });
    var sw = xw(65793);
    const Kw = 5,
      ow = [0, 0, 0],
      vw = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Ow(ww, dw, xw, Ow, Ww, Sw) {
      let [Cw, Hw, bw] = Ow;
      const mw = (Cw + .5 - xw[0]) ** 2 + (Hw - xw[1]) ** 2 + (bw + .5 - xw[2]) ** 2;
      let Dw = null;
      mw <= Sw ** 2 && (ow[0] = Cw + .5, ow[1] = Hw + Ww, ow[2] = bw + .5, Dw = dw.projectWorldPosToViewport(ow));
      const Yw = null !== Dw && Dw.x > -Kw && Dw.x < 100 + Kw && Dw.y > -Kw && Dw.y < 100 + Kw;
      return (0, sw.e)(ww, !Yw), Yw ? (vw.x = Dw.x, vw.y = Dw.y, vw.distSq = mw, vw) : null
    }
  },
  65793: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      e: () => ow
    });
    const sw = new WeakMap;

    function Kw(ww) {
      let dw = sw.get(ww);
      return dw || (dw = {
        hidden: ww.hidden,
        x: NaN,
        y: NaN
      }, sw.set(ww, dw)), dw
    }

    function ow(ww, dw) {
      const xw = Kw(ww);
      xw.hidden !== dw && (xw.hidden = dw, ww.hidden = dw)
    }

    function vw(ww, dw, xw) {
      const sw = Kw(ww);
      sw.x === dw && sw.y === xw || (sw.x = dw, sw.y = xw, ww.style.translate = `${dw}vw ${xw}vh`)
    }
  },
  65785: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => ow,
      D: () => mw,
      F: () => Pw,
      J: () => yw,
      L: () => Nw,
      O: () => Iw,
      P: () => bw,
      T: () => Yw,
      U: () => Mw,
      W: () => Kw,
      e: () => Cw,
      i: () => Ww,
      m: () => Vw,
      q: () => Sw,
      u: () => Ow,
      y: () => vw
    });
    var sw = xw(10475);

    function Kw(ww) {
      return Math.floor(ww).toLocaleString("en-US")
    }
    const ow = 2e3,
      vw = .005,
      Ow = .001,
      Ww = 2,
      Sw = "Fluid Tank",
      Cw = "Coolant Mixer",
      Hw = 144;

    function bw(ww) {
      const dw = ww.split("|")[0];
      return (0, sw.l)(dw) ? dw === sw.c ? "cryo" : "water" : null
    }
    const mw = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Dw = 63;

    function Yw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const xw = dw ? function(ww, dw, xw) {
        const sw = mw.findIndex((sw => {
          let [Kw, ow, vw] = sw;
          return Kw === ww && ow === dw && vw === xw
        }));
        return sw < 0 ? 0 : 1 << sw
      }(dw[0], dw[1], dw[2]) : 0;
      return "maker" === ww ? {
        kind: ww,
        faces: xw
      } : "user" === ww ? {
        kind: ww,
        faces: Dw & ~xw
      } : {
        kind: ww,
        faces: Dw
      }
    }

    function tw(ww) {
      return "pipe" === ww || "tank" === ww || "maker" === ww
    }

    function Mw(ww, dw, xw) {
      return 0 !== (ww.faces & 1 << xw) && 0 !== (dw.faces & 1 << (1 ^ xw)) && (tw(ww.kind) || tw(dw.kind))
    }
    const nw = (ww, dw, xw, sw) => ({
        input: ww,
        inputAmount: sw,
        output: dw,
        outputAmount: xw
      }),
      Vw = {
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
          recipes: [nw("Uranium Grit", "Uranium Pellet", 1, 12), nw("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [nw("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Hw,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Iw(ww, dw) {
      return 1e3 * (null !== dw && void 0 !== dw ? dw : 0) / ww.opMs
    }

    function Nw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const xw = Iw(Vw["Coolant Mixer"], Hw) * dw;
      return ww <= 0 ? 0 : Math.ceil(ww / xw - 1e-9)
    }
    const Pw = "baf2Water",
      yw = "baf2WaterRequest"
  },
  65824: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => fw,
      g: () => Iw,
      h: () => Vw
    });
    var sw = xw(10389),
      Kw = xw(10415),
      ow = xw(10475),
      vw = xw(65785),
      Ow = xw(10470);
    const Ww = (0, vw.T)("pipe"),
      Sw = (0, vw.T)("tank"),
      Cw = (0, vw.T)("port"),
      Hw = "Reactor Port";

    function bw(ww, dw, xw) {
      const sw = new Set([ow.e, ow.c, Hw, ...dw, ...xw, ...ww ? [vw.q] : []]);
      return {
        makers: new Set(dw),
        roots: sw
      }
    }
    const mw = {
        water: bw(!0, ["Condenser"], ["Centrifuge", "Synthesizer", vw.e]),
        cryo: bw(!1, [vw.e], [])
      },
      Dw = new Set([...mw.water.roots, ...mw.cryo.roots]),
      Yw = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      tw = Kw.e.map((ww => Yw[ww])),
      Mw = tw.map((ww => {
        let [dw, xw, sw] = ww;
        return vw.D.findIndex((ww => {
          let [Kw, ow, vw] = ww;
          return Kw === dw && ow === xw && vw === sw
        }))
      }));

    function nw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const xw = sw.m[ww],
        Kw = null === xw || void 0 === xw ? void 0 : xw.meta.rootName,
        bw = mw[dw];
      if (!Kw || !bw.roots.has(Kw)) return null;
      if ((0, ow.l)(Kw)) return (0, vw.P)(xw.name) === dw ? Ww : null;
      if (Kw === vw.q) return Sw;
      if (Kw === Hw) return xw.name.endsWith("|Water") ? Cw : null;
      const [Dw, Yw] = Ow.g[(xw.meta.rot || 1) - 1];
      return (0, vw.T)(bw.makers.has(Kw) ? "maker" : "user", [-Dw, 0, -Yw])
    }

    function Vw(ww, dw, xw, Kw) {
      let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Ow
      } = mw[ow];
      return tw.some(((Sw, Cw) => {
        var Hw, bw;
        let [mw, Dw, Yw] = Sw;
        const tw = ww(dw + mw, xw + Dw, Kw + Yw),
          Vw = nw(tw, ow);
        return null !== Vw && Ow.has(null !== (Hw = null === (bw = sw.m[tw]) || void 0 === bw ? void 0 : bw.meta.rootName) && void 0 !== Hw ? Hw : "") && !(0, vw.U)(Ww, Vw, Mw[Cw])
      }))
    }

    function Iw(ww) {
      const dw = sw.m[ww];
      return dw ? (0, vw.P)(dw.name) : null
    }
    let Nw = null;

    function Pw(ww) {
      if (!Nw) {
        Nw = new Map;
        for (const ww of ["water", "cryo"])
          for (let dw = 0; dw < 64; dw++)
            for (const xw of [!1, !0]) Nw.set((0, ow.p)(ww, dw, xw), {
              eb: ww,
              mask: dw,
              full: xw
            })
      }
      return Nw.get(ww)
    }
    const yw = new Map(Array.from({
      length: ow.h + 1
    }, ((ww, dw) => [(0, ow.s)(dw), dw])));

    function Ew(ww, dw, xw, Kw, ow, vw) {
      return tw.some(((Ow, Ww) => {
        var Sw, Cw, Hw;
        let [bw, mw, Dw] = Ow;
        if (0 === (vw >> Ww & 1)) return !1;
        const Yw = null !== (Sw = null === (Cw = sw.m[ww(dw + bw, xw + mw, Kw + Dw)]) || void 0 === Cw ? void 0 : Cw.name) && void 0 !== Sw ? Sw : "",
          tw = Pw(Yw);
        return tw ? tw.eb === ow && tw.full : (null !== (Hw = function(ww) {
          var dw;
          return null !== (dw = yw.get(ww)) && void 0 !== dw ? dw : null
        }(Yw)) && void 0 !== Hw ? Hw : 0) > 0
      }))
    }
    class fw {
      constructor() {
        this.reshapeOffsets = tw
      }
      handles(ww) {
        return null !== Iw(ww)
      }
      affects(ww) {
        var dw, xw;
        return Dw.has(null !== (dw = null === (xw = sw.m[ww]) || void 0 === xw ? void 0 : xw.meta.rootName) && void 0 !== dw ? dw : "")
      }
      placedBy(ww) {
        var dw;
        return (null === (dw = sw.m[ww]) || void 0 === dw ? void 0 : dw.meta.rootName) === ow.c ? ow.e : null
      }
      shape(ww, dw, xw, Kw, Ow, Sw) {
        var Cw, Hw, bw;
        const mw = null !== (Cw = null === (Hw = sw.m[Ow]) || void 0 === Hw ? void 0 : Hw.name) && void 0 !== Cw ? Cw : "",
          Dw = Sw || mw !== ow.e ? null !== (bw = (0, vw.P)(mw)) && void 0 !== bw ? bw : "water" : function(ww, dw, xw, sw) {
            return tw.some(((Kw, ow) => {
              let [Ow, Sw, Cw] = Kw;
              const Hw = nw(ww(dw + Ow, xw + Sw, sw + Cw), "cryo");
              return null !== Hw && "port" !== Hw.kind && (0, vw.U)(Ww, Hw, Mw[ow])
            })) ? "cryo" : "water"
          }(ww, dw, xw, Kw),
          Yw = function(ww, dw, xw, sw) {
            let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              ow = 0;
            return tw.forEach(((Ow, Sw) => {
              let [Cw, Hw, bw] = Ow;
              const mw = nw(ww(dw + Cw, xw + Hw, sw + bw), Kw);
              mw && (0, vw.U)(Ww, mw, Mw[Sw]) && (ow |= 1 << Sw)
            })), ow
          }(ww, dw, xw, Kw, Dw),
          Vw = Sw ? function(ww) {
            var dw;
            return !0 === (null === (dw = Pw(ww)) || void 0 === dw ? void 0 : dw.full)
          }(mw) : Ew(ww, dw, xw, Kw, Dw, Yw);
        return (0, sw.o)((0, ow.p)(Dw, Yw, Vw))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);