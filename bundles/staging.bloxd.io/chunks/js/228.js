export const id = 228;
export const ids = [228];
export const modules = {
  42447: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Wt,
      i: () => Kt,
      m: () => Ut,
      n: () => Xt,
      r: () => nt,
      v: () => Zt,
      w: () => ft
    });
    var kt = Bt(39339),
      St = Bt(4453),
      Nt = Bt(4461),
      gt = Bt(13063),
      Lt = Bt(1895),
      Yt = Bt(6778),
      Dt = Bt(69),
      dt = Bt(91),
      xt = Bt(1338);

    function nt() {
      var tt;
      return (0, Lt.g)(St.f, (0, St.E)()), (0, xt.jsx)(xt.Fragment, {
        children: null === (tt = (0, St.E)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ut(tt) {
      var rt;
      let {
        show: Bt
      } = tt;
      (0, Lt.g)(St.f, (0, St.E)());
      const Yt = null === (rt = (0, St.E)()) || void 0 === rt ? void 0 : rt.menu;
      return (0, Dt.useEffect)((() => {
        var tt;
        Bt || (null === Yt || void 0 === Yt || null === (tt = Yt.onClose) || void 0 === tt || tt.call(Yt), (0, Nt.p)())
      }), [Bt, Yt]), (0, Dt.useEffect)((() => Bt ? (0, gt.g)(Nt.z, Nt.f) : void 0), [Bt]), (0, xt.jsx)(kt.d, {
        showing: Bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Yt || void 0 === Yt ? void 0 : Yt.content
      })
    }
    const Mt = new Map;

    function it(tt) {
      let rt = Mt.get(tt);
      return rt || (rt = new Yt.e, Mt.set(tt, rt)), rt
    }

    function Wt(tt) {
      let {
        placement: rt = "bottom"
      } = tt;
      const Bt = (0, Dt.useRef)(null);
      return (0, Dt.useLayoutEffect)((() => it(rt).claim(Bt.current)), [rt]), (0, xt.jsx)("div", {
        ref: Bt,
        id: `clientGameHud-${rt}`,
        style: {
          display: "contents"
        }
      })
    }

    function ft(tt) {
      return (0, Yt.i)(it(tt))
    }

    function Kt(tt) {
      let {
        children: rt,
        placement: Bt = "bottom"
      } = tt;
      const kt = ft(Bt);
      return kt ? (0, dt.createPortal)(rt, kt) : null
    }
    const Zt = new Yt.e;

    function Xt() {
      const tt = (0, Yt.i)(Zt);
      return (0, xt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, xt.jsx)(Wt, {
          placement: "topCentre"
        })
      })
    }
  },
  39339: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    var kt = Bt(7143),
      St = Bt(7127);

    function Nt(tt) {
      let {
        children: rt,
        showing: Bt,
        globallyUniqueKey: Nt,
        alwaysMountChildren: gt = !1,
        doGameplayStartStopOnShow: Lt = !0,
        keepsMovement: Yt = !1
      } = tt;
      return (0, St.d)(!0, Bt, Nt, Yt), (0, kt.b)(Lt, Bt), Bt || gt ? rt : null
    }
  },
  13063: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      g: () => St
    });
    let kt = null;
    const St = function(tt) {
        const rt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kt = rt, () => {
          kt === rt && (kt = null)
        }
      },
      Nt = () => {
        var tt;
        return null !== (tt = kt) && void 0 !== tt && tt.canCycle() ? kt.cycle : null
      }
  },
  67892: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      Smp2OnboardingUi: () => Wt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(65411),
      Lt = Bt(19),
      Yt = Bt(42447),
      Dt = Bt(3912),
      dt = Bt(2755),
      xt = Bt(1540),
      nt = Bt(5548),
      Ut = Bt(1316),
      Mt = Bt(65406),
      it = Bt(1338);

    function Wt(tt) {
      let {
        store: rt
      } = tt;
      const Bt = function(tt) {
          const [rt, Bt] = (0, kt.useState)((() => tt.get()));
          return (0, kt.useEffect)((() => {
            const rt = Lt.g.subscribe(Mt.c, (tt => {
              Bt(tt)
            }));
            return Bt(tt.get()), () => {
              Lt.g.unsubscribe(rt)
            }
          }), [tt]), rt
        }(rt),
        St = (0, nt.e)(),
        Nt = (0, Ut.m)().length > 0,
        gt = !St && !Nt;
      (0, kt.useEffect)((() => {
        rt.setShowing(gt)
      }), [rt, gt]);
      const Wt = Boolean(Bt.path);
      return (0, kt.useEffect)((() => {
        if (Wt) return (0, Dt.h)()
      }), [Wt]), gt ? (0, it.jsxs)(it.Fragment, {
        children: [Bt.path && (0, it.jsx)(Yt.i, {
          placement: "topRight",
          children: (0, it.jsx)(ft, {
            path: Bt.path
          })
        }), Bt.reward && (0, it.jsxs)(xt.d, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Mt.d}ms`
          },
          children: [(0, it.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, it.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, it.jsx)(dt.e, {
              itemName: Bt.reward.icon,
              amount: 1
            })
          }), (0, it.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, it.jsx)("strong", {
              children: Bt.reward.title
            }), (0, it.jsx)("span", {
              children: Bt.reward.text
            })]
          })]
        }, Bt.reward.id)]
      }) : null
    }

    function ft(tt) {
      let {
        path: rt
      } = tt;
      const Bt = rt.steps[rt.step],
        kt = (0, gt.m)(Bt);
      return (0, it.jsxs)(xt.d, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, it.jsx)("span", {
          className: "Smp2PathTitle",
          children: rt.title
        }), (0, it.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: rt.steps.map(((tt, Bt) => (0, it.jsx)("span", {
            className: Nt()("Smp2PathSegment", {
              Filled: Bt < rt.step,
              Current: Bt === rt.step
            })
          }, tt.key)))
        }), (0, it.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, it.jsx)(xt.d, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, it.jsx)(dt.e, {
              itemName: Bt.icon,
              amount: 1
            })
          }), (0, it.jsx)("span", {
            className: "Smp2PathStepText",
            children: Bt.text
          }), kt > 1 && (0, it.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [rt.progress, "/", kt]
          })]
        }, `${rt.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);