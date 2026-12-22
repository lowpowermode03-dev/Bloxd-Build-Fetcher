export const id = 320;
export const ids = [320];
export const modules = {
  54570: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      PostMatchWinners: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(39215),
      Hk = Gk(42033),
      Jk = Gk(42047),
      dk = Gk(2629),
      Zk = Gk(10139),
      jk = Gk(10131),
      Mk = Gk(1322);
    const nk = (0, Qk.memo)((function(kk) {
      var mk, Gk;
      let {
        view: hk
      } = kk;
      const nk = (0, dk.l)("players"),
        ek = (0, Qk.useRef)(null),
        Xk = hk.winners.slice(0, (0, Zk.A)(hk)),
        Uk = hk.winners.length - Xk.length,
        gk = (0, Qk.useMemo)((() => Xk.map((kk => ({
          cosmetics: (0, Zk.k)(kk, nk.byId),
          size: 1.15,
          eD: null,
          animation: Hk.j
        })))), [hk.Ej]),
        lk = (0, Qk.useMemo)((() => ({
          figures: gk,
          shown: gk.map((() => !0))
        })), [gk]);
      return (0, Jk.b)(ek, xk.f, lk), (0, Mk.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Xk.length,
          "--teamColour": null !== (mk = null === (Gk = Xk[0]) || void 0 === Gk ? void 0 : Gk.colour) && void 0 !== mk ? mk : void 0
        },
        children: [(0, Mk.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, Mk.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: ek
          })
        }), (0, Mk.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Xk.map((kk => (0, Mk.jsxs)("div", {
            className: ck()("PostMatchWinnersName", {
              IsLocal: kk.isLocal
            }),
            children: [(0, Mk.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: kk.name
            }), (0, Mk.jsx)(jk.b, {
              row: kk
            })]
          }, kk.index)))
        }), Uk > 0 && (0, Mk.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Uk]
        })]
      })
    }))
  },
  42047: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck
    });
    var Qk = Gk(68),
      hk = Gk(5760);

    function ck(kk, mk, Gk) {
      const ck = (0, Qk.useRef)(null),
        {
          width: xk,
          height: Hk
        } = (0, hk.b)(kk);
      (0, Qk.useEffect)((() => {
        const Gk = mk(kk.current);
        return ck.current = Gk, () => {
          Gk.close(), ck.current = null
        }
      }), [kk, mk]), (0, Qk.useEffect)((() => {
        xk <= 0 || Hk <= 0 || ck.current.resize(xk, Hk)
      }), [xk, Hk]), (0, Qk.useEffect)((() => {
        ck.current.show(Gk)
      }), [Gk])
    }
  },
  42033: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      g: () => jk,
      j: () => Jk
    });
    var Qk = Gk(42040),
      hk = Gk(42037);

    function ck(kk, mk) {
      let [Gk, Qk, hk] = kk;
      return [0, .5, 1].map((kk => ({
        timeFraction: kk,
        rotation: {
          Nc: "catmull-rom-spline",
          point: [Gk, Qk, hk + (.5 === kk ? mk : 0)]
        }
      })))
    }

    function xk(kk, mk, Gk) {
      return {
        Oc: 3200,
        loop: !0,
        bc: {
          Root: {
            timeline: [0, .5, 1].map((kk => ({
              timeFraction: kk,
              position: {
                Nc: "catmull-rom-spline",
                point: [0, .5 === kk ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((kk => ({
              timeFraction: kk,
              rotation: {
                Nc: "catmull-rom-spline",
                point: [0, .25 === kk ? .12 : .75 === kk ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ck(kk, Gk)
          },
          ArmRightMesh: {
            timeline: ck(mk, -Gk)
          }
        }
      }
    }
    const Hk = xk([0, 0, 0], [0, 0, 0], .07),
      Jk = (0, hk.b)((0, Qk.b)(Hk), "mobIdle"),
      dk = xk([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Zk = xk([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      jk = (0, hk.b)((0, Qk.b)(dk), "gunReady"),
      Mk = (0, hk.b)((0, Qk.b)(Zk), "gunAimed")
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);