export const id = 231;
export const ids = [231];
export const modules = {
  42840: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      g: () => Kh,
      i: () => Th,
      l: () => wh,
      m: () => Wh,
      o: () => mh,
      p: () => Xh
    });
    var xh = Bh(39752),
      Vh = Bh(4905),
      kh = Bh(4907),
      Oh = Bh(13446),
      vh = Bh(1910),
      Zh = Bh(7166),
      Rh = Bh(52),
      nh = Bh(66),
      oh = Bh(1364);

    function Wh() {
      var hh;
      return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
        children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
      })
    }

    function Th(hh) {
      var bh;
      let {
        show: Bh
      } = hh;
      (0, vh.i)(Vh.g, (0, Vh.F)());
      const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
      return (0, Rh.useEffect)((() => {
        var hh;
        Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
      }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
        showing: Bh,
        globallyUniqueKey: "clientGameMenu",
        children: null === Zh || void 0 === Zh ? void 0 : Zh.content
      })
    }
    const Hh = new Map;

    function th(hh) {
      let bh = Hh.get(hh);
      return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
    }

    function fh(hh) {
      let {
        placement: bh = "bottom"
      } = hh;
      const Bh = (0, Rh.useRef)(null);
      return (0, Rh.useLayoutEffect)((() => th(bh).claim(Bh.current)), [bh]), (0, oh.jsx)("div", {
        ref: Bh,
        id: `clientGameHud-${bh}`,
        style: {
          display: "contents"
        }
      })
    }

    function Xh(hh) {
      return (0, Zh.g)(th(hh))
    }

    function Kh(hh) {
      let {
        children: bh,
        placement: Bh = "bottom"
      } = hh;
      const xh = Xh(Bh);
      return xh ? (0, nh.createPortal)(bh, xh) : null
    }
    const mh = new Zh.c;

    function wh() {
      const hh = (0, Zh.g)(mh);
      return (0, oh.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === hh ? void 0 : {
          "--top-hud-floor": `${hh}px`
        },
        children: (0, oh.jsx)(fh, {
          placement: "topCentre"
        })
      })
    }
  },
  39752: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    var xh = Bh(7502),
      Vh = Bh(7492);

    function kh(hh) {
      let {
        children: bh,
        showing: Bh,
        globallyUniqueKey: kh,
        alwaysMountChildren: Oh = !1,
        doGameplayStartStopOnShow: vh = !0,
        keepsMovement: Zh = !1
      } = hh;
      return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
    }
  },
  13446: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      h: () => Vh
    });
    let xh = null;
    const Vh = function(hh) {
        const bh = {
          cycle: hh,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return xh = bh, () => {
          xh === bh && (xh = null)
        }
      },
      kh = () => {
        var hh;
        return null !== (hh = xh) && void 0 !== hh && hh.canCycle() ? xh.cycle : null
      }
  },
  68760: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      Smp2OnboardingUi: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(66247),
      vh = Bh(23),
      Zh = Bh(42840),
      Rh = Bh(4689),
      nh = Bh(2802),
      oh = Bh(1546),
      Wh = Bh(5972),
      Th = Bh(1334),
      Hh = Bh(66238),
      th = Bh(1364);

    function fh(hh) {
      let {
        store: bh
      } = hh;
      const Bh = function(hh) {
          const [bh, Bh] = (0, xh.useState)((() => hh.get()));
          return (0, xh.useEffect)((() => {
            const bh = vh.i.subscribe(Hh.d, (hh => {
              Bh(hh)
            }));
            return Bh(hh.get()), () => {
              vh.i.unsubscribe(bh)
            }
          }), [hh]), bh
        }(bh),
        Vh = (0, Wh.c)(),
        kh = (0, Th.n)().length > 0,
        Oh = !Vh && !kh;
      (0, xh.useEffect)((() => {
        bh.setShowing(Oh)
      }), [bh, Oh]);
      const fh = Boolean(Bh.path);
      return (0, xh.useEffect)((() => {
        if (fh) return (0, Rh.e)()
      }), [fh]), Oh ? (0, th.jsxs)(th.Fragment, {
        children: [Bh.path && (0, th.jsx)(Zh.g, {
          placement: "topRight",
          children: (0, th.jsx)(Xh, {
            path: Bh.path
          })
        }), Bh.reward && (0, th.jsxs)(oh.c, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Hh.h}ms`
          },
          children: [(0, th.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, th.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, th.jsx)(nh.e, {
              itemName: Bh.reward.icon,
              amount: 1
            })
          }), (0, th.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, th.jsx)("strong", {
              children: Bh.reward.title
            }), (0, th.jsx)("span", {
              children: Bh.reward.text
            })]
          })]
        }, Bh.reward.id)]
      }) : null
    }

    function Xh(hh) {
      let {
        path: bh
      } = hh;
      const Bh = bh.steps[bh.step],
        xh = (0, Oh.k)(Bh);
      return (0, th.jsxs)(oh.c, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, th.jsx)("span", {
          className: "Smp2PathTitle",
          children: bh.title
        }), (0, th.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: bh.steps.map(((hh, Bh) => (0, th.jsx)("span", {
            className: kh()("Smp2PathSegment", {
              Filled: Bh < bh.step,
              Current: Bh === bh.step
            })
          }, hh.key)))
        }), (0, th.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, th.jsx)(oh.c, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, th.jsx)(nh.e, {
              itemName: Bh.icon,
              amount: 1
            })
          }), (0, th.jsx)("span", {
            className: "Smp2PathStepText",
            children: Bh.text
          }), xh > 1 && (0, th.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [bh.progress, "/", xh]
          })]
        }, `${bh.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);