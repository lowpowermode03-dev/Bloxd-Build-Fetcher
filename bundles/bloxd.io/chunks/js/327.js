export const id = 327;
export const ids = [327];
export const modules = {
  55503: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      PostMatchWinners: () => SD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(40156),
      vD = aD(42927),
      nD = aD(42939),
      sD = aD(2820),
      ID = aD(10880),
      uD = aD(10876),
      yD = aD(1435);
    const SD = (0, cD.memo)((function(DD) {
      var ED, aD;
      let {
        view: mD
      } = DD;
      const SD = (0, sD.j)("players"),
        CD = (0, cD.useRef)(null),
        FD = mD.winners.slice(0, (0, ID.z)(mD)),
        jD = mD.winners.length - FD.length,
        VD = (0, cD.useMemo)((() => FD.map((DD => ({
          cosmetics: (0, ID.g)(DD, SD.byId),
          size: 1.15,
          hG: null,
          animation: vD.j
        })))), [mD.report]),
        eD = (0, cD.useMemo)((() => ({
          figures: VD,
          shown: VD.map((() => !0))
        })), [VD]);
      return (0, nD.b)(CD, TD.h, eD), (0, yD.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": FD.length,
          "--teamColour": null !== (ED = null === (aD = FD[0]) || void 0 === aD ? void 0 : aD.colour) && void 0 !== ED ? ED : void 0
        },
        children: [(0, yD.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, yD.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: CD
          })
        }), (0, yD.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: FD.map((DD => (0, yD.jsxs)("div", {
            className: kD()("PostMatchWinnersName", {
              IsLocal: DD.isLocal
            }),
            children: [(0, yD.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: DD.name
            }), (0, yD.jsx)(uD.b, {
              row: DD
            })]
          }, DD.index)))
        }), jD > 0 && (0, yD.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", jD]
        })]
      })
    }))
  },
  42939: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD
    });
    var cD = aD(70),
      mD = aD(6387);

    function kD(DD, ED, aD) {
      const kD = (0, cD.useRef)(null),
        {
          width: TD,
          height: vD
        } = (0, mD.b)(DD);
      (0, cD.useEffect)((() => {
        const aD = ED(DD.current);
        return kD.current = aD, () => {
          aD.close(), kD.current = null
        }
      }), [DD, ED]), (0, cD.useEffect)((() => {
        TD <= 0 || vD <= 0 || kD.current.resize(TD, vD)
      }), [TD, vD]), (0, cD.useEffect)((() => {
        kD.current.show(aD)
      }), [aD])
    }
  },
  42927: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      i: () => uD,
      j: () => nD
    });
    var cD = aD(42934),
      mD = aD(42930);

    function kD(DD, ED) {
      let [aD, cD, mD] = DD;
      return [0, .5, 1].map((DD => ({
        timeFraction: DD,
        rotation: {
          LD: "catmull-rom-spline",
          point: [aD, cD, mD + (.5 === DD ? ED : 0)]
        }
      })))
    }

    function TD(DD, ED, aD) {
      return {
        BD: 3200,
        loop: !0,
        RD: {
          Root: {
            timeline: [0, .5, 1].map((DD => ({
              timeFraction: DD,
              position: {
                LD: "catmull-rom-spline",
                point: [0, .5 === DD ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((DD => ({
              timeFraction: DD,
              rotation: {
                LD: "catmull-rom-spline",
                point: [0, .25 === DD ? .12 : .75 === DD ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: kD(DD, aD)
          },
          ArmRightMesh: {
            timeline: kD(ED, -aD)
          }
        }
      }
    }
    const vD = TD([0, 0, 0], [0, 0, 0], .07),
      nD = (0, mD.d)((0, cD.b)(vD), "mobIdle"),
      sD = TD([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      ID = TD([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      uD = (0, mD.d)((0, cD.b)(sD), "gunReady"),
      yD = (0, mD.d)((0, cD.b)(ID), "gunAimed")
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);