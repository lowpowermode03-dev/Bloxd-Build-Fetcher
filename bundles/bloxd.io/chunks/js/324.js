export const id = 324;
export const ids = [324];
export const modules = {
  42638: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      PartyStripFigures: () => wh
    });
    var xh = Bh(52),
      Vh = Bh(7659),
      kh = Bh(39863),
      Oh = Bh(42646),
      vh = Bh(42665),
      Zh = Bh(7650),
      Rh = Bh(42027),
      nh = Bh(42041),
      oh = Bh(7655);

    function Wh(hh) {
      return (0, Rh.c)(hh)
    }
    class Th {
      constructor(hh, bh, Bh) {
        this.container = hh, this.onDone = Bh, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.pW = () => {
          this.frame++;
          let hh = !1,
            bh = 0;
          if (this.keys.forEach(((Bh, xh) => {
              var Vh;
              if (void 0 !== oh.e.current().still(Bh)) return;
              bh++;
              const kh = function(hh, bh, Bh) {
                const xh = hh.getBoundingClientRect(),
                  Vh = xh.left + bh * xh.width / Bh,
                  kh = xh.left + (bh + 1) * xh.width / Bh,
                  Oh = (Vh + kh) / 2;
                let vh = null;
                for (const th of hh.querySelectorAll("canvas")) {
                  const hh = th.getBoundingClientRect();
                  "hidden" === th.style.visibility || 0 === hh.width || Oh < hh.left || Oh >= hh.right || (null === vh || Math.abs(hh.left + hh.width / 2 - Oh) < Math.abs(vh.rect.left + vh.rect.width / 2 - Oh)) && (vh = {
                    canvas: th,
                    rect: hh
                  })
                }
                if (null === vh) return null;
                const {
                  canvas: Zh,
                  rect: Rh
                } = vh, nh = Zh.width / Rh.width, oh = Math.max(Rh.top, xh.top), Wh = Math.min(Rh.bottom, xh.bottom), Th = Math.round((Math.max(Rh.left, Vh) - Rh.left) * nh), Hh = Math.round((oh - Rh.top) * nh);
                return {
                  canvas: Zh,
                  x: Th,
                  y: Hh,
                  width: Math.round((Math.min(Rh.right, kh) - Rh.left) * nh) - Th,
                  height: Math.round((Wh - Rh.top) * nh) - Hh
                }
              }(this.container, xh, this.keys.length);
              if (null === kh) return void this.shownSince.delete(xh);
              const Oh = null !== (Vh = this.shownSince.get(xh)) && void 0 !== Vh ? Vh : this.frame;
              if (this.shownSince.set(xh, Oh), hh || this.frame - Oh < 20) return;
              hh = !0;
              const vh = (0, nh.g)(kh);
              null !== vh ? (oh.e.keep(Bh, vh), bh--) : this.shownSince.set(xh, this.frame)
            })), 0 === bh) return this.stop(), void this.onDone();
          this.cancelFrame = Wh(this.pW)
        }, this.keys = (0, oh.b)(bh), this.endAfter(6e4), this.cancelFrame = Wh(this.pW)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(hh) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), hh))
      }
    }
    var Hh = Bh(5248),
      th = Bh(3645),
      fh = Bh(133),
      Xh = Bh(5559);

    function Kh(hh, bh) {
      const [Bh, Vh] = (0, xh.useState)(new Map), kh = (0, xh.useRef)(hh);
      kh.current = hh;
      const Oh = JSON.stringify(hh.map((hh => hh.name)));
      return (0, xh.useEffect)((() => {
        const hh = kh.current.map((hh => hh.name)).filter((hh => "" !== hh));
        if (!bh || 0 === hh.length) return;
        const Bh = new Set,
          xh = (hh, bh) => {
            const xh = setTimeout((() => {
              Bh.delete(xh), bh()
            }), hh);
            Bh.add(xh)
          },
          Oh = hh => {
            xh(2e4 + 2e4 * Math.random(), (() => {
              const bh = kh.current.find((bh => bh.name === hh));
              if (void 0 === bh) return;
              if (document.hidden) return void Oh(hh);
              const Bh = (0, fh.Hb)(function(hh) {
                const bh = (0, Hh.f)(hh.cosmetics.emote);
                return bh.length > 0 ? bh : th.f
              }(bh));
              Vh((bh => new Map(bh).set(hh, Bh))), xh((0, Xh.e)(Bh) + 250, (() => {
                Vh((bh => {
                  const Bh = new Map(bh);
                  return Bh.delete(hh), Bh
                })), Oh(hh)
              }))
            }))
          };
        for (const bh of hh) Oh(bh);
        return () => {
          for (const hh of Bh) clearTimeout(hh);
          Vh(new Map)
        }
      }), [bh, Oh]), (0, xh.useMemo)((() => {
        if (0 !== Bh.size) return hh.map((hh => {
          var bh;
          return null !== (bh = Bh.get(hh.name)) && void 0 !== bh ? bh : null
        }))
      }), [hh, Bh])
    }
    var mh = Bh(1364);
    const wh = (0, xh.memo)((function(hh) {
      let {
        people: bh,
        onShown: Bh,
        onStills: Rh
      } = hh;
      const nh = (0, xh.useRef)(null),
        oh = (0, xh.useRef)(Bh);
      oh.current = Bh;
      const Wh = (0, xh.useRef)(!1),
        Hh = (0, xh.useRef)(null),
        th = bh.map((hh => Object.entries((0, Vh.m)(hh.cosmetics)))),
        fh = JSON.stringify(th),
        Xh = (0, xh.useMemo)((() => {
          const hh = th.map(((hh, bh) => ({
            cosmetics: hh,
            size: 0 === bh ? Zh.f : Zh.j,
            QJ: null,
            animation: Oh.g,
            lift: Zh.c
          })));
          return {
            figures: hh,
            shown: hh.map((() => !0)),
            onDrawn: () => {
              var hh, bh;
              Wh.current = !0, null === (hh = Hh.current) || void 0 === hh || hh.drawn(), null === (bh = oh.current) || void 0 === bh || bh.call(oh, !0)
            }
          }
        }), [fh]),
        wh = void 0 !== Rh,
        lh = Kh(bh, !wh),
        Ch = (0, xh.useMemo)((() => void 0 === lh ? Xh : {
          ...Xh,
          emotes: lh
        }), [Xh, lh]);
      return (0, vh.d)(nh, kh.f, Ch), (0, xh.useEffect)((() => {
        var hh;
        Wh.current = !1, null === (hh = oh.current) || void 0 === hh || hh.call(oh, !1)
      }), [Xh]), (0, xh.useEffect)((() => {
        if (!wh) return;
        const hh = new Th(nh.current, bh, Rh);
        return Wh.current && hh.drawn(), Hh.current = hh, () => {
          hh.stop(), Hh.current = null
        }
      }), [wh, fh]), (0, mh.jsx)("div", {
        className: "PartyStripFigures",
        ref: nh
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