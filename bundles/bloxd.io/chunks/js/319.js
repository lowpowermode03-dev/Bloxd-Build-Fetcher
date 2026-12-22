export const id = 319;
export const ids = [319];
export const modules = {
  42035: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      PartyStripFigures: () => zI
    });
    var AI = eI(73),
      XI = eI(7023),
      aI = eI(39272),
      KI = eI(42041),
      SI = eI(42058),
      fI = eI(7013),
      GI = eI(41471),
      uI = eI(41480),
      yI = eI(7019);

    function TI(II) {
      return (0, GI.c)(II)
    }
    class HI {
      constructor(II, LI, eI) {
        this.container = II, this.onDone = eI, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.gy = () => {
          this.frame++;
          let II = !1,
            LI = 0;
          if (this.keys.forEach(((eI, AI) => {
              var XI;
              if (void 0 !== yI.h.current().still(eI)) return;
              LI++;
              const aI = function(II, LI, eI) {
                const AI = II.getBoundingClientRect(),
                  XI = AI.left + LI * AI.width / eI,
                  aI = AI.left + (LI + 1) * AI.width / eI,
                  KI = (XI + aI) / 2;
                let SI = null;
                for (const cI of II.querySelectorAll("canvas")) {
                  const II = cI.getBoundingClientRect();
                  "hidden" === cI.style.visibility || 0 === II.width || KI < II.left || KI >= II.right || (null === SI || Math.abs(II.left + II.width / 2 - KI) < Math.abs(SI.rect.left + SI.rect.width / 2 - KI)) && (SI = {
                    canvas: cI,
                    rect: II
                  })
                }
                if (null === SI) return null;
                const {
                  canvas: fI,
                  rect: GI
                } = SI, uI = fI.width / GI.width, yI = Math.max(GI.top, AI.top), TI = Math.min(GI.bottom, AI.bottom), HI = Math.round((Math.max(GI.left, XI) - GI.left) * uI), vI = Math.round((yI - GI.top) * uI);
                return {
                  canvas: fI,
                  x: HI,
                  y: vI,
                  width: Math.round((Math.min(GI.right, aI) - GI.left) * uI) - HI,
                  height: Math.round((TI - GI.top) * uI) - vI
                }
              }(this.container, AI, this.keys.length);
              if (null === aI) return void this.shownSince.delete(AI);
              const KI = null !== (XI = this.shownSince.get(AI)) && void 0 !== XI ? XI : this.frame;
              if (this.shownSince.set(AI, KI), II || this.frame - KI < 20) return;
              II = !0;
              const SI = (0, uI.j)(aI);
              null !== SI ? (yI.h.keep(eI, SI), LI--) : this.shownSince.set(AI, this.frame)
            })), 0 === LI) return this.stop(), void this.onDone();
          this.cancelFrame = TI(this.gy)
        }, this.keys = (0, yI.d)(LI), this.endAfter(6e4), this.cancelFrame = TI(this.gy)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(II) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), II))
      }
    }
    var vI = eI(4503),
      cI = eI(3202),
      JI = eI(441),
      BI = eI(4856);

    function hI(II, LI) {
      const [eI, XI] = (0, AI.useState)(new Map), aI = (0, AI.useRef)(II);
      aI.current = II;
      const KI = JSON.stringify(II.map((II => II.name)));
      return (0, AI.useEffect)((() => {
        const II = aI.current.map((II => II.name)).filter((II => "" !== II));
        if (!LI || 0 === II.length) return;
        const eI = new Set,
          AI = (II, LI) => {
            const AI = setTimeout((() => {
              eI.delete(AI), LI()
            }), II);
            eI.add(AI)
          },
          KI = II => {
            AI(2e4 + 2e4 * Math.random(), (() => {
              const LI = aI.current.find((LI => LI.name === II));
              if (void 0 === LI) return;
              if (document.hidden) return void KI(II);
              const eI = (0, JI.$b)(function(II) {
                const LI = (0, vI.i)(II.cosmetics.emote);
                return LI.length > 0 ? LI : cI.g
              }(LI));
              XI((LI => new Map(LI).set(II, eI))), AI((0, BI.d)(eI) + 250, (() => {
                XI((LI => {
                  const eI = new Map(LI);
                  return eI.delete(II), eI
                })), KI(II)
              }))
            }))
          };
        for (const LI of II) KI(LI);
        return () => {
          for (const II of eI) clearTimeout(II);
          XI(new Map)
        }
      }), [LI, KI]), (0, AI.useMemo)((() => {
        if (0 !== eI.size) return II.map((II => {
          var LI;
          return null !== (LI = eI.get(II.name)) && void 0 !== LI ? LI : null
        }))
      }), [II, eI])
    }
    var pI = eI(1336);
    const zI = (0, AI.memo)((function(II) {
      let {
        people: LI,
        onShown: eI,
        onStills: GI
      } = II;
      const uI = (0, AI.useRef)(null),
        yI = (0, AI.useRef)(eI);
      yI.current = eI;
      const TI = (0, AI.useRef)(!1),
        vI = (0, AI.useRef)(null),
        cI = LI.map((II => Object.entries((0, XI.q)(II.cosmetics)))),
        JI = JSON.stringify(cI),
        BI = (0, AI.useMemo)((() => {
          const II = cI.map(((II, LI) => ({
            cosmetics: II,
            size: 0 === LI ? fI.f : fI.j,
            vF: null,
            animation: KI.j,
            lift: fI.e
          })));
          return {
            figures: II,
            shown: II.map((() => !0)),
            onDrawn: () => {
              var II, LI;
              TI.current = !0, null === (II = vI.current) || void 0 === II || II.drawn(), null === (LI = yI.current) || void 0 === LI || LI.call(yI, !0)
            }
          }
        }), [JI]),
        zI = void 0 !== GI,
        dI = hI(LI, !zI),
        CI = (0, AI.useMemo)((() => void 0 === dI ? BI : {
          ...BI,
          emotes: dI
        }), [BI, dI]);
      return (0, SI.e)(uI, aI.e, CI), (0, AI.useEffect)((() => {
        var II;
        TI.current = !1, null === (II = yI.current) || void 0 === II || II.call(yI, !1)
      }), [BI]), (0, AI.useEffect)((() => {
        if (!zI) return;
        const II = new HI(uI.current, LI, GI);
        return TI.current && II.drawn(), vI.current = II, () => {
          II.stop(), vI.current = null
        }
      }), [zI, JI]), (0, pI.jsx)("div", {
        className: "PartyStripFigures",
        ref: uI
      })
    }))
  },
  42058: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(73),
      XI = eI(5594);

    function aI(II, LI, eI) {
      const aI = (0, AI.useRef)(null),
        {
          width: KI,
          height: SI
        } = (0, XI.c)(II);
      (0, AI.useEffect)((() => {
        const eI = LI(II.current);
        return aI.current = eI, () => {
          eI.close(), aI.current = null
        }
      }), [II, LI]), (0, AI.useEffect)((() => {
        KI <= 0 || SI <= 0 || aI.current.resize(KI, SI)
      }), [KI, SI]), (0, AI.useEffect)((() => {
        aI.current.show(eI)
      }), [eI])
    }
  },
  42041: (II, LI, eI) => {
    eI.d(LI, {
      c: () => TI,
      g: () => yI,
      j: () => fI
    });
    var AI = eI(42056),
      XI = eI(42047);

    function aI(II, LI) {
      let [eI, AI, XI] = II;
      return [0, .5, 1].map((II => ({
        timeFraction: II,
        rotation: {
          Da: "catmull-rom-spline",
          point: [eI, AI, XI + (.5 === II ? LI : 0)]
        }
      })))
    }

    function KI(II, LI, eI) {
      return {
        sa: 3200,
        loop: !0,
        Fa: {
          Root: {
            timeline: [0, .5, 1].map((II => ({
              timeFraction: II,
              position: {
                Da: "catmull-rom-spline",
                point: [0, .5 === II ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((II => ({
              timeFraction: II,
              rotation: {
                Da: "catmull-rom-spline",
                point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: aI(II, eI)
          },
          ArmRightMesh: {
            timeline: aI(LI, -eI)
          }
        }
      }
    }
    const SI = KI([0, 0, 0], [0, 0, 0], .07),
      fI = (0, XI.d)((0, AI.e)(SI), "mobIdle"),
      GI = KI([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      uI = KI([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      yI = (0, XI.d)((0, AI.e)(GI), "gunReady"),
      TI = (0, XI.d)((0, AI.e)(uI), "gunAimed")
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);