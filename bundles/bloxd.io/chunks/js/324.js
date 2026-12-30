export const id = 324;
export const ids = [324];
export const modules = {
  42961: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      PartyStripFigures: () => pm
    });
    var dm = Um(50),
      xm = Um(7828),
      Am = Um(40125),
      Dm = Um(42969),
      Bm = Um(42991),
      Pm = Um(7819),
      Lm = Um(42356),
      Fm = Um(42369),
      hm = Um(7824);

    function bm(mm) {
      return (0, Lm.e)(mm)
    }
    class am {
      constructor(mm, Hm, Um) {
        this.container = mm, this.onDone = Um, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Rb = () => {
          this.frame++;
          let mm = !1,
            Hm = 0;
          if (this.keys.forEach(((Um, dm) => {
              var xm;
              if (void 0 !== hm.f.current().still(Um)) return;
              Hm++;
              const Am = function(mm, Hm, Um) {
                const dm = mm.getBoundingClientRect(),
                  xm = dm.left + Hm * dm.width / Um,
                  Am = dm.left + (Hm + 1) * dm.width / Um,
                  Dm = (xm + Am) / 2;
                let Bm = null;
                for (const Rm of mm.querySelectorAll("canvas")) {
                  const mm = Rm.getBoundingClientRect();
                  "hidden" === Rm.style.visibility || 0 === mm.width || Dm < mm.left || Dm >= mm.right || (null === Bm || Math.abs(mm.left + mm.width / 2 - Dm) < Math.abs(Bm.rect.left + Bm.rect.width / 2 - Dm)) && (Bm = {
                    canvas: Rm,
                    rect: mm
                  })
                }
                if (null === Bm) return null;
                const {
                  canvas: Pm,
                  rect: Lm
                } = Bm, Fm = Pm.width / Lm.width, hm = Math.max(Lm.top, dm.top), bm = Math.min(Lm.bottom, dm.bottom), am = Math.round((Math.max(Lm.left, xm) - Lm.left) * Fm), km = Math.round((hm - Lm.top) * Fm);
                return {
                  canvas: Pm,
                  x: am,
                  y: km,
                  width: Math.round((Math.min(Lm.right, Am) - Lm.left) * Fm) - am,
                  height: Math.round((bm - Lm.top) * Fm) - km
                }
              }(this.container, dm, this.keys.length);
              if (null === Am) return void this.shownSince.delete(dm);
              const Dm = null !== (xm = this.shownSince.get(dm)) && void 0 !== xm ? xm : this.frame;
              if (this.shownSince.set(dm, Dm), mm || this.frame - Dm < 20) return;
              mm = !0;
              const Bm = (0, Fm.j)(Am);
              null !== Bm ? (hm.f.keep(Um, Bm), Hm--) : this.shownSince.set(dm, this.frame)
            })), 0 === Hm) return this.stop(), void this.onDone();
          this.cancelFrame = bm(this.Rb)
        }, this.keys = (0, hm.b)(Hm), this.endAfter(6e4), this.cancelFrame = bm(this.Rb)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(mm) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), mm))
      }
    }
    var km = Um(5303),
      Rm = Um(3750),
      lm = Um(151),
      Im = Um(5648);

    function Nm(mm, Hm) {
      const [Um, xm] = (0, dm.useState)(new Map), Am = (0, dm.useRef)(mm);
      Am.current = mm;
      const Dm = JSON.stringify(mm.map((mm => mm.name)));
      return (0, dm.useEffect)((() => {
        const mm = Am.current.map((mm => mm.name)).filter((mm => "" !== mm));
        if (!Hm || 0 === mm.length) return;
        const Um = new Set,
          dm = (mm, Hm) => {
            const dm = setTimeout((() => {
              Um.delete(dm), Hm()
            }), mm);
            Um.add(dm)
          },
          Dm = mm => {
            dm(2e4 + 2e4 * Math.random(), (() => {
              const Hm = Am.current.find((Hm => Hm.name === mm));
              if (void 0 === Hm) return;
              if (document.hidden) return void Dm(mm);
              const Um = (0, lm.Rb)(function(mm) {
                const Hm = (0, km.h)(mm.cosmetics.emote);
                return Hm.length > 0 ? Hm : Rm.e
              }(Hm));
              xm((Hm => new Map(Hm).set(mm, Um))), dm((0, Im.e)(Um) + 250, (() => {
                xm((Hm => {
                  const Um = new Map(Hm);
                  return Um.delete(mm), Um
                })), Dm(mm)
              }))
            }))
          };
        for (const Hm of mm) Dm(Hm);
        return () => {
          for (const mm of Um) clearTimeout(mm);
          xm(new Map)
        }
      }), [Hm, Dm]), (0, dm.useMemo)((() => {
        if (0 !== Um.size) return mm.map((mm => {
          var Hm;
          return null !== (Hm = Um.get(mm.name)) && void 0 !== Hm ? Hm : null
        }))
      }), [mm, Um])
    }
    var sm = Um(1361);
    const pm = (0, dm.memo)((function(mm) {
      let {
        people: Hm,
        onShown: Um,
        onStills: Lm
      } = mm;
      const Fm = (0, dm.useRef)(null),
        hm = (0, dm.useRef)(Um);
      hm.current = Um;
      const bm = (0, dm.useRef)(!1),
        km = (0, dm.useRef)(null),
        Rm = Hm.map((mm => Object.entries((0, xm.j)(mm.cosmetics)))),
        lm = JSON.stringify(Rm),
        Im = (0, dm.useMemo)((() => {
          const mm = Rm.map(((mm, Hm) => ({
            cosmetics: mm,
            size: 0 === Hm ? Pm.e : Pm.f,
            nZ: null,
            animation: Dm.i,
            lift: Pm.c
          })));
          return {
            figures: mm,
            shown: mm.map((() => !0)),
            onDrawn: () => {
              var mm, Hm;
              bm.current = !0, null === (mm = km.current) || void 0 === mm || mm.drawn(), null === (Hm = hm.current) || void 0 === Hm || Hm.call(hm, !0)
            }
          }
        }), [lm]),
        pm = void 0 !== Lm,
        Mm = Nm(Hm, !pm),
        Km = (0, dm.useMemo)((() => void 0 === Mm ? Im : {
          ...Im,
          emotes: Mm
        }), [Im, Mm]);
      return (0, Bm.b)(Fm, Am.e, Km), (0, dm.useEffect)((() => {
        var mm;
        bm.current = !1, null === (mm = hm.current) || void 0 === mm || mm.call(hm, !1)
      }), [Im]), (0, dm.useEffect)((() => {
        if (!pm) return;
        const mm = new am(Fm.current, Hm, Lm);
        return bm.current && mm.drawn(), km.current = mm, () => {
          mm.stop(), km.current = null
        }
      }), [pm, lm]), (0, sm.jsx)("div", {
        className: "PartyStripFigures",
        ref: Fm
      })
    }))
  },
  42991: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(50),
      xm = Um(6308);

    function Am(mm, Hm, Um) {
      const Am = (0, dm.useRef)(null),
        {
          width: Dm,
          height: Bm
        } = (0, xm.e)(mm);
      (0, dm.useEffect)((() => {
        const Um = Hm(mm.current);
        return Am.current = Um, () => {
          Um.close(), Am.current = null
        }
      }), [mm, Hm]), (0, dm.useEffect)((() => {
        Dm <= 0 || Bm <= 0 || Am.current.resize(Dm, Bm)
      }), [Dm, Bm]), (0, dm.useEffect)((() => {
        Am.current.show(Um)
      }), [Um])
    }
  },
  42969: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      g: () => hm,
      i: () => Pm
    });
    var dm = Um(42983),
      xm = Um(42975);

    function Am(mm, Hm) {
      let [Um, dm, xm] = mm;
      return [0, .5, 1].map((mm => ({
        timeFraction: mm,
        rotation: {
          ud: "catmull-rom-spline",
          point: [Um, dm, xm + (.5 === mm ? Hm : 0)]
        }
      })))
    }

    function Dm(mm, Hm, Um) {
      return {
        Cd: 3200,
        loop: !0,
        od: {
          Root: {
            timeline: [0, .5, 1].map((mm => ({
              timeFraction: mm,
              position: {
                ud: "catmull-rom-spline",
                point: [0, .5 === mm ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((mm => ({
              timeFraction: mm,
              rotation: {
                ud: "catmull-rom-spline",
                point: [0, .25 === mm ? .12 : .75 === mm ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Am(mm, Um)
          },
          ArmRightMesh: {
            timeline: Am(Hm, -Um)
          }
        }
      }
    }
    const Bm = Dm([0, 0, 0], [0, 0, 0], .07),
      Pm = (0, xm.c)((0, dm.d)(Bm), "mobIdle"),
      Lm = Dm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Fm = Dm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hm = (0, xm.c)((0, dm.d)(Lm), "gunReady"),
      bm = (0, xm.c)((0, dm.d)(Fm), "gunAimed")
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);