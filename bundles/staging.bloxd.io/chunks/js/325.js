export const id = 325;
export const ids = [325];
export const modules = {
  55116: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      PostMatchWinners: () => mw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(39971),
      Ow = xw(42700),
      Ww = xw(42713),
      Sw = xw(2877),
      Cw = xw(10769),
      Hw = xw(10761),
      bw = xw(1446);
    const mw = (0, sw.memo)((function(ww) {
      var dw, xw;
      let {
        view: Kw
      } = ww;
      const mw = (0, Sw.k)("players"),
        Dw = (0, sw.useRef)(null),
        Yw = Kw.winners.slice(0, (0, Cw.t)(Kw)),
        tw = Kw.winners.length - Yw.length,
        Mw = (0, sw.useMemo)((() => Yw.map((ww => ({
          cosmetics: (0, Cw.f)(ww, mw.byId),
          size: 1.15,
          HJ: null,
          animation: Ow.j
        })))), [Kw.report]),
        nw = (0, sw.useMemo)((() => ({
          figures: Mw,
          shown: Mw.map((() => !0))
        })), [Mw]);
      return (0, Ww.e)(Dw, vw.h, nw), (0, bw.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Yw.length,
          "--teamColour": null !== (dw = null === (xw = Yw[0]) || void 0 === xw ? void 0 : xw.colour) && void 0 !== dw ? dw : void 0
        },
        children: [(0, bw.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, bw.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Dw
          })
        }), (0, bw.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Yw.map((ww => (0, bw.jsxs)("div", {
            className: ow()("PostMatchWinnersName", {
              IsLocal: ww.isLocal
            }),
            children: [(0, bw.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ww.name
            }), (0, bw.jsx)(Hw.e, {
              row: ww
            })]
          }, ww.index)))
        }), tw > 0 && (0, bw.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", tw]
        })]
      })
    }))
  },
  42713: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow
    });
    var sw = xw(66),
      Kw = xw(6307);

    function ow(ww, dw, xw) {
      const ow = (0, sw.useRef)(null),
        {
          width: vw,
          height: Ow
        } = (0, Kw.c)(ww);
      (0, sw.useEffect)((() => {
        const xw = dw(ww.current);
        return ow.current = xw, () => {
          xw.close(), ow.current = null
        }
      }), [ww, dw]), (0, sw.useEffect)((() => {
        vw <= 0 || Ow <= 0 || ow.current.resize(vw, Ow)
      }), [vw, Ow]), (0, sw.useEffect)((() => {
        ow.current.show(xw)
      }), [xw])
    }
  },
  42700: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw,
      f: () => Hw,
      j: () => Ww
    });
    var sw = xw(42707),
      Kw = xw(42702);

    function ow(ww, dw) {
      let [xw, sw, Kw] = ww;
      return [0, .5, 1].map((ww => ({
        timeFraction: ww,
        rotation: {
          xK: "catmull-rom-spline",
          point: [xw, sw, Kw + (.5 === ww ? dw : 0)]
        }
      })))
    }

    function vw(ww, dw, xw) {
      return {
        Bs: 3200,
        loop: !0,
        gs: {
          Root: {
            timeline: [0, .5, 1].map((ww => ({
              timeFraction: ww,
              position: {
                xK: "catmull-rom-spline",
                point: [0, .5 === ww ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ww => ({
              timeFraction: ww,
              rotation: {
                xK: "catmull-rom-spline",
                point: [0, .25 === ww ? .12 : .75 === ww ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ow(ww, xw)
          },
          ArmRightMesh: {
            timeline: ow(dw, -xw)
          }
        }
      }
    }
    const Ow = vw([0, 0, 0], [0, 0, 0], .07),
      Ww = (0, Kw.c)((0, sw.b)(Ow), "mobIdle"),
      Sw = vw([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Cw = vw([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Hw = (0, Kw.c)((0, sw.b)(Sw), "gunReady"),
      bw = (0, Kw.c)((0, sw.b)(Cw), "gunAimed")
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);