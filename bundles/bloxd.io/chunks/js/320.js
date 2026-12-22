export const id = 320;
export const ids = [320];
export const modules = {
  54666: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      PostMatchWinners: () => HI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(39272),
      SI = eI(42041),
      fI = eI(42058),
      GI = eI(2593),
      uI = eI(9911),
      yI = eI(9906),
      TI = eI(1336);
    const HI = (0, AI.memo)((function(II) {
      var LI, eI;
      let {
        view: XI
      } = II;
      const HI = (0, GI.m)("players"),
        vI = (0, AI.useRef)(null),
        cI = XI.winners.slice(0, (0, uI.z)(XI)),
        JI = XI.winners.length - cI.length,
        BI = (0, AI.useMemo)((() => cI.map((II => ({
          cosmetics: (0, uI.h)(II, HI.byId),
          size: 1.15,
          vF: null,
          animation: SI.j
        })))), [XI.report]),
        hI = (0, AI.useMemo)((() => ({
          figures: BI,
          shown: BI.map((() => !0))
        })), [BI]);
      return (0, fI.e)(vI, KI.e, hI), (0, TI.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": cI.length,
          "--teamColour": null !== (LI = null === (eI = cI[0]) || void 0 === eI ? void 0 : eI.colour) && void 0 !== LI ? LI : void 0
        },
        children: [(0, TI.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, TI.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: vI
          })
        }), (0, TI.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: cI.map((II => (0, TI.jsxs)("div", {
            className: aI()("PostMatchWinnersName", {
              IsLocal: II.isLocal
            }),
            children: [(0, TI.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: II.name
            }), (0, TI.jsx)(yI.e, {
              row: II
            })]
          }, II.index)))
        }), JI > 0 && (0, TI.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", JI]
        })]
      })
    }))
  },
  42058: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(73),
      XI = eI(5594);

    function aI(II, LI, eI) {
      const aI = (0, AI.useRef)(null),
        {
          width: KI,
          height: SI
        } = (0, XI.c)(II);
      (0, AI.useEffect)((() => {
        const eI = LI(II.current);
        return aI.current = eI, () => {
          eI.close(), aI.current = null
        }
      }), [II, LI]), (0, AI.useEffect)((() => {
        KI <= 0 || SI <= 0 || aI.current.resize(KI, SI)
      }), [KI, SI]), (0, AI.useEffect)((() => {
        aI.current.show(eI)
      }), [eI])
    }
  },
  42041: (II, LI, eI) => {
    eI.d(LI, {
      c: () => TI,
      g: () => yI,
      j: () => fI
    });
    var AI = eI(42056),
      XI = eI(42047);

    function aI(II, LI) {
      let [eI, AI, XI] = II;
      return [0, .5, 1].map((II => ({
        timeFraction: II,
        rotation: {
          Da: "catmull-rom-spline",
          point: [eI, AI, XI + (.5 === II ? LI : 0)]
        }
      })))
    }

    function KI(II, LI, eI) {
      return {
        sa: 3200,
        loop: !0,
        Fa: {
          Root: {
            timeline: [0, .5, 1].map((II => ({
              timeFraction: II,
              position: {
                Da: "catmull-rom-spline",
                point: [0, .5 === II ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((II => ({
              timeFraction: II,
              rotation: {
                Da: "catmull-rom-spline",
                point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: aI(II, eI)
          },
          ArmRightMesh: {
            timeline: aI(LI, -eI)
          }
        }
      }
    }
    const SI = KI([0, 0, 0], [0, 0, 0], .07),
      fI = (0, XI.d)((0, AI.e)(SI), "mobIdle"),
      GI = KI([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      uI = KI([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      yI = (0, XI.d)((0, AI.e)(GI), "gunReady"),
      TI = (0, XI.d)((0, AI.e)(uI), "gunAimed")
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);