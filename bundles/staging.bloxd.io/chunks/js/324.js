export const id = 324;
export const ids = [324];
export const modules = {
  42692: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      PartyStripFigures: () => Iw
    });
    var sw = xw(66),
      Kw = xw(7809),
      ow = xw(39971),
      vw = xw(42700),
      Ow = xw(42713),
      Ww = xw(7800),
      Sw = xw(42121),
      Cw = xw(42130),
      Hw = xw(7807);

    function bw(ww) {
      return (0, Sw.d)(ww)
    }
    class mw {
      constructor(ww, dw, xw) {
        this.container = ww, this.onDone = xw, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.rb = () => {
          this.frame++;
          let ww = !1,
            dw = 0;
          if (this.keys.forEach(((xw, sw) => {
              var Kw;
              if (void 0 !== Hw.f.current().still(xw)) return;
              dw++;
              const ow = function(ww, dw, xw) {
                const sw = ww.getBoundingClientRect(),
                  Kw = sw.left + dw * sw.width / xw,
                  ow = sw.left + (dw + 1) * sw.width / xw,
                  vw = (Kw + ow) / 2;
                let Ow = null;
                for (const Yw of ww.querySelectorAll("canvas")) {
                  const ww = Yw.getBoundingClientRect();
                  "hidden" === Yw.style.visibility || 0 === ww.width || vw < ww.left || vw >= ww.right || (null === Ow || Math.abs(ww.left + ww.width / 2 - vw) < Math.abs(Ow.rect.left + Ow.rect.width / 2 - vw)) && (Ow = {
                    canvas: Yw,
                    rect: ww
                  })
                }
                if (null === Ow) return null;
                const {
                  canvas: Ww,
                  rect: Sw
                } = Ow, Cw = Ww.width / Sw.width, Hw = Math.max(Sw.top, sw.top), bw = Math.min(Sw.bottom, sw.bottom), mw = Math.round((Math.max(Sw.left, Kw) - Sw.left) * Cw), Dw = Math.round((Hw - Sw.top) * Cw);
                return {
                  canvas: Ww,
                  x: mw,
                  y: Dw,
                  width: Math.round((Math.min(Sw.right, ow) - Sw.left) * Cw) - mw,
                  height: Math.round((bw - Sw.top) * Cw) - Dw
                }
              }(this.container, sw, this.keys.length);
              if (null === ow) return void this.shownSince.delete(sw);
              const vw = null !== (Kw = this.shownSince.get(sw)) && void 0 !== Kw ? Kw : this.frame;
              if (this.shownSince.set(sw, vw), ww || this.frame - vw < 20) return;
              ww = !0;
              const Ow = (0, Cw.g)(ow);
              null !== Ow ? (Hw.f.keep(xw, Ow), dw--) : this.shownSince.set(sw, this.frame)
            })), 0 === dw) return this.stop(), void this.onDone();
          this.cancelFrame = bw(this.rb)
        }, this.keys = (0, Hw.c)(dw), this.endAfter(6e4), this.cancelFrame = bw(this.rb)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(ww) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), ww))
      }
    }
    var Dw = xw(5363),
      Yw = xw(3777),
      tw = xw(161),
      Mw = xw(5668);

    function nw(ww, dw) {
      const [xw, Kw] = (0, sw.useState)(new Map), ow = (0, sw.useRef)(ww);
      ow.current = ww;
      const vw = JSON.stringify(ww.map((ww => ww.name)));
      return (0, sw.useEffect)((() => {
        const ww = ow.current.map((ww => ww.name)).filter((ww => "" !== ww));
        if (!dw || 0 === ww.length) return;
        const xw = new Set,
          sw = (ww, dw) => {
            const sw = setTimeout((() => {
              xw.delete(sw), dw()
            }), ww);
            xw.add(sw)
          },
          vw = ww => {
            sw(2e4 + 2e4 * Math.random(), (() => {
              const dw = ow.current.find((dw => dw.name === ww));
              if (void 0 === dw) return;
              if (document.hidden) return void vw(ww);
              const xw = (0, tw.Rb)(function(ww) {
                const dw = (0, Dw.i)(ww.cosmetics.emote);
                return dw.length > 0 ? dw : Yw.c
              }(dw));
              Kw((dw => new Map(dw).set(ww, xw))), sw((0, Mw.e)(xw) + 250, (() => {
                Kw((dw => {
                  const xw = new Map(dw);
                  return xw.delete(ww), xw
                })), vw(ww)
              }))
            }))
          };
        for (const dw of ww) vw(dw);
        return () => {
          for (const ww of xw) clearTimeout(ww);
          Kw(new Map)
        }
      }), [dw, vw]), (0, sw.useMemo)((() => {
        if (0 !== xw.size) return ww.map((ww => {
          var dw;
          return null !== (dw = xw.get(ww.name)) && void 0 !== dw ? dw : null
        }))
      }), [ww, xw])
    }
    var Vw = xw(1446);
    const Iw = (0, sw.memo)((function(ww) {
      let {
        people: dw,
        onShown: xw,
        onStills: Sw
      } = ww;
      const Cw = (0, sw.useRef)(null),
        Hw = (0, sw.useRef)(xw);
      Hw.current = xw;
      const bw = (0, sw.useRef)(!1),
        Dw = (0, sw.useRef)(null),
        Yw = dw.map((ww => Object.entries((0, Kw.q)(ww.cosmetics)))),
        tw = JSON.stringify(Yw),
        Mw = (0, sw.useMemo)((() => {
          const ww = Yw.map(((ww, dw) => ({
            cosmetics: ww,
            size: 0 === dw ? Ww.f : Ww.g,
            HJ: null,
            animation: vw.j,
            lift: Ww.c
          })));
          return {
            figures: ww,
            shown: ww.map((() => !0)),
            onDrawn: () => {
              var ww, dw;
              bw.current = !0, null === (ww = Dw.current) || void 0 === ww || ww.drawn(), null === (dw = Hw.current) || void 0 === dw || dw.call(Hw, !0)
            }
          }
        }), [tw]),
        Iw = void 0 !== Sw,
        Nw = nw(dw, !Iw),
        Pw = (0, sw.useMemo)((() => void 0 === Nw ? Mw : {
          ...Mw,
          emotes: Nw
        }), [Mw, Nw]);
      return (0, Ow.e)(Cw, ow.h, Pw), (0, sw.useEffect)((() => {
        var ww;
        bw.current = !1, null === (ww = Hw.current) || void 0 === ww || ww.call(Hw, !1)
      }), [Mw]), (0, sw.useEffect)((() => {
        if (!Iw) return;
        const ww = new mw(Cw.current, dw, Sw);
        return bw.current && ww.drawn(), Dw.current = ww, () => {
          ww.stop(), Dw.current = null
        }
      }), [Iw, tw]), (0, Vw.jsx)("div", {
        className: "PartyStripFigures",
        ref: Cw
      })
    }))
  },
  42713: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow
    });
    var sw = xw(66),
      Kw = xw(6307);

    function ow(ww, dw, xw) {
      const ow = (0, sw.useRef)(null),
        {
          width: vw,
          height: Ow
        } = (0, Kw.c)(ww);
      (0, sw.useEffect)((() => {
        const xw = dw(ww.current);
        return ow.current = xw, () => {
          xw.close(), ow.current = null
        }
      }), [ww, dw]), (0, sw.useEffect)((() => {
        vw <= 0 || Ow <= 0 || ow.current.resize(vw, Ow)
      }), [vw, Ow]), (0, sw.useEffect)((() => {
        ow.current.show(xw)
      }), [xw])
    }
  },
  42700: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw,
      f: () => Hw,
      j: () => Ww
    });
    var sw = xw(42707),
      Kw = xw(42702);

    function ow(ww, dw) {
      let [xw, sw, Kw] = ww;
      return [0, .5, 1].map((ww => ({
        timeFraction: ww,
        rotation: {
          xK: "catmull-rom-spline",
          point: [xw, sw, Kw + (.5 === ww ? dw : 0)]
        }
      })))
    }

    function vw(ww, dw, xw) {
      return {
        Bs: 3200,
        loop: !0,
        gs: {
          Root: {
            timeline: [0, .5, 1].map((ww => ({
              timeFraction: ww,
              position: {
                xK: "catmull-rom-spline",
                point: [0, .5 === ww ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ww => ({
              timeFraction: ww,
              rotation: {
                xK: "catmull-rom-spline",
                point: [0, .25 === ww ? .12 : .75 === ww ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ow(ww, xw)
          },
          ArmRightMesh: {
            timeline: ow(dw, -xw)
          }
        }
      }
    }
    const Ow = vw([0, 0, 0], [0, 0, 0], .07),
      Ww = (0, Kw.c)((0, sw.b)(Ow), "mobIdle"),
      Sw = vw([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Cw = vw([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Hw = (0, Kw.c)((0, sw.b)(Sw), "gunReady"),
      bw = (0, Kw.c)((0, sw.b)(Cw), "gunAimed")
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);