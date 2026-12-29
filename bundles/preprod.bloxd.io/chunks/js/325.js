export const id = 325;
export const ids = [325];
export const modules = {
  55232: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      PostMatchWinners: () => Th
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(39863),
      vh = Bh(42646),
      Zh = Bh(42665),
      Rh = Bh(2706),
      nh = Bh(10657),
      oh = Bh(10654),
      Wh = Bh(1364);
    const Th = (0, xh.memo)((function(hh) {
      var bh, Bh;
      let {
        view: Vh
      } = hh;
      const Th = (0, Rh.m)("players"),
        Hh = (0, xh.useRef)(null),
        th = Vh.winners.slice(0, (0, nh.A)(Vh)),
        fh = Vh.winners.length - th.length,
        Xh = (0, xh.useMemo)((() => th.map((hh => ({
          cosmetics: (0, nh.f)(hh, Th.byId),
          size: 1.15,
          QJ: null,
          animation: vh.g
        })))), [Vh.report]),
        Kh = (0, xh.useMemo)((() => ({
          figures: Xh,
          shown: Xh.map((() => !0))
        })), [Xh]);
      return (0, Zh.d)(Hh, Oh.f, Kh), (0, Wh.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": th.length,
          "--teamColour": null !== (bh = null === (Bh = th[0]) || void 0 === Bh ? void 0 : Bh.colour) && void 0 !== bh ? bh : void 0
        },
        children: [(0, Wh.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, Wh.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Hh
          })
        }), (0, Wh.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: th.map((hh => (0, Wh.jsxs)("div", {
            className: kh()("PostMatchWinnersName", {
              IsLocal: hh.isLocal
            }),
            children: [(0, Wh.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: hh.name
            }), (0, Wh.jsx)(oh.d, {
              row: hh
            })]
          }, hh.index)))
        }), fh > 0 && (0, Wh.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", fh]
        })]
      })
    }))
  },
  42665: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh
    });
    var xh = Bh(52),
      Vh = Bh(6195);

    function kh(hh, bh, Bh) {
      const kh = (0, xh.useRef)(null),
        {
          width: Oh,
          height: vh
        } = (0, Vh.d)(hh);
      (0, xh.useEffect)((() => {
        const Bh = bh(hh.current);
        return kh.current = Bh, () => {
          Bh.close(), kh.current = null
        }
      }), [hh, bh]), (0, xh.useEffect)((() => {
        Oh <= 0 || vh <= 0 || kh.current.resize(Oh, vh)
      }), [Oh, vh]), (0, xh.useEffect)((() => {
        kh.current.show(Bh)
      }), [Bh])
    }
  },
  42646: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      f: () => oh,
      g: () => Zh
    });
    var xh = Bh(42657),
      Vh = Bh(42648);

    function kh(hh, bh) {
      let [Bh, xh, Vh] = hh;
      return [0, .5, 1].map((hh => ({
        timeFraction: hh,
        rotation: {
          yx: "catmull-rom-spline",
          point: [Bh, xh, Vh + (.5 === hh ? bh : 0)]
        }
      })))
    }

    function Oh(hh, bh, Bh) {
      return {
        qx: 3200,
        loop: !0,
        Dx: {
          Root: {
            timeline: [0, .5, 1].map((hh => ({
              timeFraction: hh,
              position: {
                yx: "catmull-rom-spline",
                point: [0, .5 === hh ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((hh => ({
              timeFraction: hh,
              rotation: {
                yx: "catmull-rom-spline",
                point: [0, .25 === hh ? .12 : .75 === hh ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: kh(hh, Bh)
          },
          ArmRightMesh: {
            timeline: kh(bh, -Bh)
          }
        }
      }
    }
    const vh = Oh([0, 0, 0], [0, 0, 0], .07),
      Zh = (0, Vh.c)((0, xh.c)(vh), "mobIdle"),
      Rh = Oh([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      nh = Oh([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      oh = (0, Vh.c)((0, xh.c)(Rh), "gunReady"),
      Wh = (0, Vh.c)((0, xh.c)(nh), "gunAimed")
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);