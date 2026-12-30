export const id = 231;
export const ids = [231];
export const modules = {
  43162: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      c: () => Nm,
      d: () => am,
      f: () => pm,
      j: () => bm,
      m: () => sm,
      p: () => Im
    });
    var dm = Um(40010),
      xm = Um(5e3),
      Am = Um(5002),
      Dm = Um(13587),
      Bm = Um(1934),
      Pm = Um(7287),
      Lm = Um(50),
      Fm = Um(65),
      hm = Um(1361);

    function bm() {
      var mm;
      return (0, Bm.h)(xm.c, (0, xm.D)()), (0, hm.jsx)(hm.Fragment, {
        children: null === (mm = (0, xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function am(mm) {
      var Hm;
      let {
        show: Um
      } = mm;
      (0, Bm.h)(xm.c, (0, xm.D)());
      const Pm = null === (Hm = (0, xm.D)()) || void 0 === Hm ? void 0 : Hm.menu;
      return (0, Lm.useEffect)((() => {
        var mm;
        Um || (null === Pm || void 0 === Pm || null === (mm = Pm.onClose) || void 0 === mm || mm.call(Pm), (0, Am.s)())
      }), [Um, Pm]), (0, Lm.useEffect)((() => Um ? (0, Dm.f)(Am.A, Am.g) : void 0), [Um]), (0, hm.jsx)(dm.b, {
        showing: Um,
        globallyUniqueKey: "clientGameMenu",
        children: null === Pm || void 0 === Pm ? void 0 : Pm.content
      })
    }
    const km = new Map;

    function Rm(mm) {
      let Hm = km.get(mm);
      return Hm || (Hm = new Pm.c, km.set(mm, Hm)), Hm
    }

    function lm(mm) {
      let {
        placement: Hm = "bottom"
      } = mm;
      const Um = (0, Lm.useRef)(null);
      return (0, Lm.useLayoutEffect)((() => Rm(Hm).claim(Um.current)), [Hm]), (0, hm.jsx)("div", {
        ref: Um,
        id: `clientGameHud-${Hm}`,
        style: {
          display: "contents"
        }
      })
    }

    function Im(mm) {
      return (0, Pm.d)(Rm(mm))
    }

    function Nm(mm) {
      let {
        children: Hm,
        placement: Um = "bottom"
      } = mm;
      const dm = Im(Um);
      return dm ? (0, Fm.createPortal)(Hm, dm) : null
    }
    const sm = new Pm.c;

    function pm() {
      const mm = (0, Pm.d)(sm);
      return (0, hm.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, hm.jsx)(lm, {
          placement: "topCentre"
        })
      })
    }
  },
  40010: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(7644),
      xm = Um(7636);

    function Am(mm) {
      let {
        children: Hm,
        showing: Um,
        globallyUniqueKey: Am,
        alwaysMountChildren: Dm = !1,
        doGameplayStartStopOnShow: Bm = !0,
        keepsMovement: Pm = !1
      } = mm;
      return (0, xm.c)(!0, Um, Am, Pm), (0, dm.e)(Bm, Um), Um || Dm ? Hm : null
    }
  },
  13587: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => xm
    });
    let dm = null;
    const xm = function(mm) {
        const Hm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dm = Hm, () => {
          dm === Hm && (dm = null)
        }
      },
      Am = () => {
        var mm;
        return null !== (mm = dm) && void 0 !== mm && mm.canCycle() ? dm.cycle : null
      }
  },
  68746: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      Smp2OnboardingUi: () => lm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(66291),
      Bm = Um(17),
      Pm = Um(43162),
      Lm = Um(4799),
      Fm = Um(2888),
      hm = Um(1544),
      bm = Um(6075),
      am = Um(1321),
      km = Um(66284),
      Rm = Um(1361);

    function lm(mm) {
      let {
        store: Hm
      } = mm;
      const Um = function(mm) {
          const [Hm, Um] = (0, dm.useState)((() => mm.get()));
          return (0, dm.useEffect)((() => {
            const Hm = Bm.l.subscribe(km.e, (mm => {
              Um(mm)
            }));
            return Um(mm.get()), () => {
              Bm.l.unsubscribe(Hm)
            }
          }), [mm]), Hm
        }(Hm),
        xm = (0, bm.e)(),
        Am = (0, am.n)().length > 0,
        Dm = !xm && !Am;
      (0, dm.useEffect)((() => {
        Hm.setShowing(Dm)
      }), [Hm, Dm]);
      const lm = Boolean(Um.path);
      return (0, dm.useEffect)((() => {
        if (lm) return (0, Lm.e)()
      }), [lm]), Dm ? (0, Rm.jsxs)(Rm.Fragment, {
        children: [Um.path && (0, Rm.jsx)(Pm.c, {
          placement: "topRight",
          children: (0, Rm.jsx)(Im, {
            path: Um.path
          })
        }), Um.reward && (0, Rm.jsxs)(hm.d, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${km.h}ms`
          },
          children: [(0, Rm.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Rm.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Rm.jsx)(Fm.c, {
              itemName: Um.reward.icon,
              amount: 1
            })
          }), (0, Rm.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Rm.jsx)("strong", {
              children: Um.reward.title
            }), (0, Rm.jsx)("span", {
              children: Um.reward.text
            })]
          })]
        }, Um.reward.id)]
      }) : null
    }

    function Im(mm) {
      let {
        path: Hm
      } = mm;
      const Um = Hm.steps[Hm.step],
        dm = (0, Dm.j)(Um);
      return (0, Rm.jsxs)(hm.d, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, Rm.jsx)("span", {
          className: "Smp2PathTitle",
          children: Hm.title
        }), (0, Rm.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Hm.steps.map(((mm, Um) => (0, Rm.jsx)("span", {
            className: Am()("Smp2PathSegment", {
              Filled: Um < Hm.step,
              Current: Um === Hm.step
            })
          }, mm.key)))
        }), (0, Rm.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Rm.jsx)(hm.d, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, Rm.jsx)(Fm.c, {
              itemName: Um.icon,
              amount: 1
            })
          }), (0, Rm.jsx)("span", {
            className: "Smp2PathStepText",
            children: Um.text
          }), dm > 1 && (0, Rm.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Hm.progress, "/", dm]
          })]
        }, `${Hm.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);