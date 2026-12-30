export const id = 231;
export const ids = [231];
export const modules = {
  42830: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => RK,
      g: () => PK,
      j: () => sK,
      k: () => YK,
      o: () => vK,
      q: () => uK,
      r: () => cK
    });
    var pK = iK(39786),
      aK = iK(5036),
      AK = iK(5038),
      XK = iK(13716),
      VK = iK(1966),
      rK = iK(7344),
      QK = iK(59),
      WK = iK(78),
      UK = iK(1368);

    function vK() {
      var KK;
      return (0, VK.i)(aK.f, (0, aK.z)()), (0, UK.jsx)(UK.Fragment, {
        children: null === (KK = (0, aK.z)()) || void 0 === KK ? void 0 : KK.content
      })
    }

    function sK(KK) {
      var wK;
      let {
        show: iK
      } = KK;
      (0, VK.i)(aK.f, (0, aK.z)());
      const rK = null === (wK = (0, aK.z)()) || void 0 === wK ? void 0 : wK.menu;
      return (0, QK.useEffect)((() => {
        var KK;
        iK || (null === rK || void 0 === rK || null === (KK = rK.onClose) || void 0 === KK || KK.call(rK), (0, AK.h)())
      }), [iK, rK]), (0, QK.useEffect)((() => iK ? (0, XK.e)(AK.o, AK.c) : void 0), [iK]), (0, UK.jsx)(pK.c, {
        showing: iK,
        globallyUniqueKey: "clientGameMenu",
        children: null === rK || void 0 === rK ? void 0 : rK.content
      })
    }
    const jK = new Map;

    function tK(KK) {
      let wK = jK.get(KK);
      return wK || (wK = new rK.b, jK.set(KK, wK)), wK
    }

    function RK(KK) {
      let {
        placement: wK = "bottom"
      } = KK;
      const iK = (0, QK.useRef)(null);
      return (0, QK.useLayoutEffect)((() => tK(wK).claim(iK.current)), [wK]), (0, UK.jsx)("div", {
        ref: iK,
        id: `clientGameHud-${wK}`,
        style: {
          display: "contents"
        }
      })
    }

    function cK(KK) {
      return (0, rK.e)(tK(KK))
    }

    function PK(KK) {
      let {
        children: wK,
        placement: iK = "bottom"
      } = KK;
      const pK = cK(iK);
      return pK ? (0, WK.createPortal)(wK, pK) : null
    }
    const uK = new rK.b;

    function YK() {
      const KK = (0, rK.e)(uK);
      return (0, UK.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === KK ? void 0 : {
          "--top-hud-floor": `${KK}px`
        },
        children: (0, UK.jsx)(RK, {
          placement: "topCentre"
        })
      })
    }
  },
  39786: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK = iK(7706),
      aK = iK(7692);

    function AK(KK) {
      let {
        children: wK,
        showing: iK,
        globallyUniqueKey: AK,
        alwaysMountChildren: XK = !1,
        doGameplayStartStopOnShow: VK = !0,
        keepsMovement: rK = !1
      } = KK;
      return (0, aK.b)(!0, iK, AK, rK), (0, pK.d)(VK, iK), iK || XK ? wK : null
    }
  },
  13716: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      e: () => aK
    });
    let pK = null;
    const aK = function(KK) {
        const wK = {
          cycle: KK,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pK = wK, () => {
          pK === wK && (pK = null)
        }
      },
      AK = () => {
        var KK;
        return null !== (KK = pK) && void 0 !== KK && KK.canCycle() ? pK.cycle : null
      }
  },
  68698: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      Smp2OnboardingUi: () => RK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(66259),
      VK = iK(29),
      rK = iK(42830),
      QK = iK(4829),
      WK = iK(2908),
      UK = iK(1574),
      vK = iK(6118),
      sK = iK(1342),
      jK = iK(66252),
      tK = iK(1368);

    function RK(KK) {
      let {
        store: wK
      } = KK;
      const iK = function(KK) {
          const [wK, iK] = (0, pK.useState)((() => KK.get()));
          return (0, pK.useEffect)((() => {
            const wK = VK.m.subscribe(jK.b, (KK => {
              iK(KK)
            }));
            return iK(KK.get()), () => {
              VK.m.unsubscribe(wK)
            }
          }), [KK]), wK
        }(wK),
        aK = (0, vK.c)(),
        AK = (0, sK.o)().length > 0,
        XK = !aK && !AK;
      (0, pK.useEffect)((() => {
        wK.setShowing(XK)
      }), [wK, XK]);
      const RK = Boolean(iK.path);
      return (0, pK.useEffect)((() => {
        if (RK) return (0, QK.h)()
      }), [RK]), XK ? (0, tK.jsxs)(tK.Fragment, {
        children: [iK.path && (0, tK.jsx)(rK.g, {
          placement: "topRight",
          children: (0, tK.jsx)(cK, {
            path: iK.path
          })
        }), iK.reward && (0, tK.jsxs)(UK.d, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${jK.d}ms`
          },
          children: [(0, tK.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, tK.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, tK.jsx)(WK.e, {
              itemName: iK.reward.icon,
              amount: 1
            })
          }), (0, tK.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, tK.jsx)("strong", {
              children: iK.reward.title
            }), (0, tK.jsx)("span", {
              children: iK.reward.text
            })]
          })]
        }, iK.reward.id)]
      }) : null
    }

    function cK(KK) {
      let {
        path: wK
      } = KK;
      const iK = wK.steps[wK.step],
        pK = (0, XK.f)(iK);
      return (0, tK.jsxs)(UK.d, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, tK.jsx)("span", {
          className: "Smp2PathTitle",
          children: wK.title
        }), (0, tK.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: wK.steps.map(((KK, iK) => (0, tK.jsx)("span", {
            className: AK()("Smp2PathSegment", {
              Filled: iK < wK.step,
              Current: iK === wK.step
            })
          }, KK.key)))
        }), (0, tK.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, tK.jsx)(UK.d, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, tK.jsx)(WK.e, {
              itemName: iK.icon,
              amount: 1
            })
          }), (0, tK.jsx)("span", {
            className: "Smp2PathStepText",
            children: iK.text
          }), pK > 1 && (0, tK.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [wK.progress, "/", pK]
          })]
        }, `${wK.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);