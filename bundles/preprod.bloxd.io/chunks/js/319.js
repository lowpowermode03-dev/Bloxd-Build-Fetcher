export const id = 319;
export const ids = [319];
export const modules = {
  54437: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      PostMatchWinners: () => LV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(39350),
      KV = FV(42049),
      yV = FV(42065),
      IV = FV(2696),
      dV = FV(10189),
      XV = FV(10187),
      MV = FV(1444);
    const LV = (0, kV.memo)((function(VV) {
      var GV, FV;
      let {
        view: iV
      } = VV;
      const LV = (0, IV.i)("players"),
        jV = (0, kV.useRef)(null),
        RV = iV.winners.slice(0, (0, dV.t)(iV)),
        eV = iV.winners.length - RV.length,
        gV = (0, kV.useMemo)((() => RV.map((VV => ({
          cosmetics: (0, dV.i)(VV, LV.byId),
          size: 1.15,
          PD: null,
          animation: KV.g
        })))), [iV.report]),
        YV = (0, kV.useMemo)((() => ({
          figures: gV,
          shown: gV.map((() => !0))
        })), [gV]);
      return (0, yV.e)(jV, fV.e, YV), (0, MV.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": RV.length,
          "--teamColour": null !== (GV = null === (FV = RV[0]) || void 0 === FV ? void 0 : FV.colour) && void 0 !== GV ? GV : void 0
        },
        children: [(0, MV.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, MV.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: jV
          })
        }), (0, MV.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: RV.map((VV => (0, MV.jsxs)("div", {
            className: lV()("PostMatchWinnersName", {
              IsLocal: VV.isLocal
            }),
            children: [(0, MV.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: VV.name
            }), (0, MV.jsx)(XV.d, {
              row: VV
            })]
          }, VV.index)))
        }), eV > 0 && (0, MV.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", eV]
        })]
      })
    }))
  },
  42065: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    var kV = FV(76),
      iV = FV(5753);

    function lV(VV, GV, FV) {
      const lV = (0, kV.useRef)(null),
        {
          width: fV,
          height: KV
        } = (0, iV.d)(VV);
      (0, kV.useEffect)((() => {
        const FV = GV(VV.current);
        return lV.current = FV, () => {
          FV.close(), lV.current = null
        }
      }), [VV, GV]), (0, kV.useEffect)((() => {
        fV <= 0 || KV <= 0 || lV.current.resize(fV, KV)
      }), [fV, KV]), (0, kV.useEffect)((() => {
        lV.current.show(FV)
      }), [FV])
    }
  },
  42049: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      f: () => XV,
      g: () => yV
    });
    var kV = FV(42060),
      iV = FV(42055);

    function lV(VV, GV) {
      let [FV, kV, iV] = VV;
      return [0, .5, 1].map((VV => ({
        timeFraction: VV,
        rotation: {
          xV: "catmull-rom-spline",
          point: [FV, kV, iV + (.5 === VV ? GV : 0)]
        }
      })))
    }

    function fV(VV, GV, FV) {
      return {
        vV: 3200,
        loop: !0,
        PV: {
          Root: {
            timeline: [0, .5, 1].map((VV => ({
              timeFraction: VV,
              position: {
                xV: "catmull-rom-spline",
                point: [0, .5 === VV ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((VV => ({
              timeFraction: VV,
              rotation: {
                xV: "catmull-rom-spline",
                point: [0, .25 === VV ? .12 : .75 === VV ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: lV(VV, FV)
          },
          ArmRightMesh: {
            timeline: lV(GV, -FV)
          }
        }
      }
    }
    const KV = fV([0, 0, 0], [0, 0, 0], .07),
      yV = (0, iV.d)((0, kV.e)(KV), "mobIdle"),
      IV = fV([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      dV = fV([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      XV = (0, iV.d)((0, kV.e)(IV), "gunReady"),
      MV = (0, iV.d)((0, kV.e)(dV), "gunAimed")
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);