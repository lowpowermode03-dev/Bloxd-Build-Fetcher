export const id = 230;
export const ids = [230];
export const modules = {
  42840: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      g: () => Kh,
      i: () => Th,
      l: () => wh,
      m: () => Wh,
      o: () => mh,
      p: () => Xh
    });
    var xh = Bh(39752),
      Vh = Bh(4905),
      kh = Bh(4907),
      Oh = Bh(13446),
      vh = Bh(1910),
      Zh = Bh(7166),
      Rh = Bh(52),
      nh = Bh(66),
      oh = Bh(1364);

    function Wh() {
      var hh;
      return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
        children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
      })
    }

    function Th(hh) {
      var bh;
      let {
        show: Bh
      } = hh;
      (0, vh.i)(Vh.g, (0, Vh.F)());
      const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
      return (0, Rh.useEffect)((() => {
        var hh;
        Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
      }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
        showing: Bh,
        globallyUniqueKey: "clientGameMenu",
        children: null === Zh || void 0 === Zh ? void 0 : Zh.content
      })
    }
    const Hh = new Map;

    function th(hh) {
      let bh = Hh.get(hh);
      return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
    }

    function fh(hh) {
      let {
        placement: bh = "bottom"
      } = hh;
      const Bh = (0, Rh.useRef)(null);
      return (0, Rh.useLayoutEffect)((() => th(bh).claim(Bh.current)), [bh]), (0, oh.jsx)("div", {
        ref: Bh,
        id: `clientGameHud-${bh}`,
        style: {
          display: "contents"
        }
      })
    }

    function Xh(hh) {
      return (0, Zh.g)(th(hh))
    }

    function Kh(hh) {
      let {
        children: bh,
        placement: Bh = "bottom"
      } = hh;
      const xh = Xh(Bh);
      return xh ? (0, nh.createPortal)(bh, xh) : null
    }
    const mh = new Zh.c;

    function wh() {
      const hh = (0, Zh.g)(mh);
      return (0, oh.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === hh ? void 0 : {
          "--top-hud-floor": `${hh}px`
        },
        children: (0, oh.jsx)(fh, {
          placement: "topCentre"
        })
      })
    }
  },
  39752: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    var xh = Bh(7502),
      Vh = Bh(7492);

    function kh(hh) {
      let {
        children: bh,
        showing: Bh,
        globallyUniqueKey: kh,
        alwaysMountChildren: Oh = !1,
        doGameplayStartStopOnShow: vh = !0,
        keepsMovement: Zh = !1
      } = hh;
      return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
    }
  },
  13446: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      h: () => Vh
    });
    let xh = null;
    const Vh = function(hh) {
        const bh = {
          cycle: hh,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return xh = bh, () => {
          xh === bh && (xh = null)
        }
      },
      kh = () => {
        var hh;
        return null !== (hh = xh) && void 0 !== hh && hh.canCycle() ? xh.cycle : null
      }
  },
  66008: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      d: () => Oh,
      f: () => vh,
      i: () => Rh,
      l: () => oh,
      p: () => Wh,
      t: () => nh
    });
    const xh = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Vh = [0, 1, 2, 0, 2, 3],
      kh = [4, 5];

    function Oh(hh, bh, Bh, xh, Vh) {
      for (let Oh = 0; Oh < 6; Oh++) kh.includes(Oh) === Vh && Th(hh, bh, Bh, xh, Oh)
    }

    function vh(hh, bh, Bh, xh) {
      for (let Vh = 0; Vh < 6; Vh++) Th(hh, bh, Bh, xh, Vh)
    }

    function Zh(hh, bh, Bh, xh, Vh) {
      for (let kh = 0; kh < 3; kh++) {
        const [Oh, Zh] = [(kh + 1) % 3, (kh + 2) % 3];
        for (const Rh of [-1, 1])
          for (const nh of [-1, 1]) {
            const oh = [Bh[0], Bh[1], Bh[2]];
            oh[Oh] += Rh * xh[Oh] / 2, oh[Zh] += nh * xh[Zh] / 2;
            const Wh = [Vh, Vh, Vh];
            Wh[kh] = xh[kh] + Vh, vh(hh, bh, oh, Wh)
          }
      }
    }

    function Rh(hh, bh, Bh, kh, Oh) {
      for (let vh = 0; vh < 6; vh++)
        for (const Zh of [0, 1]) {
          const [Rh, nh, oh] = [Zh + 2, Zh + 1, (Zh + 3) % 4], Wh = hh.length / 3;
          for (const [bh, Vh] of [
              [Zh, nh],
              [Rh, nh],
              [Rh, oh],
              [Zh, oh]
            ])
            for (let Zh = 0; Zh < 3; Zh++) {
              const Rh = xh[3 * (4 * vh + bh) + Zh],
                nh = xh[3 * (4 * vh + Vh) + Zh];
              hh.push((Rh + (nh - Rh) * Oh) * kh / 2 + Bh[Zh])
            }
          for (const hh of Vh) bh.push(Wh + hh)
        }
    }

    function nh(hh, bh, Bh) {
      const xh = [bh[0] - hh[0], bh[1] - hh[1], bh[2] - hh[2]],
        Vh = [(hh[0] + bh[0]) / 2, (hh[1] + bh[1]) / 2, (hh[2] + bh[2]) / 2],
        kh = [];
      for (let Oh = 0; Oh < 3; Oh++) {
        const vh = (Oh + 1) % 3,
          Zh = (Oh + 2) % 3;
        for (const Rh of [hh[vh], bh[vh]])
          for (const nh of [hh[Zh], bh[Zh]]) {
            const hh = [0, 0, 0],
              bh = [Bh, Bh, Bh];
            hh[Oh] = Vh[Oh], bh[Oh] = xh[Oh] + Bh, hh[vh] = Rh, hh[Zh] = nh, kh.push([hh, bh])
          }
      }
      return kh
    }

    function oh(hh, bh, Bh) {
      const xh = bh[0][0],
        Vh = [],
        kh = [];
      for (const [Oh, Zh] of bh) vh(Vh, kh, [Oh[0] - xh[0], Oh[1] - xh[1], Oh[2] - xh[2]], Zh);
      return hh.createGameMesh({
        positions: Vh,
        indices: kh
      }, Bh, xh)
    }

    function Wh(hh, bh, Bh, xh) {
      const Vh = [],
        kh = [];
      for (const [Oh, Zh, Rh, nh, oh, Wh] of bh) vh(Vh, kh, [nh + .5, oh + .5, Wh + .5], [Oh, Zh, Rh]);
      return hh.createGameMesh({
        positions: Vh,
        indices: kh
      }, Bh, xh)
    }

    function Th(hh, bh, Bh, kh, Oh) {
      let [vh, Zh, Rh] = Bh, [nh, oh, Wh] = kh;
      const Th = hh.length / 3;
      for (let Vh = 4 * Oh; Vh < 4 * Oh + 4; Vh++) hh.push(xh[3 * Vh] * nh / 2 + vh, xh[3 * Vh + 1] * oh / 2 + Zh, xh[3 * Vh + 2] * Wh / 2 + Rh);
      for (const xh of Vh) bh.push(Th + xh)
    }
  },
  66190: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh
    });
    var xh = Bh(66183);
    const Vh = 5,
      kh = [0, 0, 0],
      Oh = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function vh(hh, bh, Bh, vh, Zh, Rh) {
      let [nh, oh, Wh] = vh;
      const Th = (nh + .5 - Bh[0]) ** 2 + (oh - Bh[1]) ** 2 + (Wh + .5 - Bh[2]) ** 2;
      let Hh = null;
      Th <= Rh ** 2 && (kh[0] = nh + .5, kh[1] = oh + Zh, kh[2] = Wh + .5, Hh = bh.projectWorldPosToViewport(kh));
      const th = null !== Hh && Hh.x > -Vh && Hh.x < 100 + Vh && Hh.y > -Vh && Hh.y < 100 + Vh;
      return (0, xh.e)(hh, !th), th ? (Oh.x = Hh.x, Oh.y = Hh.y, Oh.distSq = Th, Oh) : null
    }
  },
  66183: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      e: () => kh
    });
    const xh = new WeakMap;

    function Vh(hh) {
      let bh = xh.get(hh);
      return bh || (bh = {
        hidden: hh.hidden,
        x: NaN,
        y: NaN
      }, xh.set(hh, bh)), bh
    }

    function kh(hh, bh) {
      const Bh = Vh(hh);
      Bh.hidden !== bh && (Bh.hidden = bh, hh.hidden = bh)
    }

    function Oh(hh, bh, Bh) {
      const xh = Vh(hh);
      xh.x === bh && xh.y === Bh || (xh.x = bh, xh.y = Bh, hh.style.translate = `${bh}vw ${Bh}vh`)
    }
  },
  66180: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => wh,
      C: () => Wh,
      F: () => th,
      J: () => Xh,
      M: () => Vh,
      d: () => nh,
      e: () => Zh,
      g: () => mh,
      i: () => Rh,
      j: () => vh,
      m: () => Oh,
      q: () => kh,
      t: () => Th,
      u: () => Ch,
      v: () => ih,
      y: () => lh
    });
    var xh = Bh(10370);

    function Vh(hh) {
      return Math.floor(hh).toLocaleString("en-US")
    }
    const kh = 2e3,
      Oh = .005,
      vh = .001,
      Zh = 2,
      Rh = "Fluid Tank",
      nh = "Coolant Mixer",
      oh = 144;

    function Wh(hh) {
      const bh = hh.split("|")[0];
      return (0, xh.l)(bh) ? bh === xh.b ? "cryo" : "water" : null
    }
    const Th = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Hh = 63;

    function th(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Bh = bh ? function(hh, bh, Bh) {
        const xh = Th.findIndex((xh => {
          let [Vh, kh, Oh] = xh;
          return Vh === hh && kh === bh && Oh === Bh
        }));
        return xh < 0 ? 0 : 1 << xh
      }(bh[0], bh[1], bh[2]) : 0;
      return "maker" === hh ? {
        kind: hh,
        faces: Bh
      } : "user" === hh ? {
        kind: hh,
        faces: Hh & ~Bh
      } : {
        kind: hh,
        faces: Hh
      }
    }

    function fh(hh) {
      return "pipe" === hh || "tank" === hh || "maker" === hh
    }

    function Xh(hh, bh, Bh) {
      return 0 !== (hh.faces & 1 << Bh) && 0 !== (bh.faces & 1 << (1 ^ Bh)) && (fh(hh.kind) || fh(bh.kind))
    }
    const Kh = (hh, bh, Bh, xh) => ({
        input: hh,
        inputAmount: xh,
        output: bh,
        outputAmount: Bh
      }),
      mh = {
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
          recipes: [Kh("Uranium Grit", "Uranium Pellet", 1, 12), Kh("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Kh("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: oh,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function wh(hh, bh) {
      return 1e3 * (null !== bh && void 0 !== bh ? bh : 0) / hh.opMs
    }

    function lh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Bh = wh(mh["Coolant Mixer"], oh) * bh;
      return hh <= 0 ? 0 : Math.ceil(hh / Bh - 1e-9)
    }
    const Ch = "baf2Water",
      ih = "baf2WaterRequest"
  },
  66213: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Qh,
      d: () => wh,
      e: () => mh
    });
    var xh = Bh(10287),
      Vh = Bh(10302),
      kh = Bh(10370),
      Oh = Bh(66180),
      vh = Bh(10360);
    const Zh = (0, Oh.F)("pipe"),
      Rh = (0, Oh.F)("tank"),
      nh = (0, Oh.F)("port"),
      oh = "Reactor Port";

    function Wh(hh, bh, Bh) {
      const xh = new Set([kh.e, kh.b, oh, ...bh, ...Bh, ...hh ? [Oh.i] : []]);
      return {
        makers: new Set(bh),
        roots: xh
      }
    }
    const Th = {
        water: Wh(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Oh.d]),
        cryo: Wh(!1, [Oh.d], [])
      },
      Hh = new Set([...Th.water.roots, ...Th.cryo.roots]),
      th = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      fh = Vh.f.map((hh => th[hh])),
      Xh = fh.map((hh => {
        let [bh, Bh, xh] = hh;
        return Oh.t.findIndex((hh => {
          let [Vh, kh, Oh] = hh;
          return Vh === bh && kh === Bh && Oh === xh
        }))
      }));

    function Kh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Bh = xh.l[hh],
        Vh = null === Bh || void 0 === Bh ? void 0 : Bh.meta.rootName,
        Wh = Th[bh];
      if (!Vh || !Wh.roots.has(Vh)) return null;
      if ((0, kh.l)(Vh)) return (0, Oh.C)(Bh.name) === bh ? Zh : null;
      if (Vh === Oh.i) return Rh;
      if (Vh === oh) return Bh.name.endsWith("|Water") ? nh : null;
      const [Hh, th] = vh.d[(Bh.meta.rot || 1) - 1];
      return (0, Oh.F)(Wh.makers.has(Vh) ? "maker" : "user", [-Hh, 0, -th])
    }

    function mh(hh, bh, Bh, Vh) {
      let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: vh
      } = Th[kh];
      return fh.some(((Rh, nh) => {
        var oh, Wh;
        let [Th, Hh, th] = Rh;
        const fh = hh(bh + Th, Bh + Hh, Vh + th),
          mh = Kh(fh, kh);
        return null !== mh && vh.has(null !== (oh = null === (Wh = xh.l[fh]) || void 0 === Wh ? void 0 : Wh.meta.rootName) && void 0 !== oh ? oh : "") && !(0, Oh.J)(Zh, mh, Xh[nh])
      }))
    }

    function wh(hh) {
      const bh = xh.l[hh];
      return bh ? (0, Oh.C)(bh.name) : null
    }
    let lh = null;

    function Ch(hh) {
      if (!lh) {
        lh = new Map;
        for (const hh of ["water", "cryo"])
          for (let bh = 0; bh < 64; bh++)
            for (const Bh of [!1, !0]) lh.set((0, kh.n)(hh, bh, Bh), {
              DW: hh,
              mask: bh,
              full: Bh
            })
      }
      return lh.get(hh)
    }
    const ih = new Map(Array.from({
      length: kh.h + 1
    }, ((hh, bh) => [(0, kh.r)(bh), bh])));

    function Yh(hh, bh, Bh, Vh, kh, Oh) {
      return fh.some(((vh, Zh) => {
        var Rh, nh, oh;
        let [Wh, Th, Hh] = vh;
        if (0 === (Oh >> Zh & 1)) return !1;
        const th = null !== (Rh = null === (nh = xh.l[hh(bh + Wh, Bh + Th, Vh + Hh)]) || void 0 === nh ? void 0 : nh.name) && void 0 !== Rh ? Rh : "",
          fh = Ch(th);
        return fh ? fh.DW === kh && fh.full : (null !== (oh = function(hh) {
          var bh;
          return null !== (bh = ih.get(hh)) && void 0 !== bh ? bh : null
        }(th)) && void 0 !== oh ? oh : 0) > 0
      }))
    }
    class Qh {
      constructor() {
        this.reshapeOffsets = fh
      }
      handles(hh) {
        return null !== wh(hh)
      }
      affects(hh) {
        var bh, Bh;
        return Hh.has(null !== (bh = null === (Bh = xh.l[hh]) || void 0 === Bh ? void 0 : Bh.meta.rootName) && void 0 !== bh ? bh : "")
      }
      placedBy(hh) {
        var bh;
        return (null === (bh = xh.l[hh]) || void 0 === bh ? void 0 : bh.meta.rootName) === kh.b ? kh.e : null
      }
      shape(hh, bh, Bh, Vh, vh, Rh) {
        var nh, oh, Wh;
        const Th = null !== (nh = null === (oh = xh.l[vh]) || void 0 === oh ? void 0 : oh.name) && void 0 !== nh ? nh : "",
          Hh = Rh || Th !== kh.e ? null !== (Wh = (0, Oh.C)(Th)) && void 0 !== Wh ? Wh : "water" : function(hh, bh, Bh, xh) {
            return fh.some(((Vh, kh) => {
              let [vh, Rh, nh] = Vh;
              const oh = Kh(hh(bh + vh, Bh + Rh, xh + nh), "cryo");
              return null !== oh && "port" !== oh.kind && (0, Oh.J)(Zh, oh, Xh[kh])
            })) ? "cryo" : "water"
          }(hh, bh, Bh, Vh),
          th = function(hh, bh, Bh, xh) {
            let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              kh = 0;
            return fh.forEach(((vh, Rh) => {
              let [nh, oh, Wh] = vh;
              const Th = Kh(hh(bh + nh, Bh + oh, xh + Wh), Vh);
              Th && (0, Oh.J)(Zh, Th, Xh[Rh]) && (kh |= 1 << Rh)
            })), kh
          }(hh, bh, Bh, Vh, Hh),
          mh = Rh ? function(hh) {
            var bh;
            return !0 === (null === (bh = Ch(hh)) || void 0 === bh ? void 0 : bh.full)
          }(Th) : Yh(hh, bh, Bh, Vh, Hh, th);
        return (0, xh.o)((0, kh.n)(Hh, th, mh))
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);