export const id = 322;
export const ids = [322];
export const modules = {
  55088: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      PostMatchWinners: () => KZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(39895),
      yZ = QZ(42682),
      rZ = QZ(42698),
      NZ = QZ(2696),
      gZ = QZ(10630),
      IZ = QZ(10621),
      CZ = QZ(1395);
    const KZ = (0, aZ.memo)((function(ZZ) {
      var fZ, QZ;
      let {
        view: sZ
      } = ZZ;
      const KZ = (0, NZ.i)("players"),
        vZ = (0, aZ.useRef)(null),
        uZ = sZ.winners.slice(0, (0, gZ.s)(sZ)),
        qZ = sZ.winners.length - uZ.length,
        zZ = (0, aZ.useMemo)((() => uZ.map((ZZ => ({
          cosmetics: (0, gZ.f)(ZZ, KZ.byId),
          size: 1.15,
          WH: null,
          animation: yZ.g
        })))), [sZ.report]),
        hZ = (0, aZ.useMemo)((() => ({
          figures: zZ,
          shown: zZ.map((() => !0))
        })), [zZ]);
      return (0, rZ.e)(vZ, pZ.g, hZ), (0, CZ.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": uZ.length,
          "--teamColour": null !== (fZ = null === (QZ = uZ[0]) || void 0 === QZ ? void 0 : QZ.colour) && void 0 !== fZ ? fZ : void 0
        },
        children: [(0, CZ.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, CZ.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: vZ
          })
        }), (0, CZ.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: uZ.map((ZZ => (0, CZ.jsxs)("div", {
            className: GZ()("PostMatchWinnersName", {
              IsLocal: ZZ.isLocal
            }),
            children: [(0, CZ.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ZZ.name
            }), (0, CZ.jsx)(IZ.b, {
              row: ZZ
            })]
          }, ZZ.index)))
        }), qZ > 0 && (0, CZ.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", qZ]
        })]
      })
    }))
  },
  42698: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    var aZ = QZ(74),
      sZ = QZ(6141);

    function GZ(ZZ, fZ, QZ) {
      const GZ = (0, aZ.useRef)(null),
        {
          width: pZ,
          height: yZ
        } = (0, sZ.b)(ZZ);
      (0, aZ.useEffect)((() => {
        const QZ = fZ(ZZ.current);
        return GZ.current = QZ, () => {
          QZ.close(), GZ.current = null
        }
      }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
        pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
      }), [pZ, yZ]), (0, aZ.useEffect)((() => {
        GZ.current.show(QZ)
      }), [QZ])
    }
  },
  42682: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => CZ,
      f: () => IZ,
      g: () => rZ
    });
    var aZ = QZ(42695),
      sZ = QZ(42688);

    function GZ(ZZ, fZ) {
      let [QZ, aZ, sZ] = ZZ;
      return [0, .5, 1].map((ZZ => ({
        timeFraction: ZZ,
        rotation: {
          hG: "catmull-rom-spline",
          point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
        }
      })))
    }

    function pZ(ZZ, fZ, QZ) {
      return {
        KG: 3200,
        loop: !0,
        uG: {
          Root: {
            timeline: [0, .5, 1].map((ZZ => ({
              timeFraction: ZZ,
              position: {
                hG: "catmull-rom-spline",
                point: [0, .5 === ZZ ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ZZ => ({
              timeFraction: ZZ,
              rotation: {
                hG: "catmull-rom-spline",
                point: [0, .25 === ZZ ? .12 : .75 === ZZ ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: GZ(ZZ, QZ)
          },
          ArmRightMesh: {
            timeline: GZ(fZ, -QZ)
          }
        }
      }
    }
    const yZ = pZ([0, 0, 0], [0, 0, 0], .07),
      rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
      NZ = pZ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      gZ = pZ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
      CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);