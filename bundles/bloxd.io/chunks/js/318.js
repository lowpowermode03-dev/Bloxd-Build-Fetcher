export const id = 318;
export const ids = [318];
export const modules = {
  42044: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      PartyStripFigures: () => oV
    });
    var kV = FV(76),
      iV = FV(7227),
      lV = FV(39350),
      fV = FV(42049),
      KV = FV(42065),
      yV = FV(7220),
      IV = FV(41492),
      dV = FV(41500),
      XV = FV(7223);

    function MV(VV) {
      return (0, IV.c)(VV)
    }
    class LV {
      constructor(VV, GV, FV) {
        this.container = VV, this.onDone = FV, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.PX = () => {
          this.frame++;
          let VV = !1,
            GV = 0;
          if (this.keys.forEach(((FV, kV) => {
              var iV;
              if (void 0 !== XV.f.current().still(FV)) return;
              GV++;
              const lV = function(VV, GV, FV) {
                const kV = VV.getBoundingClientRect(),
                  iV = kV.left + GV * kV.width / FV,
                  lV = kV.left + (GV + 1) * kV.width / FV,
                  fV = (iV + lV) / 2;
                let KV = null;
                for (const RV of VV.querySelectorAll("canvas")) {
                  const VV = RV.getBoundingClientRect();
                  "hidden" === RV.style.visibility || 0 === VV.width || fV < VV.left || fV >= VV.right || (null === KV || Math.abs(VV.left + VV.width / 2 - fV) < Math.abs(KV.rect.left + KV.rect.width / 2 - fV)) && (KV = {
                    canvas: RV,
                    rect: VV
                  })
                }
                if (null === KV) return null;
                const {
                  canvas: yV,
                  rect: IV
                } = KV, dV = yV.width / IV.width, XV = Math.max(IV.top, kV.top), MV = Math.min(IV.bottom, kV.bottom), LV = Math.round((Math.max(IV.left, iV) - IV.left) * dV), jV = Math.round((XV - IV.top) * dV);
                return {
                  canvas: yV,
                  x: LV,
                  y: jV,
                  width: Math.round((Math.min(IV.right, lV) - IV.left) * dV) - LV,
                  height: Math.round((MV - IV.top) * dV) - jV
                }
              }(this.container, kV, this.keys.length);
              if (null === lV) return void this.shownSince.delete(kV);
              const fV = null !== (iV = this.shownSince.get(kV)) && void 0 !== iV ? iV : this.frame;
              if (this.shownSince.set(kV, fV), VV || this.frame - fV < 20) return;
              VV = !0;
              const KV = (0, dV.g)(lV);
              null !== KV ? (XV.f.keep(FV, KV), GV--) : this.shownSince.set(kV, this.frame)
            })), 0 === GV) return this.stop(), void this.onDone();
          this.cancelFrame = MV(this.PX)
        }, this.keys = (0, XV.b)(GV), this.endAfter(6e4), this.cancelFrame = MV(this.PX)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(VV) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), VV))
      }
    }
    var jV = FV(4661),
      RV = FV(3319),
      eV = FV(169),
      gV = FV(5010);

    function YV(VV, GV) {
      const [FV, iV] = (0, kV.useState)(new Map), lV = (0, kV.useRef)(VV);
      lV.current = VV;
      const fV = JSON.stringify(VV.map((VV => VV.name)));
      return (0, kV.useEffect)((() => {
        const VV = lV.current.map((VV => VV.name)).filter((VV => "" !== VV));
        if (!GV || 0 === VV.length) return;
        const FV = new Set,
          kV = (VV, GV) => {
            const kV = setTimeout((() => {
              FV.delete(kV), GV()
            }), VV);
            FV.add(kV)
          },
          fV = VV => {
            kV(2e4 + 2e4 * Math.random(), (() => {
              const GV = lV.current.find((GV => GV.name === VV));
              if (void 0 === GV) return;
              if (document.hidden) return void fV(VV);
              const FV = (0, eV.Rb)(function(VV) {
                const GV = (0, jV.i)(VV.cosmetics.emote);
                return GV.length > 0 ? GV : RV.f
              }(GV));
              iV((GV => new Map(GV).set(VV, FV))), kV((0, gV.e)(FV) + 250, (() => {
                iV((GV => {
                  const FV = new Map(GV);
                  return FV.delete(VV), FV
                })), fV(VV)
              }))
            }))
          };
        for (const GV of VV) fV(GV);
        return () => {
          for (const VV of FV) clearTimeout(VV);
          iV(new Map)
        }
      }), [GV, fV]), (0, kV.useMemo)((() => {
        if (0 !== FV.size) return VV.map((VV => {
          var GV;
          return null !== (GV = FV.get(VV.name)) && void 0 !== GV ? GV : null
        }))
      }), [VV, FV])
    }
    var wV = FV(1444);
    const oV = (0, kV.memo)((function(VV) {
      let {
        people: GV,
        onShown: FV,
        onStills: IV
      } = VV;
      const dV = (0, kV.useRef)(null),
        XV = (0, kV.useRef)(FV);
      XV.current = FV;
      const MV = (0, kV.useRef)(!1),
        jV = (0, kV.useRef)(null),
        RV = GV.map((VV => Object.entries((0, iV.p)(VV.cosmetics)))),
        eV = JSON.stringify(RV),
        gV = (0, kV.useMemo)((() => {
          const VV = RV.map(((VV, GV) => ({
            cosmetics: VV,
            size: 0 === GV ? yV.h : yV.i,
            PD: null,
            animation: fV.g,
            lift: yV.d
          })));
          return {
            figures: VV,
            shown: VV.map((() => !0)),
            onDrawn: () => {
              var VV, GV;
              MV.current = !0, null === (VV = jV.current) || void 0 === VV || VV.drawn(), null === (GV = XV.current) || void 0 === GV || GV.call(XV, !0)
            }
          }
        }), [eV]),
        oV = void 0 !== IV,
        OV = YV(GV, !oV),
        tV = (0, kV.useMemo)((() => void 0 === OV ? gV : {
          ...gV,
          emotes: OV
        }), [gV, OV]);
      return (0, KV.e)(dV, lV.e, tV), (0, kV.useEffect)((() => {
        var VV;
        MV.current = !1, null === (VV = XV.current) || void 0 === VV || VV.call(XV, !1)
      }), [gV]), (0, kV.useEffect)((() => {
        if (!oV) return;
        const VV = new LV(dV.current, GV, IV);
        return MV.current && VV.drawn(), jV.current = VV, () => {
          VV.stop(), jV.current = null
        }
      }), [oV, eV]), (0, wV.jsx)("div", {
        className: "PartyStripFigures",
        ref: dV
      })
    }))
  },
  42065: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    var kV = FV(76),
      iV = FV(5753);

    function lV(VV, GV, FV) {
      const lV = (0, kV.useRef)(null),
        {
          width: fV,
          height: KV
        } = (0, iV.d)(VV);
      (0, kV.useEffect)((() => {
        const FV = GV(VV.current);
        return lV.current = FV, () => {
          FV.close(), lV.current = null
        }
      }), [VV, GV]), (0, kV.useEffect)((() => {
        fV <= 0 || KV <= 0 || lV.current.resize(fV, KV)
      }), [fV, KV]), (0, kV.useEffect)((() => {
        lV.current.show(FV)
      }), [FV])
    }
  },
  42049: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      f: () => XV,
      g: () => yV
    });
    var kV = FV(42060),
      iV = FV(42055);

    function lV(VV, GV) {
      let [FV, kV, iV] = VV;
      return [0, .5, 1].map((VV => ({
        timeFraction: VV,
        rotation: {
          xV: "catmull-rom-spline",
          point: [FV, kV, iV + (.5 === VV ? GV : 0)]
        }
      })))
    }

    function fV(VV, GV, FV) {
      return {
        vV: 3200,
        loop: !0,
        PV: {
          Root: {
            timeline: [0, .5, 1].map((VV => ({
              timeFraction: VV,
              position: {
                xV: "catmull-rom-spline",
                point: [0, .5 === VV ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((VV => ({
              timeFraction: VV,
              rotation: {
                xV: "catmull-rom-spline",
                point: [0, .25 === VV ? .12 : .75 === VV ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: lV(VV, FV)
          },
          ArmRightMesh: {
            timeline: lV(GV, -FV)
          }
        }
      }
    }
    const KV = fV([0, 0, 0], [0, 0, 0], .07),
      yV = (0, iV.d)((0, kV.e)(KV), "mobIdle"),
      IV = fV([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      dV = fV([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      XV = (0, iV.d)((0, kV.e)(IV), "gunReady"),
      MV = (0, iV.d)((0, kV.e)(dV), "gunAimed")
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);