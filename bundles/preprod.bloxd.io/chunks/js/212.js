export const id = 212;
export const ids = [212];
export const modules = {
  41932: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => AE,
      g: () => oE,
      i: () => LE,
      k: () => TE,
      m: () => cE,
      q: () => JE,
      t: () => PE
    });
    var uE = XE(38813),
      OE = XE(4274),
      pE = XE(4277),
      lE = XE(12529),
      UE = XE(1979),
      DE = XE(6676),
      qE = XE(86),
      CE = XE(105),
      IE = XE(1412);

    function cE() {
      var EE;
      return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
        children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
      })
    }

    function LE(EE) {
      var mE;
      let {
        show: XE
      } = EE;
      (0, UE.f)(OE.g, (0, OE.C)());
      const DE = null === (mE = (0, OE.C)()) || void 0 === mE ? void 0 : mE.menu;
      return (0, qE.useEffect)((() => {
        var EE;
        XE || (null === DE || void 0 === DE || null === (EE = DE.onClose) || void 0 === EE || EE.call(DE), (0, pE.o)())
      }), [XE, DE]), (0, qE.useEffect)((() => XE ? (0, lE.h)(pE.v, pE.f) : void 0), [XE]), (0, IE.jsx)(uE.c, {
        showing: XE,
        globallyUniqueKey: "clientGameMenu",
        children: null === DE || void 0 === DE ? void 0 : DE.content
      })
    }
    const ME = new Map;

    function eE(EE) {
      let mE = ME.get(EE);
      return mE || (mE = new DE.b, ME.set(EE, mE)), mE
    }

    function AE(EE) {
      let {
        placement: mE = "bottom"
      } = EE;
      const XE = (0, qE.useRef)(null);
      return (0, qE.useLayoutEffect)((() => eE(mE).claim(XE.current)), [mE]), (0, IE.jsx)("div", {
        ref: XE,
        id: `clientGameHud-${mE}`,
        style: {
          display: "contents"
        }
      })
    }

    function PE(EE) {
      return (0, DE.d)(eE(EE))
    }

    function oE(EE) {
      let {
        children: mE,
        placement: XE = "bottom"
      } = EE;
      const uE = PE(XE);
      return uE ? (0, CE.createPortal)(mE, uE) : null
    }
    const JE = new DE.b;

    function TE() {
      const EE = (0, DE.d)(JE);
      return (0, IE.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === EE ? void 0 : {
          "--top-hud-floor": `${EE}px`
        },
        children: (0, IE.jsx)(AE, {
          placement: "topCentre"
        })
      })
    }
  },
  38813: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE
    });
    var uE = XE(7013),
      OE = XE(7001);

    function pE(EE) {
      let {
        children: mE,
        showing: XE,
        globallyUniqueKey: pE,
        alwaysMountChildren: lE = !1,
        doGameplayStartStopOnShow: UE = !0,
        keepsMovement: DE = !1
      } = EE;
      return (0, OE.c)(!0, XE, pE, DE), (0, uE.e)(UE, XE), XE || lE ? mE : null
    }
  },
  12529: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      h: () => OE
    });
    let uE = null;
    const OE = function(EE) {
        const mE = {
          cycle: EE,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return uE = mE, () => {
          uE === mE && (uE = null)
        }
      },
      pE = () => {
        var EE;
        return null !== (EE = uE) && void 0 !== EE && EE.canCycle() ? uE.cycle : null
      }
  },
  67062: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      Smp2OnboardingUi: () => AE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(64663),
      UE = XE(33),
      DE = XE(41932),
      qE = XE(3993),
      CE = XE(2778),
      IE = XE(1607),
      cE = XE(5356),
      LE = XE(1394),
      ME = XE(64657),
      eE = XE(1412);

    function AE(EE) {
      let {
        store: mE
      } = EE;
      const XE = function(EE) {
          const [mE, XE] = (0, uE.useState)((() => EE.get()));
          return (0, uE.useEffect)((() => {
            const mE = UE.n.subscribe(ME.d, (EE => {
              XE(EE)
            }));
            return XE(EE.get()), () => {
              UE.n.unsubscribe(mE)
            }
          }), [EE]), mE
        }(mE),
        OE = (0, cE.c)(),
        pE = (0, LE.j)().length > 0,
        lE = !OE && !pE;
      (0, uE.useEffect)((() => {
        mE.setShowing(lE)
      }), [mE, lE]);
      const AE = Boolean(XE.path);
      return (0, uE.useEffect)((() => {
        if (AE) return (0, qE.f)()
      }), [AE]), lE ? (0, eE.jsxs)(eE.Fragment, {
        children: [XE.path && (0, eE.jsx)(DE.g, {
          placement: "topRight",
          children: (0, eE.jsx)(PE, {
            path: XE.path
          })
        }), XE.reward && (0, eE.jsxs)(IE.e, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${ME.f}ms`
          },
          children: [(0, eE.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, eE.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, eE.jsx)(CE.e, {
              itemName: XE.reward.icon,
              amount: 1
            })
          }), (0, eE.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, eE.jsx)("strong", {
              children: XE.reward.title
            }), (0, eE.jsx)("span", {
              children: XE.reward.text
            })]
          })]
        }, XE.reward.id)]
      }) : null
    }

    function PE(EE) {
      let {
        path: mE
      } = EE;
      const XE = mE.steps[mE.step],
        uE = (0, lE.h)(XE);
      return (0, eE.jsxs)(IE.e, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, eE.jsx)("span", {
          className: "Smp2PathTitle",
          children: mE.title
        }), (0, eE.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: mE.steps.map(((EE, XE) => (0, eE.jsx)("span", {
            className: pE()("Smp2PathSegment", {
              Filled: XE < mE.step,
              Current: XE === mE.step
            })
          }, EE.key)))
        }), (0, eE.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, eE.jsx)(IE.e, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, eE.jsx)(CE.e, {
              itemName: XE.icon,
              amount: 1
            })
          }), (0, eE.jsx)("span", {
            className: "Smp2PathStepText",
            children: XE.text
          }), uE > 1 && (0, eE.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [mE.progress, "/", uE]
          })]
        }, `${mE.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);