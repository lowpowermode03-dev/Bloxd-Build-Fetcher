export const id = 233;
export const ids = [233];
export const modules = {
  43102: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tC,
      e: () => fC,
      g: () => MC,
      i: () => SC,
      m: () => nC,
      o: () => UC,
      q: () => JC
    });
    var IC = zC(40037),
      wC = zC(5129),
      cC = zC(5138),
      gC = zC(13789),
      yC = zC(1981),
      kC = zC(3981),
      GC = zC(81),
      vC = zC(98),
      pC = zC(1449);

    function nC() {
      var CC;
      return (0, yC.g)(wC.f, (0, wC.C)()), (0, pC.jsx)(pC.Fragment, {
        children: null === (CC = (0, wC.C)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function MC(CC) {
      var FC;
      let {
        show: zC
      } = CC;
      (0, yC.g)(wC.f, (0, wC.C)());
      const kC = null === (FC = (0, wC.C)()) || void 0 === FC ? void 0 : FC.menu;
      return (0, GC.useEffect)((() => {
        var CC;
        zC || (null === kC || void 0 === kC || null === (CC = kC.onClose) || void 0 === CC || CC.call(kC), (0, cC.m)())
      }), [zC, kC]), (0, GC.useEffect)((() => zC ? (0, gC.g)(cC.q, cC.d) : void 0), [zC]), (0, pC.jsx)(IC.e, {
        showing: zC,
        globallyUniqueKey: "clientGameMenu",
        children: null === kC || void 0 === kC ? void 0 : kC.content
      })
    }
    const NC = new Map;

    function iC(CC) {
      let FC = NC.get(CC);
      return FC || (FC = new kC.e, NC.set(CC, FC)), FC
    }

    function tC(CC) {
      let {
        placement: FC = "bottom"
      } = CC;
      const zC = (0, GC.useRef)(null);
      return (0, GC.useLayoutEffect)((() => iC(FC).claim(zC.current)), [FC]), (0, pC.jsx)("div", {
        ref: zC,
        id: `clientGameHud-${FC}`,
        style: {
          display: "contents"
        }
      })
    }

    function JC(CC) {
      return (0, kC.f)(iC(CC))
    }

    function fC(CC) {
      let {
        children: FC,
        placement: zC = "bottom"
      } = CC;
      const IC = JC(zC);
      return IC ? (0, vC.createPortal)(FC, IC) : null
    }
    const UC = new kC.e;

    function SC() {
      const CC = (0, kC.f)(UC);
      return (0, pC.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === CC ? void 0 : {
          "--top-hud-floor": `${CC}px`
        },
        children: (0, pC.jsx)(tC, {
          placement: "topCentre"
        })
      })
    }
  },
  40037: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC = zC(7843),
      wC = zC(7833);

    function cC(CC) {
      let {
        children: FC,
        showing: zC,
        globallyUniqueKey: cC,
        alwaysMountChildren: gC = !1,
        doGameplayStartStopOnShow: yC = !0,
        keepsMovement: kC = !1
      } = CC;
      return (0, wC.b)(!0, zC, cC, kC), (0, IC.d)(yC, zC), zC || gC ? FC : null
    }
  },
  13789: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => wC
    });
    let IC = null;
    const wC = function(CC) {
        const FC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return IC = FC, () => {
          IC === FC && (IC = null)
        }
      },
      cC = () => {
        var CC;
        return null !== (CC = IC) && void 0 !== CC && CC.canCycle() ? IC.cycle : null
      }
  },
  68664: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      Smp2OnboardingUi: () => JC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(66201),
      yC = zC(37),
      kC = zC(43102),
      GC = zC(4927),
      vC = zC(2925),
      pC = zC(1644),
      nC = zC(6279),
      MC = zC(1426),
      NC = zC(66196),
      iC = zC(1449);

    function tC(CC) {
      const [FC, zC] = (0, IC.useState)((() => CC.get()));
      return (0, IC.useEffect)((() => {
        const FC = yC.k.subscribe(NC.e, (CC => {
          zC(CC)
        }));
        return zC(CC.get()), () => {
          yC.k.unsubscribe(FC)
        }
      }), [CC]), FC
    }

    function JC(CC) {
      let {
        store: FC
      } = CC;
      const zC = tC(FC),
        wC = (0, nC.d)(),
        cC = (0, MC.l)().length > 0,
        gC = !wC && !cC;
      (0, IC.useEffect)((() => {
        FC.setShowing(gC)
      }), [FC, gC]);
      const yC = Boolean(zC.path);
      return (0, IC.useEffect)((() => {
        if (yC) return (0, GC.d)()
      }), [yC]), gC ? (0, iC.jsxs)(iC.Fragment, {
        children: [zC.path && (0, iC.jsx)(kC.e, {
          placement: "topRight",
          children: (0, iC.jsx)(fC, {
            path: zC.path
          })
        }), zC.reward && (0, iC.jsxs)(pC.d, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${NC.g}ms`
          },
          children: [(0, iC.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, iC.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, iC.jsx)(vC.b, {
              itemName: zC.reward.icon,
              amount: 1
            })
          }), (0, iC.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, iC.jsx)("strong", {
              children: zC.reward.title
            }), (0, iC.jsx)("span", {
              children: zC.reward.text
            })]
          })]
        }, zC.reward.id)]
      }) : null
    }

    function fC(CC) {
      let {
        path: FC
      } = CC;
      const zC = FC.steps[FC.step],
        IC = (0, gC.n)(zC);
      return (0, iC.jsxs)(pC.d, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, iC.jsx)("span", {
          className: "Smp2PathTitle",
          children: FC.title
        }), (0, iC.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: FC.steps.map(((CC, zC) => (0, iC.jsx)("span", {
            className: cC()("Smp2PathSegment", {
              Filled: zC < FC.step,
              Current: zC === FC.step
            })
          }, CC.key)))
        }), (0, iC.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, iC.jsx)(pC.d, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, iC.jsx)(vC.b, {
              itemName: zC.icon,
              amount: 1
            })
          }), (0, iC.jsx)("span", {
            className: "Smp2PathStepText",
            children: zC.text
          }), IC > 1 && (0, iC.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [FC.progress, "/", IC]
          })]
        }, `${FC.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);