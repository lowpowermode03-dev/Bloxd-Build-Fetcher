export const id = 232;
export const ids = [232];
export const modules = {
  42764: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Dm,
      c: () => Pm,
      f: () => Fm,
      h: () => Jm,
      i: () => em,
      l: () => tm,
      o: () => um
    });
    var am = Qm(39728),
      Xm = Qm(5094),
      Om = Qm(5102),
      nm = Qm(13482),
      gm = Qm(1920),
      Ym = Qm(7331),
      cm = Qm(54),
      Km = Qm(63),
      ym = Qm(1375);

    function em() {
      var mm;
      return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
        children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function Fm(mm) {
      var xm;
      let {
        show: Qm
      } = mm;
      (0, gm.h)(Xm.f, (0, Xm.D)());
      const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
      return (0, cm.useEffect)((() => {
        var mm;
        Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
      }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
        showing: Qm,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ym || void 0 === Ym ? void 0 : Ym.content
      })
    }
    const bm = new Map;

    function Vm(mm) {
      let xm = bm.get(mm);
      return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
    }

    function Dm(mm) {
      let {
        placement: xm = "bottom"
      } = mm;
      const Qm = (0, cm.useRef)(null);
      return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
        ref: Qm,
        id: `clientGameHud-${xm}`,
        style: {
          display: "contents"
        }
      })
    }

    function um(mm) {
      return (0, Ym.d)(Vm(mm))
    }

    function Pm(mm) {
      let {
        children: xm,
        placement: Qm = "bottom"
      } = mm;
      const am = um(Qm);
      return am ? (0, Km.createPortal)(xm, am) : null
    }
    const tm = new Ym.b;

    function Jm() {
      const mm = (0, Ym.d)(tm);
      return (0, ym.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, ym.jsx)(Dm, {
          placement: "topCentre"
        })
      })
    }
  },
  39728: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om
    });
    var am = Qm(7666),
      Xm = Qm(7656);

    function Om(mm) {
      let {
        children: xm,
        showing: Qm,
        globallyUniqueKey: Om,
        alwaysMountChildren: nm = !1,
        doGameplayStartStopOnShow: gm = !0,
        keepsMovement: Ym = !1
      } = mm;
      return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
    }
  },
  13482: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => Xm
    });
    let am = null;
    const Xm = function(mm) {
        const xm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return am = xm, () => {
          am === xm && (am = null)
        }
      },
      Om = () => {
        var mm;
        return null !== (mm = am) && void 0 !== mm && mm.canCycle() ? am.cycle : null
      }
  },
  68525: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      Smp2OnboardingUi: () => Dm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(66022),
      gm = Qm(23),
      Ym = Qm(42764),
      cm = Qm(4877),
      Km = Qm(2873),
      ym = Qm(1523),
      em = Qm(6199),
      Fm = Qm(1351),
      bm = Qm(66015),
      Vm = Qm(1375);

    function Dm(mm) {
      let {
        store: xm
      } = mm;
      const Qm = function(mm) {
          const [xm, Qm] = (0, am.useState)((() => mm.get()));
          return (0, am.useEffect)((() => {
            const xm = gm.k.subscribe(bm.c, (mm => {
              Qm(mm)
            }));
            return Qm(mm.get()), () => {
              gm.k.unsubscribe(xm)
            }
          }), [mm]), xm
        }(xm),
        Xm = (0, em.b)(),
        Om = (0, Fm.m)().length > 0,
        nm = !Xm && !Om;
      (0, am.useEffect)((() => {
        xm.setShowing(nm)
      }), [xm, nm]);
      const Dm = Boolean(Qm.path);
      return (0, am.useEffect)((() => {
        if (Dm) return (0, cm.e)()
      }), [Dm]), nm ? (0, Vm.jsxs)(Vm.Fragment, {
        children: [Qm.path && (0, Vm.jsx)(Ym.c, {
          placement: "topRight",
          children: (0, Vm.jsx)(um, {
            path: Qm.path
          })
        }), Qm.reward && (0, Vm.jsxs)(ym.e, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${bm.f}ms`
          },
          children: [(0, Vm.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Vm.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Vm.jsx)(Km.d, {
              itemName: Qm.reward.icon,
              amount: 1
            })
          }), (0, Vm.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Vm.jsx)("strong", {
              children: Qm.reward.title
            }), (0, Vm.jsx)("span", {
              children: Qm.reward.text
            })]
          })]
        }, Qm.reward.id)]
      }) : null
    }

    function um(mm) {
      let {
        path: xm
      } = mm;
      const Qm = xm.steps[xm.step],
        am = (0, nm.l)(Qm);
      return (0, Vm.jsxs)(ym.e, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, Vm.jsx)("span", {
          className: "Smp2PathTitle",
          children: xm.title
        }), (0, Vm.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: xm.steps.map(((mm, Qm) => (0, Vm.jsx)("span", {
            className: Om()("Smp2PathSegment", {
              Filled: Qm < xm.step,
              Current: Qm === xm.step
            })
          }, mm.key)))
        }), (0, Vm.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Vm.jsx)(ym.e, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, Vm.jsx)(Km.d, {
              itemName: Qm.icon,
              amount: 1
            })
          }), (0, Vm.jsx)("span", {
            className: "Smp2PathStepText",
            children: Qm.text
          }), am > 1 && (0, Vm.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [xm.progress, "/", am]
          })]
        }, `${xm.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);