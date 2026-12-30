export const id = 324;
export const ids = [324];
export const modules = {
  42614: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      PartyStripFigures: () => YK
    });
    var pK = iK(59),
      aK = iK(7886),
      AK = iK(39887),
      XK = iK(42616),
      VK = iK(42630),
      rK = iK(7877),
      QK = iK(42053),
      WK = iK(42060),
      UK = iK(7879);

    function vK(KK) {
      return (0, QK.c)(KK)
    }
    class sK {
      constructor(KK, wK, iK) {
        this.container = KK, this.onDone = iK, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.wv = () => {
          this.frame++;
          let KK = !1,
            wK = 0;
          if (this.keys.forEach(((iK, pK) => {
              var aK;
              if (void 0 !== UK.g.current().still(iK)) return;
              wK++;
              const AK = function(KK, wK, iK) {
                const pK = KK.getBoundingClientRect(),
                  aK = pK.left + wK * pK.width / iK,
                  AK = pK.left + (wK + 1) * pK.width / iK,
                  XK = (aK + AK) / 2;
                let VK = null;
                for (const tK of KK.querySelectorAll("canvas")) {
                  const KK = tK.getBoundingClientRect();
                  "hidden" === tK.style.visibility || 0 === KK.width || XK < KK.left || XK >= KK.right || (null === VK || Math.abs(KK.left + KK.width / 2 - XK) < Math.abs(VK.rect.left + VK.rect.width / 2 - XK)) && (VK = {
                    canvas: tK,
                    rect: KK
                  })
                }
                if (null === VK) return null;
                const {
                  canvas: rK,
                  rect: QK
                } = VK, WK = rK.width / QK.width, UK = Math.max(QK.top, pK.top), vK = Math.min(QK.bottom, pK.bottom), sK = Math.round((Math.max(QK.left, aK) - QK.left) * WK), jK = Math.round((UK - QK.top) * WK);
                return {
                  canvas: rK,
                  x: sK,
                  y: jK,
                  width: Math.round((Math.min(QK.right, AK) - QK.left) * WK) - sK,
                  height: Math.round((vK - QK.top) * WK) - jK
                }
              }(this.container, pK, this.keys.length);
              if (null === AK) return void this.shownSince.delete(pK);
              const XK = null !== (aK = this.shownSince.get(pK)) && void 0 !== aK ? aK : this.frame;
              if (this.shownSince.set(pK, XK), KK || this.frame - XK < 20) return;
              KK = !0;
              const VK = (0, WK.h)(AK);
              null !== VK ? (UK.g.keep(iK, VK), wK--) : this.shownSince.set(pK, this.frame)
            })), 0 === wK) return this.stop(), void this.onDone();
          this.cancelFrame = vK(this.wv)
        }, this.keys = (0, UK.e)(wK), this.endAfter(6e4), this.cancelFrame = vK(this.wv)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(KK) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), KK))
      }
    }
    var jK = iK(5405),
      tK = iK(3757),
      RK = iK(146),
      cK = iK(5744);

    function PK(KK, wK) {
      const [iK, aK] = (0, pK.useState)(new Map), AK = (0, pK.useRef)(KK);
      AK.current = KK;
      const XK = JSON.stringify(KK.map((KK => KK.name)));
      return (0, pK.useEffect)((() => {
        const KK = AK.current.map((KK => KK.name)).filter((KK => "" !== KK));
        if (!wK || 0 === KK.length) return;
        const iK = new Set,
          pK = (KK, wK) => {
            const pK = setTimeout((() => {
              iK.delete(pK), wK()
            }), KK);
            iK.add(pK)
          },
          XK = KK => {
            pK(2e4 + 2e4 * Math.random(), (() => {
              const wK = AK.current.find((wK => wK.name === KK));
              if (void 0 === wK) return;
              if (document.hidden) return void XK(KK);
              const iK = (0, RK.Kb)(function(KK) {
                const wK = (0, jK.e)(KK.cosmetics.emote);
                return wK.length > 0 ? wK : tK.e
              }(wK));
              aK((wK => new Map(wK).set(KK, iK))), pK((0, cK.e)(iK) + 250, (() => {
                aK((wK => {
                  const iK = new Map(wK);
                  return iK.delete(KK), iK
                })), XK(KK)
              }))
            }))
          };
        for (const wK of KK) XK(wK);
        return () => {
          for (const KK of iK) clearTimeout(KK);
          aK(new Map)
        }
      }), [wK, XK]), (0, pK.useMemo)((() => {
        if (0 !== iK.size) return KK.map((KK => {
          var wK;
          return null !== (wK = iK.get(KK.name)) && void 0 !== wK ? wK : null
        }))
      }), [KK, iK])
    }
    var uK = iK(1368);
    const YK = (0, pK.memo)((function(KK) {
      let {
        people: wK,
        onShown: iK,
        onStills: QK
      } = KK;
      const WK = (0, pK.useRef)(null),
        UK = (0, pK.useRef)(iK);
      UK.current = iK;
      const vK = (0, pK.useRef)(!1),
        jK = (0, pK.useRef)(null),
        tK = wK.map((KK => Object.entries((0, aK.n)(KK.cosmetics)))),
        RK = JSON.stringify(tK),
        cK = (0, pK.useMemo)((() => {
          const KK = tK.map(((KK, wK) => ({
            cosmetics: KK,
            size: 0 === wK ? rK.d : rK.h,
            zC: null,
            animation: XK.g,
            lift: rK.b
          })));
          return {
            figures: KK,
            shown: KK.map((() => !0)),
            onDrawn: () => {
              var KK, wK;
              vK.current = !0, null === (KK = jK.current) || void 0 === KK || KK.drawn(), null === (wK = UK.current) || void 0 === wK || wK.call(UK, !0)
            }
          }
        }), [RK]),
        YK = void 0 !== QK,
        qK = PK(wK, !YK),
        gK = (0, pK.useMemo)((() => void 0 === qK ? cK : {
          ...cK,
          emotes: qK
        }), [cK, qK]);
      return (0, VK.e)(WK, AK.d, gK), (0, pK.useEffect)((() => {
        var KK;
        vK.current = !1, null === (KK = UK.current) || void 0 === KK || KK.call(UK, !1)
      }), [cK]), (0, pK.useEffect)((() => {
        if (!YK) return;
        const KK = new sK(WK.current, wK, QK);
        return vK.current && KK.drawn(), jK.current = KK, () => {
          KK.stop(), jK.current = null
        }
      }), [YK, RK]), (0, uK.jsx)("div", {
        className: "PartyStripFigures",
        ref: WK
      })
    }))
  },
  42630: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK
    });
    var pK = iK(59),
      aK = iK(6358);

    function AK(KK, wK, iK) {
      const AK = (0, pK.useRef)(null),
        {
          width: XK,
          height: VK
        } = (0, aK.d)(KK);
      (0, pK.useEffect)((() => {
        const iK = wK(KK.current);
        return AK.current = iK, () => {
          iK.close(), AK.current = null
        }
      }), [KK, wK]), (0, pK.useEffect)((() => {
        XK <= 0 || VK <= 0 || AK.current.resize(XK, VK)
      }), [XK, VK]), (0, pK.useEffect)((() => {
        AK.current.show(iK)
      }), [iK])
    }
  },
  42616: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK,
      f: () => UK,
      g: () => rK
    });
    var pK = iK(42627),
      aK = iK(42625);

    function AK(KK, wK) {
      let [iK, pK, aK] = KK;
      return [0, .5, 1].map((KK => ({
        timeFraction: KK,
        rotation: {
          ep: "catmull-rom-spline",
          point: [iK, pK, aK + (.5 === KK ? wK : 0)]
        }
      })))
    }

    function XK(KK, wK, iK) {
      return {
        Jp: 3200,
        loop: !0,
        Op: {
          Root: {
            timeline: [0, .5, 1].map((KK => ({
              timeFraction: KK,
              position: {
                ep: "catmull-rom-spline",
                point: [0, .5 === KK ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((KK => ({
              timeFraction: KK,
              rotation: {
                ep: "catmull-rom-spline",
                point: [0, .25 === KK ? .12 : .75 === KK ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: AK(KK, iK)
          },
          ArmRightMesh: {
            timeline: AK(wK, -iK)
          }
        }
      }
    }
    const VK = XK([0, 0, 0], [0, 0, 0], .07),
      rK = (0, aK.d)((0, pK.b)(VK), "mobIdle"),
      QK = XK([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      WK = XK([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      UK = (0, aK.d)((0, pK.b)(QK), "gunReady"),
      vK = (0, aK.d)((0, pK.b)(WK), "gunAimed")
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);