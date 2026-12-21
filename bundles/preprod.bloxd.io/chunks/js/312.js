export const id = 312;
export const ids = [312];
export const modules = {
  41639: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      PartyStripFigures: () => TE
    });
    var uE = XE(86),
      OE = XE(7212),
      pE = XE(38912),
      lE = XE(41642),
      UE = XE(41655),
      DE = XE(7205),
      qE = XE(41116),
      CE = XE(41125),
      IE = XE(7210);

    function cE(EE) {
      return (0, qE.b)(EE)
    }
    class LE {
      constructor(EE, mE, XE) {
        this.container = EE, this.onDone = XE, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.KI = () => {
          this.frame++;
          let EE = !1,
            mE = 0;
          if (this.keys.forEach(((XE, uE) => {
              var OE;
              if (void 0 !== IE.e.current().still(XE)) return;
              mE++;
              const pE = function(EE, mE, XE) {
                const uE = EE.getBoundingClientRect(),
                  OE = uE.left + mE * uE.width / XE,
                  pE = uE.left + (mE + 1) * uE.width / XE,
                  lE = (OE + pE) / 2;
                let UE = null;
                for (const eE of EE.querySelectorAll("canvas")) {
                  const EE = eE.getBoundingClientRect();
                  "hidden" === eE.style.visibility || 0 === EE.width || lE < EE.left || lE >= EE.right || (null === UE || Math.abs(EE.left + EE.width / 2 - lE) < Math.abs(UE.rect.left + UE.rect.width / 2 - lE)) && (UE = {
                    canvas: eE,
                    rect: EE
                  })
                }
                if (null === UE) return null;
                const {
                  canvas: DE,
                  rect: qE
                } = UE, CE = DE.width / qE.width, IE = Math.max(qE.top, uE.top), cE = Math.min(qE.bottom, uE.bottom), LE = Math.round((Math.max(qE.left, OE) - qE.left) * CE), ME = Math.round((IE - qE.top) * CE);
                return {
                  canvas: DE,
                  x: LE,
                  y: ME,
                  width: Math.round((Math.min(qE.right, pE) - qE.left) * CE) - LE,
                  height: Math.round((cE - qE.top) * CE) - ME
                }
              }(this.container, uE, this.keys.length);
              if (null === pE) return void this.shownSince.delete(uE);
              const lE = null !== (OE = this.shownSince.get(uE)) && void 0 !== OE ? OE : this.frame;
              if (this.shownSince.set(uE, lE), EE || this.frame - lE < 20) return;
              EE = !0;
              const UE = (0, CE.i)(pE);
              null !== UE ? (IE.e.keep(XE, UE), mE--) : this.shownSince.set(uE, this.frame)
            })), 0 === mE) return this.stop(), void this.onDone();
          this.cancelFrame = cE(this.KI)
        }, this.keys = (0, IE.d)(mE), this.endAfter(6e4), this.cancelFrame = cE(this.KI)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(EE) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), EE))
      }
    }
    var ME = XE(4586),
      eE = XE(3291),
      AE = XE(460),
      PE = XE(4955);

    function oE(EE, mE) {
      const [XE, OE] = (0, uE.useState)(new Map), pE = (0, uE.useRef)(EE);
      pE.current = EE;
      const lE = JSON.stringify(EE.map((EE => EE.name)));
      return (0, uE.useEffect)((() => {
        const EE = pE.current.map((EE => EE.name)).filter((EE => "" !== EE));
        if (!mE || 0 === EE.length) return;
        const XE = new Set,
          uE = (EE, mE) => {
            const uE = setTimeout((() => {
              XE.delete(uE), mE()
            }), EE);
            XE.add(uE)
          },
          lE = EE => {
            uE(2e4 + 2e4 * Math.random(), (() => {
              const mE = pE.current.find((mE => mE.name === EE));
              if (void 0 === mE) return;
              if (document.hidden) return void lE(EE);
              const XE = (0, AE.Lb)(function(EE) {
                const mE = (0, ME.j)(EE.cosmetics.emote);
                return mE.length > 0 ? mE : eE.h
              }(mE));
              OE((mE => new Map(mE).set(EE, XE))), uE((0, PE.e)(XE) + 250, (() => {
                OE((mE => {
                  const XE = new Map(mE);
                  return XE.delete(EE), XE
                })), lE(EE)
              }))
            }))
          };
        for (const mE of EE) lE(mE);
        return () => {
          for (const EE of XE) clearTimeout(EE);
          OE(new Map)
        }
      }), [mE, lE]), (0, uE.useMemo)((() => {
        if (0 !== XE.size) return EE.map((EE => {
          var mE;
          return null !== (mE = XE.get(EE.name)) && void 0 !== mE ? mE : null
        }))
      }), [EE, XE])
    }
    var JE = XE(1412);
    const TE = (0, uE.memo)((function(EE) {
      let {
        people: mE,
        onShown: XE,
        onStills: qE
      } = EE;
      const CE = (0, uE.useRef)(null),
        IE = (0, uE.useRef)(XE);
      IE.current = XE;
      const cE = (0, uE.useRef)(!1),
        ME = (0, uE.useRef)(null),
        eE = mE.map((EE => Object.entries((0, OE.k)(EE.cosmetics)))),
        AE = JSON.stringify(eE),
        PE = (0, uE.useMemo)((() => {
          const EE = eE.map(((EE, mE) => ({
            cosmetics: EE,
            size: 0 === mE ? DE.d : DE.g,
            bK: null,
            animation: lE.i,
            lift: DE.b
          })));
          return {
            figures: EE,
            shown: EE.map((() => !0)),
            onDrawn: () => {
              var EE, mE;
              cE.current = !0, null === (EE = ME.current) || void 0 === EE || EE.drawn(), null === (mE = IE.current) || void 0 === mE || mE.call(IE, !0)
            }
          }
        }), [AE]),
        TE = void 0 !== qE,
        yE = oE(mE, !TE),
        bE = (0, uE.useMemo)((() => void 0 === yE ? PE : {
          ...PE,
          emotes: yE
        }), [PE, yE]);
      return (0, UE.c)(CE, pE.g, bE), (0, uE.useEffect)((() => {
        var EE;
        cE.current = !1, null === (EE = IE.current) || void 0 === EE || EE.call(IE, !1)
      }), [PE]), (0, uE.useEffect)((() => {
        if (!TE) return;
        const EE = new LE(CE.current, mE, qE);
        return cE.current && EE.drawn(), ME.current = EE, () => {
          EE.stop(), ME.current = null
        }
      }), [TE, AE]), (0, JE.jsx)("div", {
        className: "PartyStripFigures",
        ref: CE
      })
    }))
  },
  41655: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE
    });
    var uE = XE(86),
      OE = XE(5680);

    function pE(EE, mE, XE) {
      const pE = (0, uE.useRef)(null),
        {
          width: lE,
          height: UE
        } = (0, OE.d)(EE);
      (0, uE.useEffect)((() => {
        const XE = mE(EE.current);
        return pE.current = XE, () => {
          XE.close(), pE.current = null
        }
      }), [EE, mE]), (0, uE.useEffect)((() => {
        lE <= 0 || UE <= 0 || pE.current.resize(lE, UE)
      }), [lE, UE]), (0, uE.useEffect)((() => {
        pE.current.show(XE)
      }), [XE])
    }
  },
  41642: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => cE,
      e: () => IE,
      i: () => DE
    });
    var uE = XE(41651),
      OE = XE(41649);

    function pE(EE, mE) {
      let [XE, uE, OE] = EE;
      return [0, .5, 1].map((EE => ({
        timeFraction: EE,
        rotation: {
          Ep: "catmull-rom-spline",
          point: [XE, uE, OE + (.5 === EE ? mE : 0)]
        }
      })))
    }

    function lE(EE, mE, XE) {
      return {
        rO: 3200,
        loop: !0,
        dO: {
          Root: {
            timeline: [0, .5, 1].map((EE => ({
              timeFraction: EE,
              position: {
                Ep: "catmull-rom-spline",
                point: [0, .5 === EE ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((EE => ({
              timeFraction: EE,
              rotation: {
                Ep: "catmull-rom-spline",
                point: [0, .25 === EE ? .12 : .75 === EE ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: pE(EE, XE)
          },
          ArmRightMesh: {
            timeline: pE(mE, -XE)
          }
        }
      }
    }
    const UE = lE([0, 0, 0], [0, 0, 0], .07),
      DE = (0, OE.d)((0, uE.b)(UE), "mobIdle"),
      qE = lE([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      CE = lE([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      IE = (0, OE.d)((0, uE.b)(qE), "gunReady"),
      cE = (0, OE.d)((0, uE.b)(CE), "gunAimed")
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);