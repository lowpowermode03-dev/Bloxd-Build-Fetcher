export const id = 320;
export const ids = [320];
export const modules = {
  54577: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      PostMatchWinners: () => CF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(39377),
      pF = yF(42160),
      uF = yF(42179),
      HF = yF(2687),
      NF = yF(10098),
      rF = yF(10093),
      AF = yF(1343);
    const CF = (0, EF.memo)((function(FF) {
      var LF, yF;
      let {
        view: VF
      } = FF;
      const CF = (0, HF.i)("players"),
        JF = (0, EF.useRef)(null),
        GF = VF.winners.slice(0, (0, NF.w)(VF)),
        eF = VF.winners.length - GF.length,
        bF = (0, EF.useMemo)((() => GF.map((FF => ({
          cosmetics: (0, NF.f)(FF, CF.byId),
          size: 1.15,
          xI: null,
          animation: pF.l
        })))), [VF.br]),
        vF = (0, EF.useMemo)((() => ({
          figures: bF,
          shown: bF.map((() => !0))
        })), [bF]);
      return (0, uF.b)(JF, ZF.f, vF), (0, AF.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": GF.length,
          "--teamColour": null !== (LF = null === (yF = GF[0]) || void 0 === yF ? void 0 : yF.colour) && void 0 !== LF ? LF : void 0
        },
        children: [(0, AF.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, AF.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: JF
          })
        }), (0, AF.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: GF.map((FF => (0, AF.jsxs)("div", {
            className: UF()("PostMatchWinnersName", {
              IsLocal: FF.isLocal
            }),
            children: [(0, AF.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: FF.name
            }), (0, AF.jsx)(rF.c, {
              row: FF
            })]
          }, FF.index)))
        }), eF > 0 && (0, AF.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", eF]
        })]
      })
    }))
  },
  42179: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(70),
      VF = yF(5726);

    function UF(FF, LF, yF) {
      const UF = (0, EF.useRef)(null),
        {
          width: ZF,
          height: pF
        } = (0, VF.b)(FF);
      (0, EF.useEffect)((() => {
        const yF = LF(FF.current);
        return UF.current = yF, () => {
          yF.close(), UF.current = null
        }
      }), [FF, LF]), (0, EF.useEffect)((() => {
        ZF <= 0 || pF <= 0 || UF.current.resize(ZF, pF)
      }), [ZF, pF]), (0, EF.useEffect)((() => {
        UF.current.show(yF)
      }), [yF])
    }
  },
  42160: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF,
      i: () => rF,
      l: () => uF
    });
    var EF = yF(42172),
      VF = yF(42168);

    function UF(FF, LF) {
      let [yF, EF, VF] = FF;
      return [0, .5, 1].map((FF => ({
        timeFraction: FF,
        rotation: {
          DU: "catmull-rom-spline",
          point: [yF, EF, VF + (.5 === FF ? LF : 0)]
        }
      })))
    }

    function ZF(FF, LF, yF) {
      return {
        XU: 3200,
        loop: !0,
        PU: {
          Root: {
            timeline: [0, .5, 1].map((FF => ({
              timeFraction: FF,
              position: {
                DU: "catmull-rom-spline",
                point: [0, .5 === FF ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((FF => ({
              timeFraction: FF,
              rotation: {
                DU: "catmull-rom-spline",
                point: [0, .25 === FF ? .12 : .75 === FF ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: UF(FF, yF)
          },
          ArmRightMesh: {
            timeline: UF(LF, -yF)
          }
        }
      }
    }
    const pF = ZF([0, 0, 0], [0, 0, 0], .07),
      uF = (0, VF.c)((0, EF.b)(pF), "mobIdle"),
      HF = ZF([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      NF = ZF([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      rF = (0, VF.c)((0, EF.b)(HF), "gunReady"),
      AF = (0, VF.c)((0, EF.b)(NF), "gunAimed")
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);