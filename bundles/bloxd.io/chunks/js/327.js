export const id = 327;
export const ids = [327];
export const modules = {
  55065: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      PostMatchWinners: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(39832),
      gm = Qm(42546),
      Ym = Qm(42559),
      cm = Qm(2762),
      Km = Qm(10845),
      ym = Qm(10837),
      em = Qm(1375);
    const Fm = (0, am.memo)((function(mm) {
      var xm, Qm;
      let {
        view: Xm
      } = mm;
      const Fm = (0, cm.k)("players"),
        bm = (0, am.useRef)(null),
        Vm = Xm.winners.slice(0, (0, Km.w)(Xm)),
        Dm = Xm.winners.length - Vm.length,
        um = (0, am.useMemo)((() => Vm.map((mm => ({
          cosmetics: (0, Km.i)(mm, Fm.byId),
          size: 1.15,
          nG: null,
          animation: gm.h
        })))), [Xm.report]),
        Pm = (0, am.useMemo)((() => ({
          figures: um,
          shown: um.map((() => !0))
        })), [um]);
      return (0, Ym.b)(bm, nm.d, Pm), (0, em.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Vm.length,
          "--teamColour": null !== (xm = null === (Qm = Vm[0]) || void 0 === Qm ? void 0 : Qm.colour) && void 0 !== xm ? xm : void 0
        },
        children: [(0, em.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, em.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: bm
          })
        }), (0, em.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Vm.map((mm => (0, em.jsxs)("div", {
            className: Om()("PostMatchWinnersName", {
              IsLocal: mm.isLocal
            }),
            children: [(0, em.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: mm.name
            }), (0, em.jsx)(ym.e, {
              row: mm
            })]
          }, mm.index)))
        }), Dm > 0 && (0, em.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Dm]
        })]
      })
    }))
  },
  42559: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    var am = Qm(54),
      Xm = Qm(6397);

    function Om(mm, xm, Qm) {
      const Om = (0, am.useRef)(null),
        {
          width: nm,
          height: gm
        } = (0, Xm.d)(mm);
      (0, am.useEffect)((() => {
        const Qm = xm(mm.current);
        return Om.current = Qm, () => {
          Qm.close(), Om.current = null
        }
      }), [mm, xm]), (0, am.useEffect)((() => {
        nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
      }), [nm, gm]), (0, am.useEffect)((() => {
        Om.current.show(Qm)
      }), [Qm])
    }
  },
  42546: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      f: () => ym,
      h: () => Ym
    });
    var am = Qm(42556),
      Xm = Qm(42552);

    function Om(mm, xm) {
      let [Qm, am, Xm] = mm;
      return [0, .5, 1].map((mm => ({
        timeFraction: mm,
        rotation: {
          Bm: "catmull-rom-spline",
          point: [Qm, am, Xm + (.5 === mm ? xm : 0)]
        }
      })))
    }

    function nm(mm, xm, Qm) {
      return {
        Um: 3200,
        loop: !0,
        wm: {
          Root: {
            timeline: [0, .5, 1].map((mm => ({
              timeFraction: mm,
              position: {
                Bm: "catmull-rom-spline",
                point: [0, .5 === mm ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((mm => ({
              timeFraction: mm,
              rotation: {
                Bm: "catmull-rom-spline",
                point: [0, .25 === mm ? .12 : .75 === mm ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Om(mm, Qm)
          },
          ArmRightMesh: {
            timeline: Om(xm, -Qm)
          }
        }
      }
    }
    const gm = nm([0, 0, 0], [0, 0, 0], .07),
      Ym = (0, Xm.e)((0, am.b)(gm), "mobIdle"),
      cm = nm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Km = nm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      ym = (0, Xm.e)((0, am.b)(cm), "gunReady"),
      em = (0, Xm.e)((0, am.b)(Km), "gunAimed")
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);