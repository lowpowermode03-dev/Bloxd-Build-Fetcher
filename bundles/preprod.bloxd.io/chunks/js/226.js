export const id = 226;
export const ids = [226];
export const modules = {
  42367: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      f: () => YV,
      i: () => LV,
      m: () => oV,
      o: () => MV,
      q: () => wV,
      t: () => gV
    });
    var kV = FV(39246),
      iV = FV(4327),
      lV = FV(4334),
      fV = FV(12809),
      KV = FV(1966),
      yV = FV(6679),
      IV = FV(76),
      dV = FV(89),
      XV = FV(1444);

    function MV() {
      var VV;
      return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
        children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function LV(VV) {
      var GV;
      let {
        show: FV
      } = VV;
      (0, KV.f)(iV.d, (0, iV.A)());
      const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
      return (0, IV.useEffect)((() => {
        var VV;
        FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
      }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
        showing: FV,
        globallyUniqueKey: "clientGameMenu",
        children: null === yV || void 0 === yV ? void 0 : yV.content
      })
    }
    const jV = new Map;

    function RV(VV) {
      let GV = jV.get(VV);
      return GV || (GV = new yV.b, jV.set(VV, GV)), GV
    }

    function eV(VV) {
      let {
        placement: GV = "bottom"
      } = VV;
      const FV = (0, IV.useRef)(null);
      return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
        ref: FV,
        id: `clientGameHud-${GV}`,
        style: {
          display: "contents"
        }
      })
    }

    function gV(VV) {
      return (0, yV.f)(RV(VV))
    }

    function YV(VV) {
      let {
        children: GV,
        placement: FV = "bottom"
      } = VV;
      const kV = gV(FV);
      return kV ? (0, dV.createPortal)(GV, kV) : null
    }
    const wV = new yV.b;

    function oV() {
      const VV = (0, yV.f)(wV);
      return (0, XV.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === VV ? void 0 : {
          "--top-hud-floor": `${VV}px`
        },
        children: (0, XV.jsx)(eV, {
          placement: "topCentre"
        })
      })
    }
  },
  39246: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV
    });
    var kV = FV(7025),
      iV = FV(7008);

    function lV(VV) {
      let {
        children: GV,
        showing: FV,
        globallyUniqueKey: lV,
        alwaysMountChildren: fV = !1,
        doGameplayStartStopOnShow: KV = !0,
        keepsMovement: yV = !1
      } = VV;
      return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
    }
  },
  12809: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      h: () => iV
    });
    let kV = null;
    const iV = function(VV) {
        const GV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kV = GV, () => {
          kV === GV && (kV = null)
        }
      },
      lV = () => {
        var VV;
        return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
      }
  },
  67914: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      Smp2OnboardingUi: () => eV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(65426),
      KV = FV(27),
      yV = FV(42367),
      IV = FV(4037),
      dV = FV(2812),
      XV = FV(1649),
      MV = FV(5400),
      LV = FV(1422),
      jV = FV(65417),
      RV = FV(1444);

    function eV(VV) {
      let {
        store: GV
      } = VV;
      const FV = function(VV) {
          const [GV, FV] = (0, kV.useState)((() => VV.get()));
          return (0, kV.useEffect)((() => {
            const GV = KV.i.subscribe(jV.d, (VV => {
              FV(VV)
            }));
            return FV(VV.get()), () => {
              KV.i.unsubscribe(GV)
            }
          }), [VV]), GV
        }(GV),
        iV = (0, MV.d)(),
        lV = (0, LV.k)().length > 0,
        fV = !iV && !lV;
      (0, kV.useEffect)((() => {
        GV.setShowing(fV)
      }), [GV, fV]);
      const eV = Boolean(FV.path);
      return (0, kV.useEffect)((() => {
        if (eV) return (0, IV.d)()
      }), [eV]), fV ? (0, RV.jsxs)(RV.Fragment, {
        children: [FV.path && (0, RV.jsx)(yV.f, {
          placement: "topRight",
          children: (0, RV.jsx)(gV, {
            path: FV.path
          })
        }), FV.reward && (0, RV.jsxs)(XV.e, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${jV.f}ms`
          },
          children: [(0, RV.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, RV.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, RV.jsx)(dV.e, {
              itemName: FV.reward.icon,
              amount: 1
            })
          }), (0, RV.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, RV.jsx)("strong", {
              children: FV.reward.title
            }), (0, RV.jsx)("span", {
              children: FV.reward.text
            })]
          })]
        }, FV.reward.id)]
      }) : null
    }

    function gV(VV) {
      let {
        path: GV
      } = VV;
      const FV = GV.steps[GV.step],
        kV = (0, fV.l)(FV);
      return (0, RV.jsxs)(XV.e, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, RV.jsx)("span", {
          className: "Smp2PathTitle",
          children: GV.title
        }), (0, RV.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: GV.steps.map(((VV, FV) => (0, RV.jsx)("span", {
            className: lV()("Smp2PathSegment", {
              Filled: FV < GV.step,
              Current: FV === GV.step
            })
          }, VV.key)))
        }), (0, RV.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, RV.jsx)(XV.e, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, RV.jsx)(dV.e, {
              itemName: FV.icon,
              amount: 1
            })
          }), (0, RV.jsx)("span", {
            className: "Smp2PathStepText",
            children: FV.text
          }), kV > 1 && (0, RV.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [GV.progress, "/", kV]
          })]
        }, `${GV.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);