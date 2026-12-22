export const id = 225;
export const ids = [225];
export const modules = {
  42380: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      h: () => hI,
      k: () => HI,
      n: () => zI,
      o: () => TI,
      r: () => pI,
      v: () => BI
    });
    var AI = eI(39175),
      XI = eI(4155),
      aI = eI(4162),
      KI = eI(12583),
      SI = eI(1840),
      fI = eI(6488),
      GI = eI(73),
      uI = eI(97),
      yI = eI(1336);

    function TI() {
      var II;
      return (0, SI.m)(XI.g, (0, XI.w)()), (0, yI.jsx)(yI.Fragment, {
        children: null === (II = (0, XI.w)()) || void 0 === II ? void 0 : II.content
      })
    }

    function HI(II) {
      var LI;
      let {
        show: eI
      } = II;
      (0, SI.m)(XI.g, (0, XI.w)());
      const fI = null === (LI = (0, XI.w)()) || void 0 === LI ? void 0 : LI.menu;
      return (0, GI.useEffect)((() => {
        var II;
        eI || (null === fI || void 0 === fI || null === (II = fI.onClose) || void 0 === II || II.call(fI), (0, aI.p)())
      }), [eI, fI]), (0, GI.useEffect)((() => eI ? (0, KI.f)(aI.v, aI.e) : void 0), [eI]), (0, yI.jsx)(AI.e, {
        showing: eI,
        globallyUniqueKey: "clientGameMenu",
        children: null === fI || void 0 === fI ? void 0 : fI.content
      })
    }
    const vI = new Map;

    function cI(II) {
      let LI = vI.get(II);
      return LI || (LI = new fI.b, vI.set(II, LI)), LI
    }

    function JI(II) {
      let {
        placement: LI = "bottom"
      } = II;
      const eI = (0, GI.useRef)(null);
      return (0, GI.useLayoutEffect)((() => cI(LI).claim(eI.current)), [LI]), (0, yI.jsx)("div", {
        ref: eI,
        id: `clientGameHud-${LI}`,
        style: {
          display: "contents"
        }
      })
    }

    function BI(II) {
      return (0, fI.e)(cI(II))
    }

    function hI(II) {
      let {
        children: LI,
        placement: eI = "bottom"
      } = II;
      const AI = BI(eI);
      return AI ? (0, uI.createPortal)(LI, AI) : null
    }
    const pI = new fI.b;

    function zI() {
      const II = (0, fI.e)(pI);
      return (0, yI.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === II ? void 0 : {
          "--top-hud-floor": `${II}px`
        },
        children: (0, yI.jsx)(JI, {
          placement: "topCentre"
        })
      })
    }
  },
  39175: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(6834),
      XI = eI(6826);

    function aI(II) {
      let {
        children: LI,
        showing: eI,
        globallyUniqueKey: aI,
        alwaysMountChildren: KI = !1,
        doGameplayStartStopOnShow: SI = !0,
        keepsMovement: fI = !1
      } = II;
      return (0, XI.d)(!0, eI, aI, fI), (0, AI.c)(SI, eI), eI || KI ? LI : null
    }
  },
  12583: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      f: () => XI
    });
    let AI = null;
    const XI = function(II) {
        const LI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AI = LI, () => {
          AI === LI && (AI = null)
        }
      },
      aI = () => {
        var II;
        return null !== (II = AI) && void 0 !== II && II.canCycle() ? AI.cycle : null
      }
  },
  68102: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      Smp2OnboardingUi: () => JI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(65637),
      SI = eI(29),
      fI = eI(42380),
      GI = eI(3889),
      uI = eI(2706),
      yI = eI(1533),
      TI = eI(5250),
      HI = eI(1315),
      vI = eI(65634),
      cI = eI(1336);

    function JI(II) {
      let {
        store: LI
      } = II;
      const eI = function(II) {
          const [LI, eI] = (0, AI.useState)((() => II.get()));
          return (0, AI.useEffect)((() => {
            const LI = SI.i.subscribe(vI.b, (II => {
              eI(II)
            }));
            return eI(II.get()), () => {
              SI.i.unsubscribe(LI)
            }
          }), [II]), LI
        }(LI),
        XI = (0, TI.c)(),
        aI = (0, HI.l)().length > 0,
        KI = !XI && !aI;
      (0, AI.useEffect)((() => {
        LI.setShowing(KI)
      }), [LI, KI]);
      const JI = Boolean(eI.path);
      return (0, AI.useEffect)((() => {
        if (JI) return (0, GI.e)()
      }), [JI]), KI ? (0, cI.jsxs)(cI.Fragment, {
        children: [eI.path && (0, cI.jsx)(fI.h, {
          placement: "topRight",
          children: (0, cI.jsx)(BI, {
            path: eI.path
          })
        }), eI.reward && (0, cI.jsxs)(yI.b, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${vI.f}ms`
          },
          children: [(0, cI.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, cI.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, cI.jsx)(uI.b, {
              itemName: eI.reward.icon,
              amount: 1
            })
          }), (0, cI.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, cI.jsx)("strong", {
              children: eI.reward.title
            }), (0, cI.jsx)("span", {
              children: eI.reward.text
            })]
          })]
        }, eI.reward.id)]
      }) : null
    }

    function BI(II) {
      let {
        path: LI
      } = II;
      const eI = LI.steps[LI.step],
        AI = (0, KI.m)(eI);
      return (0, cI.jsxs)(yI.b, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, cI.jsx)("span", {
          className: "Smp2PathTitle",
          children: LI.title
        }), (0, cI.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: LI.steps.map(((II, eI) => (0, cI.jsx)("span", {
            className: aI()("Smp2PathSegment", {
              Filled: eI < LI.step,
              Current: eI === LI.step
            })
          }, II.key)))
        }), (0, cI.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, cI.jsx)(yI.b, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, cI.jsx)(uI.b, {
              itemName: eI.icon,
              amount: 1
            })
          }), (0, cI.jsx)("span", {
            className: "Smp2PathStepText",
            children: eI.text
          }), AI > 1 && (0, cI.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [LI.progress, "/", AI]
          })]
        }, `${LI.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);