export const id = 321;
export const ids = [321];
export const modules = {
  54576: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      PostMatchWinners: () => Ut
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(39432),
      Lt = Bt(42235),
      Yt = Bt(42248),
      Dt = Bt(2625),
      dt = Bt(10406),
      xt = Bt(10399),
      nt = Bt(1338);
    const Ut = (0, kt.memo)((function(tt) {
      var rt, Bt;
      let {
        view: St
      } = tt;
      const Ut = (0, Dt.h)("players"),
        Mt = (0, kt.useRef)(null),
        it = St.winners.slice(0, (0, dt.C)(St)),
        Wt = St.winners.length - it.length,
        ft = (0, kt.useMemo)((() => it.map((tt => ({
          cosmetics: (0, dt.i)(tt, Ut.byId),
          size: 1.15,
          YF: null,
          animation: Lt.g
        })))), [St.report]),
        Kt = (0, kt.useMemo)((() => ({
          figures: ft,
          shown: ft.map((() => !0))
        })), [ft]);
      return (0, Yt.e)(Mt, gt.e, Kt), (0, nt.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": it.length,
          "--teamColour": null !== (rt = null === (Bt = it[0]) || void 0 === Bt ? void 0 : Bt.colour) && void 0 !== rt ? rt : void 0
        },
        children: [(0, nt.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, nt.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Mt
          })
        }), (0, nt.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: it.map((tt => (0, nt.jsxs)("div", {
            className: Nt()("PostMatchWinnersName", {
              IsLocal: tt.isLocal
            }),
            children: [(0, nt.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: tt.name
            }), (0, nt.jsx)(xt.e, {
              row: tt
            })]
          }, tt.index)))
        }), Wt > 0 && (0, nt.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Wt]
        })]
      })
    }))
  },
  42248: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt
    });
    var kt = Bt(69),
      St = Bt(5898);

    function Nt(tt, rt, Bt) {
      const Nt = (0, kt.useRef)(null),
        {
          width: gt,
          height: Lt
        } = (0, St.d)(tt);
      (0, kt.useEffect)((() => {
        const Bt = rt(tt.current);
        return Nt.current = Bt, () => {
          Bt.close(), Nt.current = null
        }
      }), [tt, rt]), (0, kt.useEffect)((() => {
        gt <= 0 || Lt <= 0 || Nt.current.resize(gt, Lt)
      }), [gt, Lt]), (0, kt.useEffect)((() => {
        Nt.current.show(Bt)
      }), [Bt])
    }
  },
  42235: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt,
      e: () => xt,
      g: () => Yt
    });
    var kt = Bt(42243),
      St = Bt(42239);

    function Nt(tt, rt) {
      let [Bt, kt, St] = tt;
      return [0, .5, 1].map((tt => ({
        timeFraction: tt,
        rotation: {
          lk: "catmull-rom-spline",
          point: [Bt, kt, St + (.5 === tt ? rt : 0)]
        }
      })))
    }

    function gt(tt, rt, Bt) {
      return {
        uk: 3200,
        loop: !0,
        Ak: {
          Root: {
            timeline: [0, .5, 1].map((tt => ({
              timeFraction: tt,
              position: {
                lk: "catmull-rom-spline",
                point: [0, .5 === tt ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((tt => ({
              timeFraction: tt,
              rotation: {
                lk: "catmull-rom-spline",
                point: [0, .25 === tt ? .12 : .75 === tt ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Nt(tt, Bt)
          },
          ArmRightMesh: {
            timeline: Nt(rt, -Bt)
          }
        }
      }
    }
    const Lt = gt([0, 0, 0], [0, 0, 0], .07),
      Yt = (0, St.d)((0, kt.d)(Lt), "mobIdle"),
      Dt = gt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      dt = gt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      xt = (0, St.d)((0, kt.d)(Dt), "gunReady"),
      nt = (0, St.d)((0, kt.d)(dt), "gunAimed")
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);