export const id = 313;
export const ids = [313];
export const modules = {
  53979: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      PostMatchWinners: () => LE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(38912),
      UE = XE(41642),
      DE = XE(41655),
      qE = XE(2682),
      CE = XE(41944),
      IE = XE(41951),
      cE = XE(1412);
    const LE = (0, uE.memo)((function(EE) {
      var mE, XE;
      let {
        view: OE
      } = EE;
      const LE = (0, qE.k)("players"),
        ME = (0, uE.useRef)(null),
        eE = OE.winners.slice(0, (0, CE.x)(OE)),
        AE = OE.winners.length - eE.length,
        PE = (0, uE.useMemo)((() => eE.map((EE => ({
          cosmetics: (0, CE.c)(EE, LE.byId),
          size: 1.15,
          bK: null,
          animation: UE.i
        })))), [OE.AI]),
        oE = (0, uE.useMemo)((() => ({
          figures: PE,
          shown: PE.map((() => !0))
        })), [PE]);
      return (0, DE.c)(ME, lE.g, oE), (0, cE.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": eE.length,
          "--teamColour": null !== (mE = null === (XE = eE[0]) || void 0 === XE ? void 0 : XE.colour) && void 0 !== mE ? mE : void 0
        },
        children: [(0, cE.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, cE.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: ME
          })
        }), (0, cE.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: eE.map((EE => (0, cE.jsxs)("div", {
            className: pE()("PostMatchWinnersName", {
              IsLocal: EE.isLocal
            }),
            children: [(0, cE.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: EE.name
            }), (0, cE.jsx)(IE.e, {
              row: EE
            })]
          }, EE.index)))
        }), AE > 0 && (0, cE.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", AE]
        })]
      })
    }))
  },
  41655: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE
    });
    var uE = XE(86),
      OE = XE(5680);

    function pE(EE, mE, XE) {
      const pE = (0, uE.useRef)(null),
        {
          width: lE,
          height: UE
        } = (0, OE.d)(EE);
      (0, uE.useEffect)((() => {
        const XE = mE(EE.current);
        return pE.current = XE, () => {
          XE.close(), pE.current = null
        }
      }), [EE, mE]), (0, uE.useEffect)((() => {
        lE <= 0 || UE <= 0 || pE.current.resize(lE, UE)
      }), [lE, UE]), (0, uE.useEffect)((() => {
        pE.current.show(XE)
      }), [XE])
    }
  },
  41642: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => cE,
      e: () => IE,
      i: () => DE
    });
    var uE = XE(41651),
      OE = XE(41649);

    function pE(EE, mE) {
      let [XE, uE, OE] = EE;
      return [0, .5, 1].map((EE => ({
        timeFraction: EE,
        rotation: {
          Ep: "catmull-rom-spline",
          point: [XE, uE, OE + (.5 === EE ? mE : 0)]
        }
      })))
    }

    function lE(EE, mE, XE) {
      return {
        rO: 3200,
        loop: !0,
        dO: {
          Root: {
            timeline: [0, .5, 1].map((EE => ({
              timeFraction: EE,
              position: {
                Ep: "catmull-rom-spline",
                point: [0, .5 === EE ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((EE => ({
              timeFraction: EE,
              rotation: {
                Ep: "catmull-rom-spline",
                point: [0, .25 === EE ? .12 : .75 === EE ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: pE(EE, XE)
          },
          ArmRightMesh: {
            timeline: pE(mE, -XE)
          }
        }
      }
    }
    const UE = lE([0, 0, 0], [0, 0, 0], .07),
      DE = (0, OE.d)((0, uE.b)(UE), "mobIdle"),
      qE = lE([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      CE = lE([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      IE = (0, OE.d)((0, uE.b)(qE), "gunReady"),
      cE = (0, OE.d)((0, uE.b)(CE), "gunAimed")
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);