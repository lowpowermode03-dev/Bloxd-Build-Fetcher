export const id = 227;
export const ids = [227];
export const modules = {
  42447: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Wt,
      i: () => Kt,
      m: () => Ut,
      n: () => Xt,
      r: () => nt,
      v: () => Zt,
      w: () => ft
    });
    var kt = Bt(39339),
      St = Bt(4453),
      Nt = Bt(4461),
      gt = Bt(13063),
      Lt = Bt(1895),
      Yt = Bt(6778),
      Dt = Bt(69),
      dt = Bt(91),
      xt = Bt(1338);

    function nt() {
      var tt;
      return (0, Lt.g)(St.f, (0, St.E)()), (0, xt.jsx)(xt.Fragment, {
        children: null === (tt = (0, St.E)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ut(tt) {
      var rt;
      let {
        show: Bt
      } = tt;
      (0, Lt.g)(St.f, (0, St.E)());
      const Yt = null === (rt = (0, St.E)()) || void 0 === rt ? void 0 : rt.menu;
      return (0, Dt.useEffect)((() => {
        var tt;
        Bt || (null === Yt || void 0 === Yt || null === (tt = Yt.onClose) || void 0 === tt || tt.call(Yt), (0, Nt.p)())
      }), [Bt, Yt]), (0, Dt.useEffect)((() => Bt ? (0, gt.g)(Nt.z, Nt.f) : void 0), [Bt]), (0, xt.jsx)(kt.d, {
        showing: Bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Yt || void 0 === Yt ? void 0 : Yt.content
      })
    }
    const Mt = new Map;

    function it(tt) {
      let rt = Mt.get(tt);
      return rt || (rt = new Yt.e, Mt.set(tt, rt)), rt
    }

    function Wt(tt) {
      let {
        placement: rt = "bottom"
      } = tt;
      const Bt = (0, Dt.useRef)(null);
      return (0, Dt.useLayoutEffect)((() => it(rt).claim(Bt.current)), [rt]), (0, xt.jsx)("div", {
        ref: Bt,
        id: `clientGameHud-${rt}`,
        style: {
          display: "contents"
        }
      })
    }

    function ft(tt) {
      return (0, Yt.i)(it(tt))
    }

    function Kt(tt) {
      let {
        children: rt,
        placement: Bt = "bottom"
      } = tt;
      const kt = ft(Bt);
      return kt ? (0, dt.createPortal)(rt, kt) : null
    }
    const Zt = new Yt.e;

    function Xt() {
      const tt = (0, Yt.i)(Zt);
      return (0, xt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, xt.jsx)(Wt, {
          placement: "topCentre"
        })
      })
    }
  },
  39339: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    var kt = Bt(7143),
      St = Bt(7127);

    function Nt(tt) {
      let {
        children: rt,
        showing: Bt,
        globallyUniqueKey: Nt,
        alwaysMountChildren: gt = !1,
        doGameplayStartStopOnShow: Lt = !0,
        keepsMovement: Yt = !1
      } = tt;
      return (0, St.d)(!0, Bt, Nt, Yt), (0, kt.b)(Lt, Bt), Bt || gt ? rt : null
    }
  },
  13063: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      g: () => St
    });
    let kt = null;
    const St = function(tt) {
        const rt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kt = rt, () => {
          kt === rt && (kt = null)
        }
      },
      Nt = () => {
        var tt;
        return null !== (tt = kt) && void 0 !== tt && tt.canCycle() ? kt.cycle : null
      }
  },
  65157: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      f: () => gt,
      j: () => Lt,
      m: () => Dt,
      o: () => xt,
      q: () => nt,
      r: () => dt
    });
    const kt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      St = [0, 1, 2, 0, 2, 3],
      Nt = [4, 5];

    function gt(tt, rt, Bt, kt, St) {
      for (let gt = 0; gt < 6; gt++) Nt.includes(gt) === St && Ut(tt, rt, Bt, kt, gt)
    }

    function Lt(tt, rt, Bt, kt) {
      for (let St = 0; St < 6; St++) Ut(tt, rt, Bt, kt, St)
    }

    function Yt(tt, rt, Bt, kt, St) {
      for (let Nt = 0; Nt < 3; Nt++) {
        const [gt, Yt] = [(Nt + 1) % 3, (Nt + 2) % 3];
        for (const Dt of [-1, 1])
          for (const dt of [-1, 1]) {
            const xt = [Bt[0], Bt[1], Bt[2]];
            xt[gt] += Dt * kt[gt] / 2, xt[Yt] += dt * kt[Yt] / 2;
            const nt = [St, St, St];
            nt[Nt] = kt[Nt] + St, Lt(tt, rt, xt, nt)
          }
      }
    }

    function Dt(tt, rt, Bt, Nt, gt) {
      for (let Lt = 0; Lt < 6; Lt++)
        for (const Yt of [0, 1]) {
          const [Dt, dt, xt] = [Yt + 2, Yt + 1, (Yt + 3) % 4], nt = tt.length / 3;
          for (const [rt, St] of [
              [Yt, dt],
              [Dt, dt],
              [Dt, xt],
              [Yt, xt]
            ])
            for (let Yt = 0; Yt < 3; Yt++) {
              const Dt = kt[3 * (4 * Lt + rt) + Yt],
                dt = kt[3 * (4 * Lt + St) + Yt];
              tt.push((Dt + (dt - Dt) * gt) * Nt / 2 + Bt[Yt])
            }
          for (const tt of St) rt.push(nt + tt)
        }
    }

    function dt(tt, rt, Bt) {
      const kt = [rt[0] - tt[0], rt[1] - tt[1], rt[2] - tt[2]],
        St = [(tt[0] + rt[0]) / 2, (tt[1] + rt[1]) / 2, (tt[2] + rt[2]) / 2],
        Nt = [];
      for (let gt = 0; gt < 3; gt++) {
        const Lt = (gt + 1) % 3,
          Yt = (gt + 2) % 3;
        for (const Dt of [tt[Lt], rt[Lt]])
          for (const dt of [tt[Yt], rt[Yt]]) {
            const tt = [0, 0, 0],
              rt = [Bt, Bt, Bt];
            tt[gt] = St[gt], rt[gt] = kt[gt] + Bt, tt[Lt] = Dt, tt[Yt] = dt, Nt.push([tt, rt])
          }
      }
      return Nt
    }

    function xt(tt, rt, Bt) {
      const kt = rt[0][0],
        St = [],
        Nt = [];
      for (const [gt, Yt] of rt) Lt(St, Nt, [gt[0] - kt[0], gt[1] - kt[1], gt[2] - kt[2]], Yt);
      return tt.createGameMesh({
        positions: St,
        indices: Nt
      }, Bt, kt)
    }

    function nt(tt, rt, Bt, kt) {
      const St = [],
        Nt = [];
      for (const [gt, Yt, Dt, dt, xt, nt] of rt) Lt(St, Nt, [dt + .5, xt + .5, nt + .5], [gt, Yt, Dt]);
      return tt.createGameMesh({
        positions: St,
        indices: Nt
      }, Bt, kt)
    }

    function Ut(tt, rt, Bt, Nt, gt) {
      let [Lt, Yt, Dt] = Bt, [dt, xt, nt] = Nt;
      const Ut = tt.length / 3;
      for (let St = 4 * gt; St < 4 * gt + 4; St++) tt.push(kt[3 * St] * dt / 2 + Lt, kt[3 * St + 1] * xt / 2 + Yt, kt[3 * St + 2] * nt / 2 + Dt);
      for (const kt of St) rt.push(Ut + kt)
    }
  },
  65364: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt
    });
    var kt = Bt(65358);
    const St = 5,
      Nt = [0, 0, 0],
      gt = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Lt(tt, rt, Bt, Lt, Yt, Dt) {
      let [dt, xt, nt] = Lt;
      const Ut = (dt + .5 - Bt[0]) ** 2 + (xt - Bt[1]) ** 2 + (nt + .5 - Bt[2]) ** 2;
      let Mt = null;
      Ut <= Dt ** 2 && (Nt[0] = dt + .5, Nt[1] = xt + Yt, Nt[2] = nt + .5, Mt = rt.projectWorldPosToViewport(Nt));
      const it = null !== Mt && Mt.x > -St && Mt.x < 100 + St && Mt.y > -St && Mt.y < 100 + St;
      return (0, kt.e)(tt, !it), it ? (gt.x = Mt.x, gt.y = Mt.y, gt.distSq = Ut, gt) : null
    }
  },
  65358: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Nt
    });
    const kt = new WeakMap;

    function St(tt) {
      let rt = kt.get(tt);
      return rt || (rt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, kt.set(tt, rt)), rt
    }

    function Nt(tt, rt) {
      const Bt = St(tt);
      Bt.hidden !== rt && (Bt.hidden = rt, tt.hidden = rt)
    }

    function gt(tt, rt, Bt) {
      const kt = St(tt);
      kt.x === rt && kt.y === Bt || (kt.x = rt, kt.y = Bt, tt.style.translate = `${rt}vw ${Bt}vh`)
    }
  },
  65355: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => wt,
      E: () => ht,
      G: () => Qt,
      J: () => Xt,
      M: () => nt,
      P: () => it,
      Q: () => ft,
      T: () => St,
      e: () => dt,
      i: () => Yt,
      k: () => Zt,
      m: () => Dt,
      q: () => Lt,
      s: () => gt,
      u: () => Nt,
      y: () => Ut
    });
    var kt = Bt(10076);

    function St(tt) {
      return Math.floor(tt).toLocaleString("en-US")
    }
    const Nt = 2e3,
      gt = .005,
      Lt = .001,
      Yt = 2,
      Dt = "Fluid Tank",
      dt = "Coolant Mixer",
      xt = 144;

    function nt(tt) {
      const rt = tt.split("|")[0];
      return (0, kt.j)(rt) ? rt === kt.c ? "cryo" : "water" : null
    }
    const Ut = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Mt = 63;

    function it(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Bt = rt ? function(tt, rt, Bt) {
        const kt = Ut.findIndex((kt => {
          let [St, Nt, gt] = kt;
          return St === tt && Nt === rt && gt === Bt
        }));
        return kt < 0 ? 0 : 1 << kt
      }(rt[0], rt[1], rt[2]) : 0;
      return "maker" === tt ? {
        kind: tt,
        faces: Bt
      } : "user" === tt ? {
        kind: tt,
        faces: Mt & ~Bt
      } : {
        kind: tt,
        faces: Mt
      }
    }

    function Wt(tt) {
      return "pipe" === tt || "tank" === tt || "maker" === tt
    }

    function ft(tt, rt, Bt) {
      return 0 !== (tt.faces & 1 << Bt) && 0 !== (rt.faces & 1 << (1 ^ Bt)) && (Wt(tt.kind) || Wt(rt.kind))
    }
    const Kt = (tt, rt, Bt, kt) => ({
        input: tt,
        inputAmount: kt,
        output: rt,
        outputAmount: Bt
      }),
      Zt = {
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
          recipes: [Kt("Uranium Grit", "Uranium Pellet", 1, 12), Kt("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Kt("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: xt,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Xt(tt, rt) {
      return 1e3 * (null !== rt && void 0 !== rt ? rt : 0) / tt.opMs
    }

    function Qt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Bt = Xt(Zt["Coolant Mixer"], xt) * rt;
      return tt <= 0 ? 0 : Math.ceil(tt / Bt - 1e-9)
    }
    const wt = "baf2Water",
      ht = "baf2WaterRequest"
  },
  65383: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => jt,
      c: () => Xt,
      d: () => Zt
    });
    var kt = Bt(9997),
      St = Bt(10017),
      Nt = Bt(10076),
      gt = Bt(65355),
      Lt = Bt(10065);
    const Yt = (0, gt.P)("pipe"),
      Dt = (0, gt.P)("tank"),
      dt = (0, gt.P)("port"),
      xt = "Reactor Port";

    function nt(tt, rt, Bt) {
      const kt = new Set([Nt.g, Nt.c, xt, ...rt, ...Bt, ...tt ? [gt.m] : []]);
      return {
        makers: new Set(rt),
        roots: kt
      }
    }
    const Ut = {
        water: nt(!0, ["Condenser"], ["Centrifuge", "Synthesizer", gt.e]),
        cryo: nt(!1, [gt.e], [])
      },
      Mt = new Set([...Ut.water.roots, ...Ut.cryo.roots]),
      it = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Wt = St.f.map((tt => it[tt])),
      ft = Wt.map((tt => {
        let [rt, Bt, kt] = tt;
        return gt.y.findIndex((tt => {
          let [St, Nt, gt] = tt;
          return St === rt && Nt === Bt && gt === kt
        }))
      }));

    function Kt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Bt = kt.k[tt],
        St = null === Bt || void 0 === Bt ? void 0 : Bt.meta.rootName,
        nt = Ut[rt];
      if (!St || !nt.roots.has(St)) return null;
      if ((0, Nt.j)(St)) return (0, gt.M)(Bt.name) === rt ? Yt : null;
      if (St === gt.m) return Dt;
      if (St === xt) return Bt.name.endsWith("|Water") ? dt : null;
      const [Mt, it] = Lt.e[(Bt.meta.rot || 1) - 1];
      return (0, gt.P)(nt.makers.has(St) ? "maker" : "user", [-Mt, 0, -it])
    }

    function Zt(tt, rt, Bt, St) {
      let Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Lt
      } = Ut[Nt];
      return Wt.some(((Dt, dt) => {
        var xt, nt;
        let [Ut, Mt, it] = Dt;
        const Wt = tt(rt + Ut, Bt + Mt, St + it),
          Zt = Kt(Wt, Nt);
        return null !== Zt && Lt.has(null !== (xt = null === (nt = kt.k[Wt]) || void 0 === nt ? void 0 : nt.meta.rootName) && void 0 !== xt ? xt : "") && !(0, gt.Q)(Yt, Zt, ft[dt])
      }))
    }

    function Xt(tt) {
      const rt = kt.k[tt];
      return rt ? (0, gt.M)(rt.name) : null
    }
    let Qt = null;

    function wt(tt) {
      if (!Qt) {
        Qt = new Map;
        for (const tt of ["water", "cryo"])
          for (let rt = 0; rt < 64; rt++)
            for (const Bt of [!1, !0]) Qt.set((0, Nt.n)(tt, rt, Bt), {
              Mn: tt,
              mask: rt,
              full: Bt
            })
      }
      return Qt.get(tt)
    }
    const ht = new Map(Array.from({
      length: Nt.i + 1
    }, ((tt, rt) => [(0, Nt.p)(rt), rt])));

    function Ot(tt, rt, Bt, St, Nt, gt) {
      return Wt.some(((Lt, Yt) => {
        var Dt, dt, xt;
        let [nt, Ut, Mt] = Lt;
        if (0 === (gt >> Yt & 1)) return !1;
        const it = null !== (Dt = null === (dt = kt.k[tt(rt + nt, Bt + Ut, St + Mt)]) || void 0 === dt ? void 0 : dt.name) && void 0 !== Dt ? Dt : "",
          Wt = wt(it);
        return Wt ? Wt.Mn === Nt && Wt.full : (null !== (xt = function(tt) {
          var rt;
          return null !== (rt = ht.get(tt)) && void 0 !== rt ? rt : null
        }(it)) && void 0 !== xt ? xt : 0) > 0
      }))
    }
    class jt {
      constructor() {
        this.reshapeOffsets = Wt
      }
      handles(tt) {
        return null !== Xt(tt)
      }
      affects(tt) {
        var rt, Bt;
        return Mt.has(null !== (rt = null === (Bt = kt.k[tt]) || void 0 === Bt ? void 0 : Bt.meta.rootName) && void 0 !== rt ? rt : "")
      }
      placedBy(tt) {
        var rt;
        return (null === (rt = kt.k[tt]) || void 0 === rt ? void 0 : rt.meta.rootName) === Nt.c ? Nt.g : null
      }
      shape(tt, rt, Bt, St, Lt, Dt) {
        var dt, xt, nt;
        const Ut = null !== (dt = null === (xt = kt.k[Lt]) || void 0 === xt ? void 0 : xt.name) && void 0 !== dt ? dt : "",
          Mt = Dt || Ut !== Nt.g ? null !== (nt = (0, gt.M)(Ut)) && void 0 !== nt ? nt : "water" : function(tt, rt, Bt, kt) {
            return Wt.some(((St, Nt) => {
              let [Lt, Dt, dt] = St;
              const xt = Kt(tt(rt + Lt, Bt + Dt, kt + dt), "cryo");
              return null !== xt && "port" !== xt.kind && (0, gt.Q)(Yt, xt, ft[Nt])
            })) ? "cryo" : "water"
          }(tt, rt, Bt, St),
          it = function(tt, rt, Bt, kt) {
            let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Nt = 0;
            return Wt.forEach(((Lt, Dt) => {
              let [dt, xt, nt] = Lt;
              const Ut = Kt(tt(rt + dt, Bt + xt, kt + nt), St);
              Ut && (0, gt.Q)(Yt, Ut, ft[Dt]) && (Nt |= 1 << Dt)
            })), Nt
          }(tt, rt, Bt, St, Mt),
          Zt = Dt ? function(tt) {
            var rt;
            return !0 === (null === (rt = wt(tt)) || void 0 === rt ? void 0 : rt.full)
          }(Ut) : Ot(tt, rt, Bt, St, Mt, it);
        return (0, kt.o)((0, Nt.n)(Mt, it, Zt))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);