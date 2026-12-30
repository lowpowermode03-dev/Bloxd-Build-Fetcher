export const id = 325;
export const ids = [325];
export const modules = {
  55361: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      PostMatchWinners: () => am
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(40125),
      Bm = Um(42969),
      Pm = Um(42991),
      Lm = Um(2755),
      Fm = Um(10854),
      hm = Um(10847),
      bm = Um(1361);
    const am = (0, dm.memo)((function(mm) {
      var Hm, Um;
      let {
        view: xm
      } = mm;
      const am = (0, Lm.h)("players"),
        km = (0, dm.useRef)(null),
        Rm = xm.winners.slice(0, (0, Fm.y)(xm)),
        lm = xm.winners.length - Rm.length,
        Im = (0, dm.useMemo)((() => Rm.map((mm => ({
          cosmetics: (0, Fm.h)(mm, am.byId),
          size: 1.15,
          nZ: null,
          animation: Bm.i
        })))), [xm.report]),
        Nm = (0, dm.useMemo)((() => ({
          figures: Im,
          shown: Im.map((() => !0))
        })), [Im]);
      return (0, Pm.b)(km, Dm.e, Nm), (0, bm.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Rm.length,
          "--teamColour": null !== (Hm = null === (Um = Rm[0]) || void 0 === Um ? void 0 : Um.colour) && void 0 !== Hm ? Hm : void 0
        },
        children: [(0, bm.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, bm.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: km
          })
        }), (0, bm.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Rm.map((mm => (0, bm.jsxs)("div", {
            className: Am()("PostMatchWinnersName", {
              IsLocal: mm.isLocal
            }),
            children: [(0, bm.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: mm.name
            }), (0, bm.jsx)(hm.c, {
              row: mm
            })]
          }, mm.index)))
        }), lm > 0 && (0, bm.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", lm]
        })]
      })
    }))
  },
  42991: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(50),
      xm = Um(6308);

    function Am(mm, Hm, Um) {
      const Am = (0, dm.useRef)(null),
        {
          width: Dm,
          height: Bm
        } = (0, xm.e)(mm);
      (0, dm.useEffect)((() => {
        const Um = Hm(mm.current);
        return Am.current = Um, () => {
          Um.close(), Am.current = null
        }
      }), [mm, Hm]), (0, dm.useEffect)((() => {
        Dm <= 0 || Bm <= 0 || Am.current.resize(Dm, Bm)
      }), [Dm, Bm]), (0, dm.useEffect)((() => {
        Am.current.show(Um)
      }), [Um])
    }
  },
  42969: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      g: () => hm,
      i: () => Pm
    });
    var dm = Um(42983),
      xm = Um(42975);

    function Am(mm, Hm) {
      let [Um, dm, xm] = mm;
      return [0, .5, 1].map((mm => ({
        timeFraction: mm,
        rotation: {
          ud: "catmull-rom-spline",
          point: [Um, dm, xm + (.5 === mm ? Hm : 0)]
        }
      })))
    }

    function Dm(mm, Hm, Um) {
      return {
        Cd: 3200,
        loop: !0,
        od: {
          Root: {
            timeline: [0, .5, 1].map((mm => ({
              timeFraction: mm,
              position: {
                ud: "catmull-rom-spline",
                point: [0, .5 === mm ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((mm => ({
              timeFraction: mm,
              rotation: {
                ud: "catmull-rom-spline",
                point: [0, .25 === mm ? .12 : .75 === mm ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Am(mm, Um)
          },
          ArmRightMesh: {
            timeline: Am(Hm, -Um)
          }
        }
      }
    }
    const Bm = Dm([0, 0, 0], [0, 0, 0], .07),
      Pm = (0, xm.c)((0, dm.d)(Bm), "mobIdle"),
      Lm = Dm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Fm = Dm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hm = (0, xm.c)((0, dm.d)(Lm), "gunReady"),
      bm = (0, xm.c)((0, dm.d)(Fm), "gunAimed")
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);