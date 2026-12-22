export const id = 225;
export const ids = [225];
export const modules = {
  42453: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => eF,
      f: () => vF,
      g: () => CF,
      j: () => MF,
      n: () => AF,
      q: () => QF,
      u: () => bF
    });
    var EF = yF(39270),
      VF = yF(4263),
      UF = yF(4271),
      ZF = yF(12743),
      pF = yF(1920),
      uF = yF(6615),
      HF = yF(70),
      NF = yF(87),
      rF = yF(1343);

    function AF() {
      var FF;
      return (0, pF.g)(VF.c, (0, VF.z)()), (0, rF.jsx)(rF.Fragment, {
        children: null === (FF = (0, VF.z)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function CF(FF) {
      var LF;
      let {
        show: yF
      } = FF;
      (0, pF.g)(VF.c, (0, VF.z)());
      const uF = null === (LF = (0, VF.z)()) || void 0 === LF ? void 0 : LF.menu;
      return (0, HF.useEffect)((() => {
        var FF;
        yF || (null === uF || void 0 === uF || null === (FF = uF.onClose) || void 0 === FF || FF.call(uF), (0, UF.k)())
      }), [yF, uF]), (0, HF.useEffect)((() => yF ? (0, ZF.e)(UF.r, UF.f) : void 0), [yF]), (0, rF.jsx)(EF.b, {
        showing: yF,
        globallyUniqueKey: "clientGameMenu",
        children: null === uF || void 0 === uF ? void 0 : uF.content
      })
    }
    const JF = new Map;

    function GF(FF) {
      let LF = JF.get(FF);
      return LF || (LF = new uF.c, JF.set(FF, LF)), LF
    }

    function eF(FF) {
      let {
        placement: LF = "bottom"
      } = FF;
      const yF = (0, HF.useRef)(null);
      return (0, HF.useLayoutEffect)((() => GF(LF).claim(yF.current)), [LF]), (0, rF.jsx)("div", {
        ref: yF,
        id: `clientGameHud-${LF}`,
        style: {
          display: "contents"
        }
      })
    }

    function bF(FF) {
      return (0, uF.e)(GF(FF))
    }

    function vF(FF) {
      let {
        children: LF,
        placement: yF = "bottom"
      } = FF;
      const EF = bF(yF);
      return EF ? (0, NF.createPortal)(LF, EF) : null
    }
    const QF = new uF.c;

    function MF() {
      const FF = (0, uF.e)(QF);
      return (0, rF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, rF.jsx)(eF, {
          placement: "topCentre"
        })
      })
    }
  },
  39270: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(6991),
      VF = yF(6981);

    function UF(FF) {
      let {
        children: LF,
        showing: yF,
        globallyUniqueKey: UF,
        alwaysMountChildren: ZF = !1,
        doGameplayStartStopOnShow: pF = !0,
        keepsMovement: uF = !1
      } = FF;
      return (0, VF.c)(!0, yF, UF, uF), (0, EF.e)(pF, yF), yF || ZF ? LF : null
    }
  },
  12743: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      e: () => VF
    });
    let EF = null;
    const VF = function(FF) {
        const LF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EF = LF, () => {
          EF === LF && (EF = null)
        }
      },
      UF = () => {
        var FF;
        return null !== (FF = EF) && void 0 !== FF && FF.canCycle() ? EF.cycle : null
      }
  },
  68013: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      Smp2OnboardingUi: () => eF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(65527),
      pF = yF(22),
      uF = yF(42453),
      HF = yF(3940),
      NF = yF(2783),
      rF = yF(1546),
      AF = yF(5369),
      CF = yF(1309),
      JF = yF(65522),
      GF = yF(1343);

    function eF(FF) {
      let {
        store: LF
      } = FF;
      const yF = function(FF) {
          const [LF, yF] = (0, EF.useState)((() => FF.get()));
          return (0, EF.useEffect)((() => {
            const LF = pF.j.subscribe(JF.e, (FF => {
              yF(FF)
            }));
            return yF(FF.get()), () => {
              pF.j.unsubscribe(LF)
            }
          }), [FF]), LF
        }(LF),
        VF = (0, AF.c)(),
        UF = (0, CF.l)().length > 0,
        ZF = !VF && !UF;
      (0, EF.useEffect)((() => {
        LF.setShowing(ZF)
      }), [LF, ZF]);
      const eF = Boolean(yF.path);
      return (0, EF.useEffect)((() => {
        if (eF) return (0, HF.g)()
      }), [eF]), ZF ? (0, GF.jsxs)(GF.Fragment, {
        children: [yF.path && (0, GF.jsx)(uF.f, {
          placement: "topRight",
          children: (0, GF.jsx)(bF, {
            path: yF.path
          })
        }), yF.reward && (0, GF.jsxs)(rF.d, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${JF.h}ms`
          },
          children: [(0, GF.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, GF.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, GF.jsx)(NF.d, {
              itemName: yF.reward.icon,
              amount: 1
            })
          }), (0, GF.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, GF.jsx)("strong", {
              children: yF.reward.title
            }), (0, GF.jsx)("span", {
              children: yF.reward.text
            })]
          })]
        }, yF.reward.id)]
      }) : null
    }

    function bF(FF) {
      let {
        path: LF
      } = FF;
      const yF = LF.steps[LF.step],
        EF = (0, ZF.j)(yF);
      return (0, GF.jsxs)(rF.d, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, GF.jsx)("span", {
          className: "Smp2PathTitle",
          children: LF.title
        }), (0, GF.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: LF.steps.map(((FF, yF) => (0, GF.jsx)("span", {
            className: UF()("Smp2PathSegment", {
              Filled: yF < LF.step,
              Current: yF === LF.step
            })
          }, FF.key)))
        }), (0, GF.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, GF.jsx)(rF.d, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, GF.jsx)(NF.d, {
              itemName: yF.icon,
              amount: 1
            })
          }), (0, GF.jsx)("span", {
            className: "Smp2PathStepText",
            children: yF.text
          }), EF > 1 && (0, GF.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [LF.progress, "/", EF]
          })]
        }, `${LF.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);