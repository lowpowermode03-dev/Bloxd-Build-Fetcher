export const id = 320;
export const ids = [320];
export const modules = {
  42138: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      PartyStripFigures: () => si
    });
    var ei = Ui(80),
      Ri = Ui(7465),
      Wi = Ui(39387),
      mi = Ui(42145),
      li = Ui(42167),
      Gi = Ui(7458),
      Ii = Ui(41589),
      vi = Ui(41600),
      Si = Ui(7462);

    function Pi(ii) {
      return (0, Ii.e)(ii)
    }
    class Di {
      constructor(ii, ui, Ui) {
        this.container = ii, this.onDone = Ui, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.xS = () => {
          this.frame++;
          let ii = !1,
            ui = 0;
          if (this.keys.forEach(((Ui, ei) => {
              var Ri;
              if (void 0 !== Si.e.current().still(Ui)) return;
              ui++;
              const Wi = function(ii, ui, Ui) {
                const ei = ii.getBoundingClientRect(),
                  Ri = ei.left + ui * ei.width / Ui,
                  Wi = ei.left + (ui + 1) * ei.width / Ui,
                  mi = (Ri + Wi) / 2;
                let li = null;
                for (const Xi of ii.querySelectorAll("canvas")) {
                  const ii = Xi.getBoundingClientRect();
                  "hidden" === Xi.style.visibility || 0 === ii.width || mi < ii.left || mi >= ii.right || (null === li || Math.abs(ii.left + ii.width / 2 - mi) < Math.abs(li.rect.left + li.rect.width / 2 - mi)) && (li = {
                    canvas: Xi,
                    rect: ii
                  })
                }
                if (null === li) return null;
                const {
                  canvas: Gi,
                  rect: Ii
                } = li, vi = Gi.width / Ii.width, Si = Math.max(Ii.top, ei.top), Pi = Math.min(Ii.bottom, ei.bottom), Di = Math.round((Math.max(Ii.left, Ri) - Ii.left) * vi), Zi = Math.round((Si - Ii.top) * vi);
                return {
                  canvas: Gi,
                  x: Di,
                  y: Zi,
                  width: Math.round((Math.min(Ii.right, Wi) - Ii.left) * vi) - Di,
                  height: Math.round((Pi - Ii.top) * vi) - Zi
                }
              }(this.container, ei, this.keys.length);
              if (null === Wi) return void this.shownSince.delete(ei);
              const mi = null !== (Ri = this.shownSince.get(ei)) && void 0 !== Ri ? Ri : this.frame;
              if (this.shownSince.set(ei, mi), ii || this.frame - mi < 20) return;
              ii = !0;
              const li = (0, vi.k)(Wi);
              null !== li ? (Si.e.keep(Ui, li), ui--) : this.shownSince.set(ei, this.frame)
            })), 0 === ui) return this.stop(), void this.onDone();
          this.cancelFrame = Pi(this.xS)
        }, this.keys = (0, Si.d)(ui), this.endAfter(6e4), this.cancelFrame = Pi(this.xS)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(ii) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), ii))
      }
    }
    var Zi = Ui(4893),
      Xi = Ui(3314),
      Qi = Ui(171),
      zi = Ui(5226);

    function Yi(ii, ui) {
      const [Ui, Ri] = (0, ei.useState)(new Map), Wi = (0, ei.useRef)(ii);
      Wi.current = ii;
      const mi = JSON.stringify(ii.map((ii => ii.name)));
      return (0, ei.useEffect)((() => {
        const ii = Wi.current.map((ii => ii.name)).filter((ii => "" !== ii));
        if (!ui || 0 === ii.length) return;
        const Ui = new Set,
          ei = (ii, ui) => {
            const ei = setTimeout((() => {
              Ui.delete(ei), ui()
            }), ii);
            Ui.add(ei)
          },
          mi = ii => {
            ei(2e4 + 2e4 * Math.random(), (() => {
              const ui = Wi.current.find((ui => ui.name === ii));
              if (void 0 === ui) return;
              if (document.hidden) return void mi(ii);
              const Ui = (0, Qi.Yb)(function(ii) {
                const ui = (0, Zi.j)(ii.cosmetics.emote);
                return ui.length > 0 ? ui : Xi.f
              }(ui));
              Ri((ui => new Map(ui).set(ii, Ui))), ei((0, zi.b)(Ui) + 250, (() => {
                Ri((ui => {
                  const Ui = new Map(ui);
                  return Ui.delete(ii), Ui
                })), mi(ii)
              }))
            }))
          };
        for (const ui of ii) mi(ui);
        return () => {
          for (const ii of Ui) clearTimeout(ii);
          Ri(new Map)
        }
      }), [ui, mi]), (0, ei.useMemo)((() => {
        if (0 !== Ui.size) return ii.map((ii => {
          var ui;
          return null !== (ui = Ui.get(ii.name)) && void 0 !== ui ? ui : null
        }))
      }), [ii, Ui])
    }
    var di = Ui(1366);
    const si = (0, ei.memo)((function(ii) {
      let {
        people: ui,
        onShown: Ui,
        onStills: Ii
      } = ii;
      const vi = (0, ei.useRef)(null),
        Si = (0, ei.useRef)(Ui);
      Si.current = Ui;
      const Pi = (0, ei.useRef)(!1),
        Zi = (0, ei.useRef)(null),
        Xi = ui.map((ii => Object.entries((0, Ri.l)(ii.cosmetics)))),
        Qi = JSON.stringify(Xi),
        zi = (0, ei.useMemo)((() => {
          const ii = Xi.map(((ii, ui) => ({
            cosmetics: ii,
            size: 0 === ui ? Gi.h : Gi.k,
            lH: null,
            animation: mi.j,
            lift: Gi.d
          })));
          return {
            figures: ii,
            shown: ii.map((() => !0)),
            onDrawn: () => {
              var ii, ui;
              Pi.current = !0, null === (ii = Zi.current) || void 0 === ii || ii.drawn(), null === (ui = Si.current) || void 0 === ui || ui.call(Si, !0)
            }
          }
        }), [Qi]),
        si = void 0 !== Ii,
        Oi = Yi(ui, !si),
        ti = (0, ei.useMemo)((() => void 0 === Oi ? zi : {
          ...zi,
          emotes: Oi
        }), [zi, Oi]);
      return (0, li.d)(vi, Wi.e, ti), (0, ei.useEffect)((() => {
        var ii;
        Pi.current = !1, null === (ii = Si.current) || void 0 === ii || ii.call(Si, !1)
      }), [zi]), (0, ei.useEffect)((() => {
        if (!si) return;
        const ii = new Di(vi.current, ui, Ii);
        return Pi.current && ii.drawn(), Zi.current = ii, () => {
          ii.stop(), Zi.current = null
        }
      }), [si, Qi]), (0, di.jsx)("div", {
        className: "PartyStripFigures",
        ref: vi
      })
    }))
  },
  42167: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = Ui(80),
      Ri = Ui(6035);

    function Wi(ii, ui, Ui) {
      const Wi = (0, ei.useRef)(null),
        {
          width: mi,
          height: li
        } = (0, Ri.b)(ii);
      (0, ei.useEffect)((() => {
        const Ui = ui(ii.current);
        return Wi.current = Ui, () => {
          Ui.close(), Wi.current = null
        }
      }), [ii, ui]), (0, ei.useEffect)((() => {
        mi <= 0 || li <= 0 || Wi.current.resize(mi, li)
      }), [mi, li]), (0, ei.useEffect)((() => {
        Wi.current.show(Ui)
      }), [Ui])
    }
  },
  42145: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi,
      f: () => Si,
      j: () => Gi
    });
    var ei = Ui(42159),
      Ri = Ui(42154);

    function Wi(ii, ui) {
      let [Ui, ei, Ri] = ii;
      return [0, .5, 1].map((ii => ({
        timeFraction: ii,
        rotation: {
          Fe: "catmull-rom-spline",
          point: [Ui, ei, Ri + (.5 === ii ? ui : 0)]
        }
      })))
    }

    function mi(ii, ui, Ui) {
      return {
        Ne: 3200,
        loop: !0,
        Ke: {
          Root: {
            timeline: [0, .5, 1].map((ii => ({
              timeFraction: ii,
              position: {
                Fe: "catmull-rom-spline",
                point: [0, .5 === ii ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ii => ({
              timeFraction: ii,
              rotation: {
                Fe: "catmull-rom-spline",
                point: [0, .25 === ii ? .12 : .75 === ii ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Wi(ii, Ui)
          },
          ArmRightMesh: {
            timeline: Wi(ui, -Ui)
          }
        }
      }
    }
    const li = mi([0, 0, 0], [0, 0, 0], .07),
      Gi = (0, Ri.d)((0, ei.d)(li), "mobIdle"),
      Ii = mi([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      vi = mi([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Si = (0, Ri.d)((0, ei.d)(Ii), "gunReady"),
      Pi = (0, Ri.d)((0, ei.d)(vi), "gunAimed")
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);