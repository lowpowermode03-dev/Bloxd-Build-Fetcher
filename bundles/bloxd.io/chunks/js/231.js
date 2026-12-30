export const id = 231;
export const ids = [231];
export const modules = {
  42888: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      h: () => nw,
      j: () => mw,
      m: () => Iw,
      q: () => bw,
      t: () => Vw,
      v: () => Mw
    });
    var sw = xw(39867),
      Kw = xw(5027),
      ow = xw(5035),
      vw = xw(13466),
      Ow = xw(2038),
      Ww = xw(7286),
      Sw = xw(66),
      Cw = xw(77),
      Hw = xw(1446);

    function bw() {
      var ww;
      return (0, Ow.j)(Kw.e, (0, Kw.z)()), (0, Hw.jsx)(Hw.Fragment, {
        children: null === (ww = (0, Kw.z)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function mw(ww) {
      var dw;
      let {
        show: xw
      } = ww;
      (0, Ow.j)(Kw.e, (0, Kw.z)());
      const Ww = null === (dw = (0, Kw.z)()) || void 0 === dw ? void 0 : dw.menu;
      return (0, Sw.useEffect)((() => {
        var ww;
        xw || (null === Ww || void 0 === Ww || null === (ww = Ww.onClose) || void 0 === ww || ww.call(Ww), (0, ow.o)())
      }), [xw, Ww]), (0, Sw.useEffect)((() => xw ? (0, vw.f)(ow.t, ow.e) : void 0), [xw]), (0, Hw.jsx)(sw.c, {
        showing: xw,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ww || void 0 === Ww ? void 0 : Ww.content
      })
    }
    const Dw = new Map;

    function Yw(ww) {
      let dw = Dw.get(ww);
      return dw || (dw = new Ww.e, Dw.set(ww, dw)), dw
    }

    function tw(ww) {
      let {
        placement: dw = "bottom"
      } = ww;
      const xw = (0, Sw.useRef)(null);
      return (0, Sw.useLayoutEffect)((() => Yw(dw).claim(xw.current)), [dw]), (0, Hw.jsx)("div", {
        ref: xw,
        id: `clientGameHud-${dw}`,
        style: {
          display: "contents"
        }
      })
    }

    function Mw(ww) {
      return (0, Ww.f)(Yw(ww))
    }

    function nw(ww) {
      let {
        children: dw,
        placement: xw = "bottom"
      } = ww;
      const sw = Mw(xw);
      return sw ? (0, Cw.createPortal)(dw, sw) : null
    }
    const Vw = new Ww.e;

    function Iw() {
      const ww = (0, Ww.f)(Vw);
      return (0, Hw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, Hw.jsx)(tw, {
          placement: "topCentre"
        })
      })
    }
  },
  39867: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(7630),
      Kw = xw(7617);

    function ow(ww) {
      let {
        children: dw,
        showing: xw,
        globallyUniqueKey: ow,
        alwaysMountChildren: vw = !1,
        doGameplayStartStopOnShow: Ow = !0,
        keepsMovement: Ww = !1
      } = ww;
      return (0, Kw.c)(!0, xw, ow, Ww), (0, sw.b)(Ow, xw), xw || vw ? dw : null
    }
  },
  13466: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      f: () => Kw
    });
    let sw = null;
    const Kw = function(ww) {
        const dw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return sw = dw, () => {
          sw === dw && (sw = null)
        }
      },
      ow = () => {
        var ww;
        return null !== (ww = sw) && void 0 !== ww && ww.canCycle() ? sw.cycle : null
      }
  },
  68352: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      Smp2OnboardingUi: () => tw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(65849),
      Ow = xw(17),
      Ww = xw(42888),
      Sw = xw(4836),
      Cw = xw(2991),
      Hw = xw(1649),
      bw = xw(6077),
      mw = xw(1417),
      Dw = xw(65845),
      Yw = xw(1446);

    function tw(ww) {
      let {
        store: dw
      } = ww;
      const xw = function(ww) {
          const [dw, xw] = (0, sw.useState)((() => ww.get()));
          return (0, sw.useEffect)((() => {
            const dw = Ow.m.subscribe(Dw.c, (ww => {
              xw(ww)
            }));
            return xw(ww.get()), () => {
              Ow.m.unsubscribe(dw)
            }
          }), [ww]), dw
        }(dw),
        Kw = (0, bw.b)(),
        ow = (0, mw.o)().length > 0,
        vw = !Kw && !ow;
      (0, sw.useEffect)((() => {
        dw.setShowing(vw)
      }), [dw, vw]);
      const tw = Boolean(xw.path);
      return (0, sw.useEffect)((() => {
        if (tw) return (0, Sw.f)()
      }), [tw]), vw ? (0, Yw.jsxs)(Yw.Fragment, {
        children: [xw.path && (0, Yw.jsx)(Ww.h, {
          placement: "topRight",
          children: (0, Yw.jsx)(Mw, {
            path: xw.path
          })
        }), xw.reward && (0, Yw.jsxs)(Hw.e, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Dw.g}ms`
          },
          children: [(0, Yw.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Yw.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Yw.jsx)(Cw.e, {
              itemName: xw.reward.icon,
              amount: 1
            })
          }), (0, Yw.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Yw.jsx)("strong", {
              children: xw.reward.title
            }), (0, Yw.jsx)("span", {
              children: xw.reward.text
            })]
          })]
        }, xw.reward.id)]
      }) : null
    }

    function Mw(ww) {
      let {
        path: dw
      } = ww;
      const xw = dw.steps[dw.step],
        sw = (0, vw.j)(xw);
      return (0, Yw.jsxs)(Hw.e, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, Yw.jsx)("span", {
          className: "Smp2PathTitle",
          children: dw.title
        }), (0, Yw.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: dw.steps.map(((ww, xw) => (0, Yw.jsx)("span", {
            className: ow()("Smp2PathSegment", {
              Filled: xw < dw.step,
              Current: xw === dw.step
            })
          }, ww.key)))
        }), (0, Yw.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Yw.jsx)(Hw.e, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, Yw.jsx)(Cw.e, {
              itemName: xw.icon,
              amount: 1
            })
          }), (0, Yw.jsx)("span", {
            className: "Smp2PathStepText",
            children: xw.text
          }), sw > 1 && (0, Yw.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [dw.progress, "/", sw]
          })]
        }, `${dw.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);