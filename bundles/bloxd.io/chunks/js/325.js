export const id = 325;
export const ids = [325];
export const modules = {
  55257: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      PostMatchWinners: () => sK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(39887),
      VK = iK(42616),
      rK = iK(42630),
      QK = iK(2796),
      WK = iK(10973),
      UK = iK(10967),
      vK = iK(1368);
    const sK = (0, pK.memo)((function(KK) {
      var wK, iK;
      let {
        view: aK
      } = KK;
      const sK = (0, QK.k)("players"),
        jK = (0, pK.useRef)(null),
        tK = aK.winners.slice(0, (0, WK.y)(aK)),
        RK = aK.winners.length - tK.length,
        cK = (0, pK.useMemo)((() => tK.map((KK => ({
          cosmetics: (0, WK.h)(KK, sK.byId),
          size: 1.15,
          zC: null,
          animation: VK.g
        })))), [aK.report]),
        PK = (0, pK.useMemo)((() => ({
          figures: cK,
          shown: cK.map((() => !0))
        })), [cK]);
      return (0, rK.e)(jK, XK.d, PK), (0, vK.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": tK.length,
          "--teamColour": null !== (wK = null === (iK = tK[0]) || void 0 === iK ? void 0 : iK.colour) && void 0 !== wK ? wK : void 0
        },
        children: [(0, vK.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, vK.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: jK
          })
        }), (0, vK.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: tK.map((KK => (0, vK.jsxs)("div", {
            className: AK()("PostMatchWinnersName", {
              IsLocal: KK.isLocal
            }),
            children: [(0, vK.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: KK.name
            }), (0, vK.jsx)(UK.e, {
              row: KK
            })]
          }, KK.index)))
        }), RK > 0 && (0, vK.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", RK]
        })]
      })
    }))
  },
  42630: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK
    });
    var pK = iK(59),
      aK = iK(6358);

    function AK(KK, wK, iK) {
      const AK = (0, pK.useRef)(null),
        {
          width: XK,
          height: VK
        } = (0, aK.d)(KK);
      (0, pK.useEffect)((() => {
        const iK = wK(KK.current);
        return AK.current = iK, () => {
          iK.close(), AK.current = null
        }
      }), [KK, wK]), (0, pK.useEffect)((() => {
        XK <= 0 || VK <= 0 || AK.current.resize(XK, VK)
      }), [XK, VK]), (0, pK.useEffect)((() => {
        AK.current.show(iK)
      }), [iK])
    }
  },
  42616: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK,
      f: () => UK,
      g: () => rK
    });
    var pK = iK(42627),
      aK = iK(42625);

    function AK(KK, wK) {
      let [iK, pK, aK] = KK;
      return [0, .5, 1].map((KK => ({
        timeFraction: KK,
        rotation: {
          ep: "catmull-rom-spline",
          point: [iK, pK, aK + (.5 === KK ? wK : 0)]
        }
      })))
    }

    function XK(KK, wK, iK) {
      return {
        Jp: 3200,
        loop: !0,
        Op: {
          Root: {
            timeline: [0, .5, 1].map((KK => ({
              timeFraction: KK,
              position: {
                ep: "catmull-rom-spline",
                point: [0, .5 === KK ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((KK => ({
              timeFraction: KK,
              rotation: {
                ep: "catmull-rom-spline",
                point: [0, .25 === KK ? .12 : .75 === KK ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: AK(KK, iK)
          },
          ArmRightMesh: {
            timeline: AK(wK, -iK)
          }
        }
      }
    }
    const VK = XK([0, 0, 0], [0, 0, 0], .07),
      rK = (0, aK.d)((0, pK.b)(VK), "mobIdle"),
      QK = XK([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      WK = XK([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      UK = (0, aK.d)((0, pK.b)(QK), "gunReady"),
      vK = (0, aK.d)((0, pK.b)(WK), "gunAimed")
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);