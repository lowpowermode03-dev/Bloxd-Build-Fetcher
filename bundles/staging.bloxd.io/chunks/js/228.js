export const id = 228;
export const ids = [228];
export const modules = {
  42352: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      g: () => Yi,
      i: () => Di,
      l: () => si,
      p: () => Pi,
      t: () => di,
      w: () => zi
    });
    var ei = Ui(39285),
      Ri = Ui(4573),
      Wi = Ui(4575),
      mi = Ui(13175),
      li = Ui(1928),
      Gi = Ui(6951),
      Ii = Ui(80),
      vi = Ui(96),
      Si = Ui(1366);

    function Pi() {
      var ii;
      return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
        children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
      })
    }

    function Di(ii) {
      var ui;
      let {
        show: Ui
      } = ii;
      (0, li.i)(Ri.e, (0, Ri.u)());
      const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
      return (0, Ii.useEffect)((() => {
        var ii;
        Ui || (null === Gi || void 0 === Gi || null === (ii = Gi.onClose) || void 0 === ii || ii.call(Gi), (0, Wi.p)())
      }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
        showing: Ui,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gi || void 0 === Gi ? void 0 : Gi.content
      })
    }
    const Zi = new Map;

    function Xi(ii) {
      let ui = Zi.get(ii);
      return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
    }

    function Qi(ii) {
      let {
        placement: ui = "bottom"
      } = ii;
      const Ui = (0, Ii.useRef)(null);
      return (0, Ii.useLayoutEffect)((() => Xi(ui).claim(Ui.current)), [ui]), (0, Si.jsx)("div", {
        ref: Ui,
        id: `clientGameHud-${ui}`,
        style: {
          display: "contents"
        }
      })
    }

    function zi(ii) {
      return (0, Gi.g)(Xi(ii))
    }

    function Yi(ii) {
      let {
        children: ui,
        placement: Ui = "bottom"
      } = ii;
      const ei = zi(Ui);
      return ei ? (0, vi.createPortal)(ui, ei) : null
    }
    const di = new Gi.c;

    function si() {
      const ii = (0, Gi.g)(di);
      return (0, Si.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ii ? void 0 : {
          "--top-hud-floor": `${ii}px`
        },
        children: (0, Si.jsx)(Qi, {
          placement: "topCentre"
        })
      })
    }
  },
  39285: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = Ui(7296),
      Ri = Ui(7288);

    function Wi(ii) {
      let {
        children: ui,
        showing: Ui,
        globallyUniqueKey: Wi,
        alwaysMountChildren: mi = !1,
        doGameplayStartStopOnShow: li = !0,
        keepsMovement: Gi = !1
      } = ii;
      return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
    }
  },
  13175: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      g: () => Ri
    });
    let ei = null;
    const Ri = function(ii) {
        const ui = {
          cycle: ii,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ei = ui, () => {
          ei === ui && (ei = null)
        }
      },
      Wi = () => {
        var ii;
        return null !== (ii = ei) && void 0 !== ii && ii.canCycle() ? ei.cycle : null
      }
  },
  68054: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      Smp2OnboardingUi: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(65537),
      li = Ui(31),
      Gi = Ui(42352),
      Ii = Ui(4036),
      vi = Ui(2778),
      Si = Ui(1557),
      Pi = Ui(5671),
      Di = Ui(1329),
      Zi = Ui(65531),
      Xi = Ui(1366);

    function Qi(ii) {
      let {
        store: ui
      } = ii;
      const Ui = function(ii) {
          const [ui, Ui] = (0, ei.useState)((() => ii.get()));
          return (0, ei.useEffect)((() => {
            const ui = li.h.subscribe(Zi.d, (ii => {
              Ui(ii)
            }));
            return Ui(ii.get()), () => {
              li.h.unsubscribe(ui)
            }
          }), [ii]), ui
        }(ui),
        Ri = (0, Pi.c)(),
        Wi = (0, Di.l)().length > 0,
        mi = !Ri && !Wi;
      (0, ei.useEffect)((() => {
        ui.setShowing(mi)
      }), [ui, mi]);
      const Qi = Boolean(Ui.path);
      return (0, ei.useEffect)((() => {
        if (Qi) return (0, Ii.e)()
      }), [Qi]), mi ? (0, Xi.jsxs)(Xi.Fragment, {
        children: [Ui.path && (0, Xi.jsx)(Gi.g, {
          placement: "topRight",
          children: (0, Xi.jsx)(zi, {
            path: Ui.path
          })
        }), Ui.reward && (0, Xi.jsxs)(Si.e, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Zi.e}ms`
          },
          children: [(0, Xi.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Xi.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Xi.jsx)(vi.c, {
              itemName: Ui.reward.icon,
              amount: 1
            })
          }), (0, Xi.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Xi.jsx)("strong", {
              children: Ui.reward.title
            }), (0, Xi.jsx)("span", {
              children: Ui.reward.text
            })]
          })]
        }, Ui.reward.id)]
      }) : null
    }

    function zi(ii) {
      let {
        path: ui
      } = ii;
      const Ui = ui.steps[ui.step],
        ei = (0, mi.j)(Ui);
      return (0, Xi.jsxs)(Si.e, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, Xi.jsx)("span", {
          className: "Smp2PathTitle",
          children: ui.title
        }), (0, Xi.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: ui.steps.map(((ii, Ui) => (0, Xi.jsx)("span", {
            className: Wi()("Smp2PathSegment", {
              Filled: Ui < ui.step,
              Current: Ui === ui.step
            })
          }, ii.key)))
        }), (0, Xi.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Xi.jsx)(Si.e, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, Xi.jsx)(vi.c, {
              itemName: Ui.icon,
              amount: 1
            })
          }), (0, Xi.jsx)("span", {
            className: "Smp2PathStepText",
            children: Ui.text
          }), ei > 1 && (0, Xi.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [ui.progress, "/", ei]
          })]
        }, `${ui.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);