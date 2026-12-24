export const id = 321;
export const ids = [321];
export const modules = {
  54736: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      PostMatchWinners: () => Di
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(39387),
      li = Ui(42145),
      Gi = Ui(42167),
      Ii = Ui(2659),
      vi = Ui(10405),
      Si = Ui(10403),
      Pi = Ui(1366);
    const Di = (0, ei.memo)((function(ii) {
      var ui, Ui;
      let {
        view: Ri
      } = ii;
      const Di = (0, Ii.j)("players"),
        Zi = (0, ei.useRef)(null),
        Xi = Ri.winners.slice(0, (0, vi.s)(Ri)),
        Qi = Ri.winners.length - Xi.length,
        zi = (0, ei.useMemo)((() => Xi.map((ii => ({
          cosmetics: (0, vi.d)(ii, Di.byId),
          size: 1.15,
          lH: null,
          animation: li.j
        })))), [Ri.report]),
        Yi = (0, ei.useMemo)((() => ({
          figures: zi,
          shown: zi.map((() => !0))
        })), [zi]);
      return (0, Gi.d)(Zi, mi.e, Yi), (0, Pi.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Xi.length,
          "--teamColour": null !== (ui = null === (Ui = Xi[0]) || void 0 === Ui ? void 0 : Ui.colour) && void 0 !== ui ? ui : void 0
        },
        children: [(0, Pi.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, Pi.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Zi
          })
        }), (0, Pi.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Xi.map((ii => (0, Pi.jsxs)("div", {
            className: Wi()("PostMatchWinnersName", {
              IsLocal: ii.isLocal
            }),
            children: [(0, Pi.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ii.name
            }), (0, Pi.jsx)(Si.b, {
              row: ii
            })]
          }, ii.index)))
        }), Qi > 0 && (0, Pi.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Qi]
        })]
      })
    }))
  },
  42167: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = Ui(80),
      Ri = Ui(6035);

    function Wi(ii, ui, Ui) {
      const Wi = (0, ei.useRef)(null),
        {
          width: mi,
          height: li
        } = (0, Ri.b)(ii);
      (0, ei.useEffect)((() => {
        const Ui = ui(ii.current);
        return Wi.current = Ui, () => {
          Ui.close(), Wi.current = null
        }
      }), [ii, ui]), (0, ei.useEffect)((() => {
        mi <= 0 || li <= 0 || Wi.current.resize(mi, li)
      }), [mi, li]), (0, ei.useEffect)((() => {
        Wi.current.show(Ui)
      }), [Ui])
    }
  },
  42145: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi,
      f: () => Si,
      j: () => Gi
    });
    var ei = Ui(42159),
      Ri = Ui(42154);

    function Wi(ii, ui) {
      let [Ui, ei, Ri] = ii;
      return [0, .5, 1].map((ii => ({
        timeFraction: ii,
        rotation: {
          Fe: "catmull-rom-spline",
          point: [Ui, ei, Ri + (.5 === ii ? ui : 0)]
        }
      })))
    }

    function mi(ii, ui, Ui) {
      return {
        Ne: 3200,
        loop: !0,
        Ke: {
          Root: {
            timeline: [0, .5, 1].map((ii => ({
              timeFraction: ii,
              position: {
                Fe: "catmull-rom-spline",
                point: [0, .5 === ii ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ii => ({
              timeFraction: ii,
              rotation: {
                Fe: "catmull-rom-spline",
                point: [0, .25 === ii ? .12 : .75 === ii ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Wi(ii, Ui)
          },
          ArmRightMesh: {
            timeline: Wi(ui, -Ui)
          }
        }
      }
    }
    const li = mi([0, 0, 0], [0, 0, 0], .07),
      Gi = (0, Ri.d)((0, ei.d)(li), "mobIdle"),
      Ii = mi([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      vi = mi([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Si = (0, Ri.d)((0, ei.d)(Ii), "gunReady"),
      Pi = (0, Ri.d)((0, ei.d)(vi), "gunAimed")
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);