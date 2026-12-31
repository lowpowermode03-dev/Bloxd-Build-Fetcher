export const id = 329;
export const ids = [329];
export const modules = {
  55699: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      PostMatchWinners: () => nU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(40427),
      HU = aU(43181),
      sU = aU(43197),
      hU = aU(2820),
      DU = aU(11003),
      vU = aU(10997),
      AU = aU(1455);
    const nU = (0, EU.memo)((function(UU) {
      var pU, aU;
      let {
        view: cU
      } = UU;
      const nU = (0, hU.l)("players"),
        MU = (0, EU.useRef)(null),
        KU = cU.winners.slice(0, (0, DU.v)(cU)),
        VU = cU.winners.length - KU.length,
        bU = (0, EU.useMemo)((() => KU.map((UU => ({
          cosmetics: (0, DU.g)(UU, nU.byId),
          size: 1.15,
          oR: null,
          animation: HU.i
        })))), [cU.report]),
        CU = (0, EU.useMemo)((() => ({
          figures: bU,
          shown: bU.map((() => !0))
        })), [bU]);
      return (0, sU.d)(MU, dU.f, CU), (0, AU.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": KU.length,
          "--teamColour": null !== (pU = null === (aU = KU[0]) || void 0 === aU ? void 0 : aU.colour) && void 0 !== pU ? pU : void 0
        },
        children: [(0, AU.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, AU.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: MU
          })
        }), (0, AU.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: KU.map((UU => (0, AU.jsxs)("div", {
            className: XU()("PostMatchWinnersName", {
              IsLocal: UU.isLocal
            }),
            children: [(0, AU.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: UU.name
            }), (0, AU.jsx)(vU.c, {
              row: UU
            })]
          }, UU.index)))
        }), VU > 0 && (0, AU.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", VU]
        })]
      })
    }))
  },
  43197: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    var EU = aU(76),
      cU = aU(6508);

    function XU(UU, pU, aU) {
      const XU = (0, EU.useRef)(null),
        {
          width: dU,
          height: HU
        } = (0, cU.e)(UU);
      (0, EU.useEffect)((() => {
        const aU = pU(UU.current);
        return XU.current = aU, () => {
          aU.close(), XU.current = null
        }
      }), [UU, pU]), (0, EU.useEffect)((() => {
        dU <= 0 || HU <= 0 || XU.current.resize(dU, HU)
      }), [dU, HU]), (0, EU.useEffect)((() => {
        XU.current.show(aU)
      }), [aU])
    }
  },
  43181: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU,
      g: () => vU,
      i: () => sU
    });
    var EU = aU(43191),
      cU = aU(43185);

    function XU(UU, pU) {
      let [aU, EU, cU] = UU;
      return [0, .5, 1].map((UU => ({
        timeFraction: UU,
        rotation: {
          Kc: "catmull-rom-spline",
          point: [aU, EU, cU + (.5 === UU ? pU : 0)]
        }
      })))
    }

    function dU(UU, pU, aU) {
      return {
        Dc: 3200,
        loop: !0,
        Ac: {
          Root: {
            timeline: [0, .5, 1].map((UU => ({
              timeFraction: UU,
              position: {
                Kc: "catmull-rom-spline",
                point: [0, .5 === UU ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((UU => ({
              timeFraction: UU,
              rotation: {
                Kc: "catmull-rom-spline",
                point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: XU(UU, aU)
          },
          ArmRightMesh: {
            timeline: XU(pU, -aU)
          }
        }
      }
    }
    const HU = dU([0, 0, 0], [0, 0, 0], .07),
      sU = (0, cU.e)((0, EU.d)(HU), "mobIdle"),
      hU = dU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      DU = dU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      vU = (0, cU.e)((0, EU.d)(hU), "gunReady"),
      AU = (0, cU.e)((0, EU.d)(DU), "gunAimed")
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);