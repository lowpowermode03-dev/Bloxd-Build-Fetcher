export const id = 225;
export const ids = [225];
export const modules = {
  42350: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Uk,
      g: () => lk,
      i: () => nk,
      j: () => qk,
      l: () => Mk,
      o: () => pk,
      q: () => gk
    });
    var Qk = Gk(39111),
      hk = Gk(4287),
      ck = Gk(4290),
      xk = Gk(12767),
      Hk = Gk(1905),
      Jk = Gk(6615),
      dk = Gk(68),
      Zk = Gk(87),
      jk = Gk(1322);

    function Mk() {
      var kk;
      return (0, Hk.k)(hk.f, (0, hk.D)()), (0, jk.jsx)(jk.Fragment, {
        children: null === (kk = (0, hk.D)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function nk(kk) {
      var mk;
      let {
        show: Gk
      } = kk;
      (0, Hk.k)(hk.f, (0, hk.D)());
      const Jk = null === (mk = (0, hk.D)()) || void 0 === mk ? void 0 : mk.menu;
      return (0, dk.useEffect)((() => {
        var kk;
        Gk || (null === Jk || void 0 === Jk || null === (kk = Jk.onClose) || void 0 === kk || kk.call(Jk), (0, ck.p)())
      }), [Gk, Jk]), (0, dk.useEffect)((() => Gk ? (0, xk.g)(ck.y, ck.e) : void 0), [Gk]), (0, jk.jsx)(Qk.d, {
        showing: Gk,
        globallyUniqueKey: "clientGameMenu",
        children: null === Jk || void 0 === Jk ? void 0 : Jk.content
      })
    }
    const ek = new Map;

    function Xk(kk) {
      let mk = ek.get(kk);
      return mk || (mk = new Jk.e, ek.set(kk, mk)), mk
    }

    function Uk(kk) {
      let {
        placement: mk = "bottom"
      } = kk;
      const Gk = (0, dk.useRef)(null);
      return (0, dk.useLayoutEffect)((() => Xk(mk).claim(Gk.current)), [mk]), (0, jk.jsx)("div", {
        ref: Gk,
        id: `clientGameHud-${mk}`,
        style: {
          display: "contents"
        }
      })
    }

    function gk(kk) {
      return (0, Jk.i)(Xk(kk))
    }

    function lk(kk) {
      let {
        children: mk,
        placement: Gk = "bottom"
      } = kk;
      const Qk = gk(Gk);
      return Qk ? (0, Zk.createPortal)(mk, Qk) : null
    }
    const pk = new Jk.e;

    function qk() {
      const kk = (0, Jk.i)(pk);
      return (0, jk.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, jk.jsx)(Uk, {
          placement: "topCentre"
        })
      })
    }
  },
  39111: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck
    });
    var Qk = Gk(6957),
      hk = Gk(6946);

    function ck(kk) {
      let {
        children: mk,
        showing: Gk,
        globallyUniqueKey: ck,
        alwaysMountChildren: xk = !1,
        doGameplayStartStopOnShow: Hk = !0,
        keepsMovement: Jk = !1
      } = kk;
      return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
    }
  },
  12767: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      g: () => hk
    });
    let Qk = null;
    const hk = function(kk) {
        const mk = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Qk = mk, () => {
          Qk === mk && (Qk = null)
        }
      },
      ck = () => {
        var kk;
        return null !== (kk = Qk) && void 0 !== kk && kk.canCycle() ? Qk.cycle : null
      }
  },
  68002: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      Smp2OnboardingUi: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(65585),
      Hk = Gk(27),
      Jk = Gk(42350),
      dk = Gk(3973),
      Zk = Gk(2748),
      jk = Gk(1500),
      Mk = Gk(5408),
      nk = Gk(1298),
      ek = Gk(65578),
      Xk = Gk(1322);

    function Uk(kk) {
      let {
        store: mk
      } = kk;
      const Gk = function(kk) {
          const [mk, Gk] = (0, Qk.useState)((() => kk.get()));
          return (0, Qk.useEffect)((() => {
            const mk = Hk.l.subscribe(ek.c, (kk => {
              Gk(kk)
            }));
            return Gk(kk.get()), () => {
              Hk.l.unsubscribe(mk)
            }
          }), [kk]), mk
        }(mk),
        hk = (0, Mk.e)(),
        ck = (0, nk.j)().length > 0,
        xk = !hk && !ck;
      (0, Qk.useEffect)((() => {
        mk.setShowing(xk)
      }), [mk, xk]);
      const Uk = Boolean(Gk.path);
      return (0, Qk.useEffect)((() => {
        if (Uk) return (0, dk.g)()
      }), [Uk]), xk ? (0, Xk.jsxs)(Xk.Fragment, {
        children: [Gk.path && (0, Xk.jsx)(Jk.g, {
          placement: "topRight",
          children: (0, Xk.jsx)(gk, {
            path: Gk.path
          })
        }), Gk.reward && (0, Xk.jsxs)(jk.c, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${ek.f}ms`
          },
          children: [(0, Xk.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Xk.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Xk.jsx)(Zk.b, {
              itemName: Gk.reward.icon,
              amount: 1
            })
          }), (0, Xk.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Xk.jsx)("strong", {
              children: Gk.reward.title
            }), (0, Xk.jsx)("span", {
              children: Gk.reward.text
            })]
          })]
        }, Gk.reward.id)]
      }) : null
    }

    function gk(kk) {
      let {
        path: mk
      } = kk;
      const Gk = mk.steps[mk.step],
        Qk = (0, xk.l)(Gk);
      return (0, Xk.jsxs)(jk.c, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, Xk.jsx)("span", {
          className: "Smp2PathTitle",
          children: mk.title
        }), (0, Xk.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: mk.steps.map(((kk, Gk) => (0, Xk.jsx)("span", {
            className: ck()("Smp2PathSegment", {
              Filled: Gk < mk.step,
              Current: Gk === mk.step
            })
          }, kk.key)))
        }), (0, Xk.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Xk.jsx)(jk.c, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, Xk.jsx)(Zk.b, {
              itemName: Gk.icon,
              amount: 1
            })
          }), (0, Xk.jsx)("span", {
            className: "Smp2PathStepText",
            children: Gk.text
          }), Qk > 1 && (0, Xk.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [mk.progress, "/", Qk]
          })]
        }, `${mk.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);