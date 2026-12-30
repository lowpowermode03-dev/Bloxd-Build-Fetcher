export const id = 326;
export const ids = [326];
export const modules = {
  42543: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      PartyStripFigures: () => Jm
    });
    var am = Qm(54),
      Xm = Qm(7844),
      Om = Qm(39832),
      nm = Qm(42546),
      gm = Qm(42559),
      Ym = Qm(7838),
      cm = Qm(41957),
      Km = Qm(41972),
      ym = Qm(7842);

    function em(mm) {
      return (0, cm.c)(mm)
    }
    class Fm {
      constructor(mm, xm, Qm) {
        this.container = mm, this.onDone = Qm, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Py = () => {
          this.frame++;
          let mm = !1,
            xm = 0;
          if (this.keys.forEach(((Qm, am) => {
              var Xm;
              if (void 0 !== ym.e.current().still(Qm)) return;
              xm++;
              const Om = function(mm, xm, Qm) {
                const am = mm.getBoundingClientRect(),
                  Xm = am.left + xm * am.width / Qm,
                  Om = am.left + (xm + 1) * am.width / Qm,
                  nm = (Xm + Om) / 2;
                let gm = null;
                for (const Vm of mm.querySelectorAll("canvas")) {
                  const mm = Vm.getBoundingClientRect();
                  "hidden" === Vm.style.visibility || 0 === mm.width || nm < mm.left || nm >= mm.right || (null === gm || Math.abs(mm.left + mm.width / 2 - nm) < Math.abs(gm.rect.left + gm.rect.width / 2 - nm)) && (gm = {
                    canvas: Vm,
                    rect: mm
                  })
                }
                if (null === gm) return null;
                const {
                  canvas: Ym,
                  rect: cm
                } = gm, Km = Ym.width / cm.width, ym = Math.max(cm.top, am.top), em = Math.min(cm.bottom, am.bottom), Fm = Math.round((Math.max(cm.left, Xm) - cm.left) * Km), bm = Math.round((ym - cm.top) * Km);
                return {
                  canvas: Ym,
                  x: Fm,
                  y: bm,
                  width: Math.round((Math.min(cm.right, Om) - cm.left) * Km) - Fm,
                  height: Math.round((em - cm.top) * Km) - bm
                }
              }(this.container, am, this.keys.length);
              if (null === Om) return void this.shownSince.delete(am);
              const nm = null !== (Xm = this.shownSince.get(am)) && void 0 !== Xm ? Xm : this.frame;
              if (this.shownSince.set(am, nm), mm || this.frame - nm < 20) return;
              mm = !0;
              const gm = (0, Km.i)(Om);
              null !== gm ? (ym.e.keep(Qm, gm), xm--) : this.shownSince.set(am, this.frame)
            })), 0 === xm) return this.stop(), void this.onDone();
          this.cancelFrame = em(this.Py)
        }, this.keys = (0, ym.c)(xm), this.endAfter(6e4), this.cancelFrame = em(this.Py)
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
    var bm = Qm(5470),
      Vm = Qm(3771),
      Dm = Qm(135),
      um = Qm(5824);

    function Pm(mm, xm) {
      const [Qm, Xm] = (0, am.useState)(new Map), Om = (0, am.useRef)(mm);
      Om.current = mm;
      const nm = JSON.stringify(mm.map((mm => mm.name)));
      return (0, am.useEffect)((() => {
        const mm = Om.current.map((mm => mm.name)).filter((mm => "" !== mm));
        if (!xm || 0 === mm.length) return;
        const Qm = new Set,
          am = (mm, xm) => {
            const am = setTimeout((() => {
              Qm.delete(am), xm()
            }), mm);
            Qm.add(am)
          },
          nm = mm => {
            am(2e4 + 2e4 * Math.random(), (() => {
              const xm = Om.current.find((xm => xm.name === mm));
              if (void 0 === xm) return;
              if (document.hidden) return void nm(mm);
              const Qm = (0, Dm.Jb)(function(mm) {
                const xm = (0, bm.f)(mm.cosmetics.emote);
                return xm.length > 0 ? xm : Vm.d
              }(xm));
              Xm((xm => new Map(xm).set(mm, Qm))), am((0, um.b)(Qm) + 250, (() => {
                Xm((xm => {
                  const Qm = new Map(xm);
                  return Qm.delete(mm), Qm
                })), nm(mm)
              }))
            }))
          };
        for (const xm of mm) nm(xm);
        return () => {
          for (const mm of Qm) clearTimeout(mm);
          Xm(new Map)
        }
      }), [xm, nm]), (0, am.useMemo)((() => {
        if (0 !== Qm.size) return mm.map((mm => {
          var xm;
          return null !== (xm = Qm.get(mm.name)) && void 0 !== xm ? xm : null
        }))
      }), [mm, Qm])
    }
    var tm = Qm(1375);
    const Jm = (0, am.memo)((function(mm) {
      let {
        people: xm,
        onShown: Qm,
        onStills: cm
      } = mm;
      const Km = (0, am.useRef)(null),
        ym = (0, am.useRef)(Qm);
      ym.current = Qm;
      const em = (0, am.useRef)(!1),
        bm = (0, am.useRef)(null),
        Vm = xm.map((mm => Object.entries((0, Xm.m)(mm.cosmetics)))),
        Dm = JSON.stringify(Vm),
        um = (0, am.useMemo)((() => {
          const mm = Vm.map(((mm, xm) => ({
            cosmetics: mm,
            size: 0 === xm ? Ym.f : Ym.h,
            nG: null,
            animation: nm.h,
            lift: Ym.d
          })));
          return {
            figures: mm,
            shown: mm.map((() => !0)),
            onDrawn: () => {
              var mm, xm;
              em.current = !0, null === (mm = bm.current) || void 0 === mm || mm.drawn(), null === (xm = ym.current) || void 0 === xm || xm.call(ym, !0)
            }
          }
        }), [Dm]),
        Jm = void 0 !== cm,
        Am = Pm(xm, !Jm),
        Zm = (0, am.useMemo)((() => void 0 === Am ? um : {
          ...um,
          emotes: Am
        }), [um, Am]);
      return (0, gm.b)(Km, Om.d, Zm), (0, am.useEffect)((() => {
        var mm;
        em.current = !1, null === (mm = ym.current) || void 0 === mm || mm.call(ym, !1)
      }), [um]), (0, am.useEffect)((() => {
        if (!Jm) return;
        const mm = new Fm(Km.current, xm, cm);
        return em.current && mm.drawn(), bm.current = mm, () => {
          mm.stop(), bm.current = null
        }
      }), [Jm, Dm]), (0, tm.jsx)("div", {
        className: "PartyStripFigures",
        ref: Km
      })
    }))
  },
  42559: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    var am = Qm(54),
      Xm = Qm(6397);

    function Om(mm, xm, Qm) {
      const Om = (0, am.useRef)(null),
        {
          width: nm,
          height: gm
        } = (0, Xm.d)(mm);
      (0, am.useEffect)((() => {
        const Qm = xm(mm.current);
        return Om.current = Qm, () => {
          Qm.close(), Om.current = null
        }
      }), [mm, xm]), (0, am.useEffect)((() => {
        nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
      }), [nm, gm]), (0, am.useEffect)((() => {
        Om.current.show(Qm)
      }), [Qm])
    }
  },
  42546: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      f: () => ym,
      h: () => Ym
    });
    var am = Qm(42556),
      Xm = Qm(42552);

    function Om(mm, xm) {
      let [Qm, am, Xm] = mm;
      return [0, .5, 1].map((mm => ({
        timeFraction: mm,
        rotation: {
          Bm: "catmull-rom-spline",
          point: [Qm, am, Xm + (.5 === mm ? xm : 0)]
        }
      })))
    }

    function nm(mm, xm, Qm) {
      return {
        Um: 3200,
        loop: !0,
        wm: {
          Root: {
            timeline: [0, .5, 1].map((mm => ({
              timeFraction: mm,
              position: {
                Bm: "catmull-rom-spline",
                point: [0, .5 === mm ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((mm => ({
              timeFraction: mm,
              rotation: {
                Bm: "catmull-rom-spline",
                point: [0, .25 === mm ? .12 : .75 === mm ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Om(mm, Qm)
          },
          ArmRightMesh: {
            timeline: Om(xm, -Qm)
          }
        }
      }
    }
    const gm = nm([0, 0, 0], [0, 0, 0], .07),
      Ym = (0, Xm.e)((0, am.b)(gm), "mobIdle"),
      cm = nm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Km = nm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      ym = (0, Xm.e)((0, am.b)(cm), "gunReady"),
      em = (0, Xm.e)((0, am.b)(Km), "gunAimed")
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);