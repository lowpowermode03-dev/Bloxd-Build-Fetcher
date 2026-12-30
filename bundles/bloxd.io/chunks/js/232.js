export const id = 232;
export const ids = [232];
export const modules = {
  43128: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      e: () => eD,
      f: () => SD,
      i: () => WD,
      k: () => yD,
      o: () => bD,
      q: () => VD
    });
    var cD = aD(40062),
      mD = aD(4997),
      kD = aD(5e3),
      TD = aD(13602),
      vD = aD(2e3),
      nD = aD(7410),
      sD = aD(70),
      ID = aD(85),
      uD = aD(1435);

    function yD() {
      var DD;
      return (0, vD.i)(mD.g, (0, mD.D)()), (0, uD.jsx)(uD.Fragment, {
        children: null === (DD = (0, mD.D)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function SD(DD) {
      var ED;
      let {
        show: aD
      } = DD;
      (0, vD.i)(mD.g, (0, mD.D)());
      const nD = null === (ED = (0, mD.D)()) || void 0 === ED ? void 0 : ED.menu;
      return (0, sD.useEffect)((() => {
        var DD;
        aD || (null === nD || void 0 === nD || null === (DD = nD.onClose) || void 0 === DD || DD.call(nD), (0, kD.q)())
      }), [aD, nD]), (0, sD.useEffect)((() => aD ? (0, TD.f)(kD.w, kD.e) : void 0), [aD]), (0, uD.jsx)(cD.e, {
        showing: aD,
        globallyUniqueKey: "clientGameMenu",
        children: null === nD || void 0 === nD ? void 0 : nD.content
      })
    }
    const CD = new Map;

    function FD(DD) {
      let ED = CD.get(DD);
      return ED || (ED = new nD.d, CD.set(DD, ED)), ED
    }

    function jD(DD) {
      let {
        placement: ED = "bottom"
      } = DD;
      const aD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => FD(ED).claim(aD.current)), [ED]), (0, uD.jsx)("div", {
        ref: aD,
        id: `clientGameHud-${ED}`,
        style: {
          display: "contents"
        }
      })
    }

    function VD(DD) {
      return (0, nD.h)(FD(DD))
    }

    function eD(DD) {
      let {
        children: ED,
        placement: aD = "bottom"
      } = DD;
      const cD = VD(aD);
      return cD ? (0, ID.createPortal)(ED, cD) : null
    }
    const bD = new nD.d;

    function WD() {
      const DD = (0, nD.h)(bD);
      return (0, uD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, uD.jsx)(jD, {
          placement: "topCentre"
        })
      })
    }
  },
  40062: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(7705),
      mD = aD(7689);

    function kD(DD) {
      let {
        children: ED,
        showing: aD,
        globallyUniqueKey: kD,
        alwaysMountChildren: TD = !1,
        doGameplayStartStopOnShow: vD = !0,
        keepsMovement: nD = !1
      } = DD;
      return (0, mD.c)(!0, aD, kD, nD), (0, cD.d)(vD, aD), aD || TD ? ED : null
    }
  },
  13602: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => mD
    });
    let cD = null;
    const mD = function(DD) {
        const ED = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return cD = ED, () => {
          cD === ED && (cD = null)
        }
      },
      kD = () => {
        var DD;
        return null !== (DD = cD) && void 0 !== DD && DD.canCycle() ? cD.cycle : null
      }
  },
  68930: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      Smp2OnboardingUi: () => jD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(66456),
      vD = aD(28),
      nD = aD(43128),
      sD = aD(4786),
      ID = aD(2915),
      uD = aD(1583),
      yD = aD(6175),
      SD = aD(1407),
      CD = aD(66452),
      FD = aD(1435);

    function jD(DD) {
      let {
        store: ED
      } = DD;
      const aD = function(DD) {
          const [ED, aD] = (0, cD.useState)((() => DD.get()));
          return (0, cD.useEffect)((() => {
            const ED = vD.l.subscribe(CD.d, (DD => {
              aD(DD)
            }));
            return aD(DD.get()), () => {
              vD.l.unsubscribe(ED)
            }
          }), [DD]), ED
        }(ED),
        mD = (0, yD.b)(),
        kD = (0, SD.p)().length > 0,
        TD = !mD && !kD;
      (0, cD.useEffect)((() => {
        ED.setShowing(TD)
      }), [ED, TD]);
      const jD = Boolean(aD.path);
      return (0, cD.useEffect)((() => {
        if (jD) return (0, sD.h)()
      }), [jD]), TD ? (0, FD.jsxs)(FD.Fragment, {
        children: [aD.path && (0, FD.jsx)(nD.e, {
          placement: "topRight",
          children: (0, FD.jsx)(VD, {
            path: aD.path
          })
        }), aD.reward && (0, FD.jsxs)(uD.c, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${CD.e}ms`
          },
          children: [(0, FD.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, FD.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, FD.jsx)(ID.e, {
              itemName: aD.reward.icon,
              amount: 1
            })
          }), (0, FD.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, FD.jsx)("strong", {
              children: aD.reward.title
            }), (0, FD.jsx)("span", {
              children: aD.reward.text
            })]
          })]
        }, aD.reward.id)]
      }) : null
    }

    function VD(DD) {
      let {
        path: ED
      } = DD;
      const aD = ED.steps[ED.step],
        cD = (0, TD.i)(aD);
      return (0, FD.jsxs)(uD.c, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, FD.jsx)("span", {
          className: "Smp2PathTitle",
          children: ED.title
        }), (0, FD.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: ED.steps.map(((DD, aD) => (0, FD.jsx)("span", {
            className: kD()("Smp2PathSegment", {
              Filled: aD < ED.step,
              Current: aD === ED.step
            })
          }, DD.key)))
        }), (0, FD.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, FD.jsx)(uD.c, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, FD.jsx)(ID.e, {
              itemName: aD.icon,
              amount: 1
            })
          }), (0, FD.jsx)("span", {
            className: "Smp2PathStepText",
            children: aD.text
          }), cD > 1 && (0, FD.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [ED.progress, "/", cD]
          })]
        }, `${ED.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);