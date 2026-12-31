export const id = 233;
export const ids = [233];
export const modules = {
  43370: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => CU,
      e: () => nU,
      g: () => TU,
      j: () => AU,
      k: () => rU,
      l: () => bU
    });
    var EU = aU(40325),
      cU = aU(5128),
      XU = aU(5131),
      dU = aU(13782),
      HU = aU(2010),
      sU = aU(3955),
      hU = aU(76),
      DU = aU(89),
      vU = aU(1455);

    function AU() {
      var UU;
      return (0, HU.e)(cU.h, (0, cU.B)()), (0, vU.jsx)(vU.Fragment, {
        children: null === (UU = (0, cU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function nU(UU) {
      var pU;
      let {
        show: aU
      } = UU;
      (0, HU.e)(cU.h, (0, cU.B)());
      const sU = null === (pU = (0, cU.B)()) || void 0 === pU ? void 0 : pU.menu;
      return (0, hU.useEffect)((() => {
        var UU;
        aU || (null === sU || void 0 === sU || null === (UU = sU.onClose) || void 0 === UU || UU.call(sU), (0, XU.o)())
      }), [aU, sU]), (0, hU.useEffect)((() => aU ? (0, dU.f)(XU.u, XU.h) : void 0), [aU]), (0, vU.jsx)(EU.c, {
        showing: aU,
        globallyUniqueKey: "clientGameMenu",
        children: null === sU || void 0 === sU ? void 0 : sU.content
      })
    }
    const MU = new Map;

    function KU(UU) {
      let pU = MU.get(UU);
      return pU || (pU = new sU.b, MU.set(UU, pU)), pU
    }

    function VU(UU) {
      let {
        placement: pU = "bottom"
      } = UU;
      const aU = (0, hU.useRef)(null);
      return (0, hU.useLayoutEffect)((() => KU(pU).claim(aU.current)), [pU]), (0, vU.jsx)("div", {
        ref: aU,
        id: `clientGameHud-${pU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      return (0, sU.d)(KU(UU))
    }

    function CU(UU) {
      let {
        children: pU,
        placement: aU = "bottom"
      } = UU;
      const EU = bU(aU);
      return EU ? (0, DU.createPortal)(pU, EU) : null
    }
    const rU = new sU.b;

    function TU() {
      const UU = (0, sU.d)(rU);
      return (0, vU.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === UU ? void 0 : {
          "--top-hud-floor": `${UU}px`
        },
        children: (0, vU.jsx)(VU, {
          placement: "topCentre"
        })
      })
    }
  },
  40325: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(7820),
      cU = aU(7807);

    function XU(UU) {
      let {
        children: pU,
        showing: aU,
        globallyUniqueKey: XU,
        alwaysMountChildren: dU = !1,
        doGameplayStartStopOnShow: HU = !0,
        keepsMovement: sU = !1
      } = UU;
      return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
    }
  },
  13782: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => cU
    });
    let EU = null;
    const cU = function(UU) {
        const pU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EU = pU, () => {
          EU === pU && (EU = null)
        }
      },
      XU = () => {
        var UU;
        return null !== (UU = EU) && void 0 !== UU && UU.canCycle() ? EU.cycle : null
      }
  },
  69395: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      Smp2OnboardingUi: () => bU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(66864),
      HU = aU(31),
      sU = aU(43370),
      hU = aU(4916),
      DU = aU(2926),
      vU = aU(1651),
      AU = aU(6291),
      nU = aU(1428),
      MU = aU(66858),
      KU = aU(1455);

    function VU(UU) {
      const [pU, aU] = (0, EU.useState)((() => UU.get()));
      return (0, EU.useEffect)((() => {
        const pU = HU.n.subscribe(MU.e, (UU => {
          aU(UU)
        }));
        return aU(UU.get()), () => {
          HU.n.unsubscribe(pU)
        }
      }), [UU]), pU
    }

    function bU(UU) {
      let {
        store: pU
      } = UU;
      const aU = VU(pU),
        cU = (0, AU.b)(),
        XU = (0, nU.n)().length > 0,
        dU = !cU && !XU;
      (0, EU.useEffect)((() => {
        pU.setShowing(dU)
      }), [pU, dU]);
      const HU = Boolean(aU.path);
      return (0, EU.useEffect)((() => {
        if (HU) return (0, hU.e)()
      }), [HU]), dU ? (0, KU.jsxs)(KU.Fragment, {
        children: [aU.path && (0, KU.jsx)(sU.d, {
          placement: "topRight",
          children: (0, KU.jsx)(CU, {
            path: aU.path
          })
        }), aU.reward && (0, KU.jsxs)(vU.e, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${MU.g}ms`
          },
          children: [(0, KU.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, KU.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, KU.jsx)(DU.d, {
              itemName: aU.reward.icon,
              amount: 1
            })
          }), (0, KU.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, KU.jsx)("strong", {
              children: aU.reward.title
            }), (0, KU.jsx)("span", {
              children: aU.reward.text
            })]
          })]
        }, aU.reward.id)]
      }) : null
    }

    function CU(UU) {
      let {
        path: pU
      } = UU;
      const aU = pU.steps[pU.step],
        EU = (0, dU.k)(aU);
      return (0, KU.jsxs)(vU.e, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, KU.jsx)("span", {
          className: "Smp2PathTitle",
          children: pU.title
        }), (0, KU.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: pU.steps.map(((UU, aU) => (0, KU.jsx)("span", {
            className: XU()("Smp2PathSegment", {
              Filled: aU < pU.step,
              Current: aU === pU.step
            })
          }, UU.key)))
        }), (0, KU.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, KU.jsx)(vU.e, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, KU.jsx)(DU.d, {
              itemName: aU.icon,
              amount: 1
            })
          }), (0, KU.jsx)("span", {
            className: "Smp2PathStepText",
            children: aU.text
          }), EU > 1 && (0, KU.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [pU.progress, "/", EU]
          })]
        }, `${pU.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);