export const id = 329;
export const ids = [329];
export const modules = {
  55324: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      PostMatchWinners: () => MC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(40123),
      yC = zC(42914),
      kC = zC(42931),
      GC = zC(2808),
      vC = zC(11098),
      pC = zC(11091),
      nC = zC(1449);
    const MC = (0, IC.memo)((function(CC) {
      var FC, zC;
      let {
        view: wC
      } = CC;
      const MC = (0, GC.k)("players"),
        NC = (0, IC.useRef)(null),
        iC = wC.winners.slice(0, (0, vC.x)(wC)),
        tC = wC.winners.length - iC.length,
        JC = (0, IC.useMemo)((() => iC.map((CC => ({
          cosmetics: (0, vC.k)(CC, MC.byId),
          size: 1.15,
          rR: null,
          animation: yC.j
        })))), [wC.report]),
        fC = (0, IC.useMemo)((() => ({
          figures: JC,
          shown: JC.map((() => !0))
        })), [JC]);
      return (0, kC.e)(NC, gC.f, fC), (0, nC.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": iC.length,
          "--teamColour": null !== (FC = null === (zC = iC[0]) || void 0 === zC ? void 0 : zC.colour) && void 0 !== FC ? FC : void 0
        },
        children: [(0, nC.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, nC.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: NC
          })
        }), (0, nC.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: iC.map((CC => (0, nC.jsxs)("div", {
            className: cC()("PostMatchWinnersName", {
              IsLocal: CC.isLocal
            }),
            children: [(0, nC.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: CC.name
            }), (0, nC.jsx)(pC.e, {
              row: CC
            })]
          }, CC.index)))
        }), tC > 0 && (0, nC.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", tC]
        })]
      })
    }))
  },
  42931: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC = zC(81),
      wC = zC(6490);

    function cC(CC, FC, zC) {
      const cC = (0, IC.useRef)(null),
        {
          width: gC,
          height: yC
        } = (0, wC.e)(CC);
      (0, IC.useEffect)((() => {
        const zC = FC(CC.current);
        return cC.current = zC, () => {
          zC.close(), cC.current = null
        }
      }), [CC, FC]), (0, IC.useEffect)((() => {
        gC <= 0 || yC <= 0 || cC.current.resize(gC, yC)
      }), [gC, yC]), (0, IC.useEffect)((() => {
        cC.current.show(zC)
      }), [zC])
    }
  },
  42914: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      g: () => pC,
      j: () => kC
    });
    var IC = zC(42926),
      wC = zC(42922);

    function cC(CC, FC) {
      let [zC, IC, wC] = CC;
      return [0, .5, 1].map((CC => ({
        timeFraction: CC,
        rotation: {
          iw: "catmull-rom-spline",
          point: [zC, IC, wC + (.5 === CC ? FC : 0)]
        }
      })))
    }

    function gC(CC, FC, zC) {
      return {
        Gw: 3200,
        loop: !0,
        nw: {
          Root: {
            timeline: [0, .5, 1].map((CC => ({
              timeFraction: CC,
              position: {
                iw: "catmull-rom-spline",
                point: [0, .5 === CC ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((CC => ({
              timeFraction: CC,
              rotation: {
                iw: "catmull-rom-spline",
                point: [0, .25 === CC ? .12 : .75 === CC ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: cC(CC, zC)
          },
          ArmRightMesh: {
            timeline: cC(FC, -zC)
          }
        }
      }
    }
    const yC = gC([0, 0, 0], [0, 0, 0], .07),
      kC = (0, wC.e)((0, IC.b)(yC), "mobIdle"),
      GC = gC([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      vC = gC([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      pC = (0, wC.e)((0, IC.b)(GC), "gunReady"),
      nC = (0, wC.e)((0, IC.b)(vC), "gunAimed")
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);