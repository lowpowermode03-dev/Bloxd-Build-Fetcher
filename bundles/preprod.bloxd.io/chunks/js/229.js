export const id = 229;
export const ids = [229];
export const modules = {
  42900: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => qZ,
      e: () => hZ,
      g: () => KZ,
      i: () => nZ,
      l: () => CZ,
      o: () => oZ,
      q: () => zZ
    });
    var aZ = QZ(39794),
      sZ = QZ(4607),
      GZ = QZ(4610),
      pZ = QZ(13327),
      yZ = QZ(1900),
      rZ = QZ(7099),
      NZ = QZ(74),
      gZ = QZ(92),
      IZ = QZ(1395);

    function CZ() {
      var ZZ;
      return (0, yZ.k)(sZ.d, (0, sZ.u)()), (0, IZ.jsx)(IZ.Fragment, {
        children: null === (ZZ = (0, sZ.u)()) || void 0 === ZZ ? void 0 : ZZ.content
      })
    }

    function KZ(ZZ) {
      var fZ;
      let {
        show: QZ
      } = ZZ;
      (0, yZ.k)(sZ.d, (0, sZ.u)());
      const rZ = null === (fZ = (0, sZ.u)()) || void 0 === fZ ? void 0 : fZ.menu;
      return (0, NZ.useEffect)((() => {
        var ZZ;
        QZ || (null === rZ || void 0 === rZ || null === (ZZ = rZ.onClose) || void 0 === ZZ || ZZ.call(rZ), (0, GZ.o)())
      }), [QZ, rZ]), (0, NZ.useEffect)((() => QZ ? (0, pZ.e)(GZ.v, GZ.e) : void 0), [QZ]), (0, IZ.jsx)(aZ.b, {
        showing: QZ,
        globallyUniqueKey: "clientGameMenu",
        children: null === rZ || void 0 === rZ ? void 0 : rZ.content
      })
    }
    const vZ = new Map;

    function uZ(ZZ) {
      let fZ = vZ.get(ZZ);
      return fZ || (fZ = new rZ.c, vZ.set(ZZ, fZ)), fZ
    }

    function qZ(ZZ) {
      let {
        placement: fZ = "bottom"
      } = ZZ;
      const QZ = (0, NZ.useRef)(null);
      return (0, NZ.useLayoutEffect)((() => uZ(fZ).claim(QZ.current)), [fZ]), (0, IZ.jsx)("div", {
        ref: QZ,
        id: `clientGameHud-${fZ}`,
        style: {
          display: "contents"
        }
      })
    }

    function zZ(ZZ) {
      return (0, rZ.d)(uZ(ZZ))
    }

    function hZ(ZZ) {
      let {
        children: fZ,
        placement: QZ = "bottom"
      } = ZZ;
      const aZ = zZ(QZ);
      return aZ ? (0, gZ.createPortal)(fZ, aZ) : null
    }
    const oZ = new rZ.c;

    function nZ() {
      const ZZ = (0, rZ.d)(oZ);
      return (0, IZ.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ZZ ? void 0 : {
          "--top-hud-floor": `${ZZ}px`
        },
        children: (0, IZ.jsx)(qZ, {
          placement: "topCentre"
        })
      })
    }
  },
  39794: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ
    });
    var aZ = QZ(7458),
      sZ = QZ(7450);

    function GZ(ZZ) {
      let {
        children: fZ,
        showing: QZ,
        globallyUniqueKey: GZ,
        alwaysMountChildren: pZ = !1,
        doGameplayStartStopOnShow: yZ = !0,
        keepsMovement: rZ = !1
      } = ZZ;
      return (0, sZ.b)(!0, QZ, GZ, rZ), (0, aZ.c)(yZ, QZ), QZ || pZ ? fZ : null
    }
  },
  13327: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      e: () => sZ
    });
    let aZ = null;
    const sZ = function(ZZ) {
        const fZ = {
          cycle: ZZ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return aZ = fZ, () => {
          aZ === fZ && (aZ = null)
        }
      },
      GZ = () => {
        var ZZ;
        return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
      }
  },
  68808: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      Smp2OnboardingUi: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(66254),
      yZ = QZ(23),
      rZ = QZ(42900),
      NZ = QZ(4044),
      gZ = QZ(2820),
      IZ = QZ(1581),
      CZ = QZ(5803),
      KZ = QZ(1364),
      vZ = QZ(66250),
      uZ = QZ(1395);

    function qZ(ZZ) {
      let {
        store: fZ
      } = ZZ;
      const QZ = function(ZZ) {
          const [fZ, QZ] = (0, aZ.useState)((() => ZZ.get()));
          return (0, aZ.useEffect)((() => {
            const fZ = yZ.l.subscribe(vZ.c, (ZZ => {
              QZ(ZZ)
            }));
            return QZ(ZZ.get()), () => {
              yZ.l.unsubscribe(fZ)
            }
          }), [ZZ]), fZ
        }(fZ),
        sZ = (0, CZ.d)(),
        GZ = (0, KZ.p)().length > 0,
        pZ = !sZ && !GZ;
      (0, aZ.useEffect)((() => {
        fZ.setShowing(pZ)
      }), [fZ, pZ]);
      const qZ = Boolean(QZ.path);
      return (0, aZ.useEffect)((() => {
        if (qZ) return (0, NZ.g)()
      }), [qZ]), pZ ? (0, uZ.jsxs)(uZ.Fragment, {
        children: [QZ.path && (0, uZ.jsx)(rZ.e, {
          placement: "topRight",
          children: (0, uZ.jsx)(zZ, {
            path: QZ.path
          })
        }), QZ.reward && (0, uZ.jsxs)(IZ.d, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${vZ.d}ms`
          },
          children: [(0, uZ.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, uZ.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, uZ.jsx)(gZ.d, {
              itemName: QZ.reward.icon,
              amount: 1
            })
          }), (0, uZ.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, uZ.jsx)("strong", {
              children: QZ.reward.title
            }), (0, uZ.jsx)("span", {
              children: QZ.reward.text
            })]
          })]
        }, QZ.reward.id)]
      }) : null
    }

    function zZ(ZZ) {
      let {
        path: fZ
      } = ZZ;
      const QZ = fZ.steps[fZ.step],
        aZ = (0, pZ.i)(QZ);
      return (0, uZ.jsxs)(IZ.d, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, uZ.jsx)("span", {
          className: "Smp2PathTitle",
          children: fZ.title
        }), (0, uZ.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: fZ.steps.map(((ZZ, QZ) => (0, uZ.jsx)("span", {
            className: GZ()("Smp2PathSegment", {
              Filled: QZ < fZ.step,
              Current: QZ === fZ.step
            })
          }, ZZ.key)))
        }), (0, uZ.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, uZ.jsx)(IZ.d, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, uZ.jsx)(gZ.d, {
              itemName: QZ.icon,
              amount: 1
            })
          }), (0, uZ.jsx)("span", {
            className: "Smp2PathStepText",
            children: QZ.text
          }), aZ > 1 && (0, uZ.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [fZ.progress, "/", aZ]
          })]
        }, `${fZ.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);