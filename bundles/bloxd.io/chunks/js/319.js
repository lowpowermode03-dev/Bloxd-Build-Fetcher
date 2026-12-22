export const id = 319;
export const ids = [319];
export const modules = {
  42156: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      PartyStripFigures: () => MF
    });
    var EF = yF(70),
      VF = yF(7174),
      UF = yF(39377),
      ZF = yF(42160),
      pF = yF(42179),
      uF = yF(7157),
      HF = yF(41591),
      NF = yF(41602),
      rF = yF(7166);

    function AF(FF) {
      return (0, HF.b)(FF)
    }
    class CF {
      constructor(FF, LF, yF) {
        this.container = FF, this.onDone = yF, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Kr = () => {
          this.frame++;
          let FF = !1,
            LF = 0;
          if (this.keys.forEach(((yF, EF) => {
              var VF;
              if (void 0 !== rF.g.current().still(yF)) return;
              LF++;
              const UF = function(FF, LF, yF) {
                const EF = FF.getBoundingClientRect(),
                  VF = EF.left + LF * EF.width / yF,
                  UF = EF.left + (LF + 1) * EF.width / yF,
                  ZF = (VF + UF) / 2;
                let pF = null;
                for (const GF of FF.querySelectorAll("canvas")) {
                  const FF = GF.getBoundingClientRect();
                  "hidden" === GF.style.visibility || 0 === FF.width || ZF < FF.left || ZF >= FF.right || (null === pF || Math.abs(FF.left + FF.width / 2 - ZF) < Math.abs(pF.rect.left + pF.rect.width / 2 - ZF)) && (pF = {
                    canvas: GF,
                    rect: FF
                  })
                }
                if (null === pF) return null;
                const {
                  canvas: uF,
                  rect: HF
                } = pF, NF = uF.width / HF.width, rF = Math.max(HF.top, EF.top), AF = Math.min(HF.bottom, EF.bottom), CF = Math.round((Math.max(HF.left, VF) - HF.left) * NF), JF = Math.round((rF - HF.top) * NF);
                return {
                  canvas: uF,
                  x: CF,
                  y: JF,
                  width: Math.round((Math.min(HF.right, UF) - HF.left) * NF) - CF,
                  height: Math.round((AF - HF.top) * NF) - JF
                }
              }(this.container, EF, this.keys.length);
              if (null === UF) return void this.shownSince.delete(EF);
              const ZF = null !== (VF = this.shownSince.get(EF)) && void 0 !== VF ? VF : this.frame;
              if (this.shownSince.set(EF, ZF), FF || this.frame - ZF < 20) return;
              FF = !0;
              const pF = (0, NF.j)(UF);
              null !== pF ? (rF.g.keep(yF, pF), LF--) : this.shownSince.set(EF, this.frame)
            })), 0 === LF) return this.stop(), void this.onDone();
          this.cancelFrame = AF(this.Kr)
        }, this.keys = (0, rF.d)(LF), this.endAfter(6e4), this.cancelFrame = AF(this.Kr)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(FF) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), FF))
      }
    }
    var JF = yF(4598),
      GF = yF(3305),
      eF = yF(439),
      bF = yF(4937);

    function vF(FF, LF) {
      const [yF, VF] = (0, EF.useState)(new Map), UF = (0, EF.useRef)(FF);
      UF.current = FF;
      const ZF = JSON.stringify(FF.map((FF => FF.name)));
      return (0, EF.useEffect)((() => {
        const FF = UF.current.map((FF => FF.name)).filter((FF => "" !== FF));
        if (!LF || 0 === FF.length) return;
        const yF = new Set,
          EF = (FF, LF) => {
            const EF = setTimeout((() => {
              yF.delete(EF), LF()
            }), FF);
            yF.add(EF)
          },
          ZF = FF => {
            EF(2e4 + 2e4 * Math.random(), (() => {
              const LF = UF.current.find((LF => LF.name === FF));
              if (void 0 === LF) return;
              if (document.hidden) return void ZF(FF);
              const yF = (0, eF.Tb)(function(FF) {
                const LF = (0, JF.e)(FF.cosmetics.emote);
                return LF.length > 0 ? LF : GF.e
              }(LF));
              VF((LF => new Map(LF).set(FF, yF))), EF((0, bF.e)(yF) + 250, (() => {
                VF((LF => {
                  const yF = new Map(LF);
                  return yF.delete(FF), yF
                })), ZF(FF)
              }))
            }))
          };
        for (const LF of FF) ZF(LF);
        return () => {
          for (const FF of yF) clearTimeout(FF);
          VF(new Map)
        }
      }), [LF, ZF]), (0, EF.useMemo)((() => {
        if (0 !== yF.size) return FF.map((FF => {
          var LF;
          return null !== (LF = yF.get(FF.name)) && void 0 !== LF ? LF : null
        }))
      }), [FF, yF])
    }
    var QF = yF(1343);
    const MF = (0, EF.memo)((function(FF) {
      let {
        people: LF,
        onShown: yF,
        onStills: HF
      } = FF;
      const NF = (0, EF.useRef)(null),
        rF = (0, EF.useRef)(yF);
      rF.current = yF;
      const AF = (0, EF.useRef)(!1),
        JF = (0, EF.useRef)(null),
        GF = LF.map((FF => Object.entries((0, VF.j)(FF.cosmetics)))),
        eF = JSON.stringify(GF),
        bF = (0, EF.useMemo)((() => {
          const FF = GF.map(((FF, LF) => ({
            cosmetics: FF,
            size: 0 === LF ? uF.g : uF.i,
            xI: null,
            animation: ZF.l,
            lift: uF.e
          })));
          return {
            figures: FF,
            shown: FF.map((() => !0)),
            onDrawn: () => {
              var FF, LF;
              AF.current = !0, null === (FF = JF.current) || void 0 === FF || FF.drawn(), null === (LF = rF.current) || void 0 === LF || LF.call(rF, !0)
            }
          }
        }), [eF]),
        MF = void 0 !== HF,
        wF = vF(LF, !MF),
        aF = (0, EF.useMemo)((() => void 0 === wF ? bF : {
          ...bF,
          emotes: wF
        }), [bF, wF]);
      return (0, pF.b)(NF, UF.f, aF), (0, EF.useEffect)((() => {
        var FF;
        AF.current = !1, null === (FF = rF.current) || void 0 === FF || FF.call(rF, !1)
      }), [bF]), (0, EF.useEffect)((() => {
        if (!MF) return;
        const FF = new CF(NF.current, LF, HF);
        return AF.current && FF.drawn(), JF.current = FF, () => {
          FF.stop(), JF.current = null
        }
      }), [MF, eF]), (0, QF.jsx)("div", {
        className: "PartyStripFigures",
        ref: NF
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